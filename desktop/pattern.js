export const patternKey = 'blockbench_new_patterns'

const patternHelp = `纯方盒或纯方盒组阵列，source 为名称/UUID。op 默认 plan 只试算，create 提交并保存关联。坐标按源的父组静止空间，count 含原件（2–256），最多新增 1024 个节点。可选 name 命名、uvStep:[u,v] 逐份错开 UV（默认共享）。
linear 线性：{"mode":"linear","source":"fin","count":8,"step":[2,0,0],"endScale":0.5}
radial 环形：{"mode":"radial","source":"blade","axis":"z","center":[0,8,0],"count":24,"angle":360}，axis 也可传向量，整圈不重复末端。
path 路径：{"mode":"path","source":"scale","points":[[0,0,0],[4,1,0],[6,4,0]],"count":6}，沿折线弧长分布，首点对齐源。环形和路径 follow 默认 true，跟随方向。
上述三种可用 endScale 末份等比倍率、rotationStep 每份叠加 XYZ 度、spacingPower 间距指数（默认 1）。
mirror 镜像：{"op":"create","source":"wing","mode":"mirror","axis":"x","center":[0,0,0]}，axis 可为 xy 等多轴组合。仅复制结构与 UV，不复制动画和约束。用 feature 更新或解除。`
const featureHelp = `局部重建已关联阵列。空查 list；id 为阵列名或 UUID，show 返回参数和源对应。{"op":"plan","id":"fin_linear","set":{"count":12}} 试算，改 op:update 提交，省略 set 按当前源重建。保留匹配节点 UUID；副本手改、锁定、缺失或删减被引用部件时拒绝。{"op":"detach","id":"fin_linear"} 仅解除关联，保留全部几何。`

const zero = [0,0,0], xyz = 'xyz', rad = Math.PI / 180
const pairs = [['east','west'],['up','down'],['south','north']]
const sides = pairs.flat()
const check = (valid, message) => { if (!valid) throw Error(message) }
const rounded = n => +n.toFixed(9)
const point = a => new THREE.Vector3().fromArray(a)
const coords = p => p.toArray().map(rounded)
const order = node => node.mesh?.rotation?.order ?? 'ZYX'
const quaternion = (a,sequence='ZYX') => new THREE.Quaternion().setFromEuler(new THREE.Euler(...a.map(v => v*rad),sequence))
const parentId = node => node.parent?.uuid ?? 'root'
const nodes = () => [...Group.all, ...Outliner.elements]
const asMap = list => new Map(list.map(node => [node.uuid,node]))

function fields(value, allowed) {
  check(value && typeof value === 'object' && !Array.isArray(value), '需传参数对象')
  for (const key of Object.keys(value)) check(allowed.includes(key), `不适用的参数 ${key}`)
}

function vector(v, label, n = 3) {
  check(Array.isArray(v) && v.length===n && [...v].every(Number.isFinite), `${label} 需要 ${n} 个有限数值`)
  return v
}

function pathFrames(points) {
  check(Array.isArray(points) && points.length>=2 && points.length<=256, 'points 需要 2–256 个点')
  const path = points.map((p,i) => point(vector(p,`points[${i}]`)))
  const segments = []
  let total = 0, tangent
  const frame = new THREE.Quaternion()
  for (let i=1;i<path.length;i++) {
    const delta = path[i].clone().sub(path[i-1]), length = delta.length()
    check(length>1e-8 && Number.isFinite(length), `points[${i}] 与前一点重合或距离溢出`)
    const next = delta.normalize()
    // 沿折线平行搬运朝向，避免每段重新指定上方向导致滚转跳变。
    if (tangent) frame.premultiply(new THREE.Quaternion().setFromUnitVectors(tangent,next))
    tangent = next
    segments.push({start:total, end:total+=length, offset:path[i-1].clone().sub(path[0]), tangent, spin:frame.clone()})
  }
  return t => {
    const distance = total*t
    const s = segments.find(s => s.end>distance) ?? segments.at(-1)
    return {offset:s.offset.clone().addScaledVector(s.tangent,distance-s.start), spin:s.spin.clone()}
  }
}

function frames(spec, pivot) {
  const {mode,count,axis='x',center=zero,angle=360,follow=true,endScale=1,spacingPower=1,rotationStep=zero} = spec
  const options = {linear:['step'],radial:['axis','center','angle','follow'],path:['points','follow'],mirror:['axis','center']}
  check(typeof mode==='string' && Object.hasOwn(options,mode), 'mode 需要 linear、radial、path 或 mirror')
  const common = mode==='mirror'?[]:['count','endScale','rotationStep','spacingPower']
  fields(spec,['mode','source','name','uvStep',...options[mode],...common])
  const origin = point(vector(center,'center'))
  if (mode==='mirror') {
    check(typeof axis==='string' && /^[xyz]+$/.test(axis) && new Set(axis).size===axis.length, 'mirror.axis 为 xyz 的非空无重复子集')
    return Array.from({length:(1<<axis.length)-1},(_,i) => ({origin, flip:[...axis].filter((_,bit) => (i+1)&(1<<bit)).join('')}))
  }
  check(Number.isInteger(count) && count>=2 && count<=256, 'count 含原件，须为 2–256 的整数')
  check(Number.isFinite(endScale) && endScale>0 && Number.isFinite(spacingPower) && spacingPower>0, 'endScale 和 spacingPower 需为正数')
  vector(rotationStep,'rotationStep')
  check(typeof follow==='boolean','follow 需为布尔值')
  let direction, along
  if (mode==='linear') {
    direction = point(vector(spec.step,'step'))
    check(direction.lengthSq()>0,'step 不能为零向量')
  } else if (mode==='radial') {
    direction = typeof axis==='string' && /^[xyz]$/.test(axis) ? point([...xyz].map(c=>+(c===axis))) : point(vector(axis,'axis'))
    check(direction.length()>0 && Number.isFinite(direction.length()),'axis 需为非零方向')
    direction.normalize()
    check(Number.isFinite(angle) && angle!==0 && Math.abs(angle)<=360, 'angle 绝对值须大于 0 且不超过 360 度')
  } else along = pathFrames(spec.points)
  return Array.from({length:count-1},(_,j) => {
    const fraction = (j+1)/(count-1), t = ((j+1)/(mode==='radial' && Math.abs(angle)===360 ? count : count-1))**spacingPower
    let spin = new THREE.Quaternion(), offset
    if (mode==='linear') offset = direction.clone().multiplyScalar(t*(count-1))
    else if (mode==='radial') {
      spin.setFromAxisAngle(direction,angle*t*rad)
      offset = pivot.clone().sub(origin).applyQuaternion(spin).add(origin).sub(pivot)
    } else ({offset,spin} = along(t))
    if (!follow) spin.identity()
    spin.multiply(quaternion(vector(rotationStep.map(v=>v*(j+1)),'rotationStep')))
    return {pivot,offset,spin,scale:1+(endScale-1)*fraction}
  })
}

// 数据只含模型字段，不能带子树、源 UUID 或指向编辑器本体的引用。
function capture(node) {
  const data = {name:node.name,origin:[...(node.origin??zero)],rotation:[...(node.rotation??zero)]}
  for (const k of ['visibility','export','color','shade','mirror_uv','reset','rescale','render_order','light_emission']) {
    if (node[k]!==undefined && typeof node[k]!=='function') data[k]=node[k]
  }
  if (node.type==='cube') {
    Object.assign(data,{from:[...node.from],to:[...node.to],inflate:node.inflate??0,box_uv:!!node.box_uv,uv_offset:[...(node.uv_offset??[0,0])],faces:{}})
    for (const key of sides) {
      const face = node.faces[key], copy = {uv:[...face.uv],texture:face.texture,rotation:face.rotation??0}
      for (const k of ['cullface','tint','material_name','enabled']) if (face[k]!==undefined) copy[k]=face[k]
      data.faces[key]=copy
    }
  }
  return data
}

function stamp(node) {
  // 与工程导出的五位小数对齐，避免重新打开后把尾数舍入判为手改。
  return JSON.stringify([parentId(node),capture(node),node.children?.map(c=>c.uuid),node.stretch,node.autouv,node.scale],
    (_,v)=>typeof v==='number'?+v.toFixed(5):v)
}

function flipUV(data,axis) {
  const [a,b] = pairs[xyz.indexOf(axis)], faces = data.faces
  ;[faces[a],faces[b]] = [faces[b],faces[a]]
  for (const key of sides) {
    const face = faces[key]
    if (face.cullface===a || face.cullface===b) face.cullface=face.cullface===a?b:a
    const vertical = axis==='y' || (axis==='z' && pairs[1].includes(key))
    const i = +(vertical !== !!(face.rotation%180))
    ;[face.uv[i],face.uv[i+2]] = [face.uv[i+2],face.uv[i]]
  }
  if (axis==='x' && data.box_uv) data.mirror_uv=!data.mirror_uv
}

function place(node, frame, root, shift) {
  const data = capture(node), cube=node.type==='cube'
  const {flip,origin,pivot,offset,spin,scale=1} = frame
  const reflect = a => a.map((v,i) => flip.includes(xyz[i]) ? 2*origin.getComponent(i)-v : v)
  if (flip) {
    data.origin=reflect(data.origin)
    for (const axis of flip) data.rotation=data.rotation.map((v,i)=>xyz[i]===axis?v:-v)
  } else {
    // 整组旋转只加在根；其余节点只平移/缩放静止坐标，避免重复继承。
    const move = pivot.clone().sub(point(root.origin??zero)).multiplyScalar(scale)
    const correction = move.clone().sub(move.applyQuaternion(spin))
    data.origin=coords(point(data.origin).sub(pivot).multiplyScalar(scale).add(pivot).add(offset).add(correction))
    if (node===root && Math.abs(spin.w)<1-1e-14) {
      const e = new THREE.Euler().setFromQuaternion(spin.clone().multiply(quaternion(data.rotation,order(node))),order(node))
      data.rotation = [e.x,e.y,e.z].map(n=>rounded(n/rad))
    }
  }
  vector(data.origin,'origin'); vector(data.rotation,'rotation')
  const java = ['java_block','java_item'].includes(Format.id)
  const angles = data.rotation.filter(n=>Math.abs(n)>1e-7)
  if (angles.length) {
    check(cube ? Format.rotate_cubes!==false : Format.bone_rig!==false, `${node.name} 当前格式不支持该旋转`)
    if (cube && (java || Format.rotation_limit===true)) check(angles.length===1 && [22.5,45].includes(Math.abs(angles[0])), '当前格式要求单轴 ±22.5° 或 ±45°')
  }
  if (!cube) return data
  if (data.box_uv && (scale!==1 || flip?.match(/[yz]/))) {
    check(Format.optional_box_uv || !Format.box_uv, '强制盒式 UV 不支持尺寸渐变或 Y/Z 镜像')
    data.box_uv=false
  }
  if (flip) {
    data.from=reflect(node.from);data.to=reflect(node.to)
    for (const axis of flip) {
      const i=xyz.indexOf(axis)
      ;[data.from[i],data.to[i]]=[data.to[i],data.from[i]]
      flipUV(data,axis)
    }
  } else {
    for (const key of ['from','to']) data[key]=coords(point(data[key]).sub(point(node.origin??zero)).multiplyScalar(scale).add(point(data.origin)))
    data.inflate*=scale
  }
  vector(data.from,'from'); vector(data.to,'to')
  check(Number.isFinite(data.inflate) && data.to.every((v,i)=>v-data.from[i]>1e-6 && v-data.from[i]+2*data.inflate>1e-6), `${node.name} 尺寸退化`)
  if (java) check([...data.from,...data.to].every(v=>v>=-16 && v<=32),'Java 坐标须落在 [-16,32]')
  if (Format.integer_size) check(data.to.every((v,i)=>Math.abs(v-data.from[i]-Math.round(v-data.from[i]))<1e-7),'当前格式要求整数边长')
  if (shift.some(Boolean)) {
    data.uv_offset=data.uv_offset.map((n,i)=>n+shift[i])
    for (const [key,face] of Object.entries(data.faces)) {
      const tex=Format.per_texture_uv_size && node.faces[key].getTexture?.()
      const size=[tex?.uv_width||Project.texture_width,tex?.uv_height||Project.texture_height]
      face.uv=face.uv.map((n,i)=>n+shift[i%2])
      if (face.texture!==null) check(face.uv.every((v,i)=>v>=0 && v<=size[i%2]),`${node.name}.${key} 的 uvStep 超出 UV 画布`)
    }
  }
  return data
}

function sourceNodes(root) {
  const list=[], seen=new Set()
  function visit(node) {
    check(node.type==='cube' || node.type==='group',`仅支持纯方盒及组：${node.name}`)
    check(!seen.has(node) && list.length<1024,'源部件层级循环或超过 1024 节点')
    check(node.rescale!==true && [node.scale,node.stretch].every(s=>s==null || typeof s==='function' || s===1 || Array.isArray(s) && s.every(n=>n===1)), `${node.name} 含特殊拉伸，不支持复制`)
    seen.add(node); list.push(node)
    if (node.type==='group') node.children.forEach(visit)
  }
  visit(root)
  check(list.some(n=>n.type==='cube'), '源部件没有方盒')
  return list
}

function prepare(spec,root,old,records=[]) {
  const name = spec.name ?? `${root.name}_${spec.mode}`
  check(typeof name==='string' && name.trim() && name.length<=128,'name 需要 1–128 个字符')
  check(!records.some(r=>r!==old && r.name===name),`阵列名 ${name} 已使用，请换 name`)
  const step = vector(spec.uvStep??[0,0],'uvStep',2)
  const source = sourceNodes(root), origin = point(root.origin??zero)
  const pivot = root.type==='cube' ? point(root.from).lerp(point(root.to),0.5).sub(origin).applyQuaternion(quaternion(root.rotation??zero,order(root))).add(origin) : origin
  const transforms = frames(spec,pivot)
  check(transforms.length*source.length<=1024,'副本超过 1024 节点，请减少 count 或源范围')
  const all=nodes(), index=asMap(all), pending=new Map(), owned=new Set(), blocked=[]
  for (const entry of old?.copies??[]) {
    const n=index.get(entry.uuid)
    check(!owned.has(entry.uuid) && !source.includes(n) && !pending.has(entry.key),'阵列记录重复，或源包含副本；请先 detach')
    if (!n || n.locked || n.parent?.locked || n.type!==entry.type || stamp(n)!==entry.stamp) blocked.push(`${n?.name??entry.uuid} 已手改、锁定或缺失`)
    owned.add(entry.uuid); pending.set(entry.key,entry)
  }
  for (let p=root.parent;p && p!=='root';p=p.parent) check(!p.locked && !owned.has(p.uuid),'源上级已锁定或隶属于副本')
  const used = new Set(all.filter(n=>!owned.has(n.uuid)).map(n=>n.name))
  const rows=[]
  for (const [i,frame] of transforms.entries()) {
    const parents=new Map(), prefix=`${name}_${i+1}`
    for (const node of source) {
      const key=`${frame.flip??i+1}:${node.uuid}`, entry=pending.get(key)
      pending.delete(key)
      const data=place(node,frame,root,step.map(v=>v*(i+1)))
      const base=node===root ? prefix : `${prefix}_${node.name}`
      data.name=base
      for (let suffix=2;used.has(data.name);suffix++) data.name=`${base}_${suffix}`
      used.add(data.name)
      const row={key,type:node.type,data,target:index.get(entry?.uuid),parent:parents.get(node.parent)}
      if (entry && entry.type!==node.type) blocked.push(`${key} 源类型改变`)
      parents.set(node,row); rows.push(row)
    }
  }
  const remove=[...pending.values()].map(e=>index.get(e.uuid)).filter(Boolean).reverse()
  const references=JSON.stringify([Project.blockbench_new_constraints,Project.blockbench_new_first_person,records.filter(r=>r!==old).map(r=>r.spec.source),
    Outliner.elements.filter(n=>n.type==='null_object').map(n=>[n.ik_target,n.ik_source,n.ik_pole])])
  for (const n of remove) {
    if (references.includes(JSON.stringify(n.uuid)) || Project.animations?.some(a=>a.animators?.[n.uuid]?.keyframes?.length)) blocked.push(`${n.name} 仍被引用，不能删减`)
    if (n.children?.some(c=>!owned.has(c.uuid))) blocked.push(`${n.name} 含额外子节点`)
  }
  const summary={name,mode:spec.mode,instances:transforms.length,added:rows.filter(r=>!r.target).length,updated:rows.filter(r=>r.target).length,removed:remove.length,
    canApply:!blocked.length,blockers:blocked.slice(0,6),uv:step.some(Boolean)?'偏移，不复制像素':'与源共享',
    examples:rows.slice(0,4).map(({data:{name,from,to,origin,rotation}})=>({name,from,to,origin,rotation}))}
  return {spec:{...spec,name,source:root.uuid},root,rows,remove,summary}
}

function resolveSource(id) {
  check(typeof id==='string' && id.trim(),'source 需为源名称或 UUID')
  const matches=nodes().filter(n=>n.name===id || n.uuid===id)
  check(matches.length===1, `source「${id}」不存在或重名，请核对 UUID`)
  return matches[0]
}

// 供通用 edit 事务使用；不将原生关联记录混入一次性编辑。
export function patternEdit({op='plan',...spec}) {
  check(op==='plan','事务内 pattern 只接受 plan')
  const {root,rows}=prepare(spec,resolveSource(spec.source))
  const groups=[],cubes=[]
  for (const {type,data,parent} of rows) {
    const {name,origin,rotation,from,to,inflate}=data
    const group=parent?.data.name??root.parent?.uuid
    check(data.visibility!==false && data.export!==false && !data.rescale && data.shade!==false && !data.light_emission && !data.mirror_uv && !data.reset,'该部件含特殊属性，请用 pattern.create')
    if (type==='group') groups.push({name,origin,rotation,...group&&{parent:group}})
    else {
      const faces={}
      for (const [key,f] of Object.entries(data.faces)) {
        check(f.texture!==null && !f.cullface && !(f.tint>=0) && !f.material_name && f.enabled!==false,'该面含隐藏或特殊属性，请用 pattern.create')
        faces[key]={uv:f.uv,rotation:f.rotation,...f.texture&&{texture:f.texture}}
      }
      const mapping=data.box_uv ? {uv:data.uv_offset,...data.faces.north.texture&&{texture:data.faces.north.texture}} : {faces}
      if (data.box_uv) check(sides.every(k=>data.faces[k].texture===data.faces.north.texture),'盒式多贴图请用 pattern.create')
      cubes.push({name,origin,rotation,from,to,inflate,...group&&{group},...mapping})
    }
  }
  return {groups,cubes}
}

function save(records) {
  if (records.length) Project[patternKey]=records
  else delete Project[patternKey]
}

export function installPatterns() {
  if (typeof Property==='undefined' || typeof ModelProject==='undefined' || !globalThis.Blockbench?.on) return ()=>{}
  const property=new Property(ModelProject,'object',patternKey,{exposed:false,default:()=>undefined})
  const create=Blockbench.on('create_undo_save',({save,aspects})=>{
    if (aspects?.[patternKey]) save[patternKey]=structuredClone(Project[patternKey]??[])
  })
  const load=Blockbench.on('load_undo_save',({save:state})=>{
    if (Object.hasOwn(state,patternKey) && globalThis.Project) save(structuredClone(state[patternKey]))
  })
  return ()=>{for (const h of [load,create,property]) h?.delete()}
}

export function registerPattern({add,change,info}) {
  function apply({spec,root,rows,remove,summary},records,old) {
    check(summary.canApply,`${summary.blockers.join('；')}，请先核对或 detach`)
    const affected=[...rows.map(r=>r.target).filter(Boolean),...remove]
    const aspects={outliner:true,[patternKey]:true,elements:affected.filter(n=>n.type==='cube'),groups:affected.filter(n=>n.type==='group')}
    return change(aspects,old?'重建阵列':'生成阵列',()=>{
      for (const row of rows) {
        const {type,data,target}=row, parent=row.parent?.node??root.parent??'root'
        const node=row.node=target??(type==='cube'?new Cube({...data,autouv:0}):new Group(data))
        if (!target) (type==='cube'?aspects.elements:aspects.groups).push(node)
        else {
          const {faces,...props}=data
          Object.assign(node,props)
          if (faces) for (const key of sides) Object.assign(node.faces[key],faces[key])
        }
        if (node.parent!==parent) node.addTo(parent)
        if (!target) node.init()
        check(node.name===data.name, `格式调整了名称 ${data.name}，请使用兼容的 name`)
        for (const k of type==='cube'?['from','to','origin','rotation']:['origin','rotation']) {
          check(data[k].every((v,i)=>Math.abs(node[k]?.[i]-v)<1e-6), `${data.name}.${k} 被格式调整，不能保留阵列结果`)
        }
      }
      for (const node of remove) {
        check(!node.children?.length,`${node.name} 仍有子节点，无法安全删减`)
        node.remove(false)
      }
      Canvas.updateView?.({elements:aspects.elements.filter(n=>!remove.includes(n)),element_aspects:{transform:true,geometry:true,uv:true,faces:true},outliner:true})
      const id=old?.id??(typeof guid==='function'?guid():crypto.randomUUID())
      const copies=rows.map(({key,node})=>({key,type:node.type,uuid:node.uuid,stamp:stamp(node)}))
      save([...records.filter(r=>r!==old),{id,name:spec.name,spec:structuredClone(spec),copies}])
      return info({id,...summary})
    },true)
  }
  add('pattern',patternHelp,({op='plan',...spec}={})=>{
    check(['plan','create'].includes(op),'pattern.op 只支持 plan、create')
    const records=Project[patternKey]??[]
    const plan=prepare(spec,resolveSource(spec.source),null,records)
    return op==='plan'?info(plan.summary):apply(plan,records)
  })
  add('feature',featureHelp,({op='list',id,set={},...extra}={})=>{
    fields(extra,[])
    check(['list','show','plan','update','detach'].includes(op),'feature.op 需为 list、show、plan、update 或 detach')
    const records=Project[patternKey]??[]
    if (op==='list') return info(records.map(({id,name,spec,copies})=>({id,name,mode:spec.mode,source:spec.source,nodes:copies.length})))
    const matches=records.filter(r=>r.id===id || r.name===id)
    check(matches.length===1,`阵列 ${id} 不存在或重名，请查 list`)
    const old=matches[0]
    if (op==='show') return info({id:old.id,spec:structuredClone(old.spec),copies:old.copies.map(({key,uuid})=>({key,uuid}))})
    if (op==='detach') return change({[patternKey]:true},'解除阵列关联',()=>{
      const live=asMap(nodes())
      save(records.filter(r=>r!==old)); return info({detached:old.id,retained:old.copies.filter(e=>live.has(e.uuid)).length})
    },true)
    fields(set,['axis','center','step','angle','points','count','rotationStep','spacingPower','endScale','follow','uvStep'])
    const root=nodes().find(n=>n.uuid===old.spec.source)
    check(root,'源已删除，请用 detach 解除关联')
    const plan=prepare({...old.spec,...set},root,old,records)
    return op==='plan'?info(plan.summary):apply(plan,records,old)
  })
}
