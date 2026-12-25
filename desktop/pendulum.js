import {motion,planMotion} from './motion.js'
import {listConstraints} from './constraints.js'

const help=`pendulum 平面定长链自由甩动、重锤和吊坠。op:plan 默认只读，apply 新建一次性动画。示例 {"name":"cast","anchor":"root","tip":"weight","drive":[[0,0,30],[0.4,6,33],[1,2,28]],"angle":-35,"speed":-130,"gravity":160,"floor":5}。用 animation_id 替代 name 可重算同网格的已有前段，保留后段和循环设置。
anchor 为根组，与第一节同轴；沿 tip 向上自动读直链，每节静止向 -Y，tip 为重物质心，仅作末端测点。绑定无旋转、无其他驱动，按 XY 平面求解。drive 填 2–48 个 [秒,轴心X,轴心Y]（绝对位置，从 0 起）；可传 handle 指定 anchor 下独立同轴手柄骨，并在每行追加手柄 Z 角度。angle 初始偏离垂线角度，speed 初始角速度°/s，mass 末端相对质量默认 12，gravity 默认 160 单位/s²，floor 可选质心最低 Y，bounce 默认 0.22。仅重物与水平面碰撞，不解自碰撞或指定目标。返回首撞、链条最大缩距及采样轨迹。用 bb_render 复核实际净空。`
const rad=Math.PI/180
const check=(ok,msg)=>{if(!ok)throw Error(`pendulum: ${msg}`)}
const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const round=n=>+n.toFixed(5)
const wrap=a=>a-360*Math.round(a/360)

// 分量单调 Hermite，停手保持原位，穿过中间控制点时保留同向速度。
function driver(rows,time){
  const i=rows.findIndex((r,k)=>k>0&&r[0]>=time)-1
  if(i<0) return rows.at(-1).slice(1)
  const a=rows[i],b=rows[i+1],dt=b[0]-a[0],u=(time-a[0])/dt
  return a.slice(1).map((v,k)=>{
    const slope=j=>(rows[j+1][k+1]-rows[j][k+1])/(rows[j+1][0]-rows[j][0])
    function tangent(j){
      if(!j||j===rows.length-1) return 0
      const l=slope(j-1),r=slope(j)
      return l*r<=0?0:2*l*r/(l+r)
    }
    return v+(b[k+1]-v)*u*u*(3-2*u)+dt*u*(1-u)*((1-u)*tangent(i)-u*tangent(i+1))
  })
}

export function simulate(lengths,{drive,gravity=160,mass=12,angle=0,speed=0,bounce=0.22,floor=-Infinity,handle}){
  check(Array.isArray(drive)&&drive.length>=2&&drive.length<=48,'drive 需 2–48 个点')
  drive.forEach((row,i)=>check(Array.isArray(row)&&row.length===(handle?4:3)&&row.every(x=>Number.isFinite(x)&&Math.abs(x)<=10000)&&
    (i?row[0]-drive[i-1][0]>=0.015:row[0]===0),'drive 从 0 起，按时间递增，手柄存在时填第 4 项角度'))
  for(const [v,key,min,max] of [[mass,'mass',1,50],[gravity,'gravity',0,4096],[angle,'angle',-360,360],[speed,'speed',-1440,1440],[bounce,'bounce',0,1]])
    check(Number.isFinite(v)&&v>=min&&v<=max,`${key} 需在 ${min}–${max}`)
  check(floor===-Infinity||Number.isFinite(floor),'floor 必须为数值')
  const fps=60,substeps=4,duration=drive.at(-1)[0],ticks=Math.round(duration*fps)*substeps
  check(ticks<=2400&&Math.abs(duration*fps-Math.round(duration*fps))<1e-6,'时长需不超过 10 秒并对齐 60 fps')
  const dt=1/(fps*substeps),n=lengths.length,total=lengths.reduce((a,b)=>a+b,0)
  const weights=[0,...lengths.map((_,i)=>i===n-1?1/mass:1)]
  function init(deg){
    const points=[drive[0].slice(1,3)]
    for(const l of lengths){
      const [x,y]=points.at(-1)
      points.push([x+l*Math.sin(deg*rad),y-l*Math.cos(deg*rad)])
    }
    return points
  }
  let p=init(angle),prev=init(angle-speed*dt),impact,maxSlack=0,peak=0
  check(p[n][1]>=floor-1e-6,'初始重物低于 floor')
  const frames=[]
  for(let tick=0;tick<=ticks;tick++){
    const time=tick/(fps*substeps),[x,y,grip]=driver(drive,time)
    if(tick){
      const old=p
      p=old.map(([a,b],j)=>[a+(a-prev[j][0])*0.9994,b+(b-prev[j][1])*0.9994-gravity*dt*dt])
      prev=old;p[0]=[x,y]
      const incoming=(p[n][1]-prev[n][1])/dt
      const hit=p[n][1]<floor&&incoming<0
      // 质量加权距离约束，正反两遍传力；末端质心受单边接触约束。
      for(let iteration=0;iteration<48;iteration++){
        for(let j=0;j<n;j++){
          const i=iteration%2?n-1-j:j,a=p[i],b=p[i+1],len=dist(a,b)
          check(len>1e-9,'链节折叠，请放慢驱动或增加链长')
          const fraction=(len-lengths[i])/len/(weights[i]+weights[i+1])
          for(let k=0;k<2;k++){
            const correction=(b[k]-a[k])*fraction
            a[k]+=weights[i]*correction;b[k]-=weights[i+1]*correction
          }
        }
        p[n][1]=Math.max(floor,p[n][1])
      }
      if(hit&&p[n][1]===floor){
        if(!impact&&incoming< -1) impact={time:round(time),vy:round(incoming)}
        prev[n][1]=floor+Math.min(0,incoming+1)*bounce*dt
        prev[n][0]=p[n][0]+(prev[n][0]-p[n][0])*0.9
      }
    }
    if(tick%substeps&&impact?.time!==round(time)) continue
    let heading=0,tx=x,ty=y
    const angles=lengths.map((l,i)=>{
      const a=p[i],b=p[i+1],theta=Math.atan2(b[0]-a[0],a[1]-b[1])/rad
      const previous=frames.at(-1)?.angles[i]??(i?0:angle)
      const delta=previous+wrap(theta-heading-previous)
      if(i) peak=Math.max(peak,Math.abs(wrap(delta)))
      heading=theta;tx+=l*Math.sin(theta*rad);ty-=l*Math.cos(theta*rad)
      return round(delta)
    })
    check(ty>=floor-0.03,'当前驱动无法保持末端最低高度，请调高轴心或降低 floor')
    const reach=dist([tx,ty],[x,y]);maxSlack=Math.max(maxSlack,total-reach)
    frames.push({time,x,y,grip,angles,tip:[tx,ty],reach})
  }
  return {frames,impact,maxSlack:round(maxSlack),peak:round(peak),total}
}

export function registerPendulum({add,info}){
  add('pendulum',help,({op='plan',name,animation_id,anchor,tip,...options})=>{
    check(['plan','apply'].includes(op),'仅支持 plan 和 apply')
    for(const k of Object.keys(options)) check(['drive','angle','speed','mass','gravity','handle','bounce','floor'].includes(k),`未知参数 ${k}`)
    function bone(id){
      const matches=Group.all.filter(g=>g.name===id||g.uuid===id)
      check(typeof id==='string'&&id&&matches.length===1,`找不到唯一骨组 ${id}`)
      return matches[0]
    }
    const base=bone(anchor),end=bone(tip),handle=options.handle===undefined?null:bone(options.handle)
    check(!base.parent||base.parent==='root','anchor 必须位于根级')
    const chain=[]
    for(let g=end;g!==base;g=g.parent){
      check(g&&g!=='root'&&chain.length<18,'tip 需位于 anchor 下方，最多 17 节')
      chain.unshift(g)
    }
    const same=(a,b)=>a.origin.every((v,i)=>v===b.origin[i])
    check(chain.length>=2&&same(base,chain[0]),'首节与 anchor 应同轴，tip 为末节点')
    if(handle) check(handle.parent===base&&!chain.includes(handle)&&same(base,handle),'手柄须为独立同轴子组')
    const rig=[base,...chain,...(handle?[handle]:[])]
    for(const g of rig) check(!g.locked&&!g.rotation.some(Boolean),'请使用无静态旋转且未锁定的骨组')
    check(!listConstraints().some(c=>rig.some(g=>c.bone===g.uuid)),'链条已受其他约束控制')
    const lengths=chain.slice(1).map((g,i)=>{
      const [x,y,z]=chain[i].origin,[u,v,w]=g.origin
      check(x===u&&z===w&&y-v>=0.1,'每节须沿 -Y 至少 0.1 单位')
      return y-v
    })
    const {frames,impact,maxSlack,peak,total}=simulate(lengths,options)
    const track=(g,channel,value)=>({bone:g.uuid,channel,keyframes:frames.map(f=>({time:f.time,value:value(f).map(round)}))})
    const tracks=[track(base,'position',f=>[f.x-base.origin[0],f.y-base.origin[1],0]),
      ...lengths.map((_,i)=>track(chain[i],'rotation',f=>[0,0,f.angles[i]]))]
    if(handle) tracks.push(track(handle,'rotation',f=>[0,0,f.grip]))
    const spec=animation_id?{name,animation_id,tracks,replace:true}:{name,tracks,loop:'hold'}
    const plan=planMotion(spec)
    if(animation_id) for(const {keys,group,channel} of plan.tracks){
      const existing=plan.target.animators[group.uuid]?.[channel]??[]
      check(keys.every(k=>k.existing)&&existing.filter(k=>k.time<=frames.at(-1).time+1e-6).length===keys.length,'已有键不匹配，请用 name 新建')
      check(!keys.some(k=>k.existing.interpolation!=='linear'||k.existing.easing&&k.existing.easing!=='linear'),'重算仅支持未加缓动的线性键')
    }
    const sample=frames.filter((f,i)=>i%12===0||i===frames.length-1||round(f.time)===impact?.time).map(f=>[f.time,...f.tip,f.reach].map(a=>+a.toFixed(2)))
    const stats={length:plan.length,total,impact,maxSlack,peak,sample_t_x_y_reach:sample}
    if(op==='plan') return info(stats)
    const result=motion(spec)
    return info({...result.data,...stats})
  })
}
