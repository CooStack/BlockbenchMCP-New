import { createHash, randomUUID } from 'node:crypto'
import { readFileSync, realpathSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, isAbsolute, join, relative, resolve } from 'node:path'
import {inside,image,loadSet,particlePack} from './assets.js'
import Ajv from 'ajv'
import { createQueue } from './queue.js'
import { send } from './transport.js'
import { stateDir } from './protocol.js'
import { gifCap } from './gif-cap.js'
import { editSchema, editHelp } from '../desktop/model.js'
import { curveHint } from '../desktop/curve.js'
import { motionSchema, motionHelp } from '../desktop/motion.js'
import { auditSchema, auditHelp } from '../desktop/audit.js'
import { renderSchema, renderHelp, checkRenderSize } from '../desktop/render.js'
import { mappingHelp, mappingCodecs } from '../desktop/mapping-help.js'

const ajv = new Ajv({strict:false, ownProperties:true, verbose:true})
const text = {type:'string', minLength:1}
const path = {...text, description:'工作区已有目录下的新文件路径'}
const project = {...text, description:'多工程填 UUID'}
const revision = {...text, description:'最新版本字符串'}
const format = {...text, description:'默认 free，见 bb_list'}
const help = { edit: editHelp, motion: motionHelp, render: renderHelp, audit: auditHelp, ...mappingHelp }
const tools = new Map()
export const instructions = `Blockbench / BBModel 建模只用 bb_*，禁止脚本或桌面自动化代建。最小化可用。已有工程 bb_list、bb_attach，沿用 project 和最新 revision。先按任务选专用操作；不确定用 bb_catalog(search="任务短语")，按 name 查参数，bb_call 执行。能拟合、阵列、复用或求解时禁止逐盒、逐像素、逐帧手算；普通块、关键姿势、局部修饰或专用工具不适用时用 bb_edit/bb_motion。${curveHint}变截面新骨链用 strand，已有骨链用 generate，垂直定长链平面重力甩动用 pendulum；多足用 gait，定时跟随目标用 contact，片段复用 library、分层变速 compose。每阶段查看并展示预览。
可动实体和机构从灰模起建父子骨链、设轴心并挂几何。约束优先：逐链查驱动、从动和活动范围。跨链跟随、比例或反向传动、关节与行程限位，查 bb_catalog(name="constraint") 后用 bb_call 建或复用约束，复制轴只给驱动端打键。刚性附着用父子层级。支撑、抓握、击打落点由末端决定时查 bb_catalog(name="rig")，用 bb_call 建或复用 IK，设弯曲方向，给 controller 打 position 键；自由摆动用 FK。用 bb_render(rig:true) 查中间帧、接触和极限姿态，核对约束轴、IK 伸展、超距和滑移，漏绑漏键先补再交付。保留控制器与约束，仅导出游戏 animations 时自动烘焙。
GeckoLib 映射查 bb_catalog(name="first_person") 或 bb_catalog(name="third_person")，只绑一对臂骨。构图用 preview、calibrate；本侧 .fp/.tp 优先，再同名共用动作（无后缀），再静态。第三人称只用根轨混合，先查 third_person 的 show，缺驱动按实际玩家层配置 driver。用 bb_render(firstPerson:true,thirdPerson:true) 核对同步。按目标版本取 op:"code"，第三人称须注册玩家层，模板不含本机驱动，勿覆盖已有玩家层。瞄准、击发前后用 bb_render(firstPerson:true) 加密检查准星遮挡，thirdPerson:true 复核肩轴与持握。副手两视角用 hand:"off"，换手对照用 hand:"both"，按惯用手设 mainArm。
动画用 motion_audit 查接触和循环，bb_render(animation_id,path:"review.gif",fps:20) 录制并交付 GIF（3–24 fps）。审查短边 360–480，细节难辨才升至默认上限 720p，勿提高宿主上限。高清交付另录低分辨率审查版，只读审查版。按会话实际能力用 read_video 或等效工具看完整动图，查节奏、跳变、滑移和循环接缝，按时间点复核；不支持、仅首帧或失败时仍交付 GIF，用多视角 times 拼图和骨架检查。bb_export 导出；排队只查 bb_status。`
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
// 单一工具表：仅折叠重复的嵌套结构。参数写法随定义下发；校验和 null 占位处理始终使用原 schema。
const inline = {
  edit: {
    groups:'{name,parent?,origin?,rotation?}，父组在前，轴心和旋转同 cubes。',
    cubes:'{name,from,to,group?,origin?,rotation?,inflate?,texture?,uv?,faces?}。坐标 [x,y,z] 逐轴 from < to，rotation 三轴度，inflate 每面外扩量（负值内收）。uv 为展开起点 [u,v] 或六面共用矩形 [左,上,右,下]；与 faces 互斥。faces 给齐 north/east/south/west/up/down，每面 {uv:[左,上,右,下],texture?,rotation?:0|90|180|270}。',
    modify:'uuid 或唯一 name 定位。只填改动的 cubes 字段（无 group），可单改面，如 {uuid,faces:{north:{texture:"skin"}}}。',
    texture:'新建 {name,width,height,fill?,rectangles?:[{uv:[左,上,右,下],color}]}。宽高 1–4096，整数像素；uv 也可换成 x/y/w/h、x/y/width/height 或 x1/y1/x2/y2。颜色 #RRGGBB[AA]。方盒和面按名或 UUID 引用。',
    curves:`{name,mode,group?,texture?,tolerance?,maxCubes?:1–128,axisOnly?,…}。axisOnly:true 仅轴对齐。按 mode 加字段，点列 2–64 点，角度用度，尺寸为正：
profile: outline 或 upper+lower 二维点列；disc/ring/arc: center?[2],radius，环和弧加 innerRadius，弧加 angle(非零且绝对值≤360)。均可 plane:xy|xz|yz,offset,depth。disc 必填 sides 偶数4–256，ring/tube 可填4–128。
path: points 三维点列；sweep: points+outline；三种点列模式可 interpolation:linear|bezier|catmull。loft: sections:[{center:[x,y,z],size:[宽,高]}] 沿 axis:x|y|z 单调。
helix/tube/cylinder/cone/frustum: start,end 三维端点,radius；helix 加 turns(非零且绝对值≤32)，tube 加 innerRadius，frustum 加 endRadius。可设 phase，disc/ring/arc 同。path/helix 必填 width，可加 endWidth(可0),depth。
sphere/ellipsoid/capsule/rounded_box: origin?[3]，分别填 radius / radii[3] / radius,height,axis? / size[3],radius。`,
  },
  motion: {
    tracks:`{bone,channel,keyframes:[{time,value}]}，channel:position|rotation|scale，value 为数字或 [x,y,z]，旋转用度。time 0–10000 秒递增，间隔≥0.001。IK 用 controller 替代 bone（均填名或 UUID），仅 position 相对初始位置。轨或键可加 interpolation:${motionSchema.properties.tracks.items.properties.interpolation.enum.join('|')}；GeckoLib 到达段 easing:${motionSchema.properties.tracks.items.properties.easing.enum.join('|')}。相邻两键均为 bezier 时起键可加 handles:{outgoing:[时间比,值比],incoming:[时间比,值比]}，时间比 0–1。`,
  },
  render: {
    visual:`仅普通 PNG，各项可选。focus:[组或元素名/UUID] 最多64，isolate:true 隔离 focus（不配 rig），labels:true 标号，mode:${renderSchema.properties.visual.properties.mode.enum.join('|')}，frame:[横中心,纵中心,视宽] 锁定取景。动画可加 trail:{nodes:[名称或UUID],range?:[起秒,止秒],samples?:25}（1–8 节点，2–128 点）、onion:{step:0.05,count:2}（正秒数，每侧1–4帧）、compare:动画名/UUID 或 "@rest"。`,
  },
}
function define(op, description, properties={}, required=[], schema={}) {
  const name = `bb_${op}`
  const inputSchema = {...schema, type:'object', additionalProperties:false, properties:{...schema.properties, ...properties}, required:[...required,...schema.required ?? []]}
  const fields={...inputSchema.properties}
  for(const [key,description] of Object.entries(inline[op]??{})) {
    const item={type:'object',additionalProperties:true}
    fields[key]=fields[key].type==='array' ? {...fields[key],items:item,description} : {...item,description}
  }
  tools.set(name, {op, validate:ajv.compile(inputSchema), definition:{name,description,inputSchema:publicSchema({...inputSchema,properties:fields})}})
}
define('list','列出工程、当前标签和格式。按需启动 Blockbench。')
define('cem','CEM 社区模板（免绑定只读）。query 搜索，id 查比例、静姿和 UV。',{query:text,id:text,offset:{type:'integer',minimum:0},limit:{type:'integer',minimum:1,maximum:40}})
const preview={type:'boolean',description:'默认正斜背拼图，false 跳过'}
const plan={type:'object',additionalProperties:true,description:'首批建模用 bb_edit 的 groups、cubes、curves、uvSize 和 texture。示例 {"cubes":[{"name":"base","from":[0,0,0],"to":[4,1,4]}]}'}
define('create','新建并选中工程，返回 project 和 revision。省略 plan 创建空工程。',{name:text,format,plan,preview},['name'])
define('load','首次导入可信、自包含的 .bbmodel 并绑定工程。',{path:{...text,description:'工作区内已有文件，最大 32 MiB'}},['path'])
define('attach','绑定并选中已打开的工程，可绑定多个。',{project:{...text,description:'bb_list 返回的工程 UUID'}},['project'])
define('status','按排队 id 查进度、原回执和图片，不重放。',{id:text},['id'])
const kind = {type:'string',enum:['tool','resource','prompt']}
define('catalog','免绑定。search 按任务检索（如“多足走路”“链条甩动”），name 查参数。参考图 reference，测距吸附 spatial，阵列重建 feature，增量 context。',{project,kind,name:text,search:text})
define('help','查看参数示例和格式限制，无需绑定。',{topic:{type:'string',enum:Object.keys(help)}},['topic'])
define('inspect','默认摘要，uv 查面坐标、贴图和旋转。子树或增量用 bb_call 的 context。',{project,section:{type:'string',enum:['summary','groups','elements','uv','animations','codecs']},filter:{...text,description:'标签子串，忽略大小写'},offset:{type:'integer',minimum:0,default:0},limit:{type:'integer',minimum:1,maximum:100,default:20}})
const newProject={...text,description:'新工程名，与 project、revision、modify 互斥'}
define('edit','基础盒与局部修改，一次撤销。已有工程传 revision。自动展开；重复/镜像优先 pattern，挖槽 csg，变截面 strand，灰模上色 surface，已有图 paint_face，图集 uv。',{project,revision,preview,newProject,format},[],editSchema)
const validatePlan=ajv.compile(editSchema)
define('motion','骨骼/IK 关键姿势与补键。先配 rig/constraint；规则运动优先 generate，步态 gait，接触 contact，重力链 pendulum，复用 library，混合 compose。',{project,revision},['revision'],motionSchema)
define('audit','查静态重面、近面、反向接触和相交。滑移、穿透、IK、循环用 bb_call 的 motion_audit。',{project},[],auditSchema)
define('render','离屏 PNG 拼图；visual 聚焦、轨迹、洋葱皮与对照。录制 GIF 见 fps。',{project,path},[],renderSchema)
define('export','保存工程。GeckoLib/基岩 animations 烘焙 IK 和约束，保留源轨。',{project,path,codec:{...text,description:'默认 project（.bbmodel）；first_person_java / third_person_java 同一双视角 MappedItemRenderer.java；其余用 .json'}},['path'])
define('call','执行 bb_catalog 操作。写入传 revision。transaction 原子提交；batch 出错保留已完成步骤。尾/角/飘带用 strand，args:{op:"apply",name,points:[[x,y,z,宽,厚?],…],parent?,twist?,sway?:摆幅度,period?:秒,colors?:["#RRGGBB",…]}；省略 sway 静态，省略 op 预演。',{project,revision,kind,name:text,args:{type:'object',additionalProperties:true},raw:{type:'boolean',description:'原文，取消外层 3200 字符截断'},shared:{type:'boolean',description:'共享编辑器需授权独占；断线不重放'}},['name'])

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
  else {
    const {project,revision,data,truncated,abbreviated,partial}=result
    const meta={}
    if (project) Object.assign(meta,{project,revision})
    if (result.opened || result.closed) Object.assign(meta,{open:!result.closed,partial:Boolean(partial),preview:Boolean(result.image)})
    else if (partial) meta.partial=true
    if (truncated || abbreviated) meta.truncated=true
    if (data!==undefined) meta.data=data
    if (Object.keys(meta).length) reply.structuredContent=meta
  }
  return reply
}
export function initialTools() {
  return Array.from(tools.values(),t=>t.definition)
}

export function createAgent(identity, workspace) {
  if (!identity || !isAbsolute(workspace)) throw Error('identity 必填，workspace 需为绝对路径')
  const root = realpathSync(workspace)
  const owner = createHash('sha256').update(JSON.stringify([identity,root])).digest('hex')
  const bound = new Set()
  function bind(request,result) {
    if(result.closed) bound.delete(result.project)
    if (!result.closed && (!result.error || (request.op==='create' && result.partial)) && result.project && ['attach','create','load'].includes(request.op)) {
      bound.add(result.project)
    }
  }
  async function dispatch(request) {
    const {op,args} = request
    const result = await send(request)
    if (op==='list' && result.projects) {
      const {projects,current,formats,hidden}=result
      return {text:result.text,data:{projects,current,formats,hidden}}
    }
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
        // 只有宿主独占写入成功，桌面标签才能使用这个绝对路径。确认失败不能重放已经落盘的导出。
        if (op==='export' && result.bindSave) {
          try {
            const receipt = await send({owner, id:randomUUID(), op:'saved', args:{project:result.project, exportId:request.id, path:target}})
            result.text += `\n${receipt.text}`
          } catch (error) {
            result.text += `\n文件已写入，标签保存路径未确认：${error.message}`
          }
        }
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
    tools:initialTools,
    call: async function call(name,args={}) {
      try {
        const tool = tools.get(name)
        if (!tool) throw Error(`未知工具 ${name}`)
        const {op,validate} = tool
        args=omitPlaceholders(args,validate.schema)
        if (op==='render' && !/\.gif$/i.test(args.path)) checkRenderSize(args)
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
        if (op==='render' && /\.gif$/i.test(input.path)) {
          input.gifMaxP = gifCap()
          if (input.gifMaxP===360 && !input.firstPerson) {
            input.width ??= 360
            input.height ??= 360
          }
          checkRenderSize(input)
        }
        if(op==='call' && input.name==='texture_set' && input.args?.path)input.args={name:input.args.name,...loadSet(root,input.args.path)}
        if(op==='call' && input.name==='reference' && input.args?.path!==undefined){
          const {path,image:provided,...options}=input.args
          if(typeof path!=='string'||!path||provided!==undefined) throw Error('reference 需指定唯一工作区 PNG 路径 path，不同时传 image')
          input.args={...options,image:image(root,path)}
        }
        if(op==='call' && input.name==='replace_texture'){
          if(!input.args?.path || !input.args.id) throw Error('replace_texture 需要 args.id（纹理名或 UUID）和 args.path（PNG 路径）')
          input.args={id:input.args.id,data:image(root,input.args.path)}
        }
        if(op==='create' && input.plan){
          input.plan=omitPlaceholders(input.plan,editSchema)
          if(!validatePlan(input.plan)) throw Error(parameterError('bb_create.plan',validatePlan.errors))
        }
        if (!['list','cem','create','attach','load'].includes(op) && !(op==='catalog' && !input.project)) {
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
