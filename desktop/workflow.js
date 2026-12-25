import {planEdit,writeEdit,editSchema} from './model.js'
import {planMotion,writeMotion,motionSchema,animationRollback} from './motion.js'
import {generateMotion} from './generate.js'
import {composeMotion} from './compose.js'
import {contactPlan} from './contact.js'
import {patternEdit} from './pattern.js'
import {spatialEdit} from './spatial.js'
import {registerUV} from './uv.js'
import {registerCsg} from './csg.js'
import {registerPaintFace} from './paint-face.js'
import {strandSpec,strandHelp,paintStrand} from './strand.js'

const help=`原子事务 transaction，独立调用。op:plan（默认，只读）+ steps:[{name,args}]，按当前绑定姿态预计算、列变更和接触，确认 canApply 后传最新 revision 与 {op:"apply",planId} 一次提交、一次撤销。{op:"show",planId,offset:0,limit:10} 翻页。计划按工程、所有者、版本隔离，插件重载或版本变化后重做 plan。
例 {"steps":[{"name":"edit","args":{"groups":[{"name":"pivot"}],"cubes":[{"name":"bar","group":"pivot","from":[0,0,0],"to":[4,1,1]}]}},{"name":"motion","args":{"name":"open","tracks":[{"bone":"pivot","channel":"rotation","keyframes":[{"time":0,"value":0},{"time":1,"value":[0,0,60]}]}]}}]}
支持 edit、curve（省略 op）、spatial（仅产生方盒补丁）、pattern（一次性无关联阵列），合并为一个编辑计划；也可改为一个 csg、uv 重排或 paint_face。可叠加 motion、generate、gait、contact、compose，每个片段限一步。输入均按提交前快照解算，后一步不会看到前一步的效果；普通 motion 可引用同批新骨组。不同步修改同一对象。需持久阵列用 pattern.create。其他操作仍用 batch。`
const nativeStages={uv:registerUV,csg:registerCsg,paint_face:registerPaintFace}
const check=(v,message)=>{if(!v)throw Error(message)}
function fields(obj,allowed,label){
  check(obj && typeof obj==='object' && !Array.isArray(obj),`${label} 需为对象`)
  for (const k of Object.keys(obj)) check(allowed.includes(k),`${label} 不支持 ${k}`)
}
function mergeEdit(edit,args){
  fields(args,Object.keys(editSchema.properties),'edit')
  for(const [key,value] of Object.entries(args)){
    if(['texture','uvSize'].includes(key)){
      check(!Object.hasOwn(edit,key),`事务仅接受一组 ${key}`)
      edit[key]=value
    }else{
      check(Array.isArray(value)&&value.length<=2048,`${key} 需为不超过 2048 项的数组`)
      const list=edit[key]??=[]
      check(list.length+value.length<=2048,`${key} 单次事务超过 2048 项`)
      list.push(...value)
    }
  }
}

// 先把程序生成结果固化为普通数值轨道。提交不依赖播放头、随机数或二次 IK 采样。
function expand(steps){
  check(Array.isArray(steps)&&steps.length>=1&&steps.length<=32,'steps 需要 1–32 项')
  const edit={},motions=[],warnings=[]
  let keys=0
  let single
  for(const [i,step] of steps.entries()){
    try{
      fields(step,['name','args'],'step')
      const {name,args}=step
      check(typeof name==='string'&&name,'name 需为非空字符串')
      const before=motions.length
      check(args && typeof args==='object'&&!Array.isArray(args),'args 需为对象')
      check(args.apply===undefined && !['create','apply','pack','bake'].includes(args.op),'事务步骤使用预演参数，省略提交标记')
      if(name==='edit') {
        for(const key of ['groups','cubes','modify']) if(Array.isArray(args[key])) {
          const allowed=Object.keys(editSchema.properties[key].items.properties)
          for(const item of args[key]) fields(item,allowed,key)
        }
        if(args.texture) fields(args.texture,Object.keys(editSchema.properties.texture.properties),'texture')
        mergeEdit(edit,args)
      }
      else if(name==='curve') mergeEdit(edit,{curves:[args]})
      else if(name==='spatial') mergeEdit(edit,spatialEdit(args))
      else if(name==='pattern') mergeEdit(edit,patternEdit(args))
      else if(name==='motion') {
        fields(args,Object.keys(motionSchema.properties),'motion')
        check(args.replace===undefined||typeof args.replace==='boolean','replace 需为布尔值')
        motions.push(args)
      }else if(name==='generate'||name==='gait') motions.push(generateMotion(name,args))
      else if(name==='compose') motions.push(composeMotion(args))
      else if(name==='contact') {
        const {params,report}=contactPlan(args)
        motions.push(params);warnings.push(...report.warnings)
      }
      else if(Object.hasOwn(nativeStages,name)){
        check(!single,'csg、uv、paint_face 在同一事务中限选一步')
        check(name==='csg'||args.op===undefined||args.op==='plan','uv、paint_face 仅接受 plan')
        single=step
      }else throw Error(`暂不支持 ${name}，可单独调用或使用 batch`)
      if(motions.length>before){
        const tracks=motions.at(-1).tracks
        check(Array.isArray(tracks),'tracks 需为数组')
        for(const track of tracks) keys+=track?.keyframes?.length??0
        check(keys<=32768,'事务超过 32768 个关键帧，请分段')
      }
    }catch(error){throw Error(`steps[${i}] ${error.message}`)}
  }
  check(!single||!Object.keys(edit).length,'几何编辑与 csg、uv、paint_face 必须分开预演，避免使用失效的面或像素引用')
  return {edit,motions,single,keys,warnings}
}

// 原生工具的 change 边界之前只做校验和分配，直到事务开始才执行唯一的写闭包。
function stageSingle({name,args},find,commit){
  let run
  nativeStages[name]({add:(key,help,fn)=>{if(key===name)run=fn},find,info:data=>data,fullPlan:true,
    change:(aspects,label,write)=>({aspects,write})})
  const preview=run(name==='csg'?args:{...args,op:'plan'})
  const {items,parts,targets,next,...summary}=preview
  const blockers=[...preview.blockers]
  if(preview.unchanged || preview.moved===0 && !blockers.length) blockers.push(`${name} 没有可提交的修改`)
  const stage=commit && !blockers.length ? run(name==='csg'?{...args,apply:true}:{...args,op:'apply'}) : {}
  if(commit && !blockers.length) check(stage.write,`${name} 没有可提交的修改`)
  return {...stage,summary,items:items??parts??targets,blockers}
}

function prepare(spec,find,commit,fitted=false){
  const {edit,motions,single,keys:keyCount,warnings}=spec
  const geometry=Object.keys(edit).length?planEdit(edit,true,fitted):null
  const stage=single?stageSingle(single,find,commit):null
  const aspects=geometry?.aspects??stage?.aspects??{}
  const placeholders=(geometry?.groups??[]).map(({name},i)=>({name,uuid:`pending:${i}`}))
  const groups=motions.length?[...Group.all,...placeholders]:[]
  const seen=new Set(), clips=[], items=stage?.items??[]
  for(const request of motions){
    const clip=planMotion(request,groups)
    const id=clip.target?.uuid??clip.name
    check(!seen.has(id),'同一动画限一步，合并轨道后重试')
    seen.add(id)
    for(const {group,channel,keys} of clip.tracks){
      check(!group.locked,`骨骼 ${group.name} 已锁定`)
      items.push({clip:clip.target?.name??clip.name,bone:group.name,channel,keys:keys.length,replace:keys.filter(k=>k.existing).length,range:[keys[0].time,keys.at(-1).time]})
    }
    clips.push(clip)
  }
  if(clips.length) aspects.animations=clips.map(c=>c.target).filter(Boolean)
  if(geometry){
    for(const group of geometry.groups) items.push({addGroup:group.name,parent:group.parent??'root'})
    for(const {spec,data,target,materials} of geometry.plans){
      const changes=target?Object.keys(data).filter(k=>JSON.stringify(data[k])!==JSON.stringify(target[k])).map(field=>[field,target[field],data[field]]):undefined
      if(target) for(const [side,face] of Object.entries(target.faces)){
        for(const field of ['uv','rotation','texture']){
          const next=field==='texture'?materials[side]?.uuid??materials[side]?.name:spec.faces?.[side]?.[field]
          if(next!==undefined && JSON.stringify(face[field])!==JSON.stringify(next)) changes.push([`${side}.${field}`,face[field],next])
        }
      }
      items.push({cube:spec.name??target.name,uuid:target?.uuid,action:target?'modify':'add',from:data.from,to:data.to,changes,faces:spec.faces&&Object.keys(spec.faces),texture:spec.texture})
    }
  }
  const summary={groups:placeholders.length,added:(geometry?.plans.length??0)-(geometry?.targets.size??0),modified:geometry?.targets.size??0,
    texture:geometry?.texture?.name,uvSize:geometry?.uvSize,unwrapped:geometry?.plans.filter(p=>p.spec.blockout).length,
    clips:clips.length,keys:keyCount,contacts:geometry?.reviewContacts,operation:stage?.summary,blockers:geometry?.fit?.blockers??stage?.blockers??[],warnings}
  if(stage) {
    delete summary.added; delete summary.modified
    if(single.name==='csg' && !stage.blockers.length) {
      summary.modified=single.args.ids.length-stage.summary.removed.length
      summary.added=stage.summary.count-summary.modified
    }
  }
  return {geometry,stage,aspects,placeholders,clips,summary,items}
}

function apply({geometry,stage,aspects,placeholders,clips,summary}){
  check(!Undo.current_save,'编辑器有未完成的修改')
  const created=[],warnings=summary.warnings
  const rollbackAnimations=animationRollback(aspects.animations??[])
  Undo.initEdit(aspects)
  try{
    if(geometry) writeEdit(geometry)
    if(stage) {
      const {items,parts,targets,next,...result}=stage.write()
      summary.operation={...result,applied:true}
    }
    for(const clip of clips){
      for(const track of clip.tracks){
        const index=placeholders.indexOf(track.group)
        if(index>=0){
          track.group=aspects.groups[index]
          check(track.group?.name===placeholders[index].name,`格式修改了新骨组名 ${placeholders[index].name}`)
        }
      }
      const result=writeMotion(clip,aspects.animations)
      created.push({clip:result.target.name,uuid:result.target.uuid})
      warnings.push(...result.warnings)
    }
    if(stage) Canvas.updateAll()
    Undo.finishEdit('Blockbench-new: 提交事务',aspects)
  }catch(error){
    try{Undo.cancelEdit(true);rollbackAnimations()}catch(rollback){throw Error(`${error.message}，撤销失败：${rollback.message}`)}
    throw error
  }
  return {applied:true,...summary,animations:created,warnings}
}

export function registerTransaction({add,find,info}){
  add('strand',strandHelp,({op='plan',...args})=>{
    check(op==='plan'||op==='apply','strand 仅支持 plan 或 apply')
    const {edit,motion,parts,axis,warnings}=strandSpec(args,Format)
    const empty=!Outliner.elements.length&&!Texture.all.length
    if(empty) edit.uvSize=[Math.max(64,Project.texture_width||0),Math.max(64,Project.texture_height||0)]
    if(args.colors){
      check(!Texture.all.length,'已有纹理，请用 texture 指定已有贴图或省略 colors')
      const [width,height]=edit.uvSize??[Project.texture_width,Project.texture_height]
      edit.texture={name:`${args.name}.png`,width,height}
    }
    const steps=[{name:'edit',args:edit}]
    if(motion) steps.push({name:'motion',args:motion})
    const prepared=prepare(expand(steps),find,op==='apply',true)
    const {summary,geometry}=prepared
    summary.warnings.push(...warnings)
    if(summary.unwrapped) summary.blockers.push(`未展开 ${summary.unwrapped} 个盒，请增加 UV 空间或减少 segments`)
    if(summary.contacts?.coplanar) summary.blockers.push('存在同向重面，请调整截面、位置或分段')
    if(args.colors) paintStrand(geometry,parts,args.colors)
    const canApply=!summary.blockers.length
    const chain={axis,root:edit.groups?.[0].name,tip:edit.groups?.at(-1).name}
    if(op==='plan') return info({canApply,...summary,...chain})
    check(canApply,summary.blockers.join('；'))
    return info({...apply(prepared),...chain})
  })
  const plans=new Map()
  add('transaction',help,(args,owner,shared,raw,meta)=>{
    check(meta?.revision,'transaction 需单独调用，不能嵌入 batch')
    const {op='plan',offset=0,limit=10}=args
    check(['plan','show','apply'].includes(op),'op 需为 plan、show 或 apply')
    fields(args,op==='apply'?['op','planId']:['op',op==='plan'?'steps':'planId','offset','limit'],'transaction')
    check(Number.isInteger(offset)&&offset>=0&&Number.isInteger(limit)&&limit>0&&limit<=100,'offset 从 0 开始，limit 为 1–100')
    let id=args.planId, entry
    if(op==='plan'){
      const json=JSON.stringify(expand(args.steps))
      check(json.length<=4*1024*1024,'计划超过 4M 字符，请拆分')
      id=crypto.randomUUID()
      entry={owner,project:new WeakRef(Project),revision:meta.revision,json}
    }else{
      entry=plans.get(id)
      check(entry && entry.owner===owner && entry.project.deref()===Project,'计划不存在、已提交、已过期或不属于本工程与智能体')
      check(entry.revision===meta.revision,'工程版本已变化，重新 plan')
    }
    const prepared=prepare(JSON.parse(entry.json),find,op==='apply')
    const {items,summary}=prepared,canApply=!summary.blockers.length
    if(op==='apply'){
      check(canApply,`事务未提交：${summary.blockers.join('；')}`)
      const result=apply(prepared)
      plans.delete(id)
      return info(result)
    }
    if(op==='plan' && canApply){
      plans.set(id,entry)
      while(plans.size>16 || [...plans.values()].reduce((n,p)=>n+p.json.length,0)>8*1024*1024) plans.delete(plans.keys().next().value)
    }
    return info({planId:canApply?id:undefined,canApply,revision:meta.revision,...summary,total:items.length,offset,next:offset+limit<items.length?offset+limit:null,items:items.slice(offset,offset+limit)})
  })
}
