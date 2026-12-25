import { fitPath, samplePath } from './curve-path.js'
import { fitProfile, profilePoints } from './curve-profile.js'

export const shapeHelp=`以下高级模式默认 maxCubes:128，shape 返回误差定义和分段信息；sample 返回三维参考点，sweep 返回路径中心线。
loft：2–64 个平行矩形 sections，中心沿 axis:x/y/z 严格单调（默认选跨度最大的单调轴），size 按其余两轴 XYZ 顺序。示例：{"mode":"loft","name":"body","axis":"z","sections":[{"center":[0,0,0],"size":[2,3]},{"center":[0,1,6],"size":[5,4]},{"center":[0,1,10],"size":[2,1]}]}
sweep：二维闭合 outline 沿三维 points 扫掠，interpolation 只用于路径；截面包围盒中心对齐路径，误差按截面和中心线合计，弯折搭接另查。示例：{"mode":"sweep","name":"rail","points":[[0,0,0],[6,0,0],[9,3,0]],"outline":[[-1,-1],[1,-1],[1,0],[0,0],[0,1],[-1,1]]}
ring/arc：plane、center、offset、depth 同 disc；外 radius，内 innerRadius；phase 为起始径向角（度），arc 必填有符号 angle（0<绝对值≤360）。tube：用轴 start/end 替代平面和厚度。ring/tube 可设 sides 固定壁段数。示例：{"mode":"ring","name":"rim","radius":6,"innerRadius":5,"depth":2}
cylinder/cone/frustum：实心圆柱、圆锥、圆台，用三维轴端点 start/end、起始半径 radius、可选 phase，圆台另填 endRadius。示例：{"mode":"frustum","name":"base","start":[0,0,0],"end":[0,6,0],"radius":3,"endRadius":1}
ellipsoid：三轴半径 radii。capsule：radius、含圆头总长 height、axis 默认 y。rounded_box：外尺寸 size、圆角 radius。三者 origin 为中心，默认原点。示例：{"mode":"ellipsoid","name":"shell","radii":[3,2,5]}`

const EPS=1e-8, RAD=Math.PI/180
const axes=[[1,0,0],[0,1,0],[0,0,1]]
const add=(a,b,t=1)=>a.map((x,i)=>x+b[i]*t)
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const unit=a=>a.map(v=>v/Math.hypot(...a))
const box=(origin,half,rotation=[0,0,0])=>({origin,from:add(origin,half,-1),to:add(origin,half),rotation})

// 截面尺寸与中心在每一段内线性变化，矩形四角轨迹的最大位移决定细分数。
function loft({sections,axis,maxCubes,tolerance},sample){
  if(!sections) throw Error('loft 需要 sections:[{center:[x,y,z],size:[宽,高]},…]')
  const span=k=>sections.at(-1).center[k]-sections[0].center[k]
  const k=(axis?['xyz'.indexOf(axis)]:[0,1,2]).sort((a,b)=>Math.abs(span(b))-Math.abs(span(a))).find(d=>
    sections.slice(1).every(({center},i)=>(center[d]-sections[i].center[d])*Math.sign(span(d))>EPS))
  if(k===undefined) throw Error('loft 各截面中心在放样轴上须严格递增或严格递减')
  const dims=[0,1,2].filter(d=>d!==k)
  if(sample) return sections.flatMap(({center,size})=>[0,1,2,3].map(j=>{
    const p=center.slice()
    dims.forEach((d,i)=>{p[d]+=size[i]*((j>>i&1)-0.5)})
    return p
  }))
  const spans=sections.slice(1).map((b,i)=>{
    const a=sections[i], delta=dims.map(d=>Math.abs(a.center[d]-b.center[d]))
    const displacement=Math.hypot(...delta.map((v,j)=>v+Math.abs(a.size[j]-b.size[j])/2))
    // 即使容差较大，窄而倾斜的截面也需要足够细的台阶才能保证相邻层有接触面积。
    const minimum=1+Math.floor(Math.max(...delta.map((v,j)=>v/Math.min(a.size[j],b.size[j]))))
    return {a,b,minimum,displacement,count:1}
  })
  if(spans.length>maxCubes) throw Error(`loft 每两截面至少一盒，需 maxCubes ≥ ${spans.length}`)
  const priority=p=>p.count<p.minimum?Infinity:p.displacement/(2*p.count)
  for(let n=spans.length;n<maxCubes;n++) {
    const worst=spans.reduce((a,b)=>priority(a)>=priority(b)?a:b)
    if(priority(worst)<=tolerance) break
    worst.count++
  }
  const cubes=[],blockers=[]
  for(const {a,b,count} of spans) for(let i=0;i<count;i++) {
    const t=(i+0.5)/count, center=mix(a.center,b.center,t), size=mix(a.size,b.size,t), half=[]
    half[k]=Math.abs(b.center[k]-a.center[k])/(2*count)
    dims.forEach((d,j)=>{half[d]=size[j]/2})
    const c=box(center,half),prev=cubes.at(-1)
    if(!blockers.length && prev && dims.some(d=>Math.min(prev.to[d],c.to[d])-Math.max(prev.from[d],c.from[d])<=EPS))
      blockers.push(`loft 第 ${cubes.length}、${cubes.length+1} 盒断开；增加 maxCubes 或减小横向偏移`)
    cubes.push(c)
  }
  const error=Math.max(...spans.map(s=>s.displacement/(2*s.count)))
  return {cubes,error,samples:sections.length*4,blockers,warnings:[],shape:{metric:'截面角点最大偏差',axis:'xyz'[k],layers:spans.map(s=>s.count)}}
}

// 归一化椭球的正八分体用 x²+y²+z²≤1 表示。各分量乘 n 上取整且至少 1，
// 总和不超过 n+2。枚举和为 n+2 的正整数三元组，贯心盒并集因此覆盖单位球，
// 外半径至多 sqrt(1+2/n)。均衡内外误差，再加上平行面让层的欧氏位移上界。
function rounded({mode,radii,radius,origin=[0,0,0],size,height,axis='y',maxCubes,tolerance},sample){
  const core=[0,0,0]
  if(mode==='ellipsoid') {
    if(!radii) throw Error('ellipsoid 需要 radii:[rx,ry,rz]')
  } else {
    if(!radius) throw Error(`${mode} 需要 radius`)
    radii=[radius,radius,radius]
    if(mode==='capsule') {
      if(!(height>=2*radius)) throw Error('capsule 的 height 须大于等于 2 × radius')
      core['xyz'.indexOf(axis)]=height/2-radius
    } else {
      if(!size || size.some(v=>v<2*radius)) throw Error('rounded_box 的 size 各轴须大于等于 2 × radius')
      size.forEach((v,i)=>{core[i]=v/2-radius})
    }
  }
  if(sample) {
    const points=[]
    for(let i=0;i<=8;i++) for(let j=0;j<=8-i;j++) {
      const dir=[i,j,8-i-j].map(x=>Math.sqrt(x/8))
      for(let s=0;s<8;s++) points.push(origin.map((x,k)=>x+(s>>k&1?1:-1)*(core[k]+dir[k]*radii[k])))
    }
    return points
  }
  let best
  for(let n=1;n*(n+1)/2<=maxCubes;n++) {
    const scale=2/(1+Math.sqrt(1+2/n)), radial=Math.max(...radii)*(1-scale)
    const spread=Math.SQRT2*(n-1)/2
    // 同轴等高的盒按另一轴索引错开。小模型限制错层量，保持相邻尺寸等级严格有序。
    let relief=n===1?0:Math.min(0.011,Math.max(0.00002,(tolerance-radial)/spread))
    for(let i=1;i<n;i++) {
      const gap=Math.min(...radii)*scale*(Math.sqrt((i+1)/n)-Math.sqrt(i/n))
      relief=Math.min(relief,gap/(n-i+0.5))
    }
    const error=radial+spread*relief
    if(!best || error<best.error) best={n,scale,relief,error}
    if(error<=tolerance) break
  }
  const {n,scale,relief,error}=best, cubes=[]
  for(let i=1;i<=n;i++) for(let j=1;j<=n+1-i;j++) {
    const indices=[i,j,n+2-i-j]
    const half=indices.map((p,k)=>core[k]+radii[k]*scale*Math.sqrt(p/n)+relief*(indices[(k+1)%3]-indices[(k+2)%3])/2)
    cubes.push(box(origin,half))
  }
  const warnings=relief>0 && relief<=0.01?['同级盒让层不超过 0.01，建议检查近面及导出精度']:[]
  return {cubes,error,samples:360,warnings,shape:{metric:'表面距离上界',suggestion:'减小半径或放宽 tolerance',order:n,relief}}
}

// 以三列正交单位向量构造方盒，世界轴平行时折叠整 90° 并置换长宽高。
function oriented(center,half,[u,v,w],rotation){
  const k=w.findIndex((_,i)=>Math.hypot(w[(i+1)%3],w[(i+2)%3])<1e-12)
  if(k>=0) {
    const i=(k+1)%3,j=(k+2)%3,angle=Math.atan2(u[j],u[i])/RAD,quarter=Math.round(angle/90)
    let tilt=angle-quarter*90
    if(rotation!=='free') {
      const legal=rotation==='none'?0:Math.round(tilt/22.5)*22.5
      if(Math.abs(tilt-legal)>1e-7) throw Error('截面旋转受限，请调整 phase 或改用自由旋转格式')
      tilt=legal
    }
    const dims=[],angles=[0,0,0]
    dims[k]=half[2]; dims[i]=half[quarter%2?1:0]; dims[j]=half[quarter%2?0:1]
    angles[k]=Math.abs(tilt)<EPS?0:tilt
    return box(center,dims,angles)
  }
  if(rotation!=='free') throw Error('倾斜轴需自由旋转格式；受限格式请令 start/end 沿坐标轴')
  const horizontal=Math.hypot(u[0],u[1])
  return box(center,half,[horizontal<EPS?0:Math.atan2(v[2],w[2]),Math.atan2(-u[2],horizontal),
    horizontal<EPS?Math.atan2(-v[0],v[1]):Math.atan2(u[1],u[0])].map(a=>a/RAD))
}

function axisFrame(mode,start,end){
  if(!start || !end) throw Error(`${mode} 需要三维轴端点 start/end`)
  const delta=add(end,start,-1),depth=Math.hypot(...delta)
  if(depth<EPS) throw Error(`${mode} 的 start/end 不得重合`)
  const w=unit(delta),ref=Math.abs(w[0])>0.99?axes[1]:axes[0]
  const u=unit(add(ref,w,-dot(ref,w)))
  return {u,v:cross(w,u),w,depth,origin:mix(start,end,0.5)}
}

const direction=(u,v,angle)=>add(u.map(x=>x*Math.cos(angle*RAD)),v,Math.sin(angle*RAD))

// 用贯心矩形覆盖正多边形的对边。相邻层同方位的端盖在同一高度收口，
// 不同方位的端盖错层，避免把每层都当独立圆盘时产生内部空隙。
function spindle({mode,start,end,radius,endRadius,phase=0,maxCubes,tolerance},sample,rotation){
  const {u,v,w,depth}=axisFrame(mode,start,end)
  if(!radius || (mode==='frustum' && !endRadius)) throw Error(`${mode} 需要 radius，圆台另需 endRadius`)
  endRadius??=mode==='cone'?0:radius
  const radial=a=>direction(u,v,phase+a)
  const taper=Math.abs(endRadius-radius)
  if(sample) {
    const points=[]
    for(let i=0;i<=8;i++) for(let j=0;j<32;j++) points.push(add(mix(start,end,i/8),radial(j*360/32),radius+(endRadius-radius)*i/8))
    return points
  }
  let best
  for(let m=2;m<=Math.max(2,maxCubes);m++) {
    const count=m===2?1:m, step=180/m
    if(rotation!=='free' && step%(rotation==='none'?90:22.5)>EPS) continue
    const halfStep=RAD*step/2, c=Math.cos(halfStep),scale=2/(1+c)
    for(let layers=1;layers*count<=maxCubes;layers++) {
      const relief=count===1?0:Math.min(0.011,depth/(4*layers*count),tolerance/(3*count))
      const error=Math.hypot(taper/(2*layers)+Math.max(radius,endRadius)*(scale-1),(count-1)*relief)
      const cost=layers*count
      if(!best || (best.error>tolerance?error<best.error:error<=tolerance && (cost<best.cost || cost===best.cost && error<best.error)))
        best={count,layers,step,halfStep,scale,relief,error,cost}
      if(error<=tolerance || !taper) break
    }
  }
  const {count,layers,step,halfStep,scale,relief,error}=best, cubes=[]
  for(let i=0;i<layers;i++) for(let j=0;j<count;j++) {
    const r=(radius+(endRadius-radius)*(i+0.5)/layers)*scale
    const a=radial(step*j),b=cross(w,a)
    const low=i*depth/layers+j*relief,high=(i+1)*depth/layers+(i===layers-1?-1:1)*j*relief
    cubes.push(oriented(add(start,w,(low+high)/2),[r*Math.cos(halfStep),r*Math.sin(halfStep),(high-low)/2],[a,b,w],rotation))
  }
  return {cubes,error,samples:288,warnings:[],shape:{metric:'分层径向与端面合成偏差',suggestion:'减小半径差或放宽 tolerance',layers,sides:360/step,relief}}
}

function ring({mode,plane='xy',center=[0,0],offset=0,depth=1,radius,innerRadius,start,end,phase=0,sides,angle=mode==='arc'?0:360,maxCubes,tolerance},sample,rotation){
  if(!innerRadius || !(radius>innerRadius)) throw Error(`${mode} 需要外半径 radius > 内半径 innerRadius > 0`)
  if(!angle) throw Error('arc 需要非零的有符号角度 angle，范围 ±360°')
  let origin=[0,0,0],u,v,w
  if(mode==='tube') {
    ;({u,v,w,origin,depth}=axisFrame(mode,start,end))
  } else {
    const [i,j]=[...plane].map(d=>'xyz'.indexOf(d))
    u=axes[i]; v=axes[j]; w=cross(u,v)
    origin[i]=center[0]; origin[j]=center[1]; origin[3-i-j]=offset
  }
  const radial=a=>direction(u,v,a)
  const closed=Math.abs(angle)===360
  if(sample) {
    const points=[]
    for(let i=0;i<(closed?64:65);i++) for(const radiusAt of [radius,innerRadius]) for(const sign of [-1,1])
      points.push(add(add(origin,radial(phase+angle*i/64),radiusAt),w,sign*depth/2))
    return points
  }
  // 闭环 N 段；开弧两个端部只取半段，使端盖恰好落在起止径向平面。
  const min=closed?4:Math.ceil(Math.abs(angle)/45)+1
  if(maxCubes<(sides??min)) throw Error(`${mode} 需 maxCubes ≥ ${sides??min}`)
  let plan
  for(let n=sides??min;n<=(sides??maxCubes);n++) {
    const step=angle/(closed?n:n-1),c=Math.cos(step*RAD/2),scale=2*c/(1+c)
    if(rotation!=='free') {
      const pitch=rotation==='none'?90:22.5
      if([phase,step].some(x=>Math.abs(x/pitch-Math.round(x/pitch))>EPS)) continue
    }
    const outer=radius*scale,inner=innerRadius*scale,length=outer*Math.tan(Math.abs(step)*RAD/2)
    // 角投影可能覆盖多段，逐段错开轴向端面，以免宽壁处出现重面。
    const levels=[],spread=2*Math.atan2(length,inner)/RAD
    for(let i=0;i<n;i++) {
      const used=new Set()
      for(let j=0;j<i;j++) {
        const d=Math.abs(step)*(i-j)
        if(Math.min(d,360-d)<spread+EPS) used.add(levels[j])
      }
      let level=0
      while(used.has(level)) level++
      levels.push(level)
    }
    const square=closed && n===4, count=square?0:Math.max(...levels)
    const relief=count?Math.min(0.011,depth/(4*count),tolerance/(5*count)):0
    // 开弧的宽内壁可能从中间段伸出端盖，角度越界折算到最近端点。
    const overhang=closed || n===2?0:Math.max(0,length*Math.cos(step*RAD)-inner*Math.abs(Math.sin(step*RAD)))
    const error=Math.hypot(radius*(1-scale),count*relief,overhang)
    if(!plan || error<plan.error) plan={n,step,inner,outer,length,levels,relief,error,square}
    if(error<=tolerance) break
  }
  if(!plan) throw Error('环壁旋转受限，检查 phase、angle、sides 与 maxCubes；Java 可用 4/8/16 段，轴对齐只支持 4 段整环')
  const {n,step,inner,outer,length,levels,relief,error,square}=plan, cubes=[]
  for(let i=0;i<n;i++) {
    const a=radial(phase+i*step), b=cross(w,a)
    const extent=square && i%2?inner:length
    const cap=closed?0:i===0?Math.sign(step):i===n-1?-Math.sign(step):0
    const p=add(add(origin,a,(outer+inner)/2),b,cap*extent/2)
    cubes.push(oriented(p,[(outer-inner)/2,cap?extent/2:extent,depth/2-levels[i]*relief],[a,b,w],rotation))
  }
  return {cubes,error,samples:closed?256:260,warnings:[],shape:{metric:'环壁径向与端面合成偏差',suggestion:'增加壁段数或放宽 tolerance',step,inner,outer,relief}}
}

// 截面凹槽可能恰好落在接头位置；外接盒相交不能说明实际截面接通。
function connected(a,b){
  const directions=[...a.axes,...b.axes,...a.axes.flatMap(u=>b.axes.map(v=>cross(u,v)))]
    .filter(v=>Math.hypot(...v)>EPS).map(unit)
  const radius=(frame,half,dir)=>frame.reduce((sum,axis,i)=>sum+Math.abs(dot(dir,axis))*half[i],0)
  return a.parts.some(p=>b.parts.some(q=>{
    const d=add(p.center,q.center,-1)
    return directions.every(dir=>Math.abs(dot(d,dir))<=radius(a.axes,p.half,dir)+radius(b.axes,q.half,dir)+EPS)
  }))
}

// 原有路径拟合器将 X 沿切线放置。把局部截面分带映到每段 YZ 平面，保留
// 原路径的最小扭转标架、拐角搭接和厚度让层，不把已有截面变成 Mesh。
function sweep(spec,sample,rotation){
  const {outline,points,interpolation,tolerance,maxCubes}=spec
  if(!outline || !points) throw Error('sweep 需要 outline 二维闭合截面和 points 三维中心线')
  const path={mode:'path',points,interpolation,tolerance,maxCubes}
  const ring=profilePoints({outline,tolerance})
  if(sample) return samplePath(path)
  if(rotation!=='free') throw Error('sweep 需多轴自由旋转格式，轴向直线挤出可用 profile')
  const lo=[0,1].map(i=>Math.min(...ring.map(p=>p[i]))),hi=[0,1].map(i=>Math.max(...ring.map(p=>p[i])))
  const mid=mix(lo,hi,0.5),[width,depth]=add(hi,lo,-1)
  const profile=fitProfile({outline,tolerance:tolerance/2,maxCubes,depth:1},{rotation:'none'})
  const sectionCount=profile.cubes.length, blockers=[]
  if(profile.metrics.islands!==1 || profile.metrics.holes) blockers.push('sweep 截面拟合断开或有孔，调整 outline')
  path.tolerance=Math.max(tolerance/2,tolerance-profile.error)
  const track=fitPath({...path,width,depth,maxCubes:Math.floor(maxCubes/sectionCount)},{rotation})
  const cubes=[],segments=[]
  let inset=0
  for(const part of track.cubes) {
    const [x,y,z]=part.rotation.map(a=>a*RAD),[cx,cy,cz]=[x,y,z].map(Math.cos),[sx,sy,sz]=[x,y,z].map(Math.sin)
    const u=[cz*sy*sx-sz*cx,sz*sy*sx+cz*cx,cy*sx], v=[cz*sy*cx+sz*sx,sz*sy*cx-cz*sx,cy*cx]
    const segment={axes:[cross(u,v),u,v],parts:[]}
    const [length,w,d]=add(part.to,part.from,-1), du=(width-w)/2,dv=(depth-d)/2
    // 整体平移截面消除相邻段的平行重面。按包围盒中心缩放会令凹槽的零坐标侧壁仍重合。
    inset=Math.max(inset,Math.hypot(du,dv))
    for(const r of profile.cubes) {
      const center=add(add(part.origin,u,r.origin[0]-mid[0]+du),v,r.origin[1]-mid[1]+dv)
      const [a,b,h]=add(r.to,r.from,-1)
      const shorten=Math.min(1-h,length*0.1)
      inset=Math.max(inset,shorten/2)
      const half=[(length-shorten)/2,a/2,b/2]
      cubes.push(box(center,half,part.rotation))
      segment.parts.push({center,half})
    }
    segments.push(segment)
  }
  const closed=segments.length>2 && Math.hypot(...add(points[0],points.at(-1),-1))<=EPS
  for(let i=closed?0:1;i<segments.length;i++) {
    if(connected(segments.at(i-1),segments[i])) continue
    blockers.push(`sweep 第 ${i||segments.length}、${i+1} 段断开；减小弯折角或改用较宽的截面`)
    break
  }
  const warnings=[...track.warnings,...profile.warnings,'误差按中心线与截面拟合估计；转角接缝和自交需用掠视角复查']
  return {cubes,error:track.error+profile.error,samples:track.samples,warnings,blockers,
    shape:{metric:'中心线与截面合计偏差',sectionCount,segments:track.cubes.length,inset,profileError:profile.error,pathError:track.error}}
}

function shape(spec,sample,rotation){
  if(spec.mode==='loft') return loft(spec,sample)
  if(spec.mode==='sweep') return sweep(spec,sample,rotation)
  if(['ellipsoid','capsule','rounded_box'].includes(spec.mode)) return rounded(spec,sample)
  if(['cylinder','cone','frustum'].includes(spec.mode)) return spindle(spec,sample,rotation)
  return ring(spec,sample,rotation)
}

export const shapePoints=spec=>shape(spec,true)
export const fitShape=(spec,{rotation})=>shape(spec,false,rotation)
