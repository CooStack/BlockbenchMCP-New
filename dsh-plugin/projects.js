import { randomUUID } from 'node:crypto'
import { send } from '../core/transport.js'

function failure(code) {
  return { ok: false, error: { code, message: code, details: {} } }
}

async function request(op, args = {}) {
  const result = await send({ owner: 'dsh:sidebar', id: randomUUID(), op, args })
  if (result.error || !Array.isArray(result.projects)) return null
  const projects = result.projects.map(({ uuid, name, format, count, revision }) => ({ uuid, name, format, count, revision }))
  return { projects, current: result.current ?? null, hidden: Boolean(result.hidden) }
}

const endpoint = 'blockbench-mcp'
export const projectRoute = {
  path: `/api/${endpoint}`, methods: ['POST'], requestBody: 'buffered',
  async fetch(req) {
    if (req.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') return new Response(null, { status: 415 })
    const body = await req.json().catch(() => null)
    if (body?.type !== 'client-request' || body.method !== endpoint || typeof body.rpcId !== 'string') return new Response(null, { status: 400 })
    const result = await projectRpc(body.payload?.method, body.payload, req.signal)
    return Response.json({ type: 'server-response', rpcId: body.rpcId, result })
  },
}

export async function projectRpc(method, payload, signal) {
  if (!['list','focus','preview'].includes(method)) return failure('invalid')
  const project = payload?.project
  if (method !== 'list' && (typeof project !== 'string' || !project)) return failure('invalid')
  try {
    signal.throwIfAborted()
    if (method === 'preview') {
      const result = await send({ owner: 'dsh:sidebar', id: randomUUID(), op: 'preview', args: { project } })
      return result.project === project && result.image ? { ok: true, value: result.image } : failure('previewFailed')
    }
    const snapshot = await request('list')
    if (!snapshot) return failure('unavailable')
    if (method === 'list') return { ok: true, value: snapshot }
    if (!snapshot.projects.some(item => item.uuid === project)) return failure('closed')
    signal.throwIfAborted()
    const value = await request('focus', { project })
    return value?.current === project ? { ok: true, value } : failure('focusFailed')
  } catch {
    return failure('unavailable')
  }
}
