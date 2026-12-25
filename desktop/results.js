// 只格式化显式返回的数据。源码、导出文本、帮助和错误消息即使像 JSON 也不猜测解析。
export function info(data) {
  return data === undefined ? {text:'完成'} : {data}
}

// 保留空值、数字形字符串和分隔符，避免名称中的换行伪造下一行回执。
export function cell(value) {
  if (value === undefined) return '—'
  if (typeof value === 'string' && value && !/[\s,;="\\[\]{}\x00-\x1f]/u.test(value) &&
      !/^(?:—|null|true|false|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)$/i.test(value)) return value
  return JSON.stringify(value)
}

const columns = {
  selection:'name uuid', checkpoint:'name undoIndex', texture:'uuid name width(px) height(px)',
  textures:'uuid name width(px) height(px)', viewport:'id active width height position target',
  instances:'name face material', layers:'name uuid opacity visible', keys:'uuid time(s) channel easing',
  bounds:'name min(XYZ) max(XYZ) size(XYZ)', weights:'bone 顶点权重', effect:'time(s) [effect,locator,script]列表',
  material:'name uuid is_material', camera:'id 配置', brush:'name 配置',
  scan:'index tag id label x y width height disabled', panels:'id name slot folded visible',
  widget:'id name type enabled', actions:'id name category plugin enabled',
  fields:'id type label options', channels:'channel texture', shapes:'name uuid stretch shading_mode double_sided',
  attachments:'name children'
}

function table(keys, rows) {
  return [keys.map(cell).join('\t'), ...rows.map(row => row.map(cell).join('\t'))].join('\n')
}

export function objectRows(rows, keys=[...new Set(rows.flatMap(Object.keys))]) {
  if (!keys.length || keys.length>24) return rows.map(cell).join('\n')
  const common = [], visible = keys.filter(key=>{
    if (rows.length<2 || !['group','texture','origin','rotation','inflate','type','axes','offset','ratio'].includes(key)) return true
    const value=cell(rows[0][key])
    if (!rows.every(row=>cell(row[key])===value)) return true
    common.push(`${key}=${value}`)
    return false
  })
  if (!visible.length) return rows.map(cell).join('\n')
  const body=table(visible,rows.map(row=>visible.map(k=>Object.hasOwn(row,k) ? row[k] : undefined)))
  return common.length ? `共用 ${common.join(' ')}\n${body}` : body
}

function tree(rows) {
  const children = new Map(), ids = new Set(rows.map(row => row[0]))
  for (const row of rows) {
    if (!children.has(row[2])) children.set(row[2], [])
    children.get(row[2]).push(row)
  }
  const lines = ['层级 · name uuid'], seen = new Set()
  const stack = rows.filter(row => !ids.has(row[2])).reverse().map(row => [row,0])
  while (stack.length) {
    const [[id,name,parent],depth] = stack.pop()
    if (seen.has(id) || depth > 32) break
    seen.add(id)
    lines.push(`${'  '.repeat(depth)}${cell(name)} ${cell(id)}${!depth && parent ? ` parent=${cell(parent)}` : ''}`)
    const nodes = children.get(id) ?? []
    for (let i=nodes.length-1; i>=0; i--) stack.push([nodes[i],depth+1])
  }
  return seen.size === rows.length ? lines.join('\n') : table(['uuid','name','parent'], rows)
}

function list(name, rows) {
  if (!rows.length) return '无记录'
  if (name==='tree') return tree(rows)
  if (name==='mesh_select') return `顶点 ${rows[0]} · 边 ${rows[1]} · 面 ${rows[2]}`
  let header = Object.hasOwn(columns,name) && columns[name]
  if (name==='rig') {
    if (rows[0].length===2) return table(['name','uuid'],rows)
    const same = rows.every(row=>row[4]!==undefined && cell(row[4])===cell(row[5]))
    const nodes = rows.map(([type,name,uuid,parent,origin,position,ik])=>({
      type,name,uuid,parent:parent??'root',origin,...(!same && {position}),...ik
    }))
    return (same?'position=origin · XYZ\n':'')+objectRows(nodes)
  }
  if (header) {
    const keys = header.split(' ')
    if (rows.every(row=>Array.isArray(row) && row.length===keys.length)) return table(keys,rows)
  }
  if (rows.every(row => row && typeof row==='object' && !Array.isArray(row))) return objectRows(rows)
  if (name==='validation') return rows.map(message=>`- ${cell(message)}`).join('\n')
  return rows.map(cell).join(' ')
}

export function fields(data, depth=0) {
  const parts = [], nested = []
  for (const [key,value] of Object.entries(data)) {
    if (value===undefined) continue
    const label = cell(key)
    if (Array.isArray(value) && value.length && value.every(v => v && typeof v==='object')) {
      const schema = ['fields','channels','shapes','attachments'].includes(key) ? key : ''
      nested.push(`${label}:\n${list(schema,value)}`)
    } else if (value && typeof value==='object' && !Array.isArray(value) && depth<2) {
      nested.push(`${label}: ${fields(value,depth+1).replaceAll('\n','\n  ')}`)
    } else parts.push(`${label}=${cell(value)}`)
  }
  return [parts.join(' '), ...nested].filter(Boolean).join('\n') || '无字段'
}

function describe(name, data) {
  if (Array.isArray(data)) return list(name,data)
  if (data===null || typeof data!=='object') {
    if (typeof data==='number') {
      const unit = {paint:'笔',keys:'个关键帧',copy_keys:'个关键帧',effect:'组粒子帧',weights:'组权重'}[name]
      if (unit) return `已处理 ${data} ${unit}`
    }
    return cell(data)
  }
  if (name==='curve') {
    const {page,pages,total,canCreate,blockers,warnings,cubes,points,...metrics} = data
    const next = page+1<pages ? ` · 下一页 page=${page+1}` : ''
    return [`${cubes ? `canCreate=${canCreate} · 方盒` : '采样点'} ${total} · page=${page}（共 ${pages} 页）${next}`,
      blockers?.length && `阻止创建：${blockers.map(cell).join('；')}`,
      warnings?.length && `提示：${warnings.map(cell).join('；')}`,
      cubes && fields(metrics), cubes ? objectRows(cubes) : points.map(cell).join(' ')].filter(Boolean).join('\n')
  }
  if (['scan','panels','widget','actions'].includes(name) && Array.isArray(data.items)) {
    const {next,items,...meta} = data
    return `${fields(meta)}${next==null ? '' : ` · 下一页 offset=${next}`}\n${list(name,items)}`
  }
  return fields(data)
}

export function shorten(text, limit, hint) {
  if (text.length<=limit) return text
  const end = text.lastIndexOf('\n',limit)
  const prefix = end>0 ? text.slice(0,end) : text.slice(0,limit).replace(/[\uD800-\uDBFF]$/, '')
  return `${prefix}…（${hint}）`
}

export function nativeResult(name, result, raw) {
  if (raw) {
    // 保留原始文本，不再向客户端重复发送一份可能很大的数据。
    result.text ??= JSON.stringify(result.data) ?? '完成'
    delete result.data
    return result
  }
  result.text ??= describe(name,result.data)
  if (!['curve','first_person','third_person'].includes(name) && result.text.length>3200) {
    const hint = name==='batch' ? '已截断；用只读查询核对各步，勿重放批次' :
      result.data?.items && Object.hasOwn(result.data,'next') ? '本页已截断；先减小 limit，勿跳页或重放写入' :
      '已截断；查询可缩小范围或传 raw:true，勿重放写入'
    result.text = shorten(result.text,3200,hint)
    result.truncated = true
    delete result.data
  }
  return result
}
