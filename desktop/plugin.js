import { createRouter } from './router.js'
import { version } from '../package.json'
import { edit } from './model.js'
import { motion } from './motion.js'
import { render } from './render.js'
import { installFirstPerson } from './first-person-view.js'
import { installRigView } from './rig-view.js'
import { installConstraints } from './constraints.js'
import { installPatterns } from './pattern.js'
import { installRigAnimation } from './rig-animation.js'
import { audit } from './audit.js'
import { catalog, call, profileStore } from './native.js'
import { host, endpointFile, MAX_BYTES, stateDir } from '../core/protocol.js'

let server
let stopWatching
let releaseWindow
let removeFirstPerson
let removeRigView, removeConstraints, removeRigAnimation, removePatterns
let removeSaveListener
const clients = new Set()
BBPlugin.register('blockbench_new', {
  title: 'Blockbench-new', author: 'Blockbench MCP-NEW', version,
  variant: 'desktop', min_version: '5.2.0', icon: 'view_in_ar',
  description: '本机多智能体建模、离屏动画拼图与重面检查。',
  onload() {
    removeFirstPerson = installFirstPerson()
    if (typeof Blockbench.on === 'function' && typeof Property !== 'undefined') {
      removeConstraints = installConstraints()
      removePatterns = installPatterns()
      removeRigAnimation = installRigAnimation()
      removeRigView = installRigView()
    }
    const fs = requireNativeModule('fs')
    const net = requireNativeModule('net')
    const {env} = requireNativeModule('process')
    const dir = stateDir(env)
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 })
    let route
    const self = Plugins.all.find(p=>p.id==='blockbench_new' && p.source==='file')
    let pending=0
    if (self?.path) {
      let timer
      const reload=()=>{
        if (pending || clients.size || globalThis.Undo?.current_save || Project?.locked) {
          timer=setTimeout(reload,300)
          return
        }
        try {
          const code=fs.readFileSync(self.path,'utf8')
          if (!code.includes('BBPlugin.register("blockbench_new"') || !code.trimEnd().endsWith('})();')) throw Error('构建文件不完整')
          new Function(code)
          self.reload()
        } catch(e) { Blockbench.showQuickMessage(`Blockbench-new 重载失败：${e.message}`) }
      }
      const changed=()=>{clearTimeout(timer);timer=setTimeout(reload,400)}
      fs.watchFile(self.path,{interval:600,persistent:false},changed)
      stopWatching=()=>{clearTimeout(timer);fs.unwatchFile(self.path,changed)}
    }
    const token = crypto.randomUUID() + crypto.randomUUID()
    server = net.createServer(socket => {
      clients.add(socket)
      socket.on('close', () => clients.delete(socket))
      socket.on('error', () => socket.destroy())
      socket.setTimeout(30000, () => socket.destroy())
      socket.setEncoding('utf8')
      let buffer = ''
      socket.on('data', async chunk => {
        buffer += chunk
        if (socket.bytesRead > MAX_BYTES) return socket.destroy()
        if (!buffer.includes('\n')) return
        socket.pause()
        pending++
        try {
          const message = JSON.parse(buffer)
          if (message.token !== token) return socket.destroy()
          const result = await route(message.request)
          const response = JSON.stringify(result)
          if (new TextEncoder().encode(response).length > MAX_BYTES) throw Error(`${message.request.op} 响应超过 48 MiB`)
          socket.end(response)
        } catch (error) {
          socket.end(JSON.stringify({ error: true, text: error.message }))
        } finally { pending-- }
      })
    })
    const controller = new AbortController()
    const { signal } = controller
    const fail = error => {
      if (signal.aborted) return
      Blockbench.showQuickMessage(`Blockbench-new ${error.message}`)
      releaseWindow()
    }
    releaseWindow = () => controller.abort()
    server.on('error', fail)
    navigator.locks.request('blockbench_new', { signal }, () => {
      if (signal.aborted) return
      profileStore(fs,dir)
      route = createRouter({ fs, dir, debug:env.BLOCKBENCH_MCP_DEBUG==='1', onDispose:fn=>{removeSaveListener=fn}, handlers: { edit, motion, render, audit, catalog, call } })
      server.listen(0, host, () => {
        if (signal.aborted) return
        try {
          const path = `${dir}/${endpointFile}`
          fs.writeFileSync(`${path}.tmp`, JSON.stringify({port: server.address().port, token}), { mode: 0o600 })
          fs.renameSync(`${path}.tmp`, path)
        } catch (error) { fail(error) }
      })
      return new Promise(resolve => signal.addEventListener('abort', resolve, { once: true }))
    }).catch(fail)
  },
  onunload() {
    removeSaveListener?.()
    removeRigView?.()
    removeRigAnimation?.()
    removeConstraints?.()
    removePatterns?.()
    removeFirstPerson?.()
    stopWatching?.()
    releaseWindow?.()
    server?.close()
    for (const client of clients) client.destroy()
  }
})
