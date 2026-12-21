/*! polygon-clipping | Copyright (c) 2018 Mike Fogel, 2016 Alexander Milevski
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
 * The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */
import clipping from 'polygon-clipping'
import { samplePath } from './curve-path.js'

// Work in the silhouette plane. Only the final rectangles become editable Cubes.
const EPS = 1e-7
const round = v => Math.round(v * 1e8) / 1e8
const mix = (a,b,t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t]
const cross = (a,b,c) => (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
const dist = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1])
const edges = ring => ring.map((a,i) => [a,ring[(i+1)%ring.length]])
const area = ring => Math.abs(edges(ring).reduce((sum,[a,b]) => sum+cross(ring[0],a,b),0))/2
const totalArea = polygons => polygons.reduce((sum,[outer,...holes]) => sum+area(outer)-holes.reduce((s,h)=>s+area(h),0),0)

function distance(p,a,b) {
  const x=b[0]-a[0], y=b[1]-a[1], d=x*x+y*y
  const t=d ? Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/d)) : 0
  return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*y)
}

function simplify(points,tolerance) {
  const result=[points[0]], stack=[[0,points.length-1]]
  while (stack.length) {
    const [a,b]=stack.pop()
    let max=tolerance, index
    for(let i=a+1;i<b;i++) {
      const d=distance(points[i],points[a],points[b])
      if(d>max) { max=d; index=i }
    }
    if(index) stack.push([index,b],[a,index])
    else result.push(points[b])
  }
  return result
}

// A planar path in a restricted format can still be represented by fitting
// the two offset rails. Do not silently flatten a spatial path or a taper in Z.
export function planarPath(spec,limits) {
  const samples=samplePath(spec)
  const normal=[2,1,0].find(i=>samples.every(p=>Math.abs(p[i]-samples[0][i])<EPS))
  if(normal===undefined || (spec.endWidth!==undefined && spec.endWidth!==spec.width && spec.depth===undefined)) return
  const [u,v]=[0,1,2].filter(i=>i!==normal)
  const points=simplify(samples.map(p=>[p[u],p[v]]),spec.tolerance/10)
  if(points.length>64 || dist(points[0],points.at(-1))<EPS) return
  const arc=[0], normals=[]
  for(let i=1;i<points.length;i++) {
    const a=points[i-1],b=points[i],len=dist(a,b)
    if(len<EPS) return
    arc.push(arc.at(-1)+len)
    normals.push([(a[1]-b[1])/len,(b[0]-a[0])/len])
  }
  const upper=[], lower=[]
  for(let i=0;i<points.length;i++) {
    const a=normals[i-1]??normals[0],b=normals[i]??normals.at(-1)
    const cosine=a[0]*b[0]+a[1]*b[1]
    if(cosine< -0.5) return
    const half=(spec.width+((spec.endWidth??spec.width)-spec.width)*arc[i]/arc.at(-1))/2
    const shift=a.map((n,k)=>(n+b[k])*half/(1+cosine))
    upper.push(points[i].map((x,k)=>x+shift[k]))
    lower.push(points[i].map((x,k)=>x-shift[k]))
  }
  const result=fitProfile({upper,lower,depth:spec.depth??spec.width,offset:samples[0][normal],plane:['yz','xz','xy'][normal],maxCubes:spec.maxCubes,tolerance:spec.tolerance},limits)
  result.warnings.unshift('旋转受限，改用双边轮廓拟合；error 按轮廓计算')
  return result
}

export function profilePoints({outline,upper,lower,interpolation='linear',tolerance}) {
  function rail(points) {
    if (!Array.isArray(points) || points.length<2 || points.length>64 ||
        !points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))) throw Error('传 outline 或同时传 upper、lower，每组 2–64 个有限二维点，双边同向排列')
    if (interpolation==='linear') return points
    const samples=samplePath({mode:'path',points:points.map(p=>[...p,0]),interpolation})
    return simplify(samples.map(p=>p.slice(0,2)),tolerance/10)
  }
  if (outline && (upper || lower)) throw Error('profile 只传 outline，或同时传 upper、lower')
  const points=outline ? rail(outline) : [...rail(upper),...rail(lower).slice().reverse()]
  const ring=points.filter((p,i)=>dist(p,points[(i+1)%points.length])>EPS).map(p=>p.map(round))
  if (ring.length<3 || ring.length>128) throw Error(`轮廓采样去重后有 ${ring.length} 个顶点，需 3–128 个；${ring.length<3?'补充不同的顶点':'减少控制点或增大 tolerance'}`)
  const segments=edges(ring)
  for(const [i,[a,b]] of segments.entries()) {
    const next=ring[(i+2)%ring.length]
    if (distance(next,a,b)<EPS || distance(a,b,next)<EPS) throw Error(`轮廓在采样点 [${b}] 折返或重叠；调整相邻点顺序`)
    for (let j=i+2;j<ring.length;j++) {
      if(i===0 && j===ring.length-1) continue
      const [c,d]=segments[j]
      if ((cross(a,b,c)*cross(a,b,d)<0 && cross(c,d,a)*cross(c,d,b)<0) ||
          Math.min(distance(a,c,d),distance(b,c,d),distance(c,a,b),distance(d,a,b))<EPS) throw Error(`轮廓自交或相切：采样边 [${a}]→[${b}] 与 [${c}]→[${d}]；调整边界点顺序`)
    }
  }
  if (area(ring)<EPS) throw Error(`轮廓面积需 ≥ ${EPS}；增大轮廓或移开共线顶点`)
  return ring
}

function angles(ring,rotation) {
  if(rotation==='none') return [0]
  if(rotation==='java') return [0,45,22.5,-22.5]
  const result=[0]
  const sorted=edges(ring).map(([a,b])=>({a,b,size:dist(a,b)})).sort((a,b)=>b.size-a.size)
  for(const {a,b} of sorted) {
    const angle=round((Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+225)%90-45)
    if(result.every(v=>Math.abs(v-angle)>0.05)) result.push(angle)
    if(result.length===12) break
  }
  return result
}

// Split at every vertex. Within a slab every crossing is affine, so its two
// endpoint heights bound the entire band, also for disjoint concave intervals.
function slabs(ring,tolerance) {
  const xs=[...new Set(ring.map(p=>round(p[0])))].sort((a,b)=>a-b)
  const sides=edges(ring).filter(([a,b])=>a[0]!==b[0])
  const bands=[]
  for(let i=1;i<xs.length;i++) {
    const start=xs[i-1],end=xs[i],mid=(start+end)/2
    if(end-start<EPS) continue
    const hits=sides.filter(([a,b])=>(a[0]>mid)!==(b[0]>mid)).map(([a,b])=>{
      const slope=(b[1]-a[1])/(b[0]-a[0])
      return x=>a[1]+(x-a[0])*slope
    }).sort((a,b)=>a(mid)-b(mid))
    if(hits.length%2) throw Error('轮廓投影与扫描线的交点数为奇数；合并相邻的过近顶点')
    const change=Math.max(0,...hits.map(f=>Math.abs(f(end)-f(start))))
    const count=Math.max(1,Math.min(Math.ceil(Math.min(change,end-start)/tolerance),Math.ceil(96/xs.length)))
    for(let k=0;k<count;k++) {
      const x=start+(end-start)*k/count, y=start+(end-start)*(k+1)/count
      const intervals=[]
      for(let j=0;j<hits.length;j+=2) {
        const low=hits[j],high=hits[j+1]
        const bound=(f,sign)=>{
          const exact=Math.max(sign*f(x),sign*f(y))
          return sign*(exact-Math.min(tolerance*0.55,Math.abs(f(x)-f(y))*0.5))
        }
        intervals.push([bound(low,1),bound(high,-1),Math.max(low(x),low(y)),Math.min(high(x),high(y))])
      }
      bands.push({x,y,intervals})
    }
  }
  return bands
}

function frame(angle) {
  const c=Math.cos(angle*Math.PI/180),s=Math.sin(angle*Math.PI/180)
  return {angle,local:([x,y])=>[round(c*x+s*y),round(c*y-s*x)],world:(x,y)=>[round(c*x-s*y),round(c*y+s*x)]}
}

// Grow rectangles inward from silhouette edges. Reuse the same box across
// several slabs, rather than writing one element per sample. Tiny allowances
// are only used at sloping edges where an inscribed box would miss the tip.
function candidates(ring,angle,tolerance) {
  const basis=frame(angle), bands=slabs(ring.map(basis.local),tolerance)
  const list=[]
  for(let start=0;start<bands.length;start++) {
    let spans=[[-Infinity,Infinity,-Infinity,Infinity]]
    const x=bands[start].x
    for(let i=start;i<bands.length && spans.length;i++) {
      const {y,intervals}=bands[i], next=[]
      for(const [a,b,c,d] of spans) for(const [l,h,lower,upper] of intervals) {
        const lo=Math.max(a,l),hi=Math.min(b,h)
        if(hi-lo<=EPS) continue
        const minimum=Math.max(c,lower),maximum=Math.min(d,upper)
        next.push([lo,hi,minimum,maximum])
        if (bands[i+1]?.intervals.some(([u,v])=>u<=lo+EPS && v>=hi-EPS)) continue
        if (start && bands[start-1].intervals.some(([u,v])=>u<=lo+EPS && v>=hi-EPS)) continue
        // Do not turn a long sliver of overlap into a needle sticking out at
        // a tip. Use part of the error allowance for a finite stepped end.
        const pad=minimum-lo+hi-maximum>EPS ? Math.max(0,Math.min(tolerance*0.8,(y-x)*0.25)-(hi-lo))/2 : 0
        list.push({basis,x,y,lo:lo-pad,hi:hi+pad,minimum,maximum,area:(y-x)*(hi-lo+2*pad)})
      }
      spans=next
    }
  }
  return list.sort((a,b)=>b.area-a.area).slice(0,600)
}

function polygon({basis,x,y,lo,hi}) {
  return [basis.world(x,lo),basis.world(y,lo),basis.world(y,hi),basis.world(x,hi)]
}

// Broad faces that overlap require different depths. For a coincident narrow
// side, shrink only that side of the later box instead of scaling every box.
function separate(rect,placed,relief) {
  const r={...rect}, levels=new Set()
  const inset=(key,sign,p)=>{
    if(Math.abs(r[key]-p[key])<relief-EPS) r[key]=p[key]+sign*relief
  }
  for(const p of placed) {
    if(p.basis.angle===r.basis.angle) {
      if(Math.min(r.hi,p.hi)-Math.max(r.lo,p.lo)>EPS) {
        inset('x',1,p)
        inset('y',-1,p)
      }
      if(Math.min(r.y,p.y)-Math.max(r.x,p.x)>EPS) {
        inset('lo',1,p)
        inset('hi',-1,p)
      }
    }
  }
  if(r.y-r.x<=EPS || r.hi-r.lo<=EPS) return
  for(const p of placed) {
    if([r,p].every((q,i)=>{
      const pts=polygon(i?r:p).map(q.basis.local)
      return [[q.x,q.y],[q.lo,q.hi]].every(([lo,hi],j)=>{
        const values=pts.map(a=>a[j])
        return Math.min(hi,Math.max(...values))-Math.max(lo,Math.min(...values))>EPS
      })
    })) levels.add(p.level)
  }
  r.connected=levels.size>0
  r.level=0
  while(levels.has(r.level)) r.level++
  return r
}

function cube(r,{depth,plane='xy',offset=0},relief) {
  const [u,v]=[...plane].map(c=>'xyz'.indexOf(c)), k=3-u-v
  const origin=[],half=[],rotation=[0,0,0]
  ;[origin[u],origin[v]]=r.basis.world((r.x+r.y)/2,(r.lo+r.hi)/2)
  origin[k]=offset
  half[u]=(r.y-r.x)/2
  half[v]=(r.hi-r.lo)/2
  half[k]=depth/2-relief*r.level
  rotation[k]=(k===1?-1:1)*r.basis.angle || 0
  return {origin,rotation,from:origin.map((x,i)=>round(x-half[i])),to:origin.map((x,i)=>round(x+half[i]))}
}

export function discPoints({center:[x,y],radius,sides,phase}) {
  return Array.from({length:sides},(_,i)=>{
    const a=phase*Math.PI/180+(2*i-1)*Math.PI/sides
    return [round(x+radius*Math.cos(a)),round(y+radius*Math.sin(a))]
  })
}

// The endpoints of an edge and its antipodal edge form an inscribed
// rectangle. It contains both edge-to-centre triangles. Together these
// triangles tile the polygon, and convexity keeps every box inside it.
export function fitDisc(spec,{rotation}) {
  const {center,radius,sides,phase,maxCubes,depth}=spec
  const count=sides===4?1:sides/2
  const a=Math.PI/sides,apothem=radius*Math.cos(a),half=radius*Math.sin(a)
  const relief=0.011, inset=(count-1)*relief
  if(maxCubes<count) throw Error(`sides=${sides} 的圆盘需 maxCubes ≥ ${count}，当前为 ${maxCubes}`)
  if(depth<=2*inset+EPS) throw Error(`圆盘厚度不足以错开端面：depth=${depth}，建议增至 ${round(2*inset+0.00001)} 或更大`)
  const cubes=Array.from({length:count},(_,i)=>{
    const angle=phase+i*360/sides,quarter=Math.round(angle/90)
    const tilt=angle-quarter*90
    if((rotation==='none' && Math.abs(tilt)>EPS) || (rotation==='java' && Math.abs(tilt-Math.round(tilt/22.5)*22.5)>EPS)) {
      throw Error(`圆盘旋转限制：${rotation==='none'?'sides=4，phase 为 90° 的倍数':'sides 可选 4、8、16，phase 为 22.5° 的倍数'}；保留当前参数需自由旋转`)
    }
    const basis=frame(rotation==='free'?tilt:Math.round(tilt/22.5)*22.5)
    const [x,y]=basis.local(center),[u,v]=quarter%2?[half,apothem]:[apothem,half]
    // Fold the depth order around the seam, so adjacent rim faces differ
    // by at most two levels even where the last strip meets the first.
    const level=Math.min(2*i,2*(count-i)-1)
    return cube({basis,x:x-u,y:x+u,lo:y-v,hi:y+v,level},spec,relief)
  })
  const metrics={method:'diameters',corners:sides,radialError:radius-apothem,gap:0,notch:0,outside:0,missingArea:0,extraArea:0,islands:1,holes:0}
  return {cubes,metrics,samples:sides,error:inset,warnings:[]}
}

function witnesses(ring,tolerance) {
  const result=[]
  const perimeter=edges(ring).reduce((sum,[a,b])=>sum+dist(a,b),0)
  for(const [a,b] of edges(ring)) {
    const n=Math.max(1,Math.ceil(dist(a,b)/Math.max(tolerance/2,perimeter/480)))
    for(let i=0;i<n;i++) result.push(mix(a,b,i/n))
  }
  return result
}

function boxDistance({x,y,lo,hi},[a,b]) {
  return Math.hypot(Math.max(x-a,a-y,0),Math.max(lo-b,b-hi,0))
}

function measure(target,placed,points,union,tolerance) {
  const missing=clipping.difference([target],union), extra=clipping.difference(union,[target])
  let gap=0, outside=0, notch=0, worst
  const boundary=edges(target)
  for(const p of points) gap=Math.max(gap,Math.min(...placed.map(r=>boxDistance(r,r.basis.local(p)))))
  // A deep narrow notch can be missed by a one-way target-to-box distance.
  // Check the actual union boundary in the opposite direction as well.
  for(const [ring] of union) for(const p of witnesses(ring,tolerance)) {
    const d=Math.min(...boundary.map(([a,b])=>distance(p,a,b)))
    let inside=false
    for(const [a,b] of boundary) if((a[1]>p[1])!==(b[1]>p[1]) && p[0]<a[0]+(p[1]-a[1])*(b[0]-a[0])/(b[1]-a[1])) inside=!inside
    if(inside) {if(d>notch) {notch=d;worst=p}}
    else outside=Math.max(outside,d)
  }
  return {gap,notch,outside,worst,missingArea:totalArea(missing),extraArea:totalArea(extra),islands:union.length,holes:union.reduce((n,p)=>n+p.slice(1).filter(h=>area(h)>EPS).length,0)}
}

// Fit the two visible boundaries independently. Each span is a supporting
// line, not a row of tiles. Consecutive lines meet at their intersection;
// parallel spans share a bevel rather than exposing two rectangular caps.
function fitRail(path,rotation,margin) {
  const step=(path.at(-1)[0]-path[0][0])/72
  const points=[path[0]]
  for(let k=1;k<path.length;k++) {
    const a=path[k-1],b=path[k],n=Math.ceil((b[0]-a[0])/step)
    for(let j=1;j<n;j++) points.push(mix(a,b,j/n))
    points.push(b)
  }
  const states=[{cost:0}], legal=[0,Math.SQRT2-1,1,Math.SQRT2+1]
  for(let j=1;j<points.length;j++) {
    const [x,y]=points[j]
    for(let i=0;i<j;i++) {
      if(!states[i]) continue
      const [u,v]=points[i],slope=(y-v)/(x-u)
      for(const m of rotation==='free'?[slope]:slope===0?[0]:legal.map(k=>Math.sign(slope)*k)) {
        let lo=Infinity,hi=-Infinity
        for(let k=i;k<=j;k++) {
          const h=points[k][1]-points[k][0]*m
          lo=Math.min(lo,h);hi=Math.max(hi,h)
        }
        const error=(hi-lo)/(2*Math.hypot(1,m))
        if(error>margin) continue
        const cost=states[i].cost+(states[i].m===m?2.3:1)+0.32*(error/margin)**2
        if(!states[j] || cost<states[j].cost) states[j]={cost,i,m,b:(lo+hi)/2}
      }
    }
  }
  const lines=[]
  for(let j=points.length-1;j>0;) {
    const line=states[j]
    if(!line) return
    lines.unshift(line);j=line.i
  }
  const spans=[]
  let start=points[0][0]
  for(const [i,line] of lines.entries()) {
    const next=lines[i+1],{m,b}=line
    if(!next) {spans.push({m,b,start,end:points.at(-1)[0]});break}
    const x=points[next.i][0],delta=next.m*x+next.b-(m*x+b)
    const joint=x+delta/(m-next.m)
    if(joint>start && joint<points[lines[i+2]?.i??points.length-1][0]) {
      spans.push({m,b,start,end:joint});start=joint
    } else {
      const bevel=m*delta<0 && next.m*delta<0 ? 0 : Math.sign(delta)*(Math.max(Math.abs(m),Math.abs(next.m))<0.4?Math.SQRT2-1:1)
      const left=x-delta/(2*(bevel-m)),right=x+delta/(2*(bevel-next.m))
      if(!(start<left && left<right && right<points[lines[i+2]?.i??points.length-1][0])) return
      spans.push({m,b,start,end:left},{m:bevel,b:b+(m-bevel)*left,start:left,end:right});start=right
    }
  }
  return spans
}

// Any simple outline monotone along its long axis can be treated as two
// rails, including reversed outlines, vertical leaves and offset paths.
function railsOf(ring) {
  const range=i=>Math.max(...ring.map(p=>p[i]))-Math.min(...ring.map(p=>p[i]))
  const swap=range(1)>range(0)
  const project=([x,y])=>swap?[y,x]:[x,y]
  const pts=ring.map(project),xs=pts.map(p=>p[0])
  const left=xs.indexOf(Math.min(...xs)),right=xs.indexOf(Math.max(...xs))
  const rails=[1,-1].map(step=>{
    const path=[pts[left]]
    for(let i=left;i!==right;) {i=(i+step+pts.length)%pts.length;path.push(pts[i])}
    if(path[0][0]===path[1][0]) path.shift()
    if(path.at(-1)[0]===path.at(-2)?.[0]) path.pop()
    return path
  })
  if(rails.some(path=>path.length<2 || path.some(([x],i)=>i && x<=path[i-1][0]))) return
  const height=path=>path.slice(1).reduce((s,[x,y],i)=>s+(x-path[i][0])*(y+path[i][1]),0)
  rails.sort((a,b)=>height(a)-height(b))
  return {rails,project,swap}
}

// A finite box cannot end at a zero-width tip. Let one rail own the cap
// and meet the other at its inner corner, instead of crossing two end caps.
function capTip(paths,rails,left,width) {
  const index=left?0:-1, key=left?'start':'end', sign=left?-1:1
  const [x,y]=rails[0].at(index)
  if(Math.abs(rails[1].at(index)[1]-y)>EPS) return
  const [bottom,top]=paths.map(p=>p.at(index))
  if((bottom.m-top.m)*sign<=EPS || 1+bottom.m*top.m<=EPS) return
  const lower=Math.abs(bottom.m)>=Math.abs(top.m)
  const owner=lower?bottom:top,other=lower?top:bottom
  const previous=paths[lower?1:0].at(left?1:-2)
  if(!previous || Math.abs(other.m-previous.m)<EPS) return
  const d=(lower?1:-1)*width/Math.hypot(1,owner.m)
  const end=x-owner.m*d
  const offset=owner.m*x+owner.b+d-end*other.m
  const join=(previous.b-offset)/(other.m-previous.m)
  if((end-join)*sign<width || (join-previous[key])*sign < -0.5*(previous.end-previous.start)) return
  other.b=offset
  other[key]=end
  previous[key]=other[left?'end':'start']=join
  owner.cap=true
}

function railBoxes({rails,project,swap},rotation,tolerance,margin,relief,width,maxCubes) {
  const paths=rails.map(r=>fitRail(r,rotation,margin))
  if(paths.some(p=>!p) || paths[0].length+paths[1].length>maxCubes) return
  capTip(paths,rails,true,width)
  capTip(paths,rails,false,width)
  const sides=paths.flat().map(({m,b,start,end})=>[[start,m*start+b],[end,m*end+b]])
  const placed=[]
  for(const [index,path] of paths.entries()) for(const [j,{start,end,m,b,cap}] of path.entries()) {
    // The local V axis always points inwards. At a corner the entire end
    // face, rather than just the centre point, must fit between both rails.
    const scale=Math.hypot(1,m),dir=index?-1:1
    const u=x=>x*scale+b*m/scale
    const v=b/scale
    const segments=sides.map(pair=>pair.map(([x,y])=>[(x+m*y)/scale,dir*((y-m*x)/scale-v)]))
    const extend=other=>other?Math.min(width,0.3*(other.end-other.start)):0
    const prev=path[j-1],next=path[j+1]
    let lo=u(start)-(dir*(prev?.m-m)>EPS?extend(prev):0)
    let hi=u(end)+(dir*(m-next?.m)>EPS?extend(next):0)
    const middle=u((start+end)/2)
    for(const [[x,y],[s,t]] of segments) {
      if(Math.max(y,t)<=EPS || Math.min(y,t)>=width) continue
      const clip=(a,b,h,k)=>h>=0 && h<=width?a:a+(b-a)*(Math.max(0,Math.min(width,h))-h)/(k-h)
      const a=clip(x,s,y,t),z=clip(s,x,t,y)
      if(Math.max(a,z)<middle) lo=Math.max(lo,a,z)
      else hi=Math.min(hi,a,z)
    }
    let depth=cap?width:Infinity
    for(const [[x,y],[s,t]] of segments) {
      if(Math.abs(s-x)<EPS || Math.max(y,t)<=EPS) continue
      const a=Math.max(lo,Math.min(x,s)),z=Math.min(hi,Math.max(x,s))
      if(a>=z-EPS) continue
      const h=p=>y+(t-y)*(p-x)/(s-x)
      depth=Math.min(depth,h(a),h(z))
    }
    if(!Number.isFinite(depth)||depth<width-EPS || hi-lo<width) return
    if((!prev && m*dir>0) || (!next && m*dir<0)) depth=Math.min(depth,tolerance*0.8*scale/Math.abs(m))
    depth=Math.max(width,depth-relief*2)
    let angle=Math.atan(m)*180/Math.PI
    if(swap) angle=90-angle
    while(angle>45) angle-=90
    while(angle< -45) angle+=90
    const basis=frame(rotation==='java'?Math.round(angle/22.5)*22.5:angle)
    const local=(a,h)=>basis.local(project([(a-m*h)/scale,(h+m*a)/scale]))
    const [x,y]=local(lo,v),[s,t]=local(hi,v+dir*depth)
    const r=separate({basis,x:Math.min(x,s),y:Math.max(x,s),lo:Math.min(y,t),hi:Math.max(y,t)},placed,relief)
    if(!r) return
    placed.push(r)
  }
  return placed
}

// Cover the space behind the rails. Split only the part of an enclosed gap
// whose bounding rectangle would cross the silhouette, never the outer face.
function fillHoles(boxes,union,relief,maxCubes,width) {
  const envelope=[union[0][0]]
  const bases=[...new Map(boxes.map(r=>[r.basis.angle,r.basis])).values()].slice(0,12)
  const bounds=(pts,k)=>{
    const values=pts.map(p=>p[k]),lo=Math.min(...values),hi=Math.max(...values)
    const pad=Math.max(relief,(width-hi+lo)/2)
    return [lo-pad,hi+pad]
  }
  while(boxes.length<maxCubes) {
    const hole=union[0].slice(1).find(h=>area(h)>EPS)
    if(!hole) break
    let best,score=0
    const target=area(hole)
    search: for(const basis of bases) {
      const points=hole.map(basis.local)
      const [x,y]=bounds(points,0),[lo,hi]=bounds(points,1)
      const axis=y-x>hi-lo?0:1
      for(const fraction of [1,0.5,0.25,0.75]) {
        const cut=axis?lo+(hi-lo)*fraction:x+(y-x)*fraction
        const sections=[[],[]]
        for(const [a,b] of edges(points)) {
          sections[Number(a[axis]>cut)].push(a)
          if((a[axis]>cut)!==(b[axis]>cut)) {
            const p=mix(a,b,(cut-a[axis])/(b[axis]-a[axis]))
            sections[0].push(p);sections[1].push(p)
          }
        }
        for(const section of sections) {
          if(!section.length) continue
          const [x,y]=bounds(section,0),[lo,hi]=bounds(section,1)
          const r=separate({basis,x,y,lo,hi},boxes,relief)
          if(!r) continue
          const poly=[polygon(r)]
          if(totalArea(clipping.difference(poly,envelope))>EPS) continue
          const gain=totalArea(clipping.intersection(poly,[hole]))
          if(gain>score+EPS){score=gain;best=r}
          if(best && score>=target-EPS) break search
        }
      }
    }
    if(!best) break
    boxes.push(best)
    union=clipping.union(union,[polygon(best)])
  }
  return union
}

function fitBands(ring,points,{depth,tolerance,maxCubes},rotation,relief) {
  const options=angles(ring,rotation).flatMap(a=>candidates(ring,a,tolerance))
  if (!options.length) throw Error(`轮廓内无候选方盒；减小 tolerance（当前 ${tolerance}）或加宽轮廓`)
  const remaining=new Set(points.keys()),placed=[]
  const size=area(ring), weight=size/points.length
  // Equal-area interior samples make ranking independent of the number of
  // existing rectangles. Boolean operations are reserved for finalists.
  const interior=[]
  const xs=ring.map(p=>p[0]),start=Math.min(...xs),step=(Math.max(...xs)-start)/40
  const sides=edges(ring)
  for(let i=0;i<40;i++) {
    const x=start+(i+0.5)*step
    const ys=sides.filter(([a,b])=>(a[0]>x)!==(b[0]>x)).map(([a,b])=>a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])).sort((a,b)=>a-b)
    for(let j=0;j<ys.length;j+=2) {
      const count=Math.max(1,Math.min(40,Math.ceil(640*step*(ys[j+1]-ys[j])/size)))
      const h=(ys[j+1]-ys[j])/count
      for(let k=0;k<count;k++) interior.push({point:[x,ys[j]+(k+0.5)*h],weight:step*h})
    }
  }
  // Pre-project once per orientation. Retain a bounded set of large candidates
  // and candidates supporting the contour; tiny edge-only boxes should not win.
  const projections=new Map()
  for(const r of options) {
    if(!projections.has(r.basis)) projections.set(r.basis,[...points,...interior.map(p=>p.point)].map(r.basis.local))
    r.hits=[]
    projections.get(r.basis).forEach(([a,b],i)=>{
      const dx=Math.max(r.x-a,a-r.y,0),dy=Math.max(r.lo-b,b-r.hi,0)
      if(dx*dx+dy*dy<=(i<points.length?tolerance*tolerance*0.81:EPS*EPS)) r.hits.push(i)
    })
  }
  let union=[], metrics
  while(placed.length<maxCubes) {
    let best
    const repair=metrics?.notch>tolerance?metrics.worst:null
    for(const r of options) {
      if(r.used) continue
      r.score=r.hits.reduce((n,i)=>n+(i<points.length?(remaining.has(i)?weight:0):interior[i-points.length].weight),0)
      if(repair && !boxDistance(r,r.basis.local(repair))) r.score+=size
    }
    options.sort((a,b)=>b.score-a.score || b.area-a.area)
    let tries=0
    for (const r of options) {
      if(r.used) continue
      if(r.score<=EPS || tries>=32) break
      // Prefer a truly inscribed edge when relaxing the slab does not help
      // any remaining contour samples. This preserves exact square tips.
      const exact={...r,lo:r.minimum,hi:r.maximum}
      const inside=!repair && exact.hi-exact.lo>=Math.min(r.hi-r.lo,tolerance*0.75)-EPS && r.hits.every(i=>!remaining.has(i) || boxDistance(exact,projections.get(r.basis)[i])<=tolerance*0.68)
      const proposal=separate(inside?exact:r,placed,relief)
      if(!proposal || proposal.level*relief>=depth*0.25) {r.used=true;continue}
      if(placed.length && !proposal.connected) continue
      tries++
      const next=clipping.union(union,[polygon(proposal)])
      if(next.length!==1 || next[0].slice(1).some(h=>area(h)>EPS)) continue
      if(totalArea(next)-totalArea(union)<=EPS) {r.used=true;continue}
      if(repair && boxDistance(proposal,proposal.basis.local(repair))>EPS) continue
      best={r,proposal}
      union=next
      break
    }
    if(!best) break
    best.r.used=true
    const rect=best.proposal
    placed.push(rect)
    for(const i of remaining) if(boxDistance(rect,rect.basis.local(points[i]))<=tolerance*0.9) remaining.delete(i)
    for(const p of interior) if(p.weight && boxDistance(rect,rect.basis.local(p.point))<=EPS) p.weight=0
    if(!remaining.size || placed.length===maxCubes) {
      metrics=measure(ring,placed,points,union,tolerance)
      if(metrics.notch<=tolerance+EPS) break
    }
  }
  if(!placed.length) throw Error(`轮廓未能放入首个方盒；加宽轮廓或减小 tolerance（当前 ${tolerance}）`)
  return {placed,union,metrics}
}

function finish({placed,union,metrics},ring,points,relief,spec,method) {
  const {tolerance}=spec
  metrics??=measure(ring,placed,points,union,tolerance)
  const error=Math.max(metrics.gap,metrics.notch,metrics.outside,...placed.map(r=>r.level*relief))
  metrics.method=method
  // Count only visible turns, not hidden corners or sub-pixel rounding seams.
  const visible=union[0][0].filter((p,i,a)=>!i || dist(p,a[i-1])>EPS)
  metrics.corners=simplify(visible,Math.min(tolerance/10,0.025)).length-1
  const warnings=[]
  if(error>tolerance+EPS) warnings.push('轮廓超差：检查 metrics 的 gap（缺口）、notch（内凹）、outside（外凸）和厚度让层')
  if(metrics.islands>1 || metrics.holes) warnings.push('加宽轮廓窄段或增加拟合盒数以连通、补孔')
  return {cubes:placed.map(r=>cube(r,spec,relief)),error,metrics,warnings,samples:points.length}
}

export function fitProfile(spec,{rotation}) {
  const {depth,tolerance,maxCubes}=spec
  const ring=profilePoints(spec),points=witnesses(ring,tolerance)
  const relief=Math.min(0.011,depth/50,tolerance/12)
  const best=finish(fitBands(ring,points,spec,rotation,relief),ring,points,relief,spec,'bands')
  if(rotation==='none' || best.metrics.missingArea+best.metrics.extraArea<EPS || (best.metrics.corners<=5 && !best.warnings.length)) return best
  const rails=railsOf(ring)
  if(!rails) return best
  const width=tolerance*0.82
  for(const ratio of [0.82,0.65,0.94]) {
    const placed=railBoxes(rails,rotation,tolerance,tolerance*ratio,relief,width,maxCubes)
    if(!placed) continue
    let union=clipping.union(...placed.map(r=>[polygon(r)]))
    if(union.length!==1) continue
    union=fillHoles(placed,union,relief,maxCubes,width)
    if(placed.some(r=>r.level*relief>=depth*0.25)) continue
    const fit=finish({placed,union},ring,points,relief,spec,'rails')
    if(fit.warnings.length) continue
    if(best.warnings.length || fit.metrics.corners<best.metrics.corners) return fit
  }
  return best
}
