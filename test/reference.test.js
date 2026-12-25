import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {registerReference} from '../desktop/reference.js'
import {info,nativeResult} from '../desktop/results.js'

// 只替代浏览器的 PNG 编解码；实际像素取样、模型矩阵、投影及误差计算使用工具原实现。
function fixture(t,w=16,h=16) {
  let run,help,drawn,drawnWidth,decode
  registerReference({add(name,description,callback){assert.equal(name,'reference');run=callback;help=description},info,
    find:(items,name)=>items.find(o=>o.name===name)})
  const header=Buffer.from('89504e470d0a1a0a0000000d494844520000000000000000','hex')
  header.writeUInt32BE(w,16);header.writeUInt32BE(h,20)
  const image=header.toString('base64')
  const model=new THREE.Group()
  model.position.set(4,12,8); model.scale.set(3,2,1)
  const group=new THREE.Group(); model.add(group)
  const parent={name:'body',mesh:group,parent:'root'}
  const cubes=[]
  function box(name,x,y,z,size=[4,4,4]) {
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(...size))
    mesh.position.set(x,y,z);group.add(mesh)
    cubes.push({name,mesh,parent}); return mesh
  }
  const env={THREE,Project:{model_3d:model},Cube:{all:cubes},Group:{all:[parent]},
    Image:class {width=w;height=h;async decode(){decode?.()}},document:{createElement(){
      return {toDataURL:()=> 'data:image/png;base64,preview',getContext(){return ctx}}
    }}}
  const initial=Object.getOwnPropertyDescriptors(globalThis)
  Object.assign(globalThis,env)
  t.after(()=>{
    for (const key of Object.keys(env)) {
      if (initial[key]) Object.defineProperty(globalThis,key,initial[key]); else delete globalThis[key]
    }
  })
  const src=new Uint8ClampedArray(w*h*4)
  const rect=(x,y,rw,rh,color=[60,140,110,255])=>{
    for(let v=y;v<y+rh;v++) for(let u=x;u<x+rw;u++) src.set(color,4*(v*w+u))
  }
  const ctx={drawImage(_,x,y,rw,rh,_u,_v,sw,sh){
    drawnWidth=sw
    drawn=new Uint8ClampedArray(sw*sh*4)
    for(let v=0;v<sh;v++) for(let u=0;u<sw;u++) {
      const i=(Math.floor(y+(v+.5)*rh/sh)*w+Math.floor(x+(u+.5)*rw/sw))*4
      drawn.set(src.subarray(i,i+4),4*(v*sw+u))
    }
  },getImageData:()=>({data:drawn}),putImageData(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},fillRect(){},strokeText(){},fillText(){}}
  return {call:(args={})=>run({image,...args}),help,box,rect,group,parent,pixel:(x,y)=>drawn.slice(4*(x+y*drawnWidth),4*(x+y*drawnWidth)+4),onDecode(fn){decode=fn}}
}

test('校准恢复像素比例和偏移，特征点反投影不臆造深度，校准可跨视图对照复用',async t=>{
  const {call,rect,help}=fixture(t)
  assert.match(help,/anchors/)
  rect(2,1,8,9)
  const anchors=[{point:[0,0,0],pixel:[8,12]},{point:[0,4,0],pixel:[8,4]},{point:[2,2,0],pixel:[4,8]}]
  const points=[{name:'eye',pixel:[6,8],point:[2,2,7]}]
  const result=await call({op:'calibrate',anchors,points})
  assert.equal(result.image,'preview')
  assert.deepEqual(result.data.reference,{count:72,bounds:[2,1,10,10]})
  assert.equal(result.data.maxResidualPx,0)
  assert.equal(result.data.calibration.scale,2)
  assert.deepEqual(result.data.calibration.origin,[8,12])
  const feature=result.data.points[0]
  assert.deepEqual(feature.plane,[1,2,null]); assert.deepEqual(feature.deltaPx,[-2,0]); assert.equal(feature.errorUnits,1)
  const side=await call({op:'calibrate',...result.data.calibration,view:'side',points})
  assert.deepEqual(side.data.points[0].plane,[null,2,1]);assert.deepEqual(side.data.points[0].deltaPx,[-12,0])
  const top=await call({op:'calibrate',scale:1,rotation:90,view:'top',points:[{pixel:[6,11]}]})
  assert.deepEqual(top.data.points[0].plane,[3,null,2])
  const rotated=await call({op:'calibrate',anchors:[anchors[0],{point:[0,3,0],pixel:[14,12]}]})
  assert.equal(rotated.data.calibration.rotation,90)
  const noisy=await call({op:'calibrate',anchors:[...anchors,{point:[2,2,0],pixel:[6,7]}]})
  assert.ok(noisy.data.maxResidualPx>0)
})

test('重合、位移和超出画面的方盒：原图坐标、双向偏差、热图与遮挡去重',async t=>{
  const {call,rect,box,pixel}=fixture(t)
  rect(4,4,8,8)
  const mesh=box('base',0,0,0)
  box('behind',0,0,4)
  const perfect=await call({scale:2})
  assert.equal(perfect.data.model.cubes,2); assert.equal(perfect.data.model.count,64)
  assert.equal(perfect.data.iou,1); assert.equal(perfect.data.missing.maxPx,0)
  mesh.position.x=1
  const shifted=await call({scale:2,ids:['base'],opacity:1})
  assert.equal(shifted.data.iou,.6);assert.equal(shifted.data.overlap,48)
  assert.equal(shifted.data.missing.count,16);assert.equal(shifted.data.extra.count,16)
  assert.equal(shifted.data.missing.maxPx,2);assert.equal(shifted.data.extra.maxUnits,1)
  assert.deepEqual(shifted.data.extra.pixel,[2.5,4.5])
  assert.equal(pixel(2,4)[0],255);assert.equal(pixel(11,4)[2],255);assert.equal(pixel(5,6)[1],207)
  assert.match(nativeResult('reference',shifted).text,/iou=0.6/)
  const crop=await call({scale:2,region:[4,4,5,5],ids:['base'],mode:'overlay'})
  assert.deepEqual(crop.data.model.bounds,[4,4,9,9]);assert.equal(crop.data.model.clipped,1)
  mesh.position.x=200
  const outside=await call({scale:2,ids:['base']})
  assert.equal(outside.data.iou,0);assert.equal(outside.data.model.clipped,1);assert.equal(outside.data.missing.maxPx,null)
})

test('旋转子组依据投影凸包而非 AABB；忽略隐藏部件且不改工程',async t=>{
  const {call,rect,group,box,parent}=fixture(t)
  rect(0,0,16,16)
  group.rotation.z=Math.PI/4
  const mesh=box('tilted',0,0,0)
  box('hidden',0,0,0,[16,16,16]).visible=false
  const before=mesh.position.toArray()
  const {data}=await call({scale:2,ids:['body']})
  assert.equal(data.model.cubes,1);assert.equal(data.model.count,60)
  assert.deepEqual(data.model.bounds,[3,3,13,13]);assert.deepEqual(before,mesh.position.toArray())
  parent.visibility=false
  await assert.rejects(call({scale:2}),/可见方盒/)
})

test('提取外轮廓行，裁剪局部保留原图坐标，空白参考区域可检查额外模型',async t=>{
  const {call,rect,box,pixel}=fixture(t)
  rect(6,4,4,4);rect(12,4,2,4)
  const {data}=await call({op:'inspect',region:[2,2,13,12],rows:[2,4,7,8]})
  assert.deepEqual(data.reference.rows,[[2,null,null],[4,6,14],[7,6,14],[8,null,null]])
  assert.deepEqual([...pixel(4,2)],[51,214,222,255])
  box('base',0,0,0)
  const blank=await call({region:[4,8,8,8],scale:2,rows:[8,12]})
  assert.equal(blank.data.iou,0);assert.equal(blank.data.extra.count,32);assert.equal(blank.data.extra.maxUnits,null)
  assert.deepEqual(blank.data.model.rows,[[8,4,12],[12,null,null]])
  await assert.rejects(call({op:'inspect',rows:[16]}),/rows/)
})

test('实色底、透明度阈值、局部取样及缩小长图仍按原图坐标输出',async t=>{
  const {call,rect,box}=fixture(t,2048,32)
  rect(0,0,2048,32,[255,251,254,255]);rect(1020,12,8,8);rect(0,0,4,4,[0,0,0,90])
  const bg={background:'#ffffff',tolerance:5}
  const small=await call({op:'inspect',...bg})
  assert.deepEqual(small.data.sampleSize,[1024,16]);assert.deepEqual(small.data.reference,{count:16,bounds:[1020,12,1028,20]})
  box('center',0,0,0)
  const local=await call({region:[1010,4,24,24],...bg,scale:2})
  assert.equal(local.data.iou,1);assert.equal(local.data.reference.count,64)
  const alpha=await call({op:'inspect',...bg,alpha:80,region:[0,0,20,20]})
  assert.equal(alpha.data.reference.count,16)
  await assert.rejects(call({op:'inspect',...bg,region:[5,0,10,10]}),/前景为空/)
})

test('拒绝歧义或退化校准、非法图像、裁剪越界与解码时切换工程',async t=>{
  const {call,rect,onDecode}=fixture(t)
  rect(2,2,8,8)
  const anchors=[{point:[0,0,0],pixel:[1,1]},{point:[0,0,4],pixel:[2,2]}]
  await assert.rejects(call({op:'other'}),/reference.op/)
  await assert.rejects(call({image:'not png'}),/PNG/)
  await assert.rejects(call({anchors}),/重合/)
  await assert.rejects(call({anchors,scale:2}),/不能同时/)
  await assert.rejects(call({scale:0}),/scale/)
  await assert.rejects(call({scale:2,view:'isometric'}),/view/)
  await assert.rejects(call({op:'inspect',region:[0,0,17,15]}),/region/)
  await assert.rejects(call({op:'inspect',points:[{pixel:[-1,1]}]}),/pixel/)
  await assert.rejects(call({op:'inspect',background:'white'}),/background/)
  onDecode(()=>{globalThis.Project={}})
  await assert.rejects(call(),/工程已切换/)
})
