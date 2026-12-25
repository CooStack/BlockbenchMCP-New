import test from 'node:test'
import assert from 'node:assert/strict'
import * as Three from 'three'
import {render,renderSchema,renderHelp} from '../desktop/render.js'

// 用真实 Three 矩阵、简化的 WebGL/2D 记录器检查相机、图层合成、状态恢复。
function scene(t) {
  const root=new Three.Scene(), draws=[], operations=[]
  const group={name:'arm',uuid:'g',mesh:new Three.Group(),parent:'root'}
  root.add(group.mesh)
  function cube(name,uuid,x,parent) {
    const mesh=new Three.Mesh(new Three.BoxGeometry(2,2,2))
    mesh.position.set(x,0,0)
    ;(parent?.mesh??root).add(mesh)
    return {type:'cube',name,uuid,mesh,parent:parent??'root'}
  }
  const far=cube('body','c1',30),tip=cube('tip','c2',1,group),hidden=cube('hidden','c3',-40)
  tip.mesh.geometry.translate(1,0,0)
  far.mesh.position.z=-30
  hidden.mesh.visible=false
  const a={uuid:'a',name:'swing',length:1,animators:{}}, b={uuid:'b',name:'other',length:1,animators:{}}
  const config={}
  class Renderer {
    domElement={}
    setSize() {}
    render(scene,camera) {
      camera.updateMatrixWorld(true)
      draws.push({time:Timeline.time,x:group.mesh.position.x,far:far.mesh.visible,hidden:hidden.mesh.visible,
        mat:scene.overrideMaterial,camera:camera.clone()})
      if (config.fail) throw Error('render failed')
    }
    getContext(){return {isContextLost:()=>false}}
    dispose(){config.disposed=true}
  }
  function canvas() {
    const ctx={
      save(){},restore(){},translate(){},beginPath(){},clip(){},rect(){},moveTo(){},lineTo(){},fill(){},
      arc(x,y,r){operations.push({arc:[x,y,r]})},stroke(){operations.push({stroke:this.strokeStyle})},
      fillRect(){operations.push({fill:this.fillStyle,mode:this.globalCompositeOperation})},
      drawImage(){operations.push({alpha:this.globalAlpha})},
      measureText(text){return {width:6*text.length}},fillText(text){operations.push({text})},
      getImageData(){return {data:[10,10,10,255]}}
    }
    return {getContext:()=>ctx,toDataURL:()=> 'data:image/png;base64,YQ=='}
  }
  const globals={
    THREE:{...Three,WebGLRenderer:Renderer}, Canvas:{scene:root,withoutGizmos:fn=>fn()}, Timeline:{time:0.72},
    Animation:{all:[a,b],selected:b}, Group:{all:[group]}, document:{createElement:canvas},
    Project:{groups:[group],elements:[far,tip,hidden],model_3d:root},
    Animator:{showDefaultPose(){group.mesh.position.x=0},stackAnimations([clip]){
      clip.animators.temp={};group.mesh.position.x=(clip===a?10:-10)*Timeline.time**2
    },displayMeshDeformation(){}}
  }
  for (const [key,value] of Object.entries(globals)) {
    const old=Object.getOwnPropertyDescriptor(globalThis,key)
    t.after(()=>{if (old) Object.defineProperty(globalThis,key,old); else delete globalThis[key]})
    globalThis[key]=value
  }
  root.background='saved'
  return {group,far,tip,hidden,draws,operations,a,b,root,config}
}

test('PNG focus crops only XY, isolate preserves visibility, labels map to global cube IDs and frame repeats',async t=>{
  const {draws,tip,far,hidden,operations,root}=scene(t)
  assert.match(renderHelp,/visual.*focus/)
  assert.equal(renderSchema.properties.visual.properties.trail.properties.samples.maximum,128)
  await render({})
  const whole=draws.pop().camera
  assert.ok(whole.right-whole.left>25)
  const result=await render({visual:{focus:['arm'],labels:true}})
  const focused=draws.pop()
  assert.ok(focused.far)
  assert.ok(focused.camera.right-focused.camera.left<3)
  assert.ok(Math.abs(far.mesh.position.clone().project(focused.camera).z)<1)
  assert.deepEqual(result.data.visual.labels,[{id:'C2',name:'tip',uuid:'c2'}])
  assert.match(result.text,/C2 tip c2/)
  assert.ok(operations.some(op=>op.text==='C2'))
  tip.mesh.position.x+=2
  const frame=result.data.visual.frames.front
  await render({visual:{focus:['c2'],frame,isolate:true,mode:'wireframe'}})
  const isolated=draws.pop()
  assert.ok(isolated.mat.wireframe)
  assert.equal(isolated.far,false)
  assert.equal(isolated.hidden,false)
  assert.ok(isolated.camera.projectionMatrix.equals(focused.camera.projectionMatrix))
  assert.equal(root.overrideMaterial,null)
  assert.equal(far.mesh.visible,true)
  assert.equal(hidden.mesh.visible,false)
})

test('animated A/B, onion tints, equal-time path samples and sampled clip restoration',async t=>{
  const {draws,operations,group,a,b}=scene(t)
  const result=await render({animation_id:'swing',times:[0.25],visual:{focus:['arm'],compare:'b',
    mode:'silhouette',onion:{count:2,step:0.25},trail:{nodes:['tip'],range:[0,1],samples:3}}})
  assert.deepEqual(draws.map(d=>d.time),[0.75,0,0.5,0.25,0.75,0,0.5,0.25])
  assert.equal(draws[3].x,0.625)
  assert.equal(draws.at(-1).x,-0.625)
  const camera=draws[0].camera
  for (const d of draws) {
    assert.ok(camera.projectionMatrix.equals(d.camera.projectionMatrix))
    assert.ok(camera.matrixWorld.equals(d.camera.matrixWorld))
  }
  // 轨迹全时段的正负端点决定取景。tip 的几何中心相对原点还有 1 单位。
  assert.ok(Math.abs((camera.left+camera.right)/2+2)<1e-7)
  assert.ok(Math.abs((camera.right-camera.left)*0.92-20)<1e-7)
  assert.deepEqual([...new Set(operations.filter(o=>o.mode==='source-in').map(o=>o.fill))],['#ff812b','#2898ff','#000'])
  assert.equal(operations.filter(o=>o.arc?.[2]===1.6).length,6)
  assert.equal(new Set(operations.map(o=>o.stroke).filter(x=>x?.startsWith('hsl'))).size,2)
  assert.match(result.text,/A=swing；B=other/)
  assert.equal(group.mesh.position.x,0)
  assert.equal(Timeline.time,0.72)
  assert.deepEqual([a.animators,b.animators],[{},{}])
})

test('binding-pose comparison skips ghosts on the reference; static titles and multi-view layout remain paired',async t=>{
  const {draws,operations}=scene(t)
  const result=await render({animation_id:'a',times:[0],views:{front:[0,0,-1],side:[1,0,0]},visual:{compare:'@rest',onion:{count:1}}})
  assert.deepEqual(draws.map(d=>d.time),[0.05,0,0,0.05,0,0])
  assert.equal(Object.keys(result.data.visual.frames).length,2)
  assert.deepEqual(operations.map(o=>o.text).filter(Boolean),['A · front · 0s','B · front · 绑定姿态','A · side · 0s','B · side · 绑定姿态'])
})

test('failed onion capture restores materials, visibility, poses, time and background',async t=>{
  const {config,root,far,hidden,group,a,draws}=scene(t)
  const original=root.overrideMaterial=new Three.MeshBasicMaterial()
  config.fail=true
  await assert.rejects(render({animation_id:'swing',times:[0.5],visual:{focus:['g'],mode:'clay',isolate:true,onion:{}}}),/render failed/)
  assert.ok(draws[0].mat.isMeshMatcapMaterial)
  assert.equal(config.disposed,true)
  assert.equal(root.overrideMaterial,original)
  assert.equal(root.background,'saved')
  assert.equal(far.mesh.visible,true)
  assert.equal(hidden.mesh.visible,false)
  assert.equal(group.mesh.position.x,0)
  assert.equal(Timeline.time,0.72)
  assert.deepEqual(a.animators,{})
})

test('invalid visual options fail before drawing or mutating pose',async t=>{
  const {draws,hidden,b}=scene(t)
  hidden.name='tip'
  b.length=0.25
  for (const [args,pattern] of [
    [{firstPerson:true,visual:{}},/普通 PNG/],[{path:'a.gif',visual:{}},/普通 PNG/],
    [{visual:{isolate:true}},/focus/],[{visual:{focus:['tip']}},/重名/],
    [{visual:{focus:['c3']}},/可见/],[{visual:{trail:{nodes:['arm']}}},/animation_id/],
    [{visual:{frame:[1,1,0]}},/正视宽/],[{visual:{mode:'bad'}},/mode/],
    [{animation_id:'a',visual:{onion:{step:-1}}},/step/],
    [{animation_id:'a',visual:{trail:{nodes:['g'],range:[0,2]}}},/range/],
    [{animation_id:'a',visual:{trail:{nodes:['g'],samples:129}}},/samples/],
    [{animation_id:'a',times:[0.5],visual:{compare:'other'}},/覆盖/],
    [{animation_id:'a',times:Array(32).fill(0.5),visual:{onion:{count:4}}},/256/],
    [{visual:{invalid:true}},/未知参数/]
  ]) await assert.rejects(render(args),pattern)
  assert.equal(draws.length,0)
  assert.equal(Timeline.time,0.72)
})
