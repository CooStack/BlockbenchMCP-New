// 单臂代理轨道：位移控制从 ITEM 到目标肩姿的混合，物品在掌心独立转动。
// 参数来自实际玩家层；不根据文件名、片段名或某一帧猜测驱动方式。
const drivers = new WeakMap()
const rad = Math.PI / 180

function storageKey(project) {
  return project.save_path && `blockbench_new.armDrive.v1:${project.save_path}`
}

function validate(project, arms, profile) {
  const {root, grip, ...values} = profile
  const names = ['liftY','liftForward','pitch','yaw','lateralReach','lateralOffset','sweep','cancelYaw','cancelRoll','backPitch','gripBackPitch']
  if (Object.keys(values).length !== names.length || names.some(k => !Number.isFinite(values[k]) || Math.abs(values[k]) > 360)) {
    throw Error(`驱动需指定 root、grip 骨和有限数值 ${names.join('、')}`)
  }
  if (values.liftY <= 0 || values.liftForward <= 0 || values.lateralReach <= 0) throw Error('抬臂距离和侧向臂长须为正数')
  function bone(id) {
    const found = project.groups.filter(g => g.name === id || g.uuid === id)
    if (found.length !== 1 || found[0].export === false) throw Error(`驱动骨 ${id} 缺失、重名或不可导出`)
    return found[0]
  }
  const drive = bone(root), item = bone(grip)
  if (item.parent !== drive || arms.some(({group}) => group === item || group.parent !== drive)) throw Error('手臂与物品握轴必须是驱动骨下的独立子骨')
  for (const node of project.elements) {
    if (node.export === false || arms.some(({group}) => node.parent === group && node.type === 'cube') || !node.mesh?.isMesh) continue
    let group = node.parent
    while (group && group !== 'root' && group !== item) group = group.parent
    if (group !== item) throw Error(`物品几何 ${node.name} 不在握轴下，不能以单一握轴驱动`)
  }
  return {root:drive.uuid, grip:item.uuid, ...values}
}

// 显式设置，隔离工程；有保存路径时仅将本机预览偏好跨重开保留，不写 bbmodel。
export function setDriver({project,arms,config}, profile) {
  const key = storageKey(project)
  if (profile === null) {
    if (key) globalThis.localStorage?.removeItem(key)
    drivers.delete(project)
    return {text:'已清除本机根轨混合配置，第三人称预览已停用。'}
  }
  if (!profile || typeof profile !== 'object') throw Error('根轨混合需 driver 参数，传 null 清除')
  const arm = arms.find(a => a.side === config.primary).group
  const driver = validate(project, arms, profile)
  const entry = {arm:arm.uuid, driver}
  if (key) globalThis.localStorage?.setItem(key, JSON.stringify(entry))
  drivers.set(project, entry)
  return {text:`已配置第三人称根轨混合（${key ? '本机当前工程' : '本次打开期间'}）。仅影响预览，不改模型和导出。`,data:driver}
}

export function projectDriver(project) {
  const key = storageKey(project)
  if (!drivers.has(project)) {
    let entry
    try {
      const raw = key && globalThis.localStorage?.getItem(key)
      if (raw) entry = JSON.parse(raw)
    } catch { /* 缓存不可读不影响原有双视角预览 */ }
    drivers.set(project, entry)
  }
  return drivers.get(project)
}

export function resolveDriver({project, arms, config}) {
  const entry = projectDriver(project)
  const arm = arms.find(a => a.side === config.primary).group
  if (!entry || entry.arm !== arm.uuid) throw Error('第三人称仅支持根轨混合，请按实际玩家层用 third_person 的 op:"driver" 配置当前主臂')
  const profile = validate(project, arms, entry.driver)
  return {profile, root:arm.parent, grip:project.groups.find(g => g.uuid === profile.grip)}
}

// mesh 已完成 GeckoLib→Blockbench 的 X 位移、X/Y 旋转符号转换。
function angles({mesh,rotation}) {
  return ['x','y','z'].map((axis,i) => mesh.rotation[axis] - (mesh.fix_rotation?.[axis] ?? (rotation?.[i] ?? 0) * rad))
}

export function drivePose({profile:p,root,grip}, arm, palmX, shoulder, adjust, base) {
  if (!root.mesh || !grip.mesh || !grip.mesh.matrixWorld.determinant()) throw Error('驱动骨或握轴未就绪，检查骨架与缩放')
  const rest = root.mesh.fix_position ?? new THREE.Vector3(...root.origin).sub(new THREE.Vector3(...(root.parent?.origin ?? [0,0,0])))
  const {x,y,z} = root.mesh.position.clone().sub(rest)
  const [rx,ry,rz] = angles(root), [gx,gy,gz] = angles(grip)
  const sign = arm.side === 'right' ? 1 : -1
  const lift = THREE.MathUtils.clamp(Math.max(y/p.liftY, -z/p.liftForward), 0, 1)
  const offset = p.lateralOffset * lift
  const outward = Math.atan2(x + offset, p.lateralReach - z)
  const pitch = p.pitch * rad - Math.atan2(y, 8-z)
  const yaw = sign * (p.yaw * rad + ry + outward)
  const roll = sign * (rz - Math.atan2(offset, 8))
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI/10,0,0))
  q.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch,yaw,roll,'ZYX')), lift)
  arm.matrix.makeScale(-1,-1,1).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q)).setPosition(shoulder)
  const palm = new THREE.Vector3(palmX,8,0).applyMatrix4(arm.matrix)

  // 掌心已包含肩旋转。物品抵消肩旋转，绕掌心叠加外展、根轨和握轴偏转。
  // 将玩家的 X/Y 翻转和展示位末尾的 Y 半圈合并到预览坐标；左手只换侧，不反射网格。
  const [a,b,c] = (adjust?.rotation ?? [0,0,0]).map(n => n * rad)
  const bend = (v,k) => v > 0 ? v*k : v
  base.makeRotationY(sign * (b - outward*lift*p.sweep - ry + p.cancelYaw*rad*lift))
    .multiply(new THREE.Matrix4().makeRotationZ(sign * (c - rz + p.cancelRoll*rad*lift)))
    .multiply(new THREE.Matrix4().makeRotationX(a + bend(rx,p.backPitch)))
    .multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(bend(gx,p.gripBackPitch),sign*gy,sign*gz,'ZYX')))
    .scale(new THREE.Vector3().setScalar(adjust?.scale ?? 1)).setPosition(palm)
  // 轨道已经驱动真手与物品，剥掉已消费的两层变换，保留握轴下所有独立动画。
  base.multiply(grip.mesh.matrixWorld.clone().invert())
  return lift
}
