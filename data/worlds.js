// All map coordinates are atlas units. East = +X, up = +Y, south = +Z.
export const realms = [
  {id:'human',name:'Human World',alias:['Living World','World of the Living','The World of the Living','Gense'],jp:'現世',wiki:'Human World',title:'Karakura Town',
   text:"In a town west of central Tokyo, the dead walk home along the same river as the living. To the Thirteenth Division, this is District 3600.",
   layers:[['human','Karakura'],['beyond','Beyond town']]},
  {id:'soul',name:'Soul Society',alias:['Soul Reapers','Soul Society East'],jp:'尸魂界',wiki:'Soul Society',title:'Seireitei & Rukongai',
   text:"Four gates divide the white courts of Seireitei from the streets of Rukongai. Beyond each gate, the district numbers climb from one to eighty.",
   layers:[['soul','Seireitei'],['squads','Gotei 13'],['rukon','Rukongai']]},
  {id:'royal',name:'Soul King Palace',alias:['Royal Palace','Spirit Palace','Royal Realm','Soul King’s Palace','Royal Guard','Zero Division','Division Zero','Squad Zero','Squad 0','Reiōkyū','Royal Guard cities','Squad 0 cities','Zero Division cities'],jp:'霊王宮',wiki:'Soul King Palace',title:'Zero Division',
   text:"Seventy-two barriers separate the royal sanctuary from Seireitei. Five cities float here, each in the keeping of a single member of Squad Zero.",
   layers:[['royal','Royal Palace'],['wahr','Wahrwelt']]},
  {id:'hueco',name:'Hueco Mundo',alias:['Hollow World','White Desert Realm'],jp:'虚圏',wiki:'Hueco Mundo',title:'The Hollow world',
   text:"Moonlight falls on a desert of white sand. The branches that break its surface are the very tips of a forest of quartz.",
   layers:[['hueco','Desert'],['noches','Las Noches'],['forest','Forest of Menos']]},
  {id:'dangai',name:'Dangai',alias:['Precipice World','Parsing World'],jp:'断界',wiki:'Dangai',title:'The precipice world',
   text:"A corridor caught between worlds. Without a Hell Butterfly to guide them, travelers through a Senkaimon can find themselves here, running against two thousand hours for every one outside.",
   layers:[['dangai','Passage'],['void','Garganta']]},
  {id:'shadow',name:'Schatten Bereich',alias:['Shadow Realm','Quincy Realm','Wandenreich','Quincy Empire','Shadow World','Schattenbereich'],jp:'影の領域',wiki:'Schatten Bereich',title:'Wandenreich',
   text:"For a thousand years the Quincy lived inside the shadows of Seireitei. An entire city of ice waited in the same space as the court it would replace.",
   layers:[['shadow','The city'],['fortress','Inside Silbern']]},
  {id:'hell',name:'Hell',alias:['Jigoku','Underworld'],jp:'地獄',wiki:'Hell',title:'Beyond the three worlds',
   text:"A blade can cleanse the sins of a Hollow. It cannot undo the crimes of a human life. For those souls, the gates open in chains.",
   layers:[['hell','The gates'],['inferno','Hell Verse']]}
]

export const passages = [
  {a:'human',b:'dangai',name:'Senkaimon',jp:'穿界門',kind:'door',wiki:'Senkaimon',text:'The gates at Urahara Shop open onto the passage between the living and the dead.'},
  {a:'dangai',b:'soul',name:'Senkaimon',jp:'穿界門',kind:'door',wiki:'Senkaimon',text:'The far end of the passage leads into Soul Society.'},
  {a:'soul',b:'royal',name:'Tenchūren',jp:'天柱輦',kind:'pillar',wiki:'Soul King Palace#Guards',text:'Squad Zero descends by palanquin. The Shiba cannon launches it back toward the royal sanctuary.'},
  {a:'human',b:'hueco',name:'Garganta',jp:'黒腔',kind:'rift',wiki:'Garganta',text:'A tear opens in the air. Travelers lay a path of spirit particles across the void.'},
  {a:'soul',b:'hueco',name:'Garganta',jp:'黒腔',kind:'rift',wiki:'Garganta',text:'The black space between worlds allows a crossing from Las Noches to Soul Society.'},
  {a:'soul',b:'shadow',name:'Shadows',jp:'影',kind:'shadow',wiki:'Schatten Bereich',text:'The Wandenreich can step into Seireitei from inside its own shadows.'},
  {a:'human',b:'hell',name:'Gates of Hell',jp:'地獄の門',kind:'hell',wiki:'Hell#Overview',text:'When judgment comes for a human sin, a pair of shackled doors appears. Return travel is for exploration only.'}
]
export const world = Object.fromEntries(realms.map((r,i)=>[r.id,{...r,n:String(i+1).padStart(2,'0')}]))
export const hostOf = Object.fromEntries(realms.flatMap(r=>r.layers.map(([id])=>[id,r.id])))
export const otherEnd = (p,id)=>p.a===id?p.b:p.a
export const from = id=>passages.filter(p=>[p.a,p.b].includes(id))
// The palace has two later approaches after it becomes Wahrwelt. Keep
// these story-specific routes separate from the timeless overview.
const gateOfSun={a:'shadow',b:'royal',kind:'shadow',name:'Gate of the Sun',jp:'太陽の門',wiki:'Wahrwelt#Access'}
const kyogoku={a:'dangai',b:'royal',kind:'rift',name:'Valley of Screams',jp:'叫谷',wiki:'Valley of Screams'}
// The Garganta surrounds the Dangai and has its own set of exits.
export function exits(id,layer,place=null){
  // Access is local to a specific door. It is not a permanent public route.
  if(place?.id==='replica-cannon')return [{a:'soul',b:'royal',into:'royal',kind:'pillar',name:'Replica Cannon',jp:'花鶴大砲',wiki:'Kakaku Taihō#Replica'}]
  if(place?.id==='chokaimon')return [{a:'royal',b:'human',into:'human',kind:'door',name:'Chōkaimon',jp:'超界門',wiki:'Senkaimon#Variations'}]
  if(layer==='void')return [...['human','soul','hueco'].map(b=>({...passages[3],a:id,b})),{...kyogoku,into:'wahr'}]
  if(layer==='wahr')return [{...gateOfSun,into:'shadow'},{...kyogoku,into:'void'}]
  if(id==='shadow')return [...from(id),{...gateOfSun,into:'wahr'}]
  return from(id)
}
export function route(a,b){
  if(!a || !b || a===b) return []
  const todo=[[a,[]]],seen=new Set([a])
  while(todo.length){
    const [id,path]=todo.shift()
    for(const p of from(id)){
      const dest=otherEnd(p,id)
      if(seen.has(dest)) continue
      const next=[...path,{...p,dest}]
      if(dest===b) return next
      seen.add(dest);todo.push([dest,next])
    }
  }
  return []
}
export const wikiURL = name => {
  const [page,section]=name.split('#')
  return 'https://bleach.fandom.com/wiki/'+encodeURIComponent(page.replaceAll(' ','_')).replaceAll('%2F','/')+(section?'#'+encodeURIComponent(section.replaceAll(' ','_')):'')
}

// Cutaways sit inside another plate. They inherit that plate's realm and
// bottom navigation so a reader can return by one step.
export const cutaways={
  replica:{parent:'human',anchor:'fake',name:'Fake Karakura',jp:'空座町',wiki:'Fake Karakura Town arc#Early Stages',text:'Urahara exchanges the town for an empty copy. Four officers guard the pillars that keep the real Karakura in Soul Society. Here the first pillar has just fallen. The corners assigned to the defenders are inferred.'},
  training:{parent:'soul',anchor:'secret',name:'Under the Hill',jp:'勉強部屋',wiki:'Study Chamber#Sōkyoku Hill Study Chamber',text:'The original practice ground lies below the place where Rukia is to be executed. Renji and Ichigo train here to reach Bankai in the time they have left.'},
  inner:{parent:'human',anchor:'clinic',name:'Inner World',jp:'精神世界',wiki:'Zanpakutō#Inner World',text:'A skyline turned on its side. Ichigo’s memories give this world its shape. The flooded town and the city of towers are shown together here, though he sees them at different times.'},
  study:{parent:'human',anchor:'shop',name:'Under the Shop',jp:'勉強部屋',wiki:'Study Chamber#Urahara Shop Study Chamber',text:'Beneath the stockroom, a painted sky makes a cavern feel like open country. A deep shaft occupies one end. At the other, two different routes out of the living world begin.'},
  court:{parent:'soul',anchor:'46',name:'Central 46',jp:'中央四十六室',wiki:'Central 46 Compound',text:'A stair leads down to a floor with no cover. Forty sages sit in two rising rings. The six judges watch from recesses in the walls.'},
  prison:{parent:'soul',anchor:'underground',name:'Under the Court',jp:'地下大監獄',wiki:'Central Great Underground Prison',text:'Eight levels descend from the First Division barracks. Only two have established names. The cutaway gives the other six a floor, but assigns them no purpose.'}
}
// Chapters with their own introduction and source. The primary map of
// each realm draws its title, description and article from realms above.
export const chapters={
  fortress:{wiki:'Silbern',text:'Hallways lined with pillars connect the two levels of the fortress. This cutaway opens the rooms to the air. Their positions relative to one another are inferred.'},
  inferno:{wiki:'Hell/Movie Continuity',text:'The fourth film gives Hell a landscape of its own. Follow the rescue party down through five levels. This version is separate from the world glimpsed in the manga.'},
  beyond:{wiki:'Human World',text:'The towns neighboring Karakura are shown beside a separate inset for London and its hidden counterpart, the western branch of Soul Society.'},
  squads:{wiki:'Gotei 13',text:'Thirteen walled compounds shape daily life inside the court. The facilities within each are known. Their order on this map is inferred.'},
  rukon:{wiki:'Rukongai',text:'Eighty districts fan out from each gate. Their boundaries are inferred. Hide the markers to pick any of the 320 sectors, or find one by number.'},
  invasion:{wiki:'Schatten Bereich',text:'The second invasion begins. The Wandenreich emerges from the shadows, replacing the streets of Seireitei with the city around Silbern.'},
  wahr:{wiki:'Wahrwelt',text:'The city of the Wandenreich rises from Seireitei. Yhwach joins its streets to the five royal estates and makes the palace his own.'},
  noches:{wiki:'Las Noches',text:'The sun under the dome is artificial. Control rooms can rearrange corridors around intruders. The rooms are documented. Their arrangement is inferred.'},
  forest:{wiki:'Forest of Menos',text:'Beneath the sand, quartz trunks are tall enough to conceal a Gillian. This descent into the forest appears in the original television anime.'},
  void:{wiki:'Garganta',text:'The Garganta is the space around the worlds. Its shifting currents offer no ground underfoot except what travelers can form for themselves.'}
}

export const comparisons={
  soul:{after:'invasion',name:'Seireitei',jp:'瀞霊廷',early:'Before',late:'Invasion',title:'The second invasion',wiki:'Schatten Bereich',
    text:'The Quincy capital stands in the shadows of the court. To the left of the cut, Silbern and its streets have taken the place of the white city.'},
  human:{after:'replica',name:'Karakura',jp:'空座町',early:'Town',late:'Replica',title:'Town and replica',wiki:'Fake Karakura Town arc#Early Stages',
    text:'Urahara exchanges the living town for a replica. On the left, find the pillars anchoring the replica. The first has already fallen.'}
}

export const secondaryWiki=[
  'Locations','Study Chamber','Kōga Kuchiki#Zanpakutō Unknown Tales arc (anime only)',
  gateOfSun.wiki,kyogoku.wiki,...Object.values(chapters).map(v=>v.wiki),
  ...Object.values(comparisons).map(v=>v.wiki),...Object.values(cutaways).map(v=>v.wiki)
]
