const help = `只读正交参考图。单独调用 bb_call，path 指向工作区 PNG。op:inspect 预览与提取轮廓范围；calibrate 校准；compare（默认）与当前可见 Cube 实体轮廓对照，忽略贴图透明度、非方盒。
示例：{"name":"reference","args":{"op":"compare","path":"front.png","view":"front","anchors":[{"point":[0,0,0],"pixel":[128,240]},{"point":[0,16,0],"pixel":[128,80]}],"points":[{"name":"眼","pixel":[105,65]}]}}
view:front（默认，从 −Z 看）、back、side/right（+X）、left、top、bottom。anchors 用 2–32 对模型 XYZ 与原图像素拟合平移、统一缩放和旋转；也可直接传 scale（像素/模型单位）、origin（原点像素，默认图心）、rotation（顺时针度）。校准结果可复用。
points 最多 32 个 {name?,pixel:[u,v],point?:[x,y,z]}，返回模型平面位置（深度 null）及与已知点的投影差。region:[左,上,宽,高] 只比较裁剪区，像素仍按原图左上角。ids 限定方盒或组名/UUID。rows:[像素行,…] 查询最多 32 行的左右外轮廓。
透明背景默认 alpha≥128，实色背景传 background:"#ffffff"、tolerance:16。mode:heatmap 蓝缺红多，overlay 叠加，opacity:0–1。分析长边最多 1024，偏差为采样近似，裁剪外不计。`

// 有符号轴编号分别表示画面向右、向下，方向同 bb_render 的正交相机。
const axes = { front:[-1,-2], back:[1,-2], side:[-3,-2], right:[-3,-2], left:[3,-2], top:[1,3], bottom:[-1,3] }
const round = n => +n.toFixed(5)
function vector(value, length, label) {
  if (!Array.isArray(value) || value.length !== length || !value.every(Number.isFinite)) throw Error(`${label} 需为 ${length} 个有限数值`)
  return value
}

// 用相似变换拟合多组对应点，避免分别缩放两轴掩盖模型比例错误。
function camera({view='front', anchors, scale, origin, rotation}, w, h) {
  if (typeof view!=='string' || !Object.hasOwn(axes, view)) throw Error('view 支持 front/back/side/right/left/top/bottom')
  const plane = xyz => axes[view].map(axis => Math.sign(axis) * xyz[Math.abs(axis)-1])
  let a, b, pairs
  if (anchors !== undefined) {
    if ([scale,origin,rotation].some(x => x !== undefined)) throw Error('anchors 与 scale、origin、rotation 不能同时传入')
    if (!Array.isArray(anchors) || anchors.length < 2 || anchors.length > 32) throw Error('anchors 需为 2–32 对校准点')
    pairs = anchors.map((p,i) => [
      ...plane(vector(p?.point,3,`anchors[${i}].point`)), ...vector(p?.pixel,2,`anchors[${i}].pixel`)
    ])
    const [x,y,u,v] = pairs[0].map((_,i) => pairs.reduce((sum,p) => sum+p[i],0) / pairs.length)
    let dot=0, cross=0, norm=0
    for (const [px,py,pu,pv] of pairs) {
      norm += (px-x)**2 + (py-y)**2
      dot += (px-x)*(pu-u) + (py-y)*(pv-v)
      cross += (px-x)*(pv-v) - (py-y)*(pu-u)
    }
    if (!norm) throw Error('anchors 的模型点在当前视图重合，请选择投影分开的点')
    a = dot/norm; b = cross/norm
    scale = Math.hypot(a,b)
    rotation = Math.atan2(b,a)*180/Math.PI
    origin = [u-a*x+b*y, v-b*x-a*y]
  } else {
    if (origin === undefined) origin = [w/2,h/2]
    if (rotation === undefined) rotation = 0
    if (!Number.isFinite(rotation)) throw Error('rotation 需为有限度数')
    a = scale*Math.cos(rotation*Math.PI/180); b = scale*Math.sin(rotation*Math.PI/180)
  }
  if (!Number.isFinite(scale) || !(scale>0) || !Number.isFinite(scale**2) || scale**2===0 || !Number.isFinite(a+b)) throw Error('需指定正数 scale（像素/模型单位）或提供有效 anchors')
  const [u,v] = vector(origin,2,'origin')
  const project = ([x,y]) => [u+a*x-b*y, v+b*x+a*y]
  const unproject = ([px,py]) => {
    const xyz = [null,null,null]
    const xy = [(px-u)*a+(py-v)*b, (py-v)*a-(px-u)*b]
    axes[view].forEach((axis,i) => { xyz[Math.abs(axis)-1] = round(Math.sign(axis)*xy[i]/scale**2) })
    return xyz
  }
  const errors = pairs?.map(([x,y,px,py]) => {
    const [tx,ty] = project([x,y]); return Math.hypot(px-tx,py-ty)
  })
  return { calibration:{view,scale,origin,rotation}, maxResidualPx:errors && round(Math.max(...errors)),
    project: xyz => project(plane(xyz)), unproject }
}

async function decode(data) {
  if (typeof data!=='string' || !data.startsWith('iVBORw0KGgo') || data.length<32 || data.length>11184812) throw Error('请单独调用 reference，path 指向工作区中不超过 8 MiB 的 PNG')
  let header
  try { header = atob(data.slice(0,32)) } catch { throw Error('PNG 头无效') }
  const bytes = new DataView(Uint8Array.from(header,c => c.charCodeAt(0)).buffer)
  const w=bytes.getUint32(16), h=bytes.getUint32(20)
  if (!w || !h || Math.max(w,h)>4096 || header.slice(12,16)!=='IHDR') throw Error('PNG 头无效或尺寸超出 1–4096 像素')
  const image = new Image()
  image.src = 'data:image/png;base64,'+data
  try { await image.decode() } catch { throw Error('参考 PNG 解码失败，请核对文件') }
  if (image.width!==w || image.height!==h) throw Error('PNG 解码尺寸与文件头不一致')
  return image
}

function foreground(data, {alpha=128,background,tolerance=16}) {
  if (!Number.isInteger(alpha) || alpha<1 || alpha>255) throw Error('alpha 需为 1–255 整数')
  if (!Number.isInteger(tolerance) || tolerance<0 || tolerance>255) throw Error('tolerance 需为 0–255 整数')
  if (background!==undefined && (typeof background!=='string' || !/^#[a-f\d]{6}$/i.test(background))) throw Error('background 需为 #RRGGBB')
  const bg = background?.slice(1).match(/../g).map(hex => parseInt(hex,16))
  const mask = new Uint8Array(data.length/4)
  for (let i=0;i<mask.length;i++) {
    const j=i*4
    mask[i] = data[j+3]>=alpha && (!bg || Math.max(Math.abs(data[j]-bg[0]), Math.abs(data[j+1]-bg[1]), Math.abs(data[j+2]-bg[2]))>tolerance)
  }
  return mask
}

// 凸方盒的任一扫描行均为一个连续区间。沿投影边取交点，而非用轴对齐包围框代替轮廓。
function fillProjection(mask, width, height, points) {
  points.sort(([x,y],[u,v]) => x-u || y-v)
  const half = () => {
    const hull=[]
    for (const p of points) {
      while (hull.length>=2) {
        const [x,y]=hull.at(-2), [u,v]=hull.at(-1)
        if ((u-x)*(p[1]-y)>(v-y)*(p[0]-x)) break
        hull.pop()
      }
      hull.push(p)
    }
    hull.pop()
    return hull
  }
  const hull=half()
  points.reverse(); hull.push(...half())
  const top=Math.max(0, Math.ceil(Math.min(...hull.map(p => p[1]))-0.5))
  const bottom=Math.min(height, Math.ceil(Math.max(...hull.map(p => p[1]))-0.5))
  for (let y=top;y<bottom;y++) {
    let left=width, right=0, prev=hull.at(-1)
    for (const next of hull) {
      if ((prev[1]>y+0.5)!==(next[1]>y+0.5)) {
        const x=prev[0]+(y+0.5-prev[1])*(next[0]-prev[0])/(next[1]-prev[1])
        left=Math.min(left,x); right=Math.max(right,x)
      }
      prev=next
    }
    if (left<right) mask.fill(1, y*width+Math.max(0,Math.ceil(left-0.5)), y*width+Math.min(width,Math.ceil(right-0.5)))
  }
}

function silhouette({ids}, find, project, {width,height,local}) {
  if (ids!==undefined && (!Array.isArray(ids) || !ids.length || ids.some(id=>typeof id!=='string'||!id))) throw Error('ids 需为非空方盒或组名/UUID 数组')
  const nodes=ids && [...Cube.all,...Group.all]
  const selected = ids && new Set(ids.map((id,i) => find(nodes, id, `ids[${i}]`)))
  const mask=new Uint8Array(width*height), point=new THREE.Vector3(), matrix=new THREE.Matrix4()
  const root=Project.model_3d
  root.updateWorldMatrix(true,true)
  const inverse=root.matrixWorld.clone().invert()
  let cubes=0, clipped=0
  for (const cube of Cube.all) {
    let included=!selected, visible=true
    for (let node=cube;node && node!=='root';node=node.parent) {
      if (node.visibility===false || node.mesh?.visible===false) { visible=false; break }
      if (selected?.has(node)) included=true
    }
    if (!included || !visible) continue
    const positions=cube.mesh?.geometry?.attributes?.position
    if (!positions?.count) throw Error(`方盒 ${cube.name} 缺少可投影顶点`)
    matrix.multiplyMatrices(inverse,cube.mesh.matrixWorld)
    const points=[]
    for (let i=0;i<positions.count;i++) {
      const p=local(project(point.fromBufferAttribute(positions,i).applyMatrix4(matrix).toArray()))
      if (!p.every(Number.isFinite)) throw Error(`方盒 ${cube.name} 投影无效，请检查校准和模型坐标`)
      points.push(p)
    }
    if (points.some(([x,y]) => x < -1e-6 || y < -1e-6 || x>width+1e-6 || y>height+1e-6)) clipped++
    fillProjection(mask,width,height,points)
    cubes++
  }
  if (!cubes) throw Error('未找到可见方盒，请检查 ids 或先用 op:inspect 观察参考图')
  return {mask,cubes,clipped}
}

function bounds(mask,{width,height,pixel}) {
  let x1=width,y1=height,x2=0,y2=0,count=0
  for (let i=0;i<mask.length;i++) if (mask[i]) {
    const x=i%width, y=Math.floor(i/width)
    x1=Math.min(x1,x); y1=Math.min(y1,y); x2=Math.max(x2,x+1); y2=Math.max(y2,y+1); count++
  }
  return {count,bounds:count ? [...pixel(x1,y1),...pixel(x2,y2)] : null}
}

function outlineRows(mask,rows,{width,height,pixel,local}) {
  if (!Array.isArray(rows) || rows.length>32) throw Error('rows 需为最多 32 行的数组')
  return rows.map(y=>{
    const line=Math.floor(local([0,y+0.5])[1])
    if (!Number.isInteger(y) || line<0 || line>=height) throw Error('rows 需为 region 范围内的原图整数像素行')
    const row=mask.subarray(line*width,(line+1)*width)
    const left=row.indexOf(1),right=row.lastIndexOf(1)
    return [y,left<0?null:pixel(left,0)[0],right<0?null:pixel(right+1,0)[0]]
  })
}

function showContour(bitmap,mask,w) {
  for (let i=0;i<mask.length;i++) {
    if (mask[i] && (!(i%w) || i%w===w-1 || !mask[i-1] || !mask[i+1] || !mask[i-w] || !mask[i+w])) {
      bitmap.data.set([51,214,222,255],i*4)
    }
  }
}

// 两遍八邻域距离变换；只对偏差像素读取另一侧的最近前景距离。
function distances(mask,{width,height,sx,sy}) {
  const d = new Float32Array(mask.length), diag = Math.hypot(sx,sy)
  for (let i=0;i<d.length;i++) if (!mask[i]) d[i]=Infinity
  for (const sign of [1,-1]) {
    for (let i=sign===1?0:d.length-1; i>=0 && i<d.length; i+=sign) {
      if (!d[i]) continue
      const x=i%width, up=i-width*sign
      if (x-sign>=0 && x-sign<width) d[i]=Math.min(d[i],d[i-sign]+sx)
      if (up<0 || up>=height) continue
      d[i]=Math.min(d[i],d[up]+sy)
      if (x>0) d[i]=Math.min(d[i],d[up-1]+diag)
      if (x+1<width) d[i]=Math.min(d[i],d[up+1]+diag)
    }
  }
  return d
}

function compare(data, ref, model, frame, cam, {mode='heatmap',opacity=0.68}) {
  if (!['heatmap','overlay'].includes(mode)) throw Error('mode 支持 heatmap 或 overlay')
  if (!Number.isFinite(opacity) || opacity<0 || opacity>1) throw Error('opacity 需为 0–1')
  const {width,pixel}=frame, {scale}=cam.calibration
  const missing=distances(model,frame), extra=distances(ref,frame)
  let overlap=0, union=0
  const deficits={count:0,maxPx:0}, excess={count:0,maxPx:0}
  for (let i=0;i<ref.length;i++) {
    if (!ref[i] && !model[i]) continue
    union++
    let color
    if (ref[i] && model[i]) {
      overlap++; color=[37,207,163]
    } else {
      const group=ref[i]?deficits:excess, distance=ref[i]?missing[i]:extra[i]
      group.count++
      if (distance>group.maxPx) {
        const p=pixel(i%width+0.5,Math.floor(i/width)+0.5)
        Object.assign(group,{maxPx:distance,pixel:p,plane:cam.unproject(p)})
      }
      const hot=Math.min(1,distance/Math.max(scale,1))
      color=ref[i]?[35,180-100*hot,255]:[255,170-120*hot,55]
      if (mode==='overlay' && ref[i]) continue
    }
    const j=i*4, oldAlpha=data[j+3]/255*(1-opacity), alpha=opacity+oldAlpha
    if (!alpha) continue
    for (let k=0;k<3;k++) data[j+k]=(color[k]*opacity+data[j+k]*oldAlpha)/alpha
    data[j+3]=alpha*255
  }
  for (const group of [deficits,excess]) {
    group.maxUnits=Number.isFinite(group.maxPx)?round(group.maxPx/scale):null
    group.maxPx=Number.isFinite(group.maxPx)?round(group.maxPx):null
  }
  return {mode,legend:mode==='heatmap'?'蓝缺/红多/绿重合':'原图上红多/绿重合',iou:round(overlap/union),overlap,missing:deficits,extra:excess}
}

export function registerReference({add,find,info}) {
  add('reference',help,async args => {
    const {op='compare',points=[]}=args
    if (!['inspect','calibrate','compare'].includes(op)) throw Error('reference.op 支持 inspect、calibrate、compare')
    if (!Array.isArray(points) || points.length>32) throw Error('points 需为不超过 32 个特征点的数组')
    const project=Project, image=await decode(args.image)
    if (project!==Project) throw Error('参考图解码时工程已切换，请核对工程后重试')
    const {width:w,height:h}=image, {region=[0,0,w,h]}=args
    const [x,y,rw,rh]=vector(region,4,'region')
    if (!region.every(Number.isInteger) || x<0 || y<0 || rw<1 || rh<1 || x+rw>w || y+rh>h) throw Error(`region:[左,上,宽,高] 需为 ${w}×${h} 原图范围内的整数`)
    const cam=op==='inspect'?null:camera(args,w,h)
    const step=Math.max(1,rw/1024,rh/1024)
    const canvas=document.createElement('canvas')
    const width=canvas.width=Math.ceil(rw/step),height=canvas.height=Math.ceil(rh/step)
    const sx=rw/width, sy=rh/height
    const frame={width,height,sx,sy,local:([u,v])=>[(u-x)/sx,(v-y)/sy],pixel:(i,j)=>[round(x+i*sx),round(y+j*sy)]}
    const ctx=canvas.getContext('2d')
    ctx.drawImage(image,x,y,rw,rh,0,0,width,height)
    const bitmap=ctx.getImageData(0,0,width,height), ref=foreground(bitmap.data,args)
    const reference=bounds(ref,frame)
    if (!reference.count && op!=='compare') throw Error('区域内参考前景为空，请检查 region、background、tolerance 或 alpha')
    const out={op,imageSize:[w,h],region,sampleSize:[width,height],reference}
    if (args.rows!==undefined) reference.rows=outlineRows(ref,args.rows,frame)
    if (reference.count===ref.length) out.warning='参考前景铺满区域；实色底图请指定 background 和 tolerance'
    if (cam) Object.assign(out,{calibration:cam.calibration,maxResidualPx:cam.maxResidualPx})
    if (op==='compare') {
      const {mask,cubes,clipped}=silhouette(args,find,cam.project,frame)
      out.model={cubes,clipped,...bounds(mask,frame)}
      if (args.rows!==undefined) out.model.rows=outlineRows(mask,args.rows,frame)
      if (!reference.count && !out.model.count) throw Error('区域内参考与模型均为空，请检查 region、校准和前景阈值')
      Object.assign(out,compare(bitmap.data,ref,mask,frame,cam,args))
    } else {
      showContour(bitmap,ref,width)
    }
    ctx.putImageData(bitmap,0,0)
    if (op==='calibrate' && args.anchors) {
      for (const {point,pixel} of args.anchors) {
        const [u,v]=frame.local(pixel), [px,py]=frame.local(cam.project(point))
        ctx.fillStyle='#ffe046'; ctx.fillRect(u-3,v-3,7,7)
        ctx.strokeStyle='#ff6042'; ctx.beginPath(); ctx.moveTo(u,v); ctx.lineTo(px,py); ctx.stroke()
        ctx.fillStyle='#ff6042'; ctx.fillRect(px-1,py-1,3,3)
      }
    }
    if (points.length) out.points=points.map((p,i) => {
      const pixel=vector(p?.pixel,2,`points[${i}].pixel`), [u,v]=frame.local(pixel)
      if (u<0 || v<0 || u>width || v>height) throw Error(`points[${i}].pixel 超出 region 范围`)
      const feature={index:i+1,name:p.name,pixel,plane:cam?.unproject(pixel)}
      if (p.point!==undefined) {
        if (!cam) throw Error('points.point 需 op:calibrate 或 compare 提供校准')
        const projected=cam.project(vector(p.point,3,`points[${i}].point`))
        feature.deltaPx=projected.map((n,j)=>round(n-pixel[j]))
        feature.errorUnits=round(Math.hypot(...feature.deltaPx)/cam.calibration.scale)
        ctx.strokeStyle='#ffe046'; ctx.beginPath(); ctx.moveTo(u,v); ctx.lineTo(...frame.local(projected)); ctx.stroke()
      }
      ctx.fillStyle='#ffe046'; ctx.fillRect(u-2,v-2,5,5)
      ctx.font='bold 13px sans-serif'; ctx.lineWidth=3; ctx.strokeStyle='#162028'
      ctx.strokeText(String(i+1),u+4,v); ctx.fillText(String(i+1),u+4,v)
      return feature
    })
    return {...info(out),image:canvas.toDataURL('image/png').split(',')[1]}
  })
}
