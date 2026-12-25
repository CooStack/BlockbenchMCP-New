import test from 'node:test'
import assert from 'node:assert/strict'
import { Group } from 'three'
import { syncViewFrame } from '../desktop/first-person-view.js'
import { resolveViewAnimation } from '../desktop/view-animation.js'

test('专用片段只在本侧可用，共用片段按完整基础名匹配', () => {
  const shared = {name:'animation.frost_staff.aim'}
  const fp = {name:`${shared.name}.fp`}, tp = {name:`${shared.name}.tp`}
  const unrelated = {name:'animation.aim.tp'}
  for (const [own, opposite, view] of [[fp,tp,'fp'],[tp,fp,'tp']]) {
    assert.equal(resolveViewAnimation([opposite,unrelated],opposite,view),null)
    assert.equal(resolveViewAnimation([shared],shared,view),shared)
    assert.equal(resolveViewAnimation([opposite,shared],opposite,view),shared)
    for (const selected of [shared,fp,tp]) assert.equal(resolveViewAnimation([shared,fp,tp],selected,view),own)
    assert.throws(() => resolveViewAnimation([shared,own,{...own}],shared,view),/重名/)
  }
})

test('视口借用同一对手臂采样配对动画，保留时间、选中动画和编辑姿态', () => {
  const clip = (suffix, length) => ({ name: `animation.reload${suffix}`, length, animators: {} })
  const fp = clip('.fp', 2), tp = clip('.tp', 1), shared = clip('', 2)
  const groups = ['right','left'].map(name => ({ name, mesh: new Group() }))
  const [right,left] = groups.map(group => group.mesh)
  const scene = new Group().add(right,left)
  const project = { groups, animations: [fp,tp,shared], elements: [{ik_target:'right'}], model_3d: scene }
  Object.assign(globalThis, {
    Project: project, Group: { all: groups }, Canvas: { scene }, Modes: { animate: true },
    Timeline: { time: 1.5 }, Animation: { selected: fp },
    Animator: {
      showDefaultPose() {},
      stackAnimations([target]) {
        assert.equal(Animation.selected, target)
        target.animators.temp = {}
        right.position.x = target === tp ? 10 : target === fp ? 20 : 30
        left.position.y = Timeline.time
      }
    }
  })
  const frame = { sync: () => [right.position.x, left.position.y] }
  assert.deepEqual(syncViewFrame(frame,false), [0,0])
  assert.deepEqual(syncViewFrame(frame,true), [10,1])
  assert.equal(Animation.selected,fp)
  assert.equal(Timeline.time,1.5)
  assert.deepEqual(tp.animators,{})
  assert.deepEqual(frame.sync(),[0,0])
  Animation.selected = tp
  Timeline.time = 0.4
  assert.deepEqual(syncViewFrame(frame,false), [20,0.4])
  project.animations = [tp,shared]
  assert.deepEqual(syncViewFrame(frame,false), [30,0.4])
  assert.throws(() => syncViewFrame({sync() { throw Error('同步失败') }},false), /同步失败/)
  assert.deepEqual(frame.sync(),[0,0])
  assert.equal(Animation.selected,tp)
  assert.deepEqual(shared.animators,{})
  Animator.showDefaultPose = () => { right.position.x = 7; left.position.y = 8 }
  const layer = {dataset:{}}
  for (const [selected,third] of [[tp,false],[fp,true]]) {
    project.animations = [selected]
    Animation.selected = selected
    right.position.x = 100
    assert.deepEqual(syncViewFrame(frame,third,layer),[7,8])
    assert.match(layer.dataset.clip,/无对应动画 · 静态/)
    assert.equal(Animation.selected,selected)
    assert.deepEqual(frame.sync(),[100,0])
    assert.equal(Timeline.time,0.4)
    assert.deepEqual(syncViewFrame(frame,!third,layer),[100,0])
    assert.ok(layer.dataset.clip.endsWith(selected.name))
  }
  tp.playing = true
  project.animations = [fp,tp]
  assert.deepEqual(syncViewFrame(frame,false),[20,0.4])
  assert.deepEqual(frame.sync(),[100,0])
  right.position.x = 0
  Modes.animate = false
  assert.deepEqual(syncViewFrame(frame,false), [0,0])
})
