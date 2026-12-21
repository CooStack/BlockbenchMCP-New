import test from 'node:test'
import assert from 'node:assert/strict'
import {call} from '../desktop/native.js'
test('Hytale 条件、附件标识、伸缩与可见性字段',async()=>{
  const bone={name:'neck'},shape={name:'leaf'},track={visibility:[],addKeyframe(k){this.visibility.push(k)}}
  Object.assign(globalThis,{Format:{id:'free'},Project:{animations:[{name:'run',getBoneAnimator:()=>track}]},Cube:{all:[shape]},Group:{all:[bone]},Undo:{initEdit(){},finishEdit(){}},Canvas:{updateAll(){}}})
  await assert.rejects(call({name:'hytale'}),/Hytale/)
  Format.id='hytale_character'
  await call({name:'hytale',args:{items:[{id:'leaf',stretch:[2,1,1],shading_mode:'flat'}],pieces:{neck:true},clip:'run',visibility:[{bone:'neck',time:0,visible:false}]}})
  assert.deepEqual(shape.stretch,[2,1,1]);assert.equal(bone.is_piece,true);assert.equal(track.visibility[0].data_points[0].visibility,false)
  const run=args=>call({name:'hytale',args:{clip:'run',...args}})
  await assert.rejects(run({items:[{id:'leaf',shading_mode:'unknown'}]}),/items\[0\]\.shading_mode.*flat.*reflective/)
  await assert.rejects(run({items:[{id:'leaf',stretch:[1,2]}]}),/stretch.*\[x,y,z\]/)
  await assert.rejects(run({items:[{from:[1,2]}]}),/from.*to.*\[x,y,z\]/)
  await assert.rejects(run({items:[{from:[0,0,0],to:[1,1,1]}]}),/from.*to.*一个轴/)
  await assert.rejects(run({loop:true}),/loop.*once.*hold/)
  await assert.rejects(run({visibility:[{bone:'neck',time:-1}]}),/visibility\[0\]\.time.*非负/)
  await assert.rejects(run({visibility:[{bone:'neck',time:0}]}),/neck.*已有.*visibility\[0\]\.time/)
  assert.equal(track.visibility.length,1)
})
test('复制关键帧和追加粒子帧分别报告时间、特效名与冲突',async()=>{
  const key={channel:'position',time:1,getUndoCopy:()=>({})}
  const track={keyframes:[key],position:[key]}
  const fx={particle:[{time:1}],addKeyframe(k){this.particle.push(k)}}
  const clip={name:'run',animators:{neck:track,effects:fx}}
  Object.assign(globalThis,{Project:{animations:[clip]},Group:{all:[{name:'neck',uuid:'neck'}]},Undo:{initEdit(){},finishEdit(){}},Canvas:{updateAll(){}}})
  const copy=offset=>call({name:'copy_keys',args:{clip:'run',bone:'neck',offset}})
  await assert.rejects(copy(-2),/非负.*offset/)
  await assert.rejects(copy(0),/position.*冲突.*offset.*0\.001/)
  const add=items=>call({name:'effect',args:{clip:'run',items}})
  await assert.rejects(add([{time:-1}]),/items\[0\]\.time.*非负/)
  await assert.rejects(add([{time:2}]),/items\[0\]\.effect/)
  await assert.rejects(add([{time:1,effect:'spark'}]),/items\[0\]\.time.*冲突/)
  await add([{time:2,effect:'spark'},{time:2,effect:'smoke'}])
  assert.deepEqual(fx.particle[1].data_points.map(p=>p.effect),['spark','smoke'])
})
test('展示位区分格式限制和拼写错误；采样时长给出范围',async()=>{
  globalThis.Format={display_mode:false}
  const display=()=>call({name:'display',args:{slots:{bad:{}}}})
  await assert.rejects(display(),/格式不支持.*slots/)
  Format.display_mode=true
  await assert.rejects(display(),/slots.*bad.*gui.*thirdperson_lefthand/)
  await assert.rejects(call({name:'fps',args:{ms:99}}),/ms.*100.*3000.*毫秒/)
})
