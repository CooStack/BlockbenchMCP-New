// Blockbench 的 Ctrl+S 还会分别保存贴图和外置动画；只有路径指向已有文件才不会再次弹出选择框。
function filename(name) {
  const stem = Array.from(name.replace(/\.bbmodel$/i, '').replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').trim()).slice(0, 48).join('').replace(/[. ]+$/, '')
  return !stem || /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(stem) ? `_${stem || 'project'}` : stem
}

export function projectSaves(fs, dir) {
  const folder = p => `${dir}/drafts/${p.uuid}`
  const draft = (p, path) => !!path && path.startsWith(folder(p) + '/')
  function create(p, name, suffix, data, encoding) {
    const base = `${folder(p)}/${filename(name)}`
    fs.mkdirSync(folder(p), {recursive:true, mode:0o700})
    for (let i=0; ; i++) {
      const path = base + (i ? `-${i}` : '') + suffix
      try {
        fs.writeFileSync(path, data, {flag:'wx', mode:0o600, encoding})
        return path
      } catch (error) {
        if (error.code !== 'EEXIST') throw error
      }
    }
  }

  function assets(p) {
    for (const texture of p.textures ?? []) {
      if (texture.path || !texture.internal || !texture.getDataURL) continue
      const png = texture.getDataURL().match(/^data:image\/png;base64,(.+)$/)
      if (!png) continue
      texture.path = create(p, texture.name.replace(/\.png$/i, ''), '.png', png[1], 'base64')
      texture.saved = true
    }
    const codec = p.format.animation_codec
    if (!p.format.animation_files || !p.animations?.length || !codec?.multiple_per_file || !codec.compileFile) return
    const clips = p.animations.filter(clip => !clip.path)
    if (!clips.length) return
    const existing = p.animations.find(clip => draft(p, clip.path) && fs.existsSync(clip.path))
    let path = existing?.path
    if (!path) {
      const data = codec.compileFile(clips)
      path = create(p, p.name, '.animation.json', typeof data === 'string' ? data : JSON.stringify(data, null, 2))
    }
    for (const clip of clips) {
      clip.path = path
      clip.saved = !existing
      if (clip.saved) clip.saved_name = clip.name
    }
  }

  function prepare(p, content, fresh = false) {
    if (!p.save_path) {
      p.save_path = create(p, p.name, '.bbmodel', content)
      // 旧标签可能有尚未进入快照的手改，不能用旧快照清除脏标记。
      if (fresh) p.saved = true
    }
    if (p === Project) assets(p)
  }
  return {prepare, draft}
}
