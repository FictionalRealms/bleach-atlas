import {byId,layers,streetViews} from '../data/locations.js'
import {world,route,exits,otherEnd,comparisons} from '../data/worlds.js'
import {host} from './places.js'

const empty={id:null,layer:null,place:null}
export const token=v=>v.mix?'#/'+v.id+'/compare/'+v.mix:v.id?'#/'+v.id+(v.layer!==v.id||v.place?'/'+v.layer:'')+(v.place?'/'+v.place.id+(v.place.street?'/street':''):''):'#/'
export function decode(hash){
  const [id,layer=id,p,mode]=hash.replace(/^#\/?/,'').split('/')
  if(layer==='compare'&&/^\d{1,3}$/.test(p))return compare(id,Number(p))
  if(!Object.hasOwn(world,id)||!Object.hasOwn(layers,layer)||host(layer)!==id)return {...empty}
  const place=byId[p]?.layer===layer?byId[p]:null
  return {id,layer,place:mode==='street'&&place?.streetAvailable?streetViews[p]:place}
}

// A midpoint is a comparison of maps, never an extra canonical era.
export const afterLayer=Object.fromEntries(Object.entries(comparisons).map(([id,pair])=>[id,pair.after]))
export function compare(id,amount){
  if(!Object.hasOwn(afterLayer,id))return {...empty}
  const n=Math.max(0,Math.min(100,Math.round(amount)))
  const view={id,layer:n===100?afterLayer[id]:id,place:null}
  if(n>0&&n<100)view.mix=n
  return view
}

// A map layer can have its own connections. The Garganta in particular
// surrounds the Dangai, but sharing an index entry does not make its
// thresholds Senkaimon. Related pages and search respect the same rules.
export function journeyBetween(from,to,via=null){
  const one=p=>[{...p,dest:to.id}]
  if(via)return one(via)
  if(!from.id||!to.id)return []
  // Direct links into Ichigo's mind do not detour through Karakura.
  if(from.layer!==to.layer&&(to.layer==='inner'||from.layer==='inner'&&
     (to.id==='human'||['time','forge','tenshintai'].includes(to.place?.id)))){
    return one({name:'Inner World',jp:'精神世界',kind:'rain'})
  }
  if(from.id===to.id)return []
  if(from.place?.id==='replica-cannon'&&to.layer==='royal')return one(exits(from.id,from.layer,from.place)[0])
  if(from.place?.id==='chokaimon'&&to.id==='human')return one(exits(from.id,from.layer,from.place)[0])
  if(from.layer==='void'||to.layer==='void'){
    const leaving=from.layer==='void'
    const end=leaving?to:from
    const connect=id=>exits('dangai','void').find(p=>otherEnd(p,'dangai')===id)
    if(['human','soul','hueco'].includes(end.id)||end.layer==='wahr')return one(connect(end.id))
    const stop=end.id==='hell'?'human':'soul'
    return leaving?[{...connect(stop),dest:stop},...route(stop,end.id)]:
      [...route(end.id,stop),...one(connect(stop))]
  }
  if(from.layer==='wahr'&&to.id==='shadow'||from.id==='shadow'&&to.layer==='wahr'){
    return one(exits('royal','wahr').find(p=>p.into==='shadow'))
  }
  return route(from.id,to.id)
}
