import assert from 'node:assert/strict'
import test from 'node:test'
import * as THREE from 'three'
import { drawBones } from '../desktop/rig-overlay.js'
import { constraintKey } from '../desktop/constraints.js'

function setup(t, subclass = false) {
  const model = new THREE.Group()
  model.scale.set(2, 2, 3)
  const groups = []
  function point(id, x, y, z, parent, node = {}) {
    const mesh = new THREE.Group()
    mesh.position.set(x, y, z)
    mesh.fix_rotation = mesh.rotation.clone()
    mesh.fix_position = mesh.position.clone()
    model.add(mesh)
    return Object.assign(node, { uuid: id, parent, mesh })
  }
  // 两段各长 5，正面投影只看见长度 3；链根与控制点的距离为 6。
  const root = point('base', -3, 0, 0)
  const elbow = point('mid', 0, 0, 4, root)
  const end = point('tip', 3, 0, 0, elbow)
  groups.push(root, elbow, end)
  class NullObject {
    static all = []
    static animator = { getIKChain: n => n.ik_target === 'tip' && { target: end, bones: groups } }
  }
  class Target extends NullObject {}
  const control = point('control', 3, 0, 0, 'root', subclass ? new Target() : new NullObject())
  control.ik_target = end.uuid
  control.selected = true
  if (!subclass) NullObject.all.push(control)
  const project = { model_3d: model, elements: [control] }
  const env = { THREE, Project: project, Group: { all: groups }, Locator: { all: [] }, NullObject, window: { devicePixelRatio: 1 } }
  const old = Object.getOwnPropertyDescriptors(globalThis)
  Object.assign(globalThis, env)
  t.after(() => {
    for (const name of Object.keys(env)) {
      if (old[name]) Object.defineProperty(globalThis, name, old[name])
      else delete globalThis[name]
    }
  })
  const camera = new THREE.OrthographicCamera(-20, 20, 10, -10, 0.01, 200)
  camera.position.z = 60
  camera.updateMatrixWorld()
  const paths = [], labels = []
  const ctx = {
    setTransform() {}, clearRect() { paths.length = labels.length = 0 }, beginPath() { this.path = [] },
    moveTo(x,y) { this.path.push([x,y]) }, lineTo(x,y) { this.path.push([x,y]) },
    arc(x,y,r) { this.path.push([x,y,r]) }, rect() {}, fill() {}, fillRect() {}, setLineDash(dash) { this.dash = dash },
    stroke() { paths.push({ path: this.path, color: this.strokeStyle, dash: this.dash }) },
    measureText(text) { return { width: text.length * 10 } },
    fillText(text, x, y) { labels.push({ text, color: this.fillStyle, x, y }) }
  }
  const layer = { style: {}, getContext: () => ctx }
  function render(offscreen = false, clip) {
    model.updateMatrixWorld()
    drawBones({ camera, offscreen, clip, canvas: { clientWidth: 400, clientHeight: 200, offsetLeft: 0, offsetTop: 0 } }, layer)
    return labels[0]
  }
  return { control, elbow, end, root, render, paths, labels, project, layer }
}

test('牵引按三维模型长度计算，区分松弛、接近拉直和超距，方向箭头始终朝目标', t => {
  const { end, elbow, control, render, paths } = setup(t)
  const relaxed = render()
  assert.equal(relaxed.text, '伸展 60%')
  assert.ok(paths.some(s => s.color === relaxed.color && s.path.length === 3 && s.path[1][0] > s.path[0][0]))
  control.mesh.position.x = 6.5
  const near = render()
  assert.equal(near.text, '伸展 60% · 差 3.5')
  assert.notEqual(near.color, relaxed.color)
  elbow.mesh.position.set(2, 0, 0)
  end.mesh.position.set(7, 0, 0)
  control.mesh.position.x = 9
  const beyond = render()
  assert.equal(beyond.text, '伸展 100% · 超距 2')
  assert.notEqual(beyond.color, near.color)
  const gap = paths.find(s => s.color === beyond.color && s.dash[0] === 2)
  assert.deepEqual(gap.path.map(p => p.map(Math.round)), [[340, 100], [380, 100]])
  assert.ok(paths.some(s => s.color === beyond.color && s.path[0]?.[2] === 9))
  assert.ok(beyond.x < 300, '临近右边缘时读数保持在视口内')
})

test('兼容原生对象的子类；选中骨链显示单个读数，未选中仍有箭头，退化链不显示无效数值', t => {
  const { control, elbow, root, end, labels, render, paths } = setup(t, true)
  control.selected = false
  assert.equal(render(), undefined)
  assert.ok(paths.some(s => s.path.length === 3))
  root.selected = elbow.selected = true
  assert.equal(render().text, '伸展 60%')
  assert.equal(labels.length, 1)
  end.mesh.position.copy(root.mesh.position)
  elbow.mesh.position.copy(root.mesh.position)
  assert.equal(render(), undefined)
  control.ik_target = 'missing'
  assert.equal(render(), undefined)
})

test('离屏显式诊断不要求选中骨链，像素尺寸不受屏幕缩放影响', t => {
  const { control, render, layer } = setup(t)
  control.selected = false
  window.devicePixelRatio = 2
  assert.equal(render(true).text, '伸展 60%')
  assert.equal(render(true,{animators:{}}), undefined)
  assert.equal(render(true,{animators:{control:{position:[{}]}}}).text,'伸展 60%')
  assert.deepEqual([layer.width, layer.height], [400, 200])
  assert.equal(render(), undefined)
  assert.equal(layer.width, 800)
})

test('位置复制标方向，旋转限位按相对静止角度变色；相同姿态重复绘制不抖动', t => {
  const { control, end, project, render, paths } = setup(t)
  control.ik_target = ''
  end.selected = true
  project[constraintKey] = [{ bone: 'tip', source: 'base', type: 'copy_position', axes: 'xz' }]
  const copy = render()
  assert.equal(copy.text, '位置跟随 XZ')
  assert.ok(paths.some(s => s.color === copy.color && s.path.length === 3))
  project[constraintKey] = [{ bone: 'tip', type: 'limit_rotation', axes: 'y', max: [null, 60, null] }]
  end.mesh.fix_rotation.y = Math.PI / 6
  end.mesh.rotation.y = Math.PI / 3
  const free = render()
  assert.equal(free.text, '旋转限位 Y')
  end.mesh.rotation.y = Math.PI / 2
  const hit = render()
  assert.equal(hit.text, '旋转限位 Y · 到限')
  assert.notEqual(free.color, hit.color)
  assert.ok(paths.some(s => s.color === hit.color && s.path.length === 8))
  assert.deepEqual(render(), hit)
})
