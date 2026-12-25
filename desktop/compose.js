import { planMotion } from './motion.js'

const help = `动画分层混合、非线性变速与简化。op:plan（默认）只读预演，offset 每页 6 轨；op:apply 把结果烘焙到新片段 name，一次撤销，不改源。
示例：{"name":"mix","layers":[{"clip":"animation.walk","repeat":2},{"clip":"animation.wave","bones":["arm"],"children":true,"start":0.2,"duration":0.8,"mode":"additive","fadeIn":0.1,"fadeOut":0.1,"weight":[[0,0.4],[0.6,1],[1,0.6]],"timeMap":[[0,0],[0.7,0.3],[1,1]]}],"fps":30,"pins":[0.6],"tolerance":{"rotation":0.1}}
layers 从底到顶，clip 填完整动画名或 UUID。enabled:false 跳过。bones 是骨骼或控制器遮罩，children:true 含后代；channels 选 position/rotation/scale。mode:override 覆盖（默认）或 additive 叠加。weight 为 0–1 或 [全层进度,权重] 数组。
range:[源起秒,源止秒]，start 输出起秒，duration 为 repeat 次合计秒数。timeMap 为每轮 [输出进度,源进度] 数组，可倒放或停顿；两类曲线横轴均从 0 递增至 1。fadeIn/fadeOut 单位秒。length 默认最晚结束秒，loop:once/hold/loop。
fps 默认 24（1–120），pins 是简化时保留的输出秒数。tolerance 为每轴采样误差或分通道阈值，省略不简化。只混合局部数值轨和控制器位置，不复制事件或预求解 IK；硬切近似线性过渡。最多 32 层、4096 个采样时刻、16384 输出键。`

const channels = ['position','rotation','scale']
const round = x => +x.toFixed(9)
const lerp = (a,b,t) => (1-t)*a + t*b

function fields(obj, keys, label) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw Error(`${label} 需为对象`)
  for (const k of Object.keys(obj)) if (!keys.includes(k)) throw Error(`${label} 未知字段 ${k}`)
}
function number(value, label, min = 0, max = 10000) {
  if (!Number.isFinite(value) || value < min || value > max) throw Error(`${label} 需在 ${min}–${max} 之间`)
  return value
}
function resolve(list, id, label) {
  if (typeof id !== 'string' || !id.trim()) throw Error(`${label} 需填名称或 UUID`)
  const exact = list.find(node => node.uuid === id)
  if (exact) return exact
  const matches = list.filter(node => node.name === id)
  if (matches.length !== 1) throw Error(`${label}「${id}」匹配 ${matches.length} 项，请核对名称或改用 UUID`)
  return matches[0]
}
function curve(points, label) {
  if (!Array.isArray(points) || points.length < 2 || points.length > 128 || points[0]?.[0] !== 0 || points.at(-1)?.[0] !== 1 ||
      points.some((p,i) => !Array.isArray(p) || p.length !== 2 || !p.every(n => Number.isFinite(n) && n >= 0 && n <= 1) || (i && points[i-1][0] >= p[0]))) {
    throw Error(`${label} 需 2–128 对 [0–1 进度,0–1 数值]，进度从 0 严格递增到 1`)
  }
  return points
}
function at(points, t) {
  const i = points.findIndex(([x]) => x >= t)
  if (i <= 0) return points.at(i)[1]
  const [x,y] = points[i-1], [u,v] = points[i]
  return lerp(y,v,(t-x)/(u-x))
}

function layer(args, index, nodes, outputs) {
  const label = `layers[${index}]`
  fields(args, ['clip','enabled','bones','children','channels','mode','range','start','duration','repeat','weight','timeMap','fadeIn','fadeOut'],label)
  const { enabled=true, children=false, bones, mode='override', repeat=1, fadeIn=0, fadeOut=0, channels:mask=channels } = args
  if (typeof enabled !== 'boolean' || typeof children !== 'boolean') throw Error(`${label} enabled 和 children 须为布尔值`)
  if (!enabled) return
  const clip = resolve(Project.animations,args.clip,`${label}.clip`)
  const {range=[0,clip.length],weight=1,timeMap=[[0,0],[1,1]]} = args
  if (!['override','additive'].includes(mode)) throw Error(`${label}.mode 仅支持 override 或 additive`)
  if (!Array.isArray(range) || range.length !== 2 || !range.every(n=>Number.isFinite(n) && n>=0 && n<=clip.length) || range[0]>range[1]) throw Error(`${label}.range 需在源片段 0–${clip.length} 秒内，倒放请用 timeMap`)
  if (!Number.isInteger(repeat) || repeat<1 || repeat>256) throw Error(`${label}.repeat 需为 1–256 的整数`)
  const start = round(number(args.start ?? 0,`${label}.start`))
  const duration = round(number(args.duration ?? (range[1]-range[0])*repeat,`${label}.duration`,0.001))
  const end = number(round(start+duration),`${label} 结束秒`)
  if (duration/repeat < 0.001 || number(fadeIn,`${label}.fadeIn`) + number(fadeOut,`${label}.fadeOut`) > duration + 1e-9) throw Error(`${label} 每轮至少 0.001 秒，淡入淡出合计不能超过 duration`)
  curve(timeMap,`${label}.timeMap`)
  const weights = typeof weight === 'number' ? [[0,number(weight,`${label}.weight`,0,1)],[1,weight]] : curve(weight,`${label}.weight`)
  if (!Array.isArray(mask) || !mask.length || !mask.every(ch=>channels.includes(ch)) || new Set(mask).size!==mask.length) throw Error(`${label}.channels 需为非空且无重复的变换通道数组`)
  if (bones !== undefined && (!Array.isArray(bones) || !bones.length)) throw Error(`${label}.bones 需为非空数组`)
  const selected = bones && new Set(bones.map(id=>resolve(nodes,id,`${label}.bones`)))
  // 连零位移键也会启用 IK，不为全零权重层生成占位轨道。
  if (weights.every(([,w])=>w===0)) return
  const tracks = []
  for (const node of nodes) {
    let ancestor = node
    if (selected && children) while (ancestor && !selected.has(ancestor)) ancestor = ancestor.parent
    if (selected && !selected.has(ancestor)) continue
    const animator = clip.animators[node.uuid]
    if (!animator) continue
    for (const channel of mask) {
      const keys = animator[channel]
      if (!keys?.length || animator.muted?.[channel]) continue
      const id = `${node.uuid}.${channel}`
      if (channel==='rotation' && animator.rotation_global) throw Error(`${label} ${node.name} 不支持全局旋转，请改用局部旋转`)
      if (typeof animator.interpolate !== 'function') throw Error(`${label} ${node.name} 无法按原生轨道采样`)
      for (const key of keys) {
        if (!Number.isFinite(key.time) || !key.data_points?.length || key.data_points.some(p=>['x','y','z'].some(a=> !Number.isFinite(Number(p[a]))))) throw Error(`${label} ${node.name}.${channel} 仅支持数值键，请先处理表达式`)
      }
      const output = outputs.get(id) ?? {node,channel,inputs:[]}
      outputs.set(id,output)
      tracks.push({animator,keys,output})
    }
  }
  if (!tracks.length) throw Error(`${label} 遮罩范围内没有可用的骨骼或控制器轨道`)
  const result = {clip,tracks,mode,start,end,duration,repeat,fadeIn,fadeOut,timeMap,weights,range}
  for (const t of tracks) t.output.inputs.push({layer:result,animator:t.animator})
  return result
}

// 除均匀采样外，按每段映射反求源键在输出轴的全部落点，保留反向和往返经过的短动作。
function schedule(layers, length, fps, pins) {
  const locked = new Set([0,length,...pins]), extra = new Set(), guards = new Set()
  let work = 0
  for (const {start,end,duration,repeat,fadeIn,fadeOut,weights,timeMap,tracks,range:[a,b]} of layers) {
    locked.add(start).add(end).add(round(start+fadeIn)).add(round(end-fadeOut))
    for (const [x] of weights) locked.add(round(start+x*duration))
    if (!fadeIn && start>0) guards.add(round(start-0.002))
    if (!fadeOut && end<length) guards.add(round(end+0.002))
    const keys = new Set(), cuts = new Set()
    for (const track of tracks) {
      let step=false
      for (const k of [...track.keys].sort((x,y)=>x.time-y.time)) {
        keys.add(k.time)
        if (step || k.data_points.length>1) cuts.add(k.time)
        step = k.interpolation==='step'
      }
    }
    work += keys.size * repeat * (timeMap.length-1)
    if (work > 1000000) throw Error('compose 时间映射计算量过大，请缩小片段、轮数或遮罩范围')
    for (let i=0;i<repeat;i++) {
      const stamp = x=>round(start+duration*(i+x)/repeat)
      if (i) guards.add(round(stamp(0)-0.002))
      for (let j=1;j<timeMap.length;j++) {
        const [x,y] = timeMap[j-1], [u,v] = timeMap[j]
        locked.add(stamp(x)).add(stamp(u))
        if (a===b || y===v) continue
        for (const key of keys) {
          const s = ((key-a)/(b-a)-y)/(v-y)
          if (s<0 || s>1) continue
          const t = stamp(lerp(x,u,s))
          extra.add(t)
          if (cuts.has(key)) guards.add(round(t-0.002)).add(round(t+0.002))
        }
      }
    }
  }
  if (length*fps > 4096 || extra.size>4096 || locked.size>4096) throw Error('compose 超过 4096 个采样时刻，降低 fps 或缩短片段')
  // 强制时刻优先于源键，源键优先于采样网格。避免浮点差造成 motion 拒绝间距恰好 1ms 的键。
  const times = [...locked].sort((a,b)=>a-b)
  if (times.some((t,i)=>i && t-times[i-1]<0.001)) throw Error('pins、层边界或曲线节点间隔不足 0.001 秒，请错开')
  function insert(t) {
    if (t<=0 || t>=length) return
    let lo=0, hi=times.length-1
    while (hi-lo>1) {
      const m=(lo+hi)>>1
      if (times[m]<t) lo=m; else hi=m
    }
    if (t-times[lo]>=0.001 && times[hi]-t>=0.001) times.splice(hi,0,t)
    if (times.length>4096) throw Error('compose 超过 4096 个采样时刻，降低 fps 或缩短片段')
  }
  for (const t of extra) insert(t)
  for (const t of guards) insert(t)
  for (let i=1;i<length*fps;i++) insert(round(i/fps))
  return {times,locked}
}

function frame(layer,time) {
  const {start,end,duration,repeat,timeMap,weights,fadeIn,fadeOut,range} = layer
  if (time<start || time>end) return
  const progress = (time-start)/duration
  const cycles = progress*repeat
  const snapped = Math.abs(cycles-Math.round(cycles))*duration/repeat<1e-9 ? Math.round(cycles) : cycles
  const cycle = Math.min(repeat-1,Math.floor(snapped))
  const phase = time===end ? 1 : snapped-cycle
  const weight = at(weights,progress)*Math.min(1,fadeIn ? (time-start)/fadeIn : 1,fadeOut ? (end-time)/fadeOut : 1)
  if (weight>0) return {time:lerp(range[0],range[1],at(timeMap,phase)),weight,cycle}
}

function read({animator,layer},{node,channel},time) {
  Timeline.time=time
  const values=animator.interpolate(channel,false)
  if (!Array.isArray(values) || values.length!==3 || !values.every(Number.isFinite)) throw Error(`${layer.clip.name} ${node.name}.${channel} ${time}s 插值无效`)
  return values
}

function sample(output, time) {
  const {node,channel,inputs}=output
  const value = Array(3).fill(channel==='scale' ? 1 : 0)
  for (const input of inputs) {
    const {layer}=input
    const f = frame(layer,time)
    if (!f) continue
    // 重复整圈旋转时延续角度，避免在接缝前一小段出现反向急转。
    if (channel==='rotation' && f.cycle && !input.turns) {
      const {range:[a,b],timeMap}=layer
      const first=read(input,output,lerp(a,b,timeMap[0][1]))
      const last=read(input,output,lerp(a,b,timeMap.at(-1)[1]))
      input.turns=last.map((n,i)=>{
        const delta=n-first[i], turn=360*Math.round(delta/360)
        return Math.abs(delta-turn)<1e-6 ? turn : 0
      })
    }
    const values=read(input,output,f.time)
    for (let i=0;i<3;i++) {
      const v=values[i]+(input.turns?.[i]??0)*f.cycle
      if (layer.mode==='override') value[i] = lerp(value[i],v,f.weight)
      else if (channel==='scale') value[i] *= lerp(1,v,f.weight)
      else value[i] += v*f.weight
      if (!Number.isFinite(value[i])) throw Error(`${node.name}.${channel} ${time}s 合成溢出`)
    }
  }
  return {time,value}
}

// 按时间线性重建，任意一轴超差则在最大误差处拆段；用户钉住的事件永不移除。
function simplify(keys,locked,tolerance) {
  if (tolerance===undefined) return keys
  const keep = new Set(), stack=[]
  let prev=0
  keys.forEach(({time},i)=>{
    if (!locked.has(time)) return
    keep.add(i)
    if (i>prev+1) stack.push([prev,i])
    prev=i
  })
  while (stack.length) {
    const [a,b]=stack.pop(), left=keys[a], right=keys[b]
    let split, worst=tolerance
    for (let i=a+1;i<b;i++) {
      const t=(keys[i].time-left.time)/(right.time-left.time)
      for (let j=0;j<3;j++) {
        const err=Math.abs(keys[i].value[j]-lerp(left.value[j],right.value[j],t))
        if (err>worst) { worst=err; split=i }
      }
    }
    if (split!==undefined) {
      keep.add(split)
      stack.push([a,split],[split,b])
    }
  }
  return keys.filter((_,i)=>keep.has(i))
}

function prepare(args) {
  fields(args,['op','name','length','loop','layers','fps','pins','tolerance','offset'],'compose')
  const {op='plan',name,layers:specs,loop='once',fps=24,pins=[],tolerance={},offset=0}=args
  if (!['plan','apply'].includes(op)) throw Error('compose.op 仅支持 plan 或 apply')
  if (typeof name!=='string' || !name.trim()) throw Error('name 需为新动画名称')
  if (!Array.isArray(specs) || !specs.length || specs.length>32) throw Error('layers 需为 1–32 个片段')
  if (!Number.isInteger(fps) || fps<1 || fps>120) throw Error('fps 需为 1–120 的整数')
  if (!Number.isSafeInteger(offset) || offset<0 || (op==='apply' && offset)) throw Error('offset 仅用于 plan，需为非负整数')
  if (typeof tolerance==='number') number(tolerance,'tolerance')
  else {
    fields(tolerance,channels,'tolerance')
    for (const [k,v] of Object.entries(tolerance)) number(v,`tolerance.${k}`)
  }
  const controllers = new Set(globalThis.NullObject?.all ?? [])
  const nodes = [...Group.all,...controllers], outputs = new Map()
  const layers = specs.map((s,i)=>layer(s,i,nodes,outputs)).filter(Boolean)
  if (!layers.length) throw Error('至少启用一个动画层')
  const end = Math.max(...layers.map(l=>l.end))
  const length = round(number(args.length ?? end,'length'))
  if (length<end) throw Error(`length 不能短于最晚结束时刻 ${end} 秒`)
  if (!Array.isArray(pins) || pins.length>4096 || !pins.every(t=>Number.isFinite(t) && t>=0 && t<=length)) throw Error('pins 应为输出片段内的秒数数组，最多 4096 项')
  const {times,locked}=schedule(layers,length,fps,pins.map(round))
  const cost = layers.reduce((sum,l)=>sum+l.tracks.length,0)*times.length
  if (cost>262144) throw Error('compose 超过 262144 次轨道采样，请缩短片段、减少层或缩小遮罩范围')
  const savedTime = Timeline.time, hadValues = Object.hasOwn(Animator,'_last_values'), savedValues = Animator._last_values
  const tracks=[]
  let count=0
  try {
    Animator._last_values = {}
    for (const output of outputs.values()) {
      const {node,channel}=output
      const samples=times.map(t=>sample(output,t))
      const keyframes=simplify(samples,locked,typeof tolerance==='number' ? tolerance : tolerance[channel])
      count+=keyframes.length
      if (count>16384) throw Error('compose 超过 16384 个输出键，请调整 fps、tolerance 或遮罩')
      tracks.push({[controllers.has(node)?'controller':'bone']:node.uuid,channel,keyframes})
    }
  } finally {
    Timeline.time = savedTime
    if (hadValues) Animator._last_values = savedValues
    else delete Animator._last_values
  }
  return {motion:{name,length,loop,tracks},count,samples:times.length,layers:layers.length}
}

export function composeMotion(args) {
  return prepare(args).motion
}

export function registerCompose({add,info,ops}) {
  add('compose',help,args=>{
    const {motion,count,samples,layers} = prepare(args)
    if (args.op==='apply') return ops.motion.run(motion)
    const {name,tracks} = planMotion(motion)
    const {offset=0}=args
    const items=tracks.slice(offset,offset+6).map(({label,keys})=>({
      track:label,keys:keys.length,preview:[...new Set([keys[0],keys[Math.floor(keys.length/2)],keys.at(-1)])].map(k=>[k.time,...k.xyz])
    }))
    const warning=motion.tracks.some(t=>t.controller) ? '控制器键会启用整段 IK，层外零位移仍牵引；请用 rig:true 复核' : undefined
    return info({name,length:motion.length,loop:motion.loop,layers,tracks:tracks.length,samples,keys:count,removed:samples*tracks.length-count,warning,
      offset,next:offset+items.length<tracks.length ? offset+items.length : null,items})
  })
}
