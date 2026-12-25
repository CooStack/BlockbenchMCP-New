import assert from 'node:assert/strict'
import {createHash,randomUUID} from 'node:crypto'
import {appendFileSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js'
import {projectRpc} from '../dsh-plugin/projects.js'
import {awaitReceipt} from './await-receipt.js'

const name='Regression-'+randomUUID().slice(0,8)
const root=resolve('.review',name)
mkdirSync(root,{recursive:true})
console.log(root)
const client=new Client({name:'stdio-live',version:'1'})
await client.connect(new StdioClientTransport({command:process.execPath,args:['mcp.js','--root',root]}))
const hash=data=>createHash('sha256').update(data).digest('hex')
async function run(tool,args={},error){
  const result=await awaitReceipt((name,input)=>client.callTool({name,arguments:input}),tool,args)
  const text=result.content[0].text
  const image=result.content[1] && Buffer.from(result.content[1].data,'base64')
  const {project,revision}=result.structuredContent??{}
  appendFileSync(resolve(root,'calls.jsonl'),JSON.stringify({tool,args,text,isError:result.isError,sha256:image && hash(image)})+'\n')
  console.log(tool,revision??'',text.split('\n')[0].slice(0,75))
  if(error){assert.ok(result.isError);assert.match(text,error)}
  else assert.ok(!result.isError,text)
  return {text,image,project,revision,status:result.structuredContent}
}
let original
try{
  const sidebar=async(method,project)=>{
    const result=await projectRpc(method,{project},AbortSignal.timeout(15000))
    assert.ok(result.ok,result.error?.code)
    return result.value
  }
  const start=await sidebar('list')
  await run('bb_list')
  if(process.argv.includes('--single')){
    const plan={uvSize:[256,256],groups:[{name:'body'}],cubes:[{name:'torso',group:'body',from:[0,0,0],to:[24,24,12]}],texture:{name:'atlas',width:256,height:256,fill:'#367c84'}}
    const draft=await run('bb_create',{name,format:'geckolib_model',plan:{cubes:[{name:'bad',from:[0,0,0],to:[0,1,1]}]}},/批量建模未完成/)
    original=draft.project
    assert.ok(original && draft.status.open && draft.status.partial)
    assert.ok((await run('bb_list')).text.includes(`${original} ${name} (geckolib_model) [当前]`))
    const project=original
    const fixed=await run('bb_edit',{project,revision:draft.revision,...plan})
    assert.equal(fixed.project,project)
    assert.ok(fixed.image)
    assert.match(fixed.text,/1 个方盒/)
    const save=async path=>{
      const r=await run('bb_export',{project,path})
      assert.equal(r.project,project)
      return JSON.parse(readFileSync(resolve(root,path)))
    }
    const initial=await save('base.bbmodel')
    assert.deepEqual(initial.resolution,{width:256,height:256})
    writeFileSync(resolve(root,'atlas.png'),Buffer.from(initial.textures[0].source.split(',')[1],'base64'))
    await run('bb_create',{name},/未新建标签/)
    await run('bb_load',{path:'base.bbmodel'},/未新建标签/)
    const motion=await run('bb_motion',{project,revision:fixed.revision,name:'idle',loop:'loop',length:1,tracks:[{bone:'body',channel:'rotation',keyframes:[{time:0,value:0},{time:1,value:0}]}]})
    const painted=await run('bb_call',{project,revision:motion.revision,name:'paint',args:{id:'atlas',strokes:[{rect:[12,12,4,4],color:'#eabb25'}]}})
    const before=await save('painted.bbmodel')
    assert.notEqual(before.textures[0].source,initial.textures[0].source)
    const replaced=await run('bb_call',{project,revision:painted.revision,name:'replace_texture',args:{id:'atlas',path:'atlas.png'}})
    assert.equal(replaced.project,project)
    const final=await save('final.bbmodel')
    assert.equal(final.textures[0].source,initial.textures[0].source)
    assert.equal(final.textures[0].uuid,initial.textures[0].uuid)
    for(const key of ['animations','groups','elements','outliner'])assert.deepEqual(final[key],before[key])
    assert.equal((await run('bb_list')).text.split(name).length,2)
    console.log('PASS single',project)
  }else{
  await run('bb_status',{id:randomUUID()},/没有此回执/)
  await run('bb_help',{topic:'edit'})
  const plan={groups:[{name:'body'}],texture:{name:'tiles',width:32,height:32,fill:'#258375',rectangles:[{uv:[0,0,4,4],color:'#FFC256'}]},
    cubes:[{name:'leaf_R',group:'body',from:[0,0,0],to:[2,2,2],origin:[1,1,1],uv:[0,0]},
      {name:'stem',group:'body',from:[1,0,0],to:[3,2,2],uv:[0,6]}]}
  const draft=await run('bb_edit',{newProject:name,...plan})
  original=draft.project
  assert.equal(draft.revision,'1')
  assert.ok(draft.status.open && draft.status.preview && !draft.status.partial)
  assert.ok((await run('bb_list')).text.includes(`${original} ${name} (free) [当前]`))
  writeFileSync(resolve(root,'static.png'),draft.image)
  writeFileSync(resolve(root,'tools.json'),JSON.stringify((await client.listTools()).tools,null,2))
  let project=original,revision='1'
  const read=async(tool,args={})=>{
    const r=await run(tool,{project,...args})
    assert.equal(r.project,project);assert.equal(r.revision,revision)
    return r
  }
  const inspect=async section=>(await read('bb_inspect',{section})).status.data.items
  const write=async(tool,args)=>{
    const r=await run(tool,{project,revision,...args})
    assert.equal(r.project,project);assert.equal(+r.revision,+revision+1)
    revision=r.revision
  }
  const edit=patch=>write('bb_edit',{modify:[patch]})
  const save=async path=>{
    await read('bb_export',{path})
    return JSON.parse(readFileSync(resolve(root,path),'utf8'))
  }
  await run('bb_inspect')
  await read('bb_attach')
  const elements=await inspect('elements')
  const uuid=elements.find(e=>e.name==='leaf_R').uuid
  const uv=await inspect('uv')
  const initial=await save('initial.bbmodel')
  assert.match((await read('bb_audit')).text,/重合面 [1-9]/)
  if(start.current)assert.equal((await sidebar('focus',start.current)).current,start.current)
  await edit({name:'leaf_R',from:[0,10,-1.8],to:[5,12,1.8]})
  assert.equal((await sidebar('list')).current,project)
  const preview=Buffer.from(await sidebar('preview',project),'base64')
  assert.equal(preview.toString('ascii',1,4),'PNG')
  writeFileSync(resolve(root,'sidebar.png'),preview)
  assert.match((await read('bb_audit')).text,/重合面 0/)
  assert.deepEqual(await inspect('uv'),uv)
  const moved=await save('moved.bbmodel')
  const target=initial.elements.find(item=>item.uuid===uuid)
  Object.assign(target,{from:[0,10,-1.8],to:[5,12,1.8]})
  assert.deepEqual(moved,initial)
  const {parent,origin,rotation,from,to}=(await inspect('elements')).find(e=>e.uuid===uuid)
  assert.deepEqual([parent,origin,rotation,from,to],['body',[1,1,1],[0,0,0],[0,10,-1.8],[5,12,1.8]])
  await edit({uuid,uv:[1,1,4,4]})
  await edit({uuid,faces:{north:{uv:[2,2,6,5]}}})
  const {faces}=(await inspect('uv')).find(e=>e.uuid===uuid)
  assert.deepEqual(faces.find(f=>f.side==='north').uv,[2,2,6,5])
  assert.deepEqual(faces.find(f=>f.side==='east').uv,[1,1,4,4])
  await edit({uuid,rotation:[0,15,0]})
  await edit({name:'leaf_R',origin:[0,11,0]})
  await write('bb_edit',{groups:null,cubes:null,texture:null,preview:null,modify:[{uuid,name:null,origin:null,rotation:null,from:null,to:null,uv:null,faces:null,texture:'tiles'}]})
  await run('bb_edit',{project,revision,modify:[{uuid,uv:[0,0],faces:{north:{uv:[0,0,1,1]}}}]},/uv 和 faces 二选一/)
  await read('bb_inspect')
  await write('bb_motion',{name:'idle',loop:'loop',length:1,tracks:[{bone:'body',channel:'rotation',keyframes:[{time:0,value:0},{time:0.5,value:[0,0,35]},{time:1,value:0}]}]})
  const render=async path=>(await read('bb_render',{path,animation_id:'animation.idle',times:[0,0.4735000000000001,1],views:{front:[0,0,-1],iso:[1,0.65,-1]},width:224,height:224})).image
  const image=await render('before.png')
  const before=await save('before.bbmodel')
  assert.equal(before.textures.length,1)
  assert.equal(before.animations[0].loop,'loop')
  await run('bb_load',{path:'before.bbmodel'},/未新建标签/)
  const current=await sidebar('list')
  assert.equal(current.current,original)
  assert.equal(current.projects.length,start.projects.length+1)
  await read('bb_inspect')
  const after=await save('after.bbmodel')
  const second=await render('after.png')
  for(const topic of ['edit','motion','render','audit']) assert.ok((await run('bb_help',{topic})).text.length>40)
  await run('bb_catalog',{search:'bounds'})
  await run('bb_catalog',{name:'bounds'})
  await run('bb_edit',{project,revision:'0',modify:[{uuid,rotation:[0,80,0]}]},/版本冲突/)
  await read('bb_audit');await read('bb_render');await read('bb_inspect')
  const leaf=(await inspect('elements')).find(e=>e.uuid===uuid)
  assert.deepEqual([leaf.origin,leaf.rotation],[[0,11,0],[0,15,0]])
  for(const key of ['groups','outliner','elements','resolution','textures','animations']) assert.deepEqual(after[key],before[key],key)
  assert.equal(hash(second),hash(image))
  console.log('PASS',hash(image))
  }
}finally{
  try{
    if(original){
      const {revision}=await run('bb_inspect',{project:original})
      await run('bb_call',{project:original,revision,name:'close_draft',args:{name,confirm:original},shared:true})
    }
  }finally{await client.close()}
}
