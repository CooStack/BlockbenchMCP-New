import test from 'node:test'
import assert from 'node:assert/strict'
import * as Three from 'three'
import { render, renderHelp, renderSchema } from '../desktop/render.js'

test('schema exposes only render-specific fields', () => {
  assert.deepEqual(renderSchema.required, [])
  assert.equal('project' in renderSchema.properties, false)
  assert.equal('path' in renderSchema.properties, false)
  assert.equal(renderSchema.properties.times.maxItems, 64)
  assert.equal(renderSchema.properties.views.minProperties, 1)
  assert.equal(renderSchema.properties.views.maxProperties, 4)
  assert.match(renderSchema.properties.width.description, /像素.*128–1024/)
  assert.match(renderSchema.properties.views.description, /英文字母开头.*从模型中心指向相机的非零 \[x,y,z\]/)
  assert.match(renderHelp, /animation\.idle/)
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

test('renders a multi-angle contact sheet and restores the timeline', async () => {
  const previous = Object.fromEntries(['Project', 'THREE', 'Canvas', 'Timeline', 'Animation', 'Animator', 'Cube', 'Group', 'document']
    .map(key => [key, globalThis[key]]))
  const rendered = []
  const labels = []
  const cameras = []
  const backgrounds = []
  let shade = 210
  let gizmosVisible = true
  let failRender = false
  const animation = { playing: false, name: 'sample', uuid: 'a', animators: {}, length: 1 }
  const active = { playing: true, name: 'user', uuid: 'b' }
  const makeCanvas = () => ({
    width: 0,
    height: 0,
    getContext: () => ({
      getImageData() { return { data: [0, 0, 0, 0, shade, shade, shade, 255] } },
      fillRect(x, y, width, height) { backgrounds.push({ color: this.fillStyle, width, height }) },
      drawImage() {},
      fillText(label) { labels.push(label) }
    }),
    toDataURL: () => 'data:image/png;base64,cG5n'
  })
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
  const mesh = { position, pre_rotation: preRotation }
  globalThis.Group = { all: [{ mesh }] }
  globalThis.Animator = {
    showDefaultPose() { position.set(0, 0, 0) },
    stackAnimations([clip], _, blend, options) {
      assert.equal(clip, animation)
      assert.equal(options.effects, false)
      assert.equal(Animation.selected, active)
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
