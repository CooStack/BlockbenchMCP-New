import { createMappedScene, mappingKey } from './first-person.js'
import { thirdView } from './third-person.js'
import { drawCrosshair } from './crosshair.js'

// 与玩家保持固定距离；转动、缩放只影响第三人称检查镜头，不写回工程。
function orbit(layer) {
  const view = new THREE.Spherical().setFromVector3(new THREE.Vector3(...thirdView))
  view.radius = 128
  let span = 44
  layer.style.cursor = 'grab'
  layer.onpointerdown = event => {
    if (event.button !== 0) return
    layer.setPointerCapture(event.pointerId)
    layer.style.cursor = 'grabbing'
  }
  layer.onpointermove = event => {
    if (!layer.hasPointerCapture(event.pointerId)) return
    view.theta -= event.movementX * 0.01
    view.phi = Math.max(0.01, Math.min(Math.PI - 0.01, view.phi - event.movementY * 0.01))
  }
  layer.onlostpointercapture = () => { layer.style.cursor = 'grab' }
  layer.onwheel = event => {
    event.preventDefault()
    event.stopPropagation()
    span = Math.max(6,Math.min(200,span*Math.exp(event.deltaY*0.001)))
  }
  return (camera,w,h) => {
    const scale = span / Math.min(w,h) / 2
    camera.left = -w*scale
    camera.right = w*scale
    camera.bottom = -h*scale
    camera.top = h*scale
    camera.position.setFromSpherical(view).add(new THREE.Vector3(0,18,-4))
    camera.lookAt(0,18,-4)
    camera.updateProjectionMatrix()
  }
}

// 独立画布覆盖原视口；既不移动编辑相机，也不主动播放或跳转时间轴。
export function installFirstPerson() {
  if (typeof Property === 'undefined' || typeof ModelProject === 'undefined' || typeof Blockbench.on !== 'function') return
  const property = new Property(ModelProject, 'object', mappingKey, {
    exposed: false, default: () => undefined, condition: project => project?.format?.id === 'geckolib_model'
  })
  const handles = [property]
  const buttons = new Map()
  let active
  const on = (event, callback) => handles.push(Blockbench.on(event, callback))
  on('create_undo_save', ({ save, aspects }) => {
    if (aspects?.[mappingKey]) save[mappingKey] = structuredClone(Project[mappingKey] ?? null)
  })
  on('load_undo_save', ({ save }) => {
    if (!Object.hasOwn(save, mappingKey)) return
    if (save[mappingKey] == null) delete Project[mappingKey]
    else Project[mappingKey] = structuredClone(save[mappingKey])
  })

  function stop() {
    if (!active) return
    const { layer, button, frame, renderer, third } = active
    active = undefined
    layer.remove()
    button.textContent = third ? '第三人称' : '第一人称'
    button.title = third ? '查看玩家持握，拖动旋转、滚轮缩放' : '预览当前时间轴姿态和准星'
    button.setAttribute('aria-pressed', 'false')
    frame?.dispose()
    renderer?.dispose()
    renderer?.forceContextLoss?.()
  }
  function reset() {
    stop()
    for (const button of buttons.values()) button.remove()
    buttons.clear()
  }
  function draw() {
    if (!active) return
    try {
      const { project, binding, renderer, layer, frame, crosshair } = active
      if (Project !== project || binding !== project[mappingKey] || !layer.isConnected) return stop()
      const w = layer.clientWidth, h = layer.clientHeight
      if (!w || !h) return
      const aspect = active.third ? w/h : frame.camera.aspect
      const scale = Math.min(w / aspect, h)
      const width = Math.max(1, Math.round(scale * aspect)), height = Math.max(1, Math.round(scale))
      active.orbit?.(frame.camera, w, h)
      const canvas = renderer.domElement
      if (canvas.width !== width || canvas.height !== height) renderer.setSize(width, height, false)
      if (crosshair && (crosshair.width !== width || crosshair.height !== height)) {
        crosshair.width = width
        crosshair.height = height
        drawCrosshair(crosshair.getContext('2d'), 0, 0, width, height)
      }
      frame.sync()
      renderer.render(frame.scene, frame.camera)
      if (renderer.getContext().isContextLost()) throw Error('WebGL 上下文已丢失')
    } catch (error) {
      stop()
      Blockbench.showQuickMessage(`映射预览失败：${error.message}`)
    }
  }
  function toggle(preview, button, third) {
    const closing = active?.button === button
    stop()
    if (closing) return
    try {
      const layer = document.createElement('div')
      active = { project: Project, binding: Project[mappingKey], layer, button, third }
      const frame = active.frame = createMappedScene(Project, third)
      const renderer = active.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      layer.className = 'bb-new-eyes'
      layer.append(renderer.domElement)
      layer.onmousedown = event => event.stopPropagation()
      if (third) active.orbit = orbit(layer)
      else {
        active.crosshair = document.createElement('canvas')
        active.crosshair.width = 0
        layer.append(active.crosshair)
      }
      preview.node.append(layer)
      button.textContent = '返回模型'
      button.setAttribute('aria-pressed', 'true')
      button.title = third ? '第三人称 · 拖动旋转、滚轮缩放 · 返回编辑视角' : `第一人称 · ${frame.camera.fov}° · 返回编辑视角`
      draw()
    } catch (error) {
      stop()
      Blockbench.showQuickMessage(`映射预览失败：${error.message}`)
    }
  }
  function update() {
    if (!Project?.[mappingKey] || Project.format.id !== 'geckolib_model') {
      if (buttons.size) reset()
      return
    }
    for (const [preview, button] of buttons) {
      if (button.isConnected && preview.canvas.isConnected) continue
      if (active?.button.parentNode === button) stop()
      button.remove()
      buttons.delete(preview)
    }
    for (const preview of Preview.all) {
      if (preview.offscreen || !preview.canvas?.isConnected || buttons.has(preview)) continue
      const bar = document.createElement('div')
      bar.className = 'bb-new-eyes-toggle'
      for (const third of [false, true]) {
        const button = document.createElement('button')
        button.textContent = third ? '第三人称' : '第一人称'
        button.title = third ? '查看玩家持握，拖动旋转、滚轮缩放' : '预览当前时间轴姿态和准星'
        button.type = 'button'
        button.setAttribute('aria-pressed', 'false')
        button.onclick = event => { event.stopPropagation(); toggle(preview, button, third) }
        bar.append(button)
      }
      preview.node.append(bar)
      buttons.set(preview, bar)
    }
    draw()
  }
  handles.push(Blockbench.addCSS(`
    .preview .bb-new-eyes-toggle { position:absolute; z-index:6; bottom:12px; right:12px; display:flex; gap:4px; max-width:calc(100% - 24px); flex-wrap:wrap; justify-content:flex-end; }
    .preview .bb-new-eyes-toggle button { width:auto; padding:0 12px; background:var(--color-button); color:var(--color-text); }
    .preview .bb-new-eyes-toggle button:hover,.preview .bb-new-eyes-toggle button[aria-pressed=true] { background:var(--color-accent); color:var(--color-accent_text); }
    .preview .bb-new-eyes { position:absolute; inset:0; z-index:5; display:grid; grid-template:100% / 100%; place-items:center; background:var(--color-back); overflow:hidden; }
    .preview .bb-new-eyes canvas { position:static; grid-area:1 / 1; width:auto; height:auto; pointer-events:none; }
    .preview .bb-new-eyes canvas:first-child { background:#202733; }
  `))
  on('render_frame', update)
  on('unselect_project', reset)
  on('select_no_project', reset)
  function refreshFrame() {
    if (!active || active.project !== Project || !Project?.[mappingKey]) return stop()
    // 手工修改灰模几何后重算局部握点，普通播放帧不重新分配几何。
    try {
      const frame = createMappedScene(Project, active.third)
      active.frame.dispose()
      active.frame = frame
      active.binding = Project[mappingKey]
    } catch (error) {
      stop()
      Blockbench.showQuickMessage(error.message)
    }
  }
  on('finished_edit', refreshFrame)
  on('undo', refreshFrame)
  on('redo', refreshFrame)
  return () => {
    reset()
    for (const handle of handles) handle?.delete()
  }
}
