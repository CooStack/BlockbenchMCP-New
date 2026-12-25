const sides = ['north', 'south', 'east', 'west', 'up', 'down']
const help = `按方盒表面像素绘制，自动换算 UV、翻转、旋转和位图密度。op:plan（默认）试算，op:apply 一次撤销。仅未锁定的内嵌静态单层贴图。
例：{"op":"plan","cube":"head","face":"north","strokes":[{"rect":[1,2,2,1],"color":"#332211"}]}。cube 填唯一名称或 UUID，face 为 north/south/east/west/up/down。面左上角为 [0,0]，向右下递增，越界裁剪。
strokes 每笔选 rect:[x,y,宽,高]、points:[[x,y],…] 连线（size 默认 1）或 fill:true；color:#RRGGBB 或 #RRGGBBAA 直接替换，erase:true 擦除。faces 数组代替 face 可重复图案，layout:"strip" 从左至右拼接连续绘制。多盒用 items:[{cube,faces,strokes},…]。命中共享 UV 默认阻止，核对 shared 后可在顶层传 allowShared:true。`

function checkFields(value, names, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error(`${label} 需为对象`)
  for (const key of Object.keys(value)) if (!names.includes(key)) throw Error(`${label} 未知字段 ${key}`)
}

function textureOf(face) {
  if (face.texture === null || face.enabled === false) return
  return face.getTexture?.() || Texture.all.find(t => t.uuid === face.texture) ||
    (Format.single_texture && !face.texture && Texture.getDefault?.())
}

function density(texture) {
  const w = Format.per_texture_uv_size ? texture.uv_width : Project.texture_width
  const h = Format.per_texture_uv_size ? texture.uv_height : Project.texture_height
  const {width, height} = texture.canvas
  if (![w,h,width,height].every(v => Number.isFinite(v) && v > 0)) throw Error(`${texture.name} 位图或逻辑 UV 尺寸无效`)
  return [width / w, height / h]
}

// 与 splitBox 一致：先将面局部坐标旋到 UV 方向，再叠加有符号的 UV 边长。
function projection(face, texture, label, offset) {
  const rotation = face.rotation ?? 0
  if (![0,90,180,270].includes(rotation)) throw Error(`${label} 不支持旋转 ${rotation}°`)
  if (!Array.isArray(face.uv) || face.uv.length !== 4 || !face.uv.every(Number.isFinite)) throw Error(`${label} UV 无效`)
  const scale = density(texture)
  const edges = face.uv.map((v,i) => v * scale[i % 2])
  const {width, height} = texture.canvas
  if (edges.some((v,i) => v < -1e-7 || v > (i % 2 ? height : width) + 1e-7)) throw Error(`${label} UV 超出贴图范围，请先调整布局`)
  // 用像素中心判定分数边界归属；相邻两岛的共同边只分给一侧。
  const [u,v,r,b] = edges.map(n => Math.ceil(n - 0.5))
  const w = Math.abs(r-u), h = Math.abs(b-v)
  if (!w || !h) throw Error(`${label} 没有可绘制的像素中心，请检查 UV 尺寸`)
  const [sx,sy] = rotation % 180 ? [h,w] : [w,h]
  const map = (x,y) => {
    x -= offset
    if (rotation === 90) [x,y] = [y,h-x]
    if (rotation === 180) [x,y] = [w-x,h-y]
    if (rotation === 270) [x,y] = [w-y,x]
    return [u + Math.sign(r-u)*x, v + Math.sign(b-v)*y]
  }
  return {offset, size:[sx,sy], rotation, map}
}

function vector(v, n) {
  return Array.isArray(v) && v.length === n && v.every(x => Number.isInteger(x) && Math.abs(x) <= 1e6)
}

function strokeRects(s, label, width, height, emit) {
  checkFields(s, ['fill','rect','points','size','color','erase'], label)
  if (s.erase !== undefined && typeof s.erase !== 'boolean') throw Error(`${label}.erase 需为布尔值`)
  if (s.erase ? s.color !== undefined : typeof s.color !== 'string' || !/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(s.color)) {
    throw Error(`${label} 用 color:#RRGGBB、#RRGGBBAA 或 erase:true，二选一`)
  }
  if (['fill','rect','points'].filter(k => s[k] !== undefined).length !== 1 || (s.size !== undefined && !s.points)) {
    throw Error(`${label} 请选 fill:true、rect 或 points（可带 size）之一`)
  }
  if (s.fill !== undefined) {
    if (s.fill !== true) throw Error(`${label}.fill 需为 true`)
    return emit(0,0,width,height)
  }
  if (s.rect !== undefined) {
    if (!vector(s.rect,4) || s.rect[2] <= 0 || s.rect[3] <= 0) throw Error(`${label}.rect 需为整数 [x,y,正宽,正高]`)
    return emit(...s.rect)
  }
  const {points, size = 1} = s
  if (!Array.isArray(points) || !points.length || points.length > 8192 || !points.every(p => vector(p,2))) throw Error(`${label}.points 需为 1–8192 个整数点 [x,y]`)
  if (!Number.isInteger(size) || size < 1 || size > 4096) throw Error(`${label}.size 需为 1–4096 的整数`)
  const d = Math.floor((size-1)/2)
  let [x,y] = points[0]
  emit(x-d,y-d,size,size)
  for (const [a,b] of points.slice(1)) {
    const steps = Math.max(Math.abs(a-x), Math.abs(b-y))
    for (let i=1; i<=steps; i++) emit(Math.round(x+(a-x)*i/steps)-d, Math.round(y+(b-y)*i/steps)-d, size, size)
    x=a; y=b
  }
}

// 仅检查实际落笔区，不因整个 UV 岛的其他区域重合拦截。混合工程的网格面取保守外框。
function sharedFaces(targets, textures) {
  const shared = new Set()
  let budget = 4e6
  for (const element of [...Cube.all, ...(globalThis.Mesh?.all ?? [])]) {
    for (const [side,face] of Object.entries(element.faces)) {
      const texture = textureOf(face)
      if (!textures.has(texture)) continue
      const [sx,sy] = textures.get(texture)
      const uv = Array.isArray(face.uv) ? face.uv : Object.values(face.uv ?? {}).flat()
      let l=Infinity, t=Infinity, r=-Infinity, b=-Infinity
      for (let i=0; i<uv.length; i+=2) {
        const x=uv[i]*sx, y=uv[i+1]*sy
        l=Math.min(l,x); r=Math.max(r,x); t=Math.min(t,y); b=Math.max(b,y)
      }
      if (!(r>l && b>t)) continue
      for (const target of targets) {
        if (target.tile === face || target.texture !== texture) continue
        const [x0,y0,x1,y1] = target.bounds
        if (l>=x1 || t>=y1 || r<=x0 || b<=y0) continue
        if (target.writes.some(({rect:[x,y,w,h]}) => {
          if (--budget < 0) throw Error('共享 UV 检查量过大，请拆分绘制')
          return x<r-1e-7 && x+w>l+1e-7 && y<b-1e-7 && y+h>t+1e-7
        })) {
          shared.add(`${element.name}.${side} (${element.uuid})`)
          break
        }
      }
    }
  }
  return [...shared]
}

function plan(args, find) {
  const itemKeys = ['cube','face','faces','layout','strokes','space']
  checkFields(args, ['op','allowShared',...(args.items === undefined ? itemKeys : ['items'])], 'paint_face')
  const {op = 'plan', allowShared = false, items = [args]} = args
  if (!['plan','apply'].includes(op)) throw Error('op 需为 plan 或 apply')
  if (typeof allowShared !== 'boolean') throw Error('allowShared 需为布尔值')
  if (!Array.isArray(items) || !items.length || items.length > 128) throw Error('items 需为 1–128 项')
  const targets = [], textures = new Map()
  let budget = 65536, clipped = 0, count = 0, area = 0
  for (const [i,item] of items.entries()) {
    const label = `items[${i}]`
    if (item !== args) checkFields(item, itemKeys, label)
    const {cube:id, face, faces = [face], layout = 'repeat', strokes, space = 'face_pixel'} = item
    if (space !== 'face_pixel') throw Error(`${label}.space 仅支持 face_pixel`)
    if (typeof id !== 'string' || !id.trim()) throw Error(`${label}.cube 需为名称或 UUID`)
    const cube = find(Cube.all,id,`${label}.cube`)
    if (cube.locked) throw Error(`${cube.name} 已锁定`)
    if (!Array.isArray(faces) || !faces.length || (face !== undefined && item.faces !== undefined) || !faces.every(k => sides.includes(k)) || new Set(faces).size !== faces.length) {
      throw Error(`${label} 用 face 或不重复的 faces 数组，方向可选 ${sides.join('/')}`)
    }
    if (!['repeat','strip'].includes(layout)) throw Error(`${label}.layout 需为 repeat 或 strip`)
    if (!Array.isArray(strokes) || !strokes.length || strokes.length > 4096) throw Error(`${label}.strokes 需为 1–4096 笔`)
    let width = 0, height = 0
    const group = faces.map(side => {
      const name = `${cube.name}.${side}`, tile = cube.faces[side]
      const texture = tile && textureOf(tile)
      if (!texture || !Texture.all.includes(texture)) throw Error(`${name} 未绑定有效贴图`)
      if (texture.locked || !texture.internal || texture.layers_enabled || texture.frameCount > 1) throw Error(`${name} 仅支持未锁定的内嵌静态单层贴图`)
      const projected = projection(tile,texture,name,layout === 'strip' ? width : 0)
      width = Math.max(width,projected.offset + projected.size[0]); height = Math.max(height,projected.size[1])
      const target = {...projected, cube:cube.uuid, name, tile, texture, writes:[], bounds:[Infinity,Infinity,-Infinity,-Infinity]}
      targets.push(target)
      return target
    })
    for (const [j,s] of strokes.entries()) strokeRects(s,`${label}.strokes[${j}]`,width,height,(x,y,w,h) => {
      if ((budget -= group.length) < 0) throw Error('单次最多 65536 个面笔触，请拆分绘制')
      let cropped = x<0 || y<0 || x+w>width || y+h>height
      for (const target of group) {
        const {offset, size, map, bounds, texture} = target
        const left = Math.max(x,offset), top = Math.max(y,0), right = Math.min(x+w,offset+size[0]), bottom = Math.min(y+h,size[1])
        if ((layout === 'repeat' && x+w>size[0]) || (right>left && y+h>size[1])) cropped = true
        if (right<=left || bottom<=top) continue
        const [u,v] = map(left,top), [r,b] = map(right,bottom)
        const rect = [Math.min(u,r), Math.min(v,b), Math.abs(r-u), Math.abs(b-v)]
        bounds[0]=Math.min(bounds[0],u,r); bounds[1]=Math.min(bounds[1],v,b)
        bounds[2]=Math.max(bounds[2],u,r); bounds[3]=Math.max(bounds[3],v,b)
        area += rect[2]*rect[3]
        if (area > 64e6) throw Error('累计绘制超过 6400 万像素，请拆分绘制')
        target.writes.push({rect,color:s.color})
        if (!textures.has(texture)) textures.set(texture,density(texture))
        count++
      }
      if (cropped && !s.fill) clipped++
    })
  }
  const shared = sharedFaces(targets,textures)
  const blockers = []
  if (!count) blockers.push('全部笔触在面外，请调整坐标')
  if (shared.length && !allowShared) blockers.push(`命中共享 UV：${shared[0]}，核对后可传 allowShared:true`)
  const report = {op, canApply:!blockers.length, blockers, writes:count, clipped, sharedCount:shared.length, shared:shared.slice(0,16),
    targets:targets.map(({name,cube,texture,size,rotation,offset,writes,bounds}) => ({name,cube,texture:texture.uuid,size,rotation,offset,writes:writes.length,bounds:writes.length ? bounds : null}))}
  return {report,targets,textures:[...textures.keys()]}
}

export function registerPaintFace({add, change, find, info}) {
  add('paint_face', help, args => {
    const {report,targets,textures} = plan(args,find)
    if (report.op === 'plan') return info(report)
    if (!report.canApply) throw Error(report.blockers.join('；'))
    return change({textures,bitmap:true}, 'Paint cube faces', () => {
      for (const {texture,writes} of targets) {
        if (!writes.length) continue
        const ctx = texture.ctx
        ctx.save()
        try {
          ctx.resetTransform(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'
          for (const {rect,color} of writes) {
            if (!color || color.length === 9) ctx.clearRect(...rect)
            if (color) {ctx.fillStyle = color; ctx.fillRect(...rect)}
          }
        } finally {ctx.restore()}
      }
      for (const texture of textures) texture.updateChangesAfterEdit()
      return info(report)
    },true)
  })
}
