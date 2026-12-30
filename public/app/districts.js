import {districtList,byId,directions} from '../data/locations.js'
const {PI,sin,cos}=Math
const ids=Object.keys(directions)
const half=PI/40,level=.66
const point=(a,r)=>[r*sin(a),-r*cos(a)].join(' ')
// Coordinates are (east, south) in the plane of the raised overlay.
export function sector(d,n){
  const a=ids.indexOf(d)*PI*.5+((n-1)%10-4.5)*2*half
  const r=6.61+Math.floor((n-1)/10)*.48,u=r+.48
  return `M${point(a-half,r)}A${r} ${r} 0 0 1 ${point(a+half,r)}L${point(a+half,u)}A${u} ${u} 0 0 0 ${point(a-half,u)}Z`
}
export function districtAt(x,z){
  const nr=Math.floor((Math.hypot(x,z)-6.61)/.48)
  if(nr<0||nr>7)return null
  const sector=Math.floor(((Math.atan2(x,-z)+PI*2.25)%(PI*2))/(PI/20))
  return byId['district-'+ids[Math.floor(sector/10)].toLowerCase()+(nr*10+sector%10+1)]
}
export class DistrictOverlay{
  constructor(){
    this.el=document.getElementById('sectors')
    this.el.innerHTML=`<svg width="100%" height="100%"><g id="plane"><path class="rings" fill-rule="evenodd" d="M-10.45 0a10.45 10.45 0 1 0 20.9 0 10.45 10.45 0 1 0 -20.9 0 M-6.61 0a6.61 6.61 0 1 0 13.22 0 6.61 6.61 0 1 0 -13.22 0"></path>
      ${Array.from({length:9},(_,i)=>`<circle cx="0" cy="0" r="${6.61+i*.48}" class="boundary"></circle>`).join('')}
      ${Array.from({length:40},(_,i)=>`<path d="M${point((i-5)*2*half,6.61)}L${point((i-5)*2*half,10.45)}" class="boundary ${i%10===0?'cardinal':''}"></path>`).join('')}
      <path d="${districtList.filter(p=>p.main).map(p=>sector(p.dir,p.number)).join('')}" class="named"></path>
      <path id="sector-selected"></path><path id="sector-over"></path></g></svg>`
    this.plane=document.getElementById('plane')
    this.active=document.getElementById('sector-selected')
    this.highlight=document.getElementById('sector-over')
    this.tip=document.createElement('div')
    this.tip.className='sector-pop'
    this.tip.hidden=true
    this.el.append(this.tip)
    this.compass=ids.map(d=>{
      const div=document.createElement('span');div.className='direction-mark'
      div.textContent=d
      this.el.append(div);return div
    })
  }
  project(r){
    if(r.view.layer!=='rukon'||r.view.place?.plate||r.view.place?.camera){
      if(!this.el.hidden){this.el.hidden=true;this.clear()}
      return
    }
    if(this.el.hidden)this.el.hidden=false
    const e=r.focus.matrixWorld.elements
    const x=r.w*.5+e[12]+e[4]*level, y=r.h*.5-e[13]-e[5]*level
    const a=e[0],b=-e[1],c=e[8],d=-e[9]
    this.m={x,y,a,b,c,d}
    this.plane.setAttribute('transform',`matrix(${a} ${b} ${c} ${d} ${x} ${y})`)
    const current=r.view.place
    if(this.last!==current){
      this.active.setAttribute('d',current?.code?sector(current.dir,current.number):'')
      this.last=current
    }
    this.compass.forEach((el,i)=>{
      const t=i*PI/2,dx=sin(t)*11.3,dz=-cos(t)*11.3
      const px=x+dx*a+dz*c,py=y+dx*b+dz*d
      el.hidden=px<r.startX||px>r.w-20||py<(r.mobile?r.mapTop:r.h*.11)||py>(r.mobile?r.mapBottom-7:r.h*.887)
      el.style.left=px+'px';el.style.top=py+'px'
    })
  }
  pick(px,py){
    if(!this.m||this.el.hidden)return null
    const {x,y,a,b,c,d}=this.m,q=a*d-b*c
    if(Math.abs(q)<.1)return null
    return districtAt(((px-x)*d-(py-y)*c)/q,((py-y)*a-(px-x)*b)/q)
  }
  hover(px,py){
    const p=this.pick(px,py)
    if(!p){this.clear();return null}
    this.highlight.setAttribute('d',sector(p.dir,p.number))
    this.tip.hidden=false
    this.tip.textContent=p.code+(p.main?'  /  '+p.name:'')
    this.tip.style.left=Math.min(px+15,innerWidth-this.tip.offsetWidth-8)+'px'
    this.tip.style.top=(py-42)+'px'
    return p
  }
  clear(){
    if(this.tip.hidden)return
    this.tip.hidden=true;this.highlight.setAttribute('d','')
  }
}
