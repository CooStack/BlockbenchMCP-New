import test from 'node:test';
import assert from 'node:assert/strict';
import Ajv from 'ajv';
import { motion, motionHelp, motionSchema } from '../desktop/motion.js';

function installWorld({ format = 'free', groups = [{ name: 'head', uuid: 'head-1', constructor: { animator: class {} } }], failAt = -1 } = {}) {
  const state = { animations: [], undo: 0, finish: 0, cancel: 0, preview: 0 };
  const createAnimator = () => {
    const animator = { position: [], rotation: [], scale: [], addKeyframe(input) {
      if (state.animations.flatMap((animation) => animation.animators['head-1']?.rotation ?? []).length === failAt) throw new Error('simulated write failure');
      const frame = { ...input, data_points: [{ x: 0, y: 0, z: 0 }], get(axis) { return frame.data_points[0][axis]; }, set(axis, value) { frame.data_points[0][axis] = value; } };
      animator[input.channel].push(frame);
      return frame;
    } };
    return animator;
  };
  class MockAnimation {
    static all = state.animations;
    static selected = null;
    constructor(options) { Object.assign(this, options); this.uuid = `animation-${state.animations.length + 1}`; this.animators = {}; }
    add() { state.animations.push(this); }
    remove() { state.animations.splice(state.animations.indexOf(this), 1); }
    getBoneAnimator(group) { return this.animators[group.uuid] ??= createAnimator(); }
    select() { MockAnimation.selected = this; }
    calculateSnappingFromKeyframes() { return 20; }
  }
  globalThis.Project = {};
  globalThis.Format = { animation_mode: true, id: format };
  globalThis.Group = { all: groups };
  globalThis.Animation = MockAnimation;
  globalThis.Animator = { preview() { state.preview++; } };
  globalThis.Undo = {
    initEdit() { state.undo++; },
    finishEdit() { state.finish++; },
    cancelEdit(revert) { state.cancel += revert ? 1 : 0; },
  };
  return state;
}

const simpleTrack = [{ bone: 'head', channel: 'rotation', keyframes: [{ time: 0, value: [0, 0, 0] }, { time: 1, value: [0, 20, 0] }] }];

test('creates a native animation with batch keyframes and informative result', () => {
  const state = installWorld();
  const result = motion({ name: 'turn', length: 1, loop: 'once', tracks: simpleTrack });
  assert.match(result.text, /已创建动画 animation\.turn/);
  assert.equal(state.animations.length, 1);
  assert.equal(state.animations[0].animators['head-1'].rotation.length, 2);
  assert.deepEqual(state.animations[0].animators['head-1'].rotation[1].data_points[0], { x: 0, y: 20, z: 0 });
  assert.equal(state.finish, 1);
  assert.equal(state.preview, 0);
  assert.equal(Animation.selected, null);
});

test('rejects missing bones, ambiguous names and unsorted frames before mutation', () => {
  const state = installWorld({ groups: [{ name: 'head', uuid: '1', constructor: { animator: class {} } }, { name: 'head', uuid: '2', constructor: { animator: class {} } }] });
  assert.throws(() => motion({ name: 'x', tracks: simpleTrack }), /骨骼“head”重名，用 UUID：1、2/);
  assert.equal(state.animations.length, 0);
  assert.throws(() => motion({ name: 'x', tracks: [{ ...simpleTrack[0], bone: 'absent' }] }), /找不到骨骼/);
  assert.throws(() => motion({ name: 'x', tracks: [{ ...simpleTrack[0], bone: '1', keyframes: [...simpleTrack[0].keyframes].reverse() }] }), /head\.rotation\.keyframes\[1\]\.time=0.*至少大/);
});

test('rejects unsafe GeckoLib interpolation before mutation', () => {
  const state = installWorld({ format: 'geckolib_model' });
  assert.throws(() => motion({ name: 'x', tracks: [{ ...simpleTrack[0], keyframes: [{ time: 0, value: 0, interpolation: 'bezier' }] }] }), /GeckoLib 不支持 interpolation “bezier”/);
  assert.throws(() => motion({ name: 'x', tracks: [{ ...simpleTrack[0], easing: 'not-real' }] }), /easing “not-real” 无效.*linear/);
  assert.equal(state.animations.length, 0);
});

test('warns on seam mismatch but accepts a full revolution', () => {
  const state = installWorld();
  assert.match(motion({ name: 'x', loop: 'loop', tracks: simpleTrack }).text, /head\.rotation 首尾 rotation 不一致/);
  const tracks = [{ bone: 'head', channel: 'rotation', keyframes: [{ time: 0, value: 0 }, { time: 1, value: [0,360,0] }] }];
  assert.doesNotMatch(motion({ name: 'cycle', loop: 'loop', tracks }).text, /接缝/);
  assert.equal(state.animations.length, 2);
});

test('rolls back a failed partial batch and reports the original failure', () => {
  const state = installWorld({ failAt: 1 });
  assert.throws(() => motion({ name: 'broken', tracks: simpleTrack }), /simulated write failure/);
  assert.equal(state.animations.length, 0);
  assert.equal(state.cancel, 1);
});

test('distinguishes exact key replacement from nearby timestamps', () => {
  installWorld();
  motion({ name: 'existing', tracks: simpleTrack });
  const selected = Animation.all[0];
  assert.throws(() => motion({ animation_id: selected.uuid, tracks: simpleTrack }), /已有.*关键帧/);
  assert.throws(() => motion({ animation_id: selected.uuid, replace: true, tracks: [{ ...simpleTrack[0], keyframes: [{time: 0.0005, value: 5}] }] }), /0\.0005s.*已有关键帧 0s.*0\.001 秒/);
  assert.equal(selected.animators['head-1'].rotation.length, 2);
  motion({ animation_id: selected.uuid, replace: true, tracks: [{ ...simpleTrack[0], keyframes: [{time: 0, value: 5}] }] });
  const keys = selected.animators['head-1'].rotation;
  assert.equal(keys.length, 2);
  assert.equal(keys[0].get('x'), 5);
  assert.equal(keys[1].get('y'), 20);
  assert.equal(selected.length, 1);
});

test('writes normalized Bezier handles with time and per-axis value deltas', () => {
  const state = installWorld();
  const tracks = structuredClone(simpleTrack);
  tracks[0].interpolation = 'bezier';
  tracks[0].keyframes[0].handles = { outgoing: [0.1, 0.25], incoming: [0.75, 0.5] };
  tracks[0].keyframes[1].time = 2;
  motion({ name: 'curve', tracks });
  const [first, last] = state.animations[0].animators['head-1'].rotation;
  assert.deepEqual(first.bezier_right_time, [0.2, 0.2, 0.2]);
  assert.deepEqual(first.bezier_right_value, [0, 5, 0]);
  assert.equal(last.bezier_left_value[1], -10);
  assert.equal(last.bezier_left_time[1], -0.5);
});

test('preserves GeckoLib end key easing and rejects duplicate track aliases', () => {
  const state = installWorld({ format: 'geckolib_model' });
  const tracks = structuredClone(simpleTrack);
  tracks[0].keyframes[1].easing = 'easeOutSine';
  motion({ name: 'gecko', tracks });
  assert.equal(state.animations[0].animators['head-1'].rotation[1].easing, 'easeOutSine');
  assert.throws(() => motion({ name: 'bad', tracks: [...tracks, {...tracks[0], bone: 'head-1'}] }), /重复/);
  assert.equal(state.undo, 1);
});

test('publishes focused schema and Chinese motion guidance', () => {
  const example = JSON.parse(motionHelp.split('\n')[1].split('：')[1]);
  assert.equal(example.revision, '1');
  delete example.revision;
  const validate = new Ajv().compile(motionSchema);
  assert.equal(validate(example), true, JSON.stringify(validate.errors));
  installWorld();
  assert.doesNotThrow(() => motion(example));
  assert.deepEqual(motionSchema.required, ['tracks']);
  assert.equal(motionSchema.properties.project, undefined);
  assert.match(motionHelp, /GeckoLib/);
  assert.match(motionHelp, /handles 放在起点键/);
  assert.match(motionHelp, /outgoing 和 incoming.*该键与下一键均设 bezier/);
  assert.match(motionHelp, /省略 length 时取原时长与本次末键时间的较大值/);
  assert.match(motionHelp, /"revision":"1"/);
  assert.match(motionSchema.properties.length.description, /原时长与本次末键时间的较大值/);
  assert.match(motionSchema.properties.length.description, /不可短于/);
});
