import {fitProfile, profilePoints, planarPath, discPoints, fitDisc} from './curve-profile.js'
import {fitPath, samplePath} from './curve-path.js'
import {fitSphere, spherePoints} from './curve-sphere.js'
import {fitShape, shapePoints, shapeHelp} from './shapes.js'

const label={type:'string',minLength:1,maxLength:128}
const number={type:'number',minimum:-65536,maximum:65536}
const positive={...number,minimum:0.0001}
const vec=n=>({type:'array',items:number,minItems:n,maxItems:n})
const points=n=>({type:'array',items:vec(n),minItems:2,maxItems:64})
const common={name:label,group:label,texture:label,depth:positive,tolerance:positive,maxCubes:{type:'integer',minimum:1,maximum:128},
  axisOnly:{type:'boolean',description:'true 仅用轴对齐方盒。'}}
const interpolation={type:'string',enum:['linear','bezier','catmull']}
const sizes={width:positive,endWidth:{...number,minimum:0}}
const plane={plane:{type:'string',enum:['xy','xz','yz']},offset:number}
const axis={type:'string',enum:['x','y','z']}
const dimensions=n=>({...vec(n),items:positive})
const section={type:'object',additionalProperties:false,required:['center','size'],properties:{center:vec(3),size:dimensions(2)}}
const wall={radius:positive,innerRadius:positive,phase:number}
const spindle={start:vec(3),end:vec(3),radius:positive,phase:number}
const advanced={
  loft:{sections:{type:'array',items:section,minItems:2,maxItems:64},axis},
  sweep:{points:points(3),outline:points(2),interpolation},
  ring:{...wall,...plane,center:vec(2),sides:{type:'integer',minimum:4,maximum:128}},
  arc:{...wall,...plane,center:vec(2),angle:{...number,minimum:-360,maximum:360}},
  tube:{...wall,start:vec(3),end:vec(3),sides:{type:'integer',minimum:4,maximum:128}},
  cylinder:spindle,cone:spindle,frustum:{...spindle,endRadius:positive},
  ellipsoid:{origin:vec(3),radii:dimensions(3)},
  capsule:{origin:vec(3),axis,radius:positive,height:positive},
  rounded_box:{origin:vec(3),size:dimensions(3),radius:positive},
}
const modes={
  profile:{...plane,outline:points(2),upper:points(2),lower:points(2),interpolation},
  disc:{...plane,center:vec(2),radius:positive,sides:{type:'integer',minimum:4,maximum:256},phase:number},
  sphere:{origin:vec(3),radius:positive},
  path:{points:points(3),interpolation,...sizes},
  helix:{start:vec(3),end:vec(3),radius:positive,turns:{...number,minimum:-32,maximum:32},phase:number,...sizes},
  ...advanced,
}
export const curveHint='弧边、圆盘、实心球、渐缩路径、螺旋、环弧管、圆柱圆锥、椭球、圆角盒、胶囊、放样和扫掠可用纯方盒拟合：查 bb_catalog(name="curve")，用 op:"fit" 只读试算。'

export const curvesSchema={type:'array',minItems:1,maxItems:8,description:`纯方盒拟合：${Object.keys(modes).join('、')}。参数见 bb_catalog(name="curve")。`,items:{
  type:'object',required:['mode','name'],additionalProperties:false,
  properties:{mode:{type:'string',enum:Object.keys(modes)},...common,...Object.assign({},...Object.values(advanced)),...modes.profile,...modes.disc,...modes.sphere,...modes.path,...modes.helix},
}}

// Index geometry and its parameters, not incidental words in the safety notes
// (e.g. animation or painting). Search never dispatches an operation.
const curveIndex=[...Object.keys(modes),...Object.keys(curvesSchema.items.properties),...interpolation.enum,
  'fit sample 纯方盒 Cube 曲线拟合 平面轮廓 三维路径 实心圆盘 实心球 圆心 球心 半径 边数 控制点 容差 偏差 旋转'].join(' ').toLowerCase()
const curveTerms=/弧形|圆弧|弧边|弧线|弧刃|弯刀|曲面轮廓|曲线拟合|圆形|圆盘|正多边形|球体|球形|实心球|渐缩|弯曲|弯管|缠绕|螺旋|贝塞尔|贝兹|\b(?:arc|bezier|tapered|disc|disk|sphere|helix|spiral)\b/i
export const matchesCurve=query=>curveIndex.includes(query)||curveTerms.test(query)||/放样|扫掠|圆环|环形|管道|空心管|椭球|胶囊|圆角盒|圆角箱|圆柱|圆锥|锥台|圆台|\b(loft|sweep|ring|tube|ellipsoid|capsule|rounded[_ ]box|cylinder|cone|frustum)\b/i.test(query)

export const curveHelp=`绑定工程后用 bb_call(name="curve",args:{op:"fit",...}) 试算方盒。fit（默认）和 sample 只读，page 从 0 起，每页 8 盒或 32 个参考点。
fit 返回 canCreate、blockers、偏差 error、盒数 count、接触 contacts 和未展开 UV 的盒数 unwrapped。超差、孔洞、断开或未证实内藏的同向重面会阻止提交。
提交任选一种：op:"create" 配最新 revision；或去掉 op/page，放入 bb_edit.curves 或 bb_create.plan.curves 与 cubes 一起提交。每批至多 8 条曲线、256 个拟合盒。
通用：name（提交必填）、group、texture、tolerance（默认 0.25）、maxCubes（1–128，默认 16，球体见下）。旋转受工程格式限制，axisOnly:true 仅用轴对齐盒。
profile、path 每组 2–64 点；interpolation:linear（默认）/catmull/bezier（3 点二次、3n+1 点分段三次）。
profile：填充二维闭合轮廓 outline 或同向双边 upper、lower。plane:xy（默认）/xz/yz，厚度中心 offset 默认 0，depth 默认 1。例 {"op":"fit","mode":"profile","name":"tip","outline":[[0,0],[8,0],[10,2],[8,4],[0,4]]}。
disc：实心圆盘，plane、offset、depth 同 profile。center 默认 [0,0]，外接半径 radius，sides 为 4–256 偶数，首边外法线角 phase 默认 0°。经典 Java 可用 8、16 边，26 边需自由旋转。error 为单面厚度让层，metrics.radialError 为相对真圆的最大内缩。例 {"op":"fit","mode":"disc","name":"dial","radius":8,"sides":26,"depth":2}。
sphere：实心球需多轴自由旋转。球心 origin 默认 [0,0,0]，半径 radius，maxCubes 11–128（默认 128），error 为半径偏差上界。例 {"op":"fit","mode":"sphere","name":"globe","origin":[0,16,0],"radius":16}。
path：三维中心线 points，起宽 width，末宽 endWidth 默认等于 width，可为 0。省略 depth 时厚度随宽度变化。例 {"op":"fit","mode":"path","name":"taper","points":[[0,0,0],[3,6,1],[7,5,3]],"interpolation":"bezier","width":1,"endWidth":0.2}。
helix：三维轴线 start/end，半径 radius，圈数 0 < |turns| ≤ 32（正负控制旋向），初相角 phase 默认 0°，截面同 path。每圈至少 3 盒。例 {"op":"fit","mode":"helix","name":"coil","start":[0,0,0],"end":[0,12,0],"width":0.5,"radius":2,"turns":2}。
${shapeHelp}
提交后用 bb_audit 检查静态接触，用 bb_render 从正反面和掠视角复核搭接、透明贴图及动画穿插。`

// Native calls bypass the host's Ajv validator; enforce the same field bounds
// here, also rejecting fields that would have no effect in the chosen mode.
function valid(value,schema){
  if(schema.enum) return schema.enum.includes(value)
  if(schema.type==='object') return value!==null && typeof value==='object' && !Array.isArray(value) && schema.required.every(k=>Object.hasOwn(value,k)) && Object.keys(value).every(k=>Object.hasOwn(schema.properties,k)&&valid(value[k],schema.properties[k]))
  if(schema.type==='array') return Array.isArray(value) && value.length>=schema.minItems && value.length<=schema.maxItems && value.every(v=>valid(v,schema.items))
  if(schema.type==='string') return typeof value==='string' && value.trim().length && value.length<=schema.maxLength
  if(schema.type==='boolean') return typeof value==='boolean'
  return Number.isFinite(value) && (schema.type!=='integer'||Number.isInteger(value)) && value>=schema.minimum && value<=schema.maximum
}

function expected(schema){
  if(schema.enum) return schema.enum.join('、')
  if(schema===section) return '{center:[x,y,z],size:[正宽,正高]}，数值范围 ±65536'
  if(schema.type==='string') return `非空字符串（最多 ${schema.maxLength} 字符）`
  if(schema.type==='boolean') return 'true 或 false'
  if(schema.type==='array') return ['array','object'].includes(schema.items.type)
    ? `${schema.minItems}–${schema.maxItems} 个 ${expected(schema.items)}`
    : `${schema.minItems} 维点（各坐标为 ${expected(schema.items)}）`
  return `[${schema.minimum},${schema.maximum}] 内的${schema.type==='integer'?'整数':'有限数值'}`
}

function normalize(input, sample=false){
  if(!input || typeof input.mode!=='string' || !Object.hasOwn(modes,input.mode)) throw Error(`curve.mode 需要 ${Object.keys(modes).join('、')}`)
  const fields={...common,...modes[input.mode]}
  for(const [key,value] of Object.entries(input)) {
    if(key==='mode') continue
    if(!Object.hasOwn(fields,key)) throw Error(`mode:"${input.mode}" 不接受参数 ${key}`)
    if(!valid(value,fields[key])) throw Error(`curve.${key} 应为 ${expected(fields[key])}`)
  }
  const spec={tolerance:0.25,maxCubes:16,...input}
  if(Object.hasOwn(advanced,spec.mode)) {
    if(spec.depth!==undefined && !['ring','arc'].includes(spec.mode)) throw Error(`${spec.mode} 不接受 depth`)
    spec.maxCubes=input.maxCubes??128
  } else if(spec.mode==='sphere') {
    if(!spec.radius || spec.depth!==undefined) throw Error('sphere 必填 radius，省略 depth')
    spec.origin??=[0,0,0]
    spec.maxCubes=input.maxCubes??128
  } else if(spec.mode==='disc') {
    if(!spec.radius || !spec.sides || spec.sides%2) throw Error('disc 必填 radius 和 sides（4–256 的偶数）')
    spec.depth??=1
    spec.center??=[0,0]
    spec.phase??=0
  } else if(spec.mode==='profile') spec.depth??=1
  else if(!sample && !spec.width) throw Error(`${spec.mode} 拟合必填 width（起始宽度）`)
  return spec
}

export function curveSample(input){
  const spec=normalize(input,true)
  if(Object.hasOwn(advanced,spec.mode)) return shapePoints(spec)
  if(spec.mode==='sphere') return spherePoints(spec)
  if(spec.mode==='disc') return discPoints(spec)
  return spec.mode==='profile'?profilePoints(spec):samplePath(spec)
}

export function solveCurve(input,format){
  const spec=normalize(input)
  if(!spec.name) throw Error('提交曲线必填 name')
  const java=['java_block','java_item'].includes(format.id)
  const rotation=spec.axisOnly || format.rotate_cubes===false ? 'none' : java || format.rotation_limit===true ? 'java' : 'free'
  let result
  try {
    const fit={disc:fitDisc,sphere:fitSphere,profile:fitProfile,path:fitPath,helix:fitPath}[spec.mode]??fitShape
    result=fit(spec,{rotation})
  } catch(error) {
    if(error.code!=='PATH_ANGLE' || spec.mode!=='path') throw error
    result=planarPath(spec,{rotation})
    if(!result) throw error
  }
  const {cubes,blockers=[],...report}=result
  const {name,mode,tolerance,maxCubes,group,texture}=spec
  if(report.error>tolerance+1e-7) {
    const metric=report.shape?.metric??(mode==='disc'?'单面厚度让层':mode==='sphere'?'半径偏差上界':'采样偏差')
    const fix=report.shape?.suggestion??(mode==='disc'?'减小 sides':mode==='sphere'?'减小 radius':mode==='helix'?'减少圈数 |turns|':'调整控制点')
    blockers.push(`${metric} ${Number(report.error.toFixed(7))} 超过容差 tolerance=${tolerance}；${fix}${mode!=='disc' && maxCubes<128?' 或增大 maxCubes（上限 128）':''}`)
  }
  if(mode!=='sphere' && report.metrics && (report.metrics.holes || report.metrics.islands!==1)) blockers.push(`轮廓需连成一片且无孔洞，当前 ${report.metrics.islands} 片、${report.metrics.holes} 孔`)
  if(java && cubes.some(c=>[...c.from,...c.to].some(x=>x< -16-1e-7 || x>32+1e-7))) blockers.push('平移或缩放方盒，使 Java 的 from/to 各坐标落在 [-16,32]')
  if(cubes.some(c=>c.to.some((v,i)=>Number(v.toFixed(5))<=Number(c.from[i].toFixed(5))))) blockers.push('导出保留 5 位小数后存在零尺寸轴；增大尺寸使各轴 to > from')
  if(format.integer_size && cubes.some(c=>c.to.some((v,i)=>Math.abs(v-c.from[i]-Math.round(v-c.from[i]))>1e-7))) blockers.push('当前格式要求各轴 to - from 为整数；调整尺寸或改用支持小数的格式')
  if(mode==='helix' && cubes.length<Math.abs(spec.turns)*3) blockers.push(`turns=${spec.turns} 需 maxCubes ≥ ${Math.ceil(Math.abs(spec.turns)*3)}`)
  return {report:{name,mode,rotation,count:cubes.length,maxCubes,tolerance,...report,blockers},cubes:cubes.map((c,i)=>({
    name:`${name}_${String(i+1).padStart(2,'0')}`,...c,...(group && {group}),...(texture && {texture})
  }))}
}
