function formatOf(id) {
  if (!Object.hasOwn(Formats, id)) throw Error(`未知格式 ${id}，format 可选 ${Object.keys(Formats).join('、')}`)
  return Formats[id]
}

function snapshot() {
  if (Blockbench.hasFlag('compiling_bbmodel')) throw Error('工程正在保存，请稍后重试')
  try {
    const model = Codecs.project.compile({ raw: true, bitmaps: true, absolute_paths: false, uuids: true })
    if (!model?.meta?.model_format) throw Error('工程快照缺少 meta.model_format')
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

function load(model, uuid) {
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
  Project.saved = false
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
    const entries = []
    const matches = s => s.toLowerCase().includes(filter.toLowerCase())
    const add = (name, line) => { if (matches(name)) entries.push(line) }
    if (section==='codecs') {
      for (const [id, codec] of Object.entries(Codecs)) {
        if (codec.compile && (id==='project' || codec===project.format.codec || (codec.export_action && Condition(codec.export_action.condition)))) add(id,id)
      }
    } else if (section==='animations') {
      for (const clip of project.animations || []) {
        add(clip.name, `${clip.name} ${clip.uuid} ${clip.length}s ${clip.loop}`)
        for (const track of Object.values(clip.animators)) {
          for (const key of track.keyframes || []) {
            const label = `${clip.name}/${track.name}/${key.channel}`
            const values = key.data_points.map(p=>[p.x,p.y,p.z].join(',')).join(' → ')
            add(label,`${label} ${key.time}s ${values} ${key.easing || key.interpolation}`)
          }
        }
      }
    } else {
      for (const item of (section==='groups' ? project.groups : project.elements) || []) {
        const label = `${item.name} ${item.uuid}`
        if (section==='uv') {
          if (item.type==='cube') {
            const faces=Object.entries(item.faces)
            const layout=faces.map(([side,f])=>`${side}=${f.uv}`).join(' ')
            const materials=faces.map(([side,f])=>`${side}=${f.getTexture?.()?.name ?? f.texture}${f.rotation ? '@'+f.rotation+'°' : ''}`)
            add(label,`${label} ${layout} · ${item.box_uv?'盒式':'逐面'} ${materials.join(' ')}`)
          }
        } else add(label,`${label} parent=${item.parent?.name || 'root'} pivot=${item.origin} rot=${item.rotation}`+(item.from ? ` ${item.from} → ${item.to}` : '')+(item.type==='cube' ? ` inflate=${item.inflate ?? 0}` : ''))
      }
    }
    const lines=[`${section} · 共 ${entries.length} 条，offset=${offset}`, ...entries.slice(offset,offset+limit)]
    if (section==='uv') {
      for (const t of project.textures ?? []) {
        const local=project.format.per_texture_uv_size
        lines.push(`${t.name} 位图 ${t.width}×${t.height}，逻辑 UV ${local?t.uv_width:project.texture_width}×${local?t.uv_height:project.texture_height}`)
      }
      const warning=uvWarning(project)
      if (warning) lines.push(warning)
    }
    return lines.join('\n')
  }
  const names = items => items.slice(0, 24).map(x => x.name).join(', ') + (items.length > 24 ? ' …' : '')
  const lines = [`${project.name} · ${project.format.id} · ${project.texture_width}×${project.texture_height}`]
  for (const [label, items] of [['组', project.groups], ['元素', project.elements], ['贴图', project.textures], ['动画', project.animations]]) {
    if (items?.length) lines.push(`${label} ${items.length} · ${names(items)}`)
  }
  return lines.join('\n')
}

function list(records) {
  const projects = ModelProject.all.map(({ uuid, name, format, elements }) => ({ uuid, name, format: format.id, count:elements.length, revision:records[uuid]?.version }))
  const formats = Object.keys(Formats)
  const rows = projects.map(p => `${p.uuid} ${p.name} (${p.format})${p.uuid===Project?.uuid?' [当前]':''}`)
  const hidden=Boolean(globalThis.document?.hidden)
  return { projects, current: Project?.uuid ?? null, hidden, formats, text: `${rows.join('\n') || '暂无打开的工程'}\n可用格式 ${formats.join(', ')}` }
}

function exportFile(codec = 'project') {
  if (codec === 'project') return snapshot()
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

export function createRouter({ fs, dir, handlers, debug=false }) {
  async function preview(result, committed=false) {
    try {
      const sheet=await handlers.render({width:512,height:512,fitHeight:true,columns:3,views:{front:[0,0,-1],iso:[1,0.65,-1],rear:[-1,0.35,1]}})
      result.image=sheet.image
    } catch(error) {
      result.text+=`\n${committed ? '编辑已提交，' : ''}预览失败：${error.message}（用 bb_render 重新取图）`
    }
  }
  fs.mkdirSync(dir, { recursive: true })
  const path = `${dir}/router-state.json`
  let state = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path, 'utf8')) : { projects: {}, receipts: {}, active: {} }
  const recoverable = new Set(Object.keys(state.projects).filter(id => !ModelProject.all.some(p => p.uuid === id)))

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
      const model = JSON.parse(state.projects[id].content)
      checkDuplicate(model, state.projects[id].source)
      project = load(model, id)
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
      if (project.elements.length) await preview(result)
      if (Project!==project || !ModelProject.all.includes(project)) throw Error('当前标签已变化')
      return result
    }
    const key = JSON.stringify([owner, id])
    const receipt = state.receipts[key]
    if (receipt) {
      if (receipt.op !== op || (args.project && args.project !== receipt.project)) throw Error(`请求 id ${id} 已用于 ${receipt.op}，工程 ${receipt.project}`)
      const { op: _, hasPreview, ...result } = receipt
      if (receipt.closed || !receipt.revision) return result
      if (!recoverable.has(receipt.project) && !ModelProject.all.some(p=>p.uuid===receipt.project)) return unavailable(receipt.project)
      const live=select(receipt.project)
      if (hasPreview && state.projects[receipt.project]?.version===Number(receipt.revision) && !globalThis.Undo?.current_save && !Project?.locked) {
        if(changedField(state.projects[receipt.project].content, snapshot())===undefined) await preview(result,true)
      }
      if (!ModelProject.all.includes(live)) return unavailable(receipt.project)
      if (state.projects[receipt.project]?.version!==Number(receipt.revision)) {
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
      project = load(model)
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
    let content = snapshot()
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
      result = { text: inspect(project, args) }
      if (op==='create' && args.plan) {
        try {
          result = await handlers.edit(args.plan)
        } catch (error) {
          result = {error:true,partial:true,text:`批量建模未完成：${error.message}\n工程已绑定，用 bb_edit 修正`}
        }
        if (!isCurrent()) return interrupted()
        content = snapshot()
      }
    } else if (op === 'export') {
      result = { text: `已导出 ${project.name}`, file: exportFile(args.codec) }
      if(args.codec && args.codec!=='project') {
        const after=snapshot()
        const exported=changedField(content, after)
        if(exported!==undefined) advance('export',exported)
        content=after
      }
    } else {
      if (!Object.hasOwn(handlers, op) || typeof handlers[op] !== 'function') throw Error(`未知操作 op=${op}`)
      if (write && (field!==undefined || args.revision !== String(version))) {
        const reason = args.revision == null ? '缺少 revision' : `版本冲突（收到 ${args.revision}，当前 ${version}）`
        return { error: true, project: uuid, revision: String(version), text: `${reason}，未写入。用 bb_inspect 查看${field ? ` ${field} 的` : ''}最新改动` }
      }
      if (op==='call' && args.shared && write) {
        const uncertain = {op,project:uuid,revision:String(version),error:true,text:`${args.name} 缺少完成回执，先核对编辑器和输出文件`}
        commit({...state,receipts:{...state.receipts,[key]:uncertain}})
      }
      if (op==='call' && args.name==='close_draft' && write) {
        const own=prior.createdBy===owner || Object.entries(state.receipts).some(([k,r])=>r.op==='create' && r.project===uuid && JSON.parse(k)[0]===owner)
        if(!args.shared) throw Error('close_draft 需 shared:true')
        if(args.args?.confirm!==uuid || args.args?.name!==project.name) throw Error('close_draft 的 args.name 和 args.confirm 需与工程名和 UUID 一致')
        if(project.save_path || !own || prior.owners.length!==1) throw Error('close_draft 仅限自己创建且独占的未保存草稿')
        await project.close(true)
        if(ModelProject.all.includes(project))throw Error(`草稿 ${project.name} 仍处于打开状态`)
        const next={...state,projects:{...state.projects},active:{...state.active},receipts:{...state.receipts}}
        delete next.projects[uuid]
        if(next.active[owner]===uuid)delete next.active[owner]
        remember(next,key,{op,project:uuid,closed:true,text:'草稿已关闭'})
        commit(next)
        return {closed:true,text:'草稿已关闭',project:uuid}
      }
      result = await handlers[op](args,owner)
      if (!isCurrent()) return interrupted()
      if (write && (!result.error || result.partial)) {
        content = snapshot()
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
    if (show && args.preview!==false && !result.error && project.elements?.length && handlers.render) {
      await preview(result,true)
    }
    if (!isCurrent()) return interrupted()
    if (opening) {
      result.opened=true
      result.text+=`\n已打开 ${project.name} · ${project.elements.length} 个元素`
    }
    // Older clients may not expose curves in their tool schema. Mention the
    // native entry point once on binding, never on each edit or inspection.
    if (binding && !result.error && !prior?.owners?.includes(owner) && !args.plan?.curves?.length) {
      result.text+='\n方盒拟合参数：bb_catalog(name="curve")'
    }
    const response = { ...result, project: uuid, revision: String(version) }
    if (binding || write || prior?.content !== content) {
      const owners = [...new Set([...(prior?.owners || []), owner])]
      const createdBy=op==='create'?owner:prior?.createdBy
      const source=op==='load'?args.source:prior?.source
      const next = { projects: { ...state.projects, [uuid]: { owners, version, content, createdBy, source } }, receipts: { ...state.receipts }, active: { ...state.active } }
      if (binding) next.active[owner] = uuid
      if (binding || write) {
        remember(next,key,{ op, hasPreview:!!(show && response.image), text: response.text, project: uuid, revision: response.revision, error: response.error, partial:response.partial })
      }
      commit(next)
    }
    return response
  }

  return request => {
    const work = serial.then(async () => {
      const previous = Project
      const {op,args}=request
      const curveQuery = args?.name==='curve' && ['fit','sample'].includes(args.args?.op ?? 'fit')
      const write = op === 'edit' || op === 'motion' || (op==='call' && (args?.kind ?? 'tool')==='tool' && !curveQuery)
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
