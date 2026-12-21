export const renderSchema = {
  type: 'object',
  properties: {
    animation_id: { type: 'string', minLength: 1, description: '动画名称或 UUID。' },
    times: { type: 'array', items: { type: 'number', minimum: 0 }, minItems: 1, maxItems: 64, description: '采样时间（秒），1–64 项，省略时用当前时间轴位置或动画 0 秒。' },
    width: { type: 'integer', minimum: 128, maximum: 1024, default: 384, description: '单帧宽度（像素），128–1024。' },
    height: { type: 'integer', minimum: 128, maximum: 1024, default: 384, description: '单帧高度（像素），128–1024。' },
    columns: { type: 'integer', minimum: 1, maximum: 8, default: 3, description: '拼图列数，1–8。' },
    views: { type: 'object', minProperties: 1, maxProperties: 4, description: '1–4 个相机方向。键以英文字母开头，后续用英文字母、数字、_ 或 -。值为从模型中心指向相机的非零 [x,y,z]。', additionalProperties: { type: 'array', items: { type: 'number' }, minItems: 3, maxItems: 3 } },
    background: { type: 'string', description: '拼图背景颜色，如 #20242a。省略时自动选择。' }
  },
  required: []
}

export const renderHelp = `返回当前工程的 PNG 拼图。每帧宽高 128–1024 像素，times 为 1–64 个非负秒数，views 为 1–4 个非零方向 [x,y,z]。每个视角独立取景，同一视角共用各帧范围。
示例：{"animation_id":"animation.idle","times":[0,0.4,0.8],"columns":3,"views":{"front":[0,0,-1],"side":[1,0,0]}}
仅传 animation_id 从 0 秒采样。省略 animation_id 和 times 时截当前画面。`;

const DEFAULT_VIEWS = { front: [0, 0, -1] }
const DEFAULT_SIZE = 384
const MAX_PIXELS = 16_777_216

function validate(args) {
  const options = args ?? {}
  const width = options.width ?? DEFAULT_SIZE
  const height = options.height ?? DEFAULT_SIZE
  const requestedColumns = options.columns ?? 3
  const views = options.views ?? DEFAULT_VIEWS
  const times = options.times ?? [options.animation_id !== undefined ? 0 : Timeline.time]
  if (!Number.isInteger(width) || width < 128 || width > 1024 || !Number.isInteger(height) || height < 128 || height > 1024) {
    throw new Error(`width=${width}、height=${height}，帧宽高需为 128–1024 像素整数。`)
  }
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
  const cells = times.length * entries.length
  const columns = Math.min(cells, requestedColumns)
  const rows = Math.ceil(cells / columns)
  const sheetHeight = (height + 24) * rows
  if (sheetHeight > 16384) throw new Error(`拼图高度 ${sheetHeight} 超过 16384 像素，增大 columns 或减少采样帧数。`)
  if (width * columns * sheetHeight > MAX_PIXELS) throw new Error(`拼图 ${columns * width}×${sheetHeight} 超过 ${MAX_PIXELS} 像素，减小 width、height 或分批传 times。`)
  return { width, height, columns, rows, views: entries, times, background: options.background }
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
  if (clip?.length > 0 && options.times.some(time => time > clip.length)) {
    const time = options.times.find(value => value > clip.length)
    throw new Error(`times 中的 ${time}s 超出动画“${clip.name}”范围 0–${clip.length}s。`)
  }
  const originalTime = Timeline.time
  const pose = []
  const tracks = clip && { ...clip.animators }
  if (clip) {
    for (const node of [...Group.all, ...Project.elements]) {
      const mesh = node.mesh
      if (!mesh) continue
      for (const key of ['position', 'rotation', 'scale', 'pre_rotation']) {
        const original = mesh[key]
        const value = original?.clone()
        const own = Object.hasOwn(mesh, key)
        pose.push(() => {
          if (value) original.copy(value)
          if (!own) delete mesh[key]
          else if (mesh[key] !== original) mesh[key] = original
        })
      }
    }
  }
  const originalBackground = Canvas.scene.background
  const sheet = document.createElement('canvas')
  const context = sheet.getContext('2d')
  const labels = []
  let failure
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
  try {
    Canvas.scene.background = null
    const seek = time => {
      if (clip) {
        // 同步采样期间不调用 select、pause 或 setTime，避免改动界面和播放器。
        Timeline.time = time
        Animator.showDefaultPose(true)
        Animator.stackAnimations([clip], false, {}, { effects: false })
        Animator.displayMeshDeformation()
      }
      Canvas.scene.updateMatrixWorld(true)
    }
    const views = options.views.map(([name, direction]) => {
      const camera = new THREE.OrthographicCamera()
      camera.position.fromArray(direction).normalize()
      if (!direction[0] && !direction[2]) camera.up.set(0, 0, -1)
      camera.lookAt(0, 0, 0)
      camera.updateMatrixWorld(true)
      return { name, camera, bounds: new THREE.Box3() }
    })
    const transform = new THREE.Matrix4()
    const box = new THREE.Box3()
    for (const time of options.times) {
      seek(time)
      for (const { mesh } of Project.elements ?? Cube.all) {
        if (!mesh?.geometry || mesh.visible === false) continue
        mesh.geometry.computeBoundingBox()
        for (const { camera, bounds } of views) {
          transform.multiplyMatrices(camera.matrixWorldInverse, mesh.matrixWorld)
          bounds.union(box.copy(mesh.geometry.boundingBox).applyMatrix4(transform))
        }
      }
    }
    if (views[0].bounds.isEmpty()) throw new Error('当前工程没有可渲染的几何体。')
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
    sheet.height = options.rows * (height + 24)
    renderer.setSize(width, height, false)
    for (const { name, camera, bounds } of views) {
      const center = bounds.getCenter(new THREE.Vector3())
      const size = bounds.getSize(new THREE.Vector3())
      const scale = Math.max(size.x / width, size.y / height, 1e-8) / 0.92
      camera.left = center.x - width * scale / 2
      camera.right = center.x + width * scale / 2
      camera.top = center.y + height * scale / 2
      camera.bottom = center.y - height * scale / 2
      camera.translateZ(bounds.max.z + 1)
      camera.near = 0.01
      camera.far = size.z + 2
      camera.updateProjectionMatrix()
      for (const time of options.times) {
        seek(time)
        let renderError
        let rendered = false
        Canvas.withoutGizmos(() => {
          try {
            renderer.render(Canvas.scene, camera)
            rendered = true
          } catch (error) {
            renderError = error
          }
        })
        if (renderError) throw renderError
        if (!rendered || renderer.getContext().isContextLost()) throw new Error('Blockbench 离屏渲染器失败或 WebGL 上下文丢失。')
        const x = (labels.length % columns) * width
        const y = Math.floor(labels.length / columns) * (height + 24)
        context.drawImage(renderer.domElement, x, y + 24, width, height)
        labels.push({ x, y, text: clip ? `${name} · ${Number(time.toFixed(3))}s` : name })
      }
    }
  } catch (error) {
    failure = error
  } finally {
    Canvas.scene.background = originalBackground
    try {
      if (clip) {
        Timeline.time = originalTime
        for (const key of Object.keys(clip.animators)) if (!Object.hasOwn(tracks, key)) delete clip.animators[key]
        Object.assign(clip.animators, tracks)
        for (const restore of pose) restore()
        Canvas.scene.updateMatrixWorld(true)
        Animator.displayMeshDeformation()
      }
      Canvas.scene.updateMatrixWorld(true)
    } catch (restoreError) {
      failure ??= new Error(`恢复 Blockbench 时间轴状态失败：${restoreError.message}`)
    }
    renderer.dispose()
    renderer.forceContextLoss?.()
  }
  if (failure) throw failure

  context.globalCompositeOperation = 'destination-over'
  context.fillStyle = options.background ?? (lightPixels(context, sheet.width, sheet.height) ? '#151b24' : '#e6ecf2')
  context.fillRect(0, 0, sheet.width, sheet.height)
  context.globalCompositeOperation = 'source-over'
  context.fillStyle = lightPixels(context, 1, 1) ? '#151b24' : '#fff'
  context.font = '14px sans-serif'
  for (const { text, x, y } of labels) context.fillText(text, x + 8, y + 17)
  const png = sheet.toDataURL('image/png')
  if (!png.startsWith('data:image/png;base64,')) throw new Error('画布未返回 PNG base64 数据。')
  return {
    text: `已渲染 ${options.times.length} 个时间点 × ${options.views.length} 个离屏视角，共 ${labels.length} 帧，时间轴和用户视口已恢复。`,
    image: png.slice('data:image/png;base64,'.length)
  }
}
