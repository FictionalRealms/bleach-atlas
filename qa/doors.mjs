// Public mouse and keyboard access to every doorway on a model.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {chromium,webkit} from 'playwright'
import {serve} from '../start.mjs'
import {locations,streetViews} from '../public/data/locations.js'
import {host} from '../public/app/places.js'
import {exits,otherEnd} from '../public/data/worlds.js'
import {token} from '../public/app/state.js'
const [engine='chrome',size='1440x900']=process.argv.slice(2)
const [width,height]=size.split('x').map(Number)
const {app,url}=await serve(0)
const browser=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const path='qa/working/gates-'+engine+'-'+size
await mkdir(path,{recursive:true})
await mkdir('qa/reports',{recursive:true})
const issues=[],records=[]
try{
  const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',hasTouch:width<800})
  p.setDefaultTimeout(3200)
  p.on('pageerror',e=>issues.push({error:e.message}))
  p.on('request',r=>{if(r.url().startsWith('http')&&!r.url().startsWith(url))issues.push({remote:r.url()})})
  await p.goto(url)
  await p.evaluate(()=>document.fonts.ready)
  for(const place of locations.filter(p=>p.passage||p.enter||p.inside||p.streetAvailable)){
    const id=host(place.layer),layer=place.layer
    const via=place.passage&&exits(id,layer,place).find(t=>otherEnd(t,id)===place.passage)
    const to=via?.into||place.passage||place.enter||locations.find(p=>p.id===place.inside)?.layer||layer
    const from=token({id,layer,place})
    const target=token({id:host(to),layer:to,place:place.inside?locations.find(p=>p.id===place.inside):streetViews[place.id]})
    try{
      await p.goto(url+'/'+from)
      await p.locator('#atlas[data-subject="'+place.id+'"]:not(.street)').waitFor()
      const gate=p.locator('#pins .pin.portal')
      await gate.waitFor()
      await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
      const title=await gate.getAttribute('aria-label')
      assert.ok(title&&!title.includes('undefined'))
      const input=width<800?'tap':records.length%2?'mouse':'keyboard'
      if(input==='keyboard'){await gate.focus();await p.keyboard.press('Enter')}
      else if(input==='mouse'){await gate.hover();await gate.click()}
      else await gate.tap()
      await p.waitForURL(url+'/'+target)
      await p.locator('#atlas[data-layer="'+to+'"]'+(place.streetAvailable?'.street':'[data-subject="'+(place.inside||'')+'"]')).waitFor()
      records.push({from,target,title,input})
    }catch(e){
      console.error(place.id,e.message.slice(0,128))
      await p.screenshot({path:path+'/'+place.id+'.png'})
      issues.push({id:place.id,message:e.message.slice(0,170)})
    }
  }
  // A bridge has two destinations, unlike an ordinary entrance. The
  // numbered Espada and Privaron choices have their own suite in seats.mjs.
  for(const place of locations.filter(p=>p.doors?.some(d=>!d.no))){
    const id=host(place.layer),from=token({id,layer:place.layer,place})
    for(const d of place.doors){
      const end=locations.find(p=>p.id===d.id)
      const target=token({id:host(end.layer),layer:end.layer,place:end})
      await p.goto(url+'/'+from)
      const gate=p.locator('#pins .door[data-place="'+d.id+'"]')
      await gate.waitFor()
      await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
      const title=await gate.getAttribute('aria-label')
      assert.equal(title,'Open '+end.name)
      const input=width<800?'tap':records.length%2?'mouse':'keyboard'
      if(input==='keyboard'){await gate.focus();await p.keyboard.press('Enter')}
      if(d.squad&&input!=='keyboard'){
        // Tap the painted glyph. Include one check at the smaller number.
        const point=await gate.evaluate((btn,small)=>{
          const r=btn.getBoundingClientRect()
          const cloth=btn.querySelector('.cloth').getBoundingClientRect()
          return small?[r.left+r.width/2,r.top+r.height/2]:[cloth.left+cloth.width/2,cloth.top+cloth.height*.48]
        },d.squad===4)
        if(input==='tap')await p.touchscreen.tap(...point)
        else await p.mouse.click(...point)
      }else if(input==='tap')await gate.tap()
      else if(input==='mouse')await gate.click()
      await p.waitForURL(url+'/'+target)
      await p.locator('#atlas[data-subject="'+d.id+'"]').waitFor()
      records.push({from,target,title,input})
    }
  }

  console.log(engine,size,records.length,'working doorways,',issues.length,'issues')
  await writeFile('qa/reports/doors-'+engine+'-'+size+'.json',JSON.stringify({date:new Date(),engine,version:browser.version(),size,records,issues},null,2)+'\n')
  assert.deepEqual(issues,[])
}finally{await browser.close();app.close()}
