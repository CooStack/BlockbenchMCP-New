export const constraintKey = 'blockbench_new_constraints'
export const constraintHelp = `普通骨组约束。空参数列出，items 批量新增，带已有 id 整条替换，remove:[id] 删除。bone（受控）与 source（驱动）填唯一骨名或 UUID。axes 默认 xyz，可选任意非空子集。
copy_position 按模型空间跟随 source 枢轴；copy_rotation 复制相对静止姿态的局部旋转（度）。复制均用 source × ratio（默认 1，负值反向）+ offset（默认 [0,0,0]）。limit_position、limit_rotation 约束相对静止姿态的局部位移、旋转，min/max 至少一端为 XYZ 数组，某轴不限填 null。原生 IK 后先复制再限制；同一骨同类约束不能重复控制同一轴。
先查已有约束。稳定关系在工程内跨片段复用；刚性附着用父子层级，临时接触用片段 IK。示例：从动骨反向半速，局部转角限制在 ±40°，只给 motor 的 Z 旋转打键：
{"name":"constraint","revision":"1","args":{"items":[{"type":"copy_rotation","source":"motor","bone":"lever","axes":"z","ratio":-0.5},{"type":"limit_rotation","bone":"lever","axes":"z","min":[null,null,-40],"max":[null,null,40]}]}}
用最新 revision 写入，再用 bb_render(rig:true) 验证中间帧、到限和回程。`

export const constraintLabels = {
  copy_position: '位置跟随', copy_rotation: '复制旋转',
  limit_position: '限制位移', limit_rotation: '限制旋转'
}

const types = Object.keys(constraintLabels)
const xyz = 'xyz'
const rad = Math.PI / 180

export function listConstraints(project = globalThis.Project) {
  // 即使骨骼已删除，仍可按旧 id 查到和移除失效绑定。
  const items = project?.[constraintKey] ?? []
  if (!Array.isArray(items)) throw Error('工程骨骼约束数据应为数组')
  return structuredClone(items)
}

function vector(value, field, nullable = false) {
  if (!Array.isArray(value) || value.length !== 3 || ![...value].every(n => Number.isFinite(n) || (nullable && n === null))) {
    throw Error(`${field} 需为三个有限数值的 XYZ 数组${nullable ? '，未限制的轴可填 null' : ''}`)
  }
  return [...value]
}

function normalize(item, index, resolve) {
  const label = `items[${index}]`
  if (!types.includes(item?.type)) throw Error(`${label}.type 可选 ${types.join('、')}`)
  const { id, type, axes = xyz, ratio = 1, offset = [0,0,0] } = item
  const copy = type.startsWith('copy_')
  const keys = copy ? ['source','ratio','offset'] : ['min','max']
  for (const key of Object.keys(item)) if (!['id','type','bone','axes',...keys].includes(key)) throw Error(`${label}.${key} 不适用于 ${type}`)
  if (typeof id !== 'string' || !id) throw Error(`${label}.id 需为非空字符串`)
  if (typeof axes !== 'string' || !/^[xyz]+$/.test(axes) || new Set(axes).size !== axes.length) throw Error(`${label}.axes 需为 xyz 的非空子集`)
  const bone = resolve(item.bone, `${label}.bone`)
  const rule = { id, type, bone: bone.uuid, axes }
  if (copy) {
    const source = resolve(item.source, `${label}.source`)
    if (bone === source) throw Error(`${label} 不能复制自身`)
    if (!Number.isFinite(ratio)) throw Error(`${label}.ratio 需为有限数值`)
    Object.assign(rule, { source: source.uuid, ratio, offset: vector(offset, `${label}.offset`) })
  } else {
    for (const key of keys) if (item[key] !== undefined) rule[key] = vector(item[key], `${label}.${key}`, true)
    let bounded = false
    for (const axis of axes) {
      const i = xyz.indexOf(axis), min = rule.min?.[i], max = rule.max?.[i]
      if (min != null && max != null && min > max) throw Error(`${label} 的 ${axis} 轴 min 大于 max`)
      if (min != null || max != null) bounded = true
    }
    if (!bounded) throw Error(`${label} 所选轴至少要有一个 min 或 max 限制`)
  }
  return rule
}

// 保存的绑定仅认 UUID。每次求值检查当前层级，允许改名、撤销及切换工程。
function plan(project, items = project?.[constraintKey] ?? [], edited = new Set()) {
  const scope = new Map(), ordered = []
  if (!Array.isArray(items)) throw Error('工程骨骼约束数据应为数组')
  if (!items.length) return { scope, ordered, rules: [] }
  const groups = project.groups ?? globalThis.Group?.all ?? []
  const byId = new Map(groups.map(g => [g.uuid, g]))
  if (byId.size !== groups.length) throw Error('工程含重复骨骼 UUID')
  const ids = new Set(), checked = new Set(), nodes = new Map()
  function checkHierarchy(bone) {
    const path = new Set()
    for (let p = bone; p && p !== 'root' && !checked.has(p); p = p.parent) {
      if (byId.get(p.uuid) !== p) throw Error(`骨骼「${p.name}」的层级不在当前工程中`)
      if (path.has(p)) throw Error(`骨骼「${p.name}」的父子层级形成循环`)
      path.add(p)
    }
    for (const p of path) checked.add(p)
  }
  const rules = items.map((item, index) => {
    const editing = edited.has(item?.id)
    const rule = normalize(item, index, (id, field) => {
      if (typeof id !== 'string' || !id) throw Error(`${field} 需为骨名或 UUID`)
      if (byId.has(id)) return byId.get(id)
      const matches = editing ? groups.filter(g => g.name === id) : []
      if (!matches.length) throw Error(`${field} 找不到骨骼「${id}」，可用约束 id ${item.id} 修改或删除`)
      if (matches.length > 1) throw Error(`${field} 骨骼「${id}」重名，请用 UUID`)
      return matches[0]
    })
    if (ids.has(rule.id)) throw Error(`约束 id「${rule.id}」重复`)
    ids.add(rule.id)
    const bone = byId.get(rule.bone)
    if (editing && bone.locked) throw Error(`受控骨骼「${bone.name}」已锁定`)
    checkHierarchy(bone)
    if (rule.source) checkHierarchy(byId.get(rule.source))
    if (!nodes.has(bone)) nodes.set(bone, { rotation:{}, position:{} })
    // 模型空间逐轴跟随；非根骨若还有局部行程限制，父变换可能把多个模型轴耦合。
    const node = nodes.get(bone)
    if (rule.type === 'limit_position' && bone.parent && bone.parent !== 'root' && !node.position.x) {
      const job = { bone, channel:'position', axes:xyz, copies:[], limits:[] }
      node.position = { x:job, y:job, z:job }
    }
    return rule
  })

  // 一个任务先完成复制和限位，下游只能读取该轴最终值。全为 null 的限位轴不占用写入权。
  for (const rule of rules) {
    const bone = byId.get(rule.bone)
    const channel = rule.type.endsWith('rotation') ? 'rotation' : 'position'
    for (const axis of rule.axes) {
      const i = xyz.indexOf(axis)
      if (!rule.source && rule.min?.[i] == null && rule.max?.[i] == null) continue
      const job = nodes.get(bone)[channel][axis] ??= { bone, channel, axes:axis, copies:[], limits:[] }
      const bucket = rule.source ? job.copies : job.limits
      if (bucket.some(other => other.axis === axis)) throw Error(`骨骼「${bone.name}」的 ${rule.type} 约束轴重复`)
      bucket.push({ rule, source:byId.get(rule.source), axis, i })
    }
  }

  // 先完成全部局部旋转，枢轴随祖先旋转但不依赖自身旋转。位置还需沿未受控的中间父组向上找。
  const visiting = new Set(), done = new Set()
  function positionPath(bone, axis) {
    for (let p = bone; p && p !== 'root'; p = p.parent) {
      const job = nodes.get(p)?.position[axis]
      if (!job) continue
      visit(job)
      // 纯局部限位不会读取父坐标；未被复制的分量仍要继续追溯祖先平移。
      if (job.copies.some(copy => copy.axis === axis)) return
    }
  }
  function visit(job) {
    if (!job || done.has(job)) return
    const {bone, channel, axes, copies} = job
    if (visiting.has(job)) throw Error(`骨骼「${bone.name}」的父子层级与约束形成循环（${channel}.${axes}）`)
    visiting.add(job)
    for (const {rule, source, axis} of copies) {
      if (channel === 'position') positionPath(bone.parent, axis)
      if (rule.ratio === 0) continue
      if (channel === 'position') positionPath(source, axis)
      else visit(nodes.get(source)?.rotation[axis])
    }
    ordered.push(job)
    if (!scope.has(bone)) scope.set(bone, new Set())
    scope.get(bone).add(channel)
    visiting.delete(job)
    done.add(job)
  }
  for (const channel of ['rotation','position']) {
    for (const node of nodes.values()) for (const job of Object.values(node[channel])) visit(job)
  }
  return { scope, ordered, rules }
}

export function constraintScope(project = globalThis.Project) {
  return plan(project).scope
}

export function changeConstraints({ items = [], remove = [], ...extra } = {}) {
  const project = globalThis.Project
  if (!project) throw Error('当前没有打开的工程')
  if (Object.keys(extra).length || !Array.isArray(items) || !Array.isArray(remove)) throw Error('请使用 items 与 remove 数组编辑约束')
  const current = listConstraints(project)
  if (!items.length && !remove.length) return { text: JSON.stringify(current) }
  if (project.format?.animation_mode === false) throw Error('当前工程格式不支持动画')
  const map = new Map(current.map(rule => [rule.id, rule]))
  for (const id of remove) if (!map.delete(id)) throw Error(`remove 找不到约束「${id}」`)
  const edited = new Set()
  for (const item of items) {
    if (item?.id !== undefined && !map.has(item.id)) throw Error(`找不到约束「${item.id}」，新增请省略 id`)
    const id = item?.id ?? (typeof guid === 'function' ? guid() : crypto.randomUUID())
    if (edited.has(id)) throw Error(`重复修改约束「${id}」`)
    edited.add(id)
    map.set(id, { ...item, id })
  }
  const { rules } = plan(project, [...map.values()], edited)
  if (Undo.current_save) throw Error('请先完成或取消当前编辑')
  Undo.initEdit({ [constraintKey]: true })
  try {
    if (rules.length) project[constraintKey] = rules
    else delete project[constraintKey]
    Undo.finishEdit('骨骼约束')
  } catch (error) {
    if (Undo.current_save) Undo.cancelEdit(true)
    throw error
  }
  if (globalThis.Modes?.animate) Animator.preview()
  return { text: JSON.stringify(rules) }
}

function modelPosition(mesh, root) {
  const pos = mesh.getWorldPosition(mesh.position.clone())
  return root ? root.worldToLocal(pos) : pos
}

function solve({ bone, channel, copies, limits }, root) {
  const mesh = bone.mesh
  const current = mesh[channel], rest = mesh['fix_' + channel]
  const unit = channel === 'rotation' ? rad : 1
  let position
  for (const {rule, source, axis, i} of copies) {
    if (rule.ratio && !source.mesh) throw Error(`驱动骨「${source.name}」尚未就绪`)
    if (channel === 'position') {
      position ??= modelPosition(mesh, root)
      const from = rule.ratio ? modelPosition(source.mesh, root)[axis] : 0
      position[axis] = from * rule.ratio + rule.offset[i]
    } else {
      // 与 BoneAnimator 一致：在静止欧拉角上叠加旋转，避免四元数重分解丢失齿轮圈数。
      const delta = rule.ratio ? source.mesh.rotation[axis] - source.mesh.fix_rotation[axis] : 0
      current[axis] = rest[axis] + delta * rule.ratio + rule.offset[i] * rad
    }
  }
  if (position) {
    if (root) root.localToWorld(position)
    if (mesh.parent) {
      if (!mesh.parent.matrixWorld.determinant()) throw Error(`骨骼「${bone.name}」的父变换不可逆，请检查缩放`)
      mesh.parent.worldToLocal(position)
    }
    mesh.position.copy(position)
  }
  for (const {rule, axis, i} of limits) {
    const low = rest[axis] + (rule.min?.[i] ?? -Infinity) * unit
    const high = rest[axis] + (rule.max?.[i] ?? Infinity) * unit
    current[axis] = Math.min(high, Math.max(low, current[axis]))
  }
  if (![...xyz].every(axis => Number.isFinite(mesh.position[axis]) && Number.isFinite(mesh.rotation[axis]))) throw Error(`骨骼「${bone.name}」约束结果溢出`)
  mesh.updateWorldMatrix(true, false)
}

export function applyConstraints(project = globalThis.Project) {
  const { scope, ordered } = plan(project)
  const before = new Map()
  try {
    for (const node of ordered) {
      const mesh = node.bone.mesh
      if (!mesh) throw Error(`骨骼「${node.bone.name}」尚未就绪`)
      if (!before.has(mesh)) before.set(mesh, [mesh.position.clone(), mesh.rotation.clone()])
      solve(node, project.model_3d)
    }
  } catch (error) {
    for (const [mesh, [position, rotation]] of before) {
      mesh.position.copy(position)
      mesh.rotation.copy(rotation)
    }
    for (const mesh of before.keys()) mesh.updateWorldMatrix(true, false)
    throw error
  }
  return scope
}

export function installConstraints() {
  if (typeof Property === 'undefined' || typeof ModelProject === 'undefined' || !globalThis.Blockbench?.on) return () => {}
  const property = new Property(ModelProject, 'object', constraintKey, { exposed: false, default: () => undefined })
  const create = Blockbench.on('create_undo_save', ({ save, aspects }) => {
    if (aspects?.[constraintKey]) save[constraintKey] = listConstraints()
  })
  const load = Blockbench.on('load_undo_save', ({ save }) => {
    if (!Object.hasOwn(save, constraintKey) || !globalThis.Project) return
    if (save[constraintKey]?.length) Project[constraintKey] = structuredClone(save[constraintKey])
    else delete Project[constraintKey]
  })
  return () => {
    for (const handle of [load, create, property]) handle?.delete()
  }
}
