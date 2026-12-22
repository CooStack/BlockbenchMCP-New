import test from 'node:test'
import assert from 'node:assert/strict'
import { Object3D } from 'three'
import { applyConstraints, changeConstraints, constraintHelp, constraintKey, constraintScope, installConstraints, listConstraints } from '../desktop/constraints.js'

const rad = Math.PI / 180
const near = (value, expected) => assert.ok(Math.abs(value - expected) < 1e-8, `${value} ≈ ${expected}`)

function fixture() {
  const model = new Object3D()
  model.position.set(-17, 8, 2)
  model.rotation.set(0.1, 2, -0.4)
  const project = globalThis.Project = { model_3d: model, groups: [], format: { animation_mode: true } }
  const history = []
  globalThis.Undo = {
    initEdit(aspects) { this.current_save = aspects },
    finishEdit() { history.push(this.current_save); delete this.current_save }
  }
  function bone(name, parent, position = [0,0,0], degrees = [0,0,0]) {
    const mesh = new Object3D()
    mesh.position.fromArray(position)
    mesh.rotation.set(...degrees.map(d => d * rad), 'ZYX')
    mesh.fix_rotation = mesh.rotation.clone()
    mesh.fix_position = mesh.position.clone()
    const group = { name, mesh, parent: parent ?? 'root', uuid: `bone-${project.groups.length}` }
    project.groups.push(group)
    ;(parent?.mesh ?? model).add(mesh)
    return group
  }
  const point = group => model.worldToLocal(group.mesh.getWorldPosition(group.mesh.position.clone()))
  return { project, history, bone, point }
}

test('无工程时查询和求值为空，写入拒绝', () => {
  delete globalThis.Project
  assert.deepEqual(listConstraints(), [])
  assert.equal(constraintScope().size, 0)
  assert.equal(applyConstraints().size, 0)
  assert.throws(() => changeConstraints({items:[]}), /没有打开/)
  installConstraints()()
})

test('跨层级跟随先解算父骨和驱动链，在模型空间选轴，允许源骨改名', () => {
  const { bone, point } = fixture()
  const parent = bone('parent', null, [8,2,1], [15,45,30])
  parent.mesh.scale.set(1.4, 0.7, 2.1)
  const driven = bone('driven', parent, [3,2,0])
  const base = bone('base')
  const mid = bone('mid', base, [2,0,0])
  const source = bone('source', mid, [1,2,3])
  const driver = bone('driver')
  driver.mesh.rotation.z = Math.PI / 2
  const priorY = point(driven).y
  changeConstraints({ items: [
    {type:'copy_position', bone:'driven', source:'source', axes:'x', ratio:2, offset:[1,0,0]},
    {type:'copy_position', bone:'driven', source:'source', axes:'z', offset:[0,0,2]},
    {type:'copy_rotation', bone:'base', source:'driver'}
  ] })
  source.name = 'renamed'
  assert.deepEqual([...constraintScope().keys()], [base, driven])
  for (let i=0; i<2; i++) {
    assert.deepEqual(applyConstraints(), constraintScope())
    const pos = point(driven)
    near(pos.x,-3); near(pos.y,priorY); near(pos.z,5)
  }
  driver.mesh.rotation.z = 0
  applyConstraints()
  near(point(driven).x,7)
})

test('目录示例只转驱动骨，反向半速、到限、回程和复位', () => {
  const {bone}=fixture()
  const motor=bone('motor'), lever=bone('lever')
  const example=JSON.parse(constraintHelp.split('\n').find(line=>line.startsWith('{')))
  changeConstraints(example.args)
  for(const [angle,expected] of [[0,0],[60,-30],[120,-40],[-100,40],[0,0]]) {
    motor.mesh.rotation.z=angle*rad
    applyConstraints()
    near(lever.mesh.rotation.z/rad,expected)
  }
})

test('多圈齿轮以局部静止姿态为基准，复制后执行轴向限制和单侧行程限制', () => {
  const { bone } = fixture()
  const motor = bone('motor', null, [6,7,8], [0,30,0])
  const wheel = bone('wheel', null, [1,2,3], [0,10,30])
  const stem = bone('stem', wheel, [4,5,6])
  motor.mesh.rotation.y += 720 * rad
  stem.mesh.rotation.x = 0.7
  stem.mesh.position.set(7,1,6)
  changeConstraints({ items: [
    {type:'limit_rotation', bone:'stem', axes:'y', max:[null,80,null]},
    {type:'limit_position', bone:'stem', min:[null,-1,null], max:[2,null,null]},
    {type:'copy_rotation', bone:'stem', source:'wheel', axes:'y', ratio:-2},
    {type:'copy_rotation', bone:'wheel', source:'motor', ratio:-0.5, offset:[0,5,0]}
  ] })
  const result = applyConstraints()
  assert.deepEqual(result.get(stem), new Set(['position','rotation']))
  near(wheel.mesh.rotation.y/rad, -345)
  near(wheel.mesh.rotation.z/rad, 30)
  near(stem.mesh.rotation.y/rad, 80)
  near(stem.mesh.rotation.x, 0.7)
  assert.deepEqual(stem.mesh.position.toArray(), [6,4,6])
  assert.deepEqual(stem.mesh.fix_position.toArray(), [4,5,6])
  near(motor.mesh.rotation.y / rad,750)
})

test('异通道互相取值、同通道异轴及局部旋转读取子骨均不成环，变换结果与提交顺序无关', () => {
  for (const reverse of [false, true]) {
    const { bone, point } = fixture()
    const a = bone('a', null, [1,2,3]), b = bone('b', null, [4,5,6])
    const child = bone('child', a, [1,0,0])
    a.mesh.rotation.x = 0.4
    b.mesh.rotation.z = Math.PI / 2
    child.mesh.rotation.y = 0.3
    const items = [
      {type:'copy_rotation', bone:'a', source:'b', axes:'z'},
      {type:'copy_position', bone:'b', source:'a', axes:'y'},
      {type:'copy_rotation', bone:'b', source:'a', axes:'x'},
      {type:'copy_position', bone:'a', source:'b', axes:'x'},
      {type:'copy_rotation', bone:'a', source:'child', axes:'y'}
    ]
    changeConstraints({items:reverse ? items.reverse() : items})
    applyConstraints()
    near(a.mesh.rotation.z,Math.PI/2)
    near(b.mesh.rotation.x,0.4)
    near(a.mesh.rotation.y,0.3)
    near(point(a).x,4)
    near(point(b).y,2)
  }
})

test('多轴规则只等待实际读取的轴，复制下游按已限位的源值求解', () => {
  const { bone } = fixture()
  const a = bone('a'), b = bone('b'), c = bone('c')
  a.mesh.rotation.x = 0.1
  b.mesh.rotation.y = 0.2
  c.mesh.rotation.z = 0.3
  changeConstraints({items:[
    {type:'copy_rotation',bone:'a',source:'b',axes:'yz'},
    {type:'copy_rotation',bone:'b',source:'c',axes:'xz'},
    {type:'copy_rotation',bone:'c',source:'a',axes:'xy'},
    {type:'limit_rotation',bone:'c',max:[3,null,null]},
    {type:'limit_rotation',bone:'c',min:[null,20,null]}
  ]})
  applyConstraints()
  near(a.mesh.rotation.z,0.3)
  near(b.mesh.rotation.x,3*rad)
  near(c.mesh.rotation.y,20*rad)
  near(a.mesh.rotation.y,0.2)
  assert.throws(() => changeConstraints({items:[{type:'copy_rotation',bone:'a',source:'b',axes:'x'}]}), /循环/)
  assert.throws(() => changeConstraints({items:[{type:'limit_rotation',bone:'c',min:[1,null,null]}]}), /重复/)
})

test('模型空间独立轴的跨父级跟随可互取，局部限位耦合与同轴反馈仍拒绝', () => {
  const { bone, point, history } = fixture()
  const a = bone('a',null,[1,2,3],[0,0,45]), b = bone('b',null,[8,9,10],[0,0,60])
  const aa = bone('aa',a,[1,0,0]), bb = bone('bb',b,[1,0,0])
  changeConstraints({items:[
    {type:'copy_position',bone:'aa',source:'bb',axes:'x'},
    {type:'copy_position',bone:'bb',source:'aa',axes:'y'}
  ]})
  applyConstraints()
  near(point(aa).x,8.5); near(point(bb).x,8.5)
  near(point(aa).y,2+Math.SQRT1_2); near(point(bb).y,2+Math.SQRT1_2)
  assert.throws(() => changeConstraints({items:[{type:'copy_position',bone:'bb',source:'aa',axes:'x'}]}), /循环/)
  assert.throws(() => changeConstraints({items:[
    {type:'limit_position',bone:'aa',max:[1,null,null]},
    {type:'limit_position',bone:'bb',min:[1,null,null]}
  ]}), /循环/)
  assert.equal(history.length,1)
})

test('中间父组仅有局部行程限制，两个根骨仍能经子骨互取不同模型轴', () => {
  const { bone, point } = fixture()
  const a = bone('a',null,[0,10,0]), b = bone('b',null,[20,0,0])
  const aa = bone('aa',a,[0,2,0]), bb = bone('bb',b,[3,0,0])
  aa.mesh.position.y+=20; bb.mesh.position.x+=20
  const tip = bone('tip',aa,[0,0,0])
  const follower = bone('follower')
  changeConstraints({items:[
    {type:'copy_position',bone:'follower',source:'tip',axes:'x'},
    {type:'copy_position',bone:'a',source:'bb',axes:'x'},
    {type:'copy_position',bone:'b',source:'aa',axes:'y'},
    {type:'limit_position',bone:'aa',max:[null,1,null]},
    {type:'limit_position',bone:'bb',max:[2,null,null]}
  ]})
  applyConstraints()
  near(point(a).x,25); near(point(b).y,13)
  near(point(tip).x,25); near(point(follower).x,25)
})

test('零倍率只取偏移，不产生虚假反馈，运行中失败只还原一次每根骨的初始姿态', () => {
  const { bone, point } = fixture()
  const a = bone('a'), b = bone('b'), child = bone('child',a)
  changeConstraints({items:[
    {type:'copy_position',bone:'a',source:'b',axes:'xy'},
    {type:'copy_position',bone:'b',source:'a',axes:'xy',ratio:0,offset:[4,5,0]},
    {type:'copy_rotation',bone:'a',source:'b',axes:'x',offset:[25,0,0]},
    {type:'copy_position',bone:'child',source:'b',axes:'x'}
  ]})
  a.mesh.scale.z=0
  assert.throws(() => applyConstraints(),/不可逆/)
  near(a.mesh.rotation.x,0)
  assert.deepEqual(a.mesh.position.toArray(),[0,0,0]); assert.deepEqual(b.mesh.position.toArray(),[0,0,0])
  a.mesh.scale.z=1
  applyConstraints()
  near(point(a).x,4); near(point(a).y,5); near(point(child).x,4)
  near(a.mesh.rotation.x,25*rad)
})

test('混合父子关系和约束依赖检查循环，拒绝不合法输入且不写撤销栈', () => {
  const { bone, history } = fixture()
  const a = bone('a'), b = bone('b')
  bone('aa', a); bone('bb', b)
  bone('dup'); bone('dup')
  const copy = (bone,source) => ({type:'copy_position',bone,source})
  const reject = (items, pattern) => assert.throws(() => changeConstraints({items}), pattern)
  reject([copy('a','aa')], /循环/)
  reject([copy('a','bb'), copy('b','aa')], /循环/)
  reject([copy('a','a')], /自身/)
  reject([copy('a','dup')], /重名/)
  reject([copy('a','missing')], /找不到/)
  reject([copy('b','a'),{...copy('b','aa'),axes:'x'}], /重复/)
  reject([{...copy('b','a'),ratio:NaN}], /ratio/)
  reject([{...copy('b','a'),axes:'xx'}], /axes/)
  reject([{...copy('b','a'),id:'old'}], /找不到约束/)
  reject([{type:'limit_rotation',bone:'b',min:[4,null,null],max:[3,null,null]}], /min 大于 max/)
  reject([{type:'limit_position',bone:'b',axes:'y',min:[1,null,null]}], /至少/)
  b.parent = a; a.parent = b
  reject([{type:'copy_rotation',bone:'b',source:'a',axes:'z'}], /父子层级形成循环/)
  a.parent = b.parent = 'root'
  b.locked = true
  reject([copy('b','a')], /锁定/)
  assert.equal(history.length,0)
  assert.deepEqual(listConstraints(),[])
})

test('重设父组会重新校验，运行时缩放不可逆将整帧回退，失效引用可按 id 清除', () => {
  const { project, bone } = fixture()
  const root = bone('root'), arm = bone('arm',root), ref = bone('ref')
  ref.mesh.rotation.x = 1
  changeConstraints({items:[{type:'copy_rotation',bone:'root',source:'ref'},{type:'copy_position',bone:'arm',source:'ref'}]})
  ref.parent = arm
  assert.throws(() => constraintScope(), /循环/)
  ref.parent = 'root'
  root.mesh.scale.y = 0
  assert.throws(() => applyConstraints(), /不可逆/)
  near(root.mesh.rotation.x,0)
  project.groups.pop()
  bone(ref.uuid).uuid = 'unrelated'
  assert.throws(() => applyConstraints(), /找不到骨骼/)
  changeConstraints({remove:listConstraints().map(rule => rule.id)})
  assert.deepEqual(listConstraints(),[])
})

test('属性随工程保存和重载，批量替换和删除都能撤销重做，卸载移除钩子', () => {
  const { project, bone, history } = fixture()
  const events = new Map(), properties = new Map()
  globalThis.ModelProject = class {}
  globalThis.Property = class {
    constructor(owner,type,key,options) {
      assert.equal(owner, ModelProject); assert.equal(type,'object'); assert.equal(options.exposed,false)
      properties.set(key,this); this.key=key
    }
    delete() { properties.delete(this.key) }
  }
  globalThis.Blockbench = {on(event,fn){ events.set(event,fn); return { delete:()=>events.delete(event) } }}
  const uninstall = installConstraints()
  try {
    assert.ok(properties.has(constraintKey))
    assert.equal(events.size,2)
    bone('a'); bone('b')
    const item = {type:'copy_rotation',bone:'b',source:'a',ratio:-1}
    changeConstraints({items:[item]})
    const [rule] = listConstraints()
    rule.offset[1] = 45
    assert.equal(JSON.parse(changeConstraints().text)[0].offset[1], 0)
    const save = {}
    events.get('create_undo_save')({aspects:history[0],save})
    changeConstraints({items:[{...rule,ratio:-2}]})
    const post = {}
    events.get('create_undo_save')({aspects:history[1],save:post})
    events.get('load_undo_save')({save})
    assert.equal(listConstraints()[0].ratio,-1)
    events.get('load_undo_save')({save:post})
    assert.equal(listConstraints()[0].ratio,-2)
    const data = JSON.stringify(project[constraintKey])
    changeConstraints({remove:[rule.id]})
    assert.deepEqual(listConstraints(),[])
    events.get('load_undo_save')({save:post})
    assert.equal(listConstraints()[0].ratio,-2)
    const reopened = fixture()
    reopened.bone('a').mesh.rotation.x = 0.5
    const b = reopened.bone('b')
    reopened.project[constraintKey] = JSON.parse(data)
    applyConstraints()
    near(b.mesh.rotation.x,-1)
    near(b.mesh.rotation.y,45*rad)
  } finally {
    uninstall()
    delete globalThis.Blockbench
    delete globalThis.Property
    delete globalThis.ModelProject
  }
  assert.equal(properties.size,0)
  assert.equal(events.size,0)
})
