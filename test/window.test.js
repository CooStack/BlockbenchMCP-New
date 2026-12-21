import test from 'node:test'
import assert from 'node:assert/strict'
import {call,catalog} from '../desktop/native.js'

test('界面快照限当前工程、智能体和对话框',async()=>{
  const node={isConnected:true,tagName:'BUTTON',innerText:'试验',getAttribute(){},matches:()=>false,getClientRects:()=>[{}],getBoundingClientRect:()=>({x:1,y:1,width:2,height:2})}
  Object.assign(globalThis,{Project:{},Dialog:{stack:[]},document:{querySelectorAll:()=>[node]},getComputedStyle:()=>({visibility:'visible'}),window:{}})
  const {token}=JSON.parse((await call({name:'scan',shared:true},'a')).text)
  const read=owner=>call({name:'ui',shared:true,args:{op:'read',token,index:0}},owner)
  assert.match((await read('a')).text,/试验/)
  await assert.rejects(read('b'),/token.*重新 scan.*index/)
  Dialog.stack.push({id:'another'})
  await assert.rejects(read('a'),/token.*重新 scan.*index/)
  Dialog.stack.pop();globalThis.Project={}
  await assert.rejects(read('a'),/token.*重新 scan.*index/)
})

test('控件目录说明分页和拖动默认值，错误定位到具体字段',async()=>{
  for(const name of ['panels','widget','scan','actions'])assert.match(catalog({name}).text,/offset 默认 0.*limit 默认 15.*1–100/)
  assert.match(catalog({name:'ui'}).text,/op 默认 click.*to:\[x,y\].*steps 默认 8.*1–80/)
  globalThis.Panels={}
  const panels=args=>call({name:'panels',shared:true,args})
  await assert.rejects(panels({offset:-1}),/offset.*非负整数/)
  await assert.rejects(panels({limit:101}),/limit.*1–100.*整数/)
  const node={isConnected:true,getClientRects:()=>[{}],getBoundingClientRect:()=>({}),matches:()=>false}
  Object.assign(globalThis,{Project:{},document:{querySelectorAll:()=>[node]},getComputedStyle:()=>({visibility:'visible'}),window:{}})
  const drag=args=>call({name:'ui',shared:true,args:{selector:'#handle',op:'drag',...args}})
  await assert.rejects(drag({to:[1]}),/to.*\[x,y\]/)
  await assert.rejects(drag({to:[1,2],steps:81}),/steps.*1–80.*整数/)
})

test('工具栏滑块按原生编辑顺序变更，下拉框拒绝禁用值',async()=>{
  const events=[]
  class NumSlider{get(){return this.value??2} onBefore(){events.push('before')} change(fn){this.value=fn(this.get())} onAfter(n){events.push(n)}}
  class BarSelect{options={a:{},b:{condition:false}};get(){return this.value} change(v){this.value=v}}
  Object.assign(globalThis,{NumSlider,BarSelect,Condition:c=>c!==false,MouseEvent:class{},BarItems:{pos:new NumSlider(),axis:new BarSelect()}})
  const set=(id,value)=>call({name:'widget',shared:true,args:{id,value}})
  assert.equal(JSON.parse((await set('pos',7)).text).value,7)
  assert.deepEqual(events,['before',5])
  await assert.rejects(set('axis','b'),/axis.*value.*仅传 id.*options/)
  assert.equal(JSON.parse((await set('axis','a')).text).value,'a')
})

test('共享界面默认拒绝，显式开启才触发截图和点击',async()=>{
  const events=[]
  globalThis.Screencam={fullScreen(_options,done){done('data:image/png;base64,AAAA')}}
  globalThis.MouseEvent=class{constructor(type){this.type=type}}
  globalThis.document={querySelector:()=>({tagName:'DIV',getBoundingClientRect:()=>({left:0,top:0,width:1,height:1}),getClientRects:()=>[{}],dispatchEvent:e=>events.push(e.type)})}
  for(const name of ['window','click','viewport','dialog','actions'])await assert.rejects(call({name}),/shared:true/)
  assert.equal((await call({name:'window',args:{target:'app'},shared:true})).image,'AAAA')
  await call({name:'click',args:{selector:'div'},shared:true})
  assert.deepEqual(events,['mousedown','mouseup','click'])
})

test('脚本要先取得共享授权，再由本机确认，拒绝时不执行',async()=>{
  globalThis.Project={name:'probe'}
  const args={name:'script',args:{code:'return project.name'}}
  await assert.rejects(call(args),/shared:true/)
  await assert.rejects(call({...args,shared:true,args:{code:'x'.repeat(4001)}}),/code.*4000 字符/)
  globalThis.window={confirm:()=>false}
  await assert.rejects(call({...args,shared:true}),/本机已取消.*脚本未执行/)
  window.confirm=message=>message.includes(args.args.code)
  assert.equal((await call({...args,shared:true})).text,'"probe"')
})

test('只修改指定面，按实例筛选后清空',async()=>{
  globalThis.Cube={all:[{name:'cube',faces:{up:{},north:{}}}]}
  globalThis.Undo={initEdit(){},finishEdit(){}}
  globalThis.Canvas={updateAll(){}}
  const op=args=>call({name:'instances',args})
  await op({faces:['up'],value:'metal'})
  assert.deepEqual(JSON.parse((await op({filter:'metal'})).text),[['cube','up','metal']])
  await op({filter:'metal',value:''})
  assert.equal((await op({filter:'metal'})).text,'[]')
})
