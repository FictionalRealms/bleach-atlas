import {serve} from '../start.mjs'
import {mkdir,writeFile} from 'node:fs/promises'
import {chromium,webkit} from 'playwright'
const [engine='chrome',name='camera',size='1512x952',ratio=1,mode='shots']=process.argv.slice(2)
const [width,height]=size.split('x').map(Number)
const {app,url}=await serve(0)
const browser=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const folder='qa/working/'+name
await mkdir(folder,{recursive:true})
const results=[]
try{
 const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:+ratio})
 const err=[]
 p.on('pageerror',e=>err.push(e.message))
 p.on('console',m=>{if(m.type()==='error')err.push(m.text().slice(0,174))})
 p.setDefaultTimeout(5000)
 await p.goto(url)
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForTimeout(670)
 async function shoot(sel,step,length=1100){
    const geometry=await p.locator(sel).first().evaluate(el=>{
      const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]
    })
    await p.mouse.move(...geometry)
    await p.waitForTimeout(180)
    await p.evaluate(()=>{
      const start=performance.now()
      window.data={start,samples:[],running:true}
      const record=t=>{window.data.samples.push(t);if(window.data.running)requestAnimationFrame(record)}
      requestAnimationFrame(record)
    })
    await p.mouse.click(...geometry)
    if(mode==='shots')for(const ms of [61,329,584,821,1033]){
      const now=await p.evaluate(()=>performance.now()-window.data.start)
      if(ms<now-30)continue
      await p.waitForTimeout(Math.max(1,ms-now))
      await p.screenshot({path:folder+'/'+step+'-'+String(ms).padStart(4,'0')+'.png'})
    }
    const elapsed=await p.evaluate(()=>performance.now()-window.data.start)
    if(elapsed<length)await p.waitForTimeout(length-elapsed)
    const stats=await p.evaluate(()=>{
      const {samples:s,start}=window.data
      window.data.running=false
      const gaps=s.map((t,i)=>t-(i===0?start:s[i-1])).sort((a,b)=>a-b)
      return {n:gaps.length,max_ms:+gaps.at(-1).toFixed(1),p95_ms:+gaps[Math.floor(gaps.length*.95)].toFixed(1),over24ms:gaps.filter(x=>x>24).length,hash:location.hash}
    })
    results.push({step,...stats})
    console.log(step,stats.max_ms,stats.p95_ms,stats.over24ms,stats.hash)
 }
 await shoot('.realm-label[data-realm="human"]','a-human')
 await shoot('#time [data-layer="replica"]','b-replica',1240)
 await shoot('#time [data-layer="human"]','c-town',1240)
 await shoot('.pin[data-place="shop"]','d-shop')
 await shoot('#home','e-all')
 await shoot('.realm-label[data-realm="soul"]','f-soul')
 await shoot('#time [data-layer="invasion"]','g-war',1240)
 await shoot('#time [data-layer="soul"]','h-court',1240)
 await shoot('#layers [data-layer="squads"]','i-squads')
 await shoot('[data-place="squad-1"]','j-squad1')
 await shoot('#home','k-home')
 await shoot('.realm-label[data-realm="hueco"]','l-desert')
 await shoot('#layers [data-layer="noches"]','m-noches')
 await shoot('.exit[data-go="soul"]','n-gate',1980)
 const report={at:new Date(),engine,size,ratio,version:browser.version(),mode,results,err}
 if(err.length){console.log(err);process.exitCode=1}
 await mkdir('qa/reports',{recursive:true})
 await writeFile((mode==='shots'?folder+'/':'qa/reports/')+name+'-'+engine+'-'+size+'@'+ratio+'.json',JSON.stringify(report,null,2)+'\n')
}finally{await browser.close();app.close()}
