import test from 'node:test'
import assert from 'node:assert/strict'
import { createRouter } from '../desktop/router.js'
import { mappingKey } from '../desktop/first-person.js'
import { call as native } from '../desktop/native.js'
import * as Three from 'three'

function fixture() {
  const files = new Map()
  const fs = {
    existsSync: path => files.has(path),
    readFileSync: path => files.get(path),
    mkdirSync() {},
    writeFileSync: (path, body) => files.set(path, body),
    renameSync: (from, to) => files.set(to, files.get(from))
  }
  function create(format, uuid = crypto.randomUUID()) {
    const project = { uuid, format, elements: [], select() { globalThis.Project = this } }
    ModelProject.all.push(project)
    project.select()
    return true
  }
  Object.assign(globalThis, {
    Project: null, ModelProject: { all: [] }, Formats: { free: { id: 'free' } },
    Blockbench: { hasFlag: () => false, removeFlag() {} },
    Codecs: { project: {
      compile: () => ({ meta: { model_format: 'free', format_version: '5.0' }, name: Project.name, elements: Project.elements, groups: Project.groups, outliner: Project.outliner, textures: Project.textures }),
      parse: model => Object.assign(Project, { name: model.name, elements: model.elements })
    } },
    newProject: create, setupProject: create
  })
  const handlers = {
    async edit(args) {
      await new Promise(resolve => setImmediate(resolve))
      Project.elements.push({ name: args.name })
      return { text: 'ok' }
    },
    audit() { throw Error('故障') },
    call() { throw Error('不应执行原生调用') },
    render() { return { text: 'image', image: 'pixels' } }
  }
  const boot = () => createRouter({ fs, dir: 'fixture', handlers })
  let route = boot()
  return {
    handlers,
    call: (owner, op, args, id = crypto.randomUUID()) => route({ owner, op, args, id }),
    restart() { ModelProject.all = []; globalThis.Project = null; route = boot() },
    stored: () => files.get('fixture/router-state.json')
  }
}

test('绑定与撤销需正确版本；查询、生成、侧栏只读；重复回执复用专用视角；截图失败不重复提交', async () => {
  const { call, handlers } = fixture()
  globalThis.THREE = Three
  globalThis.Undo = { initEdit() {}, finishEdit() {} }
  const original = Codecs.project.compile
  Codecs.project.compile = () => ({...original(),[mappingKey]:Project[mappingKey]})
  handlers.call = native
  Formats.geckolib_model={id:'geckolib_model'}
  const { project, revision } = await call('a','create',{name:'hands',format:'geckolib_model'})
  Project.groups=[{name:'arm',uuid:'id',origin:[0,0,0]}]
  const opts={project,name:'first_person'}
  const bind={...opts,args:{op:'bind',right:{bone:'arm',grip:[0,0,0]}}}
  assert.equal((await call('a','call',{...bind,revision})).error,true)
  assert.ok(!Project[mappingKey])
  const current=await call('a','inspect',{project})
  const frames=[]
  handlers.render=args=>{frames.push(args);return {image:'perspective'}}
  const bound=await call('a','call',{...bind,revision:current.revision},'bind')
  assert.equal(bound.image,'perspective')
  assert.notEqual(bound.revision,current.revision)
  assert.equal((await call('a','call',bind,'bind')).image,'perspective')
  assert.equal((await call('a','list',{})).projects[0].firstPerson,true)
  assert.equal((await call('panel','preview',{project,firstPerson:true})).image,'perspective')
  const pair={firstPerson:true,thirdPerson:true,columns:1}
  assert.deepEqual(frames,[pair,{firstPerson:true}])
  assert.equal((await call('panel','preview',{project,thirdPerson:true})).image,'perspective')
  assert.deepEqual(frames.at(-1),{thirdPerson:true,width:512,height:512})
  const java=await call('a','call',{...opts,args:{op:'code'}})
  const output=await call('a','export',{project,codec:'first_person_java'})
  assert.equal(output.file,java.text)
  assert.match(java.text,/class MappedItemRenderer/)
  assert.equal(java.revision,bound.revision)
  const third={project,name:'third_person'}
  const info=await call('a','call',{...third,args:{op:'show'}})
  assert.equal(JSON.parse(info.text).right.bone,'arm')
  assert.equal(info.revision,bound.revision)
  assert.equal((await call('a','call',{...third,args:{op:'code'}})).text,java.text)
  assert.equal((await call('a','export',{project,codec:'third_person_java'})).file,java.text)
  assert.match((await call('a','inspect',{project,section:'codecs',filter:'third_person'})).text,/third_person_java/)
  assert.equal((await call('a','call',{...bind,...third})).error,true)
  assert.equal((await call('a','call',{...third,args:{op:'clear'}})).error,true)
  assert.equal((await call('a','inspect',{project})).revision,bound.revision)
  const adjust={...third,args:{op:'calibrate',adjust:{scale:0.8}}}
  assert.equal((await call('a','call',adjust)).error,true)
  assert.equal(Project[mappingKey].thirdAdjust,undefined)
  const calibrated=await call('a','call',{...adjust,revision:bound.revision})
  assert.notEqual(calibrated.revision,bound.revision)
  assert.equal(Project[mappingKey].thirdAdjust.scale,0.8)
  assert.equal(Project[mappingKey].firstAdjust,undefined)
  const saved=await call('a','export',{project,codec:'third_person_java'})
  assert.match(saved.file,/thirdRoot = adjustRoot/)
  assert.equal(saved.file,(await call('a','call',{...opts,args:{op:'code'}})).text)
  let writes=0
  handlers.motion=()=>{writes++;return {text:'motion',firstPersonPreview:{animation_id:'test',times:[0,1]}}}
  handlers.render=args=>{frames.push(args);throw Error('mock')}
  const result=await call('a','motion',{project,revision:calibrated.revision},'m')
  assert.match(result.text,/编辑已提交，第一人称预览失败/)
  assert.deepEqual(frames.at(-1),{firstPerson:true,animation_id:'test',times:[0,1]})
  await call('a','motion',{project,revision:calibrated.revision},'m')
  assert.equal(writes,1)
  const clear={...opts,args:{op:'clear'}}
  assert.equal((await call('a','call',clear)).error,true)
  assert.equal((await call('a','call',{...clear,revision:result.revision})).error,undefined)
  assert.equal((await call('panel','list',{})).projects[0].firstPerson,undefined)
})

test('新建或首次接入提示可选拟合，不重复提醒或触发额外建模',async()=>{
  const {call}=fixture()
  const hint=/bb_catalog\(name="curve"\)/
  const first=await call('a','create',{name:'shape'})
  assert.match(first.text,hint)
  const args={project:first.project}
  assert.doesNotMatch((await call('a','attach',args)).text,hint)
  assert.match((await call('b','attach',args)).text,hint)
  assert.doesNotMatch((await call('b','inspect',args)).text,hint)
  assert.equal(Project.elements.length,0)
  const fitted=await call('a','create',{name:'fitted',plan:{curves:[{name:'dial',mode:'disc',radius:3,sides:8}]}})
  assert.equal(fitted.error,undefined)
  assert.doesNotMatch(fitted.text,hint)
})

test('可动格式首次绑定引导、静态绑定统计、动画回执复用图片和诊断',async()=>{
  const {call,handlers}=fixture()
  Formats.moving={id:'moving',bone_rig:true,animation_mode:true}
  assert.doesNotMatch((await call('a','create',{name:'static'})).text,/可动实体/)
  const {text,project}=await call('a','create',{name:'machine',format:'moving',plan:{name:'box'}})
  assert.match(text,/组骨骼 0.*IK 目标 0\n可动实体.*controller/)
  const parent={uuid:'g',name:'base'}
  Project.groups=[parent]
  Project.elements=[{type:'cube',name:'a',parent},{type:'cube',name:'b',parent:'root'}]
  const summary=await call('a','inspect',{project})
  assert.match(summary.text,/方盒分挂 1 组，未挂组 1/)
  assert.doesNotMatch(summary.text,/可动实体/)
  const rigPreview={rig:true,animation_id:'take',times:[0,0.5,1]}
  let writes=0
  const renders=[]
  handlers.motion=()=>{writes++;return {text:'motion',rigPreview}}
  handlers.render=options=>{renders.push(options);return {image:'rig',diagnostics:'IK 0/0'}}
  const args={project,revision:summary.revision}
  for(let i=0;i<2;i++) {
    const r=await call('a','motion',args,'take')
    assert.equal(r.image,'rig')
    assert.equal(r.rigPreview,undefined)
    assert.equal(r.text,'motion\nIK 0/0')
  }
  assert.equal(writes,1)
  assert.deepEqual(renders,[rigPreview])
})

test('首张预览阻塞时编辑已持久化，同一请求立即取回版本，不重写或重绘',async()=>{
  const {call,handlers,stored}=fixture()
  const started=Promise.withResolvers(), frame=Promise.withResolvers()
  let renders=0
  handlers.render=()=>{renders++;started.resolve();return frame.promise}
  const args={name:'slow',plan:{name:'box'}}
  const original=call('a','create',args,'slow')
  const simultaneous=call('a','create',args,'slow')
  await started.promise
  try {
    const project=Project.uuid
    const saved=JSON.parse(stored())
    assert.equal(saved.projects[project].version,1)
    assert.equal(saved.receipts[JSON.stringify(['a','slow'])].opened,true)
    const replay=await call('a','create',args,'slow')
    assert.equal(replay.project,project)
    assert.equal(replay.revision,'1')
    assert.equal(replay.opened,true)
    assert.equal(replay.image,undefined)
    assert.match(replay.text,/已提交.*bb_render/)
    assert.match((await call('a','edit',{project},'slow')).text,/已用于 create/)
    assert.match((await call('a','create',{project:'other'},'slow')).text,/已用于 create/)
  } finally { frame.resolve({image:'ready'}) }
  assert.equal((await original).image,'ready')
  assert.equal((await simultaneous).image,'ready')
  assert.equal((await call('a','create',args,'slow')).image,'ready')
  assert.equal(ModelProject.all.length,1)
  assert.equal(Project.elements.length,1)
  assert.equal(renders,1)
})

test('重投只返回当前版本预览；手改、新版本和快照不可用都不能返回旧图',async()=>{
  const {call,handlers}=fixture()
  let renders=0
  handlers.render=()=>({image:`image-${++renders}`})
  const args={name:'cached',plan:{name:'box'}}
  const first=await call('a','create',args,'first')
  const replay=async()=>{
    const r=await call('a','create',args,'first')
    assert.equal(r.project,first.project)
    assert.equal(r.revision,'1')
    assert.equal(r.opened,true)
    assert.equal(r.image,undefined)
    assert.match(r.text,/历史回执.*bb_inspect/s)
    assert.match(r.text,/bb_render/)
  }
  const compile=Codecs.project.compile
  Codecs.project.compile=()=>{throw Error('busy')}
  await replay()
  Codecs.project.compile=compile
  Project.elements.push({name:'manual'})
  await replay()
  Project.elements.pop()
  const second=await call('a','edit',{project:first.project,revision:first.revision,name:'new'})
  assert.equal(second.image,'image-2')
  await replay()
  assert.equal(renders,2)
})

test('缓存按请求隔离且容量有限；淘汰后不重绘，显式取图不复用',async()=>{
  const {call,handlers,stored}=fixture()
  let renders=0
  handlers.render=()=>({image:`png-${++renders}`})
  const create=i=>call('owner'+i,'create',{name:'draft'+i,plan:{name:'box'}},'same')
  const first=await create(0)
  for (let i=1;i<=8;i++) await create(i)
  const r=await create(0)
  assert.equal(r.image,undefined)
  assert.equal(r.project,first.project)
  assert.equal(r.revision,'1')
  assert.match(r.text,/bb_render/)
  assert.equal((await create(8)).image,'png-9')
  assert.equal(renders,9)
  for (const image of ['png-10','png-11']) assert.equal((await call('owner0','render',{project:first.project},'explicit')).image,image)
  assert.doesNotMatch(stored(),/png-/)
})

test('超大预览只随首个响应返回，重启和重投都保留工程打开状态',async()=>{
  const {call,handlers,restart,stored}=fixture()
  let renders=0
  handlers.render=()=>{renders++;return {image:'x'.repeat(4*1024*1024+1)}}
  const create=()=>call('a','create',{name:'large',plan:{name:'box'}},'large')
  const first=await create()
  assert.ok(first.image)
  assert.ok(stored().length<4096)
  const retry=await create()
  restart()
  for(const replay of [retry,await create()]) {
    assert.equal(replay.opened,true)
    assert.equal(replay.project,first.project)
    assert.equal(replay.revision,first.revision)
    assert.equal(replay.image,undefined)
    assert.match(replay.text,/bb_render/)
  }
  assert.equal(renders,1)
})

test('原生批次已附的自动预览也只复用原图，禁用预览不提示重取',async()=>{
  const {call,handlers}=fixture()
  const {project,revision}=await call('a','create',{name:'batch'})
  let writes=0
  handlers.call=()=>({text:'batch',image:`batch-${++writes}`})
  for(let i=0;i<2;i++) {
    const r=await call('a','call',{project,revision,name:'batch'},'batch')
    assert.equal(r.image,'batch-1')
  }
  assert.equal(writes,1)
  for(let i=0;i<2;i++) {
    const r=await call('a','edit',{project,revision,name:'box',preview:false},'skip')
    assert.equal(r.image,undefined)
    assert.doesNotMatch(r.text,/bb_render/)
  }
})

test('逐面读回识别同图镜像重叠，忽略共边和不同纹理',async()=>{
  const {call}=fixture()
  const p=await call('a','create',{name:'model'})
  const face=(name,uv,texture)=>({name,type:'cube',faces:{north:{uv,texture}}})
  Project.elements.push(face('a',[0,0,4,4],'skin'),face('b',[6,4,4,0],'skin'),face('c',[0,0,4,4],'other'))
  const inspect=async()=>(await call('a','inspect',{...p,section:'uv'})).text
  assert.doesNotMatch(await inspect(),/UV 重叠/)
  Project.elements[1].faces.north.uv=[6,4,3,0]
  assert.match(await inspect(),/UV 重叠示例 a.north ↔ b.north/)
})

test('预览期间工程消失，拒绝成功回执和重复创建', async () => {
  const {call,handlers}=fixture()
  let renders=0
  handlers.render=async()=>{
    renders++
    ModelProject.all.pop()
    globalThis.Project=null
    return {image:'stale'}
  }
  for(let i=0;i<2;i++){
    const r=await call('a','create',{name:'lost',plan:{name:'box'}},'same-id')
    assert.equal(r.error,true)
    assert.equal(r.closed,true)
    assert.equal(r.image,undefined)
  }
  assert.equal(renders,1)
  assert.equal(ModelProject.all.length,0)
})

test('重查已关闭工程的创建回执时返回 closed 状态',async()=>{
  const {call}=fixture()
  const args={name:'closed',preview:false}
  const draft=await call('a','create',args,'first')
  ModelProject.all.pop()
  globalThis.Project=null
  const retry=await call('a','create',args,'first')
  assert.equal(retry.project,draft.project)
  assert.equal(retry.error,true)
  assert.equal(retry.closed,true)
  assert.match(retry.text,/已关闭.*bb_list/)
  assert.equal(ModelProject.all.length,0)
})

test('自动预览失败时回执区分编辑结果和取图操作',async()=>{
  const {call,handlers}=fixture()
  let renders=0
  handlers.render=()=>{renders++;throw Error('WebGL')}
  const args={name:'render',plan:{name:'box'}}
  const result=await call('a','create',args,'failed-preview')
  assert.match(result.text,/编辑已提交，预览失败：WebGL.*bb_render/)
  assert.equal(result.error,undefined)
  const retry=await call('a','create',args,'failed-preview')
  assert.equal(retry.text,result.text)
  assert.equal(retry.opened,true)
  assert.equal(retry.revision,'1')
  assert.equal(renders,1)
  assert.equal(Project.elements.length,1)
  const preview=await call('sidebar','preview',{project:result.project})
  assert.match(preview.text,/预览失败：WebGL/)
  assert.doesNotMatch(preview.text,/编辑已提交/)
})

test('初始计划失败仍保留已打开的工程，可在原 UUID 修正',async()=>{
  const {call,handlers}=fixture()
  const edit=handlers.edit
  handlers.edit=()=>{throw Error('无效尺寸')}
  const args={name:'retry',plan:{name:'box'}}
  const r=await call('a','create',args,'partial')
  assert.equal(r.error,true)
  assert.equal(r.partial,true)
  assert.match(r.text,/批量建模未完成：无效尺寸\n工程已绑定，用 bb_edit 修正/)
  assert.equal(r.project,Project.uuid)
  assert.equal(r.revision,'1')
  handlers.edit=edit
  assert.deepEqual(await call('a','create',args,'partial'),r)
  assert.equal((await call('a','edit',{project:r.project,revision:r.revision,name:'fixed'})).revision,'2')
  assert.equal(ModelProject.all.length,1)
})

test('跨智能体拒绝重复创建，写入和绑定留在前台，只读操作恢复原标签', async () => {
  const { call } = fixture()
  const a = await call('a', 'create', { name: 'same' })
  const {file}=await call('a','export',a)
  assert.match((await call('a','create',{name:'same'})).text,/未新建标签/)
  assert.match((await call('a','load',{content:file})).text,/未新建标签/)
  assert.equal(ModelProject.all.length,1)
  assert.match((await call('b', 'create', { name: 'same',newCopy:true })).text,/未新建标签/)
  const b = await call('b', 'create', { name: 'second' })
  assert.equal(Project.uuid, b.project)
  await call('a','render',a)
  assert.equal(Project.uuid,b.project)
  ModelProject.all[0].select()
  assert.equal((await call('b', 'inspect', a)).error, true)
  const answers = await Promise.all([call('b', 'edit', { ...b, name: 'B' }), call('a', 'edit', { ...a, name: 'A' })])
  assert.deepEqual(answers.map(x => x.revision), ['2', '2'])
  assert.deepEqual(ModelProject.all.map(p => p.elements[0].name), ['A', 'B'])
  assert.equal((await call('b', 'audit', b)).error, true)
  assert.equal(Project.uuid, a.project)
  await call('a', 'attach', b)
  assert.equal(Project.uuid,b.project)
  const copy=await call('a','load',{content:file,newCopy:true})
  assert.ok(copy.error && copy.text.includes(a.project))
  assert.equal(Project.uuid,a.project)
  await call('a','attach',b)
  assert.equal((await call('a', 'inspect', a)).project, a.project)
  assert.equal((await call('a', 'inspect')).project, b.project)
})

test('改名、改大小写或换会话导入同一模型时不新建标签、不改变后续编辑目标', async () => {
  const { call } = fixture()
  const original = await call('a','create',{name:'fulgur'})
  Project.elements.push({uuid:'wing',name:'wing'})
  const {file,revision} = await call('a','export',original)
  const model = JSON.parse(file)
  const duplicate = await call('a','create',{name:' Fulgur '})
  assert.ok(duplicate.error && duplicate.text.includes(original.project))
  for (const owner of ['a','b']) {
    const content = JSON.stringify({...model,name:'next stage',elements:[...model.elements,{uuid:'tail'}]})
    const result = await call(owner,'load',{content})
    assert.ok(result.error && result.text.includes(original.project))
  }
  assert.equal(ModelProject.all.length,1)
  assert.equal((await call('a','edit',{revision,name:'next'})).project,original.project)
  assert.equal(Project.elements.at(-1).name,'next')
  const copy = await call('a','load',{content:file,newCopy:true})
  assert.ok(copy.error && copy.text.includes(original.project))
  assert.equal(ModelProject.all.length,1)
})

test('按源文件去重空模型，重命名后也不能再导入',async()=>{
  const {call}=fixture()
  const source='D:/fixture/draft.bbmodel'
  const content=JSON.stringify({meta:{model_format:'free',format_version:'5.0'},elements:[]})
  const a=await call('a','load',{source,content})
  Project.name='changed'
  await call('a','inspect',a)
  const duplicate=await call('b','load',{source,content})
  assert.ok(duplicate.error && duplicate.text.includes(a.project))
  assert.equal(ModelProject.all.length,1)
})

test('每种写入和重复回执都显示同一前台标签，不能切换时不执行',async()=>{
  const {call,handlers}=fixture()
  const a=await call('a','create',{name:'target'})
  const b=await call('b','create',{name:'other'})
  const [target,other]=ModelProject.all
  handlers.motion=handlers.call=handlers.edit
  let revision=a.revision
  for(const op of ['edit','motion','call']){
    const args={project:a.project,revision,name:op,preview:false}
    const result=await call('a',op,args,op)
    assert.equal(Project,target)
    revision=result.revision
    other.select()
    assert.equal((await call('a',op,args,op)).revision,revision)
    assert.equal(Project,target)
    other.select()
  }
  assert.equal(target.elements.length,3)
  assert.equal((await call('sidebar','focus',a)).current,a.project)
  assert.ok((await call('sidebar','inspect',a)).error)
  assert.equal((await call('sidebar','focus',b)).current,b.project)
  target.select=()=>false
  assert.ok((await call('a','edit',{project:a.project,revision})).error)
  assert.equal(other.elements.length,0)
  assert.equal(ModelProject.all.length,2)
})

test('实时预览必须对应当前标签且不能切换用户工程',async()=>{
  const {call}=fixture()
  const a=await call('a','create',{name:'first'})
  const b=await call('a','create',{name:'second',plan:{name:'cube'}})
  assert.ok((await call('sidebar','preview',a)).error)
  assert.equal((await call('sidebar','preview',b)).image,'pixels')
  assert.equal(Project.uuid,b.project)
})

test('已绑定标签被关闭后，仅新提交的有效版本写入可按快照重新打开一次',async()=>{
  const {call}=fixture()
  const p=await call('a','create',{name:'resume'})
  ModelProject.all.pop()
  globalThis.Project=null
  assert.ok((await call('a','edit',{...p,revision:'0'})).error)
  assert.equal(ModelProject.all.length,0)
  const r=await call('a','edit',{...p,name:'cube'},'resume-edit')
  assert.equal(r.revision,'2')
  assert.equal(Project.uuid,p.project)
  await call('a','edit',{...p,name:'cube'},'resume-edit')
  assert.equal(ModelProject.all.length,1)
  assert.equal(Project.elements.length,1)
})

test('窗口隐藏时可创建、绑定、编辑和预览，不抢焦点',async t=>{
  const {call}=fixture()
  globalThis.document={hidden:true}
  globalThis.window={focus:t.mock.fn()}
  t.after(()=>{delete globalThis.document;delete globalThis.window})
  const p=await call('a','create',{name:'target'})
  const list=await call('a','list')
  assert.equal(list.hidden,true)
  assert.equal(list.current,p.project)
  assert.match(list.text,/target/)
  assert.doesNotMatch(list.text,/暂停|恢复窗口|停止轮询/)
  const bound=await call('b','attach',{project:p.project})
  const edit=await call('b','edit',{...bound,name:'box'})
  assert.equal(edit.image,'pixels')
  assert.equal(edit.project,p.project)
  assert.ok((await call('a','edit',p)).error)
  assert.deepEqual(Project.elements,[{name:'box'}])
  assert.equal((await call('sidebar','focus',p)).current,p.project)
  document.hidden=false
  await call('a','attach',p)
  assert.equal(window.focus.mock.callCount(),0)
})

test('侧栏只定位已打开的工程',async()=>{
  const {call,restart}=fixture()
  const p=await call('a','create',{name:'target'})
  restart()
  assert.ok((await call('sidebar','focus',p)).error)
  assert.equal(ModelProject.all.length,0)
})

test('重启后模型已用新 UUID 打开时，旧回执和旧编辑不能恢复出另一份快照', async () => {
  const { call, restart } = fixture()
  const p = await call('a','create',{name:'original'},'first-create')
  Project.elements.push({uuid:'head'})
  const current = await call('a','inspect',p)
  restart()
  newProject(Formats.free)
  Project.name = 'renamed'
  Project.elements.push({uuid:'head'})
  const live = Project
  for (const result of [await call('a','create',{name:'original'},'first-create'), await call('a','edit',current)]) {
    assert.ok(result.error && result.text.includes(live.uuid))
  }
  assert.equal(ModelProject.all.length,1)
  assert.equal(Project,live)
  assert.equal(live.elements.length,1)
})

test('同项目并行写和用户手改触发版本冲突', async () => {
  const { call } = fixture()
  const a = await call('a', 'create', { name: 'shared' })
  const b = await call('b', 'attach', a)
  const [ok, conflict] = await Promise.all([call('a', 'edit', a), call('b', 'edit', b)])
  assert.equal(conflict.error, true)
  assert.match(conflict.text,/版本冲突.*收到 1，当前 2.*bb_inspect/)
  Project.elements.push({ name: 'manual' })
  const external=await call('b', 'edit', ok)
  assert.equal(external.error, true)
  assert.match(external.text,/bb_inspect.*elements/)
  assert.equal(Project.elements.length, 2)
  assert.equal((await call('b', 'inspect', b)).revision, '3')
})

test('折叠嵌套组和保存贴图不改变版本，完整快照仍保留界面状态', async () => {
  const { call, stored } = fixture()
  const p = await call('a', 'create', { name: 'ui' })
  Project.groups = [{ uuid: 'inner', isOpen: true }]
  Project.outliner = [{ uuid: 'outer', children: [{ uuid: 'inner', isOpen: true, children: [] }] }]
  Project.textures = [{ source: 'png', saved: false }]
  const before = await call('a', 'inspect', p)
  Project.groups[0].isOpen = false
  Project.groups[0].selected = true
  Project.groups[0].primary_selected = true
  Project.outliner[0].children[0].isOpen = false
  Project.textures[0].saved = true
  const edited = await call('a', 'edit', { ...before, name: 'cube' })
  assert.equal(edited.error, undefined, edited.text)
  assert.equal(edited.revision, '3')
  const model = JSON.parse(JSON.parse(stored()).projects[p.project].content)
  assert.deepEqual(model.groups, Project.groups)
  assert.deepEqual(model.outliner, Project.outliner)
  assert.deepEqual(model.textures, Project.textures)
})

test('界面状态变化不掩盖几何、UV 或位图冲突', async () => {
  const { call } = fixture()
  const p = await call('a', 'create', { name: 'model' })
  Project.groups = [{ isOpen: true, origin: [0, 0, 0] }]
  Project.textures = [{ saved: false, source: 'png', uv_width: 16 }]
  const before = await call('a', 'inspect', p)
  Project.groups[0].isOpen = false
  for (const [item, key, value] of [[Project.groups[0], 'origin', [1, 0, 0]], [Project.textures[0], 'uv_width', 32], [Project.textures[0], 'source', 'changed']]) {
    const original = item[key]
    item[key] = value
    assert.match((await call('a', 'edit', before)).text, /版本冲突/)
    item[key] = original
  }
  assert.equal(Project.elements.length, 0)
})

test('整模创建与第二轮修改分别返回预览，禁用预览时不含图片',async()=>{
  const {call}=fixture()
  const one=await call('one','create',{name:'house',plan:{name:'roof'}})
  assert.equal(one.image,'pixels')
  assert.equal(Project.elements[0].name,'roof')
  const two=await call('one','edit',{...one,name:'windows'})
  assert.equal(two.image,'pixels')
  const three=await call('one','edit',{...two,name:'door',preview:false})
  assert.equal(three.image,undefined)
  assert.equal(Project.elements.length,3)
})

test('其他智能体或已共享工程均不得以草稿关闭',async()=>{
  const {call}=fixture()
  const p=await call('one','create',{name:'draft'})
  await call('two','attach',p)
  for(const owner of ['two','one']){
    const r=await call(owner,'call',{...p,shared:true,name:'close_draft',args:{name:'draft',confirm:p.project}})
    assert.match(r.text,/独占/)
  }
})

test('重启后恢复最后快照，重复投递返回原版本但不重复修改或渲染', async () => {
  const { call, restart, stored, handlers } = fixture()
  let renders=0
  handlers.render=()=>{renders++;return {image:'pixels'}}
  const p = await call('a', 'create', { name: 'recover' })
  const first = await call('a', 'edit', { ...p, name: 'onlyOnce' }, 'write')
  restart()
  const replay = await call('a', 'edit', { ...p, name: 'onlyOnce' }, 'write')
  assert.equal(replay.project,first.project)
  assert.equal(replay.revision,first.revision)
  assert.equal(replay.image,undefined)
  assert.match(replay.text,/ok.*bb_render/s)
  assert.equal(renders,1)
  assert.equal(Project.uuid, p.project)
  const output = await call('a', 'export', p)
  assert.deepEqual(JSON.parse(output.file).elements, [{ name: 'onlyOnce' }])
  assert.equal((await call('a', 'render', p)).image, 'pixels')
  assert.doesNotMatch(stored(), /pixels|"file"/)
  const loaded = await call('b', 'load', { content: output.file })
  assert.ok(loaded.error && loaded.text.includes(p.project))
  assert.deepEqual((await call('a', 'list')).formats, ['free'])
})
