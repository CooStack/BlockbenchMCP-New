import { editRig, watchIK } from './rig.js'
import { changeConstraints, listConstraints, constraintLabels as types } from './constraints.js'
import { drawBones } from './rig-overlay.js'

const axes = ['x', 'y', 'z']
const options = nodes => Object.fromEntries(nodes.map(node => [node.uuid, node.name]))
const select = (label, options, value) => ({ type: 'select', label, options, value })
const vector = (label, value) => ({ type: 'vector', label, value: value?.slice() ?? [0, 0, 0] })
const parentField = (parent, groups) => select('父骨骼', { root: '根层级', ...options(groups) }, parent?.uuid ?? 'root')

function boneDialog(open, bone) {
  const groups = Group.all.filter(g => !bone || (g !== bone && !g.isChildOf(bone)))
  const cubes = bone ? [] : Cube.selected.filter(c => !c.locked)
  const parent = bone ? bone.parent : Group.first_selected ?? cubes[0]?.parent
  open(bone ? '修改骨骼' : '新增骨骼', {
    name: { label: '名称', value: bone?.name ?? 'bone' },
    parent: parentField(parent, groups),
    origin: vector('关节位置 XYZ', bone?.origin ?? cubes[0]?.origin ?? parent?.origin),
    rotation: vector('静止旋转（度）', bone?.rotation),
    ...(cubes.length && { attach: { label: `绑定选中方盒（${cubes.length}）`, type: 'checkbox', value: false } })
  }, ({ name, origin, rotation, parent, attach }) => {
    const target = parent === 'root' ? 'root' : Group.all.find(g => g.uuid === parent)
    if (!Modes.edit || bone?.locked || (bone && !Group.all.includes(bone))) throw Error('请在编辑模式下选择未锁定的骨骼')
    if (!target || target.locked || (bone && target !== 'root' && (target === bone || target.isChildOf(bone)))) throw Error('父骨骼无效、已锁定或将造成循环')
    const data = { name: name.trim(), origin, rotation }
    const draft = new Group(data)
    if (!draft.name || draft.name !== data.name || (Format.id === 'geckolib_model' && !/^[-a-zA-Z0-9_.]+$/.test(data.name))) throw Error('骨骼名称不符合工程格式，请使用字母、数字或下划线')
    if (Group.all.some(g => g !== bone && g.name === draft.name)) throw Error('已有同名骨骼，请更换名称')
    if (attach && cubes.some(c => c.locked || !Cube.all.includes(c))) throw Error('选中的方盒已发生变化，请重新选择')
    const aspects = { groups: bone ? [bone] : [], outliner: true, selection: true, elements: attach ? cubes : [] }
    Undo.initEdit(aspects)
    try {
      if (bone) {
        if (bone.parent !== target) {
          const verifyIK = watchIK()
          bone.addTo(target)
          verifyIK()
        }
        if (bone.name !== data.name) {
          for (const clip of Project.animations) if (clip.animators[bone.uuid]?.keyframes.length) clip.saved = false
        }
        bone.extend(data)
      } else {
        aspects.groups.push(draft)
        draft.addTo(target).init()
        if (attach) for (const cube of cubes) cube.addTo(draft)
        draft.select()
      }
      Canvas.updateAll()
      Undo.finishEdit(bone ? '修改骨骼' : '新增骨骼')
    } catch (error) {
      if (Undo.current_save) Undo.cancelEdit(true)
      throw error
    }
  })
}

function ikDialog(open, node) {
  const groups = Group.all, ends = [...groups, ...Locator.all]
  const bones = Format.armature_rig ? [...groups, ...ArmatureBone.all] : groups
  const selected = Locator.selected[0] ?? Group.first_selected
  const initial = !node && selected?.mesh && Project.model_3d
    ? Project.model_3d.worldToLocal(selected.mesh.getWorldPosition(new THREE.Vector3())).toArray()
    : selected?.origin
  const controls = NullObject.all.filter(n => n !== node)
  const linked = form => form.target !== 'none'
  open(node ? '修改 IK 控制器' : '新增 IK 控制器', {
    name: { label: '名称', value: node?.name ?? `ik_${selected?.name ?? 'control'}` },
    parent: parentField(node?.parent, groups),
    position: vector('控制点位置 XYZ', node?.position ?? initial),
    target: select('链末端', { none: '无 · 作为独立方向点', ...options([...bones, ...Locator.all]) }, (node ? node.ik_target : selected?.uuid) || 'none'),
    source: { ...select('链起点', { none: '自动', ...options(bones) }, node?.ik_source || 'none'), condition: linked },
    pole: { ...select('弯曲方向点', { none: '自动', ...options([...ends, ...controls]) }, node?.ik_pole || 'none'), condition: linked },
    lock: { label: '锁定末端旋转', type: 'checkbox', value: !!node?.lock_ik_target_rotation, condition: linked },
    help: { type: 'info', text: '链起点应是末端的祖先。可先创建独立方向点，再指定肘、膝的弯曲方向。在动画模式移动控制器即可打键。' }
  }, form => {
    if (!form.name.trim()) throw Error('请填写控制器名称')
    const link = key => linked(form) && form[key] !== 'none' ? form[key] : ''
    editRig({ items: [{ type: 'ik', ...(node && { id: node.uuid }), name: form.name.trim(), position: form.position,
      parent: form.parent === 'root' ? '' : form.parent, target: link('target'), source: link('source'), pole: link('pole'),
      lock_ik_target_rotation: linked(form) && form.lock }] })
  })
}

function constraintDialog(open, rule) {
  if (!rule && !Group.all.length) return Blockbench.showQuickMessage('请先在编辑模式新增骨骼')
  const groups = options(Group.all), bone = rule?.bone ?? Group.first_selected?.uuid ?? Group.all[0]?.uuid
  const copy = form => form.type.startsWith('copy_')
  const form = {
    type: select('约束类型', types, rule?.type ?? (Group.all.length > 1 ? 'copy_position' : 'limit_rotation')),
    bone: select('受控骨骼', groups, bone),
    source: { ...select('驱动骨骼', groups, rule?.source ?? Group.all.find(g => g.uuid !== bone)?.uuid), condition: copy },
    axes: { type: 'inline_multi_select', label: '生效轴', options: { x: 'X', y: 'Y', z: 'Z' },
      value: Object.fromEntries(axes.map(a => [a, (rule?.axes ?? 'xyz').includes(a)])) },
    ratio: { label: '跟随倍数', type: 'number', value: rule?.ratio ?? 1, step: 0.1, condition: copy },
    offset: { ...vector('偏移 XYZ', rule?.offset), condition: copy },
    help: { type: 'info', text: '位置跟随使用模型空间，旋转和限制相对局部静止姿态。旋转用度，位移用模型单位。取消勾选的上下限不生效。' }
  }
  for (const [i, axis] of axes.entries()) {
    for (const end of ['min', 'max']) {
      const value = rule?.[end]?.[i]
      form[axis + end] = { type: 'number', label: `${axis.toUpperCase()} ${end === 'min' ? '下限' : '上限'}`,
        toggle_enabled: true, toggle_default: value != null, value: value ?? 0,
        condition: f => !copy(f) && f.axes[axis] }
    }
  }
  if (rule) form.remove = { type: 'checkbox', label: '移除此约束', value: false }
  open(rule ? '修改骨骼约束' : '新增骨骼约束', form, f => {
    if (rule && f.remove) return changeConstraints({ remove: [rule.id] })
    const active = axes.filter(a => f.axes[a]).join('')
    if (!active) throw Error('请至少选择一个生效轴')
    const item = { ...(rule && { id: rule.id }), type: f.type, bone: f.bone, axes: active }
    if (copy(f)) Object.assign(item, { source: f.source, ratio: f.ratio, offset: f.offset })
    else for (const end of ['min', 'max']) {
      const values = axes.map(a => f.axes[a] ? f[a + end] : null)
      if (values.some(v => v != null)) item[end] = values
    }
    changeConstraints({ items: [item] })
  })
}

export function installRigView() {
  if (typeof MenuBar === 'undefined' || typeof Dialog === 'undefined' || !globalThis.Blockbench?.on) return () => {}
  const layers = new Map()
  let visible = false, dialog
  const available = () => !!Project && Format.bone_rig && Format.animation_mode && (Modes.edit || Modes.animate)
  function clear() {
    for (const layer of layers.values()) layer.remove()
    layers.clear()
  }
  function draw() {
    if (!visible || !available() || !Canvas.show_gizmos) {
      if (layers.size) clear()
      return
    }
    for (const [view, layer] of layers) {
      if (view.canvas.isConnected && layer.isConnected && Preview.all.includes(view)) continue
      layer.remove()
      layers.delete(view)
    }
    for (const view of Preview.all) {
      if (view.offscreen || !view.canvas?.isConnected) continue
      if (!layers.has(view)) {
        const layer = document.createElement('canvas')
        layer.style.cssText = 'position:absolute;pointer-events:none;z-index:1'
        view.node.append(layer)
        layers.set(view, layer)
      }
      drawBones(view, layers.get(view))
    }
  }
  function reset() {
    clear()
    dialog?.close()
  }
  function open(title, form, save) {
    const project = Project
    dialog = new Dialog('bb_new_rig_editor', {
      title, form, width: 500,
      onConfirm(values) {
        try {
          if (Project !== project || !available() || Undo.current_save) throw Error('请先结束当前操作并重新打开设置')
          save(values)
        } catch (error) {
          Blockbench.showQuickMessage(error.message, 3600)
          return false
        }
      },
      onButton() {
        dialog = undefined
        queueMicrotask(() => this.delete())
      }
    })
    dialog.show()
  }
  function actions(label, icon, edit, nodes, describe = n => n.name) {
    return [
      { name: `新增${label}`, icon, click: () => edit(open) },
      { name: `修改${label}`, icon: 'edit', searchable: true,
        children: nodes.map(n => ({ name: describe(n), icon, marked: !!n.selected, click: () => edit(open, n) })) }
    ]
  }
  const menu = { id: 'bb_new_rig', name: '骨骼与约束', icon: 'account_tree', condition: available, children() {
    const names = options(Group.all)
    return [
      { name: '显示骨骼连线', icon: () => visible, click() { visible = !visible; draw() } },
      ...(Modes.edit ? actions('骨骼', 'account_tree', boneDialog, Group.all) : []),
      ...actions(' IK 控制器', 'control_camera', ikDialog, NullObject.all),
      ...actions('约束', 'link', constraintDialog, listConstraints(), rule =>
        `${names[rule.bone] ?? '缺失骨骼'} · ${types[rule.type]} ${rule.axes.toUpperCase()}${rule.source ? ` ← ${names[rule.source] ?? '缺失骨骼'}` : ''}`)
    ]
  } }
  MenuBar.addAction(menu, 'tools')
  const addMenu = globalThis.BarItems?.add_element?.side_menu
  const quick = { id: 'bb_new_add_ik', name: '添加 IK 控制器', icon: 'control_camera', condition: available,
    click() { ikDialog(open) } }
  addMenu?.addAction(quick)
  const context = NullObject.prototype.menu
  context?.addAction({ id: 'bb_new_edit_ik', name: '修改 IK 控制器', icon: 'control_camera', condition: available,
    click(node) { ikDialog(open, node) } }, 0)
  const handles = [Blockbench.on('render_frame', draw), Blockbench.on('unselect_project', reset), Blockbench.on('select_no_project', reset)]
  return () => {
    reset()
    for (const handle of handles) handle.delete()
    addMenu?.removeAction(quick.id)
    context?.removeAction('bb_new_edit_ik')
    MenuBar.removeAction('tools.' + menu.id)
  }
}
