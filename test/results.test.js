import test from 'node:test'
import assert from 'node:assert/strict'
import {call} from '../desktop/native.js'
import {info,nativeResult,shorten} from '../desktop/results.js'

test('树按真实父 UUID 排列；同名、孤立节点、换行和原始顺序可辨认',async()=>{
  const root={name:'head',uuid:'g1'},child={name:'head',uuid:'g2',parent:root}
  globalThis.Group={all:[child,root]}
  globalThis.Outliner={elements:[{uuid:'c1',name:'eye\nleft',parent:child},{uuid:'c2',name:'0',parent:{uuid:'missing'}}]}
  const query={kind:'resource',name:'tree'}
  const {text,data}=await call(query)
  assert.match(text,/\nhead g1\n  head g2\n    "eye\\nleft" c1\n"0" c2 parent=missing/)
  const raw=await call({...query,raw:true})
  assert.deepEqual(JSON.parse(raw.text),JSON.parse(JSON.stringify(data)))
  root.parent=child
  assert.match((await call(query)).text,/^uuid\tname\tparent\ng2\thead\tg1/)
})

test('同构数据提取共有字段，异构约束保留 0、null、负数和缺项',()=>{
  const rules=Array.from({length:16},(_,i)=>({id:`rule-${i}`,type:'copy_rotation',axes:'z',source:'motor',bone:`gear-${i}`,ratio:-0.5,offset:[0,0,0]}))
  const result=nativeResult('constraint',info(rules))
  assert.match(result.text,/共用 type=copy_rotation axes=z ratio=-0.5 offset=\[0,0,0\]/)
  assert.match(result.text,/id\tsource\tbone\nrule-0\tmotor\tgear-0/)
  assert.ok(result.text.length < JSON.stringify(rules).length/2)
  assert.deepEqual(result.data,rules)
  const mixed=nativeResult('constraint',info([{...rules[0],ratio:0},{id:'end',type:'limit_rotation',axes:'z',bone:'gear-0',min:[null,null,-21.123456789]}]))
  assert.match(mixed.text,/motor\tgear-0\t0\t\[0,0,0\]\t—/)
  assert.match(mixed.text,/\[null,null,-21.123456789\]/)
  assert.equal(nativeResult('constraint',info([])).text,'无记录')
})

test('IK 引用与位置、控件分页 token、表格分隔符均可复用',()=>{
  const controls=[['null_object','leg','c',null,[1,2,3],[1,2,3],{target:'t',source:'s',pole:'p',lock_ik_target_rotation:false}]]
  const result=nativeResult('rig',info(controls))
  assert.match(result.text,/position=origin/)
  assert.match(result.text,/target\tsource\tpole\tlock_ik_target_rotation/)
  assert.match(result.text,/\tt\ts\tp\tfalse$/)
  const page={token:'abc-01',total:4,next:1,items:[[0,'button','','测试\t控件',45,20,8,9,false]]}
  const {text}=nativeResult('scan',info(page))
  assert.match(text,/token=abc-01 total=4 · 下一页 offset=1\nindex\ttag/)
  assert.match(text,/0\tbutton\t""\t"测试\\t控件"\t45/)
})

test('限制按整行截断、标注恢复途径，不误解源码、文本和图片',()=>{
  const data=Array.from({length:200},(_,i)=>[`name-${i}`,`uuid-${i}`,128,256])
  const result=nativeResult('textures',info(data))
  assert.ok(result.truncated)
  assert.match(result.text,/256…（已截断.*raw:true/)
  assert.equal(result.data,undefined)
  assert.deepEqual(JSON.parse(nativeResult('textures',info(data),true).text),data)
  assert.equal(shorten('123😀',4,'省略'),'123…（省略）')
  const code={text:'{"a":12}\n'.repeat(500),code:true,image:'base64'}
  assert.deepEqual(nativeResult('third_person',{...code}),code)
  assert.equal(nativeResult('codec',{text:'{"a":12}'}).text,'{"a":12}')
  assert.equal(nativeResult('camera',info(false)).data,false)
})

test('批处理失败保留前序信息、步骤截断和停止位置',async()=>{
  globalThis.Project={elements:[]}
  const args={steps:[{name:'brush',args:{name:'long',values:{color:'a'.repeat(200)}}},{name:'camera',args:{id:'1'}}]}
  const result=await call({name:'batch',args},'batch-test')
  assert.equal(result.partial,true)
  assert.equal(result.truncated,true)
  assert.deepEqual(result.data,{completed:1,total:2,failedStep:2})
  assert.match(result.text,/第 2 步 camera.*\n1\. brush color=.*步骤摘要/)
})
