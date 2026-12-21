import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,writeFileSync,readFileSync,copyFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {particlePack,loadSet,image} from '../core/assets.js'
import {call} from '../desktop/native.js'
test('导出资源包并读回自定义 PNG，拒绝覆盖与路径越界',async()=>{
  const root=mkdtempSync(join(tmpdir(),'blockbench-new-pack-'))
  const {file}=await call({name:'particle',args:{identifier:'probe:gold'}})
  copyFileSync('preview.png',join(root,'a.png'))
  const pack=particlePack(root,'gold',file,'a.png')
  assert.equal(JSON.parse(readFileSync(join(pack,'particles/gold.json'))).particle_effect.description.basic_render_parameters.texture,'textures/gold')
  assert.throws(()=>particlePack(root,'gold',file),/EEXIST/)
  const set=join(pack,'stone.texture_set.json')
  writeFileSync(set,JSON.stringify({'minecraft:texture_set':{color:'textures/gold'}}))
  assert.equal(loadSet(root,set).maps.color,readFileSync('preview.png','base64'))
  assert.throws(()=>loadSet(pack,join(root,'a.png')),/超出工作区/)
})

test('资源报错标明 PNG 文件名、实际尺寸或纹理集字段',()=>{
  const root=mkdtempSync(join(tmpdir(),'blockbench-new-assets-'))
  const header=readFileSync('preview.png').subarray(0,24)
  writeFileSync(join(root,'short.png'),header.subarray(0,8))
  assert.throws(()=>image(root,'short.png'),/PNG 文件头无效.*short\.png/)
  header.writeUInt32BE(4097,16)
  header.writeUInt32BE(64,20)
  writeFileSync(join(root,'wide.png'),header)
  assert.throws(()=>image(root,'wide.png'),/wide\.png.*4097×64.*4096×4096/)
  writeFileSync(join(root,'empty.json'),'null')
  assert.throws(()=>loadSet(root,'empty.json'),/empty\.json.*缺少 minecraft:texture_set/)
  writeFileSync(join(root,'invalid.json'),JSON.stringify({'minecraft:texture_set':{normal:true}}))
  assert.throws(()=>loadSet(root,'invalid.json'),/minecraft:texture_set\.normal.*PNG 路径/)
})
