import {createAgent} from '../core/agent.js'
import {awaitReceipt} from './await-receipt.js'
import {randomUUID} from 'node:crypto'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const name='Trial-'+randomUUID().slice(0,8)
const agent=createAgent(name,process.cwd())
let revision,project
async function run(tool,input={}){
  const r=await awaitReceipt(agent.call,tool,input)
  const text=r.content[0].text
  console.log(tool,input.name??'',text.slice(0,190))
  if(r.structuredContent?.open && r.structuredContent.partial) project=r.structuredContent.project
  if(r.isError)throw Error(text)
  const match=/project=([\w-]+) revision=(\d+)/.exec(text)
  if(match){project=match[1];revision=match[2]}
  return r
}
const invoke=(name,args,shared=false)=>run('bb_call',{name,args,revision,shared})
try{
  const model=await run('bb_create',{name,plan:{groups:[{name:'body'}],cubes:[{name:'test',group:'body',from:[0,0,0],to:[2,2,2]}],texture:{name:'tiles',width:16,height:16,fill:'#335588'}}})
  assert.ok(model.content[1].data)
  await invoke('environment',{})
  const parsed=async(name,args={})=>JSON.parse((await invoke(name,args,true)).content[0].text.split('\n')[0])
  const actions=await parsed('actions',{details:true,search:'add_cube'})
  assert.ok(actions.items.some(([id])=>id==='add_cube'))
  await parsed('actions',{run:'add_cube',details:true})
  assert.equal((await parsed('bounds')).length,2)
  await parsed('history',{action:'undo'})
  assert.equal((await parsed('bounds')).length,1)
  const view=await parsed('scan',{selector:'canvas',limit:1})
  assert.ok(view.total)
  await parsed('ui',{op:'read',token:view.token,index:view.items[0][0]})
  await parsed('actions',{details:true,all:true,limit:1})
  assert.ok((await parsed('panels',{limit:1})).total)
  assert.ok((await parsed('widget',{limit:2})).total)
  const probe=await invoke('batch',{preview:false,steps:[
    {name:'actions',args:{run:'create_texture',details:true}},
    {name:'dialog',args:{id:'add_bitmap',values:{name:'new_dialog_probe'}}},
    {name:'dialog',args:{id:'add_bitmap',cancel:true}}
  ]},true)
  assert.match(probe.content[0].text,/new_dialog_probe/)
  assert.match(probe.content[0].text,/"cancelled":"add_bitmap"/)
  await invoke('brush',{name:'coral',values:{color:'#ff8844'}})
  await invoke('pixels',{id:'tiles',selection:[0,0,2,2]})
  await invoke('paint',{id:'tiles',strokes:[{brush:'coral',rect:[0,0,16,16]}]})
  for(const [x,rgba] of [[0,[255,136,68,255]],[4,[51,85,136,255]]]){
    const p=await invoke('pixels',{id:'tiles',sample:[x,0]})
    assert.deepEqual(JSON.parse(p.content[0].text.split('\n')[0]).rgba,rgba)
  }
  assert.ok((await invoke('camera',{id:'side',direction:[1,0,0],capture:true})).content[1].data)
  await invoke('bounds',{})
  await invoke('slice',{ids:['test'],cuts:{x:[1]}})
  await run('bb_inspect',{section:'elements'})
  const pieces=JSON.parse((await invoke('bounds',{})).content[0].text.split('\n')[0])
  assert.deepEqual(pieces.map(p=>[p[1][0],p[2][0]]),[[0,1],[1,2]])
  await invoke('history',{action:'undo'},true)
  assert.equal(JSON.parse((await invoke('bounds',{})).content[0].text.split('\n')[0]).length,1)
  await invoke('mesh',{items:[{name:'sheet',vertices:[[0,0,0],[1,0,0],[1,1,0]],faces:[[0,1,2]]}]})
  await invoke('rig',{items:[{type:'armature',name:'support'},{type:'bone',parent:'support',name:'joint'},{type:'locator',name:'end',parent:'body',position:[0,1,0]}],bind:[{mesh:'sheet',armature:'support'}]})
  const mesh=await invoke('mesh_data',{id:'sheet'})
  const [vertex]=Object.keys(JSON.parse(mesh.content[0].text.split('\n')[0]).vertices)
  await invoke('weights',{mesh:'sheet',items:[{bone:'joint',vertices:{[vertex]:1}}]})
  await invoke('weights',{mesh:'sheet'})
  await invoke('solids',{items:[{kind:'sphere',name:'orb',segments:6},{kind:'cylinder',name:'barrel',segments:6}]})
  assert.match((await invoke('topology',{id:'sheet',op:'extrude',offset:[0,0,1]})).content[0].text,/"faces":4/)
  await invoke('topology',{id:'sheet',op:'uv'})
  assert.match((await invoke('topology',{id:'sheet',op:'subdivide'})).content[0].text,/"faces":15/)
  await invoke('material',{name:'stone',channels:{color:'tiles'}})
  await invoke('layers',{id:'tiles',items:[{name:'shade',opacity:60,fill:'#443322'}]})
  await run('bb_motion',{revision,name:'idle',length:1,tracks:[{bone:'body',channel:'rotation',keyframes:[{time:0,value:[0,0,0]},{time:1,value:[0,0,90]}]}]})
  await run('bb_inspect',{})
  await invoke('keys',{clip:'animation.idle',scale:0.5})
  await invoke('copy_keys',{clip:'animation.idle',bone:'body',offset:2,mirror:'x'})
  await assert.rejects(invoke('copy_keys',{clip:'animation.idle',bone:'body',offset:2}),/冲突/)
  const keys=await invoke('keys',{clip:'animation.idle'})
  assert.equal(JSON.parse(keys.content[0].text.split('\n')[0]).length,4)
  await invoke('effect',{clip:'animation.idle',items:[{time:0.1,effect:'spark',locator:'end'}]})
  assert.match((await invoke('effect',{clip:'animation.idle'})).content[0].text,/spark/)
  await invoke('particle',{identifier:'trial:spark'})
  const pixels=readFileSync('preview.png','base64')
  assert.match((await invoke('texture_set',{name:'demo_set',maps:{color:pixels},config:{}})).content[0].text,/"count":1/)
  const display=()=>invoke('display',{slots:{gui:{rotation:[0,30,0]}}})
  await assert.rejects(display,/不支持/)
  await invoke('close_draft',{name,confirm:project},true)
  project=undefined
  await run('bb_create',{name,format:'java_block'})
  assert.match((await display()).content[0].text,/0,30,0/)
  if(process.argv.includes('--gecko')){
    await invoke('close_draft',{name,confirm:project},true)
    project=undefined
    await run('bb_create',{name,format:'geckolib_model',plan:{groups:[{name:'sail'}],cubes:[{name:'cloth',from:[0,0,0],to:[1,3,2],group:'sail'}]}})
    await invoke('gecko',{mod:'probe',object:'windmill',type:'Entity'})
    await run('bb_motion',{revision,name:'turn',length:1,tracks:[{bone:'sail',channel:'rotation',keyframes:[{time:0,value:[0,0,0]},{time:1,value:[0,0,90]}]}]})
    for(const codec of ['animations','gecko_geometry']){
      const path=`${name}.${codec}.json`
      await run('bb_export',{codec,path})
      const data=JSON.parse(readFileSync(path,'utf8'))
      assert.match(JSON.stringify(data),/sail/)
      if(codec==='animations')assert.ok(data.animations['animation.turn'].bones.sail.rotation)
      else assert.equal(data['minecraft:geometry'][0].description.identifier,'geometry.windmill')
      const exported=revision
      await run('bb_inspect',{})
      assert.equal(revision,exported)
      if(codec==='gecko_geometry'){
        await invoke('close_draft',{name,confirm:project},true)
        project=undefined
        await run('bb_create',{name,format:'geckolib_model'})
        await invoke('geometry',{data})
        assert.match((await run('bb_inspect',{})).content[0].text,/sail/)
      }
    }
  }
}finally{
  try{if(project){await run('bb_inspect',{});await invoke('close_draft',{name,confirm:project},true)}}finally{agent.close()}
}
