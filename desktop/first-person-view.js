import { createMappedScene, mappingKey } from './first-person.js'
import { thirdView } from './third-person.js'
import { projectDriver } from './arm-drive.js'
import { drawCrosshair } from './crosshair.js'
import { withViewPose } from './view-animation.js'

export function syncViewFrame(frame, third, layer) {
  return withViewPose(third ? 'tp' : 'fp', clip => {
    if (layer) {
      const name = clip === null ? '无对应动画 · 静态' : clip?.name || '当前姿态'
      const caption = `${third ? '第三人称 · 根轨混合' : '第一人称'} · ${name}`
      if (layer.dataset.clip !== caption) layer.dataset.clip = layer.title = caption
    }
    return frame.sync()
  })
}

// 与玩家保持固定距离；转动、缩放只影响第三人称检查镜头，不写回工程。
function orbit(layer) {
  const view = new THREE.Spherical().setFromVector3(new THREE.Vector3(...thirdView))
  view.radius = 128
  const defaultSpan = 44
  let span = defaultSpan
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
  return (camera,w,h,baseline) => {
    const scale = span / Math.min(w,h) / 2
    camera.left = -w*scale
    camera.right = w*scale
    camera.bottom = -h*scale
    camera.top = h*scale
    camera.position.setFromSpherical(view).add(new THREE.Vector3(0,18,-4))
    camera.lookAt(0,18,-4)
    if (baseline != null) {
      // 用鞋底四角的最低投影对齐画幅；放大检查时仍绕原中心缩放。
      camera.updateMatrixWorld(true)
      const m = camera.matrixWorldInverse.elements
      const sole = m[13] - 4*Math.abs(m[1]) - 2*Math.abs(m[9])
      const shift = sole + (h/2-baseline)*defaultSpan/Math.min(w,h)
      camera.top += shift
      camera.bottom += shift
    }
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

  const modes = {
    both: { label:'双视角', tip:'同步对照第一、第三人称，拖动第三人称可旋转', views:[false, true] },
    first: { label:'第一人称', tip:'预览当前时间轴姿态和准星，可换手', views:[false] },
    third: { label:'第三人称', tip:'查看玩家持握，可换手、拖动旋转、滚轮缩放', views:[true] }
  }
  function stop() {
    if (!active) return
    const { layer, button, panes, renderer, mode, swap } = active
    active = undefined
    layer.remove?.()
    swap.hidden = true
    button.textContent = mode.label
    button.title = mode.tip
    button.setAttribute('aria-pressed', 'false')
    for (const pane of panes) pane.frame.dispose()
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
      const { project, binding, renderer, layer, panes } = active
      if (Project !== project || binding !== project[mappingKey] || !layer.isConnected) return stop()
      if (active.driver !== projectDriver(project)) {
        refreshFrame()
        if (!active) return
      }
      const w = layer.clientWidth, h = layer.clientHeight
      if (!w || !h) return
      // 两个视角复用一个 WebGL 上下文。窄视口上下排列，第一人称始终保持绑定画幅。
      const canvas = renderer.domElement
      if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false)
      const layout = panes.length === 1 ? 'single' : w < h ? 'stack' : 'split'
      if (layer.dataset.layout !== layout) layer.dataset.layout = layout
      const baseline = layout === 'split' ? Math.min(56, Math.round(h/10)) : null
      if (baseline != null) layer.style.setProperty?.('--eye-bottom',`${baseline}px`)
      renderer.setScissorTest(false)
      renderer.clear()
      renderer.setScissorTest(true)
      for (const { node, frame, third, orbit, crosshair } of panes) {
        const pw = node.clientWidth, ph = node.clientHeight
        if (!pw || !ph) continue
        const aspect = third ? pw/ph : frame.camera.aspect
        const scale = Math.min(pw / aspect, third ? ph : ph - (baseline ?? 0))
        const width = Math.max(1, Math.round(scale * aspect)), height = Math.max(1, Math.round(scale))
        const x = node.offsetLeft + Math.floor((pw-width)/2)
        const top = !third && baseline != null ? ph-height-baseline : Math.floor((ph-height)/2)
        const y = h - node.offsetTop - top - height
        renderer.setViewport(x,y,width,height)
        renderer.setScissor(x,y,width,height)
        orbit?.(frame.camera, width, height, baseline)
        if (crosshair) {
          crosshair.style.top = `${top}px`
          crosshair.style.left = `${x-node.offsetLeft}px`
        }
        if (crosshair && (crosshair.width !== width || crosshair.height !== height)) {
          crosshair.width = width
          crosshair.height = height
          drawCrosshair(crosshair.getContext('2d'), 0, 0, width, height)
        }
        syncViewFrame(frame, third, node)
        renderer.render(frame.scene, frame.camera)
      }
      if (renderer.getContext().isContextLost()) throw Error('WebGL 上下文已丢失')
    } catch (error) {
      stop()
      Blockbench.showQuickMessage(`映射预览失败：${error.message}`)
    }
  }
  function showHand() {
    const { swap, panes } = active
    const { holding } = panes[0].frame
    swap.hidden = false
    swap.textContent = `${holding.label} · 换手`
    swap.title = `切换到${holding.hand === 'main' ? '副手' : '主手'}（惯用右手，仅预览）`
    active.driver = projectDriver(active.project)
  }
  function makeFrame(third, hand) {
    const frame = createMappedScene(Project, third, undefined, hand)
    frame.scene.background = new THREE.Color(0x202733)
    return frame
  }
  function toggle(preview, button, mode, swap) {
    const closing = active?.button === button
    const hand = active?.panes[0].frame.holding.hand
    stop()
    if (closing) return
    try {
      const layer = document.createElement('div')
      active = { project: Project, binding: Project[mappingKey], layer, button, mode, swap, panes:[] }
      const renderer = active.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      layer.className = 'bb-new-eyes'
      layer.append(renderer.domElement)
      layer.onmousedown = event => event.stopPropagation()
      for (const third of mode.views) {
        const node = document.createElement('div')
        node.className = 'bb-new-eye'
        layer.append(node)
        const pane = { node, third, frame:makeFrame(third,hand) }
        active.panes.push(pane)
        if (third) pane.orbit = orbit(node)
        else {
          pane.crosshair = document.createElement('canvas')
          pane.crosshair.width = 0
          node.append(pane.crosshair)
        }
      }
      showHand()
      preview.node.append(layer)
      button.textContent = '返回模型'
      button.setAttribute('aria-pressed', 'true')
      button.title = `${mode.label} · 返回编辑视角`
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
      const swap = document.createElement('button')
      swap.type = 'button'
      swap.hidden = true
      swap.onclick = event => {
        event.stopPropagation()
        if (active?.swap !== swap) return
        refreshFrame(active.panes[0].frame.holding.hand === 'main' ? 'off' : 'main')
        draw()
      }
      for (const mode of Object.values(modes)) {
        const button = document.createElement('button')
        button.textContent = mode.label
        button.title = mode.tip
        button.type = 'button'
        button.setAttribute('aria-pressed', 'false')
        button.onclick = event => { event.stopPropagation(); toggle(preview, button, mode, swap) }
        bar.append(button)
      }
      bar.append(swap)
      preview.node.append(bar)
      buttons.set(preview, bar)
    }
    draw()
  }
  handles.push(Blockbench.addCSS(`
    .preview .bb-new-eyes-toggle { position:absolute; z-index:6; bottom:12px; right:12px; display:flex; gap:4px; max-width:calc(100% - 24px); flex-wrap:wrap; justify-content:flex-end; }
    .preview .bb-new-eyes-toggle button { width:auto; padding:0 12px; background:var(--color-button); color:var(--color-text); }
    .preview .bb-new-eyes-toggle button[hidden] { display:none; }
    .preview .bb-new-eyes-toggle button:hover,.preview .bb-new-eyes-toggle button[aria-pressed=true] { background:var(--color-accent); color:var(--color-accent_text); }
    .preview .bb-new-eyes { position:absolute; inset:0; z-index:5; display:grid; grid-template:100% / 100%; gap:2px; background:var(--color-back); overflow:hidden; }
    .preview .bb-new-eyes[data-layout=split] { grid-template-columns:repeat(2,minmax(0,1fr)); }
    .preview .bb-new-eyes[data-layout=stack] { grid-template-rows:repeat(2,minmax(0,1fr)); }
    .preview .bb-new-eyes > canvas { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }
    .preview .bb-new-eye { position:relative; min-width:0; min-height:0; display:grid; grid-template:100% / 100%; place-items:center; overflow:hidden; }
    .preview .bb-new-eye canvas { position:absolute; width:auto; height:auto; pointer-events:none; box-shadow:inset 0 -1px 0 #b7cee6a6; }
    .preview .bb-new-eyes[data-layout=split] .bb-new-eye canvas { box-shadow:none; }
    .preview .bb-new-eyes[data-layout=split]::after { content:''; position:absolute; left:0; right:0; bottom:var(--eye-bottom); height:1px; background:#b7cee6a6; pointer-events:none; }
    .preview .bb-new-eye::after { content:attr(data-clip); position:absolute; top:12px; left:12px; max-width:calc(100% - 24px); overflow:hidden; white-space:nowrap; text-overflow:ellipsis; padding:4px 8px; border-radius:4px; background:#101620cc; color:#edf4ff; pointer-events:none; }
  `))
  on('render_frame', update)
  on('unselect_project', reset)
  on('select_no_project', reset)
  function refreshFrame(hand = active?.panes[0].frame.holding.hand) {
    if (!active || active.project !== Project || !Project?.[mappingKey]) return stop()
    // 手工修改灰模几何后重算局部握点，普通播放帧不重新分配几何。
    try {
      for (const pane of active.panes) {
        const frame = makeFrame(pane.third, hand)
        pane.frame.dispose()
        pane.frame = frame
      }
      active.binding = Project[mappingKey]
      showHand()
    } catch (error) {
      stop()
      Blockbench.showQuickMessage(error.message)
    }
  }
  for (const event of ['finished_edit','undo','redo']) on(event, () => refreshFrame())
  return () => {
    reset()
    for (const handle of handles) handle?.delete()
  }
}
