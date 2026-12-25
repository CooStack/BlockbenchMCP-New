import { planMotion } from './motion.js'
import { evaluatePose, preservePose } from './rig-animation.js'

const help = `姿势与动作片段库，按 owner 隔离，同窗口跨工程复用，重载后清空。op 默认 list；name 为库内名称，覆盖用 overwrite:true。
pose 保存当前可见骨架姿态，或指定 clip 和 time 秒采样 IK/约束后的 FK。clip 提取原生骨骼及 IK 控制器轨道，range:[起秒,止秒]，fps 默认 30，采样为数值键。两者可选 bones:[名称或UUID]、channels:[position/rotation/scale]。
例：{"op":"pose","name":"ready","clip":"animation.swing","time":0.2,"bones":["arm"]}；{"op":"clip","name":"cut","clip":"animation.swing","range":[0.2,0.7]}。
plan 只读校验，details:true 附拟写轨道，改 apply 写入。target 已有动画或 newClip 新动画，at 起秒，speed 倍速，replace:true 只覆盖同刻单值键。bones、channels 筛选源；map 按源名称/UUID 映射到目标名称/UUID，null 跳过，未指定同 UUID 优先再同名；mirror:x/y/z 反射运动，左右换骨需显式 map。retarget:local（默认）或 bind 静止坐标系重定向，scale 为位移倍率或 bone 按父子轴距缩放。
例：{"op":"plan","name":"cut","newClip":"other","map":{"arm":"arm_r"},"mirror":"x","retarget":"bind","at":0.1}。
export 配 bb_call 顶层 raw:true 返回完整 JSON，import 的 data 填该对象。remove 删除指定条目。各写操作支持 preview:true 仅校验。`

const axes = ['x','y','z'], channels = ['position','rotation','scale']
const rad = Math.PI / 180, maxKeys = 16384
const object = v => v && typeof v === 'object' && !Array.isArray(v)
const text = v => typeof v === 'string' && v.trim() && v.length <= 256
const vector = (v, n = 3) => Array.isArray(v) && v.length === n && v.every(Number.isFinite)
const seconds = t => Number.isFinite(t) && t >= 0 && t <= 10000
const check = (ok, msg) => { if (!ok) throw Error(msg) }
const quat = e => new THREE.Quaternion().setFromEuler(new THREE.Euler(...e))
const controllers = () => globalThis.NullObject?.all ?? []
const application = ['name','target','newClip','bones','channels','at','speed','scale','map','mirror','retarget','replace','loop','details']
const fields = {
  list:[], pose:['name','clip','time','bones','channels','overwrite'],
  clip:['name','clip','range','fps','bones','channels','overwrite'],
  import:['name','data','overwrite'], export:['name'], remove:['name'], plan:application, apply:application
}

function select(all,bones,find) {
  if (bones === undefined) return all
  check(Array.isArray(bones) && bones.length && bones.length <= 512 && bones.every(text), 'bones 需为 1–512 个名称或 UUID')
  const selected = bones.map(id => find(all,id,'bones'))
  check(new Set(selected).size === selected.length, 'bones 重复指向同一节点')
  return selected
}

// 记录相对静止姿态，不引用源工程对象。父级旋转独立于当前时间轴姿态。
function rest(node) {
  const angles = bone => {
    const rotation = bone.mesh?.fix_rotation
    return rotation ? [rotation.x, rotation.y, rotation.z, rotation.order ?? 'ZYX']
      : [...(bone.rotation ?? [0,0,0]).map(v => v * rad), 'ZYX']
  }
  const parent = new THREE.Quaternion(), visited = new Set([node])
  for (let p = node.parent; p && p !== 'root'; p = p.parent) {
    check(!visited.has(p), `骨骼 ${node.name} 的父级成环`)
    visited.add(p)
    parent.premultiply(quat(angles(p)))
  }
  const point = node.position ?? node.origin, base = node.parent?.origin
  const span = point && base ? Math.hypot(...point.map((v,i) => v - base[i])) : 0
  return {rotation:angles(node), parent:parent.toArray(), span}
}

function validate(entry) {
  check(entry?.version === 1 && ['pose','clip'].includes(entry.kind), 'data 需为 library 导出的 version:1 姿势或片段')
  const {kind, duration, nodes} = entry
  check(seconds(duration) && (kind === 'pose' ? duration === 0 : duration >= 0.001), '动作库 duration 无效')
  check(Array.isArray(nodes) && nodes.length && nodes.length <= 512, '动作库需包含 1–512 个骨骼或控制器')
  let count = 0
  const ids = new Set()
  const clean = nodes.map(node => {
    check(object(node) && text(node.name) && text(node.uuid) && !ids.has(node.uuid), '动作库节点名称或 UUID 无效或重复')
    const {name,uuid,type,rotation,parent,span,tracks} = node
    ids.add(uuid)
    check(type === 'bone' || type === 'controller', `${name} 节点类型无效`)
    check(Array.isArray(rotation) && rotation.length === 4 && vector(rotation.slice(0,3)) &&
      ['XYZ','XZY','YXZ','YZX','ZXY','ZYX'].includes(rotation[3]), `${name} 静止旋转无效`)
    check(vector(parent,4) && Math.abs(Math.hypot(...parent)-1) < 1e-6 && Number.isFinite(span) && span >= 0, `${name} 静止坐标或轴距无效`)
    check(object(tracks) && Object.keys(tracks).length, `${name} 缺少轨道`)
    const data = {}
    for (const [channel, keys] of Object.entries(tracks)) {
      check(channels.includes(channel) && (type === 'bone' || channel === 'position'), `${name} 不支持 ${channel}`)
      check(Array.isArray(keys) && keys.length && (count += keys.length) <= maxKeys, `轨道为空或总键数超过 ${maxKeys}`)
      data[channel] = keys.map((key,i) => {
        check(vector(key,4) && seconds(key[0]) && key[0] <= duration && (!i || key[0] > keys[i-1][0]), `${name}.${channel} 第 ${i+1} 键应为升序 [秒,x,y,z]`)
        return [...key]
      })
      check(keys[0][0] === 0 && keys.at(-1)[0] === duration, `${name}.${channel} 缺少起止采样`)
    }
    return {name,uuid,type,rotation:[...rotation],parent:[...parent],span,tracks:data}
  })
  return {version:1,kind,duration,nodes:clean}
}

function poseValue(node, channel) {
  const mesh = node.mesh, current = mesh?.[channel], base = mesh?.['fix_'+channel]
  check(current && (channel === 'scale' || base), `${node.name} 缺少 ${channel} 静止姿态，请先准备骨架`)
  return axes.map(axis => {
    if (channel === 'scale') return current[axis]
    const delta = current[axis] - base[axis]
    // 这里写回的是 Blockbench 本地关键帧，轴向变换留给游戏格式导出器。
    return channel === 'rotation' ? delta / rad : delta
  })
}

// 优先保留原始时刻（包括非网格短动作）；插值采样不挤入相距不足 1 ms 的键之间。
function sampleTrack(track, channel, start, end, fps, remaining) {
  const times = new Set([start,end])
  for (const key of track[channel]) if (key.time > start && key.time < end) times.add(key.time)
  check(times.size <= remaining && (end-start)*fps <= maxKeys, `采样超出 ${maxKeys} 键预算，缩短区间、减少骨骼或降低 fps`)
  const sorted = [...times].sort((a,b) => a-b), keys = []
  function sample(time) {
    check(keys.length < remaining, `采样超出 ${maxKeys} 键预算，缩短区间、减少骨骼或降低 fps`)
    Timeline.time = time
    const values = track.interpolate(channel, false)
    check(vector(values), `${track.name}.${channel} 在 ${time}s 未得到有效数值`)
    keys.push([time-start,...values])
  }
  for (let i = 0; i < sorted.length; i++) {
    const t = sorted[i], next = sorted[i+1]
    sample(t)
    for (let j = Math.floor((t-start)*fps)+1; start+j/fps < next-0.001; j++) {
      if (start+j/fps > t+0.001) sample(start+j/fps)
    }
  }
  return keys
}

function capture(args, find) {
  const {op, time, fps=30, channels:mask=channels} = args
  check(Format.animation_mode, '当前格式不支持动画')
  const pose = op === 'pose'
  const clip = args.clip !== undefined ? find(Project.animations, args.clip, 'clip')
    : !pose || time !== undefined ? Animation.selected : null
  check(clip || (pose && time === undefined), '请传入 clip 或选中源动画')
  const t = time ?? Timeline.time, range = pose ? [t,t] : args.range ?? [0,clip.length]
  check(vector(range,2) && range.every(seconds) && (!clip || range[1] <= clip.length) && (pose || range[1]-range[0] >= 0.001), 'time 或 range 需在源动画范围内，片段至少 0.001 秒')
  check(Number.isInteger(fps) && fps >= 1 && fps <= 120, 'fps 需为 1–120 的整数')
  const all = pose ? Group.all : [...Group.all,...controllers()]
  const selected = select(all,args.bones,find)
  const [start,end] = range, nodes = [], previousTime = Timeline.time
  const context = Animator.MolangParser?.context, previousClip = context?.animation
  const hadClip = context && Object.hasOwn(context,'animation')
  const last = Animator._last_values
  const restore = pose && clip ? preservePose(clip) : null
  let remaining = maxKeys
  try {
    if (context && clip) context.animation = clip
    if (last) Animator._last_values = {}
    if (restore) evaluatePose(clip,start)
    for (const node of selected) {
      const tracks = {}, track = clip?.animators[node.uuid]
      const type = controllers().includes(node) ? 'controller' : 'bone'
      if (!pose && type === 'bone') track?.getGroup?.()
      for (const channel of mask) {
        if (pose) tracks[channel] = [[0,...poseValue(node,channel)]]
        else if (track?.[channel]?.length) {
          check(channel !== 'rotation' || !track.rotation_global, `${node.name} 为全局旋转，需先转为局部旋转或使用 pose`)
          tracks[channel] = sampleTrack(track,channel,start,end,fps,remaining)
        } else continue
        remaining -= tracks[channel].length
      }
      if (Object.keys(tracks).length) nodes.push({name:node.name,uuid:node.uuid,type,...rest(node),tracks})
      else check(!args.bones, `${node.name} 在指定通道没有源轨道`)
    }
  } finally {
    Timeline.time = previousTime
    if (context && clip) {
      if (hadClip) context.animation = previousClip
      else delete context.animation
    }
    if (last) Animator._last_values = last
    restore?.()
  }
  return validate({version:1,kind:op,duration:end-start,nodes})
}

function transform(source, target, channel, {mirror,retarget,scale=1}) {
  const axis = axes.indexOf(mirror)
  const signs = axes.map((_,i) => axis < 0 || channel === 'scale' ? 1 : (i === axis) === (channel === 'position') ? -1 : 1)
  if (channel === 'scale') return v => v
  const moving = channel === 'position' && source.tracks.position.some(([,x,y,z]) => x || y || z)
  const ratio = !moving ? 1 : scale === 'bone' ? target.span / source.span : scale
  check(Number.isFinite(ratio) && ratio > 0, `${source.name} 缺少有效父子轴距，请指定数值 scale`)
  const local = v => v.map((n,i) => n * signs[i] * ratio)
  if (retarget !== 'bind') return local
  const from = new THREE.Quaternion(...source.parent), to = new THREE.Quaternion(...target.parent).invert()
  if (channel === 'position') return ([x,y,z]) => {
    const p = new THREE.Vector3(x,y,z).applyQuaternion(from)
    if (axis >= 0) p[mirror] *= -1
    p.applyQuaternion(to).multiplyScalar(ratio)
    return p.toArray()
  }
  // 匹配静止坐标时直接保留原欧拉圈数。否则以模型空间的相对旋转重定向。
  const a = source.rotation, b = target.rotation
  const reflect = q => { axes.forEach((k,i) => { q[k] *= signs[i] }); return q }
  if (a[3] === b[3] && signs.every((s,i) => Math.abs(a[i]*s-b[i]) < 1e-9) &&
    1-Math.abs(reflect(from.clone()).dot(to.clone().invert())) < 1e-12) return local
  const tail = quat(a).invert().multiply(from.clone().invert()), dest = to.clone().invert().multiply(quat(b))
  let previous = [0,0,0]
  return v => {
    const absolute = a.map((angle,i) => i === 3 ? angle : angle + v[i]*rad)
    const delta = reflect(from.clone().multiply(quat(absolute)).multiply(tail))
    const e = new THREE.Euler().setFromQuaternion(to.clone().multiply(delta).multiply(dest),b[3])
    // 同一姿态有两组欧拉角，选最接近上一采样的分支，避免跨过中间轴 ±90° 时翻转。
    const choices = [false,true].map(alternate => axes.map((k,i) => {
      const angle = !alternate ? e[k] : b[3][1] === k.toUpperCase() ? Math.PI-e[k] : e[k]+Math.PI
      const n = (angle-b[i])/rad
      return n + Math.round((previous[i]-n)/360)*360
    }))
    const distance = v => Math.hypot(...v.map((n,i) => n-previous[i]))
    previous = distance(choices[0]) <= distance(choices[1]) ? choices[0] : choices[1]
    return previous
  }
}

function plan(entry, args, find) {
  const {target,newClip,at=0,speed=1,scale=1,map={},mirror,retarget='local',replace=false,loop} = args
  check((target === undefined && text(newClip)) || (newClip === undefined && text(target)), '需指定 target 或 newClip，二选一')
  check(seconds(at) && Number.isFinite(speed) && speed > 0, 'at 需为非负秒数，speed 需为正数')
  check(scale === 'bone' || (Number.isFinite(scale) && scale > 0), 'scale 需为正数或 bone')
  check(mirror === undefined || axes.includes(mirror), 'mirror 需为 x、y 或 z')
  check(['bind','local'].includes(retarget), 'retarget 需为 bind 或 local')
  check(object(map) && typeof replace === 'boolean', 'map 应为对象，replace 应为布尔值')
  const mapped = new Map(), used = new Set(), tracks = [], pairs = []
  for (const [key,value] of Object.entries(map)) {
    const src = find(entry.nodes,key,'map 源')
    check(!mapped.has(src) && (value === null || text(value)), `map.${key} 重复或无效`)
    mapped.set(src,value)
  }
  for (const src of select(entry.nodes,args.bones,find)) {
    const selected = Object.entries(src.tracks).filter(([channel]) => !args.channels || args.channels.includes(channel))
    if (!selected.length) continue
    const list = src.type === 'bone' ? Group.all : controllers()
    const id = mapped.has(src) ? mapped.get(src) : list.some(n => n.uuid === src.uuid) ? src.uuid : src.name
    if (id === null) continue
    const dst = find(list,id,'目标节点')
    check(!used.has(dst) && !dst.locked, `${dst.name} 已锁定或多个源映射到同一节点`)
    used.add(dst)
    const bind = rest(dst)
    pairs.push({source:src.name,target:dst.name,type:src.type})
    for (const [channel, keys] of selected) {
      const convert = transform(src,bind,channel,args)
      const keyframes = keys.map(([time,...value]) => ({time:at+time/speed,value:convert(value)}))
      tracks.push({[src.type]:dst.uuid,channel,interpolation:'linear',...(Format.id === 'geckolib_model' && {easing:'linear'}),keyframes})
    }
  }
  const motion = {animation_id:target,name:newClip,replace,loop,tracks}
  const checked = planMotion(motion)
  let keys = 0, replacements = 0, retained = 0
  for (const track of checked.tracks) {
    const existing = checked.target?.animators[track.group.uuid]
    check(track.channel !== 'rotation' || !existing?.rotation_global, `${track.group.name} 目标为全局旋转，需先转为局部旋转`)
    keys += track.keys.length
    const replaced = new Set(track.keys.map(k => k.existing).filter(Boolean))
    replacements += replaced.size
    retained += existing?.[track.channel]?.filter(k => !replaced.has(k) && k.time >= at && k.time <= at+entry.duration/speed).length ?? 0
  }
  const report = {target:checked.target?.name ?? checked.name,range:[at,at+entry.duration/speed],tracks:tracks.length,keys,replacements,retained,pairs}
  if (args.details) report.proposed = tracks
  return {motion,report}
}

function summary(name,entry) {
  const tracks = entry.nodes.flatMap(n => Object.values(n.tracks))
  return {name,kind:entry.kind,duration:entry.duration,nodes:entry.nodes.length,tracks:tracks.length,keys:tracks.reduce((sum,k) => sum+k.length,0)}
}

export function registerLibrary({add,find,info,ops}) {
  const libraries = new Map()
  add('library',help,(args,owner) => {
    const {op='list',name,preview=false,overwrite=false,channels:mask=channels} = args
    check(typeof op === 'string' && Object.hasOwn(fields,op), `op 可选 ${Object.keys(fields).join('、')}`)
    for (const k of Object.keys(args)) check(k === 'op' || k === 'preview' || fields[op].includes(k), `library ${op} 不支持字段 ${k}`)
    check(Array.isArray(mask) && mask.length && mask.every(c => channels.includes(c)) && new Set(mask).size === mask.length, 'channels 需为不重复的 position、rotation、scale 数组')
    const library = libraries.get(owner) ?? new Map()
    if (op === 'list') return info([...library].map(([k,e]) => summary(k,e)))
    check(text(name), 'name 需为 1–256 字符的库内名称')
    check(typeof preview === 'boolean' && typeof overwrite === 'boolean', 'preview 和 overwrite 需为布尔值')
    if (['pose','clip','import'].includes(op)) {
      check(overwrite || !library.has(name), `${name} 已存在，覆盖需 overwrite:true`)
      const entry = op === 'import' ? validate(args.data) : capture(args,find)
      const result = summary(name,entry)
      const others = [...library].filter(([k]) => k !== name)
      check(others.length < 64 && others.reduce((n,[k,e]) => n+summary(k,e).keys,result.keys) <= 65536, '动作库每个 owner 最多 64 项、65536 键，请先导出并移除不用的条目')
      if (!preview) {
        library.set(name,entry)
        libraries.set(owner,library)
      }
      return info({...result,preview})
    }
    const entry = library.get(name)
    check(entry, `动作库里找不到 ${name}，用 op:list 查看`)
    if (op === 'export') return info(structuredClone(entry))
    if (op === 'remove') {
      if (!preview) {
        library.delete(name)
        if (!library.size) libraries.delete(owner)
      }
      return info({name,preview,removed:!preview})
    }
    const {motion,report} = plan(entry,args,find)
    if (op === 'plan' || preview) return info({name,preview:true,...report})
    return ops.motion.run(motion,owner)
  })
}
