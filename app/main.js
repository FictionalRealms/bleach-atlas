import {placeColumn} from './reading.js'
import {openDirectory} from './directory.js'
import {icons,icon,escape as esc} from './icons.js'
import {passagePanel} from './passages.js'
import {shutters} from './crossings.js'
import {Renderer,reduced} from './renderer.js'
import {world,passages,otherEnd,cutaways,exits} from '../data/worlds.js'
import {byId,streetViews} from '../data/locations.js'
import {token,decode,compare,afterLayer,journeyBetween} from './state.js'
import {clips} from '../data/clips.js'
import {host,layerName,renderFolio,renderLayers,renderTime,reflectTime,makePins,arrangePins,wiki,scene} from './places.js'

const $=id=>document.getElementById(id), atlas=$('atlas'),drawer=$('drawer')
const fitColumn=placeColumn($('folio'))
let view={id:null,layer:null,place:null},markers=[],stepTimer,hideTimer,renderer,trip=0,preheat
function present(v,instant=false,scrub=false){
  view=v
  const {id,layer,place}=v
  atlas.dataset.realm=id||'all'
  atlas.dataset.layer=layer||''
  atlas.dataset.subject=place?.id||''
  atlas.classList.toggle('street',!!place?.street)
  atlas.classList.toggle('article',!!place)
  atlas.classList.toggle('interior',!!place?.room)
  atlas.classList.toggle('comparing',!!view.mix)
  $('routes').hidden=!!id
  $('home').hidden=!id
  $('folio').innerHTML=renderFolio(view)
  $('folio').scrollTop=0
  fitColumn()
  $('layers').innerHTML=renderLayers(view)
  if(!scrub)$('time').innerHTML=renderTime(view)
  markers=makePins(view,$('pins'))
  $('markers').hidden=!markers.length
  const name=view.mix?world[id].name+' — Time comparison':place?.name||(id?layerName(layer)+' — '+world[id].name:'Realm Atlas')
  document.title='BLEACH — '+name
  $('status').textContent=name
  renderer?.change(view,instant,scrub)
  clearTimeout(preheat)
  // Prepare the next likely comparison without blocking the opening frame.
  preheat=setTimeout(()=>{
    const likely={all:['soul','human'],human:['replica','study'],soul:['invasion','court'],squads:['invasion','plate:1','plate:13'],rukon:['invasion','plate:16'],hueco:['noches','forest'],shadow:['fortress'],dangai:['void'],royal:['wahr'],hell:['inferno']}
    if(!view.place&&!view.mix)for(const key of likely[view.layer||'all']||[])renderer?.warm(key)
  },200)
  const kicker=$('folio').querySelector('h1')
  if(kicker){
    kicker.tabIndex=-1
    if(!scrub&&document.activeElement===document.body)kicker.focus({preventScroll:true})
  }
}
function interrupt(){
  trip++
  clearTimeout(preheat)
  clearTimeout(stepTimer);clearTimeout(hideTimer)
  unveil()
}
function unveil(){
  atlas.classList.remove('in-flight')
  $('transit').className=''
  $('transit').replaceChildren()
}
function arrive(v,instant=false){
  const ready=[renderer?.prepare(v)]
  if(v.mix)ready.push(renderer?.prepare({id:v.id,layer:afterLayer[v.id]}))
  if(!ready.some(Boolean)){present(v,instant);return}
  const num=trip
  Promise.all(ready).then(()=>{if(trip===num)present(v,instant)})
}
function skipCrossing(){
  if(!atlas.classList.contains('in-flight'))return false
  interrupt()
  const destination=decode(location.hash)
  if(token(destination)!==token(view))arrive(destination,true)
  return true
}
function cross(path,v){
  const first=path[0],kind=first.kind
  renderer?.prepare(v)
  const overlay=$('transit')
  const memory=kind==='rain'
  const departure=memory?view.place?.name||layerName(view.layer):['void','wahr'].includes(view.layer)?layerName(view.layer):world[view.id||otherEnd(first,v.id)].name
  const via=path.length>1?[...new Set(path.slice(0,-1).map(p=>world[p.dest].name))].join(' / '):''
  overlay.innerHTML=`${shutters(kind)}
  <div class="cross-name"><small>${esc(departure)} &nbsp; → &nbsp; ${esc(memory?v.place?.name||layerName(v.layer):['void','wahr'].includes(v.layer)?layerName(v.layer):world[v.id].name)}</small>
  <b lang="ja">${first.jp}</b><strong>${esc([...new Set(path.map(p=>p.name))].join(' / '))}</strong>
  ${via?'<small>via '+esc(via)+'</small>':''}</div>`
  atlas.classList.add('in-flight')
  overlay.className='crossing '+kind
  stepTimer=setTimeout(()=>arrive(v),561)
  hideTimer=setTimeout(unveil,1650)
}
function go(id=null,layer=id,place=null,{historyMode=true,via=null}={}){
  if(drawer.open)drawer.close()
  interrupt()
  const next={id,layer,place}
  // A gate has already committed its address before the far city appears.
  // A second choice must compare against that address, even if it returns
  // us to the city still visible behind the closing doors.
  if(historyMode&&token(next)!==(location.hash||'#/'))history.pushState(null,'',token(next))
  const steps=journeyBetween(view,next,via)
  if(steps.length&&!reduced.matches){
    cross(steps,next)
  }else arrive(next)
}
function openPlace(key){
  const p=byId[key]
  if(p)go(host(p.layer),p.layer,p)
}
function handleHash(){
  interrupt()
  if(drawer.open)drawer.close()
  arrive(decode(location.hash))
}
function sheet(title,content,cls=''){
  drawer.className=cls
  drawer.innerHTML=`<section><div class="sheet-title"><h2 id="sheet-name">${esc(title)}</h2><button class="close" aria-label="Close" data-close>${icon('close')}</button></div>${content}</section>`
  drawer.setAttribute('aria-labelledby','sheet-name')
  if(!drawer.open)drawer.showModal()
  drawer.scrollTop=0
}
function directory(layer='',focus=true){
  openDirectory(drawer,sheet,layer,focus,view.place)
}
function passage(i){
  const p=passages[i]
  sheet(p.name,`<div class="route-info">${passagePanel(p)}<p>${esc(p.text)}</p>
    <h3>Choose a destination</h3>
    ${[p.a,p.b].map(id=>`<button class="row" data-via="${i}" data-end="${id}"><span>${world[id].n}</span>${world[id].name}${icon('next')}</button>`).join('')}
    ${wiki(p.wiki)}</div>`,'small-sheet')
}
function about(){
  sheet('Reading the atlas',`<div class="about">
    <p>Seven spaces, connected by crossings. Choose a realm to enter it. Follow a passage to travel, or use the index to jump to a place.</p>
    <h3>Move through the map</h3>
    <dl>
      <dt>Orbit</dt><dd>Drag or arrow keys</dd>
      <dt>Zoom</dt><dd>Scroll, pinch or + / −</dd>
      <dt>Pan</dt><dd>Shift-drag or Shift + arrows</dd>
      <dt>Place markers</dt><dd>M inside a realm</dd>
      <dt>Reset view</dt><dd>R</dd>
      <dt>Search</dt><dd>⌘ K or /</dd>
      <dt>Step back</dt><dd>Escape</dd>
      <dt>Skip a crossing</dt><dd>Escape during travel</dd>
      <dt>Full screen</dt><dd>F</dd>
    </dl>
    <h3>What is inferred</h3>
    <p>These are original spatial interpretations. Realms are placed for legibility. The palace sits above Seireitei and the shadow city occupies the same space. Here the two cities are pulled apart so you can visit each one.</p>
    <p>A small red door marks an interior, an arrow a crossing and a triangle a scene. Select a place, then choose the round button on its entrance to go through. Use the eye control to study the model with the place names hidden.</p>
    <p>On the city map, drag between the two eras to hold the change halfway. The red line separates the two states. Choose an end to restore the markers.</p>
    <p>Street plans, room order, distances and district boundaries are inferred unless specified. The first Hell view is a symbolic threshold based on the manga and the one-shot. Hell Verse has a separate map for the film. Travel back through its gates is for exploration.</p>
    <h3>Story & sources</h3>
    <p>Full spoilers. The manga and anime share the map, with anime additions labeled. London is a separate companion-series inset. Use the control above Karakura to see the decoy town. The Seireitei time control shows the second invasion. The transformation into Wahrwelt takes place later.</p>
    <p>Scene players load from YouTube only when you choose to watch. This unofficial, personal atlas is based on Tite Kubo’s BLEACH.</p>
    ${wiki('Locations','Bleach Wiki · Locations')}
    <a class="wiki" target="_blank" rel="noopener noreferrer" href="https://bleach-anime.com/en/story/?id=15">Official episode guide ${icon('link',15)}</a>
  </div>`,'about-sheet')
}
async function full(){
  try{
    if(document.fullscreenElement)await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  }catch{ $('status').textContent='Full screen is unavailable in this browser.' }
}
function play(key,btn){
  const [id,title,,start=0,end]=clips[key]
  const url='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0&start='+start+'&end='+end+'&origin='+encodeURIComponent(location.origin)
  const wrap=btn.parentElement
  wrap.innerHTML=`<iframe src="${esc(url)}" title="${esc(title)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
   <div class="scene-tools"><a href="https://www.youtube.com/watch?v=${id}&t=${start}s" class="wiki" rel="noopener noreferrer" target="_blank">Watch on YouTube ${icon('link',13)}</a>
    <button data-stop="${key}">Close scene ${icon('close',14)}</button></div>`
  fitColumn()
  renderer?.playerFit()
  wrap.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})
}
function toggleMarkers(){
  if(!view.id||!markers.length)return
  const btn=$('markers'),visible=btn.getAttribute('aria-pressed')!=='true'
  btn.setAttribute('aria-pressed',String(visible))
  btn.title=(visible?'Hide':'Show')+' markers (M)'
  btn.innerHTML=icon(visible?'eye':'hide')
  atlas.classList.toggle('unmarked',!visible)
  $('pins').inert=!visible
  renderer?.request()
}
function bindTime(){
  const el=$('time')
  let key=0
  const seam=$('seam')
  let drag=null
  seam.onpointerdown=e=>{
    if(e.button!==0||!renderer?.range)return
    e.preventDefault()
    seam.setPointerCapture(e.pointerId)
    drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,n:view.mix,reach:renderer.range.reach}
    seam.classList.add('active')
  }
  function shift(e,finish=false,cancel=false){
    if(!drag||drag.pointer!==e.pointerId)return
    const raw=cancel?drag.n:drag.n+(e.clientX-drag.x+(e.clientY-drag.y)*.15838444)*50/drag.reach
    const el=$('compare')
    if(el){
      el.value=String(Math.max(finish?0:1,Math.min(finish?100:99,Math.round(raw))))
      el.dispatchEvent(new Event('input',{bubbles:true}))
      if(finish)el.dispatchEvent(new Event('change',{bubbles:true}))
    }
    if(finish){drag=null;seam.classList.remove('active')}
  }
  seam.onpointermove=e=>shift(e)
  seam.onpointerup=e=>shift(e,true)
  seam.onpointercancel=e=>shift(e,true,true)
  seam.onlostpointercapture=e=>shift(e,true,true)
  el.addEventListener('pointerover',e=>{
    if(e.target.matches('input'))renderer?.warm(view.layer===view.id?afterLayer[view.id]:view.id,true)
  })
  el.addEventListener('input',e=>{
    if(e.target.id!=='compare')return
    const n=Number(e.target.value),next=compare(view.id,n)
    reflectTime(el,n)
    const num=++key
    if(view.mix&&next.mix){
      view.mix=n
      renderer?.request()
      return
    }
    interrupt()
    const stamp=trip
    const ready=[renderer?.prepare(next)]
    if(next.mix)ready.push(renderer?.prepare({id:next.id,layer:afterLayer[next.id]}))
    const done=()=>{if(stamp===trip&&key===num)present(next,true,true)}
    if(ready.some(Boolean))Promise.all(ready).then(done)
    else done()
  })
  function save(input){
    const address=token(compare(view.id,Number(input.value)))
    if(address===location.hash)return
    const edit=location.hash.startsWith('#/'+view.id+'/compare/')
    history[edit?'replaceState':'pushState'](null,'',address)
  }
  // Native range inputs fire change on every key repeat. Draw each step
  // but commit the gesture once, as with a pointer drag. A full sweep and
  // return used to exceed WebKit's history write limit.
  let held=null
  function finishKey(){
    const input=held
    held=null
    if(input?.isConnected)save(input)
  }
  el.addEventListener('keydown',e=>{
    if(e.target.id==='compare'&&/^(Arrow(Left|Right|Up|Down)|Home|End|PageUp|PageDown)$/.test(e.key))held=e.target
  })
  el.addEventListener('keyup',finishKey)
  el.addEventListener('focusout',finishKey)
  window.addEventListener('blur',finishKey)
  el.addEventListener('change',e=>{
    if(e.target.id==='compare'&&e.target!==held)save(e.target)
  })
}

function handlers(){
  let hover
  const hint=e=>{
    const el=e.target.closest('button')
    if(!el||el.contains(e.relatedTarget))return
    clearTimeout(hover)
    const {place,layer,go,into,street}=el.dataset
    const p=streetViews[street]||byId[place],k=p?.layer||into||layer||go
    if(k)hover=setTimeout(()=>{
      if(el.isConnected&&(el.matches(':hover')||el.matches(':focus')))renderer?.prepare({id:host(k),layer:k,place:p},false)
    },63)
  }
  document.addEventListener('pointerover',hint)
  document.addEventListener('focusin',hint)
  $('markers').onclick=toggleMarkers
  bindTime()
  $('brand').onclick=$('home').onclick=()=>go()
  $('help').onclick=about
  $('index').onclick=()=>directory('',false)
  $('search').onclick=()=>directory()
  $('reset').onclick=()=>renderer?.reset()
  $('fullscreen').onclick=full
  document.onfullscreenchange=()=>$('fullscreen').innerHTML=icon(document.fullscreenElement?'small':'full')
  $('routes').onclick=()=>{
    const on=$('routes').getAttribute('aria-pressed')!=='true'
    $('routes').setAttribute('aria-pressed',on)
    atlas.dataset.passages=on?'on':'off'
  }
  // A close event can arrive after the reader reopens search with “/”.
  drawer.onclose=()=>{if(!drawer.open){drawer.onkeydown=null;drawer.replaceChildren()}}
  drawer.addEventListener('click',e=>{if(e.target===drawer&&e.clientX<drawer.getBoundingClientRect().left)drawer.close()})
  document.addEventListener('click',async e=>{
    const btn=e.target.closest('button')
    if(!btn)return
    const a=btn.dataset
    if('close' in a)drawer.close()
    else if(a.into){
      const via=exits(view.id,view.layer,view.place).find(p=>p.into===a.into&&otherEnd(p,view.id)===a.go)
      if(via)go(a.go,a.into,null,{via})
    }
    else if(a.overlap){
      drawer.close();interrupt()
      const next=compare(a.overlap,50)
      history.pushState(null,'',token(next))
      arrive(next)
    }
    else if(a.go)go(a.go)
    else if(a.via)go(a.end,a.end,null,{via:passages[Number(a.via)]})
    else if(a.street)go('soul','rukon',streetViews[a.street])
    else if(a.place)openPlace(a.place)
    else if(a.layer)go(host(a.layer),a.layer)
    else if(a.zoom)renderer?.magnify(1.27**Number(a.zoom))
    else if(a.directory)directory(a.directory,false)
    else if(a.play)play(a.play,btn)
    else if(a.stop){
      btn.closest('.scene').outerHTML=scene(byId[a.stop])
      fitColumn()
      renderer?.playerFit()
      const button=$('folio').querySelector('.play')
      button?.focus({preventScroll:true})
      button?.scrollIntoView({block:'nearest',behavior:'instant'})
    }
    else if(btn.id==='locate')openPlace('district-'+$('direction').value.toLowerCase()+$('number').value)
    else if('copy' in a){
      try{await navigator.clipboard.writeText(location.href);btn.textContent='Copied'}
      catch{btn.textContent='Link in address bar'}
      setTimeout(()=>{btn.textContent='Copy link'},2100)
    }
  })
  addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
      e.preventDefault();directory();return
    }
    if(drawer.open||e.metaKey||e.ctrlKey||e.altKey||e.target.matches('input,select')&&!(e.target.id==='compare'&&e.key==='Escape'))return
    if(e.key==='Escape'){
      if(skipCrossing()){e.preventDefault();return}
      if($('folio').querySelector('[data-stop]'))$('folio').querySelector('[data-stop]').click()
      else if(view.place?.street)openPlace(view.place.id)
      else if(view.place?.room)openPlace(view.place.parent)
      else if(view.place?.compound)openPlace(view.place.compound)
      else if(view.place||view.mix)go(view.id,view.layer)
      else if(cutaways[view.layer])openPlace(cutaways[view.layer].anchor)
      else if(view.id&&view.layer!==view.id)go(view.id)
      else if(view.id)go()
      else renderer?.reset()
    }
    if(e.key==='/'){e.preventDefault();directory()}
    if(e.key.toLowerCase()==='m')toggleMarkers()
    if(e.key.startsWith('Arrow')&&(!e.target.closest('#folio')||e.target.matches('h1'))){
      e.preventDefault()
      renderer?.keyMotion(e.key,e.shiftKey)
    }
    if(e.key.toLowerCase()==='r')renderer?.reset()
    if(e.key.toLowerCase()==='f')full()
    if(e.key==='+'||e.key==='=')renderer?.magnify(1.25)
    if(e.key==='-'||e.key==='_')renderer?.magnify(.8)
  })
  addEventListener('popstate',handleHash)
  reduced.addEventListener('change',()=>{if(reduced.matches)skipCrossing()})
}
icons()
handlers()
try{
  renderer=new Renderer(id=>go(id),r=>arrangePins(markers,r),passage,openPlace)
}catch(error){
  console.error(error)
  atlas.classList.add('no-gl')
  $('map').innerHTML='<div class="textmode">3D requires WebGL 2. The atlas index is still available.<button id="accessible">Explore all places</button></div>'
  $('accessible').onclick=()=>directory()
}
present(decode(location.hash),true)
document.fonts.ready.then(()=>renderer?.metrics())
document.fonts.addEventListener('loadingdone',()=>renderer?.metrics())
