// Check all 320 district centers on the actual ring. Project their numbers
// through the visible SVG. M hides the named markers over neighboring sectors.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {chromium,webkit} from 'playwright'
import {serve} from '../start.mjs'
import {districtList} from '../public/data/locations.js'
const [engine='chrome',size='1440x900',mode='all']=process.argv.slice(2)
const [width,height]=size.split('x').map(Number)
const {app,url}=await serve(0)
const browser=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const touch=width<800
const issues=[],seen=new Set()
try{
  const page=await browser.newPage({viewport:{width,height},hasTouch:touch,reducedMotion:'reduce'})
  page.on('pageerror',e=>issues.push(e.message))
  page.on('request',r=>{if(r.url().startsWith('http')&&!r.url().startsWith(url+'/'))issues.push(r.url())})
  page.setDefaultTimeout(4800)
  await page.goto(url+'/#/soul/rukon')
  await page.locator('#sectors:not([hidden])').first().waitFor()
  await page.evaluate(()=>document.fonts.ready)
  await page.locator('#markers').click()
  const ready=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
  await ready()
  // Use screen-space coordinates rounded to the nearest input pixel. The
  // correspondence between each world coordinate and number is unit-tested.
  const points=await page.locator('#plane').evaluate((el,list)=>{
    const matrix=el.getScreenCTM()
    return list.map(({id,xyz:[a,b,c],code})=>{
      const pt=new DOMPoint(a,c).matrixTransform(matrix)
      const x=Math.round(pt.x),y=Math.round(pt.y)
      return {id,x,y,code,target:document.elementFromPoint(x,y)?.id}
    })
  },districtList)
  assert.equal(points.length,320)
  for(const pt of points){
    if(pt.target!=='map'){issues.push({...pt,error:'Covered center'});continue}
    if(mode==='sample'&&!/\D(1|10|33|57|72|80)$/.test(pt.id))continue
    const {x,y,code,id}=pt
    // Each round trip adds two history entries. Give the browser a
    // reading pause between visits, even on a fast test runner.
    if(engine==='webkit')await page.waitForTimeout(230)
    if(touch)await page.touchscreen.tap(x,y)
    else {
      await page.mouse.move(x,y)
      const tip=await page.locator('.sector-pop').textContent()
      if(!tip.startsWith(code))issues.push({id,tip,error:'Wrong hover label'})
      await page.mouse.click(x,y)
    }
    const state=await page.evaluate(()=>({
      hash:location.hash,id:document.getElementById('atlas').dataset.subject,
      dir:document.getElementById('direction')?.value,n:Number(document.getElementById('number')?.value)
    }))
    if(state.hash!=='#/soul/rukon/'+id||state.id!==id||state.dir!==code[0]||state.n!==Number(code.split(' ')[1])){
      issues.push({id,state,error:'Wrong district'})
    }else seen.add(id)
    if(!state.id)continue
    await page.keyboard.press('Escape')
    await ready()
    if(seen.size&&seen.size%80===0)console.log(seen.size,'districts checked')
  }
  const report={at:new Date(),engine,version:browser.version(),size,touch,mode,centers:points.length,opened:seen.size,issues}
  await mkdir('qa/reports',{recursive:true})
  if(mode==='all')await writeFile('qa/reports/districts-'+engine+'-'+size+'.json',JSON.stringify(report,null,2)+'\n')
  console.log(engine,size,'Districts',seen.size,'issues',issues.length,JSON.stringify(issues.slice(0,4)))
  assert.equal(issues.length,0)
  if(mode==='all')assert.equal(seen.size,320)
}finally{await browser.close();app.close()}
