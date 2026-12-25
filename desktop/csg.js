import {splitBox} from './geometry.js'

const help=`纯 Cube 布尔与结构加工。默认只读试算，核对 canApply、removed、parts；相同参数加 apply:true 一次撤销提交。ids 为唯一名称或 UUID 数组。
差集挖孔 {"op":"difference","ids":["body"],"tools":[{"from":[1,1,-1],"to":[3,3,9]}]}。tools 也可用已有方盒名或 UUID（保留刀具原物）。trim 用一个刀具裁切。
并集 union 按 ids 顺序保留重叠体积，移除完全被覆盖的盒；交集 intersection 取 ids 与可选 tools 的公共部分，结果保留在 ids[0]，移除其余 ids。
单盒：hollow 掏空或 shell 外壳填 thickness，可 open:["up"]；inset 凹槽填 face、margin、depth；bevel 十二边阶梯倒角填 width、steps(1–5，默认2)。
同父组、同局部轴系、无膨胀拉伸，格式须支持逐面 UV。保留原外表面 UV，切面投影同向纹理。maxCubes 默认256，上限512；page 从0起每页12盒。`

const axes=['x','y','z']
const sides=[['west','east'],['down','up'],['north','south']]
const names=sides.flat()
const options={difference:['tools'],union:[],intersection:['tools'],trim:['tools'],hollow:['thickness','open'],shell:['thickness','open'],inset:['face','margin','depth'],bevel:['width','steps']}

function check(ok,message){if(!ok)throw Error(message)}
function vector(v,n=3){return Array.isArray(v)&&v.length===n&&v.every(Number.isFinite)}
function validateBox(box,label){
  check(vector(box?.from)&&vector(box.to)&&box.to.every((v,i)=>v>box.from[i])&&Number.isFinite(volume(box)),`${label} 需有限的 from、to 三维坐标，逐轴 to > from`)
}
function volume(box){return box.to.reduce((p,x,i)=>p*(x-box.from[i]),1)}
function bounds(from,to){return {from:[...from],to:[...to]}}
function overlap(a,b){
  const from=a.from.map((v,i)=>Math.max(v,b.from[i])),to=a.to.map((v,i)=>Math.min(v,b.to[i]))
  return to.every((v,i)=>v>from[i])?{from,to}:null
}

// 先按所有有效平面切分，再沿三个方向合并连续切片。只在同一源盒内合并，保留材质与 UV 分界。
function combine(cells){
  for(let axis=0;axis<3;axis++){
    const u=(axis+1)%3,v=(axis+2)%3
    const compare=(a,b)=>a.from[u]-b.from[u]||a.to[u]-b.to[u]||a.from[v]-b.from[v]||a.to[v]-b.to[v]
    cells.sort((a,b)=>compare(a,b)||a.from[axis]-b.from[axis])
    const merged=[]
    for(const cell of cells){
      const prev=merged.at(-1)
      if(prev&&compare(prev,cell)===0&&prev.to[axis]===cell.from[axis])prev.to[axis]=cell.to[axis]
      else merged.push(cell)
    }
    cells=merged
  }
  return cells
}

function partition(box,planes,keep){
  const cuts=Object.fromEntries(axes.map((key,i)=>[key,planes.map(p=>p[i])]))
  const cells=splitBox({from:box.from,to:box.to,faces:{}},cuts)
  return combine(cells.filter(keep))
}

function subtract(box,tools){
  const hits=tools.map(t=>overlap(box,t)).filter(Boolean)
  if(!hits.length)return [bounds(box.from,box.to)]
  return partition(box,hits.flatMap(t=>[t.from,t.to]),c=>!hits.some(t=>c.from.every((x,i)=>x>=t.from[i]&&c.to[i]<=t.to[i])))
}

function machine(box,args,tools){
  const {op,thickness,open=[],width,steps=2,margin,depth,face}=args
  const positive=(n,k)=>check(Number.isFinite(n)&&n>0,`${k} 需要正的有限数值`)
  if(op==='difference')return subtract(box,tools)
  if(op==='trim'||op==='intersection'){
    const common=tools.reduce((a,b)=>a&&overlap(a,b),box)
    return common?[common]:[]
  }
  if(op==='bevel'){
    positive(width,'width')
    check(Number.isInteger(steps)&&steps>=1&&steps<=5,'steps 需为 1–5 的整数')
    check(box.to.every((v,i)=>v-box.from[i]>2*width),'倒角 width 须小于最短边的一半')
    const pitch=width/steps,planes=[]
    for(let n=1;n<=steps;n++)planes.push(box.from.map(x=>x+n*pitch),box.to.map(x=>x-n*pitch))
    check(planes.every(p=>p.every((x,i)=>x>box.from[i]&&x<box.to[i])),'倒角尺寸低于可表示精度')
    // 距每对相邻外平面的距离之和 ≥ width；用格子最近点判定，阶梯始终向内让位。
    return partition(box,planes,c=>{
      const d=c.from.map((x,i)=>Math.round(Math.min(x-box.from[i],box.to[i]-c.to[i])/pitch)).sort((a,b)=>a-b)
      return d[0]+d[1]>=steps
    })
  }
  const cut=bounds(box.from,box.to)
  if(op==='inset'){
    positive(margin,'margin');positive(depth,'depth')
    check(names.includes(face),'face 需为 north/south/east/west/up/down')
    for(const [i,pair] of sides.entries()){
      if(pair[0]===face)cut.to[i]=cut.from[i]+depth
      else if(pair[1]===face)cut.from[i]=cut.to[i]-depth
      else {cut.from[i]+=margin;cut.to[i]-=margin}
    }
    check(cut.from.every((x,i)=>x<cut.to[i]&&cut.to[i]-x<box.to[i]-box.from[i]),'margin 需小于面最短边一半，depth 须小于法向厚度')
  }else{
    positive(thickness,'thickness')
    check(Array.isArray(open)&&open.length<6&&open.every(k=>names.includes(k))&&new Set(open).size===open.length,'open 需为不重复面名数组，至少保留一个壁面')
    for(const [i,[low,high]] of sides.entries()){
      if(!open.includes(low)){
        if(op==='shell')box.from[i]-=thickness
        else cut.from[i]+=thickness
      }
      if(!open.includes(high)){
        if(op==='shell')box.to[i]+=thickness
        else cut.to[i]-=thickness
      }
    }
    validateBox(box,'外壳 thickness');validateBox(cut,'内腔 thickness')
  }
  return subtract(box,[cut])
}

// 输出块内部不相交，因此同一面上的覆盖矩形面积可以直接相加。部分遮挡不得关掉整面。
function covered(part,parts,axis,high){
  const plane=(high?part.to:part.from)[axis],u=(axis+1)%3,v=(axis+2)%3
  const area=(part.to[u]-part.from[u])*(part.to[v]-part.from[v])
  let total=0
  for(const p of parts){
    if((high?p.from:p.to)[axis]!==plane)continue
    const span=i=>Math.max(0,Math.min(p.to[i],part.to[i])-Math.max(p.from[i],part.from[i]))
    total+=span(u)*span(v)
  }
  return total>=area*(1-1e-12)
}

function crop(part,source,box){
  const cuts=Object.fromEntries(axes.map((key,i)=>[key,[part.from[i],part.to[i]]]))
  return splitBox({from:box.from,to:box.to,faces:source.faces},cuts).find(c=>c.from.every((x,i)=>x===part.from[i])).faces
}

function project(part,parts,source,box,intersect){
  // 与 slice 共用逐面朝向、翻转和旋转规则。外壳以扩大后的外表面为基准。
  const faces=crop(part,source,box)
  for(const [axis,pair] of sides.entries())for(const [high,key] of pair.entries()){
    // 交集某一边界可能来自另一个即将被消耗的源盒，优先保留那个面而非投影。
    const edge=high?'to':'from'
    const owner=intersect?.find(c=>c[edge][axis]===part[edge][axis])??source
    if(owner!==source)faces[key]=crop(part,owner,owner)[key]
    const original=owner.faces[key],f=faces[key]
    f.rotation=original.rotation??0
    f.cullface=f.inside?'':original.cullface??''
    f.hidden=covered(part,parts,axis,high)
    f.texture=f.hidden?null:f.inside?(original.texture??false):original.texture
  }
  return faces
}

function plan(args,find){
  const {op,ids,tools=[],apply=false,maxCubes=256,page=0}=args
  check(typeof op==='string'&&Object.hasOwn(options,op),`op 可选 ${Object.keys(options).join('/')}`)
  const allowed=['op','ids','apply','maxCubes','page',...options[op]]
  for(const k of Object.keys(args))check(allowed.includes(k),`${op} 不支持参数 ${k}`)
  check(typeof apply==='boolean','apply 须为布尔值')
  check(Number.isSafeInteger(page)&&page>=0&&!(apply&&page),'page 从 0 开始，提交时请省略')
  check(Number.isInteger(maxCubes)&&maxCubes>=1&&maxCubes<=512,'maxCubes 需为 1–512 的整数')
  check(Array.isArray(ids)&&ids.length>0&&ids.length<=64,'ids 需包含 1–64 个方盒名称或 UUID')
  check(Array.isArray(tools)&&tools.length<=64,'tools 须为至多 64 个刀具的数组')
  if(op==='union')check(ids.length>=2,'union 至少需要两个 ids')
  else if(op==='intersection')check(ids.length+tools.length>=2,'intersection 至少需要两个操作数')
  else check(ids.length===1,`${op} 的 ids 仅填一个目标方盒`)
  if(op==='difference')check(tools.length>0,'difference 需要非空 tools')
  if(op==='trim')check(tools.length===1,'trim 需要一个 tools 裁切框')
  check(!Format.box_uv||Format.optional_box_uv,'当前格式仅支持盒式 UV；csg 需要逐面 UV')
  const get=(id,label)=>{
    check(typeof id==='string'&&id.trim(),`${label} 需要名称或 UUID`)
    return find(Cube.all,id,label)
  }
  const sources=ids.map((id,i)=>get(id,`ids[${i}]`)),base=sources[0]
  const cutters=tools.map((t,i)=>{
    if(typeof t==='string')return get(t,`tools[${i}]`)
    check(t&&typeof t==='object'&&Object.keys(t).every(k=>k==='from'||k==='to'),`tools[${i}] 仅支持名称、UUID 或 {from,to}`)
    validateBox(t,`tools[${i}]`);return t
  })
  const named=[...sources,...cutters.filter((_,i)=>typeof tools[i]==='string')]
  check(new Set(named).size===named.length,'ids 或 tools 重复引用同一方盒')
  const zero=[0,0,0],rotation=base.rotation??zero
  const same=(a,b)=>vector(a)&&vector(b)&&a.every((x,i)=>x===b[i])
  for(const c of named){
    validateBox(c,c.name)
    check(!c.inflate&&!c.rescale&&!c.stretch?.some(v=>v!==1),`${c.name} 存在 inflate/rescale/stretch，需先取消膨胀或拉伸`)
    check(c.parent===base.parent&&same(rotation,c.rotation??zero)&&(!rotation.some(Boolean)||same(c.origin??zero,base.origin??zero)),`${c.name} 需同父组、同旋转，非零旋转时还须同轴心`)
  }
  for(const c of sources){
    for(let node=c;node&&node!=='root';node=node.parent)check(!node.locked,`方盒 ${c.name} 或其父级已锁定`)
    for(const k of names){
      const f=c.faces?.[k]
      check(vector(f?.uv,4)&&[0,90,180,270].includes(f.rotation??0),`${c.name}.${k} 需要有效 UV 与 90° 倍数旋转`)
    }
  }
  const parts=[],removed=[],blockers=[],frames=[]
  for(const [i,c] of sources.entries()){
    const box=bounds(c.from,c.to)
    frames.push(box)
    const chunks=op==='union'?subtract(box,sources.slice(0,i)):i?[]:machine(box,args,[...sources.slice(1),...cutters])
    if(!chunks.length)removed.push(c.uuid)
    for(const p of chunks)parts.push({source:i,from:p.from,to:p.to})
  }
  if(!parts.length)blockers.push('结果为空，拒绝清空目标')
  if(parts.length>maxCubes)blockers.push(`需要 ${parts.length} 盒，超过 maxCubes=${maxCubes}`)
  if(parts.some(p=>p.from.some((x,i)=>+x.toFixed(5)>=+p.to[i].toFixed(5))))blockers.push('导出保留 5 位小数后出现零厚度')
  if(Format.integer_size&&parts.some(p=>p.from.some((x,i)=>Math.abs(p.to[i]-x-Math.round(p.to[i]-x))>1e-7)))blockers.push('当前格式需要整数尺寸')
  if(['java_block','java_item'].includes(Format.id)&&parts.some(p=>[...p.from,...p.to].some(x=>x< -16||x>32)))blockers.push('Java 坐标限制为 [-16,32]')
  const report={op,canApply:!blockers.length,applied:false,count:parts.length,maxCubes,volume:parts.reduce((n,c)=>n+volume(c),0),removed,retainedTools:named.slice(sources.length).map(c=>c.uuid),blockers}
  if(op==='bevel')report.stepSize=args.width/(args.steps??2)
  if(!blockers.length){
    let hidden=0,projected=0
    for(const p of parts){
      const c=sources[p.source]
      p.faces=project(p,parts,c,frames[p.source],op==='intersection'?sources:null)
      if(same(p.from,c.from)&&same(p.to,c.to)&&names.every(key=>p.faces[key].texture===c.faces[key].texture)){
        p.unchanged=true;p.uuid=c.uuid
      }
      for(const f of Object.values(p.faces))if(f.hidden)hidden++;else if(f.inside)projected++
    }
    Object.assign(report,{hidden,projected,unchanged:!removed.length&&parts.every(p=>p.unchanged)})
  }
  return {report,sources,parts}
}

export function registerCsg({add,change,find,info,fullPlan=false}){
  add('csg',help,(args={})=>{
    const {report,sources,parts}=plan(args,find)
    const offset=(args.page??0)*12
    const result=()=>{
      // 提交后源盒已经变化，不能通过重放原请求来翻页。
      const page=report.applied||fullPlan?parts:parts.slice(offset,offset+12)
      return info({...report,parts:page.map(({source,from,to,uuid})=>({source:sources[source].name,from,to,uuid})),next:!report.applied&&offset+12<parts.length?offset/12+1:null})
    }
    if(!args.apply||report.unchanged)return result()
    check(report.canApply,`csg 未提交：${report.blockers.join('；')}`)
    const aspects={elements:sources.slice(),outliner:true}
    const usedNames=new Set(Cube.all.map(c=>c.name))
    return change(aspects,`Cube ${args.op}`,()=>{
      for(const [i,c] of sources.entries()){
        const pieces=parts.filter(p=>p.source===i)
        if(!pieces.length){c.remove();continue}
        if(pieces[0].unchanged)continue
        const data=c.getSaveCopy();delete data.uuid
        let index=1
        for(const [j,p] of pieces.entries()){
          let target=c
          if(j){
            let name
            do{name=`${c.name}_${++index}`}while(usedNames.has(name))
            usedNames.add(name)
            target=new Cube({...data,name});aspects.elements.push(target)
          }
          target.box_uv=false;target.autouv=0;target.from=p.from.slice();target.to=p.to.slice()
          for(const [key,f] of Object.entries(p.faces)){
            const face=target.faces[key]
            face.uv=f.uv;face.texture=f.texture;face.rotation=f.rotation
            face.cullface=f.cullface
          }
          if(j)target.addTo(c.parent).init()
          check(p.from.every((x,i)=>target.from[i]===x&&target.to[i]===p.to[i])&&!target.box_uv,`当前格式无法保留 ${target.name} 的几何或逐面 UV`)
          target.preview_controller.updateGeometry(target);target.preview_controller.updateUV(target)
          p.uuid=target.uuid
        }
      }
      report.applied=true
      return result()
    },true)
  })
}
