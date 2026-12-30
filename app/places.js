import {seats,layers,locations,byId,districtList,directions,inPlate} from '../data/locations.js'
import {realms,world,hostOf,exits,otherEnd,wikiURL,cutaways,chapters,comparisons} from '../data/worlds.js'
import {clips} from '../data/clips.js'
import {icon,escape as esc} from './icons.js'

export const host=layer=>layer==='invasion'?'soul':hostOf[cutaways[layer]?.parent??layer]
export const layerName=layer=>layer==='invasion'?'Second invasion':cutaways[layer]?.name??world[host(layer)].layers.find(v=>v[0]===layer)[1]
export function wiki(name,caption='Bleach Wiki'){
  return `<a class="wiki" href="${esc(wikiURL(name))}" target="_blank" rel="noopener noreferrer">${caption}${icon('link',15)}</a>`
}
export function passageButton(p,id){
  const to=world[otherEnd(p,id)]
  const label=p.into&&p.into!==to.id?layerName(p.into):to.name
  return `<button class="exit" data-go="${to.id}"${p.into?' data-into="'+p.into+'"':''}>${icon(p.kind)}<span>${p.name}</span><strong>${label}</strong>${icon('next',16)}</button>`
}
function directory(layer,id){
  return `<button class="directory" data-directory="${layer}">${icon('list',16)}<span>Browse ${layer==='rukon'?'districts':layers[layer].length+' places'}</span>${icon('next',16)}</button>`
}
export function scene(p){
  const clip=clips[p.id]
  if(!clip)return ''
  return `<div class="scene"><button class="play" data-play="${p.id}"><span class="play-icon"><span></span></span><span><small>${clip[2]==='VIZ'?'Scene &nbsp;/&nbsp; VIZ · YouTube':'Unofficial · '+esc(clip[2])+' · YouTube'} · ${clip[4]-clip[3]} s</small><b>${esc(clip[1])}</b></span></button></div>`
}
function districtPicker(place){
  const d=place?.dir||'W'
  return `<div class="picker">
    <select aria-label="Rukongai direction" id="direction">${Object.entries(directions).map(([id,n])=>`<option value="${id}" ${id===d?'selected':''}>${n}</option>`).join('')}</select>
    <select aria-label="District number" id="number">${Array.from({length:80},(_,i)=>`<option value="${i+1}" ${place?.number===i+1?'selected':''}>${String(i+1).padStart(2,'0')}</option>`).join('')}</select>
    <button id="locate">Locate ${icon('next',15)}</button></div>`
}
const split=t=>t.replace('Soul King Palace','Soul King<br> Palace').replace('Schatten Bereich','Schatten<br> Bereich').replace('Shinigami Research','Shinigami<br> Research')
export function renderFolio(view){
  const {id,layer,place}=view,r=world[id]
  if(!r)return ''
  const label=layerName(layer),cut=cutaways[layer]
  const anime=layer==='forest'?'Anime only':layer==='inferno'?'Film only':null
  if(place){
    const p=place
    const peers=p.code?districtList.filter(k=>k.dir===p.dir):layers[layer]
    const i=peers.findIndex(q=>q.id===p.id)
    const note=p.note??anime,returnTo=p.room?p.parent:p.compound
    const adjacent=p.doorIndex?p.doors.map(d=>byId[d.id]):[...layers[layer].filter(q=>q.parent===p.id||!p.room&&q.id===p.parent),...inPlate(p)]
    const siblings=[...new Set([...adjacent,...(p.links||[]).map(id=>byId[id])])].filter(q=>q.id!==returnTo)
    const placement=note==='Battle site inferred'?'Study':p.known?'Direction documented · Design inferred':layer==='hell'||layer==='inner'?'Symbolic view':p.camera?'Study · Layout inferred':p.plate?'Compound study · Layout inferred':p.code?'Sector inferred':'Placement inferred'
    const previous=peers[(i-1+peers.length)%peers.length],next=peers[(i+1)%peers.length]
    return `
      <nav class="page-head" aria-label="Location navigation">
      ${returnTo?`<button data-place="${returnTo}" class="back">${icon('back',16)} ${esc(byId[returnTo].name.replace(' Barracks',''))}</button>`:p.street?`<button data-place="${p.id}" class="back">${icon('back',16)} ${esc(p.code)}</button>`:`<button data-layer="${layer}" class="back">${icon('back',16)} ${esc(label)}</button>`}
        <div class="prev-next">
          <button data-place="${previous.id}" aria-label="Previous location" title="Previous · ${esc(previous.name)}">${icon('down')}</button>
          <button data-directory="${layer}" title="Browse ${esc(label)}" aria-label="Browse ${esc(label)}, location ${i+1} of ${peers.length}">${String(i+1).padStart(2,'0')} / ${peers.length}</button>
          <button data-place="${next.id}" aria-label="Next location" title="Next · ${esc(next.name)}">${icon('down')}</button>
        </div>
      </nav>
      <div class="kicker">${p.rank?'Espada '+(p.rank===10?'10 → 0':String(p.rank).padStart(2,'0'))+' &nbsp;·&nbsp; Las Noches':p.code?esc(p.code)+' &nbsp;·&nbsp; Rukongai':esc(r.name)}${p.jp?`<span lang="ja">${p.jp}</span>`:''}</div>
      <h1 class="place-title">${esc(p.name)}</h1>
      <div class="def">${note&&![placement,'Sector inferred'].includes(note)?`<span class="note">${esc(note)}</span>`:''}<span title="The location is recorded. The coordinates are an interpretation.">${placement}</span></div>
      <p>${esc(p.text)}</p>
      ${p.id==='espada'?'<p class="seat-hint">Choose a numbered seat to visit an Espada’s quarters or battlefield. The seating order is inferred.</p>':''}
      ${p.id==='council'?'<p class="seat-hint">Choose a banner to visit its barracks. The order of the banners is inferred.</p>':''}
      ${scene(p)}
      ${p.enter?`<button class="directory" data-layer="${p.enter}">${({hueco:'Return to the desert',study:'Descend to the chamber',court:'Enter the assembly hall',prison:'Explore prison levels',fortress:'Enter Silbern',replica:'See the four pillars',training:'Descend beneath the hill',inner:'Enter the inner world'})[p.enter]||'Enter '+esc(layerName(p.enter))}${icon('next',17)}</button>`:''}
      ${p.passage?'<div class="linked-gate">'+passageButton(exits(id,layer,p).find(r=>otherEnd(r,id)===p.passage),id)+'</div>':''}
      ${p.streetAvailable&&!p.street?`<button class="directory" data-street="${p.id}">Visit ${esc(p.name)} ${icon('next',17)}</button>`:''}
      ${p.code&&!p.street?districtPicker(p):''}
      ${siblings.length?`<div class="related">${siblings.map(q=>`<button data-place="${q.id}">${esc(q.name)} ${icon('next',15)}</button>`).join('')}</div>`:''}
      <div class="source">${wiki(p.wiki)}<button class="link-copy" data-copy>Copy link</button></div>`
  }
  if(view.mix){
    const pair=comparisons[id]
    return `<div class="kicker"><span class="numeral">${r.n}</span> <span class="line"></span><span lang="ja">${esc(pair.jp)}</span></div>
      <h1>${esc(pair.name)}</h1>
      <div class="def"><span>${esc(pair.title)}</span><span class="note">Visual comparison</span></div>
      <p>${esc(pair.text)}</p>
      <p class="compare-copy">Orbit the map or drag the red line. Choose either end of the time control to explore that era. The boundary is illustrative.</p>
      <div class="source">${wiki(pair.wiki)}<button class="link-copy" data-copy>Copy link</button></div>
      <section class="ways"><h2>Passages</h2>${exits(id,layer).map(p=>passageButton(p,id)).join('')}</section>`
  }
  const heading=layer===id?r.name:label
  const article=cut?.wiki||chapters[layer]?.wiki||r.wiki
  return `
    ${cut?`<button data-place="${cut.anchor}" class="back">${icon('back',16)} ${esc(byId[cut.anchor].name)}</button>`:''}
    <div class="kicker"><span class="numeral">${r.n}</span> <span class="line"></span><span lang="ja">${cut?.jp||r.jp}</span></div>
    <h1>${split(esc(heading))}</h1>
    <div class="def"><span>${esc(layer==='replica'?'Wartime replica · Layout inferred':layer==='inner'?'Inner landscape · Symbolic view':cut?'Interior cutaway · Layout inferred':layer===id?r.title:r.name)}</span>${anime?`<span class="note">${anime}</span>`:''}</div>
    <p>${esc(cut?.text||chapters[layer]?.text||r.text)}</p>
    ${layer==='rukon'?districtPicker():''}
    <div class="source">${directory(layer,id)}${wiki(article)}</div>
    <section class="ways"><h2>Passages</h2>
    ${exits(id,layer).map(p=>passageButton(p,id)).join('')}</section>`
}
export function renderTime({id,layer,place,mix}){
  if(!comparisons[id]||id==='human'&&!['human','replica'].includes(layer))return ''
  const {name,early,late,after}=comparisons[id]
  const n=mix||Number(layer===after)*100
  const active=!place&&[id,after].includes(layer)
  const slider=active?`<label class="measure" style="--mix:${n}%">
    <input type="range" id="compare" min="0" max="100" step="1" value="${n}" aria-label="Compare ${esc(name)} over time" aria-valuetext="${n}% toward ${esc(late)}" title="Drag to compare the two maps">
    <i aria-hidden="true"></i></label>`:''
  return `<div class="epoch"><span>${icon('wipe',18)} ${esc(name)}</span>
    <button data-layer="${id}" aria-pressed="${n===0}">${esc(early)}</button>${slider}
    <button data-layer="${after}" aria-pressed="${n===100}">${esc(late)}</button></div>`
}
export function reflectTime(el,n){
  const input=el.querySelector('#compare')
  if(!input)return
  const [start,end]=el.querySelectorAll('button')
  input.value=String(n)
  input.parentElement.style.setProperty('--mix',n+'%')
  input.setAttribute('aria-valuetext',n+'% toward '+end.textContent)
  start.setAttribute('aria-pressed',String(n===0))
  end.setAttribute('aria-pressed',String(n===100))
}
export function renderLayers({id,layer}){
  const r=world[id]
  if(!r||r.layers.length===1)return ''
  return r.layers.map(([k,n])=>`<button data-layer="${k}" aria-pressed="${k===(layer==='invasion'?'soul':cutaways[layer]?.parent||layer)}">${esc(n)}</button>`).join('')
}
export function makePins({id,layer,place,mix},el){
  el.replaceChildren()
  if(!id||mix)return []
  const choices=place?.id==='espada'?seats:place?.doors
  if(choices)return choices.map(s=>{
    const btn=document.createElement('button')
    btn.dataset.place=s.id
    btn.className='pin seat'+(!s.rank?' door':'')+(s.squad?' standard':'')
    btn.setAttribute('aria-label',!s.no&&!s.rank?'Open '+s.name:s.no?'Privaron '+s.no+' · '+s.name:'Espada '+s.rank+' · '+s.name+' · '+byId[s.id].name)
    btn.innerHTML='<span class="chair-no">'+(s.squad||s.rank||icon('enter',15))+'</span><span class="pin-title">'+esc(s.name)+'</span>'
    if(s.squad){
      const cloth=document.createElement('span')
      cloth.className='cloth'
      cloth.setAttribute('aria-hidden','true')
      btn.prepend(cloth)
    }
    el.append(btn)
    return {btn,p:{...s,main:1},selected:false,width:0}
  })
  if(place?.camera&&!place?.passage&&!place?.enter&&!place?.inside)return []
  const list=place?.study?[place]:place?.plate?[...(place.local?[place]:[]),...inPlate(place)].map(p=>({...p,parent:null,short:p.onCompound||p.short,xyz:p.compoundPoint||p.local||[0,4.6,-2.05],main:true})):place?.estate?layers.royal.filter(p=>p.estate===place.estate):[...layers[layer]]
  if(place&&!place.plate&&!list.some(p=>p.id===place.id))list.unshift(place)
  list.sort((p,q)=>Number(q.id===place?.id)-Number(p.id===place?.id)||Number(!!q.main)-Number(!!p.main))
  return list.map(p=>{
    const selected=p.id===place?.id
    const btn=document.createElement('button')
    btn.className='pin'+(selected?' selected':'')
    const portal=selected&&(p.enter||p.inside||p.passage||p.streetAvailable&&!p.street)
    if(portal){
      let name
      if(p.passage){
        const door=exits(id,layer,p).find(q=>otherEnd(q,id)===p.passage)
        btn.dataset.go=p.passage
        if(door.into)btn.dataset.into=door.into
        const end=door.into&&door.into!==p.passage?layerName(door.into):world[p.passage].name
        name='To '+end
        btn.setAttribute('aria-label',name+' via '+door.name)
      }else if(p.inside){
        btn.dataset.place=p.inside
        name='Enter '+byId[p.inside].name
      }else if(p.enter){
        btn.dataset.layer=p.enter
        name='Enter '+layerName(p.enter)
      }else{
        btn.dataset.street=p.id
        name='Visit '+p.name
      }
      if(!p.passage)btn.setAttribute('aria-label',name)
      btn.classList.add('portal')
      btn.innerHTML=`<span class="pin-spot">${icon(p.passage?'next':'enter')}</span><span class="pin-title">${esc(name)}</span>`
      p={...p,xyz:p.portal||p.local||p.xyz}
    }else{
      btn.dataset.place=p.id
      btn.setAttribute('aria-label',p.name)
      if(selected)btn.setAttribute('aria-current','location')
      const title=esc(p.short??p.name)
      btn.innerHTML=`<span class="pin-spot"></span><span class="pin-title">${title}${p.enter||p.inside||p.streetAvailable?icon('enter',14):p.passage?icon('next',14):''}${clips[p.id]?'<i class="play-tip"></i>':''}</span>`
    }
    el.append(btn)
    return {btn,p,selected,width:0}
  })
}
export function arrangePins(list,renderer){
  const {w,h,startX,revision}=renderer
  const mobile=renderer.mobile,close=renderer.zoom>1.248&&!mobile
  const area=mobile?renderer.mapBottom-10:close?h*.855:h*.864
  const left=close?startX+w*.032:startX,top=close?h*.136:0
  const s=Math.min(2,Math.max(.89,Math.min(w/1600,h/910)))
  const font=Math.max(11,Math.min(23,w*.0083))
  const placed=[],dots=[]
  // A compound has only a few doors. Reserve all of those small targets
  // before an earlier, longer caption gets to choose a side.
  const reserved=renderer.view.place?.plate&&!renderer.view.place?.study
    ?list.map(({p})=>renderer.project(p.xyz)):[]
  let total=0
  // Read all text widths in one layout pass. Rotating never needs measurement.
  if(list.length&&list[0].rev!==revision){
    for(const {btn} of list)btn.hidden=false
    for(const marker of list){
      marker.width=marker.btn.lastElementChild.offsetWidth+Math.max(9,font*.72)
      marker.rev=revision
    }
  }
  for(const marker of list){
    const {p,btn,selected}=marker
    if(!selected&&(p.parent&&renderer.zoom<1.42||mobile&&!p.main&&renderer.zoom<1.32)){
      if(!btn.hidden)btn.hidden=true
      continue
    }
    const {x,y}=renderer.project(p.xyz)
    const clipped=x<(mobile?14:left-6)||x>w-19||y<(mobile?renderer.mapTop+2:Math.max(96*s,top))||y>area
    if(clipped){if(!btn.hidden)btn.hidden=true;continue}
    const width=marker.width
    const dotCovered=dots.some(d=>Math.hypot(d.x-x,d.y-y)<(p.no||p.rank&&renderer.view.place?.id==='espada'?23:15)*s) || placed.some(r=>x>=r.l-8&&x<=r.r+8&&y>=r.t-6&&y<=r.b+8)
    if(btn.hidden!==dotCovered)btn.hidden=dotCovered
    if(dotCovered)continue
    btn.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`
    if(p.squad&&p.top){
      // Match the screen-space axes of the painted standard. Moving a
      // fixed target with its cloth avoids resizing 13 boxes on every tick.
      const [a,b,c]=p.xyz
      const peak=renderer.project([a,p.top,c])
      const edge=renderer.project([a+Math.cos(p.angle)*p.breadth,b,c+Math.sin(p.angle)*p.breadth])
      const height=Math.max(1,y-Math.max(peak.y,mobile?renderer.mapTop:68*s))
      // Stay inside the sewn borders. At an angle one banner's trim
      // can project in front of the next banner's lettering.
      const width=Math.max(10,Math.abs(edge.x-x)*.826)
      const slope=(edge.y-y)*(edge.x<x?-1:1)*.826
      btn.firstElementChild.style.transform=`matrix(${width/60},${slope/60},0,${height/200},0,0)`
    }
    dots.push({x,y})
    const canLabel=selected||(!renderer.view.place||renderer.view.place.plate&&!renderer.view.place.local)&&p.main&&total<(mobile?4:13)
    let side=''
    const bias=y<h*.495?1:-1
    const choices=[['up',-.5*width,-4.03*font],['down',-.5*width,1.24*font]]
    if(bias<0)choices.reverse()
    const horiz=[['right',1.27*font,-1.29*font],['left',-width-1.3*font,-1.29*font]]
    if(x<(w+startX)/2)horiz.reverse()
    if(canLabel)for(const [dir,offX,offY] of [...choices,...horiz]){
      const l=x+offX,t=y+offY,r=l+width,b=t+font*2.71
      if(l<(mobile?4:left-9)||r>w-7||t<(mobile?renderer.mapTop-5:Math.max(89*s,top))||b>area+(mobile?5:15)) continue
      if(reserved.some(v=>v.x>l-13&&v.x<r+13&&v.y>t-13&&v.y<b+13&&Math.hypot(v.x-x,v.y-y)>.25))continue
      if(placed.some(u=>l<u.r+4&&r>u.l-4&&t<u.b+4&&b>u.t-4))continue
      if(dots.some(d=>d.x>=l-7&&d.x<=r+7&&d.y>=t-6&&d.y<=b+6))continue
      placed.push({l,t,r,b})
      side=dir;total++;break
    }
    const dir=(p.squad&&y<area-63?'down':'')||side||(x>w-width*.55?'left':x<startX+width*.55?'right':y<150*s?'down':'up')
    if(btn.dataset.side!==dir)btn.dataset.side=dir
    btn.classList.toggle('with-title',!!side)
  }
}
export const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'\-]/g,'').replace(/\s+/g,' ').trim()
export const catalog=locations.map(p=>{
  const name=normalize(p.name),alias=normalize(p.alias||'')
  const search=normalize([name,p.code,alias,p.jp,layerName(p.layer),world[host(p.layer)].name,p.note,p.code?'Rukongai':'',p.enter?layerName(p.enter):''].filter(Boolean).join(' '))
  const story=normalize(p.text+' '+(clips[p.id]?.[1]||''))
  return {...p,key:name,aka:alias,search,story}
})
const result=(p,i)=>`<button class="result" data-place="${p.id}"><span class="result-n">${String(i+1).padStart(2,'0')}</span><span class="result-name">${esc(p.name)}<small>${p.code?esc(p.code)+' · ':''}${esc(world[host(p.layer)].name)} / ${esc(layerName(p.layer))}${/(Anime|Film)/.test(p.note)?' · '+esc(p.note):''}</small></span>${clips[p.id]?'<i class="play-tip"></i>':''}${icon('next',17)}</button>`
const score=(p,q)=>{
  const name=p.key,alias=p.aka
  if(name===q||p.jp===q)return 0
  if(name.startsWith(q+' ')||alias===q)return 1
  if(name.startsWith(q))return 2
  if(name.includes(q))return 3
  if((' '+alias+' ').includes(' '+q+' '))return 4
  if(alias.includes(q))return 5
  if(p.search.includes(q))return 6
  if(q.split(' ').every(v=>p.search.includes(v)))return 7
  if((' '+p.story+' ').includes(' '+q+' '))return 8
  if(p.story.includes(q))return 9
  return 10
}
const ordinals='zero one two three four five six seven eight nine ten eleven twelve thirteen'.split(' ')
function searchKey(query){
  let q=normalize(query).replace(/^(\d+)(?:st|nd|rd|th)?\s*(?:squad|division)\b/,'squad $1')
    .replace(/^(?:division|squad|espada)\s*(?:no\.?\s*|#\s*)?0?(\d{1,2})\b/,(m,n)=>(m.startsWith('espada')?'espada ':'squad ')+Number(n))
    .replace(/^gotei\s*13$/,'gotei 13')
  const n=/^(squad|division|espada) ([a-z]+)(.*)$/.exec(q)
  if(n&&ordinals.includes(n[2]))q=(n[1]==='espada'?'espada ':'squad ')+ordinals.indexOf(n[2])+n[3]
  return q
}
const exactSection={
  'gotei 13':'squads',gotei:'squads','thirteen court guard squads':'squads',
  '13 court guard squads':'squads','squad barracks':'squads','barracks':'squads',
  'second invasion':'invasion','wandenreich invasion':'invasion','quincy invasion':'invasion',
  'rukongai districts':'rukon','320 districts':'rukon','districts':'rukon',
  'hell verse':'inferno','hellverse':'inferno','fake karakura town':'replica',
  'under the shop':'study','under the hill':'training','inside silbern':'fortress'
}
export function results(query='',limit='',layer=''){
  const q=searchKey(query)
  let found=catalog.filter(p=>(!limit||host(p.layer)===limit)&&(!layer||p.layer===layer))
  const district=/^(?:rukongai |district )?(north|east|south|west|[nesw])\s*(?:rukongai\s*)?(?:district\s*)?#?0?([1-9][0-9]?)(?: rukongai)?$/.exec(q)
  if(district&&(!limit||limit==='soul')&&(!layer||layer==='rukon')){
    const p=byId['district-'+district[1][0]+Number(district[2])]
    return p?result(p,0):'<p class="no-results">Districts run from 1 to 80.</p>'
  }
  const terms=q.split(' ')
  const rank=/^(?:espada|squad) (\d{1,2})$/.test(q)
  if(q)found=found.filter(p=>terms.every(word=>{
    const content=p.search+' '+(word.length>2?p.story:'')
    return rank&&/^\d+$/.test(word)?(' '+content+' ').includes(' '+word+' '):content.includes(word)
  })).sort((a,b)=>score(a,q)-score(b,q))
  const worlds=!layer?realms.filter(r=>(!limit||r.id===limit)&&(!q||normalize(r.name+' '+r.jp).includes(q)||r.alias?.some(a=>normalize(a)===q))):[]
  const k=Object.hasOwn(exactSection,q)&&exactSection[q]
  const section=k&&!layer&&(!limit||host(k)===limit)?`<button class="result realm" data-layer="${k}"><span class="result-n">${icon('enter',18)}</span><span class="result-name">${esc(layerName(k))}<small>${esc(world[host(k)].name)} / Open map</small></span>${icon('next',17)}</button>`:''
  const top=worlds.map(r=>`<button class="result realm" data-go="${r.id}"><span class="result-n">${world[r.id].n}</span><span class="result-name">${esc(r.name)} <span lang="ja">${r.jp}</span></span>${icon('next',17)}</button>`).join('')
  return top+section+found.map(result).join('')||'<p class="no-results">No matching places. Try a realm, a character or a district like “North 80”.</p>'
}
