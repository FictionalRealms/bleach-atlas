// Hold a key long enough to traverse a complete era and part of the way
// back. Repeated change events on a native range can exceed browser
// history limits even though the reader has performed only two gestures.
import {serve} from '../start.mjs'
import {chromium,webkit} from 'playwright'
import {mkdir,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const [engine='webkit',label='held',maps='soul,human']=process.argv.slice(2)
const {app,url}=await serve(0)
const browser=engine==='webkit'?await webkit.launch():await chromium.launch({channel:'chrome'})
const issues=[],trials=[]
try{
  for(const id of maps.split(',')){
    const p=await browser.newPage({viewport:{width:1366,height:768}})
    p.setDefaultTimeout(4300)
    p.on('pageerror',e=>{if(!issues.includes(e.message))issues.push(e.message)})
    await p.addInitScript(()=>{
      window.writes=[]
      for(const op of ['pushState','replaceState']){
        const commit=history[op]
        history[op]=function(...args){
          const r=commit.apply(this,args)
          writes.push([op,location.hash])
          return r
        }
      }
    })
    await p.goto(url+'/#/'+id)
    await p.locator('#compare').focus()
    await p.waitForTimeout(720)
    const hold=async(key,count)=>{
      for(let i=0;i<count;i++){
        await p.keyboard.down(key)
        await p.waitForTimeout(24)
      }
      await p.keyboard.up(key)
      await p.waitForTimeout(335)
      return p.evaluate(()=>({position:Number(document.getElementById('compare')?.value),hash:location.hash,
        map:document.getElementById('atlas').dataset.layer,writes:writes.length}))
    }
    const forward=await hold('ArrowRight',100)
    const back=await hold('ArrowLeft',39)
    const target='#/'+id+'/'+(id==='soul'?'invasion':'replica')
    const changed=forward.position===100&&forward.hash===target&&back.position===61&&back.hash==='#/'+id+'/compare/61'
    let restored
    if(changed){
      await p.goBack()
      await p.waitForTimeout(370)
      restored=await p.evaluate(()=>location.hash)
    }
    const ok=changed&&restored===target&&back.writes<=4
    trials.push({id,forward,back,restored,ok})
    console.log(id,JSON.stringify(trials.at(-1)),issues)
    await p.close()
  }
  await mkdir('qa/reports',{recursive:true})
  await writeFile('qa/reports/'+label+'-'+engine+'.json',JSON.stringify({at:new Date(),engine,version:browser.version(),trials,issues},null,2)+'\n')
  assert.equal(issues.length,0)
  assert.ok(trials.every(t=>t.ok))
}finally{await browser.close();app.close()}
