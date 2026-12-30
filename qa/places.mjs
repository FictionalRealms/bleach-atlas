// Visit every editorial article by its actual, public address.
// Inspect text dimensions after the fonts have loaded. Supply "screens" to
// save a contact-sheet source image for every article under qa/working.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {chromium,webkit} from 'playwright'
import {serve} from '../start.mjs'
import {locations,byId,streetViews} from '../public/data/locations.js'
import {host} from '../public/app/places.js'
import {token} from '../public/app/state.js'
import {wikiURL} from '../public/data/worlds.js'
const [engine='chrome',size='1440x900',mode='check',scope='']=process.argv.slice(2)
const [width,height]=size.split('x').map(Number)
const {app,url}=await serve(0)
const browser=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const folder='qa/working/places-'+engine+'-'+size
await mkdir(folder,{recursive:true})
await mkdir('qa/reports',{recursive:true})
const failures=[],longest=[],network=[]
try{
  const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
  p.on('pageerror',e=>failures.push({error:e.message}))
  p.on('request',r=>{if(r.url().startsWith('http')&&!r.url().startsWith(url))network.push(r.url())})
  p.setDefaultTimeout(4600)
  await p.goto(url)
  await p.evaluate(()=>document.fonts.ready)
  const places=[...(mode==='full'?Object.values(byId):locations),...Object.values(streetViews)].filter(v=>!scope||new RegExp(scope).test(v.layer+'/'+v.id))
  let count=0
  for(const place of places){
    const {id,layer,plate,xyz}=place
    const hash=token({id:host(layer),layer,place})
    await p.goto(url+'/'+hash)
    await p.locator('#atlas[data-subject="'+id+'"]'+(place.street?'.street':':not(.street)')).waitFor()
    await p.waitForFunction(name=>document.querySelector('.place-title')?.textContent===name,place.name)
    await p.evaluate(()=>document.fonts.ready)
    const info=await p.evaluate(async expected=>{
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
      const q=s=>document.querySelector(s),issues=[]
      if(q('.no-gl')||!q('#world')?.getContext('webgl2'))issues.push('WebGL')
      if(q('.source .wiki')?.href!==expected)issues.push('URL mismatch')
      const folio=q('#folio')
      if(folio.scrollWidth>folio.clientWidth+2)issues.push('horizontal overflow')
      if(folio.scrollTop>1)issues.push('scroll offset')
      if(q('.place-title').offsetHeight>folio.clientHeight*.65)issues.push('heading too tall')
      const focus=q('#pins .selected')
      if(focus?.hidden)issues.push('selected location outside safe area')
      for(const a of document.querySelectorAll('#folio .exit,.related button,.scene button,.directory')){
        if(a.scrollHeight>a.offsetHeight+3||a.scrollWidth>a.offsetWidth+3)issues.push('control overflow '+a.textContent)
      }
      const control=q('.prev-next>button:nth-child(2)')?.textContent?.trim()
      if(!control||control.includes('/ 0'))issues.push('missing siblings')
      const nav=q('.page-head').getBoundingClientRect(),edge=folio.getBoundingClientRect()
      if(nav.top<edge.top-1||nav.bottom>edge.bottom+1||nav.right>edge.right+1)issues.push('navigation clipped')
      if(innerWidth>=1280&&innerHeight>=720&&innerWidth/innerHeight<=2.4&&q('.source').getBoundingClientRect().bottom>edge.bottom+1)issues.push('source hidden')
      const title=q('.place-title')
      // Look for lines broken inside a word by checking every word boundary.
      const breaks=[]
      const content=title.firstChild
      if(content?.nodeType===3){
        for(const m of content.textContent.matchAll(/[^\s\-]+/gu)){
          const r=new Range()
          r.setStart(content,m.index);r.setEnd(content,m.index+m[0].length)
          if(new Set([...r.getClientRects()].map(box=>Math.round(box.top))).size>1)breaks.push(m[0])
        }
      }
      return {issues,breaks,lines:Math.round(title.offsetHeight/parseFloat(getComputedStyle(title).lineHeight)),height:folio.scrollHeight}
    },wikiURL(place.wiki))
    if(info.issues.length||info.breaks.length){
      failures.push({id,...info})
      console.log(id,info.issues.join(', '),info.breaks)
    }
    longest.push({id,lines:info.lines,height:info.height})
    if(mode==='screens')await p.screenshot({path:folder+'/'+layer+'-'+id+(place.street?'-street':'')+'.png'})
    if(++count%60===0)console.log('visited',count)
  }
  console.log(engine,size,failures.length,'issues in',count,'articles,',network.length,'third party requests')
  await writeFile('qa/'+(scope?'working/partial-':'reports/')+'places-'+engine+'-'+size+'.json',JSON.stringify({date:new Date(),version:browser.version(),engine,size,articles:count,issues:failures,network,tallest:longest.sort((a,b)=>b.height-a.height).slice(0,8)},null,2)+'\n')
  assert.equal(failures.length+network.length,0)
}finally{await browser.close();app.close()}
