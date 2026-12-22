import { createHash, randomUUID } from 'node:crypto'
import { readFileSync, realpathSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, isAbsolute, join, relative, resolve } from 'node:path'
import {inside,image,loadSet,particlePack} from './assets.js'
import Ajv from 'ajv'
import { createQueue } from './queue.js'
import { send } from './transport.js'
import { stateDir } from './protocol.js'
import { editSchema, editHelp } from '../desktop/model.js'
import { curveHint } from '../desktop/curve.js'
import { motionSchema, motionHelp } from '../desktop/motion.js'
import { auditSchema, auditHelp } from '../desktop/audit.js'
import { renderSchema, renderHelp } from '../desktop/render.js'
import { mappingHelp, mappingCodecs } from '../desktop/mapping-help.js'

const ajv = new Ajv({strict:false, ownProperties:true, verbose:true})
const text = {type:'string', minLength:1}
const path = {...text, description:'工作区已有目录下的新文件路径'}
const project = {...text, description:'工程 UUID，仅绑定一个时可省略'}
const revision = {...text, description:'最近回执中的版本字符串'}
const format = {...text, description:'新建格式 ID，默认 free，选项见 bb_list'}
const help = { edit: editHelp, motion: motionHelp, render: renderHelp, audit: auditHelp, ...mappingHelp }
const tools = new Map()
export const instructions = `Blockbench / BBModel 建模只用 bb_*，禁止用脚本或桌面自动化代建。窗口最小化时照常编辑。已有工程用 bb_list、bb_attach，后续沿用同一 project 和最新 revision。用 bb_edit 分批建模，bb_motion 做动画，每阶段查看并展示预览。动画审查用 bb_render(animation_id,path:"review.gif",fps:20) 录制并交付 GIF（3–24 fps）。按当前会话视频理解能力判断，不按模型名：支持时用 read_video 或等效能力看完整动图，检查节奏、跳变、滑移和循环接缝，按时间点复核；不支持、只能看首帧或读取失败时仍交付 GIF，自己继续用多视角 times 拼图和骨架检查。可动实体和机构从灰模起建父子骨链、设轴心并挂几何。约束优先：打键前逐链查驱动、从动和活动范围。跨链跟随、比例或反向传动、关节与行程限位，查 bb_catalog(name="constraint") 后用 bb_call 建或复用约束，复制轴只给驱动端打键。刚性附着用父子层级。支撑、抓握、击打落点由末端决定时查 bb_catalog(name="rig")，用 bb_call 建或复用 IK，设弯曲方向，给 controller 打 position 键；自由摆动用 FK。用 bb_render(rig:true) 查中间帧、接触和极限姿态，核对约束轴、IK 伸展、超距和滑移，漏绑漏键先补再交付。保留控制器与约束，仅导出游戏 animations 时自动烘焙。GeckoLib 映射查 bb_catalog(name="first_person") 或 bb_catalog(name="third_person")，共用绑定；单视角偏差用 preview 试摆、calibrate 调整，不改共用关键帧。接入按目标版本取 op:"code"，第三人称须注册玩家层，勿猜偏移。瞄准、击发前后用 bb_render(firstPerson:true) 加密检查准星遮挡，thirdPerson:true 复核肩轴与持握。${curveHint}用 bb_export 导出。已排队的请求只查 bb_status。`
// 保留 MCP 的可省略字段，同时允许严格客户端用 null 填充可选槽位。
function publicSchema(schema) {
  if (schema.items) return {...schema, items:publicSchema(schema.items)}
  if (!schema.properties) return schema
  const {required=[],properties,...rest}=schema
  const fields=Object.entries(properties).map(([key,value])=>{
    const field=publicSchema(value)
    if (required.includes(key)) return [key,field]
    const {description,...branch}=field
    return [key,{anyOf:[...(branch.anyOf ?? [branch]),{type:'null'}],...(description && {description})}]
  })
  return {...rest,properties:Object.fromEntries(fields),...(required.length && {required})}
}
function omitPlaceholders(value,schema) {
  if (schema.items && Array.isArray(value)) return value.map(item=>omitPlaceholders(item,schema.items))
  if (!schema.properties || !value || typeof value!=='object' || Array.isArray(value)) return value
  const result={...value}
  for (const [key,field] of Object.entries(schema.properties)) {
    if (!Object.hasOwn(value,key)) continue
    if (value[key]===null && !schema.required?.includes(key)) delete result[key]
    else result[key]=omitPlaceholders(value[key],field)
  }
  return result
}
function define(op, description, properties={}, required=[], schema={}) {
  const name = `bb_${op}`
  const inputSchema = {...schema, type:'object', additionalProperties:false, properties:{...schema.properties, ...properties}, required:[...required,...schema.required ?? []]}
  tools.set(name, {op, validate:ajv.compile(inputSchema), definition:{ name, description, inputSchema:publicSchema(inputSchema) }})
}
define('list','列出已打开的工程、当前标签和可用格式。首次连接时按需启动 Blockbench。')
const preview={type:'boolean',description:'默认返回正面、斜侧、背面拼图；false 跳过'}
const plan={type:'object',additionalProperties:true,description:'首批建模用 bb_edit 的 groups、cubes、curves、uvSize 和 texture。示例 {"cubes":[{"name":"base","from":[0,0,0],"to":[4,1,4]}]}'}
define('create','新建并选中工程，返回 project 和 revision。省略 plan 创建空工程。',{name:text,format,plan,preview},['name'])
define('load','首次导入可信、自包含的 .bbmodel 并绑定工程。',{path:{...text,description:'工作区内已有文件，最大 32 MiB'}},['path'])
define('attach','绑定并选中已打开的工程，可绑定多个。',{project:{...text,description:'bb_list 返回的工程 UUID'}},['project'])
define('status','按排队时返回的 id 查询进度；完成后读取原回执和图片，不重新执行操作。',{id:text},['id'])
const kind = {type:'string',enum:['tool','resource','prompt']}
define('catalog','列出原生操作（默认 kind=tool）。search 按关键词筛选，name 精确查参数。无需绑定。',{project,kind,name:text,search:text})
define('help','查看参数示例和格式限制，无需绑定。',{topic:{type:'string',enum:Object.keys(help)}},['topic'])
define('inspect','读取工程摘要（默认）或分页明细。section=uv 返回各面坐标、贴图和旋转。',{project,section:{type:'string',enum:['summary','groups','elements','uv','animations','codecs']},filter:{...text,description:'按条目标签匹配子串，忽略大小写'},offset:{type:'integer',minimum:0,default:0},limit:{type:'integer',minimum:1,maximum:100,default:20}})
const newProject={...text,description:'新工程名，与 project、revision、modify 互斥'}
define('edit','批量编辑几何、UV 和贴图，一次撤销。已有工程传 revision。新盒默认自动展开，按 bb_inspect 的 UV 岛绘制。',{project,revision,preview,newProject,format},[],editSchema)
const validatePlan=ajv.compile(editSchema)
define('motion','编辑骨骼或 IK 控制器轨道（秒）。联动先用 bb_call 配 rig 或 constraint，见 bb_help(topic="motion")。',{project,revision},['revision'],motionSchema)
define('audit','检查静态方盒的重面、近面、反向接触和体积相交。',{project},[],auditSchema)
define('render','离屏 PNG 拼图；传 animation_id 和 .gif 路径录制动画（默认 20 fps）。',{project,path},[],renderSchema)
define('export','保存可编辑工程；GeckoLib/基岩 animations 导出时自动烘焙 IK 和约束，不改源轨道。',{project,path,codec:{...text,description:'默认 project（.bbmodel）；first_person_java / third_person_java 同一双视角 MappedItemRenderer.java；其余用 .json'}},['path'])
define('call','按 bb_catalog 的 name 和 args 执行。kind=tool（默认）除 curve 的 fit/sample、first_person 和 third_person 的 show/code/preview 外均需 revision。batch 依次执行 steps，出错保留已完成步骤。',{project,revision,kind,name:text,args:{type:'object',additionalProperties:true},raw:{type:'boolean',description:'true 取消最外层 3200 字符截断'},shared:{type:'boolean',description:'操作共享编辑器，需授权独占；断线不重放'}},['name'])

const typeNames = {string:'字符串',object:'对象',array:'数组',integer:'整数',number:'数字',boolean:'布尔值'}
// anyOf 各分支会分别报错。优先指出具体子字段，否则列出允许的写法。
function parameterError(prefix, errors) {
  const track = errors.find(e => e.keyword==='oneOf' && /^\/tracks\/\d+$/.test(e.instancePath))
  if (track) {
    const field = `${prefix}.tracks[${track.instancePath.split('/').at(-1)}]`
    const {bone,controller,channel} = track.data
    if ((bone === undefined) === (controller === undefined)) return `${field} 需指定 bone 或 controller，二选一`
    const key = controller !== undefined ? 'controller' : 'bone'
    if (typeof track.data[key] !== 'string') return `${field}.${key} 需要字符串`
    if (controller !== undefined && channel !== undefined && channel !== 'position') return `${field}.channel 控制器仅支持 position，值为相对初始位置的偏移`
  }
  const union = errors.find(e=>e.keyword==='anyOf')
  const detail = union && errors.find(e=>e.instancePath.startsWith(union.instancePath+'/'))
  const {instancePath,keyword,params,parentSchema:schema,message} = detail ?? union ?? errors[0]
  const field = prefix + instancePath.replace(/\/(\d+)(?=\/|$)/g,'[$1]').replaceAll('/','.')
  switch (keyword) {
    case 'required': return `${field}.${params.missingProperty} 必填`
    case 'additionalProperties': return `${field} 未知字段 ${params.additionalProperty}`
    case 'enum': return `${field} 可选 ${params.allowedValues.join('、')}`
    case 'type': return `${field} 需要${typeNames[params.type] ?? params.type}`
    case 'minimum': case 'maximum': {
      const {minimum:min,maximum:max} = schema
      if (min===undefined || max===undefined) return `${field} 需 ${params.comparison} ${params.limit}`
      return `${field} 需为 ${min} 至 ${max} 的${typeNames[schema.type]}`
    }
    case 'minItems': case 'maxItems': {
      const {minItems:min,maxItems:max} = schema
      if (max===undefined) return `${field} 至少 ${min} 项`
      return `${field} 需要 ${min===max ? min : `${min}–${max}`} 项`
    }
    case 'minProperties': return `${field} 至少填写 ${params.limit} 个字段`
    case 'maxProperties': return `${field} 最多填写 ${params.limit} 个字段`
    case 'minLength': return `${field} 至少 ${params.limit} 个字符`
    case 'maxLength': return `${field} 最多 ${params.limit} 个字符`
    case 'pattern': return `${field} ${/\.(color|fill)$/.test(field) ? '颜色格式为 #RRGGBB 或 #RRGGBBAA' : `需匹配 ${params.pattern}`}`
    case 'anyOf':
      if (field.endsWith('.uv')) return `${field} 填 [u,v] 展开起点或 [u1,v1,u2,v2] 六面共用矩形`
      if (field.endsWith('.value')) return `${field} 填数字或 [x,y,z]`
      if (instancePath.includes('/texture/rectangles/')) return `${field} 需要 color（#RRGGBB 或 #RRGGBBAA）和整数坐标：uv:[左,上,右,下]、x/y/w/h、x/y/width/height 或 x1/y1/x2/y2`
  }
  return `${field} ${message}`
}

function filePath(root, input, op, codec) {
  const target = resolve(root, input)
  const java = op==='export' && mappingCodecs.includes(codec)
  if (java && basename(target)!=='MappedItemRenderer.java') throw Error(`${codec} 文件名需为 MappedItemRenderer.java`)
  const suffix = op==='render' ? '.png' : java ? '.java' : op==='export' && codec && codec!=='project' ? '.json' : '.bbmodel'
  if (extname(target).toLowerCase()!==suffix && !(op==='render' && /\.gif$/i.test(target))) throw Error(`path 扩展名应为 ${suffix}${op==='render'?' 或 .gif':''}`)
  if (basename(target).includes(':')) throw Error('path 文件名含冒号')
  try {
    const actual = op==='load' ? realpathSync(target) : join(realpathSync(dirname(target)),basename(target))
    return inside(root,actual)
  } catch (error) {
    if (error.code==='ENOENT') throw Error(op==='load' ? `path 找不到工程文件：${input}` : `path 输出目录不存在：${dirname(input)}`)
    throw error
  }
}
function response(result) {
  let message = result.text
  if (result.project && !result.closed && result.revision!=null) message += `\n${result.code===true?'// ':''}project=${result.project} revision=${result.revision}`
  const content = [{type:'text', text:message}]
  if (result.image) content.push({type:'image',mimeType:result.mimeType||'image/png',data:result.image})
  if (result.images) content.push(...result.images)
  const reply={content, isError:Boolean(result.error)}
  if (result.queued) reply.structuredContent={queued:true,id:result.id}
  else if (result.opened || result.closed) reply.structuredContent={project:result.project,revision:result.revision,open:!result.closed,partial:Boolean(result.partial),preview:Boolean(result.image)}
  return reply
}
const brief = {
  groups:'{name,parent?,origin?,rotation?}，父组在前',
  cubes:'{name,from,to,group?,origin?,rotation?,inflate?,uv?,faces?,texture?}，坐标 [x,y,z] 逐轴 from < to，旋转用度，uv 与 faces 互斥',
  texture:'新建 {name,width,height,fill?}；复用时在方盒或面上填纹理名或 UUID',
  tracks:'{bone,channel,keyframes:[{time,value}]}，channel 为 position、rotation 或 scale，value 填数字或 [x,y,z]；IK 用 controller 替代 bone，仅 position 相对初始位置'
}
export function initialTools() {
  return Array.from(tools.values(),({definition})=>{
    if (!['bb_edit','bb_motion'].includes(definition.name)) return definition
    const {inputSchema}=definition
    const properties={...inputSchema.properties}
    for (const key of ['groups','cubes','curves','modify','tracks','texture']) {
      if (!properties[key]) continue
      const item={type:'object',additionalProperties:true}
      const field=key==='texture'?item:{type:'array',items:item}
      properties[key]=inputSchema.required?.includes(key)?field:{anyOf:[field,{type:'null'}]}
      properties[key].description=brief[key] ?? inputSchema.properties[key].description
    }
    return {...definition,inputSchema:{...inputSchema,properties}}
  })
}

export function createAgent(identity, workspace, onChange=()=>{}) {
  if (!identity || !isAbsolute(workspace)) throw Error('identity 必填，workspace 需为绝对路径')
  const root = realpathSync(workspace)
  const owner = createHash('sha256').update(JSON.stringify([identity,root])).digest('hex')
  const bound = new Set()
  function bind(request,result) {
    if(result.closed && bound.delete(result.project)) onChange()
    if (!result.closed && (!result.error || (request.op==='create' && result.partial)) && result.project && ['attach','create','load'].includes(request.op)) {
      bound.add(result.project)
      if (bound.size===1) onChange()
    }
  }
  async function dispatch(request) {
    const {op,args} = request
    const result = await send(request)
    if(!result.error && op==='call' && args.name==='particle' && args.args?.pack){
      try{
        const dir=particlePack(root,args.args.pack,result.file,args.args.texture)
        return {...result,text:`已生成资源包 ${relative(root,dir)}`,file:undefined}
      }catch(e){return {error:true,text:e.code==='EEXIST'?`pack 目录已存在：${args.args.pack}`:`资源包导出失败：${e.message}`}}
    }
    const output=op==='call' && args.name==='particle' ? args.args?.output : undefined
    if (!result.error && (output || (args.path && ['export','render'].includes(op)))) {
      try {
        const target = output?filePath(root,output,'export','particle'):filePath(root,args.path,op,args.codec)
        const data = op==='render' ? Buffer.from(result.image,'base64') : result.file
        if (op==='render' && /\.gif$/i.test(target) && data.toString('ascii',0,6)!=='GIF89a') throw Error('桌面端未返回 GIF，请更新 Blockbench 插件')
        writeFileSync(target,data,{flag:'wx'})
        if (op==='render' && /\.gif$/i.test(target)) delete result.image
        result.text = (output?'':result.text+'\n')+`已保存 ${relative(root,target)}`
        delete result.file
      } catch(error) {
        return {error:true,text:error.code==='EEXIST'?`文件已存在，换用新文件名：${output || args.path}`:`保存失败：${error.message}`}
      }
    }
    return result
  }
  const queue = createQueue({owner, dir:join(stateDir(process.env),'agents',owner),send:dispatch,onResult:bind})
  return {
    tools:()=>bound.size ? Array.from(tools.values(),t=>t.definition) : initialTools(),
    call: async function call(name,args={}) {
      try {
        const tool = tools.get(name)
        if (!tool) throw Error(`未知工具 ${name}`)
        const {op,validate} = tool
        args=omitPlaceholders(args,validate.schema)
        if (!validate(args)) throw Error(parameterError(name,validate.errors))
        if (op==='status') {
          const receipt=queue.status(args.id)
          if (!receipt) return response({error:true,text:`当前队列没有此回执：${args.id}`})
          if (receipt.queued || receipt.deferred) return response(receipt)
          return response({...receipt,text:`历史回执 ${args.id}\n${receipt.text}`})
        }
        if (op==='help') return response({text:help[args.topic]})
        if (op==='edit') {
          const {newProject,format,project,revision,preview,...plan}=args
          if (newProject) {
            if (project || revision || plan.modify) throw Error('bb_edit.newProject 与 project、revision、modify 互斥')
            return call('bb_create',{name:newProject,format:format??null,preview:preview??null,plan})
          }
          if (format) throw Error('bb_edit.format 仅用于新建工程，需同时传 newProject')
          if (!revision) throw Error('bb_edit 缺少 revision；新建工程填 newProject')
        }
        const input = {...args}
        if(op==='call' && input.name==='texture_set' && input.args?.path)input.args={name:input.args.name,...loadSet(root,input.args.path)}
        if(op==='call' && input.name==='replace_texture'){
          if(!input.args?.path || !input.args.id) throw Error('replace_texture 需要 args.id（纹理名或 UUID）和 args.path（PNG 路径）')
          input.args={id:input.args.id,data:image(root,input.args.path)}
        }
        if(op==='create' && input.plan){
          input.plan=omitPlaceholders(input.plan,editSchema)
          if(!validatePlan(input.plan)) throw Error(parameterError('bb_create.plan',validatePlan.errors))
        }
        if (!['list','create','attach','load'].includes(op) && !(op==='catalog' && !input.project)) {
          if (!input.project && bound.size===1) input.project = [...bound][0]
          if (!input.project && bound.size>1) throw Error(`已绑定多个工程，project 可选 ${[...bound].join('、')}`)
          if (!bound.has(input.project)) throw Error(input.project ? `工程未绑定：bb_attach(project="${input.project}")` : '尚未绑定工程，用 bb_attach 绑定或 bb_create 新建')
        }
        if (input.path) {
          const file = filePath(root,input.path,op,input.codec)
          if (op==='load') {
            if (statSync(file).size>32*1024*1024) throw Error(`bb_load 文件超过 32 MiB：${input.path}`)
            input.content = readFileSync(file,'utf8').replace(/^\uFEFF/,'')
            JSON.parse(input.content)
            input.source = file
            delete input.path
          }
        }
        const request = {owner,id:randomUUID(),op,args:input}
        if(op==='call' && input.shared){
          if(input.name==='script' && !input.args?.code)throw Error('script 缺少 args.code')
          try{
            const result=await dispatch(request)
            bind(request,result)
            return response(result)
          }catch(error){throw Error(`${input.name} 连接中断，先核对桌面操作结果：${error.message}`)}
        }
        const result = await queue.submit(request)
        bind(request,result)
        return response(result)
      } catch(error) { return response({error:true,text:error.message}) }
    },
    close:()=>queue.close()
  }
}
