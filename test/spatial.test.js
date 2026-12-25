import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {registerSpatial, spatialEdit} from '../desktop/spatial.js'
import {constraintKey} from '../desktop/constraints.js'

function fixture(){
  const groups=[], elements=[], edits=[]
  Object.assign(globalThis,{THREE,Group:{all:groups},Outliner:{elements},Format:{id:'free'},Project:{groups,elements}})
  let run
  registerSpatial({
    add(name,help,fn){assert.equal(name,'spatial');assert.match(help,/apply:true/);run=fn},
    find(nodes,id,key){const matches=nodes.filter(n=>n.name===id||n.uuid===id);if(matches.length!==1) throw Error(key);return matches[0]},
    info:data=>data,
    change(aspects,label,fn,revert){assert.equal(revert,true);edits.push(aspects);return fn()}
  })
  function node(type,name,parent,props){
    const item={type,name,uuid:`id-${name}`,origin:[0,0,0],rotation:[0,0,0],...props,
      addTo(p){
        if(this.parent?.children) this.parent.children.splice(this.parent.children.indexOf(this),1)
        this.parent=p
        if(p!=='root') p.children.push(this)
      }}
    item.addTo(parent??'root')
    if(type==='group') groups.push(item);else elements.push(item)
    return item
  }
  const group=(name,parent,props)=>node('group',name,parent,{children:[],...props})
  const cube=(name,parent,props)=>node('cube',name,parent,{from:[-1,-1,-1],to:[1,1,1],...props})
  const inspect=(source,anchor)=>run({op:'inspect',source,anchor})
  return {node,group,cube,run,inspect,edits}
}

function near(a,b){
  if(Array.isArray(a)){ assert.equal(a.length,b.length);a.forEach((n,i)=>near(n,b[i]));return }
  assert.ok(Math.abs(a-b)<1e-7,`${a} ≠ ${b}`)
}

test('绑定态轴心、世界包围与法线包含组旋转、盒旋转和 inflate；坐标/方向往返',()=>{
  const {group,cube,run,inspect}=fixture()
  const root=group('base',null,{origin:[1,0,0],rotation:[0,0,90]})
  cube('body',root,{origin:[3,0,0],rotation:[0,90,0],from:[2,-1,-2],to:[4,1,2],inflate:.5})
  const data=inspect('id-body','south')
  near(data.point,[1,4.5,0]);near(data.normal,[0,1,0]);near(data.pivot,[1,2,0]);near(data.size,[3,5,3])
  near(inspect('base',{uv:[0,0,0]}).point,[2.5,-.5,-1.5])
  const convert=(from,to,point,direction=false)=>run({op:'convert',from,to,point,direction}).point
  near(convert('body','world',[0,0,1]),[1,3,0]);near(convert('body','world',[0,0,1],true),[0,1,0])
  near(convert('base','body',convert('body','base',[1,5,-3])),[1,5,-3])
})

test('最近特征使用斜盒而不是世界包围盒；接触与穿透可区分',()=>{
  const {cube,run}=fixture()
  const a=cube('a',null,{from:[-4,-.5,-1],to:[4,.5,1],rotation:[0,0,45]})
  const b=cube('b',null,{from:[-4,-.5,-1],to:[4,.5,1],rotation:[0,0,45]})
  const measure=()=>run({op:'measure',source:a.name,target:b.name})
  const move=length=>run({op:'transform',source:'b',space:'local',translate:[0,length,0],apply:true})
  move(2)
  const data=measure();near(data.distance,1);near(data.anchorDistance,2)
  near(new THREE.Vector3(...data.nearestSource).distanceTo(new THREE.Vector3(...data.nearestTarget)),1)
  move(-1);near(measure().distance,0);near(measure().penetration,0)
  move(-.25);near(measure().penetration,.25)
  run({op:'transform',source:'a',translate:measure().moveSource,apply:true})
  near(measure().penetration,0);near(measure().distance,0)
})

test('交叉长棱取内部垂足；组合返回最深相交对',()=>{
  const {group,cube,run}=fixture()
  const base=group('base')
  cube('a',base,{from:[-4,-1,-1],to:[4,1,1]})
  cube('b',null,{from:[-1,-4,3],to:[1,4,5]})
  const measure=()=>run({op:'measure',source:'base',target:'b'})
  near(measure().distance,2)
  cube('c',base,{from:[-1,0,4.5],to:[1,1,6]})
  cube('d',base,{from:[-1,0,3.5],to:[1,1,6]})
  const deepest=measure();near(deepest.penetration,1.5);assert.equal(deepest.sourceCube,'id-d')
})

test('子挂点装配可预演，旋转法线相对且保留目标法向留缝及世界偏移',()=>{
  const {group,cube,run,inspect,edits}=fixture()
  const arm=group('arm',null,{rotation:[20,10,30]})
  const hand=cube('hand',arm,{origin:[6,0,0],rotation:[5,20,0],from:[5,0,0],to:[8,2,1]})
  cube('rail',null,{from:[10,0,0],to:[13,1,2],rotation:[0,0,-90]})
  const args={op:'attach',source:'arm',target:'rail',sourceAnchor:{node:'hand',anchor:'up'},targetAnchor:'up',alignNormal:true,gap:1,offset:[0,0,2]}
  const before=inspect('hand','up'), dry=run(args)
  assert.equal(dry.applied,false);assert.equal(edits.length,0);assert.deepEqual(inspect('hand','up'),before)
  const result=run({...args,apply:true})
  assert.equal(result.applied,true);assert.deepEqual(result.changes,dry.changes)
  assert.equal(edits.length,1);assert.ok(edits[0].groups.includes(arm));assert.ok(edits[0].elements.includes(hand))
  near(inspect('hand','up').normal,[-1,0,0]);near(inspect('hand','up').point,[2,-11.5,3])
})

test('沿世界轴批量对齐，等净距与等中心兼容混合尺寸和打乱的输入顺序',()=>{
  const {cube,run,inspect}=fixture()
  cube('a');cube('b',null,{from:[2,4,2],to:[6,8,6]});cube('c',null,{from:[11,0,0],to:[13,2,2]})
  run({op:'align',ids:['a','c'],target:'b',axes:'y',sourceAnchor:'up',targetAnchor:'down',apply:true})
  near(inspect('a').max,[1,4,1]);near(inspect('c').max,[13,4,2])
  const spread=mode=>run({op:'distribute',ids:['c','a','b'],axis:'x',mode,apply:true})
  spread('gap');near(inspect('b').min[0],4)
  run({op:'transform',source:'a',scale:2,apply:true})
  spread('gap');near(inspect('b').min[0],4.5)
  spread('center');near(inspect('b').min[0],4)
})

test('多级组等比缩放与旋转使用共享世界轴心，定位器保持局部比例',()=>{
  const {group,cube,node,run,inspect}=fixture()
  const base=group('base',null,{origin:[1,0,0],rotation:[0,0,90]})
  const arm=group('arm',base,{origin:[3,0,0],rotation:[30,20,10]})
  const tip=cube('tip',arm,{from:[2,0,1],to:[3,1,2],inflate:.2,box_uv:true})
  node('locator','socket',arm,{position:[3,3,0]})
  const start=['arm','tip','socket'].map(n=>inspect(n,'pivot').point)
  const result=run({op:'transform',source:'arm',scale:2,pivot:[0,0,0],rotate:[0,0,90],translate:[1,2,3],apply:true})
  for(const [i,n] of ['arm','tip','socket'].entries()){
    const [x,y,z]=start[i]; near(inspect(n,'pivot').point,[1-2*y,2+2*x,3+2*z])
  }
  near(tip.inflate,.4);assert.match(result.warnings[0],/盒式 UV/)
})

test('多级旋转下，改变轴心和父级保留全部角点世界坐标及后代轴心',()=>{
  const {group,cube,run,inspect}=fixture()
  const old=group('old',null,{origin:[2,3,4],rotation:[53,24,19]})
  const next=group('new',null,{origin:[3,4,5],rotation:[22,-15,8]})
  const arm=group('arm',old,{origin:[2,1,3],rotation:[20,18,17]})
  const hand=cube('hand',arm,{origin:[1,2,4],rotation:[0,35,0],from:[2,0,0],to:[4,5,1]})
  const corners=()=>Array.from({length:8},(_,i)=>inspect('hand',{uv:[i&1,(i>>1)&1,(i>>2)&1]}).point)
  const before=corners(), pivot=inspect('hand','pivot').point
  run({op:'pivot',source:'arm',point:[20,30,40],apply:true})
  near(inspect('arm','pivot').point,[20,30,40]);near(inspect('hand','pivot').point,pivot);near(corners(),before)
  run({op:'reparent',source:'arm',parent:'new',apply:true})
  assert.equal(arm.parent,next);near(inspect('hand','pivot').point,pivot);near(corners(),before)
  run({op:'pivot',source:'hand',anchor:'up',apply:true});near(corners(),before);near(inspect('hand','pivot').point,inspect('hand','up').point)
  run({op:'reparent',source:'hand',parent:'root',apply:true});near(corners(),before);assert.equal(hand.parent,'root')
})

test('换父预演拒绝失效的 IK 或约束环，无临时写入',()=>{
  const {group,node,run,edits}=fixture()
  const arm=group('arm'), hand=group('hand',arm), other=group('other')
  const controller=node('null_object','ctl',null,{ik_source:arm.uuid,ik_target:hand.uuid})
  const args={op:'reparent',source:'hand',parent:'other'}
  assert.throws(()=>run(args),/IK.*祖先/)
  controller.ik_target='';controller.ik_source=''
  Project[constraintKey]=[{id:'copy',bone:other.uuid,source:hand.uuid,type:'copy_position',axes:'x'}]
  assert.throws(()=>run({...args,apply:true}),/循环/)
  assert.equal(hand.parent,arm);assert.equal(edits.length,0)
})

test('保留控制器默认父级边界时，允许整条 IK 链换父',()=>{
  const {group,node,run,edits}=fixture()
  const root=group('rootJoint'),arm=group('arm',root), hand=group('hand',arm),mount=group('mount',root)
  node('null_object','ctl',root,{ik_target:hand.uuid})
  const args={op:'reparent',source:'arm',parent:'mount'}
  const dry=run(args)
  assert.equal(dry.parent,mount.uuid);assert.equal(dry.count,1);assert.equal(arm.parent,root)
  assert.equal(run({...args,apply:true}).applied,true)
  assert.equal(arm.parent,mount);assert.equal(edits[0].outliner,true)
})

test('事务只接收纯方盒补丁，不修改工程，不遗漏组变更',()=>{
  const {group,cube,edits}=fixture()
  const base=group('base'); const c=cube('box',base)
  const args={op:'transform',source:'box',translate:[2,3,4]}
  assert.deepEqual(spatialEdit(args),{modify:[{uuid:c.uuid,origin:[2,3,4],from:[1,2,3],to:[3,4,5]}]})
  assert.throws(()=>spatialEdit({...args,apply:true}),/事务/)
  assert.throws(()=>spatialEdit({...args,source:'base'}),/非方盒/)
  assert.throws(()=>spatialEdit({op:'transform',source:'box',translate:[0,0,0]}),/没有变更/)
  assert.equal(edits.length,0);near(c.from,[-1,-1,-1])
})

test('写前完整校验层级、锁、格式与意外参数，批内错误零提交',()=>{
  const {group,cube,run,edits}=fixture()
  const parent=group('base'),child=group('child',parent),a=cube('a',child),b=cube('b',null,{locked:true})
  const transform=args=>run({op:'transform',apply:true,translate:[1,0,0],...args})
  assert.throws(()=>transform({ids:['a','b']}),/锁定/)
  assert.throws(()=>transform({ids:['a','base']}),/后代/)
  assert.throws(()=>transform({source:'base',scale:-1}),/scale/)
  assert.throws(()=>transform({source:'base',apply:'yes'}),/布尔/)
  assert.throws(()=>transform({source:'base',rotation:[0,0,90]}),/rotation/)
  assert.throws(()=>transform({source:'a',translate:[0,NaN,0]}),/translate/)
  assert.throws(()=>run({op:'reparent',source:'base',parent:'child'}),/后代/)
  assert.throws(()=>run({op:'attach',source:'a',target:'b',alignNormal:true}),/法线/)
  assert.throws(()=>run({op:'inspect',source:'a',anchor:{uv:[1,0,2]}}),/0–1/)
  assert.throws(()=>run({op:'align',source:'a',target:'b',axes:'xx'}),/axes/)
  assert.throws(()=>run({op:'convert',from:'a',to:'world',point:[0,0,0],apply:true}),/apply/)
  Format.id='java_block'
  assert.throws(()=>transform({source:'a',rotate:[0,15,0]}),/单轴/)
  assert.throws(()=>transform({source:'a',translate:[33,0,0]}),/Java/)
  b.locked=false;b.rescale=true
  assert.throws(()=>transform({source:'b'}),/rescale/)
  assert.equal(edits.length,0);near(a.from,[-1,-1,-1])
})
