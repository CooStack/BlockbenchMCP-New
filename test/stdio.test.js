import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import net from 'node:net'
import Ajv from 'ajv'
import { join } from 'node:path'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { endpointFile, stateDir } from '../core/protocol.js'

test('stdio 首次直接编辑自动创建标签，拒绝越界路径和覆盖，导出只返回摘要', async t => {
  const root = fs.mkdtempSync(join(os.tmpdir(),'bbnew-'))
  const env = { USERPROFILE:root, HOME:root, BLOCKBENCH_MCP_NO_AUTOSTART:'1' }
  const dir = stateDir(env)
  fs.mkdirSync(dir)
  const requests=[]
  const server = net.createServer(socket=>{
    let data=''
    socket.on('data',chunk=>{
      data+=chunk
      if (!data.endsWith('\n')) return
      const {token,request} = JSON.parse(data)
      requests.push(request)
      assert.equal(token,'fixture')
      if(request.op==='create')assert.equal(request.args.plan.cubes.length,2)
      else if (!['catalog','load','list'].includes(request.op)) assert.equal(request.args.project,'test-project')
      const image=request.op==='create'?fs.readFileSync('preview.png','base64'):undefined
      socket.end(JSON.stringify({project:'test-project',revision:'1',text:'成功',image,file:'{"name":"fixture"}'}))
    })
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const client=new Client({name:'check',version:'1'})
  t.after(async()=>{await client.close();server.close()})
  fs.writeFileSync(join(dir,endpointFile),JSON.stringify({port:server.address().port,token:'fixture'}))
  await client.connect(new StdioClientTransport({command:process.execPath,args:['mcp.js','--root',root],env}))
  const call=(name,args)=>client.callTool({name,arguments:args})
  const initial=(await client.listTools()).tools
  const guidance=client.getInstructions()
  assert.match(guidance,/bb_catalog\(name="curve"\)/)
  assert.match(guidance,/op:"fit" 只读试算/)
  assert.match(initial.find(t=>t.name==='bb_create').inputSchema.properties.plan.description,/curves/)
  const editFields=initial.find(t=>t.name==='bb_edit').inputSchema.properties
  assert.match(editFields.curves.description,/sphere/)
  assert.match(editFields.cubes.description,/name,from,to/)
  assert.match(editFields.modify.description,/uuid.*name/)
  assert.match(initial.find(t=>t.name==='bb_motion').inputSchema.properties.tracks.description,/keyframes/)
  const help=initial.find(t=>t.name==='bb_help')
  assert.deepEqual(help.inputSchema.properties.topic.enum,['edit','motion','render','audit'])
  for (const topic of help.inputSchema.properties.topic.enum) {
    const r=await call('bb_help',{topic})
    if(topic==='edit') assert.match(r.content[0].text,/bb_catalog\(name="curve"\)/)
    assert.equal(r.isError,false)
    assert.ok(r.content[0].text.length>40)
  }
  assert.equal(requests.length,0)
  assert.equal(initial.length,14)
  assert.ok(initial.some(t=>t.name==='bb_edit'))
  const invalid=async(name,args,expected)=>{
    const r=await call(name,args)
    assert.equal(r.isError,true,name)
    assert.match(r.content[0].text,expected)
  }
  await invalid('bb_edit',{newProject:'draft',revision:'1'},/newProject.*revision/)
  await invalid('bb_edit',{newProject:'draft',modify:[{name:'x'}]},/newProject.*modify/)
  await invalid('bb_create',{name:'draft',newCopy:true},/未知字段 newCopy/)
  const cube={name:'base',from:[0,0,0],to:[1,1,1]}
  await invalid('bb_create',{name:'draft',plan:{cubes:[{...cube,to:[1,2]}]}},/bb_create\.plan\.cubes\[0\]\.to 需要 3 项/)
  await invalid('bb_edit',{cubes:[cube,{name:'top',from:[0,1,0]}]},/bb_edit\.cubes\[1\]\.to 必填/)
  await invalid('bb_edit',{cubes:[{...cube,uv:[1,2,3]}]},/cubes\[0\]\.uv.*\[u,v\].*\[u1,v1,u2,v2\]/)
  await invalid('bb_edit',{cubes:[{...cube,uv:[0,'2']}]},/cubes\[0\]\.uv\[1\].*数字/)
  await invalid('bb_edit',{texture:{name:'a',width:2,height:2,rectangles:[{x:1}]}},/rectangles\[0\].*color.*x\/y\/w\/h/)
  await invalid('bb_edit',{texture:{name:'a',width:2,height:2,rectangles:[{uv:[0,0,1,1],color:'red'}]}},/rectangles\[0\]\.color.*#RRGGBB/)
  await invalid('bb_edit',{modify:[{name:'x',rotation:[0,'x',0]}]},/modify\[0\]\.rotation\[1\].*数字/)
  await invalid('bb_motion',{revision:'1',tracks:[{bone:'a',channel:'rotation',keyframes:[{time:0,value:[0]}]}]},/keyframes\[0\]\.value.*数字.*\[x,y,z\]/)
  await invalid('bb_inspect',{section:'bones'},/bb_inspect\.section.*groups.*elements/)
  await invalid('bb_inspect',{offset:-1},/bb_inspect\.offset.*>= 0/)
  await invalid('bb_render',{width:1},/bb_render\.width.*128.*1024.*整数/)
  await invalid('bb_attach',{},/bb_attach\.project 必填/)
  assert.equal(requests.length,0)
  const draft=await call('bb_edit',{newProject:'fixture',format:'free',cubes:[{name:'base',from:[0,0,0],to:[1,1,1]},{name:'top',from:[0,1,0],to:[1,2,1]}]})
  assert.equal(requests[0].op,'create')
  assert.equal(requests[0].args.name,'fixture')
  assert.equal(draft.content[1].type,'image')
  assert.equal(draft.content[1].data,fs.readFileSync('preview.png','base64'))
  const receipt=await call('bb_status',{id:requests[0].id})
  assert.equal(receipt.content[0].text,`历史回执 ${requests[0].id}\n成功\nproject=test-project revision=1`)
  assert.equal((await call('bb_attach',{project:'test-project'})).isError,false)
  const tools=(await client.listTools()).tools
  await invalid('bb_load',{path:'missing.bbmodel'},/path 找不到工程文件.*missing\.bbmodel/)
  await invalid('bb_render',{path:'missing-dir/preview.png'},/path 输出目录不存在.*missing-dir/)
  const samples={bb_list:{},bb_create:{name:'fixture',plan:{cubes:[{name:'a',from:[0,0,0],to:[1,1,1]},{name:'b',from:[0,2,0],to:[1,3,1]}]}},
    bb_attach:{project:'test-project'},bb_inspect:{},bb_audit:{},bb_render:{},bb_catalog:{search:'bounds'},bb_help:{topic:'edit'},
    bb_status:{id:'missing'},bb_export:{path:'roundtrip.bbmodel'},bb_load:{path:'roundtrip.bbmodel'},bb_call:{name:'bounds',revision:'1'},
    bb_edit:{revision:'1',modify:[{name:'a',from:[0,10,-1.8],to:[5,12,1.8]}]},
    bb_motion:{revision:'1',name:'idle',tracks:[{bone:'a',channel:'rotation',keyframes:[{time:0,value:0}]}]}}
  assert.deepEqual(tools.map(t=>t.name).sort(),Object.keys(samples).sort())
  const ajv=new Ajv({strict:false})
  for(const [name,args] of Object.entries(samples)) {
    const schema=tools.find(t=>t.name===name).inputSchema
    assert.ok(ajv.validate(schema,args),name)
    const result=await call(name,args)
    if(name==='bb_status') assert.match(result.content[0].text,/没有此回执/)
    else assert.equal(result.isError,false,name)
  }
  const strict=structuredClone(tools.find(t=>t.name==='bb_edit').inputSchema)
  const dial={mode:'disc',name:'dial',center:[2,4],radius:4,sides:16}
  assert.equal((await call('bb_edit',{revision:'1',curves:[dial]})).isError,false)
  assert.deepEqual(requests.at(-1).args.curves,[dial])
  const tip={name:'tip',mode:'profile',outline:[[0,0],[8,0],[10,2],[8,4],[0,4]]}
  assert.equal((await call('bb_edit',{revision:'1',curves:[{...tip,group:null}]})).isError,false)
  assert.deepEqual(requests.at(-1).args.curves,[tip])
  for(const bad of [{mode:'mesh'},{maxCubes:129},{outline:[[0,0,0],[1,1,1]]},{unexpected:1}]) {
    assert.equal((await call('bb_edit',{revision:'1',curves:[{...tip,...bad}]})).isError,true)
  }
  function requireAll(schema){
    if(schema.properties){
      schema.required=Object.keys(schema.properties)
      Object.values(schema.properties).forEach(requireAll)
    }
    if(schema.items) requireAll(schema.items)
    schema.anyOf?.forEach(requireAll)
  }
  requireAll(strict)
  const padded={revision:'1',project:null,newProject:null,format:null,uvSize:null,groups:null,cubes:null,curves:null,texture:null,preview:false,modify:[{
    name:null,uuid:'cube',from:null,to:null,origin:null,rotation:null,inflate:null,texture:null,uv:null,
    faces:{north:{rotation:0,texture:null,uv:null},east:null,south:null,west:null,up:null,down:null}}]}
  assert.ok(ajv.validate(strict,padded))
  assert.equal((await call('bb_edit',padded)).isError,false)
  assert.deepEqual(requests.at(-1).args,{project:'test-project',revision:'1',preview:false,modify:[{uuid:'cube',faces:{north:{rotation:0}}}]})
  for(const args of [{...padded,revision:null},{...padded,modify:[{name:'a',unknown:null}]},{...padded,modify:[{name:'a',from:[1,null,3]}]}]){
    assert.ok((await call('bb_edit',args)).isError)
  }
  assert.equal((await call('bb_call',{name:'bounds',args:{data:null},revision:'1'})).isError,false)
  assert.deepEqual(requests.at(-1).args.args,{data:null})
  assert.ok((await call('bb_edit',{groups:[]})).isError)
  assert.ok((await call('bb_export',{path:'../outside.bbmodel'})).isError)
  const args={path:'test.bbmodel'}
  const out=await call('bb_export',args)
  assert.doesNotMatch(out.content[0].text,/fixture/)
  assert.equal(JSON.parse(fs.readFileSync(join(root,args.path))).name,'fixture')
  await invalid('bb_export',args,/文件已存在.*test\.bbmodel/)
})
