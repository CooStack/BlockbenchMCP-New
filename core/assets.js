import {mkdirSync,readFileSync,realpathSync,statSync,writeFileSync} from 'node:fs'
import {join,relative,isAbsolute,resolve,dirname,sep} from 'node:path'
import {randomUUID} from 'node:crypto'

export function inside(root,path){
  const rel=relative(root,path)
  if(isAbsolute(rel)||rel==='..'||rel.startsWith('..'+sep))throw Error('路径超出工作区')
  return path
}
function source(root,path){
  const file=inside(root,realpathSync(resolve(root,path)))
  if(statSync(file).size>8*1024*1024)throw Error(`资源超过 8 MiB：${relative(root,file)}`)
  return readFileSync(file)
}
export function image(root,path){
  const bytes=source(root,path)
  if(bytes.length<24 || bytes.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw Error(`PNG 文件头无效：${path}`)
  const width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20)
  if(width>4096||height>4096)throw Error(`${path} 为 ${width}×${height}，PNG 最大 4096×4096`)
  return bytes.toString('base64')
}
export function loadSet(root,path){
  const set=JSON.parse(source(root,path).toString('utf8').replace(/^\uFEFF/,''))?.['minecraft:texture_set']
  if(!set)throw Error(`${path} 缺少 minecraft:texture_set`)
  const maps={},config={}
  for(const [key,ch] of Object.entries({color:'color',normal:'normal',heightmap:'height',metalness_emissive_roughness:'mer',metalness_emissive_roughness_subsurface:'mer'})){
    const value=set[key]
    if(value==null)continue
    if(Array.isArray(value)){config[ch+'_value']=value.slice(0,ch==='color'?4:3);if(ch==='mer'&&value.length>3)config.subsurface_value=value[3];continue}
    if(/^#[a-f0-9]{6,8}$/i.test(value)){config[ch+'_value']=value.slice(1).match(/../g).map(x=>parseInt(x,16));continue}
    if(typeof value!=='string')throw Error(`minecraft:texture_set.${key} 需要 PNG 路径、颜色字符串或数值数组`)
    maps[ch]=image(root,resolve(root,dirname(path),value.endsWith('.png')?value:value+'.png'))
  }
  if(maps.normal&&maps.height)throw Error('minecraft:texture_set 的 normal 和 heightmap 贴图二选一')
  return {maps,config}
}
export function particlePack(root,name,content,texture){
  if(!/^[a-zA-Z0-9_-]{1,64}$/.test(name))throw Error('pack 需为 1–64 个英文字母、数字、下划线或连字符')
  const dir=join(root,name),effect=JSON.parse(content),pixels=texture?image(root,texture):null
  const manifest={format_version:2,header:{name,description:'Blockbench-new',uuid:randomUUID(),version:[1,0,0],min_engine_version:[1,20,0]},modules:[{type:'resources',uuid:randomUUID(),version:[1,0,0]}]}
  mkdirSync(dir)
  if(pixels){
    mkdirSync(join(dir,'textures'))
    writeFileSync(join(dir,'textures',name+'.png'),Buffer.from(pixels,'base64'),{flag:'wx'})
    effect.particle_effect.description.basic_render_parameters.texture='textures/'+name
  }
  mkdirSync(join(dir,'particles'))
  writeFileSync(join(dir,'particles',name+'.json'),JSON.stringify(effect,null,2),{flag:'wx'})
  writeFileSync(join(dir,'manifest.json'),JSON.stringify(manifest,null,2),{flag:'wx'})
  return dir
}
