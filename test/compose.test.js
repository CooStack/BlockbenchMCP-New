import test from 'node:test'
import assert from 'node:assert/strict'
import { registerCompose, composeMotion } from '../desktop/compose.js'
import { motion } from '../desktop/motion.js'
import { info } from '../desktop/results.js'

const key = (time,x)=>({time,data_points:[{x,y:0,z:0}]})
function source(id, curves) {
  const animators={}
  for (const [node, tracks] of Object.entries(curves)) {
    const animator = animators[node]={interpolate(channel) {
      assert.equal(this,animator)
      Animator._last_values[channel] = 'changed'
      return tracks[channel](Timeline.time)
    }}
    for (const ch of Object.keys(tracks)) animator[ch]=[key(0,0),key(1,1)]
  }
  return {name:`animation.${id}`,uuid:id,animators,length:1}
}
function setup() {
  const root={name:'body',uuid:'body-x'}, arm={name:'arm',uuid:'a',parent:root}, hand={name:'hand',uuid:'h',parent:arm}
  globalThis.Group={all:[root,arm,hand]}
  globalThis.NullObject={all:[{name:'goal',uuid:'g'}]}
  globalThis.Format={animation_mode:true,id:'free'}
  globalThis.Timeline={time:5.4}
  globalThis.Animator={_last_values:{old:1}}
  const base=source('base',{'body-x':{position:t=>[t*2,0,0]},a:{rotation:t=>[360*t,0,0],scale:()=>[2,2,2]},h:{rotation:()=>[10,0,5]}})
  const wave=source('wave',{a:{rotation:()=>[40,0,0],scale:()=>[3,2,1]},h:{rotation:()=>[25,0,5]},g:{position:t=>[0,t,0]}})
  globalThis.Project={animations:[base,wave]}
  globalThis.Animation=class {
    static all=Project.animations
    constructor(spec){Object.assign(this,spec); this.animators={}; this.uuid='created'}
    add(){Project.animations.push(this)}
    getBoneAnimator(node){
      return this.animators[node.uuid]??={position:[],scale:[],rotation:[],addKeyframe(options){
        const k={...options,set(axis,value){this.data_points[0][axis]=value}}
        this[k.channel].push(k)
        return k
      }}
    }
  }
  globalThis.Undo={started:0,finished:0,initEdit(){this.started++},finishEdit(){this.finished++}}
  const ops={motion:{run:motion}}
  registerCompose({add:(name,help,run)=>{ops[name]={help,run}},ops,info})
  return {base,wave,...ops.compose}
}
const at = (track,time)=>track.keyframes.find(k=>k.time===time).value
const args = {name:'result',fps:4,layers:[{clip:'base'}]}

test('预演中文示例，分层按遮罩和淡入淡出计算加权叠加；不改源动画和时间轴',()=>{
  const {run,help,base}=setup()
  const spec=JSON.parse(help.split('\n')[1].split('：')[1]);spec.layers[0].clip=base.name
  const before=JSON.stringify(base),saved=Animator._last_values
  const {data}=run(spec)
  assert.equal(data.name,'animation.mix')
  assert.equal(data.tracks,4)
  assert.ok(data.removed>0)
  const {tracks}=composeMotion(spec)
  const arm=tracks.find(t=>t.bone==='a'&&t.channel==='rotation')
  assert.equal(at(arm,0.2)[0],72)
  assert.ok(Math.abs(at(arm,0.6)[0]-252)<1e-7)
  assert.equal(at(tracks.find(t=>t.bone==='h'),0.6)[0],32.5)
  assert.deepEqual(at(tracks.find(t=>t.channel==='scale'),0.6),[5.6,3.8,2])
  assert.equal(at(arm,1)[0],360)
  assert.equal(at(arm,2)[0],720)
  assert.equal(JSON.stringify(base),before)
  assert.equal(Timeline.time,5.4)
  assert.equal(Animator._last_values,saved)
  assert.deepEqual(saved,{old:1})
  assert.equal(Undo.started,0)
})

test('分段倒放、停顿、重复、源区间及非网格关键帧反求',()=>{
  const {base}=setup()
  base.animators['body-x'].position.push(key(0.625,1.25))
  const {tracks:[track]}=composeMotion({...args,layers:[{clip:'animation.base',channels:['position'],start:0.5,range:[0.25,0.75],duration:2,repeat:2,timeMap:[[0,1],[0.5,0],[1,0]]}]})
  assert.deepEqual(at(track,0),[0,0,0])
  assert.equal(at(track,0.5)[0],1.5)
  assert.equal(at(track,0.625)[0],1.25)
  assert.equal(at(track,1.25)[0],0.5)
  assert.equal(at(track,1.5)[0],1.5)
  assert.equal(at(track,2.5)[0],0.5)
})

test('覆盖遵循层序、启用开关和通道遮罩，控制器以 position 写入原生 motion，仅一次撤销',()=>{
  const {run,base,wave}=setup()
  const spec={...args,layers:[{clip:'base'},{enabled:false,clip:'absent'},{clip:'wave',bones:['arm','goal'],channels:['position','rotation'],weight:0.5}]}
  const before=JSON.stringify([base,wave])
  const {data}=run({...spec,op:'apply'})
  assert.equal(data.created,true)
  assert.equal(data.tracks,5)
  const {animators}=Project.animations.at(-1)
  assert.equal(animators.a.rotation[2].data_points[0].x,110)
  assert.equal(animators.h.rotation[2].data_points[0].x,10)
  assert.equal(animators.g.position[2].data_points[0].y,0.25)
  assert.equal(JSON.stringify([base,wave]),before)
  assert.equal(Undo.started,1);assert.equal(Undo.finished,1)
  assert.throws(()=>run(spec),/已存在/)
  assert.equal(Undo.started,1)
})

test('限误差简化保留短促运动、曲线节点和钉住的接触时刻',()=>{
  const {base}=setup()
  const peak=t=>Math.max(0,1-Math.abs(t-0.387)*90)
  const src=base.animators['body-x']
  src.position.push(key(0.387,1));src.interpolate=()=>[peak(Timeline.time),Timeline.time**2,0]
  const spec={...args,fps:30,pins:[0.61],layers:[{clip:'base',channels:['position']}]}
  const full=composeMotion(spec).tracks[0]
  const result=composeMotion({...spec,tolerance:0.02}).tracks[0]
  assert.ok(result.keyframes.length<full.keyframes.length)
  assert.equal(at(result,0.387)[0],1)
  assert.deepEqual(at(result,0.61),at(full,0.61))
  for (const {time,value} of full.keyframes) {
    const j=result.keyframes.findIndex(k=>k.time>=time)
    if (j===0) continue
    const {time:a,value:x}=result.keyframes[j-1],{time:b,value:y}=result.keyframes[j]
    value.forEach((n,i)=>assert.ok(Math.abs(x[i]+(y[i]-x[i])*(time-a)/(b-a)-n)<=0.02))
  }
})

test('全零权重不激活控制器；相邻层可用分数秒，硬切两侧补样',()=>{
  const {run,base}=setup()
  const spec={...args,layers:[{clip:'base',start:1/3,duration:1/3,channels:['position']},{clip:'wave',weight:0}]}
  assert.equal(run(spec).data.tracks,1)
  assert.match(run({...args,layers:[{clip:'wave'}]}).data.warning,/整段 IK/)
  const track=base.animators['body-x']
  track.position[0].interpolation='step'
  track.position.push(key(0.435,1))
  track.interpolate=()=>[Number(Timeline.time>=0.435),0,0]
  const [out]=composeMotion({...args,tolerance:0.01}).tracks
  assert.equal(at(out,0.433)[0],0)
  assert.equal(at(out,0.435)[0],1)
})

test('参数错误、超量和不支持的通道在写入前拒绝，采样失败恢复上下文',()=>{
  const {run,base}=setup()
  for (const [input,expected] of [
    [{op:'bad'},/op/],[{fps:0},/fps/],[{bogus:1},/未知/],[{pins:[0.6,0.6001]},/间隔/],
    [{layers:[]},/layers/],[{layers:[{enabled:false}]},/启用/],[{tolerance:-1},/tolerance/],
    [{layers:[{clip:'base',timeMap:[[0,1],[0,0]]}]},/timeMap/],[{layers:[{clip:'base',weight:2}]},/weight/],
    [{layers:[{clip:'base',range:[0,2]}]},/range/],[{layers:[{clip:'base',duration:4000}]},/4096/],
    [{layers:[{clip:'base',bones:['bad']}]},/bones/],[{layers:[{clip:'base',channels:['bad']}]},/channels/],
    [{layers:[{clip:'base',mode:'bad'}]},/mode/],[{layers:[{clip:'base',fadeIn:2}]},/淡入/]
  ]) assert.throws(()=>run({...args,op:'apply',...input}),expected)
  base.animators.a.rotation_global=true
  assert.throws(()=>run(args),/全局旋转/)
  base.animators.a.rotation_global=false
  const p=base.animators.a.rotation[0].data_points[0]
  p.x='query.foo';assert.throws(()=>run(args),/表达式/);p.x=0
  base.animators.a.interpolate=()=>{throw Error('模拟异常')}
  assert.throws(()=>run({...args,op:'apply'}),/模拟异常/)
  assert.equal(Timeline.time,5.4);assert.deepEqual(Animator._last_values,{old:1})
  assert.equal(Undo.started,0);assert.equal(Project.animations.length,2)
})
