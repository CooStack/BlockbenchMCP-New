import test from 'node:test';
import assert from 'node:assert/strict';
import { edit, editHelp, editSchema, curve } from '../desktop/model.js';
import { call } from '../desktop/native.js';
import Ajv from 'ajv'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import {EventEmitter} from 'node:events'

const sides = ['north', 'east', 'south', 'west', 'up', 'down'];

function createEnvironment() {
  const state = { groups: [], textures: [], elements: [], edits: [], draws: [] };
  class Group {
    static all = state.groups;
    constructor(data) { Object.assign(this, data); this.type = 'group'; this.children = []; }
    init() { state.groups.push(this); return this; }
    addTo(parent) { parent.children.push(this); return this; }
    remove() { state.groups.splice(state.groups.indexOf(this), 1); }
  }
  class Cube {
    constructor(data) { Object.assign(this, data); this.type = 'cube'; this.uuid = `cube-${state.elements.length + 1}`; this.faces = Object.fromEntries(sides.map(side => [side, {}])); }
    init() { state.elements.push(this); return this; }
    addTo(parent) { parent.children.push(this); return this; }
    updateUV() {}
    remove() { state.elements.splice(state.elements.indexOf(this), 1); }
  }
  class Texture {
    static all = state.textures;
    constructor(data) {
      Object.assign(this, data);
      this.uuid = `texture-${state.textures.length + 1}`;
      this.canvas = {};
      this.ctx = {
        save() {}, restore() {}, fillRect(...rect) { state.draws.push({ fill: this.fillStyle, rect }); }
      };
    }
    add() { state.textures.push(this); return this; }
    updateChangesAfterEdit() { this.updated = true; }
    delete() { state.textures.splice(state.textures.indexOf(this), 1); }
  }
  const undo = {
    initEdit(options) { state.edits.push({ phase: 'start', options }); },
    finishEdit(label) { state.edits.push({ phase: 'finish', label }); },
    cancelEdit(revert) { state.edits.push({ phase: 'cancel', revert }); }
  };
  globalThis.Project = { texture_width: 32, texture_height: 32 };
  globalThis.Format = {};
  globalThis.Outliner = { root: { children: [] }, elements: state.elements };
  globalThis.Group = Group;
  globalThis.Cube = Cube;
  globalThis.Texture = Texture;
  globalThis.Undo = undo;
  return state;
}

function faces(texture) {
  return Object.fromEntries(sides.map((side, index) => [side, { uv: [index * 4, 0, index * 4 + 4, 4], texture }]));
}

test('项目级 UV 空间不足后可复用原贴图在同一工程重试',()=>{
  const state=createEnvironment()
  edit({texture:{name:'atlas',width:256,height:256}})
  const cubes=[{name:'body',from:[0,0,0],to:[24,24,12],texture:'atlas'}]
  assert.throws(()=>edit({cubes}),/空间不足/)
  assert.equal(Project.texture_width,32)
  edit({uvSize:[256,128],cubes})
  assert.equal(state.textures.length,1)
  assert.equal(state.elements[0].faces.north.texture,state.textures[0].uuid)
  assert.deepEqual([Project.texture_width,Project.texture_height],[256,128])
  assert.throws(()=>edit({uvSize:[16,16]}),/工程已有元素，不能更改 uvSize/)
})

test('微调膨胀保留自动展开和原始尺寸，禁止收缩至退化',()=>{
  const state=createEnvironment()
  const plan={cubes:[{name:'trim',from:[0,0,0],to:[3,2,1],inflate:0.0001}]}
  assert.ok(new Ajv({strict:false}).validate(editSchema,plan))
  edit(plan)
  const cube=state.elements[0]
  const faces=structuredClone(cube.faces)
  assert.equal(cube.inflate,0.0001)
  for(const inflate of [0.0002,-0.0001,0]){
    edit({modify:[{name:'trim',inflate}]})
    assert.equal(cube.inflate,inflate)
    assert.deepEqual(cube.faces,faces)
    assert.deepEqual(cube.to,[3,2,1])
  }
  assert.throws(()=>edit({modify:[{name:'trim',inflate:-0.5}]}),/modify\[0\]\.inflate=-0\.5 会使方盒某轴尺寸小于或等于零/)
  assert.equal(cube.inflate,0)
})

test('首轮方盒四值 UV 绑定六面并接受常用贴图矩形，修改时保留材质',()=>{
  const state=createEnvironment()
  const plan={texture:{name:'skin',width:32,height:32,rectangles:[
    {x:1,y:2,w:3,h:4,color:'#ff8844'},
    {x:5,y:6,width:3,height:4,color:'#ffaa33'},
    {x1:10,y1:9,x2:13,y2:13,color:'#ff0000'}
  ]},cubes:[{name:'base',from:[0,0,0],to:[4,4,4],uv:[1,2,4,6]}]}
  const validate=new Ajv({strict:false}).compile(editSchema)
  assert.ok(validate(plan))
  edit(plan)
  assert.deepEqual(state.draws.map(d=>d.rect),[[1,2,3,4],[5,6,3,4],[10,9,3,4]])
  const mapped=Object.values(state.elements[0].faces)
  for(const f of mapped)assert.deepEqual(f.uv,[1,2,4,6])
  edit({modify:[{name:'base',uv:[5,6,8,10]}]})
  for(const f of mapped){assert.deepEqual(f.uv,[5,6,8,10]);assert.equal(f.texture,'texture-1')}
  assert.equal(validate({modify:[{name:'base',uv:[1,2,3]}]}),false)
  assert.throws(()=>edit({modify:[{name:'base',uv:[1,2,4,5],faces:faces()}]}),/二选一/)
})

test('独立桌面构建在无外部客户端的运行环境批量创建、重载和修改',async()=>{
  const state=createEnvironment(), files=new Map(),source=readFileSync('dist/blockbench_new.js','utf8')
  let plugin,server,changed,reload,version=0
  const fs={mkdirSync(){},existsSync:p=>files.has(p),writeFileSync:(p,s)=>files.set(p,s),renameSync:(p,q)=>files.set(q,files.get(p)),readFileSync:p=>p==='self.js'?source:files.get(p),watchFile(p,o,fn){changed=fn},unwatchFile(){}}
  const context={crypto,TextEncoder,AbortController,navigator:{locks:{request:async(name,options,fn)=>fn()}},Group,Cube,Texture,Undo,Outliner,Project:null,ModelProject:{all:[]},Format:{id:'free'},Formats:{free:{id:'free'}},
    Blockbench:{hasFlag:()=>false,removeFlag(){}},Codecs:{project:{compile:()=>({meta:{model_format:'free'},elements:state.elements})}},
    newProject(format){context.Project={uuid:'project',format,texture_width:32,texture_height:32,elements:state.elements,groups:state.groups};context.ModelProject.all.push(context.Project);return true},
    BBPlugin:{register(id,p){plugin=p}},setTimeout:fn=>{reload=fn},clearTimeout(){},
    requireNativeModule(id){if(id==='process')return {env:{USERPROFILE:'mock'}};if(id==='fs')return fs;if(id==='net')return {createServer(fn){server=fn;return {on(){},listen(p,h,cb){cb()},address:()=>({port:1234}),close(){}}}};throw Error(id)},
    Plugins:{all:[{id:'blockbench_new',source:'file',path:'self.js',reload(){plugin.onunload();load()}}]}}
  function load(){vm.runInNewContext(source,context);plugin.onload();version++}
  const run=(op,args)=>new Promise((resolve,reject)=>{
    const socket=Object.assign(new EventEmitter(),{setEncoding(){},setTimeout(){},pause(){},destroy(){reject(Error('bad socket'))},end(data){this.emit('close');resolve(JSON.parse(data))}})
    server(socket)
    const {token}=JSON.parse([...files].find(([p])=>p.endsWith('desktop-v1.json'))[1])
    socket.emit('data',JSON.stringify({token,request:{owner:'fixture',op,args,id:crypto.randomUUID()}})+'\n')
  })
  load()
  const cubes=Array.from({length:20},(_,i)=>({name:`part${i}`,from:[i,0,0],to:[i+1,1,1]}))
  const first=await run('create',{name:'example',plan:{cubes},preview:false})
  assert.equal(state.elements.length,20,first.text)
  changed();reload();assert.equal(version,2)
  const result=await run('edit',{project:first.project,revision:first.revision,modify:[{name:'part0',to:[1,2,1]},{name:'part1',to:[2,2,1]}],preview:false})
  assert.equal(result.revision,'2',result.text)
  assert.deepEqual(state.elements.slice(0,2).map(c=>c.to[1]),[2,2])
  assert.equal(state.edits.filter(e=>e.phase==='finish').length,2)
  const args={mode:'profile',name:'tip',offset:4,outline:[[0,0],[8,0],[10,2],[8,4],[0,4]]}
  const query=await run('call',{name:'curve',project:first.project,args})
  assert.equal(query.revision,'2',query.text)
  assert.equal(query.data.count,2)
  assert.match(query.text,/canCreate=true.*方盒 2/)
  assert.equal(state.elements.length,20)
  const stale=await run('call',{name:'curve',project:first.project,args:{...args,op:'create'},revision:'1'})
  assert.match(stale.text,/版本冲突/)
  const added=await run('call',{name:'curve',project:first.project,args:{...args,op:'create'},revision:'2',preview:false})
  assert.equal(added.revision,'3',added.text)
  assert.equal(state.elements.length,22)
  plugin.onunload()
})

const tip={mode:'profile',name:'tip',outline:[[0,0],[8,0],[10,2],[8,4],[0,4]]}

test('细藤蔓按整像素逐面展开，几何截面不取整且 UV 不重叠',()=>{
  const state=createEnvironment()
  Object.assign(Format,{id:'geckolib_model',box_uv:true,optional_box_uv:true})
  Project.box_uv=true
  const vine={name:'vine',mode:'helix',start:[0,1,0],end:[0,15,0],radius:1.35,turns:2,width:0.47,tolerance:0.13,maxCubes:24}
  edit({curves:[vine],uvSize:[256,256]})
  const rects=[]
  for(const c of state.elements) {
    assert.equal(c.box_uv,false)
    assert.ok(Math.abs(c.to[1]-c.from[1]-0.47)<1e-6)
    for(const {uv} of Object.values(c.faces)) {
      const [u,v,x,y]=uv
      const a=Math.min(u,x), b=Math.min(v,y), d=Math.max(u,x), e=Math.max(v,y)
      assert.ok(uv.every(Number.isInteger) && a<d && b<e)
      assert.ok(rects.every(([l,t,r,s])=>l>=d||t>=e||a>=r||b>=s))
      rects.push([a,b,d,e])
    }
  }
  assert.equal(rects.length,90)
  Format.optional_box_uv=false
  assert.throws(()=>edit({curves:[vine]}),/盒式 UV/)
})

test('长名称分页可直接解析，宿主擅自取整则取消提交',async()=>{
  const state=createEnvironment()
  const name='a'.repeat(128)
  edit({groups:[{name}],texture:{name,width:256,height:256,fill:'#fffabc'},uvSize:[256,256]})
  const args={...tip,name,group:name,texture:name,axisOnly:true}
  const out=await call({name:'curve',args,raw:true})
  assert.ok(out.text.length>3200)
  assert.equal(JSON.parse(out.text).cubes.length,8)
  const compact=await call({name:'curve',args})
  assert.deepEqual(JSON.parse(JSON.stringify(compact.data)),JSON.parse(out.text))
  assert.match(compact.text,/下一页 page=1/)
  assert.ok((await call({name:'curve',args:{...args,page:1}})).data.cubes.length)
  const init=Cube.prototype.init
  Cube.prototype.init=function(){this.from[0]=Math.round(this.from[0]);return init.call(this)}
  assert.throws(()=>edit({curves:[tip]}),/被当前格式调整/)
  assert.deepEqual(state.edits.at(-1),{phase:'cancel',revert:true})
})

test('curve 的只读拟合、单次撤销、分组、贴图和独立 UV',()=>{
  const state=createEnvironment()
  const fit=curve(tip).data
  assert.equal(fit.canCreate,true)
  assert.equal(fit.contacts.coplanar,0)
  assert.equal(fit.contacts.intersections,1)
  assert.equal(state.edits.length,0)
  const plan={groups:[{name:'blade',rotation:[0,20,15]}],curves:[{...tip,group:'blade',texture:'atlas'}],texture:{name:'atlas',width:64,height:64},uvSize:[64,64]}
  assert.ok(new Ajv({strict:false}).validate(editSchema,plan))
  const saved=structuredClone(plan)
  const result=edit(plan)
  assert.match(result.text,/2\/16 盒/)
  assert.deepEqual(plan,saved)
  assert.deepEqual(state.edits.map(e=>e.phase),['start','finish'])
  assert.equal(state.groups[0].children.length,2)
  assert.notDeepEqual(state.elements[0].faces.north.uv,state.elements[1].faces.north.uv)
  assert.ok(state.elements.every(e=>Object.values(e.faces).every(f=>f.texture==='texture-1')))
  assert.deepEqual(state.elements.map(c=>c.rotation),fit.cubes.map(c=>c.rotation))
})

test('已有实体的外露共面、超差和无效规格在撤销前阻止整批写入',()=>{
  const state=createEnvironment()
  const solid={name:'block',from:[0,0,-0.5],to:[8,4,0.5]}
  edit({cubes:[solid]})
  const before=structuredClone(state.elements)
  const result=curve(tip).data
  assert.equal(result.canCreate,false)
  assert.ok(result.contacts.coplanar>0)
  assert.throws(()=>curve({...tip,op:'create'}),/重面/)
  assert.throws(()=>edit({modify:[{name:'block',to:[8,4,1]}],curves:[{...tip,maxCubes:1}]}),/容差/)
  assert.throws(()=>edit({curves:[tip,{...tip,depth:-2}]}),/depth/)
  assert.equal(state.edits.length,2)
  assert.deepEqual(state.elements.map(e=>({...e})),before)
})

test('隐藏重面不拦截，遮挡物与新增部件在不同骨骼时重新阻止',()=>{
  for(const same of [true,false]) {
    createEnvironment()
    edit({groups:[{name:'other'}],cubes:[{name:'outer',from:[-2,-2,-3],to:[13,7,3]},{name:'inside',from:[0,0,-0.5],to:[8,4,0.5]}]})
    const fit=curve({...tip,...(!same&&{group:'other'})}).data
    assert.equal(fit.canCreate,same)
    assert.equal(fit.contacts.hidden>0,same)
  }
})

test('rejects invalid UV before opening a native undo transaction', () => {
  const state = createEnvironment();
  assert.throws(() => edit({ cubes: [{ name: 'body', from: [0, 0, 0], to: [2, 2, 2], faces: { ...faces(), up: { uv: [0, 0, 0, 4] } } }] }), /cubes\[0\]\.faces\.up\.uv 宽高不能为零/);
  assert.equal(state.edits.length, 0);
  assert.equal(state.elements.length, 0);
});

test('creates group, cube and UV-painted texture in one undo transaction', () => {
  const state = createEnvironment();
  const { text } = edit({
    groups: [{ name: 'body', origin: [0, 0, 0] }],
    texture: { name: 'skin', width: 32, height: 32, rectangles: [{ uv: [0, 0, 4, 4], color: '#aabbcc' }] },
    cubes: [{ name: 'torso', group: 'body', from: [-2, 0, -1], to: [2, 4, 1], faces: faces('skin') }]
  });
  assert.match(text, /1 个分组、1 个方盒、1 张纹理/);
  assert.equal(state.groups.length, 1);
  assert.equal(state.elements.length, 1);
  assert.equal(state.edits.filter(edit => edit.phase === 'start').length, 1);
  assert.equal(state.edits.filter(edit => edit.phase === 'finish').length, 1);
  assert.equal(state.draws.length, 1);
  assert.equal(state.elements[0].faces.north.texture, 'texture-1');
  assert.equal(state.textures[0].canvas.width, 32);
  assert.equal(state.textures[0].updated, true);
  assert.equal(state.edits[0].options.textures[0], state.textures[0]);
  assert.equal(state.edits[0].options.elements[0], state.elements[0]);
  assert.equal(state.edits[0].options.groups[0], state.groups[0]);
});

test('修改回执只列变化的字段，限制示例数量，保留数值和标识符',()=>{
  createEnvironment()
  edit({cubes:[{name:'leg',from:[0,0,0],to:[1,1,1],faces:faces()}]})
  const result=edit({modify:[{name:'leg',from:[0,0,0],to:[1,2.125,1],uv:[1,1,3,3]}]})
  assert.equal(result.data.changeCount,7)
  assert.equal(result.data.changes.length,4)
  assert.equal(result.data.changes[0].uuid,'cube-1')
  assert.match(result.text,/leg to: \[1,1,1\] → \[1,2.125,1\]/)
  assert.match(result.text,/另 3 处变化.*bb_inspect/)
  assert.doesNotMatch(result.text,/leg from:/)
})

test('逐面修改复用已有纹理，保留省略的字段和其他面', () => {
  const state = createEnvironment();
  const validate = new Ajv({ strict: false }).compile(editSchema);
  const body = { name: 'body', from: [0, 0, 0], to: [2, 2, 2] };
  edit({ texture: { name: 'skin', width: 32, height: 32 }, cubes: [{ ...body, faces: faces('skin') }] });
  edit({ texture: { name: 'trim', width: 32, height: 32 } });
  const [cube] = state.elements;
  const expected = structuredClone(cube.faces);
  for (const patch of [{ rotation: 90 }, { texture: 'trim' }, { uv: [1, 2, 3, 4] }, { rotation: 0 }]) {
    const plan = { modify: [{ uuid: cube.uuid, faces: { north: patch } }] };
    assert.ok(validate(plan));
    edit(plan);
    Object.assign(expected.north, patch.texture ? { texture: state.textures[1].uuid } : patch);
    assert.deepEqual(cube.faces, expected);
  }
  assert.equal(state.textures.length, 2);
  assert.equal(validate({ cubes: [{ ...body, faces: { north: { texture: 'trim' } } }] }), false);
  for (const invalid of [{}, { north: {} }, { north: { rotation: 45 } }]) {
    const plan = { modify: [{ name: 'body', faces: invalid }] };
    assert.equal(validate(plan), false);
    const before = state.edits.length;
    assert.throws(() => edit(plan), /faces 至少需要一个面|faces\.north 至少需要 uv|faces\.north\.rotation 可选/);
    assert.equal(state.edits.length, before);
  }
});

test('盒式 UV 按 UUID 修改单面贴图时保留展开模式和偏移', () => {
  const state = createEnvironment();
  Format.box_uv = true;
  edit({ cubes: [{ name: 'body', from: [0, 0, 0], to: [2, 2, 2], uv: [3, 4] }] });
  edit({ texture: { name: 'skin', width: 32, height: 32 } });
  const [cube] = state.elements;
  const texture = state.textures[0].uuid;
  edit({ modify: [{ name: 'body', faces: { up: { texture } } }] });
  assert.equal(cube.box_uv, true);
  assert.deepEqual(cube.uv_offset, [3, 4]);
  assert.deepEqual(cube.faces.up, { texture });
  assert.equal(cube.faces.down.texture, undefined);
  assert.throws(() => edit({ modify: [{ name: 'body', faces: { up: { rotation: 90 } } }] }), /六面/);
});

test('rejects unknown target and unknown texture without partial changes', () => {
  const state = createEnvironment();
  assert.throws(() => edit({ modify: [{ uuid: 'missing', from: [0, 0, 0] }] }), /找不到方盒/);
  assert.throws(() => edit({ cubes: [{ name: 'body', from: [0, 0, 0], to: [1, 1, 1], faces: faces('missing') }] }), /找不到纹理/);
  assert.equal(state.edits.length, 0);
});

test('exposes the JSON schema expected by the shared MCP tool router', () => {
  assert.equal(editSchema.type, 'object');
  assert.deepEqual(editSchema.required ?? [], []);
  assert.ok(editSchema.properties.cubes);
  assert.ok(editSchema.properties.texture);
  assert.match(editHelp, /bb_catalog\(name="curve"\)/);
  assert.equal(editSchema.properties.modify.description, '用 uuid 或唯一 name 定位方盒，只传改动字段。');
  assert.equal(editSchema.properties.cubes.items.properties.texture.description, '已有纹理名或 UUID。');
});

test('packs box and per-face layouts without modifying caller data', () => {
  for (const box_uv of [true, false]) {
    const state = createEnvironment();
    Format.box_uv = box_uv;
    const body = { name: 'body', from: [0, 0, 0], to: [2, 3, 1] };
    edit({ cubes: [body, body] });
    assert.equal(body.uv, undefined);
    const [a, b] = state.elements;
    if (box_uv) assert.deepEqual([a.uv_offset, b.uv_offset], [[0, 0], [6, 0]]);
    else assert.deepEqual([a.faces.north.uv, b.faces.north.uv], [[1, 1, 3, 4], [7, 1, 9, 4]]);
    assert.throws(() => edit({ modify: [{ name: 'body', origin: [1, 1, 1] }] }), /重名/);
    edit({ modify: [{ uuid: b.uuid, origin: [1, 1, 1] }] });
    assert.deepEqual(b.origin, [1, 1, 1]);
    assert.equal(a.origin, undefined);
  }
});

test('aborts when a texture does not fit and requests native rollback on failed paint', () => {
  const state = createEnvironment();
  const texture = { name: 'cloth', width: 32, height: 32 };
  assert.throws(() => edit({ texture, cubes: [{ name: 'big', from: [0, 0, 0], to: [32, 32, 32] }] }), /空间不足/);
  assert.equal(state.edits.length, 0);
  Texture.prototype.updateChangesAfterEdit = () => { throw new Error('绘图异常'); };
  assert.throws(() => edit({ texture }), /绘图异常/);
  assert.deepEqual(state.edits.at(-1), { phase: 'cancel', revert: true });
});
