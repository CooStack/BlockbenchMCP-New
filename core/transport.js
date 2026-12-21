import { connect } from 'node:net'
import { readFileSync } from 'node:fs'
import { host, endpointFile, MAX_BYTES, stateDir } from './protocol.js'

export async function send(request) {
  const { port, token } = JSON.parse(readFileSync(`${stateDir(process.env)}/${endpointFile}`, 'utf8'))
  if (!Number.isInteger(port) || !token) throw Error(`${endpointFile} 需要整数 port 和非空 token，重新加载 Blockbench-new 可刷新配置`)
  const packet = JSON.stringify({ token, request }) + '\n'
  if (Buffer.byteLength(packet) > MAX_BYTES) return { error: true, text: '请求超过 48 MiB，分批提交' }
  return new Promise((resolve, reject) => {
    const socket = connect({ host, port }, () => socket.write(packet))
    let data = ''
    socket.setEncoding('utf8')
    socket.setTimeout(14500, () => socket.destroy(Error('桌面插件响应超时（14.5 秒）')))
    socket.on('error', reject)
    socket.on('data', chunk => {
      if (socket.bytesRead > MAX_BYTES) return socket.destroy(Error('桌面插件响应超过 48 MiB'))
      data += chunk
    })
    socket.on('end', () => {
      try {
        const result = JSON.parse(data)
        if (typeof result?.text !== 'string') throw Error('桌面插件响应缺少字符串字段 text')
        resolve(result)
      } catch (error) { reject(error) }
    })
  })
}
