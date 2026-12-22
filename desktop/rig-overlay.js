import { constraintKey } from './constraints.js'

const ink = '#142434', slack = '#51e5bd', taut = '#ffb644', over = '#ff6972', follow = '#ac9aff'

// 用已求值的模型空间关节位置量取长度。目标所需距离决定牵引色，实际伸展与末端偏差分别显示。
function tension(control, points) {
  const n = control.node
  if (!n.ik_target) return
  const chain = n.constructor.animator?.getIKChain?.(n)
  if (!chain || chain.bones.length < 2) return
  const joints = chain.bones.map(b => points.get(b.uuid))
  if (joints.some(p => !p)) return
  const root = joints[0], tip = joints.at(-1)
  let length = 0
  for (let i = 1; i < joints.length; i++) length += joints[i - 1].model.distanceTo(joints[i].model)
  if (length < 1e-4) return
  const demand = root.model.distanceTo(control.model) / length
  const stretch = Math.round(root.model.distanceTo(tip.model) / length * 100)
  const gap = tip.model.distanceTo(control.model)
  const beyond = demand > 1 + 1e-5
  return { root, tip, control, joints, gap, stretch, beyond,
    color: beyond ? over : demand >= 0.9 ? taut : slack,
    selected: n.selected || joints.some(p => p.node.selected) || points.get(n.ik_pole)?.node.selected }
}

function limitReached(node, rule) {
  const rotation = rule.type === 'limit_rotation'
  const key = rotation ? 'rotation' : 'position'
  const rest = node.mesh['fix_' + key]
  if (!rest) return false
  return [...rule.axes].some(axis => {
    const i = 'xyz'.indexOf(axis)
    const value = (node.mesh[key][axis] - rest[axis]) * (rotation ? 180 / Math.PI : 1)
    return value <= (rule.min?.[i] ?? -Infinity) + 1e-5 || value >= (rule.max?.[i] ?? Infinity) - 1e-5
  })
}

// 独立二维叠层，不接管拾取、播放和截图。投影与本帧已渲染的世界矩阵对齐。
export function drawBones(preview, layer) {
  const { clientWidth: w, clientHeight: h, offsetLeft, offsetTop } = preview.canvas
  if (!w || !h) return
  const scale = preview.offscreen ? 1 : window.devicePixelRatio || 1
  if (layer.width !== Math.round(w * scale) || layer.height !== Math.round(h * scale)) {
    layer.width = Math.round(w * scale)
    layer.height = Math.round(h * scale)
    layer.style.width = w + 'px'
    layer.style.height = h + 'px'
  }
  layer.style.left = offsetLeft + 'px'
  layer.style.top = offsetTop + 'px'
  const ctx = layer.getContext('2d')
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  ctx.clearRect(0, 0, w, h)
  ctx.lineCap = ctx.lineJoin = 'round'
  const points = new Map(), chains = []
  const inverse = Project.model_3d?.matrixWorld.clone().invert()
  const controls = new Set(NullObject.all)
  for (const n of Project.elements ?? []) if (n instanceof NullObject) controls.add(n)
  for (const node of [...Group.all, ...Locator.all, ...(globalThis.ArmatureBone?.all ?? []), ...controls]) {
    if (node.visibility === false || !node.mesh) continue
    const model = new THREE.Vector3().setFromMatrixPosition(node.mesh.matrixWorld)
    const p = model.clone().project(preview.camera)
    if (!(p.z >= -1 && p.z <= 1) || !Number.isFinite(p.x + p.y)) continue
    if (inverse) model.applyMatrix4(inverse)
    points.set(node.uuid, { x: (1 + p.x) * w / 2, y: (1 - p.y) * h / 2, node, model })
  }

  function stroke(color, width = 2) {
    ctx.lineWidth = width + 2
    ctx.strokeStyle = '#132435ba'
    ctx.stroke()
    ctx.lineWidth = width
    ctx.strokeStyle = color
    ctx.stroke()
  }
  function line(a, b, color, dash = [], width) {
    if (!a || !b) return
    ctx.beginPath()
    ctx.setLineDash(dash)
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(b.x, b.y)
    stroke(color, width)
    ctx.setLineDash([])
  }
  function arrow(a, b, color, width, offset = 0) {
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy)
    if (len < 18) return
    const ux = dx / len, uy = dy / len
    const x = b.x - ux * 10 - uy * offset, y = b.y - uy * 10 + ux * offset
    line({ x: a.x - uy * offset, y: a.y + ux * offset }, { x, y }, color, [5, 5], width)
    ctx.beginPath()
    ctx.moveTo(x - 6 * ux + 4 * uy, y - 6 * uy - 4 * ux)
    ctx.lineTo(x, y)
    ctx.lineTo(x - 6 * ux - 4 * uy, y - 6 * uy + 4 * ux)
    stroke(color, width + 0.5)
  }

  for (const control of controls) {
    const p = points.get(control.uuid)
    if (!p) continue
    // 只给本片段实际打键的目标显示牵引，静态绑定视图仍展示全部链。
    if (preview.clip && control.ik_target && !preview.clip.animators[control.uuid]?.position?.length) continue
    const chain = tension(p, points)
    if (chain) {
      chains.push(chain)
      for (const joint of chain.joints.slice(1)) joint.color = chain.color
      p.color = chain.color
    } else line(p, points.get(control.ik_target), taut, [5, 4])
    line(p, points.get(control.ik_pole), '#e796ff', [5, 4])
  }
  for (const p of points.values()) {
    if (!controls.has(p.node)) line(p, points.get(p.node.parent?.uuid), p.color ?? (p.node.selected ? '#fff08c' : '#58dcff'))
  }
  let label
  for (const { root, tip, control, gap, stretch, beyond, selected, color } of chains) {
    if (gap >= 0.005) line(tip, control, beyond ? over : taut, [2, 4], 3)
    // 伸直时牵引方向与骨段重合，错开虚线，保留实线和未触及的缺口。
    arrow(root, control, color, selected ? 2.5 : 1.5, stretch >= 98 ? 7 : 0)
    ctx.beginPath()
    ctx.arc(tip.x, tip.y, 9, 0, Math.PI * 2)
    stroke(color)
    const priority = control.node.selected ? 4 : selected ? 3 : beyond ? 2 : 1
    if ((selected || preview.offscreen) && (!label || priority > label.priority)) {
      const miss = gap >= 0.005 ? ` · ${beyond ? '超距' : '差'} ${+gap.toFixed(2)}` : ''
      label = { p: control, color, text: `伸展 ${stretch}%${miss}`, priority }
    }
  }

  const rules = Project[constraintKey]
  if (Array.isArray(rules)) for (const rule of rules) {
    const p = points.get(rule?.bone)
    if (!p || typeof rule.axes !== 'string' || typeof rule.type !== 'string') continue
    const source = points.get(rule.source)
    const rotation = rule.type.endsWith('rotation')
    if (rule.source) {
      if (!source) continue
      arrow(source, p, follow, 1.5)
      ctx.beginPath()
      ctx.arc(p.x, p.y, 7, -Math.PI * 0.8, Math.PI * 0.8)
      stroke(follow, 1.5)
      if (!label && (p.node.selected || source.node.selected)) label = { p, color: follow, text: `${rotation ? '复制旋转' : '位置跟随'} ${rule.axes.toUpperCase()}` }
    } else {
      const hit = limitReached(p.node, rule), color = hit ? taut : '#a8bfd3'
      ctx.beginPath()
      for (const side of [-1, 1]) {
        ctx.moveTo(p.x + 8 * side, p.y - 6)
        ctx.lineTo(p.x + 12 * side, p.y - 6)
        ctx.lineTo(p.x + 12 * side, p.y + 6)
        ctx.lineTo(p.x + 8 * side, p.y + 6)
      }
      stroke(color, hit ? 2.5 : 1.5)
      if (!label && p.node.selected) label = { p, color, text: `${rotation ? '旋转' : '位移'}限位 ${rule.axes.toUpperCase()}${hit ? ' · 到限' : ''}` }
    }
  }
  ctx.lineWidth = 2
  for (const { node, x, y, color } of points.values()) {
    ctx.beginPath()
    if (controls.has(node)) ctx.rect(x - 5, y - 5, 10, 10)
    else ctx.arc(x, y, node.selected ? 5 : 3.5, 0, Math.PI * 2)
    ctx.strokeStyle = ink
    ctx.fillStyle = node.selected ? '#fff08c' : color ?? (controls.has(node) ? '#ffc658' : '#92edff')
    ctx.fill()
    ctx.stroke()
  }
  // 多选或共享骨链也只显示一个读数，优先当前控制器。
  if (label && w > 60 && h > 30) {
    const { p, color, text } = label
    ctx.font = '600 12px sans-serif'
    ctx.textBaseline = 'middle'
    const width = Math.min(w - 8, Math.ceil(ctx.measureText(text).width) + 18)
    const x = Math.max(4, Math.min(w - width - 4, p.x + 12))
    const y = Math.max(4, Math.min(h - 26, p.y < 36 ? p.y + 12 : p.y - 34))
    ctx.fillStyle = '#101d2bf0'
    ctx.fillRect(x, y, width, 22)
    ctx.fillStyle = color
    ctx.fillRect(x, y, 3, 22)
    ctx.fillText(text, x + 10, y + 11, width - 16)
  }
}
