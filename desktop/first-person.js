import { addMannequin, alignGrips, solveSupport, standingShoulder } from './third-person.js'
import { drivePose, resolveDriver, setDriver } from './arm-drive.js'
import { fields as formatFields } from './results.js'
import { withViewPose } from './view-animation.js'

// 工程中只保存输入，渲染和导出都从当前骨架重新解算。矩阵按列向量右乘。
export const mappingKey = 'blockbench_new_first_person'
export const units = 16
const sides = ['right', 'left']

// primary 是创作时的物理侧，槽位由持有者的惯用手决定。省略槽位沿用绑定姿态。
function previewHand(primary, hand, mainArm = 'right') {
  if (!sides.includes(mainArm)) throw Error('mainArm 需为 right 或 left')
  if (hand === undefined) hand = primary === mainArm ? 'main' : 'off'
  if (hand !== 'main' && hand !== 'off') throw Error('单个姿态的 hand 需为 main 或 off')
  const holdingSide = hand === 'main' ? mainArm : mainArm === 'right' ? 'left' : 'right'
  const mirrored = holdingSide !== primary
  const label = `${hand === 'main' ? '主手' : '副手'}（${holdingSide === 'right' ? '右' : '左'}）${mirrored ? '镜像' : ''}`
  return { hand, mainArm, holdingSide, mirrored, label }
}

function vector(v, label) {
  if (!Array.isArray(v) || v.length !== 3 || !v.every(n => Number.isFinite(n) && Math.abs(n) <= 1e6)) throw Error(`${label} 需为三个有限数 [x,y,z]，各轴绝对值不超过 1000000`)
  return [...v]
}

function fields(input, keys) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw Error('手臂映射参数需为对象')
  for (const key of Object.keys(input)) if (!keys.includes(key)) throw Error(`手臂映射未知字段 ${key}`)
}

function pose(position, degrees) {
  const angles = degrees.map(n => n * Math.PI / 180)
  return new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...angles, 'ZYX')).setPosition(...position)
}

function armBinding(side, input, project) {
  const arm = typeof input === 'string' ? { bone: input } : input
  fields(arm, ['bone', 'grip', 'rotation'])
  const matches = project.groups.filter(g => g.name === arm.bone || g.uuid === arm.bone)
  if (!arm.bone || matches.length !== 1) throw Error(`${side} 骨骼缺失或重名，请按唯一骨名或 UUID 重新绑定`)
  const group = matches[0]
  if (!/^[-a-zA-Z0-9_.]{1,128}$/.test(group.name) || project.groups.some(g => g !== group && g.name === group.name)) throw Error(`${side} 需要唯一 GeckoLib 骨名（字母、数字、-_.）`)
  for (let g = group; g && g !== 'root'; g = g.parent) if (g.export === false) throw Error(`${side} 骨骼或父组未启用导出`)
  const binding = { bone: group.uuid }
  let grip
  if (arm.grip !== undefined) {
    binding.grip = vector(arm.grip, `${side}.grip`)
    binding.rotation = vector(arm.rotation ?? [0, 0, 0], `${side}.rotation`)
    grip = pose(binding.grip, binding.rotation)
  } else {
    if (arm.rotation !== undefined) throw Error(`${side}.rotation 需配合 grip 使用`)
    const cubes = project.elements.filter(e => e.parent === group && e.type === 'cube')
    const [cube] = cubes
    const [w, h, d] = cube ? cube.to.map((v, i) => v - cube.from[i]) : []
    if (cubes.length !== 1 || ![3, 4].some(n => Math.abs(n - w) < 1e-6) || Math.abs(h - 12) > 1e-6 || Math.abs(d - 4) > 1e-6 || cube.inflate || cube.export === false) {
      throw Error(`${side} 需一个可导出的 4（或 3）×12×4 灰模盒，其他摆法请指定 {bone,grip,rotation}`)
    }
    const offset = cube.origin.map((v, i) => v - group.origin[i])
    const palm = cube.from.map((v, i) => (v + cube.to[i]) / 2 - cube.origin[i])
    palm[1] -= 4
    grip = pose(offset, cube.rotation).multiply(new THREE.Matrix4().makeTranslation(...palm))
  }
  return { side, group, binding, grip }
}

// 用工程静态骨轴和绑定握点求原始掌距，不能取当前时间轴的姿态作为基准。
function bindPoint({group, grip}) {
  const point = new THREE.Vector3().setFromMatrixPosition(grip)
  for (let g = group; g && g !== 'root'; g = g.parent) {
    const parent = g.parent?.origin ?? [0,0,0]
    const offset = g.origin.map((v,i) => v - parent[i])
    point.applyMatrix4(pose(offset, g.rotation ?? [0,0,0]))
  }
  return point
}

function correction(adjust) {
  fields(adjust, ['offset','rotation','scale'])
  if (!Object.keys(adjust).length) return
  const offset = vector(adjust.offset ?? [0,0,0], 'adjust.offset')
  const rotation = vector(adjust.rotation ?? [0,0,0], 'adjust.rotation')
  const scale = adjust.scale ?? 1
  if (!Number.isFinite(scale) || scale < 0.01 || scale > 100) throw Error('adjust.scale 需为 0.01–100 的等比缩放')
  return { offset, rotation, scale }
}

export function correctionMatrix({offset,rotation,scale}) {
  return pose(offset,rotation).scale(new THREE.Vector3().setScalar(scale))
}

// 写入和试摆都只替换指定视角的已传字段；显式空对象恢复该侧默认值。
function adjusted(input, third, adjust) {
  if (!input) throw Error('尚未绑定手臂映射')
  const key = third ? 'thirdAdjust' : 'firstAdjust'
  fields(adjust, ['offset','rotation','scale'])
  const result = {...input}
  if (Object.keys(adjust).length) result[key] = {...input[key], ...adjust}
  else delete result[key]
  return result
}

export function resolveMapping(project = Project, input = project[mappingKey]) {
  if (project.format.id !== 'geckolib_model') throw Error('手臂映射需要 geckolib_model 工程')
  if (!input) throw Error('尚未绑定手臂映射，用 bb_catalog(name="first_person") 或 bb_catalog(name="third_person") 查看参数')
  fields(input, [...sides, 'eye', 'rotation', 'fov', 'aspect', 'slim', 'sleeves', 'primary','firstAdjust','thirdAdjust'])
  const { eye = [0, 8, 16], rotation = [0, 0, 0], fov = 70, aspect = 16 / 9, slim = false, sleeves = true } = input
  if (!Number.isFinite(fov) || fov < 1 || fov > 175) throw Error('垂直 fov 需为 1–175 度')
  if (!Number.isFinite(aspect) || aspect < 0.25 || aspect > 4) throw Error('aspect 需为 0.25–4 的宽高比')
  if (typeof slim !== 'boolean' || typeof sleeves !== 'boolean') throw Error('slim 和 sleeves 需为布尔值')
  const arms = sides.filter(side => input[side] !== undefined).map(side => armBinding(side, input[side], project))
  if (!arms.length || new Set(arms.map(a => a.group)).size !== arms.length) throw Error('请绑定 right 或 left，左右臂不能共用同一骨骼')
  const primary = input.primary ?? arms[0].side
  if (!arms.some(a => a.side === primary)) throw Error('primary 需为已绑定的物理侧 right 或 left')
  const config = { eye: vector(eye, 'eye'), rotation: vector(rotation, 'rotation'), fov, aspect, slim, sleeves, primary }
  for (const arm of arms) config[arm.side] = arm.binding
  const view = pose(config.eye, config.rotation).invert()
  for (const key of ['firstAdjust','thirdAdjust']) if (input[key] !== undefined) {
    const values = correction(input[key])
    if (values) config[key] = values
  }
  const bindSpan = arms.length === 2 ? bindPoint(arms[0]).distanceTo(bindPoint(arms[1])) : undefined
  return { config, arms, view, project, bindSpan }
}

// 原版 ModelPart 的 X、Y 与模型反向；仅转换真手，不再翻转 Gecko 骨架。
function armCenterX(arm, slim) {
  return (arm.side === 'right' ? -1 : 1) * (slim ? 0.5 : 1)
}

export function armMatrix(arm, slim) {
  const centerX = armCenterX(arm, slim)
  return arm.grip.clone().scale(new THREE.Vector3(-1, -1, 1)).multiply(new THREE.Matrix4().makeTranslation(-centerX, -8, 0))
}

// Java / JOML 用列主序，仅平移列从模型单位换算为格。
export function blocks(matrix) {
  return matrix.toArray().map((n, i) => {
    const value = Math.fround(i >= 12 && i < 15 ? n / units : n)
    if (!Number.isFinite(value)) throw Error('映射矩阵含无效数值，请检查工程坐标')
    return value
  })
}

export function mappingInfo(mapping, third = false, options = {}) {
  fields(options, ['hand','mainArm'])
  const { config, arms, project } = mapping
  const info = { ...config }
  const holding = previewHand(config.primary, options.hand, options.mainArm)
  if (options.hand !== undefined || options.mainArm !== undefined) info.preview = holding
  for (const { side, group, binding, grip } of arms) {
    info[side] = { ...binding, bone: group.name, pivotToGrip: grip.toArray().map(v => +v.toFixed(6)) }
  }
  if (third) {
    let driver
    try { driver = resolveDriver(mapping) }
    catch (error) { return {...info, thirdPerson:{unavailable:error.message}} }
    const pose = mappedPose(mapping, driver, holding)
    if (project.model_3d && arms.every(a => a.group.mesh)) {
      info.thirdPerson = withViewPose('tp', () => pose.reference(pose.sync()))
    } else info.thirdPerson = { unavailable:'当前骨架尚未就绪，请在模型加载后重查' }
  }
  return info
}

// 自动回图保留可用的第一人称；主动请求第三人称时必须有有效驱动。
export function autoPreview(result, options = {}) {
  result.firstPersonPreview = {...options}
  try {
    resolveDriver(resolveMapping())
    result.firstPersonPreview.thirdPerson = true
  } catch (error) {
    delete result.firstPersonPreview.thirdPerson
    result.text += `\n仅回传第一人称。第三人称不可用：${error.message}`
  }
  return result
}

export function changeMapping(op, input, third = false, raw = false) {
  if (op === 'driver' && third) {
    fields(input,['driver'])
    return setDriver(resolveMapping(), input.driver)
  }
  if (op !== 'bind' && op !== 'clear' && op !== 'calibrate') throw Error('op 可选 bind、clear、show、code、preview、calibrate')
  const label = third ? '第三人称' : '第一人称'
  if (op === 'calibrate') {
    fields(input,['adjust'])
    if (!Project[mappingKey]) throw Error('尚未绑定手臂映射')
    if (input.adjust === undefined) throw Error('calibrate 需传 adjust，重置仅传 adjust:{}')
    input = adjusted(Project[mappingKey],third,input.adjust)
  }
  if (op === 'clear') fields(input, [])
  const mapping = op === 'clear' ? null : resolveMapping(Project, input)
  if (Undo.current_save) throw Error('请先完成或取消当前编辑')
  Undo.initEdit({ [mappingKey]: true })
  try {
    if (mapping) Project[mappingKey] = mapping.config
    else delete Project[mappingKey]
    Undo.finishEdit(op === 'calibrate' ? `校准${label}持物` : mapping ? '绑定手臂映射' : '解除手臂映射')
  } catch (error) {
    if (Undo.current_save) Undo.cancelEdit(true)
    throw error
  }
  if (!mapping) return {text:'已解除手臂映射'}
  const data = mappingInfo(mapping)
  const details = raw ? JSON.stringify(data) : formatFields(data)
  const text = op === 'calibrate'
    ? `已${input[third?'thirdAdjust':'firstAdjust']?'校准':'重置'}${label}，另一视角与关键帧不变。请重新生成接入代码。\n${details}`
    : `已绑定第一、第三人称 · ${details}\nfirst_person 或 third_person 的 op:"code" 返回同一份接入代码。第三人称另需注册玩家层，查 bb_catalog(name="third_person")。`
  return autoPreview({text, data})
}

// 只借用正式几何及材质，不移动原节点，也不把选择框、骨架控件带进镜头。
export function createFirstPersonScene(project = Project) {
  return createMappedScene(project, false)
}

// 只读对照和两个预览走同一个解算器，不依赖绘图或改动时间轴。
function mappedPose({ project, config, arms: bindings, view, bindSpan }, driver, holding) {
  const base = new THREE.Matrix4()
  const toBlocks = new THREE.Matrix4().makeScale(1 / units, 1 / units, 1 / units)
  const adjust = driver ? config.thirdAdjust : config.firstAdjust
  const correction = !driver && adjust && correctionMatrix(adjust)
  const mirror = holding.mirrored && new THREE.Matrix4().makeScale(-1,1,1)
  const arms = bindings.map(arm => ({...arm, local:armMatrix(arm, config.slim), matrix:new THREE.Matrix4(), visible:true}))
  const primary = arms.find(arm => arm.side === config.primary)
  if (driver && arms[0] !== primary) arms.reverse()
  // 第一人称原版手臂保持原尺寸；只在物品比例变化时围绕各自掌心抵消缩放。
  if (!driver && adjust && adjust.scale !== 1) for (const arm of arms) {
    const x = armCenterX(arm,config.slim)
    arm.local.multiply(new THREE.Matrix4().makeTranslation(x,8,0))
      .scale(new THREE.Vector3().setScalar(1/adjust.scale)).multiply(new THREE.Matrix4().makeTranslation(-x,-8,0))
  }
  // 握点、校准和轨道仍用创作侧。真手改用目标侧的掌心和肩轴，单臂的垂臂也随之换侧。
  if (mirror) for (const arm of arms) arm.side = arm.side === 'right' ? 'left' : 'right'
  const anchor = new THREE.Vector3()
  const local = new THREE.Matrix4()
  let lift
  function sync() {
    const root = project.model_3d
    root.updateWorldMatrix(true, true)
    if (driver) {
      lift = drivePose(driver, primary, armCenterX(primary,config.slim), standingShoulder(primary.side), adjust, base)
      const support = arms[1]
      if (!support) return
      // 双手换侧时，第二握点和网格须一起沿握轴局部 X 翻转，保持掌距。
      if (mirror) {
        const grip = driver.grip.mesh.matrixWorld
        base.multiply(grip).multiply(mirror).multiply(local.copy(grip).invert())
      }
      const x = armCenterX(support, config.slim)
      const target = support.matrix.multiplyMatrices(base, support.group.mesh.matrixWorld).multiply(support.local)
      if (mirror) target.multiply(mirror)
      alignGrips(base, primary, support, x, bindSpan, adjust?.scale ?? 1)
      const gap = solveSupport(target, support.side, x)
      support.visible = !!gap
      return gap?.length()
    }
    base.copy(root.matrixWorld).invert().premultiply(view)
    if (correction) {
      // 围绕本帧主握点修正，转动物品不会把主手甩离握把。
      if (!primary.group.mesh) throw Error('主握点骨已失效，请重新绑定')
      anchor.setFromMatrixPosition(primary.grip).applyMatrix4(primary.group.mesh.matrixWorld).applyMatrix4(base)
      local.makeTranslation(anchor.x,anchor.y,anchor.z).multiply(correction)
      base.premultiply(local.multiply(new THREE.Matrix4().makeTranslation(-anchor.x,-anchor.y,-anchor.z)))
    }
    if (mirror) base.premultiply(mirror)
    base.premultiply(toBlocks)
    for (const arm of arms) {
      if (!arm.group.mesh || !project.groups.includes(arm.group)) throw Error(`${arm.side} 手臂骨已失效，请重新绑定`)
      arm.matrix.multiplyMatrices(base, arm.group.mesh.matrixWorld).multiply(arm.local)
      // 物品在眼/玩家空间反射一次；真手局部再反射一次，保持正手系与正确的绕臂扭转。
      if (mirror) arm.matrix.multiply(mirror)
    }
  }
  // 真手局部 +Y 是肩到手的长轴，不用含横向掌偏移的肩掌连线。
  function raiseDeg(arm = primary) {
    if (!arm.visible) return null
    const cosine = THREE.MathUtils.clamp(-arm.matrix.elements[5], -1, 1)
    return +THREE.MathUtils.radToDeg(Math.acos(cosine)).toFixed(2)
  }
  function reference(supportGapModelUnits) {
    // 剔除编辑器世界变换，直接与玩家层局部矩阵对照。
    const inverse = project.model_3d.matrixWorld.clone().invert()
    return {
      space:'站姿玩家脚底原点 · 列主序，平移为格 · 仅供比对，勿写死为动画',
      ...holding,
      ...(driver && {driver:driver.profile, lift, gripWorld:blocks(base.clone().multiply(driver.grip.mesh.matrixWorld))}),
      itemRoot:blocks(base.clone().multiply(project.model_3d.matrixWorld)),
      arms:arms.map(a => ({side:a.side, bone:a.group.name,
        raiseDeg:raiseDeg(a),
        sampledArm:blocks(inverse.clone().multiply(a.group.mesh.matrixWorld).multiply(a.local)),
        matrix:a.visible ? blocks(a.matrix) : null})),
      bindSpanModelUnits:bindSpan, supportGapModelUnits
    }
  }
  return {arms, base, sync, reference, raiseDeg}
}

export function createMappedScene(project, third, adjust, hand, mainArm) {
  const input = project[mappingKey]
  const mapping = resolveMapping(project, adjust === undefined ? input : adjusted(input,third,adjust))
  const { slim, sleeves, fov, aspect } = mapping.config
  const holding = previewHand(mapping.config.primary, hand, mainArm)
  const pose = mappedPose(mapping, third && resolveDriver(mapping), holding)
  const { arms } = pose
  const scene = new THREE.Scene()
  const camera = third ? new THREE.OrthographicCamera() : new THREE.PerspectiveCamera(fov, aspect, 0.05, 1024)
  const items = new Map()
  const owned = []
  if (third) addMannequin(scene, owned, arms, slim)
  for (const arm of arms) {
    const x = armCenterX(arm, slim)
    arm.model = new THREE.Group()
    arm.model.matrixAutoUpdate = false
    scene.add(arm.model)
    for (const sleeve of sleeves ? [false, true] : [false]) {
      const extra = sleeve ? 0.5 : 0
      const geometry = new THREE.BoxGeometry((slim ? 3 : 4) + extra, 12 + extra, 4 + extra)
      const material = new THREE.MeshLambertMaterial({ color: sleeve ? 0x405674 : 0x7286a2, transparent: sleeve, opacity: sleeve ? 0.34 : 1 })
      const part = new THREE.Mesh(geometry, material)
      part.position.set(x, 4, 0)
      arm.model.add(part)
      owned.push(geometry, material)
    }
  }
  const light = new THREE.DirectionalLight(0xfff8ea, 0.95)
  light.position.set(-4, 7, 3)
  scene.add(light, new THREE.HemisphereLight(0xf0f6ff, 0x9ba8bd, 1.1))
  function sync() {
    const gap = pose.sync()
    for (const arm of arms) {
      arm.model.matrix.copy(arm.matrix)
      arm.model.visible = arm.visible
      arm.model.matrixWorldNeedsUpdate = true
    }
    const live = new Set()
    for (const node of project.elements) {
      const mesh = node.mesh
      if (!mesh?.isMesh || node.export === false || !mesh.visible || arms.some(a => a.group === node.parent && node.type === 'cube')) continue
      let parent = node.parent
      while (parent && parent !== 'root' && parent.export !== false && parent.visibility !== false) parent = parent.parent
      if (parent && parent !== 'root') continue
      live.add(node)
      let copy = items.get(node)
      if (!copy) {
        copy = new THREE.Mesh(mesh.geometry, mesh.material)
        copy.matrixAutoUpdate = false
        items.set(node, copy)
        scene.add(copy)
      }
      copy.geometry = mesh.geometry
      copy.material = mesh.material
      copy.matrix.multiplyMatrices(pose.base, mesh.matrixWorld)
      copy.matrixWorldNeedsUpdate = true
    }
    for (const [node, mesh] of items) if (!live.has(node)) { scene.remove(mesh); items.delete(node) }
    return gap
  }
  return { scene, camera, holding, sync, reference:pose.reference,
    ...(third && {raiseDeg:pose.raiseDeg}),
    dispose() { for (const resource of owned) resource.dispose() } }
}
