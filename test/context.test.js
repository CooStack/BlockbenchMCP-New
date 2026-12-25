import test from 'node:test'
import assert from 'node:assert/strict'
import {createJournal,revisionDiff} from '../desktop/context.js'
import {call} from '../desktop/native.js'

test('增量区分同 ID 不同类别，跟踪父级和像素变化，不返回位图',()=>{
  const a={elements:[{uuid:'a',name:'A'}],textures:[{uuid:'a',source:'bitmap'}],outliner:[{uuid:'g',children:['a']}]}
  const b=structuredClone(a)
  b.textures[0].source='pixels';b.elements[0].selected=true;b.outliner[0].children=[];b.outliner.push('a')
  const changes=revisionDiff(a,b)
  assert.deepEqual(changes.map(r=>[r.kind,r.fields]),[['elements',['parent','order']],['textures',['source']]])
  assert.doesNotMatch(JSON.stringify(changes),/pixels|bitmap/)
})

test('日志按工程隔离，拒绝过期、越界版本与重载后的断档',()=>{
  const p={},log=createJournal(),state=version=>JSON.stringify({name:String(version)})
  for(let i=1;i<=17;i++) log.record(p,{version:i,content:state(i)},i+1,state(i+1))
  assert.equal(log.read(p,'2',18).length,16)
  assert.deepEqual(log.read(p,18,18),[])
  assert.throws(()=>log.read(p,'1',18),/过期/)
  assert.throws(()=>log.read({},2,18),/过期/)
  for(const value of [[2],19,null,-1]) assert.throws(()=>log.read(p,value,18),/since/)
})

test('局部查询按旋转后包围盒、动画、材料、约束、IK 和父子关系筛选',async()=>{
  const parent={type:'group',uuid:'parent',name:'joint',rotation:[0,0,90],origin:[0,0,0],parent:'root'}
  const box={type:'cube',name:'box',uuid:'a',parent,from:[0,0,0],to:[2,1,1],faces:{north:{texture:'t'}}}
  const other={...box,uuid:'b',name:'other',parent:'root',faces:{},from:[0.5,1,0],to:[1,2,1]}
  globalThis.Project={groups:[parent],elements:[box,other,{uuid:'ik',type:'null_object',ik_target:'parent'}],textures:[{uuid:'t',name:'skin'}],
    animations:[{uuid:'anim',animators:{parent:{keyframes:[{}]}}}],blockbench_new_constraints:[{bone:'parent'}]}
  const query=async args=>(await call({name:'context',args})).data
  const data=await query({target:'joint',near:0.6})
  assert.equal(data.bounds.min[0],-1);assert.equal(data.bounds.max[1],2)
  assert.deepEqual(data.items.map(x=>x.relation),['child','constraint','ik','clip','texture','nearby'])
  Project.animations[0].animators.ik={keyframes:[{}],name:'sole'}
  const clips=await query({target:'joint',include:['animations']})
  assert.equal(clips.items[1].via,'driver');assert.equal(clips.items[1].bone,'sole')
  assert.equal((await query({target:'box',limit:1})).items[0].relation,'ancestor')
  assert.equal((await query({region:[[-1,0,0],[0,1,1]],texture:'skin'})).items[0].uuid,'a')
  await assert.rejects(query({target:'box',since:'1'}),/不适用/)
})
