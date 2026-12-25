import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {registerPattern,installPatterns,patternKey,patternEdit} from '../desktop/pattern.js'

function fixture() {
  let serial=0
  const elements=[],groups=[],edits=[],tools={}
  class Node {
    constructor(type,data) {
      Object.assign(this,{type,name:type,parent:'root',uuid:`id${serial++}`,origin:[0,0,0],rotation:[0,0,0]},data)
    }
    init(){ (this.type==='cube'?elements:groups).push(this);return this }
    addTo(p){ this.unlink(); this.parent=p; if(p!=='root') p.children.push(this); return this }
    unlink(){ if(this.parent!=='root') this.parent.children.splice(this.parent.children.indexOf(this),1) }
    remove(){
      assert.ok(!this.children?.length)
      const list=this.type==='cube'?elements:groups
      this.unlink();list.splice(list.indexOf(this),1)
    }
  }
  class Group extends Node {
    static all=groups
    constructor(data){super('group',data);this.children=[]}
  }
  class Cube extends Node {
    constructor(data){
      const faces=Object.fromEntries(['north','south','up','down','west','east'].map((s,i)=>[s,{uv:[i,1,i+1,2],rotation:0,texture:'tex'}]))
      super('cube',{from:[1,0,0],to:[3,2,2],faces,...data})
    }
  }
  Object.assign(globalThis,{THREE,Outliner:{elements},Group,Cube,Canvas:{},Format:{},Project:{texture_width:64,texture_height:32}})
  registerPattern({add:(name,help,run)=>tools[name]=run,info:x=>x,change:(a,l,fn,revert)=>{assert.equal(revert,true);edits.push(a);return fn()}})
  return {elements,groups,edits,...tools}
}

const settings={mode:'linear',source:'fin',step:[2,0,0],count:4}
const center = c => {
  const origin=new THREE.Vector3(...c.origin)
  const e=new THREE.Euler(...c.rotation.map(a=>a*Math.PI/180),'ZYX')
  return new THREE.Vector3(...c.from).lerp(new THREE.Vector3(...c.to),0.5).sub(origin).applyEuler(e).add(origin).toArray().map(n=>+n.toFixed(7))
}

test('纯试算含原件计数；渐变和纹理偏移不动源，事务可取独立 edit 计划',()=>{
  const {pattern,edits,elements}=fixture()
  const root=new Cube({name:'fin'}).init()
  const spec={...settings,uvStep:[2,0],endScale:0.5,spacingPower:2}
  assert.equal(pattern(spec).added,3)
  const edit=patternEdit(spec)
  assert.deepEqual(edit.groups,[])
  assert.deepEqual(center(edit.cubes.at(-1)),[8,1,1])
  assert.equal(edit.cubes[0].from[0],1.833333333)
  assert.deepEqual(edit.cubes.at(-1).from,[7.5,0.5,0.5])
  assert.deepEqual(edit.cubes.at(-1).faces.north.uv,[6,1,7,2])
  assert.deepEqual(root.faces.north.uv,[0,1,1,2])
  assert.equal(edits.length,0);assert.equal(elements.length,1)
  root.faces.north.texture=null
  assert.throws(()=>patternEdit(spec),/特殊属性/)
})

test('整圆排除终点，非整圆包含末端；旋转中心与方盒自身轴心分离',()=>{
  fixture()
  new Cube({name:'tile',rotation:[0,0,90],origin:[1,1,1]}).init()
  const spec={source:'tile',mode:'radial',axis:'z',count:4,center:[1,1,1]}
  const a=patternEdit(spec).cubes
  assert.deepEqual(a.map(center),[[0,1,1],[1,0,1],[2,1,1]])
  const b=patternEdit({...spec,angle:-90,follow:false,axis:[0,0,3]}).cubes
  assert.deepEqual(center(b[2]),[2,1,1]);assert.deepEqual(b[2].rotation,[0,0,90])
})

test('多轴镜像按组合复制，连同旋转与逐面 UV 反向',()=>{
  const {pattern,elements}=fixture()
  const src=new Cube({name:'fin',rotation:[5,10,20]}).init()
  src.faces.east.rotation=90
  pattern({op:'create',mode:'mirror',axis:'xy',source:'fin'})
  assert.equal(elements.length,4)
  assert.deepEqual(elements[1].rotation,[5,-10,-20])
  assert.deepEqual(elements[1].from,[-3,0,0]); assert.deepEqual(elements[1].to,[-1,2,2])
  assert.deepEqual(elements[1].faces.west.uv,[5,2,6,1]);assert.deepEqual(elements[1].faces.north.uv,[1,1,0,2])
  assert.deepEqual(elements[2].faces.up.uv,[3,2,4,1]);assert.deepEqual(elements[3].rotation,[-5,-10,20])
  assert.deepEqual(src.faces.east.uv,[5,1,6,2])
})

test('路径按弧长而非点序号分布，源在非零起点，转弯朝向和附加旋转可控',()=>{
  fixture()
  new Cube({name:'fin'}).init()
  const spec={mode:'path',source:'fin',count:4,points:[[1,2,3],[5,2,3],[5,4,3]]}
  const {cubes}=patternEdit(spec)
  assert.deepEqual(cubes.map(center),[[4,1,1],[6,1,1],[6,3,1]])
  assert.deepEqual(cubes.map(c=>c.rotation[2]),[0,90,90])
  assert.equal(patternEdit({...spec,follow:false,rotationStep:[0,0,5]}).cubes[2].rotation[2],15)
})

test('阵列保留分组层级，更新源后保 UUID；子组不重复旋转，缩减先检查动画引用',()=>{
  const {pattern,feature,elements,groups,edits}=fixture()
  const parent=new Group({name:'chassis'}).init()
  const source=new Group({name:'blade',origin:[2,0,0]}).addTo(parent).init()
  const inner=new Group({name:'inner',origin:[3,0,0]}).addTo(source).init()
  const part=new Cube({name:'tip',rotation:[15,0,0]}).addTo(inner).init()
  const result=pattern({op:'create',source:'blade',mode:'radial',axis:'z',count:4})
  const id=result.id
  assert.equal(groups.length,9);assert.equal(elements.length,4)
  assert.equal(groups[3].parent,parent);assert.deepEqual(groups[3].origin,[0,2,0]);assert.equal(groups[3].rotation[2],90)
  assert.equal(groups[4].parent,groups[3]); assert.deepEqual(groups[4].rotation,[0,0,0])
  assert.equal(elements[1].parent,groups[4]); assert.deepEqual(elements[1].rotation,[15,0,0])
  const original=elements[1].uuid
  part.to[1]=5
  const a={id,set:{count:3}}
  assert.equal(feature({...a,op:'plan'}).removed,3)
  Project.animations=[{animators:{[groups.at(-1).uuid]:{keyframes:[{}]}}}]
  assert.throws(()=>feature({...a,op:'update'}),/仍被引用/)
  assert.equal(edits.length,1)
  Project.animations=[]
  feature({...a,op:'update'})
  assert.equal(groups.length,7);assert.equal(elements.length,3)
  assert.equal(elements[1].uuid,original);assert.equal(elements[1].to[1]-elements[1].from[1],5)
  assert.equal(feature({op:'show',id}).spec.count,3)
  assert.equal(feature({op:'update',id,set:{count:5}}).added,6)
  assert.equal(feature()[0].nodes,12)
  assert.ok(edits.every(a=>a[patternKey]))
})

test('副本手改 UV、删除、锁定均保护；detach 保留所有现存方盒',()=>{
  const {pattern,feature,elements,edits}=fixture()
  new Cube({name:'fin'}).init()
  pattern({...settings,op:'create'})
  const id='fin_linear'
  elements[1].faces.north.uv[1]=0
  elements[2].remove()
  elements.at(-1).locked=true
  assert.equal(feature({op:'plan',id}).blockers.length,3)
  assert.throws(()=>feature({op:'update',id}),/手改/)
  assert.equal(edits.length,1)
  feature({op:'detach',id})
  assert.equal(elements.length,3);assert.equal(feature().length,0)
})

test('源 UUID 丢失不按同名替换，源拓扑增删只改变关联子节点',()=>{
  const {pattern,feature,elements}=fixture()
  const src=new Group({name:'fin'}).init()
  new Cube({name:'rootbox'}).addTo(src).init()
  const {id}=pattern({...settings,op:'create'})
  const extra=new Cube({name:'extra'}).addTo(src).init()
  assert.equal(feature({op:'update',id}).added,3)
  extra.remove()
  assert.equal(feature({op:'update',id}).removed,3)
  elements[0].remove();src.remove();new Group({name:'fin'}).init()
  assert.throws(()=>feature({op:'update',id}),/源已删除/)
})

test('参数、格式及预算错误不进入撤销事务',()=>{
  const {pattern,edits}=fixture()
  const fin=new Cube({name:'fin'}).init()
  for (const options of [{step:[0,0,0]},{step:[1,2]},{count:1},{count:257},{angle:90},{endScale:0},{spacingPower:NaN},{uvStep:[40,0]}]) {
    assert.throws(()=>pattern({...settings,op:'create',...options}))
  }
  assert.throws(()=>pattern({mode:'path',source:'fin',count:4,points:[[1,1,1],[1,1,1]]}),/重合/)
  assert.throws(()=>pattern({mode:'mirror',source:'fin',axis:'xx'}),/无重复/)
  Format.id='java_block'
  assert.throws(()=>pattern({...settings,rotationStep:[0,30,0]}),/单轴/)
  Format.id='bedrock';Format.box_uv=true;fin.box_uv=true
  assert.throws(()=>pattern({...settings,endScale:2}),/盒式/)
  const g=new Group({name:'huge'}).init()
  for(let i=0;i<5;i++) new Cube({name:`a${i}`}).addTo(g).init()
  assert.throws(()=>pattern({...settings,source:'huge',count:256}),/1024/)
  assert.equal(edits.length,0)
})

test('属性注册、撤销快照和卸载均独立',()=>{
  const hooks={};let removed=0
  const handle={delete(){removed++}}
  Object.assign(globalThis,{Project:{},ModelProject:{},Property:class{constructor(_,type,key){assert.equal(type,'object');assert.equal(key,patternKey);return handle}},Blockbench:{on(k,v){hooks[k]=v;return handle}}})
  const dispose=installPatterns(),save={}
  Project[patternKey]=[{id:'fin'}]
  hooks.create_undo_save({save,aspects:{[patternKey]:true}})
  Project[patternKey][0].id='edited'
  hooks.load_undo_save({save});assert.equal(Project[patternKey][0].id,'fin')
  hooks.load_undo_save({save:{[patternKey]:[]}});assert.equal(Project[patternKey],undefined)
  dispose();assert.equal(removed,3)
})
