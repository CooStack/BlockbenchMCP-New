import {staticBounds} from './audit.js'
import {constraintKey} from './constraints.js'
import {patternKey} from './pattern.js'

const help = `只读局部上下文，不需 revision。{target:"left_arm",near:1,include:["ancestors","children","bounds","nearby","constraints","animations","textures"]}。target 填唯一名称或 UUID，默认递归整个子树。near 按静态模型包围盒筛附近方盒，非实际穿透深度。include 默认全部，recursive:false 只取目标和直接子节点。可另用 {region:[[0,0,0],[8,8,8]],texture:"skin"} 筛相交方盒，或只按纹理筛选。\n{since:"12"} 取指定工程版本后的增量（独立调用），按 UUID 和字段名列变更，不传整个模型；桌面插件内存最近 16 次，重载或过期后重新查目标。offset 从 0 开始，limit 默认 12，最多 100。`
const sections = ['ancestors','children','bounds','nearby','constraints','animations','textures']
const collections = ['groups','elements','textures','animations','animation_controllers',constraintKey,patternKey]
const ignore = new Set(['selected','primary_selected','isOpen','saved'])
const keysOf = (a,b) => [...new Set([...Object.keys(a), ...Object.keys(b)])]
const differs = (a,b) => a!==b && JSON.stringify(a)!==JSON.stringify(b)

// 只留结构化字段名；不保留位图、绝对路径、历史关键帧或对工程对象的引用。
function index(model) {
  const map = new Map()
  for (const kind of collections) {
    const rows = model[kind]
    if (!Array.isArray(rows)) continue
    rows.forEach((item,i)=>{
      if (!item || typeof item!=='object') return
      const id=item.uuid || item.id || `${kind}:${i}`
      map.set(`${kind}:${id}`,{kind,id,item})
    })
  }
  const stack = [[model.outliner,'root']]
  while (stack.length) {
    const [list,parent] = stack.pop()
    if (!Array.isArray(list)) continue
    for (const [order,node] of list.entries()) {
      const id=typeof node==='string' ? node : node?.uuid
      if (!id) continue
      const key=typeof node==='string'?`elements:${id}`:`groups:${id}`
      if (!map.has(key) && typeof node==='object') {
        const {children,...item}=node
        map.set(key,{kind:'groups',id,item})
      }
      const row=map.get(key)
      if (row) Object.assign(row,{parent,order})
      if (node?.children) stack.push([node.children,id])
    }
  }
  return map
}
export function revisionDiff(before,after) {
  const a=index(before), b=index(after), rows=[]
  const fields=keysOf(before,after).filter(k=>k!=='outliner' && !(collections.includes(k) && (Array.isArray(before[k])||Array.isArray(after[k]))) && differs(before[k],after[k]))
  if (fields.length) rows.push({kind:'project',change:'modify',fields})
  for (const id of new Set([...a.keys(),...b.keys()])) {
    const from=a.get(id),to=b.get(id),{kind,item}=to??from
    const change=!from?'add':!to?'remove':'modify'
    const row={kind,uuid:(to??from).id,name:item.name,change}
    if (from && to) {
      const changed=keysOf(from.item,to.item).filter(k=>!ignore.has(k) && differs(from.item[k],to.item[k]))
      for (const key of ['parent','order']) if (from[key]!==to[key]) changed.push(key)
      if (!changed.length) continue
      row.fields=changed
    }
    rows.push(row)
  }
  return rows
}

export function createJournal() {
  const history=new WeakMap()
  function record(project,prior,version,content) {
    if (!prior || prior.version===version) return
    const logs=history.get(project)??[]
    const rows=revisionDiff(JSON.parse(prior.content),JSON.parse(content))
    if (rows.length>8192) { history.delete(project); return }
    logs.push({from:prior.version,to:version,rows})
    while (logs.length>16 || logs.reduce((n,x)=>n+x.rows.length,0)>8192) logs.shift()
    history.set(project,logs)
  }
  function read(project,since,version,prior,content) {
    if (!['string','number'].includes(typeof since) || !/^\d+$/.test(String(since)) || !Number.isSafeInteger(+since) || +since>version) throw Error('since 需为当前或更早的版本号')
    const rows=[]
    let cursor=+since
    for (const batch of history.get(project)??[]) {
      if (batch.from!==cursor) continue
      for (const row of batch.rows) rows.push({...row,revision:String(batch.to)})
      cursor=batch.to
    }
    if (cursor!==version && cursor===prior?.version) {
      for (const row of revisionDiff(JSON.parse(prior.content),JSON.parse(content))) rows.push({...row,revision:String(version)})
      cursor=version
    }
    if (cursor!==version) throw Error(`增量版本 ${since} 已过期或未记录，当前 ${version}；请重新查询 context 目标`)
    return rows
  }
  return {record,read}
}

const ref=node=>({name:node.name,uuid:node.uuid,type:node.type})
const round=n=>+n.toFixed(6)
const bounds=({min,max})=>({min:min.map(round),max:max.map(round)})
const gap=(a,b)=>Math.hypot(...a.min.map((x,i)=>Math.max(0,x-b.max[i],b.min[i]-a.max[i])))
const textures=cube=>[...new Set(Object.values(cube.faces??{}).filter(f=>f.texture!==null).map(f=>f.getTexture?.()?.uuid || f.texture).filter(Boolean))]
function objectRows(args,find) {
  const {target,region,texture,near=1,include=sections,recursive=true}=args
  if (!Number.isFinite(near)||near<0 || typeof recursive!=='boolean') throw Error('near 需为非负有限数，recursive 需为布尔值')
  if (!Array.isArray(include)||!include.length||include.some(s=>!sections.includes(s))) throw Error(`include 指定 ${sections.join('、')}`)
  const nodes=[...(Project.groups??[]),...Project.elements], cubes=Project.elements.filter(n=>n.type==='cube')
  const atlas=Project.textures??[]
  const rows=[]
  if (region!==undefined || texture!==undefined) {
    if (target!==undefined) throw Error('target 与 region/texture 筛选分开调用')
    if (region!==undefined && (!Array.isArray(region)||region.length!==2||!region.every(v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite))||region[0].some((v,i)=>v>region[1][i]))) throw Error('region 需为 [minXYZ,maxXYZ]')
    const tex=texture===undefined?null:find(atlas,texture,'texture')
    const {boxes,notes}=staticBounds(tex?cubes.filter(c=>textures(c).includes(tex.uuid)):cubes)
    for(const box of boxes) if(!region || !gap(box,{min:region[0],max:region[1]})) rows.push({...ref(box.cube),...bounds(box)})
    return {rows,notes}
  }
  if (typeof target!=='string'||!target) throw Error('context 需传 target，或使用 since、region、texture')
  const root=find(nodes,target,'target'), selected=new Set([root]), path=new Set([root])
  const children=new Map()
  for(const n of nodes){
    if (!children.has(n.parent)) children.set(n.parent,[])
    children.get(n.parent).push(n)
  }
  for(let n=root.parent;n&&n!=='root';n=n.parent){
    if (path.has(n)||typeof n!=='object') throw Error('父节点循环或失效')
    path.add(n)
    if(include.includes('ancestors')) rows.push({relation:'ancestor',...ref(n)})
  }
  for(const n of selected){
    if(n!==root&&!recursive) continue
    for(const child of children.get(n)??[]){
      selected.add(child)
      if(include.includes('children')) rows.push({relation:'child',...ref(child),parent:n.uuid})
    }
  }
  const summary={target:{...ref(root),origin:root.origin??root.position,rotation:root.rotation},nodes:selected.size}
  const ids=new Set([...selected].map(n=>n.uuid))
  // 片段可能只给子树外的驱动端打键，查同一目标时也应显示这些轨道。
  const drivers=new Set()
  if(include.includes('constraints')||include.includes('animations')) {
    for(const c of Project[constraintKey]??[]) if(ids.has(c.bone)||ids.has(c.source)) {
      if(c.source) drivers.add(c.source)
      if(include.includes('constraints')) rows.push({relation:'constraint',...c})
    }
    for(const node of nodes) if (node.ik_target && [node.uuid,node.ik_target,node.ik_source,node.ik_pole].some(id=>ids.has(id))) {
      drivers.add(node.uuid)
      if(node.ik_pole) drivers.add(node.ik_pole)
      if(include.includes('constraints')) rows.push({relation:'ik',...ref(node),source:node.ik_source,target:node.ik_target,pole:node.ik_pole})
    }
  }
  if(include.includes('animations')) for(const clip of Project.animations??[]) {
    for (const [id,track] of Object.entries(clip.animators??{})) if((ids.has(id)||drivers.has(id))&&track.keyframes?.length) rows.push({relation:'clip',clip:clip.name,uuid:clip.uuid,bone:track.name??id,keys:track.keyframes.length,...(!ids.has(id)&&{via:'driver'})})
  }
  const inside=cubes.filter(c=>selected.has(c))
  if(include.includes('textures')) for(const id of new Set(inside.flatMap(textures))) rows.push({relation:'texture',uuid:id,name:atlas.find(t=>t.uuid===id)?.name})
  if(inside.length && (include.includes('bounds')||include.includes('nearby'))){
    const {boxes,notes}=staticBounds(include.includes('nearby')?cubes:inside)
    if (notes.length) summary.notes=notes.slice(0,3)
    const area={min:[Infinity,Infinity,Infinity], max:[-Infinity,-Infinity,-Infinity]}
    for(const box of boxes) if(selected.has(box.cube)) for(let i=0;i<3;i++){
      area.min[i]=Math.min(area.min[i],box.min[i]); area.max[i]=Math.max(area.max[i],box.max[i])
    }
    summary.bounds=bounds(area)
    if(include.includes('nearby')) for(const box of boxes) if(!selected.has(box.cube) && gap(area,box)<=near) rows.push({relation:'nearby',...ref(box.cube),aabbGap:round(gap(area,box))})
  }
  return {rows,...summary}
}
export function registerContext({add,find,info}) {
  add('context',help,(args,owner,shared,raw,meta)=>{
    const {since,offset=0,limit=12}=args
    const allowed=since===undefined?['target','region','texture','near','include','recursive']:['since']
    for(const key of Object.keys(args)) if(![...allowed,'offset','limit'].includes(key)) throw Error(`context 不适用参数 ${key}`)
    if(!Number.isInteger(offset)||offset<0||!Number.isInteger(limit)||limit<1||limit>100) throw Error('offset 从零开始，limit 为 1–100 的整数')
    if(since!==undefined&&!meta?.changes) throw Error('增量 context 需单独调用')
    const {rows,...summary}=since===undefined?objectRows(args,find):{since,rows:meta.changes(since)}
    return info({...summary,total:rows.length,offset,next:offset+limit<rows.length?offset+limit:null,items:rows.slice(offset,offset+limit)})
  })
}
