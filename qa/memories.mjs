// Verify the distinction between physical crossings and links to memories.
import {chromium,webkit} from 'playwright'
import {mkdir,writeFile} from 'node:fs/promises'
import {serve} from '../start.mjs'
import assert from 'node:assert/strict'
const [engine='chrome',size='1512x952']=process.argv.slice(2)
const [width,height]=size.split('x').map(Number)
const {app,url}=await serve(0)
const b=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const p=await b.newPage({viewport:{width,height},reducedMotion:'no-preference'})
p.setDefaultTimeout(4300)
const checks=[],errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(url))errors.push('remote '+r.url())})
const folder='qa/working/memories'
await mkdir(folder,{recursive:true})
await mkdir('qa/reports',{recursive:true})
try{
  await p.goto(url+'/#/dangai/dangai/time')
  await p.evaluate(()=>document.fonts.ready)
  for(const [to,mode] of [['flood','rain'],['rain-city','local'],['blades','local'],['truth','local'],['forge','rain']]){
    const old=new URL(p.url()).hash
    await p.locator('#folio [data-place="'+to+'"]').first().click()
    if(mode==='rain'){
      const o=p.locator('#transit.rain.crossing')
      await o.waitFor()
      const title=await o.locator('strong').textContent()
      assert.equal(title,'Inner World')
      if(to==='flood'){
        await p.waitForTimeout(663)
        await p.screenshot({path:folder+'/'+engine+'-'+size+'-rain.png'})
      }
      await o.waitFor({state:'detached'})
    }else assert.equal(await p.locator('#transit.crossing').count(),0)
    await p.locator('#atlas[data-subject="'+to+'"]').waitFor()
    await p.waitForTimeout(mode==='local'?883:165)
    checks.push([old,mode,new URL(p.url()).hash])
  }
  await p.goBack()
  await p.waitForSelector('#atlas[data-subject="truth"]')
  await p.locator('#folio [data-place="forge"]').click()
  await p.locator('#transit.rain').waitFor()
  await p.keyboard.press('Escape')
  await p.waitForSelector('#atlas[data-subject="forge"]:not(.in-flight)')
  await p.waitForTimeout(825)
  assert.equal(await p.locator('#atlas').getAttribute('data-subject'),'forge')
  checks.push(['back','escape','forge'])
  assert.deepEqual(errors,[])
  console.log(engine,size,checks.length,'memory links and history verified.')
  await writeFile('qa/reports/memory-'+engine+'-'+size+'.json',JSON.stringify({date:new Date(),engine,version:b.version(),size,checks,errors},null,2)+'\n')
}finally{await b.close();app.close()}
