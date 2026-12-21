// One centred cuboid supports two antipodal patches. The long local axis
// points out of the sphere; X follows a parallel and -Z follows a meridian.
const {PI,sin,cos,hypot}=Math

function layout(bands,budget) {
  const step=PI/(2*bands+1),half=step/2
  // Odd counts avoid pairs of coplanar side walls on a single parallel.
  // The final cap is one box, never a fan of strips meeting at one point.
  const rows=Array.from({length:bands},(_,i)=>({low:i*step,lat:(i+0.5)*step,n:5}))
  // Give extra sectors to broad parallels. Keep a few more near the pole
  // than pure circumference weighting would, to reduce corner overhang.
  const priority=r=>cos(r.low)**0.7/r.n
  for(let count=5*bands+1;count+2<=budget;count+=2) {
    const row=rows.reduce((a,b)=>priority(a)>priority(b)?a:b)
    row.n+=2
  }
  let bound=1
  for(const r of rows) {
    const alpha=PI/r.n
    // In the nearest sector, longitude error |d| <= alpha. A unit point at
    // latitude t has local X=cos(t)sin(d), -Z=sin(t-lat) +
    // cos(t)sin(lat)(1-cos(d)). Bound both over this whole latitude band.
    // The meridional projection increases with t: its derivative is
    // cos(t)cos(lat)+sin(t)sin(lat)cos(d) >= 0. Y cannot exceed 1.
    r.w=cos(r.low)*sin(alpha)
    r.h=sin(half)+cos(r.low+step)*sin(r.lat)*(1-cos(alpha))
    bound=Math.max(bound,hypot(1,r.w,r.h))
  }
  const last=rows.at(-1)
  const cap=Math.max(1,sin(last.lat)+last.h*cos(last.lat))
  bound=Math.max(bound,hypot(cap,sin(half),sin(half)))
  return {rows,cap,half,bound}
}

function plan({radius,maxCubes}) {
  let best
  for(let n=2;n*5+1<=maxCubes;n++) {
    const candidate=layout(n,maxCubes)
    if(!best || candidate.bound<best.bound) best=candidate
  }
  if(!best) throw Error(`sphere 的 maxCubes 需为 11–128，当前为 ${maxCubes}`)
  // Balance the worst inscribed and circumscribed radial deviations. Every
  // box contains the pivot, so no internal void can open between patches.
  return {...best,scale:2*radius/(1+best.bound)}
}

export function spherePoints(spec) {
  const {rows}=plan(spec),{origin,radius}=spec
  const points=[]
  function ends(v) {
    for(const sign of [1,-1]) points.push(origin.map((x,i)=>x+sign*radius*v[i]))
  }
  for(const [i,row] of rows.entries()) for(let j=0;j<row.n;j++) {
    const yaw=azimuth(i,j,row.n)
    ends([sin(yaw)*cos(row.lat),sin(row.lat),cos(yaw)*cos(row.lat)])
  }
  ends([0,1,0])
  return points
}

// Offset adjacent courses so their internal longitudinal walls never coincide.
const azimuth=(i,j,n)=>2*PI*(((j+i*(Math.sqrt(5)-1)/2)%n)/n-0.5)

export function fitSphere(spec,{rotation}) {
  if(rotation!=='free') throw Error('sphere 需支持多轴自由旋转的格式，且 axisOnly 为 false 或省略')
  const {rows,scale,cap,half,bound}=plan(spec),cubes=[]
  const box=(sizes,rotation)=>{
    const origin=spec.origin.slice()
    const corner=sign=>origin.map((x,i)=>x+sign*sizes[i]*scale)
    cubes.push({origin,rotation,from:corner(-1),to:corner(1)})
  }
  for(const [i,row] of rows.entries()) for(let j=0;j<row.n;j++) {
    box([row.w,1,row.h],[90-row.lat*180/PI,azimuth(i,j,row.n)*180/PI,0])
  }
  box([sin(half),cap,sin(half)],[0,0,0])
  const error=spec.radius-scale
  const metrics={method:'latitude',sectors:rows.map(r=>r.n),innerRadius:scale,outerRadius:scale*bound,radialError:error}
  return {cubes,metrics,samples:cubes.length*2,error,warnings:[]}
}
