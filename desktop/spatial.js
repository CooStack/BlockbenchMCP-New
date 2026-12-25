import {watchIK} from './rig.js'
import {constraintKey, constraintScope} from './constraints.js'

const help=`静态装配 spatial，source、target 用方盒/普通组名称或 UUID；world 指模型绑定姿态，local 原点为自身轴心。所有写操作默认只预演，确认后原参数加 apply:true，整批一次撤销。
inspect: source、anchor? 查轴心、包围盒、挂点和法线；measure: source、target、sourceAnchor?、targetAnchor? 查挂点差及最近方盒对的间隙/穿深；convert: point:[x,y,z]、from/to 为对象名或 world，direction:true 只转换方向。
attach: {"op":"attach","source":"horn","sourceAnchor":"down","target":"head","targetAnchor":"up","alignNormal":true,"offset":[0,-0.2,0]}。法线相对，可加 gap 沿目标法线留缝。挂点可用 pivot、center、west/east/down/up/north/south、局部 [x,y,z]、{uv:[0.5,1,0.5],normal:[0,1,0]} 或 {node:"子挂点",anchor:"pivot"}。
align: source 或 ids 批量对齐 target，axes 如 xz，默认世界包围盒中心，可配 sourceAnchor/targetAnchor、offset。distribute: ids 至少三个，axis:x/y/z，mode:gap(等净距)或 center，固定两端。
transform: {"op":"transform","source":"arm","rotate":[0,0,30],"scale":1.2,"translate":[1,0,0]}，可传 ids 代替 source；space:world/local/parent；pivot 是共用世界旋转缩放点，省略用各自轴心。pivot: {"op":"pivot","source":"arm","point":[0,8,0]} 世界坐标换轴保姿，也可用 anchor 代替 point。reparent: source、parent(组或 root) 保姿换父。仅保静态姿态，不重定向动作；盒式 UV 缩放需另核贴图。`

const options={
  inspect:'source anchor', measure:'source target sourceAnchor targetAnchor', convert:'from to point direction',
  attach:'source target sourceAnchor targetAnchor offset alignNormal gap',
  align:'source ids target sourceAnchor targetAnchor offset axes', distribute:'ids axis mode',
  transform:'source ids translate rotate scale space pivot', pivot:'source point anchor', reparent:'source parent'
}
const faces={west:[-1,0,0],east:[1,0,0],down:[0,-1,0],up:[0,1,0],north:[0,0,-1],south:[0,0,1]}
const xyz='xyz', rad=Math.PI/180, eps=1e-8
const vec=(x,y,z)=>new THREE.Vector3(x,y,z)
const quat=()=>new THREE.Quaternion()
const arr=v=>v.toArray().map(n=>{
  check(Number.isFinite(n),'空间计算溢出，请缩小坐标范围')
  return +n.toFixed(9)
})
const minus=(a,b)=>a.clone().sub(b)
const inverse=q=>q.clone().invert()
const unit=i=>vec().setComponent(i,1)
const rotation=(angles,order='ZYX')=>quat().setFromEuler(new THREE.Euler(...angles.map(n=>n*rad),order))
const orderOf=n=>n.mesh?.rotation?.order ?? 'ZYX'
const parentOf=n=>n.parent || 'root'
const field=n=>n.type==='locator'?'position':'origin'
function check(ok,message){if(!ok) throw Error(message)}
function vector(v,label){
  check(Array.isArray(v)&&v.length===3&&v.every(Number.isFinite),`${label} 需为三个有限数值 [x,y,z]`)
  return vec(...v)
}
function readOptions(a){
  check(typeof a?.op==='string'&&Object.hasOwn(options,a.op),`spatial.op 可选 ${Object.keys(options).join('、')}`)
  const allowed=['op',...options[a.op].split(' ')]
  if(!['inspect','measure','convert'].includes(a.op)) allowed.push('apply')
  for(const key of Object.keys(a)){
    check(allowed.includes(key),`${a.op} 不接受字段 ${key}，可用 ${allowed.join('、')}`)
    if(['direction','alignNormal','apply'].includes(key)) check(typeof a[key]==='boolean',`${key} 需为布尔值`)
  }
}

// Blockbench 存的是未旋转的绝对轴心，局部坐标是相对本节点轴心的偏移。静态查询不读取播放中的 mesh 矩阵。
function scene(find){
  const nodes=[...Group.all,...Outliner.elements]
  const resolve=(id,key)=>{
    check(typeof id==='string'&&id.trim(),`${key} 需为名称或 UUID`)
    return find(nodes,id,key)
  }
  const root={p:vec(),origin:vec(),q:quat()}
  const frames=new Map([['root',root]])
  const visiting=new Set()
  function frame(node){
    if(frames.has(node)) return frames.get(node)
    check(node&&['group','cube','locator'].includes(node.type),`仅支持普通组、方盒和定位器，检查 ${node?.name??node}`)
    check(!visiting.has(node),`「${node.name}」父级循环`)
    visiting.add(node)
    const parent=frame(parentOf(node))
    check(!node.rescale&&[node.scale,node.stretch].every(s=>s==null||typeof s==='function'||s===1||Array.isArray(s)&&s.every(n=>n===1)),`「${node.name}」带 rescale、scale 或 stretch，无法按刚体计算`)
    const origin=vector(node[field(node)],`${node.name}.${field(node)}`)
    const p=minus(origin,parent.origin).applyQuaternion(parent.q).add(parent.p)
    const angles=vector(node.rotation??[0,0,0],`${node.name}.rotation`)
    const local=rotation(angles.toArray(),orderOf(node))
    const result={node,parent,origin,p,local,q:parent.q.clone().multiply(local).normalize()}
    frames.set(node,result); visiting.delete(node)
    return result
  }
  function part(node){
    const base=frame(node), members=new Set(), boxes=[]
    const bounds=new THREE.Box3(), localBounds=new THREE.Box3(), inv=inverse(base.q)
    const stack=[node]
    while(stack.length){
      const item=stack.pop()
      check(!members.has(item),`「${item.name}」层级重复或循环`)
      members.add(item)
      const f=frame(item)
      if(item.type==='group'){
        for(const child of item.children){
          check(child.parent===item,`「${child.name}」父级不一致`)
          stack.push(child)
        }
      }else if(item.type==='cube'){
        const lo=vector(item.from,'from'), hi=vector(item.to,'to')
        check(Number.isFinite(item.inflate??0),`${item.name}.inflate 应为有限数值`)
        const half=minus(hi,lo).multiplyScalar(0.5).addScalar(item.inflate??0)
        check(half.toArray().every(n=>n>=0),`「${item.name}」方盒尺寸为负`)
        const center=lo.add(hi).multiplyScalar(0.5).sub(f.origin).applyQuaternion(f.q).add(f.p)
        const axes=[0,1,2].map(i=>unit(i).applyQuaternion(f.q)), corners=[]
        for(let i=0;i<8;i++){
          const point=center.clone()
          axes.forEach((axis,j)=>point.addScaledVector(axis,half.getComponent(j)*(i&(1<<j)?1:-1)))
          corners.push(point); bounds.expandByPoint(point)
          localBounds.expandByPoint(minus(point,base.p).applyQuaternion(inv))
        }
        boxes.push({item,center,axes,half,corners})
      }
    }
    if(!boxes.length){bounds.expandByPoint(base.p);localBounds.expandByPoint(vec())}
    return {...base,members,boxes,bounds,localBounds}
  }
  function anchor(partData,spec='center',world=false){
    const {p,q,bounds,localBounds,members}=partData
    if(spec==='pivot') return {point:p.clone()}
    if(Array.isArray(spec)) return {point:vector(spec,'anchor').applyQuaternion(q).add(p)}
    if(typeof spec==='object'&&spec&&Object.hasOwn(spec,'node')){
      check(Object.keys(spec).every(k=>k==='node'||k==='anchor')&&!spec.anchor?.node,'子挂点只接受 node 和 anchor，不能嵌套 node')
      const node=resolve(spec.node,'anchor.node')
      check(members.has(node),'anchor.node 需位于指定部件内')
      return anchor(part(node),spec.anchor??'pivot')
    }
    let uv=vec(0.5,0.5,0.5), normal
    if(typeof spec==='string'&&Object.hasOwn(faces,spec)){
      normal=vec(...faces[spec]); uv.addScaledVector(normal,0.5)
    }else if(spec!=='center'){
      check(typeof spec==='object'&&spec&&Object.keys(spec).every(k=>k==='uv'||k==='normal'),'挂点需为 pivot、center、面名、局部 XYZ、{uv,normal?} 或 {node,anchor?}')
      uv=vector(spec.uv,'anchor.uv')
      check(uv.toArray().every(n=>n>=0&&n<=1),'anchor.uv 分量应在 0–1 之间')
      if(spec.normal!==undefined){
        normal=vector(spec.normal,'anchor.normal'); check(normal.length()>eps,'挂点法线不能为零');normal.normalize()
      }
      world=false
    }
    const box=world?bounds:localBounds
    const point=box.getSize(vec()).multiply(uv).add(box.min)
    if(!world){point.applyQuaternion(q).add(p);normal?.applyQuaternion(q)}
    return {point,normal}
  }
  return {resolve,frame,part,anchor}
}

// 有向盒相交用 15 根分离轴；分开时最近特征必包含顶点-盒或棱-棱，AABB 只用于剪枝。
function separation(a,b){
  const delta=minus(b.center,a.center)
  const radius=(box,v)=>box.axes.reduce((s,u,i)=>s+Math.abs(v.dot(u))*box.half.getComponent(i),0)
  let depth=Infinity, direction
  const axes=[...a.axes,...b.axes,...a.axes.flatMap(u=>b.axes.map(v=>u.clone().cross(v)))]
  for(const axis of axes){
    if(axis.lengthSq()<eps*eps) continue
    const n=axis.clone().normalize(), d=delta.dot(n)
    const overlap=radius(a,n)+radius(b,n)-Math.abs(d)
    if(overlap<depth){depth=overlap;direction=n.multiplyScalar(d<0?1:-1)}
    if(depth < -eps) break
  }
  if(depth>eps) return {distance:0,penetration:depth,moveSource:arr(direction.multiplyScalar(depth))}
  let best=Infinity, left, right
  function consider(x,y){
    const d=x.distanceToSquared(y)
    if(d<best){best=d;left=x;right=y}
  }
  function clamp(point,box){
    const relative=minus(point,box.center), closest=box.center.clone()
    box.axes.forEach((axis,i)=>{
      const r=box.half.getComponent(i)
      closest.addScaledVector(axis,Math.max(-r,Math.min(r,relative.dot(axis))))
    })
    return closest
  }
  for(const p of a.corners) consider(p,clamp(p,b))
  for(const p of b.corners) consider(clamp(p,a),p)
  // 所有端点已与另一整盒比较，此处只需检查两条直线的垂足都在棱内的情形。
  for(const [i,u] of a.axes.entries()) for(const [j,v] of b.axes.entries()){
    const dot=u.dot(v), det=1-dot*dot
    if(det<Number.EPSILON*8) continue
    for(let m=0;m<8;m++) if(!(m&(1<<i))) for(let n=0;n<8;n++) if(!(n&(1<<j))){
      const x=a.corners[m],y=b.corners[n],d=minus(y,x)
      const s=(d.dot(u)-dot*d.dot(v))/det, t=dot*s-d.dot(v)
      if(s>=0&&s<=2*a.half.getComponent(i)&&t>=0&&t<=2*b.half.getComponent(j)){
        consider(x.clone().addScaledVector(u,s),y.clone().addScaledVector(v,t))
      }
    }
  }
  check(left&&right,'最近点计算溢出，请缩小坐标范围')
  return {distance:Math.sqrt(best),penetration:0,nearestSource:arr(left),nearestTarget:arr(right)}
}

function measure(source,target){
  const pairs=source.boxes.length*target.boxes.length
  if(!pairs) return {pairs}
  check(pairs<=65536,'测量超过 65536 对方盒，请改选局部子组')
  let result
  for(const a of source.boxes) for(const b of target.boxes){
    if(result){
      a.aabb??=new THREE.Box3().setFromPoints(a.corners)
      b.aabb??=new THREE.Box3().setFromPoints(b.corners)
      if(!a.aabb.clone().expandByScalar(result.distance).intersectsBox(b.aabb)) continue
    }
    const pair=separation(a,b)
    if(!result||pair.distance<result.distance||pair.penetration>result.penetration){
      result={...pair,sourceCube:a.item.uuid,targetCube:b.item.uuid}
    }
  }
  return {pairs,...result}
}

function validate(node,patch){
  const fmt=globalThis.Format??{}
  const java=['java_block','java_item'].includes(fmt.id)
  for(const value of Object.values(patch)) check([value].flat().every(Number.isFinite),`「${node.name}」变换溢出`)
  if(patch.rotation){
    const axes=patch.rotation.filter(n=>Math.abs(n)>eps)
    if(node.type==='group') check(fmt.bone_rig!==false||!axes.length,'当前格式不支持组旋转，请旋转方盒')
    else {
      check(fmt.rotate_cubes!==false||!axes.length,'当前格式不支持方盒旋转')
      if(java||fmt.rotation_limit===true) check(axes.length<=1&&axes.every(n=>[22.5,45].some(v=>Math.abs(Math.abs(n)-v)<eps)),'当前格式的方盒仅支持单轴 0、±22.5、±45°')
    }
  }
  if(patch.from){
    if(java) check([...patch.from,...patch.to].every(n=>n>=-16-eps&&n<=32+eps),'Java 坐标超出 [-16,32]')
    const sizes=patch.to.map((n,i)=>n-patch.from[i])
    check(sizes.every((n,i)=>n>=0&&(node.to[i]===node.from[i]||n>0)),`「${node.name}」尺寸过小`)
    if(fmt.integer_size) check(sizes.every(n=>Math.abs(n-Math.round(n))<eps),'当前格式要求方盒尺寸为整数')
  }
}

function newParent(source,id,{resolve,frame}){
  const parent=id==='root'?'root':resolve(id,'parent')
  check(parent==='root'||parent.type==='group','parent 需为组或 root')
  check(!source.members.has(parent),'不能换父到自身或后代')
  frame(parent)
  for(let n=parent;n&&n!=='root';n=n.parent) check(!n.locked,`「${n.name}」已锁定`)
  if(parent===parentOf(source.node)) return
  if(source.node.type==='group'){
    // 只克隆移动的子树。树外控制器的默认 IK 边界仍按原父节点的引用识别。
    const copies=new Map([...source.members].map(n=>[n,{uuid:n.uuid,type:n.type,name:n.name}]))
    const projected=n=>copies.get(n)??n
    for(const [n,copy] of copies) copy.parent=n===source.node?parent:projected(n.parent)
    const groups=Group.all.map(projected)
    constraintScope({groups,[constraintKey]:globalThis.Project?.[constraintKey]})
    watchIK()(undefined,new Map([...groups,...Outliner.elements.map(projected)].map(n=>[n.uuid,n])))
  }
  return parent
}

function distribute(sources,{axis,mode='gap'},warnings){
  check(sources.length>=3,'distribute 至少需要三个对象')
  check(['x','y','z'].includes(axis)&&['gap','center'].includes(mode),'axis 为 x/y/z，mode 为 gap/center')
  const center=s=>s.bounds.getCenter(vec())[axis], size=s=>s.bounds.getSize(vec())[axis]
  sources.sort((a,b)=>center(a)-center(b))
  const left=sources[0],right=sources.at(-1)
  const span=mode==='gap'
    ?right.bounds.max[axis]-left.bounds.min[axis]-sources.reduce((n,s)=>n+size(s),0)
    :center(right)-center(left)
  if(span<0) warnings.add('固定两端之间的空间不足，等净距为负，部件会搭接')
  const shifts=new Map()
  let cursor=mode==='gap'?left.bounds.min[axis]:center(left)
  for(const s of sources){
    const offset=mode==='gap'?size(s):0
    const delta=s===left||s===right?0:cursor+offset/2-center(s)
    shifts.set(s,unit(xyz.indexOf(axis)).multiplyScalar(delta))
    cursor+=offset+span/(sources.length-1)
  }
  return shifts
}

function patchPart(s,p,q,scale,next,keepPose,frame,patches,warnings){
  const inv=inverse(next.q)
  const origin=minus(p,next.p).applyQuaternion(inv).add(next.origin)
  const local=inv.clone().multiply(q).normalize()
  // 保姿换轴：被移动方盒的顶点（或组内全部数据）需抵消轴心变化在旧局部基底下的位移。
  const anchorOrigin=origin.clone()
  if(keepPose) anchorOrigin.add(minus(s.p,p).applyQuaternion(inverse(s.q)))
  const map=v=>minus(v,s.origin).multiplyScalar(scale).add(anchorOrigin).toArray()
  for(const node of s.members){
    const originKey=field(node), patch={[originKey]:node===s.node?origin.toArray():map(frame(node).origin)}
    if(node===s.node&&1-Math.abs(local.dot(s.local))>Number.EPSILON*2){
      patch.rotation=new THREE.Euler().setFromQuaternion(local,orderOf(node)).toArray().slice(0,3).map(n=>n/rad)
      check(1-Math.abs(rotation(patch.rotation,orderOf(node)).dot(local))<1e-12,'无法精确表示旋转，请调整姿态后重试')
    }
    if(node.type==='cube'){
      patch.from=map(vec(...node.from));patch.to=map(vec(...node.to))
      if(scale!==1&&node.inflate) patch.inflate=node.inflate*scale
      if(scale!==1&&node.box_uv) warnings.add('缩放改变盒式 UV 占位，请检查纹理边界和重叠')
    }
    validate(node,patch)
    for(const [key,value] of Object.entries(patch)){
      if(Array.isArray(value)&&value.every((v,i)=>Math.abs(v-node[key]?.[i])<1e-12)) delete patch[key]
    }
    if(Object.keys(patch).length) patches.set(node,patch)
  }
}

function plan(a,context){
  const {resolve,frame,part,anchor}=context
  const {op}=a
  if(op==='convert'){
    const get=(id,key)=>id==='world'?frame('root'):frame(resolve(id,key))
    const from=get(a.from,'from'), to=get(a.to,'to'), point=vector(a.point,'point').applyQuaternion(from.q)
    if(!a.direction) point.add(from.p).sub(to.p)
    return {result:{point:arr(point.applyQuaternion(inverse(to.q)))}}
  }
  check((a.source!==undefined)!==(a.ids!==undefined),'指定 source 或 ids，二选一')
  const ids=a.ids===undefined?[a.source]:a.ids
  check(Array.isArray(ids)&&ids.length>=1&&ids.length<=256,'ids 需含 1–256 个对象')
  const sources=ids.map((id,i)=>part(resolve(id,a.ids?`ids[${i}]`:'source')))
  const first=sources[0]
  if(op==='inspect'){
    const {point,normal}=anchor(first,a.anchor)
    return {result:{uuid:first.node.uuid,pivot:arr(first.p),point:arr(point),normal:normal&&arr(normal),min:arr(first.bounds.min),max:arr(first.bounds.max),size:arr(first.bounds.getSize(vec())),cubes:first.boxes.length}}
  }
  const target=['measure','attach','align'].includes(op)?part(resolve(a.target,'target')):null
  if(op==='measure'){
    check(!first.members.has(target.node)&&!target.members.has(first.node),'测量对象不能相同或互为祖孙')
    const start=anchor(first,a.sourceAnchor).point,end=anchor(target,a.targetAnchor).point
    return {result:{start:arr(start),end:arr(end),delta:arr(minus(end,start)),anchorDistance:start.distanceTo(end),...measure(first,target)}}
  }
  const selected=new Set(), patches=new Map(), changes=[], warnings=new Set()
  for(const source of sources){
    check(source.node.type!=='locator','源部件应为方盒或组，定位器可作挂点')
    if(target) check(!source.members.has(target.node)&&!target.members.has(source.node),'目标不能与源部件相同或互为祖孙')
    for(let n=source.node;n&&n!=='root';n=n.parent) check(!n.locked,`「${n.name}」已锁定`)
    for(const node of source.members){
      check(!node.locked,`「${node.name}」已锁定`)
      check(!selected.has(node),'ids 不能重复或同时包含祖先与后代');selected.add(node)
    }
  }
  const parent=op==='reparent'?newParent(first,a.parent,context):undefined
  const shifts=op==='distribute'?distribute(sources,a,warnings):undefined
  for(const s of sources){
    let p=s.p.clone(),q=s.q.clone(),scale=1
    if(target){
      const align=op==='align',start=anchor(s,a.sourceAnchor,align),end=anchor(target,a.targetAnchor,align)
      const dest=end.point.add(vector(a.offset===undefined?[0,0,0]:a.offset,'offset'))
      if(a.gap!==undefined){
        check(Number.isFinite(a.gap)&&end.normal,'gap 需为有限数值且目标挂点需有法线')
        dest.addScaledVector(end.normal,a.gap)
      }
      if(a.alignNormal){
        check(start.normal&&end.normal,'alignNormal 需两个具有法线的挂点')
        const turn=quat().setFromUnitVectors(start.normal,end.normal.clone().negate())
        q.premultiply(turn); p.sub(start.point).applyQuaternion(turn).add(start.point)
      }
      const axes=a.axes===undefined?'xyz':a.axes
      check(typeof axes==='string'&&/^[xyz]+$/.test(axes)&&new Set(axes).size===axes.length,'axes 需为 xyz 的非空无重复子集')
      for(const axis of axes) p[axis]+=dest[axis]-start.point[axis]
    }else if(op==='distribute') p.add(shifts.get(s))
    else if(op==='pivot'){
      check((a.point!==undefined)!==(a.anchor!==undefined),'point 或 anchor 二选一')
      p=a.point!==undefined?vector(a.point,'point'):anchor(s,a.anchor).point
    }else if(op==='transform'){
      check(a.translate!==undefined||a.rotate!==undefined||a.scale!==undefined,'transform 需指定 translate、rotate 或 scale')
      const {space='world',rotate=[0,0,0],translate=[0,0,0]}=a
      check(['world','parent','local'].includes(space),'space 需为 world、parent 或 local')
      if(a.scale!==undefined) scale=a.scale
      check(Number.isFinite(scale)&&scale>0,'scale 需为正的等比缩放倍数')
      const basis=space==='local'?s.q:space==='parent'?s.parent.q:quat()
      const turn=basis.clone().multiply(rotation(vector(rotate,'rotate').toArray())).multiply(inverse(basis))
      const pivot=a.pivot===undefined?s.p:vector(a.pivot,'pivot')
      p.sub(pivot).multiplyScalar(scale).applyQuaternion(turn).add(pivot).add(vector(translate,'translate').applyQuaternion(basis))
      q.premultiply(turn)
    }
    patchPart(s,p,q,scale,parent?frame(parent):s.parent,op==='pivot',frame,patches,warnings)
    changes.push({name:s.node.name,uuid:s.node.uuid,before:arr(s.p),after:arr(p),rotation:patches.get(s.node)?.rotation,scale})
  }
  if([...selected].some(n=>n.type==='group')&&globalThis.Project?.animations?.length) warnings.add('仅变更绑定姿态，请复核动画和 IK，未重定向原轨道')
  const count=patches.size+(parent&&!patches.has(first.node)?1:0)
  return {patches,parent,source:first.node,result:{count,parts:changes.length,changes:changes.slice(0,8),omitted:Math.max(0,changes.length-8),parent:parent==='root'?'root':parent?.uuid,warnings:[...warnings]}}
}

// 交给通用建模事务：只返回 bb_edit 接受的方盒字段，不能丢弃骨架或层级变更。
export function spatialEdit(args){
  readOptions(args)
  check(!args.apply&&['transform','align','attach','distribute','pivot'].includes(args.op),'事务只接受未提交的方盒变换、装配、对齐、分布或换轴')
  const {patches}=plan(args,scene((nodes,id,key)=>{
    const matches=nodes.filter(n=>n.uuid===id||n.name===id)
    check(matches.length===1,`${key}=${id} 需匹配唯一名称或 UUID`)
    return matches[0]
  }))
  check(patches.size,'spatial 事务没有变更')
  const modify=[]
  for(const [node,patch] of patches){
    check(node.type==='cube',`事务无法变更非方盒「${node.name}」，请单独调用 spatial`)
    modify.push({uuid:node.uuid,...patch})
  }
  return {modify}
}

export function registerSpatial({add,change,find,info}){
  add('spatial',help,(args={})=>{
    readOptions(args)
    const {patches,parent,source,result}=plan(args,scene(find))
    const report=applied=>info({op:args.op,...(patches?{applied}:{}),...result})
    if(!args.apply||!patches||!patches.size&&!parent) return report(false)
    const edited=[...new Set([...patches.keys(),...(parent?[source]:[])])]
    const groups=edited.filter(n=>n.type==='group'),elements=edited.filter(n=>n.type!=='group')
    return change({groups,elements,outliner:!!parent},`Spatial: ${args.op}`,()=>{
      const verify=parent&&watchIK()
      if(parent){
        source.addTo(parent)
        check(parentOf(source)===parent,'编辑器拒绝更换父级')
        verify(); constraintScope()
      }
      for(const [node,patch] of patches) Object.assign(node,patch)
      return report(true)
    },true)
  })
}
