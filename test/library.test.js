import assert from 'node:assert/strict'
import test from 'node:test'
import * as Three from 'three'
import { registerLibrary } from '../desktop/library.js'
import { motion } from '../desktop/motion.js'
import { info } from '../desktop/results.js'

function world() {
  const groups = [], controls = [], animations = [], root = new Three.Object3D()
  const calls = {undo:0,finish:0}
  function bone(name, parent='root', span=0, z=0, controller=false) {
    const mesh = new Three.Object3D()
    mesh.position.x = span
    mesh.rotation.set(0,0,z,'ZYX')
    mesh.fix_rotation = mesh.rotation.clone()
    mesh.fix_position = mesh.position.clone()
    ;(parent.mesh ?? root).add(mesh)
    const item = {name,uuid:name+'-id',mesh,parent,origin:[span+(parent.origin?.[0] ?? 0),0,0]}
    ;(controller ? controls : groups).push(item)
    return item
  }
  class Clip {
    static all = animations
    constructor(options) { Object.assign(this,options); this.uuid = this.name+'-id'; this.animators = {} }
    add() { animations.push(this) }
    getBoneAnimator(node) {
      return this.animators[node.uuid] ??= {
        name:node.name,rotation:[],position:[],scale:[],
        addKeyframe(input) {
          const key = {...input, get(axis) {return this.data_points[0][axis]}, set(axis,n) {this.data_points[0][axis] = n}}
          this[input.channel].push(key)
          return key
        }
      }
    }
  }
  Object.assign(globalThis,{
    THREE:Three, Project:{animations,groups,elements:controls,model_3d:root}, Group:{all:groups}, NullObject:{all:controls},
    Animation:Clip, Format:{id:'free',animation_mode:true}, Timeline:{time:0.4}, Canvas:{scene:root},
    Undo:{initEdit(){calls.undo++},finishEdit(){calls.finish++}},
    Animator:{showDefaultPose(){},stackAnimations(){}}
  })
  const ops = {motion:{run:motion}}
  registerLibrary({info,ops,add(name,help,run){ops[name]={run,help}},find(list,id,label){
    const matches = list.filter(o => o.name === id || o.uuid === id)
    if (matches.length !== 1) throw Error(`${label} ${id} 缺失或重名`)
    return matches[0]
  }})
  return {bone,groups,controls,animations,calls,lib:(args,owner='one') => ops.library.run(args,owner).data}
}

test('当前姿势、筛选、按 owner 隔离、库增删及 JSON 导出导入不泄露引用',()=>{
  const {bone,lib,calls} = world()
  const arm = bone('arm','root',2,Math.PI/2)
  bone('other')
  arm.mesh.rotation.z += Math.PI/4
  arm.mesh.position.x += 1
  arm.mesh.scale.y = 1.25
  const pose = {op:'pose',name:'p',bones:['arm']}
  assert.equal(lib({...pose,preview:true}).keys,3)
  assert.deepEqual(lib({}),[])
  assert.equal(lib(pose).nodes,1)
  assert.throws(()=>lib(pose),/overwrite/)
  assert.equal(lib({...pose,overwrite:true}).keys,3)
  assert.deepEqual(lib({},'two'),[])
  const exp = {op:'export',name:'p'}
  assert.throws(()=>lib(exp,'two'),/找不到/)
  const data = JSON.parse(JSON.stringify(lib(exp)))
  const {rotation,position,scale} = data.nodes[0].tracks
  assert.deepEqual(rotation,[[0,0,0,45]])
  assert.deepEqual(position,[[0,1,0,0]])
  assert.deepEqual(scale,[[0,1,1.25,1]])
  lib({op:'import',name:'p',data},'two')
  data.nodes[0].tracks.scale[0][2] = 9
  assert.equal(lib(exp,'two').nodes[0].tracks.scale[0][2],1.25)
  lib(exp).nodes[0].tracks.rotation[0][3] = 123
  assert.equal(lib(exp).nodes[0].tracks.rotation[0][3],45)
  assert.equal(lib({op:'remove',name:'p',preview:true}).removed,false)
  assert.equal(lib({op:'remove',name:'p'}).removed,true)
  assert.deepEqual(lib({}),[])
  assert.equal(lib({},'two').length,1)
  assert.equal(calls.undo,0)
})

test('按秒保存求值后姿态，成功和失败都还原时间、临时轨道和骨姿',()=>{
  const {bone,lib} = world()
  const arm = bone('arm')
  const clip = new Animation({name:'walk',length:2});clip.add()
  Animator.stackAnimations = () => {
    arm.mesh.rotation.x = -Timeline.time * Math.PI
    clip.animators.tmp = {}
  }
  const capture = {op:'pose',name:'windup',clip:'walk',time:0.5,channels:['rotation']}
  lib(capture)
  assert.equal(lib({op:'export',name:'windup'}).nodes[0].tracks.rotation[0][1],-90)
  assert.equal(arm.mesh.rotation.x,0)
  assert.equal(Timeline.time,0.4)
  assert.deepEqual(clip.animators,{})
  Animator.stackAnimations = () => {arm.mesh.position.x = 2;throw Error('failed')}
  assert.throws(()=>lib({...capture,overwrite:true}),/failed/)
  assert.equal(arm.mesh.position.x,0)
  assert.equal(Timeline.time,0.4)
  assert.equal(lib({op:'export',name:'windup'}).nodes[0].tracks.rotation[0][1],-90)
})

test('片段包含区间端点与原时刻，镜像、映射、倍速和位移比例最终走原生动画事务',()=>{
  const {bone,lib,animations,calls} = world()
  const arm = bone('left'), right = bone('right'), goal = bone('grip','root',0,0,true)
  const clip = new Animation({name:'walk',length:2});clip.add()
  clip.animators[arm.uuid] = {name:'left',rotation:[{time:0.55}],position:[{time:0.1}],scale:[{time:1}],
    interpolate(channel) {
      return channel === 'rotation' ? [30,20,Timeline.time * 360] : channel === 'scale' ? [1,2,3] : [Timeline.time,2,3]
    }}
  clip.animators[goal.uuid] = {name:'grip',position:[{time:0.55}],interpolate:()=>[5,0,1]}
  lib({op:'clip',name:'take',range:[0.25,0.75],clip:'walk',fps:4})
  assert.equal(Timeline.time,0.4)
  const data = lib({op:'export',name:'take'})
  assert.equal(data.duration,0.5)
  assert.deepEqual(data.nodes[0].tracks.rotation.map(k=>+k[0].toFixed(3)),[0,0.25,0.3,0.5])
  const apply = {op:'apply',name:'take',newClip:'rev',mirror:'x',map:{left:'right'},at:1,speed:2,scale:2}
  const preview = lib({...apply,op:'plan'})
  assert.deepEqual(preview.range,[1,1.25])
  assert.equal(preview.tracks,4)
  assert.equal(calls.undo,0)
  assert.equal(animations.length,1)
  assert.equal(lib(apply).keys,preview.keys)
  assert.equal(calls.finish,1)
  const target = animations[1], track = target.animators[right.uuid]
  assert.equal(target.length,1.25)
  assert.equal(track.rotation[1].time,1.125)
  assert.deepEqual(track.rotation[1].data_points[0],{x:30,y:-20,z:-180})
  assert.deepEqual(track.position[0].data_points[0],{x:-0.5,y:4,z:6})
  assert.deepEqual(track.scale[0].data_points[0],{x:1,y:2,z:3})
  assert.equal(target.animators[goal.uuid].position[0].get('x'),-10)
  const modify = {...apply,newClip:undefined,target:target.uuid}
  assert.throws(()=>lib({...modify,preview:true}),/replace:true/)
  assert.equal(lib({...modify,preview:true,replace:true}).replacements,preview.keys)
  assert.equal(calls.finish,1)
  lib({...modify,replace:true})
  assert.equal(calls.finish,2)
})

test('跨项目静止父坐标重定向、轴距比例、非零目标静止旋转与显式跳过',()=>{
  const {bone,lib,animations,groups} = world()
  const src = bone('wrist',bone('arm','root',0,Math.PI/2),4)
  src.mesh.position.x -= 1
  src.mesh.rotation.x -= Math.PI/4
  lib({op:'pose',name:'p',channels:['position','rotation']})
  groups.length = 0
  const target = bone('claw',bone('forearm'),8,Math.PI/2)
  const args = {op:'apply',name:'p',map:{arm:null,wrist:'claw'},newClip:'hold',retarget:'bind',scale:'bone'}
  lib(args)
  const track = animations[0].animators[target.uuid]
  assert.ok(Math.abs(track.position[0].get('y')+2) < 1e-8)
  assert.ok(Math.abs(track.position[0].get('x')) < 1e-8)
  const r = track.rotation[0].data_points[0]
  const got = new Three.Quaternion().setFromEuler(new Three.Euler(r.x*Math.PI/180,r.y*Math.PI/180,Math.PI/2+r.z*Math.PI/180,'ZYX'))
  const expected = new Three.Quaternion().setFromEuler(new Three.Euler(0,-Math.PI/4,0)).multiply(target.mesh.quaternion)
  assert.ok(1-Math.abs(got.dot(expected)) < 1e-8)
})

test('部分应用以源 UUID 筛选，跨中间轴 90 度保持连续，并可预查映射后的值',()=>{
  const {bone,lib,calls} = world()
  const arm = bone('arm'), shoulder = bone('upper')
  shoulder.mesh.fix_rotation.y = Math.PI/3
  const clip = new Animation({name:'reach',length:1});clip.add()
  clip.animators[arm.uuid] = {rotation:[{time:0}],position:[{time:0}],interpolate:c=>c==='position'?[0,0,0]:[0,60*Timeline.time,0]}
  clip.animators[shoulder.uuid] = {position:[{time:0}],interpolate:()=>[1,2,3]}
  lib({op:'clip',clip:'reach',name:'bend',fps:4})
  const args = {op:'plan',name:'bend',map:{arm:'upper'},bones:[arm.uuid],channels:['rotation'],retarget:'bind',newClip:'reach2',details:true}
  const result = lib(args)
  assert.equal(result.tracks,1)
  assert.equal(result.proposed[0].bone,shoulder.uuid)
  assert.deepEqual(result.proposed[0].keyframes.map(k=>Math.round(k.value[1])),[0,15,30,45,60])
  assert.throws(()=>lib({...args,bones:[arm.uuid,'arm']}),/重复/)
  assert.throws(()=>lib({...args,bone:'oops'}),/不支持字段/)
  assert.equal(calls.undo,0)
})

test('非法导入、键冲突、错误映射和超预算采样均不产生部分写入',()=>{
  const {bone,lib,calls} = world()
  const a = bone('a');bone('b')
  a.mesh.position.y = 1
  lib({op:'pose',name:'safe'})
  const bad = lib({op:'export',name:'safe'})
  bad.nodes[0].tracks.rotation[0][2] = Infinity
  assert.throws(()=>lib({op:'import',name:'safe',data:bad,overwrite:true}),/升序/)
  const args = {op:'apply',name:'safe',newClip:'bad'}
  assert.throws(()=>lib({...args,map:{a:'b'}}),/同一节点/)
  assert.throws(()=>lib({...args,map:{unknown:'a'}}),/map 源/)
  assert.throws(()=>lib({...args,mirror:'all'}),/mirror/)
  assert.throws(()=>lib({...args,scale:'bone'}),/轴距/)
  assert.throws(()=>lib({...args,preview:'false'}),/布尔/)
  a.locked = true
  assert.throws(()=>lib({...args,op:'plan'}),/锁定/)
  const clip = new Animation({name:'walk',length:2000});clip.add()
  Animator.MolangParser = {context:{}}
  Animator._last_values = {position:[1,2,3]}
  clip.animators[a.uuid] = {name:'a',rotation:[{time:0}],interpolate(){
    assert.equal(Animator.MolangParser.context.animation,clip)
    Animator._last_values.position = [0,0,0]
    throw Error('interpolate error')
  }}
  assert.throws(()=>lib({op:'clip',name:'oversize',clip:'walk'}),/预算/)
  assert.throws(()=>lib({op:'clip',name:'oops',clip:'walk',range:[1,2]}),/interpolate error/)
  assert.equal(Timeline.time,0.4)
  assert.deepEqual(Animator.MolangParser.context,{})
  assert.deepEqual(Animator._last_values,{position:[1,2,3]})
  assert.equal(lib({}).length,1)
  assert.equal(calls.undo,0)
})
