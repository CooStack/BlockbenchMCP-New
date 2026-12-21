import test from 'node:test'
import assert from 'node:assert/strict'
import {call,catalog} from '../desktop/native.js'
import fs from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
test('独立模块重载能恢复同一身份的预设',async()=>{
  const root=fs.mkdtempSync(join(tmpdir(),'bb-new-views-'))
  globalThis.Project={uuid:'demo'}
  const before=await import('../desktop/native.js?before')
  before.profileStore(fs,root)
  await before.call({name:'camera',args:{id:'left',direction:[-1,0,0]}},'a')
  const after=await import('../desktop/native.js?after')
  after.profileStore(fs,root)
  assert.match((await after.call({name:'camera'},'a')).text,/left/)
  assert.equal((await after.call({name:'camera'},'b')).text,'[]')
})
test('混合指令报告失败位置，后续步骤不执行',async()=>{
  assert.match(catalog({name:'batch'}).text,/每步.*180 个字符.*图片和完整结果需单独调用.*预览.*preview:false/)
  globalThis.Project={uuid:'batch',elements:[]}
  const result=await call({name:'batch',args:{steps:[{name:'brush',args:{name:'one',values:{size:1}}},{name:'camera',args:{id:'1'}},{name:'brush',args:{name:'two',values:{size:2}}}]}},'owner')
  assert.equal(result.error,true)
  assert.match(result.text,/第 2 步 camera.*id.*英文字母开头.*前 1 步已完成/)
  assert.deepEqual(JSON.parse((await call({name:'brush'},'owner')).text),[['one',{size:1}]])
})
test('批次预检区分步骤名、嵌套和共享授权，失败前不写入',async()=>{
  globalThis.Project={uuid:'preflight',elements:[]}
  const batch=name=>call({name:'batch',args:{steps:[{name:'brush',args:{name:'one',values:{size:1}}},{name}]}},'owner')
  await assert.rejects(batch('unknown'),/steps\[1\]\.name.*bb_catalog/)
  await assert.rejects(batch('batch'),/steps\[1\]\.name.*嵌套 batch/)
  await assert.rejects(batch('window'),/steps\[1\] window.*shared:true/)
  assert.equal((await call({name:'brush'},'owner')).text,'[]')
})
test('相机预设说明与默认值一致，方向和尺寸分别报错且不覆盖旧值',async()=>{
  globalThis.Project={uuid:'camera'}
  const save=async args=>JSON.parse((await call({name:'camera',args:{id:'top',...args}},'artist')).text)
  assert.match(catalog({name:'camera'}).text,/direction:\[1,0\.5,-1\].*384.*128–1024.*times.*1–64/)
  assert.deepEqual(await save(),{direction:[1,0.5,-1],width:384,height:384})
  await save({width:128,height:1024})
  await assert.rejects(save({direction:[0,0,0]}),/direction.*非零向量.*\[x,y,z\]/)
  await assert.rejects(save({width:127}),/width.*128–1024.*整数/)
  await assert.rejects(save({height:1024.5}),/height.*128–1024.*整数/)
  assert.deepEqual(await save(),{direction:[1,0.5,-1],width:128,height:1024})
})
test('网格更新区分顶点键和面键，提示从对应字典取键',async()=>{
  globalThis.Mesh={all:[{name:'plane',vertices:{},faces:{}}]}
  globalThis.Undo={initEdit(){}}
  const update=args=>call({name:'mesh_data',args:{id:'plane',...args}})
  await assert.rejects(update({vertices:{v1:[0,0,0]}}),/未知顶点键 v1.*仅传 id.*vertices/)
  await assert.rejects(update({uv:{f2:{}}}),/uv.*未知面键 f2.*仅传 id.*faces/)
})
test('预设以设备会话及工程分开',async()=>{
  globalThis.Project={uuid:'a'}
  const cameras=async owner=>JSON.parse((await call({name:'camera'},owner)).text)
  await call({name:'camera',args:{id:'top',direction:[0,1,0]}},'artist')
  assert.deepEqual(await cameras('guest'),[])
  assert.equal((await cameras('artist')).length,1)
  globalThis.Project.uuid='b'
  assert.deepEqual(await cameras('artist'),[])
})
