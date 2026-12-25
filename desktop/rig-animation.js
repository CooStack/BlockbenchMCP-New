import { applyConstraints, constraintScope } from './constraints.js'

// Blockbench 在离屏求值时也会创建空轨道和 pre_rotation。采样结束后恢复原对象及姿态。
export function preservePose(...clips) {
  const time = Timeline.time
  const snapshots = [...new Set(clips.filter(Boolean))].map(item => [item, { ...item.animators }])
  const restore = []
  for (const node of [...Group.all, ...Project.elements]) {
    const mesh = node.mesh
    if (!mesh) continue
    for (const key of ['position', 'rotation', 'scale', 'pre_rotation']) {
      const original = mesh[key]
      const value = original?.clone()
      const own = Object.hasOwn(mesh, key)
      restore.push(() => {
        if (value) original.copy(value)
        if (!own) delete mesh[key]
        else if (mesh[key] !== original) mesh[key] = original
      })
    }
  }
  return () => {
    Timeline.time = time
    for (const [item, tracks] of snapshots) {
      for (const key of Object.keys(item.animators)) if (!Object.hasOwn(tracks, key)) delete item.animators[key]
      Object.assign(item.animators, tracks)
    }
    for (const reset of restore) reset()
    Canvas.scene.updateMatrixWorld(true)
  }
}

export function evaluatePose(clip, time, ikTracks = []) {
  Timeline.time = time
  // 原生 NullObject 仅在有选中动画时读取动画位移，不能调用 select() 打断编辑。
  const selected = Animation.selected
  try {
    if (Project.elements.some(node => node.ik_target)) Animation.selected = clip
    Animator.showDefaultPose(true)
    // 专用动画缺少另一侧片段时，仅显示受约束的绑定姿态。
    if (clip) Animator.stackAnimations([clip], false, {}, { effects: false })
    // 仅在按时间递增烘焙时展开原生 IK 欧拉角。限位、比例复制及后续传动必须读取同一连续角，
    // 不能对已经倍率放大的结果再取最短弧，否则会吞掉有意的多圈旋转。
    for (const track of ikTracks) {
      const { rotation } = track.group.mesh
      if (track.lastIK) for (const axis of axes) {
        const turn = 2 * Math.PI
        const delta = track.lastIK[axis] - rotation[axis]
        if (Math.abs(delta) > Math.PI) rotation[axis] += turn * Math.round(delta / turn)
      }
      track.lastIK = rotation.clone()
    }
    applyConstraints()
  } finally {
    if (Animation.selected !== selected) Animation.selected = selected
  }
}

function drivenTracks(clip) {
  const scope = constraintScope()
  const ikBones = new Set()
  for (const node of Project.elements) {
    if (node.type !== 'null_object' || !node.ik_target || !clip.animators[node.uuid]?.position?.length) continue
    const chain = node.constructor.animator.getIKChain(node)
    if (!chain || chain.bones.length < 2) throw Error(`IK「${node.name}」缺少有效骨链，请检查起点和末端`)
    const bones = chain.bones.slice(0, -1)
    if (node.lock_ik_target_rotation && chain.target instanceof Group) bones.push(chain.target)
    for (const group of bones) {
      if (!(group instanceof Group)) throw Error(`IK「${node.name}」导出需要普通组骨骼`)
      if (!scope.has(group)) scope.set(group, new Set())
      scope.get(group).add('rotation')
      ikBones.add(group)
    }
  }
  const tracks = []
  for (const [group, channels] of scope) {
    if (Group.all.filter(g => g.name === group.name).length !== 1) throw Error(`导出需要唯一骨名：${group.name}`)
    for (const channel of channels) tracks.push({group, channel, ik:channel === 'rotation' && ikBones.has(group), keys:{}})
  }
  return tracks
}

function sampleTimes(clip) {
  const rate = Math.max(1, Math.min(144, Number(globalThis.settings?.animation_sample_rate?.value) || clip.snapping || 30))
  if (!Number.isFinite(clip.length) || clip.length < 0 || clip.length > 10000) throw Error(`动画「${clip.name}」时长超出范围`)
  // 不把末帧或短促的接触键吸附到邻近帧；与原生时码精度一致。
  const times = new Set([0, clip.length])
  for (let i = 1; i < clip.length * rate; i++) times.add(i / rate)
  for (const track of Object.values(clip.animators)) {
    for (const {time} of track.keyframes) if (time > 0 && time < clip.length) times.add(time)
  }
  return [...times].sort((a,b) => a-b)
}

const axes = ['x','y','z']
function sampleTrack(track, time) {
  const {group,channel} = track
  const mesh = group.mesh
  const rest = mesh['fix_' + channel]
  const rotation = channel === 'rotation'
  const value = axes.map((axis,i) => {
    let v = mesh[channel][axis] - rest[axis]
    if (rotation) v *= 180 / Math.PI
    // 与基岩及 GeckoLib 的局部动画通道符号约定一致。
    if (i === 0 || (rotation && i === 1)) v = -v
    if (!Number.isFinite(v)) throw Error(`骨骼「${group.name}」${time}s 的 ${channel} 无效`)
    return +v.toFixed(6)
  })
  const stamp = String(+time.toFixed(6))
  track.keys[stamp.includes('.') ? stamp : stamp + '.0'] = value
}

// 只替换导出副本中实际受控的通道。原生 sampleIK 会重置同骨的位移和缩放，
// 且不能反映后置约束，因此在同一轮求值中读取最终局部姿态。
export function compileRigAnimation(clip, compile) {
  const tracks = drivenTracks(clip)
  if (!tracks.length && !Project.elements.some(node => node.ik_target)) return compile(clip)
  // 未启用 IK 的同工程片段也要绕开原生 sampleIK，否则仅检查控制器就会创建空轨。
  const source = Object.create(clip, { sampleIK: {value: () => ({})} })
  if (!tracks.length) return compile(source)
  const restore = preservePose(clip)
  try {
    const output = compile(source)
    const ikTracks = tracks.filter(track => track.ik)
    for (const time of sampleTimes(clip)) {
      evaluatePose(clip, time, ikTracks)
      for (const track of tracks) sampleTrack(track, time)
    }
    for (const {group,channel,keys,ik} of tracks) {
      const values = Object.values(keys)
      const first = values[0]
      const constant = values.every(v => v.every((n,i) => n === first[i]))
      // 无关片段不增加静止空轨，以免覆盖同播的另一段动画。
      if (!ik && constant && first.every(n => !n) && !output.bones?.[group.name]?.[channel]) continue
      const bones = output.bones ??= {}
      if (!Object.hasOwn(bones, group.name)) Object.defineProperty(bones,group.name,{value:{},enumerable:true,writable:true,configurable:true})
      const bone = bones[group.name]
      if (channel === 'rotation') delete bone.relative_to
      bone[channel] = constant ? first : keys
    }
    return output
  } finally {
    restore()
  }
}

export function installRigAnimation() {
  let lastError
  const preview = Blockbench.on('display_animation_frame', () => {
    try {
      if (applyConstraints().size) Canvas.scene.updateMatrixWorld(true)
      lastError = undefined
    } catch (error) {
      if (lastError !== error.message) Blockbench.showQuickMessage(error.message)
      lastError = error.message
    }
  })
  // 菜单单独保存、批量导出和 bb_export 均经过此处；工程快照不调用动画编译器。
  const codec = Codecs.bedrock?.format?.animation_codec
  const original = codec?.compileAnimation
  let active = true
  function compile(clip, ...args) {
    const next = item => original.call(this, item, ...args)
    if (!active || !['bedrock','geckolib_model'].includes(globalThis.Format?.id)) return next(clip)
    return compileRigAnimation(clip, next)
  }
  if (original) codec.compileAnimation = compile
  return () => {
    active = false
    preview?.delete()
    if (codec?.compileAnimation === compile) codec.compileAnimation = original
  }
}
