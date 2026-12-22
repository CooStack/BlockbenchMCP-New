import { createRequire } from 'node:module'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import test from 'node:test'
import * as plugin from '../index.js'
import guardCases from './guard-cases.json' with { type: 'json' }

const installation = process.env.DSH_INSTALL_DIR
test('DSH 共享 API 将侧栏请求分发给插件且仅允许所有者访问', {
  skip: !installation || (installation.includes('app.asar') && !process.versions.electron),
}, async () => {
  const load = createRequire(join(installation, 'package.json'))
  const { Context } = load('@deepseek-ai/cordis')
  const connection = load('@deepseek-ai/dsh-client-connection')
  const ctx = new Context()
  const service = ctx.plugin(connection)
  await service
  ctx.provide('agents', { list: () => [] })
  ctx.provide('workingDirectory', {})
  ctx.provide('tools', {})
  ctx.provide('attachments', { imageLimits: { maxMessageImageBytes: 1024 } })
  const host = ctx.plugin(plugin)
  await host
  const api = ctx.connection.createSharedFetchHandler('/api')
  const call = peer => api.fetch(new Request('http://localhost/api/blockbench-mcp', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ type: 'client-request', rpcId: 'test', method: 'blockbench-mcp', payload: { method: 'focus' } }),
  }), peer)
  assert.equal((await call({ principal: { kind: 'guest' } })).status, 403)
  assert.equal((await (await call(ctx.connection.browserPeer)).json()).result.error.code, 'invalid')
  await host.dispose()
  assert.equal((await call(ctx.connection.browserPeer)).status, 404)
  await service.dispose()
})

test('DSH native scopes isolate dynamically added tools', {
  skip: !installation || (installation.includes('app.asar') && !process.versions.electron),
}, async () => {
  const load = createRequire(join(installation, 'package.json'))
  const { Context } = load('@deepseek-ai/cordis')
  const { createScope } = load('@deepseek-ai/dsh-scope')
  const { ToolsService, assertSupportedJsonSchema } = load('@deepseek-ai/dsh-tools')
  const { NativeToolRegistry } = load('@deepseek-ai/dsh-tool-registry-native')
  const ctx = new Context()
  const guidance=[]
  ctx.provide('systemPrompt', { tools() {}, getSectionOrder(key) { assert.equal(key,'MCP_SERVERS'); return 3100 }, section(item) { guidance.push(item); return () => {} } })
  const fiber = ctx.plugin(ToolsService)
  await fiber
  const root = ctx.tools.setRoot(new NativeToolRegistry())
  const a = {}, b = {}
  const one = createScope(ctx, a), two = createScope(ctx, b)
  const defs = [{ name: 'bb_list', description: 'Read', inputSchema: { type: 'object', properties: {} } }]
  const manager = { tools: () => defs, call: async () => ({ content: [{ type: 'text', text: 'ok' }] }) }
  const first = plugin.bindAgentTools(one.ctx, manager, {}, a)
  const second = plugin.bindAgentTools(two.ctx, manager, {}, b)
  const list = ctx.tools.get('bb_list', a)
  assertSupportedJsonSchema(list.output.schema)
  defs.push({ ...defs[0], name: 'bb_edit' })
  first.sync()
  assert.deepEqual(ctx.tools.getAll(a).map(t => t.name), ['bb_list', 'bb_edit'])
  assert.deepEqual(ctx.tools.getAll(b).map(t => t.name), ['bb_list'])
  assert.equal(ctx.tools.get('bb_list', a), list)
  await assert.rejects(list.execute({}, { agent: b }), /会话已失效/)
  assert.equal((await list.execute({}, { agent: a }))[0].text, 'ok')
  first.close()
  second.close()
  assert.equal(ctx.tools.getAll(a).length, 0)
  Object.assign(a, { id: 'dsh-existing', ctx: one.ctx, session: {} })
  Object.assign(b, { id: 'dsh-new', ctx: two.ctx, session: {} })
  ctx.provide('agents', { list: () => [a] })
  ctx.provide('workingDirectory', { get: () => process.cwd(), host: () => undefined })
  ctx.provide('attachments', {})
  const host = ctx.plugin(plugin)
  await host
  assert.ok(ctx.tools.get('bb_create', a))
  const help = ctx.tools.get('bb_help', a)
  for (const topic of ['edit','motion','render','audit','first_person','third_person']) {
    const result = await help.execute({topic}, {agent:a})
    assert.ok(result[0].text.length > 40)
    assert.equal(ctx.tools.get('bb_help', a), help)
  }
  assert.ok(ctx.tools.get('bb_edit', a))
  assert.match(guidance[0].text({scope:a}),/bb_edit/)
  assert.match(ctx.tools.checkGuards({name:'write',arguments:{file_path:'x.bbmodel'},agent:a}).reason,/bb_edit/)
  const check = command => ctx.tools.checkGuards({name:'pwsh',arguments:{command},agent:a})
  for (const command of guardCases.allow) assert.ok(!check(command)?.reason,command)
  for (const command of guardCases.deny) assert.match(check(command).reason,/bb_edit/,command)
  assert.equal(ctx.tools.get('bb_create', b), undefined)
  await ctx.serial('agent/created', { agent: b })
  assert.ok(ctx.tools.get('bb_create', b))
  await host.dispose()
  assert.equal(ctx.tools.getAll(a).length, 0)
  assert.equal(ctx.tools.getAll(b).length, 0)
  await one.dispose()
  await two.dispose()
  root()
  await fiber.dispose()
})
