import {chromium,webkit} from 'playwright'
import {mkdir,writeFile} from 'node:fs/promises'
import {serve} from '../start.mjs'
import {passages,wikiURL} from '../public/data/worlds.js'
import assert from 'node:assert/strict'
const [engine='chrome',size='1440x900',key='routes']=process.argv.slice(2)
const [width,height]=size.split('x').map(Number)
const {app,url}=await serve(0)
const b=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const dest='qa/working/'+key
const p=await b.newPage({viewport:{width,height},hasTouch:width<800,reducedMotion:'reduce'})
const checks=[],issues=[]
const studies=['human/study/shop-gate','soul/soul/fixed-gate','royal/royal/tenchuren','dangai/void','dangai/void','soul/compare/50','hell/hell/gates']
p.on('pageerror',e=>issues.push(e.message))
p.setDefaultTimeout(3600)
await mkdir(dest,{recursive:true})
await mkdir('qa/reports',{recursive:true})
try{
  await p.goto(url+'/#/')
  await p.evaluate(()=>document.fonts.ready)
  const routes=p.locator('.path-name')
  for(const [i,r] of passages.entries()){
    const open=async()=>{
      const route=routes.nth(i)
      if(i===1&&width>=890){await route.focus();await p.keyboard.press('Enter')}
      else if(await route.isVisible())await route.click()
      else if(i===1){
        const xy=await p.locator('#lane1').evaluate(el=>{
          const v=el.getPointAtLength(el.getTotalLength()*.402)
          return [v.x,v.y]
        })
        await p.mouse.click(...xy)
      }else throw Error('Passage '+i+' has no caption at this size')
      await p.waitForSelector('.route-info')
      assert.equal(await p.locator('#sheet-name').textContent(),r.name)
    }
    await open()
    const content=await p.locator('#drawer').evaluate(el=>[el.scrollWidth-el.clientWidth,el.querySelector('.wiki').href,el.querySelector('[lang=ja]').getBoundingClientRect().bottom>el.querySelector('.print').getBoundingClientRect().bottom+1])
    assert.deepEqual(content,[0,wikiURL(r.wiki),false])
    await p.locator('#drawer').screenshot({path:dest+'/'+engine+'-'+size+'-'+i+'.png'})
    for(const [j,go] of [studies[i],r.a,r.b].entries()){
      if(j)await open()
      await p.locator(j?'[data-end="'+go+'"]':'.passage-panel').click()
      await p.waitForURL(url+'/#/'+go)
      await p.waitForFunction(k=>document.getElementById('atlas').dataset.layer===k,go.includes('compare')?'soul':go.split('/')[1]||go)
      await p.locator('#home').click()
      await p.waitForSelector('.realm-label')
      checks.push([i,go])
    }
  }
  assert.equal(checks.length,passages.length*3)
  assert.deepEqual(issues,[])
  console.log(engine,size,checks.length,'passage actions and',passages.length,'panels')
  await writeFile('qa/reports/routes-'+engine+'-'+size+'.json',JSON.stringify({date:new Date(),version:b.version(),size,checks,issues},null,2)+'\n')
}catch(e){
  await p.screenshot({path:dest+'/problem-'+engine+'-'+size+'.png'})
  throw e
}finally{
  await b.close()
  app.close()
}
