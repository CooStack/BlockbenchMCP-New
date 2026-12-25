import { mappingKey, resolveMapping } from './first-person.js'
import { mappingCode } from './first-person-code.js'
import { mappingCodecs } from './mapping-help.js'
import { rigReport } from './rig-report.js'
import { cell, objectRows } from './results.js'
import { createCemReader } from './cem.js'
import { projectSaves } from './project-save.js'
import { createJournal } from './context.js'
import { nativeQuery } from './queries.js'

function formatOf(id) {
  if (!Object.hasOwn(Formats, id)) throw Error(`未知格式 ${id}，format 可选 ${Object.keys(Formats).join('、')}`)
  return Formats[id]
}

function snapshot(standalone = false) {
  if (Blockbench.hasFlag('compiling_bbmodel')) throw Error('工程正在保存，请稍后重试')
  try {
    const model = Codecs.project.compile({ raw: true, bitmaps: true, absolute_paths: false, uuids: true })
    if (!model?.meta?.model_format) throw Error('工程快照缺少 meta.model_format')
    // 即便 absolute_paths=false，Blockbench 仍会相对 save_path 写入资源路径。
    if (standalone) {
      for (const item of model.textures ?? []) delete item.relative_path
      for (const item of model.animations ?? []) delete item.path
    }
    return JSON.stringify(model)
  } finally {
    Blockbench.removeFlag('compiling_bbmodel')
  }
}

function changedField(before, after) {
  if (before === after) return
  function stripGroupState(nodes) {
    for (const node of nodes || []) {
      if (typeof node === 'string') continue
      delete node.isOpen
      delete node.selected
      delete node.primary_selected
      stripGroupState(node.children)
    }
  }
  const models = [JSON.parse(before), JSON.parse(after)]
  for (const model of models) {
    stripGroupState(model.groups)
    stripGroupState(model.outliner)
    for (const texture of model.textures || []) delete texture.saved
  }
  const [a, b] = models
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (JSON.stringify(a[key]) !== JSON.stringify(b[key])) return key
  }
}

function projectName(name) {
  return typeof name === 'string' ? name.trim().normalize('NFKC').toLowerCase() : ''
}

function load(model, { uuid, savePath = '', saved = false } = {}) {
  if (!model?.meta?.model_format) throw Error('.bbmodel 缺少 meta.model_format')
  const format = formatOf(model.meta.model_format)
  if (!Array.isArray(model.elements)) throw Error('.bbmodel 的 elements 需为数组')
  if (!model.meta.format_version) throw Error('.bbmodel 缺少 meta.format_version')
  delete model.editor_state
  delete model.history
  const previous = Project
  if (!setupProject(format, uuid) || !Project || Project === previous || (uuid && Project.uuid !== uuid)) {
    throw Error('导入失败：无法创建独立工程标签')
  }
  const project = Project
  Codecs.project.parse(model, '')
  if (Project !== project) throw Error(`导入时标签已切换，用 bb_list 查找 ${project.uuid}`)
  // 自包含模型先按内嵌数据解析，再登记原位保存路径，避免快照恢复时外部资源覆盖内嵌内容。
  project.save_path = savePath
  project.saved = saved
  return project
}

function uvWarning(project) {
  const islands = []
  for (const cube of project.elements) {
    if (cube.type!=='cube') continue
    for (const [side,face] of Object.entries(cube.faces)) {
      if (face.texture===null || !face.uv) continue
      const [u,v,x,y]=face.uv
      if (u===x || v===y) continue
      islands.push({left:Math.min(u,x),right:Math.max(u,x),top:Math.min(v,y),bottom:Math.max(v,y),texture:face.getTexture?.()?.uuid ?? face.texture,label:`${cube.name}.${side}`})
    }
  }
  islands.sort((a,b)=>a.left-b.left)
  for (const [i,a] of islands.entries()) {
    for (let j=i+1;j<islands.length && islands[j].left<a.right-1e-8;j++) {
      const b=islands[j]
      if (a.texture===b.texture && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1e-8) {
        return `UV 重叠示例 ${a.label} ↔ ${b.label}，独立绘制时给两面分配不同的 uv 区域`
      }
    }
  }
}

function inspect(project, {section='summary',offset=0,limit=20,filter=''}={}) {
  if (section !== 'summary') {
    const items = []
    let total = 0
    const query = filter.toLowerCase()
    const include = name => {
      if (!name.toLowerCase().includes(query)) return false
      const index = total++
      return index>=offset && index-offset<limit
    }
    if (section==='codecs') {
      const add = (id,label=id) => { if (include(id)) items.push({id,label}) }
      if (project.format?.animation_codec?.compileFile) add('animations','animations · 游戏动画（GeckoLib/基岩导出时自动烘焙 IK 与约束）')
      if (project.format?.id==='geckolib_model') add('gecko_geometry','gecko_geometry · GeckoLib 几何')
      if (project[mappingKey]) for (const id of mappingCodecs) add(id,`${id} · 同一双视角类 · 1.21.1 NeoForge Mojmap GeckoLib 4.8.4`)
      for (const [id, codec] of Object.entries(Codecs)) {
        if (codec.compile && (id==='project' || codec===project.format.codec || (codec.export_action && Condition(codec.export_action.condition)))) add(id,id)
      }
    } else if (section==='animations') {
      for (const clip of project.animations || []) {
        if (include(clip.name)) items.push({name:clip.name,uuid:clip.uuid,length:clip.length,loop:clip.loop,
          status:project.format.bone_rig ? rigReport(project,clip).text : undefined})
        for (const track of Object.values(clip.animators)) {
          for (const key of track.keyframes || []) {
            const label = `${clip.name}/${track.name}/${key.channel}`
            if (include(label)) items.push({clip:clip.name,track:track.name,channel:key.channel,time:key.time,
              values:key.data_points.map(p=>[p.x,p.y,p.z]),interpolation:key.easing || key.interpolation})
          }
        }
      }
    } else {
      for (const item of (section==='groups' ? project.groups : project.elements) || []) {
        if (section==='uv' && item.type!=='cube') continue
        if (!include(`${item.name} ${item.uuid}`)) continue
        const {name,uuid}=item
        if (section==='uv') {
          const faces=Object.entries(item.faces).map(([side,f])=>({side,uv:f.uv,texture:f.getTexture?.()?.name ?? f.texture,rotation:f.rotation??0}))
          items.push({name,uuid,boxUV:!!item.box_uv,faces})
        } else items.push({name,uuid,type:item.type,parent:item.parent?.name ?? 'root',parentUUID:item.parent?.uuid,
          origin:item.origin,rotation:item.rotation,from:item.from,to:item.to,inflate:item.type==='cube' ? item.inflate??0 : undefined})
      }
    }
    const next = offset+limit<total ? offset+limit : null
    const data = {section,total,offset,next,items}
    const lines=[`${section} · ${items.length}/${total} 条 offset=${offset}${next===null?'':` · 下一页 offset=${next}`}`]
    if (section==='codecs') lines.push(...items.map(item=>item.label))
    if (section==='animations') {
      let previous
      const vector = values => `[${values.map(v=>typeof v==='string' && /^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(v) ? v : cell(v)).join(',')}]`
      for (const item of items) {
        if (item.clip===undefined) {
          lines.push(`${cell(item.name)} ${item.uuid} ${item.length}s ${item.loop}${item.status ? ' · '+item.status : ''}`)
          previous=undefined
          continue
        }
        const label = [item.clip,item.track,item.channel].map(cell).join(' / ')
        if (previous!==label) lines.push(label)
        previous=label
        lines.push(`  ${item.time}s ${item.values.map(vector).join(' → ')} ${item.interpolation}`)
      }
    }
    if (items.length && (section==='groups' || section==='elements')) {
      const keys = ['name','uuid','parent','type','from','to','origin','rotation','inflate'].filter(k=>items.some(item=>item[k]!==undefined))
      lines.push('坐标 XYZ，旋转 °',objectRows(items,keys))
    }
    if (section==='uv') {
      if (items.length) lines.push('面=[u1,v1,u2,v2]，省略零旋转')
      for (const {name,uuid,boxUV,faces} of items) {
        const same=faces.length && faces.every(f=>f.texture===faces[0].texture)
        const layout=faces.map(f=>`${f.side}=${cell(f.uv)}${same?'':`:${cell(f.texture)}`}${f.rotation ? '@'+f.rotation+'°' : ''}`)
        lines.push(`${cell(name)} ${uuid} ${boxUV?'盒式':'逐面'}${same?' texture='+cell(faces[0].texture):''} ${layout.join(' ')}`)
      }
      data.textures=[]
      for (const t of project.textures ?? []) {
        const local=project.format.per_texture_uv_size
        const uv=[local?t.uv_width:project.texture_width,local?t.uv_height:project.texture_height]
        data.textures.push({name:t.name,uuid:t.uuid,width:t.width,height:t.height,uv})
        lines.push(`${cell(t.name)} 位图 ${t.width}×${t.height}，逻辑 UV ${uv.join('×')}`)
      }
      const warning=uvWarning(project)
      if (warning) {data.warning=warning; lines.push(warning)}
    }
    return {text:lines.join('\n'),data}
  }
  const data = {section,name:project.name,format:project.format.id,uvSize:[project.texture_width,project.texture_height]}
  const lines = [`${cell(project.name)} · ${project.format.id} · UV ${data.uvSize.join('×')}`]
  if (project.save_path) {
    data.savePath = project.save_path
    data.saved = project.saved
    lines.push(`保存位置：${project.save_path}${project.saved ? '' : '（有未保存修改）'}`)
  }
  if (project[mappingKey]) lines.push('第一、第三人称共用绑定 · 第三人称仅根轨混合，third_person 的 op:"show" 查驱动，配置与接入查 bb_catalog(name="third_person")')
  for (const [key,label] of [['groups','组'],['elements','元素'],['textures','贴图'],['animations','动画']]) {
    const items=project[key] ?? [], names=items.slice(0,24).map(item=>item.name)
    data[key]={total:items.length,names}
    const more=key==='textures'?'bb_call(kind="resource",name="textures")':`bb_inspect(section="${key}"${key==='animations'?'':',offset=24'})`
    if (items.length) lines.push(`${label} ${items.length} · ${names.map(cell).join(', ')}${items.length>24?` … 另 ${items.length-24} 项，${more}`:''}`)
  }
  if (project.format.bone_rig && project.format.animation_mode) {data.rig=rigReport(project).text; lines.push(data.rig)}
  return {text:lines.join('\n'),data}
}

function list(records) {
  const projects = ModelProject.all.map(({ uuid, name, format, elements, [mappingKey]:mapping }) => ({ uuid, name, format: format.id, count:elements.length, revision:records[uuid]?.version, ...(mapping && format.id==='geckolib_model' && {firstPerson:true}) }))
  const formats = Object.keys(Formats)
  const rows = projects.map(p => `${p.uuid} ${cell(p.name)} (${p.format})${p.uuid===Project?.uuid?' [当前]':''}${p.firstPerson?' [第一、第三人称]':''} · ${p.count} 个元素`)
  const hidden=Boolean(globalThis.document?.hidden)
  return { projects, current: Project?.uuid ?? null, hidden, formats, text: `${rows.join('\n') || '暂无打开的工程'}\n可用格式 ${formats.join(', ')}` }
}

function exportFile(codec) {
  if (mappingCodecs.includes(codec)) return mappingCode(resolveMapping())
  if(codec==='animations') {
    const data=Project.format.animation_codec?.compileFile?.(Project.animations)
    if(!data)throw Error(`${Project.format.id} 无法导出 codec=animations`)
    return typeof data==='string'?data:JSON.stringify(data,null,2)
  }
  if(codec==='gecko_geometry' && Project.format.id==='geckolib_model') {
    const data=Codecs.bedrock.compile()
    return typeof data==='string'?data:JSON.stringify(data,null,2)
  }
  if (!Object.hasOwn(Codecs, codec) || typeof Codecs[codec].compile !== 'function') throw Error(`codec=${codec} 不可用，用 bb_inspect(section="codecs") 查看导出格式`)
  const target = Codecs[codec]
  if (target !== Project.format.codec && (!target.export_action || !Condition(target.export_action.condition))) {
    throw Error(`${Project.format.id} 无法导出 codec=${codec}，用 bb_inspect(section="codecs") 查看可用格式`)
  }
  const file = target.compile()
  if (typeof file !== 'string') throw Error(`codec=${codec} 输出非文本数据，保存工程用 codec=project`)
  return file
}

// 同一进程的所有项目共享 Blockbench 的 Project、Undo 和动画时间轴。
let serial = Promise.resolve()

export function createRouter({ fs, dir, handlers, debug=false, onDispose }) {
  const cem = createCemReader()
  const journal = createJournal()
  // 仅缓存写入附带的预览，回执对象定位到原请求；图片不进入持久化快照。
  const previews = new Map()
  let rendering
  function cachePreview(receipt, { image, text }) {
    if (image?.length > 4 * 1024 * 1024) return
    previews.set(receipt, { image, text })
    if (previews.size > 8) previews.delete(previews.keys().next().value)
  }

  async function preview(result, committed, { firstPerson, thirdPerson, rigPreview } = {}) {
    try {
      const options = rigPreview ?? (thirdPerson ? {thirdPerson:true,hand:'both',width:512,height:512}
        : firstPerson ? {firstPerson:true,hand:'both',...firstPerson}
        : {width:512,height:512,fitHeight:true,columns:3,views:{front:[0,0,-1],iso:[1,0.65,-1],rear:[-1,0.35,1]}})
      const sheet=await handlers.render(options)
      if (committed && !sheet?.image) throw Error('未返回图片')
      result.image=sheet.image
      if (sheet.diagnostics && !result.text.includes(sheet.diagnostics)) result.text+=`\n${sheet.diagnostics}`
    } catch(error) {
      result.text+=`\n${committed ? '编辑已提交，' : ''}${thirdPerson?'第三人称':firstPerson?'第一人称':rigPreview?'骨架':''}预览失败：${error.message}（用 bb_render 重新取图）`
    }
  }
  fs.mkdirSync(dir, { recursive: true })
  const path = `${dir}/router-state.json`
  let state = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path, 'utf8')) : { projects: {}, receipts: {}, active: {} }
  const saves = projectSaves(fs, dir)
  const pendingExports = new WeakMap()
  const deferredAssets = new WeakSet()
  const defaultPaths = new WeakMap()
  const capture = () => snapshot(!!state.projects[Project.uuid]?.createdBy)
  const recoverable = new Set(Object.keys(state.projects).filter(id => !ModelProject.all.some(p => p.uuid === id)))
  function prepare(project, content, fresh, result) {
    const original = project.save_path
    try { saves.prepare(project, content, fresh) }
    catch (error) {
      const message = `设置默认保存位置失败：${error.message}`
      if (result) result.text += `\n${message}`
      else Blockbench.showQuickMessage?.(message)
    }
    if (!original && project.save_path) defaultPaths.set(project, project.save_path)
  }
  if (onDispose && Blockbench.on) {
    const listener = Blockbench.on('select_project', ({project}) => {
      if (deferredAssets.delete(project)) prepare(project, state.projects[project.uuid].content, false)
    })
    onDispose(() => listener?.delete())
  }
  // 插件重载时修复旧标签，保留用户现有的保存路径和未保存状态。
  let migrated = false
  for (const project of ModelProject.all) {
    const record = state.projects[project.uuid]
    if (record?.createdBy) {
      prepare(project, record.content, false)
      if (defaultPaths.has(project) || (!record.savePath && saves.draft(project, project.save_path))) {
        record.agentPath = record.savePath = project.save_path
        defaultPaths.delete(project)
        migrated = true
      }
      // 动画编译依赖全局 Project；重载时不切换用户正在编辑的标签。
      if (project !== Project) deferredAssets.add(project)
    }
    if (!project.save_path && record?.savePath === undefined && record?.source &&
        !ModelProject.all.some(other => other.save_path === record.source)) project.save_path = record.source
  }
  if (migrated) commit(state)

  function commit(next) {
    fs.writeFileSync(path + '.tmp', JSON.stringify(next), { encoding: 'utf8', mode: 0o600, flush: true })
    fs.renameSync(path + '.tmp', path)
    state = next
  }

  function remember(next,key,receipt) {
    next.receipts[key]=receipt
    const keys=Object.keys(next.receipts)
    if (keys.length>2048) delete next.receipts[keys[0]]
  }

  function unavailable(project) {
    return {project,closed:true,error:true,text:`工程 ${project} 已关闭，用 bb_list 查看打开的标签`}
  }

  function checkDuplicate(model, source) {
    const name = projectName(model.name)
    const ids = new Set([...(model.elements ?? []), ...(model.groups ?? [])].map(item => item.uuid).filter(Boolean))
    const matches = ModelProject.all.filter(p =>
      (source && (state.projects[p.uuid]?.source === source || p.save_path === source)) ||
      (name && projectName(p.name) === name) ||
      p.elements?.some(item => ids.has(item.uuid)) || p.groups?.some(item => ids.has(item.uuid)))
    if (!matches.length) return
    if (matches.length === 1) select(matches[0].uuid, false)
    throw Error(`匹配到已有工程，未新建标签。用 bb_attach 绑定：${matches.map(p=>`${p.name} (${p.uuid})`).join('、')}`)
  }

  function select(id, recover = recoverable.has(id)) {
    let project = ModelProject.all.find(p => p.uuid === id)
    if (!project && recover && Object.hasOwn(state.projects,id)) {
      const record = state.projects[id]
      const model = JSON.parse(record.content)
      const savePath = record.savePath ?? record.source
      checkDuplicate(model, savePath || record.source)
      project = load(model, { uuid: id, savePath })
      if (record.createdBy) prepare(project, record.content, false)
    }
    if (!project) throw Error(`工程 ${id} 未打开，用 bb_list 查看可绑定的 UUID`)
    recoverable.delete(id)
    if (Project !== project) project.select()
    if (Project !== project || project.selected === false || !ModelProject.all.includes(project)) throw Error(`无法选中工程 ${id}`)
    return project
  }

  async function execute({ owner, id, op, args = {} }, write) {
    if (![owner, id].every(v => typeof v === 'string' && v.length)) throw Error('owner 和请求 id 需为非空字符串')
    if (op === 'list') return list(state.projects)
    if (op==='catalog' && !args.project) return handlers.catalog(args)
    if (op==='saved') {
      const p = ModelProject.all.find(item => item.uuid === args.project)
      const pending = pendingExports.get(p)
      const record = state.projects[args.project]
      if (!pending || pending.owner !== owner || pending.id !== args.exportId) throw Error('导出回执已失效，未切换保存位置')
      pendingExports.delete(p)
      if (p.save_path !== pending.original || record.version !== pending.version || Project?.locked || globalThis.Undo?.current_save ||
          ModelProject.all.some(other => other !== p && other.save_path === args.path) || fs.readFileSync(args.path,'utf8') !== pending.file) {
        throw Error('工程或文件已变化，未切换保存位置')
      }
      select(p.uuid, false)
      if (changedField(record.content, capture()) !== undefined) throw Error('导出后工程有修改，未切换保存位置')
      if (pending.animations) {
        for (const clip of p.animations) {
          if (!saves.draft(p, clip.path) && clip.path) continue
          clip.path = args.path
          clip.saved = true
          clip.saved_name = clip.name
        }
        return {text:'已绑定动画保存位置'}
      }
      const next = {...record,savePath:args.path,agentPath:args.path}
      commit({...state,projects:{...state.projects,[p.uuid]:next}})
      p.save_path = args.path
      p.saved = true
      return {text:'已绑定工程保存位置'}
    }
    const opening = op==='create' || op==='load'
    const binding = opening || op==='attach'
    if (Project?.locked) throw Error(`工程 ${Project.name} 已锁定`)
    if (globalThis.Undo?.current_save) throw Error('编辑进行中，完成后重试')
    if (op==='focus') {
      select(args.project, false)
      return list(state.projects)
    }
    if (op==='preview') {
      const project=Project
      if (!project || project.uuid!==args.project || !ModelProject.all.includes(project)) throw Error('当前标签已变化')
      const result={text:project.name,project:project.uuid}
      if (args.firstPerson && args.thirdPerson) throw Error('面板预览每次只能选择一个视角')
      if (project.elements.length || args.firstPerson===true || args.thirdPerson===true) await preview(result,false,{firstPerson:args.firstPerson===true,thirdPerson:args.thirdPerson===true})
      if (Project!==project || !ModelProject.all.includes(project)) throw Error('当前标签已变化')
      return result
    }
    const key = JSON.stringify([owner, id])
    const receipt = state.receipts[key]
    if (receipt) {
      if (receipt.op !== op || (args.project && args.project !== receipt.project)) throw Error(`请求 id ${id} 已用于 ${receipt.op}，工程 ${receipt.project}`)
      const { op: _, hasPreview, firstPerson, rigPreview, ...result } = receipt
      if (receipt.closed || !receipt.revision) return result
      if (!recoverable.has(receipt.project) && !ModelProject.all.some(p=>p.uuid===receipt.project)) return unavailable(receipt.project)
      const live=select(receipt.project)
      if (opening) result.opened=true
      const record=state.projects[receipt.project]
      let current=record?.version===Number(receipt.revision)
      if (hasPreview) {
        const cached=previews.get(receipt)
        if (current && cached) {
          // 手改未必已推进版本；无法核验时也只返回原提交信息。
          try { current=!globalThis.Undo?.current_save && !Project?.locked && changedField(record.content,capture())===undefined }
          catch { current=false }
        }
        if (current && cached) Object.assign(result,cached)
        else result.text+='\n原自动预览不可用，用 bb_render 获取当前工程画面。'
      }
      if (!ModelProject.all.includes(live)) return unavailable(receipt.project)
      if (!current) {
        result.text=`历史回执（版本 ${receipt.revision}），用 bb_inspect 读取最新版本\n${result.text}`
      }
      return result
    }
    let project
    const model = op==='load' ? JSON.parse(args.content) : undefined
    if (opening) checkDuplicate(model ?? {name:args.name}, args.source)
    if (op === 'create') {
      if (!args.name?.trim()) throw Error('bb_create.name 需要非空工程名')
      const before = Project
      if (!newProject(formatOf(args.format ?? 'free')) || !Project || Project === before) throw Error(`创建工程 ${args.name} 失败（format=${args.format ?? 'free'}）`)
      project = Project
      project.name = args.name
    } else if (op === 'load') {
      project = load(model, { savePath: args.source, saved: Boolean(args.source) })
    } else {
      const projectId = args.project ?? state.active[owner]
      const record = Object.hasOwn(state.projects, projectId) && state.projects[projectId]
      if (!binding && !record?.owners?.includes(owner)) throw Error('工程未绑定，向 bb_attach 传入 project UUID')
      const resume = write && record && args.revision===String(record.version) && !args.shared
      project = select(projectId, resume || recoverable.has(projectId))
    }
    const uuid = project.uuid
    const isOpen=()=>Boolean(uuid) && project.uuid===uuid && ModelProject.all.includes(project)
    const isCurrent=()=>Project===project && project.selected!==false && isOpen()
    function interrupted() {
      const failure=isOpen()
        ? {project:uuid,error:true,text:`执行时标签已切换，用 bb_attach(project="${uuid}") 核对操作结果`}
        : unavailable(uuid)
      if (binding || write) {
        const next={...state,receipts:{...state.receipts}}
        remember(next,key,{op,...failure})
        commit(next)
      }
      return failure
    }
    if (!isCurrent()) return interrupted()
    const prior = state.projects[uuid]
    let content = capture()
    const field = prior && changedField(prior.content, content)
    let version = prior?.version ?? 0
    function advance(event, field) {
      version++
      if (debug) console.debug('[blockbench_new] revision', {project:uuid,version,event,field,op,id,owner})
    }
    if (!prior) advance('bind')
    else if (field!==undefined) advance('external',field)
    let result
    if (binding || op === 'inspect') {
      result = inspect(project, args)
      if (op==='create' && args.plan) {
        try {
          result = await handlers.edit(args.plan)
        } catch (error) {
          result = {error:true,partial:true,text:`批量建模未完成：${error.message}\n工程已绑定，用 bb_edit 修正`}
        }
        if (!isCurrent()) return interrupted()
        content = capture()
      }
    } else if (op === 'export') {
      const isProject = !args.codec || args.codec==='project'
      result = { text: `已导出 ${project.name}`, file: isProject ? content : exportFile(args.codec) }
      if (!isProject) {
        const after=capture()
        const exported=changedField(content, after)
        if(exported!==undefined) advance('export',exported)
        content=after
      }
      const managed = !project.save_path || project.save_path===prior.agentPath
      const animations = args.codec==='animations' && project.format.animation_files && project.animations.some(c=>!c.path || saves.draft(project,c.path))
      if (args.path && prior.createdBy===owner && ((isProject && managed) || animations)) {
        result.bindSave = true
        pendingExports.set(project, {owner,id,version,original:project.save_path,file:result.file,animations})
      }
    } else {
      if (!Object.hasOwn(handlers, op) || typeof handlers[op] !== 'function') throw Error(`未知操作 op=${op}`)
      if (write && (field!==undefined || args.revision !== String(version))) {
        const reason = args.revision == null ? '缺少 revision' : `版本冲突（收到 ${args.revision}，当前 ${version}）`
        const data = {code:args.revision==null?'REVISION_REQUIRED':'REVISION_MISMATCH',received:args.revision,field,written:false}
        return { error:true, project:uuid, revision:String(version), data,
          text:`${reason}，未写入。用 bb_inspect 查看${field ? ` ${field} 的` : ''}最新改动，核对后用新 revision 提交。` }
      }
      if (op==='call' && args.shared && write) {
        const uncertain = {op,project:uuid,revision:String(version),error:true,text:`${args.name} 缺少完成回执，先核对编辑器和输出文件`}
        commit({...state,receipts:{...state.receipts,[key]:uncertain}})
      }
      if (op==='call' && args.name==='close_draft' && write) {
        const own=prior.createdBy===owner || Object.entries(state.receipts).some(([k,r])=>r.op==='create' && r.project===uuid && JSON.parse(k)[0]===owner)
        if(!args.shared) throw Error('close_draft 需 shared:true')
        if(args.args?.confirm!==uuid || args.args?.name!==project.name) throw Error('close_draft 的 args.name 和 args.confirm 需与工程名和 UUID 一致')
        const managed = prior.agentPath===project.save_path && (saves.draft(project,project.save_path) ||
          (project.save_path && project.saved && fs.readFileSync(project.save_path,'utf8')===content))
        if((project.save_path && !managed) || !own || prior.owners.length!==1) throw Error('close_draft 仅限自己创建且独占的草稿')
        await project.close(true)
        if(ModelProject.all.includes(project))throw Error(`草稿 ${project.name} 仍处于打开状态`)
        const next={...state,projects:{...state.projects},active:{...state.active},receipts:{...state.receipts}}
        delete next.projects[uuid]
        if(next.active[owner]===uuid)delete next.active[owner]
        remember(next,key,{op,project:uuid,closed:true,text:'草稿已关闭'})
        commit(next)
        return {closed:true,text:'草稿已关闭',project:uuid}
      }
      const meta = op==='call' ? {revision:String(version),changes:since=>journal.read(project,since,version,prior,content)} : undefined
      result = await handlers[op](args,owner,meta)
      if (!isCurrent()) return interrupted()
      if (write && (!result.error || result.partial)) {
        content = capture()
        if (op!=='call') advance('write')
        else {
          const modified=changedField(prior.content, content)
          if (modified!==undefined) advance('native',modified)
        }
      }
    }
    const show = op==='edit' || (op==='create' && args.plan) || (op==='call' && args.name==='curve' && args.args?.op==='create' && write)
    if (show && !result.error && project.elements?.length) {
      const warning=uvWarning(project)
      if (warning) result.text+=`\n${warning}`
    }
    const firstPerson = result.firstPersonPreview
    const rigPreview = result.rigPreview
    delete result.firstPersonPreview
    delete result.rigPreview
    const autoPreview = (rigPreview || firstPerson || (show && args.preview!==false && project.elements?.length)) && !result.error && handlers.render
    if (!isCurrent()) return interrupted()
    if (op==='create' || (write && prior?.createdBy && (!result.error || result.partial))) {
      prepare(project, content, op==='create', result)
      if (op==='create' && project.save_path) result.text += `\n草稿保存位置：${project.save_path}`
    }
    if (opening) {
      result.opened=true
      result.text+=`\n已打开 ${project.name} · ${project.elements.length} 个元素`
    }
    if (binding && !result.error && !prior?.owners?.includes(owner)) {
      if (!args.plan?.curves?.length) result.text+='\n方盒拟合参数：bb_catalog(name="curve")'
      if (project.format.bone_rig && project.format.animation_mode && !project[mappingKey]) {
        if (args.plan) result.text+=`\n${rigReport(project).text}`
        result.text+='\n可动实体和机构先设 groups.parent/origin。打键前用 bb_call(name="constraint") 查改持续联动和限位；末端落点用 rig 建 IK 并给 controller 打位置键。见 bb_help(topic="motion")。'
      }
    }
    const response = { ...result, project: uuid, revision: String(version) }
    const savePath = project.save_path || ''
    if (binding || write || prior?.content !== content || prior?.savePath !== savePath) {
      const owners = [...new Set([...(prior?.owners || []), owner])]
      const createdBy=op==='create'?owner:prior?.createdBy
      const source=op==='load'?args.source:prior?.source
      const agentPath = prior?.agentPath===savePath || defaultPaths.get(project)===savePath ? savePath : undefined
      defaultPaths.delete(project)
      const next = { projects: { ...state.projects, [uuid]: { owners, version, content, createdBy, source, savePath, agentPath } }, receipts: { ...state.receipts }, active: { ...state.active } }
      if (binding) next.active[owner] = uuid
      if (binding || write) {
        const hasPreview=!!(autoPreview || (op==='call' && args.name==='batch' && response.image))
        const receipt={ op, hasPreview, text: response.text, project: uuid, revision: response.revision, opened:response.opened, error: response.error, partial:response.partial }
        // 回执不可持有会继续被编辑的顶点、纹理或骨骼对象。
        if (response.data!==undefined) receipt.data=JSON.parse(JSON.stringify(response.data))
        if (response.truncated) receipt.truncated=true
        remember(next,key,receipt)
      }
      // 先提交版本和去重回执，避免断线或预览中途退出后重做写入。
      commit(next)
      if (prior && prior.version !== version) {
        try { journal.record(project,prior,version,content) }
        catch (error) { console.warn('[blockbench_new] 增量记录未写入',error) }
      }
      const saved=next.receipts[key]
      if (autoPreview) {
        rendering={key,op,project:uuid,response:{...response}}
        try { await preview(response,true,{firstPerson,rigPreview}) }
        finally { rendering=undefined }
        if (!isCurrent()) return interrupted()
      }
      if (saved?.hasPreview) cachePreview(saved,response)
    }
    return response
  }

  return request => {
    // 公共目录不访问 Project，也不应让网络延迟占住编辑器队列。
    if (request.op==='cem') {
      if (![request.owner, request.id].every(v => typeof v === 'string' && v.length)) return Promise.resolve({error:true,text:'owner 和请求 id 需为非空字符串'})
      return cem(request.args).catch(error => ({error:true,text:error.message}))
    }
    // 正在取图时，只读同一写入的已提交回执，不碰编辑器或等待渲染队列。
    if (rendering && rendering.key===JSON.stringify([request.owner,request.id])) {
      const {op,project,response}=rendering
      if (request.op!==op || (request.args?.project && request.args.project!==project)) {
        return Promise.resolve({error:true,text:`请求 id ${request.id} 已用于 ${op}，工程 ${project}`})
      }
      if (!ModelProject.all.some(p=>p.uuid===project)) return Promise.resolve(unavailable(project))
      return Promise.resolve({...response,text:`${response.text}\n编辑已提交，自动预览仍在生成，可用 bb_render 另取画面。`})
    }
    const work = serial.then(async () => {
      const previous = Project
      const {op,args}=request
      const write = op === 'edit' || op === 'motion' || (op==='call' && (args?.kind ?? 'tool')==='tool' && !nativeQuery(args?.name,args?.args))
      const restore = !write && !['create','load','attach','focus'].includes(op)
      try {
        return await execute(request,write)
      } finally {
        if (restore && previous && Project !== previous && ModelProject.all.includes(previous)) previous.select()
      }
    })
    serial = work.catch(error => ({ error: true, text: error.message || String(error) }))
    return serial
  }
}
