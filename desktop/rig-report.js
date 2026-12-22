import { constraintKey, constraintLabels } from './constraints.js'

const brief = names => names.slice(0, 4).join('、') + (names.length > 4 ? ` 等 ${names.length} 条` : '')

function constraintLines(groups, rules, clip) {
  if (!rules.length) {
    if (!clip) return []
    const keyed = groups.filter(g => {
      const track = clip.animators[g.uuid]
      return track?.rotation?.length || track?.position?.length
    })
    return keyed.length > 1 ? ['多骨打键，未设约束。若有持续跟随、传动或明确活动边界，优先用 bb_call(name="constraint") 绑定，复核极限姿态。'] : []
  }
  const names = new Map(groups.map(g => [g.uuid,g.name]))
  const labels = [], overlaps = []
  for (const rule of rules) {
    if (!rule || !Object.hasOwn(constraintLabels,rule.type)) continue
    const bone = names.get(rule.bone) ?? '缺失骨骼'
    const axes = [...(typeof rule.axes === 'string' ? rule.axes : 'xyz')].filter(axis => {
      const i = 'xyz'.indexOf(axis)
      return rule.source || rule.min?.[i] != null || rule.max?.[i] != null
    }).join('').toUpperCase()
    const axisLabel = `${bone} ${constraintLabels[rule.type]} ${axes}`
    const source = rule.source && (names.get(rule.source) ?? '缺失驱动骨')
    labels.push(source ? `${axisLabel}←${source}×${rule.ratio ?? 1}` : axisLabel)
    if (!source || !clip) continue
    const rotation = rule.type === 'copy_rotation'
    const keys = clip.animators[rule.bone]?.[rotation ? 'rotation' : 'position']
    // 位置跟随在模型空间解算，不能用同名局部轴直接断定冲突。
    if (!keys?.length) continue
    const shared = rotation ? [...axes].filter(axis => keys.some(k => Number(k.get?.(axis.toLowerCase())) !== 0)).join('') : axes
    if (shared) overlaps.push(`${bone} ${rotation ? '局部旋转' : '模型空间位置'} ${shared}←${source}`)
  }
  const lines = labels.length ? [`约束：${brief(labels)}`] : []
  if (overlaps.length) lines.push(`从动通道也有键：${brief(overlaps)}。复制轴由约束决定，检查重复驱动，保留独立轴。`)
  return lines
}

// 只提示有两段实际长度、连续逐骨打旋转键的链。是否需要固定落点由动作意图决定。
function rotationChains(joints, clip, driven) {
  const rotates = node => node?.uuid && !driven.has(node.uuid) && clip.animators[node.uuid]?.rotation?.length
  const segment = (a,b) => a?.origin && b?.origin && a.origin.some((n,i) => n !== b.origin[i])
  const chains = []
  for (const tip of joints) {
    const mid = tip.parent, base = mid?.parent
    if (!rotates(base) || !rotates(mid) || !segment(base,mid) || !segment(mid,tip)) continue
    chains.push({ base, mid, tip })
  }
  // 连续长链优先展示靠近末端的两段，避免将躯干也列为每条肢体的起点。
  const inner = new Set(chains.map(c => c.mid))
  return chains.filter(c => !inner.has(c.tip)).map(c => `${c.base.name}→${c.mid.name}→${c.tip.name}`)
}

export function rigReport(project, clip) {
  const { groups = [], elements = [] } = project
  const controls = elements.filter(n => n.type === 'null_object' && n.ik_target)
  const rules = Array.isArray(project[constraintKey]) ? project[constraintKey] : []
  const details = constraintLines(groups, rules, clip)
  const status = `组骨骼 ${groups.length} · 工程约束 ${rules.length}`
  if (!clip) {
    const cubes = elements.filter(n => n.type === 'cube')
    const parents = new Set(cubes.map(c => c.parent).filter(p => p && p !== 'root'))
    const unbound = cubes.filter(c => !parents.has(c.parent)).length
    const binding = cubes.length ? ` · 方盒分挂 ${parents.size} 组，未挂组 ${unbound}` : ''
    return { text: [`${status} · IK 目标 ${controls.length}${binding}`, ...details].join('\n') }
  }

  const active = [], idle = [], invalid = [], driven = new Set()
  for (const control of controls) {
    const bones = control.constructor.animator?.getIKChain?.(control)?.bones
    if (!bones || bones.length < 2) invalid.push(control.name)
    else if (!clip.animators[control.uuid]?.position?.length) idle.push(control.name)
    else {
      active.push(`${control.name}→${bones.at(-1).name}`)
      for (const bone of bones.slice(0,-1)) driven.add(bone.uuid)
    }
  }
  const chains = rotationChains([...groups, ...elements.filter(n => n.type === 'locator')], clip, driven)
  const lines = [`${status} · 本片段 IK ${active.length}/${controls.length}${active.length ? '：' + brief(active) : ''}`]
  if (invalid.length) lines.push(`无效骨链：${brief(invalid)}，检查 rig 的 source 和 target。`)
  if (idle.length) lines.push(`本片段未打位置键：${brief(idle)}。需要牵引时用 bb_motion 写 controller 的 position，固定目标也要零偏移键。`)
  if (chains.length) lines.push(`逐骨旋转：${brief(chains)}。若需支撑、抓握或命中落点，用 bb_call(name="rig") 设 IK 并打 controller.position 键；自由摆动可保留 FK。`)
  const preview = !!(controls.length || rules.length || chains.length)
  return { text: [...lines,...details].join('\n'), preview, advisory: !!details.length }
}
