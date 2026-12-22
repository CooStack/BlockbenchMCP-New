// 坐标始终相对有效画幅，排除标题、拼图边框和留黑。空心十字保留落点本身。
export function drawCrosshair(ctx, x, y, width, height) {
  const size = Math.min(width, height)
  const unit = Math.max(1, Math.round(size / 330))
  const radius = Math.max(7, Math.round(size / 40))
  const gap = Math.max(2, unit * 2)
  const cx = x + width / 2, cy = y + height / 2
  const weight = Math.max(2, unit)
  const previous = ctx.fillStyle
  for (const edge of [1, 0]) {
    ctx.fillStyle = edge ? '#10141ded' : '#ffffff'
    const w = weight + 2 * edge, h = radius - gap + 2 * edge
    for (const start of [-radius, gap]) {
      ctx.fillRect(cx - w / 2, cy + start - edge, w, h)
      ctx.fillRect(cx + start - edge, cy - w / 2, h, w)
    }
  }
  ctx.fillStyle = previous
}

// 尚未画背景和 HUD 时读实际像素，镂空贴图不会因包围盒投影而误判。
export function aimCoverage(ctx, x, y, width, height) {
  const half = Math.max(2, Math.round(Math.min(width, height) * 0.04))
  const cx = x + width / 2, cy = y + height / 2
  const w = 2 * half + width % 2, h = 2 * half + height % 2
  const { data } = ctx.getImageData(Math.floor(cx) - half, Math.floor(cy) - half, w, h)
  let count = 0, center = 0
  for (let i = 0; i < w * h; i++) {
    if (!(data[4*i+3] >= 128)) continue
    count++
    if (Math.abs(2 * (i % w) + 1 - w) <= 1 && Math.abs(2 * Math.floor(i/w) + 1 - h) <= 1) center++
  }
  return { blocked: center > 0, percent: Math.round(100 * count / (w * h)) }
}

// 自动回执的图片保持紧凑，另查修改区间内约每游戏刻一帧，长动作最多补查 17 帧。
export function scanTimes(times, length) {
  const start = Math.max(0, times[0] - 0.05)
  const end = Math.min(length, times.at(-1) + 0.05)
  const steps = Math.max(1, Math.min(16, Math.ceil((end - start) * 20 - 1e-8)))
  const result = []
  for (let i = 0; i <= steps; i++) {
    const t = start + (end - start) * i / steps
    if (!times.some(key => Math.abs(key-t) < 0.001)) result.push(t)
  }
  return result
}
