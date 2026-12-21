import {splitBox,cutRing} from '../desktop/geometry.js'
import {call} from '../desktop/native.js'
import test from 'node:test'
import assert from 'node:assert/strict'
test('环切两张四边面，共享边只增加一个顶点',()=>{
  const vertices={a:[0,0],b:[1,0],c:[1,1],d:[0,1],e:[1,2],f:[0,2]}
  globalThis.MeshFace=class{constructor(m,data){Object.assign(this,data)}}
  let index=0
  const mesh={vertices,faces:{a:{getSortedVertices:()=>['a','b','c','d'],uv:vertices},b:{getSortedVertices:()=>['d','c','e','f'],uv:vertices}},addVertices(...vs){return vs.map(p=>{const k='p'+index++;vertices[k]=p;return k})},addFaces(f){this.faces['f'+index++]=f}}
  assert.deepEqual(cutRing(mesh,['a','b'],1),{cut:2,added:3})
  assert.equal(Object.keys(mesh.faces).length,4)
  assert.equal(Object.keys(vertices).length,9)
})
test('切片保持相邻 UV，隐藏内部面，拒绝过密网格',()=>{
  const cube={from:[-2,0,0],to:[2,2,2],faces:{south:{uv:[0,0,4,2]},east:{uv:[0,0,2,2]}}}
  const [a,b]=splitBox(cube,{x:[0]})
  assert.deepEqual(a.faces.south.uv,[0,0,2,2]);assert.deepEqual(b.faces.south.uv,[2,0,4,2])
  assert.ok(a.faces.east.inside);assert.ok(!b.faces.east.inside)
  assert.throws(()=>splitBox(cube,{},0.0001),/过密.*grid.*1024/)
  assert.throws(()=>splitBox(cube,{},0),/grid.*大于 0/)
  assert.throws(()=>splitBox(cube,{},0.1),/2048.*cuts.*grid/)
  assert.throws(()=>splitBox({...cube,to:[2,0,2]}),/y 轴.*to\[1\].*from\[1\]/)
})
test('环切、选区和拓扑区分锁定、面键、顶点键和参数范围',async()=>{
  const mesh={name:'sheet',locked:true,vertices:{a:[],b:[],c:[]},faces:{}}
  Object.assign(globalThis,{Mesh:{all:[mesh]},Undo:{initEdit(){},finishEdit(){}},Canvas:{updateAll(){}}})
  const run=(name,args)=>call({name,shared:true,args:{id:'sheet',...args}})
  await assert.rejects(run('ring',{count:0}),/sheet.*锁定/)
  mesh.locked=false
  await assert.rejects(run('ring',{count:65}),/count.*1.*64.*整数/)
  await assert.rejects(run('ring',{edge:['a']}),/edge.*两个顶点键/)
  await assert.rejects(run('ring',{edge:['a','b']}),/edge.*四边面.*相邻/)
  await assert.rejects(call({name:'mesh_select'}),/shared:true/)
  await assert.rejects(run('mesh_select',{faces:['side']}),/faces.*side.*mesh_data/)
  await assert.rejects(run('mesh_select',{edges:[['a','z']]}),/edges.*z.*mesh_data/)
  await assert.rejects(run('topology',{op:'merge',vertices:['a','z']}),/vertices.*z.*mesh_data/)
  await assert.rejects(run('topology',{op:'add',polygons:[['a','b','a']]}),/polygons.*重复/)
  await assert.rejects(run('topology',{op:'add',polygons:[['a','b']]}),/polygons.*3.*4/)
})
test('几何导入区分索引、空骨骼、父级缺失及循环',async()=>{
  const load=(bones,index=0)=>call({name:'geometry',args:{data:{'minecraft:geometry':[{bones}]},index}})
  await assert.rejects(load([],1),/minecraft:geometry.*\[1\].*index/)
  await assert.rejects(load([]),/bones.*至少/)
  await assert.rejects(load([{name:'leaf',parent:'tree'}]),/leaf.*parent.*tree.*不存在/)
  await assert.rejects(load([{name:'a',parent:'b'},{name:'b',parent:'a'}]),/parent.*循环/)
})
test('几何体参数指出具体字段、范围及可选类型',async()=>{
  const solid=item=>call({name:'solids',args:{items:[item]}})
  await assert.rejects(solid({segments:2}),/items\[0\]\.segments.*3.*128/)
  await assert.rejects(solid({detail:7}),/detail.*0.*6/)
  await assert.rejects(solid({radius:0}),/radius.*大于 0/)
  await assert.rejects(solid({height:-1}),/height.*大于 0/)
  await assert.rejects(solid({kind:'box'}),/kind.*sphere.*dodecahedron/)
})
