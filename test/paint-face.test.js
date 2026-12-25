import test from 'node:test'
import assert from 'node:assert/strict'
import {registerPaintFace} from '../desktop/paint-face.js'

const color = '#123456'
const pixel = {rect:[0,0,1,1],color}
function mockTexture(uuid) {
  const writes = []
  return {
    uuid, name:uuid, internal:true, canvas:{width:16,height:16}, writes, updates:0,
    updateChangesAfterEdit() {this.updates++},
    ctx:{
      depth:0, save(){this.depth++}, restore(){this.depth--}, resetTransform(){},
      clearRect(...rect){writes.push(['clear',...rect])},
      fillRect(...rect){writes.push([this.fillStyle,...rect])}
    }
  }
}

function fixture(uv=[2,3,6,5]) {
  const texture = mockTexture('tex')
  const tile = {uv,texture:'tex'}
  const head = {name:'head',uuid:'id1',faces:{north:tile}}
  Object.assign(globalThis,{
    Cube:{all:[head]}, Texture:{all:[texture]}, Mesh:{all:[]},
    Format:{}, Project:{texture_width:16,texture_height:16}
  })
  const edits = []
  let run
  registerPaintFace({
    add(name,help,fn){
      assert.equal(name,'paint_face')
      assert.match(help,/例：.*"op":"plan"/)
      run=fn
    },
    find(list,id){return list.find(c => c.name === id || c.uuid === id)},
    change(aspects,label,fn,revert){
      assert.equal(revert,true)
      edits.push(aspects)
      return fn()
    }, info:data=>data
  })
  const item = {cube:'head',face:'north',strokes:[pixel]}
  const paint = (options={}) => run({...item,...options})
  return {texture, tile, head, edits, item, run, paint}
}

test('默认只读试算，矩形按像素裁剪；整批越界不会提交空撤销',()=>{
  const {paint,edits,texture} = fixture()
  const report = paint({strokes:[{color,rect:[-1,1,3,7]}]})
  assert.equal(report.op,'plan')
  assert.equal(report.canApply,true)
  assert.equal(report.clipped,1)
  assert.deepEqual(report.targets[0].bounds,[2,4,4,5])
  assert.deepEqual(report.targets[0].size,[4,2])
  const off = {strokes:[{color,rect:[4,0,1,1]}]}
  assert.equal(paint(off).canApply,false)
  assert.throws(()=>paint({...off,op:'apply'}),/全部笔触在面外/)
  assert.deepEqual(texture.writes,[])
  assert.deepEqual(edits,[])
})

test('非方 UV 岛在所有直角旋转、水平和垂直翻转组合下逐像素一一映射',()=>{
  const {tile,paint,texture} = fixture()
  const expected = [
    ['0123','4567'], ['40','51','62','73'], ['7654','3210'], ['37','26','15','04']
  ]
  for (const [n,rows] of expected.entries()) for (const flipX of [true,false]) for (const flipY of [true,false]) {
    tile.rotation=n*90
    tile.uv=[flipX?6:2,flipY?5:3,flipX?2:6,flipY?3:5]
    const strokes=rows.flatMap((row,y)=>Array.from(row,(_,x)=>({color,rect:[x,y,1,1]})))
    const report=paint({op:'apply',strokes})
    assert.deepEqual(report.targets[0].size,[rows[0].length,rows.length])
    assert.deepEqual(texture.writes.splice(0),Array.from(rows.join(''),v=>{
      const x=v%4, y=Math.floor(v/4)
      return [color, (flipX?5-x:2+x), (flipY?4-y:3+y),1,1]
    }))
  }
})

test('项目与独立贴图 UV 按两轴密度换算，分数边界按像素中心量化',()=>{
  const {paint,tile,texture} = fixture([1.1,2,2.9,3])
  Project.texture_width=8
  assert.deepEqual(paint().targets[0].size,[4,1])
  Format.per_texture_uv_size=true
  texture.uv_width=16;texture.uv_height=4
  tile.rotation=90
  const result=paint({op:'apply',space:'face_pixel'})
  assert.deepEqual(result.targets[0].size,[4,2])
  assert.deepEqual(texture.writes,[[color,1,11,1,1]])
  tile.uv=[0,0,0.4,1]
  assert.throws(()=>paint(),/像素中心/)
})

test('多面条带跨贴图连线、重复填色和多盒擦除共用一次撤销',()=>{
  const {run,head,texture,edits}=fixture()
  const trim=mockTexture('trim')
  Texture.all.push(trim)
  head.faces.west={uv:[8,4,10,8],rotation:270,getTexture:()=>trim}
  Cube.all.push({name:'hat',uuid:'id2',faces:{up:{uv:[7,7,9,9],texture:'tex'}}})
  const common={cube:'id1',faces:['north','west']}
  const result=run({op:'apply',items:[
    {...common,strokes:[{fill:true,color:'#eeeeee88'}]},
    {...common,layout:'strip',strokes:[{points:[[3,1],[5,1]],color}]},
    {cube:'hat',face:'up',strokes:[{points:[[1,1]],size:3,erase:true}]}
  ]})
  assert.deepEqual(result.targets.map(t=>t.offset),[0,0,0,4,0])
  assert.deepEqual(texture.writes,[['clear',2,3,4,2],['#eeeeee88',2,3,4,2],[color,5,4,1,1],['clear',7,7,2,2]])
  assert.deepEqual(trim.writes,[['clear',8,4,2,4],['#eeeeee88',8,4,2,4],[color,8,4,1,1],[color,8,5,1,1]])
  assert.deepEqual(edits,[{textures:[texture,trim],bitmap:true}])
  assert.equal(texture.updates,1); assert.equal(trim.updates,1)
  assert.equal(texture.ctx.depth,0); assert.equal(trim.ctx.depth,0)
})

test('共享检测只看落笔像素，计入其他面、其他盒、网格，排除禁用面和不同位图',()=>{
  const {paint,edits,head,texture}=fixture()
  Texture.all.push(mockTexture('other'))
  head.faces.south={uv:[4,4,3,3],texture:'tex'}
  head.faces.up={uv:[0,0,8,8],texture:null,getTexture:()=>texture}
  head.faces.west={uv:[0,0,8,8],texture:'other'}
  Cube.all.push({name:'hat',uuid:'id2',faces:{down:{uv:[3,3,4,4],texture:'tex'}}})
  Mesh.all.push({name:'belt',uuid:'id3',faces:{a:{uv:{p:[3,3],q:[4,3],r:[4,4]},texture:'tex'}}})
  const strokes=[pixel,{color,rect:[2,0,1,1]}]
  assert.equal(paint({strokes}).sharedCount,0)
  const report=paint({strokes:[{fill:true,color}]})
  assert.equal(report.canApply,false)
  assert.deepEqual(report.shared,['head.south (id1)','hat.down (id2)','belt.a (id3)'])
  assert.throws(()=>paint({op:'apply',strokes:[{fill:true,color}]}),/共享 UV/)
  assert.equal(edits.length,0)
  paint({op:'apply',strokes:[{fill:true,color}],allowShared:true})
  assert.deepEqual(texture.writes,[[color,2,3,4,2]])
})

test('整批先验证再写入，拒绝未知参数、非法画笔、锁定和不支持的贴图',()=>{
  const {paint,run,item,texture,head,tile,edits}=fixture()
  for(const [bad,error] of [
    [{op:'draw'},/op/],[{allowShared:'true'},/布尔值/],[{face:'top'},/方向/],
    [{preview:false},/未知字段/],[{faces:['north']},/face/],[{layout:'xyz'},/layout/],
    [{strokes:[{...pixel,color:'red'}]},/color/],[{strokes:[{...pixel,erase:true}]},/color/],
    [{strokes:[{color,rect:[0,0,1.1,2]}]},/整数/],[{strokes:[{color,points:[]}]},/整数点/],
    [{strokes:[{color,points:[[0,0],[99999,0]]}]},/65536/]
  ]) assert.throws(()=>paint({op:'apply',...bad}),error)
  assert.throws(()=>run({op:'apply',items:[item,{...item,strokes:[{color,fill:false}]}]}),/fill/)
  for (const [obj,key,bad,error] of [
    [head,'locked',true,/锁定/],[texture,'layers_enabled',true,/静态/],[texture,'internal',false,/内嵌/],
    [texture,'locked',true,/锁定/],[texture,'frameCount',2,/静态/],[tile,'texture',null,/未绑定/],
    [tile,'uv',[-1,0,1,1],/超出/],[tile,'rotation',45,/旋转/]
  ]) {
    const old = obj[key]; obj[key]=bad
    assert.throws(()=>paint({op:'apply'}),error)
    obj[key]=old
  }
  assert.deepEqual(edits,[]);assert.deepEqual(texture.writes,[])
})
