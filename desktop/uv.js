const help = `方盒 UV 审查与图集重排。op:audit（默认）查占用、透明、越界、零面积、重叠、拉伸和每16模型单位纹素密度；plan 只读试算；apply 或 pack 按相同参数重新规划后一次撤销提交。多纹理指定 texture 名或 UUID。示例：{"op":"plan","texture":"skin","ids":["arm"],"lock":["badge"],"padding":1,"rotate":true,"shared":"split"}。
ids 指定方盒或组（默认全部），其余、lock 和编辑器锁定项固定。padding 是岛间像素，rotate 可转逐面岛90°，shared:keep（默认）保留完全重合的同类岛，split 拆开。migrate 默认 true，从原图快照搬移像素，目标区域会被覆盖；false 只改 UV。仅重排现有画布；盒式 UV 整盒平移。density 可指定期望密度，tolerance 相对容差默认0.1，offset、limit 分页看问题或规划。先检查 canApply 和 blockers。`

const eps = 1e-6
const round = n => +n.toFixed(5)
const closeInt = n => Math.abs(n - Math.round(n)) < eps
const bounds = ([u,v,s,t]) => [Math.min(u,s),Math.min(v,t),Math.max(u,s),Math.max(v,t)]
const overlaps = (a,b) => a[0]<b[2] && a[2]>b[0] && a[1]<b[3] && a[3]>b[1]
const contains = (a,b) => a[0]<=b[0] && a[1]<=b[1] && a[2]>=b[2] && a[3]>=b[3]
const sides = {north:[0,1],south:[0,1],east:[2,1],west:[2,1],up:[0,2],down:[0,2]}

function options(input) {
  const args = {op:'audit',migrate:true,rotate:false,shared:'keep',padding:0,tolerance:0.1,offset:0,limit:8,...input}
  for (const field of Object.keys(input)) if (!['op','texture','ids','lock','padding','rotate','migrate','shared','density','tolerance','offset','limit'].includes(field)) throw Error(`uv 未知参数 ${field}`)
  if (!['audit','plan','apply','pack'].includes(args.op)) throw Error('op 可选 audit、plan、apply、pack')
  for (const [key,min,max] of [['padding',0,64],['limit',1,100],['offset',0,Number.MAX_SAFE_INTEGER]]) {
    if (!Number.isInteger(args[key]) || args[key]<min || args[key]>max) throw Error(`${key} 需为 ${min}–${max} 的整数`)
  }
  for (const key of ['rotate','migrate']) if (typeof args[key]!=='boolean') throw Error(`${key} 需为布尔值`)
  if (!['keep','split'].includes(args.shared)) throw Error('shared 需为 keep 或 split')
  if (args.density!==undefined && !(Number.isFinite(args.density) && args.density>0)) throw Error('density 需为正数')
  if (!Number.isFinite(args.tolerance) || args.tolerance<0) throw Error('tolerance 需为非负数')
  return args
}

function collect(args,find) {
  const textures = Texture.all
  if (textures.length>1 && args.texture===undefined) throw Error('存在多张纹理，请指定 texture 名称或 UUID')
  const t = args.texture===undefined ? textures[0] : find(textures,args.texture,'texture')
  const logical = Format.per_texture_uv_size && t ? [t.uv_width||t.width,t.uv_height||t.height] : [Project.texture_width,Project.texture_height]
  const size = t ? [t.width,t.display_height||t.height] : logical
  if (![...logical,...size].every(n=>Number.isInteger(n)&&n>0&&n<=4096)) throw Error('UV 和位图各边需为 1–4096 的整数')
  const scale = size.map((n,i)=>n/logical[i])
  const elements = Project.elements ?? globalThis.Outliner?.elements ?? Cube.all
  const cubes = elements.filter(c=>c.type==='cube')
  const targets = [...cubes,...(Project.groups??globalThis.Group?.all??[])]
  const resolve = key => {
    const ids = args[key]
    if (ids===undefined) return new Set()
    if (!Array.isArray(ids) || (key==='ids' && !ids.length)) throw Error(`${key} 需为方盒或组的名称/UUID 数组，ids 不能为空`)
    return new Set(ids.map((id,i)=>{
      if (typeof id!=='string' || !id.trim()) throw Error(`${key}[${i}] 需要名称或 UUID`)
      return find(targets,id,`${key}[${i}]`)
    }))
  }
  const ids = resolve('ids'), lock = resolve('lock'), rows = [], mixed = new Set()
  const matches = face => {
    const key = face.getTexture?.()?.uuid ?? face.texture?.uuid ?? face.texture
    return key===t?.uuid || (!key && (!t || Format.single_texture))
  }
  for (const cube of cubes) {
    let selected=!ids.size, fixed=false
    for (let p=cube; p && p!=='root'; p=p.parent) {
      if (ids.has(p)) selected=true
      if (p.locked || lock.has(p)) fixed=true
    }
    for (const [side,face] of Object.entries(cube.faces)) {
      if (face.texture===null || !Object.hasOwn(sides,side)) continue
      if (!matches(face)) { mixed.add(cube); continue }
      const row = {cube,side,face,label:`${cube.name}.${side}`,fixed:fixed||!selected}
      rows.push(row)
      if (!Array.isArray(face.uv) || face.uv.length!==4 || !face.uv.every(Number.isFinite)) continue
      const px = face.uv.map((v,i)=>v*scale[i%2])
      if (!px.every(Number.isFinite)) continue
      row.rect = bounds(px).map(v=>closeInt(v)?Math.round(v):v)
      const [x,y,r,b] = row.rect
      const axes = [...sides[side]]
      if (face.rotation%180) axes.reverse()
      const lengths = axes.map(i=>Math.abs(cube.to[i]-cube.from[i]))
      if (lengths.every(v=>v>0)) row.density=[(r-x)*16/lengths[0],(b-y)*16/lengths[1]]
    }
  }
  return {t,logical,size,scale,rows,mixed,mappedOther:elements.some(e=>e.type!=='cube' && Object.values(e.faces??{}).some(f=>f.texture!==null && matches(f)))}
}

// 扫过每个有覆盖的像素行，合并横向区间。共享像素在占用、透明统计中只算一次。
function coverage(rects,[w,h],pixels) {
  const lines=Array.from({length:h},()=>[])
  for (const [x,y,r,b] of rects) lines[Math.floor(y)].push([Math.floor(x),Math.ceil(r),Math.ceil(b)])
  let active=[], used=0, transparent=0
  for (let y=0;y<h;y++) {
    active=active.filter(v=>v[2]>y)
    if (lines[y].length) active=active.concat(lines[y]).sort((a,b)=>a[0]-b[0])
    let end=0
    for (const [left,right] of active) {
      const start=Math.max(left,end)
      if (right<=start) continue
      used+=right-start
      if (pixels) for(let i=(w*y+start)*4+3;i<(w*y+right)*4;i+=4) if(!pixels[i]) transparent++
      end=right
    }
  }
  return {usedPixels:used,usage:round(used/(w*h)),transparentPixels:pixels?transparent:null}
}

function analyze({size,t,rows,mappedOther},args,bitmap) {
  const [w,h]=size, unique=new Map(), levels=new Map(), items=[]
  const counts={invalid:0,zero:0,outside:0,fractional:0,stretched:0,offDensity:0,sharedPairs:0,partialPairs:0}
  let total=0
  const issue=(kind,row,other)=>{
    if (total++>=args.offset && items.length<args.limit) items.push({kind,face:row.label,uuid:row.cube.uuid,other:other?.label,otherUUID:other?.cube.uuid,density:row.density?.map(round)})
  }
  for (const row of rows) {
    const {rect,density,face}=row
    if (!rect || ![0,90,180,270].includes(face.rotation??0)) { counts.invalid++; issue('invalid',row); continue }
    const [x,y,r,b]=rect
    if (x===r || y===b) { counts.zero++; issue('zero',row); continue }
    if (x<0 || y<0 || r>w || b>h) { counts.outside++; issue('outside',row); continue }
    if (args.op!=='audit') continue
    if (!rect.every(Number.isInteger)) { counts.fractional++; issue('fractional',row) }
    if (density) {
      const [u,v]=density, key=density.map(round).join('×')
      levels.set(key,(levels.get(key)??0)+1)
      if (Math.max(u,v)>Math.min(u,v)*(1+args.tolerance)+eps) {counts.stretched++;issue('stretched',row)}
      if (args.density && density.some(n=>Math.abs(n-args.density)>args.tolerance*args.density+eps)) {counts.offDensity++;issue('offDensity',row)}
    }
    const prev=unique.get(rect.join())
    if (prev) {counts.sharedPairs+=prev.count;prev.count++;issue('shared',row,prev.row)}
    else unique.set(rect.join(),{rect,row,count:1})
  }
  if (args.op!=='audit') return counts
  const sorted=[...unique.values()].sort((a,b)=>a.rect[0]-b.rect[0])
  for (let i=0;i<sorted.length;i++) {
    const a=sorted[i]
    for (let j=i+1;j<sorted.length && sorted[j].rect[0]<a.rect[2];j++) {
      const b=sorted[j]
      if (overlaps(a.rect,b.rect)) { counts.partialPairs+=a.count*b.count; issue('partial',a.row,b.row) }
    }
  }
  const values=[...levels].sort((a,b)=>b[1]-a[1])
  return {texture:t?.uuid??null,faces:rows.length,mappedOther,...coverage(sorted.map(a=>a.rect),size,bitmap?.data),...counts,
    densityLevels:values.length,densityTop:Object.fromEntries(values.slice(0,5)),total,items,next:args.offset+items.length<total?args.offset+items.length:null}
}

// 保留每个被占用矩形四边的最大空矩形；空矩形可以重叠，但不包含已占区。
function reserve(free,[x,y,r,b],padding) {
  x-=padding;y-=padding;r+=padding;b+=padding
  const next=[], cuts=[]
  for (const a of free) {
    const [l,t,u,v]=a
    if (!overlaps(a,[x,y,r,b])) {next.push(a);continue}
    if (x>l) cuts.push([l,t,x,v])
    if (y>t) cuts.push([l,t,u,y])
    if (r<u) cuts.push([r,t,u,v])
    if (b<v) cuts.push([l,b,u,v])
  }
  for (const c of cuts) if (!next.some(a=>contains(a,c))) {
    for (let i=next.length-1;i>=0;i--) if (contains(c,next[i])) next.splice(i,1)
    next.push(c)
  }
  return next
}

function islands(ctx,args) {
  const parts = new Map(), joined=new Map()
  for (const row of ctx.rows) {
    const key=row.cube.box_uv ? row.cube : row
    if (!parts.has(key)) parts.set(key,[])
    parts.get(key).push(row)
  }
  for (const rows of parts.values()) {
    const box=!!rows[0].cube.box_uv, fixed=rows[0].fixed
    const rect=rows.map(row=>row.rect).reduce(([x,y,r,b],[u,v,s,t])=>[Math.min(x,u),Math.min(y,v),Math.max(r,s),Math.max(b,t)])
    const key=args.shared==='split'?rows:`${box}:${rows.map(row=>row.rect.join()).sort().join(';')}`
    if (!joined.has(key)) joined.set(key,{box,rect,fixed,rows:[]})
    const part=joined.get(key)
    part.fixed ||= fixed
    part.rows.push(...rows)
  }
  return [...joined.values()]
}

function layout(ctx,args,parts) {
  const [w,h]=ctx.size
  let free=[[0,0,w,h]]
  const moves=[]
  const area=({rect:[x,y,r,b]})=>(r-x)*(b-y)
  const gcd=(a,b)=>b?gcd(b,a%b):a
  // 盒式 UV 位移须同时满足整像素和整数逻辑单位，避免更新时被格式取整。
  const grid=ctx.size.map((n,i)=>n/gcd(n,ctx.logical[i]))
  for (const part of parts) if (part.fixed) free=reserve(free,part.rect,args.padding)
  for (const part of parts.filter(p=>!p.fixed).sort((a,b)=>area(b)-area(a))) {
    const [x,y,r,b]=part.rect
    let best
    for (const turn of args.rotate && !part.box ? [false,true] : [false]) {
      const width=turn?b-y:r-x,height=turn?r-x:b-y
      for (const [u,v,s,t] of free) {
        const left=part.box?x+Math.ceil((u-x)/grid[0])*grid[0]:Math.ceil(u)
        const top=part.box?y+Math.ceil((v-y)/grid[1])*grid[1]:Math.ceil(v)
        const dst=[left,top,left+width,top+height]
        if (dst[2]>s || dst[3]>t) continue
        const score=(top+height)*(w+1)+left
        if (!best || score<best.score) best={dst,turn,score}
      }
    }
    if (!best) return {error:`${part.rows[0].label}（${r-x}×${b-y}）未找到空位，尝试减少 padding、启用 rotate 或调整锁定范围`}
    const {dst,turn}=best
    free=reserve(free,dst,args.padding)
    const dx=dst[0]-x,dy=dst[1]-y
    if (!turn && !dx && !dy) continue
    for (const row of part.rows) {
      const to=turn?dst:row.rect.map((n,i)=>n+(i%2?dy:dx))
      moves.push({row,to,turn})
    }
  }
  return {moves}
}

function migrate(t,bitmap,moves) {
  const w=bitmap.width
  // 读写分离，原位交换、共享拆分、部分重叠和透明像素都从同一份源图读取。
  const result=t.ctx.createImageData(w,bitmap.height)
  result.data.set(bitmap.data)
  const visited=new Set()
  for (const {row,to,turn} of moves) {
    const key=to.join()
    if (visited.has(key)) continue
    visited.add(key)
    const [x,y,r,b]=row.rect
    for (let v=y;v<b;v++) {
      const i=(v*w+x)*4
      if (!turn) result.data.set(bitmap.data.subarray(i,i+4*(r-x)),((to[1]+v-y)*w+to[0])*4)
      else for (let u=x;u<r;u++) {
        const a=(v*w+u)*4,d=((to[1]+u-x)*w+to[0]+b-1-v)*4
        for (let k=0;k<4;k++) result.data[d+k]=bitmap.data[a+k]
      }
    }
  }
  return result
}

function remap({row,to,turn},scale) {
  const {face,rect}=row, uv=face.uv
  const delta=[(to[0]-rect[0])/scale[0],(to[1]-rect[1])/scale[1]]
  if (!turn) return {uv:uv.map((n,i)=>n+delta[i%2]),rotation:face.rotation??0,delta}
  const [x,y,r,b]=to,flipU=uv[3]<uv[1],flipV=uv[2]<uv[0]
  const mapped=[flipU?r:x,flipV?b:y,flipU?x:r,flipV?y:b]
  return {uv:mapped.map((n,i)=>n/scale[i%2]),rotation:((face.rotation??0)+270)%360}
}

export function registerUV({add,change,find,info,fullPlan=false}) {
  add('uv',help,(input={})=>{
    const args=options(input), ctx=collect(args,find)
    const {t,logical,size,rows,mappedOther,mixed,scale}=ctx
    let bitmap
    if (t && (args.op==='audit' || args.migrate)) {
      try {bitmap=t.ctx.getImageData(0,0,...size)} catch { /* 仍可检查 UV；迁移必须读到位图。 */ }
    }
    const audit=analyze(ctx,args,bitmap)
    const base={op:args.op,size,logical}
    if (args.op==='audit') return info({...base,...audit})
    const blockers=[]
    if (!rows.length) blockers.push('目标图集没有可规划的方盒面')
    if (args.rotate && Format.uv_rotation===false) blockers.push('当前格式不支持 UV 旋转，请关闭 rotate')
    if (audit.invalid || audit.zero || audit.outside) blockers.push('存在无效、零面积或越界 UV，先用 audit 定位并修正')
    if (mappedOther) blockers.push('其他类型元素使用此图集，请先分离纹理')
    if (t?.locked) blockers.push('纹理已锁定')
    if (args.migrate && t) {
      if (t.layers_enabled || !t.internal || t.frameCount>1 || t.height!==size[1]) blockers.push('像素迁移仅支持内嵌、非动画、未启用图层的纹理')
      if (!bitmap || bitmap.width!==size[0] || bitmap.height!==size[1] || t.canvas?.width!==size[0] || t.canvas?.height!==size[1]) blockers.push('纹理画布不可读或尺寸不一致')
    }
    if (rows.some(r=>!r.fixed && r.cube.box_uv && (mixed.has(r.cube) || !Array.isArray(r.cube.uv_offset) || r.cube.uv_offset.length!==2 || !r.cube.uv_offset.every(Number.isFinite)))) blockers.push('无法平移多纹理或无有效 uv_offset 的盒式 UV')
    if (rows.some(r=>!r.fixed && r.rect && !r.rect.every(Number.isInteger))) blockers.push('待移动面未落在完整像素边界，请先对齐或锁定')
    const parts=blockers.length?[]:islands(ctx,args)
    const {error,moves=[]}=blockers.length?{}:layout(ctx,args,parts)
    if (error) blockers.push(error)
    const commit=args.op==='apply'||args.op==='pack'
    const destinations = new Map(moves.map(m=>[m.row,m.to]))
    const footprint = blockers.length ? null : rows.reduce(([w,h],row)=>{
      const [,,r,b]=destinations.get(row)??row.rect
      return [Math.max(w,Math.ceil(r)),Math.max(h,Math.ceil(b))]
    },[0,0])
    const packed={...base,canApply:!blockers.length,blockers,applied:false,texture:t?.uuid??null,migrate:!!t && args.migrate,footprint,
      islands:parts.length,fixed:parts.filter(p=>p.fixed).length,rotated:moves.filter(m=>m.turn).length,moved:moves.length,
      items:(fullPlan?moves:moves.slice(args.offset,args.offset+args.limit)).map(({row,to,turn})=>({face:row.label,uuid:row.cube.uuid,from:row.rect,to,turn})),
      next:args.offset+args.limit<moves.length?args.offset+args.limit:null}
    if (!commit) return info(packed)
    if (blockers.length) throw Error(`UV 重排未提交：${blockers.join('；')}`)
    if (!moves.length) return info(packed)
    const image=packed.migrate && migrate(t,bitmap,moves)
    const elements=[...new Set(moves.map(m=>m.row.cube))]
    return change({elements,...(image && {textures:[t],bitmap:true})},'Pack UV',()=>{
      const shifted=new Set()
      for (const move of moves) {
        const {cube,face}=move.row
        const {uv,rotation,delta}=remap(move,scale)
        if (cube.box_uv && !shifted.has(cube)) {
          cube.uv_offset=cube.uv_offset.map((n,i)=>n+Math.round(delta[i]))
          shifted.add(cube)
        }
        cube.autouv=0
        face.uv=uv
        if (move.turn) face.rotation=rotation
      }
      if (image) {t.ctx.putImageData(image,0,0);t.updateChangesAfterEdit()}
      for (const cube of elements) cube.preview_controller?.updateUV?.(cube)
      return info({...packed,applied:true})
    },true)
  })
}
