import test from 'node:test'
import assert from 'node:assert/strict'
import {solveCurve,curveSample} from '../desktop/curve.js'
import {inspectContacts} from '../desktop/audit.js'

const free={id:'geckolib_model'}
const sphere={mode:'sphere',name:'ball',radius:16,origin:[3,6,-9]}

test('sphere: shrinking courses, single polar cap and no parallel conflicts',()=>{
  const {cubes,report}=solveCurve(sphere,free)
  const {sectors,radialError}=report.metrics
  assert.equal(cubes.length,1+sectors.reduce((a,b)=>a+b))
  assert.ok(cubes.length<=128 && radialError<0.13)
  assert.ok(sectors[0]>sectors.at(-1))
  assert.deepEqual(cubes.at(-1).rotation,[0,0,0])
  assert.ok(cubes.slice(0,-1).every(c=>c.rotation[0]>0 && Math.abs(c.rotation[1])<=180))
  assert.deepEqual(report.blockers,[])
  const faces=Object.fromEntries(['north','south','east','west','up','down'].map(k=>[k,{texture:false}]))
  const contacts=inspectContacts(cubes.map(c=>({...c,type:'cube',faces})))
  assert.equal(contacts.near+contacts.coplanar,0)
})

test('sphere: independent inverse-rotation ray coverage, including poles and equator',()=>{
  for(const [radius,maxCubes] of [[1,11],[4.5,32],[8,64],[16,128]]) {
    const spec={...sphere,radius,maxCubes}
    const {cubes,report}=solveCurve(spec,free)
    const {innerRadius,outerRadius}=report.metrics
    const points=curveSample(spec)
    assert.equal(points.length,cubes.length*2)
    assert.ok(cubes.length<=maxCubes)
    const limits=cubes.map((c,i)=>{
      const [a,b]=c.rotation.map(x=>x*Math.PI/180)
      const [w,h,d]=c.to.map((x,k)=>x-spec.origin[k])
      assert.ok(Math.hypot(w,h,d)<=outerRadius+1e-8)
      const distance=([x,y,z])=>{
        const u=x*Math.cos(b)-z*Math.sin(b),v=x*Math.sin(b)+z*Math.cos(b)
        return Math.min(w/Math.abs(u),h/Math.abs(y*Math.cos(a)+v*Math.sin(a)),d/Math.abs(v*Math.cos(a)-y*Math.sin(a)))
      }
      for(const p of points.slice(2*i,2*i+2)) {
        const normal=p.map((x,k)=>(x-spec.origin[k])/radius)
        assert.ok(Math.abs(Math.hypot(...normal)-1)<1e-9)
        assert.ok(Math.abs(distance(normal)-h)<1e-8)
      }
      return distance
    })
    for(let i=-50;i<=50;i++) for(let j=0;j<120;j++) {
      const lat=i*Math.PI/100,yaw=j*Math.PI/60
      const ray=[Math.cos(lat)*Math.sin(yaw),Math.sin(lat),Math.cos(lat)*Math.cos(yaw)]
      assert.ok(limits.some(f=>f(ray)>=innerRadius-1e-8))
    }
  }
})

test('sphere: cannot bypass rotation, precision or budget constraints',()=>{
  for(const fmt of [{id:'java_block'},{rotate_cubes:false},{rotation_limit:true}])
    assert.throws(()=>solveCurve(sphere,fmt),/多轴自由旋转.*axisOnly 为 false 或省略/)
  for(const fields of [{radius:0},{origin:[2,3]},{depth:1},{sides:26},{axisOnly:true},{maxCubes:10}])
    assert.throws(()=>solveCurve({...sphere,...fields},free))
  assert.throws(()=>solveCurve({...sphere,maxCubes:10},free),/sphere 的 maxCubes 需为 11–128，当前为 10/)
  const reason=solveCurve({...sphere,tolerance:0.01},free).report.blockers.join()
  assert.match(reason,/半径偏差上界.*tolerance=0\.01.*减小 radius/)
  assert.doesNotMatch(reason,/增大 maxCubes/)
})
