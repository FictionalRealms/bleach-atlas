import {inPlayer} from './audit-scene.mjs'
import {chromium,webkit} from 'playwright'
import {clips} from '../public/data/clips.js'
import {byId} from '../public/data/locations.js'
import {host} from '../public/app/places.js'
import {mkdir,writeFile,readFile} from 'node:fs/promises'
import {serve} from '../start.mjs'

const args=process.argv.slice(2)
const macWebKit=args.includes('--webkit')
const size=args.find(v=>v.startsWith('--size='))?.slice(7)||'1512x940'
if(!/^\d{3,4}x\d{3,4}$/.test(size))throw Error('Use --size=widthxheight')
const [width,height]=size.split('x').map(Number)
const alt=size!=='1512x940'
const ids=args.filter(key=>!key.startsWith('--'))
const rows=Object.entries(clips).filter(([k])=>!ids.length||ids.includes(k))
if(!rows.length)throw Error('No matching clips')
if(macWebKit)rows.reverse()
const engine=macWebKit?'WebKit':'Chrome'
const browser=macWebKit?await webkit.launch():await chromium.launch({channel:'chrome',args:['--mute-audio']})
const {app,url}=await serve(0)
const report=[]
const tested=browser.version()
// A resume never blesses a different edit. Only recent, complete plays
// on this engine, with matching cues, author, URL and article, count.
const kept=new Map()
const pathFor=partial=>'qa/working/progress-'+engine+(alt?'-'+size:'')+(partial?'-subset':'')+'.json'
if(args.includes('--resume')){
  for(const partial of [false,true]){
    let data
    try{data=JSON.parse(await readFile(pathFor(partial),'utf8'))}catch{continue}
    if(data.browser!==engine+' '+tested)continue
    for(const r of data.report){
      const clip=clips[r.key],p=byId[r.key]
      if(!clip||!r.ok||!r.completed||r.time<r.end-.85||r.samples<5||!r.closed||!r.visible)continue
      if(!(Date.now()-Date.parse(r.checked)<6*3600*1000))continue
      if(r.hash!=='#/'+host(p.layer)+'/'+p.layer+'/'+p.id||r.id!==clip[0]||r.start!==clip[3]||r.end!==clip[4])continue
      if(r.author?.toLowerCase()!==(clip[2]==='VIZ'?'vizmedia':clip[2].toLowerCase()))continue
      if(!kept.has(r.key)||kept.get(r.key).checked<r.checked)kept.set(r.key,r)
    }
  }
}

try{
  const page=await browser.newPage({viewport:{width,height},hasTouch:width<800,reducedMotion:'reduce'})
  // Keep checks silent on the host. Nothing here changes the app player.
  if(macWebKit)await page.addInitScript(()=>{
    document.addEventListener('loadstart',e=>{if(e.target instanceof HTMLMediaElement)e.target.muted=true},true)
    document.addEventListener('play',e=>{if(e.target instanceof HTMLMediaElement)e.target.muted=true},true)
  })
  page.setDefaultTimeout(5000)
  await page.goto(url)
  for(const [key,[id,caption,author,start=0,end]] of rows){
    if(kept.has(key)){report.push(kept.get(key));continue}
    const oembed='https://www.youtube.com/oembed?url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)+'&format=json'
    let metadata
    for(let retry=0;retry<3&&!metadata;retry++){
      if(retry)await page.waitForTimeout(600*retry)
      metadata=await fetch(oembed,{signal:AbortSignal.timeout(9500)}).then(r=>r.ok?r.json():null).catch(()=>null)
    }
    const p=byId[key],hash='#/'+host(p.layer)+'/'+p.layer+'/'+key
    let evidence={}
    try{
      await page.evaluate(hash=>{location.hash=hash},hash)
      const trigger=page.locator('[data-play="'+key+'"]')
      if(width<800)await trigger.tap()
      else await trigger.click()
      const player=page.locator('.scene iframe')
      const box=await player.boundingBox()
      if(!((await player.getAttribute('src')).includes('/embed/'+id)&&box.height>=200&&box.width>=200))
        throw Error('Unexpected source or iframe size '+box.width+'x'+box.height)
      const f=page.frameLocator('.scene iframe')
      const source=new URL(await player.getAttribute('src'))
      if(source.hostname!=='www.youtube-nocookie.com'||Number(source.searchParams.get('start'))!==start||Number(source.searchParams.get('end'))!==end)throw Error('Scene cues do not match the article')
      evidence=await inPlayer(page,player,f,start,end)
      const visible=await player.evaluate(el=>{
        const y=el.getBoundingClientRect(),f=el.closest('#folio').getBoundingClientRect()
        return y.top>=f.top-1&&y.bottom<=f.bottom+1
      })
      const close=page.locator('.scene [data-stop]')
      if(width<800)await close.tap()
      else await close.click()
      evidence.visible=visible
      evidence.closed=await player.count()===0
    }catch(e){evidence.message=e.message.slice(0,220)}
    const ok=!!(metadata?.author_name?.toLowerCase()===(author==='VIZ'?'vizmedia':author.toLowerCase())&&evidence.frames>5&&!evidence.ad&&!evidence.paused&&evidence.time>start+.22&&evidence.visible&&evidence.closed&&evidence.completed&&evidence.samples>=5&&evidence.time>=end-.85)
    console.log(ok?'PASS':'FAIL',key,id,metadata?.author_name,ok?evidence.frames:evidence.message||JSON.stringify(evidence))
    report.push({key,hash,id,start,end,author:metadata?.author_name,title:metadata?.title,...evidence,ok,checked:new Date().toISOString()})
    await mkdir('qa/working',{recursive:true})
    const seen=new Set(report.map(r=>r.key))
    const saved=[...report,...[...kept.values()].filter(r=>!seen.has(r.key)&&(!ids.length||ids.includes(r.key)))]
    await writeFile(pathFor(!!ids.length),JSON.stringify({browser:engine+' '+tested,report:saved},null,2)+'\n')
  }
}finally{
  await browser.close();app.close()
  const passed=report.filter(v=>v.ok).length
  console.log(passed+'/'+rows.length+' excerpts played to their end in the atlas')
  if(passed!==rows.length)process.exitCode=1
  await mkdir('qa/working',{recursive:true})
  // Keep the last complete audit if a transient failure interrupts a rerun.
  const path=ids.length||passed!==Object.keys(clips).length?'working/test-':''
  const filename=alt?'reports/excerpts-'+engine.toLowerCase()+'-'+size:path+(macWebKit?'players-webkit':'players')
  await mkdir('qa/reports',{recursive:true})
  await writeFile('qa/'+filename+'.json',JSON.stringify({date:new Date().toISOString(),browser:engine+' '+tested,size,report},null,2)+'\n')
}
