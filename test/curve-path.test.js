import test from 'node:test'
import assert from 'node:assert/strict'
import { Euler, Quaternion, Vector3 } from 'three'
import { fitPath, samplePath } from '../desktop/curve-path.js'
import { audit } from '../desktop/audit.js'

const base = { mode: 'path', width: 0.6, tolerance: 0.12, maxCubes: 32 }
const helix = { mode: 'helix', start: [0, 0, 0], end: [0, 12, 0], turns: 2, radius: 2 }
const solve = (options, rotation = 'free') => fitPath({ ...base, ...options }, { rotation })
const size = c => c.to.map((v, i) => v - c.from[i])

// 按编辑器的 ZYX 欧拉顺序独立回算点到旋转方盒的距离。
function distance(c, point) {
  const euler = new Euler(...c.rotation.map(v => v * Math.PI / 180), 'ZYX')
  const origin = new Vector3(...c.origin)
  const p = new Vector3(...point).sub(origin)
  p.applyQuaternion(new Quaternion().setFromEuler(euler).invert()).add(origin)
  return Math.hypot(...p.toArray().map((v, i) => Math.max(c.from[i] - v, v - c.to[i], 0)))
}

function noCoplanar(cubes) {
  const faces = Object.fromEntries(['west', 'east', 'down', 'up', 'north', 'south'].map(face => [face, { texture: 0 }]))
  globalThis.Project = { elements: cubes.map(c => ({ type: 'cube', faces, ...c })) }
  try { assert.match(audit().text, /重合面 0，/) } finally { delete globalThis.Project }
}

test('高密度直线参考压缩成单盒，任意方向和竖直长轴都能回算端点', () => {
  for (const end of [[-1, 5, 9], [1, 2, -4], [1, 2, 8]]) {
    const points = [[1, 2, 3], end]
    const { cubes, samples, error } = solve({ points })
    assert.equal(cubes.length, 1)
    assert.ok(samples > 8 && error < 1e-8)
    for (const p of points) assert.ok(distance(cubes[0], p) < 1e-8)
  }
})

test('平面拐角有实体搭接；平行外表面让层并复用原深度', () => {
  const points = [[0, 0, 0], [5, 0, 0], [5, 5, 0], [8, 5, 0]]
  for (const rotation of ['free', 'java', 'none']) {
    const { cubes } = solve({ points, depth: 0.5 }, rotation)
    assert.equal(cubes.length, 3)
    assert.ok(size(cubes[1])[2] < size(cubes[0])[2])
    assert.equal(size(cubes[2])[2], size(cubes[0])[2])
    for (let i = 1; i < points.length - 1; i++) {
      for (const cube of [cubes[i - 1], cubes[i]]) assert.ok(distance(cube, points[i]) < 1e-8)
    }
    assert.ok(distance(cubes[0], [5.2, -0.2, 0]) < 1e-8)
    assert.ok(distance(cubes[1], [5.2, -0.2, 0]) < 1e-8)
    noCoplanar(cubes)
  }
})

test('变宽、收细和等宽折弯的外沿交于同一点，端盖不越过对侧外沿', () => {
  for (const rotation of ['free', 'java']) for (const sign of [-1, 1]) {
    for (const endWidth of [1.6, 2, 2.4]) {
      const points = [[-6,0,0], [0,0,0], [3*Math.SQRT2,sign*3*Math.SQRT2,0]]
      const { cubes } = solve({ points, width: 2, endWidth, depth: 1 }, rotation)
      assert.equal(cubes.length, 2)
      const left = (6 + endWidth)/8, right = (2 + 3*endWidth)/8
      const corner = [Math.SQRT2*right - left, -sign*left, 0]
      for (const c of cubes) assert.ok(distance(c, corner) < 1e-8)
      assert.ok(Math.abs(cubes[0].to[0] - corner[0]) < 1e-8)
      assert.ok(distance(cubes[1], [corner[0]-0.001, corner[1]-sign*0.001, 0]) > 0.001)
      noCoplanar(cubes)
    }
  }
})

test('斜平面上的厚截面不会将厚度叠加到外沿延伸量', () => {
  const points = [[-6,0,0],[0,0,0],[3*Math.SQRT2,3,3]]
  const { cubes } = solve({ points, width: 2, depth: 4 })
  const corner = [Math.SQRT2-1, -Math.SQRT1_2, -Math.SQRT1_2]
  assert.ok(Math.abs(cubes[0].to[0] - corner[0]) < 1e-8)
  for (const c of cubes) assert.ok(distance(c, corner) < 1e-8)
  noCoplanar(cubes)
})

test('缓弯收细时不向前伸出宽段，窄段止于宽段端角的投影', () => {
  const angle = Math.PI/18
  const points = [[-6,0,0],[0,0,0],[6*Math.cos(angle),6*Math.sin(angle),0]]
  const { cubes } = solve({ points, width: 2, endWidth: 1.6, depth: 1 })
  assert.equal(cubes.length, 2)
  assert.ok(Math.abs(cubes[0].to[0]) < 1e-8)
  assert.ok(Math.abs(size(cubes[1])[0] - 6 - 0.95*Math.sin(angle)) < 1e-8)
  noCoplanar(cubes)
})

test('大角度折返不会延伸出比相邻半宽更长的尖刺', () => {
  const { cubes } = solve({ points: [[-10,0,0],[0,0,0],[-9,3,0]], width: 2 })
  assert.ok(cubes[0].to[0] <= 1 + 1e-8)
  assert.ok(size(cubes[1])[0] <= Math.hypot(9,3) + 1 + 1e-8)
})

test('奇数段闭合路径收口处使用独立深度，全程零重面', () => {
  const points = [[0, 0, 0], [5, 0, 0], [2, 5, 0], [0, 0, 0]]
  const { cubes } = solve({ points, depth: 0.7 })
  assert.equal(cubes.length, 3)
  assert.ok(cubes[0].from[0] < 0)
  noCoplanar(cubes)
})

test('二次、分段三次与 Catmull 插值保留对应锚点，预算不足对外提示残差', () => {
  const quad = { interpolation: 'bezier', points: [[0, 0, 0], [4, 8, 0], [8, 0, 0]] }
  const samples = samplePath({ ...base, ...quad })
  assert.deepEqual(samples[(samples.length - 1)/2], [4, 4, 0])
  const tight = solve({ ...quad, maxCubes: 1 })
  assert.equal(tight.cubes.length, 1)
  assert.ok(tight.error >= 4)
  assert.match(tight.warnings.join(), /超出容差，已用 1\/1 盒/)
  const normal = solve(quad)
  assert.ok(normal.cubes.length < 16 && normal.error < tight.error)
  noCoplanar(normal.cubes)
  const points = [[0,0,0], [1,0,1], [2,1,2], [3,2,2], [4,2,2], [5,2,1], [6,3,0]]
  for (const interpolation of ['catmull', 'bezier']) {
    const spec = { ...base, points, interpolation }, samples = samplePath(spec)
    assert.ok(samples.some(p => p.every((v, i) => v === points[3][i])))
    const { cubes } = solve(spec)
    for (const p of samples) assert.ok(cubes.some(c => distance(c, p) < 1e-7))
  }
})

test('零末宽用正厚度台阶收尖，直线上的宽度变化独立控制分段', () => {
  const { cubes, error } = solve({ points: [[0,0,0], [10,0,0]], width: 2, endWidth: 0 })
  assert.ok(cubes.length > 1 && cubes.length < 16 && error <= base.tolerance)
  for (let i = 1; i < cubes.length; i++) {
    assert.ok(size(cubes[i])[1] < size(cubes[i - 1])[1] && size(cubes[i])[1] > 0)
    assert.equal(cubes[i - 1].to[0], cubes[i].from[0])
  }
})

test('绕轴路径支持相位、反向、斜轴；采样密度独立于方盒预算', () => {
  const reference = samplePath(helix)
  assert.deepEqual(reference[0], [2, 0, 0])
  assert.ok(Math.abs(reference[32][2] + 2) < 1e-8)
  const reverse = samplePath({ ...helix, turns: -2, phase: 90 })
  assert.ok(Math.abs(reverse[32][0] - 2) < 1e-8)
  for (const end of [[0,12,0], [7, 10, -3]]) {
    const spec = { ...helix, end }
    const { cubes, error, samples } = solve(spec)
    assert.ok(cubes.length <= base.maxCubes && samples > cubes.length * 4)
    assert.ok(error <= base.tolerance)
    for (const p of samplePath(spec)) assert.ok(cubes.some(c => distance(c, p) < 1e-7))
    noCoplanar(cubes)
  }
  assert.throws(() => solve(helix, 'java'), /旋转/)
})

test('恒定曲率下按容差等弧长分段，每圈不足三段时提示环绕形态缺失', () => {
  const { cubes, error } = solve({ ...helix, tolerance: 0.15 })
  assert.equal(cubes.length, 17)
  assert.ok(error <= 0.15)
  const poor = solve({ ...helix, maxCubes: 2 })
  assert.ok(poor.error > 3 && poor.cubes.length === 2)
  assert.match(poor.warnings.join(), /每圈不足 3 段，环绕形态缺失/)
})

test('Java 置换长轴并校验单轴角度，轴对齐模式仅接受轴向线段', () => {
  for (const end of [[-1,1,0], [0,1,1], [1,0,-1], [1, 1 + Math.SQRT2, 0], [0, 0, -3]]) {
    const { cubes: [cube] } = solve({ points: [[0,0,0], end] }, 'java')
    assert.ok(cube.rotation.filter(Boolean).length <= 1)
    assert.ok(cube.rotation.every(v => [0,22.5,45].includes(Math.abs(v))))
    assert.ok(distance(cube, end) < 1e-8)
  }
  assert.throws(() => solve({ points: [[0,0,0], [1,2,0]] }, 'java'), /-26\.565°.*单轴旋转 0°、±22\.5° 或 ±45°/)
  assert.throws(() => solve({ points: [[0,0,0], [1,1,0]] }, 'none'), /45\.000°.*与坐标轴平行/)
})

test('拒绝非有限数值、过量采样、无方向路径与非法预算', () => {
  for (const options of [
    { points: [[1,1,1], [1,1,1]] }, { points: [[0,0,0], [NaN,0,0]] },
    { points: Array(65).fill([0,0,0]) }, { points: Array(5).fill([0,0,0]), interpolation: 'bezier' },
    { ...helix, end: helix.start }, { ...helix, radius: 0 }, { ...helix, turns: 33 }, { ...helix, turns: 0 },
    { ...helix, maxCubes: 0 }, { ...helix, maxCubes: Infinity }, { ...helix, endWidth: -1 }, { ...helix, width: 0 },
  ]) assert.throws(() => solve(options))
})
