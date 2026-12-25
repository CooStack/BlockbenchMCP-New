import {evaluatePose, preservePose} from './rig-animation.js'

const help = `只读采样 motion_audit：clip 为动画名或 UUID，range:[起秒,止秒] 默认整段，fps 默认 30（1–120），补采关键帧、接触边界及末帧，至多 1201 点。bones 限定动力学和接缝检查的骨骼或定位器。loop 默认只查完整循环；nextClip 比较本段末姿与下一片段起姿、速度。距离为模型单位，角度为度。
contacts:[{bone,range,point?,target?,targetPoint?,axes?,velocity?,tolerance?}]。point 是骨轴局部偏移；无 target 测相对区间首帧滑移（默认 xz），有 target 测与目标点间距（默认 xyz）；velocity 为模型空间额外平移速度。单刻命中可用 [t,t] 和 target。
默认检查已激活 IK、不同父级间可见方盒的采样穿透；collisions:false 关闭，cubes 限定方盒集合，ignorePairs:[[盒A,盒B]] 排除允许搭接。thresholds 可设 slip、contact、reach、ikGap、penetration、step、speed、angularSpeed、velocityJump、angularJump、acceleration、jerk、position、angle、scale、velocity、angularVelocity。连续超限合并；items 列出起止、峰值时刻和对象，offset/limit 翻页，reviewTimes 用于 bb_render 复查。采样间可能漏检，命中及刻意搭接需结合动作判断。
例：{"clip":"animation.walk","fps":60,"contacts":[{"bone":"foot_L","range":[0.12,0.31],"point":[0,-1,0]}],"nextClip":"animation.idle","thresholds":{"slip":0.1}}`

const defaults = {slip:0.1, contact:0.1, reach:0.01, ikGap:0.05, penetration:0.01,
  step:120, speed:Infinity, angularSpeed:Infinity, velocityJump:Infinity, angularJump:Infinity, acceleration:Infinity, jerk:Infinity,
  position:0.01, angle:1, scale:0.01, velocity:1, angularVelocity:30}
const round = n => +n.toFixed(6)
const degrees = 180 / Math.PI
const check = (ok, message) => { if (!ok) throw Error(message) }
const tolerance = n => Number.isFinite(n) && n >= 0
const object = o => o && typeof o === 'object' && !Array.isArray(o)
const vector = (v, key) => {
  check(Array.isArray(v) && v.length === 3 && v.every(Number.isFinite),`${key} 需为有限 XYZ 数组`)
  return new THREE.Vector3(...v)
}

// 取均匀采样与所有事件的并集，避免临近网格的浮点重影放大差分。
function sampleTimes(clip, start, end, fps, contacts) {
  const intervals = Math.ceil((end-start)*fps-1e-9) || 1
  const budget = '采样超过 1201 点，请缩短 range 或降低 fps'
  check(intervals <= 1200, budget)
  const times = new Set([start,end])
  for (const c of contacts) for (const t of c.range) times.add(t)
  for (const track of Object.values(clip.animators)) for (const {time} of track.keyframes ?? []) {
    if (time > start && time < end) times.add(time)
    check(times.size <= 2402,budget)
  }
  for (let i=1; i<intervals; i++) times.add(start+(end-start)*i/intervals)
  const sorted = [...times].sort((a,b)=>a-b)
  const result = []
  for (const t of sorted) {
    if (result.length && t-result.at(-1)<1e-8) continue
    result.push(t)
  }
  check(result.length <= 1201,budget)
  return result
}

function activeIK(clip) {
  const chains = [], driven = new Set()
  for (const control of Project.elements) {
    if (control.type !== 'null_object' || !control.ik_target || !clip.animators[control.uuid]?.position?.length) continue
    const bones = control.constructor.animator?.getIKChain?.(control)?.bones
    check(bones?.length >= 2,`IK「${control.name}」缺少有效骨链，请检查 rig`)
    for (const b of bones.slice(0,-1)) driven.add(b)
    if (control.lock_ik_target_rotation && bones.at(-1).type==='group') driven.add(bones.at(-1))
    chains.push({control,bones})
  }
  return {chains, tracks:[...driven].map(group=>({group}))}
}

// 局部几何包围盒经仿射变换后可为斜平行六面体；使用面法线和棱叉积作分离轴。
function boxSource(cube, index) {
  const positions = cube.mesh?.geometry?.attributes?.position
  check(positions?.count,`方盒「${cube.name}」缺少几何，不能检查穿透`)
  const box = new THREE.Box3().setFromBufferAttribute(positions)
  return {cube,index,center:box.getCenter(new THREE.Vector3()),half:box.getSize(new THREE.Vector3()).multiplyScalar(0.5)}
}

function boxPose({cube,index,center,half},matrix) {
  const p = center.clone().applyMatrix4(matrix)
  const edges = ['x','y','z'].map((key,i)=>new THREE.Vector3().setFromMatrixColumn(matrix,i).multiplyScalar(half[key]))
  const extent = key => Math.abs(edges[0][key])+Math.abs(edges[1][key])+Math.abs(edges[2][key])
  const dx=extent('x'), dy=extent('y'), dz=extent('z')
  check(Number.isFinite(p.x+p.y+p.z+dx+dy+dz),`方盒「${cube.name}」姿态无效`)
  if (Math.abs(matrix.determinant())*half.x*half.y*half.z < 1e-12) return
  return {cube,index,p,edges,min:p.x-dx,max:p.x+dx,dy,dz}
}

function penetration(a,b) {
  const delta = a.p.clone().sub(b.p), axis = new THREE.Vector3()
  const radius = ({edges:e}) => Math.abs(axis.dot(e[0])) + Math.abs(axis.dot(e[1])) + Math.abs(axis.dot(e[2]))
  let depth = Infinity
  function separated(u,v) {
    axis.crossVectors(u,v)
    if (axis.lengthSq()<1e-24) return false
    axis.normalize()
    depth = Math.min(depth, radius(a)+radius(b)-Math.abs(axis.dot(delta)))
    return depth <= 1e-8
  }
  for (const {edges:e} of [a,b]) for (let i=0;i<3;i++) if (separated(e[i],e[(i+1)%3])) return 0
  for (const u of a.edges) for (const v of b.edges) if (separated(u,v)) return 0
  return depth
}

function checkCollisions(boxes,ignore,measure,budget) {
  boxes.sort((a,b)=>a.min-b.min)
  for (let i=0;i<boxes.length;i++) {
    const a=boxes[i]
    for (let j=i+1; j<boxes.length && boxes[j].min<a.max; j++) {
      check(++budget.pairs <= 3000000,'碰撞候选过多，请限定 cubes、range 或关闭 collisions')
      const b=boxes[j]
      if (a.cube.parent === b.cube.parent || Math.abs(a.p.y-b.p.y)>=a.dy+b.dy || Math.abs(a.p.z-b.p.z)>=a.dz+b.dz) continue
      const [left,right] = a.index<b.index ? [a.cube,b.cube] : [b.cube,a.cube]
      if (ignore.has(`${left.uuid}/${right.uuid}`)) continue
      const depth = penetration(a,b)
      if (depth>0) measure('penetration',left,depth,right)
    }
  }
}

// 相对四元数取短弧，避免 ±180° 欧拉跨界和等价整圈产生虚假跳变。
function angular(a,b,dt) {
  const q = b.clone().multiply(a.clone().invert()).normalize()
  const v = new THREE.Vector3(q.x,q.y,q.z)
  const angle = 2*Math.atan2(v.length(),Math.abs(q.w))*degrees
  return v.normalize().multiplyScalar((q.w<0?-angle:angle)/dt)
}

function dynamics(last,pose,measure,bone) {
  const dt = pose.t-last.t
  pose.v = pose.p.clone().sub(last.p).divideScalar(dt)
  pose.w = angular(last.q,pose.q,dt)
  pose.dt = dt
  measure('speed',bone,pose.v.length())
  measure('angularSpeed',bone,pose.w.length())
  measure('step',bone,pose.w.length()*dt)
  if (!last.v) return
  const dv = pose.v.clone().sub(last.v)
  measure('velocityJump',bone,dv.length())
  measure('angularJump',bone,pose.w.distanceTo(last.w))
  pose.a = dv.multiplyScalar(2/(dt+last.dt))
  measure('acceleration',bone,pose.a.length())
  if (last.a) measure('jerk',bone,pose.a.distanceTo(last.a)*3/(dt+last.dt+last.prevDt))
  pose.prevDt = last.dt
}

// 用相邻两段的速度外推端点速度，缩小周期运动在接缝处的一阶采样误差。
function endpoint(samples,atStart) {
  const point = atStart ? samples[0] : samples.at(-1)
  if (samples.length<2) return point
  const a = atStart ? samples[1] : samples.at(-1)
  const b = atStart ? samples[2] : samples.at(-2)
  const end = {...point}
  for (const k of ['v','w']) end[k] = b?.[k] ? a[k].clone().lerp(b[k],-a.dt/(a.dt+b.dt)) : a[k]
  return end
}

function compare(left,right,bone,measure) {
  measure('position',bone,left.p.distanceTo(right.p))
  measure('angle',bone,left.q.angleTo(right.q)*degrees)
  measure('scale',bone,left.s.distanceTo(right.s))
  if (left.v && right.v) {
    measure('velocity',bone,left.v.distanceTo(right.v))
    measure('angularVelocity',bone,left.w.distanceTo(right.w))
  }
}

function audit(args,find) {
  const {clip:id,fps=30,thresholds={},offset=0,limit=12,collisions=true,ignorePairs=[],contacts:requests=[]} = args
  for (const key of Object.keys(args)) check(['clip','range','fps','bones','contacts','collisions','cubes','ignorePairs','loop','nextClip','thresholds','limit','offset'].includes(key),`motion_audit 未知字段 ${key}`)
  check(typeof id==='string' && id.trim(),'clip 需为动画名或 UUID')
  const clip = find(Project.animations,id,'clip')
  const next = args.nextClip===undefined ? null : find(Project.animations,args.nextClip,'nextClip')
  const range = args.range ?? [0,clip.length]
  check(Array.isArray(range) && range.length===2 && range.every(tolerance) && range[1]-range[0]>=1e-6 && range[1]<=clip.length,'range 需在动画内，起秒小于止秒，时长至少 0.000001 秒')
  const [start,end] = range
  const loop = args.loop ?? (clip.loop==='loop' && start===0 && end===clip.length)
  check(typeof collisions==='boolean' && typeof loop==='boolean','collisions 和 loop 须为布尔值')
  check(Number.isInteger(fps) && fps>=1 && fps<=120,'fps 需为 1–120 的整数')
  check(Number.isInteger(offset) && offset>=0 && Number.isInteger(limit) && limit>=1 && limit<=100,'offset 从 0 起，limit 取 1–100 的整数')
  check(object(thresholds) && Object.entries(thresholds).every(([key,n])=>Object.hasOwn(defaults,key) && tolerance(n)),`thresholds 只支持非负数：${Object.keys(defaults).join('、')}`)
  const limits = {...defaults,...thresholds}
  const nodes = [...Group.all,...Project.elements.filter(n=>['locator','armature_bone','null_object','cube'].includes(n.type))]
  const select = (all,list,field) => {
    check(Array.isArray(list) && list.length>0,`${field} 须为非空名称或 UUID 数组`)
    return [...new Set(list.map((id,i)=>find(all,id,`${field}[${i}]`)))]
  }
  const bones = args.bones===undefined ? [...Group.all,...Project.elements.filter(n=>n.type==='armature_bone')] : select(nodes,args.bones,'bones')
  check(Array.isArray(requests) && requests.length<=256,'contacts 需为至多 256 项数组')
  const contacts = requests.map((c,i)=>{
    const label=`contacts[${i}]`
    check(object(c),`${label} 应为对象`)
    for (const key of Object.keys(c)) check(['bone','range','point','target','targetPoint','axes','velocity','tolerance'].includes(key),`${label} 未知字段 ${key}`)
    const target = c.target===undefined ? null : find(nodes,c.target,`${label}.target`)
    const interval = c.range ?? range
    check(Array.isArray(interval) && interval.length===2 && interval.every(tolerance) && start<=interval[0] && interval[0]<=interval[1] && interval[1]<=end,`${label}.range 需在本次采样区间内`)
    check(target || (interval[0]<interval[1] && c.targetPoint===undefined),`${label} 单时刻接触或 targetPoint 需要 target`)
    const axes=c.axes ?? (target?'xyz':'xz')
    check(typeof axes==='string' && /^[xyz]{1,3}$/.test(axes) && new Set(axes).size===axes.length,`${label}.axes 需为 xyz 非空子集`)
    check(c.tolerance===undefined || tolerance(c.tolerance),`${label}.tolerance 需为非负数`)
    const vec=key=>vector(c[key]??[0,0,0],`${label}.${key}`)
    return {bone:find(nodes,c.bone,`${label}.bone`),range:interval,axes,point:vec('point'),target,targetPoint:vec('targetPoint'),velocity:vec('velocity'),tolerance:c.tolerance}
  })
  const times = sampleTimes(clip,start,end,fps,contacts)
  const allCubes = Project.elements.filter(c=>c.type==='cube')
  const cubes = collisions ? (args.cubes===undefined ? allCubes : select(allCubes,args.cubes,'cubes')) : []
  check(Array.isArray(ignorePairs),'ignorePairs 应为方盒对数组')
  const ignore = new Set()
  for (const pair of ignorePairs) {
    check(Array.isArray(pair) && pair.length===2,'ignorePairs 每项应为两个方盒名或 UUID')
    const [a,b] = pair.map(id=>find(allCubes,id,'ignorePairs'))
    ignore.add(`${a.uuid}/${b.uuid}`); ignore.add(`${b.uuid}/${a.uuid}`)
  }
  check(times.length*(nodes.length+contacts.length)<=1000000,'采样量过大，请缩短 range 或降低 fps')
  const sources = cubes.map(boxSource)
  const counts = new Map()
  for (const node of nodes) counts.set(node.name,(counts.get(node.name)??0)+1)
  const name = n=>counts.get(n.name)>1 ? `${n.name}#${n.uuid}` : n.name
  const peaks={}, items=[], ongoing=new Map(), budget={pairs:0}
  let frame=0, time=start, phase='motion'
  function measure(type,bone,value,other,threshold=limits[type],slot='') {
    check(Number.isFinite(value),`${name(bone)} ${time}s ${type} 求值无效`)
    const metric = phase==='motion' ? type : `${phase}.${type}`
    if (!peaks[metric] || value>peaks[metric].value) peaks[metric]={bone:name(bone),...(other && {other:name(other)}),time,value}
    if (value<=threshold+1e-8) return
    const key = `${metric}/${bone.uuid}/${other?.uuid}/${slot}`
    let issue=ongoing.get(key)
    if (!issue || issue.frame!==frame-1) {
      check(items.length<10000,'问题超过 10000 条，请缩小 range 或限定检查对象')
      issue={type:metric,bone:name(bone),...(other && {other:name(other)}),...(slot!=='' && {contact:slot}),from:time,time,value,threshold}
      items.push(issue); ongoing.set(key,issue)
    }
    issue.frame=frame; issue.to=time
    if (value>issue.value) { issue.time=time; issue.value=value }
  }
  const restore = preservePose(clip,next)
  try {
    const ik = activeIK(clip)
    function sample(animation,t,rig) {
      evaluatePose(animation,t,rig.tracks)
      Canvas.scene.updateMatrixWorld(true)
      const root = Project.model_3d?.matrixWorld
      check(!root || root.determinant()!==0,'工程根变换不可逆，请检查缩放')
      const inverse = root ? root.clone().invert() : new THREE.Matrix4()
      const matrix = node=>{
        check(node.mesh?.matrixWorld,`「${node.name}」缺少可采样的变换`)
        return new THREE.Matrix4().multiplyMatrices(inverse,node.mesh.matrixWorld)
      }
      const point = (node,local)=>local ? local.clone().applyMatrix4(matrix(node)) : new THREE.Vector3().setFromMatrixPosition(matrix(node))
      const poses = bones.map(b=>({t,p:point(b),q:b.mesh.quaternion.clone(),s:b.mesh.scale.clone()}))
      if (phase!=='motion') return poses
      for (const [i,c] of contacts.entries()) {
        if (t<c.range[0]-1e-8 || t>c.range[1]+1e-8) continue
        const p = point(c.bone,c.point).addScaledVector(c.velocity,t-c.range[0])
        const anchor = c.target ? point(c.target,c.targetPoint) : (c.anchor ??= p.clone())
        const gap = Math.hypot(...[...c.axes].map(k=>p[k]-anchor[k]))
        measure(c.target?'contact':'slip',c.bone,gap,c.target,c.tolerance,i)
      }
      for (const {control,bones:chain} of rig.chains) {
        const joints=chain.map(b=>point(b)), goal=point(control)
        let length=0
        for (let i=1;i<joints.length;i++) length+=joints[i].distanceTo(joints[i-1])
        measure('reach',control,Math.max(0,goal.distanceTo(joints[0])-length),chain.at(-1))
        measure('ikGap',control,goal.distanceTo(joints.at(-1)),chain.at(-1))
      }
      const boxes=[]
      for (const source of sources) {
        let hidden=false
        for (let node=source.cube.mesh;node;node=node.parent) if (node.visible===false) {hidden=true;break}
        if (hidden || source.cube.visibility===false) continue
        const box=boxPose(source,matrix(source.cube))
        if (box) boxes.push(box)
      }
      checkCollisions(boxes,ignore,measure,budget)
      return poses
    }
    const first=bones.map(()=>[]), last=bones.map(()=>[])
    for (time of times) {
      const poses=sample(clip,time,ik)
      poses.forEach((pose,i)=>{
        if (frame) dynamics(last[i].at(-1),pose,measure,bones[i])
        if (frame<3) first[i].push(pose)
        last[i].push(pose)
        if (last[i].length>3) last[i].shift()
      })
      frame++
    }
    const join = head=>bones.forEach((b,i)=>compare(endpoint(last[i],false),endpoint(head[i],true),b,measure))
    if (loop) {phase='loop'; join(first)}
    if (next) {
      phase='transition'
      const nextRig=activeIK(next), head=bones.map(()=>[])
      const ts=next.length>0 ? sampleTimes(next,0,Math.min(next.length,2/fps),fps,[]).slice(0,3) : [0]
      for (const t of ts) sample(next,t,nextRig).forEach((pose,i)=>{
        if (head[i].length) dynamics(head[i].at(-1),pose,()=>{},bones[i])
        head[i].push(pose)
      })
      join(head)
    }
    for (const p of Object.values(peaks)) {p.value=round(p.value); p.time=round(p.time)}
    const page=items.slice(offset,offset+limit).map(({frame,...item})=>{
      for (const k of ['value','from','to','time']) item[k]=round(item[k])
      return item
    })
    const hints=new Set()
    for (const {type} of page) {
      if (type==='penetration') hints.add('局部复查搭接，调整间隙或用 ignorePairs 标记允许穿插')
      else if (type==='slip' || type==='contact') hints.add('核对局部接触点和根运动补偿，再调接触段控制器')
      else if (type==='reach' || type==='ikGap') hints.add('用 rig:true 看目标、极点、臂展和关节限位')
      else if (type.includes('.')) hints.add('对照两端姿态和切线，调整过渡时长与缓动')
      else hints.add('加密采样复查转向、急停和插值')
    }
    return {clip:clip.name,range,fps,samples:times.length,bones:bones.length,contacts:contacts.length,activeIK:ik.chains.length,collisions,cubes:cubes.length,loop,
      ...(next && {nextClip:next.name}),total:items.length,offset,next:offset+page.length<items.length?offset+page.length:null,
      reviewTimes:[...new Set(page.map(item=>item.time))].sort((a,b)=>a-b).slice(0,16),hints:[...hints],items:page,peaks}
  } finally { restore() }
}

export function registerMotionAudit({add,find,info}) {
  add('motion_audit',help,args=>info(audit(args,find)))
}
