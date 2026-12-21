export function registerGeometry({add,change,find,info,ops}) {
  add('ring','网格 id 四边面环切，edge:[顶点键,顶点键]，count 次。',({id,edge,count=1})=>{
    const mesh=find(Mesh.all,id,'id')
    if(mesh.locked)throw Error(`网格 id「${id}」已锁定，解锁后重试`)
    if(!Number.isInteger(count)||count<1||count>64)throw Error('count 须为 1 到 64 的整数')
    if(edge?.length!==2)throw Error('edge 需传四边面同一条边的两个顶点键，如 ["a","b"]')
    return change({elements:[mesh]},'Loop cut',()=>info(cutRing(mesh,edge,count)))
  })
  add('slice','按局部 cuts:{x:[0,8],y:[4]} 或 grid:16 切割方盒 ids，保留外侧 UV。',({ids,cuts={},grid})=>{
    if(Format.box_uv&&!Format.optional_box_uv)throw Error('当前格式仅支持盒式 UV，切割需要支持逐面 UV 的格式')
    const originals=ids.map((id,i)=>find(Cube.all,id,`ids[${i}]`))
    if(new Set(originals).size!==ids.length)throw Error('ids 多次指向同一方盒，请仅保留一个名称或 UUID')
    for(const [i,c] of originals.entries()){
      if(c.locked)throw Error(`ids[${i}] 方盒「${c.name}」已锁定，解锁后重试`)
      if(c.inflate)throw Error(`ids[${i}] 方盒「${c.name}」需先将 inflate 设为 0`)
    }
    const plans=originals.map(c=>splitBox(c,cuts,grid))
    const aspects={elements:originals.slice(),outliner:true}
    return change(aspects,'Slice cubes',()=>{
      const ids=[]
      originals.forEach((c,i)=>{
        const parts=plans[i]
        if(parts.length===1)return
        const template=c.getSaveCopy()
        delete template.uuid
        parts.forEach(({from,to,faces},j)=>{
          const part=j?new Cube({...template,name:`${template.name}_${j}`}):c
          part.box_uv=false;part.autouv=0;part.from=from;part.to=to
          for(const [key,f] of Object.entries(faces)){
            part.faces[key].uv=f.uv
            if(f.inside)part.faces[key].texture=null
          }
          if(j){aspects.elements.push(part);part.addTo(c.parent).init()}
          part.preview_controller.updateGeometry(part)
          part.preview_controller.updateUV(part)
          ids.push(part.uuid)
        })
      })
      return info(ids)
    })
  })
  add('geometry','导入 Bedrock 几何 JSON data 的骨骼、方盒和 UV，index 默认 0。',({data,index=0})=>{
    const model=data?.['minecraft:geometry']?.[index]
    if(!model)throw Error(`未找到 data["minecraft:geometry"][${index}]，请传入 Bedrock 几何 JSON，index 从 0 开始`)
    if(!model.bones?.length)throw Error(`data["minecraft:geometry"][${index}].bones 需包含至少一根骨骼`)
    const groups=[],cubes=[],remaining=new Set(model.bones)
    const point=([x,y,z])=>[-x,y,z]
    while(remaining.size){
      const bone=[...remaining].find(b=>!b.parent||groups.some(g=>g.name===b.parent))
      if(!bone){
        const names=new Set(model.bones.map(b=>b.name))
        const missing=[...remaining].find(b=>!names.has(b.parent))
        if(missing)throw Error(`骨骼「${missing.name}」的 parent「${missing.parent}」不存在，需指向 bones 中的骨骼或留空`)
        throw Error('bones 的 parent 引用成环，需断开循环并指向根骨骼')
      }
      groups.push({name:bone.name,parent:bone.parent,origin:point(bone.pivot??[0,0,0]),rotation:bone.rotation?.map((v,i)=>i===2?v:-v)})
      for(const c of bone.cubes??[]){
        const from=point(c.origin);from[0]-=c.size[0]
        const s={name:`${bone.name}_${cubes.length}`,from,to:from.map((v,i)=>v+c.size[i]),group:bone.name,origin:c.pivot&&point(c.pivot),rotation:c.rotation?.map((v,i)=>i===2?v:-v)}
        if(Array.isArray(c.uv))s.uv=c.uv
        else if(c.uv)s.faces=Object.fromEntries(Object.entries(c.uv).map(([k,f])=>[k,{uv:[...f.uv,...f.uv.map((x,i)=>x+f.uv_size[i])]}]))
        cubes.push(s)
      }
      remaining.delete(bone)
    }
    return ops.edit.run({groups,cubes})
  })
  add('solids','网格 items：name、kind（sphere/cylinder/icosahedron/octahedron/dodecahedron）、origin、radius、height、segments、detail、group、texture。',({items})=>{
    const models=items.map((s,i)=>{
      const {radius=1,height=2,segments=12,detail=0}=s
      if(!Number.isInteger(segments)||segments<3||segments>128)throw Error(`items[${i}].segments 须为 3 到 128 的整数`)
      if(!Number.isInteger(detail)||detail<0||detail>6)throw Error(`items[${i}].detail 须为 0 到 6 的整数`)
      if(!(radius>0))throw Error(`items[${i}].radius 须大于 0`)
      if(!(height>0))throw Error(`items[${i}].height 须大于 0`)
      const shapes={sphere:()=>new THREE.SphereGeometry(radius,segments,Math.max(2,Math.floor(segments/2))),cylinder:()=>new THREE.CylinderGeometry(radius,radius,height,segments,1,!!s.open),icosahedron:()=>new THREE.IcosahedronGeometry(radius,detail),octahedron:()=>new THREE.OctahedronGeometry(radius,detail),dodecahedron:()=>new THREE.DodecahedronGeometry(radius,detail)}
      if(!Object.hasOwn(shapes,s.kind))throw Error(`items[${i}].kind 可选 ${Object.keys(shapes).join('、')}`)
      const geo=shapes[s.kind](), vertices=[],faces=[],indices=new Map(),pos=geo.attributes.position
      const count=geo.index?.count??pos.count
      for(let i=0;i<count;i+=3){
        const face=[]
        for(let j=i;j<i+3;j++){
          const p=geo.index?.getX(j)??j
          const v=[pos.getX(p),pos.getY(p),pos.getZ(p)].map(n=>+n.toFixed(6)),key=v.join(',')
          if(!indices.has(key))indices.set(key,vertices.push(v)-1)
          face.push(indices.get(key))
        }
        if(new Set(face).size===3)faces.push(face)
      }
      geo.dispose()
      return {...s,vertices,faces}
    })
    return ops.mesh.run({items:models})
  })
  add('mesh_select','选择网格 id 的 vertices、edges（顶点键对）或 faces，均传键数组。',({id,vertices=[],edges=[],faces=[]})=>{
    const m=find(Mesh.all,id,'id')
    const edgeKeys=edges.flat(),keys=new Set([...vertices,...edgeKeys,...faces.flatMap(k=>m.faces[k]?.vertices??[null])])
    for(const k of keys)if(!Object.hasOwn(m.vertices,k)){
      const field=vertices.includes(k)?'vertices':edgeKeys.includes(k)?'edges':'faces'
      if(field==='faces'&&k===null)throw Error(`faces 引用了不存在的面「${faces.find(f=>!m.faces[f]?.vertices)}」，请用 mesh_data 查询面键`)
      throw Error(`${field} 引用了不存在的顶点「${k}」，请用 mesh_data 查询顶点键`)
    }
    unselectAll();m.select()
    m.getSelectedVertices(true).replace([...keys]);m.getSelectedEdges(true).replace(edges);m.getSelectedFaces(true).replace(faces);updateSelection()
    return info([keys.size,edges.length,faces.length])
  },true)
  add('topology','网格 id，faces 默认全部。op:delete、extrude(offset)、subdivide、flip、add(polygons)、merge(vertices)、uv(axes)、rotate_uv(degrees)。',({id,op,faces,offset=[0,1,0],polygons,vertices,axes=[0,1],degrees=90})=>{
    const m=find(Mesh.all,id,'id'),chosen=faces??Object.keys(m.faces)
    if(m.locked)throw Error(`网格 id「${id}」已锁定，解锁后重试`)
    if(!Array.isArray(chosen))throw Error('faces 需传面键数组，省略表示全部面')
    const missing=chosen.findIndex(k=>!Object.hasOwn(m.faces,k))
    if(missing!==-1)throw Error(`faces[${missing}] 引用了不存在的面「${chosen[missing]}」，用 mesh_data 查询面键`)
    const check=vs=>{
      const field=op==='add'?'polygons':'vertices'
      if(!Array.isArray(vs)||!vs.length)throw Error(`${field} 需传非空顶点键数组`)
      const missing=vs.findIndex(v=>!Object.hasOwn(m.vertices,v))
      if(missing!==-1)throw Error(`${field} 引用了不存在的顶点「${vs[missing]}」，用 mesh_data 查询顶点键`)
    }
    const mean=points=>points[0].map((_,i)=>points.reduce((sum,p)=>sum+p[i],0)/points.length)
    const put=(vs,uv={},texture=false)=>{
      check(vs)
      const field=op==='add'?'polygons 的每一项':'新面'
      if(![3,4].includes(vs.length))throw Error(`${field} 需要 3 或 4 个顶点键`)
      if(new Set(vs).size!==vs.length)throw Error(`${field} 的顶点键不能重复`)
      m.addFaces(new MeshFace(m,{vertices:vs,uv,texture}))
    }
    const vertex=p=>m.addVertices(p)[0]
    return change({elements:[m]},'Topology',()=>{
      const split=new Map(),shifted=new Map(),walls=new Map()
      if(op==='merge'){
        check(vertices);const dst=vertices[0];m.vertices[dst]=mean(vertices.map(k=>m.vertices[k]))
        for(const [id,f] of Object.entries(m.faces)){
          if(!f.vertices.some(v=>vertices.includes(v)))continue
          for(const k of vertices.slice(1))if(f.uv[k]){f.uv[dst]??=f.uv[k];delete f.uv[k]}
          f.vertices=[...new Set(f.vertices.map(k=>vertices.includes(k)?dst:k))]
          if(f.vertices.length<3)delete m.faces[id]
        }
        for(const k of vertices.slice(1))delete m.vertices[k]
      }else if(op==='add')polygons.forEach(vs=>put(vs))
      else for(const k of chosen){
        const f=m.faces[k],vs=f.getSortedVertices(),n=vs.length
        if(op==='delete'){delete m.faces[k];continue}
        if(op==='flip'){f.invert();continue}
        if(op==='uv'){for(const v of vs)f.uv[v]=axes.map(i=>m.vertices[v][i]);continue}
        if(op==='rotate_uv'){
          const [cx,cy]=mean(vs.map(v=>f.uv[v])),angle=degrees*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle)
          for(const v of vs){const x=f.uv[v][0]-cx,y=f.uv[v][1]-cy;f.uv[v]=[cx+x*c-y*s,cy+x*s+y*c]}
          continue
        }
        if(n<3)throw Error(`faces 中的面「${k}」只有 ${n} 个顶点，请选择至少有 3 个顶点的面`)
        const center=op==='subdivide'?vertex(mean(vs.map(v=>m.vertices[v]))):null
        const mids=[]
        for(let i=0;i<n;i++){
          const a=vs[i],b=vs[(i+1)%n],edge=[a,b].sort().join(':')
          if(op==='subdivide'){
            if(!split.has(edge))split.set(edge,vertex(mean([m.vertices[a],m.vertices[b]])))
            mids.push(split.get(edge))
          }else if(op==='extrude'){
            if(!shifted.has(a))shifted.set(a,vertex(m.vertices[a].map((x,j)=>x+offset[j])))
            if(walls.has(edge))walls.delete(edge);else walls.set(edge,[a,b,f.texture])
          }else throw Error('op 可选 delete、extrude、subdivide、flip、add、merge、uv、rotate_uv')
        }
        if(center){
          const midUV=vs.map((v,i)=>mean([f.uv[v],f.uv[vs[(i+1)%n]]]))
          const centerUV=mean(vs.map(v=>f.uv[v]))
          vs.forEach((v,i)=>{const prev=(i+n-1)%n;put([v,mids[i],center,mids[prev]],{[v]:f.uv[v],[mids[i]]:midUV[i],[center]:centerUV,[mids[prev]]:midUV[prev]},f.texture)})
        }else put(vs.map(v=>shifted.get(v)),Object.fromEntries(vs.map(v=>[shifted.get(v),f.uv[v]])),f.texture)
        delete m.faces[k]
      }
      for(const [a,b,texture] of walls.values())put([a,b,shifted.get(b),shifted.get(a)],{},texture)
      return info({vertices:Object.keys(m.vertices).length,faces:Object.keys(m.faces).length})
    })
  })
}

export function cutRing(mesh,edge,count){
  const signature=(a,b)=>[a,b].sort().join(':')
  const adjacency=new Map(),seen=new Set(),points=new Map(),queue=[edge]
  for(const [key,face] of Object.entries(mesh.faces)){
    const vs=face.getSortedVertices()
    if(vs.length!==4)continue
    for(let i=0;i<4;i++){
      const v=[...vs.slice(i),...vs.slice(0,i)],id=signature(v[0],v[1])
      if(!adjacency.has(id))adjacency.set(id,[])
      adjacency.get(id).push({key,face,v})
    }
  }
  const sample=(a,b)=>Array.from({length:count+2},(_,i)=>a.map((x,d)=>x+(b[d]-x)*i/(count+1)))
  function divide(a,b){
    const id=signature(a,b)
    if(!points.has(id))points.set(id,[a,...mesh.addVertices(...sample(mesh.vertices[a],mesh.vertices[b]).slice(1,-1)),b])
    const row=points.get(id)
    return row[0]===a?row:row.slice().reverse()
  }
  while(queue.length){
    const current=queue.pop()
    for(const {key,face,v:[a,b,c,d]} of adjacency.get(signature(...current))??[]){
      if(seen.has(key))continue
      seen.add(key);queue.push([d,c])
      const row=divide(a,b),opp=divide(d,c),uv1=sample(face.uv[a],face.uv[b]),uv2=sample(face.uv[d],face.uv[c])
      for(let j=0;j<=count;j++){
        const vertices=[row[j],row[j+1],opp[j+1],opp[j]]
        const uv={[row[j]]:uv1[j],[row[j+1]]:uv1[j+1],[opp[j+1]]:uv2[j+1],[opp[j]]:uv2[j]}
        mesh.addFaces(new MeshFace(mesh,{vertices,uv,texture:face.texture}))
      }
      delete mesh.faces[key]
    }
  }
  if(!seen.size)throw Error('edge 不在四边面上，请用 mesh_data 选取同一四边面的两个相邻顶点键')
  return {cut:seen.size,added:points.size*count}
}

export function splitBox(c,cuts={},grid){
  if(grid!==undefined&&(!Number.isFinite(grid)||grid<=0))throw Error('grid 须为大于 0 的有限数值')
  const axes=['x','y','z'].map((axis,i)=>{
    const start=c.from[i],end=c.to[i],p=cuts[axis]?.slice()??[]
    if(!(end>start))throw Error(`${c.name??'方盒'} 的 ${axis} 轴厚度须为正，即 to[${i}] > from[${i}]`)
    if(grid){
      if((end-start)/grid>1024)throw Error(`${axis} 轴切割过密，请增大 grid，使轴长与 grid 的比值不超过 1024`)
      const offset=i===1?0:grid/2
      for(let k=1;k<=Math.ceil((end-start)/grid);k++)p.push((Math.floor((start-offset)/grid)+k)*grid+offset)
    }
    return [start,...new Set(p.filter(v=>Number.isFinite(v)&&v>start&&v<end).sort((a,b)=>a-b)),end]
  })
  if(axes.reduce((n,a)=>n*(a.length-1),1)>2048)throw Error('单个方盒最多切成 2048 块，请减少 cuts 切点或增大 grid')
  const basis={north:[-1,-2,-3],south:[1,-2,3],west:[3,-2,-1],east:[-3,-2,1],up:[1,3,2],down:[1,-3,-2]}
  const result=[]
  for(const x of axes[0].slice(1))for(const y of axes[1].slice(1))for(const z of axes[2].slice(1)){
    const to=[x,y,z],from=to.map((v,i)=>axes[i][axes[i].indexOf(v)-1]),faces={}
    for(const [k,face] of Object.entries(c.faces)){
      let [u,v,n]=basis[k]
      for(let r=0;r<(face.rotation??0);r+=90)[u,v]=[v,-u]
      const frac=(a,high)=>{const i=Math.abs(a)-1,lo=c.from[i],hi=c.to[i],p=(high===(a>0)?to:from)[i];return (a>0?p-lo:hi-p)/(hi-lo)}
      const uv=[u,v,u,v].map((a,i)=>face.uv[i%2]+frac(a,i>=2)*(face.uv[i%2+2]-face.uv[i%2]))
      faces[k]={uv,inside:frac(n,true)<1}
    }
    result.push({from,to,faces})
  }
  return result
}
