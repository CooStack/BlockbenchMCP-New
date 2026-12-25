import test from 'node:test'
import assert from 'node:assert/strict'
import { Object3D } from 'three'
import { generateMotion, registerGenerate } from '../desktop/generate.js'
import { motion } from '../desktop/motion.js'

const close = (actual,expected) => assert.ok(Math.abs(actual-expected)<1e-7,`${actual} ≠ ${expected}`)
const at = (track,t) => track.keyframes.find(k=>Math.abs(k.time-t)<1e-8).value
const generate = args => generateMotion('generate',{name:'test',bone:'tail1',...args}).tracks[0]

function world() {
  const groups = ['tail1','tail2','torso','left_foot','right_foot'].map(name=>({name,uuid:`#${name}`,origin:[0,0,0]}))
  const controls = ['left','right'].map(side => ({type:'null_object',name:`${side}_ik`,uuid:`#${side}_ik`,
    position:[0,2,0],ik_target:`#${side}_foot`,parent:'root'}))
  const undo=[]
  class Clip {
    static all=[]
    constructor(options) { Object.assign(this,options); this.uuid='#'+this.name; this.animators={} }
    add() { Clip.all.push(this) }
    getBoneAnimator(group) {
      return this.animators[group.uuid] ??= {rotation:[],position:[],scale:[],addKeyframe(input) {
        const key={...input,set(a,x){this.data_points[0][a]=x},get(a){return this.data_points[0][a]}}
        this[input.channel].push(key)
        return key
      }}
    }
  }
  Object.assign(globalThis,{Animation:Clip,Project:{groups,elements:controls},Format:{animation_mode:true,id:'geckolib_model'},
    NullObject:{all:controls},Group:{all:groups},Undo:{initEdit(){undo.push('init')},finishEdit(){undo.push('finish')}}})
  const ops={motion:{run:motion}}
  registerGenerate({add:(name,help,run)=>{ops[name]={help,run}},info:data=>({data}),ops})
  return {ops,undo,groups,controls}
}

test('目录示例默认只读，提交调用原生 motion；同刻替换需显式授权',()=>{
  const {ops,undo}=world()
  for(const op of [ops.generate,ops.gait]) {
    const args=JSON.parse(op.help.match(/示例：(.*)/)[1])
    const plan=op.run(args).data
    assert.equal(plan.op,'plan')
    assert.ok(plan.items.length>=2)
    const applied=op.run({...args,op:'apply'}).data
    assert.equal(applied.keys,plan.keys)
    assert.equal(applied.name,plan.name)
    const {name,...rest}=args
    const request={...rest,animation_id:applied.animation_id}
    assert.throws(()=>op.run(request),/replace:true/)
    assert.equal(op.run({...request,replace:true}).data.items[0].replace,plan.items[0].keys)
    assert.equal(Animation.all.at(-1).animators[op===ops.gait?'#left_ik':'#tail1'][op===ops.gait?'position':'rotation'][0].easing,'linear')
  }
  assert.deepEqual(undo,['init','finish','init','finish'])
})

test('多骨波形独立振幅和相位，保持首末一致；展开可延迟，连续旋转保留圈数',()=>{
  const {tracks}=generateMotion('generate',{name:'tail',mode:'wave',bones:['a','b'],amplitude:[10,20],phaseDelay:0.25,axis:'z'})
  close(at(tracks[0],0.25)[2],10); close(at(tracks[1],0)[2],-20)
  for (const t of tracks) close(at(t,0)[2],at(t,1)[2])
  const delayed=generateMotion('generate',{name:'open',mode:'stagger',bones:['a','b'],phaseDelay:0.2,amplitude:2})
  close(at(delayed.tracks[1],0.2)[1],0); close(at(delayed.tracks[0],0.8)[1],2)
  close(at(generate({mode:'rotate',amplitude:720}),1)[1],720)
})

test('弹簧、回弹有衰减，噪声可复现，基础姿态可单独设定',()=>{
  const spring=generate({mode:'spring',period:0.5,damping:3,base:[1,2,3]})
  assert.deepEqual(at(spring,0),[1,3,3]); close(at(spring,0.5)[1],2+Math.exp(-1.5))
  const recoil=generate({mode:'recoil',period:0.5})
  close(at(recoil,0)[1],0); assert.ok(at(recoil,0.125)[1]>at(recoil,0.625)[1])
  assert.deepEqual(generate({mode:'noise',seed:6}),generate({mode:'noise',seed:6}))
  assert.notDeepEqual(generate({mode:'noise',seed:6}),generate({mode:'noise',seed:7}))
})

test('路径按实际弧长分配时间，折线转角不被吃掉，支持 Bézier IK 位移',()=>{
  const points=[[0,0,0],[1,0,0],[1,2,0]]
  const track=generate({mode:'path',points,fps:5,start:0.5})
  assert.deepEqual(at(track,0.5+1/3),points[1]); close(at(track,1.1)[1],0.8)
  const path=generateMotion('generate',{name:'reach',mode:'path',points,interpolation:'bezier',controller:'hand'}).tracks[0]
  assert.equal(path.controller,'hand'); assert.equal(path.channel,'position')
  assert.deepEqual(at(path,1),points[2]); assert.ok(at(path,0.5)[0]<1)
})

test('拖尾和惯性取实际驱动姿态，并在成功与求值失败时恢复时间、空轨和骨姿',()=>{
  const {groups}=world()
  const mesh=groups[2].mesh=new Object3D()
  mesh.fix_rotation=mesh.rotation.clone(); mesh.rotation.y=0.5
  const clip=new Animation({name:'driver',length:1}); clip.add()
  Object.assign(globalThis,{Timeline:{time:0.3},Canvas:{scene:new Object3D()},Animator:{showDefaultPose(){},stackAnimations(){
    clip.animators.temp={}; mesh.rotation.y=Math.PI*Timeline.time/2; mesh.position.x=4*Timeline.time
  }}})
  const source={clip:'driver',bone:'torso'}
  const drag=generate({mode:'drag',source,lag:0.2}), inertia=generate({mode:'inertia',source,lag:0.2})
  close(at(drag,1)[1],90*(1-0.2*(1-Math.exp(-5))))
  close(at(inertia,1)[1],at(drag,1)[1]-90)
  mesh.fix_position=mesh.position.clone()
  const move=generate({mode:'drag',source:{...source,channel:'position',axis:'x'},axis:'x',channel:'position',lag:0.2})
  close(at(move,1)[0],4*(1-0.2*(1-Math.exp(-5))))
  assert.equal(Timeline.time,0.3); assert.equal(mesh.rotation.y,0.5); assert.deepEqual(clip.animators,{})
  Animator.stackAnimations=()=>{mesh.rotation.y=3; throw Error('sample failure')}
  assert.throws(()=>generate({mode:'drag',source}),/sample failure/)
  assert.equal(Timeline.time,0.3); assert.equal(mesh.rotation.y,0.5)
})

test('多足步态优先使用已有 IK，支撑段抵消匀速前移，精确保留接触和最高点',()=>{
  const {ops}=world()
  const args={name:'walk',duration:1.2,legs:[{foot:'left_foot'},{controller:'right_ik',phase:0.5,lift:2}],stride:6,
    lift:1,stanceRatio:0.62,ground:1,body:'torso',bob:0.3,sway:0.2,roll:10,allowTranslation:true}
  const {loop,tracks}=generateMotion('gait',args)
  const {data}=ops.gait.run(args)
  close(data.speed,5)
  assert.deepEqual(data.items[1].stance,[[0,0.144],[0.6,1.2]])
  assert.equal(loop,'loop'); assert.equal(tracks.length,4); assert.equal(tracks[0].controller,'#left_ik')
  for(const t of tracks) for(const i of [0,1,2]) close(at(t,0)[i],at(t,1.2)[i])
  for(const {time,value} of tracks[0].keyframes.filter(k=>k.time<=0.744)) {
    close(value[2]-5*time,-1.86); close(value[1],-1)
  }
  close(at(tracks[0],0.744)[1],-1); close(at(tracks[0],0.972)[1],0)
  close(at(tracks[1],0.372)[1],1); close(at(tracks[3],0.3)[2],10)
})

test('八足任意相位可分页检查，非根级明确提示，不接受绝对着地高度',()=>{
  const {ops,controls}=world()
  const legs=Array.from({length:8},(_,i)=>{
    const name=`ik${i}`
    controls.push({name,uuid:name,ik_target:`tip${i}`,position:[0,0,0],parent:i===7?{name:'torso'}:'root'})
    return {controller:name,phase:i/8}
  })
  const args={legs,name:'eight',direction:[1,0],start:0.25}
  assert.equal(ops.gait.run(args).data.next,6)
  const page=ops.gait.run({...args,offset:6}).data
  assert.equal(page.next,null); assert.equal(page.items.length,2)
  assert.deepEqual(page.items[0].stance,[[0.5,1.1]])
  assert.match(page.items[1].warning,/父级/)
  assert.throws(()=>ops.gait.run({...args,ground:0}),/直属根级/)
})

test('缺失 IK、极点、歧义、锁定和重复引用在预演阶段处理',()=>{
  const {ops,undo,controls}=world()
  const run=(leg,rest={})=>ops.gait.run({name:'walk',legs:[leg],...rest})
  assert.throws(()=>run({foot:'torso'}),/没有 IK/)
  assert.equal(run({foot:'torso'},{allowTranslation:true}).data.items[0].target,'torso')
  controls.push({name:'pole',uuid:'pole'},{...controls[0],uuid:'other',name:'another'})
  assert.throws(()=>run({controller:'pole'}),/没有 IK/)
  assert.throws(()=>run({foot:'left_foot'}),/多个 IK/)
  controls[0].locked=true
  assert.throws(()=>run({controller:'left_ik'}),/已锁定/)
  assert.throws(()=>run({},{legs:[{controller:'right_ik'},{foot:'right_foot'}]}),/重复/)
  assert.deepEqual(undo,[])
})

test('预算、格式、同名骨、非法操作、未知字段提前拒绝，不写任何动画',()=>{
  const {ops,undo}=world()
  const run=extra=>ops.generate.run({name:'test',mode:'wave',bone:'tail1',...extra})
  assert.throws(()=>run({period:0.01}),/提高 fps/)
  assert.throws(()=>run({duration:300}),/预算/)
  assert.throws(()=>run({amplitude:[1,2]}),/数组长度/)
  assert.throws(()=>run({mode:'path',points:[[0,0,0],[0,0,0]]}),/路径/)
  assert.throws(()=>run({op:'edit'}),/plan、apply/)
  assert.throws(()=>run({op:'apply',seed:7}),/不支持字段/)
  assert.throws(()=>run({bone:'missing'}),/找不到骨骼/)
  assert.throws(()=>run({replace:'false'}),/布尔/)
  Format.animation_mode=false
  assert.throws(()=>run({}),/不支持动画/)
  assert.deepEqual(undo,[])
})
