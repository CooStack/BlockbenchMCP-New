import test from 'node:test'
import assert from 'node:assert/strict'
import {Euler,Quaternion,Vector3} from 'three'
import Ajv from 'ajv'
import {readFileSync} from 'node:fs'
import {curveSample,solveCurve,curvesSchema,curveHelp,matchesCurve} from '../desktop/curve.js'
import {inspectContacts} from '../desktop/audit.js'
import {curve} from '../desktop/model.js'

const faces=Object.fromEntries(['north','south','east','west','up','down'].map(side=>[side,{texture:false}]))
const solve=(spec,format={})=>solveCurve({name:'part',...spec},format)
function verify(spec,format={}) {
  const {cubes,report}=solve(spec,format)
  assert.deepEqual(report.blockers,[])
  assert.ok(cubes.length<=report.maxCubes && report.error<=report.tolerance+1e-7)
  for(const c of cubes) {
    assert.ok([...c.origin,...c.rotation,...c.from,...c.to].every(Number.isFinite))
    assert.ok(c.from.every((x,i)=>x<c.to[i]))
  }
  const contacts=inspectContacts(cubes.map(c=>({...c,type:'cube',faces})))
  assert.equal(contacts.coplanar,0,contacts.examples.join(';'))
  return {cubes,report}
}
function distances(cubes){
  const checks=cubes.map(c=>{
    const inv=new Quaternion().setFromEuler(new Euler(...c.rotation.map(a=>a*Math.PI/180),'ZYX')).invert()
    const center=new Vector3(...c.origin)
    return p=>Math.hypot(...new Vector3(...p).sub(center).applyQuaternion(inv).toArray().map((x,k)=>Math.max(0,Math.abs(x)-(c.to[k]-c.from[k])/2)))
  })
  return p=>Math.min(...checks.map(f=>f(p)))
}
const rim={mode:'ring',radius:6,innerRadius:5,depth:2}
const loft={mode:'loft',sections:[{center:[0,0,0],size:[2,3]},{center:[0,1,6],size:[5,4]},{center:[0,1,10],size:[2,1]}]}
const sweep={mode:'sweep',points:[[0,0,0],[6,0,0],[9,3,0]],outline:[[-1,-1],[1,-1],[1,0],[0,0],[0,1],[-1,1]]}

test('文档各独立规格覆盖全部高级模式，默认参数可试算',()=>{
  const text=readFileSync(new URL('../docs/shapes.md',import.meta.url),'utf8')
  const specs=[...text.matchAll(/```json\s+([\s\S]*?)```/g)].flatMap(m=>JSON.parse(m[1]))
  assert.equal(new Set(specs.map(s=>s.mode)).size,11)
  for(const spec of specs) verify(spec)
})

test('高级模式可发现，帮助中的每个示例均通过 schema、试算和重面筛查',()=>{
  for(const word of ['椭球','圆角盒','多截面放样','平面扫掠','空心管','圆环']) assert.ok(matchesCurve(word))
  const validate=new Ajv({strict:false}).compile(curvesSchema)
  const specs=[...curveHelp.matchAll(/示例：(\{.*\})/g)].map(m=>JSON.parse(m[1]))
  assert.equal(specs.length,5)
  for(const spec of specs) {
    assert.ok(validate([spec]),JSON.stringify(validate.errors))
    verify(spec)
    assert.ok(curveSample(spec).every(p=>p.length===3&&p.every(Number.isFinite)))
  }
})

test('loft 正逆序与三轴等价，按截面尺寸和中心变化自适应，断开拒绝提交',()=>{
  for(const axis of ['x','y','z']) for(const reverse of [true,false]) {
    const sections=loft.sections.map(({center,size})=>{
      const c=center.slice(0,2); c.splice('xyz'.indexOf(axis),0,center[2]); return {center:c,size}
    })
    if(reverse) sections.reverse()
    const spec={...loft,sections}, {cubes,report}=verify(spec,{rotate_cubes:false}),distance=distances(cubes)
    assert.equal(report.shape.axis,axis)
    for(const point of curveSample(spec)) assert.ok(distance(point)<=report.error+1e-6)
    assert.ok(cubes.every(c=>c.rotation.every(a=>!a)))
  }
  const spec={mode:'loft',axis:'z',maxCubes:2,tolerance:10,sections:[{center:[0,0,0],size:[1,1]},{center:[10,0,2],size:[1,1]}]}
  assert.match(solve(spec).report.blockers.join(),/断开/)
  assert.match(solve({...loft,maxCubes:2}).report.blockers.join(),/容差/)
})

test('ring 和 tube 在任意方向保留孔径；arc 正反向端盖不越界',()=>{
  for(const spec of [rim,{...rim,plane:'xz',phase:37,center:[4,-2],offset:3},{...rim,plane:'yz',sides:17},
    {mode:'tube',radius:4,innerRadius:3,start:[2,-3,4],end:[-3,5,8]},
    ...[125,-125].map(angle=>({...rim,mode:'arc',angle}))]) {
    const {cubes,report}=verify(spec),distance=distances(cubes)
    for(const p of curveSample(spec)) assert.ok(distance(p)<report.error+1e-6,JSON.stringify({spec,p,error:report.error,actual:distance(p)}))
    const center=spec.start?spec.start.map((v,i)=>(v+spec.end[i])/2):spec.center?[4,3,-2]:[0,0,0]
    assert.ok(Math.abs(distance(center)-report.shape.inner)<1e-6)
    if(spec.mode==='arc') assert.ok(distance([5.5,-Math.sign(spec.angle)*0.4,0])>=0.39)
  }
})

test('环壁遵循格式旋转限制；过小盒预算阻止创建',()=>{
  for(const sides of [4,8,16]) {
    const {cubes}=verify({...rim,sides,tolerance:1.1},{id:'java_block'})
    assert.equal(cubes.length,sides)
    assert.ok(cubes.every(c=>c.rotation.every(a=>[0,22.5,45].includes(Math.abs(a)))))
  }
  assert.equal(verify({...rim,axisOnly:true,tolerance:1.1}).cubes.length,4)
  assert.match(solve({...rim,maxCubes:4}).report.blockers.join(),/偏差/)
  assert.throws(()=>solve({...rim,sides:12},{id:'java_block'}),/旋转/)
  assert.throws(()=>solve({...rim,sides:24,maxCubes:16}),/maxCubes/)
})

test('实心圆截面轴任意朝向，锥台正反收束保留轴线和轮廓',()=>{
  const axis={start:[-2,0,3],end:[3,5,2]}
  for(const profile of [{mode:'cylinder',radius:4},{mode:'cone',radius:3},{mode:'frustum',radius:1,endRadius:3}]) {
    const spec={...axis,...profile}, {cubes,report}=verify(spec),distance=distances(cubes)
    assert.equal(report.shape.layers===1,profile.mode==='cylinder')
    for(const p of curveSample(spec)) assert.ok(distance(p)<=report.error+1e-6)
    for(let i=0;i<=64;i++) assert.ok(distance(axis.start.map((x,k)=>x+(axis.end[k]-x)*i/64))<1e-7)
    assert.ok(solve({...spec,maxCubes:1}).report.blockers.length)
  }
  assert.throws(()=>solve({...axis,mode:'frustum',radius:3}),/endRadius/)
  assert.throws(()=>solve({...axis,mode:'cone',radius:3,axisOnly:true}),/自由旋转/)
  verify({mode:'cone',radius:3,start:[0,0,0],end:[0,6,0]},{id:'java_block'})
})

test('椭球、胶囊、圆角盒支持轴对齐，独立检查表面采样与外凸上界',()=>{
  for(const shape of [{mode:'ellipsoid',radii:[3,2,5]},{mode:'capsule',radius:2,height:9,axis:'x'},{mode:'rounded_box',radius:1,size:[6,3,4]}]) {
    const spec={...shape,origin:[-1,4,6]}, {cubes,report}=verify(spec,{rotate_cubes:false}),distance=distances(cubes)
    for(const point of curveSample(spec)) assert.ok(distance(point)<=report.error+1e-6)
    assert.ok(distance(spec.origin)<1e-6)
    if(spec.radii) for(const c of cubes){
      const norm=Math.hypot(...c.to.map((x,i)=>(x-spec.origin[i])/spec.radii[i]))
      assert.ok((1-1/norm)*Math.hypot(...c.to.map((x,i)=>x-spec.origin[i]))<=report.error+1e-6)
    }
    assert.match(solve({...spec,maxCubes:1,tolerance:0.05}).report.blockers.join(),/表面距离上界/)
  }
})

test('sweep 保留凹截面，支持三维平滑路径，限制总盒数',()=>{
  const {cubes,report}=verify(sweep),distance=distances(cubes)
  assert.ok(report.shape.sectionCount>1)
  assert.ok(distance([2,0.6,0.6])>0.4 && distance([2,-0.6,0.6])<1e-6)
  const smooth={...sweep,interpolation:'bezier',points:[[1,0,0],[3,2,0],[9,4,3]],maxCubes:24}
  const result=verify(smooth)
  assert.ok(result.cubes.length<=24 && result.cubes.length>2)
  assert.ok(solve({...smooth,maxCubes:2}).report.blockers.length)
})

test('拒绝不完整、无效、冲突或超出范围的参数',()=>{
  for(const spec of [{...rim,innerRadius:6},{...rim,mode:'arc'},{...rim,mode:'arc',angle:0},
    {...rim,mode:'arc',angle:361},{...rim,mode:'arc',sides:10,angle:25},{mode:'tube',start:[1,1,1],end:[1,1,1],radius:3,innerRadius:2},
    {...loft,axis:'x'},{...loft,sections:[loft.sections[1],{center:[0,0,0],size:[0,1]}]},
    {...loft,sections:[loft.sections[1],{...loft.sections[2],extra:0}]},{...loft,depth:1},
    {mode:'ellipsoid',radii:[1,Infinity,1]},{mode:'rounded_box',radius:2,size:[3,4,5]},
    {mode:'capsule',radius:2,height:3},{...sweep,outline:[[0,0],[2,2],[2,0],[0,2]]}]) assert.throws(()=>solve(spec))
})

test('curve.fit/create 复用同一形状、UV、接触阻断和撤销流程',t=>{
  const elements=[],edits=[]
  class Cube {
    constructor(data){Object.assign(this,data);this.type='cube';this.faces=structuredClone(faces)}
    init(){elements.push(this)}
  }
  const env={Cube,Project:{texture_width:256,texture_height:256},Format:{},Group:{all:[]},Texture:{all:[]},Outliner:{elements},Undo:{initEdit(){edits.push('start')},finishEdit(){edits.push('finish')}}}
  Object.assign(globalThis,env)
  t.after(()=>{for(const key of Object.keys(env)) delete globalThis[key]})
  const spec={...rim,name:'rim'}, result=curve(spec).data
  assert.equal(result.canCreate,true)
  assert.equal(result.contacts.coplanar,0)
  assert.equal(result.unwrapped,0)
  assert.equal(elements.length,0)
  const created=curve({...spec,op:'create'})
  assert.equal(created.data.added.cubes,result.count)
  assert.equal(elements.length,result.count)
  for(const [i,c] of result.cubes.entries()) assert.deepEqual(c.rotation,elements[i].rotation)
  assert.equal(curve(spec).data.canCreate,false)
  assert.throws(()=>curve({...spec,op:'create'}),/重面/)
  assert.deepEqual(edits,['start','finish'])
})
