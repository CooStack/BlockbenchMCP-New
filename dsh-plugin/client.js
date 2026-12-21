window.__ModuleLoader__.load({
  id: '@local/blockbench-new',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const id = 'blockbench-mcp'
    const title = 'Blockbench MCP'
    const messages = {
      zh: {
        refresh: '刷新', current: '当前工程', other: '其他已打开的工程', open: '已打开的工程',
        empty: 'Blockbench 暂无打开的工程', unnamed: '未命名工程', show: '在 Blockbench 中显示',
        unavailable: '无法连接 Blockbench，启动应用并启用 Blockbench-new 插件后刷新',
        closed: '工程已关闭，刷新列表可查看其他工程', forbidden: '查看和切换工程需要所有者权限',
        focusFailed: '切换失败，刷新列表后重新选择工程',
        preview: '当前模型三视图', previewFailed: '三视图加载失败，点击「刷新」重新取图',
        elements: '个元素', hint: '点击工程切换 Blockbench 标签',
        hidden: 'Blockbench 窗口已隐藏，可继续后台编辑',
      },
      en: {
        refresh: 'Refresh', current: 'Current project', other: 'Other open projects', open: 'Open projects',
        empty: 'No projects are open in Blockbench', unnamed: 'Untitled project', show: 'Show in Blockbench',
        unavailable: 'Cannot connect to Blockbench. Start the app, enable Blockbench-new, then refresh.',
        closed: 'This project has closed. Refresh the list.', forbidden: 'Only the owner can view and switch projects.',
        focusFailed: 'Could not switch projects. Refresh and try again.',
        preview: 'Three views of the current model', previewFailed: 'Preview unavailable. Refresh to try again.',
        elements: 'elements', hint: 'Select a project to show its tab in Blockbench.',
        hidden: 'Blockbench is hidden. Editing can continue in the background.',
      },
    }

    function Icon({ size }) {
      return h('svg', { width: size, height: size, viewBox: '4 4 28 28', fill: 'none', stroke: 'currentColor',
        strokeLinejoin: 'round', 'aria-hidden': true },
      h('path', { vectorEffect: 'non-scaling-stroke', d: 'm18 5 11 6.3v13.4L18 31l-11-6.3V11.3L18 5ZM18 18v13M7 11.3l11 6.4 11-6.4M18 5v13' }))
    }

    return {
      inject: ['slots', 'connection', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(id, messages))
        const t = ctx.locale.bind(id)
        const requestProject = (method, project) => ctx.connection.rpc.call('/api', id, { method, project })

        function Projects() {
          const [snapshot, setSnapshot] = React.useState(null)
          const [busy, setBusy] = React.useState(false)
          const [error, setError] = React.useState(null)
          const [image, setImage] = React.useState(null)
          const [refreshId, setRefreshId] = React.useState(0)
          const pending = React.useRef(null)
          async function update(project, automatic = false, refreshPreview = true) {
            if (pending.current && (automatic || !pending.current.automatic)) return
            const request = { automatic }
            pending.current = request
            if (!automatic) setBusy(true)
            try {
              const result = await requestProject(project ? 'focus' : 'list', project)
              if (request !== pending.current) return
              if (result.ok) {
                setSnapshot(result.value)
                if (refreshPreview) setRefreshId(id => id + 1)
                setError(previous => automatic && ['closed','focusFailed'].includes(previous) ? previous : null)
              } else {
                setError(Object.hasOwn(messages.en, result.error.code) ? result.error.code : 'unavailable')
              }
            } catch {
              if (request === pending.current) setError('unavailable')
            } finally {
              if (request === pending.current) {
                pending.current = null
                setBusy(false)
              }
            }
          }
          React.useEffect(() => {
            const refresh = () => { if (!document.hidden) void update(undefined, true) }
            void update()
            const timer = setInterval(() => { if (!document.hidden) void update(undefined, true, false) }, 2500)
            window.addEventListener('focus', refresh)
            document.addEventListener('visibilitychange', refresh)
            return () => {
              clearInterval(timer)
              window.removeEventListener('focus', refresh)
              document.removeEventListener('visibilitychange', refresh)
            }
          }, [])

          const projects = snapshot?.projects ?? []
          const current = projects.find(item => item.uuid === snapshot.current)
          const others = projects.filter(item => item !== current)
          const previewKey = current?.count ? `${current.uuid}:${current.revision}:${current.count}:${refreshId}` : null
          React.useEffect(() => {
            if (!previewKey) return
            let active = true
            const finish = data => { if (active) setImage({ key: previewKey, project: current.uuid, data }) }
            requestProject('preview', current.uuid)
              .then(result => finish(result.ok ? result.value : null), () => finish(null))
            return () => { active = false }
          }, [previewKey])
          function row({ uuid, name, format, count }) {
            return h('button', { key: uuid, type: 'button', disabled: busy, title: `${t('show')} · ${uuid}`,
              onClick: () => update(uuid), 'aria-current': uuid === snapshot.current || undefined },
            h(Icon, { size: 18 }), h('span', null, name || t('unnamed')),
            h('small', null, [format, count != null && `${count} ${t('elements')}`, uuid.slice(0, 8)].filter(Boolean).join(' · ')))
          }
          return h('div', { className: 'bb-mcp', 'aria-busy': busy },
            h('style', null, `
              .bb-mcp{height:100%;width:100%;overflow:auto;box-sizing:border-box;padding:calc(32px + var(--dsh-frame-top-clearance,0px)) 20px 36px;color:var(--dsw-alias-label-primary);font-size:13px}
              .bb-mcp section{max-width:720px;margin:auto;overflow-wrap:anywhere}
              .bb-mcp header,.bb-mcp button{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
              .bb-mcp header{justify-content:space-between}
              .bb-mcp h1{font-size:22px;font-weight:500;margin:0}
              .bb-mcp h2{font-size:14px;font-weight:500;margin:28px 0 8px}
              .bb-mcp button{font:inherit;color:inherit;text-align:left;padding:12px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:10px;cursor:pointer}
              .bb-mcp section>button{width:100%;margin-top:6px}
              .bb-mcp img{display:block;width:100%;margin-top:12px;border-radius:10px}
              .bb-mcp header button{padding:6px 12px}
              .bb-mcp button span{flex:1 1 120px;min-width:0;overflow-wrap:anywhere}
              .bb-mcp button:hover:enabled,.bb-mcp button:focus-visible{border-color:var(--dsw-alias-brand-primary)}
              .bb-mcp button:disabled{cursor:wait;opacity:.7}
              .bb-mcp small,.bb-mcp p{font-size:13px;color:var(--dsw-alias-label-secondary)}
              .bb-mcp [role=alert]{color:var(--dsw-alias-state-error-primary)}
              .bb-mcp progress{width:100%;margin-top:24px;accent-color:var(--dsw-alias-brand-primary)}
            `),
            h('section', null,
              h('header', null, h('h1', null, title), h('button', { type: 'button', disabled: busy, onClick: () => update() }, t('refresh'))),
              error && h('p', { role: 'alert' }, t(error)),
              snapshot?.hidden && h('p', { role: 'status' }, t('hidden')),
              !snapshot && busy && h('progress', { 'aria-label': t('open') }),
              projects.length > 0 && h('p', null, t('hint')),
              snapshot && !projects.length && h('p', null, t('empty')),
              current && h('h2', null, t('current')), current && row(current),
              previewKey && image?.project === current.uuid && image.data && h('img', { src: `data:image/png;base64,${image.data}`, alt: t('preview') }),
              previewKey && image?.key !== previewKey && h('progress', { 'aria-label': t('preview') }),
              previewKey && image?.key === previewKey && !image.data && h('p', null, t('previewFailed')),
              others.length > 0 && h('h2', null, t(current ? 'other' : 'open')), others.map(row)))
        }

        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: id }, Projects))
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id, order: 31, label: title }, Icon))
      },
    }
  },
})
