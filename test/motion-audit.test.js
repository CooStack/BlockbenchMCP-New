import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {registerMotionAudit} from '../desktop/motion-audit.js'
import {info,nativeResult} from '../desktop/results.js'
import {constraintKey} from '../desktop/constraints.js'

function scene() {
  const root = new THREE.Object3D()
  root.position.set(3,20,5)
  root.scale.setScalar(2)
  root.rotation.z=0.3
  const groups=[], elements=[]
  function node(name,parent,mesh=new THREE.Object3D(),type='group') {
    const value={name,uuid:`id:${name}`,parent:parent??'root',mesh,type}
    ;(parent?.mesh??root).add(mesh)
    ;(type==='group'?groups:elements).push(value)
    mesh.fix_position=mesh.position.clone()
    mesh.fix_rotation=mesh.rotation.clone()
    return value
  }
  const cube=(name,parent,w=1,h=1,d=1)=>node(name,parent,new THREE.Mesh(new THREE.BoxGeometry(w,h,d)),'cube')
  const body=node('body'), foot=node('foot',body)
  const clip={name:'walk',uuid:'clip1',length:1,animators:{},run(){}}, next={...clip,name:'idle',uuid:'clip2',animators:{}}
  const project={model_3d:root,groups,elements,animations:[clip,next]}
  Object.assign(globalThis,{THREE,Project:project,Group:{all:groups},Canvas:{scene:root},Animation:{selected:next},Timeline:{time:12},Animator:{
    showDefaultPose() {
      for (const {mesh} of [...groups,...elements]) {
        mesh.position.copy(mesh.fix_position); mesh.rotation.copy(mesh.fix_rotation); mesh.scale.setScalar(1)
      }
    },
    stackAnimations([anim],_,__,options) {
      assert.equal(options.effects,false)
      anim.animators.created={keyframes:[]}
      foot.mesh.pre_rotation=foot.mesh.rotation.clone()
      anim.run(Timeline.time)
    }
  }})
  let run
  registerMotionAudit({add(id,help,handler){
    assert.equal(id,'motion_audit');assert.match(help,/例：/);run=handler
  },find(list,id,field){
    const matches=list.filter(n=>n.uuid===id||n.name===id)
    if (matches.length!==1) throw Error(`${field} 名称或 UUID 不唯一`)
    return matches[0]
  },info})
  const inspect = args=>run({clip:'walk',...args}).data
  return {body,foot,node,cube,clip,next,inspect}
}

test('非网格关键帧与接触边界、局部测点、补偿移动、单刻命中、翻页与只读恢复',()=>{
  const {body,foot,clip,inspect}=scene()
  clip.animators[foot.uuid]={keyframes:[{time:0.225}]}
  clip.run=t=>{
    body.mesh.position.z=5*t
    foot.mesh.position.x=t===0.225 ? 1 : 0
    foot.mesh.position.y=t
    foot.mesh.rotation.z=Math.PI/2
  }
  const args={fps:4,contacts:[
    {bone:'foot',range:[0.13,0.31],velocity:[0,0,-5]},
    {bone:'foot',range:[0.13,0.31],velocity:[0,0,-5],axes:'y',tolerance:0.1},
    {bone:'foot',range:[0.225,0.225],target:'body',point:[0,1,0],targetPoint:[0,0.225,0]}
  ],limit:1}
  const report=inspect(args)
  assert.equal(report.samples,8)
  assert.equal(report.total,2)
  assert.equal(report.next,1)
  assert.equal(report.peaks.contact.value,0)
  assert.deepEqual(report.reviewTimes,[0.225])
  assert.equal(report.items[0].value,1)
  assert.equal(report.items[0].from,0.225)
  assert.equal(report.items[0].to,0.225)
  assert.equal(report.items[0].type,'slip')
  const page=inspect({...args,offset:1})
  assert.equal(page.next,null)
  assert.equal(page.items[0].value,0.18)
  assert.equal(page.items[0].contact,1)
  assert.equal(Timeline.time,12)
  assert.equal(foot.mesh.position.x,0)
  assert.equal('pre_rotation' in foot.mesh,false)
  assert.deepEqual(Object.keys(clip.animators),[foot.uuid])
  assert.deepEqual(inspect(args),report)
})

test('三次移动差分与旋转短弧，合并每个超限区间，按 UUID 限定骨骼',()=>{
  const {foot,clip,inspect}=scene()
  clip.run=t=>{
    foot.mesh.position.x=t**3
    foot.mesh.rotation.y=(179+2*t-(t>0.5 ? 360 : 0))*Math.PI/180
  }
  const result=inspect({fps:4,bones:[foot.uuid],thresholds:{speed:1,jerk:5,acceleration:4,velocityJump:1}})
  assert.equal(result.bones,1)
  assert.equal(result.peaks.speed.value,2.3125)
  assert.equal(result.peaks.angularSpeed.value,2)
  assert.equal(result.peaks.acceleration.value,4.5)
  assert.equal(result.peaks.jerk.value,6)
  assert.equal(result.items.find(v=>v.type==='speed').from,0.75)
  assert.equal(result.items.find(v=>v.type==='speed').to,1)
  assert.deepEqual(result.items.map(v=>v.type).sort(),['acceleration','jerk','speed','velocityJump'])
})

test('角速度反向可定位；重复骨名回执保留 UUID，输出复查建议',()=>{
  const {body,foot,clip,inspect}=scene()
  body.name=foot.name
  clip.run=t=>{foot.mesh.rotation.z=Math.PI*Math.abs(t-0.5)}
  const result=inspect({fps:8,thresholds:{angularJump:100}})
  assert.equal(result.items[0].value,360)
  assert.equal(result.items[0].bone,`foot#${foot.uuid}`)
  assert.equal(result.items[0].time,0.625)
  assert.equal(result.hints.length,1)
})

test('循环比较姿态、速度与角速度；完整旋转连续；过渡检查下一段的首帧及出发速度',()=>{
  const {clip,next,foot,inspect}=scene()
  clip.loop='loop'
  clip.run=t=>{foot.mesh.position.x=t*(1-t);foot.mesh.rotation.x=2*Math.PI*t}
  next.run=t=>{foot.mesh.position.x=2-t;foot.mesh.rotation.x=Math.PI/2;foot.mesh.scale.y=1.5}
  const args={fps:8,nextClip:'idle',bones:['foot']}
  const report=inspect(args)
  assert.deepEqual(report.items.map(i=>i.type),['loop.velocity','transition.position','transition.angle','transition.scale','transition.angularVelocity'])
  assert.equal(report.peaks['loop.velocity'].value,2)
  assert.equal(report.peaks['transition.velocity'].value,0)
  assert.equal(report.peaks['transition.angularVelocity'].value,360)
  assert.equal(report.peaks['transition.angle'].value,90)
  assert.equal(report.peaks['transition.scale'].value,0.5)
  assert.equal(inspect({range:[0,0.4]}).loop,false)
  assert.deepEqual(next.animators,{})
  assert.equal(Animation.selected,next)
  assert.equal(nativeResult('motion_audit',info(report)).truncated,undefined)
})

test('穿透采用动画后的方盒分离轴，排除同父和指定搭接，支持旋转、缩放、隐藏与关键帧',()=>{
  const {body,foot,clip,inspect,cube}=scene()
  const a=cube('a',body,4,0.4,1), b=cube('b',foot,4,0.4,1)
  cube('same-parent',body,4,0.4,1)
  const hidden=cube('hidden',foot,8,8,8);hidden.mesh.visible=false
  clip.run=t=>{
    a.mesh.rotation.z=b.mesh.rotation.z=Math.PI/4
    const gap=t===0.25?0.2:t===0.5?0.4:0.8
    b.mesh.position.set(-gap*Math.SQRT1_2,gap*Math.SQRT1_2,0)
  }
  const args={fps:4,ignorePairs:[['b','same-parent']]}
  const report=inspect(args)
  assert.equal(report.total,1)
  assert.equal(report.items[0].type,'penetration')
  assert.equal(report.items[0].from,0.25)
  assert.equal(report.items[0].to,0.25)
  assert.equal(report.items[0].value,0.2)
  assert.equal(inspect({...args,thresholds:{penetration:0.21}}).total,0)
  assert.equal(inspect({collisions:false}).total,0)
  assert.equal(inspect({cubes:['a','same-parent']}).total,0)
  assert.equal(inspect({cubes:['a','b'],fps:4}).total,1)
  clip.run=()=>{body.mesh.scale.set(2,1,1);foot.mesh.rotation.z=Math.PI/4}
  assert.ok(inspect({cubes:['a','b']}).peaks.penetration.value>0)
})

test('检查激活 IK 超距和最终末端偏差，区分未启用及故障链；约束后采样',()=>{
  const {body,foot,clip,inspect,node}=scene()
  const goal=node('goal',null,new THREE.Object3D(),'null_object')
  goal.ik_target=foot.uuid
  goal.constructor={animator:{getIKChain:()=>({bones:[body,foot]})}}
  clip.run=t=>{
    assert.equal(Animation.selected,clip)
    goal.mesh.position.x=1+t
    foot.mesh.position.x=3
  }
  Project[constraintKey]=[{id:'slide',bone:foot.uuid,type:'limit_position',axes:'x',max:[1,null,null]}]
  assert.equal(inspect().activeIK,0)
  clip.animators[goal.uuid]={position:[{}],keyframes:[{time:0}]}
  const report=inspect({fps:10})
  assert.equal(report.activeIK,1)
  assert.equal(report.peaks.reach.value,1)
  assert.equal(report.peaks.ikGap.value,1)
  assert.equal(report.items[0].from,0.1)
  assert.equal(report.items[0].to,1)
  assert.equal(report.items[0].other,'foot')
  assert.equal(report.total,2)
  goal.constructor.animator.getIKChain=()=>null
  assert.throws(()=>inspect(),/骨链/)
})

test('输入错误、工作预算及求值异常均不改变时间轴、动画器或姿态',()=>{
  const {foot,clip,next,inspect}=scene()
  for(const args of [{fps:121},{fps:1.2},{limit:101},{offset:-1},{collisions:1},{range:[0,2]},{bones:[]},{thresholds:{typo:0}},{thresholds:{step:-1}},{contact:[]},{contacts:[{bone:'foot',tolerances:1}]},
    {contacts:[{bone:'foot',range:[0,0]}]},{contacts:[{bone:'foot',axes:'zz'}]},{contacts:[{bone:'foot',point:[1,2]}]}]) assert.throws(()=>inspect(args))
  clip.length=100
  assert.throws(()=>inspect(),/1201/)
  clip.length=1
  next.run=t=>{foot.mesh.position.x=8;if (t>0) throw Error('采样中断')}
  assert.throws(()=>inspect({nextClip:'idle'}),/采样中断/)
  assert.equal(Timeline.time,12)
  assert.equal(Animation.selected,next)
  assert.deepEqual(clip.animators,{})
  assert.deepEqual(next.animators,{})
  assert.equal('pre_rotation' in foot.mesh,false)
  assert.equal(foot.mesh.position.x,0)
})
