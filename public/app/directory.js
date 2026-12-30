import {realms,world,cutaways} from '../data/worlds.js'
import {locations,layers,directions,districtList} from '../data/locations.js'
import {icon,escape as esc} from './icons.js'
import {results,host,layerName} from './places.js'

// The index works like a table of contents. A chapter name goes to the
// map. Each subheading opens the corresponding list without changing it.
const chapters=realms.map(r=>{
  const plates=r.layers.map(([k])=>k)
  if(r.id==='soul')plates.push('invasion')
  plates.push(...Object.keys(cutaways).filter(k=>host(k)===r.id))
  return {...world[r.id],plates}
})
function contents(){
  return chapters.map(r=>`<section class="chapter">
    <button class="chapter-main" data-go="${r.id}">
      <span class="chapter-no">${r.n}</span>
      <b>${esc(r.name)}</b><span lang="ja">${r.jp}</span>${icon('next')}
    </button>
    <div class="chapter-entries">${r.plates.map(layer=>
      `<button data-chapter="${layer}" aria-label="Browse ${esc(layerName(layer))}">${esc(layerName(layer))}<sup>${layer==='rukon'?320:layers[layer].length}</sup></button>`
    ).join('')}</div>
    </section>`).join('')
}

const filterOptions=()=>`<select id="filter" aria-label="Filter by realm">
    <option value="">All realms</option>
    ${realms.map(r=>`<option value="${r.id}">${esc(r.name)}</option>`).join('')}
  </select>`

function table(dir,here){
  return `<section class="district-table" aria-label="Choose a numbered district">
      <div class="quarters">${Object.entries(directions).map(([k,n])=>
        `<button data-dir="${k}" aria-pressed="${dir===k}">${n}</button>`
      ).join('')}</div>
      <div class="addresses">${districtList.filter(p=>p.dir===dir).map(p=>{
        const label=p.code+(p.main?' · '+p.name:'')
        return `<button data-place="${p.id}" title="${esc(label)}" aria-label="${esc(label)}" class="${p.main?'recorded':''}"${here===p.id?' aria-current="location"':''}>${String(p.number).padStart(2,'0')}</button>`
      }).join('')}</div>
      <p class="district-key">Red numbers mark named districts</p>
    </section>`
}
export function openDirectory(drawer,sheet,layer='',search=true,current){
  const indexMode=!search
  const heading=layer?layerName(layer):indexMode?'Location index':'Search'
  sheet(heading,`
    <div class="searchbox">${icon('search')}<input type="search" id="query" autocomplete="off" placeholder="Find a place, character or district" aria-label="Search atlas" spellcheck="false"></div>
    <div class="filterline">${filterOptions()}<span id="match-count" aria-live="polite"></span></div>
    <div id="results"></div>`,'directory-sheet')
  const $=id=>drawer.querySelector('#'+id)
  const list=$('results'),field=$('query'),filter=$('filter'),count=$('match-count')
  let dir=current?.dir||'N'
  const update=()=>{
    const v=filter.value,k=v.startsWith('@')?v.slice(1):'',input=field.value.trim()
    const index=indexMode&&!v&&!input
    $('sheet-name').textContent=k?layerName(k):indexMode?'Location index':'Search'
    field.placeholder=k==='rukon'?'Try “East 76” or “Zaraki”':innerWidth<500?'Place, character or district':'Find a place, character or district'
    if(index){
      list.innerHTML=contents()
      count.textContent=locations.length+' articles'
    }else{
      const html=results(input,k?'':v,k)
      list.innerHTML=html
      const n=list.querySelectorAll('button').length
      count.textContent=n+(n===1?' entry':' entries')
      if(k&&!input){
        const numbers=k==='rukon'
        if(numbers)count.textContent='320 districts'
        list.insertAdjacentHTML('afterbegin',`<div class="section-nav">
          <button data-toc>${icon('back',15)} Index</button>
          <button data-layer="${k}">Open map ${icon('next',15)}</button>
          </div>${numbers?table(dir,current?.id):''}`)
      }
    }
    list.scrollTop=0
  }
  function chapter(key){
    filter.querySelector('option[value^="@"]')?.remove()
    if(key){
      const opt=document.createElement('option')
      opt.value='@'+key;opt.textContent=layerName(key)
      filter.add(opt);filter.value=opt.value
    }else filter.value=''
    field.value=''
    update()
  }
  chapter(layer)
  list.onclick=e=>{
    const btn=e.target.closest('button')
    if(!btn)return
    if(btn.dataset.dir){
      dir=btn.dataset.dir
      list.querySelector('.district-table').outerHTML=table(dir,current?.id)
      list.querySelector('[data-dir="'+dir+'"]').focus({preventScroll:true})
    }
    if(btn.dataset.chapter||'toc' in btn.dataset){
      const key=btn.dataset.chapter
      chapter(key)
      list.querySelector(key?'[data-toc]':'.chapter-main')?.focus({preventScroll:true})
    }
  }
  field.oninput=update
  filter.onchange=update
  drawer.onkeydown=e=>{
    if(e.target===filter)return
    if(e.target.closest('.addresses')&&e.key.startsWith('Arrow')){
      e.preventDefault()
      const cells=[...list.querySelectorAll('.addresses button')]
      const step=({ArrowDown:10,ArrowUp:-10,ArrowLeft:-1,ArrowRight:1})[e.key]
      cells[cells.indexOf(e.target)+step]?.focus()
      return
    }
    const btns=[...list.querySelectorAll('button')]
    if(e.key==='Enter'&&e.target===field){
      e.preventDefault();list.querySelector('.result,.chapter-main')?.click();return
    }
    if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return
    e.preventDefault()
    const i=btns.indexOf(document.activeElement)+(e.key==='ArrowUp'?-1:1)
    if(i<0)field.focus()
    else btns[i]?.focus()
  }
  if(search)field.focus()
}
