import test from 'node:test'
import assert from 'node:assert/strict'
import {call,catalog} from '../desktop/native.js'
import {nativeQuery} from '../desktop/queries.js'

function world(fail=false){
  const events=[]
  class Group {
    static all=[]
    constructor(options){Object.assign(this,options,{uuid:'g',type:'group'})}
    init(){Group.all.push(this)}
  }
  class Cube {
    static all=[]
    constructor(options){Object.assign(this,options,{uuid:'c',type:'cube',faces:Object.fromEntries(['north','east','south','west','up','down'].map(k=>[k,{}]))})}
    addTo(parent){this.parent=parent;return this}
    init(){Cube.all.push(this)}
  }
  class Animation {
    static all=[]
    constructor(options){Object.assign(this,options,{uuid:'anim',animators:{}})}
    add(){Animation.all.push(this)}
    remove(){Animation.all.splice(Animation.all.indexOf(this),1)}
    getBoneAnimator(g){
      assert.equal(g,Group.all[0])
      return this.animators[g.uuid]??={rotation:[],addKeyframe(args){
        if(fail) throw Error('模拟轨道失败')
        const frame={...args,set(k,v){this.data_points[0][k]=v}}
        this.rotation.push(frame);return frame
      }}
    }
  }
  Object.assign(globalThis,{Group,Cube,Animation,Outliner:{elements:Cube.all},Texture:{all:[]},Format:{id:'free',animation_mode:true},
    Project:{uuid:'p',elements:Cube.all,groups:Group.all,texture_width:16,texture_height:16},Canvas:{updateView(){}},
    Undo:{initEdit(aspects){events.push('init');this.current_save=aspects},finishEdit(label,aspects){assert.equal(aspects,this.current_save);events.push('finish');delete this.current_save},
      cancelEdit(restore){assert.equal(restore,true);Group.all.length=Cube.all.length=0;events.push('cancel');delete this.current_save}}})
  return events
}
const tx=async(args,owner='a',revision='1')=>(await call({name:'transaction',args},owner,{revision})).data
const steps=()=>[
  {name:'edit',args:{groups:[{name:'joint'}],cubes:[{name:'arm',group:'joint',from:[0,0,0],to:[2,1,1]}]}},
  {name:'motion',args:{name:'spin',tracks:[{bone:'joint',channel:'rotation',keyframes:[{time:0,value:0},{time:1,value:[0,0,90]}]}]}}
]

test('原生目录覆盖全部新入口；只对不写入模型的明确分支免版本检查',()=>{
  const names='spatial pattern feature csg reference generate gait contact compose library motion_audit paint_face uv context transaction'.split(' ')
  for(const name of names){
    assert.ok(catalog({name}).text.length>40,name)
    assert.equal(nativeQuery(name,{}),true,name)
  }
  for(const name of ['generate','gait','contact','compose','library','paint_face','uv','transaction']) assert.equal(nativeQuery(name,{op:'apply'}),false)
  assert.equal(nativeQuery('pattern',{op:'create'}),false)
  assert.equal(nativeQuery('spatial',{apply:'false'}),false)
  assert.equal(nativeQuery('library',{op:'clip'}),false)
})

test('预演不写入；同一事务建骨挂盒和打键，原始参数变化不影响提交',async()=>{
  const events=world(),input=steps(),p=await tx({steps:input,limit:1})
  assert.ok(p.planId);assert.equal(p.keys,2);assert.equal(p.next,1)
  assert.equal((await tx({op:'show',planId:p.planId,offset:1})).items.length,2)
  assert.deepEqual(events,[]);assert.equal(Cube.all.length,0)
  input[0].args.cubes[0].to[0]=99
  const apply={op:'apply',planId:p.planId}
  const done=await tx(apply)
  assert.equal(done.applied,true);assert.deepEqual(events,['init','finish'])
  assert.equal(Cube.all[0].to[0],2);assert.equal(Cube.all[0].parent,Group.all[0])
  assert.equal(Animation.all[0].animators.g.rotation[1].data_points[0].z,90)
  await assert.rejects(tx(apply),/已提交/)
})

test('计划按所有者、工程实例、版本隔离；拒绝参数替换和嵌套事务',async()=>{
  const events=world(),{planId}=await tx({steps:steps()}),apply={op:'apply',planId}
  await assert.rejects(tx(apply,'b'),/不属于/)
  await assert.rejects(tx(apply,'a','2'),/版本/)
  await assert.rejects(tx({...apply,steps:steps()}),/不支持/)
  await assert.rejects(call({name:'batch',args:{steps:[{name:'transaction',args:apply}]}}),/单独/)
  globalThis.Project={...Project}
  await assert.rejects(tx(apply),/不属于/)
  assert.deepEqual(events,[])
})

test('后段轨道写入失败时撤销几何、分组和新增动画',async()=>{
  const events=world(true),{planId}=await tx({steps:steps()})
  await assert.rejects(tx({op:'apply',planId}),/模拟轨道失败/)
  assert.deepEqual(events,['init','cancel'])
  assert.equal(Animation.all.length+Group.all.length+Cube.all.length,0)
})

test('预演拒绝同一片段重复写、无效步骤、锁定目标和重复方盒',async()=>{
  const events=world(),s=steps()
  await assert.rejects(tx({steps:[...s,s[1]]}),/同一动画/)
  await assert.rejects(tx({steps:[{name:'script',args:{}}]}),/不支持/)
  await assert.rejects(tx({steps:[{name:'edit',args:{groups:[{name:'arm',typo:true}]}}]}),/typo/)
  new Cube({name:'arm',from:[0,0,0],to:[1,1,1],locked:true}).init()
  const edit={name:'edit',args:{modify:[{name:'arm',to:[2,2,2]}]}}
  await assert.rejects(tx({steps:[edit]}),/锁定/)
  Cube.all[0].locked=false
  await assert.rejects(tx({steps:[edit,edit]}),/重复修改/)
  assert.deepEqual(events,[])
})
