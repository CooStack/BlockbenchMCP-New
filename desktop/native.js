import {edit,editHelp,curve} from './model.js'
import {curveHelp,matchesCurve} from './curve.js'
import {motion,motionHelp} from './motion.js'
import {render,renderHelp} from './render.js'
import {autoPreview, changeMapping, mappingInfo, resolveMapping} from './first-person.js'
import {mappingHelp} from './mapping-help.js'
import {mappingCode} from './first-person-code.js'
import {audit,auditHelp} from './audit.js'
import {registerExtensions} from './extensions.js'
import {registerGeometry} from './geometry.js'
import {registerControls} from './controls.js'
import {watchIK} from './rig.js'
import {changeConstraints, constraintHelp} from './constraints.js'
import {info, nativeResult, shorten} from './results.js'
import {registerSpatial} from './spatial.js'
import {registerPattern} from './pattern.js'
import {registerCsg} from './csg.js'
import {registerReference} from './reference.js'
import {registerGenerate} from './generate.js'
import {registerContact} from './contact.js'
import {registerCompose} from './compose.js'
import {registerLibrary} from './library.js'
import {registerMotionAudit} from './motion-audit.js'
import {registerPaintFace} from './paint-face.js'
import {registerUV} from './uv.js'
import {registerContext} from './context.js'
import {registerTransaction} from './workflow.js'
import {registerPendulum} from './pendulum.js'
import {registerSurface} from './surface.js'
import {taskHints} from './intent.js'

function find(list,id,field='目标'){
  const matches=list.filter(o=>o.uuid===id || o.name===id)
  if(!matches.length) throw Error(`${field}=${id} 未匹配到对象，请核对名称或 UUID`)
  if(matches.length>1) throw Error(`${field}=${id} 匹配多个对象，请改用 UUID`)
  return matches[0]
}
function change(aspects,label,fn,revert){
  if(Undo.current_save) throw Error('请先完成或取消当前编辑')
  Undo.initEdit(aspects)
  try {
    const value=fn()
    Undo.finishEdit(label)
    Canvas.updateAll()
    return value
  } catch(e){if(Undo.current_save)Undo.cancelEdit(revert);throw e}
}
const ops={}
function add(name,help,run,shared=false){ops[name]={help,run,shared}}
const api={add,change,find,info,ops}
for(const register of [registerExtensions,registerGeometry,registerSpatial,registerPattern,registerCsg,
  registerReference,registerGenerate,registerContact,registerCompose,registerLibrary,registerMotionAudit,
  registerPaintFace,registerUV,registerContext,registerTransaction,registerPendulum,registerSurface]) register(api)
add('edit',editHelp,edit)
add('curve',curveHelp,curve)
add('motion',motionHelp,motion)
add('constraint',constraintHelp,changeConstraints)
for (const [name,help] of Object.entries(mappingHelp)) add(name,help,({op,...input},owner,shared,raw)=>{
  if(op==='show') return info(mappingInfo(resolveMapping(),name==='third_person',input))
  if(op==='code') return {text:mappingCode(resolveMapping(),input), code:true}
  if(op==='preview') {
    const third = name==='third_person'
    const {adjust,matrices,...options}=input
    for(const key of Object.keys(options)) if(![third?'firstPerson':'thirdPerson','hand','mainArm','animation_id','times','views','width','height','columns','background','rig'].includes(key)) throw Error(`试摆未知字段 ${key}，校准参数放入 adjust`)
    if(matrices!==undefined && typeof matrices!=='boolean') throw Error('matrices 需为布尔值')
    if(matrices && !third) throw Error('要核对玩家层矩阵，请用 third_person 的 preview')
    if(matrices && options.times?.length>3) throw Error('矩阵对照每次最多 3 个时间点')
    return render({...options,[third?'thirdPerson':'firstPerson']:true,[third?'thirdAdjust':'firstAdjust']:adjust,matrices,compact:!raw})
  }
  return changeMapping(op,input,name==='third_person',raw)
})
add('render',renderHelp,render)
add('audit',auditHelp,audit)
add('close_draft','关闭自己创建且独占的草稿，丢弃未保存的草稿修改；已导出工程须与文件一致，手动另存后不可用。单独调用，name 填完整工程名，confirm 填工程 UUID。',()=>{throw Error('close_draft 不能放在 batch 中，请单独调用')},true)
add('environment','查看 Blockbench 版本、格式 ID、打开的工程数和实例 ID。',()=>info({version:Blockbench.version,projects:ModelProject.all.length,formats:Object.keys(Formats),instance:instanceId}))
add('script','code 为可信的异步 JS 函数体（1–4000 字符），project 指向当前工程。每次需本机确认，修改模型须自行处理 Undo。',async({code})=>{
  if(typeof code!=='string'||!code.trim()||code.length>4000)throw Error('code 需为非空 JS 字符串，最多 4000 字符')
  if(!window.confirm(`脚本能访问整个 Blockbench 窗口和其他工程。仅运行你信任的内容。\n当前工程 ${Project.name}\n\n${code}\n\n确认运行此脚本？`))throw Error('本机已取消，脚本未执行')
  const execute=new Function('project',`"use strict";return (async()=>{\n${code}\n})()`)
  return {text:JSON.stringify(await execute(Project))??'完成'}
},true)
add('window','截图 target：viewport 当前视口（默认）、app 整个窗口、texture 贴图编辑器。图片可能包含其他工程信息。',({target='viewport'})=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(Error(`截图超时（8 秒），请检查 target=${target} 对应的视图是否可用`)),8000)
  const output=url=>{clearTimeout(timer);resolve({text:target,image:url.split(',')[1],mimeType:url.slice(5,url.indexOf(';'))})}
  if(target==='app')Screencam.fullScreen({},output)
  else if(target==='texture')Screencam.screenshot2DEditor({},output)
  else Screencam.screenshotPreview(Preview.selected,{},output)
}),true)
add('viewport','读取所有视口。可调整活动视角：position 和 target 均为 [x,y,z]，zoom>0，0<fov<180（度）。',({position,target,zoom,fov})=>{
  const view=Preview.selected
  if(position)view.camera.position.fromArray(position)
  if(target)view.controls.target.fromArray(target)
  if(zoom>0)view.camera.zoom=zoom
  if(fov>0&&fov<180)view.camera.fov=fov
  if(position||target||zoom||fov){view.camera.updateProjectionMatrix();view.controls.update()}
  return info(Preview.all.map(p=>[p.id,p===view,p.width,p.height,p.camera?.position?.toArray(),p.controls?.target?.toArray()]))
},true)
add('click','点击 CSS selector 首个匹配控件（默认取中心），或按窗口坐标 x、y 点击。默认左键，right:true 右键。仅限独占编辑器时使用。',({selector,x,y,right})=>{
  const item=selector?document.querySelector(selector):document.elementFromPoint(x,y)
  if(!item||!item.getClientRects().length||item.disabled)throw Error('请用 selector 或 x、y 指向可见且已启用的控件')
  const box=item.getBoundingClientRect()
  const init={clientX:x??box.left+box.width/2,clientY:y??box.top+box.height/2,button:right?2:0,bubbles:true,cancelable:true}
  for(const event of ['mousedown','mouseup',right?'contextmenu':'click'])item.dispatchEvent(new MouseEvent(event,init))
  return info(item.id||item.tagName)
},true)
add('molang','读取预览变量名和占位表达式。传 text 替换全部表达式，空字符串清空。',({text})=>{
  if(text!==undefined){
    if(typeof text!=='string')throw Error('text 需为字符串；只读时省略 text')
    Project.variable_placeholders=text
    const panel=Panels.variable_placeholders?.inside_vue
    if(panel)panel.text=text
  }
  return info({text:Project.variable_placeholders,variables:Object.keys(Animator.MolangParser?.global_variables??{})})
},true)
add('checkpoint','列出本工程检查点 [名称,撤销位置]。name 保存或覆盖检查点，restore 填名称，沿当前分支撤销到该位置。',({name,restore},owner)=>{
  const pref=preferences(owner),marks=pref.marks??=new Map()
  if(name)marks.set(name,{index:Undo.index,last:Undo.history[Undo.index-1]})
  if(restore){
    const mark=marks.get(restore)
    if(!mark)throw Error(`未找到检查点 restore=${restore}，不传参数可列出名称`)
    if(Undo.index<mark.index||Undo.history[mark.index-1]!==mark.last)throw Error(`restore=${restore} 无法回退，请选当前分支上不晚于当前位置的检查点`)
    const steps=Undo.index-mark.index
    for(let i=0;i<steps;i++)Undo.undo()
  }
  return info([...marks].map(([name,m])=>[name,m.index]))
},true)
add('selection','列出当前选中的元素和组，返回 [名称,UUID] 数组。',()=>info([...Outliner.selected,...Group.all.filter(g=>g.selected)].map(x=>[x.name,x.uuid])))
add('select','用 ids 数组替换当前选择。每项为元素或组的唯一名称或 UUID，[] 清空选择。',({ids})=>{
  const items=ids.map((id,i)=>find([...Outliner.elements,...Group.all],id,`ids[${i}]`))
  unselectAll();for(const item of items)item.selectLow?.()??(item.selected=true)
  updateSelection();return info(items.map(i=>i.uuid))
},true)
add('objects','批量修改元素或组。items 每项含 id（唯一名称或 UUID），可改 name、parent（组名、UUID 或 root）、rotation:[x,y,z]（度）、origin:[x,y,z]、visibility（布尔）。duplicate:true 先复制再改副本，remove:true 直接删除原对象。',({items})=>{
  const objects=items.map((x,i)=>find([...Outliner.elements,...Group.all],x.id,`items[${i}].id`))
  const aspects={outliner:true,elements:[...Outliner.elements],groups:[...Group.all]}
  return change(aspects,'Batch objects',()=>{
    const verifyIK=items.some(s=>s.parent||s.remove||s.duplicate) && watchIK()
    const ids=items.map((s,i)=>{
      let o=objects[i]
      if(o.locked)throw Error(`items[${i}].id 对应的对象 ${o.name} 已锁定，请先解锁`)
      if(s.remove){o.remove();return o.uuid}
      if(s.duplicate){o=o.duplicate();(o instanceof Group?aspects.groups:aspects.elements).push(o)}
      if(s.parent)o.addTo(s.parent==='root'?'root':find(Group.all,s.parent,`items[${i}].parent`))
      for(const key of ['name','origin','rotation','visibility'])if(s[key]!==undefined)o[key]=s[key]
      return o.uuid
    })
    if(verifyIK)verifyIK()
    return info(ids)
  },true)
})
add('history','查看撤销位置和最近 10 条记录。action 用 undo 撤销或 redo 重做，steps 为 1–100 的整数（默认 1）。',({action,steps=1})=>{
  if(action){
    if(!['undo','redo'].includes(action))throw Error('action 只能是 undo 或 redo；只读时省略 action')
    if(!Number.isInteger(steps)||steps<1||steps>100)throw Error('steps 需为 1–100 的整数')
    for(let i=0;i<steps;i++)Undo[action]()
  }
  return info({index:Undo.index,recent:Undo.history.slice(-10).map(x=>x.action)})
},true)
add('modes','查看当前模式 active 和可用模式 available。传 id 切换模式。',({id})=>{
  if(id){if(!Object.hasOwn(Modes.options,id)||!Condition(Modes.options[id].condition))throw Error(`模式 id=${id} 不可用，省略 id 查看 available`);Modes.options[id].trigger()}
  return info({active:Modes.selected?.id,available:Object.keys(Modes.options).filter(k=>Condition(Modes.options[k].condition))})
},true)
registerControls({add,info})
add('timeline','读取当前动画片段和时间。clip 按唯一名称或 UUID 选片段，time 定位到指定秒，play:true 播放、false 暂停。',({time,clip,play})=>{
  if(clip)find(Project.animations,clip,'clip').select()
  if(time!=null){Timeline.setTime(time);Animator.preview()}
  if(play===true)Timeline.start();if(play===false)Timeline.pause()
  return info({time:Timeline.time,clip:Animation.selected?.name})
},true)
add('texture','按 id（唯一名称或 UUID）读取贴图图像，省略时取默认贴图。list:true 改为列出 [UUID,名称,宽,高]。',({id,list})=>{
  if(list)return info(Texture.all.map(t=>[t.uuid,t.name,t.width,t.height]))
  const t=id?find(Texture.all,id,'id'):Texture.getDefault();if(!t)throw Error('没有默认贴图，请用 list:true 查看可选 id 或先添加贴图')
  return {text:t.name,image:t.canvas.toDataURL().split(',')[1]}
})
add('paint','按 id（贴图名或 UUID）绘制 strokes 数组，受 pixels 选区限制。每项可填 rect:[x,y,w,h]、连线 points:[[x,y],…]（相邻点各轴最多 8192 像素）或同图复制 copy:[源x,源y,源宽,源高,目标x,目标y,目标宽,目标高]。单项参数优先于 brush 预设：color 默认黑色，size 默认 1 像素，erase:true 擦除，gradient:[起色,终色] 需配 rect。',({id,strokes},owner)=>{
  const t=find(Texture.all,id,'id')
  const {selections,brushes}=preferences(owner)
  return change({textures:[t],bitmap:true},'Paint strokes',()=>{
    const c=t.ctx;c.save()
    const area=selections.get(t.uuid)
    if(area){c.beginPath();c.rect(...area);c.clip()}
    try{for(const stroke of strokes){
      const s={...brushes.get(stroke.brush),...stroke}
      c.globalCompositeOperation=s.erase?'destination-out':'source-over';c.fillStyle=s.color||'#000';const w=s.size??1
      if(s.gradient){const [x,y,w,h]=s.rect,g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,s.gradient[0]);g.addColorStop(1,s.gradient[1]);c.fillStyle=g}
      if(s.copy)c.drawImage(t.canvas,...s.copy)
      if(s.rect)c.fillRect(...s.rect)
      const pts=s.points??[]
      for(let i=0;i<pts.length;i++){
        const [x,y]=pts[i], [u,v]=pts[i-1]||pts[i],n=Math.ceil(Math.max(1,Math.abs(x-u),Math.abs(y-v)))
        if(!Number.isFinite(n)||n>8192)throw Error(`points[${i}] 需为有限坐标 [x,y]，相邻点各轴距离不得超过 8192 像素`)
        for(let j=0;j<=n;j++)c.fillRect(Math.round(u+(x-u)*j/n),Math.round(v+(y-v)*j/n),w,w)
      }
    }}finally{c.restore()}
    t.updateChangesAfterEdit();return info(strokes.length)
  })
})
add('mesh','创建网格。items 每项含 name、vertices:[[x,y,z],…] 和 faces（每面 3 或 4 个顶点索引，从 0 起）。可传 origin:[x,y,z]、group 和 texture（名称或 UUID）。',({items})=>{
  if(!Format.meshes)throw Error('当前格式不支持 mesh，请使用支持网格的工程格式（如 free）')
  const aspects={elements:[],outliner:true}
  return change(aspects,'Build meshes',()=>info(items.map((s,index)=>{
    const m=new Mesh({name:s.name,origin:s.origin,vertices:{}});aspects.elements.push(m)
    const keys=m.addVertices(...s.vertices)
    const texture=s.texture?find(Texture.all,s.texture,`items[${index}].texture`).uuid:false
    for(const face of s.faces){
      if(![3,4].includes(face.length)||face.some(i=>!keys[i]))throw Error(`items[${index}].faces 每面需含 3 或 4 个 vertices 索引，从 0 起且小于 ${keys.length}`)
      const vertices=face.map(i=>keys[i]);m.addFaces(new MeshFace(m,{vertices,texture}))
    }
    if(s.group)m.addTo(find(Group.all,s.group,`items[${index}].group`));m.init();return m.uuid
  })))
})
add('mesh_data','按 id（网格名或 UUID）读取顶点和面。用返回的键修改 vertices:{顶点键:[x,y,z]} 或替换指定面的 uv:{面键:{顶点键:[u,v]}}。',({id,vertices,uv})=>{
  const m=find(Mesh.all,id,'id')
  if(!vertices&&!uv)return info({vertices:m.vertices,faces:Object.fromEntries(Object.entries(m.faces).map(([k,f])=>[k,{vertices:f.vertices,uv:f.uv}]))})
  return change({elements:[m]},'Edit mesh',()=>{
    for(const [k,v] of Object.entries(vertices??{})){if(!Object.hasOwn(m.vertices,k))throw Error(`未知顶点键 ${k}，仅传 id 可查看 vertices`);m.vertices[k]=v}
    for(const [k,v] of Object.entries(uv??{})){if(!Object.hasOwn(m.faces,k))throw Error(`uv 中有未知面键 ${k}，仅传 id 可查看 faces`);m.faces[k].uv=v}
    return info(id)
  })
})
add('codec','按导出器 id 编译并返回文本，options 默认为 {}。在 bb_call 顶层传 raw:true 可取完整文本。',({id,options})=>{
  if(!Object.hasOwn(Codecs,id)||!Codecs[id].compile)throw Error(`导出器 id=${id} 不可用，用 bb_inspect(section="codecs") 查看可用 ID`)
  const data=Codecs[id].compile(options??{});return {text:typeof data==='string'?data:JSON.stringify(data)??'完成'}
})
const instanceId=crypto.randomUUID()
const settings=new Map()
let storage
export function profileStore(fs,dir){
  const path=`${dir}/presets.json`
  const data=fs.existsSync(path)?JSON.parse(fs.readFileSync(path,'utf8')):{}
  storage={data,save(){
    fs.writeFileSync(path+'.tmp',JSON.stringify(data),{mode:0o600})
    fs.renameSync(path+'.tmp',path)
  }}
}
function preferences(owner){
  const key=owner+'/'+Project.uuid
  if(!settings.has(key)){
    const views=new Map(storage?.data[key]?.views),brushes=new Map(storage?.data[key]?.brushes)
    settings.set(key,{views,brushes,selections:new Map(),save(){
      if(storage){storage.data[key]={views:[...views],brushes:[...brushes]};storage.save()}
    }})
  }
  return settings.get(key)
}
add('camera','列出本工程的离屏相机预设。传 id 保存（英文字母开头，后接英文字母、数字、_ 或 -），remove:true 删除。新预设默认 direction:[1,0.5,-1]（模型中心指向相机的非零向量），width、height 各 384 像素（整数 128–1024）。capture:true 保存后截图，可传 animation_id（名称或 UUID）和 times（1–64 个非负秒数）。',async({id,direction,width,height,remove,capture,times,animation_id},owner)=>{
  const {views,save}=preferences(owner)
  if(!id)return info([...views])
  if(!/^[a-z][a-z0-9_-]*$/i.test(id))throw Error('相机 id 需以英文字母开头，后续只用英文字母、数字、下划线或连字符')
  if(remove){const ok=views.delete(id);save();return info(ok)}
  const config=views.get(id)??{direction:[1,0.5,-1],width:384,height:384}
  const next={direction:direction??config.direction,width:width??config.width,height:height??config.height}
  if(!Array.isArray(next.direction)||next.direction.length!==3||!next.direction.every(Number.isFinite)||!Math.hypot(...next.direction))throw Error('direction 需为非零向量 [x,y,z]，三项均为有限数')
  for(const key of ['width','height'])if(!Number.isInteger(next[key])||next[key]<128||next[key]>1024)throw Error(`${key} 需为 128–1024 的整数（像素）`)
  views.set(id,next)
  save()
  if(!capture)return info(next)
  return render({views:{[id]:next.direction},width:next.width,height:next.height,times,animation_id})
})
add('brush','列出本工程的笔刷预设。传 name 读取，另传 values:{size,color,erase} 保存或覆盖，供 paint 的 brush 引用。',({name,values},owner)=>{
  const {brushes,save}=preferences(owner)
  if(values){brushes.set(name,values);save()}
  return info(name?brushes.get(name):[...brushes])
})
add('pixels','按 id（贴图名或 UUID）查看选区，sample:[x,y] 读取 RGBA。selection:[x,y,w,h] 限制当前智能体在此贴图上的 paint 区域（像素），selection:null 取消限制。',({id,sample,selection},owner)=>{
  const t=find(Texture.all,id,'id'),{selections}=preferences(owner)
  if(selection===null)selections.delete(t.uuid)
  else if(selection){if(selection.length!==4||!selection.every(Number.isFinite))throw Error('selection 需为四个有限数 [x,y,w,h]，取消选区传 null');selections.set(t.uuid,selection)}
  return info({selection:selections.get(t.uuid),rgba:sample?[...t.ctx.getImageData(...sample,1,1).data]:undefined})
})
const prompts={model:editHelp,animation:motionHelp,preview:renderHelp,geometry:auditHelp}
const resources={tree:()=>info([...Group.all,...Outliner.elements].map(x=>[x.uuid,x.name,x.parent?.uuid])),textures:()=>ops.texture.run({list:true}),validation:()=>info([...Validator.errors,...Validator.warnings].map(x=>x.message))}
export function catalog({kind='tool',search='',name}){
  const entries={tool:ops,prompt:prompts,resource:resources}[kind]
  if(name){if(!Object.hasOwn(entries,name))throw Error(`未知操作 name=${name}，用 bb_catalog(kind="${kind}") 查看可选名称`);return {text:kind==='tool'?`${entries[name].shared?'需 shared:true · ':''}${entries[name].help}`:name}}
  const query=search.trim().toLowerCase()
  const matches=Object.keys(entries).filter(k=>{
    if(k.includes(query)) return true
    if(kind==='tool' && k==='curve') return matchesCurve(query)
    return entries[k].help?.toLowerCase().includes(query)
  })
  const hints=kind==='tool' && query && !Object.hasOwn(entries,query) ? taskHints(query) : []
  const names=[...new Set([...hints.map(h=>h.name),...matches])]
  const text=names.join(' ') || `未找到匹配的 ${kind}，省略 search 查看全部名称。`
  if(!hints.length) return {text,data:{kind,names}}
  const tips=hints.slice(0,4)
  return {text:text+'\n'+tips.map(h=>`${h.name}：${h.hint}`).join('\n'),data:{kind,names,tips}}
}
export async function call({kind='tool',name,args={},raw,shared},owner,meta){
  catalog({kind,name})
  if(kind==='prompt')return {text:prompts[name]}
  if(kind==='resource')return nativeResult(name,resources[name](),raw)
  if(ops[name].shared&&!shared)throw Error(`${name} 涉及共享编辑器，仅在获授权独占时传 shared:true`)
  const out=await ops[name].run(args,owner,shared,raw,meta)
  return nativeResult(name,out,raw)
}
add('batch','按顺序执行 steps:[{name,args},…]，不可嵌套 batch。共享操作需在顶层传 shared:true。出错即停，已完成的修改保留，分别撤销。每步最多 180 个字符，图片和完整结果需单独调用。默认附批次预览，preview:false 关闭。',async({steps,preview=true},owner,shared,raw)=>{
  if(!Array.isArray(steps)||!steps.length)throw Error('steps 需为非空数组，每项为 {name,args}')
  steps.forEach((s,i)=>{
    if(s?.name==='batch')throw Error(`steps[${i}].name 不能嵌套 batch，请展开为单步操作`)
    if(s?.name==='transaction'||s?.name==='context'&&s.args?.since!==undefined)throw Error(`steps[${i}] ${s.name} 需单独调用`)
    if(!Object.hasOwn(ops,s?.name))throw Error(`steps[${i}].name 需为已注册的工具名，用 bb_catalog 查看`)
    if(ops[s.name].shared&&!shared)throw Error(`steps[${i}] ${s.name} 涉及共享编辑器，仅在获授权独占时给 bb_call 传 shared:true`)
  })
  const lines=[]
  let truncated=false
  let failure
  let firstPersonPreview, rigPreview
  const project=Project
  for(const s of steps){
    try{
      if(Project!==project)throw Error('工程已切换，请先用 bb_list 核对目标工程')
      const r=await call({name:s.name,args:s.args,shared,raw},owner)
      if(r.error)throw Error(r.text)
      if(Object.hasOwn(mappingHelp,s.name) && s.args?.op==='clear') firstPersonPreview=undefined
      else if(s.name==='third_person' && s.args?.op==='driver' && firstPersonPreview) {
        firstPersonPreview=autoPreview(r,firstPersonPreview).firstPersonPreview
      }
      else if(r.firstPersonPreview || r.rigPreview) {
        firstPersonPreview=r.firstPersonPreview
        rigPreview=r.rigPreview
      }
      if (r.truncated || r.text.length>180) truncated=true
      lines.push(`${lines.length+1}. ${s.name} ${shorten(r.text,180,'步骤摘要').replaceAll('\n','\n   ')}`)
    }catch(e){failure=`第 ${lines.length+1} 步 ${s.name} 中止：${e.message}${lines.length?`（前 ${lines.length} 步已完成）`:''}`;break}
  }
  const out={text:[failure??`完成 ${lines.length} 步`,...lines].join('\n'),error:!!failure,partial:!!failure,
    data:{completed:lines.length,total:steps.length,...(failure && {failedStep:lines.length+1})},truncated}
  if(preview&&Project===project&&firstPersonPreview&&!failure)out.firstPersonPreview=firstPersonPreview
  else if(preview&&Project===project&&rigPreview&&!failure)out.rigPreview=rigPreview
  else if(preview&&Project===project&&Project.elements.length)try{out.image=(await render()).image}catch(e){out.text+='\n'+e.message}
  return out
})
