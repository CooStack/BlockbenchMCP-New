import {edit,planEdit,unwrap} from './model.js'

const help=`surface 灰模逐面展开并按材质绘制独立像素岛。仅用于没有贴图的逐面 UV 方盒工程，重排所有方盒，op:plan 默认预演；确认后 op:apply 一次撤销。例 {"name":"brass.png","density":16,"base":["metal","#526677"],"items":[{"ids":["hilt"],"style":["wrap","#993B24"]}]}。ids 用方盒或骨组名/UUID（含子树），后项覆盖前项。style:[材质,#RRGGBB]，材质 metal 金属、wrap 斜缠带、gem 宝石、matte 哑光。density 每16单位纹素 16/32/64，默认16。按工程 UV 空间布局。`
const check=(v,msg)=>{if(!v)throw Error(`surface: ${msg}`)}
function style(s){
  check(Array.isArray(s)&&s.length===2&&['metal','wrap','gem','matte'].includes(s[0])&&typeof s[1]==='string'&&/^#[a-f\d]{6}$/i.test(s[1]),'style 需 [metal/wrap/gem/matte,#RRGGBB]')
  return [s[0],s[1].slice(1).match(/../g).map(c=>parseInt(c,16))]
}

function paint(rectangles,faces,[kind,rgb]){
  for(const [side,{uv:[a,b,c,d]}] of Object.entries(faces)){
    const u=Math.min(a,c),v=Math.min(b,d),w=Math.abs(c-a),h=Math.abs(d-b)
    const shade=({up:1.15,down:0.72,west:0.93,east:0.88})[side]??1
    for(let y=0;y<h;y++){
      let last
      for(let x=0;x<w;x++){
        const edge=Math.min(x,y,w-1-x,h-1-y)
        const lit=x===0||y===0,mid=(x+y)/Math.max(1,w+h-2)
        let tint=1,light=0
        if(kind==='metal'){
          if(edge===0&&Math.max(w,h)>2){
            tint=lit?1.12:0.62
            if(lit&&mid<0.42) light=0.23
          }else if(mid<0.41) tint=1.16
          else if(mid<0.57) tint=0.86
          if(w===1||h===1){tint=mid<0.14?1.45:mid>0.78?0.66:1;light=mid<0.14?0.2:0}
        }else if(kind==='wrap'){
          tint=[0.45,1.23,1,0.84][(y+Math.floor(x/2))%4]*(x===w-1?0.74:1)
        }else if(kind==='gem'){
          tint=edge===0?0.68:1.08
          light=(x===1&&y===1)?0.85:mid<0.5?0.3:0.06
        }
        const color='#'+rgb.map(ch=>Math.min(255,Math.round(ch*shade*tint*(1-light)+255*light)).toString(16).padStart(2,'0')).join('')
        if(last?.color===color) last.uv[2]++
        else{
          check(rectangles.length<65536,'纹理过大，请降低 density')
          last={uv:[u+x,v+y,u+x+1,v+y+1],color};rectangles.push(last)
        }
      }
    }
  }
}

export function registerSurface({add,info}){
  add('surface',help,options=>{
    const {op='plan',name,density=16,base,items=[]}=options
    check(Object.keys(options).every(k=>['op','name','density','base','items'].includes(k))&&['plan','apply'].includes(op),'检查参数及 op')
    check(!Texture.all.length&&Cube.all.length>0&&Cube.all.every(c=>!c.box_uv&&Object.values(c.faces).every(f=>f.texture===false&& !f.rotation)),'仅处理未贴图、无 UV 旋转的逐面方盒')
    check([16,32,64].includes(density)&&Array.isArray(items),'density 选 16/32/64，items 需数组')
    const styles=new Map(Cube.all.map(c=>[c,style(base)]))
    for(const item of items){
      check(item&&Array.isArray(item.ids)&&item.ids.length&&Object.keys(item).every(k=>['ids','style'].includes(k)),'每项需 ids 与 style')
      const palette=style(item.style)
      for(const id of item.ids){
        const found=[...Group.all,...Cube.all].filter(g=>g.uuid===id||g.name===id)
        check(typeof id==='string'&&found.length===1,`找不到唯一对象 ${id}`)
        let count=0
        for(const c of Cube.all) for(let g=c;g&&g!=='root';g=g.parent){
          if(g===found[0]){styles.set(c,palette);count++;break}
        }
        check(count,`${id} 内无方盒`)
      }
    }
    const width=Project.texture_width,height=Project.texture_height
    const dims=c=>c.to.map((v,k)=>Math.max(1,Math.round((v-c.from[k])*density/16)))
    const layout=Cube.all.map(c=>({c,size:dims(c)})).sort((a,b)=>b.size[1]+b.size[2]-a.size[1]-a.size[2])
    const modify=[],rectangles=[]
    let u=0,v=0,row=0
    for(const {c,size} of layout){
      const [x,y,z]=size,w=(x+z)*2,h=y+z
      if(u+w>width){u=0;v+=row;row=0}
      check(w<=width&&v+h<=height,'空间不足，请降低 density 或增加工程 UV 尺寸')
      const faces=unwrap([u,v],size)
      modify.push({uuid:c.uuid,texture:name,faces})
      row=Math.max(row,h);u+=w
    }
    const args={modify,texture:{name,width,height,rectangles}}
    const plan=planEdit(args)
    for(const {spec,target} of plan.plans) paint(rectangles,spec.faces,styles.get(target))
    const summary={name,width,height,density,cubes:modify.length,usedRows:v+row,strokes:rectangles.length}
    if(op==='apply') edit(args)
    return info({...summary,applied:op==='apply'})
  })
}
