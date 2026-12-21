import test from 'node:test';
import assert from 'node:assert/strict';
import { audit, auditHelp, auditSchema, inspectContacts } from '../desktop/audit.js';

function cube(name, from, to, options = {}) {
  const faces = Object.fromEntries(['west', 'east', 'down', 'up', 'north', 'south'].map((face) => [face, { texture: 0 }]));
  return { type: 'cube', name, from, to, origin: [0, 0, 0], rotation: [0, 0, 0], faces, ...options };
}
function inspect(elements, options) {
  globalThis.Project = { name: 'fixture', elements };
  try { return audit(options).text; } finally { delete globalThis.Project; }
}

test('reports overlapping parallel faces with positive area', () => {
  const result = inspect([
    cube('first', [0, 0, 0], [1, 1, 1]),
    cube('second', [0.5, 0, 0], [1.5, 1, 1]),
  ]);
  assert.match(result, /重合面 4，近面 0/);
  assert.match(result, /重叠面积 0\.5/);
  assert.match(result, /first/);
});

test('maxFindings 限制面明细，保留原始计数和省略条数', () => {
  const result = inspect(duplicate(), { maxFindings: 2 });
  assert.match(result, /重合面 6，近面 0，反向面 0/);
  assert.equal(result.match(/^- 重合面：/gm).length, 2);
  assert.match(result, /省略 4 条面明细（maxFindings=2）/);
});

test('仅待核重合面提示调整 inflate，微凸后保留近面计数',()=>{
  const layers=[0,0.0001,0.0002].map((inflate,i)=>cube(String(i),[0,0,0],[1,1,1],{inflate}))
  const result=inspect(layers)
  assert.match(result,/重合面 0，近面 18/)
  assert.doesNotMatch(result,/inflate/)
  layers[2].inflate=0.0001
  assert.match(inspect(layers),/inflate 逐层加或减 0\.0001；单面只调对应的 from 或 to/)
})

test('reports separated near faces and excludes distances beyond threshold', () => {
  const near = inspect([
    cube('first', [0, 0, 0], [1, 1, 1]),
    cube('second', [1.005, 0, 0], [2.005, 1, 1]),
  ], { near: 0.01 });
  const far = inspect([
    cube('first', [0, 0, 0], [1, 1, 1]),
    cube('second', [1.02, 0, 0], [2.02, 1, 1]),
  ], { near: 0.01 });
  assert.match(near, /近面 0.*反向面 1（另查剔除）/);
  assert.match(near, /间距 0\.005/);
  assert.match(far, /near=0\.01 · 重合面 0，近面 0，反向面 0。/);
  assert.doesNotMatch(far, /另查剔除|示例：/);
});

test('does not report edge-only contact as a face overlap', () => {
  const result = inspect([
    cube('first', [0, 0, 0], [1, 1, 1]),
    cube('edge', [1, 1, 0], [2, 2, 1]),
  ]);
  assert.match(result, /重合面 0，近面 0，反向面 0。\n体积相交候选 0 对。$/);
});

test('includes rotated cubes and group transforms in world-space face checks', () => {
  const parent = { type: 'group', name: 'turntable', origin: [0, 0, 0], rotation: [0, 0, 45], parent: 'root' };
  const first = cube('turned', [0, 0, 0], [1, 1, 1], { parent });
  const second = cube('matching', [0, 0, 0], [1, 1, 1], { rotation: [0, 0, 45] });
  assert.match(inspect([first, second]), /重合面 6/);
});

test('nesting rotates local pivots before the parent and inflation changes overlaps', () => {
  const parent = { type: 'group', rotation: [0,0,90], parent: 'root' };
  const nested = cube('nested', [0,0,0], [1,1,1], {parent, origin:[1,0,0], rotation:[0,0,90]});
  assert.match(inspect([nested, cube('reference', [0,0,0], [1,1,1])]), /重合面 6/);
  const inflated = cube('inflated', [0,0,0], [1,1,1], {inflate:0.1});
  const second = cube('reference', [-0.1,-0.1,-0.1], [1.1,1.1,1.105]);
  second.faces.north.texture = null;
  assert.match(inspect([inflated, second]), /重合面 4，近面 1/);
});

test('requires an open project and rejects invalid thresholds', () => {
  assert.throws(() => audit(), /在 Blockbench 打开或选中待检查的工程/);
  globalThis.Project = { elements: [cube('one', [0, 0, 0], [1, 1, 1])] };
  try {
    assert.throws(() => audit({ near: -1 }), /near 必须是 0\.01 到 1 之间的有限数值/);
    assert.throws(() => audit({ maxFindings: 101 }), /maxFindings 必须是 1 到 100 的整数/);
  } finally { delete globalThis.Project; }
});

test('方盒错误标明名称、参数和各轴尺寸约束', () => {
  assert.throws(() => inspect([cube('part', [0, 0], [1, 1, 1])]), /part from 需为 \[x,y,z\]/);
  assert.throws(() => inspect([cube('part', [0, 0, 2], [1, 1, 1])]), /part 各轴需满足 from ≤ to/);
  assert.throws(() => inspect([cube('part', [0, 0, 0], [1, 1, 1], {inflate:-1})]), /part 各轴尺寸 to - from \+ 2 × inflate 需为非负有限数值/);
});

test('publishes an agent-facing schema and usage note without project arguments', () => {
  assert.equal(auditSchema.properties.project, undefined);
  assert.match(auditHelp, /bb_audit\(\{near: 0\.01\}\).*静态方盒.*组旋转/);
  assert.match(auditHelp, /同父组、可见、封闭且不透明.*灰模按不透明.*透明或无法核实的贴图不作遮挡/);
  assert.match(auditHelp, /动画、网格、双面或自定义材质/);
});

function shell(name, from, to, options = {}) {
  const box = cube(name, from, to, options);
  for (const face of Object.values(box.faces)) face.texture = false;
  return box;
}
const duplicate = () => ['a', 'b'].map(name => cube(name, [-1, -1, -1], [1, 1, 1]));

test('同组旋转遮挡保留内藏面原始计数，排除修正建议和内藏相交', () => {
  const parent = { type: 'group', rotation: [18, 32, 41], parent: 'root' };
  const elements = [...duplicate(), shell('outer', [-3,-3,-3], [3,3,3], { rotation: [32, 41, 52] })];
  elements.forEach(e => { e.parent = parent; });
  const result = inspect(elements);
  assert.match(result, /重合面 6，近面 0/);
  assert.match(result, /同向面：完全内藏 6，待核重合 0、近面 0/);
  assert.doesNotMatch(result, /inflate/);
  assert.deepEqual(inspectContacts(elements), { coplanar: 0, internalCoplanar: 0, near: 0, hidden: 6, intersections: 0, examples: [] });
  const thin = ['a', 'b'].map(name => cube(name, [-4,-0.3,-0.3], [4,0.3,0.3], { parent }));
  const envelope = shell('outer', [-4.1,-0.4,-0.4], [4.1,0.4,0.4], { parent });
  assert.equal(inspectContacts([...thin, envelope]).intersections, 0);
});

test('合并多个遮挡盒，裁剪部分遮挡并保留夹缝', () => {
  const [a, b] = duplicate();
  const left = shell('left', [-2,-2,-2], [0.125,2,2]);
  const right = shell('right', [-0.125,-3,-3], [3,3,3]);
  const one = inspectContacts([left, a, b], 0.01, 2);
  assert.equal(one.hidden, 1);
  assert.equal(one.coplanar, 5);
  assert.match(inspect([left, a, b]), /部分遮挡，未遮面积 1\.75/);
  const both = inspectContacts([left, right, a, b], 0.01, 3);
  assert.equal(both.hidden, 6);
  assert.equal(both.coplanar, 0);
  right.from[0] = 0.1251;
  assert.equal(inspectContacts([left, right, a, b], 0.01, 3).coplanar, 4);
});

test('内藏要求重面严格位于遮挡盒内，近面需同时被完整包住', () => {
  const [a, b] = duplicate();
  const cover = shell('top', [-2,-2,-2], [2,2,1]);
  const touch = inspectContacts([a, b, cover]);
  // Only the bottom is strictly interior. Each side reaches the open seam
  // at z=1; retain the four sides and all three overlapping top-face pairs.
  assert.equal(touch.hidden, 1);
  assert.equal(touch.coplanar, 7);
  b.to[2] += 0.005;
  cover.to[2] += 0.002;
  assert.equal(inspectContacts([a, b, cover]).near, 3);
  cover.to[2] = 2;
  assert.equal(inspectContacts([a, b, cover]).hidden, 6);
});

test('内藏判定排除跨组、隐藏、透明、纹理未解析、缺面或缩放未覆盖的遮挡盒', () => {
  const parent = { type: 'group', parent: 'root' };
  for (const override of [{ parent }, { visibility: false }, { export: false }, { transparent: true }, { opacity: 0.5 }, { stretch: [1,2,1] }]) {
    const cover = shell('outer', [-2,-2,-2], [2,2,2], override);
    assert.equal(inspectContacts([...duplicate(), cover]).hidden, 0);
  }
  const cover = shell('outer', [-2,-2,-2], [2,2,2]);
  for (const texture of [null, 'unresolved', { ctx: { getImageData() { throw Error('unavailable'); } }, canvas: { width: 1, height: 1 } }]) {
    cover.faces.west.texture = texture;
    assert.equal(inspectContacts([...duplicate(), cover]).hidden, 0);
  }
  cover.faces.west.texture = false;
  const [a, b] = duplicate();
  b.parent = parent;
  assert.equal(inspectContacts([a, b, cover]).hidden, 0);
  a.parent = cover.parent = parent;
  parent.visibility = false;
  assert.equal(inspectContacts([a, b, cover]).hidden, 0);
});

test('同一次审计复用纹理检查，后续 alpha 变化立即失效', () => {
  const cover = shell('outer', [-2,-2,-2], [2,2,2]);
  let reads = 0, alpha = 255;
  const bitmap = { canvas: { width: 1, height: 1 }, ctx: { getImageData() { reads++; return { data: [0,0,0,alpha] }; } } };
  for (const face of Object.values(cover.faces)) face.getTexture = () => bitmap;
  assert.equal(inspectContacts([...duplicate(), cover]).hidden, 6);
  assert.equal(reads, 1);
  alpha = 254;
  assert.equal(inspectContacts([...duplicate(), cover]).hidden, 0);
  assert.equal(reads, 2);
});

test('斜穿计入相交候选，排除实体分离、仅面接触和零厚度结构', () => {
  const beam = cube('beam', [-3,-0.2,-0.2], [3,0.2,0.2], {rotation: [0,0,45]});
  const crossed = cube('cross', [-2,-0.4,-0.4], [2,0.4,0.4], {rotation: [0,0,-30]});
  const result = inspectContacts([beam, crossed]);
  assert.equal(result.intersections, 1);
  assert.equal(result.coplanar, 0);
  assert.match(result.examples[0], /相交候选/);
  assert.match(inspect([beam, crossed]), /体积相交候选 1 对（含搭接和斜穿），示例：beam#1 ↔ cross#2/);
  assert.equal(inspectContacts([beam, cube('parallel', [-3,0.8,-0.2], [3,1.2,0.2], {rotation: [0,0,45]})]).intersections, 0);
  assert.equal(inspectContacts([beam, cube('touch', [-3,0.2,-0.2], [3,1.2,0.2], {rotation: [0,0,45]})]).intersections, 0);
  assert.equal(inspectContacts([beam, cube('flat', [-1,-1,0], [1,1,0])]).intersections, 0);
});

test('增量索引基于原 elements，新增配对各计一次，最多展示五条样例', () => {
  const items = [...duplicate(), {type:'mesh'}, cube('new', [-3,0,0], [3,0.5,0.5]), cube('new2', [-4,0,0], [4,0.5,0.5])];
  const result = inspectContacts(items, 0.01, 3);
  assert.equal(result.intersections, 5);
  assert.equal(result.coplanar, 4);
  assert.equal(result.internalCoplanar, 4);
  const single = inspectContacts(items, 0.01, 4);
  assert.equal(single.coplanar, 4);
  assert.equal(single.internalCoplanar, 0);
  assert.equal(result.examples.length, 5);
  assert.equal(inspectContacts(items, 0.01, items.length).intersections, 0);
  assert.throws(() => inspectContacts(items, 0.01, -1), /索引/);
  assert.throws(() => inspectContacts(items, NaN), /near/);
});
