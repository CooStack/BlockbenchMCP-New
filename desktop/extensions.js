export function registerExtensions({add,change,find,info}) {
  async function decode(data){
    const image=new Image()
    image.src='data:image/png;base64,'+data
    await image.decode()
    return image
  }
  add('replace_texture','单独调用：用工作区同尺寸 PNG（path）原位替换纹理 id（名称或 UUID）。',async({id,data})=>{
    if(!data)throw Error('请单独调用 replace_texture，path 指向工作区内的 PNG')
    const project=Project,t=find(Texture.all,id,'id'),history=Undo.history.at(-1),index=Undo.index
    const image=await decode(data)
    if(Project!==project)throw Error('解码 PNG 时工程已切换，切回原工程后重试')
    if(!Texture.all.includes(t))throw Error(`纹理 id「${id}」已移除，用 texture 的 list:true 重选`)
    if(history!==Undo.history.at(-1) || index!==Undo.index)throw Error('解码 PNG 时编辑记录已变化，核对纹理后用最新 revision 重试')
    if(t.layers_enabled)throw Error(`纹理 id「${id}」已启用图层，需先合并图层`)
    if(t.locked)throw Error(`纹理 id「${id}」已锁定，解锁后重试`)
    if(!t.internal)throw Error(`纹理 id「${id}」引用外部文件，需先转为内嵌纹理`)
    if(image.width!==t.canvas.width || image.height!==t.canvas.height)throw Error(`path 的 PNG 为 ${image.width}×${image.height}，需匹配纹理尺寸 ${t.canvas.width}×${t.canvas.height}`)
    return change({textures:[t],bitmap:true},'Replace texture',()=>{
      t.ctx.clearRect(0,0,image.width,image.height)
      t.ctx.drawImage(image,0,0)
      t.updateChangesAfterEdit()
      return info({texture:t.uuid,name:t.name})
    })
  })
  add('instances','按 ids、faces、filter 查材质实例；value 设名，"" 清空。',({ids,faces,filter,value})=>{
    const cubes=ids?ids.map((id,i)=>find(Cube.all,id,`ids[${i}]`)):Cube.all.slice()
    const rows=cubes.flatMap(c=>Object.entries(c.faces).filter(([side,f])=>(!faces||faces.includes(side))&&(filter===undefined||f.material_name===filter)).map(([side,f])=>[c,side,f]))
    const result=()=>info(rows.map(([c,k,f])=>[c.name,k,f.material_name??'']))
    if(value===undefined)return result()
    if(typeof value!=='string')throw Error('value 应为材质实例名字符串，清空用 ""')
    const locked=cubes.find(c=>c.locked)
    if(locked)throw Error(`方盒「${locked.name}」已锁定，解锁或从 ids 排除`)
    return change({elements:cubes},'Material instances',()=>{
      for(const [,,f] of rows)f.material_name=value
      return result()
    })
  })
  add('texture_set','单独调用：从工作区 path（texture_set.json）导入材质 name。',async({name,maps,config})=>{
    if(!name)throw Error('name 需填写材质名称')
    if(!maps)throw Error('请单独调用 texture_set，path 指向工作区内的 texture_set.json')
    const project=Project
    const images=await Promise.all(Object.entries(maps).map(async([key,data])=>{
      if(!['color','normal','height','mer'].includes(key))throw Error(`maps.${key} 不受支持，通道可选 color、normal、height、mer`)
      return [key,await decode(data)]
    }))
    if(Project!==project)throw Error('读取纹理集时工程已切换，切回原工程后重新导入')
    const aspects={textures:[],texture_groups:[],bitmap:true}
    return change(aspects,'Texture set',()=>{
      const group=new TextureGroup({name,is_material:true});aspects.texture_groups.push(group);group.add(false)
      group.material_config.extend(config)
      for(const [ch,image] of images){
        const t=new Texture({name:`${name}_${ch}.png`,pbr_channel:ch,group:group.uuid})
        t.internal=true;t.canvas.width=t.width=image.width;t.canvas.height=t.height=image.height
        aspects.textures.push(t);t.add(false);t.ctx.drawImage(image,0,0);t.updateChangesAfterEdit()
      }
      return info({group:group.uuid,count:images.length})
    })
  })
  add('copy_keys','复制数值关键帧 clip/bone→targetClip/targetBone；channel、range、offset 秒、mirror 轴、reverse。',({clip,bone,targetClip=clip,targetBone=bone,channel,range=[0,Infinity],offset=0,mirror,reverse})=>{
    const source=find(Project.animations,clip,'clip'),target=find(Project.animations,targetClip,'targetClip')
    const group=find(Group.all,targetBone,targetBone===bone?'bone':'targetBone'),track=source.animators[find(Group.all,bone,'bone').uuid]
    const keys=track?.keyframes.filter(k=>(!channel||k.channel===channel)&&k.time>=range[0]&&k.time<=range[1])??[]
    if(!keys.length)throw Error(`clip「${clip}」的 bone「${bone}」没有匹配的源关键帧，请核对 channel 和 range（秒）`)
    const end=Number.isFinite(range[1])?range[1]:source.length
    const copies=keys.map(key=>{
      const data=key.getUndoCopy(true);delete data.uuid
      data.time=(reverse?end+range[0]-key.time:key.time)+offset
      if(!Number.isFinite(data.time)||data.time<0)throw Error('复制后的时间须为非负有限秒数，请调整 range 或 offset')
      if(target.animators[group.uuid]?.[key.channel]?.some(k=>Math.abs(k.time-data.time)<0.001))throw Error(`${targetClip}/${targetBone}/${key.channel} 在 ${data.time} 秒处冲突，调整 offset 与已有关键帧错开至少 0.001 秒`)
      if(reverse)for(const dim of ['time','value']){
        const a=`bezier_left_${dim}`,b=`bezier_right_${dim}`
        if(data[a]&&data[b]){const swap=v=>v.map(n=>dim==='time'?-n:n);[data[a],data[b]]=[swap(data[b]),swap(data[a])]}
      }
      if(mirror)for(const p of data.data_points)for(const axis of ['x','y','z']){
        if((key.channel==='position'&&axis===mirror)||(key.channel==='rotation'&&axis!==mirror))p[axis]=Number.isFinite(+p[axis])?String(-p[axis]):`-(${p[axis]})`
      }
      return data
    })
    return change({animations:[target]},'Copy animation',()=>{
      const destination=target.getBoneAnimator(group)
      for(const copy of copies)destination.addKeyframe(copy)
      target.setLength(Math.max(target.length,...copies.map(k=>k.time)))
      return info(copies.length)
    })
  })
  add('hytale','查形状、附件、重名。items 按 id 改 stretch/shading_mode/double_sided，或用 name/from/to/group 建平面。pieces:{组名:布尔}；clip、loop、visibility:[{bone,time,visible}]。',({items=[],pieces={},clip,loop,visibility=[]})=>{
    if(!['hytale_prop','hytale_character'].includes(Format.id))throw Error('Hytale 需使用 hytale_prop 或 hytale_character 格式的工程')
    const read=()=>{
      const names=Group.all.map(g=>g.name)
      return info({format:Format.id,duplicates:names.filter((n,i)=>names.indexOf(n)!==i),pieces:Group.all.filter(g=>g.is_piece).map(g=>g.name),attachments:(Project.collections??[]).filter(c=>c.export_codec==='blockymodel').map(c=>[c.name,c.children]),shapes:Cube.all.map(c=>[c.name,c.uuid,c.stretch,c.shading_mode,c.double_sided])})
    }
    if(!items.length&&!Object.keys(pieces).length&&!clip)return read()
    const a=clip?find(Project.animations,clip,'clip'):null
    const aspects={elements:[...Cube.all],groups:[...Group.all],outliner:true,...(a?{animations:[a]}:{})}
    return change(aspects,'Hytale properties',()=>{
      for(const [i,s] of items.entries()){
        if(s.shading_mode&&!['flat','standard','fullbright','reflective'].includes(s.shading_mode))throw Error(`items[${i}].shading_mode 可选 flat、standard、fullbright、reflective`)
        if(s.stretch&&(s.stretch.length!==3||!s.stretch.every?.(Number.isFinite)))throw Error(`items[${i}].stretch 需填三个有限数值 [x,y,z]`)
        let cube
        if(s.id)cube=find(Cube.all,s.id,`items[${i}].id`)
        else{
          if(s.from?.length!==3||s.to?.length!==3)throw Error(`items[${i}] 新建平面需传 from 和 to，均为 [x,y,z]`)
          if(s.to.filter((x,j)=>x===s.from[j]).length!==1)throw Error(`items[${i}] 建平面时 from 和 to 须恰好有一个轴坐标相同`)
          cube=new Cube({name:s.name,from:s.from,to:s.to,autouv:1});aspects.elements.push(cube)
          if(s.group)cube.addTo(find(Group.all,s.group,`items[${i}].group`))
          cube.init()
        }
        for(const key of ['stretch','shading_mode','double_sided'])if(s[key]!==undefined)cube[key]=s[key]
      }
      for(const [id,value] of Object.entries(pieces))find(Group.all,id,'pieces 的组名').is_piece=!!value
      if(a&&loop!==undefined){if(!['loop','once','hold'].includes(loop))throw Error('loop 可选 loop、once、hold');a.loop=loop}
      for(const [i,k] of visibility.entries()){
        if(!a)throw Error('写入 visibility 需用 clip 指定动画名称或 UUID')
        const track=a.getBoneAnimator(find(Group.all,k.bone,`visibility[${i}].bone`))
        if(!Number.isFinite(k.time)||k.time<0)throw Error(`visibility[${i}].time 须为非负有限秒数`)
        if(track.visibility.some(v=>v.time===k.time))throw Error(`骨骼「${k.bone}」在 ${k.time} 秒已有可见性关键帧，请调整 visibility[${i}].time`)
        track.addKeyframe({time:k.time,channel:'visibility',data_points:[{visibility:!!k.visible}]})
      }
      return read()
    })
  })
  add('gecko','读写 GeckoLib 的 mod、object、type（Entity/Block/Item/Armor/Object），校验骨骼名。',({mod,object,type})=>{
    if(Format.id!=='geckolib_model')throw Error('请切换到 geckolib_model 格式的 GeckoLib 工程')
    if(mod!=null&&!/^[a-z0-9_.-]+$/.test(mod))throw Error('mod 命名空间不能为空，只能用 a-z、0-9、_、.、-')
    if(object!=null&&!/^[a-z0-9_./-]+$/.test(object))throw Error('object 不能为空，只能用 a-z、0-9、_、.、/、-')
    if(type!=null&&!['Entity','Block','Item','Armor','Object'].includes(type))throw Error('type 可选 Entity、Block、Item、Armor、Object，区分大小写')
    const values={geckolib_modid:mod,model_identifier:object,geckolib_model_type:type}
    const names=Group.all.map(g=>g.name)
    const result=()=>info({mod:Project.geckolib_modid,object:Project.model_identifier,type:Project.geckolib_model_type,invalid:names.filter((n,i)=>!/^[-a-zA-Z0-9_.]+$/.test(n)||names.indexOf(n)!==i)})
    if(Object.values(values).every(v=>v==null))return result()
    return change({settings:true},'GeckoLib settings',()=>{
      for(const [key,value] of Object.entries(values))if(value!=null)Project[key]=value
      return result()
    })
  })
  add('layers','贴图 id 查图层，items:[{id?,name?,opacity?,visible?,fill?,remove?}] 编辑。',({id,items})=>{
    const t=find(Texture.all,id,'id')
    const list=()=>info(t.layers.map(l=>[l.name,l.uuid,l.opacity,l.visible]))
    if(!items)return list()
    return change({textures:[t],bitmap:true},'Layers',()=>{
      if(!t.layers_enabled)t.activateLayers(false)
      for(const [i,s] of items.entries()){
        const layer=s.id?find(t.layers,s.id,`items[${i}].id`):new TextureLayer({name:s.name},t)
        if(!s.id){layer.setSize(t.width,t.height);layer.addForEditing()}
        if(s.remove){if(t.layers.length===1)throw Error(`items[${i}].remove 不能删除最后一层`);layer.remove(false);continue}
        for(const k of ['name','opacity','visible','blend_mode','offset'])if(s[k]!==undefined)layer[k]=s[k]
        if(s.fill){layer.ctx.fillStyle=s.fill;layer.ctx.fillRect(0,0,t.width,t.height)}
      }
      t.updateLayerChanges(true);return list()
    })
  })
  add('effect','查 clip 粒子帧；传 items:[{time,effect,locator?,script?}] 追加。',({clip,items})=>{
    const a=find(Project.animations,clip,'clip')
    if(!items)return info((a.animators.effects?.particle??[]).map(k=>[k.time,k.data_points.map(p=>[p.effect,p.locator,p.script])]))
    return change({animations:[a]},'Add effects',()=>{
      const fx=a.animators.effects??=new EffectAnimator(a)
      const groups=new Map()
      for(const [i,{time,effect,locator,script}] of items.entries()){
        if(!Number.isFinite(time)||time<0)throw Error(`items[${i}].time 须为非负有限秒数`)
        if(!effect)throw Error(`items[${i}].effect 需填写粒子特效名`)
        if(fx.particle.some(k=>Math.abs(k.time-time)<1e-6))throw Error(`items[${i}].time（${time} 秒）与已有粒子关键帧冲突，请至少间隔 0.000001 秒`)
        if(!groups.has(time))groups.set(time,[])
        groups.get(time).push({effect,locator,script})
      }
      for(const [time,data_points] of groups)fx.addKeyframe({time,channel:'particle',data_points})
      return info(groups.size)
    })
  })
  add('particle','粒子 JSON：identifier、preset（spark/smoke/snow）、color、count、speed、life、components。单独导出用 output 或 pack（新目录，可附 texture PNG）。',({identifier,preset='spark',color,count=6,speed,life,components})=>{
    if(!/^[a-z0-9_.-]+:[a-z0-9_./-]+$/.test(identifier??''))throw Error('identifier 需为 namespace:id，例如 demo:spark；两段可用 a-z、0-9、_、.、-，id 还可用 /')
    const smoke=preset==='smoke',snow=preset==='snow'
    const definitions={
      'minecraft:emitter_rate_instant':{num_particles:count},
      'minecraft:emitter_lifetime_once':{active_time:0.1},
      'minecraft:emitter_shape_point':{direction:snow?[0,-1,0]:[0,1,0]},
      'minecraft:particle_lifetime_expression':{max_lifetime:life??(smoke?2:1)},
      'minecraft:particle_initial_speed':speed??(smoke?0.6:1),
      'minecraft:particle_motion_dynamic':{linear_acceleration:[0,smoke?0.2:-0.6,0]},
      'minecraft:particle_appearance_billboard':{size:[0.08,0.08],facing_camera_mode:'rotate_xyz',uv:{texture_width:128,texture_height:128,uv:[0,0],uv_size:[8,8]}},
      'minecraft:particle_appearance_tinting':{color:color??(smoke?'#aaaaaa':snow?'#ddffff':'#ffc66d')},...components
    }
    const data={format_version:'1.10.0',particle_effect:{description:{identifier,basic_render_parameters:{material:'particles_alpha',texture:'textures/particle/particles'}},components:definitions}}
    return {text:JSON.stringify(data),file:JSON.stringify(data,null,2)}
  })
  add('rig','骨架 items：type（armature/bone/locator/ik）、name、parent、origin 或 position；id 修改，IK 用 target/source/pole。bind:[{mesh,armature}]。',({items=[],bind=[]})=>{
    const types={armature:()=>Armature,bone:()=>ArmatureBone,locator:()=>Locator,ik:()=>NullObject}
    const nodes=()=>[...Outliner.elements,...Group.all]
    const lookup=(id,field)=>find(nodes(),id,field)
    if(!items.length&&!bind.length)return info(nodes().filter(o=>['armature','armature_bone','locator','null_object'].includes(o.type)).map(o=>[o.type,o.name,o.uuid,o.parent?.uuid,o.origin,o.position]))
    const aspects={elements:[...Outliner.elements],outliner:true}
    return change(aspects,'Build rig',()=>{
      const results=[]
      for(const [i,s] of items.entries()){
        if(!Object.hasOwn(types,s.type))throw Error(`items[${i}].type 可选 armature、bone、locator、ik`)
        if(['armature','bone'].includes(s.type)&&!Format.armature_rig)throw Error(`items[${i}].type=${s.type} 需要支持骨架的工程格式`)
        const Type=types[s.type]()
        const o=s.id?lookup(s.id,`items[${i}].id`):new Type()
        if(!(o instanceof Type))throw Error(`items[${i}].id「${s.id}」与 type=${s.type} 类型不符`)
        if(o.locked)throw Error(`items[${i}] 的骨架对象「${o.name}」已锁定，解锁后重试`)
        const data={}
        for(const k of ['origin','position','rotation','name','length','width','connected','lock_ik_target_rotation']) if(s[k]!==undefined)data[k]=s[k]
        for(const k of ['target','source','pole'])if(s[k]!==undefined)data['ik_'+k]=s[k]?lookup(s[k],`items[${i}].${k}`).uuid:''
        o.extend(data)
        if(s.parent)o.addTo(lookup(s.parent,`items[${i}].parent`))
        if(!s.id){aspects.elements.push(o);o.init()}
        results.push([o.name,o.uuid])
      }
      for(const [i,x] of bind.entries())find(Mesh.all,x.mesh,`bind[${i}].mesh`).addTo(lookup(x.armature,`bind[${i}].armature`))
      return info(results)
    })
  })
  add('weights','查 mesh 权重；写入 items:[{bone,vertices:{顶点键:权重},clear?}]，clear 先清零。',({mesh,items})=>{
    const m=find(Mesh.all,mesh,'mesh'),keys=Object.keys(m.vertices)
    const bones=Outliner.elements.filter(e=>typeof e.getVertexWeight==='function' && e.getArmature()===m.parent)
    if(!items)return info(bones.map(b=>[b.name,Object.fromEntries(keys.map(k=>[k,b.getVertexWeight(m,k)]).filter(([,v])=>v))]))
    return change({elements:bones},'Set weights',()=>{
      for(const [i,{bone,vertices,clear}] of items.entries()){
        const b=find(bones,bone,`items[${i}].bone`)
        if(clear)for(const k of keys)b.setVertexWeight(m,k,0)
        for(const [k,v] of Object.entries(vertices??{})){
          if(!Object.hasOwn(m.vertices,k))throw Error(`网格「${mesh}」无顶点 items[${i}].vertices.${k}，用 mesh_data 查询顶点键`)
          if(!Number.isFinite(v)||v<0||v>1)throw Error(`items[${i}].vertices.${k} 的权重须为 0 到 1 的数值`)
          b.setVertexWeight(m,k,v)
        }
      }
      return info(items.length)
    })
  })
  add('material','材质组：name 新建，id 查改。channels 按 color/normal/height/mer 绑纹理，null 解绑；config 设统一值。',({name,id,channels,config,material=true})=>{
    const groups=TextureGroup.all
    if(!id&&!name)return info(groups.map(g=>[g.name,g.uuid,g.is_material]))
    const g=id?find(groups,id,'id'):new TextureGroup({name,is_material:material})
    const result=()=>info({name:g.name,id:g.uuid,channels:g.getTextures().map(t=>[t.pbr_channel,t.name]),config:g.is_material?g.material_config.compileForBedrock():undefined})
    if(id&&!channels&&!config)return result()
    const aspects={textures:[...Texture.all],texture_groups:id?[g]:[]}
    return change(aspects,'Configure material',()=>{
      if(!id){g.add(false);aspects.texture_groups.push(g)}
      for(const [ch,key] of Object.entries(channels??{})){
        if(!['color','normal','height','mer'].includes(ch))throw Error(`channels.${ch} 不受支持，通道可选 color、normal、height、mer`)
        for(const t of g.getTextures())if(t.pbr_channel===ch)t.group=''
        if(key){const t=find(Texture.all,key,`channels.${ch}`);t.group=g.uuid;t.pbr_channel=ch}
      }
      const assigned=g.getTextures().map(t=>t.pbr_channel)
      if(assigned.includes('normal')&&assigned.includes('height'))throw Error('channels.normal 与 channels.height 互斥，请将其中一个设为 null 解绑')
      if(config)g.material_config.extend(config)
      g.material_config.saved=false
      g.updateMaterial?.()
      return result()
    })
  })
  add('display','读写展示位 slots:{位置:{rotation,translation,scale,mirror}}。',({slots})=>{
    const read=()=>info(Object.fromEntries(Object.entries(Project.display_settings??{}).map(([k,s])=>[k,s.export?.()??s.getUndoCopy?.()])))
    if(!slots)return read()
    const ids=Object.keys(slots)
    if(!Format.display_mode)throw Error('当前格式不支持 slots，请改用有展示模式的工程')
    const invalid=ids.find(id=>!/^(gui|head|ground|fixed|(?:first|third)person_(?:right|left)hand)$/.test(id))
    if(invalid!==undefined)throw Error(`slots 不支持「${invalid}」，可选 gui、head、ground、fixed、firstperson_righthand、firstperson_lefthand、thirdperson_righthand、thirdperson_lefthand`)
    return change({display_slots:ids},'Display transforms',()=>{
      for(const id of ids)(Project.display_settings[id]??=new DisplaySlot(id)).extend(slots[id])
      if(Modes.display)DisplayMode.updateDisplayBase()
      return read()
    })
  })
  add('keys','查关键帧 clip/bone/channel/range:[起,止]；reverse、shift 秒、scale、easing、easingArgs、remove。',({clip,bone,channel,range=[0,Infinity],reverse,shift,scale,easing,easingArgs,remove})=>{
    const a=find(Project.animations,clip,'clip')
    const keys=Object.values(a.animators).filter(t=>!bone||t.name===bone||t.uuid===bone).flatMap(t=>t.keyframes||[]).filter(k=>(!channel||channel===k.channel)&&k.time>=range[0]&&k.time<=range[1])
    if(!(reverse||shift||scale!==undefined||easing||remove))return info(keys.map(k=>[k.uuid,k.time,k.channel,k.easing||k.interpolation]))
    if(!keys.length)throw Error(`clip「${clip}」没有匹配的关键帧，请调整 bone、channel 或 range（秒）`)
    const end=Number.isFinite(range[1])?range[1]:a.length
    const times=new Map(keys.map(k=>[k,(reverse?end+range[0]-k.time:k.time)+(shift??0)]))
    for(const [key,time] of times){
      if(!Number.isFinite(time)||time<0)throw Error('编辑后的时间须为非负有限秒数，请调整 range 或 shift')
      if(key.animator[key.channel].some(k=>k!==key&&Math.abs((times.get(k)??k.time)-time)<1e-6))throw Error(`${key.animator.name}/${key.channel} 的关键帧在 ${time} 秒处冲突，请调整 range 或 shift，至少间隔 0.000001 秒`)
    }
    return change({keyframes:keys.slice()},'Edit curves',()=>{
      for(const [key,time] of times){
        if(remove){key.remove();continue}
        key.time=time
        if(easing){key.easing=easing;key.easingArgs=easingArgs??[]}
        if(scale!==undefined)for(const p of key.data_points)for(const axis of ['x','y','z'])if(Number.isFinite(+p[axis]))p[axis]=String(+p[axis]*scale)
      }
      return info(keys.length)
    })
  })
  add('bounds','查方盒世界包围盒，limit:[x,y,z] 筛选尺寸超限项。',({limit})=>{
    const results=[]
    for(const c of Cube.all){
      c.mesh.updateWorldMatrix(true,false)
      const box=new THREE.Box3(),point=new THREE.Vector3(),positions=c.mesh.geometry.attributes.position
      for(let i=0;i<positions.count;i++)box.expandByPoint(point.fromBufferAttribute(positions,i).applyMatrix4(c.mesh.matrixWorld))
      const size=box.getSize(new THREE.Vector3()).toArray()
      if(!limit||size.some((v,i)=>v>limit[i]))results.push([c.name,box.min.toArray(),box.max.toArray(),size])
    }
    return info(results)
  })
  add('fps','测帧率，ms:100–3000。',async({ms=500})=>{
    if(!Number.isFinite(ms)||ms<100||ms>3000)throw Error('ms 须为 100 到 3000 之间的数值，单位毫秒')
    const start=performance.now();let frames=0
    await new Promise(resolve=>{const tick=()=>{frames++;if(performance.now()-start<ms)requestAnimationFrame(tick);else resolve()};requestAnimationFrame(tick);setTimeout(resolve,ms+250)})
    return info({frames,fps:Math.round(frames*1000/(performance.now()-start))})
  })
}
