const channels = ['position', 'rotation', 'scale'];
const interpolations = ['linear', 'catmullrom', 'bezier', 'step'];
const easings = ['linear', ...['Sine', 'Quad', 'Cubic'].flatMap(shape => ['easeIn', 'easeOut', 'easeInOut'].map(prefix => prefix + shape))];
const curves = { interpolation: { type: 'string', enum: interpolations, description: 'linear、catmullrom、bezier、step。' }, easing: { type: 'string', enum: easings, description: '仅 GeckoLib，作用于到达该键的段。' } };
const pair = { type: 'array', items: { type: 'number' }, minItems: 2, maxItems: 2 };
const loops = ['once', 'loop', 'hold'];

export const motionSchema = {
  type: 'object', additionalProperties: false,
  properties: {
    animation_id: { type: 'string', minLength: 1, description: '已有动画的 UUID 或唯一名称。' },
    name: { type: 'string', minLength: 1, description: '新动画名称，自动加 animation. 前缀。与 animation_id 二选一。' },
    length: { type: 'number', minimum: 0, maximum: 10000, description: '秒，省略时取原时长与本次末键时间的较大值。显式值不可短于该值。' },
    loop: { type: 'string', enum: loops },
    replace: { type: 'boolean', description: 'true 时替换同骨骼、通道和时间的单值键。' },
    tracks: {
      type: 'array', minItems: 1,
      items: {
        type: 'object', additionalProperties: false, required: ['bone', 'channel', 'keyframes'],
        properties: {
          bone: { type: 'string', minLength: 1, description: '骨骼组名或 UUID。' },
          channel: { type: 'string', enum: channels }, ...curves,
          keyframes: {
            type: 'array', minItems: 1,
            items: {
              type: 'object', additionalProperties: false, required: ['time', 'value'],
              properties: {
              time: { type: 'number', minimum: 0, maximum: 10000, description: '时间（秒），0–10000，严格递增且间隔至少 0.001 秒。' },
                value: { anyOf: [{ type: 'number' }, { type: 'array', items: { type: 'number' }, minItems: 3, maxItems: 3 }], description: '标量或 [x,y,z]，rotation 单位为度。' },
                ...curves,
                handles: {
                  type: 'object', additionalProperties: false, required: ['outgoing', 'incoming'],
                  description: 'Bezier 控制点 [时间比例,值比例]，两项有限数，时间比例 0–1。两键均设 bezier。',
                  properties: { outgoing: pair, incoming: pair }
                }
              }
            }
          }
        }
      }
    }
  },
  required: ['tracks']
};

export const motionHelp = `tracks 按骨骼组名或 UUID 指定 position、rotation、scale。关键帧时间为秒，按升序排列，间隔至少 0.001 秒。value 为标量或 XYZ，rotation 用度。interpolation 可选 linear、catmullrom、bezier、step。新建传 name，修改传 animation_id，二选一。
示例：{"revision":"1","name":"turn","length":1.2,"tracks":[{"bone":"head","channel":"rotation","interpolation":"linear","keyframes":[{"time":0,"value":0},{"time":0.25,"value":[0,25,0]},{"time":1.2,"value":0}]}]}
原生 Bezier 的 handles 放在起点键，包含 outgoing 和 incoming 控制点。该键与下一键均设 bezier。GeckoLib 用 linear 插值和终点键 easing，如 easeInOutSine。替换同一时间的单值键需 replace:true。省略 length 时取原时长与本次末键时间的较大值，显式值不可短于该值。循环检查首尾姿态，完整转圈可用 360°。`;

function resolve(items, id, kind) {
  const exact = items.find(item => item.uuid === id);
  if (exact) return exact;
  const matches = items.filter(item => item.name === id);
  if (!matches.length) throw new Error(`找不到${kind}“${id}”。`);
  if (matches.length > 1) throw new Error(`${kind}“${id}”重名，用 UUID：${matches.slice(0, 4).map(item => item.uuid).join('、')}。`);
  return matches[0];
}

const axes = ['x', 'y', 'z'];
function planTracks(args, animation, gecko) {
  if (!Array.isArray(args.tracks) || !args.tracks.length) throw new Error('tracks 至少需要 1 条轨道。');
  const seen = new Set();
  return args.tracks.map(track => {
    const group = resolve(Group.all, track.bone, '骨骼');
    const { channel, keyframes } = track;
    const label = `${group.name}.${channel}`;
    if (!channels.includes(channel)) throw new Error(`${label} 不支持通道“${channel}”，可选 ${channels.join('、')}。`);
    if (!Array.isArray(keyframes) || !keyframes.length) throw new Error(`${label}.keyframes 至少需要 1 个关键帧。`);
    const id = `${group.uuid}.${channel}`;
    if (seen.has(id)) throw new Error(`${label} 重复。`);
    seen.add(id);
    const old = animation?.animators[group.uuid]?.[channel] ?? [];
    const keys = keyframes.map(({ time, value, handles, ...options }, index) => {
      if (!Number.isFinite(time) || time < 0 || (index && time - keyframes[index - 1].time < 0.001)) throw new Error(`${label}.keyframes[${index}].time=${time}，需非负且比上一键至少大 0.001 秒。`);
      const xyz = Array.isArray(value) ? value : [value, value, value];
      if (xyz.length !== 3 || !xyz.every(Number.isFinite)) throw new Error(`${label} ${time}s 的 value 需为有限标量或 3 个有限 XYZ 数值。`);
      const matches = old.filter(key => Math.abs(key.time - time) < 0.001);
      const existing = matches[0];
      if (matches.length > 1) throw new Error(`${label} ${time}s 附近有 ${matches.length} 个关键帧，需先将它们错开至少 0.001 秒。`);
      if (existing && Math.abs(existing.time - time) > 1e-7) throw new Error(`${label} ${time}s 与已有关键帧 ${existing.time}s 间隔不足 0.001 秒。`);
      if (existing && !args.replace) throw new Error(`${label} 已有 ${time}s 关键帧，替换需设 replace:true。`);
      if (existing && (existing.data_points.length !== 1 || axes.some(axis => !Number.isFinite(Number(existing.get(axis)))))) throw new Error(`${label} ${time}s 含多值或表达式，replace 仅支持单值数值键。`);
      const interpolation = options.interpolation ?? track.interpolation ?? existing?.interpolation ?? 'linear';
      const easing = options.easing ?? track.easing;
      if (!interpolations.includes(interpolation)) throw new Error(`未知 interpolation “${interpolation}”，可选 ${interpolations.join('、')}。`);
      if (gecko && ['bezier', 'step'].includes(interpolation)) throw new Error(`GeckoLib 不支持 interpolation “${interpolation}”，改用 linear 和 easing。`);
      if (easing !== undefined && (!gecko || !easings.includes(easing) || interpolation !== 'linear')) throw new Error(`easing “${easing}” 无效，仅 GeckoLib 的 linear 插值支持 ${easings.join('、')}。`);
      if (handles) {
        const points = [handles.outgoing, handles.incoming];
        if (points.some(p => !Array.isArray(p) || p.length !== 2 || !p.every(Number.isFinite) || p[0] < 0 || p[0] > 1)) throw new Error(`${label} Bezier handles 需为 [时间比例,值比例]，两项有限数且时间比例在 0–1。`);
      }
      return { time, xyz, interpolation, easing, existing, handles };
    });
    keys.forEach((key, i) => {
      if (!key.handles) return;
      const next = keys[i + 1];
      if (key.interpolation !== 'bezier' || next?.interpolation !== 'bezier' || old.some(frame => frame.time > key.time && frame.time < next.time)) throw new Error(`${label} ${key.time}s 的 handles 应放在起点键，需同时传入相邻的终点键，两键均设 bezier。`);
      const { outgoing, incoming } = key.handles;
      const duration = next.time - key.time;
      const delta = next.xyz.map((v, j) => v - key.xyz[j]);
      key.right = delta.map(d => outgoing[1] * d);
      next.left = delta.map(d => (incoming[1] - 1) * d);
      if (![...key.right, ...next.left].every(Number.isFinite)) throw new Error(`${label} Bezier 控制柄数值溢出。`);
      key.rightTime = duration * outgoing[0];
      next.leftTime = duration * (incoming[0] - 1);
    });
    return { group, channel, keys, label };
  });
}

function writeTrack(animation, { group, channel, keys, label }, gecko) {
  const animator = animation.getBoneAnimator(group);
  if (!animator) throw new Error(`${label} 没有可用的骨骼动画器。`);
  const quaternion = Format.per_animator_rotation_interpolation ? animator.quaternion_interpolation : Format.quaternion_interpolation;
  if (channel === 'rotation' && quaternion && keys.some(key => ['bezier', 'catmullrom'].includes(key.interpolation))) throw new Error(`${label} 使用四元数旋转，${keys.find(key => ['bezier', 'catmullrom'].includes(key.interpolation)).interpolation} 插值无效。`);
  for (const key of keys) {
    const { time, interpolation, xyz, easing } = key;
    const frame = key.existing ?? animator.addKeyframe({ time, channel, interpolation, data_points: [{}] });
    if (!frame || !animator[channel].includes(frame)) throw new Error(`${label} ${time}s 关键帧未写入。`);
    frame.interpolation = interpolation;
    if (frame.uniform && new Set(xyz).size > 1) frame.uniform = false;
    axes.forEach((axis, index) => frame.set(axis, xyz[index]));
    if (gecko && (easing !== undefined || interpolation !== 'linear')) {
      frame.easing = easing;
      frame.easingArgs = undefined;
    }
    for (const side of ['left', 'right']) {
      if (!key[side]) continue;
      frame.bezier_linked = false;
      frame[`bezier_${side}_time`] = Array(3).fill(key[side + 'Time']);
      frame[`bezier_${side}_value`] = key[side];
    }
  }
  if (animation.loop !== 'loop') return;
  const ordered = [...animator[channel]].sort((a, b) => a.time - b.time);
  const start = ordered[0], end = ordered.at(-1);
  if ([start, end].some(key => key.data_points.length !== 1)) return `${label} 首尾含多值，需核对循环接缝`;
  for (const axis of axes) {
    const diff = Number(end.get(axis)) - Number(start.get(axis));
    if (!Number.isFinite(diff)) return `${label} 首尾含表达式，需核对循环接缝`;
    const gap = channel === 'rotation' ? diff - 360 * Math.round(diff / 360) : diff;
    if (Math.abs(gap) > 1e-6) return `${label} 首尾 ${channel} 不一致，循环可能跳变`;
  }
}

export function motion(args) {
  if (!globalThis.Project || !globalThis.Format?.animation_mode) throw new Error('当前工程格式不支持动画。');
  if (Boolean(args.name) === Boolean(args.animation_id)) throw new Error('name 与 animation_id 二选一：新建用 name，修改用 animation_id。');
  if (args.loop !== undefined && !loops.includes(args.loop)) throw new Error(`loop “${args.loop}” 无效，可选 ${loops.join('、')}。`);
  const creating = !args.animation_id;
  const name = creating ? args.name.trim().replace(/^(?!animation\.)/, 'animation.') : undefined;
  if (creating && (name === 'animation.' || Animation.all.some(item => item.name === name))) throw new Error(name === 'animation.' ? 'name 不能为空。' : `动画“${name}”已存在，修改请用 animation_id。`);
  let target = creating ? null : resolve(Animation.all, args.animation_id, '动画');
  const gecko = Format.id === 'geckolib_model';
  const tracks = planTracks(args, target, gecko);
  const latest = tracks.reduce((max, track) => Math.max(max, track.keys.at(-1).time), target?.length ?? 0);
  const length = args.length ?? latest;
  if (!Number.isFinite(length) || length < latest || length > 10000) throw new Error(`length=${length} 秒，可用范围 ${latest}–10000 秒（按原时长和末键时间计算）。`);
  if (Undo.current_save) throw new Error('编辑器有未完成的修改。');
  const animations = creating ? [] : [target];
  const warnings = [];
  const previous = target && { length: target.length, loop: target.loop, ids: Object.keys(target.animators) };
  Undo.initEdit({ animations });
  try {
    if (creating) {
      target = new Animation({ name, loop: args.loop ?? 'once', length });
      animations.push(target);
      target.add(false);
    }
    target.length = length;
    if (args.loop) target.loop = args.loop;
    for (const track of tracks) {
      const warning = writeTrack(target, track, gecko);
      if (warning) warnings.push(warning);
    }
    if (creating) target.calculateSnappingFromKeyframes?.();
    const fps = target.snapping;
    if (fps && tracks.some(track => track.keys.some(({ time }) => Math.abs(time * fps - Math.round(time * fps)) > 0.01))) warnings.push(`部分关键帧不在 ${fps} fps 网格，导出可能取整`);
    Undo.finishEdit(`动画 ${target.name}`, { animations });
  } catch (error) {
    try {
      Undo.cancelEdit(true);
      if (creating && Animation.all.includes(target)) target.remove(false);
      if (previous) {
        target.length = previous.length;
        target.loop = previous.loop;
        for (const id of Object.keys(target.animators)) if (!previous.ids.includes(id)) target.removeAnimator(id);
      }
    } catch (rollback) {
      throw new Error(`${error.message}，撤销失败：${rollback.message}`);
    }
    throw error;
  }
  const count = tracks.reduce((sum, track) => sum + track.keys.length, 0);
  return { text: `已${creating ? '创建' : '更新'}动画 ${target.name} ${target.uuid} · ${length}s ${target.loop} · ${tracks.length}轨 ${count}键${warnings.length ? '。' + warnings.slice(0, 4).join('。') : ''}` };
}
