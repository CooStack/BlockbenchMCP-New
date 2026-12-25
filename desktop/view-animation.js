import { evaluatePose, preservePose } from './rig-animation.js'

// 仅在映射视角求值时配对。普通骨架编辑、烘焙仍按原动画 UUID 操作。
export function resolveViewAnimation(animations, selected, view) {
  if (!selected?.name) return selected
  const base = selected.name.replace(/\.(fp|tp)$/, '')
  for (const name of [`${base}.${view}`, base]) {
    if (selected.name === name) return selected
    const matches = animations.filter(item => item.name === name)
    if (matches.length > 1) throw Error(`视角动画“${name}”重名，请先重命名。`)
    if (matches.length) return matches[0]
  }
  // null 表示这个动作没有为该侧提供片段。不能沿用另一侧的编辑姿态。
  return null
}

// 编辑器不切片、不跳帧。预览和 show 都在恢复前读取临时姿态的矩阵。
export function withViewPose(view, read) {
  const selected = globalThis.Modes?.animate && Animation.selected
  if (!selected) return read(undefined)
  const clip = resolveViewAnimation(Project.animations, selected, view)
  if (clip === selected && !Project.animations.some(a => a !== clip && a.playing)) return read(clip)
  const restore = preservePose(clip, selected)
  try {
    evaluatePose(clip, clip ? Math.min(Timeline.time, clip.length) : 0)
    return read(clip)
  } finally {
    restore()
  }
}
