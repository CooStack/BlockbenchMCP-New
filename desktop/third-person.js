// 玩家足底为原点，+X 为物理右侧，-Z 朝前；长度均为模型单位。
export const headHeight = 28
export const thirdView = [-0.9, 0.32, -1]

function standingShoulder(side) {
  return new THREE.Vector3(side === 'right' ? 5 : -5, 22, 0)
}

// 主掌固定后，另一握点在以主掌为球心的球面上，辅助掌则在以肩为球心的球面上。
// 通常选交圆上离原姿态最近的一点，近共线时平滑选向。只绕主掌刚性转动物品。
export function fitSupport(anchor, target, shoulder, reach, bindSpan, scale) {
  const grip = target.clone().sub(anchor)
  const span = grip.length()
  // 原动画主动改变掌距时，在半个掌区内平滑解除约束，避免松手带动物品。
  const drift = Math.abs(span / scale - bindSpan)
  if (drift >= 2 || span < 1e-5) return
  const axis = shoulder.clone().sub(anchor)
  const distance = axis.length()
  if (distance < 1e-5) return
  axis.divideScalar(distance)
  // 刚越过相切点时仍取最近方向，避免交圆消失的一帧突然跳回原角度。
  const miss = Math.max(Math.abs(distance - reach) - span, span - distance - reach)
  let release = Math.max(drift, miss) / 2
  if (release >= 1) return
  const along = Math.max(-span, Math.min(span, (span*span + distance*distance - reach*reach) / (2*distance)))
  const radial = grip.clone().addScaledVector(axis, -grip.dot(axis))
  // 共线时交圆没有唯一最近点。在握距与臂长短边的 1/8 内渐入向前的偏好，
  // 越接近前后轴越偏向下方，避免切换参考轴。只依赖当前姿态，乱序采样也一致。
  const band = Math.min(span, reach) / 8
  const radiusSq = radial.lengthSq()
  if (radiusSq < band * band) {
    const bias = band * (1 - radiusSq / (band * band)) ** 2
    radial.y -= bias * axis.z * axis.z
    radial.z -= bias
    radial.addScaledVector(axis, -radial.dot(axis))
    // 若动画方向正好抵消偏好，平滑退回原握姿，不放大残余浮点噪声。
    release = Math.max(release, 1 - 4 * radial.length() / band)
    if (release >= 1) return new THREE.Matrix4()
  }
  const fitted = radial.setLength(Math.sqrt(span*span - along*along)).addScaledVector(axis, along)
  const turn = swingTo(grip.normalize(), fitted.normalize())
  turn.slerp(new THREE.Quaternion(), release*release*(3-2*release))
  return new THREE.Matrix4().makeTranslation(anchor.x,anchor.y,anchor.z)
    .multiply(new THREE.Matrix4().makeRotationFromQuaternion(turn))
    .multiply(new THREE.Matrix4().makeTranslation(-anchor.x,-anchor.y,-anchor.z))
}

// 使用本帧的实际主掌和校准后握距，辅助臂缩到零时不让无效的目标带动物品。
export function alignGrips(base, primary, support, palmX, bindSpan, scale) {
  const arm = support.matrix
  if (!new THREE.Vector3().setFromMatrixColumn(arm,0).cross(new THREE.Vector3().setFromMatrixColumn(arm,1)).lengthSq()) return
  const anchor = new THREE.Vector3(-palmX,8,0).applyMatrix4(primary.matrix)
  const palm = new THREE.Vector3(palmX,8,0)
  const turn = fitSupport(anchor, palm.clone().applyMatrix4(arm), standingShoulder(support.side), palm.length(), bindSpan, scale)
  if (turn) {
    base.premultiply(turn)
    arm.premultiply(turn)
  }
}

function swingTo(from, to) {
  const swing = new THREE.Quaternion()
  if (from.dot(to) >= -0.999999) return swing.setFromUnitVectors(from, to)
  if (Math.abs(from.x) > Math.abs(from.z)) swing.set(-from.y,from.x,0,0)
  else swing.set(0,-from.z,from.y,0)
  return swing.normalize()
}

// 以主手掌心定物品平移，再解另一臂。只转动肩轴，保留骨架的绕臂扭转。
// 与生成的 Java 一致：正交化前两列，消除父链非均匀缩放造成的剪切。
export function solveShoulder(matrix, side, palmX, support = false) {
  const shoulder = standingShoulder(side)
  const palm = new THREE.Vector3(palmX, 8, 0)
  const target = palm.clone().applyMatrix4(matrix)
  const x = new THREE.Vector3().setFromMatrixColumn(matrix, 0).normalize()
  const z = new THREE.Vector3().crossVectors(x, new THREE.Vector3().setFromMatrixColumn(matrix, 1)).normalize()
  if (!z.lengthSq()) return null
  const rotation = new THREE.Matrix4().makeBasis(x, new THREE.Vector3().crossVectors(z, x), z)
  const direction = target.clone().sub(shoulder)
  // 第一人称的长物品可能把辅助握点推到背后。限制内收方向，避免直臂穿过躯干；
  // 保留原目标计算残差，不把不可达的握点报成已接触。自然垂臂无需强行前举。
  if (support) {
    const inward = side === 'right' ? -direction.x : direction.x
    direction.z = Math.min(direction.z, -Math.max(0, inward, 2 - Math.abs(direction.y)))
  }
  const from = palm.clone().transformDirection(rotation)
  if (direction.lengthSq() > 1e-10) {
    rotation.premultiply(new THREE.Matrix4().makeRotationFromQuaternion(swingTo(from, direction.normalize())))
  }
  matrix.copy(rotation).setPosition(shoulder)
  return palm.applyMatrix4(matrix).sub(target)
}

// 未参与映射的手自然下垂，只作人体比例参照，不给它创建骨骼或轨道。
export function addMannequin(scene, owned, arms, slim) {
  function block(name, size, position, color) {
    const geometry = new THREE.BoxGeometry(...size)
    const material = new THREE.MeshLambertMaterial({ color })
    const mesh = new THREE.Mesh(geometry, material)
    mesh.name = name
    mesh.position.set(...position)
    scene.add(mesh)
    owned.push(geometry, material)
  }
  block('head', [8,8,8], [0,headHeight,0], 0x8798ae)
  block('body', [8,12,4], [0,18,0], 0x445672)
  for (const side of ['right','left']) {
    const sign = side === 'right' ? 1 : -1
    block(side + '_eye', [1.5,0.75,0.1], [sign*2,27.5,-4], 0x27384e)
    block(side + '_leg', [4,12,4], [sign*2,6,0], 0x35435c)
    if (!arms.some(a => a.side === side)) {
      block(side + '_rest', [slim ? 3 : 4,12,4], [sign*(slim ? 5.5 : 6),18,0], 0x65788e)
    }
  }
}
