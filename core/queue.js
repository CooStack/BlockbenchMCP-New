import { execFile, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { basename, isAbsolute, join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { promisify } from 'node:util';

let launching;
let lastLaunch = 0;

function startBlockbench() {
  if (process.env.BLOCKBENCH_MCP_NO_AUTOSTART === '1') return 'BLOCKBENCH_MCP_NO_AUTOSTART=1，需手动启动 Blockbench';
  if (launching && Date.now() - lastLaunch < 15000) return launching;
  lastLaunch = Date.now();
  launching = launchIfStopped();
  return launching;
}

async function launchIfStopped() {
  const candidates = [
    process.env.BLOCKBENCH_EXECUTABLE,
    ...(process.platform === 'win32' ? [process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'Programs'), process.env.ProgramFiles]
      .filter(Boolean).map(root => join(root, 'Blockbench', 'Blockbench.exe')) : []),
    process.platform === 'darwin' && '/Applications/Blockbench.app/Contents/MacOS/Blockbench',
    process.platform === 'linux' && 'blockbench',
  ];
  const executable = candidates.find(path => path && (path === 'blockbench' || (isAbsolute(path) && existsSync(path))));
  if (!executable) return '未找到 Blockbench，设置 BLOCKBENCH_EXECUTABLE 为可执行文件的绝对路径';
  const name = basename(executable);
  const windows = process.platform === 'win32';
  const command = windows ? 'tasklist.exe' : 'pgrep';
  const args = windows ? ['/FI', `IMAGENAME eq ${name}`, '/FO', 'CSV', '/NH'] : ['-ix', name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')];
  try {
    const { stdout } = await promisify(execFile)(command, args, { windowsHide: true, timeout: 3000 });
    if (!windows || stdout.trimStart().startsWith('"')) return 'Blockbench 已运行，检查 Blockbench-new 插件是否启用';
  } catch (error) {
    if (windows || error.code !== 1) return `查询进程失败，已跳过自动启动：${error.message}`;
  }
  return new Promise(resolve => {
    const child = spawn(executable, [], { detached: true, stdio: 'ignore', windowsHide: true });
    child.once('error', error => resolve(`启动 Blockbench 失败：${error.message}`));
    child.once('spawn', () => resolve(null));
    child.unref();
  }).catch(error => `启动 Blockbench 失败：${error.message}`);
}

function summary(result) {
  const value = { text: result.text.slice(0, 2048) };
  for (const key of ['error', 'partial', 'closed', 'project', 'revision', 'file']) {
    if (['boolean', 'number', 'string'].includes(typeof result[key]) && String(result[key]).length <= 4096) value[key] = result[key];
  }
  return value;
}

export function createQueue({ owner, send, dir, onResult, launch = startBlockbench }) {
  if (!owner || typeof owner !== 'string' || typeof send !== 'function' || !isAbsolute(dir)) throw new TypeError('队列参数：owner 为非空字符串，send 为函数，dir 为绝对路径');
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const file = join(dir, 'queue.json');
  const state = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { owner, pending: [], completed: [] };
  if (state.owner !== owner || !Array.isArray(state.pending) || !Array.isArray(state.completed) || state.pending.some(e => e.request.owner !== owner)) {
    throw new Error(`队列格式错误或 owner 不匹配：${file}`);
  }
  let closed = false, running = false, connected = false, attempt = 0, timer, reason = '';

  function persist() {
    const temporary = `${file}.${process.pid}.tmp`;
    writeFileSync(temporary, JSON.stringify(state), { mode: 0o600, flush: true });
    renameSync(temporary, file);
  }

  function status(id) {
    if (state.pending.some(e => e.request.id === id)) {
      const info = reason ? `，正在重连：${reason}` : '';
      return { text: `已排队${info}\nbb_status id=${id}`, queued: true, id };
    }
    return state.completed.find(e => e.id === id)?.result ?? null;
  }

  async function deliver(request) {
    let timeout;
    try {
      const result = await Promise.race([send(request), new Promise((_, reject) => {
        timeout = setTimeout(() => reject(new Error('插件响应超时（30 秒）')), 30000);
      })]);
      if (typeof result?.text !== 'string') throw Error('回执缺少字符串字段 text');
      connected = true;
      attempt = 0;
      reason = '';
      return result;
    } finally {
      clearTimeout(timeout);
    }
  }

  async function contact(request) {
    try {
      return await deliver(request);
    } catch (error) {
      if (closed) return;
      attempt++;
      if (attempt !== 1) return;
      reason = error.message;
      if (connected || !['ENOENT', 'ECONNREFUSED'].includes(error.code)) return;
      const failure = await launch();
      reason = `${failure || '正在启动 Blockbench'}。${error.message}`;
      if (failure) return;
      for (const ms of [500, 1000, 2000, 4000]) {
        await delay(ms);
        if (closed) return;
        try { return await deliver(request); }
        catch (retryError) { reason = `检查 Blockbench-new 的启用状态和权限：${retryError.message}`; }
      }
    }
  }

  function schedule(ms) {
    if (closed || running || timer || !state.pending.length) return;
    timer = setTimeout(() => {
      timer = undefined;
      drain().catch(error => { reason = `处理回执失败：${error.message}`; });
    }, ms);
    timer.unref();
  }

  async function drain(foreground = false) {
    running = true;
    const entry = state.pending[0];
    const { request } = entry;
    try {
      const result = entry.result ?? await contact(request);
      if (closed || !result) return status(request.id);
      if (!foreground && onResult) {
        entry.result = result;
        persist();
        await onResult(request, result);
        if (closed) return;
      }
      const completed = state.completed;
      state.completed = [...completed.slice(-127), { id: request.id, result: summary(result) }];
      while (Buffer.byteLength(JSON.stringify(state.completed)) > 512 * 1024) state.completed.shift();
      state.pending.shift();
      try { persist(); } catch (error) {
        state.completed = completed;
        state.pending.unshift({ request, result });
        throw error;
      }
      return result;
    } finally {
      running = false;
      schedule(attempt || state.pending[0]?.result ? Math.min(15000, 500 * 2 ** Math.min(attempt, 5)) : 0);
    }
  }

  schedule(0);
  return {
    async submit(request) {
      if (closed) throw new Error('队列已关闭');
      if (request?.owner !== owner) throw new TypeError('请求 owner 与队列不匹配');
      if (typeof request.id !== 'string' || !request.id || !request.op) throw new TypeError('请求需包含非空字符串 id 和操作名 op');
      const known = status(request.id);
      if (known) return known;
      state.pending.push({ request: structuredClone(request) });
      try { persist(); } catch (error) { state.pending.pop(); throw error; }
      if (running || timer || state.pending.length > 1) return status(request.id);
      return drain(true);
    },
    status,
    close() { closed = true; clearTimeout(timer); },
  };
}
