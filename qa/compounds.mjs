import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {chromium,webkit} from 'playwright'
import {serve} from '../start.mjs'
import {locations,byId} from '../public/data/locations.js'
import {host} from '../public/app/places.js'
import {token} from '../public/app/state.js'
const [engine='chrome',size='1440x900']=process.argv.slice(2)
const [width,height]=size.split('x').map(Number)
const {app,url}=await serve(0)
const browser=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const folder='qa/working/compounds-'+engine+'-'+size
await mkdir(folder,{recursive:true})
await mkdir('qa/reports',{recursive:true})
const plans=locations.filter(p=>p.compound)
const address=place=>url+'/'+token({id:host(place.layer),layer:place.layer,place})
const errors=[],hits=[],captured=new Set()
try{
  const p=await browser.newPage({viewport:{width,height},hasTouch:width<800,reducedMotion:'reduce'})
  p.setDefaultTimeout(1900)
  p.on('pageerror',e=>errors.push({error:e.message}))
  await p.goto(url)
  await p.evaluate(()=>document.fonts.ready)
  for(const item of plans){
    const parent=byId[item.compound],from=address(parent),dest=address(item)
    const action=width<800?'tap':hits.length%2===0?'click':'keyboard'
    try{
      await p.goto(from)
      await p.locator('#atlas[data-subject="'+item.compound+'"]').waitFor()
      await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
      if(!captured.has(item.compound))await p.screenshot({path:folder+'/'+item.compound+'.png'})
      captured.add(item.compound)
      const dot=p.locator('#pins [data-place="'+item.id+'"]')
      await dot.waitFor()
      if(action==='keyboard'){await dot.focus();await p.keyboard.press('Enter')}
      else if(action==='click')await dot.click()
      else await dot.tap()
      await p.waitForURL(dest)
      await p.locator('#atlas[data-subject="'+item.id+'"]').waitFor()
      const back=p.locator('.page-head .back')
      assert.equal(await back.getAttribute('data-place'),item.compound)
      if(hits.length%2)await back.click()
      else await p.keyboard.press('Escape')
      await p.waitForURL(from)
      await p.locator('#atlas[data-subject="'+item.compound+'"]').waitFor()
      hits.push([item.compound,item.id,action])
    }catch(e){
      console.log(item.id,e.message.slice(0,165))
      errors.push({id:item.id,error:e.message.slice(0,184)})
      await p.screenshot({path:folder+'/problem-'+item.id+'.png'})
    }
  }
  console.log(engine,size,hits.length+'/'+plans.length,'round trips from buildings to interiors')
  await writeFile('qa/reports/compounds-'+engine+'-'+size+'.json',JSON.stringify({date:new Date(),version:browser.version(),engine,size,hits,errors},null,2)+'\n')
  assert.deepEqual(errors,[])
}finally{await browser.close();app.close()}
