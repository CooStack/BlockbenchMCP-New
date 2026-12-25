import { createMappedScene } from './first-person.js'
import { resolveViewAnimation } from './view-animation.js'
import { thirdView } from './third-person.js'
import { drawCrosshair, aimCoverage, scanTimes } from './crosshair.js'
import { evaluatePose, preservePose } from './rig-animation.js'
import { drawBones } from './rig-overlay.js'
import { rigReport } from './rig-report.js'
import { fields } from './results.js'
import { visualSchema, visualHelp, planVisual, sampleTrails, drawScene, composeVisual, visualReport } from './visual.js'

export const renderSchema = {
  type: 'object',
  properties: {
    fps: {type:'integer',minimum:3,maximum:24,description:'默认 20。GIF 传 .gif 路径和 animation_id，单视角，可设 times:[起秒,止秒]。'},
    animation_id: { type: 'string', minLength: 1, description: '动画名称或 UUID。' },
    times: { type: 'array', items: { type: 'number', minimum: 0 }, minItems: 1, maxItems: 64, description: '采样秒数，默认当前帧或指定动画的 0 秒。' },
    width: { type: 'integer', minimum: 128, maximum: 2560, description: '单帧像素宽高：PNG 各 128–1024，默认 384×384，第一人称 640×360。GIF 默认上限 1280×720（可转置）。' },
    height: { type: 'integer', minimum: 128, maximum: 2560, description: '像素高，范围和默认值见 width。' },
    columns: { type: 'integer', minimum: 1, maximum: 8, default: 3, description: '拼图列数。' },
    firstPerson: { type: 'boolean', description: '映射臂的固定透视与准星遮挡采样，与 views 互斥。' },
    thirdPerson: { type: 'boolean', description: '站姿根轨混合，支持 views；与 firstPerson 同开时同秒对照。先查 third_person 的 show。' },
    hand: { type: 'string', enum: ['main','off','both'], description: '映射预览：主手、副手或同刻对照（仅 PNG）。省略沿用绑定侧。' },
    mainArm: { type: 'string', enum: ['right','left'], description: '玩家惯用手，默认右。副手取另一侧。' },
    views: { type: 'object', minProperties: 1, maxProperties: 4, description: '键以英文字母开头，后续 [A-Za-z0-9_-]；值为从模型中心指向相机的非零 [x,y,z]。', additionalProperties: { type: 'array', items: { type: 'number' }, minItems: 3, maxItems: 3 } },
    background: { type: 'string', description: '拼图背景颜色，如 #20242a。省略时自动选择。' },
    visual: visualSchema,
    rig: { type: 'boolean', description: '骨架、IK 方向与伸展叠层。与 firstPerson:true、thirdPerson:true 互斥。' }
  },
  required: []
}

export const renderHelp = `返回当前工程的 PNG 拼图。每帧宽高 128–1024 像素，times 为 1–64 个非负秒数，views 为 1–4 个非零方向 [x,y,z]。每个视角独立取景，同一视角共用各帧范围。设置 rig:true 可查看骨骼和 IK 伸展叠层。
示例：{"animation_id":"animation.idle","times":[0,0.4,0.8],"columns":3,"views":{"front":[0,0,-1],"side":[1,0,0]}}
仅传 animation_id 从 0 秒采样。省略 animation_id 和 times 时截当前画面。
${visualHelp}
映射视角优先取同名 .fp（第一人称）或 .tp（第三人称），其次取无后缀共享动画。缺侧时 PNG 显示绑定静态姿态；该侧无法录制 GIF。
第三人称只用根轨混合。先查 third_person 的 show；未配置时按实际玩家层设置 driver，缺少依据时不要猜参数。
录制：{"animation_id":"animation.idle","path":"idle.gif","fps":20}。3–24 fps，默认 20；单视角，不传 columns。默认整段，times:[起秒,止秒] 左闭右开。超过 240 帧或 6400 万总像素分段录制。
GIF 自选 360p–480p，默认上限 1280×720（可转置）。用户可在 Blockbench MCP 页面选择 360p、480p、720p、1080p 或 2K；提高上限不会提高默认尺寸。
rig:true 与 firstPerson:true、thirdPerson:true 互斥。查骨架请保留相同 animation_id、times，去掉两个映射标记后单独调用 bb_render(rig:true)。
换手对照：{"firstPerson":true,"thirdPerson":true,"hand":"both","mainArm":"right"}。hand:"off" 单看副手，"main" 单看主手；GIF 只选一手。mainArm:"left" 时副手在右。省略 hand 沿用绑定物理侧。镜像仅供预览，不改变导出。
GeckoLib 映射臂先查 bb_catalog(name="first_person") 或 bb_catalog(name="third_person")。firstPerson:true 固定镜头并检查准星；thirdPerson:true 用站姿玩家并支持 views；同时传两个 true 可同刻对照两视角，不能传 views。用 third_person 的 show 对照当前站姿矩阵，code 取玩家层接入代码。`;

const DEFAULT_VIEWS = { front: [0, 0, -1] }
const DEFAULT_SIZE = 384
const MAX_PIXELS = 16_777_216

export function checkRenderSize(options) {
  const width = options.width ?? (options.firstPerson ? 640 : DEFAULT_SIZE)
  const height = options.height ?? (options.firstPerson ? 360 : DEFAULT_SIZE)
  const gif = /\.gif$/i.test(options.path)
  const short = [360,480,1080,1440].includes(options.gifMaxP) ? options.gifMaxP : 720
  const long = Math.ceil(short * 16 / 9)
  const limit = gif ? `GIF 上限 ${long}×${short}（可转置），建议 360p–480p，最小边长 128` : 'PNG 帧宽高需为 128–1024'
  if (![width,height].every(n=>Number.isInteger(n) && n>=128) || Math.max(width,height) > (gif ? long : 1024) || (gif && Math.min(width,height)>short)) {
    throw Error(`bb_render.width=${width}、height=${height}，${limit} 像素整数。`)
  }
  return {width,height}
}

function validate(args) {
  const options = args ?? {}
  if (options.visual!==undefined && (options.firstPerson || options.thirdPerson || /\.gif$/i.test(options.path))) throw Error('visual 仅用于普通 PNG，不支持 GIF 或映射视角')
  if (options.firstPerson !== undefined && typeof options.firstPerson !== 'boolean') throw Error('firstPerson 需为布尔值')
  if (options.thirdPerson !== undefined && typeof options.thirdPerson !== 'boolean') throw Error('thirdPerson 需为布尔值')
  if ((options.hand !== undefined || options.mainArm !== undefined) && !options.firstPerson && !options.thirdPerson) throw Error('hand、mainArm 仅用于 firstPerson:true 或 thirdPerson:true')
  if (options.armPose !== undefined) throw Error('已移除 armPose，第三人称只用工程的根轨混合')
  for (const key of ['hand','mainArm']) {
    const values = renderSchema.properties[key].enum
    if (options[key] !== undefined && !values.includes(options[key])) throw Error(`${key} 可选 ${values.join('、')}`)
  }
  if (options.rig !== undefined && typeof options.rig !== 'boolean') throw Error('rig 需为布尔值')
  if (options.rig && (options.firstPerson || options.thirdPerson)) throw Error('rig:true 与映射视角互斥。查骨架请保留相同 animation_id、times，不传 firstPerson、thirdPerson，单独调用 bb_render(rig:true)。')
  if (options.firstPerson && (options.views !== undefined || options.fitHeight)) throw Error('firstPerson 与 views、fitHeight 互斥')
  const {width,height} = checkRenderSize(options)
  const views = options.views ?? (options.thirdPerson ? { player: thirdView } : DEFAULT_VIEWS)
  const times = options.times ?? [options.animation_id !== undefined ? 0 : Timeline.time]
  const paired = options.firstPerson && options.thirdPerson
  const compare = options.hand === 'both' || options.visual?.compare!==undefined
  const requestedColumns = options.columns ?? 3
  if (!Number.isInteger(requestedColumns) || requestedColumns < 1 || requestedColumns > 8) throw new Error(`columns=${requestedColumns}，拼图列数需为 1–8。`)
  if (!Array.isArray(times) || times.length < 1 || times.length > 64 || times.some(time => !Number.isFinite(time) || time < 0)) {
    throw new Error(`times 需含 1–64 个非负秒数，收到 ${Array.isArray(times) ? times.length : typeof times} 项。`)
  }
  const entries = Object.entries(views)
  const { minProperties, maxProperties } = renderSchema.properties.views
  if (entries.length < minProperties || entries.length > maxProperties) throw new Error(`views 有 ${entries.length} 项，需为 1–4 个相机方向。`)
  for (const [name, direction] of entries) {
    if (!/^[a-z][a-z0-9_-]*$/i.test(name)) throw new Error(`views 键“${name}”需以英文字母开头，后续用英文字母、数字、_ 或 -。`)
    if (!Array.isArray(direction) || direction.length !== 3 || !direction.every(Number.isFinite)) throw new Error(`views.${name} 需为 3 个有限数 [x,y,z]。`)
    if (Math.hypot(...direction) === 0) throw new Error(`views.${name} 方向不能为 [0,0,0]。`)
  }
  if (/\.gif$/i.test(options.path)) {
    if (compare) throw Error('GIF 每次只能录一手，请指定 hand:"main" 或 hand:"off"')
    if (!options.animation_id || paired || entries.length !== 1 || options.columns !== undefined) throw Error('GIF 需 animation_id 和单一视角，不传 columns。')
    const fps = options.fps ?? 20
    if (!Number.isInteger(fps) || fps < 3 || fps > 24) throw Error('GIF fps 需为 3–24 的整数')
    return {width,height,columns:1,rows:1,views:entries,times,background:options.background,rig:options.rig,fps}
  }
  if (options.fps !== undefined) throw Error('fps 仅用于 .gif 路径')
  // 单刻时左右并排，多刻时各手各视角独占一组行，末行不足也不挤入下一组。
  const cells = times.length * (entries.length + (paired ? 1 : 0)) * (compare ? 2 : 1)
  const groupSize = compare && times.length === 1 ? 2 : compare || paired ? times.length : cells
  const columns = Math.min(groupSize, requestedColumns)
  const groupRows = Math.ceil(groupSize / columns)
  const rows = cells / groupSize * groupRows
  const sheetHeight = (height + 24) * rows
  if (sheetHeight > 16384) throw new Error(`拼图高度 ${sheetHeight} 超过 16384 像素，增大 columns 或减少采样帧数。`)
  if (width * columns * sheetHeight > MAX_PIXELS) throw new Error(`拼图 ${columns * width}×${sheetHeight} 超过 ${MAX_PIXELS} 像素，减小 width、height 或分批传 times。`)
  return { width, height, columns, rows, groupSize, groupPadding:groupRows * columns - groupSize, views: entries, times, background: options.background, rig: options.rig === true }
}

function lightPixels(context, width, height) {
  const { data } = context.getImageData(0, 0, width, height)
  let brightness = 0
  let opacity = 0
  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3]
    if (!alpha) continue
    brightness += (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) * alpha
    opacity += alpha
  }
  return brightness >= 128 * opacity
}

export async function render(args = {}) {
  if (typeof Project === 'undefined' || !Project) throw new Error('没有打开的 Blockbench 工程。')
  if (typeof THREE === 'undefined' || typeof THREE.WebGLRenderer !== 'function' || typeof Canvas === 'undefined' || !Canvas.scene || !Canvas.withoutGizmos) {
    throw new Error('当前 Blockbench 构建缺少离屏渲染所需的 WebGLRenderer 或 Canvas API。')
  }
  const options = validate(args)
  const {fps} = options
  const module = fps && await import('gifenc')
  const codec = module?.GIFEncoder ? module : module?.default
  const gif = fps && codec.GIFEncoder()
  let backdrop = options.background
  let clip = args.times ? Animation.selected : null
  if (args.animation_id !== undefined) {
    const id = args.animation_id
    if (typeof id !== 'string' || !id.trim()) throw new Error('animation_id 需为非空动画名称或 UUID。')
    clip = Animation.all.find(animation => animation.uuid === id)
    if (!clip) {
      const matches = Animation.all.filter(animation => animation.name === id)
      if (matches.length > 1) throw new Error(`动画“${id}”重名，用 UUID。`)
      if (!matches.length) throw new Error(`找不到动画“${id}”。`)
      clip = matches[0]
    }
  }
  if (!clip && args.times) throw new Error('当前没有选中动画，采样 times 需指定 animation_id。')
  const mapped = args.firstPerson || args.thirdPerson
  const current = !clip && mapped && globalThis.Modes?.animate && Animation.selected
  const source = clip || current || null
  // undefined 表示未请求或无动画上下文；null 是明确的缺侧，必须单独求绑定姿态。
  const fp = args.firstPerson && source ? resolveViewAnimation(Animation.all, source, 'fp') : undefined
  const tp = args.thirdPerson && source ? resolveViewAnimation(Animation.all, source, 'tp') : undefined
  const primary = mapped ? fp ?? tp : clip
  if (gif && !primary) {
    const side = args.firstPerson ? '第一人称' : '第三人称'
    const base = source.name.replace(/\.(fp|tp)$/, '')
    throw Error(`无法录制${side} GIF：缺少动画“${base}.${args.firstPerson ? 'fp' : 'tp'}”或共享动画“${base}”。可改用 PNG 查看绑定静态姿态。`)
  }
  const paired = fp && tp && fp !== tp
  const duration = paired ? Math.max(fp.length, tp.length) : primary?.length
  if (!current && duration > 0 && options.times.some(time => time > duration)) {
    const time = options.times.find(value => value > duration)
    throw new Error(`times 中的 ${time}s 超出动画“${primary.name}”范围 0–${duration}s。`)
  }
  if (gif) {
    const [start,end] = args.times ?? [0,duration]
    if ((args.times && args.times.length !== 2) || !Number.isFinite(end) || end <= start || end > duration) throw Error('GIF 需正时长动画或范围内 times:[起秒,止秒]')
    const count = Math.max(1,Math.ceil((end-start)*fps-1e-8))
    if (count > 240 || count*options.width*options.height > 64000000) throw Error('GIF 超过 240 帧或 6400 万总像素，请用 times 分段或降低尺寸。')
    options.times = Array.from({length:count},(_,i)=>start+i/fps)
  }
  // 实时侧保留尚未写入关键帧的姿态。存在叠播时单独求值，避免混入另一视角。
  const live = current && !Animation.all.some(item => item !== current && item.playing)
  const resample = clip || (current && (!live || [fp,tp].some(sample => sample !== undefined && sample !== current)))
  const visual = planVisual(args,options,clip)
  const restorePose = resample && preservePose(source, fp, tp, visual?.clips[1])
  const originalBackground = Canvas.scene.background
  const sheet = document.createElement('canvas')
  const context = sheet.getContext('2d')
  const labels = []
  const coverage = []
  const gaps = []
  const raises = []
  const matrices = []
  const aimScans = []
  let failure
  const firstFrames = [], thirdFrames = []
  const hands = args.hand === 'both' ? ['main','off'] : [args.hand]
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
  try {
    for (const hand of hands) {
      if (args.firstPerson) firstFrames.push(createMappedScene(Project,false,args.firstAdjust,hand,args.mainArm))
      if (args.thirdPerson) thirdFrames.push(createMappedScene(Project,true,args.thirdAdjust,hand,args.mainArm))
    }
    if (!args.firstPerson && !args.thirdPerson) Canvas.scene.background = null
    const seek = (time, sample) => {
      if (restorePose) {
        // 同步采样期间不调用 select、pause 或 setTime，避免改动界面和播放器。
        if (live && sample === current) restorePose()
        else evaluatePose(sample, mapped && sample ? Math.min(time, sample.length) : time)
        Animator.displayMeshDeformation()
      }
      Canvas.scene.updateMatrixWorld(true)
    }
    const views = args.firstPerson && !args.thirdPerson ? [] : options.views.map(([name, direction]) => {
      const camera = new THREE.OrthographicCamera()
      camera.position.fromArray(direction).normalize()
      if (!direction[0] && !direction[2]) camera.up.set(0, 0, -1)
      camera.lookAt(0, 0, 0)
      camera.updateMatrixWorld(true)
      const title = args.thirdPerson ? `第三人称 · 根轨混合${args.views ? ' · ' + name : ''}` : name
      return { name: title, camera, bounds: new THREE.Box3() }
    })
    const transform = new THREE.Matrix4()
    const box = new THREE.Box3()
    if (views.length) for (const pass of visual?.passes ?? [{clip:args.thirdPerson ? tp : clip,times:options.times}]) for (const time of pass.times) {
      seek(time,pass.clip)
      const include = (mesh,contextOnly=false) => {
        if (!mesh?.geometry || mesh.visible === false) return
        mesh.geometry.computeBoundingBox()
        for (const { camera, bounds } of views) {
          transform.multiplyMatrices(camera.matrixWorldInverse, mesh.matrixWorld)
          box.copy(mesh.geometry.boundingBox).applyMatrix4(transform)
          // 聚焦只裁横纵视野；保留完整深度，避免近处的遮挡件被截掉。
          if (contextOnly===true) {
            bounds.min.z=Math.min(bounds.min.z,box.min.z)
            bounds.max.z=Math.max(bounds.max.z,box.max.z)
          } else bounds.union(box)
        }
      }
      const includePoint = mesh => {
        if (!options.rig || !mesh) return
        for (const {camera,bounds} of views) {
          const point = new THREE.Vector3().setFromMatrixPosition(mesh.matrixWorld).applyMatrix4(camera.matrixWorldInverse)
          bounds.expandByPoint(point)
        }
      }
      if (args.thirdPerson) for (const third of thirdFrames) {
        const gap = third.sync()
        if (third === thirdFrames[0]) {
          const angle = third.raiseDeg()
          if (angle !== null) raises.push(angle)
        }
        if (args.matrices) matrices.push({time:clip ? time : '当前', ...(source && {animation:tp?.name ?? null}), ...third.reference(gap)})
        if (gap !== undefined) gaps.push(`${third.holding.label} ${Number(time.toFixed(3))}s ${gap.toFixed(2)}`)
        third.scene.updateMatrixWorld(true)
        third.scene.traverseVisible(include)
      } else for (const node of Project.elements ?? Cube.all) {
        if (!node.constructor.behavior?.hide_in_screenshot && node.type !== 'null_object') include(node.mesh,!!visual && !visual.selected.has(node))
      }
      if (options.rig && !visual?.focus) {
        const controls = new Set(NullObject.all)
        for (const node of Project.elements ?? []) if (node instanceof NullObject) controls.add(node)
        const nodes = [...Group.all, ...Locator.all, ...controls]
        const byId = new Map(nodes.map(node => [node.uuid,node]))
        const resolve = ref => typeof ref === 'string' ? byId.get(ref) : ref
        for (const control of controls) {
          includePoint(control.mesh)
          let chain
          try { chain = control.constructor.animator?.getIKChain(control) } catch {}
          for (const joint of chain?.bones ?? []) includePoint(joint.mesh)
          for (const ref of [control.ik_target,control.ik_pole]) includePoint(resolve(ref)?.mesh)
        }
      }
    }
    if (views[0]?.bounds.isEmpty()) throw new Error('当前工程没有可渲染的几何体。')
    if (visual) for (const pass of visual.passes) sampleTrails(pass,views,seek)
    // 两手共享同一取景范围，避免切手时自动居中、缩放掩盖位移。
    const shots = firstFrames.map(frame => ({ name:`第一人称 · ${frame.camera.fov}°`, camera:frame.camera, frame, eyes:true }))
    for (const view of views) {
      if (args.thirdPerson) for (const frame of thirdFrames) shots.push({...view, camera:view.camera.clone(), frame})
      else if (visual) for (const pass of visual.passes) shots.push({...view,camera:view.camera.clone(),pass})
      else shots.push(view)
    }
    const { width, columns } = options
    let height = options.height
    if (args.fitHeight) {
      const heights = views.map(({ bounds }) => {
        const size = bounds.getSize(new THREE.Vector3())
        return Math.ceil(width * size.y / Math.max(size.x, 1e-6))
      })
      height = Math.min(height, Math.max(128, ...heights))
    }
    sheet.width = columns * width
    sheet.height = gif ? height : options.rows * (height + 24)
    for (const { name, camera, bounds, frame, eyes, pass } of shots) {
      const sample = eyes ? fp : args.thirdPerson ? tp : pass ? pass.clip : clip
      const handLabel = frame ? `${frame.holding.label} · ` : ''
      const frameWidth = eyes ? Math.round(Math.min(width, height * camera.aspect)) : width
      const frameHeight = eyes ? Math.round(Math.min(height, width / camera.aspect)) : height
      renderer.setSize(frameWidth, frameHeight, false)
      if (eyes && args.scanAim === true && clip && fp?.length > 0) {
        const extra = scanTimes(options.times, fp.length)
        const sample = document.createElement('canvas')
        sample.width = frameWidth
        sample.height = frameHeight
        const ctx = sample.getContext('2d', {willReadFrequently:true})
        ctx.globalCompositeOperation = 'copy'
        const hits = []
        for (const time of extra) {
          seek(time, fp)
          frame.sync()
          renderer.render(frame.scene, camera)
          ctx.drawImage(renderer.domElement, 0, 0)
          const aim = aimCoverage(ctx, 0, 0, frameWidth, frameHeight)
          if (aim.blocked) hits.push(`${Number(time.toFixed(3))}s ${aim.percent}%`)
        }
        if (extra.length) aimScans.push(`${handLabel}额外抽查 ${extra.length} 帧：${hits.length ? '压准星 ' + hits.join('；') : '未命中中心'}`)
      }
      if (!eyes) {
        const center = bounds.getCenter(new THREE.Vector3())
        const size = bounds.getSize(new THREE.Vector3())
        let scale = Math.max(size.x / width, size.y / height, 1e-8) / 0.92
        if (visual?.frame) {
          center.x=visual.frame[0]; center.y=visual.frame[1]; scale=visual.frame[2]/width
        }
        if (visual) visual.frames[name]=[center.x,center.y,scale*width]
        camera.left = center.x - width * scale / 2
        camera.right = center.x + width * scale / 2
        camera.top = center.y + height * scale / 2
        camera.bottom = center.y - height * scale / 2
        camera.translateZ(bounds.max.z + 1)
        camera.near = 0.01
        camera.far = size.z + 2
        camera.updateProjectionMatrix()
      }
      const capture = time => {
        seek(time,sample)
        let renderError
        let rendered = false
        if (frame) {
          frame.sync()
          renderer.render(frame.scene, camera)
          rendered = true
        } else Canvas.withoutGizmos(() => {
          try {
            drawScene(visual,renderer,camera)
            rendered = true
          } catch (error) {
            renderError = error
          }
        })
        if (renderError) throw renderError
        if (!rendered || renderer.getContext().isContextLost()) throw new Error('Blockbench 离屏渲染器失败或 WebGL 上下文丢失。')
        return renderer.domElement
      }
      for (const time of options.times) {
        const stamp = `${Number(time.toFixed(3))}s`
        const cell = gif ? labels.length : labels.length + Math.floor(labels.length / options.groupSize) * options.groupPadding
        const x = (cell % columns) * width
        const y = gif ? -24 : Math.floor(cell / columns) * (height + 24)
        const left = x + Math.floor((width - frameWidth) / 2), top = y + 24 + Math.floor((height - frameHeight) / 2)
        if (visual) composeVisual(visual,pass,context,camera,time,left,top,width,height,capture)
        else context.drawImage(capture(time), left, top, frameWidth, frameHeight)
        if (options.rig && !frame) {
          const overlay = document.createElement('canvas')
          drawBones({camera,clip:sample,offscreen:true,canvas:{clientWidth:frameWidth,clientHeight:frameHeight,offsetLeft:0,offsetTop:0}}, overlay)
          context.drawImage(overlay, left, top, frameWidth, frameHeight)
        }
        let text = clip ? `${name} · ${stamp}` : name
        if (visual?.passes.length===2) text = `${pass===visual.passes[0]?'A':'B'} · ${pass.rest?name+' · 绑定姿态':text}`
        if (eyes) {
          const { blocked, percent } = aimCoverage(context, left, top, frameWidth, frameHeight)
          coverage.push(`${handLabel}${stamp} ${blocked ? '压准星' : '中心空'} ${percent}%`)
          if (blocked) text = `第一人称 · 压准星 · ${clip ? stamp : '当前'} · ${percent}%`
          drawCrosshair(context, left, top, frameWidth, frameHeight)
        }
        if (gif) {
          backdrop ??= lightPixels(context,width,height) ? '#151b24' : '#e6ecf2'
          context.globalCompositeOperation = 'destination-over'
          context.fillStyle = backdrop
          context.fillRect(0,0,width,height)
          context.globalCompositeOperation = 'source-over'
          const {data} = context.getImageData(0,0,width,height)
          const palette = codec.quantize(data,256,{format:'rgb565'})
          // GIF 延时按百分之一秒计，按累计时间取整避免长片漂移。
          const tick = i => Math.round(i*100/fps)
          const delay = 10*(tick(cell+1)-tick(cell))
          gif.writeFrame(codec.applyPalette(data,palette,'rgb565'),width,height,{palette,delay,repeat:0})
          context.clearRect(0,0,width,height)
        }
        if (frame && sample === null) text += ' · 无对应动画 · 静态'
        labels.push({ x, y, text:handLabel + text })
      }
    }
    options.viewCount = visual ? views.length : shots.length
  } catch (error) {
    failure = error
  } finally {
    Canvas.scene.background = originalBackground
    try {
      if (restorePose) {
        restorePose()
        Animator.displayMeshDeformation()
      }
      Canvas.scene.updateMatrixWorld(true)
    } catch (restoreError) {
      failure ??= new Error(`恢复 Blockbench 时间轴状态失败：${restoreError.message}`)
    }
    for (const frame of [...firstFrames,...thirdFrames]) frame.dispose()
    visual?.material?.dispose()
    renderer.dispose()
    renderer.forceContextLoss?.()
  }
  if (failure) throw failure

  const first = firstFrames[0], third = thirdFrames[0]
  const holdings = (first ? firstFrames : thirdFrames).map(frame => frame.holding)
  const handSummary = holdings.map(h => h.label).join(' / ')
  const range = raises.length && [...new Set([Math.min(...raises), Math.max(...raises)])].join('–')
  const poseNote = third && `根轨混合：按当前工程驱动逐帧解肩、绕掌转物品，持物臂抬起 ${range}°。站立平视，不含步态和呼吸；单独收手按完整持稳起点。`
  const mirrorNote = holdings.some(h => h.mirrored) && '镜像仅供换手预览；生成的 Java 仍按绑定物理侧接管。'
  const viewClips = [fp !== undefined && `第一人称动画：${fp?.name ?? '无对应动画，显示绑定静态姿态'}`,
    tp !== undefined && `第三人称动画：${tp?.name ?? '无对应动画，显示绑定静态姿态'}`].filter(Boolean).join('\n')
  if (gif) {
    gif.finish()
    const bytes = gif.bytesView()
    let binary = ''
    for (let i=0;i<bytes.length;i+=32768) binary += String.fromCharCode(...bytes.subarray(i,i+32768))
    return {text:`GIF · ${fps} fps · ${labels.length} 帧 · ${sheet.width}×${sheet.height} · ${viewClips || primary.name}${handSummary ? ' · '+handSummary : ''}${mirrorNote ? '\n'+mirrorNote : ''}${poseNote ? '\n'+poseNote : ''}`,mimeType:'image/gif',image:btoa(binary)}
  }
  context.globalCompositeOperation = 'destination-over'
  context.fillStyle = options.background ?? (lightPixels(context, sheet.width, sheet.height) ? '#151b24' : '#e6ecf2')
  context.fillRect(0, 0, sheet.width, sheet.height)
  context.globalCompositeOperation = 'source-over'
  context.fillStyle = lightPixels(context, 1, 1) ? '#151b24' : '#fff'
  // 面板缩放整张对照图时仍能分清持手；分隔放在采样之后，不参与准星检测。
  const fontSize = hands.length === 2 ? Math.min(20, Math.max(14, Math.round(options.width / 30))) : 14
  context.font = `${fontSize}px sans-serif`
  for (const { text, x, y } of labels) {
    if (hands.length === 2) {
      context.globalAlpha = 0.4
      if (x) context.fillRect(x - 1, y, 2, options.height + 24)
      if (y) context.fillRect(x, y, options.width, 1)
      context.globalAlpha = 1
    }
    context.fillText(text, x + 8, y + 10 + Math.round(fontSize / 2), options.width - 16)
  }
  const png = sheet.toDataURL('image/png')
  if (!png.startsWith('data:image/png;base64,')) throw new Error('画布未返回 PNG base64 数据。')
  const describe = args.compact ? fields : JSON.stringify
  const report=visual && visualReport(visual)
  const diagnostics = [handSummary, poseNote, mirrorNote, options.rig && rigReport(Project, clip).text,
    viewClips,report?.text,
    paired && fp.length !== tp.length && '两视角时长不同，较短动画保持末帧。',
    coverage.length && `准星检查（短边 8% 方区覆盖率）：${coverage.join('；')}`, ...aimScans,
    gaps.length && `第三人称辅助掌到目标距离（模型单位，松手时可忽略）：${gaps.join('；')}`,
    first && args.firstAdjust !== undefined && `第一人称只读试摆，未写入工程：${describe(args.firstAdjust)}`,
    third && args.thirdAdjust !== undefined && `第三人称只读试摆，未写入工程：${describe(args.thirdAdjust)}`,
    matrices.length && `第三人称矩阵：${args.compact ? '\n'+matrices.map(m=>fields(m)).join('\n') : JSON.stringify(matrices)}`].filter(Boolean).join('\n')
  return {
    text: `${first ? `第一人称 · 垂直 ${first.camera.fov}° · 宽高比 ${first.camera.aspect} · ` : ''}${third ? '第三人称 · 站姿 · ' : ''}已渲染 ${options.times.length} 个时间点 × ${options.viewCount} 个离屏视角，共 ${labels.length} 帧，时间轴和用户视口已恢复。${diagnostics ? '\n' + diagnostics : ''}`,
    diagnostics, ...(matrices.length && {data:{matrices}}), ...(report && {data:{visual:report.data}}),
    image: png.slice('data:image/png;base64,'.length)
  }
}
