import { evaluatePose, preservePose } from './rig-animation.js'
import { motion, planMotion } from './motion.js'

const help = `动态 IK 接触锁定、跟随与权重过渡。op:plan（默认）只读试算，op:apply 写已有动画中原生 IK 控制器的 position 数值键，可撤销。示例：
{"op":"plan","clip":"animation.reload","fps":30,"items":[{"controller":"left_grip","range":[0.2,0.8],"target":"socket","offset":[0,1,0],"blendIn":0.1,"blendOut":0.1,"weight":1}]}
range 为片段内起止秒，过渡在区间内。target 取独立骨组或定位器（offset 为其局部偏移）；改用 point:[x,y,z] 锁模型空间固定点；两者都省略则锁区间开始时的实际链末端。weight 为 0–1 或升序 [[绝对秒,权重],…]。同控制器可给多个不相交区间。已有区间内单值键需 replace:true；初次启用 IK 将采样全段原末端，关节朝向需复核。导出随原生 IK 烘焙，目标改动后需重算。`

function check(condition, message) {
  if (!condition) throw Error(message)
}

function fields(value, allowed, label) {
  check(value && typeof value === 'object' && !Array.isArray(value), `${label} 需为对象`)
  for (const key of Object.keys(value)) check(allowed.includes(key), `${label} 未知字段 ${key}`)
}

function resolve(list, id, field) {
  check(typeof id === 'string' && id.trim(), `${field} 需为唯一名称或 UUID`)
  const exact = list.find(node => node.uuid === id)
  if (exact) return exact
  const matches = list.filter(node => node.name === id)
  check(matches.length === 1, `${field}「${id}」${matches.length ? '重名，请用 UUID' : '不存在'}`)
  return matches[0]
}

const within = (n, min, max) => Number.isFinite(n) && n >= min && n <= max
const vec = (v) => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite)
const smooth = t => t >= 1 ? 1 : t * t * (3 - 2 * t)

function interval(item, index, length, targets) {
  const label = `items[${index}]`
  fields(item, ['controller','range','target','point','offset','blendIn','blendOut','weight'], label)
  const { range, point, offset = [0,0,0], blendIn = 0, blendOut = 0, weight = 1 } = item
  check(Array.isArray(range) && range.length === 2 && range.every(t => within(t, 0, length)) && range[1] - range[0] >= 0.001,
    `${label}.range 须为 0–${length}s 内递增的 [起,止]，间隔至少 0.001 秒`)
  const [start,end] = range
  check(within(blendIn,0,length) && within(blendOut,0,length) && blendIn + blendOut <= end - start + 1e-9,
    `${label}.blendIn / blendOut 需非负且总和不超过区间长度`)
  check(vec(offset) && (point === undefined || (vec(point) && item.target === undefined)),
    `${label} 的 point、offset 需为有限 XYZ，point 与 target 互斥`)
  const target = item.target === undefined ? null : resolve(targets, item.target, `${label}.target`)
  check(!target || target.mesh, `${label}.target 尚未就绪`)
  const knots = Array.isArray(weight) ? weight : [[start,weight]]
  check(knots.length && knots.length <= 128 && knots.every((pair,i) => Array.isArray(pair) && pair.length === 2 &&
    within(pair[0],start,end) && within(pair[1],0,1) && (!i || pair[0] > knots[i-1][0])),
    `${label}.weight 需为 0–1 或区间内递增的 [[秒,0–1],…]`)
  const marks = [start,end,start+blendIn,end-blendOut,...knots.map(k=>k[0])]
  function influence(time) {
    const i = knots.findIndex(([t]) => t >= time)
    let value = (i < 0 ? knots.at(-1) : knots[i])[1]
    if (i > 0) {
      const [prev,w] = knots[i-1]
      value = w + (value-w) * (time-prev) / (knots[i][0]-prev)
    }
    if (blendIn) value *= smooth((time-start)/blendIn)
    if (blendOut) value *= smooth((end-time)/blendOut)
    return value
  }
  return { start,end,marks,target,point,offset,influence,blendIn,blendOut }
}

// 采样保留转折点和已有键；仅可丢掉靠近强制时刻的常规采样点，不能吞掉接触边界。
function schedule({segments,old,control,chain}, clip, fps) {
  const {length} = clip
  const times = new Set(), grid = new Set()
  const originals = old.map(k=>k.time)
  const insert = t => {
    const match = originals.find(x => Math.abs(x-t) < 1e-7)
    times.add(match ?? Math.max(0,Math.min(length,+t.toFixed(9))))
  }
  function sample(a,b) {
    check((b-a)*fps <= 4096, '接触采样超过 4096 键，请降低 fps 或缩短片段')
    for (let i=1; i<(b-a)*fps; i++) grid.add(+(a+i/fps).toFixed(9))
  }
  // 例如快速击打的顶点可能只占常规采样网格之间的一帧。
  function landmarks(node,a,b) {
    for (let p=node;p && p!=='root';p=p.parent) {
      for (const key of clip.animators[p.uuid]?.keyframes ?? []) {
        if (within(key.time,a,b)) grid.add(key.time)
      }
    }
  }
  if (!old.length) {
    insert(0); insert(length); sample(0,length)
    landmarks(chain.target,0,length)
    landmarks(control.parent,0,length)
  }
  for (const s of segments) {
    for (const t of s.marks) insert(t)
    for (const t of originals) if (within(t,s.start,s.end)) times.add(t)
    if (old.length) {
      sample(s.start,s.end)
      landmarks(control.parent,s.start,s.end)
    }
    landmarks(s.target,s.start,s.end)
    // 无渐变时在区间外尽早回到原轨，避免首尾键外推把相邻长段一起锁死。
    for (const [t,dir,blend] of [[s.start,-1,s.blendIn],[s.end,1,s.blendOut]]) {
      if (blend || (dir<0 ? t===0 : t===length)) continue
      const guard = Math.max(0,Math.min(length,t+dir/fps))
      if (originals.some(x => (x-t)*dir>0 && Math.abs(x-t) < Math.abs(guard-t)+0.001)) continue
      if (segments.some(other => other !== s && other.start <= Math.max(guard,t) && other.end >= Math.min(guard,t))) continue
      grid.add(+guard.toFixed(9))
    }
  }
  check(times.size<=4096 && grid.size<=16384,'接触时间点过多，请分段或降低 fps')
  const hard = [...times].sort((a,b)=>a-b)
  for (let i=1;i<hard.length;i++) check(hard[i]-hard[i-1] >= 0.001, `${control.name} 的接触边界、权重或旧键相距不足 0.001 秒`)
  let previous = -1
  for (const t of [...grid].sort((a,b)=>a-b)) {
    if (t-previous < 0.001 || hard.some(k=>Math.abs(t-k)<0.001) || originals.some(k=>Math.abs(t-k)<0.001)) continue
    times.add(t); previous=t
  }
  return times
}

function worldPoint(node, offset) {
  const local = new THREE.Vector3(...offset)
  // 定位器的图标缩放随视口变化，不能作为物理尺寸。
  if (node.type === 'locator') return local.applyQuaternion(node.mesh.getWorldQuaternion(new THREE.Quaternion()))
    .add(node.mesh.getWorldPosition(new THREE.Vector3()))
  return node.mesh.localToWorld(local)
}

function sampleFrame(track,time,root,gecko) {
  const {control,old,segments,chain,keyframes} = track
  const segment = segments.find(s=>within(time,s.start-1e-7,s.end+1e-7))
  const {position,fix_position:rest,parent} = control.mesh
  // 原生 NullObject 的目标是父级世界平移 + 世界旋转 × 局部位置，不乘父缩放。
  const pivot = parent.getWorldPosition(new THREE.Vector3())
  const rotation = parent.getWorldQuaternion(new THREE.Quaternion())
  const tip = chain.target.mesh.getWorldPosition(new THREE.Vector3())
  const goal = old.length ? position.clone().applyQuaternion(rotation).add(pivot) : tip.clone()
  if (segment) {
    const { target,point,offset,influence } = segment
    if (!target && !segment.anchor) {
      const p = point ? new THREE.Vector3(...point) : root.worldToLocal(tip.clone())
      segment.anchor = p.add(new THREE.Vector3(...offset))
    }
    const anchor = target ? worldPoint(target,offset) : root.localToWorld(segment.anchor.clone())
    goal.lerp(anchor, influence(Math.max(segment.start, Math.min(segment.end,time))))
    let reach = 0, previous, first
    for (const node of chain.bones) {
      const p = node.mesh.getWorldPosition(new THREE.Vector3())
      if (previous) reach += p.distanceTo(previous)
      else first = p
      previous = p
    }
    const excess = goal.distanceTo(first) - reach
    if (excess > 1e-5 && excess > track.excess) { track.excess = excess; track.peak = time }
  }
  const value = goal.sub(pivot).applyQuaternion(rotation.invert()).sub(rest).toArray()
  check(vec(value), `${control.name} 在 ${time}s 的目标无效，请检查父级缩放与轨道`)
  const key = {time,value,interpolation:'linear'}
  if (gecko) key.easing = 'linear'
  keyframes.push(key)
}

export function contactPlan(args) {
  fields(args,['op','clip','animation_id','items','fps','replace'],'contact')
  const {op='plan',items,replace=false} = args
  check(op==='plan' || op==='apply','contact.op 只能为 plan 或 apply')
  check(typeof replace==='boolean','replace 需为布尔值')
  check(args.clip === undefined || args.animation_id === undefined,'clip 和 animation_id 二选一')
  check(Array.isArray(items) && items.length && items.length<=32,'items 需含 1–32 个接触区间')
  const clip = resolve(Project.animations, args.clip ?? args.animation_id, 'clip')
  const fps = args.fps ?? (clip.snapping || 30)
  check(Number.isInteger(fps) && within(fps,1,144),'fps 需为 1–144 的整数')
  const targets = [...Group.all,...Project.elements.filter(n=>n.type==='locator')]
  const tracks = new Map(), driven = new Set()
  for (const [i,item] of items.entries()) {
    const s = interval(item,i,clip.length,targets)
    const control = resolve(NullObject.all,item.controller,`items[${i}].controller`)
    if (!tracks.has(control)) {
      const chain = control.constructor.animator?.getIKChain?.(control)
      check(!control.locked && control.ik_target && chain?.bones.length>=2 && chain.target?.mesh && chain.bones.every(n=>n.mesh),
        `${control.name} 需为未锁定且已绑定有效链末端的 IK 控制器`)
      check(control.mesh?.fix_position && control.mesh.parent && !clip.animators[control.uuid]?.muted?.position,`${control.name} 位置轨道未就绪或已静音`)
      const old = clip.animators[control.uuid]?.position ?? []
      tracks.set(control,{control,chain,old,segments:[],keyframes:[],excess:0})
      for (const node of chain.bones.slice(0,-1)) {
        check(!driven.has(node), `${node.name} 不能被本批次的多个 IK 控制器同时驱动`)
        driven.add(node)
      }
    }
    const track = tracks.get(control)
    check(track.segments.every(t => t.end < s.start || s.end < t.start),`${control.name} 接触区间不能重叠或共用端点`)
    track.segments.push(s)
  }
  const frames = new Map(), warnings = []
  let count = 0
  for (const track of tracks.values()) {
    const {control,segments,old} = track
    for (const node of [control,...segments.map(s=>s.target)]) {
      for (let p=node;p && p!=='root';p=p.parent) check(!driven.has(p),`${node.name} 位于本批次驱动链内，不能用作跟随参考`)
    }
    if (!old.length) warnings.push(`${control.name} 将全段启用 IK，非接触段按原末端采样，需复核朝向及弯曲方向`)
    const times = schedule(track,clip,fps)
    count += times.size
    check(count<=4096,'接触采样超过 4096 键，请分批或降低 fps')
    for (const time of times) {
      if (!frames.has(time)) frames.set(time,[])
      frames.get(time).push(track)
    }
  }
  const restore = preservePose(clip)
  try {
    for (const time of [...frames.keys()].sort((a,b)=>a-b)) {
      evaluatePose(clip,time)
      Canvas.scene.updateMatrixWorld(true)
      for (const track of frames.get(time)) sampleFrame(track,time,Project.model_3d,Format.id==='geckolib_model')
    }
  } finally { restore() }
  const params = {animation_id:clip.uuid,replace,tracks:[...tracks.values()].map(({control,keyframes})=>({controller:control.uuid,channel:'position',keyframes}))}
  planMotion(params)
  const summary = [...tracks.values()].map(({control,segments,keyframes,peak,excess})=>{
    if (excess) warnings.push(`${control.name} 在 ${peak}s 目标超过链长 ${+excess.toFixed(4)}，缩短目标距离后复核`)
    return {controller:control.name,intervals:segments.length,keys:keyframes.length,first:keyframes[0].value,last:keyframes.at(-1).value}
  })
  return {params,report:{clip:clip.name,fps,keys:count,tracks:summary,warnings}}
}

export function contactMotion(args) { return contactPlan(args).params }

export function registerContact({add,info}) {
  add('contact',help,args=>{
    const {params,report} = contactPlan(args)
    if (args.op!=='apply') return info({op:'plan',...report})
    const result = motion(params)
    result.data.warnings.push(...report.warnings)
    if (report.warnings.length) result.text += '\n'+report.warnings.slice(0,4).join('；')
    return result
  })
}
