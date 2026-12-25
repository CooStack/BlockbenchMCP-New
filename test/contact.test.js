import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { contactMotion,registerContact } from '../desktop/contact.js'
import { compileRigAnimation } from '../desktop/rig-animation.js'

function setup({existing=false, gecko=false}={}) {
  const scene = new THREE.Scene(), model = new THREE.Group()
  scene.add(model)
  model.position.set(11,8,-2)
  model.rotation.y = 0.4
  class Group {
    static all = []
    constructor(name,parent,x) {
      this.uuid = name+'-id'; this.name = name; this.mesh = new THREE.Group(); this.parent = parent ?? 'root'
      ;(parent?.mesh ?? model).add(this.mesh)
      this.mesh.position.setX(x)
      this.mesh.fix_position = this.mesh.position.clone()
      this.mesh.fix_rotation = this.mesh.rotation.clone()
      Group.all.push(this)
    }
  }
  const arm = new Group('arm',null,0), hand = new Group('hand',arm,4)
  const mount = new Group('mount',null,1), holder = new Group('holder',null,-1)
  const controller = {name:'goal',uuid:'goal-id',parent:holder,type:'null_object',mesh:new THREE.Group(),ik_target:hand.uuid,
    constructor:{animator:{getIKChain:()=>({target:hand,bones:[arm,hand]})}}}
  holder.mesh.add(controller.mesh)
  controller.mesh.position.set(1,2,0)
  controller.mesh.fix_position = controller.mesh.position.clone()
  const socket = {type:'locator',name:'socket',uuid:'socket-id',parent:mount,mesh:new THREE.Group()}
  mount.mesh.add(socket.mesh)
  const track = {position:[],get keyframes(){return this.position},addKeyframe(data){
    const k = {...data,get(axis){return this.data_points[0][axis]},set(axis,n){this.data_points[0][axis]=n}}
    this.position.push(k);return k
  }}
  const clip = {name:'animation.grip',uuid:'clip',length:1,snapping:10,loop:'once',animators:{},
    getBoneAnimator(o){return this.animators[o.uuid] ??= track}}
  if (existing) {
    clip.animators[controller.uuid] = track
    for (const time of [0,0.545,1]) track.addKeyframe({time,channel:'position',data_points:[{x:time,y:0,z:0}]})
  }
  const state = {undos:0,finishes:0}
  Object.assign(globalThis,{
    THREE,Group,NullObject:{all:[controller]},Animation:{all:[clip],selected:null},Timeline:{time:0.76},
    Project:{animations:[clip],groups:Group.all,elements:[controller,socket],model_3d:model},
    Format:{animation_mode:true,id:gecko?'geckolib_model':'free'},Canvas:{scene},
    Undo:{initEdit(){state.undos++},finishEdit(){state.finishes++}},
    Animator:{showDefaultPose(){
      for(const node of [...Group.all,controller]) node.mesh.position.copy(node.mesh.fix_position)
      arm.mesh.rotation.copy(arm.mesh.fix_rotation)
    },stackAnimations([selected]){
      assert.equal(selected,clip)
      assert.equal(Animation.selected,clip)
      clip.animators.temp = {}
      const t=Timeline.time
      mount.mesh.position.x+=t
      mount.mesh.rotation.z = Math.PI/2
      holder.mesh.position.y=t
      holder.mesh.rotation.z = Math.PI/2
      hand.mesh.position.y=t
      if (existing) controller.mesh.position.x+=t
      // 导出采样时用原生轨上的控制器位置驱动一根测试骨。
      const at = track.position.find(k=>Math.abs(k.time-t)<1e-7)
      if (!existing && at) arm.mesh.rotation.z=at.get('y')*0.1
    }}
  })
  let call
  registerContact({add(name,help,run){assert.equal(name,'contact');assert.match(help,/示例/);call=run},info:data=>({data})})
  return {state,track,clip,call,controller,hand,holder,socket}
}

const item = {controller:'goal',range:[0.2,0.8],target:'socket',offset:[1,0,0]}
const args = (extra={}) => ({clip:'animation.grip',items:[{...item,...extra}]})
const at = (params,t) => params.tracks[0].keyframes.find(k=>Math.abs(k.time-t)<1e-7)?.value.map(n=>+n.toFixed(6)||0)

test('只读试算：挂点局部偏移、旋转父级以及新 IK 在区间外的原末端采样',()=>{
  const {call,state,clip,holder}=setup()
  const {data} = call(args())
  assert.equal(data.op,'plan')
  assert.match(data.warnings[0],/全段启用/)
  const params = contactMotion(args())
  assert.deepEqual(at(params,0),[-1,-7,0])
  assert.deepEqual(at(params,0.5),[-0.5,-4.5,0])
  assert.deepEqual(at(params,1),[-1,-7,0])
  assert.equal(holder.mesh.rotation.z,0)
  assert.equal(Timeline.time,0.76)
  assert.equal(Animation.selected,null)
  assert.deepEqual(clip.animators,{})
  assert.equal(state.undos,0)
})

test('锁区间起点或模型坐标；自定义权重、淡入淡出和多区间按同一控制器合并',()=>{
  setup()
  const params=contactMotion({animation_id:'clip',items:[
    {controller:'goal',range:[0.6,1],point:[0,0,0],weight:[[0.6,0],[0.8,1]],blendOut:0.2},
    {controller:'goal-id',range:[0,0.5],blendIn:0.2}
  ]})
  assert.equal(params.tracks.length,1)
  assert.deepEqual(at(params,0.1),[-1.05,-7,0])
  assert.deepEqual(at(params,0.3),[-1.3,-7,0])
  assert.deepEqual(at(params,0.7),[-1.35,-5,0])
  assert.deepEqual(at(params,0.8),[-1.8,-3,0])
  assert.deepEqual(at(params,0.9),[-1.45,-5,0])
  assert.deepEqual(at(params,1),[-1,-7,0])
})

test('补采目标父级短促折点；定位器图标的缩放不改变物理挂点',()=>{
  const {clip,socket}=setup()
  socket.mesh.scale.setScalar(30)
  clip.animators[socket.parent.uuid]={keyframes:[{time:0.356}]}
  const params = contactMotion(args())
  assert.deepEqual(at(params,0.356),[-0.356,-4.356,0])
})

test('区间内已有偏离网格的键须显式替换；保留区间外原键并写入边界保护键',()=>{
  const {call,state,track}=setup({existing:true,gecko:true})
  assert.throws(()=>call(args()),/replace:true/)
  assert.equal(state.undos,0)
  const [start,inside,end]=track.position
  const input = {...args({weight:0.5}),replace:true}
  const params = contactMotion(input)
  assert.deepEqual(at(params,0.1),[0.1,0,0])
  assert.deepEqual(at(params,0.545),[0,-2.2725,0])
  assert.deepEqual(at(params,0.9),[0.9,0,0])
  assert.equal(at(params,1),undefined)
  call({...input,op:'apply'})
  assert.equal(start.get('x'),0)
  assert.equal(end.get('x'),1)
  assert.equal(inside.easing,'linear')
  assert.equal(+inside.get('y').toFixed(6),-2.2725)
  assert.equal(state.finishes,1)
})

test('apply 只写可编辑控制器位置轨；导出沿原烘焙路径生成骨骼旋转，保留原始轨道',()=>{
  const {state,clip,call,track}=setup()
  const result = call({...args(),op:'apply'})
  assert.equal(result.data.keys,11)
  assert.deepEqual(state,{undos:1,finishes:1})
  assert.deepEqual(Object.keys(clip.animators),['goal-id'])
  const copy=JSON.stringify(track.position)
  const exported=compileRigAnimation(clip,()=>({}))
  assert.ok(Math.abs(exported.bones.arm.rotation['0.5'][2]+0.45*180/Math.PI)<1e-5)
  assert.equal(JSON.stringify(track.position),copy)
  assert.equal(Timeline.time,0.76)
})

test('无效输入和同链跟随在写入前拒绝，超距有时间提示，求值异常时恢复现场',()=>{
  const {state,clip,call,socket,hand,controller}=setup()
  for(const [extra,pattern] of [
    [{range:[0,1.1]},/range/],[{blendIn:0.5,blendOut:0.3},/blendIn/],[{weight:[[0.2,0],[0.3,1.1]]},/weight/],
    [{weight:-1},/weight/],[{target:'hand'},/驱动链/],[{point:[0,0,0]},/互斥/],[{controller:'missing'},/不存在/]
  ]) assert.throws(()=>call({...args(extra),op:'apply'}),pattern)
  assert.throws(()=>call({clip:'clip',items:[item,item]}),/重叠/)
  assert.throws(()=>call({...args(),op:'create'}),/op/)
  assert.throws(()=>call({...args(),fps:0}),/fps/)
  assert.match(call(args({offset:[100,0,0]})).data.warnings.at(-1),/s 目标超过链长/)
  socket.parent=hand
  assert.throws(()=>call(args()),/驱动链/)
  socket.parent='root'
  controller.locked=true
  assert.throws(()=>call(args()),/锁定/)
  controller.locked=false
  Animator.stackAnimations=()=>{clip.animators.tmp={};throw Error('采样失败')}
  assert.throws(()=>call({...args(),op:'apply'}),/采样失败/)
  assert.equal(state.undos,0)
  assert.deepEqual(clip.animators,{})
  assert.equal(Timeline.time,0.76)
  assert.equal(Animation.selected,null)
})
