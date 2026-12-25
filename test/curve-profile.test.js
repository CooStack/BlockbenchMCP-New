import test from 'node:test'
import assert from 'node:assert/strict'
import {solveCurve,curveSample} from '../desktop/curve.js'
import {curve} from '../desktop/model.js'
import {inspectContacts} from '../desktop/audit.js'
import {catalog} from '../desktop/native.js'
import {Euler,Vector3} from 'three'
import clipping from 'polygon-clipping'

const tip={name:'tip',mode:'profile',outline:[[0,0],[8,0],[10,2],[8,4],[0,4]]}
const solve=(options={},id='java_block')=>solveCurve({...tip,...options},{id})
const faces=Object.fromEntries(['north','south','east','west','up','down'].map(k=>[k,{texture:false}]))
function verify({cubes,report}) {
  assert.deepEqual(report.blockers,[])
  assert.ok(report.samples>cubes.length && cubes.length<=report.maxCubes)
  assert.equal(report.metrics.holes,0)
  assert.equal(report.metrics.islands,1)
  assert.ok(report.metrics.notch<=report.tolerance && report.metrics.outside<=report.tolerance)
  assert.ok(cubes.every(c=>c.from.every((v,i)=>v<c.to[i])))
  if(report.rotation==='java') assert.ok(cubes.every(c=>c.rotation.filter(Boolean).length<=1 && c.rotation.every(v=>[0,22.5,45].includes(Math.abs(v)))))
  assert.equal(inspectContacts(cubes.map(c=>({...c,type:'cube',faces}))).coplanar,0)
}

test('刀尖通过一只旋转方盒内嵌，三个平面和反向绕序均保留外轮廓',()=>{
  for(const plane of ['xy','xz','yz']) for(const id of ['java_block','geckolib_model']) {
    const result=solve({plane,offset:3,outline:tip.outline.slice().reverse()},id)
    verify(result)
    assert.equal(result.cubes.length,2)
    assert.ok(result.report.metrics.missingArea+result.report.metrics.extraArea<1e-6)
    const [u,v]=[...plane].map(s=>'xyz'.indexOf(s)),k=3-u-v
    const c=result.cubes.find(c=>c.rotation[k])
    assert.ok(c.to[k]-c.from[k]<1)
    const corners=[]
    for(const p of [c.from,c.to]) for(const q of [c.from,c.to]) {
      const vec=new Vector3(...c.origin)
      const point=vec.clone().setComponent(u,p[u]).setComponent(v,q[v])
      corners.push(point.sub(vec).applyEuler(new Euler(...c.rotation.map(x=>x*Math.PI/180),'ZYX')).add(vec))
    }
    const target=new Vector3(3,3,3).setComponent(u,10).setComponent(v,2)
    assert.ok(corners.some(p=>p.distanceTo(target)<1e-6))
  }
})

test('直边回退单盒，凹形、独立三角形、轴对齐阶梯保持正尺寸',()=>{
  const box=solve({outline:[[0,0],[5,0],[8,0],[8,2],[0,2]]})
  verify(box)
  assert.equal(box.cubes.length,1)
  verify(solve({outline:[[0,0],[0,2],[4,2],[4,6],[6,6],[6,0]]}))
  verify(solve({outline:[[0,0],[10,0],[5,5]]}))
  const steps=solve({axisOnly:true})
  verify(steps)
  assert.ok(steps.cubes.every(c=>c.rotation.every(v=>!v)))
  assert.equal(solve({maxCubes:1}).report.blockers.length,1)
})

const blade={mode:'profile',name:'blade',interpolation:'bezier',upper:[[0,11],[12,11],[20,11],[26,14]],lower:[[0,8],[15,8],[23,9],[26,14]],tolerance:0.35,maxCubes:20}

// Reconstruct the silhouette from the output, independently of fit metrics.
function silhouette(cubes) {
  const polygons=cubes.map(({origin,rotation,from,to})=>{
    const center=new Vector3(...origin),angles=new Euler(...rotation.map(v=>v*Math.PI/180),'ZYX')
    return [[[from,from],[from,to],[to,to],[to,from]].map(([x,y])=>{
      const p=new Vector3(x[0],y[1],0).sub(center).applyEuler(angles).add(center)
      return [p.x,p.y]
    })]
  })
  const union=clipping.union(...polygons)
  assert.equal(union.length,1)
  return union[0][0]
}

const disc={mode:'disc',name:'dial',radius:8,sides:26,depth:2,center:[0,8]}

test('圆盘按外轮廓边数构造，独立重建投影并核对等边、圆心、弦高与面积',()=>{
  for(const sides of [4,8,16,26,52]) {
    const spec={...disc,sides,maxCubes:26,tolerance:0.3,phase:sides===26?17:0}
    const result=solveCurve(spec,{id:sides===26 || sides===52?'geckolib_model':'java_block'})
    verify(result)
    const {cubes,report}=result
    assert.equal(cubes.length,sides===4?1:sides/2)
    assert.equal(inspectContacts(cubes.map(c=>({...c,type:'cube',faces}))).near,0)
    const ring=silhouette(cubes)
    const polygon=curveSample(spec)
    assert.equal(polygon.length,sides)
    const length=16*Math.sin(Math.PI/sides)
    let area=0,count=0
    for(let i=1;i<ring.length;i++) {
      const [x,y]=ring[i-1],[u,v]=ring[i],edge=Math.hypot(x-u,y-v)
      area+=(x*v-y*u)/2
      if(edge<1e-5) continue
      count++
      assert.ok(Math.abs(edge-length)<1e-5)
      assert.ok(polygon.some(([a,b])=>Math.hypot(x-a,y-b)<1e-5))
      const radius=Math.hypot((x+u)/2,(y+v)/2-8)
      assert.ok(Math.abs(8-radius-report.metrics.radialError)<1e-5)
    }
    assert.equal(count,sides)
    assert.ok(Math.abs(area-sides*32*Math.sin(2*Math.PI/sides))<1e-5)
  }
})

test('圆盘保留平面和偏移，校验旋转角、盒数、厚度与边数',()=>{
  const solve=patch=>solveCurve({...disc,...patch},{id:'geckolib_model'})
  for(const [plane,k] of [['xy',2],['xz',1],['yz',0]]) {
    const result=solve({plane,offset:-3,center:[1.25,6.5]})
    verify(result)
    for(const c of result.cubes) {
      assert.equal(c.origin[k],-3)
      assert.ok(c.rotation.every((r,i)=>i===k || !r))
      assert.deepEqual(c.origin.filter((_,j)=>j!==k).map(x=>Math.round(x*100)),[125,650])
    }
  }
  assert.throws(()=>solveCurve(disc,{id:'java_block'}),/旋转限制.*sides 可选 4、8、16，phase 为 22\.5° 的倍数/)
  assert.throws(()=>solve({axisOnly:true}),/旋转限制.*sides=4，phase 为 90° 的倍数/)
  assert.throws(()=>solve({maxCubes:12}),/sides=26.*maxCubes ≥ 13，当前为 12/)
  assert.throws(()=>solve({depth:0.2}),/厚度不足.*depth=0\.2.*0\.26401/)
  assert.deepEqual(solve({depth:0.26401}).report.blockers,[])
  assert.throws(()=>solve({sides:25}),/偶数/)
  assert.throws(()=>solve({radius:0}),/curve\.radius.*\[0\.0001,65536\]/)
  assert.match(solve({tolerance:0.1}).report.blockers.join(),/单面厚度让层 0\.132.*tolerance=0\.1.*减小 sides/)
})

test('双曲线共用尖端，原版角度受限，Gecko 保留任意角，回执可复现',()=>{
  for(const id of ['java_block','geckolib_model']) {
    const result=solveCurve(blade,{id})
    verify(result)
    assert.equal(result.report.metrics.method,'rails')
    assert.ok(result.report.metrics.corners<=12)
    const outline=silhouette(result.cubes)
    for(let i=1;i<outline.length;i++) {
      const [x,y]=outline[i-1],[u,v]=outline[i]
      if(Math.min(x,u)>0.35 && Math.max(x,u)<25.65) assert.ok((u-x)*(v-y)>=-1e-6,'刃口出现反向短边')
    }
    assert.ok(result.cubes.every(c=>c.from.every((v,i)=>c.to[i]-v>0.25)))
    assert.equal(inspectContacts(result.cubes.map(c=>({...c,type:'cube',faces}))).near,0)
    assert.deepEqual(result,solveCurve(blade,{id}))
    if(id==='geckolib_model') assert.ok(result.cubes.some(c=>c.rotation[2]%22.5))
  }
})

test('轮廓竖放、镜像和换平面后保持少折点；预算不足时回退 bands',()=>{
  for(const map of [([x,y])=>[y,x],([x,y])=>[26-x,y],([x,y])=>[x,20-y]]) {
    const result=solveCurve({...blade,plane:'yz',upper:blade.upper.map(map),lower:blade.lower.map(map)},{id:'java_block'})
    verify(result)
    assert.ok(result.report.metrics.corners<=12)
  }
  const limited=solveCurve({...blade,maxCubes:9},{id:'java_block'})
  verify(limited)
  assert.equal(limited.report.metrics.method,'bands')
})

test('旋转受限时重新拟合平面路径，拒绝需多轴旋转的空间路径',()=>{
  const path={name:'bend',mode:'path',points:[[0,0,0],[5,0,0],[10,3,0]],interpolation:'bezier',width:1.5,depth:0.7,maxCubes:20,tolerance:0.35}
  verify(solveCurve(path,{id:'java_block'}))
  assert.throws(()=>solveCurve({...path,points:[[0,0,0],[1,2,3]]},{id:'java_block'}),/多轴/)
  assert.match(solve({offset:40}).report.blockers.join(),/Java/)
  assert.equal(solveCurve(tip,{rotate_cubes:false}).report.rotation,'none')
})

test('目录按形状发现拟合，排除动画、普通直盒和资源查询',()=>{
  const discover=search=>catalog({search}).text.split(' ').includes('curve')
  for(const term of ['球体','弧形刀刃','沿着弯曲的管道渐缩','圆弧提手','电缆缠绕立柱','贝塞尔',' SPHERE ','Tapered path'])
    assert.ok(discover(term),term)
  for(const term of ['动画曲线','直角支架','普通箱子','贴图','animation curve','sphereMap'])
    assert.ok(!discover(term),term)
  const empty=catalog({kind:'resource',search:'球体'})
  assert.deepEqual(empty.data.names,[])
  assert.match(empty.text,/未找到.*省略 search/)
  assert.throws(()=>catalog({name:'弧形刀刃'}),/未知操作/)
  const help=catalog({name:'curve'}).text
  assert.match(help,/fit（默认）和 sample 只读，page 从 0 起，每页 8 盒或 32 个参考点/)
  assert.match(help,/op:"create" 配最新 revision.*去掉 op\/page.*bb_edit\.curves.*bb_create\.plan\.curves/)
  const examples=[...help.matchAll(/例 (\{"op":"fit"[^\n]+?\})。/g)].map(m=>JSON.parse(m[1]))
  assert.deepEqual(examples.map(e=>e.mode),['profile','disc','sphere','path','helix'])
  for(const {op,...spec} of examples) assert.deepEqual(solveCurve(spec,{id:'geckolib_model'}).report.blockers,[],spec.mode)
})

test('注册查询、只读采样分页、模式参数与退化轮廓验证',()=>{
  assert.match(catalog({search:'曲线'}).text,/curve/)
  assert.match(catalog({name:'curve'}).text,/helix/)
  const spec={op:'sample',mode:'helix',start:[0,0,0],end:[0,8,0],turns:1,radius:2}
  const first=curve(spec).data,second=curve({...spec,page:1}).data
  assert.deepEqual(first.points[0],[2,0,0])
  assert.notDeepEqual(first.points[0],second.points[0])
  assert.throws(()=>curve({...spec,page:100}),/page 超出范围 0–4/)
  for(const patch of [{outline:[[0,0],[1,1],[0,1],[1,0]]},{outline:[[0,0],[1,0],[2,0]]},{outline:[[0,0],[0,0]]},{depth:0},{offset:NaN},{upper:[[0,0],[1,0]]},{points:[[0,0,0],[1,1,1]]},{mode:'mesh'},{maxCubes:129}]) assert.throws(()=>solve(patch))
  assert.equal(curveSample(tip).length,5)
})

test('曲线参数错误区分模式、类型、取值和采样位置',()=>{
  assert.throws(()=>solve({maxCubes:129}),/curve\.maxCubes.*\[1,128\].*整数/)
  assert.throws(()=>solve({plane:'yx'}),/curve\.plane.*xy、xz、yz/)
  assert.throws(()=>solve({axisOnly:1}),/curve\.axisOnly.*true 或 false/)
  assert.throws(()=>solve({name:' '}),/curve\.name.*非空字符串.*128/)
  assert.throws(()=>solve({outline:[[0,0],[1]]}),/curve\.outline.*2–64.*2 维点.*\[-65536,65536\]/)
  assert.throws(()=>solve({radius:1}),/mode:"profile" 不接受参数 radius/)
  assert.throws(()=>solve({outline:[[0,0],[1,1],[0,1],[1,0]]}),/自交.*\[0,0\]→\[1,1\].*\[0,1\]→\[1,0\]/)
  const coil={name:'coil',mode:'helix',start:[0,0,0],end:[0,10,0],turns:-2.5,width:1,radius:2,maxCubes:6}
  assert.match(solveCurve(coil,{id:'geckolib_model'}).report.blockers.join(),/turns=-2\.5 需 maxCubes ≥ 8/)
})
