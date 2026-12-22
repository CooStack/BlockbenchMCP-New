import test from 'node:test';
import assert from 'node:assert/strict';
import {editRig} from '../desktop/rig.js';
import {registerExtensions} from '../desktop/extensions.js';
import {call} from '../desktop/native.js';

function fixture() {
  const state = {finished:0, reverted:0, updates:0, previews:0};
  let next = 0;
  class Element {
    constructor() { this.uuid = `id-${++next}`; this.parent = 'root'; this.position = [0,0,0]; }
    get origin() { return this.position; }
    extend(data) { Object.assign(this, data); }
    init() { Outliner.elements.push(this); }
    addTo(parent) { this.parent = parent; }
    remove() { Outliner.elements.splice(Outliner.elements.indexOf(this),1); }
    duplicate() {
      const copy = new this.constructor();
      Object.assign(copy, this, {uuid:copy.uuid});
      copy.init();
      return copy;
    }
  }
  const root = {type:'group', name:'root', uuid:'g0', children:[], parent:'root', addTo(parent) {this.parent=parent;},
    remove() {
      for (const child of [...Group.all,...Outliner.elements]) if (child.parent===this) child.remove();
      Group.all.splice(Group.all.indexOf(this),1);
    }};
  const upper = {...root, name:'upper', uuid:'g1', parent:root};
  const lower = {...root, name:'lower', uuid:'g2', parent:upper};
  const hand = {...root, name:'hand', uuid:'g3', parent:lower};
  globalThis.Group = class { static all = [root,upper,lower,hand]; };
  globalThis.Outliner = {elements:[]};
  globalThis.NullObject = class extends Element { type = 'null_object'; };
  globalThis.Locator = class extends Element { type = 'locator'; };
  globalThis.Mesh = class extends Element { type = 'mesh'; };
  globalThis.Armature = class extends Element { type = 'armature'; children = []; };
  globalThis.Format = {animation_mode:true};
  globalThis.Canvas = {updateAll:()=>state.updates++};
  globalThis.Modes = {animate:true};
  globalThis.Animator = {preview:()=>state.previews++};
  globalThis.Undo = {
    initEdit(aspects) {
      this.current_save = aspects;
      this.before = aspects.elements.map(node => [node, {...node}]);
      this.groups = aspects.groups?.map(node => [node, {...node}]);
    },
    finishEdit() { state.finished++; this.current_save = null; },
    cancelEdit(revert) {
      assert.equal(revert, true);
      for (const node of Outliner.elements) assert.ok(this.current_save.elements.includes(node));
      Outliner.elements = this.before.map(([node, data]) => Object.assign(node, data));
      if (this.groups) Group.all = this.groups.map(([node, data]) => Object.assign(node, data));
      this.current_save = null;
      state.reverted++;
    }
  };
  return state;
}

const grip = {type:'ik',name:'grip',parent:'root',position:[1,2,3],target:'hand',source:'upper'};

test('rig 和桌面共用同一创建入口，可查 UUID 引用、改极点和解除控制关系', () => {
  const state = fixture();
  const ops = {};
  registerExtensions({add:(name,help,run)=>ops[name]=run});
  assert.equal(ops.rig, editRig);
  const result = ops.rig({items:[{...grip, pole:'elbow',lock_ik_target_rotation:true}, {type:'ik',name:'elbow',origin:[4,5,6]}]});
  assert.deepEqual(JSON.parse(result.text), [['grip','id-1'],['elbow','id-2']]);
  const [control, pole] = JSON.parse(editRig().text);
  assert.deepEqual(control,['null_object','grip','id-1','g0',[1,2,3],[1,2,3],{
    target:'g3',source:'g1',pole:'id-2',lock_ik_target_rotation:true
  }]);
  assert.deepEqual(pole[5],[4,5,6]);
  assert.equal(state.finished,1);
  assert.equal(state.previews,1);
  editRig({items:[{type:'ik',id:'id-1',parent:'',pole:'',lock_ik_target_rotation:false}]});
  const [updated] = Outliner.elements;
  assert.equal(updated.parent,'root');
  assert.equal(updated.ik_pole,'');
  assert.equal(updated.ik_target,'g3');
  assert.equal(updated.lock_ik_target_rotation,false);
  editRig({items:[{type:'ik',id:'grip',target:'',source:''}]});
  assert.equal(updated.ik_target,'');
  assert.equal(updated.ik_source,'');
  assert.equal(state.updates,3);
});

test('定位器可作末端，默认起点排除控制器的父组', () => {
  fixture();
  editRig({items:[{type:'ik',name:'tip',parent:'g1',target:'finger'}, {type:'locator',name:'finger',parent:'lower'}]});
  assert.equal(Outliner.elements[0].ik_target,'id-2');
  assert.throws(()=>editRig({items:[{type:'ik',id:'tip',parent:'lower'}]}),/链过短/);
  assert.equal(Outliner.elements[0].parent.uuid,'g1');
});

const objects = (...items) => call({name:'objects',args:{items}});

test('rig 复核已有定位器末端和极点，允许同批迁移起点或解除绑定', () => {
  const state = fixture();
  editRig({items:[{...grip,target:'finger',pole:'elbow'}, {type:'locator',name:'finger',parent:'lower'}, {type:'ik',name:'elbow'}]});
  const [control,finger,elbow] = Outliner.elements;
  const move = {type:'locator',id:'finger',parent:''};
  assert.throws(()=>editRig({items:[move]}), /grip.*祖先/);
  assert.equal(finger.parent.name,'lower');
  assert.throws(()=>editRig({items:[{type:'ik',id:'elbow',parent:'upper'}]}), /grip.*链内/);
  assert.equal(elbow.parent,'root');
  assert.equal(state.reverted,2);
  assert.equal(state.finished,1);
  editRig({items:[{...move,parent:'root'}, {type:'ik',id:'grip',source:'root',parent:''}]});
  assert.equal(finger.parent.uuid,'g0');
  assert.equal(control.ik_source,'g0');
  editRig({items:[move,{type:'ik',id:'grip',target:'',source:''}]});
  assert.equal(control.ik_target,'');
  assert.equal(finger.parent,'root');
});

test('objects 观察中间祖先、控制器和极点的父级，按整批最终层级复核', async () => {
  const state = fixture();
  editRig({items:[{...grip,pole:'elbow'}, {type:'locator',name:'elbow'}]});
  const [control,pole] = Outliner.elements;
  const [,upper,lower] = Group.all;
  await assert.rejects(objects({id:'hand',name:'changed'},{id:'lower',parent:'root'}), /grip.*祖先/);
  assert.equal(Group.all[3].name,'hand');
  assert.equal(lower.parent,upper);
  await assert.rejects(objects({id:control.uuid,parent:'lower'}), /grip.*链内/);
  await assert.rejects(objects({id:pole.uuid,parent:'lower'}), /grip.*链内/);
  await assert.rejects(objects({id:control.uuid,duplicate:true,parent:'lower'}), /grip.*链内/);
  assert.deepEqual(Outliner.elements,[control,pole]);
  assert.equal(control.parent.uuid,'g0');
  assert.equal(pole.parent,'root');
  assert.equal(state.reverted,4);
  assert.equal(state.finished,1);
  const result=await objects({id:'lower',parent:'root'},{id:'hand',parent:'upper'});
  assert.deepEqual(JSON.parse(result.text),['g2','g3']);
  assert.equal(lower.parent,'root');
  assert.equal(Group.all[3].parent,upper);
});

test('objects 删除依赖时阻止悬空或静默解绑；可同批删除控制器及依赖', async () => {
  const state = fixture();
  editRig({items:[{...grip,pole:'elbow'}, {type:'locator',name:'elbow'}, {type:'locator',name:'g3'}]});
  const [control,pole] = Outliner.elements;
  // 第三个对象的名字碰巧是 hand 的 UUID，不得代替被移除的末端。
  await assert.rejects(objects({id:'hand',remove:true}), /grip.*target.*不存在/);
  await assert.rejects(objects({id:'upper',remove:true}), /grip.*不存在/);
  await assert.rejects(objects({id:'elbow',remove:true}), /grip.*pole.*不存在/);
  assert.equal(Group.all.length,4);
  assert.ok(Outliner.elements.includes(pole));
  const remove=pole.remove.bind(pole);
  pole.remove=()=>{remove();control.ik_pole='';};
  await assert.rejects(objects({id:'elbow',remove:true}), /grip.*pole.*解除引用/);
  assert.equal(control.ik_pole,pole.uuid);
  assert.equal(state.reverted,4);
  await objects({id:'upper',remove:true},{id:'grip',remove:true});
  assert.equal(Group.all.length,1);
  assert.ok(!Outliner.elements.includes(control));
  assert.equal(state.finished,2);
});

test('objects 复核隐式起点边界，显式起点被删除时不能悄悄改用自动求解', async () => {
  fixture();
  editRig({items:[{...grip,source:'',parent:'upper'}]});
  await assert.rejects(objects({id:'grip',parent:'lower'}), /grip.*链过短/);
  assert.equal(Outliner.elements[0].parent.uuid,'g1');
  editRig({items:[{type:'ik',id:'grip',source:'upper',parent:''}]});
  await assert.rejects(objects({id:'lower',parent:'root'},{id:'upper',remove:true}), /grip.*source.*不存在/);
  assert.equal(Group.all[2].parent,Group.all[1]);
  assert.equal(Outliner.elements[0].ik_source,'g1');
});

test('无关旧坏链不阻塞正常编辑；允许逐一改绑和修复原有层级', async () => {
  fixture();
  editRig({items:[grip, {...grip,name:'broken'}, {type:'locator',name:'marker'}]});
  const [control,broken,marker] = Outliner.elements;
  broken.ik_target='missing';
  editRig({items:[{type:'locator',id:'marker',parent:'lower'}]});
  assert.equal(marker.parent.uuid,'g2');
  await objects({id:'marker',parent:'root'});
  assert.equal(marker.parent,'root');
  await assert.rejects(objects({id:'lower',parent:'root'}), /grip.*祖先/);
  editRig({items:[{type:'ik',id:'broken',target:'hand'}]});
  assert.equal(broken.ik_target,control.ik_target);
  Group.all[2].parent='root';
  await objects({id:'lower',parent:'upper'});
  assert.equal(Group.all[2].parent,Group.all[1]);
});

test('错误引用、循环及非法数据整批回滚，保留既有控制器', () => {
  const state = fixture();
  editRig({items:[grip]});
  const invalid = [
    [{source:'hand'},/过短/], [{target:'upper',source:'lower'},/祖先/], [{target:'missing'},/未匹配/],
    [{target:'grip'},/需引用其他/], [{pole:'grip'},/需引用其他/], [{pole:'hand'},/链内/],
    [{parent:'lower'},/链内/], [{position:[1,NaN,3]},/有限数值/], [{lock_ik_target_rotation:1},/类型无效/]
  ];
  for (const [changes,error] of invalid) {
    assert.throws(()=>editRig({items:[{type:'ik',name:'temp'}, {type:'ik',id:'grip',position:[0,0,0],...changes}]}), error);
    assert.equal(Outliner.elements.length,1);
    assert.deepEqual(Outliner.elements[0].position,[1,2,3]);
  }
  assert.equal(state.reverted,invalid.length);
  assert.equal(state.finished,1);
});

test('拒绝锁定、格式不符、重名引用或嵌套编辑，保留旧的网格绑定', () => {
  const state = fixture();
  Format.animation_mode = false;
  assert.throws(()=>editRig({items:[grip]}),/支持动画/);
  Format.animation_mode = true;
  Format.armature_rig = true;
  const mesh = new Mesh();
  mesh.name = 'body';
  mesh.init();
  editRig({items:[{type:'armature',name:'skeleton'},grip],bind:[{mesh:'body',armature:'skeleton'}]});
  assert.equal(mesh.parent.name,'skeleton');
  Outliner.elements.at(-1).locked = true;
  assert.throws(()=>editRig({items:[{type:'ik',id:'grip'}]}),/锁定/);
  Group.all.push({...Group.all.at(-1),uuid:'g4'});
  assert.throws(()=>editRig({items:[grip]}),/多个对象/);
  Undo.current_save = {other:true};
  assert.throws(()=>editRig({items:[grip]}),/当前编辑/);
  assert.deepEqual(Undo.current_save,{other:true});
  assert.equal(state.finished,1);
});
