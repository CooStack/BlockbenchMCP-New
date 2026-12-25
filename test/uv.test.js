import test from 'node:test'
import assert from 'node:assert/strict'
import {registerUV} from '../desktop/uv.js'

function fixture(w=8,h=8) {
  const pixels=new Uint8ClampedArray(w*h*4)
  for(let i=0;i<w*h;i++) pixels.set([1+i,i*3,i,255],4*i)
  const edits=[],elements=[],groups=[]
  const t={name:'skin',uuid:'t',width:w,height:h,internal:true,canvas:{width:w,height:h},ctx:{
    getImageData:()=>({width:w,height:h,data:pixels.slice()}),
    createImageData:()=>({width:w,height:h,data:new Uint8ClampedArray(w*h*4)}),
    putImageData:img=>pixels.set(img.data)
  },updateChangesAfterEdit(){this.updated=true}}
  globalThis.Texture={all:[t]}
  globalThis.Project={texture_width:w,texture_height:h,elements,groups}
  globalThis.Format={}
  const cube=(name,uv,extra={})=>{
    const c={type:'cube',name,uuid:`${name}_uuid`,from:[0,0,0],to:[2,2,2],faces:{north:{uv,texture:'t'}},...extra}
    elements.push(c)
    return c
  }
  let uv
  registerUV({
    add(name,help,run){assert.equal(name,'uv');assert.match(help,/示例/);uv=run},
    info:v=>v,
    change(aspects,label,run,revert){assert.equal(revert,true);edits.push(aspects);return run()},
    find(list,id,field){const hits=list.filter(e=>e.name===id || e.uuid===id);if(hits.length!==1)throw Error(field);return hits[0]}
  })
  return {uv,cube,t,pixels,edits,elements,groups}
}

test('审查分开统计共享和部分相交，像素占用及透明去重；旋转、翻转与逻辑尺寸换算',()=>{
  const {uv,cube,t,pixels}=fixture()
  Format.per_texture_uv_size=true;t.uv_width=t.uv_height=4
  const a=cube('A',[2,0,0,1],{to:[2,4,2]})
  a.faces.north.rotation=90
  cube('B',[0,0,2,1],{to:[4,2,2]})
  cube('C',[1,0,3,1],{to:[4,2,2]})
  cube('D',[3,0,4,1],{to:[1,1,1]})
  pixels[11]=0
  const res=uv({density:16,limit:1})
  assert.equal(res.faces,4);assert.equal(res.sharedPairs,1);assert.equal(res.partialPairs,2)
  assert.equal(res.usedPixels,16);assert.equal(res.usage,0.25);assert.equal(res.transparentPixels,1)
  assert.deepEqual(res.densityTop,{'16×16':3,'32×32':1})
  assert.equal(res.stretched,0);assert.equal(res.offDensity,1);assert.equal(res.next,1)
  assert.equal(uv({density:16,offset:1}).items[0].face,'D.north')
})

test('画布内原位交换保留透明和反向 UV；试算、幂等提交不写撤销栈',()=>{
  const {uv,cube,t,pixels,edits}=fixture(4,2)
  const a=cube('A',[4,2,2,0]),b=cube('B',[0,0,2,2])
  pixels[11]=0
  const before=pixels.slice(),plan=uv({op:'plan'})
  assert.equal(plan.canApply,true);assert.equal(plan.moved,2);assert.equal(plan.applied,false)
  assert.deepEqual(pixels,before);assert.deepEqual(a.faces.north.uv,[4,2,2,0]);assert.equal(edits.length,0)
  const applied=uv({op:'apply'})
  assert.deepEqual(applied.items,plan.items);assert.equal(applied.applied,true)
  assert.deepEqual(a.faces.north.uv,[2,2,0,0]);assert.deepEqual(b.faces.north.uv,[2,0,4,2])
  for(let i=0;i<8;i++) assert.deepEqual(pixels.slice(i*4,i*4+4),before.slice((i^2)*4,(i^2)*4+4))
  assert.deepEqual(edits,[{elements:[a,b],textures:[t],bitmap:true}]);assert.equal(t.updated,true)
  assert.equal(uv({op:'pack'}).applied,false);assert.equal(edits.length,1)
})

test('锁定组、未选中项和编辑器锁定项留原位，拆分共享时复制源像素并保留间距',()=>{
  const {uv,cube,pixels,groups,edits}=fixture(12,2)
  const group={name:'body',uuid:'group'}, arm={name:'arm',uuid:'arm-group',parent:group}
  groups.push(group,arm)
  const ref=cube('emblem',[0,0,2,2],{parent:arm})
  const moving=cube('badge',[0,0,2,2],{parent:group})
  cube('locked',[3,0,5,2],{parent:group,locked:true})
  cube('others',[6,0,8,2])
  const options={op:'apply',ids:['group'],lock:['arm'],padding:1}
  assert.equal(uv(options).applied,false)
  assert.equal(uv({...options,shared:'split'}).fixed,3)
  assert.deepEqual(ref.faces.north.uv,[0,0,2,2]);assert.deepEqual(moving.faces.north.uv,[9,0,11,2])
  assert.deepEqual(edits[0].elements,[moving]);assert.deepEqual(pixels.slice(36,44),pixels.slice(0,8))
})

test('旋转逐面岛时像素与面局部采样一致，涵盖四种原旋转和双向翻转',()=>{
  for (const rotation of [0,90,180,270]) for (const flipU of [true,false]) for (const flipV of [true,false]) {
    const {uv,cube,pixels}=fixture(5,4)
    const face=cube('mark',[flipU?5:3,flipV?4:0,flipU?3:5,flipV?0:4]).faces.north
    face.rotation=rotation
    function read(){
      const out=[],[u,v,r,b]=face.uv
      for (let i=0;i<4;i++) for (let j=0;j<4;j++) {
        let s=(i+0.5)/4,t=(j+0.5)/4
        for(let k=0;k<face.rotation;k+=90) [s,t]=[t,1-s]
        out.push(pixels[(Math.floor(u+(r-u)*s)+5*Math.floor(v+(b-v)*t))*4])
      }
      return out
    }
    const before=read(),res=uv({op:'apply',rotate:true})
    assert.equal(res.rotated,1);assert.deepEqual(res.footprint,[4,2]);assert.deepEqual(read(),before)
  }
})

test('盒式 UV 整盒平移、整数偏移只写一次；其他纹理及像素不动',()=>{
  const {uv,cube,t,pixels,edits}=fixture(16,16)
  Project.texture_width=Project.texture_height=8
  Texture.all.push({uuid:'other',name:'other'})
  const box=cube('box',[3,4,4,5],{box_uv:true,uv_offset:[2,3]})
  box.faces.east={uv:[2,4,3,5],texture:'t'}
  box.faces.up={uv:[4,4,3,3],texture:'t'}
  const o=cube('other',[1,1,5,5]);o.faces.north.texture='other'
  const before=pixels.slice()
  assert.throws(()=>uv({}),/多张/)
  const res=uv({op:'pack',texture:'skin',migrate:false,rotate:true})
  assert.equal(res.islands,1);assert.equal(res.rotated,0);assert.equal(res.moved,3)
  assert.deepEqual(box.uv_offset,[0,0]);assert.deepEqual(box.faces.north.uv,[1,1,2,2]);assert.deepEqual(box.faces.up.uv,[2,1,1,0])
  assert.deepEqual(o.faces.north.uv,[1,1,5,5]);assert.deepEqual(edits,[{elements:[box]}]);assert.equal(t.updated,undefined);assert.deepEqual(pixels,before)
})

test('空间不足、图层、多帧、外链、共用网格、越界等在写入前阻止；参数必须有效',()=>{
  const {uv,cube,t,edits,elements}=fixture(4,4)
  const a=cube('A',[0,0,4,4]);cube('B',[0,0,1,1])
  assert.equal(uv({op:'plan'}).canApply,false);assert.throws(()=>uv({op:'apply'}),/未找到空位/)
  a.faces.north.uv=[2,0,4,2]
  for (const [key,value] of Object.entries({layers_enabled:true,internal:false,frameCount:2,locked:true})) {
    const prev=t[key];t[key]=value
    assert.equal(uv({op:'plan'}).canApply,false);assert.throws(()=>uv({op:'apply'}),/未提交/)
    t[key]=prev
  }
  elements.push({type:'mesh',faces:{f:{texture:'t'}}});assert.throws(()=>uv({op:'pack'}),/其他类型/);elements.pop()
  for (const [key,rect] of Object.entries({invalid:[NaN,0,4,2],outside:[-1,0,2,2],zero:[2,0,2,2],fractional:[0.5,0,2,2]})) {
    a.faces.north.uv=rect;assert.equal(uv({})[key],1);assert.throws(()=>uv({op:'pack'}),/未提交/)
  }
  for (const args of [{padding:-1},{density:0},{ids:[]},{lock:['missing']},{migrate:'false'},{typo:true},{shared:'x'}]) assert.throws(()=>uv({op:'apply',...args}))
  assert.equal(edits.length,0)
})

test('单纹理隐式映射与无纹理灰模处理，跳过禁用面',()=>{
  const {uv,cube,edits}=fixture()
  Format.single_texture=true
  const a=cube('A',[5,5,8,8]);a.faces.north.texture=false;a.faces.down={texture:null}
  assert.equal(uv({}).faces,1)
  Texture.all=[]
  assert.equal(uv({}).transparentPixels,null);assert.equal(uv({op:'apply'}).migrate,false)
  assert.deepEqual(a.faces.north.uv,[0,0,3,3]);assert.deepEqual(edits,[{elements:[a]}])
})

test('混合尺寸岛重排后按像素复查边界和间距，拆分原重叠；保留非整数锁定区',()=>{
  const {uv,cube,elements}=fixture(64,64)
  const ref=cube('fixed',[4.25,0,9.5,11.5],{locked:true})
  for(let i=0;i<72;i++) cube('c'+i,[0,0,i%7+1,i%4+1])
  const args={op:'plan',shared:'split',rotate:true,padding:1,limit:4}
  const before=uv(args)
  assert.equal(before.canApply,true);assert.equal(before.next,4)
  assert.equal(uv({...args,op:'apply'}).applied,true)
  assert.deepEqual(ref.faces.north.uv,[4.25,0,9.5,11.5])
  const audit=uv({})
  assert.equal(audit.outside+audit.partialPairs+audit.sharedPairs,0)
  const rects=[]
  for (const {faces:{north:{uv:[l,t,r,b]}}} of elements) {
    for (const [x,y,s,u] of rects) assert.ok(l>=s+1 || x>=r+1 || t>=u+1 || y>=b+1)
    rects.push([l,t,r,b])
  }
})
