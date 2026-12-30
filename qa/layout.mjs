import {chromium,webkit} from 'playwright'
import {mkdir,writeFile} from 'node:fs/promises'
import {serve} from '../start.mjs'
const [engine='chrome',sizes='320x658,375x667,390x844,430x932,650x860,768x1024,844x390,820x696,960x680,1024x768,1112x800,1152x720,1280x720,1366x768,1440x900,1512x952,1680x1050,1920x1080,1920x800,2560x1440,3440x1440,3840x2160',views=',soul,soul/rukon,human,hueco,soul/squads,royal,hell,dangai,shadow,soul/invasion,human/replica,human/study,human/inner,human/beyond,soul/court,soul/prison,soul/training,royal/wahr,hueco/noches,hueco/forest,dangai/void,shadow/fortress,hell/inferno',memo='bounds']=process.argv.slice(2)
const {app,url}=await serve(0)
const b=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const dest='qa/working/'+memo
await mkdir(dest,{recursive:true})
const page=await b.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'})
let errors=[]
page.on('pageerror',e=>errors.push(e.message))
const issues=[],checks=[]
try{
  await page.goto(url+'/#/')
  await page.evaluate(()=>document.fonts.ready)
  await page.waitForSelector('.realm-label')
  for(const view of views.split(',')){
    await page.evaluate(v=>{location.hash='#/'+v},view)
    await page.waitForFunction(k=>document.getElementById('atlas').dataset.layer===k,view.split('/')[1]||view)
    await page.evaluate(()=>document.fonts.ready)
    for(const size of sizes.split(',')){
      const [width,height]=size.split('x').map(Number)
      await page.setViewportSize({width,height})
      const bad=await page.evaluate(async()=>{
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
        const el=document.querySelector('#atlas')
        const issues=[]
        const names=element=>element.id||element.title||element.textContent.trim().split('\n')[0].slice(0,36)||element.className
        const selector='#brand,#head-nav,#foot .zoom,#foot .actions,#hints,#layers,.realm-label,.path-name,.pin.with-title:not(.selected) .pin-title,.epoch'
        const active=[...el.querySelectorAll(selector)].filter(e=>e.offsetWidth>0&&getComputedStyle(e).visibility==='visible')
        const list=active.map(e=>({e,...e.getBoundingClientRect().toJSON(),name:names(e)}))
        if(el.classList.contains('no-gl'))issues.push('no WebGL')
        for(const [i,a] of list.entries()){
          if(a.left<-.5||a.right>innerWidth+.5||a.top<-.5||a.bottom>innerHeight+.5)issues.push('out of bounds '+a.name)
          for(const b of list.slice(i+1)){
            const dx=Math.min(a.right,b.right)-Math.max(a.left,b.left)
            const dy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)
            if(dx>2&&dy>2)issues.push(a.name+' meets '+b.name+' '+Math.round(dx)+'x'+Math.round(dy))
          }
        }
        const folio=document.querySelector('#folio')
        if(folio.offsetWidth&&folio.scrollWidth>folio.clientWidth+2)issues.push('column content overflow '+(folio.scrollWidth-folio.clientWidth))
        return issues
      })
      checks.push([view,size])
      if(bad.length){
        issues.push({size,view,bad})
        console.log(view||'atlas',size,bad.join(' / '))
        if(issues.length<=28)await page.screenshot({path:dest+'/'+(view.replaceAll('/','-')||'atlas')+'-'+size+'.png'})
      }
    }
  }
}finally{
  console.log(checks.length+' checks, '+issues.length+' layouts to inspect. Errors:',errors)
  await mkdir('qa/reports',{recursive:true})
  const file=issues.length||errors.length?dest+'/issues.json':'qa/reports/layout-'+engine+'.json'
  await writeFile(file,JSON.stringify({tested:new Date(),version:b.version(),engine,checks:checks.length,sizes:sizes.split(','),views:views.split(','),issues,errors},null,2)+'\n')
  await b.close();app.close()
  if(issues.length||errors.length)process.exitCode=1
}
