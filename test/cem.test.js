import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {createRouter} from '../desktop/router.js'
import {createCemReader} from '../desktop/cem.js'

const catalog=JSON.stringify({version:'5.0.3',categories:[{type:'heading'}, {name:'Regular',entities:[
  {id:'demo',model:'base',variants:[{id:'demo_small'},{id:'demo_alt',model:'bad'}]}
]}],models:{base:{model:JSON.stringify({textureSize:[32,16],models:[{
  id:'body',translate:[-1,0,0],rotate:[90,0,0],boxes:[{coordinates:[0,0,0,4,8,2],textureOffset:[13,17]}],
  animations:[{'body.rx':'untrusted()'}],submodels:[{id:'detail',translate:[2,3,0],mirrorTexture:'u',boxes:[{coordinates:[0,0,0,2,2,2],uvUp:[0,0,2,2]}]}]
}]})},bad:{model:'untrusted()'}}})

test('CEM searches inherited variants, pages parts, hides raw data and never parses expressions as code',async()=>{
  const calls=[]
  const read=createCemReader(async (url,options)=>{calls.push({url,options});return new Response(catalog)})
  const [list,part]=await Promise.all([read({query:'demo small'}),read({id:'demo_small',limit:1})])
  assert.match(list.text,/共 1 项\ndemo_small/)
  assert.match(part.text,/Models v5.0.3/)
  assert.match(part.text,/UV 32×16/)
  assert.match(part.text,/nextOffset=1\nbody · 1盒 · 50:100:25 · 90\/0\/0° · 盒式/)
  assert.doesNotMatch(JSON.stringify(part),/coordinates|textureOffset|untrusted|13,17/)
  assert.match((await read({id:'demo',offset:1})).text,/body → detail.*逐面 镜像u/)
  await assert.rejects(read({id:'demo_alt'}),/JSON 无效/)
  await assert.rejects(read({id:'https://invalid.test'}),/未找到/)
  await assert.rejects(read({limit:41}),/limit/)
  await assert.rejects(read({query:'demo',id:'demo'}),/择一/)
  assert.equal(calls.length,1)
  assert.equal(calls[0].options.redirect,'error')
  assert.equal(calls[0].options.credentials,'omit')
})

test('CEM retries mirrors after invalid responses and releases failed cache',async()=>{
  let n=0
  const read=createCemReader(async()=>new Response([new Uint8Array(4194305),'not json','{}',catalog][n++]))
  await assert.rejects(read(),/4 MiB.*无效 JSON/)
  assert.match((await read()).text,/wynem.com/)
  assert.equal(n,4)
})

test('CEM bypasses editor selection and draws two projections of aggregated bounds',async t=>{
  const rectangles=[],pivots=[]
  const ctx={fillText(){},fillRect(){},strokeRect(...r){rectangles.push(r)},beginPath(){},fill(){},stroke(){},arc(x,y){pivots.push([x,y])}}
  const globals={ModelProject:{all:[]},THREE,document:{createElement:()=>({getContext:()=>ctx,toDataURL:()=>'data:image/png;base64,AAAA'})},fetch:async()=>new Response(catalog)}
  for (const [key,value] of Object.entries(globals)) {
    const old=Object.getOwnPropertyDescriptor(globalThis,key)
    t.after(()=>old?Object.defineProperty(globalThis,key,old):delete globalThis[key])
    globalThis[key]=value
  }
  const route=createRouter({fs:{mkdirSync(){},existsSync:()=>false},dir:'.'})
  const result=await route({op:'cem',owner:'test',id:'1',args:{id:'demo'}})
  assert.equal(result.image,'AAAA')
  assert.equal(rectangles.length,4)
  assert.deepEqual(rectangles[0].slice(2),[160,80])
  assert.deepEqual(rectangles[2].slice(2),[320,80])
  assert.deepEqual(pivots,[[150,180],[190,180],[410,180],[530,180]])
})
