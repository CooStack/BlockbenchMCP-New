import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'

const dist=readFileSync(new URL('../dist/blockbench_new.js',import.meta.url),'utf8')

test('多窗口只有一个监听者，等待窗口可取消，原窗口退出后接管',async()=>{
  const published=[],errors=[],locks=new Map()
  const navigator={locks:{request(name,{signal},run){
    const next=(locks.get(name)??Promise.resolve()).then(()=>{signal.throwIfAborted();return run()})
    locks.set(name,next.catch(()=>{}))
    return next
  }}}
  function open(port){
    let plugin
    const fs={mkdirSync(){},existsSync:()=>false,writeFileSync(path,data){published.push(JSON.parse(data).port)},renameSync(){}}
    const server={on(){},listen(p,h,cb){cb()},address:()=>({port}),close(){}}
    const modules={fs,net:{createServer:()=>server},process:{env:{USERPROFILE:'fixture'}}}
    vm.runInNewContext(dist,{crypto,navigator,AbortController,Project:null,ModelProject:{all:[]},Plugins:{all:[]},Blockbench:{showQuickMessage:m=>errors.push(m)},BBPlugin:{register(id,p){plugin=p}},requireNativeModule:name=>modules[name]})
    plugin.onload()
    return plugin
  }
  const first=open(1001),second=open(1002),third=open(1003)
  await new Promise(resolve=>setImmediate(resolve))
  assert.deepEqual(published,[1001])
  second.onunload()
  first.onunload()
  await new Promise(resolve=>setImmediate(resolve))
  assert.deepEqual(published,[1001,1003])
  assert.deepEqual(errors,[])
  third.onunload()
})

test('只监听本插件，写入中、构建不完整或撤销进行时不重载',()=>{
  let code=dist, plugin, change, timer, count=0, removed=false
  const self={id:'blockbench_new',source:'file',path:'fixture.js',reload(){count++}}
  const fs={mkdirSync(){},existsSync:()=>false,watchFile(path,options,cb){assert.equal(path,self.path);change=cb},unwatchFile(path,cb){removed=cb===change},readFileSync:()=>code}
  const server={on(){},listen(){},close(){}}
  const modules={fs,net:{createServer:()=>server},process:{env:{USERPROFILE:'fixture'}}}
  const context={crypto,navigator:{locks:{request:async()=>{}}},AbortController,Project:null,Undo:{},Blockbench:{showQuickMessage(){}},ModelProject:{all:[]},Plugins:{all:[self]},BBPlugin:{register(id,p){plugin=p}},requireNativeModule:name=>modules[name],setTimeout(fn){timer=fn},clearTimeout(){}}
  vm.runInNewContext(dist,context)
  plugin.onload()
  code='incomplete';change();timer();assert.equal(count,0)
  code=dist;context.Undo.current_save={};change();timer();assert.equal(count,0)
  context.Undo.current_save=null;timer();assert.equal(count,1)
  plugin.onunload();assert.ok(removed)
})
