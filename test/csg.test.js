import {test} from 'node:test'
import assert from 'node:assert/strict'
import {registerCsg} from '../desktop/csg.js'
import {call} from '../desktop/native.js'

function setup(...boxes){
  const names=['west','east','up','down','north','south']
  let run,n=0,edits=0
  globalThis.Format={optional_box_uv:true,box_uv:true}
  globalThis.Cube=class {
    static all=[]
    constructor({name,from=[0,0,0],to=[8,8,8],faces,parent='root',...extra}){
      this.name=name;this.from=from;this.to=to;this.parent=parent;this.uuid=`id-${++n}`
      this.faces=faces?structuredClone(faces):Object.fromEntries(names.map(k=>[k,{texture:`skin-${k}`,uv:[2,4,10,12],rotation:0,cullface:k}]))
      Object.assign(this,extra)
    }
    get preview_controller(){return {updateGeometry(){},updateUV(){}}}
    getSaveCopy(){return structuredClone({...this})}
    addTo(p){this.parent=p;return this}
    init(){Cube.all.push(this);return this}
    remove(){Cube.all.splice(Cube.all.indexOf(this),1)}
  }
  const inputs=boxes.map(data=>new Cube(data).init())
  registerCsg({
    add:(name,help,fn)=>{assert.equal(name,'csg');assert.match(help,/apply:true/);run=fn},
    change:(aspects,label,fn,revert)=>{assert.ok(aspects.outliner&&revert);edits++;return fn()},
    find:(list,id)=>{const c=list.find(c=>c.name===id||c.uuid===id);if(!c)throw Error('未找到');return c},info:x=>x
  })
  return {inputs,run:args=>run({ids:[inputs[0].name],...args}),edits:()=>edits}
}

test('事务按实际切割结果列出前后数量，预演不修改模型，子操作状态与提交一致',async()=>{
  setup({name:'panel'})
  globalThis.Project={uuid:'csg-test'}
  let undo=0
  globalThis.Undo={initEdit(){undo++},finishEdit(){}}
  globalThis.Canvas={updateAll(){}}
  const tx=async args=>(await call({name:'transaction',args},'test',{revision:'2'})).data
  const step={name:'csg',args:{op:'difference',ids:['panel'],tools:[{from:[2,2,-1],to:[6,6,9]}]}}
  const plan=await tx({steps:[step]})
  assert.equal(plan.operation.applied,false);assert.equal(Cube.all.length,1);assert.equal(undo,0)
  assert.equal(plan.added,3);assert.equal(plan.modified,1);assert.equal(plan.total,4)
  const result=await tx({op:'apply',planId:plan.planId})
  assert.equal(result.operation.applied,true);assert.equal(Cube.all.length,4);assert.equal(undo,1)
})

function disjoint(parts){
  for(const [i,a] of parts.entries()){
    assert.ok(a.to.every((x,j)=>x>a.from[j]))
    for(const b of parts.slice(i+1))assert.ok(a.from.some((lo,j)=>lo>=b.to[j]||a.to[j]<=b.from[j]))
  }
}

test('贯穿孔试算不修改源，单次写入、保留原 UUID、裁切翻转/旋转 UV，切面可见',()=>{
  const {inputs:[c],run,edits}=setup({name:'body',box_uv:true},{name:'body_2'})
  c.faces.south.uv=[10,4,2,12];c.faces.north.rotation=90
  const before=c.getSaveCopy(),args={op:'difference',tools:[{from:[2,2,-1],to:[6,6,9]}]}
  const fit=run(args)
  assert.equal(fit.count,4);assert.equal(fit.volume,384);assert.ok(fit.hidden>0);assert.ok(fit.projected>0)
  assert.equal(edits(),0);assert.deepEqual(c.getSaveCopy(),before)
  const applied=run({...args,apply:true})
  assert.ok(applied.applied);assert.equal(edits(),1);assert.equal(applied.parts[0].uuid,c.uuid)
  assert.equal(Cube.all.length,5);assert.equal(new Set(Cube.all.map(c=>c.name)).size,5)
  const pieces=Cube.all.filter(c=>c.name!=='body_2')
  disjoint(pieces)
  for(const part of pieces){
    const [x,y]=part.from,[u,v]=part.to
    assert.equal(part.box_uv,false)
    assert.deepEqual(part.faces.south.uv,[10-x,12-v,10-u,12-y])
    assert.deepEqual(part.faces.north.uv,[10-v,4+x,10-y,4+u]);assert.equal(part.faces.north.rotation,90)
    assert.equal(part.faces.south.texture,'skin-south')
  }
  const bottom=pieces.find(p=>p.to[1]===2)
  assert.equal(bottom.faces.up.texture,'skin-up');assert.equal(bottom.faces.up.cullface,'')
})

test('差集支持相交刀具，具名刀具保持原样；裁切和交集只取公共区域',()=>{
  const {run,inputs:[a,b]}=setup({name:'a'},{name:'b',from:[4,0,-1],to:[9,8,9]})
  const other={from:[-1,4,0],to:[9,9,8]}
  assert.equal(run({op:'difference',tools:['b',other]}).volume,128)
  assert.equal(run({op:'trim',tools:[b.uuid]}).volume,256)
  const before=b.getSaveCopy()
  const r=run({op:'intersection',tools:[other,b.uuid],apply:true})
  assert.deepEqual(a.from,[4,4,0]);assert.deepEqual(a.to,[8,8,8]);assert.equal(r.volume,128)
  assert.deepEqual(b.getSaveCopy(),before);assert.deepEqual(r.retainedTools,[b.uuid])
})

test('并集按输入顺序分配重叠，覆盖盒被移除；相邻接触面隐藏',()=>{
  const {run,inputs:[a,b,c]}=setup({name:'a'},{name:'b',from:[3,0,0],to:[12,8,8]},{name:'inside',from:[1,1,1],to:[7,7,7]})
  const args={op:'union',ids:['a','b','inside']}
  const fit=run(args);assert.equal(fit.volume,768);assert.equal(fit.count,2);assert.deepEqual(fit.removed,[c.uuid]);assert.equal(Cube.all.length,3)
  run({...args,apply:true});disjoint(Cube.all)
  assert.equal(Cube.all.length,2);assert.equal(a.faces.east.texture,null);assert.equal(b.faces.west.texture,null)
  assert.deepEqual(b.from,[8,0,0]);assert.equal(b.faces.east.texture,'skin-east')
  assert.ok(Math.abs(b.faces.south.uv[0]-(2+5/9*8))<1e-9)
})

test('交集明确消耗 ids 其余项；相切和全切除只返回阻止原因且不提交',()=>{
  const {run,edits}=setup({name:'a'},{name:'b',from:[8,1,3],to:[9,9,9]})
  const args={op:'intersection',ids:['a','b']}
  assert.equal(run(args).canApply,false)
  assert.throws(()=>run({...args,apply:true}),/结果为空/)
  assert.throws(()=>run({op:'difference',tools:[{from:[-2,-2,-2],to:[10,10,10]}],apply:true}),/结果为空/)
  assert.equal(edits(),0);Cube.all[1].from[0]=7
  Cube.all[1].faces.west={uv:[0,0,6,8],rotation:90,texture:'other'}
  run({...args,apply:true});assert.equal(Cube.all.length,1);assert.deepEqual(Cube.all[0].from,[7,1,3])
  const west=Cube.all[0].faces.west
  assert.equal(west.texture,'other');assert.equal(west.rotation,90)
  assert.deepEqual(west.uv,[0.75,8/6,6,8])
})

test('刀具未命中不改变盒式 UV 或生成撤销历史',()=>{
  const {run,edits,inputs:[a]}=setup({name:'a',box_uv:true})
  const data=run({op:'difference',tools:[{from:[8,0,0],to:[10,8,8]}],apply:true})
  assert.ok(data.unchanged);assert.equal(data.applied,false);assert.equal(a.box_uv,true);assert.equal(edits(),0)
})

test('整体旋转轴系内加工保留位置、父级和旋转；Java 上限在提交前检查',()=>{
  const parent={name:'group'},rotation=[10,30,45],origin=[1,2,3]
  const {run}=setup({name:'c',rotation,origin,parent})
  Format.id='java_block'
  assert.throws(()=>run({op:'shell',thickness:25,apply:true}),/Java/)
  Format.id='free';run({op:'hollow',thickness:1,apply:true})
  for(const c of Cube.all){assert.equal(c.parent,parent);assert.deepEqual(c.origin,origin);assert.deepEqual(c.rotation,rotation)}
})

test('掏空、开口、外壳、各朝向凹槽的体积与壁厚正确',()=>{
  const {run}=setup({name:'base'})
  const hollow=run({op:'hollow',thickness:1});assert.equal(hollow.count,6);assert.equal(hollow.volume,512-216);disjoint(hollow.parts)
  const open=run({op:'hollow',open:['up','down'],thickness:1});assert.equal(open.volume,512-288);assert.equal(open.count,4)
  const shell=run({op:'shell',thickness:1,open:['west']});assert.equal(shell.volume,900-512);disjoint(shell.parts)
  for(const face of ['north','south','west','east','up','down']){
    const r=run({op:'inset',face,margin:1,depth:2});assert.equal(r.volume,512-72);disjoint(r.parts)
  }
})

test('阶梯倒角的步长、对称性、分页、预算及互斥性',()=>{
  const {run,edits}=setup({name:'base'})
  const args={op:'bevel',width:2,steps:4}
  const result=run(args);assert.equal(result.stepSize,0.5);assert.equal(result.next,1)
  const all=[...result.parts];let page=result.next
  while(page!==null){const r=run({...args,page});all.push(...r.parts);page=r.next}
  assert.equal(all.length,result.count);disjoint(all)
  for(let x=0.25;x<8;x+=0.5)for(let y=0.25;y<8;y+=0.5)for(let z=0.25;z<8;z+=0.5){
    const point=[x,y,z],d=point.map(t=>Math.min(t,8-t)).sort((a,b)=>a-b)
    assert.equal(all.some(p=>point.every((v,i)=>p.from[i]<v&&p.to[i]>v)),d[0]+d[1]>2)
  }
  assert.equal(run({...args,maxCubes:1}).canApply,false)
  assert.throws(()=>run({...args,maxCubes:1,apply:true}),/maxCubes/);assert.equal(edits(),0)
  const applied=run({...args,apply:true})
  assert.equal(applied.next,null);assert.equal(new Set(applied.parts.map(p=>p.uuid)).size,result.count)
})

test('错误参数、格式、锁定或不共轴均在写前拦截',()=>{
  const {run,edits,inputs:[a,b]}=setup({name:'a'},{name:'b',rotation:[0,10,0]})
  const args={op:'hollow',thickness:1,apply:true}
  for(const [patch,re] of [
    [{apply:'false'},/布尔/],[{steps:2},/不支持/],[{thickness:4},/内腔/],[{open:['front']},/open/],
    [{open:['up','up']},/open/],[{maxCubes:0},/maxCubes/]
  ])assert.throws(()=>run({...args,...patch}),re)
  assert.throws(()=>run({op:'difference',tools:[{from:[0,0,0],to:[1,0,0]}]}),/from/)
  assert.throws(()=>run({op:'bevel',steps:9,width:2}),/steps/)
  assert.throws(()=>run({op:'difference',tools:['b']}),/同旋转/)
  assert.throws(()=>run({op:'union',ids:['a',a.uuid]}),/重复/)
  a.rotation=b.rotation;a.origin=b.origin=[1,1,1];assert.equal(run({op:'union',ids:['a','b']}).canApply,true)
  b.parent='other';assert.throws(()=>run({op:'union',ids:['a','b']}),/同父组/)
  a.locked=true;assert.throws(()=>run(args),/锁定/);a.locked=false
  a.inflate=1;assert.throws(()=>run(args),/inflate/);a.inflate=0
  Format.integer_size=true;assert.throws(()=>run({...args,thickness:0.5}),/整数尺寸/)
  Format.optional_box_uv=false;assert.throws(()=>run(args),/逐面 UV/);assert.equal(edits(),0)
})
