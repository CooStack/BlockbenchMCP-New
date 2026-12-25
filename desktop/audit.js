const FACE_AXES = [
  { name: '-X', axis: 0, sign: -1, face: 'west' }, { name: '+X', axis: 0, sign: 1, face: 'east' },
  { name: '-Y', axis: 1, sign: -1, face: 'down' }, { name: '+Y', axis: 1, sign: 1, face: 'up' },
  { name: '-Z', axis: 2, sign: -1, face: 'north' }, { name: '+Z', axis: 2, sign: 1, face: 'south' },
]
const EPSILON = 1e-8

export const auditSchema = {
  type: 'object',
  properties: {
    near: { type: 'number', minimum: 0.01, maximum: 1, description: '平行近面阈值，默认 0.01 模型单位。' },
    maxFindings: { type: 'integer', minimum: 1, maximum: 100, description: '面明细上限，默认 20；相交示例最多 5 对。' },
  },
  additionalProperties: false,
}

const relief = '装饰层重面：先用 bb_inspect(section="elements") 查原值。整体外凸或内收将 inflate 逐层加或减 0.0001；单面只调对应的 from 或 to。多角度复查闪烁。'
export const auditHelp = `bb_audit({near: 0.01}) 检查静态方盒，计入自身和组旋转。平行面投影重叠面积 > 0 且间距 ≤ near 时，按重合面、近面、反向面计数。体积相交候选含斜穿和有意搭接。
内藏计入原始总数。遮挡盒须同父组、可见、封闭且不透明。无纹理灰模按不透明处理；透明或无法核实的贴图不作遮挡。
${relief} 动画、网格、双面或自定义材质另查实际渲染效果。`

function vector(value, fallback, label) {
  const result = value ?? fallback
  if (!Array.isArray(result) || result.length !== 3 || result.some((part) => typeof part !== 'number' || !Number.isFinite(part))) {
    throw new Error(`${label} 需为 [x,y,z]，各项为有限数值。`)
  }
  return result
}
function add(a, b) { return a.map((value, index) => value + b[index]) }
function subtract(a, b) { return a.map((value, index) => value - b[index]) }
function scale(a, amount) { return a.map((value) => value * amount) }
function dot(a, b) { return a.reduce((sum, value, index) => sum + value * b[index], 0) }
function length(a) { return Math.sqrt(dot(a, a)) }
function normalize(a) { const size = length(a); return size <= EPSILON ? [0, 0, 0] : scale(a, 1 / size) }
function rotate(value, degrees) {
  const [x, y, z] = degrees.map((angle) => angle * Math.PI / 180)
  const sx = Math.sin(x), cx = Math.cos(x), sy = Math.sin(y), cy = Math.cos(y), sz = Math.sin(z), cz = Math.cos(z)
  const afterX = [value[0], cx * value[1] - sx * value[2], sx * value[1] + cx * value[2]]
  const afterY = [cy * afterX[0] + sy * afterX[2], afterX[1], -sy * afterX[0] + cy * afterX[2]]
  return [cz * afterY[0] - sz * afterY[1], sz * afterY[0] + cz * afterY[1], afterY[2]]
}
function applyGroup(point, group) {
  const pivot = vector(group.origin, [0, 0, 0], `组 ${group.name ?? ''} origin`)
  return add(pivot, rotate(subtract(point, pivot), vector(group.rotation, [0, 0, 0], `组 ${group.name ?? ''} rotation`)))
}
function faceCorners(box, face) {
  const origin = add(box.center, scale(box.axes[face.axis], box.half[face.axis] * face.sign))
  const [a, b] = [0, 1, 2].filter((axis) => axis !== face.axis).map((axis) => scale(box.axes[axis], box.half[axis]))
  return [add(add(origin, a), b), add(subtract(origin, a), b), subtract(subtract(origin, a), b), add(subtract(origin, b), a)]
}
function project2(point, origin, basisA, basisB) {
  const relative = subtract(point, origin)
  return [dot(relative, basisA), dot(relative, basisB)]
}
function signedArea(polygon) {
  return polygon.reduce((sum, point, index) => {
    const next = polygon[(index + 1) % polygon.length]
    return sum + point[0] * next[1] - point[1] * next[0]
  }, 0) / 2
}
function clipPolygon(subject, clip) {
  let output = subject
  const orientation = Math.sign(signedArea(clip)) || 1
  for (let edge = 0; edge < clip.length && output.length; edge += 1) {
    const start = clip[edge], end = clip[(edge + 1) % clip.length]
    const inside = (point) => orientation * ((end[0] - start[0]) * (point[1] - start[1]) - (end[1] - start[1]) * (point[0] - start[0])) >= -EPSILON
    const intersect = (from, to) => {
      const dx = to[0] - from[0], dy = to[1] - from[1], ex = end[0] - start[0], ey = end[1] - start[1]
      const denominator = dx * ey - dy * ex
      if (Math.abs(denominator) <= EPSILON) return to
      const amount = ((start[0] - from[0]) * ey - (start[1] - from[1]) * ex) / denominator
      return [from[0] + amount * dx, from[1] + amount * dy]
    }
    const input = output
    output = []
    let previous = input.at(-1)
    for (const current of input) {
      const currentInside = inside(current), previousInside = inside(previous)
      if (currentInside) {
        if (!previousInside) output.push(intersect(previous, current))
        output.push(current)
      } else if (previousInside) output.push(intersect(previous, current))
      previous = current
    }
  }
  return output
}
function visible(item) {
  return item.visibility !== false && item.visible !== false && item.export !== false
}
function solid(item) {
  return visible(item) && !item.transparent && (item.opacity === undefined || item.opacity === 1)
}
// Only a closed, opaque shell can certify a contact as internal. Check once per
// texture, not per UV island: any alpha or unresolved bitmap is conservative.
function opaqueFace(face, cache) {
  if (!solid(face) || face.enabled === false || face.cullface || face.texture === null) return false
  try {
    const texture = face.getTexture?.() || face.texture
    if (texture === false || texture === undefined) return true // untextured blockout
    if (!texture || typeof texture !== 'object' || !solid(texture)) return false
    if (cache.has(texture)) return cache.get(texture)
    cache.set(texture, false)
    const { width, height } = texture.canvas
    if (!(width > 0 && height > 0) || width * height > 4096 ** 2) return false
    const { data } = texture.ctx.getImageData(0, 0, width, height)
    if (data.length !== width * height * 4) return false
    for (let i = 3; i < data.length; i += 4) if (data[i] !== 255) return false
    cache.set(texture, true)
    return true
  } catch { return false }
}
function collectBoxes(elements, firstGenerated = 0, boundsOnly = false) {
  const cubes = elements.filter((element) => element.type === 'cube')
  const oldCount = elements.slice(0, firstGenerated).filter(element => element.type === 'cube').length
  const opacity = new Map()
  const notes = []
  if (elements.length !== cubes.length) notes.push(`跳过 ${elements.length - cubes.length} 个非方盒元素。`)
  const groupPath = (parent) => {
    const path = []
    let current = parent
    while (current && current !== 'root') {
      if (typeof current === 'string' || path.includes(current)) throw new Error(`检查大纲 parent：${typeof current === 'string' ? `无法解析父级 ${current}` : `组 ${current.name ?? '未命名'} 循环引用`}。`)
      if (current.type !== 'group' && current.constructor?.name !== 'Group') notes.push('非标准父节点按组变换估算。')
      path.push(current)
      current = current.parent
    }
    return path
  }
  return {
    boxes: cubes.map((cube, index) => {
      const name = cube.name || `方盒 ${index + 1}`
      const from = vector(cube.from, null, `${name} from`), to = vector(cube.to, null, `${name} to`)
      if (from.some((value, axis) => to[axis] < value)) throw new Error(`${name} 各轴需满足 from ≤ to。`)
      const origin = vector(cube.origin, [0, 0, 0], `${name} origin`)
      const rotation = vector(cube.rotation, [0, 0, 0], `${name} rotation`)
      const half = from.map((value, axis) => (to[axis] - value) / 2 + (cube.inflate ?? 0))
      if (half.some(value => !Number.isFinite(value) || value < 0)) throw new Error(`${name} 各轴尺寸 to - from + 2 × inflate 需为非负有限数值。`)
      let center = from.map((value, axis) => (value + to[axis]) / 2)
      let axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
      center = add(origin, rotate(subtract(center, origin), rotation))
      axes = axes.map((axis) => rotate(axis, rotation))
      const groups = groupPath(cube.parent)
      const scaled = cube.rescale || cube.stretch?.some(value => value !== 1)
      let reliable = !scaled
      for (const group of groups) {
        center = applyGroup(center, group)
        const groupRotation = vector(group.rotation, [0, 0, 0], `组 ${group.name ?? ''} rotation`)
        axes = axes.map((axis) => rotate(axis, groupRotation))
        if (group.type !== 'group' && group.constructor?.name !== 'Group') reliable = false
        if (group.scale && group.scale.some((value) => value !== 1)) {
          reliable = false
          notes.push(`未计入组“${group.name ?? '未命名'}”的 scale。`)
        }
      }
      axes = axes.map(normalize)
      if (scaled) notes.push(`未计入 ${name} 的 rescale 或 stretch。`)
      if (half.some((value) => value <= EPSILON)) notes.push(`${name} 按零厚度处理，仅查有面积的面。`)
      const extent = center.map((_, i) => axes.reduce((sum, axis, j) => sum + Math.abs(axis[i])*half[j], 0))
      const box = { name: `${name}#${cube.uuid ?? index + 1}`, center, axes, half, extent,
        parent: cube.parent ?? 'root', reliable, generated: index >= oldCount }
      if (boundsOnly) return {cube, min:center.map((v,i)=>v-extent[i]), max:center.map((v,i)=>v+extent[i])}
      box.surfaces = FACE_AXES.filter(({axis,face}) => cube.faces?.[face] && cube.faces[face].texture !== null && half.every((size,i) => axis === i || size > EPSILON)).map(face => ({...face,corners:faceCorners(box,face),normal:scale(axes[face.axis],face.sign)}))
      box.opaque = reliable && solid(cube) && groups.every(solid) && box.surfaces.length === 6 &&
        box.surfaces.every(({ face }) => opaqueFace(cube.faces[face], opacity))
      return box
    }),
    notes: [...new Set(notes)],
  }
}
export function staticBounds(cubes) {
  return collectBoxes(cubes, 0, true)
}
function cross(a, b) {
  return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]
}
function radius(box, axis) {
  return box.axes.reduce((sum, direction, i) => sum + Math.abs(dot(direction, axis)) * box.half[i], 0)
}
// Separating axes of two oriented boxes: six face normals and nine edge pairs.
function intersects(a, b) {
  if (a.half.some(h => h <= EPSILON) || b.half.some(h => h <= EPSILON)) return false
  const delta = subtract(a.center, b.center)
  const separated = axis => Math.abs(dot(delta, axis)) >= radius(a, axis) + radius(b, axis) - EPSILON
  if (a.axes.some(separated) || b.axes.some(separated)) return false
  for (const u of a.axes) for (const v of b.axes) {
    const axis = cross(u, v), size = length(axis)
    if (size > EPSILON && separated(scale(axis, 1 / size))) return false
  }
  return true
}
function contains(outer, inner) {
  const delta = subtract(inner.center, outer.center)
  return outer.axes.every((axis, i) => Math.abs(dot(axis, delta)) + radius(inner, axis) < outer.half[i] - EPSILON)
}
function internalVolume(a, b, blockers) {
  if (a.parent !== b.parent || !a.reliable || !b.reliable) return false
  if ((a.opaque && contains(a, b)) || (b.opaque && contains(b, a))) return true
  // The intersecting AABBs bound the entire crossing. A rotated enclosure
  // may contain a whole box even if a corner of that bound sticks out.
  if (!blockers.length || (blockers.length === 1 && blockers[0] === b)) return false
  const min = a.center.map((x, i) => Math.max(x - a.extent[i], b.center[i] - b.extent[i]))
  const max = a.center.map((x, i) => Math.min(x + a.extent[i], b.center[i] + b.extent[i]))
  const bound = { center: scale(add(min, max), 0.5), half: scale(subtract(max, min), 0.5), axes: [[1,0,0], [0,1,0], [0,0,1]] }
  return blockers.some(box => box !== b && box.extent[0] > bound.half[0] + EPSILON &&
    (contains(box, bound) || contains(box, a) || contains(box, b)))
}

// Split a convex patch by each inward half-space of an occluder. Keep its
// outside pieces for the next occluder; discard only the covered remainder.
function subtractCover(polygon, planes, remaining) {
  const start = remaining.length
  let inside = polygon
  for (const [u, v, offset] of planes) {
    const distance = p => u * p[0] + v * p[1] - offset
    const next = [], outside = []
    let previous = inside.at(-1), d = distance(previous)
    for (const point of inside) {
      const t = distance(point)
      if ((d < 0) !== (t < 0)) {
        const cut = add(previous, scale(subtract(point, previous), d / (d - t)))
        next.push(cut)
        outside.push(cut)
      }
      if (t < 0) next.push(point)
      else outside.push(point)
      previous = point
      d = t
    }
    if (!next.length) {
      remaining.length = start
      remaining.push(polygon)
      return
    }
    if (outside.length >= 3 && signedArea(outside) !== 0) remaining.push(outside)
    inside = next
  }
}
function uncoveredArea(polygon, area, blockers, right, face, basisA, basisB, shift) {
  const origin = face.corners[0]
  // Each face belongs to a single sweep anchor. Cull boxes that only touch
  // the plane (including large stacks of exactly coplanar duplicates) once.
  face.blockers ??= blockers.filter(box =>
    Math.abs(dot(face.normal, subtract(origin, box.center))) < radius(box, face.normal) - EPSILON)
  if (!face.blockers.length) return area
  let patches = [polygon]
  for (const box of face.blockers) {
    if (box === right) continue
    const delta = subtract(origin, box.center)
    // For near faces require *both* ends of the normal interval inside.
    const planes = FACE_AXES.map(({ axis, sign }) => {
      const normal = scale(box.axes[axis], sign)
      return [dot(normal, basisA), dot(normal, basisB),
        box.half[axis] - EPSILON - dot(normal, delta) - Math.max(0, dot(normal, shift))]
    })
    const remaining = []
    for (const patch of patches) {
      subtractCover(patch, planes, remaining)
      if (remaining.length > 128) return area // fragmented: do not certify hidden
    }
    if (!remaining.length) return 0
    patches = remaining
  }
  return patches.reduce((sum, patch) => sum + Math.abs(signedArea(patch)), 0)
}

function findingsFor(boxes, near, limit) {
  const raw = { 重合面: 0, 近面: 0, 反向面: 0 }
  const shown = [], crossings = [], external = []
  const stats = { coplanar: 0, internalCoplanar: 0, near: 0, hidden: 0, intersections: 0 }
  const priority = { 反向面: 2, 重合面: 0, 近面: 1 }
  const compare = (a, b) => Number(a.hidden) - Number(b.hidden) || priority[a.kind] - priority[b.kind] || b.area - a.area
  boxes.sort((a,b) => (a.center[0]-a.extent[0])-(b.center[0]-b.extent[0]))
  const active = new Set()
  for (let i = 0; i < boxes.length; i += 1) {
    const left = boxes[i]
    const min = left.center[0] - left.extent[0] - near - EPSILON
    const max = left.center[0] + left.extent[0] + near + EPSILON
    if (!left.generated) { active.add(left); continue }
    const neighbors = []
    const close = b => left.center.every((v,k) => Math.abs(v-b.center[k]) <= left.extent[k]+b.extent[k]+near+EPSILON)
    for (const box of active) {
      if (box.center[0] + box.extent[0] < min) active.delete(box)
      else if (close(box)) neighbors.push(box)
    }
    const previous = neighbors.length
    active.add(left)
    for (let j = i + 1; j < boxes.length; j++) {
      const box = boxes[j]
      if (box.center[0] - box.extent[0] > max) break
      if (close(box)) neighbors.push(box)
    }
    const blockers = neighbors.filter(b => b.opaque && b.parent === left.parent && left.reliable)
    for (const [index, right] of neighbors.entries()) {
      if (index < previous && right.generated) continue
      if (intersects(left, right) && !internalVolume(left, right, blockers)) {
        stats.intersections++
        const list=right.generated?crossings:external
        if (list.length < limit) list.push(`${left.name} ↔ ${right.name}`)
      }
      const canClip = right.reliable && right.parent === left.parent && blockers.length > 0
      for (const leftFace of left.surfaces) for (const rightFace of right.surfaces) {
        const normal = leftFace.normal
        const alignment = dot(normal, rightFace.normal)
        if (Math.abs(alignment) < 1 - 1e-10) continue
        const origin = leftFace.corners[0]
        const offset = dot(normal, subtract(rightFace.corners[0], origin))
        const separation = Math.abs(offset)
        if (separation > near + EPSILON) continue
        const basisA = left.axes[(leftFace.axis + 1) % 3], basisB = left.axes[(leftFace.axis + 2) % 3]
        const project = point => project2(point, origin, basisA, basisB)
        leftFace.polygon ??= leftFace.corners.map(project)
        const overlap = clipPolygon(leftFace.polygon, rightFace.corners.map(project))
        const area = Math.abs(signedArea(overlap))
        if (area <= EPSILON) continue
        const kind = alignment < 0 ? '反向面' : separation <= EPSILON ? '重合面' : '近面'
        raw[kind]++
        const uncovered = canClip && length(cross(normal, rightFace.normal)) <= Number.EPSILON * 32
          ? uncoveredArea(overlap, area, blockers, right, leftFace, basisA, basisB, scale(normal, offset)) : area
        const hidden = uncovered === 0
        if (alignment > 0) {
          if (hidden) stats.hidden++
          else if (kind === '重合面') {
            stats.coplanar++
            if (left.generated && right.generated) stats.internalCoplanar++
          } else stats.near++
        }
        const finding = { kind, left, right, leftFace, rightFace, separation, area, uncovered, hidden }
        if (shown.length < limit || compare(finding, shown.at(-1)) < 0) {
          shown.push(finding)
          shown.sort(compare)
          if (shown.length > limit) shown.pop()
        }
      }
    }
  }
  return { raw, shown, crossings:external.concat(crossings).slice(0,limit), stats }
}
function pair({left, right, leftFace, rightFace}) {
  return `${left.name} ${leftFace.name} ↔ ${right.name} ${rightFace.name}`
}
export function inspectContacts(elements, near = 0.01, firstGenerated = 0) {
  if (!Number.isFinite(near) || near < 0 || near > 1) throw new Error('near 必须是 0 到 1 之间的有限数值。')
  if (!Number.isInteger(firstGenerated) || firstGenerated < 0 || firstGenerated > elements.length) throw new Error(`起始索引 firstGenerated 需为 0 到 ${elements.length} 的整数。`)
  const { boxes } = collectBoxes(elements, firstGenerated)
  const { stats, shown, crossings } = findingsFor(boxes, near, 5)
  const examples = shown.filter(f => !f.hidden && f.kind !== '反向面').map(f => `${f.kind}：${pair(f)}`)
  return { ...stats, examples: examples.concat(crossings.map(msg => `相交候选：${msg}`)).slice(0, 5).map(s => s.slice(0, 160)) }
}

export function audit(args = {}) {
  const near = args.near ?? 0.01, maxFindings = args.maxFindings ?? 20
  if (typeof near !== 'number' || !Number.isFinite(near) || near < 0.01 || near > 1) throw new Error('near 必须是 0.01 到 1 之间的有限数值。')
  if (!Number.isInteger(maxFindings) || maxFindings < 1 || maxFindings > 100) throw new Error('maxFindings 必须是 1 到 100 的整数。')
  const project = typeof Project === 'undefined' ? null : Project
  if (!project || !Array.isArray(project.elements)) throw new Error('请在 Blockbench 打开或选中待检查的工程。')
  const { boxes, notes } = collectBoxes(project.elements)
  if (!boxes.length) throw new Error('当前工程没有方盒（type="cube"）。')
  const { raw, shown, stats, crossings } = findingsFor(boxes, near, maxFindings)
  const total = raw.重合面 + raw.近面 + raw.反向面
  const lines = [`${project.name || '未命名'} · 静态 ${boxes.length} 盒 · near=${near} · 重合面 ${raw.重合面}，近面 ${raw.近面}，反向面 ${raw.反向面}${raw.反向面 ? '（另查剔除）' : ''}。`]
  if (raw.重合面 || raw.近面) lines.push(`同向面：完全内藏 ${stats.hidden}，待核重合 ${stats.coplanar}、近面 ${stats.near}。`)
  if (shown.length) lines.push(...shown.map(f => {
    const status = f.hidden ? '完全内藏' : f.uncovered < f.area - EPSILON ? `部分遮挡，未遮面积 ${Number(f.uncovered.toFixed(5))}` : '待核'
    return `- ${f.kind}：${pair(f)}；间距 ${Number(f.separation.toFixed(5))}，重叠面积 ${Number(f.area.toFixed(5))}，${status}。`
  }))
  if (total > shown.length) lines.push(`省略 ${total - shown.length} 条面明细（maxFindings=${maxFindings}）。`)
  if (stats.coplanar) lines.push(relief)
  lines.push(`体积相交候选 ${stats.intersections} 对${crossings.length ? `（含搭接和斜穿），示例：${crossings.slice(0, 5).join('；')}` : '。'}`)
  if (notes.length) lines.push(`复核：${notes.join(' ')}`)
  const findings=shown.map(f=>({kind:f.kind,pair:pair(f),separation:f.separation,area:f.area,uncovered:f.uncovered,hidden:f.hidden}))
  return { text: lines.join('\n'), data:{boxes:boxes.length,near,raw,stats,total,findings,crossings:crossings.slice(0,5),notes} }
}
