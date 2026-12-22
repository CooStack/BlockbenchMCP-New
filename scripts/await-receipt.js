import { setTimeout as delay } from 'node:timers/promises'

// 排队只表示已接收。后续只查原请求，不重复提交，也不用上一条操作的版本继续。
export async function awaitReceipt(call, name, args, {timeoutMs = 120000, intervalMs = 500} = {}) {
  let result = await call(name, args)
  const deadline = Date.now() + timeoutMs
  while (result.structuredContent?.queued) {
    const {id} = result.structuredContent
    if (!id) throw Error(`${name} 排队回执缺少 id`)
    const remaining = deadline - Date.now()
    if (remaining <= 0) throw Error(`${name} 仍在排队，请查询 bb_status id=${id}，勿重复提交`)
    await delay(Math.min(intervalMs,remaining))
    result = await call('bb_status', {id})
  }
  return result
}
