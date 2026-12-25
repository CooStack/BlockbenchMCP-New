import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {strandSpec} from '../desktop/strand.js'
import {simulate} from '../desktop/pendulum.js'
import {call,catalog} from '../desktop/native.js'
import {nativeQuery} from '../desktop/queries.js'

const examples=[...readFileSync(new URL('../docs/procedural.md',import.meta.url),'utf8').matchAll(/```json\n(.+)\n```/g)].map(m=>JSON.parse(m[1]))
const [tail,hammer,material]=examples
const run=async(name,args)=>(await call({name,args},'test',{revision:'1'})).data
function scene(){
  Object.assign(globalThis,{Project:{texture_width:128,texture_height:128},Format:{id:'free',animation_mode:true},Texture:{all:[]},Group:{all:[]},Animation:{all:[]},Cube:{all:[]},Outliner:{elements:[]}})
}

test('仅预演免版本检查，目录可按功能找到且拒绝未知字段',async()=>{
  scene()
  for(const name of ['strand','surface','pendulum']){
    assert.ok(catalog({name}).text.includes('apply'))
    for(const op of [undefined,'plan','apply','other']) assert.equal(nativeQuery(name,{op}),!op||op==='plan')
    await assert.rejects(run(name,{typo:true}))
  }
})

test('灰模和彩色预演，静态弯角不建多余骨组，折返和受限格式拒绝',async()=>{
  scene()
  const plan=await run('strand',tail)
  assert.equal(plan.canApply,true);assert.equal(plan.added,10);assert.equal(plan.groups,10);assert.equal(plan.keys,330)
  assert.equal(plan.contacts.coplanar,0);assert.equal(plan.unwrapped,0)
  assert.equal(Group.all.length+Texture.all.length+Cube.all.length+Animation.all.length,0)
  const horn={name:'horn',points:[[0,0,0,3],[1,4,0,1.5],[4,7,1,0]],twist:53}
  const staticPlan=await run('strand',horn)
  assert.equal(staticPlan.groups,0);assert.equal(staticPlan.keys,0);assert.ok(staticPlan.added>=2)
  await assert.rejects(run('strand',{...horn,points:[[0,0,0,1],[0,5,0,1],[0,1,0,1]]}),/折返/)
  await assert.rejects(run('strand',{...horn,segments:1}),/segments/)
  await assert.rejects(run('strand',{...horn,lag:0.2}),/sway/)
  await assert.rejects(run('strand',{...tail,texture:'old'}),/互斥/)
  Format.id='java_block';await assert.rejects(run('strand',horn),/自由旋转/)
})

test('改变细分后保持根尖相位、幅度和首尾逐键闭合；每个截面都经过',()=>{
  for(const segments of [5,13,32]){
    const {edit,motion,parts}=strandSpec({...tail,segments,lag:0.25},{id:'free'})
    assert.equal(edit.cubes.length,segments)
    assert.equal(edit.groups.at(-1).parent,edit.groups.at(-2).name)
    for(const p of tail.points.slice(0,-1)) assert.ok(parts.some(s=>s.a.every((v,i)=>v===p[i])))
    for(const [i,t] of motion.tracks.entries()){
      assert.equal(edit.cubes[i].group,t.bone)
      assert.deepEqual(t.keyframes.at(-1).value,t.keyframes[0].value)
    }
    const angle=i=>motion.tracks.reduce((sum,t)=>sum+t.keyframes[i].value[2],0)
    assert.ok(Math.abs(angle(0)+18)<0.0001);assert.ok(Math.abs(angle(8))<0.0001)
  }
})

test('重力链碰撞减速、反弹、松链、再拉紧；FK 逐帧节长不变',()=>{
  const lengths=[3,3,3,3,3,3,3,3,6]
  const {frames,impact,maxSlack,total}=simulate(lengths,hammer)
  assert.ok(Math.abs(impact.time-1.016667)<0.001&&impact.vy< -150)
  assert.ok(maxSlack>3&&maxSlack<5)
  assert.ok(frames[72].tip[1]>8&&frames[72].reach<27&&frames[120].reach>29)
  for(const f of frames){
    let x=f.x,y=f.y,a=0
    for(const [i,delta] of f.angles.entries()){
      a+=delta*Math.PI/180
      x+=lengths[i]*Math.sin(a);y-=lengths[i]*Math.cos(a)
    }
    assert.ok(Math.hypot(x-f.tip[0],y-f.tip[1])<0.0001)
    assert.ok(f.reach<=total+1e-6&&y>=hammer.floor-0.03)
  }
  const free=simulate(lengths,{...hammer,floor:undefined})
  assert.equal(free.impact,undefined);assert.ok(free.frames.some(f=>f.tip[1]<0))
})

test('不同长度吊坠、不可达末端、锁骨和约束冲突',async()=>{
  scene()
  const group=(name,y,parent)=>({name,uuid:name+'Id',parent,origin:[0,y,0],rotation:[0,0,0]})
  const root=group('root',10,'root'),link=group('link',10,root),end=group('bob',3,link)
  Group.all=[root,link,end]
  const swing={name:'swing',anchor:'root',tip:'bob',drive:[[0,0,10],[0.4,3,11],[1,4,12]]}
  assert.equal((await run('pendulum',swing)).total,7)
  await assert.rejects(run('pendulum',{...swing,floor:20}),/低于/)
  await assert.rejects(run('pendulum',{...swing,drive:[[0,0,10],[1,0,-20]],floor:1}),/最低/)
  link.locked=true;await assert.rejects(run('pendulum',swing),/锁定/)
  link.locked=false;Project.blockbench_new_constraints=[{bone:link.uuid}]
  await assert.rejects(run('pendulum',swing),/约束/)
})

test('灰模上色按名字和组覆盖；无法容纳、新图与旧图冲突均不写入',async()=>{
  scene()
  const g={name:'wrap',uuid:'g',parent:'root'};Group.all=[g]
  const faces=Object.fromEntries(['north','south','up','down','east','west'].map(side=>[side,{texture:false}]))
  Cube.all=Outliner.elements=[{name:'ember',uuid:'c',parent:g,type:'cube',from:[0,0,0],to:[4,4,4],faces}]
  const result=await run('surface',material)
  assert.equal(result.cubes,1);assert.ok(result.strokes>6);assert.equal(result.applied,false)
  assert.ok(Object.values(faces).every(f=>!f.uv))
  Project.texture_width=10;await assert.rejects(run('surface',material),/空间不足/)
  Texture.all.push({});await assert.rejects(run('surface',material),/未贴图/)
})
