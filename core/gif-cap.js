import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { join } from 'node:path'
import { stateDir } from './protocol.js'

const caps = [360,480,720,1080,1440]
export function gifCap(env=process.env, value) {
  const dir = stateDir(env)
  const file = join(dir,'gif-max-p')
  if (value !== undefined) {
    if (!caps.includes(value)) throw Error('无效的 GIF 分辨率上限')
    mkdirSync(dir,{recursive:true})
    const temp = `${file}.${randomUUID()}`
    writeFileSync(temp,String(value),{flag:'wx'})
    renameSync(temp,file)
  }
  try {
    const saved = Number(readFileSync(file,'utf8'))
    if (!caps.includes(saved)) throw Error('GIF 上限无效，请在 Blockbench MCP 页面重新选择')
    return saved
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    const fallback = Number(env.BB_GIF_MAX_P)
    return caps.includes(fallback) ? fallback : 720
  }
}
