import test from 'node:test';
import assert from 'node:assert/strict';
import Ajv from 'ajv';
import * as Three from 'three';
import { motion, motionHelp, motionSchema } from '../desktop/motion.js';
import { changeMapping, mappingKey } from '../desktop/first-person.js';

function installWorld({ format = 'free', groups = [{ name: 'head', uuid: 'head-1', constructor: { animator: class {} } }], controllers = [], failAt = -1 } = {}) {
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
  globalThis.NullObject = { all: controllers };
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
  assert.equal(result.firstPersonPreview, undefined);
});

test('已绑定工程按本次编辑的时间去重取样，单键修改只回看该键', () => {
  installWorld({ format: 'geckolib_model' });
  globalThis.THREE=Three;
  const root={uuid:'drive',name:'root',origin:[0,0,0]};
  Group.all[0].parent=root;
  Object.assign(Project,{format:Format,elements:[],groups:[...Group.all,root,{name:'item',uuid:'item-id',parent:root}]});
  Project[mappingKey] = { right:{bone:'head-1',grip:[0,0,0]} };
  const keys = [0, 0.1, 0.2, 0.7, 1].map(time => ({time, value:0}));
  const args = {name:'test',tracks:[{...simpleTrack[0],keyframes:keys},{...simpleTrack[0],channel:'position'}]};
  const { firstPersonPreview, text } = motion(args);
  assert.match(text,/仅回传第一人称.*driver/);
  assert.equal(firstPersonPreview.animation_id, Animation.all[0].uuid);
  assert.equal(firstPersonPreview.thirdPerson,undefined);
  assert.equal(firstPersonPreview.scanAim,true);
  assert.deepEqual(firstPersonPreview.times, [0,0.2,1]);
  changeMapping('driver',{driver:{root:'root',grip:'item',liftY:1,liftForward:2,pitch:-60,yaw:0,lateralReach:4,lateralOffset:0,sweep:1,cancelYaw:0,cancelRoll:0,backPitch:0.3,gripBackPitch:0.5}},true);
  const update = motion({animation_id: firstPersonPreview.animation_id, replace:true, tracks:[{...simpleTrack[0],keyframes:[keys[1]]}]});
  assert.equal(update.firstPersonPreview.thirdPerson,true);
  assert.deepEqual(update.firstPersonPreview.times, [0.1]);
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

test('IK 控制器位置轨道可按名写入并按 UUID 替换，与同名骨骼组独立', () => {
  const state = installWorld({ format: 'geckolib_model', controllers: [
    {name: 'head', uuid: 'ik-1', ik_target: 'hand'}, {name: 'pole', uuid: 'ik-2'}
  ] });
  const track = { controller: 'head', channel: 'position', keyframes: [{time: 0, value: 0}, {time: 1, value: [1, 0, -3]}] };
  const tracks = [...simpleTrack, track, {bone:'pole', channel:'position', keyframes:[{time:0,value:2}]}];
  const validate = new Ajv().compile(motionSchema);
  assert.ok(validate({name:'reach', tracks}));
  motion({name:'reach', tracks});
  const clip = state.animations[0];
  assert.equal(clip.animators['head-1'].rotation.length, 2);
  assert.equal(clip.animators['ik-2'].position[0].get('x'), 2);
  assert.equal(clip.animators['ik-1'].position[1].get('z'), -3);
  motion({animation_id:clip.uuid, replace:true, tracks:[{bone:'ik-1',channel:'position',keyframes:[{time:1,value:4}]}]});
  assert.equal(clip.animators['ik-1'].position.length, 2);
  assert.equal(clip.animators['ik-1'].position[1].get('z'), 4);
  assert.equal(state.finish, 2);
});

test('逐链回读当前片段：逐骨旋转、仅极点、目标补键、另一条链及映射回看', () => {
  const groups = [], controllers = [];
  function joint(name, x, parent) {
    const bone = { name, uuid:name, origin:[x,1,0], parent, constructor:{animator:class {}} };
    groups.push(bone);
    return bone;
  }
  const start = joint('A',0,'root'), middle = joint('B',5,start), tip = joint('C',9,middle);
  const other = joint('D',-3,start);
  joint('E',-8,other);
  installWorld({format:'geckolib_model', groups, controllers});
  Format.bone_rig = true;
  Object.assign(Project, { groups, elements:controllers });
  const rotations = ['A','B','D'].map(bone => ({...simpleTrack[0],bone}));
  const fk = motion({name:'swing',tracks:rotations});
  assert.match(fk.text,/IK 0\/0.*\n逐骨旋转：A→B→C、A→D→E.*保留 FK/);
  assert.deepEqual(fk.rigPreview.times,[0,0.5,1]);
  assert.equal(fk.rigPreview.rig,true);
  controllers.push({type:'null_object',uuid:'p',name:'bend'},
    {type:'null_object',uuid:'ctrl',name:'reach',ik_target:'C',constructor:{animator:{getIKChain:()=>({bones:[start,middle,tip]})}}});
  const pos = controller => ({controller,channel:'position',keyframes:[{time:0,value:0}]});
  const idle = motion({name:'still',tracks:[pos('bend')]});
  assert.match(idle.text,/IK 0\/1\n本片段未打位置键：reach/);
  const active = motion({animation_id:idle.rigPreview.animation_id,tracks:[pos('reach')]});
  assert.match(active.text,/IK 1\/1：reach→C/);
  assert.doesNotMatch(active.text,/未打位置键/);
  const update = motion({animation_id:fk.rigPreview.animation_id,tracks:[pos('bend')]});
  assert.match(update.text,/IK 0\/1.*\n.*reach.*\n逐骨旋转/);
  Project[mappingKey] = {right:'B'};
  const mapped = motion({name:'mapped',tracks:rotations});
  assert.ok(mapped.firstPersonPreview);
  assert.equal(mapped.rigPreview,undefined);
});

test('同轴、单关节不提示逐链 IK，约束可独立触发骨架预览', () => {
  const groups = ['hub','offset','blade'].map((name,i)=>({name,uuid:name,origin:[i===2?4:0,0,0],constructor:{animator:class {}}}));
  groups[1].parent=groups[0];
  groups[2].parent=groups[1];
  installWorld({groups});
  Format.bone_rig = true;
  Project.groups=groups;
  const tracks=groups.slice(0,2).map(b=>({...simpleTrack[0],bone:b.name}));
  assert.equal(motion({name:'fan',tracks}).rigPreview,undefined);
  Project.blockbench_new_constraints=[{type:'limit_rotation',bone:'hub'}];
  const linked=motion({name:'limited',tracks});
  assert.match(linked.text,/工程约束 1/);
  assert.doesNotMatch(linked.text,/逐骨旋转/);
  assert.ok(linked.rigPreview);
});

test('按轴反馈持续联动、限位与重复驱动，映射臂同样能看到约束', () => {
  const groups=['motor','lever'].map(name=>({uuid:name,name,constructor:{animator:class {}}}));
  installWorld({groups,format:'geckolib_model'});
  Format.bone_rig=true;
  Project.groups=groups;
  const rotate=(bone,value)=>({bone,channel:'rotation',keyframes:[{time:0,value:0},{time:1,value}]});
  const motor=rotate('motor',[0,0,90]);
  const lever=rotate('lever',[0,0,-45]);
  assert.doesNotMatch(motion({name:'single',tracks:[motor]}).text,/未设约束/);
  const manual=motion({name:'pair',tracks:[motor,lever]});
  assert.match(manual.text,/多骨打键，未设约束.*constraint/);
  assert.equal(manual.rigPreview,undefined);
  Project.blockbench_new_constraints=[{type:'copy_rotation',bone:'lever',source:'motor',axes:'xz',ratio:-0.5},
    {type:'limit_rotation',bone:'lever',axes:'xyz',min:[null,null,-40],max:[null,null,40]}];
  const limited=motion({name:'limit',tracks:[motor,rotate('lever',[0,5,0])]});
  assert.match(limited.text,/lever 复制旋转 XZ←motor×-0.5、lever 限制旋转 Z/);
  assert.doesNotMatch(limited.text,/从动通道|未设约束/);
  Project[mappingKey]={right:'motor'};
  const clash=motion({name:'overlap',tracks:[motor,lever]});
  assert.match(clash.text,/从动通道也有键：lever 局部旋转 Z←motor/);
  assert.ok(clash.firstPersonPreview);
  assert.equal(clash.rigPreview,undefined);
  Project.blockbench_new_constraints=[{type:'copy_position',bone:'lever',source:'motor',axes:'y',ratio:1}];
  const follow=motion({name:'move',tracks:[{...lever,channel:'position'}]});
  assert.match(follow.text,/模型空间位置 Y←motor/);
});

test('控制器校验名称冲突、锁定、重复轨道及不支持的通道，错误不提交', () => {
  const state = installWorld({controllers: [
    {name:'grip',uuid:'ik-1'}, {name:'grip',uuid:'ik-2'}, {name:'pole',uuid:'ik-3',locked:true}
  ]});
  const base = {channel:'position',keyframes:[{time:0,value:0}]};
  const validate = new Ajv().compile(motionSchema);
  for (const extra of [{}, {bone:'head',controller:'grip'}, {bone:'head',controller:'grip',channel:'rotation'}, {controller:'ik-1',channel:'rotation'}]) {
    const args = {name:'bad',tracks:[{...base,...extra}]};
    assert.equal(validate(args), false);
    assert.throws(() => motion(args), /二选一|仅支持 position/);
  }
  const write = (...targets) => motion({name:'bad',tracks:targets.map(t=>({...base,...t}))});
  assert.throws(()=>write({controller:'head'}), /找不到控制器/);
  assert.throws(()=>write({controller:'grip'}), /重名/);
  assert.throws(()=>write({controller:'pole'}), /锁定/);
  assert.throws(()=>write({controller:'ik-1'}, {bone:'ik-1'}), /重复/);
  assert.throws(()=>write({bone:'ik-1',channel:'scale'}), /仅支持 position/);
  assert.equal(state.undo, 0);
});
