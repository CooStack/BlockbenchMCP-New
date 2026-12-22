import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { installRigView } from '../desktop/rig-view.js'
import { listConstraints } from '../desktop/constraints.js'

function desktop(t) {
  const events = new Map(), edits = [], messages = [], layers = new Set(), drawing = []
  let menu, dialog, index = 0
  class Group {
    static all = []
    constructor(data) {
      Object.assign(this, { type: 'group', uuid: `g${++index}`, parent: 'root', children: [], mesh: new THREE.Group() }, data)
    }
    extend(data) { Object.assign(this, data) }
    addTo(p) { this.parent = p; return this }
    init() { Group.all.push(this); return this }
    select() { Group.first_selected = this }
    isChildOf(g) { return this.parent === g }
  }
  class NullObject extends Group {
    static all = []
    constructor() { super({ type: 'null_object' }) }
    init() { NullObject.all.push(this) }
  }
  class Dialog {
    constructor(id, options) { Object.assign(this, options) }
    show() { dialog = this }
    close() { dialog = null; this.onButton() }
    delete() { this.deleted = true }
    confirm(changes) {
      const form = Object.fromEntries(Object.entries(this.form).map(([k, v]) => [k, v.toggle_default === false ? null : v.value]))
      if (this.onConfirm({ ...form, ...changes }) !== false) this.close()
    }
  }
  const camera = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 50)
  camera.position.z = 10
  camera.updateMatrixWorld()
  const view = { camera, canvas: { isConnected: true, clientWidth: 100, clientHeight: 100, offsetLeft: 0, offsetTop: 0 },
    node: { append(layer) { layers.add(layer); layer.isConnected = true } } }
  const ctx = { setTransform() {}, clearRect() { drawing.length = 0 }, beginPath() {}, setLineDash() {},
    moveTo() {}, lineTo(x, y) { drawing.push(['line', x, y]) }, arc(x, y) { drawing.push(['joint', x, y]) }, stroke() {}, fill() {}, rect() {} }
  const env = {
    THREE, Group, NullObject, Dialog, Locator: { all: [], selected: [] }, Cube: { selected: [], all: [] },
    Project: { groups: Group.all, animations: [] }, Format: { id: 'geckolib_model', bone_rig: true, animation_mode: true },
    Modes: { edit: true }, Outliner: { elements: NullObject.all }, Canvas: { show_gizmos: true, updateAll() {} },
    Preview: { all: [view, { ...view, offscreen: true }] }, window: { devicePixelRatio: 2 },
    document: { createElement: () => ({ style: {}, remove() { layers.delete(this) }, getContext: () => ctx }) },
    MenuBar: { addAction(entry, path) { assert.equal(path, 'tools'); menu = entry },
      removeAction(path) { assert.equal(path, `tools.${menu.id}`); menu = null } },
    Blockbench: { on(name, fn) { events.set(name, fn); return { delete: () => events.delete(name) } },
      showQuickMessage(text) { messages.push(text) } },
    Undo: { initEdit(aspects) {
      this.current_save = aspects
      this.before = aspects.groups?.map(group => [group, {...group}]) ?? []
    }, finishEdit() { edits.push(this.current_save); delete this.current_save },
      cancelEdit(revert) {
        assert.equal(revert, true)
        for (const [group, values] of this.before) Object.assign(group, values)
        delete this.current_save
      } }
  }
  const previous = Object.getOwnPropertyDescriptors(globalThis)
  Object.assign(globalThis, env)
  const remove = installRigView()
  t.after(() => {
    if (menu) remove()
    for (const k of Object.keys(env)) {
      if (previous[k]) Object.defineProperty(globalThis, k, previous[k])
      else delete globalThis[k]
    }
  })
  function choose(name, i) {
    const item = menu.children().find(n => n.name === name)
    ;(i == null ? item : item.children[i]).click()
    return dialog
  }
  const upper = new Group({ name: 'upper', origin: [0, 0, 0] }).init()
  const hand = new Group({ name: 'hand', origin: [2, 0, 0] }).addTo(upper).init()
  hand.select()
  return { events, messages, edits, choose, upper, hand, layers, drawing, remove }
}

test('骨骼连线使用实时矩阵投影，不修改场景或离屏画布，切换工程和卸载时清理', async t => {
  const { events, choose, layers, drawing, hand, remove, edits } = desktop(t)
  const render = events.get('render_frame')
  render()
  assert.equal(layers.size, 0)
  choose('显示骨骼连线')
  assert.equal(layers.size, 1)
  assert.equal([...layers][0].width, 200)
  hand.mesh.position.set(2, 1, 0)
  hand.mesh.updateMatrixWorld()
  render()
  assert.deepEqual(drawing, [['line', 50, 50], ['joint', 50, 50], ['joint', 70, 40]])
  assert.equal(hand.mesh.children.length, 0)
  Canvas.show_gizmos = false
  render()
  assert.equal(layers.size, 0)
  Canvas.show_gizmos = true
  render()
  assert.equal(layers.size, 1)
  const dialog = choose('新增骨骼')
  events.get('unselect_project')()
  assert.equal(layers.size, 0)
  await Promise.resolve()
  assert.equal(dialog.deleted, true)
  remove()
  assert.equal(events.size, 0)
  assert.equal(edits.length, 0)
})

test('新增和修改原生组支持撤销，拒绝循环和重名，保持动画关联', t => {
  const { choose, upper, hand, edits, messages } = desktop(t)
  const cube = { parent: hand, addTo(group) { this.parent = group } }
  Cube.selected.push(cube)
  Cube.all.push(cube)
  choose('新增骨骼').confirm({ name: 'finger', attach: true })
  const finger = Group.all.at(-1)
  assert.equal(finger.parent, hand)
  assert.equal(cube.parent, finger)
  assert.deepEqual(edits[0].elements, [cube])
  assert.deepEqual(edits[0].groups, [finger])
  const dialog = choose('修改骨骼', 0)
  assert.equal(Object.hasOwn(dialog.form.parent.options, hand.uuid), false)
  dialog.confirm({ parent: hand.uuid })
  dialog.confirm({ name: hand.name })
  assert.equal(messages.length, 2)
  Project.animations.push({ saved: true, animators: { [upper.uuid]: { keyframes: [{}] } } })
  dialog.confirm({ name: 'arm', rotation: [0, 45, 0] })
  assert.equal(upper.name, 'arm')
  assert.equal(Project.animations[0].saved, false)
  assert.deepEqual(upper.rotation, [0, 45, 0])
  assert.equal(edits.length, 2)
})

test('控制器可独立作方向点、指定链末端和起点并解除联动', t => {
  const { choose, upper, hand, edits } = desktop(t)
  choose('新增 IK 控制器').confirm({ name: 'pole', target: 'none' })
  const [pole] = NullObject.all
  assert.equal(pole.ik_target, '')
  Project.model_3d = new THREE.Group()
  Project.model_3d.position.x = 10
  Project.model_3d.add(upper.mesh)
  upper.mesh.rotation.z = Math.PI / 2
  upper.mesh.add(hand.mesh)
  hand.mesh.position.x = 2
  choose('新增 IK 控制器').confirm({ source: upper.uuid, pole: pole.uuid, lock: true })
  const ik = NullObject.all[1]
  assert.deepEqual(ik.position.map(Math.round), [0, 2, 0])
  assert.equal(ik.ik_target, hand.uuid)
  assert.equal(ik.ik_source, upper.uuid)
  assert.equal(ik.ik_pole, pole.uuid)
  assert.equal(ik.lock_ik_target_rotation, true)
  choose('修改 IK 控制器', 1).confirm({ target: 'none' })
  assert.equal(ik.ik_target + ik.ik_source + ik.ik_pole, '')
  assert.equal(edits.length, 3)
})

test('骨骼面板移动末端破坏 IK 时撤销，解除后可在同一工程移动', t => {
  const { choose, upper, hand, edits, messages } = desktop(t)
  choose('新增 IK 控制器').confirm({ name: 'grip', source: upper.uuid })
  Project.animations.push({ saved: true, animators: { [hand.uuid]: { keyframes: [{}] } } })
  const dialog = choose('修改骨骼', 1)
  dialog.confirm({ name: 'moved', parent: 'root' })
  assert.match(messages.at(-1), /grip.*祖先/)
  assert.equal(hand.name, 'hand')
  assert.equal(hand.parent, upper)
  assert.equal(Project.animations[0].saved, true)
  assert.equal(edits.length, 1)
  assert.ok(!Undo.current_save)
  dialog.close()
  choose('修改 IK 控制器', 0).confirm({ target: 'none' })
  choose('修改骨骼', 1).confirm({ parent: 'root' })
  assert.equal(hand.parent, 'root')
  assert.equal(edits.length, 3)
})

test('不显示骨架仍可增改和移除跟随、旋转与单边限制约束', t => {
  const { choose, layers, edits, upper, hand } = desktop(t)
  choose('新增约束').confirm({ ratio: -2 })
  const [first] = listConstraints()
  assert.deepEqual(first, { id: first.id, type: 'copy_position', source: upper.uuid, bone: hand.uuid, axes: 'xyz', ratio: -2, offset: [0, 0, 0] })
  choose('修改约束', 0).confirm({ type: 'copy_rotation', axes: { y: true } })
  assert.equal(listConstraints()[0].axes, 'y')
  choose('修改约束', 0).confirm({ type: 'limit_rotation', ymax: 0 })
  assert.deepEqual(listConstraints(), [{ id: first.id, type: 'limit_rotation', bone: hand.uuid, axes: 'y', max: [null, 0, null] }])
  choose('修改约束', 0).confirm({ remove: true })
  assert.deepEqual(listConstraints(), [])
  assert.equal(edits.length, 4)
  assert.equal(layers.size, 0)
})
