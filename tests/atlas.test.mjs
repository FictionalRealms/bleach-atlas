import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {districtAt,sector} from '../public/app/districts.js'
import {decode,token,compare,journeyBetween} from '../public/app/state.js'
import {host,layerName,results,renderFolio,renderLayers,renderTime} from '../public/app/places.js'
import {world,realms,route,otherEnd,cutaways,chapters,comparisons,passages,wikiURL,secondaryWiki,exits} from '../public/data/worlds.js'
import {passagePanel} from '../public/app/passages.js'
import {locations,streetViews,seats,standards,inPlate,byId,layers,districtList,directions,districtPos} from '../public/data/locations.js'
import {clips} from '../public/data/clips.js'
import {createModel} from '../public/art/build.js'
import {serve} from '../start.mjs'
const pages=Object.values(byId)
const qa=async name=>JSON.parse(await readFile(new URL('../qa/'+name+'.json',import.meta.url),'utf8'))

test('All authored entries are unique and the links between them are valid',()=>{
  assert.equal(locations.length,new Set(locations.map(p=>p.id)).size)
  assert.equal(layers.squads.length,13)
  for(const [i,p] of layers.squads.entries())assert.equal(p.number,i+1)
  for(const p of pages){
    assert.match(p.id,/^[a-z0-9-]+$/)
    assert.ok(p.name&&p.wiki&&p.text.length>48,p.id)
    assert.ok(p.xyz.length===3&&p.xyz.every(Number.isFinite),p.id)
    assert.ok(world[host(p.layer)]&&layerName(p.layer),p.layer)
    if(p.links)for(const id of p.links)assert.ok(id!==p.id&&byId[id],p.id+' → '+id)
    if(p.parent)assert.equal(byId[p.parent]?.layer,p.layer,p.id)
    if(p.enter)assert.ok(layers[p.enter]&&host(p.enter)===host(p.layer),p.id)
  }
  for(const [layer,c] of Object.entries(cutaways)) assert.equal(byId[c.anchor]?.enter===layer||layer==='inner'&&byId.inner.enter===layer,true,layer)
})

test('Every article and layer can render and be opened from its URL',()=>{
  const check=v=>{
    assert.deepEqual(decode(token(v)),v)
    const html=renderFolio(v)+renderLayers(v)+renderTime(v)
    assert.doesNotMatch(html,/undefined|\[object Object\]|NaN/)
    for(const m of html.matchAll(/data-(place|go|layer)="([^"]+)"/g)){
      const [,k,d]=m
      const dict={place:byId,go:world,layer:layers}[k]
      assert.ok(Object.hasOwn(dict,d),[k,d].join(' '))
    }
    if(v.id)assert.ok(html.includes('https://bleach.fandom.com/wiki/'))
  }
  check({id:null,layer:null,place:null})
  for(const layer of Object.keys(layers))check({id:host(layer),layer,place:null})
  for(const place of [...pages,...Object.values(streetViews)])check({id:host(place.layer),layer:place.layer,place})
  assert.equal(decode('#/soul/noches').id,null)
  assert.equal(decode('#/human/human/hill').place,null)
  assert.equal(decode('#/constructor').id,null)
  assert.equal(decode('#/soul/squads/squad-12').place.id,'squad-12')
})

test('Every chapter and time comparison draws its text and source from the editable records',()=>{
  const keys=[...Object.keys(world),...Object.keys(cutaways),...Object.keys(chapters)]
  assert.deepEqual(keys.sort(),Object.keys(layers).sort())
  for(const layer of keys){
    const source=world[layer]||cutaways[layer]||chapters[layer]
    const html=renderFolio({id:host(layer),layer,place:null})
    assert.ok(source.text?.length>48&&html.includes(wikiURL(source.wiki)),layer)
  }
  for(const [id,pair] of Object.entries(comparisons)){
    assert.equal(host(pair.after),id)
    assert.equal(compare(id,100).layer,pair.after)
    const view=compare(id,50)
    assert.ok(renderFolio(view).includes(wikiURL(pair.wiki)))
    assert.ok(renderTime(view).includes('data-layer="'+pair.after+'"'))
  }
})

test('Crossings join every pair of realms, including the two ends of the Dangai',()=>{
  assert.equal(realms.length,7)
  for(const r of realms)for(const to of realms){
    let id=r.id
    const seen=new Set([id])
    for(const step of route(id,to.id)){
      assert.ok([step.a,step.b].includes(id))
      assert.equal(step.dest,otherEnd(step,id))
      id=step.dest
      assert.equal(seen.has(id),false,'Loop in '+id)
      seen.add(id)
    }
    assert.equal(id,to.id)
  }
  assert.deepEqual(route('human','soul').map(p=>p.dest),['dangai','soul'])
  assert.equal(route('soul','hueco')[0].name,'Garganta')
  assert.equal(route('human','hell')[0].kind,'hell')
  assert.equal(route('shadow','royal').length,2)
})

test('All 320 districts have independent map sectors, URL states and direction searches',()=>{
  assert.equal(Object.keys(streetViews).length,9)
  assert.equal(districtList.length,320)
  assert.equal(new Set(districtList.map(p=>p.id)).size,320)
  assert.equal(districtList.filter(p=>p.main).length,9)
  for(const [dir,name] of Object.entries(directions)){
    for(let n=1;n<=80;n++){
      const [x,,z]=districtPos(dir,n)
      const p=districtAt(x,z)
      assert.equal(p.id,'district-'+dir.toLowerCase()+n)
      assert.ok(sector(dir,n).endsWith('Z'))
      for(const q of [dir+n,name+' '+String(n).padStart(2,'0'),name+' district '+n]){
        assert.ok(results(q).includes('data-place="'+p.id+'"'),q)
      }
    }
  }
  assert.match(results('South 81'),/1 to 80/)
  assert.equal(districtAt(0,0),null)
  assert.equal(districtAt(11,0),null)
})

test('Search handles macrons, apostrophes, aliases, section filters and numbering',()=>{
  for(const [q,id] of [
    ['Sokyoku','hill'],['SeNZaIKYu','tower'],['Sōkyoku','hill'],['East 76','district-e76'],
    ["Shin'o Academy",'academy'],['Urahara Shop','shop'],['空座町','karakura'],['Central 46','46'],
    ['Espada 4','cuatro'],['espada #10','yammy'],['Squad 02','squad-2'],['Vestibule Road','approach'],
    ['Hooden','hooden'],['Ukitake','squad-13'],['Kenpachi','squad-11'],['Gin Ichimaru','squad-3'],
    ['影の領域','shadow'],['no breatheszz',null]
  ]){
    const html=results(q)
    if(id)assert.ok(html.includes('="'+id+'"'),q)
    else assert.match(html,/No matching/)
  }
  for(const [q,id] of [
    ['Cleaner','cleaner'],['1st Division','squad-1'],['Zero Division','royal'],['Squad Zero','royal'],
    ['Squad Zero cities','royal'],['Mayuri lab','srdi'],['Yhwach','keep'],['shadow realm','shadow'],
    ['gotei 13','squads'],['kitchen','gatonden'],['District N80','district-n80'],
    ['Squad 12 barracks','squad-12'],['Espada 1','starrk'],['squad 1','squad-1']
  ])assert.equal(results(q).match(/data-(?:place|go|layer)="([^"]+)"/)?.[1],id,q)
  assert.ok(!results('squad 1').includes('squad-10'))
  assert.ok(!results('Espada 1').includes('yammy'))
  assert.ok(!results('squad 2','hell').includes('squad-2'))
  assert.equal((results('','','squads').match(/<button/g)||[]).length,13)
})

test('City comparisons survive deep links and endpoints remain normal sections',()=>{
  for(const [id,layer] of [['human','replica'],['soul','invasion']]){
    assert.equal(token(compare(id,0)),'#/'+id)
    assert.equal(token(compare(id,100)),'#/'+id+'/'+layer)
    for(let i=1;i<100;i++){
      const v=compare(id,i)
      assert.deepEqual(decode(token(v)),v)
      assert.ok(renderFolio(v).includes('Visual comparison'))
      assert.ok(renderTime(v).includes('value="'+i+'"'))
    }
  }
  for(const bad of ['#/soul/compare/-1','#/hell/compare/20','#/soul/compare/x'])assert.equal(decode(bad).id,null)
})
test('Each live passage on a model has an unambiguous destination',()=>{
  for(const p of locations.filter(p=>p.passage)){
    const id=host(p.layer)
    const route=exits(id,p.layer,p).filter(r=>otherEnd(r,id)===p.passage)
    assert.equal(route.length,1,p.id)
    assert.ok(renderFolio({id,layer:p.layer,place:p}).includes('data-go="'+p.passage+'"'))
    if(route[0].into)assert.equal(host(route[0].into),p.passage)
    if(p.portal)assert.ok(p.portal.length===3&&p.portal.every(Number.isFinite))
  }
})
test('Wiki targets and exact section names are covered in the latest live audit',async()=>{
  const {results:checked}=await qa('wiki')
  for(const k of new Set([...secondaryWiki,...pages.map(v=>v.wiki),...realms.map(v=>v.wiki),...passages.map(p=>p.wiki)])){
    assert.ok(checked[k]?.ok&&checked[k].revision,k+' needs npm run check:wiki')
    assert.equal(checked[k].url,wikiURL(k))
  }
})

test('Scene keys, URLs, cues and playback through the end agree in both browsers',async()=>{
  const {report}=await qa('players')
  const {report:webkit}=await qa('players-webkit')
  assert.equal(webkit.length,Object.keys(clips).length)
  const {records}=await qa('regions')
  assert.equal(report.length,Object.keys(clips).length)
  for(const [key,[id,caption,creator,start=0,end]] of Object.entries(clips)){
    const p=byId[key]
    assert.ok(p&&caption&&creator&&Number.isInteger(start)&&start>=0&&end>start&&Number.isInteger(end))
    assert.match(id,/^[a-zA-Z0-9_-]{11}$/)
    const row=report.find(r=>r.key===key&&r.id===id)
    assert.equal(row?.hash,token({id:host(p.layer),layer:p.layer,place:p}))
    const meta=records.find(r=>r.id===id)
    assert.ok(meta?.public&&meta.embed&&meta.regionUS&&meta.creator===row?.author,id+' needs a US availability check')
    for(const check of [row,webkit.find(r=>r.key===key&&r.id===id)]){
      assert.equal(check.hash,row.hash)
      assert.equal(check.author,row.author)
      assert.equal(check.end,end)
      assert.ok(check.completed&&check.samples>=5&&check.time>=end-.85&&(check.endScreen||check.observedEnd>=end-.35),key+' must reach the end of the excerpt')
      assert.ok(check.visible&&check.closed,'player in view and can be closed')
      assert.ok(check.ok&&check.start===start&&check.frames>5&&!check.paused&&!check.ad&&check.time>start+.22,key+' needs npm run check:clips')
    }
  }
})

test('The seven reliefs, local spaces and all close views produce finite, batched geometry',()=>{
  const studies=new Set(locations.filter(v=>v.plate).map(v=>'plate:'+v.plate))
  for(const {estate,study} of [...locations,...Object.values(streetViews)]){if(estate)studies.add('estate:'+estate);if(study)studies.add(study)}
  const scenes=[...realms.map(v=>[v.id,false]),...[...Object.keys(layers),...studies].map(k=>[k,true])]
  for(const [layer,detail] of scenes){
    const m=createModel(layer,detail)
    assert.ok(m.children.length>=2&&m.children.length<=4,layer)
    for(const mesh of m.children){
      const coords=mesh.geometry.attributes.position.array
      for(let j=0;j<coords.length;j++)if(!Number.isFinite(coords[j]))assert.fail(layer+' invalid coordinate '+j)
      assert.ok(coords.length>30,layer)
      assert.equal(coords.length%(mesh.isLineSegments?6:9),0)
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
    m.userData.uniforms.heights.value.dispose()
  }
})

test('The one-command server binds to loopback and serves only the public map',async t=>{
  const {app,url}=await serve(0)
  t.after(()=>app.close())
  assert.equal(app.address().address,'127.0.0.1')
  const res=await fetch(url+'/')
  assert.equal(res.status,200)
  assert.match(await res.text(),/Realm Atlas/)
  assert.match(res.headers.get('content-security-policy'),/frame-src https:\/\/www.youtube-nocookie.com/)
  for(const path of ['/atlas.css','/app/main.js','/data/locations.js','/vendor/three.module.min.js','/mark.svg']){
    assert.equal((await fetch(url+path,{method:'HEAD'})).status,200)
  }
  for(const path of ['/qa/wiki.json','/start.mjs','/package.json','/%2e%2e%2fpackage.json','/missing']){
    assert.equal((await fetch(url+path)).status,404)
  }
  const second=await serve(app.address().port)
  t.after(()=>second.app.close())
  assert.notEqual(second.url,url)
})
test('All ten chairs and three Privaron doors lead to their own studies and back',()=>{
  assert.equal(seats.length,10)
  assert.equal(byId.tres.doors.length,3)
  const first=q=>results(q).match(/data-place="([^"]+)"/)?.[1]
  for(const [i,s] of seats.entries()){
    const p=byId[s.id]
    assert.equal(p.rank,i+1)
    assert.equal(first('espada '+(i+1)),p.id)
    assert.ok(p.links.includes('espada'))
    assert.ok(s.xyz.every(Number.isFinite))
    assert.ok(renderFolio(decode('#/hueco/noches/'+p.id)).includes('data-place="espada"'))
  }
  for(const [i,d] of byId.tres.doors.entries()){
    assert.equal(d.no,103+i*2)
    assert.equal(byId[d.id].parent,'tres')
    assert.equal(first('Privaron '+d.no),d.id)
    assert.ok(d.xyz.every(Number.isFinite))
  }
  assert.equal(first('Espada Zero'),'yammy')
  assert.equal(first('Espada 10'),'yammy')
  assert.equal(new Set(layers.noches.map(p=>p.study)).size,layers.noches.length)
  assert.ok(layers.noches.every(p=>p.local&&p.study&&p.camera))
})

test('Passage panels lead to real rooms, the surrounding void or a city comparison',()=>{
  for(const p of passages){
    const panel=passagePanel(p)
    const [,action,id]=panel.match(/data-(place|layer|overlap)="([^"]+)"/)
    assert.ok(!panel.includes('undefined')&&!panel.includes('NaN'))
    if(action==='place')assert.ok(byId[id])
    if(action==='layer')assert.ok(layers[id])
    if(action==='overlap')assert.equal(compare(id,50).mix,50)
  }
})

test('The source notes use only audited Bleach Wiki URLs',async()=>{
  const {results:checked}=await qa('wiki')
  const targets=new Set(Object.values(checked).filter(r=>r.ok).flatMap(r=>[r.url,r.resolved]).map(decodeURIComponent))
  const doc=await readFile(new URL('../SOURCES.md',import.meta.url),'utf8')
  const wikiLinks=doc.match(/https:\/\/bleach\.fandom\.com\/wiki\/[^)\s]+/g)
  assert.ok(wikiLinks.length>=20)
  for(const u of wikiLinks)assert.ok(targets.has(decodeURIComponent(u)),u+' is not in the audit')
})

test('A room has a way back, each marked door reaches its intended neighbor, and memory links are bidirectional',()=>{
  const inside=locations.filter(p=>p.inside)
  assert.ok(inside.length>=3)
  for(const p of locations){
    if(p.portal){
      assert.ok(p.enter||p.passage||p.inside,p.id+' missing door action')
      assert.ok(p.portal.every(Number.isFinite)&&p.portal.length===3)
    }
    if(p.inside){
      const child=byId[p.inside]
      assert.ok(child&&child.id!==p.id)
      assert.equal(host(p.layer),host(child.layer))
      assert.ok(p.portal&&renderFolio(decode('#/'+host(p.layer)+'/'+p.layer+'/'+p.id)).includes('data-place="'+child.id+'"'))
    }
    if(p.room){
      assert.ok(p.parent&&p.study&&p.camera)
      assert.ok(renderFolio(decode(token({id:host(p.layer),layer:p.layer,place:p}))).includes('data-place="'+p.parent+'" class="back"'))
    }
  }
  for(const p of [...layers.inner,...layers.forest,...layers.shadow.filter(q=>q.id!=='silbern')]){
    assert.ok(p.study&&p.camera&&p.local,p.id+' missing study')
  }
  for(const key of ['rain-city','flood','truth','blades']){
    const html=renderFolio(decode('#/human/inner/'+key))
    assert.ok(html.includes('Symbolic view'))
  }
  assert.ok(byId.time.links.includes('flood')&&byId.flood.links.includes('time'))
})


test('The two sides of the Garganta share a threshold, including related places and search',()=>{
  function trip(a,b){return journeyBetween(decode('#/'+a),decode('#/'+b)).map(p=>p.name)}
  for(const [a,b,passage] of [
    ['human/study/shop-rift','dangai/void/keikaigi','Garganta'],
    ['hueco/hueco/negal','dangai/void/railcar','Garganta'],
    ['royal/wahr','dangai/void','Valley of Screams'],
    ['royal/wahr','shadow/shadow/sun','Gate of the Sun'],
    ['dangai/dangai/time','human/inner/flood','Inner World'],
    ['royal/royal/forge','human/inner/truth','Inner World'],
    ['soul','dangai','Senkaimon']
  ]){
    assert.deepEqual(trip(a,b),[passage])
    assert.deepEqual(trip(b,a),[passage])
  }
  assert.deepEqual(trip('soul/invasion/replica-cannon','royal'),['Replica Cannon'])
  assert.deepEqual(trip('royal/royal/chokaimon','human/human/clinic'),['Chōkaimon'])
  assert.deepEqual(trip('hell','dangai/void'),['Gates of Hell','Garganta'])
  assert.deepEqual(trip('dangai/void','shadow'),['Garganta','Shadows'])
})

test('Every room on a building opens its own study and returns to that building',()=>{
  const rooms=locations.filter(p=>p.compoundPoint)
  assert.ok(rooms.length>=20)
  assert.equal(new Set(rooms.map(p=>p.study)).size,rooms.length)
  for(const p of rooms){
    const building=byId[p.compound]
    assert.ok(building&&building.plate===p.plate,p.id)
    assert.ok(inPlate(building).includes(p),p.id)
    assert.ok(p.compoundPoint.every(Number.isFinite)&&p.compoundPoint.length===3)
    assert.ok(p.local?.every(Number.isFinite)&&p.study&&p.camera,p.id)
    const page=renderFolio(decode(token({id:host(p.layer),layer:p.layer,place:p})))
    assert.ok(page.includes('data-place="'+building.id+'" class="back"'),p.id)
  }
})

test('The thirteen standards and the institute doors match their rooms',()=>{
  assert.equal(standards.length,13)
  assert.deepEqual(byId.council.doors,standards)
  for(const [i,s] of standards.entries()){
    assert.equal(s.squad,i+1)
    assert.equal(s.id,layers.squads[i].id)
    assert.equal(byId[s.id].plate,i+1)
    assert.ok(s.xyz.every(Number.isFinite)&&s.xyz[1]<s.top)
    assert.ok(s.breadth>1&&s.breadth<2&&Number.isFinite(s.angle))
  }
  assert.deepEqual(byId.srdi.doors.map(d=>d.id),['tools','waves','comms'])
  for(const d of byId.srdi.doors){
    assert.equal(byId[d.id].parent,'srdi')
    assert.ok(byId[d.id].room)
    assert.ok(d.xyz.every(Number.isFinite))
  }
  assert.ok(byId.cannon.links.includes('replica-cannon'))
  assert.ok(byId['lab-safe'].links.includes('replica-cannon'))
})
