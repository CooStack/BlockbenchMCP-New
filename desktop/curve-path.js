// 路径采样用于拟合，尺寸和角度按 Blockbench 编辑器坐标输出。
const EPS = 1e-8
const DEG = 180 / Math.PI
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const sub = (a, b) => a.map((v, i) => v - b[i])
const shift = (a, b, t) => a.map((v, i) => v + b[i] * t)
const mix = (a, b, t) => shift(a, sub(b, a), t)
const dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2]
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]
const length = a => Math.hypot(...a)
const point = a => Array.isArray(a) && a.length === 3 && a.every(Number.isFinite)

function unit(a) {
  const size = length(a)
  if (!(size > EPS && Number.isFinite(size))) throw Error(`路径方向向量长度需有限且 > ${EPS}；分开重合端点或拆分折返段`)
  return a.map(v => v / size)
}

function helix({ start, end, turns, radius, phase = 0 }, steps = Math.max(64, Math.ceil(Math.abs(turns) * 128))) {
  if (!point(start) || !point(end) || !Number.isFinite(turns) || !turns || Math.abs(turns) > 32 ||
      !Number.isFinite(radius) || radius <= 0 || !Number.isFinite(phase)) {
    throw Error('helix 需三维轴端点 start/end、radius > 0、0 < |turns| ≤ 32；phase 为有限度数')
  }
  const axis = unit(sub(end, start))
  const ref = Math.abs(axis[0]) > 0.99 ? axes[1] : axes[0]
  const u = unit(shift(ref, axis, -dot(ref, axis))), v = cross(axis, u)
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps, theta = (phase % 360 + turns * 360 * t) / DEG
    return shift(shift(mix(start, end, t), u, radius * Math.cos(theta)), v, radius * Math.sin(theta))
  })
}

function path({ points, interpolation = 'linear' }) {
  if (!Array.isArray(points) || points.length < 2 || points.length > 64 || !points.every(point)) {
    throw Error('path.points 需 2–64 个 [x,y,z]，各坐标为有限数值')
  }
  if (!['linear', 'catmull', 'bezier'].includes(interpolation)) throw Error('interpolation 可选 linear、catmull 或 bezier')
  const bezier = interpolation === 'bezier' && points.length > 2
  const stride = bezier ? Math.min(3, points.length - 1) : 1
  const spans = (points.length - 1) / stride
  if (!Number.isInteger(spans)) throw Error(`bezier 当前 ${points.length} 点；二次需 3 点，分段三次需 3n+1 点`)
  const steps = Math.min(128, Math.floor(4096 / spans))
  const result = [points[0].slice()]
  for (let i = 0; i < points.length - 1; i += stride) {
    const a = points[i], b = points[i + stride]
    let c, d
    if (bezier) {
      // 二次 Bézier 升阶，以同一套三次插值计算。
      c = stride === 3 ? points[i + 1] : mix(a, points[i + 1], 2/3)
      d = stride === 3 ? points[i + 2] : mix(b, points[i + 1], 2/3)
    } else if (interpolation === 'catmull') {
      c = shift(a, sub(b, points[i - 1] ?? a), 1/6)
      d = shift(b, sub(points[i + 2] ?? b, a), -1/6)
    }
    for (let j = 1; j <= steps; j++) {
      const t = j / steps, u = 1 - t
      result.push(c ? a.map((x, k) => u*u*u*x + 3*u*u*t*c[k] + 3*u*t*t*d[k] + t*t*t*b[k]) : mix(a, b, t))
    }
  }
  return result
}

export function samplePath(spec) {
  if (spec.mode !== 'helix' && spec.mode !== 'path') throw Error('路径采样的 mode 可选 path 或 helix')
  const samples = spec.mode === 'helix' ? helix(spec) : path(spec)
  const result = []
  for (const p of samples) {
    if (!point(p)) throw Error('路径采样出现非有限坐标；缩小输入坐标或 radius')
    if (!result.length || length(sub(p, result.at(-1))) > EPS) result.push(p)
  }
  if (result.length < 2) throw Error(`路径至少需 2 个间距 > ${EPS} 的采样点；增大端点间距`)
  return result
}

// 圆螺旋曲率恒定，按弓高和收细误差求最少等弧段数。
function fitHelix(spec) {
  const { width, endWidth = width, depth, turns, radius, tolerance, maxCubes } = spec
  const taper = Math.abs(width - endWidth) * (depth === undefined ? Math.SQRT2 : 1) / 4
  const arc = Math.PI * Math.abs(turns)
  let count = 1, error
  for (; count <= maxCubes; count++) {
    error = radius * (1 - Math.cos(Math.min(Math.PI, arc / count))) + taper / count
    if (count === maxCubes || (count >= Math.abs(turns) * 3 && error <= tolerance)) break
  }
  const points = helix(spec, count)
  return Array.from({ length: count }, (_, i) => {
    const w = width + (endWidth - width) * ((i + 0.5) / count)
    return { a: points[i], b: points[i + 1], error, w, h: depth ?? w }
  })
}

// 弧长参数保留折返，宽度变化也计入分段误差。匀速收细的直线在中点分割。
function simplify(samples, { width, endWidth = width, depth, tolerance, maxCubes }) {
  const arc = [0]
  for (let i = 1; i < samples.length; i++) arc.push(arc[i - 1] + length(sub(samples[i], samples[i - 1])))
  const widthAt = i => width + (endWidth - width) * (arc[i] / arc.at(-1))
  function measure(lo, hi) {
    const a = samples[lo], b = samples[hi], delta = sub(b, a)
    const w = (widthAt(lo) + widthAt(hi)) / 2
    let split = -1, peak = -1, balance = 1
    for (let i = lo + 1; i < hi; i++) {
      const t = (arc[i] - arc[lo]) / (arc[hi] - arc[lo])
      const distance = length(sub(samples[i], shift(a, delta, t)))
      if (distance > peak + EPS || (Math.abs(distance - peak) <= EPS && Math.abs(t - 0.5) < balance)) {
        peak = distance
        balance = Math.abs(t - 0.5)
        split = i
      }
    }
    const taper = Math.abs(widthAt(lo) - widthAt(hi)) / 4 * (depth === undefined ? Math.SQRT2 : 1)
    const error = Math.max(0, peak) + taper
    const priority = length(delta) < EPS ? Infinity : error
    return { a, b, lo, hi, split, error, priority, w, h: depth ?? w }
  }
  const parts = [measure(0, samples.length - 1)]
  while (parts.length < maxCubes) {
    let worst = -1
    for (let i = 0; i < parts.length; i++) {
      if (parts[i].split >= 0 && parts[i].priority > tolerance &&
          (worst < 0 || parts[i].priority > parts[worst].priority)) worst = i
    }
    if (worst < 0) break
    const { lo, hi, split } = parts[worst]
    parts.splice(worst, 1, measure(lo, split), measure(split, hi))
  }
  // 合并偏差仍在容差内的相邻段。
  for (let i = 1; i < parts.length;) {
    const merged = measure(parts[i - 1].lo, parts[i].hi)
    if (merged.priority <= tolerance) parts.splice(i - 1, 2, merged)
    else i++
  }
  return parts
}

// 斜平面路径也让厚度垂直于路径平面，避免厚度的棱角伸到弯折外侧。
function pathNormal(samples, plane) {
  if (plane !== undefined) return axes[plane]
  const start = samples[0], t = unit(sub(samples[1], start))
  for (const p of samples) {
    const normal = cross(t, sub(p, start))
    if (length(normal) <= EPS) continue
    const axis = unit(normal)
    if (samples.every(q => Math.abs(dot(sub(q, start), axis)) <= EPS)) return axis
    break
  }
}

// X 沿切向、Y 表示宽度、Z 表示厚度。用最小旋转保持截面穿过竖直方向时朝向连续。
function freeFrame(t, previous, normal, twist=0) {
  let n
  if (previous && dot(previous.t, t) > -1 + EPS) {
    const sum = shift(previous.t, t, 1)
    n = unit(shift(previous.n, sum, -dot(previous.n, t) / (1 + dot(previous.t, t))))
  } else {
    const reference = normal ?? axes[Math.abs(t[2]) > 0.99 ? 1 : 2]
    n = unit(cross(reference, t))
  }
  const transported=n
  if(twist) n=shift(n.map(v=>v*Math.cos(twist)),cross(t,n),Math.sin(twist))
  const b = cross(t, n), horizontal = Math.hypot(t[0], t[1])
  // 与 audit 中先 X、再 Y、最后 Z 的旋转顺序一致；万向锁时令 X 为零。
  const x = horizontal < EPS ? 0 : Math.atan2(n[2], b[2])
  const y = Math.atan2(-t[2], horizontal)
  const z = horizontal < EPS ? Math.atan2(-n[0], n[1]) : Math.atan2(t[1], t[0])
  return { n, transported, binormal: b, rotation: [x, y, z].map(v => v * DEG), order: [0, 1, 2] }
}

// 受限格式先交换长轴，再校验剩余旋转角度。
function limitedFrame(t, rotation, plane) {
  const k = plane ?? [2, 1, 0].find(i => Math.abs(t[i]) < EPS)
  const j = [0, 1, 2].sort((a, b) => Math.abs(t[b]) - Math.abs(t[a]))[0]
  if (k === undefined || j === k) throw Error('路径需要多轴旋转；改用自由旋转格式或将路径限制在 xy、xz 或 yz 平面')
  const i = 3 - k - j
  const angle = Math.atan(t[i] / t[j]) * DEG * cross(axes[j], axes[i])[k]
  const legal = rotation === 'none' ? 0 : Math.round(angle / 22.5) * 22.5
  if (Math.abs(angle - legal) > 1e-6) throw Object.assign(Error(`路径旋转 ${angle.toFixed(3)}°；调整控制点使线段${rotation==='none'?'与坐标轴平行':'仅绕单轴旋转 0°、±22.5° 或 ±45°'}`),{code:'PATH_ANGLE'})
  const angles = [0, 0, 0]
  angles[k] = legal || 0
  return { n: cross(axes[k], t), binormal: axes[k], rotation: angles, order: [j, i, k] }
}

function relieve(left, right, tolerance, next) {
  if (dot(left.t, right.t) > 1 - Number.EPSILON) return
  // 按相邻段实际尺寸，仅对平行且重合的截面侧壁让层。
  const sides = [['n', 'w'], ['binormal', 'h']]
  for (const [axis, size] of sides) {
    const neighbors = next ? [left, next] : [left]
    const occupied = neighbors.flatMap(part => sides
      .filter(([other]) => Math.abs(dot(right[axis], part[other])) > 1 - 1e-10)
      .map(([, dimension]) => part[dimension]))
    const relief = Math.min(0.011, right[size] * 0.02, tolerance * 0.1)
    for (let i = 0; i < occupied.length && occupied.some(v => Math.abs(right[size] - v) < EPS); i++) {
      right[size] -= relief * 2
      right.error += relief
    }
  }
}

function join(left, right, tolerance, warnings) {
  const cosine = dot(left.t, right.t), sine = length(cross(left.t, right.t))
  if (cosine < -0.5) warnings.add('路径转角超过 120°，检查接缝尖角和穿插')
  if (sine < EPS) return
  // 截面在弯折平面上的投影半径。两条外沿的交点满足 x*sinθ + r*cosθ = R。
  function radius(part, adjacent) {
    return (Math.abs(dot(part.n, adjacent.t)) * part.w + Math.abs(dot(part.binormal, adjacent.t)) * part.h) / (2 * sine)
  }
  const a = radius(left, right), b = radius(right, left)
  function overlap(part, own, other) {
    // 交点退到端盖后方时，宽段停在节点，窄段最多到宽段外角的投影；折返限制尖角长度。
    let ideal = cosine < 0 ? other : Math.max(0, Math.min(other * sine, (other - own * cosine) / sine))
    // 只有直角处端盖与侧壁平行，需要让层。
    if (Math.abs(cosine) < EPS) ideal -= Math.min(0.011, ideal * 0.05, tolerance * 0.1)
    if (ideal > part.size / 2) warnings.add('拐角搭接上限为段长的一半；接缝外露时减小截面或加长该段')
    return Math.min(part.size / 2, ideal)
  }
  left.after = overlap(left, a, b)
  right.before = overlap(right, b, a)
}

function cube({ a, b, t, w, h, before, after, size, rotation, order }) {
  const origin = shift(mix(a, b, 0.5), t, (after - before) / 2)
  const half = []
  half[order[0]] = (size + before + after) / 2
  half[order[1]] = w / 2
  half[order[2]] = h / 2
  const from = sub(origin, half), to = shift(origin, half, 1)
  if (!point(from) || !point(to) || from.some((v, i) => to[i] - v <= EPS)) throw Error(`路径方盒的 from/to 需为有限坐标，各轴 to - from > ${EPS}`)
  return { from, to, rotation, origin }
}

// 变截面开放链。先平行移动未扭转的截面，再叠加绝对扭角，避免扭转随段数累积。
export function strandBoxes(parts,twist,swings,warnings){
  let previous
  for(const [i,part] of parts.entries()){
    const delta=sub(part.b,part.a),t=unit(delta)
    const normal=Math.abs(t[2])>0.99?axes[1]:axes[2]
    const frame=freeFrame(t,previous,normal,twist*part.mid/DEG)
    Object.assign(part,frame,{t,size:length(delta),before:0,after:0,error:0})
    previous={t,n:frame.transported}
    if(!i) continue
    const left=parts[i-1]
    if(dot(left.t,t)<-0.5) throw Error(`第 ${i+1} 段折返过急，增加弯道半径或调整截面`)
    // 自由摆动时直段也会弯曲，等宽相邻面预留让层与转角余量。
    if(swings[i] || twist){
      for(const axis of ['w','h']) if(Math.abs(left[axis]-part[axis])<EPS) part[axis]-=Math.min(0.022,part[axis]*0.02)
    }
    relieve(left,part,0.25)
    join(left,part,0.25,warnings)
    if(swings[i]){
      const radius=Math.max(Math.hypot(left.w,left.h),Math.hypot(part.w,part.h))/2
      const pad=radius*Math.tan(swings[i]/(2*DEG))
      if(pad>Math.min(left.size,part.size)/2) warnings.add('转角余量受段长限制，检查弯折处或减小摆幅')
      left.after=Math.min(left.size/2,left.after+pad)
      part.before=Math.min(part.size/2,part.before+pad)
    }
  }
  return parts.map(cube)
}

export function fitPath(spec, { rotation }) {
  const { width, endWidth = width, depth = width, maxCubes, tolerance } = spec
  if (![width, depth, tolerance].every(v => Number.isFinite(v) && v > 0) || !Number.isFinite(endWidth) || endWidth < 0 ||
      !Number.isInteger(maxCubes) || maxCubes < 1 || maxCubes > 128) {
    throw Error('width、depth、tolerance 需为正数，endWidth ≥ 0，maxCubes 为 1–128 的整数')
  }
  if (!['free', 'java', 'none'].includes(rotation)) throw Error('路径旋转限制 rotation 可选 free、java 或 none')
  const samples = samplePath(spec), warnings = new Set()
  const parts = spec.mode === 'helix' ? fitHelix(spec) : simplify(samples, spec)
  if (spec.mode === 'helix' && parts.length < Math.abs(spec.turns) * 3) warnings.add('螺旋每圈不足 3 段，环绕形态缺失')
  const plane = [2, 1, 0].find(k => samples.every(p => Math.abs(p[k] - samples[0][k]) < EPS))
  const normal = rotation === 'free' && parts.length > 1 ? pathNormal(samples, plane) : axes[plane]
  for (const [i, part] of parts.entries()) {
    const delta = sub(part.b, part.a), t = unit(delta)
    const frame = rotation === 'free' ? freeFrame(t, parts[i - 1], normal) : limitedFrame(t, rotation, plane)
    Object.assign(part, { t, size: length(delta), before: 0, after: 0 }, frame)
    if (i) relieve(parts[i - 1], part, tolerance)
  }
  // 闭环让层可能改变首段尺寸，全部截面确定后再计算搭接。
  const closed = parts.length > 2 && length(sub(parts[0].a, parts.at(-1).b)) <= EPS
  if (closed) relieve(parts.at(-1), parts[0], tolerance, parts[1])
  for (let i = closed ? 0 : 1; i < parts.length; i++) join(parts.at(i - 1), parts[i], tolerance, warnings)
  const error = Math.max(...parts.map(p => p.error))
  if (error > tolerance + EPS) warnings.add(`路径超出容差，已用 ${parts.length}/${maxCubes} 盒；检查弯折和宽度变化`)
  return { cubes: parts.map(cube), error, warnings: [...warnings], samples: samples.length }
}
