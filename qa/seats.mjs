// A numbered table is both a location and a ten-way spatial index.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {chromium,webkit} from 'playwright'
import {serve} from '../start.mjs'
import {seats,byId} from '../public/data/locations.js'

const [engine='chrome',size='1440x900']=process.argv.slice(2)
const [width,height]=size.split('x').map(Number)
const {app,url}=await serve(0)
const browser=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const dir='qa/working/seats-'+engine+'-'+size
await mkdir(dir,{recursive:true})
await mkdir('qa/reports',{recursive:true})
const issues=[],records=[]
try{
  const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',hasTouch:width<800})
  p.setDefaultTimeout(4100)
  p.on('pageerror',e=>issues.push({error:e.message}))
  p.on('request',r=>{if(r.url().startsWith('http')&&!r.url().startsWith(url))issues.push({remote:r.url()})})
  const home=url+'/#/hueco/noches/espada'
  await p.goto(home)
  await p.evaluate(()=>document.fonts.ready)
  const all=p.locator('#pins .seat')
  const ready=async()=>{
    await p.locator('#atlas[data-subject="espada"]').waitFor()
    await p.waitForFunction(()=>document.querySelectorAll('.seat:not([hidden])').length===10)
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
  }
  await ready()
  const spacing=await all.evaluateAll(nodes=>{
    const rects=nodes.map(b=>b.firstElementChild.getBoundingClientRect())
    const gaps=rects.flatMap((a,j)=>rects.slice(j+1).map(b=>
      Math.hypot(a.x-b.x,a.y-b.y)-(a.width+b.width)/2))
    return Math.min(...gaps)
  })
  assert.ok(spacing>0,'Adjacent seat numbers overlap by '+(-spacing))
  await p.keyboard.press('m')
  assert.equal(await p.locator('#pins').evaluate(b=>b.inert),true)
  await p.keyboard.press('m')
  await p.keyboard.press('ArrowRight')
  await p.keyboard.press('r')
  await ready()
  for(const {id,rank,name} of seats){
    const btn=p.locator('.pin.seat[data-place="'+id+'"]')
    const input=width<800?'tap':rank%2?'mouse':'keyboard'
    try{
      const label=await btn.getAttribute('aria-label')
      assert.ok(label.includes(name)&&label.includes(byId[id].name))
      if(input==='mouse'){
        await btn.hover()
        await btn.locator('.pin-title').waitFor()
        if(rank===7||rank===1)await p.screenshot({path:dir+'/'+id+'.png'})
        await btn.click()
      }else if(input==='keyboard'){
        await all.nth(rank-2).focus()
        // WebKit on macOS reserves plain Tab for text fields by default.
        await p.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab')
        assert.equal(await btn.evaluate(el=>el===document.activeElement),true)
        await btn.locator('.pin-title').waitFor()
        await p.keyboard.press('Enter')
      }else await btn.tap()
      await p.waitForURL(url+'/#/hueco/noches/'+id)
      await p.locator('#atlas[data-subject="'+id+'"]').waitFor()
      assert.equal(await p.locator('#folio h1').textContent(),byId[id].name)
      assert.match(await p.locator('#folio .kicker').textContent(),new RegExp('Espada 0?'+rank+'\\b'))
      await p.locator('#folio .related [data-place="espada"]').click()
      await p.waitForURL(home)
      await ready()
      records.push({id,rank,input,label})
    }catch(e){
      console.error(id,e.message.slice(0,147))
      await p.screenshot({path:dir+'/issue-'+id+'.png'})
      issues.push({id,error:e.message.slice(0,179)})
      await p.goto(home)
      await ready()
    }
  }
  const branches=[]
  await p.goto(url+'/#/hueco/noches/tres')
  for(const {id,no} of byId.tres.doors){
    const btn=p.locator('.pin.door[data-place="'+id+'"]')
    await btn.waitFor()
    assert.ok((await btn.getAttribute('aria-label')).includes(String(no)))
    if(width<800)await btn.tap()
    else await btn.click()
    await p.waitForURL(url+'/#/hueco/noches/'+id)
    await p.locator('#folio .related [data-place="tres"]').click()
    await p.waitForURL(url+'/#/hueco/noches/tres')
    branches.push({id,no})
  }
  console.log(engine,size,records.length,'working seats and',branches.length,'doors, minimum gap',spacing.toFixed(1),'px,',issues.length,'issues')
  await writeFile('qa/reports/seats-'+engine+'-'+size+'.json',JSON.stringify({date:new Date(),engine,version:browser.version(),size,spacing,records,branches,issues},null,2)+'\n')
  assert.deepEqual(issues,[])
}finally{await browser.close();app.close()}
