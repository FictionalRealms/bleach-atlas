import * as T from '../vendor/three.module.min.js'
import {realms,world,passages} from '../data/worlds.js'
import {createModel} from '../art/build.js'
import {ModelQueue} from './models.js'
import {assemble,seedRandom} from '../art/ink.js'
import {icon} from './icons.js'
import {afterLayer} from './state.js'
import {DistrictOverlay} from './districts.js'

const get=id=>document.getElementById(id)
export const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x))
const blend=(a,b,t)=>a+(b-a)*t
const ease=t=>t*t*t*(10+t*(6*t-15))
const phase=(v,a,b)=>ease(clamp((v-a)/(b-a),0,1))
function reveal(g,n){
  g.visible=n>0
  g.userData.uniforms.reveal.value=n
}
const cameraSettings={
  // Center of ground plane, diameter, pitch, azimuth, label offsets; composition at 1600 x 940.
  human:[.159,.303,304,.465,-.46,0,.486],
  soul:[.509,.484,417,.462,.23,0,.445],
  royal:[.505,.165,211,.35,-.435,.996,-.096],
  hueco:[.829,.34,318,.32,.29,0,.421],
  dangai:[.272,.548,176,.23,-.51,-.06,.424],
  shadow:[.687,.779,285,.395,-.46,.94,.114],
  hell:[.162,.776,259,.37,.36,.805,.146]
}
const localCamera={
  // [tilt, spin, scale, y offset]
  fortress:[.638,-.161,.927,.079],inferno:[.275,.236,1.003,-.019],training:[.56,-.31,1.004,.032],replica:[.59,-.52,.965,.038],
  human:[.59,-.52,.965, .038],soul:[.59,.26,.976,.023],squads:[.94,.17,1.12,0],rukon:[1.265,0,.734,.014],
  royal:[.51,-.44,.934,.144],hueco:[.46,.33,1,.041],noches:[.76,.04,1,.04],forest:[.4,.3,.872,.078],
  dangai:[.39,-.683,1.07,.107],void:[.479,-.238,.913,.067],hell:[.41,.29,1,.105],shadow:[.47,-.47,.946,.038],
  inner:[.22,-.38,.945,.014],study:[.54,-.37,.98,.01],court:[.724,.24,.826,.091],prison:[.233,-.369,.956,.04],beyond:[.701,-.054,.989,.035],wahr:[.987,.529,.908,.003],invasion:[.59,.26,.976,.023]
}
// Close shots are hand-composed around the subject in view. The camera
// stays low enough for façades and high enough for courtyards.
const closeCameras={
  'shop-gate':[.279,.35,2.642],
  'shop-training':[.34,.084,1.16],hall:[.853,.112,1.492],benches:[.58,-.852,1.921],
  judges:[.46,.611,2.294],'court-stairs':[.566,.081,1.774],'prison-surface':[.483,.359,1.972],
  'first-level':[ .5,-.32,1.826],'second-level':[.482,.52,2.002],'third-level':[.487,-.35,2.057],
  'fourth-level':[.438,.57,2.021],'bottom-level':[.515,-.45,1.864],healing:[.671,.24,2.818],
  tenshintai:[.32,-.28,2.598],playground:[.397,.61,2.661],
  inner:[.279,-.381,4.682],
  fake:[.489,-.412,1.405],clinic:[.334,-.35,4.45],shop:[.317,.324,4.22],school:[.502,-.318,3.573],
  hospital:[.37,.25,2.7],
  seireitei:[.57,.4,1.37],kirinden:[.409,-.361,3.52],
  hooden:[.407,-.383,3.491],itanoma:[.443,-.482,3.133],gatonden:[.364,.338,3.485],
  shutara:[.397,.4,3.385],springs:[.578,-.149,4.14],forge:[.26,-.264,4.79],galaxy:[.314,-.342,4.252],
  irazu:[.548,.698,3.44],approach:[.2,-.28,1.72],gates:[.19,-.26,1.48],garganta:[.399,-.7,1.45],
  railcar:[.332,-.29,4.731],blanks:[.61,.381,3.489],valley:[.467,-.19,3.111],kuumon:[.139,-.282,1.85],
  keikaigi:[.287,-.651,2.57],descorrer:[.144,-.531,2.83],
  noches:[.286,.489,1.554],
  roof:[.5,.25,1.77],
  silbern:[.31,.31,1.63],won:[.58,.42,2.957],
  'branch-0':[.592,-.66,3.129],'branch-1':[.428,1.808,3.225],'branch-2':[.624,2.187,3.244],
  'branch-3':[.564,4.17,3.31],'branch-4':[.418,4.634,3.348],keep:[.349,.36,2.571],
  wahr:[1.11,.633,1.061],'throne-room':[ .273,-.302,3.345],jugram:[.347,.359,3.661],
  quarters:[.436,-.284,3.595],assembly:[.432,-.277,2.581],prison:[.328,.481,3.27],
  seed:[.286,-.28,3.474],'yhwach-room':[.305,.379,3.341],
  threshold:[.289,.403,2.071],boundary:[.281,2.854,1.991],cleaner:[.277,-.852,2.469],
  senkaimon:[.18,-.36,1.74]
}
const vector=new T.Vector3()
const near=(a,b)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))
// The court, barracks and district overlay are three views of one model.
function modelKey({place,layer}){
  if(place?.study)return place.study
  if(place?.plate)return 'plate:'+place.plate
  if(place?.estate)return 'estate:'+place.estate
  return layer==='squads'||layer==='rukon'?'soul':layer
}
function shotFor(view){
  if(view.place?.camera)return view.place.camera
  const n=view.place?.plate
  if(n){
    const yaw=([1,3,5,7,9,13,14,16].includes(n)?-.367:.36)
    return [n===13?.555:n===16?.344:[5,6,9,10].includes(n)?.311:.42, yaw,view.place.local&&n!==16?1.443:n===16?.942:1.008]
  }
  return closeCameras[view.place?.id]
}
const baseZoom=view=>view.place?(shotFor(view)?.[2]??(view.place.code?1.645:view.layer==='squads'?2.4:1.85)):1

function set(g,p){
  g.position.set(p.x,p.y,p.z||0)
  g.scale.setScalar(p.s)
  g.rotation.set(p.pitch,p.yaw,0,'XYZ')
}
function read(g){return {x:g.position.x,y:g.position.y,z:g.position.z,s:g.scale.x,pitch:g.rotation.x,yaw:g.rotation.y}}
function smooth(a,b,t){
  return Object.fromEntries(Object.keys(a).map(k=>[k,blend(a[k],b[k]??0,t)]))
}
function pxt(el,x,y){
  el.style.left=x.toFixed(2)+'px';el.style.top=y.toFixed(2)+'px'
}
function paper(){
  const c=get('paper'),ctx=c.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1)
  c.width=Math.round(innerWidth*dpr);c.height=Math.round(innerHeight*dpr)
  const t=document.createElement('canvas');t.width=t.height=300
  const g=t.getContext('2d'),im=g.createImageData(t.width,t.height),d=im.data
  const R=seedRandom(36)
  for(let i=0;i<d.length;i+=4){const u=R()>.5?244:32;d[i]=d[i+1]=d[i+2]=u;d[i+3]=R(0,10)}
  g.putImageData(im,0,0)
  ctx.fillStyle=ctx.createPattern(t,'repeat');ctx.fillRect(0,0,c.width,c.height)
}
export class Renderer {
  constructor(onSelect,onProject,onRoute,onDistrict){
    this.districts=new DistrictOverlay()
    this.onDistrict=onDistrict
    this.onSelect=onSelect;this.onProject=onProject;this.onRoute=onRoute
    this.gl=new T.WebGLRenderer({canvas:get('world'),antialias:true,alpha:true,powerPreference:'high-performance'})
    this.gl.setClearColor(0,0)
    // Three restores GPU resources after a display change. The atlas sleeps
    // while still, so schedule the first draw on the restored context.
    this.gl.domElement.addEventListener('webglcontextrestored',()=>this.request())
    this.cam=new T.OrthographicCamera(-800,800,470,-470,1,30000)
    this.cam.position.z=15000
    this.scene=new T.Scene()
    this.all={};this.cache=new Map();this.labels={};this.routeLabels=[]
    this.view={id:null,layer:null};this.angle=0;this.tilt=0;this.zoom=1;this.dx=this.dy=0
    this.lift={};this.desired={angle:0,tilt:0,zoom:1,dx:0,dy:0}
    const root=get('map-labels')
    for(const [i,r] of realms.entries()){
      const m=this.all[r.id]=createModel(r.id,false)
      this.scene.add(m)
      const btn=this.labels[r.id]=document.createElement('button')
      btn.className='realm-label';btn.dataset.realm=r.id
      btn.innerHTML='<span class="en" data-count="'+world[r.id].n+'">'+r.name+'</span><span lang="ja" class="kana">'+r.jp+'</span>'
      btn.onclick=()=>this.pick(r.id); btn.onpointerenter=()=>this.hover(r.id);btn.onpointerleave=()=>this.hover(null)
      root.append(btn)
    }
    const svg=get('paths')
    svg.innerHTML=passages.map((p,i)=>`<path id="lane${i}" class="track ${p.kind==='rift'||p.kind==='shadow'?'dash':''}"/><circle r="2.6" class="route-dot"><animateMotion dur="${8+i*1.42}s" begin="-${i*2.94}s" repeatCount="indefinite"><mpath href="#lane${i}"/></animateMotion></circle>`).join('')
    if(reduced.matches)svg.pauseAnimations()
    reduced.addEventListener('change',()=>{
      if(reduced.matches)svg.pauseAnimations()
      else svg.unpauseAnimations()
      this.request()
    })
    for(const [i,p] of passages.entries()){
      const btn=document.createElement('button')
      btn.className='path-name'+(i===1?' second-gate':'')
      btn.innerHTML=icon(p.kind)+(i===1?'<span>'+p.name+'</span>':p.name)
      btn.title=world[p.a].name+' ↔ '+world[p.b].name
      btn.setAttribute('aria-label',p.name+' · '+btn.title)
      btn.onpointerenter=()=>this.hover(null,i)
      btn.onpointerleave=()=>this.hover(null)
      btn.onfocus=()=>this.hover(null,i)
      btn.onblur=()=>this.hover(null)
      btn.onclick=()=>onRoute(i)
      root.append(btn)
      this.routeLabels.push(btn)
    }
    this.builds=new ModelQueue()
    this.bind()
    this.resize()
    this.request()
  }
  prepare(v,priority=true){
    if(!v?.id)return
    const key=modelKey(v)
    if(!priority)return this.warm(key,true)
    if(!this.cache.has(key))return this.builds.request(key,true)
  }
  warm(key,intent=false){
    if(intent)this.candidate=key
    if(!key||this.cache.has(key))return
    const ready=this.builds.request(key)
    if(!intent)return
    // A steady pointer or keyboard focus gives us a small interval in
    // which to typeset signs and upload textures before the first shot.
    // An unprompted warm-up builds only CPU data in the worker.
    Promise.resolve(ready).then(()=>{
      if(this.candidate!==key||this.cache.has(key))return
      requestAnimationFrame(()=>{
        if(this.candidate!==key||this.cache.has(key)||!this.builds.drafts.has(key))return
        if(this.tween||this.returnZoom||this.view.mix||get('map').classList.contains('grab'))return
        const model=this.model(key)
        model.visible=false
        this.gl.initTexture(model.userData.uniforms.heights.value)
        for(const mesh of model.children){
          const label=mesh.material.uniforms.labels?.value
          if(label)this.gl.initTexture(label)
        }
      })
    })
  }
  model(layer){
    // Retain a short history for immediate return trips. Each model owns
    // its pigment buffers and baked lighting texture.
    let m=this.cache.get(layer)
    if(!m){
      const draft=this.builds.take(layer)
      m=draft?assemble(draft):createModel(layer,true)
      m.name=layer
      this.scene.add(m)
    }
    this.cache.delete(layer);this.cache.set(layer,m)
    if(this.cache.size>6){
      // Hovering several destinations must never evict a visible city.
      const [old,v]=Array.from(this.cache).find(([id,obj])=>
        id!==layer&&obj!==this.focus&&obj!==this.pair&&obj!==this.tween?.wipe&&obj!==this.returnZoom?.model)
      this.cache.delete(old)
      this.scene.remove(v)
      for(const mesh of v.children){
        mesh.geometry.dispose()
        mesh.material.uniforms.labels?.value.dispose()
        if(mesh.userData.print){
          mesh.userData.print.dispose();mesh.userData.cut.dispose()
        }else mesh.material.dispose()
      }
      v.userData.uniforms.heights.value.dispose()
    }
    return m
  }
  request(){
    if(!this.raf)this.raf=requestAnimationFrame(t=>{this.raf=0;this.paint(t)})
  }
  metrics(){
    this.revision=(this.revision||0)+1
    this.request()
  }
  playerFit(){
    // Keep the camera centered when a short display lends space
    // to an inline player. Measure only on open, close or resize.
    const edge=this.mobile&&get('folio').querySelector('iframe')?get('layers').getBoundingClientRect().top:null
    if(edge!==this.playerEdge){this.playerEdge=edge;this.request()}
  }
  resize(){
    this.w=innerWidth;this.h=innerHeight
    this.mobile=matchMedia('(max-width:799px) and (min-height:521px)').matches
    const {w,h,cam,gl}=this
    this.unit=Math.min(w/1600,h/940)
    this.scale=Math.min(2.5,Math.max(1,devicePixelRatio||1),Math.sqrt(9600000/(w*h)))
    this.scale=Math.max(1,this.scale)
    gl.setPixelRatio(this.scale);gl.setSize(w,h,false)
    Object.assign(cam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});cam.updateProjectionMatrix()
    this.columnEnd=get('folio').getBoundingClientRect().right
    this.playerFit();paper();this.metrics()
  }
  overview(){
    const {w,h,unit,zoom,angle,tilt,dx,dy}=this
    const res={}
    for(const [id,row] of Object.entries(cameraSettings)){
      let [rx,ry,d,pitch,yaw,lx,ly]=row
      if(w/h<1.13){
        const portrait=h/w>1.59
        const v=portrait?
          {human:[.216,.314,452,0,.571],soul:[.568,.521,584,0,.536],royal:[.407,.169,349,1.288,-.071],hueco:[.795,.317,437,0,.501],dangai:[.212,.522,282,0,.45],shadow:[.718,.762,482,0,.493],hell:[.228,.75,457,0,.445]}:
          {human:[.205,.292,407,0,.557],soul:[.549,.494,482,0,.533],royal:[.429,.156,297,1.191,-.015],hueco:[.801,.298,398,0,.49],dangai:[.213,.508,238,0,.454],shadow:[.72,.735,407,0,.469],hell:[.23,.722,367,0,.429]}
        const [a,c,g,l,m]=v[id];rx=a;ry=c;d=g;lx=l??lx;ly=m??ly
      }
      const width=Math.min(w,h*2.14)
      const x=w/2+(rx-.5)*width*zoom+dx,y=h/2+(ry-.5)*h*zoom+dy
      const size=d*unit*zoom
      const m=this.all[id]
      const lift=this.lift[id]||0
      res[id]={x,y,size}
      set(m,{x:x-w/2,y:h/2-y+lift*unit*3,pitch:clamp(pitch+tilt,.1,1.18),yaw:yaw+angle,s:size/21*(1+lift*.033)})
      pxt(this.labels[id],x+lx*size,y+ly*size)
    }
    this.screens=res
    this.graph(res)
  }
  graph(items){
    const {w,h,zoom,unit}=this
    const size=unit*zoom
    const bends=w/h<1.13?[
      [.052,.244,-.113,-.076,.654],[0,0,0,0,.389],
      [-.002,-.215,.023,.09,.596],
      [.021,-.275,-.072,-.29,.536],
      [.207,-.132,.071,.217,.513],
      [.079,.146,-.037,-.156,.661],[-.216,.133,-.235,-.112,.727]
    ]:[
      [.153,.015,-.047,-.085,.576],[.055,-.04,-.092,.062,.352],
      [.047,-.111,.016,.059,.635],
      [.14,-.062,-.065,-.259,.7],
      [.078,.065,-.072,.11,.575],
      [.06,.08,-.085,.027,unit<.72?.58:.54],[-.123,.06,-.101,-.061,.54]
    ]
    this.lanes=[]
    for(let i=0;i<passages.length;i++){
      const p=passages[i],A=items[p.a],B=items[p.b],bb=bends[i]
      const [cx,cy,c2x,c2y,f]=bb
      const ctrlX=A.x+cx*1600*size,ctrlY=A.y+cy*940*size
      const ctrl2X=B.x+c2x*1600*size,ctrl2Y=B.y+c2y*940*size
      const lane=get('lane'+i)
      const path=[]
      for(let n=0;n<=32;n++){
        const t=n/32,u=1-t
        path.push([u*u*u*A.x+3*u*u*t*ctrlX+3*u*t*t*ctrl2X+t*t*t*B.x,
                   u*u*u*A.y+3*u*u*t*ctrlY+3*u*t*t*ctrl2Y+t*t*t*B.y])
      }
      this.lanes.push(path)
      const line=`M${A.x},${A.y}C${ctrlX},${ctrlY} ${ctrl2X},${ctrl2Y} ${B.x},${B.y}`
      if(lane.getAttribute("d")!==line)lane.setAttribute("d",line)
      const v=1-f
      const x=v*v*v*A.x+3*v*v*f*ctrlX+3*f*f*v*ctrl2X+f*f*f*B.x
      const y=v*v*v*A.y+3*v*v*f*ctrlY+3*f*f*v*ctrl2Y+f*f*f*B.y
      const btn=this.routeLabels[i]
      pxt(btn,w/h<1.13&&w<890&&i===6?Math.max(w<366?46:Math.max(52,w*.123),x):x,y)
      btn.hidden=w<890&&h/w<1.52
    }
    const S=items.soul,H=items.hueco
    const sun=get('wash')
    sun.style.setProperty('--x',S.x-S.size*.202+'px')
    sun.style.setProperty('--y',S.y-S.size*.277+'px')
    sun.style.setProperty('--r',S.size*.433+'px')
    sun.style.setProperty('--mx',H.x+H.size*.195+'px')
    sun.style.setProperty('--my',H.y-H.size*.323+'px')
    sun.style.setProperty('--mr',H.size*.31+'px')
  }
  pick(id){if(!this.view.id&&id)this.onSelect(id)}
  onTrack(x,y){
    if(this.view.id||!this.lanes||get('atlas').dataset.passages==='off')return -1
    let hit=-1,min=Math.min(15,Math.max(8,this.unit*9))
    for(const [i,path] of this.lanes.entries()){
      for(let j=1;j<path.length;j++){
        const [a,b]=path[j-1],dx=path[j][0]-a,dy=path[j][1]-b
        const u=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy),0,1)
        const d=Math.hypot(x-(a+u*dx),y-(b+u*dy))
        if(d<min){min=d;hit=i}
      }
    }
    return hit
  }
  hover(id,track=-1){
    if(this.hot===id&&this.track===track)return
    this.hot=id;this.track=track
    clearTimeout(this.hoverWarm)
    this.candidate=null
    if(id)this.hoverWarm=setTimeout(()=>this.warm(id,true),63)
    const route=passages[track]
    for(const [k,el] of Object.entries(this.labels))el.classList.toggle('hot',id===k||route?.a===k||route?.b===k)
    passages.forEach((p,i)=>{
      get('lane'+i).classList.toggle('active',p.a===id||p.b===id||i===track)
      this.routeLabels[i].classList.toggle('hot',i===track)
    })
    get('map').classList.toggle('hot',!!id||track!==-1)
    this.request()
  }
  hit(x,y){
    if(this.view.id||!this.screens)return null
    let hit=null,dist=1.06
    for(const [id,v] of Object.entries(this.screens)){
      const f=Math.hypot((x-v.x)/(.49*v.size),(y-v.y+.055*v.size)/(.337*v.size))
      if(f<dist){hit=id;dist=f}
    }
    return hit
  }
  reset(instant=false){
    this.desired={angle:instant?0:near(this.angle,0),tilt:0,zoom:baseZoom(this.view),dx:0,dy:0}
    if(instant)Object.assign(this,this.desired)
    this.request()
  }
  target(){
    const {w,h,angle,tilt,zoom,dx,dy,view}=this
    const narrow=this.mobile
    const plate=view.place?.plate,portrait=!!view.place?.camera
    const [tilt0,yaw0,f,u]=plate||portrait?[.42,-.4,1,0]:localCamera[view.layer]
    const shot=shotFor(view)
    const [a,b]=shot||[tilt0,yaw0]
    const height=Math.min(h,w*1.09)
    const top=view.id==='soul'||['human','replica'].includes(view.layer)?107:72
    const shelf=this.playerEdge||h*.51
    const mobileHeight=shelf-top
    this.mapTop=narrow?top:0;this.mapBottom=narrow?shelf:h
    this.mapCenterY=narrow?top+mobileHeight*.5:h/2
    const span=narrow?Math.min(w*.971,mobileHeight*1.073):Math.min(w*.666,height*1.015)
    const side=narrow?0:Math.max(w*.29,this.columnEnd+Math.min(w*.026,73))
    this.startX=side
    const o={x:side*.5+dx,y:h/2-this.mapCenterY-span*u+dy,z:0,
             pitch:clamp(a+tilt,.065,1.52),yaw:b+angle,s:span/21*f*zoom}
    if(view.layer==='royal'&&view.place&&!portrait)o.y+=span*(view.place.estate?(view.place.id==='forge'?.119:.151):.12)
    const aim=portrait?view.place.local:plate?view.place.local||[0,plate===16?3.53:2,0]:view.place?.aim||view.place?.xyz
    if(aim){
      vector.fromArray(aim).multiplyScalar(o.s).applyEuler(new T.Euler(o.pitch,o.yaw,0))
      const centering=view.place.code&&!portrait?.965:1
      o.x-=vector.x*centering;o.y-=vector.y*centering
      if(shot&&view.layer==='human'&&!portrait)o.y+=span*.115
    }
    return o
  }
  change(view,instant=false,scrub=false){
    this.candidate=null
    this.playerEdge=null
    const old=this.view,current=this.focus,root=get('atlas')
    const previousZoom=this.zoom,center={x:this.startX*.5,y:this.h/2-this.mapCenterY}
    // Remember a reader's orbit while they inspect a neighborhood. Only
    // that same plate can inherit it, and only on the way back to the map.
    if(old.layer!==view.layer||old.mix||view.mix)this.beforeVisit=null
    else if(!old.place&&view.place){
      this.beforeVisit={...this.desired,w:this.w,h:this.h}
    }
    const restore=this.beforeVisit&&old.place&&!view.place?this.beforeVisit:null

    this.view=view
    this.tween=this.returnZoom=this.pair=null
    root.classList.remove('arriving','clipping','departing','leaving-close','entering-place')
    this.hover(null)
    this.lift={}
    const replica=old.layer!==view.layer&&[old.layer,view.layer].every(l=>['human','replica'].includes(l))
    const comparing=!old.place&&!view.place&&old.layer!==view.layer&&(replica||[old.layer,view.layer].every(l=>['soul','invasion'].includes(l)))
    const comparison=(old.mix||view.mix)&&old.id===view.id&&!old.place&&!view.place&&[old.layer,view.layer].every(k=>k===view.id||k===afterLayer[view.id])
    if(!comparing&&!comparison&&!scrub)this.reset(true)
    if(restore){
      const {tilt,angle,zoom,dx,dy,w,h}=restore
      this.desired={tilt,angle,zoom,dx:dx*this.w/w,dy:dy*this.h/h}
      this.limit()
      Object.assign(this,this.desired)
      this.beforeVisit=null
    }
    for(const m of this.cache.values()){
      reveal(m,0)
      m.userData.uniforms.uSide.value=0
      m.userData.uniforms.uCompare.value=0
    }
    for(const m of Object.values(this.all))reveal(m,view.id?0:1)
    const time=instant||comparison||view.mix||reduced.matches?0:old.id===view.id&&old.layer===view.layer?740:890
    if(!view.id){
      if(current&&time){
        root.classList.add('departing')
        const close=previousZoom>1.24
        if(close)root.classList.add('leaving-close')
        this.returnZoom={initial:read(current),id:old.id,start:performance.now(),d:time,model:current,
          center,close,swap:modelKey(old)!==old.id}
      }
      this.focus=null
    }else{
      const m=this.focus=this.model(modelKey(view))
      reveal(m,1)
      this.columnEnd=get('folio').getBoundingClientRect().right
      if(view.mix){
        this.pair=this.model(afterLayer[view.id])
        reveal(this.pair,1)
      }
      const approach=!old.id&&view.layer===view.id&&!view.place&&this.screens&&time&&!get('transit').classList.contains('crossing')
      const same=current===m
      let initial
      if(approach){
        initial=read(this.all[view.id])
        root.classList.add('arriving')
      }else if(same){
        initial=read(current)
        if(time&&old.layer!==view.layer)root.classList.add('entering-place')
      }
      else {
        initial=this.target()
        initial.s*=.887;initial.yaw-=.215;initial.y-=this.h*.031
        if(time)root.classList.add('entering-place')
      }
      if(time)this.tween={initial,start:performance.now(),d:time,approach,same,center,close:old.place&&view.place}
      const war=old.id==='soul'&&view.id==='soul'&&old.layer!==view.layer&&[old.layer,view.layer].includes('invasion')&&[old.layer,view.layer].every(k=>['soul','invasion','squads','rukon'].includes(k))&&!old.place?.plate&&!view.place?.plate
      if(time&&(replica||war)&&!old.place?.camera&&!view.place?.camera){
        this.tween={initial:read(current),start:performance.now(),d:1110,wipe:current,replica}
        reveal(current,1)
      }
    }
    this.request()
  }
  // Recede around the current subject before crossing the page. Interpolating
  // translation in screen pixels would sling a shop across the whole atlas.
  leave(p,t){
    const m=t.model,dst=read(this.all[t.id]),a=t.initial
    a.yaw=near(dst.yaw,a.yaw)
    const e=ease(p),q=smooth(a,dst,e)
    if(t.close){
      const k=phase(p,0,.59),u=phase(p,.26,1),mid=this.unit*34
      q.s=Math.exp(blend(blend(Math.log(a.s),Math.log(mid),k),Math.log(dst.s),u))
      q.x=blend(t.center.x,dst.x,u)+(a.x-t.center.x)*(1-k)*q.s/a.s
      q.y=blend(t.center.y,dst.y,u)+(a.y-t.center.y)*(1-k)*q.s/a.s
    }
    q.y+=this.h*.026*4*e*(1-e)
    set(m,q)
    const mix=phase(p,t.swap?.36:.685,t.swap?.641:.9)
    reveal(m,1-mix)
    for(const [id,v] of Object.entries(this.all)){
      if(id===t.id){
        set(v,q)
        reveal(v,mix)
      }else{
        const k=phase(p,.464,.821)
        v.scale.multiplyScalar(.928+.072*k)
        reveal(v,k)
      }
    }
    if(p>=1){
      get('atlas').classList.remove('departing','leaving-close')
      this.returnZoom=null
    }
  }
  move(t,m,p){
    const a=t.initial,dst=this.target()
    if(!t.started){a.yaw=near(dst.yaw,a.yaw);t.started=true}
    const e=ease(p),q=smooth(a,dst,e)
    if(!t.wipe){
      const arc=e*(1-e)*4
      if(t.same){
        const delta=Math.hypot((a.x-t.center.x)/a.s-(dst.x-t.center.x)/dst.s,(a.y-t.center.y)/a.s-(dst.y-t.center.y)/dst.s)
        q.s=Math.exp(blend(Math.log(a.s),Math.log(dst.s),e))*(1-(t.close?Math.min(.575,delta*.059):0)*arc)
        for(const axis of ['x','y']){
          const c=t.center[axis]
          q[axis]=c+blend((a[axis]-c)/a.s,(dst[axis]-c)/dst.s,e)*q.s
        }
      }
      q.y+=this.h*(t.same?.021:.036)*arc
      q.pitch-=Math.min(q.pitch-.07,.059)*arc
    }
    set(m,q)
    if(t.approach){
      const k=1-phase(p,0,.325)
      for(const [id,v] of Object.entries(this.all))if(id!==this.view.id)reveal(v,k)
      if(p>.715)get('atlas').classList.add('clipping')
    }
    if(t.wipe){
      const d=(p*p*(3-2*p))*(t.replica?11.77:9.6)-.42
      set(t.wipe,q)
      for(const v of [t.wipe,m]){
        const u=v.userData.uniforms;u.uWipe.value=d;u.uSide.value=v===m?-1:1
      }
    }
    if(p>=1){
      this.tween=null
      get('atlas').classList.remove('arriving','clipping','entering-place')
      if(t.wipe){t.wipe.visible=false;m.userData.uniforms.uSide.value=0}
    }
  }
  paint(now){
    let more=false
    const step=reduced.matches?1:1-Math.exp(-clamp(now-(this.last??now-16),1,40)/82)
    this.last=now
    for(const [k,target] of Object.entries(this.desired)){
      if(Math.abs(this[k]-target)<(k==='dx'||k==='dy'?.05:.00015))this[k]=target
      else{this[k]=blend(this[k],target,step);more=true}
    }
    if(!this.focus){
      for(const {id} of realms){
        const a=this.lift[id]||0,b=this.hot===id?1:0
        this.lift[id]=Math.abs(a-b)<.014||reduced.matches?b:blend(a,b,step)
        if(this.lift[id]!==b)more=true
      }
      this.overview()
      if(this.returnZoom){
        const t=this.returnZoom,p=reduced.matches?1:clamp((now-t.start)/t.d,0,1)
        this.leave(p,t)
        if(p<1)more=true
      }
    }else{
      const m=this.focus,t=this.tween
      if(t){
        const p=reduced.matches?1:clamp((now-t.start)/t.d,0,1)
        this.move(t,m,p)
        if(p<1)more=true
      }else set(m,this.target())
      if(this.pair){
        set(this.pair,read(m))
        // The print gutter lives in screen space. Both models and their
        // hand-lettered signs are cut by this very same slanted line.
        const screen=(this.w-this.startX)*.5,center=this.startX+screen
        const reach=Math.min(screen*.865,this.h*(this.view.id==='human'?.521:.351))
        this.range={center,reach}
        const x=center+reach*(this.view.mix/50-1),y=this.mapCenterY
        const seam=get('seam')
        seam.style.left=x+'px'
        seam.style.top=y+'px'
        seam.style.height=(this.mobile?(this.mapBottom-this.mapTop)*.91:this.h*.689)+'px'
        const d=(x-(this.h-y)*.15838444)*this.scale
        for(const v of [m,this.pair]){
          const u=v.userData.uniforms
          u.uWipe.value=d;u.uSide.value=v===m?1:-1;u.uCompare.value=1
        }
      }
    }
    for(const obj of this.scene.children){
      if(!obj.visible)continue
      const u=obj.userData.uniforms
      const mode=u.uSide.value||u.reveal.value<1?'cut':'print'
      for(const mesh of obj.children)if(mesh.userData.print)mesh.material=mesh.userData[mode]
    }
    // The css mask reserves the text margin and toolbar strips. Scissoring
    // the same area avoids shading pixels that could never reach the page.
    const crop=this.focus&&(!this.tween?.approach||get('atlas').classList.contains('clipping'))
    if(crop){
      const x=Math.floor(this.mobile?0:this.columnEnd)
      const y=Math.floor(this.mobile?this.h-this.mapBottom:this.h*.07)
      const top=this.mobile?Math.max(60,this.mapTop-5):Math.floor(this.h*.073)
      this.gl.setScissor(x,y,this.w-x,this.h-y-top)
    }
    this.gl.setScissorTest(!!crop)
    this.gl.render(this.scene,this.cam)
    this.districts.project(this)
    get('atlas').classList.toggle('zoomed',!this.focus&&this.zoom>1.1)
    get('atlas').classList.toggle('magnified',!!this.focus&&this.zoom>1.248)
    if(this.focus)this.onProject(this)
    if(more)this.request()
  }
  project(xyz){
    const p=vector.fromArray(xyz).applyMatrix4(this.focus.matrixWorld)
    return {x:p.x+this.w/2,y:this.h/2-p.y}
  }
  keyMotion(key,pan){
    const x=key==='ArrowLeft'?-1:key==='ArrowRight'?1:0
    const y=key==='ArrowUp'?-1:key==='ArrowDown'?1:0
    const d=this.desired
    if(pan||(!this.view.id&&d.zoom>1.11)){
      d.dx-=this.w*.053*x;d.dy-=this.h*.065*y
      this.limit()
    }else{
      d.angle+=x*.19
      this.tiltBy(y*.106)
    }
    this.request()
  }
  tiltBy(n){
    const a=shotFor(this.view)?.[0]??localCamera[this.view.layer]?.[0]
    this.desired.tilt=clamp(this.desired.tilt+n,a?.08-a:-.25,a?1.48-a:.56)
  }
  magnify(mult,x=this.w/2+(this.view.id?this.startX*.5:0),y=this.view.id?this.mapCenterY:this.h/2){
    const d=this.desired
    const z=clamp(d.zoom*mult,this.view.id?.58:.74,this.view.id?5.5:3.6)
    const amount=z/d.zoom
    const ax=x-this.w/2-(this.view.id?this.startX*.5:0),ay=y-(this.view.id?this.mapCenterY:this.h/2)
    d.dx=amount*d.dx+ax*(1-amount);d.dy=amount*d.dy+ay*(1-amount)
    d.zoom=z
    this.limit()
    this.request()
  }
  limit(){
    const d=this.desired,k=(this.view.id?.26:.35)*d.zoom
    d.dx=clamp(d.dx,-this.w*k,this.w*k)
    d.dy=clamp(d.dy,-this.h*k,this.h*k)
  }
  bind(){
    const el=get('map'),pts=new Map()
    let dragging=false,origin,dist=0
    const pinch=()=>{
      const [a,b]=[...pts.values()]
      return Math.hypot(a.x-b.x,a.y-b.y)
    }
    addEventListener('resize',()=>this.resize())
    el.oncontextmenu=e=>e.preventDefault()
    const scroll=e=>{
      e.preventDefault()
      const s=e.deltaMode?24:1
      this.magnify(Math.exp(-clamp(e.deltaY*s*(e.ctrlKey?.011:.0019),-.35,.35)),e.clientX,e.clientY)
    }
    // Trackpads still zoom over type. Safari also sends a native gesture
    // sequence for a trackpad pinch. Two actual touches use pointers below.
    let scale=1
    for(const surface of [el,get('pins'),get('map-labels')]){
      surface.addEventListener('wheel',scroll,{passive:false})
      surface.addEventListener('gesturestart',e=>{e.preventDefault();scale=e.scale||1},{passive:false})
      surface.addEventListener('gesturechange',e=>{
        e.preventDefault()
        if(pts.size<2&&e.scale>0)this.magnify(e.scale/scale,e.clientX,e.clientY)
        scale=e.scale||1
      },{passive:false})
    }
    el.onpointerdown=e=>{
      if(e.button!==0&&e.button!==2)return
      el.setPointerCapture(e.pointerId)
      origin={x:e.clientX,y:e.clientY}
      pts.set(e.pointerId,origin)
      dragging=pts.size>1
      if(dragging)dist=pinch()
    }
    el.onpointermove=e=>{
      const {clientX:x,clientY:y,pointerId:id}=e,p=pts.get(id)
      if(!p){
        if(e.pointerType==='mouse'){
          const id=this.hit(x,y)
          this.hover(id,id?-1:this.onTrack(x,y))
          if(this.view.layer==='rukon')el.classList.toggle('hot',!!this.districts.hover(x,y))
        }return
      }
      if(!dragging&&Math.hypot(x-origin.x,y-origin.y)<4)return
      dragging=true;this.districts.clear();this.hover(null);el.classList.add('grab')
      const d=this.desired,delta=x-p.x,change=y-p.y
      pts.set(id,{x,y})
      if(pts.size===2){
        const next=pinch();this.magnify(next/Math.max(1,dist),x,y);dist=next
      }else if(e.shiftKey||e.buttons===2||(!this.view.id&&d.zoom>1.11)){
        d.dx+=delta;d.dy+=change;this.limit()
      }else{
        d.angle+=delta*(this.view.id?.006:.004)
        this.tiltBy(change*.004)
      }
      this.request()
    }
    el.onpointerup=e=>{
      if(pts.has(e.pointerId)&&!dragging&&e.button===0){
        const district=this.view.layer==='rukon'&&this.districts.pick(e.clientX,e.clientY)
        if(district){this.districts.clear();this.onDistrict(district.id)}
        else if(!this.view.id){
          const id=this.hit(e.clientX,e.clientY)
          const track=id?-1:this.onTrack(e.clientX,e.clientY)
          if(track!==-1)this.onRoute(track)
          else this.pick(id)
        }
      }
      pts.delete(e.pointerId)
      if(!pts.size)el.classList.remove('grab')
    }
    el.onpointercancel=e=>{pts.delete(e.pointerId);el.classList.remove('grab')}
    el.onpointerleave=()=>{if(!pts.size){this.hover(null);this.districts.clear()}}
  }
}
