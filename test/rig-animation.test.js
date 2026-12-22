import test from 'node:test'
import assert from 'node:assert/strict'
import { Object3D } from 'three'
import { constraintKey } from '../desktop/constraints.js'
import { compileRigAnimation, installRigAnimation } from '../desktop/rig-animation.js'

function scene() {
  const root = new Object3D()
  class Group {
    static all = []
    constructor(name) {
      this.name = this.uuid = name
      this.parent = 'root'
      this.mesh = new Object3D()
      this.mesh.rotation.z = 0.3
      this.mesh.position.x = 3
      this.mesh.fix_rotation = this.mesh.rotation.clone()
      this.mesh.fix_position = this.mesh.position.clone()
      root.add(this.mesh)
      Group.all.push(this)
    }
  }
  const arm = new Group('arm'), wrist = new Group('wrist'), gear = new Group('gear')
  const node = {type:'null_object',uuid:'goal',ik_target:'wrist',lock_ik_target_rotation:true,
    constructor:{animator:{getIKChain:()=>({bones:[arm,wrist],target:wrist})}}}
  const project = {groups:Group.all, elements:[node], model_3d:root, [constraintKey]:[
    {id:'copy',bone:'gear',source:'arm',type:'copy_rotation',ratio:-2,axes:'z'},
    {id:'limit',bone:'gear',type:'limit_rotation',axes:'z',min:[null,null,-45]},
    {id:'slide',bone:'gear',type:'limit_position',max:[4,null,null]}
  ]}
  const clip = {name:'a',length:0.51,snapping:10,animators:{goal:{position:[{}],keyframes:[{time:0.23}]}},
    sampleIK(){throw Error('不能再走原生二次采样')}}
  const compile = a => {
    assert.deepEqual(a.sampleIK(),{})
    return {bones:{arm:{position:[1,0,0],scale:[2,2,2],relative_to:{rotation:'entity'}}},timeline:{'0.23':'hit'}}
  }
  Object.assign(globalThis,{Group,Project:project,Timeline:{time:5},Animation:{selected:null},Canvas:{scene:root},
    Animator:{showDefaultPose(){for (const {mesh} of Group.all) {
      mesh.rotation.copy(mesh.fix_rotation); mesh.position.copy(mesh.fix_position)
    }},stackAnimations([current],_,blend,{effects}) {
      assert.equal(effects,false)
      assert.equal(Animation.selected,clip)
      current.animators.temporary = {keyframes:[]}
      arm.mesh.pre_rotation = arm.mesh.rotation.clone()
      arm.mesh.rotation.z += Timeline.time * Math.PI
      wrist.mesh.rotation.y = (Timeline.time > 0.2 ? -179 : 179) * Math.PI/180
      gear.mesh.position.x += Timeline.time * 10
    }}})
  return {project,arm,wrist,gear,clip,compile}
}

test('仅游戏编译时采样，包含非网格控制键和末帧，保留原骨的其他通道、事件和源工程',()=>{
  const {arm,gear,clip,compile} = scene()
  const source = JSON.stringify(clip)
  const result = compileRigAnimation(clip,compile)
  assert.deepEqual(Object.keys(result.bones),['arm','gear','wrist'])
  assert.deepEqual(result.bones.arm.scale,[2,2,2])
  assert.deepEqual(result.bones.arm.position,[1,0,0])
  assert.ok(!result.bones.arm.relative_to)
  assert.equal(result.bones.arm.rotation['0.23'][2],41.4)
  assert.equal(result.bones.arm.rotation['0.51'][2],91.8)
  assert.equal(result.bones.gear.rotation['0.1'][2],-36)
  assert.equal(result.bones.gear.rotation['0.51'][2],-45)
  assert.equal(result.bones.gear.position['0.51'][0],-4)
  assert.equal(result.bones.wrist.rotation['0.51'][1],-181)
  assert.equal(result.timeline['0.23'],'hit')
  assert.equal(JSON.stringify(clip),source)
  assert.equal(Timeline.time,5)
  assert.equal(Animation.selected,null)
  assert.equal(arm.mesh.rotation.z,0.3)
  assert.equal(gear.mesh.position.x,3)
  assert.equal('pre_rotation' in arm.mesh,false)
  assert.deepEqual(compileRigAnimation(clip,compile),result)
})

test('IK 过 ±180° 在复制前展开，反向、半速、偏移及二级传动都保留连续角',()=>{
  for (const direction of [1,-1]) {
    const {project,clip,compile,arm} = scene()
    clip.length = 0.05; clip.snapping = 20
    new Group('idler'); new Group('output')
    project[constraintKey] = [
      {id:'end',type:'copy_rotation',source:'idler',bone:'output',axes:'z',ratio:-4},
      {id:'half',type:'copy_rotation',source:'gear',bone:'idler',axes:'z',ratio:-0.5,offset:[0,0,10]},
      {id:'copy',type:'copy_rotation',source:'arm',bone:'gear',axes:'z'}
    ]
    Animator.stackAnimations = () => { arm.mesh.rotation.z += direction * (Timeline.time ? -179 : 179) * Math.PI / 180 }
    const result = compileRigAnimation(clip,compile)
    const z = name => Object.values(result.bones[name].rotation).map(v => v[2])
    const continuous = [179*direction,181*direction]
    assert.deepEqual(z('arm'),continuous)
    assert.deepEqual(z('gear'),continuous)
    assert.deepEqual(z('idler'),continuous.map(v => 10-v/2))
    assert.deepEqual(z('output'),continuous.map(v => 2*v-40))
    assert.equal(arm.mesh.rotation.z,arm.mesh.fix_rotation.z)
    assert.deepEqual(compileRigAnimation(clip,compile),result)
  }
})

test('IK 原角连续性独立于限位结果，从动限位先于下游，解算中保留非 IK 多圈与放大倍率',()=>{
  const {project,clip,compile,arm,gear} = scene()
  clip.length = 0.1; clip.snapping = 20
  new Group('output')
  project[constraintKey] = [
    {id:'arm-limit',type:'limit_rotation',bone:'arm',axes:'z',max:[null,null,185]},
    {id:'output',type:'copy_rotation',source:'gear',bone:'output',axes:'xz',ratio:2},
    {id:'copy',type:'copy_rotation',source:'arm',bone:'gear',axes:'z',ratio:100},
    {id:'limit',type:'limit_rotation',bone:'gear',axes:'z',max:[null,null,18400]}
  ]
  Animator.stackAnimations = () => {
    arm.mesh.rotation.z += [179,-178,-170][Math.round(Timeline.time*20)] * Math.PI / 180
    gear.mesh.rotation.x = 4*Math.PI * Timeline.time/0.05
  }
  const {bones} = compileRigAnimation(clip,compile)
  assert.deepEqual(Object.values(bones.arm.rotation).map(v=>v[2]),[179,182,185])
  assert.deepEqual(Object.values(bones.gear.rotation).map(v=>v[2]),[17900,18200,18400])
  assert.deepEqual(Object.values(bones.output.rotation).map(v=>v[2]),[35800,36400,36800])
  assert.deepEqual(Object.values(bones.output.rotation).map(v=>v[0]),[0,-1440,-2880])
})

test('无激活 IK 时不展开纯 FK 的反向跨界；IK 骨上的外部复制轴保留多圈',()=>{
  for (const active of [false,true]) {
    const {project,clip,compile,arm} = scene()
    if (!active) clip.animators={}
    clip.length = 0.05; clip.snapping = 20
    const driver = new Group('driver')
    project[constraintKey] = [
      {id:'driver',type:'copy_rotation',source:'driver',bone:'arm',axes:'y'},
      {id:'follow',type:'copy_rotation',source:'arm',bone:'gear',axes:'zy'}
    ]
    Animator.stackAnimations = () => {
      arm.mesh.rotation.z += (Timeline.time ? -179 : 179)*Math.PI/180
      driver.mesh.rotation.y = Timeline.time ? 4*Math.PI : 0
    }
    const {bones} = compileRigAnimation(clip,compile)
    for (const name of ['arm','gear']) {
      assert.equal(bones[name].rotation['0.05'][1],-720)
      assert.equal(bones[name].rotation['0.05'][2],active ? 181 : -179)
    }
  }
})

test('采样时以导出片段覆盖界面所选片段，解算后还原原选择',()=>{
  const {clip,compile}=scene()
  const other={name:'other',animators:{}}
  Animation.selected=other
  compileRigAnimation(clip,compile)
  assert.equal(Animation.selected,other)
})

test('解算中断也恢复选择、播放位置、姿态和轨道；未打控制器键的片段不产生空轨',()=>{
  const {arm,project,clip,compile} = scene()
  const original = Animator.stackAnimations
  Animator.stackAnimations = (...args)=>{original(...args); throw Error('bad sample')}
  assert.throws(()=>compileRigAnimation(clip,compile),/bad sample/)
  assert.equal(Timeline.time,5)
  assert.equal(Animation.selected,null)
  assert.equal(arm.mesh.rotation.z,0.3)
  assert.deepEqual(Object.keys(clip.animators),['goal'])
  delete project[constraintKey]
  clip.animators={}
  assert.deepEqual(compileRigAnimation(clip,compile).bones.arm.position,[1,0,0])
  assert.deepEqual(clip.animators,{})
  project.elements=[]
  assert.equal(compileRigAnimation(clip,item=>item),clip)
})

test('原生预览只改变场景，基岩与 GeckoLib 单个/批量导出共用同一钩子，卸载还原',()=>{
  const {arm,gear,clip,compile} = scene()
  let listener
  globalThis.Blockbench = {on(event,fn){assert.equal(event,'display_animation_frame');listener=fn;return {delete(){listener=null}}}}
  const codec = {compileAnimation:compile, compileFile:clips=>clips.map(c=>codec.compileAnimation(c))}
  globalThis.Codecs = {bedrock:{format:{animation_codec:codec}}}
  const remove = installRigAnimation()
  arm.mesh.rotation.z+=0.1
  listener()
  assert.ok(Math.abs(gear.mesh.rotation.z-0.1)<1e-9)
  assert.deepEqual(Object.keys(clip.animators),['goal'])
  globalThis.Format = {id:'geckolib_model'}
  const [output] = codec.compileFile([clip])
  Format.id='bedrock'
  assert.deepEqual(codec.compileAnimation(clip),output)
  Format.id='free'
  assert.throws(()=>codec.compileAnimation(clip),/原生/)
  remove()
  assert.equal(listener,null)
  assert.equal(codec.compileAnimation,compile)
})
