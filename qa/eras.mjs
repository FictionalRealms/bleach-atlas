// Compare the shipping fade with an opacity blend and an immediate change.
// Cycle the condition that comes first to avoid a fixed warm-up advantage.
// The optional fifth argument limits testing to one city, e.g. soul.
import {chromium,webkit} from 'playwright'
import {serve} from '../start.mjs'
import {mkdir,writeFile} from 'node:fs/promises'
const [engine='webkit',theme='live,opacity,static',loops='3',name='era-comparison',maps='human,soul']=process.argv.slice(2)
await mkdir('qa/reports',{recursive:true})
const {app,url}=await serve(0)
const browser=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const sheet=[]
try{
 const p=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:2})
 p.on('pageerror',err=>{console.log('ERROR',err.message);process.exitCode=1})
 const keys=theme.split(',')
 for(const id of maps.split(',')){
    await p.goto(url+'/?'+id+'#/'+id)
    await p.locator('.epoch button').first().waitFor()
    await p.evaluate(async()=>{
      await document.fonts.ready
      const root=document.getElementById('atlas'),bg=document.createElement('div'),style=document.createElement('style')
      const first=root.dataset.realm,second=first==='soul'?'invasion':'replica'
      bg.id='old-paper'
      bg.style.cssText='position:absolute;inset:0;opacity:0;pointer-events:none;transform:translateZ(0)'
      root.prepend(bg)
      document.head.append(style)
      const active=()=>document.querySelector('#time button[data-layer="'+(root.dataset.layer===first?second:first)+'"]')
      const next=()=>new Promise(requestAnimationFrame)
      window.flip=async mode=>{
        const changes=mode==='opacity'||mode==='static'
        style.textContent=(changes?'#atlas:before{display:none!important}':'')+
           (mode==='static'?'#atlas{transition:none!important}':'')
        const button=active()
        button.dispatchEvent(new PointerEvent('pointerover',{bubbles:true,pointerType:'mouse'}))
        await new Promise(r=>setTimeout(r,185))
        await next()
        const time=performance.now()
        if(mode==='opacity'){
           bg.style.backgroundColor=getComputedStyle(root).backgroundColor
           bg.animate([{opacity:1},{opacity:0}],{duration:550,easing:'ease'})
        }
        button.click()
        const frames=[],ticks=[]
        let last=time
        do{
          const t=await next()
          if(t>last){
            frames.push(t-last)
            if(t-last>24)ticks.push([t-time,t-last])
          }
          last=t
        }while(last-time<1225)
        const sorted=[...frames].sort((a,b)=>a-b)
        const n=frames.length
        return {mode,n,first:Math.max(...frames.slice(0,4)),p95:sorted[Math.floor(n*.95)],max:sorted.at(-1),fps:Math.round(1000*n/(last-time)),late:ticks.length,over:ticks,layer:root.dataset.layer}
      }
    })
    await p.waitForTimeout(970)
    for(let i=0;i<+loops;i++){
      for(let j=0;j<keys.length;j++){
        const mode=keys[(j+i)%keys.length]
        for(let repeat=0;repeat<2;repeat++){
          const stat=await p.evaluate(k=>window.flip(k),mode)
          if(stat.layer!==(repeat?id:id==='soul'?'invasion':'replica'))throw new Error('Time control did not move')
          sheet.push({id,trial:i,...stat})
          console.log(mode,stat.layer,'p95',stat.p95,'longest',stat.max,'fps',stat.fps,'late',stat.late)
        }
      }
    }
 }
 await writeFile('qa/reports/'+name+'.json',JSON.stringify(sheet,null,2))
}finally{await browser.close();app.close()}
