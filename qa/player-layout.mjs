// Check the space the article reserves for the YouTube player at different
// breakpoints. No external traffic here. verify-player.mjs tests playback.
import {serve} from '../start.mjs'
import {mkdir,writeFile} from 'node:fs/promises'
import {chromium,webkit} from 'playwright'
import {byId} from '../public/data/locations.js'
import {clips} from '../public/data/clips.js'
import {token} from '../public/app/state.js'
import {host} from '../public/app/places.js'
const [engine='chrome',sizes='320x568,320x658,375x667,390x844,430x932,740x630,568x320,667x375,844x390,1024x656,1280x720,1366x768,1512x952,1920x1080,3840x2160']=process.argv.slice(2)
const {app,url}=await serve(0)
const browser=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const results=[],errors=[]
try{
 const p=await browser.newPage({reducedMotion:'reduce'})
 p.on('pageerror',e=>errors.push({message:e.message}))
 p.setDefaultTimeout(3500)
 await p.route('https://www.youtube-nocookie.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<!doctype html><body style="background-color:#445"></body>'}))
 await p.goto(url)
 await p.evaluate(()=>document.fonts.ready)
 for(const size of sizes.split(',')){
   const [width,height]=size.split('x').map(Number)
   await p.setViewportSize({width,height})
   const stats={size,count:0,issues:[],minWidth:Infinity,minHeight:Infinity}
   for(const id of ['46','cannon','cleaner','white','west','return','arena','cell']){
     const place=byId[id],layer=place.layer
     if(!clips[id])throw new Error('Unknown scene '+id)
     await p.goto(url+'/'+token({id:host(layer),layer,place}))
     await p.locator('#atlas[data-subject="'+id+'"]').waitFor()
     await p.locator('[data-play="'+id+'"]').click()
     await p.locator('.scene iframe').waitFor()
     const check=await p.evaluate(async()=>{
       await document.fonts.ready
       await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
       const box=s=>document.querySelector(s).getBoundingClientRect()
       const edge=box('#folio'),f=box('.scene iframe'),c=box('[data-stop]'),q=document.querySelector('#folio')
       const issues=[]
       if(f.width<199.98||f.height<199.98)issues.push('below 200px')
       if(f.top<edge.top-.5||f.bottom>edge.bottom+.5||f.left<edge.left-.5||f.right>edge.right+.5)issues.push('clipped')
       if(c.bottom>edge.bottom+.5||c.top<edge.top-.5)issues.push('close offscreen')
       if(q.scrollWidth>q.clientWidth+1)issues.push('width')
       if(q.classList.contains('more-above')&&f.top<edge.top+14&&getComputedStyle(q).maskImage!=='none')issues.push('masked')
       if(c.bottom>edge.bottom-17&&q.classList.contains('more-below')&&getComputedStyle(q).maskImage!=='none')issues.push('faded controls')
       return {w:f.width,h:f.height,issues,gaps:[f.top-edge.top,edge.bottom-f.bottom,edge.bottom-c.bottom].map(Math.round)}
     })
     if(id==='46'&&width<=844){
       await mkdir('qa/working/player-'+engine,{recursive:true})
       await p.screenshot({path:'qa/working/player-'+engine+'/'+size+'.png'})
     }
     await p.locator('[data-stop]').click()
     if(await p.locator('.scene iframe').count()||!await p.locator('[data-play="'+id+'"]').isVisible())check.issues.push('did not close')
     if(!await p.evaluate(()=>document.activeElement?.hasAttribute('data-play')))check.issues.push('focus')
     stats.minWidth=Math.min(stats.minWidth,Math.round(check.w))
     stats.minHeight=Math.min(stats.minHeight,Math.round(check.h))
     if(check.issues.length)stats.issues.push({id,...check})
     stats.count++
   }
   results.push(stats)
   console.log(engine,size,stats.count,'opened',stats.issues.length,'issues',stats.issues[0]?.issues.join(',')||'',stats.issues[0]?.gaps||'')
 }
 await mkdir('qa/reports',{recursive:true})
 await writeFile('qa/reports/player-layout-'+engine+'.json',JSON.stringify({at:new Date(),engine,version:browser.version(),results,errors},null,2)+'\n')
 if(errors.length||results.some(r=>r.issues.length))process.exitCode=1
}finally{await browser.close();app.close()}
