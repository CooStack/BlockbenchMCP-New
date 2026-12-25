import test from 'node:test'
import assert from 'node:assert/strict'
import * as Three from 'three'
import { render, renderHelp, renderSchema, checkRenderSize } from '../desktop/render.js'
import { mappingKey } from '../desktop/first-person.js'
import { call, catalog } from '../desktop/native.js'

test('GIF limits apply in both orientations without widening PNG or raising defaults',()=>{
  const size=(width,height,gifMaxP)=>checkRenderSize({path:'test.GIF',width,height,gifMaxP})
  assert.equal('gifMaxP' in renderSchema.properties,false)
  assert.deepEqual(size(undefined,undefined,1440),{width:384,height:384})
  for(const [cap,w,h] of [[undefined,1280,720],[9999,1280,720],[1080,1920,1080],[1440,2560,1440]]) {
    size(w,h,cap); size(h,w,cap)
    assert.throws(()=>size(w+1,h,cap),/GIF 上限/)
    assert.throws(()=>size(h+1,h+1,cap),/GIF 上限/)
  }
  assert.throws(()=>checkRenderSize({width:1280,height:720,gifMaxP:1440}),/PNG/)
})

test('schema exposes only render-specific fields', () => {
  assert.deepEqual(renderSchema.required, [])
  assert.equal('project' in renderSchema.properties, false)
  assert.equal('path' in renderSchema.properties, false)
  assert.equal(renderSchema.properties.times.maxItems, 64)
  assert.equal(renderSchema.properties.views.minProperties, 1)
  assert.equal(renderSchema.properties.views.maxProperties, 4)
  assert.equal(renderSchema.properties.rig.type, 'boolean')
  assert.match(renderSchema.properties.width.description, /像素.*128–1024/)
  assert.match(renderSchema.properties.views.description, /英文字母开头.*从模型中心指向相机的非零 \[x,y,z\]/)
  assert.match(renderHelp, /animation\.idle/)
  assert.match(renderHelp, /rig:true/)
  assert.match(renderSchema.properties.rig.description, /firstPerson:true.*thirdPerson:true.*互斥/)
  assert.match(renderHelp,/rig:true.*互斥.*单独调用 bb_render/)
  for (const name of ['first_person','third_person']) assert.match(catalog({name}).text,/rig:true 互斥.*单独调用 bb_render/)
})

test('reports missing project as an actionable error', async () => {
  const previous = globalThis.Project
  delete globalThis.Project
  try {
    await assert.rejects(render({}), /没有打开/)
  } finally {
    if (previous !== undefined) globalThis.Project = previous
  }
})

test('rejects invalid dimensions and view counts before creating a renderer', async () => {
  const previous = {
    Project: globalThis.Project,
    THREE: globalThis.THREE,
    Canvas: globalThis.Canvas
  }
  let rendererCreated = false
  globalThis.Project = {}
  globalThis.THREE = { WebGLRenderer: class { constructor() { rendererCreated = true } } }
  globalThis.Canvas = { scene: {}, withoutGizmos() {} }
  try {
    await assert.rejects(render({ width: 4096, times: [0] }), /width=4096.*128–1024/)
    await assert.rejects(render({ columns: 9, times: [0] }), /columns=9.*1–8/)
    await assert.rejects(render({ views: {}, times: [0] }), /views 有 0 项.*1–4/)
    await assert.rejects(render({firstPerson:true,views:{front:[0,0,1]}}), /互斥/)
    const conflict = /rig:true.*互斥.*animation_id.*times.*firstPerson.*thirdPerson.*bb_render\(rig:true\)/
    for (const flags of [{firstPerson:true},{thirdPerson:true},{firstPerson:true,thirdPerson:true}]) {
      await assert.rejects(render({...flags,rig:true}),conflict)
    }
    for (const name of ['first_person','third_person']) {
      await assert.rejects(call({name,args:{op:'preview',rig:true}}),conflict)
    }
    await assert.rejects(render({thirdPerson:1}), /thirdPerson/)
    await assert.rejects(render({hand:'off'}),/仅用于 firstPerson/)
    await assert.rejects(render({rig:true,mainArm:'left'}),/仅用于 firstPerson/)
    await assert.rejects(render({firstPerson:true,hand:'left'}),/hand 可选/)
    await assert.rejects(render({thirdPerson:true,mainArm:'off'}),/mainArm 可选/)
    await assert.rejects(render({firstPerson:true,hand:'both',animation_id:'sample',path:'pose.gif',times:[0,1]}),/只能录一手/)
    await assert.rejects(render({thirdPerson:true,firstPerson:true,hand:'both',width:1024,height:1024,times:Array(4).fill(0)}), /16777216/)
    await assert.rejects(render({thirdPerson:true,firstPerson:true,width:1024,height:1024,times:Array(8).fill(0)}), /16777216/)
    await assert.rejects(render({ times: [-1] }), /times 需含 1–64 个非负秒数/)
    const views = Object.fromEntries(['a', 'b', 'c', 'd', 'e'].map(name => [name, [0, 0, -1]]))
    await assert.rejects(render({ views, times: [0] }), /views 有 5 项.*1–4/)
    await assert.rejects(render({ views: { '1side': [1, 0, 0] }, times: [0] }), /views 键“1side”需以英文字母开头/)
    await assert.rejects(render({ times: Array(48).fill(0), columns: 1 }), /高度.*16384.*columns/)
    await assert.rejects(render({ width: 1024, height: 1024, times: Array(16).fill(0) }), /16777216.*width.*times/)
    await assert.rejects(render({ views: { front: [0, 0, 0] }, times: [0] }), /views\.front 方向不能为 \[0,0,0\]/)
    assert.equal(rendererCreated, false)
  } finally {
    for (const key of Object.keys(previous)) {
      if (previous[key] === undefined) delete globalThis[key]
      else globalThis[key] = previous[key]
    }
  }
})

test('renders a multi-angle contact sheet and restores the timeline', async t => {
  const previous = Object.fromEntries(['Project', 'THREE', 'Canvas', 'Timeline', 'Animation', 'Animator', 'Cube', 'Group', 'NullObject', 'Locator', 'Modes', 'document']
    .map(key => [key, globalThis[key]]))
  const rendered = []
  const labels = []
  const cells = []
  const cameras = []
  const backgrounds = []
  let shade = 210
  let gizmosVisible = true
  let failRender = false
  const animation = { playing: false, name: 'sample', uuid: 'a', animators: {}, length: 1 }
  const active = { playing: true, name: 'user', uuid: 'b' }
  const canvases = []
  const makeCanvas = () => {
    const canvas = { width: 0, height: 0, style:{},
    getContext: () => ({
      getImageData(x,y,w,h) {
        if (this.globalCompositeOperation === 'copy') return {data:new Uint8Array(w*h*4).fill(Math.abs(timeline.time-0.1)<1e-6 ? 255 : 0)}
        if (w===128 && h===128) return {data:new Uint8ClampedArray(w*h*4).fill(Math.round(timeline.time*200))}
        return { data: [0, 0, 0, 0, shade, shade, shade, 255] }
      },
      fillRect(x, y, width, height) { backgrounds.push({ color: this.fillStyle, width, height }) },
      setTransform() {}, clearRect() {}, beginPath() {}, setLineDash() {}, moveTo() {}, lineTo() {}, stroke() {}, arc() {}, rect() {}, fill() {},
      measureText(text) { return {width:text.length*7} },
      drawImage() {},
      fillText(label,x,y) { labels.push(label); cells.push([x,y]) }
    }),
    toDataURL: () => 'data:image/png;base64,cG5n' }
    canvases.push(canvas)
    return canvas
  }
  const { Vector3 } = Three
  class WebGLRenderer {
    constructor() { this.domElement = makeCanvas(); this.disposed = false }
    setSize() {}
    render(scene, camera) {
      if (failRender) throw new Error('mock render failure')
      camera.updateMatrixWorld()
      cameras.push(camera.clone())
      rendered.push(globalThis.Timeline.time)
    }
    getContext() { return { isContextLost: () => false } }
    dispose() { this.disposed = true }
  }
  const timeline = {
    time: 0.25,
    playing: false,
    setTime(value) { this.time = value },
    pause() { this.playing = false },
    start() { this.playing = true }
  }
  globalThis.Project = {}
  globalThis.THREE = { ...Three, WebGLRenderer }
  globalThis.Canvas = {
    scene: new Three.Scene(),
    withoutGizmos(callback) {
      gizmosVisible = false
      callback()
      gizmosVisible = true
    }
  }
  globalThis.Timeline = timeline
  globalThis.Animation = { selected: active, all: [active, animation] }
  const position = new Vector3(1, 2, 3)
  const preRotation = new Vector3(3, 2, 1)
  const mesh = new Three.Group()
  Object.defineProperty(mesh, 'position', {value:position})
  mesh.pre_rotation = preRotation
  globalThis.Group = { all: [{ mesh }] }
  globalThis.Animator = {
    showDefaultPose() { position.set(0, 0, 0) },
    stackAnimations([clip], _, blend, options) {
      assert.equal(clip, animation)
      assert.equal(options.effects, false)
      assert.equal(Animation.selected, Project.elements.some(node=>node.ik_target) ? animation : active)
      clip.animators.temp = {}
      mesh.pre_rotation = new Vector3()
      position.x = timeline.time
      wing.position.x = 7 + 60 * timeline.time
    },
    displayMeshDeformation() {}
  }
  const wing = new Three.Mesh(new Three.BoxGeometry(40, 4, 10))
  wing.position.set(7, 18, -6)
  Canvas.scene.background = 'original'
  Canvas.scene.add(wing)
  globalThis.Cube = { all: [{ mesh: wing }] }
  globalThis.document = { createElement: makeCanvas }
  try {
    Project.elements = Cube.all
    Canvas.scene.add(mesh)
    timeline.playing = true
    const views = { front: [0, 0, -1], side: [1, 0, 0] }
    await render({ views, fitHeight: true, width: 512, height: 512 })
    assert.deepEqual(backgrounds.pop(), { color: '#151b24', width: 1024, height: 229 })
    for (const camera of cameras.splice(0)) {
      const projection = new Three.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      const box = new Three.Box3().setFromObject(wing).applyMatrix4(projection)
      assert.ok(box.min.z > -1 && box.max.z < 1)
      assert.ok(box.min.x < -0.9 && box.min.x > -1 && box.max.x > 0.9 && box.max.x < 1)
      assert.ok(box.min.y > -1 && box.max.y < 1)
    }
    assert.deepEqual(labels.splice(0), ['front', 'side'])
    assert.deepEqual(rendered.splice(0), [0.25, 0.25])
    const {GifReader} = await import('omggif')
    for (const fps of [undefined,3,24]) {
      const movie = await render({animation_id:'sample',path:'review.gif',width:128,height:128,fps})
      const reader = new GifReader(Buffer.from(movie.image,'base64'))
      assert.equal(reader.numFrames(),fps??20)
      assert.equal(reader.loopCount(),0)
      assert.equal(rendered.splice(0).reduce((sum,t,i)=>{
        assert.equal(t,i/(fps??20))
        return sum+reader.frameInfo(i).delay
      },0),100)
      assert.equal(timeline.time,0.25)
      cameras.length=backgrounds.length=0
    }
    const times = [0, 0.5, 2 / 3]
    shade = 20
    const result = await render({ animation_id: 'sample', times, views, width: 128, height: 128, columns: 2 })
    assert.deepEqual(backgrounds.pop(), { color: '#e6ecf2', width: 256, height: 456 })
    for (const camera of cameras.slice(0, times.length)) {
      const start = new Vector3(-13, 18, -6).project(camera)
      const end = new Vector3(67, 18, -6).project(camera)
      assert.ok(Math.abs(start.x) > 0.9 && Math.abs(start.x) < 1)
      assert.ok(Math.abs(end.x) > 0.9 && Math.abs(end.x) < 1)
      assert.ok(start.x * end.x < 0)
    }
    assert.equal(wing.position.x, 7)
    assert.deepEqual(rendered, [0, 0.5, 2 / 3, 0, 0.5, 2 / 3])
    assert.deepEqual(labels, ['front · 0s', 'front · 0.5s', 'front · 0.667s', 'side · 0s', 'side · 0.5s', 'side · 0.667s'])
    assert.match(result.text, /3 个时间点 × 2 个离屏视角/)
    assert.equal(result.image, 'cG5n')
    assert.equal(mesh.pre_rotation, preRotation)
    assert.equal(timeline.time, 0.25)
    assert.equal(globalThis.Canvas.scene.background, 'original')
    assert.deepEqual(animation.animators, {})
    assert.deepEqual(position, new Vector3(1, 2, 3))
    await render({ background: '#223344' })
    assert.equal(backgrounds.pop().color, '#223344')
    const arm = { name: 'arm', uuid: 'arm-id', mesh: new Three.Group() }
    Canvas.scene.add(arm.mesh)
    Object.assign(Project,{format:{id:'geckolib_model'},groups:[arm],model_3d:Canvas.scene})
    await assert.rejects(render({firstPerson:true}), /尚未绑定/)
    Project[mappingKey] = {right:{bone:'arm',grip:[1,2,3]},fov:58,aspect:2}
    await assert.rejects(render({thirdPerson:true}),/根轨混合.*driver/)
    const driverRoot = {name:'root',uuid:'root-id',origin:[0,0,0],mesh:new Three.Group(),parent:'root'}
    const grip = {name:'grip',uuid:'grip-id',mesh:new Three.Group(),parent:driverRoot}
    arm.parent=driverRoot
    Canvas.scene.add(driverRoot.mesh)
    driverRoot.mesh.add(grip.mesh,arm.mesh)
    Project.groups.push(driverRoot,grip)
    Cube.all[0].parent=grip
    await call({name:'third_person',args:{op:'driver',driver:{root:'root',grip:'grip',liftY:2,liftForward:2,pitch:-65,yaw:10,lateralReach:5,lateralOffset:1,sweep:1,cancelYaw:5,cancelRoll:5,backPitch:0.4,gripBackPitch:0.6}}})
    cameras.length = rendered.length = 0
    await render({firstPerson:true, animation_id:'sample', times:[0,0.5]})
    assert.deepEqual(rendered,[0,0.5])
    for (const c of cameras) assert.ok(c.isPerspectiveCamera && c.fov===58 && c.aspect===2 && c.near===0.05)
    cameras.length = rendered.length = 0
    const paired = await render({firstPerson:true, thirdPerson:true, rig:false, animation_id:'sample', times:[0,0.5]})
    assert.match(paired.text,/第三人称.*2 个时间点 × 2 个离屏视角/)
    assert.match(paired.diagnostics,/准星检查/)
    assert.doesNotMatch(paired.diagnostics,/辅助掌/)
    assert.deepEqual(rendered,[0,0.5,0,0.5])
    assert.ok(cameras[0].isPerspectiveCamera && cameras[2].isOrthographicCamera)
    assert.deepEqual(backgrounds.pop(),{color:'#e6ecf2',width:1280,height:768})
    assert.match(paired.diagnostics,/根轨混合.*抬起/)
    assert.doesNotMatch(paired.diagnostics,/armPose|映射解肩|原版持物/)
    const baseline = await call({name:'third_person',args:{op:'preview',matrices:true,firstPerson:true,animation_id:'sample',times:[0,0.5]}})
    assert.match(baseline.text,/根轨混合.*18°/)
    assert.deepEqual(baseline.data.matrices.map(m=>[m.lift,m.arms[0].raiseDeg]),[[0,18],[0,18]])
    assert.match(labels.at(-1),/第三人称 · 根轨混合/)
    assert.doesNotMatch(labels.at(-3),/根轨混合/)
    for (const armPose of ['item','mapped','driven']) await assert.rejects(render({thirdPerson:true,armPose}),/已移除/)
    const side = await render({thirdPerson:true, animation_id:'sample', times:[0.5], views})
    assert.match(side.text,/第三人称.*2 个离屏视角/)
    assert.doesNotMatch(side.text,/准星/)
    labels.length = cameras.length = cells.length = 0
    const both = await call({name:'first_person',args:{op:'preview',thirdPerson:true,hand:'both',mainArm:'left'}})
    assert.match(both.text,/共 4 帧/)
    assert.deepEqual(labels.map(label=>label.split(' · ').slice(0,2)),[
      ['主手（左）镜像','第一人称'],['副手（右）','第一人称'],['主手（左）镜像','第三人称'],['副手（右）','第三人称']])
    assert.deepEqual(cells,[[8,20],[648,20],[8,404],[648,404]])
    assert.ok(cameras[2].projectionMatrix.equals(cameras[3].projectionMatrix))
    assert.ok(cameras[2].matrixWorld.equals(cameras[3].matrixWorld))
    labels.length = cameras.length = cells.length = 0
    const multi=await call({name:'third_person',args:{op:'preview',hand:'both',matrices:true,views,animation_id:'sample',times:[0,0.25,0.5],columns:2}})
    assert.match(multi.text,/共 12 帧/)
    assert.deepEqual(cells.filter((_,i)=>i%3===0),[0,1,2,3].map(i=>[8,17+816*i]))
    assert.match(multi.text,/第三人称矩阵：\ntime=0/)
    const hands=multi.data.matrices
    assert.deepEqual(hands.map(h=>[h.time,h.hand,h.arms[0].side]),[0,0.25,0.5].flatMap(t=>[[t,'main','right'],[t,'off','left']]))
    for (const view of ['firstPerson','thirdPerson']) {
      const single=await render({[view]:true,hand:'off',animation_id:'sample',path:'off.gif',fps:3,width:128,height:128})
      assert.match(single.text,/副手（左）镜像/)
      assert.equal(new GifReader(Buffer.from(single.image,'base64')).numFrames(),3)
    }
    class NullObject { static all = [] }
    globalThis.Locator={all:[]}
    const handMesh = new Three.Group()
    handMesh.position.x = 3
    arm.mesh.position.x = 0
    arm.mesh.updateMatrixWorld(true)
    handMesh.updateMatrixWorld(true)
    Canvas.scene.add(handMesh)
    const hand = {uuid:'hand',name:'hand',mesh:handMesh,parent:arm}
    arm.parent = 'root'
    Group.all = [{mesh,uuid:'legacy',name:'legacy',parent:'root'},arm,hand]
    NullObject.animator = {getIKChain:()=>({bones:[arm,hand],target:hand})}
    const goal = {type:'null_object',uuid:'goal',name:'goal',position:[0,0,0],ik_target:'hand',selected:false,
      mesh:new Three.Group(),parent:'root',constructor:{animator:NullObject.animator}}
    goal.mesh.position.x=5
    Canvas.scene.add(goal.mesh)
    NullObject.all=[goal]
    globalThis.NullObject=NullObject
    Project.elements=[...Cube.all,goal]
    Project.groups=[arm,hand]
    Project.model_3d=Canvas.scene
    const diagnostic = await render({rig:true,views:{front:[0,0,-1]},width:128,height:128})
    assert.match(diagnostic.text,/共 1 帧/)
    const overlay=canvases.at(-1)
    assert.equal(overlay.width,128)
    assert.equal(overlay.height,128)
    assert.ok(labels.some(label=>/伸展 100% · 超距 2/.test(label)), '离屏帧包含超距和末端偏差')
    arm.parent=driverRoot
    Project.groups.push(driverRoot,grip)
    const scan = await render({firstPerson:true,thirdPerson:true,hand:'both',scanAim:true,animation_id:'sample',times:[0,0.3,0.5]})
    assert.match(scan.text,/额外抽查 9 帧：压准星 0.1s 100%/)
    assert.match(scan.text,/副手（左）镜像 · 额外抽查 9 帧/)
    assert.match(scan.text,/共 12 帧/)
    const before=structuredClone(Project[mappingKey])
    const args={op:'preview',animation_id:'sample',times:[0,0.2],adjust:{scale:0.75}}
    const trial=await call({name:'third_person',raw:true,args:{...args,firstPerson:true,matrices:true}})
    assert.match(trial.text,/第三人称只读试摆/)
    const refs=JSON.parse(trial.text.split('第三人称矩阵：')[1])
    assert.deepEqual(refs.map(r=>r.time),args.times)
    assert.equal(refs[0].itemRoot[0],0.75)
    assert.equal(refs[0].arms[0].sampledArm.length,16)
    const fp=await call({name:'first_person',args:{...args,thirdPerson:true}})
    assert.match(fp.text,/第一人称只读试摆/)
    assert.deepEqual(Project[mappingKey],before)
    await assert.rejects(call({name:'third_person',args:{...args,scale:2}}),/adjust/)
    await assert.rejects(call({name:'third_person',args:{...args,matrices:true,times:[0,0.1,0.2,0.3]}}),/最多 3/)
    assert.equal(timeline.time,0.25)
    assert.equal(wing.position.x,7)
    assert.equal(wing.parent,Canvas.scene)
    failRender=true
    await assert.rejects(render({firstPerson:true, animation_id:'sample', times:[0.5]}),/mock render failure/)
    assert.equal(timeline.time,0.25)
    assert.equal(wing.position.x,7)
    assert.deepEqual(animation.animators,{})
    failRender=false
    const pair = ['fp','tp'].map((side,index)=>({name:`animation.draw.${side}`,uuid:side,length:index+1,animators:{}}))
    Animation.all.push(...pair)
    const original = Animator.stackAnimations
    const samples = []
    Animator.stackAnimations = ([clip])=>{
      samples.push([clip.uuid, Timeline.time])
      assert.equal(Animation.selected,clip)
      clip.animators.temp = {}
    }
    const comparison = await render({firstPerson:true,thirdPerson:true,animation_id:'tp',times:[0.25,1.5]})
    assert.match(comparison.text,/animation.draw.fp.*\n.*animation.draw.tp/)
    assert.deepEqual(samples,[['tp',0.25],['tp',1.5],['fp',0.25],['fp',1],['tp',0.25],['tp',1.5]])
    assert.deepEqual(pair.map(c=>c.animators),[{},{}])
    assert.equal(Animation.selected,active)
    assert.equal(Timeline.time,0.25)
    Animator.stackAnimations = original
    await t.test('mapped views isolate live, sampled and missing clips in sheets, matrices and GIFs', async () => {
      const anims = Animation.all, animator = Animator, draw = WebGLRenderer.prototype.render
      const [fpOnly,tpOnly] = pair
      const shared = {name:'animation.draw',uuid:'base',length:1,animators:{}}
      const poses = [], frames = {fp:16,tp:32,base:48}
      const mapped = {firstPerson:true,thirdPerson:true,matrices:true}
      const movie = {path:'mapped.gif',fps:3,width:128,height:128}
      globalThis.Modes = {animate:true}
      globalThis.Animator = {
        ...animator,
        showDefaultPose() { arm.mesh.position.x = 0 },
        stackAnimations([clip]) {
          assert.equal(Animation.selected,clip)
          clip.animators.temp = {}
          arm.mesh.position.x = frames[clip.uuid]
        }
      }
      WebGLRenderer.prototype.render = function(...args) {
        poses.push(arm.mesh.position.x)
        draw.apply(this,args)
      }
      try {
        const liveX = 64
        arm.mesh.position.x = liveX
        for (const source of pair) {
          const first = source === fpOnly
          const missing = first ? '第三人称' : '第一人称'
          const opposite = first ? {thirdPerson:true} : {firstPerson:true}
          const expected = (x,n) => Array(n).fill(first ? x : 0).concat(Array(n).fill(first ? 0 : x))
          Animation.all = [source]
          Animation.selected = source
          labels.length = 0
          const live = await render({...mapped,hand:'both'})
          assert.deepEqual(poses.splice(0),expected(liveX,2))
          assert.equal(labels.filter(label=>label.includes('无对应动画')).length,2)
          assert.ok(live.diagnostics.includes(`${missing}动画：无对应动画，显示绑定静态姿态`))
          assert.ok(live.diagnostics.includes(source.name))
          assert.deepEqual(live.data.matrices.map(m=>m.animation),Array(2).fill(first ? null : source.name))
          const single = await render({...opposite,animation_id:source.uuid,times:[0,0.5],matrices:first})
          assert.deepEqual(poses.splice(0),[0,0])
          if (first) {
            const [a,b] = single.data.matrices
            assert.deepEqual(a.arms[0].sampledArm,b.arms[0].sampledArm)
            assert.deepEqual(a.arms[0].sampledArm,live.data.matrices[0].arms[0].sampledArm)
          }
          await render({...mapped,times:[0.2]})
          assert.deepEqual(poses.splice(0),expected(frames[source.uuid],1))
          const preview = await render({...mapped,hand:'both',scanAim:true,animation_id:source.uuid,times:[0,0.5]})
          assert.equal(preview.diagnostics.includes('额外抽查'),first)
          if (first) {
            assert.deepEqual(poses.splice(-4),[0,0,0,0])
            assert.ok(poses.length > 4 && poses.every(x=>x===16))
          }
          else assert.deepEqual(poses,[0,0,0,0,32,32,32,32])
          poses.length = 0
          await assert.rejects(render({...movie,...opposite,animation_id:source.uuid}),new RegExp(`无法录制${missing} GIF.*缺少动画.*共享动画`))
          assert.equal(poses.length,0)
          assert.equal(arm.mesh.position.x,liveX)
          assert.equal(Animation.selected,source)
          assert.equal(Timeline.time,0.25)
          assert.deepEqual(source.animators,{})
        }
        Animation.all = [fpOnly,shared]
        Animation.selected = fpOnly
        const fallback = await render(mapped)
        assert.deepEqual(poses.splice(0),[liveX,48])
        assert.equal(fallback.data.matrices[0].animation,shared.name)
        const gif = await render({...movie,thirdPerson:true,animation_id:'fp'})
        assert.match(gif.text,/第三人称动画：animation\.draw(?: ·|$)/)
        assert.deepEqual(poses.splice(0),[48,48,48])
        Animation.all = [shared,...pair]
        Animation.selected = shared
        await render(mapped)
        assert.deepEqual(poses.splice(0),[16,32])
        const pairedGif = await render({...movie,thirdPerson:true,animation_id:'fp'})
        assert.match(pairedGif.text,/第三人称动画：animation\.draw\.tp/)
        assert.deepEqual(poses.splice(0),Array(6).fill(32))
        Animation.selected = tpOnly
        fpOnly.playing = true
        await render(mapped)
        assert.deepEqual(poses.splice(0),[16,32])
        fpOnly.playing = false
        await render(mapped)
        assert.deepEqual(poses.splice(0),[16,liveX])
        assert.deepEqual(Animation.all.map(c=>c.animators),[{},{},{}])
        Animation.all = [tpOnly]
        failRender = true
        await assert.rejects(render(mapped),/mock render failure/)
        assert.equal(arm.mesh.position.x,liveX)
        assert.equal(Animation.selected,tpOnly)
        assert.equal(Timeline.time,0.25)
      } finally {
        failRender = false
        WebGLRenderer.prototype.render = draw
        globalThis.Animator = animator
        globalThis.Modes = previous.Modes
        arm.mesh.position.x = 0
        Animation.selected = active
        Animation.all = anims
      }
    })
    await assert.rejects(render({ animation_id: 'missing' }), /找不到动画“missing”/)
    Animation.all.push({ name: 'sample', uuid: 'c' })
    await assert.rejects(render({ animation_id: 'sample' }), /重名/)
    failRender = true
    await assert.rejects(render({ animation_id: 'a', times: [0], width: 128, height: 128 }), /mock render failure/)
    assert.equal(gizmosVisible, true)
    assert.equal(mesh.pre_rotation, preRotation)
    assert.equal(Animation.selected, active)
    assert.equal(timeline.playing, true)
    assert.deepEqual(animation.animators, {})
    assert.deepEqual(position, new Vector3(1, 2, 3))
    assert.equal(timeline.time, 0.25)
    assert.equal(globalThis.Canvas.scene.background, 'original')
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete globalThis[key]
      else globalThis[key] = value
    }
  }
})
