import {curvesSchema, solveCurve, curveSample, curveHint} from './curve.js'
import {inspectContacts} from './audit.js'
import {cell,info} from './results.js'

const directions = ['north', 'east', 'south', 'west', 'up', 'down'];
const string = { type: 'string', minLength: 1 };
const vector = length => ({ type: 'array', items: { type: 'number' }, minItems: length, maxItems: length });
const object = (properties, required = []) => ({ type: 'object', properties, required, additionalProperties: false });
const list = items => ({ type: 'array', items });
const size = { type: 'integer', minimum: 1, maximum: 4096 };
const color = { type: 'string', pattern: '^#[a-fA-F0-9]{6}([a-fA-F0-9]{2})?$' };
const face = object({ uv: vector(4), texture: string, rotation: { type: 'integer', enum: [0, 90, 180, 270] } }, ['uv']);
const faceMap = item => ({ ...object(Object.fromEntries(directions.map(key => [key, item]))), minProperties: 1 });
const transform = { from: vector(3), to: vector(3), origin: vector(3), rotation: vector(3) };
const shape = {
  name: string, ...transform, texture: { ...string, description: '已有纹理名或 UUID。' },
  inflate: { type: 'number', description: '每面外扩量（模型单位），负值内收。' },
  uv: { anyOf:[vector(2),vector(4)], description: '展开起点 [u,v] 或六面共用矩形 [u1,v1,u2,v2]，与 faces 互斥。' },
  faces: faceMap(face)
};

export const editSchema = object({
  uvSize: { type: 'array', items: size, minItems: 2, maxItems: 2, description: '工程逻辑 UV [宽,高]，仅放置首个元素前可设。' },
  groups: list(object({ name: string, origin: vector(3), rotation:vector(3), parent: string }, ['name'])),
  cubes: list(object({ ...shape, group: string }, ['name', 'from', 'to'])),
  curves: curvesSchema,
  modify: { ...list(object({ ...shape, uuid: string, faces: faceMap({ ...object(face.properties), minProperties: 1 }) })), description: '用 uuid 或唯一 name 定位方盒，只传改动字段。' },
  texture: object({
    name: string, width: size, height: size, fill: color,
    rectangles: list({anyOf:[object({ uv: vector(4), color }, ['uv', 'color']),...['x y w h','x y width height','x1 y1 x2 y2'].map(fields=>{
      const keys=fields.split(' ')
      return object({...Object.fromEntries(keys.map(k=>[k,{type:'integer'}])),color},[...keys,'color'])
    })]})
  }, ['name', 'width', 'height'])
});

export const editHelp = `bb_create.plan 示例：{"groups":[{"name":"body","origin":[0,2,0]}],"cubes":[{"name":"torso","group":"body","from":[-2,0,-1],"to":[2,4,1]}],"texture":{"name":"skin","width":16,"height":16,"fill":"#345678"}}
groups 先父后子。from、to、origin 用模型坐标 [x,y,z]，rotation 用度。modify 按 uuid 或唯一 name 定位，只改所传字段。方盒或面的 texture 可用纹理名或 UUID。
可动实体和机构用 groups 建关节链，origin 放在转轴，方盒用 group 挂到对应骨骼。灰模阶段就区分驱动骨与从动骨，按结构配置持续联动和限位，查 bb_catalog(name="constraint")。用 bb_inspect(section="groups") 和 bb_render(rig:true) 核对，再按接触关系配置 IK，见 bb_help(topic="motion")。
${curveHint}
新盒默认自动展开。uv:[u,v] 指定起点，展开宽 2×(X+Z)、高 Y+Z。uv:[u1,v1,u2,v2] 让六面共用矩形。逐面布局改用 faces，新盒给齐六面，如 north:{uv:[0,0,4,4],rotation:90}。已有逐面布局可只改 faces:{north:{texture:"skin"}}。
uvSize:[256,256] 设置工程逻辑宽高，仅限未放置元素时。texture.rectangles 用位图像素，如 {uv:[左,上,右,下],color:"#RRGGBB"}。像素坐标＝UV 坐标×位图尺寸÷逻辑尺寸。
bb_inspect({section:"uv"}) 读回各面布局，paint 按岛绘制，纯色面也保留独立面积。整图替换：bb_call({project,revision,name:"replace_texture",args:{id:"skin",path:"skin.png"}})。`;

function check(ok, message) {
  if (!ok) throw new Error(message);
}

function numbers(value, length, label) {
  check(Array.isArray(value) && value.length === length && value.every(Number.isFinite), `${label} 需要 ${length} 个有限数字`);
}

function resolve(items, id, kind) {
  const exact = items.find(item => item.uuid && item.uuid === id);
  const found = exact ? [exact] : items.filter(item => item.name === id);
  check(found.length, `找不到${kind}“${id}”`);
  check(found.length === 1, `${kind}“${id}”重名，用 UUID：${found.slice(0, 4).map(item => item.uuid).join(' ')}`);
  check(!found[0].locked, `${kind}“${id}”已锁定`);
  return found[0];
}

function normalizeRect(rect,index){
  if(rect.uv!==undefined)return rect
  const {x,y,w,h,width,height,x1,y1,x2,y2,color}=rect
  if([x1,y1,x2,y2].every(Number.isInteger))return {uv:[x1,y1,x2,y2],color}
  const dx=w??width,dy=h??height
  check([x,y,dx,dy].every(Number.isInteger),`texture.rectangles[${index}] 需整数坐标：uv:[左,上,右,下]、x/y/w/h、x/y/width/height 或 x1/y1/x2/y2`)
  return {uv:[x,y,x+dx,y+dy],color}
}

function prepareTexture(spec) {
  if (!spec) return;
  check(spec.name?.trim(), 'texture.name 不能为空');
  check(!Texture.all.some(t => t.name === spec.name), `纹理“${spec.name}”已存在`);
  check([spec.width, spec.height].every(n => Number.isInteger(n) && n > 0 && n <= size.maximum), 'texture.width 和 height 须为 1–4096 的整数（像素）');
  const valid = new RegExp(color.pattern);
  if (spec.fill !== undefined) check(valid.test(spec.fill), 'texture.fill 应为 #RRGGBB 或 #RRGGBBAA');
  for (const [index, rect] of (spec.rectangles ?? []).entries()) {
    const label = `texture.rectangles[${index}]`;
    numbers(rect.uv, 4, `${label}.uv`);
    const [u, v, x, y] = rect.uv;
    check(rect.uv.every(Number.isInteger), `${label} 坐标须为整数像素`);
    check(u >= 0 && v >= 0 && u < x && v < y && x <= spec.width && y <= spec.height, `${label} 需满足 0 ≤ 左 < 右 ≤ ${spec.width}，0 ≤ 上 < 下 ≤ ${spec.height}`);
    check(valid.test(rect.color), `${label}.color 应为 #RRGGBB 或 #RRGGBBAA`);
  }
}

export function unwrap([u, v], [x, y, z]) {
  const right = u + z + x;
  const back = right + z;
  const top = v + z;
  const bottom = top + y;
  return {
    east: { uv: [u, top, u + z, bottom] }, west: { uv: [right, top, back, bottom] },
    up: { uv: [right, top, u + z, v] }, down: { uv: [right + x, v, right, top] },
    north: { uv: [u + z, top, right, bottom] }, south: { uv: [back, top, back + x, bottom] }
  };
}

export function planEdit({ groups = [], cubes = [], curves = [], modify = [], texture, uvSize }, review = false, fitted = false) {
  check(Array.isArray(curves) && curves.length<=8, 'curves 每批最多 8 条');
  check(groups.length || cubes.length || curves.length || modify.length || texture || uvSize, 'groups、cubes、curves、modify、texture、uvSize 至少一项非空');
  if (uvSize !== undefined) {
    numbers(uvSize, 2, 'uvSize');
    check(uvSize.every(n => Number.isInteger(n) && n >= size.minimum && n <= size.maximum), 'uvSize 需要 1–4096 的整数');
    check(!Outliner.elements.length, '工程已有元素，不能更改 uvSize');
  }
  if(texture?.rectangles)texture={...texture,rectangles:texture.rectangles.map(normalizeRect)}
  prepareTexture(texture);
  const bones = [...Group.all];
  const textures = [...Texture.all];
  if (texture) textures.push(texture);
  const parents = new Map();
  function bindParent(spec, id) {
    if (id && !(id==='root' && !bones.some(b=>b.name===id))) parents.set(spec, resolve(bones, id, '分组'));
  }
  for (const [index, group] of groups.entries()) {
    check(group.name?.trim(), `groups[${index}].name 不能为空`);
    check(!bones.some(b => b.name === group.name), `groups[${index}].name 与分组“${group.name}”重名`);
    if (group.origin) numbers(group.origin, 3, `groups[${index}].origin`);
    if (group.rotation) numbers(group.rotation, 3, `groups[${index}].rotation`);
    bindParent(group, group.parent);
    bones.push(group);
  }
  const existing = Outliner.elements.filter(e => e.type === 'cube');
  const used = [];
  function reserve(faces) {
    for (const f of Object.values(faces)) {
      if (!f.uv || f.texture === null) continue;
      const [u, v, x, y] = f.uv;
      used.push([Math.min(u, x), Math.min(v, y), Math.max(u, x), Math.max(v, y)]);
    }
  }
  for (const cube of existing) reserve(cube.faces);
  function allocate([x, y, z], [width, height]) {
    const w = 2 * (x + z), h = y + z;
    const rows = [...new Set([0, ...used.map(r => Math.ceil(r[3]))])].sort((a, b) => a - b);
    for (const v of rows) {
      if (v + h > height) break;
      let u = 0;
      for (const [left, , right] of used.filter(r => r[1] < v + h && r[3] > v).sort((a, b) => a[0] - b[0])) {
        if (left >= u + w) break;
        u = Math.max(u, Math.ceil(right));
      }
      if (u + w <= width) return [u, v];
    }
  }
  const targets = new Set();
  function planCube(spec, label, target, expected) {
    if (target) {
      check(!targets.has(target), `${label} 重复修改方盒“${target.name}”`);
      targets.add(target);
      check(Object.keys(spec).some(key => !['name', 'uuid'].includes(key)), `${label} 缺少修改字段`);
    } else {
      check(spec.name?.trim(), `${label}.name 不能为空`);
      bindParent(spec, spec.group);
    }
    const data = {};
    for (const key of Object.keys(transform)) {
      if (spec[key] === undefined) continue;
      numbers(spec[key], 3, `${label}.${key}`);
      data[key] = [...spec[key]];
    }
    const from = data.from ?? target?.from;
    const to = data.to ?? target?.to;
    check(from && to, `${label} 需要 from 和 to`);
    check(to.every((v, axis) => v > from[axis]), `${label}.to [${to}] 必须逐轴大于 from [${from}]`);
    if (spec.inflate !== undefined || (target?.inflate && (data.from || data.to))) {
      const inflate = spec.inflate ?? target.inflate;
      check(Format.inflate !== false || !inflate, `${label}.inflate 当前格式只支持 0`);
      check(Number.isFinite(inflate), `${label}.inflate 需为有限数值`);
      check(to.every((v, axis) => v - from[axis] + 2 * inflate > 0), `${label}.inflate=${inflate} 会使方盒某轴尺寸小于或等于零`);
      data.inflate = inflate;
    }
    check(!(spec.uv && spec.faces), `${label} 的 uv 和 faces 二选一`);
    if(Array.isArray(spec.uv)&&spec.uv.length===4){
      check(!Format.box_uv||Format.optional_box_uv,`${label} 当前格式仅支持盒式 UV：uv:[u,v]`)
      spec.faces=Object.fromEntries(directions.map(k=>[k,{uv:[...spec.uv]}]))
      delete spec.uv
    }
    const materials = {};
    const textureOf = id => resolve(textures, id, '纹理');
    const main = spec.texture ? textureOf(spec.texture) : (!target ? texture : null);
    function bounds(material) {
      const local = Format.per_texture_uv_size && material;
      if (!local && uvSize) return uvSize;
      return ['width', 'height'].map(axis => local ? (material['uv_' + axis] || material[axis]) : (Project['texture_' + axis] || material?.[axis] || Infinity));
    }
    const size = to.map((v, axis) => v - from[axis]);
    // GeckoLib box UV floors side lengths: a sub-unit branch loses entire
    // faces. Only round the generated UV footprint, never the geometry.
    const perFace = expected && (Format.optional_box_uv || !Format.box_uv) && (fitted || size.some(v=>!Number.isInteger(v)));
    const dims = perFace ? size.map(Math.ceil) : size;
    const box = !perFace && (Format.optional_box_uv ? !!Project.box_uv : !!Format.box_uv);
    if (expected && box) check(size.every(v=>v>=1), `${label} 盒式 UV 拟合要求各轴尺寸 ≥ 1，当前 [${size}]`);
    if (!target && !spec.uv && !spec.faces) {
      const [width, height] = bounds(main);
      const offset = allocate(dims, [width, height]);
      if (offset) spec.uv = offset;
      else if (main) throw new Error(`${label} 自动展开空间不足：${Format.per_texture_uv_size ? '纹理' : '工程'} UV ${width}×${height}，需空位 ${2 * (dims[0] + dims[2])}×${dims[1] + dims[2]}`);
      else spec.blockout = true;
    }
    if (spec.uv) {
      numbers(spec.uv, 2, `${label}.uv`);
      const [x, y, z] = dims;
      const [u, v] = spec.uv;
      const [width, height] = bounds(main);
      check(u >= 0 && v >= 0 && u + 2 * (x + z) <= width && v + y + z <= height, `${label}.uv 从 [${u},${v}] 展开 ${2 * (x + z)}×${y + z} 超出 ${width}×${height}`);
      data.box_uv = box;
      const layout = unwrap(spec.uv, dims);
      if (box) {
        data.uv_offset = [...spec.uv];
        reserve(layout);
      } else spec.faces = layout;
    }
    if (spec.faces) {
      const keys = Object.keys(spec.faces);
      check(keys.length && keys.every(k => directions.includes(k)), `${label}.faces 至少需要一个面，面名为 ${directions.join('/')}`);
      if (!target || keys.some(k => spec.faces[k].uv !== undefined || spec.faces[k].rotation !== undefined)) {
        check(target && !target.box_uv || directions.every(k => spec.faces[k]?.uv), `${label}.faces 需要六面 UV，缺少 ${directions.filter(k => !spec.faces[k]?.uv).join('/')}`);
        data.box_uv = false;
      }
    }
    if (data.box_uv !== undefined && !Format.optional_box_uv) check(data.box_uv === !!Format.box_uv, `${label} 格式要求 ${Format.box_uv ? 'uv:[u,v]' : 'faces 逐面布局'}`);
    for (const key of directions) {
      const f = spec.faces?.[key];
      const material = f?.texture ? textureOf(f.texture) : main;
      if (material) materials[key] = material;
      if (!f) continue;
      const field = `${label}.faces.${key}`;
      check(f.uv !== undefined || f.texture || f.rotation !== undefined, `${field} 至少需要 uv、texture 或 rotation 之一`);
      check(f.rotation === undefined || face.properties.rotation.enum.includes(f.rotation), `${field}.rotation 可选 0、90、180、270（度）`);
      if (f.uv === undefined) continue;
      numbers(f.uv, 4, `${field}.uv`);
      const [width, height] = bounds(material);
      check(f.uv[0] !== f.uv[2] && f.uv[1] !== f.uv[3], `${field}.uv 宽高不能为零`);
      check(f.uv.every((v, i) => v >= 0 && v <= (i % 2 ? height : width)), `${field}.uv 超出 ${width}×${height}`);
    }
    if (spec.faces) reserve(spec.faces);
    return { spec, data, materials, target, expected };
  }
  const plans = cubes.map((c, i) => planCube({ ...c }, `cubes[${i}]`,undefined,fitted?c:undefined));
  modify.forEach((c, i) => plans.push(planCube({ ...c }, `modify[${i}]`, resolve(existing, c.uuid || c.name, '方盒'))));
  let fit, reviewContacts;
  if (curves.length || review) {
    const results=curves.map(spec=>solveCurve(spec,Format));
    const generated=results.flatMap(result=>result.cubes);
    check(generated.length<=256,'每批最多生成 256 个曲线方盒');
    const first=plans.length;
    generated.forEach(c=>plans.push(planCube({...c},c.name,undefined,c)));
    // Represent the final assembly without creating any Blockbench objects or
    // mutating the current undo stack. Parent identity matters for occlusion.
    const nodes=new Map();
    const parentOf=spec=>nodes.get(parents.get(spec)) ?? parents.get(spec) ?? 'root';
    for(const group of groups) nodes.set(group,{...group,type:'group',parent:parentOf(group)});
    const elements=existing.filter(c=>!targets.has(c));
    const firstGenerated=elements.length+first;
    for(const {spec,data,materials,target} of plans) {
      const faces=Object.fromEntries(directions.map(key=>{
        const material=materials[key];
        const face=target?.faces[key];
        if(material) return [key,{...face,texture:material.uuid ?? material.name,getTexture:()=>material}];
        // A single-texture format can implicitly resolve an unassigned face.
        const implicit=Format.single_texture && textures.length;
        return [key,face ?? {texture:implicit?'unresolved':false}];
      }));
      elements.push({...target,type:'cube',name:target?.name ?? spec.name,...data,faces,parent:target?.parent ?? parentOf(spec)});
    }
    if (review) reviewContacts=inspectContacts(elements,0.01,elements.length-plans.length);
    if (curves.length) {
      const contacts=review && !first ? reviewContacts : inspectContacts(elements,0.01,firstGenerated);
      const reports=results.map(r=>r.report);
      const blockers=reports.flatMap(r=>r.blockers.map(reason=>`${r.name}：${reason}`));
      if(contacts.coplanar) blockers.push(`同向重面 ${contacts.coplanar} 处未确认内藏：${contacts.examples[0]}`);
      fit={reports,contacts,blockers,generated,unwrapped:plans.slice(first).filter(p=>p.spec.blockout).length};
    }
  }
  const aspects = { elements: [...targets], outliner: !!(groups.length || plans.length > targets.size) };
  if (groups.length) aspects.groups = [];
  if (uvSize) aspects.uv_mode = true;
  if (texture) Object.assign(aspects, { textures: [], bitmap: true });
  return { plans, parents, groups, texture, targets, fit, aspects, uvSize, reviewContacts };
}

export function curve({op='fit',page=0,...spec}) {
  check(Number.isInteger(page) && page>=0,'page 应为非负整数');
  if(op==='create') {
    check(!page,'create 不接受分页');
    return edit({curves:[spec]});
  }
  check(op==='sample'||op==='fit','curve.op 应为 sample、fit 或 create');
  const fit=op==='fit'?planEdit({curves:[{name:'curve',...spec}]}).fit:null;
  const items=fit?fit.generated:curveSample(spec);
  const limit=fit?8:32, start=page*limit;
  check(start<items.length,`page 超出范围 0–${Math.ceil(items.length/limit)-1}`);
  const summary=fit?{...fit.reports[0],contacts:fit.contacts,unwrapped:fit.unwrapped,blockers:fit.blockers,canCreate:!fit.blockers.length}:{};
  const output={...summary,total:items.length,page,pages:Math.ceil(items.length/limit),[fit?'cubes':'points']:items.slice(start,start+limit)};
  return info(output);
}

export function edit(args = {}) {
  check(globalThis.Project && globalThis.Format, '没有打开的工程或缺少工程格式');
  check(!Undo.current_save, '编辑器有未完成的修改');
  const plan = planEdit(args);
  if(plan.fit?.blockers.length) throw Error(`曲线未提交：${plan.fit.blockers.join('；')}`);
  Undo.initEdit(plan.aspects);
  try {
    const result = writeEdit(plan);
    Undo.finishEdit('Blockbench-new: 编辑模型');
    return result;
  } catch (error) {
    try { Undo.cancelEdit(true); } catch (rollback) { throw new Error(`${error.message}，回滚失败：${rollback.message}`); }
    throw error;
  }
}

// 只在调用方已经开启的同一条 Undo 记录中写入，便于几何与动作共同提交。
export function writeEdit(args) {
  const { plans, parents, groups, texture, targets, fit, aspects } = args;
  const changes = [];
  let changeCount = 0;
  const compare = (target, field, before, after) => {
    if (JSON.stringify(before)===JSON.stringify(after)) return;
    changeCount++;
    if (changes.length<4) changes.push({name:target.name,uuid:target.uuid,field,before,after});
  };
  const created = new Map();
  function mount(item, spec, list) {
    list.push(item);
    const parent = parents.get(spec);
    if (parent) item.addTo(created.get(parent) ?? parent);
    item.init();
    created.set(spec, item);
  }
  {
    if (args.uvSize) [Project.texture_width, Project.texture_height] = args.uvSize;
    if (texture) {
      const t = new Texture({ name: texture.name });
      t.internal = true;
      t.width = t.canvas.width = texture.width;
      t.height = t.canvas.height = texture.height;
      if (Format.per_texture_uv_size) { t.uv_width = t.width; t.uv_height = t.height; }
      aspects.textures.push(t);
      t.add(false);
      created.set(texture, t);
    }
    for (const g of groups) mount(new Group({ name: g.name, origin: g.origin, rotation:g.rotation }), g, aspects.groups);
    for (const { spec, data, materials, target, expected } of plans) {
      const cube = target ?? new Cube({ name: spec.name, ...data, autouv: 0 });
      if (target) {
        for (const [key,value] of Object.entries(data)) compare(cube,key,cube[key],value);
        Object.assign(cube, data);
      }
      for (const key of directions) {
        const f = spec.faces?.[key];
        if (target && f) for (const field of ['uv','rotation']) {
          if (f[field]!==undefined) compare(cube,`${key}.${field}`,cube.faces[key][field],f[field]);
        }
        if (f) {
          if (f.uv !== undefined) cube.faces[key].uv = [...f.uv];
          if (f.rotation !== undefined) cube.faces[key].rotation = f.rotation;
        }
        const material = materials[key];
        if (material) {
          const id = (created.get(material) ?? material).uuid;
          if (target) compare(cube,`${key}.texture`,cube.faces[key].texture,id);
          cube.faces[key].texture = id;
        }
      }
      if (!target) mount(cube, spec, aspects.elements);
      if (expected) for (const key of ['from','to','origin','rotation']) {
        check(expected[key].every((v,i)=>Math.abs(v-cube[key]?.[i])<1e-6), `${spec.name} 的 ${key} 被当前格式调整，无法保留拟合结果`);
      }
    }
    if (texture) {
      const t = created.get(texture);
      if (texture.fill) {
        t.ctx.fillStyle = texture.fill;
        t.ctx.fillRect(0, 0, t.width, t.height);
      }
      for (const { uv: [x, y, u, v], color } of texture.rectangles ?? []) {
        t.ctx.fillStyle = color;
        t.ctx.fillRect(x, y, u - x, v - y);
      }
      t.updateChangesAfterEdit();
    }
    globalThis.Canvas?.updateView({ elements: aspects.elements, element_aspects: { transform: true, geometry: true, uv: true, faces: true }, outliner: aspects.outliner });
    const unwrapped = plans.filter(p => p.spec.blockout).length;
    const added = {groups:groups.length,cubes:plans.length-targets.size,textures:texture?1:0};
    const createdLabels = [added.groups && `${added.groups} 个分组`,added.cubes && `${added.cubes} 个方盒`,texture && `1 张纹理 ${cell(texture.name)}`].filter(Boolean);
    let text=[createdLabels.length && `新增 ${createdLabels.join('、')}`,targets.size && `修改 ${targets.size} 个方盒`,args.uvSize && `UV ${args.uvSize.join('×')}`].filter(Boolean).join('，')+'。';
    if (unwrapped) text+=`UV 空间不足，${unwrapped} 个白模未展开。`;
    for (const c of changes) text+=`\n${cell(c.name)} ${c.field}: ${cell(c.before)} → ${cell(c.after)}`;
    if (changeCount>changes.length) text+=`\n另 ${changeCount-changes.length} 处变化，bb_inspect 查 elements 或 uv。`;
    if(fit) {
      for(const r of fit.reports) {
        text+=`\n${r.name} · ${r.count}/${r.maxCubes} 盒，`;
        if(r.mode==='disc') text+=`正 ${r.samples} 边，较真圆最大内缩 ${r.metrics.radialError.toFixed(4)}，单面厚度让层 ${r.error.toFixed(4)}。`;
        else if(r.mode==='sphere') text+=`半球分段 ${r.metrics.sectors.join('/')}，半径偏差上界 ${r.error.toFixed(4)}。`;
        else text+=`${r.samples} 采样，偏差约 ${r.error.toFixed(4)}${r.metrics?`，越界/缺失面积 ${r.metrics.extraArea.toFixed(4)}/${r.metrics.missingArea.toFixed(4)}`:''}。${r.warnings.join('；')}`;
      }
      const c=fit.contacts;
      text+=`\n静态筛查：内藏同向面 ${c.hidden}，待核重面 ${c.coplanar}、近面 ${c.near}、相交候选 ${c.intersections} 对（含搭接）。${c.examples.join('，')}`;
    }
    return {text,data:{added,modified:targets.size,unwrapped,uvSize:args.uvSize,changeCount,changes}};
  }
}
