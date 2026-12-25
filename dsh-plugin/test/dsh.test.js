import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply, bindAgentTools } from '../index.js'
import { projectRpc } from '../projects.js'
import { initialTools, instructions } from '../../core/agent.js'
import guardCases from './guard-cases.json' with { type: 'json' }

function createContext() {
  const tools = new Map()

  return {
    tools,
    context: {
      get(key) { return this[key] },
      tools: {
        guard(fn) {
          this.check = fn
          return () => { delete this.check }
        },
        register(definition) {
          assert.equal(tools.has(definition.name), false)
          tools.set(definition.name, definition)
          return () => tools.delete(definition.name)
        },
      },
    },
  }
}

test('侧栏注册共享 API 的精确 POST 路由，校验请求并返回对应回执', async () => {
  let route
  const fetch = { register(value) { route = value } }
  apply({ inject(keys, setup) { setup({ connection: { fetch } }) }, agents: { list: () => [] }, effect() {}, on() {} })
  assert.equal(route.path, '/api/blockbench-mcp')
  assert.deepEqual(route.methods, ['POST'])
  const call = body => route.fetch(new Request(`http://localhost${route.path}`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
  }))
  assert.equal((await call({})).status, 400)
  for (const method of ['focus', 'preview', 'edit']) {
    const response = await call({ type: 'client-request', rpcId: 'test', method: 'blockbench-mcp', payload: { method } })
    const body = await response.json()
    assert.equal(body.type, 'server-response')
    assert.equal(body.rpcId, 'test')
    assert.equal(body.result.error.code, 'invalid')
  }
})

test('模型、第一人称和第三人称沿用同一预览接口，每次只传一个有效视角标记', async () => {
  const calls = []
  const transport = async request => {
    calls.push(request)
    if (request.op === 'preview') return { project: request.args.project, image: 'png-data' }
    return { projects: [], current: null }
  }
  const signal = new AbortController().signal
  const project = 'model-1'
  const preview = flags => projectRpc('preview', { project, ...flags }, signal, transport)
  for (const flags of [{}, { thirdPerson: true }, { firstPerson: true, thirdPerson: false }, { firstPerson: false, thirdPerson: false }]) {
    assert.deepEqual(await preview(flags), { ok: true, value: 'png-data' })
  }
  assert.equal((await preview({ firstPerson: true, thirdPerson: true })).error.code, 'invalid')
  assert.deepEqual(calls.map(item => item.args), [
    { project }, { project, thirdPerson: true }, { project, firstPerson: true }, { project },
  ])
  assert.ok(calls.every(item => item.op === 'preview' && item.owner === 'dsh:sidebar'))
})

test('第三人称预览拒绝已切走的工程回图和空图', async () => {
  const payload = { project: 'current', thirdPerson: true }
  for (const response of [{ project: 'previous', image: 'old' }, { project: 'current' }]) {
    const result = await projectRpc('preview', payload, new AbortController().signal, async () => response)
    assert.equal(result.error.code, 'previewFailed')
  }
})

test('工程列表只保留 true 的映射臂能力标记', async () => {
  const transport = async () => ({
    projects: [
      { uuid: 'mapped', name: 'Mapped', format: 'geckolib_model', count: 2, revision: '1', firstPerson: true },
      { uuid: 'plain', name: 'Plain', format: 'free', count: 1, revision: '2', firstPerson: false },
    ],
    current: 'mapped',
  })
  const result = await projectRpc('list', {}, new AbortController().signal, transport)
  assert.deepEqual(result.value.projects, [
    { uuid: 'mapped', name: 'Mapped', format: 'geckolib_model', count: 2, revision: '1', firstPerson: true },
    { uuid: 'plain', name: 'Plain', format: 'free', count: 1, revision: '2' },
  ])
})

test('新会话直接展示建模工具，引导和写入限制随作用域释放', t => {
  const {context,tools}=createContext()
  const root=mkdtempSync(join(tmpdir(),'bb-guard-'))
  const script=join(root,'build.py')
  writeFileSync(script,`print('build docs')`,{flag:'wx'})
  t.after(()=>{unlinkSync(script);rmdirSync(root)})
  const bindings=bindAgentTools(context,{tools:initialTools,workspace:()=>root},{})
  assert.equal(tools.get('bb_create').guidance.text,instructions)
  assert.match(instructions,/可动实体.*轴心.*约束优先.*constraint.*bb_call.*复制轴.*IK.*controller.*position.*bb_render\(rig:true\)/)
  assert.ok(tools.has('bb_edit') && tools.has('bb_motion') && tools.has('bb_call'))
  const check=(name,args)=>context.tools.check({name,arguments:args})
  assert.match(check('edit',{file_path:'existing.BBMODEL'}),/bb_edit/)
  assert.match(check('apply_patch',{input:'*** Begin Patch\n*** Add File: a.bbmodel\n+{}\n*** End Patch'}),/bb_edit/)
  assert.match(check('write',{file_path:'make.py',content:`Path('draft.bbmodel').write_text(data)`}),/bb_edit/)
  assert.match(check('pwsh',{command:`Set-Content -Path 'output.bbmodel' -Value $data`}),/bb_edit/)
  assert.equal(check('pwsh',{command:'python build.py'}),undefined)
  writeFileSync(script,`with open('result.bbmodel', 'w') as out: pass`)
  assert.match(check('pwsh',{command:'python build.py'}),/bb_edit/)
  assert.match(check('bash',{command:`python3 "./build.py" --test`}),/bb_edit/)
  assert.equal(check('pwsh',{command:'Get-Item a.bbmodel'}),undefined)
  for (const command of guardCases.allow) assert.equal(check('pwsh',{command}), undefined, command)
  for (const command of guardCases.deny) assert.match(check('pwsh',{command}), /bb_edit/, command)
  const model = 'input.bbmodel'
  assert.equal(check('apply_patch',{input:guardCases.patch}),undefined)
  assert.match(check('apply_patch',{input:guardCases.patch.replace('report.txt',model)}),/bb_edit/)
  assert.match(check('apply_patch',{input:`*** Begin Patch\n*** Update File: src.js\n*** Move to: ${model}\n*** End Patch`}),/bb_edit/)
  assert.equal(check('bb_export',{path:'draft.bbmodel'}),undefined)
  bindings.close()
  assert.equal(context.tools.check,undefined)
})

test('DSH 首轮注册完整工具表，关闭未发起调用的会话也释放注册与写入保护', async () => {
  const {context,tools}=createContext()
  const agent={ctx:context,session:{},id:'binding-lifecycle'}
  const handlers=new Map()
  context.effect=setup=>setup()
  let dispose
  apply({
    inject(){}, agents:{list:()=>[agent]}, workingDirectory:{host:()=>false},
    effect(setup){dispose=setup()}, on(event,fn){handlers.set(event,fn)},
  })
  for(const def of initialTools()) assert.deepEqual(tools.get(def.name).parameters,def.inputSchema)
  handlers.get('agent/disposed')({agent})
  assert.equal(tools.size,0)
  assert.equal(context.tools.check,undefined)
  handlers.get('agent/created')({agent})
  assert.equal(tools.size,initialTools().length)
  await dispose()
  assert.equal(tools.size,0)
})

test('each agent receives only its manager tools and its own calls', async () => {
  const first = createContext()
  const second = createContext()
  const calls = []
  const firstManager = {
    tools: () => [{ name: 'bb_project_info', description: 'Read project A', inputSchema: { type: 'object' } }],
    async call(name, args) {
      calls.push(['first', name, args])
      return { content: [{ type: 'text', text: 'Project A' }], structuredContent:{data:{name:'A'}} }
    },
  }
  const secondManager = {
    tools: () => [{ name: 'bb_project_info', description: 'Read project B', inputSchema: { type: 'object' } }],
    async call(name, args) {
      calls.push(['second', name, args])
      return { content: [{ type: 'text', text: 'Project B' }] }
    },
  }
  const attachments = { saveImage: async () => ({ attachmentId: 'image-1' }) }
  const firstBindings = bindAgentTools(first.context, firstManager, attachments)
  const secondBindings = bindAgentTools(second.context, secondManager, attachments)

  const result = await first.tools.get('bb_project_info').execute({ project: 'A' })
  assert.deepEqual(result,[{type:'text',text:'Project A'}])
  assert.deepEqual(calls, [['first', 'bb_project_info', { project: 'A' }]])
  assert.equal(second.tools.has('bb_project_info'), true)

  firstBindings.close()
  assert.equal(first.tools.size, 0)
  assert.equal(second.tools.size, 1)
  secondBindings.close()
})

test('tool changes replace only changed schemas and remove unavailable tools', () => {
  const scoped = createContext()
  let currentTools = [
    { name: 'bb_create_project', description: 'Create project', inputSchema: { type: 'object', properties: { format: { type: 'string' } } } },
    { name: 'bb_project_info', description: 'Read project', inputSchema: { type: 'object' } },
  ]
  const manager = { tools: () => currentTools, call: async () => ({ content: [] }) }
  const bindings = bindAgentTools(scoped.context, manager, { saveImage: async () => ({}) })
  const unchanged = scoped.tools.get('bb_create_project')

  currentTools = [
    { name: 'bb_create_project', description: 'Create project', inputSchema: { type: 'object', properties: { format: { type: 'string' }, name: { type: 'string' } } } },
  ]
  bindings.sync()

  assert.notEqual(scoped.tools.get('bb_create_project'), unchanged)
  assert.equal(scoped.tools.has('bb_project_info'), false)
  bindings.close()
})

test('image results become durable DSH image blocks', async () => {
  const scoped = createContext()
  let saved
  const manager = {
    tools: () => [{ name: 'bb_capture', description: 'Capture a view', inputSchema: { type: 'object' } }],
    async call() {
      return { content: [{ type: 'image', data: Buffer.from('png').toString('base64'), mimeType: 'image/png' }] }
    },
  }
  const attachments = {
    async saveImage(input) {
      saved = input
      return { attachmentId: 'capture-1', mediaType: input.mediaType, bytes: input.data.length, width: 1, height: 1 }
    },
  }
  const bindings = bindAgentTools(scoped.context, manager, attachments)
  const tool = scoped.tools.get('bb_capture')
  const result = await tool.execute({})

  assert.equal(saved.mediaType, 'image/png')
  assert.equal(saved.data.toString(), 'png')
  assert.deepEqual(result[0], {
    type: 'image',
    attachment: { attachmentId: 'capture-1', mediaType: 'image/png', bytes: 3, width: 1, height: 1 },
  })
  assert.deepEqual(tool.output.render({}, result), result)
  bindings.close()
})

test('图片保存失败保留成功回执和其他图片，不重新写入', async () => {
  const scoped = createContext()
  const text = {type:'text',text:'已更新动画\nproject=p revision=7'}
  const image = {type:'image', data:'AA==', mimeType:'image/png'}
  let calls=0, saves=0
  const manager = {
    tools:()=>[{name:'bb_motion',inputSchema:{type:'object'}}],
    async call(){calls++; return {content:[text,image,image]}},
  }
  const bindings=bindAgentTools(scoped.context,manager,{
    async saveImage(){if (++saves===1) throw Error('磁盘不足'); return {attachmentId:'ok'}},
  })
  const [receipt,warning,other]=await scoped.tools.get('bb_motion').execute({})
  assert.deepEqual(receipt,text)
  assert.match(warning.text,/磁盘不足.*不要重复写入.*bb_render/)
  assert.equal(other.attachment.attachmentId,'ok')
  assert.equal(calls,1)
  bindings.close()
})
