import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmdirSync, unlinkSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { createQueue } from '../core/queue.js';

const uuid = () => crypto.randomUUID();

function cleanup(dir) {
  assert.ok(dir.startsWith(join(tmpdir(), 'bbmcp-queue-')));
  const paths = readdirSync(dir).map(name => join(dir, name));
  if (paths.length) {
    assert.deepEqual(paths, [join(dir, 'queue.json')]);
    unlinkSync(paths[0]);
  }
  rmdirSync(dir);
}

async function until(predicate, timeoutMs = 3000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const result = predicate();
    if (result) return result;
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  throw new Error('等待队列操作超时');
}

test('立即返回已送达结果并以 owner/id 去重', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'bbmcp-queue-'));
  let sends = 0;
  const queue = createQueue({ owner: 'agent-a', dir, send: async () => { sends += 1; return { text: '已创建' }; } });
  const request = { owner: 'agent-a', id: uuid(), op: 'create_project', args: { name: 'demo' } };
  try {
    assert.deepEqual(await queue.submit(request), { text: '已创建' });
    assert.deepEqual(await queue.submit(request), { text: '已创建' });
    assert.equal(queue.status(request.id).text, '已创建');
    assert.equal(sends, 1);
  } finally {
    queue.close();
    cleanup(dir);
  }
});

test('断线先持久入队，重连后后台送达并调用 onResult', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'bbmcp-queue-'));
  const previous = process.env.BLOCKBENCH_MCP_NO_AUTOSTART;
  process.env.BLOCKBENCH_MCP_NO_AUTOSTART = '1';
  let connected = false;
  let sent = 0;
  let notification;
  const queue = createQueue({
    owner: 'agent-b',
    dir,
    send: async (request) => {
      if (!connected) throw new Error('socket closed');
      sent += 1;
      return { text: '已完成', project: request.args.project };
    },
    onResult: async (request, result) => { notification = { request, result }; },
  });
  const request = { owner: 'agent-b', id: uuid(), op: 'add_cube', args: { project: 'p1' } };
  try {
    const queued = await queue.submit(request);
    assert.equal(queued.queued, true);
    assert.equal(queued.id, request.id);
    assert.equal(queued.text, `已排队，正在重连：socket closed\nbb_status id=${request.id}`);
    assert.equal(queue.status(request.id).queued, true);
    connected = true;
    await until(() => notification);
    assert.equal(notification.request.id, request.id);
    assert.equal(notification.result.project, 'p1');
    assert.equal(queue.status(request.id).text, '已完成');
    assert.equal(sent, 1);
    await queue.submit(request);
    assert.equal(sent, 1);
  } finally {
    queue.close();
    if (previous === undefined) delete process.env.BLOCKBENCH_MCP_NO_AUTOSTART;
    else process.env.BLOCKBENCH_MCP_NO_AUTOSTART = previous;
    cleanup(dir);
  }
});

test('不同 owner 的专属目录不串队列，且可从磁盘恢复待办', async () => {
  const dirA = mkdtempSync(join(tmpdir(), 'bbmcp-queue-a-'));
  const dirB = mkdtempSync(join(tmpdir(), 'bbmcp-queue-b-'));
  const previous = process.env.BLOCKBENCH_MCP_NO_AUTOSTART;
  process.env.BLOCKBENCH_MCP_NO_AUTOSTART = '1';
  const request = { owner: 'agent-a', id: uuid(), op: 'inspect', args: {} };
  let first = createQueue({ owner: 'agent-a', dir: dirA, send: async () => { throw new Error('offline'); } });
  try {
    assert.equal((await first.submit(request)).queued, true);
    first.close();
    first = createQueue({ owner: 'agent-a', dir: dirA, send: async () => ({ text: '恢复结果' }) });
    const isolated = createQueue({ owner: 'agent-b', dir: dirB, send: async () => ({ text: 'other owner' }) });
    try {
      await until(() => first.status(request.id)?.text === '恢复结果');
      assert.equal(isolated.status(request.id), null);
      assert.equal(first.status(request.id).text, '恢复结果');
    } finally {
      isolated.close();
    }
  } finally {
    first.close();
    if (previous === undefined) delete process.env.BLOCKBENCH_MCP_NO_AUTOSTART;
    else process.env.BLOCKBENCH_MCP_NO_AUTOSTART = previous;
    cleanup(dirA);
    cleanup(dirB);
  }
});

test('插件超时或已有连接中断时只重连，不再启动第二个窗口', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'bbmcp-queue-'));
  const owner = 'reconnect';
  let failure = new Error('桌面插件响应超时'), starts = 0;
  const queue = createQueue({ owner, dir, launch: () => { starts++; return 'unexpected'; }, send: async () => {
    if (failure) throw failure;
    return { text: 'online' };
  } });
  const submit = () => queue.submit({ owner, id: uuid(), op: 'list' });
  try {
    const pending = await submit();
    assert.ok(pending.queued);
    assert.match(pending.text, /超时/);
    assert.equal(starts, 0);
    failure = null;
    await until(() => !queue.status(pending.id).queued);
    failure = Object.assign(new Error('offline'), { code: 'ECONNREFUSED' });
    assert.ok((await submit()).queued);
    assert.equal(starts, 0);
  } finally { queue.close(); cleanup(dir); }
});

test('首次连接被拒但进程已在运行时跳过启动', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'bbmcp-queue-'));
  const owner = 'running';
  const previous = process.env;
  process.env = { ...previous, BLOCKBENCH_EXECUTABLE: process.execPath, BLOCKBENCH_MCP_NO_AUTOSTART: '0' };
  const queue = createQueue({ owner, dir, send: async () => { throw Object.assign(Error('offline'), { code: 'ECONNREFUSED' }); } });
  try {
    const result = await queue.submit({ owner, id: uuid(), op: 'list' });
    assert.ok(result.queued);
    assert.match(result.text, /已运行/);
  } finally { process.env = previous; queue.close(); cleanup(dir); }
});

test('首次启动等待插件就绪，成功后只保留摘要', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'bbmcp-queue-'));
  let ready = false;
  const owner = 'agent-c';
  const request = { owner, id: uuid(), op: 'load', args: { content: 'model_data' } };
  const queue = createQueue({ owner, dir, launch: () => { ready = true; }, send: async () => {
    if (!ready) throw Object.assign(Error('offline'), { code: 'ENOENT' });
    return { text: 'ok', image: 'image_data' };
  } });
  try {
    const response = queue.submit(request);
    assert.ok((await queue.submit(request)).queued);
    assert.equal((await response).image, 'image_data');
    assert.doesNotMatch(readFileSync(join(dir, 'queue.json'), 'utf8'), /model_data|image_data/);
  } finally { queue.close(); cleanup(dir); }
});
