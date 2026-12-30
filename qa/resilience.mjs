// Stress interactions that span animation frames and worker replies.
import {chromium,webkit} from 'playwright'
import {mkdir,writeFile} from 'node:fs/promises'
import {PNG} from 'pngjs'
import assert from 'node:assert/strict'
import {serve} from '../start.mjs'
const [engine='chrome']=process.argv.slice(2)
const {app,url}=await serve(0)
const b=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const checks=[],failed=[],errors=[],remote=[]
const dest='qa/working/interruption-'+engine
await mkdir(dest,{recursive:true})
await mkdir('qa/reports',{recursive:true})
const page=async()=>{
  const p=await b.newPage({viewport:{width:1366,height:800}})
  p.setDefaultTimeout(3650)
  p.on('pageerror',err=>errors.push(err.message))
  p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(url))remote.push(r.url())})
  return p
}
const verify=async(label,fn)=>{
  try{await fn();checks.push(label);console.log('OK',label)}
  catch(e){failed.push([label,e.message.slice(0,360)]);console.error(label,e.message.slice(0,360))}
}
const contents=async(p,hash,k='',place='')=>{
  await p.waitForFunction(([address,layer,subject])=>{
    const a=document.getElementById('atlas')
    return location.hash===address && a.dataset.layer===layer && a.dataset.subject===subject &&
    !a.classList.contains('in-flight') && document.getElementById('transit').childElementCount===0
  },[hash,k,place])
}
const enter=async(p,from,to)=>{
  await p.goto(url+'/?new='+Date.now()+'#/'+from)
  await p.locator('#folio .exit[data-go="'+to+'"]').first().click()
  await p.waitForSelector('#transit.crossing')
}
const mark=async(p,id)=>{
  const shot=PNG.sync.read(await p.screenshot({path:dest+'/'+id+'.png'}))
  let ink=0
  for(let y=137;y<690;y++)for(let x=514;x<1288;x++){
    const k=(y*shot.width+x)*4
    if(shot.data[k]<155&&shot.data[k+1]<151&&shot.data[k+2]<150)ink++
  }
  return ink
}
try{
  const p=await page()
  await verify('Back during a gate stops both pending timers',async()=>{
    await enter(p,'soul','royal')
    await p.goBack()
    await p.waitForTimeout(1760)
    await contents(p,'#/soul','soul')
    await p.goForward()
    await contents(p,'#/royal','royal')
  })
  await verify('Escape skips the gate and keeps the chosen destination',async()=>{
    await enter(p,'human','hueco')
    await p.keyboard.press('Escape')
    await contents(p,'#/hueco','hueco')
    await p.waitForTimeout(1300)
    await contents(p,'#/hueco','hueco')
    await p.goBack()
    await contents(p,'#/human','human')
  })
  await verify('Returning to the origin from a new search keeps the URL in sync',async()=>{
    await enter(p,'human','hell')
    await p.keyboard.press('/')
    await p.locator('#query').fill('Human World')
    await p.keyboard.press('Enter')
    await p.waitForTimeout(1780)
    await contents(p,'#/human','human')
  })
  await verify('An interrupted gate cannot steal a new search result',async()=>{
    await enter(p,'soul','royal')
    await p.keyboard.press('/')
    await p.locator('#query').fill('Squad #7')
    await p.keyboard.press('Enter')
    await p.waitForTimeout(1750)
    await contents(p,'#/soul/squads/squad-7','squads','squad-7')
  })
  await verify('Changing reduced motion finishes a crossing immediately',async()=>{
    await enter(p,'human','dangai')
    await p.emulateMedia({reducedMotion:'reduce'})
    await p.waitForTimeout(242)
    assert.equal(await p.locator('#transit.crossing').count(),0)
    await contents(p,'#/dangai','dangai')
  })
  await p.emulateMedia({reducedMotion:'reduce'})
  await verify('Rapid deep links settle once at the last address',async()=>{
    await p.goto(url+'/?switches#/')
    await p.evaluate(async()=>{
      for(const path of ['soul','human/human/shop','soul/squads/squad-12','royal','soul/compare/32','hueco/noches','soul/invasion','human/human/clinic']){
        location.hash='#/'+path
        await new Promise(r=>setTimeout(r,11))
      }
    })
    await contents(p,'#/human/human/clinic','human','clinic')
    await p.waitForTimeout(746)
    await contents(p,'#/human/human/clinic','human','clinic')
    assert.ok(await mark(p,'final-address')>10000)
  })
  await verify('Repeated index opening and a new search keep focus',async()=>{
    for(let i=0;i<4;i++){
      await p.keyboard.press('/')
      await p.locator('#query').focus()
      await p.keyboard.press('Escape')
      await p.keyboard.press('/')
      await p.waitForTimeout(63)
      assert.equal(await p.evaluate(()=>document.activeElement?.id),'query')
      await p.keyboard.press('Escape')
    }
  })
  await verify('Preparing more destinations than fit in memory preserves the current city',async()=>{
    await p.goto(url+'/?warm#/soul/squads')
    await contents(p,'#/soul/squads','squads')
    await p.evaluate(()=>document.fonts.ready)
    await p.mouse.move(12,12)
    await p.locator('#map').focus()
    await p.waitForTimeout(290)
    const before=await mark(p,'city-initial')
    assert.ok(before>20000)
    // Focus ten independent building views without committing a trip.
    const doors=p.locator('#pins .pin[data-place^="squad-"]:visible')
    assert.ok(await doors.count()>=10)
    for(let i=0;i<10;i++){
      await doors.nth(i).focus()
      await p.waitForTimeout(187)
    }
    await p.locator('#map').focus()
    await p.keyboard.press('ArrowLeft')
    await p.waitForTimeout(96)
    await p.keyboard.press('r')
    await p.waitForTimeout(365)
    const end=await mark(p,'city-prepared')
    assert.ok(Math.abs(end-before)<before*.035,'Changed ink after focus '+before+' / '+end)
    await contents(p,'#/soul/squads','squads')
    const last=doors.nth(9),id=await last.getAttribute('data-place')
    await last.click()
    await contents(p,'#/soul/squads/'+id,'squads',id)
    assert.ok(await mark(p,'prepared-building')>9000)
    await p.keyboard.press('Escape')
    await contents(p,'#/soul/squads','squads')
  })

  await verify('Restoring a WebGL context redraws a stationary page',async()=>{
    await p.goto(url+'/?context#/human/human/shop')
    await p.waitForTimeout(433)
    const before=await mark(p,'before')
    assert.ok(before>11000)
    const restored=await p.evaluate(async()=>{
      const canvas=document.getElementById('world')
      const ext=canvas.getContext('webgl2').getExtension('WEBGL_lose_context')
      if(!ext)return 'unsupported'
      return new Promise(resolve=>{
        canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();setTimeout(()=>ext.restoreContext(),199)},{once:true})
        canvas.addEventListener('webglcontextrestored',()=>resolve('yes'),{once:true})
        ext.loseContext()
        setTimeout(()=>resolve('timeout'),3900)
      })
    })
    assert.equal(restored,'yes')
    await p.waitForTimeout(600)
    const after=await mark(p,'restored')
    assert.ok(Math.abs(after-before)<before*.035,'Pixels of dark ink before / after '+before+' / '+after)
  })
  await p.close()
  const slow=await page()
  await verify('An unavailable worker falls back to local geometry',async()=>{
    let blocked=0
    await slow.route('**/art/worker.js',r=>{blocked++;return r.abort()})
    await slow.emulateMedia({reducedMotion:'reduce'})
    await slow.goto(url)
    await slow.locator('.realm-label[data-realm=human]').click()
    await contents(slow,'#/human','human')
    await slow.locator('[data-place="clinic"]').first().click()
    await contents(slow,'#/human/human/clinic','human','clinic')
    assert.ok(blocked>0)
    assert.ok(await mark(slow,'fallback')>15000)
  })
  await slow.close()
}finally{
  const file=failed.length||errors.length||remote.length?dest+'/failures':'qa/reports/resilience-'+engine
  const report={date:new Date().toISOString(),engine,version:b.version(),checks,failed,errors,remote}
  await writeFile(file+'.json',JSON.stringify(report,null,2)+'\n')
  if(failed.length||errors.length||remote.length){process.exitCode=1;console.log('Errors',errors,remote)}
  await b.close()
  app.close()
}
