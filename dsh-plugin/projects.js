import { randomUUID } from 'node:crypto'
import { send } from '../core/transport.js'
import { gifCap } from '../core/gif-cap.js'

function failure(code) {
  return { ok: false, error: { code, message: code, details: {} } }
}

async function request(op, args = {}, transport = send) {
  const result = await transport({ owner: 'dsh:sidebar', id: randomUUID(), op, args })
  if (result.error || !Array.isArray(result.projects)) return null
  const projects = result.projects.map(projectSummary)
  return { projects, current: result.current ?? null, hidden: Boolean(result.hidden) }
}

export function projectSummary({ uuid, name, format, count, revision, firstPerson }) {
  return { uuid, name, format, count, revision, ...(firstPerson === true ? { firstPerson: true } : {}) }
}

export function previewArguments(project, firstPerson, thirdPerson) {
  if (firstPerson === true && thirdPerson === true) return null
  if (firstPerson === true) return { project, firstPerson: true }
  return thirdPerson === true ? { project, thirdPerson: true } : { project }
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

export async function projectRpc(method, payload, signal, transport = send) {
  if (method==='gifCap') {
    try {
      signal.throwIfAborted()
      return {ok:true,value:gifCap(process.env,payload.value)}
    } catch { return failure('capFailed') }
  }
  if (!['list','focus','preview'].includes(method)) return failure('invalid')
  const project = payload?.project
  if (method !== 'list' && (typeof project !== 'string' || !project)) return failure('invalid')
  try {
    signal.throwIfAborted()
    if (method === 'preview') {
      const args = previewArguments(project, payload.firstPerson, payload.thirdPerson)
      if (!args) return failure('invalid')
      const result = await transport({ owner: 'dsh:sidebar', id: randomUUID(), op: 'preview', args })
      return result.project === project && result.image ? { ok: true, value: result.image } : failure('previewFailed')
    }
    const snapshot = await request('list', {}, transport)
    if (!snapshot) return failure('unavailable')
    if (method === 'list') return { ok: true, value: snapshot }
    if (!snapshot.projects.some(item => item.uuid === project)) return failure('closed')
    signal.throwIfAborted()
    const value = await request('focus', { project }, transport)
    return value?.current === project ? { ok: true, value } : failure('focusFailed')
  } catch {
    return failure('unavailable')
  }
}
