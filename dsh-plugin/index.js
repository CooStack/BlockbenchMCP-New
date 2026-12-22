import { readFileSync, realpathSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { inside } from '../core/assets.js'
import { createAgent, initialTools, instructions } from '../core/agent.js'
import { projectRoute } from './projects.js'
import { writesPath } from './script-writes.js'

const output = {
  schema: { type: 'array', items: { type: 'object', additionalProperties: true } },
  render: (_args, blocks) => blocks,
}

const isModel = path => typeof path === 'string' && /\.bbmodel$/i.test(path)
const isScript = path => /\.(py|[cm]?[jt]s|ps1|sh)$/i.test(path)

function writesModel(code) {
  return typeof code === 'string' && /\.bbmodel\b/i.test(code) && writesPath(code, isModel)
}

function patchWritesModel(patch) {
  for (const part of patch.split(/^\*\*\* (?:Add File|Update File): /m).slice(1)) {
    const [file, ...lines] = part.split(/\r?\n/)
    const moved = lines.find(s => s.startsWith('*** Move to: '))?.slice('*** Move to: '.length)
    if (isModel(file.trim()) || isModel(moved?.trim())) return true
    if (isScript(moved ?? file) && writesModel(lines.filter(s => s.startsWith('+')).map(s => s.slice(1)).join('\n'))) return true
  }
  return false
}

function runsModelScript(command, workdir, workspace) {
  const scripts=command.matchAll(/(?:^|[\s;&|])(?:python(?:3(?:\.\d+)?)?|py|node|pwsh|bash)(?:\.exe)?\s+(?:-[\w.]+\s+)*["']?([^"'\r\n;&|]+?\.(?:py|[cm]?js|ps1|sh))(?=["'\s;&|]|$)/gi)
  for (const [,script] of scripts) {
    try {
      const root=realpathSync(workspace())
      const path=inside(root,realpathSync(inside(root,resolve(root,workdir || '.',script))))
      const stat=statSync(path)
      if (stat.isFile() && stat.size<=1024*1024 && writesModel(readFileSync(path,'utf8'))) return true
    } catch { continue }
  }
  return false
}

function guardModelWrite({ name, arguments: args }, workspace) {
  if (!args) return
  const file = name==='write' || name==='edit' ? args.file_path : undefined
  const patch = name==='apply_patch' ? args.input : undefined
  const command = ['pwsh','bash','terminal_write'].includes(name) ? args.command ?? args.text : undefined
  if (isModel(file) || (typeof patch === 'string' && patchWritesModel(patch)) ||
      (isScript(file) && writesModel(args.content ?? args.new_string)) || writesModel(command) ||
      (typeof command==='string' && workspace && runsModelScript(command,args.workdir,workspace))) {
    return '.bbmodel 直接写入已拦截。用 bb_edit、bb_motion 或 bb_call 编辑工程，bb_export 保存。'
  }
}

export function bindAgentTools(agentContext, manager, attachments, owner) {
  const registry = agentContext.get('tools')
  const registrations = new Map()
  const unguard = registry.guard(exec => guardModelWrite(exec, manager.workspace))
  let closed = false
  function close() {
    if (closed) return
    closed = true
    unguard()
    for (const { dispose } of registrations.values()) dispose()
    registrations.clear()
  }
  function sync() {
    if (closed) return
    const tools = new Map(manager.tools().map(tool => [tool.name, tool]))
    for (const [name, current] of registrations) {
      if (!tools.has(name)) {
        current.dispose()
        registrations.delete(name)
      }
    }
    for (const [name, tool] of tools) {
      const signature = JSON.stringify(tool)
      const current = registrations.get(name)
      if (current?.signature === signature) continue
      current?.dispose()
      const dispose = registry.register({
        name,
        description: tool.description,
        guidance: name==='bb_create' ? {order:'MCP_SERVERS',text:instructions} : undefined,
        parameters: tool.inputSchema,
        output,
        async execute(args, exec) {
          if (closed || (owner && exec?.agent !== owner)) throw Error('Blockbench 会话已失效，请刷新工具列表')
          exec?.signal?.throwIfAborted()
          const result = await manager.call(name, args)
          if (result.isError) throw Error(result.content.map(item => item.text).join('\n'))
          return Promise.all(result.content.map(async item => {
            if (item.type === 'text') return item
            if (item.type !== 'image') throw Error(`${name} 返回 ${item.type}，仅支持 text 和 image`)
            try {
              const attachment = await attachments.saveImage({
                data: Buffer.from(item.data, 'base64'), mediaType: item.mimeType,
              })
              return { type: 'image', attachment }
            } catch (error) {
              if (!result.content.some(block => block.type === 'text' && block.text)) throw error
              return { type: 'text', text: `操作已完成，但图片附件保存失败：${error.message}。请保留上述回执，不要重复写入；可用 bb_render 重新取图。` }
            }
          }))
        },
        isConcurrencySafe: () => false,
      })
      registrations.set(name, { dispose, signature })
    }
  }
  try { sync() } catch (error) { close(); throw error }
  return { sync, close }
}

export const inject = ['agents', 'attachments', 'tools', 'workingDirectory']

export function apply(ctx) {
  ctx.inject(['connection'], web => {
    web.connection.fetch.register(projectRoute)
  })
  const active = new Map()
  function attach(agent) {
    if (active.has(agent) || ctx.workingDirectory.host(agent.session)) return
    const dispose = agent.ctx.effect(() => {
      let manager, workspace
      const lazy = {
        workspace: () => ctx.workingDirectory.host(agent.session) ? undefined : ctx.workingDirectory.get(agent.session),
        tools: () => manager?.tools() ?? initialTools(),
        call(name, args) {
          if (ctx.workingDirectory.host(agent.session)) throw Error('Blockbench 需要本地工作区')
          const next = ctx.workingDirectory.get(agent.session)
          if (workspace !== next) {
            manager?.close()
            manager = undefined
            workspace = next
            bindings.sync()
          }
          manager ??= createAgent(`dsh:${agent.id}`, workspace, bindings.sync)
          return manager.call(name, args)
        },
      }
      const bindings = bindAgentTools(agent.ctx, lazy, ctx.attachments, agent)
      return () => {
        active.delete(agent)
        bindings.close()
        return manager?.close()
      }
    })
    active.set(agent, dispose)
  }
  ctx.effect(() => () => Promise.all([...active.values()].map(dispose => dispose())))
  ctx.on('agent/created', ({ agent }) => { attach(agent) })
  ctx.on('agent/disposed', ({ agent }) => { active.get(agent)?.() })
  for (const agent of ctx.agents.list()) attach(agent)
}
