import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog} from '../desktop/native.js'

test('任务检索按驱动和已有资源区分专用操作，首选可直接查帮助',()=>{
  const tasks={
    '新建一条渐细的尾巴':'strand','让现有尾巴做波浪摆动':'generate',
    '链条甩动后回拉':'pendulum','甩动铁链，要求命中目标':'rig',
    '已有 IK，分段跟随目标':'contact','接触段':'contact','四足走路':'gait',
    '落脚滑移':'motion_audit','齿轮反向传动':'constraint',
    '做一个空心圆环':'curve','沿路径排一圈铆钉':'pattern','修改阵列':'feature',
    '开孔并倒角':'csg','坐标转换':'spatial','用参考图校准':'reference',
    '灰模上色':'surface','已有贴图上补色':'paint_face','重排 UV':'uv',
    '复用动作':'library','分层变速':'compose','增量查询':'context',
    '整批撤销':'transaction','校验准星遮挡':'first_person','校验肩轴':'third_person',
    'Swinging chain':'pendulum','existing tail':'generate','mirror copy':'pattern',
  }
  for(const [search,expected] of Object.entries(tasks)){
    const {data,text}=catalog({search})
    assert.equal(data.names[0],expected,search)
    assert.equal(new Set(data.names).size,data.names.length)
    assert.equal(text.split('\n')[0],data.names.join(' '))
    assert.ok(catalog({name:expected}).text.length>0)
    for(const tip of data.tips??[]) assert.ok(data.names.includes(tip.name)&&text.includes(tip.hint))
  }
})

test('目录保留原始名称和帮助查找，不改变资源/提示或自动执行操作',()=>{
  const {data,text}=catalog({search:'握住移动的把手'})
  assert.deepEqual(data.names.slice(0,2),['rig','contact'])
  assert.match(text,/已有 IK/)
  assert.ok(catalog({search:'足底滑移和重力链叠加，已有尾巴摆动和反向传动'}).data.tips.length<=4)
  for(const kind of ['prompt','resource']) assert.deepEqual(catalog({kind,search:'链条甩动'}).data.names,[])
  for(const search of ['', 'pendulum','mesh','unknown_operation_123']) assert.equal(catalog({search}).data.tips,undefined)
  assert.ok(!catalog({search:'普通箱子'}).data.names.includes('strand'))
  assert.throws(()=>catalog({name:'流星锤'}),/未知操作/)
})
