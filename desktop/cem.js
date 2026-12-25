// CEM Template Loader 的公开数据镜像。只读 JSON，不加载插件、贴图或表达式。
const sources = [
  'https://raw.githubusercontent.com/ewanhowell5195/wynem/main/src/assets/json/cem_template_models.json',
  'https://wynem.com/assets/json/cem_template_models.json'
]
const label = value => typeof value === 'string' ? value.replace(/[^a-zA-Z0-9 ._()-]/g,'').slice(0,80).trim() : ''

async function download(fetchData, url) {
  const response = await fetchData(url, {credentials:'omit', redirect:'error', referrerPolicy:'no-referrer', signal:AbortSignal.timeout(6000)})
  if (!response.ok) throw Error(`HTTP ${response.status}`)
  const reader = response.body.getReader(), decoder = new TextDecoder()
  let bytes=0, text=''
  for (;;) {
    const {done,value} = await reader.read()
    if (done) break
    bytes += value.byteLength
    if (bytes > 4*1024*1024) {
      await reader.cancel()
      throw Error('目录超过 4 MiB')
    }
    text += decoder.decode(value,{stream:true})
  }
  return JSON.parse(text+decoder.decode())
}

async function catalog(fetchData) {
  const failures=[]
  for (const url of sources) {
    try {
      const {version,categories,models} = await download(fetchData,url)
      const index = new Map()
      for (const category of categories) {
        if (category.type) continue
        for (const base of category.entities) {
          if (base.type) continue
          for (const entry of [base,...base.variants ?? []]) {
            const id=entry.id, key=entry.model ?? base.model ?? base.id
            if (!id || label(id)!==id || index.has(id) || !Object.hasOwn(models,key)) continue
            const model=models[key]?.model
            if (typeof model==='string') index.set(id,{id,category:label(category.name),name:label(entry.name),model})
          }
        }
      }
      if (!index.size) throw Error('空目录')
      return {index,source:`CEM Template Loader · Models v${label(version)} · ${url}`}
    } catch (e) {
      failures.push(e instanceof SyntaxError ? '无效 JSON' : e.message)
    }
  }
  throw Error(`CEM 目录不可用：${failures.join('；')}`)
}

// 仅画每个部件的汇总包围框；不实例化方盒、骨骼或纹理。
function diagram(parts) {
  if (!globalThis.document || !globalThis.THREE) return
  const bounds=new THREE.Box3(), frames=[]
  for (const {lo,hi,matrix,pivot} of parts) {
    bounds.expandByPoint(pivot)
    if (!matrix || !lo.every(Number.isFinite)) continue
    const box=new THREE.Box3(new THREE.Vector3(...lo),new THREE.Vector3(...hi)).applyMatrix4(matrix)
    bounds.union(box)
    frames.push(box)
  }
  const size=bounds.getSize(new THREE.Vector3()), center=bounds.getCenter(new THREE.Vector3())
  const extent=Math.max(size.x,size.y,size.z)
  if (!Number.isFinite(extent) || !extent) return
  const canvas=document.createElement('canvas')
  canvas.width=760; canvas.height=420
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#18222f'; ctx.fillRect(0,0,760,420)
  ctx.font='15px sans-serif'; ctx.textAlign='center'
  for (const [axis,x,title] of [['x',190,'正视 · XY'],['z',570,'侧视 · ZY']]) {
    ctx.fillStyle='#e5edf6'; ctx.fillText(title,x,29)
    const px=n=>Math.round(n/extent*80)*4
    for (const [i,box] of frames.entries()) {
      const hue=i*137%360
      const rect=[x+px(box.min[axis]-center[axis]),220-px(box.max.y-center.y),Math.max(2,px(box.max[axis]-box.min[axis])),Math.max(2,px(box.max.y-box.min.y))]
      ctx.fillStyle=`hsla(${hue},70%,60%,.24)`; ctx.fillRect(...rect)
      ctx.strokeStyle=`hsl(${hue},75%,74%)`; ctx.strokeRect(...rect)
    }
    ctx.fillStyle='#ffdd69'; ctx.strokeStyle='#18222f'; ctx.lineWidth=1.5
    for (const {pivot} of parts) {
      ctx.beginPath()
      ctx.arc(x+px(pivot[axis]-center[axis]),220-px(pivot.y-center.y),3.5,0,Math.PI*2)
      ctx.fill(); ctx.stroke()
    }
  }
  return canvas.toDataURL('image/png').slice('data:image/png;base64,'.length)
}

function partsOf(entry) {
  let model
  try { model=JSON.parse(entry.model) } catch { throw Error('CEM 模型 JSON 无效') }
  if (!Array.isArray(model?.models)) throw Error('缺少 CEM 部件列表')
  const parts=[]
  let longest=0
  function visit(node,parent,depth) {
    if (depth>32 || parts.length>=4096) throw Error('CEM 层级或部件数异常')
    const name=label(node.id)||label(node.part)||`part_${parts.length+1}`
    const boxes=node.boxes ?? [], uv=new Set()
    const lo=[Infinity,Infinity,Infinity], hi=[-Infinity,-Infinity,-Infinity]
    for (const box of boxes) {
      const c=box.coordinates
      if (!Array.isArray(c) || c.length!==6 || !c.every(Number.isFinite)) throw Error('CEM 尺寸无效')
      for (let i=0;i<3;i++) {
        lo[i]=Math.min(lo[i],c[i],c[i]+c[i+3])
        hi[i]=Math.max(hi[i],c[i],c[i]+c[i+3])
      }
      if (Array.isArray(box.textureOffset)) uv.add('盒式')
      if (Object.keys(box).some(k=>/^uv(East|West|Up|Down|North|South)$/.test(k))) uv.add('逐面')
    }
    const span=boxes.length ? hi.map((end,i)=>end-lo[i]) : null
    if (span) longest=Math.max(longest,...span)
    const rotation=node.rotate ?? [0,0,0]
    if (!Array.isArray(rotation) || rotation.length!==3 || !rotation.every(Number.isFinite)) throw Error('CEM 旋转无效')
    const mirror=label(node.mirrorTexture)
    const part={name,parent:parent?.name,lo,hi,span,rotation:rotation.map(a=>Math.round(a/5)*5),count:boxes.length,uv:[...uv].join('/')+(mirror?` 镜像${mirror}`:'')}
    if (globalThis.THREE && globalThis.document) {
      // JEM 根盒已在模型空间；一级子件以模型原点为基准，更深层相对父件。
      const t=node.translate ?? [0,0,0]
      if (!Array.isArray(t) || t.length!==3 || !t.every(Number.isFinite)) throw Error('CEM 位移无效')
      const turn=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rotation.map(a=>a*Math.PI/180),'ZYX'))
      const shift=sign=>new THREE.Matrix4().makeTranslation(...t.map(v=>sign*v))
      part.matrix=parent ? parent.matrix.clone().multiply(shift(1)).multiply(turn) : shift(-1).multiply(turn).multiply(shift(1))
      part.pivot=(parent ? new THREE.Vector3() : new THREE.Vector3(...t).negate()).applyMatrix4(part.matrix)
    }
    parts.push(part)
    for (const child of node.submodels ?? []) visit(child,part,depth+1)
    if (node.submodel) visit(node.submodel,part,depth+1)
  }
  for (const part of model.models) visit(part,'',0)
  const size=model.textureSize
  const atlas=Array.isArray(size) && size.length===2 && size.every(Number.isFinite) ? size.join('×') : '未标明'
  const rows=parts.map(({name,parent,span,rotation,count,uv})=>{
    const ratio=span && longest ? span.map(x=>Math.round(100*x/longest)).join(':') : '—'
    return `${parent?parent+' → ':''}${name} · ${count}盒 · ${ratio} · ${rotation.join('/')}° · ${uv || '—'}`
  })
  return {rows,image:diagram(parts),header:`${entry.id} · ${entry.category} · UV ${atlas}\n各部件自身局部包围盒 XYZ（不含子件，全体最长边归一为100）· CEM 静态 rotate XYZ 约值 · UV 类型`}
}

export function createCemReader(fetchData=(...args)=>fetch(...args)) {
  let pending
  return async ({query='',id='',offset=0,limit=20}={})=>{
    if (typeof query!=='string' || typeof id!=='string' || (query.trim() && id.trim())) throw Error('query 与 id 请择一传入字符串')
    if (!Number.isSafeInteger(offset) || offset<0 || !Number.isInteger(limit) || limit<1 || limit>40) throw Error('offset 需为非负整数，limit 为 1–40 整数')
    pending ??= catalog(fetchData).catch(error=>{pending=undefined; throw error})
    const {index,source}=await pending
    let header,rows,image
    if (id.trim()) {
      const entry=index.get(id.trim().toLowerCase())
      if (!entry) throw Error('未找到 CEM 标识，请先用 query 检索')
      ;({header,rows,image}=partsOf(entry))
      if (image) header+='\n静态部件包围框示意，黄点为轴心，不含动画与膨胀。'
    } else {
      const normalize=s=>s.toLowerCase().replace(/[_ -]+/g,' ')
      const needle=normalize(query.trim())
      header='按 id 查看结构、比例、静态姿态与 UV 概况'
      rows=[...index.values()].filter(x=>[x.id,x.name,x.category].some(s=>normalize(s).includes(needle)))
        .map(x=>`${x.id} · ${x.category}${x.name?' · '+x.name:''}`)
    }
    const next=offset+limit<rows.length?` · nextOffset=${offset+limit}`:''
    return {text:[source,header,`共 ${rows.length} 项${next}`,...rows.slice(offset,offset+limit)].join('\n'),...(image && {image,mimeType:'image/png'})}
  }
}
