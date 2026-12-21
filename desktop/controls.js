const compact=text=>String(text??'').replace(/\s+/g,' ').trim().slice(0,80)
const paging='search 筛选，offset 默认 0，limit 默认 15（1–100）。'
function page(items,{search='',offset=0,limit=15}){
  if(!Number.isInteger(offset)||offset<0)throw Error('offset 需为非负整数，从 0 开始')
  if(!Number.isInteger(limit)||limit<1||limit>100)throw Error('limit 需为 1–100 的整数')
  const matches=items.filter(x=>JSON.stringify(x).toLowerCase().includes(search.toLowerCase()))
  return {total:matches.length,next:offset+limit<matches.length?offset+limit:null,items:matches.slice(offset,offset+limit)}
}
function enabled(item){try{return !!Condition(item.condition)}catch{return false}}
const topDialog=()=>globalThis.Dialog?.stack?.at(-1)??globalThis.open_dialog
const settle=()=>new Promise(resolve=>setTimeout(resolve,32))
const visible=node=>node?.isConnected&&node.getClientRects().length&&getComputedStyle(node).visibility==='visible'
const sensitive=node=>node.matches('input[type=password],input[type=file]')
const label=node=>compact(node.getAttribute('aria-label')||node.title||node.placeholder||node.innerText||node.id)
const controls='button,input,textarea,select,[contenteditable=true],[role=button],[role=menuitem],[tabindex],.tool,.menu li,.panel_handle,.tab,canvas'
const snapshots=new Map()
function scan(args,owner){
  const root=args.root?document.querySelector(args.root):document
  if(!root)throw Error('root 未匹配到节点，请核对 CSS 选择器或省略 root 扫描整个窗口')
  const nodes=[...root.querySelectorAll(args.selector||controls)].filter(n=>visible(n)&&!sensitive(n))
  const token=crypto.randomUUID().slice(0,12)
  const rows=nodes.map((n,i)=>{
    const r=n.getBoundingClientRect()
    return [i,n.tagName.toLowerCase(),n.id,label(n),...[r.x,r.y,r.width,r.height].map(Math.round),!!n.disabled]
  })
  if(snapshots.size>=32)snapshots.delete(snapshots.keys().next().value)
  snapshots.set(owner,{token,nodes,rows,project:Project,dialog:topDialog()})
  return {token,dialog:topDialog()?.id,...page(rows,args)}
}
function resolveNode({token,index,selector,x,y},owner){
  let node
  if(index!==undefined){
    const snap=snapshots.get(owner)
    if(!snap||snap.token!==token||snap.project!==Project||snap.dialog!==topDialog())throw Error('token 与当前快照不符，请重新 scan 获取 token 和 index')
    node=snap.nodes[index]
    if(!node||label(node)!==snap.rows[index][3])throw Error(`index=${index} 未指向原控件，请重新 scan 核对 index`)
  }else if(selector){
    const matches=[...document.querySelectorAll(selector)].filter(visible)
    if(matches.length!==1)throw Error(`selector 匹配 ${matches.length} 个可见控件，请指定唯一目标或用 scan 获取 token 和 index`)
    node=matches[0]
  }else if(Number.isFinite(x)&&Number.isFinite(y))node=document.elementFromPoint(x,y)
  if(!visible(node)||node.disabled||sensitive(node))throw Error('请用 scan 的 token 和 index 指向可见且启用的控件；不支持密码框或文件框')
  return node
}
async function interact(args,owner){
  const {op='click',value,steps=8,to,key,code,ctrl,alt,shift,meta}=args
  const node=resolveNode(args,owner),box=node.getBoundingClientRect(),project=Project
  const x=args.x??box.left+box.width/2,y=args.y??box.top+box.height/2
  const init={bubbles:true,cancelable:true,ctrlKey:!!ctrl,altKey:!!alt,shiftKey:!!shift,metaKey:!!meta,clientX:x,clientY:y,view:window}
  const emit=(target,type,data={})=>target.dispatchEvent(new MouseEvent(type,{...init,...data}))
  if(op==='set'){
    if(node.readOnly)throw Error('只读控件不能用 op:set，读取请用 op:read')
    if(node.type==='checkbox'||node.type==='radio'){
      if(typeof value!=='boolean'||(node.type==='radio'&&!value))throw Error(node.type==='radio'?'单选框只能用 value:true 选中':'复选框的 value 需为 true 或 false')
      if(node.checked!==value)node.click()
    }else{
      if(node.isContentEditable)node.textContent=String(value)
      else if(node.matches('input,textarea,select'))node.value=String(value)
      else throw Error('op:set 仅支持输入框、文本框、下拉框和可编辑文本')
      for(const event of ['input','change'])node.dispatchEvent(new Event(event,{bubbles:true}))
    }
  }else if(op==='key'){
    node.focus()
    for(const event of ['keydown','keyup'])node.dispatchEvent(new KeyboardEvent(event,{...init,key,code}))
  }else if(op==='drag'){
    if(!Array.isArray(to)||to.length!==2||!to.every(Number.isFinite))throw Error('拖动终点 to 需为两个有限坐标 [x,y]')
    if(!Number.isInteger(steps)||steps<1||steps>80)throw Error('拖动步数 steps 需为 1–80 的整数')
    let point={}
    try{
      emit(node,'mousedown',{buttons:1})
      for(let i=1;i<=steps;i++){
        if(Project!==project)throw Error('拖动时工程已切换，请先核对目标工程和控件位置')
        point={clientX:x+(to[0]-x)*i/steps,clientY:y+(to[1]-y)*i/steps}
        emit(document.elementFromPoint(point.clientX,point.clientY)??document,'mousemove',{...point,buttons:1})
        await new Promise(resolve=>setTimeout(resolve,10))
      }
    }finally{emit(document,'mouseup',point)}
  }else if(op==='scroll')node.scrollBy(args.dx??0,args.dy??0)
  else if(op==='wheel')node.dispatchEvent(new WheelEvent('wheel',{...init,deltaX:args.dx,deltaY:args.dy}))
  else if(op==='hover'){for(const event of ['mouseover','mouseenter','mousemove'])emit(node,event)}
  else if(op==='focus'||op==='blur')node[op]()
  else if(['click','double','right'].includes(op)){
    const right=op==='right',button=right?2:0
    for(let detail=1;detail<=(op==='double'?2:1);detail++){
      emit(node,'mousedown',{button,buttons:right?2:1,detail});emit(node,'mouseup',{button,detail});emit(node,right?'contextmenu':'click',{button,detail})
    }
    if(op==='double')emit(node,'dblclick',{detail:2})
  }else if(op!=='read')throw Error(`未知控件操作 op=${op}，用 bb_catalog(name="ui") 查看可选值`)
  await settle()
  if(Project!==project)return {switched:true}
  return {label:label(node),dialog:topDialog()?.id,value:!sensitive(node)&&node.matches('input,textarea,select')?(['radio','checkbox'].includes(node.type)?node.checked:compact(node.value)):undefined}
}
export function registerControls({add,info}){
  add('panels',`列出面板。${paging}传面板 id 和 folded:true 折叠，false 展开。`,args=>{
    const panels=globalThis.Panels??Interface.Panels
    if(args.folded!==undefined){
      if(!Object.hasOwn(panels,args.id))throw Error(`未找到面板 id=${args.id}，省略 folded 查看可选 id`)
      if(typeof args.folded!=='boolean')throw Error('folded 需为 true（折叠）或 false（展开）')
      panels[args.id].fold(args.folded)
    }
    return info(page(Object.entries(panels).map(([id,p])=>[id,compact(p.name),p.slot,p.folded,p.isVisible?.()]),args))
  },true)
  add('widget',`列出工具栏控件。${paging}传 id 读取当前值和可选项或范围；另传 value 设置滑块数值、下拉选项键或开关布尔值。`,async args=>{
    const {id,value}=args
    const kind=a=>['NumSlider','BarSlider','BarSelect','Toggle'].find(k=>typeof globalThis[k]==='function'&&a instanceof globalThis[k])
    if(!id)return info(page(Object.entries(BarItems).filter(([,a])=>kind(a)).map(([key,a])=>[key,compact(a.name),kind(a),enabled(a)]),args))
    const item=Object.hasOwn(BarItems,id)&&BarItems[id],type=item&&kind(item)
    if(!type||!enabled(item))throw Error(`工具栏控件 id=${id} 不可用，省略 id 可查看控件及启用状态`)
    const options=type==='BarSelect'?Object.keys(item.options).filter(k=>enabled(item.options[k])):undefined
    const read=()=>type==='Toggle'?item.value:item.get()
    if(value!==undefined){
      const event=new MouseEvent('click')
      if(type==='Toggle'){
        if(typeof value!=='boolean')throw Error(`开关 ${id} 的 value 需为 true 或 false`)
        if(item.value!==value)item.trigger(event)
      }else if(options){
        if(!options.includes(value))throw Error(`${id} 的 value 不在可用选项中，仅传 id 可查看 options`)
        item.change(value,event)
      }else{
        const before=Number(read())
        if(!Number.isFinite(value))throw Error(`滑块 ${id} 的 value 需为有限数`)
        if(!Number.isFinite(before))throw Error(`无法读取滑块 ${id} 的当前数值，请先核对控件状态`)
        item.onBefore?.(event)
        try{item.change(type==='NumSlider'?()=>value:value,event);item.update?.()}
        finally{item.onAfter?.(type==='NumSlider'?Number(read())-before:event)}
      }
      await settle()
    }
    return info({id,type,value:read(),options,min:item.settings?.min,max:item.settings?.max})
  },true)
  add('scan',`扫描可见控件，排除密码框和文件框。用 CSS 选择器 root 限定范围、selector 指定控件。${paging}返回 token 和 [index,标签,id,名称,x,y,宽,高,禁用]，供 ui 定位。`,(args,owner)=>info(scan(args,owner)),true)
  add('ui','用最新 scan 的 token 和 index、唯一 CSS selector 或窗口坐标 x、y 定位。op 默认 click，可选 read、double、right、hover、focus、blur、set（value）、key（key、code）、scroll/wheel（dx、dy 默认 0）、drag（to:[x,y]，steps 默认 8，整数 1–80）。修饰键 ctrl、shift、alt、meta。',async(args,owner)=>info(await interact(args,owner)),true)
  add('actions',`列出可用动作 ID，all:true 包含禁用项。details:true 分页返回名称、类别、插件和可用性。${paging}传 run 直接触发动作 ID，可配 ctrl、shift、alt。`,async args=>{
    const {run,details,all,search=''}=args
    if(run){
      const action=Object.hasOwn(BarItems,run)&&BarItems[run]
      if(!action||!enabled(action)||typeof action.trigger!=='function')throw Error(`动作 run=${run} 不可用，省略 run 查看可触发的 ID`)
      const result=await action.trigger(new MouseEvent('click',{ctrlKey:!!args.ctrl,shiftKey:!!args.shift,altKey:!!args.alt}))
      if(result===false)throw Error(`动作 run=${run} 未触发，请核对当前模式和选择`)
      await settle()
      return info(details?{run,mode:Modes.selected?.id,dialog:topDialog()?.id}:run)
    }
    const rows=[]
    for(const [id,a] of Object.entries(BarItems)){
      const ok=enabled(a)&&typeof a.trigger==='function'
      if(ok||all)rows.push([id,compact(a.name),a.category,a.plugin?.id??String(a.plugin??''),ok])
    }
    return info(details?page(rows,args):rows.filter(r=>r.join(' ').toLowerCase().includes(search.toLowerCase())).map(r=>r[0]))
  },true)
  add('dialog','读取当前对话框的表单值（不含密码和文件）。details:true 附 id、字段类型和选项。可传 id 核对目标，values:{字段名:值} 填表，confirm:true 提交或 cancel:true 取消。',async({id,values,confirm,cancel,details})=>{
    const dialog=topDialog()
    if(!dialog)throw Error('当前没有对话框，请先打开目标对话框')
    if(id&&id!==dialog.id)throw Error(`id=${id} 与当前对话框不符，单传 details:true 核对 id`)
    if(cancel&&confirm)throw Error('confirm:true 和 cancel:true 只能选一个')
    if(cancel){dialog.cancel();await settle();return info({cancelled:dialog.id})}
    const form=dialog.form_config??dialog.form?.config??{}
    const fields=Object.entries(form).filter(([,f])=>f&&typeof f==='object').map(([k,f])=>[k,f.type??'text',compact(f.label),Object.keys(f.options??{})])
    if(values){dialog.setFormValues(values);await settle()}
    const result={...dialog.getFormResult?.()}
    for(const [key,type] of fields)if(type==='password'||type==='file')delete result[key]
    if(confirm){if(topDialog()!==dialog)throw Error('对话框已切换，未提交；单传 details:true 核对当前 id');dialog.confirm();await settle()}
    return info(details?{id:dialog.id,fields,values:result,active:topDialog()?.id}:result)
  },true)
}
