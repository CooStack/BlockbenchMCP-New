const ids = maxItems => ({type:'array', minItems:1, maxItems, items:{type:'string', minLength:1}})
const vector = n => ({type:'array', minItems:n, maxItems:n, items:{type:'number'}})
const modes = ['textured','silhouette','clay','wireframe']
export const visualSchema = {
  type:'object', additionalProperties:false,
  description:'普通 PNG 局部审查：focus 组或元素名/UUID 数组，isolate 隔离，labels 标方盒编号，mode 材质，trail 轨迹，onion 洋葱皮，compare 对照片段，frame 锁定取景。示例见 bb_help(topic="render")。',
  properties:{
    focus:ids(64), isolate:{type:'boolean'}, labels:{type:'boolean'}, mode:{type:'string',enum:modes},
    compare:{type:'string',minLength:1}, frame:vector(3),
    trail:{type:'object',additionalProperties:false,required:['nodes'],properties:{
      nodes:ids(8), range:vector(2), samples:{type:'integer',minimum:2,maximum:128}
    }},
    onion:{type:'object',additionalProperties:false,properties:{
      step:{type:'number',exclusiveMinimum:0}, count:{type:'integer',minimum:1,maximum:4}
    }}
  }
}

export const visualHelp = `普通 PNG 的 visual（不可用于 GIF 或映射视角）：
局部：{"visual":{"focus":["wing"],"isolate":true,"labels":true,"mode":"silhouette"}}。focus 按唯一名称或 UUID 选元素或整组，默认保留周围结构；isolate 要求 focus 且不能与 rig 同用。labels 最多标 32 个方盒，回执列编号、名称和 UUID。mode 可选 textured（默认）、silhouette、clay、wireframe。复用回执的 visual.frame:[横中心,纵中心,视宽]，保持同一单视角和宽高比，跨修改锁定构图。
动作：{"animation_id":"animation.swing","times":[0.3],"visual":{"trail":{"nodes":["tip"],"range":[0,0.6],"samples":25},"onion":{"step":0.05,"count":2},"compare":"@rest"}}。trail 跟踪方盒中心或骨骼、定位器等原点，默认全片 25 点（2–128）；onion 每侧默认 2 帧（1–4），步长默认 0.05 秒，前蓝后橙。compare 用另一动画名、UUID 或 @rest 绑定姿态，同视角同刻对照。以上三项需动画；对照片段须覆盖请求时间。`

function fields(value, schema, name) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error(`${name} 需要对象`)
  for (const key of Object.keys(value)) if (!Object.hasOwn(schema.properties,key)) throw Error(`未知参数 ${name}.${key}`)
}

function lookup(nodes, id, label) {
  if (typeof id !== 'string' || !id.trim()) throw Error(`${label} 需非空名称或 UUID`)
  const exact = nodes.find(n=>n.uuid===id)
  if (exact) return exact
  const matches = nodes.filter(n=>n.name===id)
  if (matches.length !== 1) throw Error(`${label}“${id}”${matches.length ? '重名，请用 UUID' : '不存在'}`)
  return matches[0]
}

function visible(node) {
  for (let mesh=node.mesh; mesh; mesh=mesh.parent) if (mesh.visible===false) return false
  return !!node.mesh?.geometry && !node.constructor.behavior?.hide_in_screenshot && node.type!=='null_object'
}

function resolveNodes(list, max, label) {
  if (!Array.isArray(list) || !list.length || list.length>max) throw Error(`${label} 需含 1–${max} 个名称或 UUID`)
  const nodes = [...(Project.groups ?? globalThis.Group?.all ?? []),...Project.elements]
  return new Set(list.map(id=>lookup(nodes,id,label)))
}

function inFocus(node, focus) {
  for (let n=node; n && n!=='root'; n=n.parent) if (focus.has(n)) return true
  return false
}

function onionTimes(time, duration, step, count) {
  const ghosts=[]
  for (let i=count;i>0;i--) for (const sign of [-1,1]) {
    const at=time+step*i*sign
    if (at>=-1e-9 && at<=duration+1e-9) ghosts.push({time:Math.max(0,Math.min(duration,at)), color:sign<0?'#2898ff':'#ff812b',alpha:0.46/i})
  }
  return ghosts
}

// 每个视角共用同一批已求值的世界坐标；不为叠层在工程中创建节点。
export function planVisual(args, options, clip) {
  const v=args.visual
  if (v===undefined) return
  fields(v,visualSchema,'visual')
  for (const key of ['labels','isolate']) if (v[key]!==undefined && typeof v[key]!=='boolean') throw Error(`visual.${key} 需为布尔值`)
  if (v.isolate && (!v.focus || args.rig)) throw Error('visual.isolate 需要 focus，且不能同时开启 rig')
  if (v.mode!==undefined && !modes.includes(v.mode)) throw Error(`visual.mode 可选 ${modes.join('、')}`)
  if (v.frame!==undefined && (options.views.length!==1 || !Array.isArray(v.frame) || v.frame.length!==3 || !v.frame.every(Number.isFinite) || v.frame[2]<=0)) throw Error('visual.frame 仅限单视角，需 [横中心,纵中心,正视宽]')
  if ([v.compare,v.trail,v.onion].some(x=>x!==undefined) && !clip) throw Error('visual.compare、trail、onion 需指定 animation_id 或用 times 采样当前动画')
  const clips=[clip]
  if (v.compare!==undefined) clips.push(v.compare==='@rest' ? null : lookup(Animation.all,v.compare,'visual.compare'))
  if (v.onion!==undefined) fields(v.onion,visualSchema.properties.onion,'visual.onion')
  const {step=0.05,count=2}=v.onion ?? {}
  if (!Number.isFinite(step) || step<=0 || !Number.isInteger(count) || count<1 || count>4) throw Error('onion.step 需为正秒数，count 需 1–4 的整数')
  const focus=v.focus===undefined ? null : resolveNodes(v.focus,64,'visual.focus')
  const targets=Project.elements.filter(n=>visible(n) && (!focus || inFocus(n,focus)))
  if (!targets.length) throw Error('visual 范围内没有可见的几何体，请检查 focus 和可见性')
  const selected=new Set(targets)
  const hidden=v.isolate ? Project.elements.filter(n=>n.mesh && !selected.has(n)) : []
  const cubes=v.labels ? Project.elements.filter(n=>n.type==='cube') : []
  const tags=cubes.map((node,i)=>({node,id:`C${i+1}`})).filter(t=>selected.has(t.node))
  const notes=[]
  if (v.labels && !tags.length) notes.push('选择范围内没有可编号的方盒。')
  if (tags.length>32) notes.push(`方盒 ${tags.length} 个，仅标前 32 个。请用 focus 缩小范围。`)
  const labels=tags.slice(0,32)
  const tracks=[]
  if (v.trail!==undefined) {
    fields(v.trail,visualSchema.properties.trail,'visual.trail')
    for (const node of resolveNodes(v.trail.nodes,8,'trail.nodes')) {
      if (!node.mesh) throw Error(`轨迹目标“${node.name}”没有可求值的空间节点`)
      tracks.push(node)
    }
  }
  const passes=clips.map((sample,index)=>{
    const rest=index===1 && !sample
    const duration=sample?.length
    if (sample && (v.compare || v.trail || v.onion) && (!Number.isFinite(duration) || duration<=0 || options.times.some(t=>t>duration))) throw Error(`动画“${sample.name}”需正时长且覆盖 times（当前 ${duration}s）`)
    const ghosts=new Map(), times=new Set(options.times)
    if (!rest && v.onion) for (const time of options.times) {
      const layers=onionTimes(time,duration,step,count)
      ghosts.set(time,layers)
      for (const layer of layers) times.add(layer.time)
    }
    const trailTimes=[], paths=[]
    if (!rest && v.trail) {
      const {samples=25,range=[0,duration]}=v.trail
      if (!Array.isArray(range) || range.length!==2 || !range.every(Number.isFinite) || range[0]<0 || range[0]>=range[1] || range[1]>duration) throw Error(`trail.range 需在动画“${sample.name}”0–${duration}s 内递增`)
      if (!Number.isInteger(samples) || samples<2 || samples>128) throw Error('trail.samples 需为 2–128 的整数')
      for (let i=0;i<samples;i++) trailTimes.push(i===samples-1 ? range[1] : range[0]+(range[1]-range[0])*i/(samples-1))
      for (const node of tracks) paths.push({node,points:[]})
    }
    return {clip:sample,rest,times,ghosts,trailTimes,paths}
  })
  const draws=options.views.length*passes.reduce((sum,p)=>sum+options.times.reduce((s,t)=>s+1+(p.ghosts.get(t)?.length??0),0),0)
  if (v.onion && (draws>256 || draws*options.width*options.height>64_000_000)) throw Error('洋葱皮超过 256 次绘制或 6400 万像素，请减少 count、times、views 或降低尺寸')
  if (tracks.length) notes.push(`等时轨迹（慢蓝快红，白点为当前时刻）：${tracks.map((n,i)=>`T${i+1}=${n.name}`).join('；')}`)
  if (v.onion) notes.push(`洋葱皮：前蓝后橙，每侧最多 ${count} 帧，间隔 ${step}s，超出片段跳过。`)
  if (v.compare) notes.push(`同机位：A=${clip.name}；B=${clips[1]?.name ?? '绑定姿态'}`)
  return {clips,passes,selected,hidden,labels,notes,mode:v.mode,frame:v.frame,focus,frames:{}}
}

function point(node) {
  const p=new THREE.Vector3()
  if (node.type==='cube' && node.mesh.geometry) {
    node.mesh.geometry.computeBoundingBox()
    node.mesh.geometry.boundingBox.getCenter(p)
  }
  return p.applyMatrix4(node.mesh.matrixWorld)
}

export function sampleTrails(pass,views,seek) {
  for (const time of pass.trailTimes) {
    seek(time,pass.clip)
    for (const path of pass.paths) {
      const p=point(path.node)
      if (!p.toArray().every(Number.isFinite)) throw Error(`轨迹目标“${path.node.name}”在 ${time}s 的坐标无效`)
      path.points.push(p)
      for (const {camera,bounds} of views) bounds.expandByPoint(p.clone().applyMatrix4(camera.matrixWorldInverse))
    }
  }
  for (const path of pass.paths) {
    path.distances=path.points.slice(1).map((p,i)=>p.distanceTo(path.points[i]))
    path.max=Math.max(...path.distances,1e-9)
  }
}

// 只在 withoutGizmos 的同步回调内切换渲染状态；异常也不会污染用户视口。
export function drawScene(visual,renderer,camera) {
  const scene=Canvas.scene
  if (!visual) return renderer.render(scene,camera)
  const {mode,hidden}=visual
  const previous=scene.overrideMaterial
  const visibility=hidden.map(n=>[n.mesh,n.mesh.visible])
  try {
    for (const [mesh] of visibility) mesh.visible=false
    if (mode==='clay' || mode==='wireframe') {
      // Matcap 使用视角空间的明暗，不依赖编辑器是否开启了场景灯光。
      visual.material ??= mode==='clay' ? new THREE.MeshMatcapMaterial({color:0xc9cdd3,side:THREE.DoubleSide}) : new THREE.MeshBasicMaterial({color:0x22344d,wireframe:true})
      scene.overrideMaterial=visual.material
    }
    renderer.render(scene,camera)
  } finally {
    scene.overrideMaterial=previous
    for (const [mesh,value] of visibility) mesh.visible=value
  }
}

// 先把单帧透明度用作遮罩，避免把相邻拼图格或已合成的洋葱皮一起着色。
export function composeVisual(visual,pass,ctx,camera,time,left,top,w,h,capture) {
  function tint(image,color,alpha) {
    const mask=visual.mask ??= document.createElement('canvas')
    if (mask.width!==w || mask.height!==h) { mask.width=w; mask.height=h }
    const c=mask.getContext('2d')
    c.globalCompositeOperation='copy'
    c.drawImage(image,0,0,w,h)
    c.globalCompositeOperation='source-in'
    c.fillStyle=color; c.fillRect(0,0,w,h)
    ctx.globalAlpha=alpha; ctx.drawImage(mask,0,0); ctx.globalAlpha=1
  }
  ctx.save()
  try {
    ctx.translate(left,top); ctx.beginPath(); ctx.rect(0,0,w,h); ctx.clip()
    for (const layer of pass.ghosts.get(time) ?? []) tint(capture(layer.time),layer.color,layer.alpha)
    const current=capture(time)
    if (visual.mode==='silhouette') tint(current,'#000',1)
    else ctx.drawImage(current,0,0,w,h)
    annotate(ctx,pass,visual.labels,camera,w,h)
  } finally { ctx.restore() }
}

function annotate(ctx,pass,labels,camera,w,h) {
  const project=p=>{
    const q=p.clone().project(camera)
    return [(1+q.x)*w/2,(1-q.y)*h/2]
  }
  const occupied=[]
  ctx.font='bold 11px sans-serif'
  ctx.lineCap='round'
  function line([a,b],[x,y],color,width) {
    ctx.strokeStyle=color; ctx.lineWidth=width
    ctx.beginPath(); ctx.moveTo(a,b); ctx.lineTo(x,y); ctx.stroke()
  }
  function dot([x,y],radius,color) {
    ctx.fillStyle=color; ctx.beginPath(); ctx.arc(x,y,radius,0,Math.PI*2); ctx.fill()
  }
  function badge(id,[x,y],background) {
    if (!(x>=0 && x<=w && y>=0 && y<=h)) return
    const size=ctx.measureText(id).width+8
    for (let i=0;i<=Math.ceil(h/16);i++) for (const sign of [1,-1]) {
      const top=Math.round(y-7+i*16*sign), left=Math.round(Math.max(1,Math.min(w-size-1,x-size/2)))
      if (top<0 || top+15>h || occupied.some(b=>left<b.right && left+size>b.left && Math.abs(top-b.top)<16)) continue
      occupied.push({left,top,right:left+size})
      if (i) line([x,y],[left+size/2,top+7],background,1.5)
      ctx.fillStyle=background; ctx.fillRect(left,top,size,15)
      ctx.fillStyle='#fff'; ctx.fillText(id,left+4,top+11)
      return true
    }
  }
  for (const [i,path] of pass.paths.entries()) {
    const points=path.points.map(project)
    for (let j=1;j<points.length;j++) {
      const speed=path.distances[j-1]/path.max
      line(points[j-1],points[j],'#122035',4)
      line(points[j-1],points[j],`hsl(${215*(1-speed)},95%,62%)`,2)
    }
    for (const p of points) dot(p,1.6,'#113248')
    const p=project(point(path.node))
    dot(p,4,'#113248'); dot(p,2.5,'#fff')
    badge(`T${i+1}`,[p[0],p[1]>19?p[1]-14:p[1]+14],'#086069')
  }
  for (const tag of labels) {
    if (badge(tag.id,project(point(tag.node)),'#182941')) tag.shown=true
  }
}

export function visualReport(visual) {
  const labels=visual.labels.filter(t=>t.shown).map(({node,id})=>({id,name:node.name,uuid:node.uuid}))
  const notes=[...visual.notes]
  for (const [name,frame] of Object.entries(visual.frames)) notes.push(`${name} 取景 visual.frame=${JSON.stringify(frame)}`)
  if (visual.labels.length>labels.length) notes.push(`画外或过密未标 ${visual.labels.length-labels.length} 个方盒，可缩小 focus 或增大画幅。`)
  if (labels.length) notes.push('编号按方盒中心投影（不判断遮挡）：',...labels.map(l=>`${l.id} ${l.name} ${l.uuid}`))
  return {text:notes.join('\n'),data:{frames:visual.frames,labels}}
}
