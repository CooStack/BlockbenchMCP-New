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
import { awaitReceipt } from '../scripts/await-receipt.js'
import { call as native } from '../desktop/native.js'
import {initialTools} from '../core/agent.js'
import {editSchema} from '../desktop/model.js'
import {motionSchema} from '../desktop/motion.js'
import {renderSchema} from '../desktop/render.js'

test('首轮内联参数覆盖完整校验表的嵌套字段、枚举和数组边界',()=>{
  const tools=initialTools()
  for(const [name,schema,keys] of [
    ['bb_edit',editSchema,['groups','cubes','modify','texture','curves']],
    ['bb_motion',motionSchema,['tracks']],
    ['bb_render',renderSchema,['visual']],
  ]) {
    const fields=tools.find(t=>t.name===name).inputSchema.properties
    for(const key of keys){
      const source=schema.properties[key],field=fields[key]
      const description=field.description+(key==='modify'?fields.cubes.description:'')
      const tokens=new Set(description.match(/[a-zA-Z_][a-zA-Z_0-9]*/g))
      function visit(s){
        for(const [k,v] of Object.entries(s.properties??{})){
          assert.ok(tokens.has(k),`${name}.${key} 缺少 ${k}`)
          visit(v)
        }
        for(const v of s.enum??[]) if(typeof v==='string') assert.ok(tokens.has(v),`${name}.${key} 缺少 ${v}`)
        for(const v of s.anyOf??[]) visit(v)
        if(s.items) visit(s.items)
      }
      visit(source)
      const published=field.anyOf?.[0]??field
      for(const k of ['type','minItems','maxItems']) assert.equal(published[k],source[k])
    }
  }
})

test('断线后实测脚本仅查询原请求：长代码、图片、工程状态与失败回执可恢复', async t => {
  const root = fs.mkdtempSync(join(os.tmpdir(),'bb-receipt-'))
  const env = {USERPROFILE:root, HOME:root, BLOCKBENCH_MCP_NO_AUTOSTART:'1'}
  const dir = stateDir(env)
  fs.mkdirSync(dir)
  const received = new Map()
  const longText = '完整结果'.repeat(1000)
  const image = fs.readFileSync('preview.png','base64')
  const server = net.createServer(socket=>{
    let data=''
    socket.setEncoding('utf8')
    socket.on('data',chunk=>{
      data+=chunk
      if(!data.endsWith('\n')) return
      const {request:{id,op}} = JSON.parse(data)
      received.set(id,(received.get(id)??0)+1)
      if(received.get(id)===1) return socket.end()
      const result = op==='create' ? {text:'已打开',opened:true,image,data:{name:'fixture',names:Array(400).fill('part')}} : op==='call' ? {text:longText,code:true} : {text:'失败详情',error:true}
      socket.end(JSON.stringify({...result,project:'test',revision:'1'}))
    })
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  fs.writeFileSync(join(dir,endpointFile),JSON.stringify({port:server.address().port,token:'fixture'}))
  let client
  t.after(async()=>{await client?.close();server.close()})
  async function connect(){
    client=new Client({name:'queue-test',version:'1'})
    await client.connect(new StdioClientTransport({command:process.execPath,args:['mcp.js','--root',root,'--owner','offline'],env}))
  }
  await connect()
  const calls=[]
  const call=(name,args)=>{calls.push(name);return client.callTool({name,arguments:args})}
  const run=(name,args)=>awaitReceipt(call,name,args,{intervalMs:100,timeoutMs:10000})
  const created=await run('bb_create',{name:'fixture'})
  assert.equal(created.structuredContent.open,true)
  assert.equal(created.structuredContent.preview,true)
  assert.equal(created.structuredContent.data.names.length,400)
  assert.equal(created.content[1].data,image)
  const code=await run('bb_call',{name:'third_person',args:{op:'code'}})
  assert.equal(code.content[0].text,`${longText}\n// project=test revision=1`)
  const failed=await run('bb_inspect',{})
  assert.equal(failed.isError,true)
  assert.match(failed.content[0].text,/失败详情/)
  assert.deepEqual(calls.filter(n=>n!=='bb_status'),['bb_create','bb_call','bb_inspect'])
  assert.deepEqual([...received.values()],[2,2,2])
  await client.close()
  await connect()
  const [createId,codeId]=received.keys()
  assert.deepEqual(await call('bb_status',{id:createId}),created)
  assert.deepEqual(await call('bb_status',{id:codeId}),code)
  assert.deepEqual([...received.values()],[2,2,2])
  // 仅在本测试创建的临时目录内模拟缓存损坏；版本和提交摘要仍可读取。
  const agents=join(dir,'agents')
  const owners=fs.readdirSync(agents)
  assert.equal(owners.length,1)
  fs.writeFileSync(join(agents,owners[0],'results.json'),'{')
  const fallback=await call('bb_status',{id:createId})
  assert.equal(fallback.structuredContent.open,true)
  assert.equal(fallback.structuredContent.preview,false)
  assert.match(fallback.content[0].text,/仅保留摘要.*bb_render\D+project=test revision=1/)
  assert.deepEqual([...received.values()],[2,2,2])
  const next=await run('bb_create',{name:'another'})
  assert.equal(next.content[1].data,image)
  assert.deepEqual([...received.values()],[2,2,2,2])
})

test('实测脚本等待超时给出原 id，不重放写入',async()=>{
  let calls=0
  const mock=async()=>{calls++;return {structuredContent:{queued:true,id:'pending-1'}}}
  await assert.rejects(awaitReceipt(mock,'bb_edit',{},{timeoutMs:0}),/bb_status id=pending-1/)
  assert.equal(calls,1)
})

test('stdio 首次直接编辑自动创建标签，拒绝越界路径和覆盖，导出只返回摘要', async t => {
  const root = fs.mkdtempSync(join(os.tmpdir(),'bbnew-'))
  const env = { USERPROFILE:root, HOME:root, BLOCKBENCH_MCP_NO_AUTOSTART:'1' }
  const dir = stateDir(env)
  fs.mkdirSync(dir)
  const requests=[]
  const server = net.createServer(socket=>{
    let data=''
    socket.on('data',async chunk=>{
      data+=chunk
      if (!data.endsWith('\n')) return
      const {token,request} = JSON.parse(data)
      requests.push(request)
      assert.equal(token,'fixture')
      if(request.op==='create')assert.equal(request.args.plan.cubes.length,2)
      else if (!['catalog','cem','load','list'].includes(request.op)) assert.equal(request.args.project,'test-project')
      const image=request.op==='create'?fs.readFileSync('preview.png','base64'):undefined
      if (request.op==='call' && request.args.name==='curve') {
        const result=await native(request.args,request.owner)
        return socket.end(JSON.stringify({...result,project:'test-project',revision:'1'}))
      }
      const code = ['first_person','third_person'].includes(request.args.name) && request.args.args?.op==='code'
      const bindSave=request.op==='export' && !request.args.codec
      socket.end(JSON.stringify({project:'test-project',revision:'1',text:code?'class Example {}':'成功',code,image,bindSave,file:'{"name":"fixture"}'}))
    })
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const client=new Client({name:'check',version:'1'})
  t.after(async()=>{await client.close();server.close()})
  fs.writeFileSync(join(dir,endpointFile),JSON.stringify({port:server.address().port,token:'fixture'}))
  await client.connect(new StdioClientTransport({command:process.execPath,args:['mcp.js','--root',root],env}))
  const call=(name,args)=>client.callTool({name,arguments:args})
  const initial=(await client.listTools()).tools
  assert.ok(!client.getServerCapabilities().tools.listChanged)
  const guidance=client.getInstructions()
  assert.match(guidance,/专用操作.*bb_catalog.*禁止逐盒.*strand.*generate.*pendulum/)
  assert.match(initial.find(t=>t.name==='bb_motion').description,/generate.*gait.*contact.*pendulum.*library.*compose/)
  assert.match(initial.find(t=>t.name==='bb_edit').description,/pattern.*csg.*strand.*surface.*paint_face.*uv/)
  assert.match(guidance,/灰模.*父子骨链.*轴心.*落点.*bb_call.*controller.*position.*自由摆动用 FK/)
  assert.match(guidance,/约束优先.*bb_catalog\(name="constraint"\).*bb_call.*复制轴只给驱动端打键.*bb_catalog\(name="rig"\).*IK.*bb_render\(rig:true\).*导出游戏 animations 时自动烘焙/)
  assert.equal(initial.find(t=>t.name==='bb_render').inputSchema.properties.rig.anyOf[0].type,'boolean')
  const renderFields=initial.find(t=>t.name==='bb_render').inputSchema.properties
  assert.equal(renderFields.armPose,undefined)
  assert.match(JSON.stringify(renderFields.thirdPerson),/根轨混合/)
  assert.match(initial.find(t=>t.name==='bb_motion').inputSchema.properties.tracks.description,/controller.*position/)
  assert.match(guidance,/bb_catalog\(name="third_person"\).*code.*玩家层/)
  assert.match(guidance,/bb_catalog\(name="curve"\)/)
  assert.match(guidance,/op:"fit" 只读试算/)
  assert.match(initial.find(t=>t.name==='bb_create').inputSchema.properties.plan.description,/curves/)
  const editFields=initial.find(t=>t.name==='bb_edit').inputSchema.properties
  assert.match(editFields.curves.description,/sphere/)
  assert.match(editFields.cubes.description,/name,from,to/)
  assert.match(editFields.modify.description,/uuid.*name/)
  assert.match(initial.find(t=>t.name==='bb_motion').inputSchema.properties.tracks.description,/keyframes/)
  const help=initial.find(t=>t.name==='bb_help')
  assert.deepEqual(help.inputSchema.properties.topic.enum,['edit','motion','render','audit','first_person','third_person'])
  for (const topic of help.inputSchema.properties.topic.enum) {
    const r=await call('bb_help',{topic})
    if(topic==='edit') assert.match(r.content[0].text,/bb_catalog\(name="curve"\)/)
    if(topic==='third_person') assert.match(r.content[0].text,/installThirdPerson\(modBus\)/)
    assert.equal(r.isError,false)
    assert.ok(r.content[0].text.length>40)
  }
  assert.equal(requests.length,0)
  assert.equal(initial.length,15)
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
  const rotation = {channel:'rotation',keyframes:[{time:0,value:0}]}
  const badTrack = (fields,expected) => invalid('bb_motion',{revision:'1',name:'bad',tracks:[{...rotation,bone:'base'},{...rotation,...fields}]},expected)
  await badTrack({controller:'grip'},/tracks\[1\].channel.*仅支持 position/)
  await badTrack({controller:'grip',bone:'arm'},/tracks\[1\].*二选一/)
  await badTrack({},/tracks\[1\].*二选一/)
  await badTrack({controller:5,channel:'position'},/tracks\[1\].controller.*字符串/)
  await invalid('bb_attach',{},/bb_attach\.project 必填/)
  assert.equal(requests.length,0)
  const draft=await call('bb_edit',{newProject:'fixture',format:'free',cubes:[{name:'base',from:[0,0,0],to:[1,1,1]},{name:'top',from:[0,1,0],to:[1,2,1]}]})
  assert.equal(requests[0].op,'create')
  assert.equal(requests[0].args.name,'fixture')
  assert.equal(draft.content[1].type,'image')
  assert.equal(draft.content[1].data,fs.readFileSync('preview.png','base64'))
  const receipt=await call('bb_status',{id:requests[0].id})
  assert.equal(receipt.content[0].text,`历史回执 ${requests[0].id}\n成功\nproject=test-project revision=1`)
  // 仅使用首轮定义构造的请求；绑定后不重新列工具，也不调用帮助或目录。
  const direct=[
    ['bb_edit',{revision:'1',cubes:[{name:'a',from:[0,0,0],to:[2,2,2],texture:'skin',faces:{
      north:{uv:[2,2,4,4]},east:{uv:[0,2,2,4],rotation:90},south:{uv:[6,2,8,4]},west:{uv:[4,2,6,4]},up:{uv:[2,0,4,2]},down:{uv:[4,0,6,2]}
    }}]}],
    ['bb_edit',{revision:'2',curves:[
      {name:'loft',mode:'loft',axis:'y',sections:[{center:[6,0,0],size:[4,4]},{center:[6,4,0],size:[2,2]}]},
      {name:'disc',mode:'disc',plane:'xz',center:[12,0],radius:2,sides:16,offset:0,depth:1}
    ],modify:[{name:'a',faces:{north:{texture:'red'}}}]}],
    ['bb_motion',{revision:'3',name:'wave',tracks:[
      {controller:'pole',channel:'position',keyframes:[{time:0,value:[0,0,0]},{time:0.4,value:[0,1,0]}]},
      {bone:'arm',channel:'rotation',keyframes:[{time:0,value:[0,0,0],interpolation:'bezier',handles:{outgoing:[0.25,0.1],incoming:[0.75,0.9]}},{time:0.4,value:[0,0,60],interpolation:'bezier'}]}
    ]}],
    ['bb_render',{animation_id:'animation.wave',times:[0.2],visual:{compare:'@rest',trail:{nodes:['arm'],range:[0,0.4],samples:25},onion:{step:0.05,count:2},focus:['arm'],labels:true}}],
  ]
  const firstRequest=requests.length
  for(const [name,args] of direct){
    const r=await call(name,args)
    assert.equal(r.isError,false,r.content[0].text)
    assert.deepEqual(requests.at(-1).args,{...args,project:'test-project'})
  }
  assert.deepEqual(requests.slice(firstRequest).map(r=>r.op),['edit','edit','motion','render'])
  assert.equal((await call('bb_attach',{project:'test-project'})).isError,false)
  const query={name:'curve',args:{op:'sample',mode:'helix',start:[0,0,0],end:[0,8,0],turns:1,radius:2}}
  const sample=await call('bb_call',query)
  assert.equal(sample.content.length,1)
  assert.match(sample.content[0].text,/采样点.*下一页 page=1\n\[2,0,0\]/)
  assert.doesNotMatch(sample.content[0].text,/"points":/)
  assert.equal(sample.structuredContent.revision,'1')
  const raw=await call('bb_call',{...query,raw:true})
  assert.deepEqual(sample.structuredContent.data,JSON.parse(raw.content[0].text.split('\n')[0]))
  assert.equal(raw.structuredContent.data,undefined)
  const tools=(await client.listTools()).tools
  assert.deepEqual(tools,initial,'绑定前后的工具定义应保持一致')
  await invalid('bb_load',{path:'missing.bbmodel'},/path 找不到工程文件.*missing\.bbmodel/)
  await invalid('bb_render',{path:'missing-dir/preview.png'},/path 输出目录不存在.*missing-dir/)
  const samples={bb_list:{},bb_create:{name:'fixture',plan:{cubes:[{name:'a',from:[0,0,0],to:[1,1,1]},{name:'b',from:[0,2,0],to:[1,3,1]}]}},
    bb_cem:{query:'wolf'},bb_attach:{project:'test-project'},bb_inspect:{},bb_audit:{},bb_render:{},bb_catalog:{search:'bounds'},bb_help:{topic:'edit'},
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
  assert.deepEqual(requests.find(request=>request.op==='cem').args,{query:'wolf'})
  assert.deepEqual(requests.find(request=>request.op==='load').args,{
    source:fs.realpathSync(join(root,'roundtrip.bbmodel')),content:'{"name":"fixture"}'
  })
  const strict=structuredClone(tools.find(t=>t.name==='bb_edit').inputSchema)
  fs.copyFileSync('preview.png',join(root,'front.png'))
  const ref=await call('bb_call',{name:'reference',args:{path:'front.png',op:'inspect',rows:[0]}})
  assert.equal(ref.isError,false,ref.content[0].text)
  assert.deepEqual(requests.at(-1).args.args,{op:'inspect',rows:[0],image:fs.readFileSync('preview.png','base64')})
  await invalid('bb_call',{name:'reference',args:{path:'front.png',image:'other'}},/不同时传/)
  const visual={focus:['blade'],labels:true,onion:{count:1,step:0.1},trail:{nodes:['blade'],samples:12},compare:'@rest'}
  const beforeInvalid=requests.length
  await invalid('bb_render',{animation_id:'spin',visual:{...visual,trail:{nodes:['blade'],samples:129}}},/visual.trail.samples.*128/)
  await invalid('bb_edit',{revision:'1',curves:[{name:'bad',mode:'loft',sections:[{center:[0,0,0],size:[1,2,3]},{center:[0,1,0],size:[1,1]}]}]},/sections\[0\].size.*2/)
  assert.equal(requests.length,beforeInvalid)
  assert.equal((await call('bb_render',{animation_id:'spin',visual})).isError,false)
  assert.deepEqual(requests.at(-1).args.visual,visual)
  const loft={name:'body',mode:'loft',axis:'y',sections:[{center:[0,0,0],size:[2,2]},{center:[0,4,0],size:[1,1]}]}
  assert.equal((await call('bb_edit',{revision:'1',curves:[loft]})).isError,false)
  assert.deepEqual(requests.at(-1).args.curves,[loft])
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
  assert.equal(requests.at(-1).op,'saved')
  assert.deepEqual(requests.at(-1).args,{project:'test-project',exportId:requests.at(-2).id,path:join(fs.realpathSync(root),args.path)})
  await invalid('bb_export',args,/文件已存在.*test\.bbmodel/)
  assert.equal(requests.at(-1).op,'export')
  const java = {path:'MappedItemRenderer.java',codec:'first_person_java'}
  await invalid('bb_export',{...java,path:'wrong.java'},/MappedItemRenderer/)
  await invalid('bb_export',{...java,path:'../MappedItemRenderer.java'},/工作区/)
  assert.equal((await call('bb_export',java)).isError,false)
  await invalid('bb_export',java,/文件已存在/)
  assert.equal((await call('bb_call',{name:'first_person',args:{op:'show'}})).isError,false)
  const generated=await call('bb_call',{name:'first_person',args:{op:'code'}})
  assert.equal(generated.content[0].text,'class Example {}\n// project=test-project revision=1')
  const third={...java,codec:'third_person_java'}
  await invalid('bb_export',{...third,path:'wrong.java'},/third_person_java.*MappedItemRenderer/)
  await invalid('bb_export',third,/文件已存在/)
  fs.mkdirSync(join(root,'client'))
  assert.equal((await call('bb_export',{...third,path:'client/MappedItemRenderer.java'})).isError,false)
  assert.equal((await call('bb_call',{name:'third_person',args:{op:'code'}})).content[0].text,generated.content[0].text)
  assert.equal((await call('bb_render',{firstPerson:true})).isError,false)
  assert.equal(requests.at(-1).args.firstPerson,true)
  assert.equal((await call('bb_render',{thirdPerson:true})).isError,false)
  assert.equal(requests.at(-1).args.thirdPerson,true)
  for (const hand of ['main','off','both']) {
    assert.equal((await call('bb_render',{firstPerson:true,thirdPerson:true,hand,mainArm:'left'})).isError,false)
    assert.equal(requests.at(-1).args.hand,hand)
    assert.equal(requests.at(-1).args.mainArm,'left')
  }
  await invalid('bb_render',{firstPerson:true,hand:'left'},/hand.*main.*off.*both/)
  await invalid('bb_render',{thirdPerson:true,mainArm:'off'},/mainArm.*right.*left/)
  assert.equal((await call('bb_render',{rig:true})).isError,false)
  assert.equal(requests.at(-1).args.rig,true)
})
