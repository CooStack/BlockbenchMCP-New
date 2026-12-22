export const rigHelp = `GeckoLib/基岩方盒实体用 bb_edit.groups 建骨骼，bb_inspect(section="groups") 查层级与轴心。此处空查不含普通组，返回 [] 不表示没有组骨骼。
骨架 items：type（armature/bone/locator/ik）、name、parent、origin 或 position；id 按名称或 UUID 修改，父节点在前。bind:[{mesh,armature}]。
IK 用 type:ik，position 为初始位置。target 为末端组、骨骼或定位器，source 为参与求解的起始祖先骨骼组或骨骼；省略 source 从控制器父级以下开始。pole 指定组、定位器或另一空物体控制弯曲方向；lock_ik_target_rotation 锁定末端朝向。parent、target、source、pole 用空串解除。无 target 的 ik 可作极点。
用 bb_motion 的 controller 名称或 UUID 写 position 偏移，至少一个位置键才启动 IK。空参数返回 [类型,名称,UUID,父UUID,原点,位置,IK设置?]，IK 设置的引用为 UUID。`;

const types = { armature: () => Armature, bone: () => ArmatureBone, locator: () => Locator, ik: () => NullObject };
const allowed = {
  target: ['group', 'armature_bone', 'locator'],
  source: ['group', 'armature_bone'],
  pole: ['group', 'locator', 'null_object']
};

function lookup(id, field) {
  if (typeof id !== 'string' || !id.trim()) throw Error(`${field} 需为名称或 UUID`);
  const nodes = [...Group.all, ...Outliner.elements];
  const exact = nodes.find(node => node.uuid === id);
  if (exact) return exact;
  const matches = nodes.filter(node => node.name === id);
  if (!matches.length) throw Error(`${field}=${id} 未匹配到对象，请核对名称或 UUID`);
  if (matches.length > 1) throw Error(`${field}=${id} 匹配多个对象，请改用 UUID`);
  return matches[0];
}

function describe(node) {
  const row = [node.type, node.name, node.uuid, node.parent?.uuid, node.origin, node.position];
  if (node.type === 'null_object') row.push({
    target: node.ik_target || '', source: node.ik_source || '', pole: node.ik_pole || '',
    lock_ik_target_rotation: !!node.lock_ik_target_rotation
  });
  return row;
}

function attributes(item, label) {
  const data = {};
  if (item.name !== undefined) {
    if (typeof item.name !== 'string' || !item.name.trim()) throw Error(`${label}.name 不能为空`);
    data.name = item.name;
  }
  for (const key of ['origin', 'position', 'rotation']) {
    const value = item[key];
    if (value === undefined) continue;
    if (!Array.isArray(value) || value.length !== 3 || !value.every(Number.isFinite)) throw Error(`${label}.${key} 需要三个有限数值`);
    data[key] = value;
  }
  if (item.type === 'ik' || item.type === 'locator') {
    if (data.origin && !data.position) data.position = data.origin;
    delete data.origin;
  }
  if (item.type === 'bone' && data.position && !data.origin) data.origin = data.position;
  for (const key of ['length', 'width', 'connected', 'lock_ik_target_rotation']) {
    if (item[key] === undefined) continue;
    if (['length', 'width'].includes(key) ? !Number.isFinite(item[key]) : typeof item[key] !== 'boolean') throw Error(`${label}.${key} 类型无效`);
    data[key] = item[key];
  }
  return data;
}

function setParent(node, id, label) {
  const parent = id === '' || id === null ? 'root' : lookup(id, label);
  if (parent !== 'root') {
    if (!Array.isArray(parent.children)) throw Error(`${label} 需要能容纳子节点的父级`);
    if (parent.locked) throw Error(`${label}「${parent.name}」已锁定`);
    for (let p = parent; p && p !== 'root'; p = p.parent) {
      if (p === node) throw Error(`${label} 不能产生循环父级`);
    }
  }
  if (parent !== node.parent) node.addTo(parent);
  if (node.parent !== parent) throw Error(`${label} 不是有效父级`);
}

function resolveIK(node, item, label, byId) {
  const refs = {}, data = {};
  for (const [key, kinds] of Object.entries(allowed)) {
    const field = `ik_${key}`;
    const id = item[key] === undefined ? node[field] : item[key];
    if (id !== '' && id != null) {
      // 已保存的绑定只认 UUID，不能因删除而误连到名字相同的其他对象。
      const ref = item[key] === undefined ? byId.get(id) : lookup(id, `${label}.${key}`);
      if (!ref) throw Error(`${label}.${key} 引用的对象 ${id} 已不存在，请用 rig 改绑或解除引用`);
      if (!kinds.includes(ref.type) || ref === node) throw Error(`${label}.${key} 需引用其他 ${kinds.join(' / ')} 节点`);
      refs[key] = ref;
    }
    data[field] = refs[key]?.uuid ?? '';
  }

  const {target, source, pole} = refs;
  if (target) {
    // 原生 IK 的显式 source 参与旋转，默认以控制器父级为边界但不旋转它。
    const boundary = source ?? node.parent;
    const chain = new Set();
    for (let p = target; p !== boundary; p = p.parent) {
      if (!p || p === 'root' || chain.has(p)) throw Error(`${label}.source 或控制器父级需为 target 的祖先`);
      chain.add(p);
    }
    if (source) chain.add(source);
    if (chain.size < 2) throw Error(`${label} IK 链过短，需至少一根参与旋转的骨骼和末端`);
    for (const anchor of [node, pole]) {
      const seen = new Set();
      for (let p = anchor; p && p !== 'root'; p = p.parent) {
        if (seen.has(p)) throw Error(`${label} 控制器或 pole 的父级形成循环`);
        seen.add(p);
        if (chain.has(p)) throw Error(`${label} 控制器或 pole 不能位于自身驱动的 IK 链内`);
      }
    }
  }
  return data;
}

const indexNodes = () => new Map([...Group.all, ...Outliner.elements].map(node => [node.uuid, node]));
const ikFields = Object.keys(allowed).map(key => `ik_${key}`);

// 在同一撤销事务内比较最终层级，允许整链搬迁、同批改绑或连同控制器一起删除。
export function watchIK() {
  if (!Outliner.elements.some(node => node.type === 'null_object')) return () => {};
  const before = indexNodes();
  const bindings = new Map();
  for (const node of Outliner.elements) {
    if (node.type !== 'null_object') continue;
    const ids = ikFields.map(key => node[key]);
    const parents = new Map();
    for (const start of [node, ...ids.map(id => before.get(id))]) {
      for (let p = start; p && p !== 'root' && !parents.has(p); p = p.parent) parents.set(p, p.parent);
    }
    bindings.set(node, {ids, parents});
  }
  return (edited, after = indexNodes()) => {
    for (const node of Outliner.elements) {
      if (node.type !== 'null_object' || edited?.has(node)) continue;
      const previous = bindings.get(node);
      const label = `IK「${node.name}」`;
      if (previous) {
        // 部分删除操作会自动清空引用，不能把这种副作用当作主动解绑。
        const lost = ikFields.find((key, i) => previous.ids[i] && previous.ids[i] !== node[key]);
        if (lost) throw Error(`${label}.${lost.slice(3)} 引用已改变，请先用 rig 改绑或解除引用`);
        if (![...previous.parents].some(([p, parent]) => after.get(p.uuid) !== p || p.parent !== parent)) continue;
      }
      resolveIK(node, {}, label, after);
    }
  };
}

export function editRig({items = [], bind = []} = {}) {
  if (!Array.isArray(items) || !Array.isArray(bind)) throw Error('items 和 bind 应为数组');
  if (!items.length && !bind.length) {
    const nodes = Outliner.elements.filter(o => ['armature', 'armature_bone', 'locator', 'null_object'].includes(o.type));
    return {text: JSON.stringify(nodes.map(describe))};
  }
  if (Undo.current_save) throw Error('请先完成或取消当前编辑');
  const aspects = {elements: [...Outliner.elements], outliner: true};
  Undo.initEdit(aspects);
  try {
    const verifyIK = watchIK();
    const nodes = items.map((item, index) => {
      const label = `items[${index}]`;
      if (!item || !Object.hasOwn(types, item.type)) throw Error(`${label}.type 可选 armature、bone、locator、ik`);
      if (['armature', 'bone'].includes(item.type) && !Format.armature_rig) throw Error(`${label}.type=${item.type} 需要支持骨架的工程格式`);
      if (item.type === 'ik' && !Format.animation_mode) throw Error(`${label} IK 需要支持动画的工程格式`);
      const Type = types[item.type]();
      const node = item.id === undefined ? new Type() : lookup(item.id, `${label}.id`);
      if (!(node instanceof Type)) throw Error(`${label}.id「${item.id}」与 type=${item.type} 类型不符`);
      if (node.locked) throw Error(`${label} 的骨架对象「${node.name}」已锁定，解锁后重试`);
      node.extend(attributes(item, label));
      if (item.parent !== undefined) setParent(node, item.parent, `${label}.parent`);
      if (item.id === undefined) {
        // IK 控制器仅随工程保存，不作为 _null_ 定位器混入游戏几何。
        if (item.type === 'ik') node.export = false;
        aspects.elements.push(node);
        node.init();
      }
      return node;
    });
    for (const [i, binding] of bind.entries()) {
      const mesh = lookup(binding?.mesh, `bind[${i}].mesh`);
      const armature = lookup(binding?.armature, `bind[${i}].armature`);
      if (!(mesh instanceof Mesh) || !(armature instanceof Armature)) throw Error(`bind[${i}] 需指定网格与骨架`);
      if (mesh.locked) throw Error(`bind[${i}].mesh 已锁定`);
      setParent(mesh, armature.uuid, `bind[${i}].armature`);
    }
    // 极点和目标可以在同批后面创建。等整个层级就绪后再解析引用。
    const byId = indexNodes(), edited = new Set();
    items.forEach((item, index) => {
      if (item.type !== 'ik') return;
      const node = nodes[index];
      node.extend(resolveIK(node, item, `items[${index}]`, byId));
      edited.add(node);
    });
    verifyIK(edited, byId);
    Undo.finishEdit('Build rig');
    Canvas.updateAll();
    if (globalThis.Modes?.animate) Animator.preview();
    return {text: JSON.stringify(nodes.map(o => [o.name, o.uuid]))};
  } catch (error) {
    if (Undo.current_save) Undo.cancelEdit(true);
    throw error;
  }
}
