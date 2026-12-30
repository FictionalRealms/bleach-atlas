// Public player metadata, separate from the playback test. Do not request
// media streams, thumbnails or captions. Store only availability facts.
import {clips} from '../public/data/clips.js'
import {writeFile,readFile} from 'node:fs/promises'
import {setTimeout as delay} from 'node:timers/promises'

const file=new URL('../qa/regions.json',import.meta.url)
const cached=await readFile(file,'utf8').then(JSON.parse).catch(()=>({records:[]}))
const records=[]
const failed=[]
const pick=new Set(process.argv.slice(2))

function parse(html){
  const label='var ytInitialPlayerResponse = '
  const i=html.indexOf(label)
  if(i<0)throw Error('Missing public player metadata')
  const a=i+label.length
  // Balance only JSON braces outside quoted literals.
  let depth=0,quoted=false
  for(let j=a;j<html.length;j++){
    const ch=html[j]
    if(quoted&&ch==='\\'){j++;continue}
    if(ch==='"')quoted=!quoted
    if(quoted)continue
    if(ch==='{')depth++
    if(ch==='}'&&--depth===0)return JSON.parse(html.slice(a,j+1))
  }
  throw Error('Missing end of public player metadata')
}
async function check(id){
  const res=await fetch('https://www.youtube.com/watch?v='+id+'&gl=US&hl=en',{signal:AbortSignal.timeout(15000)})
  if(!res.ok)throw Error('HTTP '+res.status)
  const json=parse(await res.text())
  const d=json.videoDetails,st=json.playabilityStatus,f=json.microformat?.playerMicroformatRenderer
  if(!d||!f||!st)throw Error('Missing availability fields')
  return {id,creator:d.author,public:!d.isPrivate&&!!d.videoId,embed:!!st.playableInEmbed,
    regionUS:!!f.availableCountries?.includes('US'),checked:new Date().toISOString()}
}
for(const [key,[id]] of Object.entries(clips)){
  const old=cached.records.find(r=>r.id===id)
  let record=pick.size&&!pick.has(key)&&old
  let error
  for(let n=0;!record&&n<3;n++){
    if(n>0)await delay(850*n)
    try{record=await check(id)}catch(e){error=e}
    await delay(307)
  }
  if(record)records.push(record)
  if(!record?.public||!record?.embed||!record?.regionUS){
    console.warn('Review',key,id,error?.message||record)
    failed.push(key)
  }
}
console.log(records.length+' public metadata records, '+failed.length+' to review')
if(failed.length)process.exitCode=1
else await writeFile(file,JSON.stringify({
 method:'Public YouTube watch page metadata. US listed in availableCountries and playableInEmbed enabled. Actual playback is checked in players.json.',
 records:records.sort((a,b)=>a.id.localeCompare(b.id))
},null,2)+'\n')
