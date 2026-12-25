import {samplePath,strandBoxes} from './curve-path.js'

export const strandHelp=`strand 纯 Cube 柔性造型：尾巴、触手、飘带、枝条、弯角。一次生成变截面曲线、可选 FK 骨链与跟随循环、可选独立像素纹理。op:plan 默认只读；原参数加 op:apply 和外层 revision 直接提交，一次撤销。
例 {"op":"apply","name":"tail","points":[[0,8,0,3],[5,6,0,2.6],[10,7,0,1.8],[14,11,0,0.35]],"sway":22}
points 为 2–32 个 [x,y,z,宽,厚?]，厚默认等于宽，末点可收至 0。绑定姿态坐标，可选 parent 名或 UUID；segments 从点数减一到 64，默认按弧长和宽厚变化分段；twist 为全长累计扭角（度）。自由旋转格式，非闭环。首段宽沿 XY 内垂直切线方向，近 Z 改用 XZ。静态省略 sway。
sway 为末段相对整条链基座的最大摆角 0–60°；可选 axis:x/y/z（默认按走向选横向轴）、period:1.6 秒、lag:0.32 周期、phase:0 度、clip:新动画名（默认 name_sway）。不覆盖已有动画，不适用于固定落点。根部锚定，沿程延迟，末端放大。骨名 name_01 起。
texture 引用已有贴图；或在无纹理的逐面 UV 工程传 colors:["#184569","#44C7AB","#FFF2AE"]（2–8 色），按实际展开从根到尖绘制。空工程默认分配 64×64。预演和提交均返回接缝、空间不足等提示。`

const check=(ok,msg)=>{if(!ok)throw Error(`strand: ${msg}`)}
const distance=(a,b)=>Math.hypot(...a.map((x,k)=>x-b[k]))
const lerp=(a,b,t)=>a+(b-a)*t
const unit=(a,b)=>a.map((v,k)=>(b[k]-v)/distance(a,b))
const label=(name,i)=>`${name}_${String(i+1).padStart(2,'0')}`

// 每个控制截面必须落在关节处。按各段实际弧长采样，短弯不被长直段吞掉。
function segment(points,budget){
  const centers=points.map(p=>p.slice(0,3))
  const normals=centers.map((p,i)=>{
    const prev=centers[i-1],next=centers[i+1]
    if(!prev) return unit(p,next)
    if(!next) return unit(prev,p)
    const incoming=unit(prev,p),outgoing=unit(p,next)
    const bisector=incoming.map((v,k)=>v+outgoing[k])
    const n=Math.hypot(...bisector)
    check(n>=1,`points[${i}] 转角超过 120°，避免折返`)
    return bisector.map(v=>v/n)
  })
  let total=0
  const spans=centers.slice(1).map((b,i)=>{
    const a=centers[i],d=distance(a,b)/3
    const c=a.map((v,k)=>v+normals[i][k]*d),e=b.map((v,k)=>v-normals[i+1][k]*d)
    const samples=samplePath({mode:'path',points:[a,c,e,b],interpolation:'bezier'})
    const arc=[0]
    for(let j=1;j<samples.length;j++) arc.push(arc[j-1]+distance(samples[j],samples[j-1]))
    const length=arc.at(-1),start=total
    total+=length
    const size=idx=>[points[idx][3],points[idx][4]??points[idx][3]]
    const from=size(i),to=size(i+1)
    const weight=length+distance(from,to)+d*distance(normals[i],normals[i+1])
    return {from,to,samples,arc,length,start,weight,count:1}
  })
  const count=budget??Math.min(64,Math.max(spans.length,Math.ceil(spans.reduce((sum,s)=>sum+s.weight,0)/2.4)))
  for(let i=spans.length;i<count;i++){
    const best=spans.reduce((a,b)=>a.weight/(a.count+0.5)>=b.weight/(b.count+0.5)?a:b)
    best.count++
  }
  const parts=[]
  for(const {samples,arc,start,length,count,from,to} of spans){
    let a=samples[0],k=1
    for(let i=1;i<=count;i++){
      const s=length*i/count
      while(k<arc.length-1&&arc[k]<s) k++
      const b=i===count?samples.at(-1):samples[k].map((v,j)=>lerp(samples[k-1][j],v,(s-arc[k-1])/(arc[k]-arc[k-1])))
      const [w,h]=from.map((v,j)=>lerp(v,to[j],(i-0.5)/count))
      check(Math.min(distance(a,b),w,h)>0.0001,'段长或截面过小，放大尺寸或减少 segments')
      parts.push({a,b,w,h,mid:(start+(i-0.5)*length/count)/total})
      a=b
    }
  }
  return parts
}

// 先求各段相对基座的摆角，再作相邻差分得到局部 FK 轨。整链幅度和延迟不随细分倍增。
function follow(parts,{name,sway,axis,period=1.6,phase=0,lag=0.32,clip=`${name}_sway`}){
  const choices=[2,1,0]
  const travel=k=>parts.reduce((sum,p)=>sum+Math.abs(p.a[k]-p.b[k]),0)
  const index=axis===undefined?choices.sort((a,b)=>travel(a)-travel(b))[0]:'xyz'.indexOf(axis)
  check(travel(index)<parts.reduce((sum,p)=>sum+distance(p.a,p.b),0)-1e-7,'摆动轴与整条路径平行，请换 axis')
  const steps=32
  const headings=parts.map(p=>{
    const u=parts.length===1?1:(p.mid-parts[0].mid)/(parts.at(-1).mid-parts[0].mid)
    return Array.from({length:steps},(_,j)=>sway*(0.18+0.82*u)*Math.sin(2*Math.PI*(j/steps-lag*u+phase/360)))
  })
  const swings=[]
  const tracks=headings.map((angles,i)=>{
    const relative=angles.map((v,j)=>+(v-(headings[i-1]?.[j]??0)).toFixed(5))
    const peak=Math.max(...relative.map(Math.abs))
    check(i===0||peak<90,'相邻关节摆角过大，增加 segments 或减小 lag/sway')
    swings.push(peak)
    const keyframes=[...relative,relative[0]].map((v,j)=>{
      const value=[0,0,0];value[index]=v
      return {time:period*j/steps,value}
    })
    return {bone:label(name,i),channel:'rotation',keyframes}
  })
  return {motion:{name:clip,length:period,loop:'loop',tracks},swings,axis:'xyz'[index]}
}

export function strandSpec(args,format){
  const {name,points,segments,parent,texture,colors,sway=0,twist=0}=args
  const allowed=['name','points','segments','parent','texture','colors','sway','twist','phase','lag','period','clip','axis']
  for(const key of Object.keys(args)) check(allowed.includes(key),`未知参数 ${key}`)
  check(format.rotate_cubes!==false&&!format.rotation_limit&&!format.integer_size&&!['java_block','java_item'].includes(format.id),'需要允许自由旋转和小数尺寸的格式')
  check(typeof name==='string'&&/^[a-zA-Z_][a-zA-Z_0-9]{0,55}$/.test(name),'name 用英文、数字和下划线，非数字开头，最多 56 字符')
  for(const k of ['parent','texture','clip']) if(args[k]!==undefined) check(typeof args[k]==='string'&&args[k].trim(),`${k} 需为非空字符串`)
  check(Array.isArray(points)&&points.length>=2&&points.length<=32,'points 需 2–32 个截面')
  points.forEach((p,i)=>{
    check(Array.isArray(p)&&[4,5].includes(p.length)&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<=65536),`points[${i}] 填 [x,y,z,宽,厚?]，数值绝对值≤65536`)
    check(p.slice(3).every(v=>i===points.length-1?v>=0:v>0),'仅末截面允许宽厚收至零')
    if(i) check(distance(p.slice(0,3),points[i-1])>0.001,'相邻截面中心不能重合')
  })
  check(distance(points[0].slice(0,3),points.at(-1))>0.001,'不支持闭合路径')
  check(segments===undefined||Number.isInteger(segments)&&segments>=points.length-1&&segments<=64,`segments 需 ${points.length-1}–64 的整数`)
  check(Number.isFinite(twist)&&Math.abs(twist)<=720,'twist 最大 ±720°')
  check(Number.isFinite(sway)&&sway>=0&&sway<=60,'sway 需 0–60°')
  for(const k of ['period','lag','phase','clip','axis']) if(args[k]!==undefined) check(sway,`${k} 需要正的 sway`)
  for(const [k,min,max] of [['period',0.1,120],['lag',0,1],['phase',-360,360]]) if(args[k]!==undefined) check(Number.isFinite(args[k])&&args[k]>=min&&args[k]<=max,`${k} 需 ${min}–${max}`)
  check(args.axis===undefined||['x','y','z'].includes(args.axis),'axis 可选 x/y/z')
  if(colors!==undefined){
    check(!texture&&Array.isArray(colors)&&colors.length>=2&&colors.length<=8&&colors.every(s=>typeof s==='string'&&/^#[\da-f]{6}$/i.test(s)),'colors 需 2–8 个 #RRGGBB，与 texture 互斥')
    check(!format.box_uv||format.optional_box_uv,'自动绘色需要逐面 UV')
  }
  const parts=segment(points,segments),warnings=new Set()
  const {motion,swings=[],axis}=sway?follow(parts,args):{}
  const groups=parts.map(({a},i)=>({name:label(name,i),origin:a,parent:i?label(name,i-1):parent}))
  const cubes=strandBoxes(parts,twist,swings,warnings).map((box,i)=>({...box,name:`${name}_part_${i+1}`,group:sway?groups[i].name:parent,texture}))
  const edit={cubes,...(sway&&{groups})}
  return {edit,motion,axis,parts,warnings:[...warnings]}
}

// 只在真实 UV 分配完成后绘制，每个面独立占像素。X 为段长，南北面 UV 方向相反。
export function paintStrand(geometry,parts,colors){
  const palette=colors.map(s=>s.slice(1).match(/../g).map(v=>parseInt(v,16)))
  const rectangles=[]
  for(const [i,{spec}] of geometry.plans.entries()){
    check(spec.faces,'自动绘色需要逐面 UV')
    const t=parts[i].mid*(palette.length-1),k=Math.floor(t)
    const base=palette[k].map((c,j)=>lerp(c,palette[k+1][j],t-k))
    for(const [face,{uv}] of Object.entries(spec.faces)){
      const [u,v,r,b]=uv,x=Math.min(u,r),y=Math.min(v,b),w=Math.abs(r-u),h=Math.abs(b-v)
      const tint={up:1.12,down:0.77,north:1,south:1,east:1.05,west:0.89}[face]
      for(let row=0;row<h;row++){
        const side=face==='north'||face==='south'
        const shade=tint*(side&&h>=3?(row===0?1.08:row===h-1?0.88:1):1)
        const color='#'+base.map(c=>Math.min(255,Math.round(c*shade)).toString(16).padStart(2,'0')).join('')
        rectangles.push({uv:[x,y+row,x+w,y+row+1],color})
      }
    }
  }
  geometry.texture.rectangles=rectangles
}
