import test from 'node:test'
import assert from 'node:assert/strict'
import * as Three from 'three'
import { changeMapping, createFirstPersonScene, createMappedScene, mappingKey, resolveMapping } from '../desktop/first-person.js'
import { fitSupport, solveShoulder } from '../desktop/third-person.js'
import { mappingCode } from '../desktop/first-person-code.js'
import { installFirstPerson } from '../desktop/first-person-view.js'
import { call, catalog } from '../desktop/native.js'
import { aimCoverage, drawCrosshair } from '../desktop/crosshair.js'

const { Matrix4, Vector3 } = Three
const move = (...pos) => new Matrix4().makeTranslation(...pos)
const close = (a, b) => assert.ok(a.distanceTo(b) < 1e-6, `${a.toArray()} vs ${b.toArray()}`)

function fixture() {
  globalThis.THREE = Three
  const root = new Three.Group()
  root.position.set(-17, 1, 3)
  root.rotation.set(0.2, 0, -0.4)
  const project = globalThis.Project = { format: { id: 'geckolib_model' }, groups: [], elements: [], model_3d: root }
  function bone(name, origin, parent) {
    const mesh = new Three.Group()
    const group = { name, uuid: `id-${name}`, origin, parent, mesh }
    mesh.position.fromArray(origin).sub(new Vector3(...(parent?.origin ?? [0,0,0])))
    ;(parent?.mesh ?? root).add(mesh)
    project.groups.push(group)
    return group
  }
  const parent = bone('root', [0, 2, 1])
  const right = bone('R', [5, 7, 0], parent)
  const left = bone('L', [-5, 7, 0], parent)
  const tool = bone('item', [5, 1, -2], right)
  parent.mesh.rotation.set(0.1, -0.2, 0.3, 'ZYX')
  right.mesh.rotation.set(-0.4, 0.3, -0.2, 'ZYX')
  right.mesh.scale.set(1.2, 0.8, 1.1)
  const proxy = { type: 'cube', parent: right, from: [3,-3,-2], to: [7,9,2], origin: [5,7,0], rotation: [90,0,0], mesh: new Three.Mesh() }
  const item = { type: 'cube', parent: tool, mesh: new Three.Mesh() }
  right.mesh.add(proxy.mesh)
  tool.mesh.add(item.mesh)
  project.elements.push(proxy, item)
  project[mappingKey] = { right: 'R', left: { bone: 'L', grip: [1,-4,1], rotation: [0,0,90] }, eye: [1,6,18], rotation: [5,10,-4], fov: 63, aspect: 4/3 }
  return { project, parent, right, left, proxy, item }
}

test('准星按有效画幅居中，采样区避开标题与留边，区分空心、边缘和中心', () => {
  for (const [w,h] of [[640,360],[511,287],[129,128]]) {
    const x=67, y=24, cx=x+w/2, cy=y+h/2
    let alpha = 0, strokes = 0
    const ctx = {
      getImageData(left,top,width,height) {
        assert.equal(left+width/2,cx)
        assert.equal(top+height/2,cy)
        const data = new Uint8Array(4*width*height)
        data[3]=255
        data[(Math.floor(height/2)*width+Math.floor(width/2))*4+3]=alpha
        return {data}
      },
      fillRect(left,top,width,height) {
        assert.ok(left>cx || left+width<cx || top>cy || top+height<cy)
        strokes++
      }
    }
    assert.equal(aimCoverage(ctx,x,y,w,h).blocked,false)
    alpha=255
    assert.equal(aimCoverage(ctx,x,y,w,h).blocked,true)
    drawCrosshair(ctx,x,y,w,h)
    assert.equal(strokes,8)
  }
})

test('固定透视与生成 Java：抵消全局视图，嵌套骨、旋转代理、显式握点、宽细双臂和物品子骨同投影', () => {
  const { project, parent, right, left, item } = fixture()
  const java = mappingCode(resolveMapping())
  assert.match(java, /RenderSystem.getModelViewMatrix\(\)\).invert\(\)/)
  assert.match(java, /FIRST_PERSON_RIGHT_HAND/)
  for (const text of [java, catalog({name:'first_person'}).text, catalog({name:'third_person'}).text]) {
    assert.match(text, /overrides.*自定义渲染.*builtin\/entity/)
  }
  const matrices = [...java.matchAll(/new Matrix4f\(\s*([-+\d.F,eE\s]+)\)/g)].map(([,values]) => new Matrix4().fromArray(values.split(',').map(parseFloat)))
  assert.equal(matrices.length, 5)
  const [view, slimR, wideR, slimL, wideL] = matrices
  const global = new Matrix4().makeRotationY(1.1)
  const camera = new Three.PerspectiveCamera(78, 4/3, 0.05, 384)
  const [, fx, fy] = java.match(/Math.min\((\S+)F \/ projection.m00\(\), (\S+)F \/ projection.m11\(\)\)/)
  const zoom = Math.min(Number(fx) / camera.projectionMatrix.elements[0], Number(fy) / camera.projectionMatrix.elements[5])
  assert.ok(Math.abs(fy/fx - 4/3) < 1e-6)
  const stack = global.clone().invert().scale(new Vector3(zoom, zoom, 1)).multiply(view)
  const projection = camera.projectionMatrix.clone().multiply(global).multiply(stack)
  const boneStack = bone => {
    const p = new Vector3(...bone.origin).divideScalar(16)
    return move(...p).multiply(new Matrix4().makeRotationFromEuler(bone.mesh.rotation)).scale(bone.mesh.scale).multiply(move(...p.negate()))
  }
  for (const slim of [false, true]) {
    project[mappingKey].slim = slim
    const frame = createFirstPersonScene()
    frame.sync()
    frame.scene.updateMatrixWorld(true)
    assert.equal(frame.scene.children.filter(c => c.isMesh).length, 1)
    assert.equal(frame.scene.children.find(c => c.isMesh).geometry, item.mesh.geometry)
    const models = frame.scene.children.filter(c => c.isGroup)
    assert.equal(models.length, 2)
    for (const [i, bone, local, palm] of [[0,right,slim?slimR:wideR,[0,0,-8]], [1,left,slim?slimL:wideL,[1,-4,1]]]) {
      const model = models[i]
      const x = (i ? 1 : -1) * (slim ? 0.5 : 1)
      const expected = new Vector3(...palm).applyMatrix4(bone.mesh.matrixWorld).applyMatrix4(project.model_3d.matrixWorld.clone().invert()).applyMatrix4(resolveMapping().view).divideScalar(16)
      close(new Vector3(x,8,0).applyMatrix4(model.matrixWorld), expected)
      const geo = boneStack(parent).multiply(boneStack(bone)).multiply(move(...bone.origin.map(n => n/16))).multiply(local)
      for (const part of model.children) {
        const { width, height, depth } = part.geometry.parameters
        assert.equal(width, (slim ? 3 : 4) + (part.material.transparent ? 0.5 : 0))
        for (const sx of [-1,1]) for (const sy of [-1,1]) for (const sz of [-1,1]) {
          const corner = new Vector3(sx*width/2, sy*height/2, sz*depth/2)
          const bb = corner.clone().applyMatrix4(part.matrixWorld).project(frame.camera)
          const mc = corner.add(new Vector3(x,4,0)).divideScalar(16).applyMatrix4(geo).applyMatrix4(projection)
          close(new Vector3(bb.x, bb.y, 0), new Vector3(mc.x, mc.y, 0))
        }
      }
    }
    const before = models[0].matrix.clone()
    right.mesh.position.x += 1
    frame.sync()
    assert.ok(!before.equals(models[0].matrix))
    right.mesh.position.x -= 1
    let disposed = false
    item.mesh.geometry.addEventListener('dispose', () => { disposed = true })
    frame.dispose()
    assert.equal(disposed, false)
  }
})

test('站姿固定双肩，按指定主手锁定物品；远端手保持单段原长并如实报告误差', () => {
  const {project, right, left, item} = fixture()
  for (const primary of ['left','right']) for (const slim of [false,true]) {
    Object.assign(project[mappingKey], {primary,slim})
    const frame = createMappedScene(project,true)
    const check = () => {
      const gap = frame.sync()
      frame.scene.updateMatrixWorld(true)
      const models = frame.scene.children.filter(c=>c.isGroup)
      assert.equal(models.length,2)
      const copy = frame.scene.children.find(c=>c.geometry===item.mesh.geometry)
      const root = copy.matrixWorld.clone().multiply(item.mesh.matrixWorld.clone().invert())
      for (const [i,arm] of [primary==='left' ? left : right, primary==='left' ? right : left].entries()) {
        const s = arm===right ? 1 : -1
        const world = models[i].matrixWorld
        const shoulder = new Vector3(s*5,22,0)
        close(new Vector3().setFromMatrixPosition(world),shoulder)
        close(new Vector3().setFromMatrixScale(world),new Vector3(1,1,1))
        assert.ok(Math.abs(world.determinant()-1)<1e-6)
        const palm = new Vector3(-s*(slim?0.5:1),8,0).applyMatrix4(world)
        assert.ok(Math.abs(shoulder.distanceTo(palm)-Math.hypot(slim?0.5:1,8))<1e-6)
        const target = new Vector3(...(s===1 ? [0,0,-8] : [1,-4,1])).applyMatrix4(arm.mesh.matrixWorld).applyMatrix4(root)
        if (!i) close(target,palm)
        else assert.ok(Math.abs(gap-target.distanceTo(palm))<1e-6)
      }
      return models[0].matrixWorld.clone()
    }
    const start = check()
    left.mesh.position.z -= 30
    const end = check()
    assert.equal(start.equals(end),primary==='right')
    left.mesh.position.z += 30
    frame.dispose()
  }
  delete project[mappingKey].right
  project[mappingKey].primary = 'left'
  const single = createMappedScene(project,true)
  assert.equal(single.sync(),undefined)
  assert.equal(single.scene.children.filter(c=>c.isGroup).length,1)
  assert.ok(single.scene.getObjectByName('right_rest'))
  assert.equal(single.scene.getObjectByName('left_rest'),undefined)
  single.dispose()
  const hidden = new Matrix4().makeScale(0,0,0)
  assert.equal(solveShoulder(hidden,'right',-1),null)
})

test('双手同握：斜杆在共同父骨下扫动，主辅掌同时贴合，镜像、细臂与单侧校准仍保持刚性', () => {
  const { project, parent, right, left, item } = fixture()
  for (const [arm,origin] of [[right,[4,4,3]],[left,[-4,4,0]]]) {
    arm.origin = origin
    arm.mesh.position.fromArray(origin).sub(new Vector3(...parent.origin))
    arm.mesh.scale.setScalar(1)
  }
  const mapping = project[mappingKey] = { eye:[0,8,17], right:{bone:'R',grip:[0,0,0]}, left:{bone:'L',grip:[0,0,0]} }
  for (const primary of ['right','left']) for (const slim of [false,true]) for (const scale of [1,0.8,1.2]) {
    Object.assign(mapping, {primary,slim,thirdAdjust:{scale}})
    const frame = createMappedScene(project, true)
    const arms = frame.scene.children.filter(c => c.isGroup)
    for (let i=0; i<=50; i++) {
      const t=i/50
      const angle = (mid,end) => Three.MathUtils.degToRad(t<=0.5 ? mid*2*t : mid+(end-mid)*(2*t-1))
      parent.mesh.rotation.set(angle(-5,5),angle(12,-10),angle(20,-14),'ZYX')
      right.mesh.rotation.z=angle(-10,15)
      const gap = frame.sync()
      assert.ok(gap < 1e-6, `${primary} slim=${slim} scale=${scale} t=${t} gap=${gap}`)
      const copy = frame.scene.children.find(c => c.geometry === item.mesh.geometry)
      const root = copy.matrix.clone().multiply(item.mesh.matrixWorld.clone().invert())
      close(new Vector3().setFromMatrixScale(root), new Vector3().setScalar(scale))
      for (const [j,arm] of (primary==='right' ? [right,left] : [left,right]).entries()) {
        const s = arm === right ? 1 : -1
        const palm = new Vector3(-s*(slim ? 0.5 : 1),8,0).applyMatrix4(arms[j].matrix)
        close(palm, new Vector3().setFromMatrixPosition(arm.mesh.matrixWorld).applyMatrix4(root))
        close(new Vector3().setFromMatrixPosition(arms[j].matrix),new Vector3(s*5,22,0))
        close(new Vector3().setFromMatrixScale(arms[j].matrix),new Vector3(1,1,1))
        assert.ok(palm.z<0)
      }
    }
    const {bindSpan} = resolveMapping()
    assert.equal(bindSpan,Math.hypot(8,3))
    const java = mappingCode(resolveMapping())
    assert.ok(java.includes(`fitSupport(anchor, target, pivot, palm.length(), ${Math.fround(bindSpan/16)}F, ${Math.fround(scale)}F)`))
    assert.match(java,/thirdRoot\.mulLocal\(turn\);\s+world\.mulLocal\(turn\)/)
    assert.match(mappingCode(resolveMapping(),{loader:'fabric'}),/拟合双手.*主掌/)
    frame.dispose()
  }
})

test('操作手离开原握点或缩至零时，不再带动物品；重新抓握无需依赖上一帧', () => {
  const {project,left,right}=fixture()
  right.mesh.scale.setScalar(1)
  right.mesh.position.z+=3
  right.origin[2]+=3
  const config=project[mappingKey]={right:{bone:'R',grip:[0,0,0]},left:{bone:'L',grip:[0,0,0]},eye:[0,11,17]}
  const frame=createMappedScene(project,true)
  delete config.left
  const single=createMappedScene(project,true)
  const sample=f=>f.reference(f.sync())
  const alone=sample(single)
  const both=sample(frame)
  assert.ok(both.supportGapModelUnits < 1e-6)
  assert.notDeepEqual(both.itemRoot,alone.itemRoot)
  left.mesh.position.y-=15
  const released=sample(frame)
  assert.ok(released.supportGapModelUnits>3)
  assert.deepEqual(released.itemRoot,alone.itemRoot)
  left.mesh.position.y+=15
  left.mesh.scale.setScalar(0)
  assert.deepEqual(sample(frame).itemRoot,alone.itemRoot)
  left.mesh.scale.setScalar(1)
  assert.deepEqual(sample(frame),both)
  single.dispose()
  frame.dispose()
})

test('握点拟合处理共线、相切、超出臂展和零掌距，不改变主掌位置', () => {
  globalThis.THREE=Three
  const anchor=new Vector3(5,22,-8)
  const shoulder=new Vector3(-5,22,0)
  const target=anchor.clone().lerp(shoulder,0.5)
  const span=anchor.distanceTo(target)
  for(const reach of [span,span-0.01,span+0.01,8]) {
    const turn=fitSupport(anchor,target,shoulder,reach,span,1)
    close(anchor.clone().applyMatrix4(turn),anchor)
    assert.ok(Math.abs(turn.determinant()-1)<1e-6)
    if(reach>=span) assert.ok(Math.abs(target.clone().applyMatrix4(turn).distanceTo(shoulder)-reach)<1e-6)
  }
  assert.equal(fitSupport(anchor,target,shoulder,1,span,1),undefined)
  assert.equal(fitSupport(anchor,anchor,shoulder,8,0,1),undefined)
  assert.equal(fitSupport(anchor,target,anchor,8,span,1),undefined)
})

test('双手近共线穿越与镜像：连续选向、主掌不滑、原长辅助臂仍可贴合', () => {
  fixture()
  for (const s of [1,-1]) {
    const anchor = new Vector3(2*s,22,-Math.sqrt(56))
    const shoulder = new Vector3(-5*s,22,0)
    const mid = anchor.clone().lerp(shoulder,0.5)
    const span = mid.distanceTo(anchor)
    const palm = new Vector3(s,8,0)
    const sample = dy => {
      const point = mid.clone().add(new Vector3(0,dy,0))
      const turn = fitSupport(anchor,point,shoulder,palm.length(),span,1)
      close(anchor.clone().applyMatrix4(turn),anchor)
      const pose = move(...point.clone().sub(palm).toArray()).premultiply(turn)
      const error = solveShoulder(pose,s===1?'left':'right',s,true)
      assert.ok(error.length()<1e-6)
      return new Three.Quaternion().setFromRotationMatrix(turn)
    }
    const from=sample(-0.001), to=sample(0.001)
    assert.ok(from.angleTo(to)<Three.MathUtils.degToRad(0.5))
    assert.ok(sample(0).angleTo(to)<Three.MathUtils.degToRad(0.5))
    assert.deepEqual(sample(-0.001),from)
  }
  const java = mappingCode(resolveMapping())
  assert.match(java,/Math.min\(span, reach\) \/ 8F/)
  assert.match(java,/1F - 4F \* radial.length\(\) \/ band/)
  const other = mappingCode(resolveMapping(),{loader:'fabric'})
  assert.match(other,/共线过渡带 b = min\(r,L\)\/8/)
  assert.match(other,/1-4\*\|V\|\/b/)
})

test('共线过渡带两侧和偏好抵消区都连续，带外仍取交圆最近点', () => {
  globalThis.THREE=Three
  const anchor = new Vector3(), shoulder = new Vector3(10,0,0)
  const span = 6, reach = 8, band = span/8
  const sample = z => {
    const target = new Vector3(Math.sqrt(span*span-z*z),0,z)
    const turn = fitSupport(anchor,target,shoulder,reach,span,1)
    assert.ok(Math.abs(turn.determinant()-1)<1e-6)
    const grip = target.applyMatrix4(turn)
    if (Math.abs(z)>=band) close(grip,new Vector3(3.6,0,Math.sign(z)*4.8))
    return new Three.Quaternion().setFromRotationMatrix(turn)
  }
  for (const sign of [-1,1]) {
    assert.ok(sample(sign*(band-1e-5)).angleTo(sample(sign*(band+1e-5)))<1e-4)
  }
  let previous = sample(-band)
  for (let i=1;i<=2000;i++) {
    const current = sample(band*(i/1000-1))
    assert.ok(previous.angleTo(current)<Three.MathUtils.degToRad(1),`第 ${i} 步突翻`)
    previous = current
  }
})

test('同一轨道在第一人称放大、第三人称缩小：握点逐帧更新，真手尺寸与另一视角互不影响', async () => {
  const {project,parent,item,right,left}=fixture()
  globalThis.Undo={initEdit(){},finishEdit(){}}
  const calibrate = (third,adjust) => call({name:third?'third_person':'first_person',args:{op:'calibrate',adjust}})
  const sample = (third,adjust) => {
    const frame=createMappedScene(project,third,adjust)
    const gap=frame.sync()
    const copy=frame.scene.children.find(c=>c.geometry===item.mesh.geometry)
    const arms=frame.scene.children.filter(c=>c.isGroup).map(a=>a.matrix.clone())
    const result={item:copy.matrix.clone(),arms,gap}
    frame.dispose()
    return result
  }
  const first={scale:1.2,offset:[1,2,-0.5],rotation:[8,-5,12]}
  const third={scale:0.7,offset:[-2,1,1],rotation:[-7,20,5]}
  for (const primary of ['left','right']) for (const slim of [false,true]) {
    Object.assign(project[mappingKey],{primary,slim})
    const fp=sample(false), tp=sample(true)
    const original=structuredClone(project[mappingKey])
    const trialFirst=sample(false,first),trialThird=sample(true,third)
    assert.deepEqual(project[mappingKey],original)
    await calibrate(false,first)
    assert.deepEqual(sample(true),tp)
    assert.deepEqual(sample(false),trialFirst)
    await calibrate(true,third)
    assert.deepEqual(sample(true),trialThird)
    assert.deepEqual(sample(false),trialFirst)
    const code=mappingCode(resolveMapping())
    assert.match(code,/firstRoot = adjustRoot\(view\(\), firstModel/)
    assert.match(code,/thirdRoot = adjustRoot\(thirdRoot, thirdModel/)
    assert.ok(code.includes(`.scale(${Math.fround(1/first.scale)}F).translate(-x, -0.5F, 0)`))
    const pseudo=mappingCode(resolveMapping(),{loader:'fabric'})
    for (const [key,adjust] of [['firstAdjust',first],['thirdAdjust',third]]) {
      const values=JSON.parse(pseudo.split(key+' = ')[1].split('\n')[0])
      assert.deepEqual(values.slice(12,15),adjust.offset.map(v=>v/16))
      close(new Vector3().setFromMatrixScale(new Matrix4().fromArray(values)),new Vector3().setScalar(adjust.scale))
    }
    const oldY=parent.mesh.rotation.y
    for (const y of [oldY,0.45,-1.2]) {
      parent.mesh.rotation.y=y
      const f=sample(false), t=sample(true)
      const f0=sample(false,{}),t0=sample(true,{})
      const size=m=>new Vector3().setFromMatrixScale(m)
      close(size(f.item),size(f0.item).multiplyScalar(first.scale))
      close(size(t.item),size(t0.item).multiplyScalar(third.scale))
      const i=primary==='right'?0:1
      const palm=new Vector3((i?1:-1)*(slim?.5:1),8,0)
      close(palm.clone().applyMatrix4(f.arms[i]),palm.clone().applyMatrix4(f0.arms[i]).addScaledVector(new Vector3(...first.offset),1/16))
      for (let j=0;j<2;j++) {
        close(size(f.arms[j]),size(f0.arms[j]))
        close(size(t.arms[j]),new Vector3(1,1,1))
      }
      const bone=i?left:right
      const grip=new Vector3(...(i?[1,-4,1]:[0,0,-8])).applyMatrix4(bone.mesh.matrixWorld).applyMatrix4(item.mesh.matrixWorld.clone().invert())
      close(palm.clone().applyMatrix4(t.arms[0]),grip.applyMatrix4(t.item))
      if (y!==oldY) assert.ok(!f.item.equals(trialFirst.item) && !t.item.equals(trialThird.item))
    }
    parent.mesh.rotation.y=oldY
    await calibrate(false,{scale:1.3})
    assert.deepEqual(project[mappingKey].firstAdjust,{...first,scale:1.3})
    assert.deepEqual(project[mappingKey].thirdAdjust,third)
    await calibrate(false,{})
    assert.deepEqual(sample(false),fp)
    assert.deepEqual(sample(true),trialThird)
    await calibrate(true,{})
    assert.deepEqual(sample(true),tp)
  }
  const before=structuredClone(project[mappingKey])
  for (const bad of [{scale:0},{scale:-1},{offset:[2]},{rotation:[NaN,0,0]},{x:1},null,undefined]) await assert.rejects(calibrate(true,bad))
  assert.deepEqual(project[mappingKey],before)
})

test('左右辅助掌都不反折到背后；保留真实偏差、自然垂臂和前方可达目标', () => {
  globalThis.THREE=Three
  for (const side of ['right','left']) {
    const s=side==='right'?1:-1
    const shoulder=new Vector3(5*s,22,0),palm=new Vector3(-s,8,0)
    for (const rel of [[-5*s,0,7],[0,0,5],[0,-8,0],[-2*s,1,-8]]) {
      const goal=shoulder.clone().add(new Vector3(...rel))
      const pose=move(...goal.clone().sub(palm).toArray())
      const delta=solveShoulder(pose,side,palm.x,true)
      const actual=palm.clone().applyMatrix4(pose)
      close(actual.clone().sub(goal),delta)
      assert.ok(actual.z<=1e-6)
      if (rel[2]>0) assert.ok(actual.z < -4 && delta.length()>5)
      else close(actual.clone().sub(shoulder).normalize(),new Vector3(...rel).normalize())
    }
  }
})

test('第三人称帮助直接给出接入、注册和校准步骤，当前矩阵逐项与独立预览一致', async () => {
  const {project, left, item} = fixture()
  const name = 'third_person'
  const help = catalog({name}).text
  for (const step of ['show','code','third_person_java','createGeoRenderer','installThirdPerson(modBus)','translateToHand','itemRoot','primaryArm','supportArm','胸甲']) assert.ok(help.includes(step),step)
  const show = async () => JSON.parse((await call({name,args:{op:'show'}})).text).thirdPerson
  for (const primary of ['left','right']) for (const slim of [true,false]) {
    Object.assign(project[mappingKey], {primary,slim})
    const frame = createMappedScene(project,true)
    for (const z of [-7,2]) {
      left.mesh.position.z = z
      const ref = await show()
      assert.equal(ref.arms[0].side,primary)
      assert.equal(ref.supportGapModelUnits,frame.sync())
      const itemWorld = frame.scene.children.find(c=>c.geometry===item.mesh.geometry).matrix
      const root = itemWorld.clone().multiply(item.mesh.matrixWorld.clone().invert()).multiply(project.model_3d.matrixWorld)
      const inBlocks = m => m.toArray().map((v,i)=>i>=12 && i<15?v/16:v)
      const compare = (a,b) => assert.ok(a.length===16 && a.every((v,i)=>Math.abs(v-inBlocks(b)[i])<1e-6))
      compare(ref.itemRoot,root)
      frame.scene.children.filter(c=>c.isGroup).forEach((arm,i)=>compare(ref.arms[i].matrix,arm.matrix))
    }
    frame.dispose()
  }
  const target = {op:'code',loader:'fabric'}
  const pseudo = (await call({name,args:target})).text
  assert.equal(pseudo,(await call({name:'first_person',args:target})).text)
  assert.match(pseudo,/right → left/)
  assert.match(pseudo,/第三人称[\s\S]*肩[\s\S]*-0.999999[\s\S]*itemRoot/)
  left.mesh.scale.setScalar(0)
  assert.equal((await show()).arms[1].matrix,null)
})

test('第三人称单手可直接绑定、查询和解除同一份映射，不增加另一手', async () => {
  const {project} = fixture()
  globalThis.Undo = {initEdit() {},finishEdit() {}}
  const name='third_person'
  await call({name,args:{op:'bind',left:{bone:'L',grip:[0,0,0]}}})
  assert.equal(project[mappingKey].primary,'left')
  const info=JSON.parse((await call({name,args:{op:'show'}})).text)
  assert.equal(info.thirdPerson.arms.length,1)
  assert.equal(info.thirdPerson.arms[0].side,'left')
  assert.equal(info.thirdPerson.supportGapModelUnits,undefined)
  const code=(await call({name,args:{op:'code'}})).text
  assert.equal(code,(await call({name:'first_person',args:{op:'code'}})).text)
  assert.ok(code.length>3200 && code.endsWith('}\n'))
  await call({name,args:{op:'clear'}})
  await assert.rejects(call({name:'first_person',args:{op:'show'}}),/尚未绑定/)
})

test('原生接口返回完整代码，单侧按物理左侧触发，未覆盖目标回退到有数值的伪代码', async () => {
  const { project, left } = fixture()
  const name = 'first_person'
  assert.match(catalog({ name }).text, /握点/)
  globalThis.Undo = { initEdit(a) { assert.ok(a[mappingKey]) }, finishEdit() {} }
  await call({ name, args: { op: 'bind', left: { bone: 'L', grip: [2,1,0] }, sleeves: false } })
  assert.equal(project[mappingKey].left.bone, left.uuid)
  left.name = 'L_new'
  const show = JSON.parse((await call({ name, args: { op: 'show' } })).text)
  assert.equal(show.left.bone, 'L_new')
  const code = (await call({ name, args: { op: 'code', loader: 'NeoForge', minecraft: '1.21.1', geckolib: '4.8.4', mappings: 'Mojmap' } })).text
  assert.ok(code.length > 3200 && code.endsWith('}\n'))
  assert.match(code, /FIRST_PERSON_LEFT_HAND/)
  assert.match(code, /THIRD_PERSON_LEFT_HAND/)
  assert.match(code, /new ModelPart\[\] \{ parts.leftArm, parts.leftSleeve \}/)
  assert.doesNotMatch(code, /supportArm|THIRD_PERSON_RIGHT_HAND/)
  assert.match(code, /installThirdPerson\(IEventBus/)
  assert.match(code, /active.held == held/)
  assert.match(code, /"L_new"/)
  assert.doesNotMatch(code, /isModelPartShown/)
  for (const target of [{ loader: 'fabric' }, { mappings: 'yarn' }, { minecraft: '1.21.5' }, { geckolib: '5' }]) {
    const other = (await call({ name, args: { op: 'code', ...target } })).text
    assert.match(other, /^接入伪代码/)
    assert.match(other, /第三人称.*left/)
    assert.ok(other.includes(Object.values(target)[0]))
    const [arm] = JSON.parse(other.match(/^arms = (.*)$/m)[1])
    assert.equal(arm.name, 'L_new')
    assert.equal(arm.wide[12], (2 + 1) / 16)
    assert.equal(arm.slim[12], (2 + 0.5) / 16)
  }
  assert.throws(() => mappingCode(resolveMapping(), { version: 'x' }), /目标参数/)
  changeMapping('clear', {})
  assert.ok(!Object.hasOwn(project,mappingKey))
  assert.throws(() => resolveMapping(), /尚未绑定/)
})

test('不接受含糊的代理、失效骨及错误镜头，绑定错误不写工程', () => {
  const { project, proxy, right } = fixture()
  const previous = project[mappingKey]
  for (const args of [{}, { right: 'R', left: 'R' }, { left: 'missing' }, { right: 'R', primary: 'left' }, { fov: NaN }, { aspect: -1 }, { right:'R', eye: [1,2] }, { right:'R', foo:true }]) {
    assert.throws(() => changeMapping('bind', args))
    assert.equal(project[mappingKey], previous)
  }
  proxy.to[0] = 5
  assert.throws(() => resolveMapping(), /灰模盒/)
  right.export = false
  assert.throws(() => resolveMapping(), /未启用导出/)
  right.export = true
  right.name = 'bad"name'
  assert.throws(() => resolveMapping(project,{right:{bone:right.uuid,grip:[0,0,0]}}), /唯一 GeckoLib 骨名/)
  project.format.id = 'free'
  assert.throws(() => resolveMapping(), /geckolib_model/)
})

test('桌面开关跟随姿态，撤销、异常、换标签与卸载回收独立画布和事件', () => {
  const { project } = fixture()
  let properties = 0, live = 0, rendered = 0, fail = false
  const callbacks = new Map(), warnings = []
  const makeNode = () => ({ children: [], style:{}, isConnected: true, clientWidth: 500, clientHeight: 240, setAttribute(k,v) { this[k]=v }, getContext() {return {fillRect(){}}},
    append(n) { this.children.push(n); n.remove = () => { this.children.splice(this.children.indexOf(n), 1); n.isConnected=false } } })
  const node = makeNode()
  const preview = { node, canvas: makeNode() }
  globalThis.document = { createElement: makeNode }
  globalThis.Preview = { all: [preview, { offscreen:true }] }
  globalThis.ModelProject = class {}
  globalThis.Property = class {
    constructor(type, kind, key, opts) { assert.equal(key,mappingKey); assert.equal(opts.default(),undefined); properties++ }
    delete() { properties-- }
  }
  globalThis.Blockbench = {
    on(key, fn) { callbacks.set(key,fn); return { delete() { callbacks.delete(key) } } },
    addCSS() { return { delete() {} } }, showQuickMessage(text) { warnings.push(text) }
  }
  globalThis.THREE = { ...Three, WebGLRenderer: class {
    constructor() { this.domElement=makeNode(); live++ }
    setSize(width, height) { assert.ok(width===320 || width===500); assert.equal(height,240) }
    getContext() { return { isContextLost: () => fail } }
    render() { rendered++ }
    dispose() { live-- }
  } }
  const dispose = installFirstPerson()
  const tick = callbacks.get('render_frame')
  tick(); tick()
  assert.equal(node.children.length,1)
  const toggle = (i=0) => node.children[0].children[i].onclick({stopPropagation(){}})
  toggle(); tick()
  assert.equal(rendered,2)
  assert.equal(node.children.length,2)
  assert.equal(node.children[1].children.length,2)
  toggle(1); tick()
  assert.equal(node.children[1].children.length,1)
  assert.equal(node.children[0].children[1].textContent,'返回模型')
  assert.equal(live,1)
  toggle(0)
  assert.equal(node.children[0].children[1].textContent,'第三人称')
  toggle()
  assert.equal(live,0)
  toggle(); fail=true; tick()
  assert.equal(warnings.length,1)
  assert.equal(live,0)
  fail=false; toggle()
  const save={}
  callbacks.get('create_undo_save')({save,aspects:{[mappingKey]:true}})
  assert.notEqual(save[mappingKey],project[mappingKey])
  callbacks.get('load_undo_save')({save:{[mappingKey]:null}})
  tick()
  assert.equal(node.children.length,0)
  callbacks.get('load_undo_save')({save}); tick(); toggle()
  globalThis.Project = null
  callbacks.get('unselect_project')({project})
  assert.equal(node.children.length,0)
  globalThis.Project = project
  tick(); toggle(); dispose()
  assert.equal(properties+live+callbacks.size+node.children.length,0)
  assert.deepEqual(project[mappingKey],save[mappingKey])
})
