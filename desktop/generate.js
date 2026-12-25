import { samplePath } from './curve-path.js'
import { planMotion } from './motion.js'
import { evaluatePose, preservePose } from './rig-animation.js'

const commonHelp = `op:plan（默认）只读预演，op:apply 写入可编辑线性键，一次撤销。name 新建或 animation_id 修改，二选一。start 默认 0 秒，duration 默认 1 秒，fps 默认 24（1–120），loop 可选 once/loop/hold。replace:true 只替换同刻数值键，不清除其他键。每次至多 64 个目标、每轨 3000 段、总计 16384 键。预演用 offset 翻页，每页 6 轨。`
const generateHelp = `程序化动画：${commonHelp}
示例：{"name":"tail","mode":"wave","bones":["tail1","tail2"],"amplitude":[8,16],"axis":"y","phaseDelay":0.08,"duration":1.6,"period":1.6,"loop":"loop"}
bone、bones（有序骨链）或 controller 三选一。channel:rotation/position/scale，轴 axis:x/y/z；amplitude 为标量或每骨一值，base 为 XYZ 基值；phaseDelay 为相邻目标延迟秒数。
wave 链式正弦波、spring 阻尼弹簧、recoil 回弹、noise 平滑噪声用 period 秒；wave 支持 phase 度，spring/recoil 支持 damping，noise 支持整数 seed。rotate 匀速旋转、stagger 依次展开，amplitude 为总变化量。
drag 拖尾、inertia 惯性反向偏移：source:{clip,bone,channel?,axis?,start?} 从已有片段采样局部运动，lag 为跟随时间常数（秒），amplitude 为倍率。
path 路径按弧长采样，points 传相对初始位置的 XYZ 数组，interpolation:linear/catmull/bezier。示例：{"name":"reach","mode":"path","controller":"hand_ik","points":[[0,0,0],[0,2,-1],[0,0,-4]],"interpolation":"bezier"}`
const gaitHelp = `多足步态：${commonHelp}
示例：{"name":"walk","duration":1.2,"legs":[{"foot":"left_foot","phase":0},{"controller":"right_ik","phase":0.5}],"stride":5,"lift":1.5,"stanceRatio":0.62,"body":"torso","bob":0.3,"sway":0.25}
legs 每足用 foot 指定末端骨组或定位器，自动找唯一已有 IK；也可用 controller 直接指定已有 IK。phase 是起始周期进度 [0,1)，默认均分，lift 可逐足设置。无 IK 时请先用 rig 绑定；仅独立滑动足可显式 allowTranslation:true。
原地循环一周期，stride 是角色每周期外部前进距离，direction 是动画位移通道的 [X,Z] 方向，默认 [0,-1]。stanceRatio 为支撑时间占比。ground 指根级目标着地 Y，不填沿用初始高度；body 可配 bob 起伏（默认 lift×0.15）、sway 侧移、roll 摆角（度）。预演 stance 列出支撑区间，使用独立根级控制器，提交后用 bb_render(rig:true) 检查实际伸展和足底接触。`

const common = 'op name animation_id start duration fps loop replace offset'
const modes = {
  wave: 'period phase', spring: 'period damping', recoil: 'period damping', noise: 'period seed',
  rotate: '', stagger: '', inertia: 'source lag', drag: 'source lag', path: 'points interpolation'
}
const tau = Math.PI * 2
const frac = n => n - Math.floor(n)
const round = n => Number(n.toFixed(9))
const smooth = t => t*t*t*(10 + t*(6*t - 15))
const clamp = t => Math.max(0, Math.min(1, t))

function fields(input, allowed, label) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw Error(`${label} 需为对象`)
  const keys = allowed.split(' ')
  for (const k of Object.keys(input)) if (!keys.includes(k)) throw Error(`${label} 不支持字段 ${k}`)
}
function number(v, key, min = -Infinity, max = Infinity) {
  if (!Number.isFinite(v) || v < min || v > max) throw Error(`${key} 需为有限数值，范围 ${min}–${max}`)
  return v
}
function axisIndex(axis) {
  const i = ['x','y','z'].indexOf(axis)
  if (i < 0) throw Error('axis 可选 x、y、z')
  return i
}
function id(v, key) {
  if (typeof v !== 'string' || !v.trim()) throw Error(`${key} 需要名称或 UUID`)
  return v
}
function resolve(list, value, key) {
  id(value, key)
  const exact = list.find(n => n.uuid === value)
  if (exact) return exact
  const matches = list.filter(n => n.name === value)
  if (matches.length !== 1) throw Error(`${key}「${value}」匹配 ${matches.length} 项，请核对名称或改用 UUID`)
  return matches[0]
}

// 保留接触切换、抬脚最高点、折线路径拐点，不把短段硬吸附到帧网格上。
function clock({start = 0, duration = 1, fps = 24}, count) {
  number(start, 'start', 0, 10000)
  number(duration, 'duration', 0.01, 10000 - start)
  number(fps, 'fps', 1, 120)
  const steps = Math.max(4, Math.ceil(duration * fps))
  if (steps > 3000 || (steps + 1) * count > 16384) throw Error('关键帧预算超限，请缩短 duration 或降低 fps')
  const grid = Array.from({length:steps + 1}, (_,i) => duration*i/steps)
  function keys(value, events = []) {
    // 只对时间戳去重；原始解析时刻用于求值，以免把精确折点提前或滞后。
    const required = [...new Map([...events,0,duration].map(t => [round(t),t])).values()]
    const regular = grid.slice(1,-1).filter(t => !required.some(e => Math.abs(e-t) < 0.001001))
    const times = regular.concat(required).sort((a,b) => a-b)
    return times.map(t => ({time:round(start+t),value:value(t).map(round)}))
  }
  return {grid, steps, duration, keys}
}

function pathValues({points,interpolation = 'linear'}, duration) {
  const sampled = samplePath({mode:'path',points,interpolation})
  const path = interpolation === 'linear' ? points.filter((p,i) => !i || p.some((x,j) => x !== points[i-1][j])) : sampled
  const distances = [0]
  for (let i = 1; i < path.length; i++) {
    distances.push(distances[i-1] + Math.hypot(...path[i].map((x,j) => x-path[i-1][j])))
  }
  const length = number(distances.at(-1), '路径长度', 1e-8)
  return {
    events: interpolation === 'linear' ? distances.slice(1,-1).map(d => d/length*duration) : [],
    value(t) {
      if (t <= 0) return path[0]
      if (t >= duration) return path.at(-1)
      const d = length*t/duration
      let l = 0, r = distances.length - 1
      while (r-l > 1) {
        const m = (l+r) >> 1
        if (distances[m] < d) l=m
        else r=m
      }
      const u = (d-distances[l])/(distances[r]-distances[l])
      return path[l].map((x,i) => x + u*(path[r][i]-x))
    }
  }
}

// 写回 Blockbench 本地轨道，只换算角度单位，不使用游戏导出轴符号。
function follow(input, timing) {
  const {source,lag = 0.12} = input
  fields(source,'clip bone channel axis start','source')
  const {channel='rotation',axis=input.axis ?? 'y',start=0} = source
  const clip = resolve(Animation.all,source.clip,'source.clip')
  const bone = resolve(Group.all,source.bone,'source.bone')
  if (!['position','rotation'].includes(channel)) throw Error('source.channel 需为 position 或 rotation')
  axisIndex(axis)
  number(start, 'source.start', 0, clip.length)
  number(lag, 'lag', 0.001, 10000)
  const rest = bone.mesh?.['fix_' + channel]
  if (!rest) throw Error(`驱动骨 ${bone.name} 尚未就绪`)
  const factor = channel === 'rotation' ? 180/Math.PI : 1
  const restore = preservePose(clip)
  let samples
  try {
    samples = timing.grid.map(t => {
      evaluatePose(clip,Math.min(clip.length,start+t))
      return number((bone.mesh[channel][axis]-rest[axis])*factor,'驱动值')
    })
  } finally { restore() }
  // 线性输入的一阶滞后精确离散解。拖尾取跟随量，惯性取跟随量与驱动之差。
  const dt = timing.duration/timing.steps
  const weight = -Math.expm1(-dt/lag)
  let response = samples[0]
  const values = samples.map((x,i) => {
    if (i) response += weight*(samples[i-1]-response) + (1-weight*lag/dt)*(x-samples[i-1])
    return response - (input.mode === 'drag' ? samples[0] : x)
  })
  return t => {
    const f = clamp(t/timing.duration)*timing.steps
    const i = Math.min(timing.steps-1, Math.floor(f))
    return values[i] + (values[i+1]-values[i])*(f-i)
  }
}

function signal(input, timing, delay) {
  const {mode,period=timing.duration,phase=0,damping=5,seed=1} = input
  if (mode === 'drag' || mode === 'inertia') return follow(input,timing)
  if (mode === 'stagger') return t => smooth(clamp(t/(timing.duration-delay)))
  if (mode === 'rotate') return t => clamp(t/(timing.duration-delay))
  number(period,'period',0.001)
  if (period*timing.steps < 4*timing.duration-1e-8) throw Error('每周期至少需要 4 段，请提高 fps 或增大 period')
  if (mode === 'wave') return t => Math.sin(tau*(t/period + number(phase,'phase')/360))
  if (mode === 'noise') {
    if (!Number.isSafeInteger(seed)) throw Error('seed 需为整数')
    const random = i => frac(Math.sin((i+seed)*12.9898)*43758.5453)*2-1
    return t => {
      const j = Math.floor(t/period)
      return random(j) + smooth(frac(t/period))*(random(j+1)-random(j))
    }
  }
  number(damping,'damping',0,10000)
  const w = tau/period
  return t => Math.exp(-damping*Math.max(0,t)) * (mode === 'recoil' ? (t<=0 ? 0 : Math.sin(w*t)) :
    t<=0 ? 1 : Math.cos(w*t) + (damping/w)*Math.sin(w*t))
}

function procedural(input) {
  const {mode,bone,bones,controller,phaseDelay=0} = input
  if (typeof mode !== 'string' || !Object.hasOwn(modes,mode)) throw Error(`mode 可选 ${Object.keys(modes).join('、')}`)
  const path = mode === 'path'
  fields(input,`${common} mode bone bones controller channel phaseDelay ${path?'':'axis amplitude base'} ${modes[mode]}`,'generate')
  if ([bone,bones,controller].filter(v => v!==undefined).length !== 1) throw Error('bone、bones、controller 三选一')
  const targets = bones === undefined ? [controller ?? bone] : bones
  if (!Array.isArray(targets) || !targets.length || targets.length>64) throw Error('bones 需为 1–64 个有序骨名或 UUID')
  targets.forEach(v => id(v,'目标'))
  const channel = input.channel ?? (path || controller !== undefined ? 'position' : 'rotation')
  if (path && channel !== 'position' || mode === 'rotate' && channel !== 'rotation') throw Error(`mode:${mode} 不支持 ${channel}`)
  const timing = clock(input,targets.length)
  const delay = number(phaseDelay,'phaseDelay',0)*(targets.length-1)
  if (delay>=timing.duration && mode!=='wave' && mode!=='noise') throw Error('链末端延迟达到或超过 duration')
  const interval = timing.duration-delay
  const curve = path ? pathValues(input,interval) : null
  const value = path ? null : signal(input,timing,delay)
  const {base = channel === 'scale' ? [1,1,1] : [0,0,0], amplitude = mode==='rotate' ? 360 : 1} = input
  if (!Array.isArray(base) || base.length!==3 || !base.every(Number.isFinite)) throw Error('base 需为 XYZ 数值')
  if (Array.isArray(amplitude) && targets.length!==amplitude.length) throw Error('amplitude 数组长度需与目标数量一致')
  const axis = axisIndex(input.axis ?? 'y')
  return targets.map((target,i) => {
    const amount = number(Array.isArray(amplitude)?amplitude[i]:amplitude,'amplitude')
    const shift = i*phaseDelay
    const events = ['wave','noise'].includes(mode) ? [] : [shift]
    if (path || mode==='stagger' || mode==='rotate') events.push(shift+interval)
    if (path) events.push(...curve.events.map(t => t+shift))
    const keyframes = timing.keys(t => {
      if (path) return curve.value(t-shift)
      const result = base.slice()
      result[axis] += amount*value(t-shift)
      return result
    },events)
    return {...(controller===undefined ? {bone:target} : {controller:target}),channel,keyframes}
  })
}

function footTarget(leg, fallback) {
  if ((leg.foot===undefined)===(leg.controller===undefined)) throw Error('每足需指定 foot 或 controller，二选一')
  const controls = globalThis.NullObject?.all ?? []
  let control
  if (leg.controller!==undefined) control=resolve(controls,leg.controller,'controller')
  else {
    const foot=resolve([...Group.all,...(globalThis.Locator?.all ?? [])],leg.foot,'foot')
    const matches=controls.filter(n => n.ik_target===foot.uuid)
    if (matches.length>1) throw Error(`${foot.name} 匹配多个 IK，请明确指定 controller`)
    control=matches[0]
    if (!control && fallback && Group.all.includes(foot)) return {node:foot,binding:{bone:foot.uuid}}
  }
  if (!control?.ik_target) throw Error(`「${leg.foot ?? leg.controller}」没有 IK 目标，请先用 rig 绑定`)
  const animator=control.constructor.animator
  if (animator?.getIKChain && !(animator.getIKChain(control)?.bones.length>=2)) throw Error(`${control.name} 的 IK 链无效`)
  return {node:control,binding:{controller:control.uuid}}
}

function gait(input) {
  fields(input,`${common} legs stride direction lift stanceRatio ground body sway bob roll allowTranslation`,'gait')
  const {legs,stride=4,direction=[0,-1],lift=1,stanceRatio=0.6,ground,body,sway=0,bob=body===undefined ? 0 : lift*0.15,roll=0,allowTranslation=false} = input
  if (!Array.isArray(legs) || !legs.length || legs.length>64) throw Error('legs 需指定 1–64 条腿')
  if (typeof allowTranslation!=='boolean') throw Error('allowTranslation 需为布尔值')
  number(stride,'stride',0); number(lift,'lift',0); number(stanceRatio,'stanceRatio',0.01,0.99)
  number(sway,'sway'); number(bob,'bob'); number(roll,'roll')
  if (ground!==undefined) number(ground,'ground')
  if (!Array.isArray(direction) || direction.length!==2 || !direction.every(Number.isFinite)) throw Error('direction 需为 [X,Z]')
  const norm = number(Math.hypot(...direction),'direction 长度',1e-8)
  const [x,z]=direction.map(v => v/norm)
  const {keys,duration} = clock(input,legs.length + Number(!!(bob || sway)) + Number(!!roll))
  const driven=new Set()
  const tracks = legs.map((leg,i) => {
    fields(leg,'foot controller phase lift',`legs[${i}]`)
    const {node,binding}=footTarget(leg,allowTranslation)
    const target=node.ik_target || node.uuid
    if (driven.has(target)) throw Error(`legs[${i}] 重复驱动同一只足`)
    driven.add(target)
    const phase=number(leg.phase===undefined ? i/legs.length : leg.phase,'phase',0,1)
    if (phase===1) throw Error('phase 应小于 1')
    const height=number(leg.lift===undefined ? lift : leg.lift,'lift',0)
    const y=ground===undefined ? 0 : ground-number((node.position ?? node.origin)?.[1],'初始高度')
    if (ground!==undefined && node.parent && node.parent!=='root') throw Error('指定 ground 时控制器或滑动足需直属根级')
    const markers=[0,stanceRatio,(1+stanceRatio)/2].map(p => duration*frac(p-phase))
    // 支撑相抵消角色匀速前进；摆动相补全一个步幅。两端速度连续，足高在接触处速度为零。
    const keyframes=keys(t => {
      const p=frac(phase+t/duration), u=clamp((p-stanceRatio)/(1-stanceRatio))
      const d=stride*(stanceRatio/2-p+smooth(u))
      return [x*d,y+height*16*u*u*(1-u)*(1-u),z*d]
    },markers)
    return {...binding,channel:'position',keyframes}
  })
  if (body!==undefined) {
    id(body,'body')
    const events = Array.from({length:7},(_,i) => duration*(i+1)/8)
    if (bob || sway) tracks.push({bone:body,channel:'position',keyframes:keys(t => {
      const a=tau*t/duration, lateral=sway*Math.sin(a)
      return [-z*lateral,-bob*Math.cos(2*a),x*lateral]
    },events)})
    if (roll) tracks.push({bone:body,channel:'rotation',keyframes:keys(t => [0,0,roll*Math.sin(tau*t/duration)],events)})
  } else if (bob || sway || roll) throw Error('bob、sway、roll 需指定 body')
  return tracks
}

export function generateMotion(kind,args={}) {
  if (!['generate','gait'].includes(kind)) throw Error('需指定 generate 或 gait')
  const {op='plan',name,animation_id,replace=false,loop,offset=0} = args
  if (!['plan','apply'].includes(op)) throw Error('op 可选 plan、apply')
  if (typeof replace!=='boolean') throw Error('replace 需为布尔值')
  if (!Number.isInteger(offset) || offset<0 || op==='apply' && offset) throw Error('offset 仅用于预演，需为非负整数')
  if ((name===undefined)===(animation_id===undefined)) throw Error('name 或 animation_id 二选一')
  const result = name!==undefined ? {name:id(name,'name')} : {animation_id:id(animation_id,'animation_id')}
  if (loop!==undefined) result.loop=loop
  else if (kind==='gait' && name!==undefined && !args.start) result.loop='loop'
  const tracks = kind==='gait' ? gait(args) : procedural(args)
  if (tracks.some(t => t.keyframes.length>3001) || tracks.reduce((n,t)=>n+t.keyframes.length,0)>16384) throw Error('加入事件键后超过关键帧预算，请降低 fps')
  for (const track of tracks) {
    track.interpolation='linear'
    if (globalThis.Format?.id==='geckolib_model') track.easing='linear'
  }
  return {...result,replace,tracks}
}

function gaitSummary({legs,start=0,duration=1,stanceRatio=0.6},index,node) {
  if (index>=legs.length) return {}
  const phase=legs[index].phase ?? index/legs.length
  // 支撑跨越片段接缝时拆成两段，便于按实际秒数审查。
  const stance=[-phase,1-phase].map(p=>[Math.max(0,p),Math.min(1,p+stanceRatio)])
    .filter(([a,b])=>b>a).map(span=>span.map(p=>round(start+p*duration)))
  return {stance,driver:node.ik_target ? 'IK' : '滑动足',
    ...(node.parent && node.parent!=='root' && {warning:'非根级目标，需复核父级运动对支撑的影响'})}
}

export function registerGenerate({add,info,ops}) {
  for (const [kind,help] of [['generate',generateHelp],['gait',gaitHelp]]) add(kind,help,(args={}) => {
    const request = generateMotion(kind,args)
    if (args.op==='apply') return ops.motion.run(request)
    const {target,name,tracks,length,loop} = planMotion(request)
    const offset=args.offset ?? 0
    const items = tracks.slice(offset,offset+6).map(({group,channel,keys},index) => ({
      target:group.name,channel,keys:keys.length,replace:keys.filter(k => k.existing).length,
      ...(kind==='gait' && gaitSummary(args,offset+index,group)),
      min:[0,1,2].map(i=>Math.min(...keys.map(k=>k.xyz[i]))),max:[0,1,2].map(i=>Math.max(...keys.map(k=>k.xyz[i]))),
      samples:[keys[0],keys[Math.floor(keys.length/2)],keys.at(-1)].map(k=>[k.time,k.xyz])
    }))
    return info({op:'plan',name:name ?? target.name,length,loop:loop ?? target?.loop ?? 'once',
      ...(kind==='gait' && {speed:(args.stride ?? 4)/(args.duration ?? 1)}),
      keys:tracks.reduce((n,t)=>n+t.keys.length,0),total:tracks.length,offset,items,next:offset+6<tracks.length ? offset+6 : null})
  })
}
