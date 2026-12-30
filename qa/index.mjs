import {chromium,webkit} from 'playwright'
import {mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {serve} from '../start.mjs'
import {layers} from '../public/data/locations.js'
const [engine='chrome',size='1512x952']=process.argv.slice(2)
const [width,height]=size.split('x').map(Number)
const {app,url}=await serve(0)
const browser=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const folder='qa/working/indices'
await mkdir(folder,{recursive:true})
try{
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(2500)
 await page.goto(url)
 await page.evaluate(()=>document.fonts.ready)
 const capture=k=>page.screenshot({path:folder+'/'+engine+'-'+size+'-'+k+'.png'})
 await page.click('#index')
 await page.waitForSelector('.chapter-main')
 await page.evaluate(()=>document.fonts.ready)
 const clips=await page.locator('#results').evaluate(el=>[...el.querySelectorAll('button')].filter(btn=>btn.offsetWidth>el.clientWidth+1||btn.scrollWidth>btn.clientWidth+3).map(b=>b.outerHTML))
 assert.deepEqual(clips,[])
 assert.ok(await page.locator('.chapter').evaluateAll(el=>el.every(q=>q.offsetHeight<innerHeight*.48)),'Excessive space in contents')

 await capture('index')
 assert.equal(await page.locator('.chapter-main').count(),7)
 assert.equal(await page.locator('[data-chapter]').count(),Object.keys(layers).length)
 for(const k of Object.keys(layers)){
   await page.click('[data-chapter="'+k+'"]')
   assert.equal(await page.locator('#results .result').count(),layers[k].length)
   if(k==='rukon'){
     await page.click('[data-dir=E]')
     await capture('east')
     assert.equal(await page.locator('.addresses button').count(),80)
     await page.focus('.addresses button[data-place="district-e66"]')
     await page.keyboard.press('ArrowDown')
     assert.equal(await page.locator('button:focus').getAttribute('data-place'),'district-e76')
   }
   await page.click('[data-toc]')
 }
 await page.click('[data-chapter="rukon"]')
 await page.click('[data-dir=S]')
 await page.click('[data-place="district-s32"]')
 await page.waitForURL(/district-s32$/)
 await page.click('#search')
 await page.fill('#query','espada 4')
 await capture('search')
 await page.keyboard.press('Enter')
 await page.waitForURL(/noches\/cuatro$/)
 await page.click('#index')
 await page.click('[data-chapter="prison"]')
 await page.click('#results [data-layer="prison"]')
 await page.waitForURL(/soul\/prison$/)
 assert.deepEqual(errors,[])
 console.log(engine,size,'All sections, addresses, clip indicators and keyboard search verified')
}finally{await browser.close();app.close()}
