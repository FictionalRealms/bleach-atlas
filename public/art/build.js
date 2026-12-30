import {institute,instruments,measure,comms,samples,convergence,doubles,cosmetic} from './science.js'
import {shibaGun,oneShot} from './launch.js'
import {lecture,swords,spells} from './academy.js'
import {ward,detention,confinement,editors,retreat} from './wards.js'
import {audience,bath,nest} from './second.js'
import {assembly,office,deputies,prisonGate} from './first.js'
import {banks,stationStop} from './suburbs.js'
import {judiciary} from './diet.js'
import {heights} from './penitence.js'
import {corner,overTown} from './pillars.js'
import {posts,shaft} from './shaft.js'
import {deepForest} from './undergrowth.js'
import {rainCity,drowned,field,pair} from './memory.js'
import {trainingPassage,flow} from './current.js'
import {skyStair,capital} from './frost.js'
import {ichigo,counter,highClass,highRoof} from './everyday.js'
import {rest,sovereign,captive,gallery,ruinsOfTheKing,stillness,research,brokenPalace,redCourt,crescentCourt,colossus,upperHouse,control,threeFigures,privaronCourt,meeting} from './espada.js'
import {middle,hospital as matsukura,shrine as takakomo,warehouse,dojo,gardenPark,home,bedroom,foyer,shops,restaurant,ruins as sukari} from './addresses.js'
import {command,imperial,lightRoom,frozen} from './occupation.js'
import {river,cemetery,lake} from './river.js'
import {rite,maw,sword} from './rite.js'
import {camp,ruins,breach,quartz,dunes} from './desert.js'
import {tenchuren,barriers,chamber,sea,citadel,chokaimon} from './heavens.js'

import {fixedGate,jokaisho,iceCastle} from './rare.js'
import {neighborhoods} from './court.js'
import {street,fugai,shrine,mountainPath} from './streets.js'
import {entrance,shield,cell} from './gates.js'
import {xcution,mansion,dollhouse,game,rain} from './fullbring.js'
import {beyond,front,coin,naruki,kagamino} from './neighbors.js'
import {hospital,visored,hollowFort,caves} from './chambers.js'
import {muken,shugo,prison} from './prison.js'
import {compound} from './compounds.js'
import {fortress} from './fortress.js'
import {inferno} from './inferno.js'
import {study,court,training} from './sections.js'
import {inner} from './inner.js'
import {Ink,assemble} from './ink.js'
import {soul,human,replica} from './cities.js'
import {shadow,royal,wahr,avenue} from './palaces.js'
import {hueco,noches,forest,dangai,voidWorld,hell} from './otherworlds.js'
const studies={
  'mayuri-clinic':cosmetic,reigai:doubles,memory:convergence,
  srdi:institute,tools:instruments,waves:measure,comms,'ninth-room':samples,
  cannon:shibaGun,'replica-cannon':oneShot,
  classroom:lecture,zanjutsu:swords,kidofield:spells,
  editors,ugendo:retreat,
  relief:ward,gaol:confinement,'sixth-cell':detention,
  crest:audience,bath,nest,
  council:assembly,commander:office,lieutenants:deputies,underground:prisonGate,
  onose:banks,karasu:banks,station:stationStop,
  46:judiciary,
  hill:heights,
  'ikkaku-pillar':corner,'hisagi-pillar':corner,'kira-pillar':corner,'yumichika-pillar':corner,'false-sky':overTown,
  'shop-rift':posts,shaft:shaft,
  roots:deepForest,exit:deepForest,ashido:deepForest,gillian:deepForest,
  'rain-city':rainCity,flood:drowned,blades:field,truth:pair,
  time:trainingPassage,current:flow,
  'sky-stair':skyStair,'w-city':capital,cross:capital,sun:capital,
  'ichigo-room':ichigo,counter,'high-class':highClass,'school-roof':highRoof,
  espada:meeting,
  entrance:threeFigures,tres:threeFigures,cirucci:privaronCourt,dordoni:privaronCourt,ganten:privaronCourt,
  throne:upperHouse,'espada-palace':upperHouse,gin:control,'gin-control':control,'tosen-control':control,
  yammy:colossus,
  arena:redCourt,pillars:redCourt,nnoitra:crescentCourt,
  lab:research,dark:brokenPalace,
  barragan:ruinsOfTheKing,zommari:stillness,
  cell:captive,cuatro:gallery,
  starrk:rest,nel:rest,harribel:sovereign,
  hq:command,'lab-safe':lightRoom,'ice-street':frozen,imperial,
  warehouse,furin:dojo,park:gardenPark,'town-park':gardenPark,yumisawa:gardenPark,
  sado:bedroom,inoue:bedroom,ishida:home,kojima:home,arisawa:home,'inoue-home':home,asano:home,
  mashiba:middle,matsukura,takakomo,bount:foyer,'shop-street':shops,hirohyaku:shops,sewing:shops,ramen:restaurant,sukari,
  sorrows:river,masaki:cemetery,senna:cemetery,koga:lake,
  ritual:rite,maw,ukitake:sword,
  sand:dunes,quartz,forest:quartz,wound:breach,camp,negal:ruins,
  citadel,chokaimon,tenchuren,barriers,return:barriers,sea,'king-chamber':chamber,
  'fixed-gate':fixedGate,jokaisho,kusaka:iceCastle,...neighborhoods,fugai,shrine,koifushi:mountainPath,
  'tower-cell':cell,east:entrance,west:entrance,south:entrance,north:entrance,wall:entrance,shield,
  white:rain,'game-room':game,xcution,tsukishima:mansion,dollhouse,naruki,kagamino,
  coin,london:front,reverse:front,'hollow-fort':hollowFort,caves,'hospital-training':hospital,
  'visored-room':visored,muken,shugo,'muken-tower':muken
}
const city=b=>soul(b)
const invasion=b=>soul(b,shadow)
const generators={inferno:b=>inferno(b),fortress:b=>fortress(b),replica,training,inner,study,court,prison,human,beyond,soul:city,squads:city,rukon:city,royal,wahr,hueco,noches,forest,dangai,void:voidWorld,hell,shadow,invasion}
export function draftModel(id,detail=true){
  const ink=new Ink(76123,detail)
  if(id.startsWith('plate:'))compound(ink,Number(id.slice(6)))
  else if(id.startsWith('street:'))street(ink,id.slice(7))
  else if(id.startsWith('detail:'))studies[id.slice(7)](ink,id.slice(7))
  else if(id.startsWith('estate:'))royal(ink,id)
  else if(id.startsWith('inferno:'))inferno(ink,Number(id.slice(8)))
  else if(id.startsWith('avenue:'))avenue(ink,Number(id.slice(7)))
  else if(id.startsWith('fortress:'))fortress(ink,id.slice(9))
  else generators[id](ink,id)
  return ink.prepare()
}
export function createModel(id,detail=true){
  const g=assemble(draftModel(id,detail));g.name=id
  return g
}
