// Ask MediaWiki itself for the current page, redirects and section IDs. A
// challenge or soft 404 cannot pass the audit just because it returned HTML.
import {locations,districtList} from '../public/data/locations.js'
import {passages,realms,wikiURL,secondaryWiki} from '../public/data/worlds.js'
import {writeFile} from 'node:fs/promises'
const targets=[...new Set([...secondaryWiki,...realms.map(v=>v.wiki),...locations.map(v=>v.wiki),...districtList.map(v=>v.wiki),...passages.map(v=>v.wiki)])].sort()
const pages=[...new Set(targets.map(v=>v.split('#')[0]))]
const articles=new Map(),redirects=new Map(),anchors=new Map(),results={}

async function api(params){
  const url=new URL('https://bleach.fandom.com/api.php')
  url.search=new URLSearchParams({format:'json',...params})
  for(let i=1;i<5;i++){
    try{
      const r=await fetch(url,{signal:AbortSignal.timeout(15000)})
      if(!r.ok)throw Error('HTTP '+r.status)
      const data=await r.json()
      if(data.error)throw Error(data.error.info)
      return data
    }catch(e){
      if(i===4)throw e
      await new Promise(r=>setTimeout(r,850*i))
    }
  }
}
for(let i=0;i<pages.length;i+=25){
  const {query}=await api({action:'query',titles:pages.slice(i,i+25).join('|'),redirects:1,prop:'info',inprop:'url'})
  for(const r of query.redirects||[])redirects.set(r.from,r)
  for(const p of Object.values(query.pages))articles.set(p.title,p)
}
const queue=[...articles.keys()]
async function check(title){
  if(!articles.get(title).pageid)return
  const {parse}=await api({action:'parse',page:title,prop:'sections|revid|text'})
  // Check actual HTML target IDs as well as MediaWiki's table of
  // contents. Discard the body and retain only the revision and checks.
  const html=parse.text['*']
  if(!html?.includes('mw-parser-output')||html.length<200)throw Error('Missing article body for '+title)
  const unescapeId=value=>value.replace(/&#(x[0-9a-f]+|[0-9]+);/gi,(_,n)=>
    String.fromCodePoint(n[0]==='x'?parseInt(n.slice(1),16):+n))
    .replaceAll('&quot;','"').replaceAll('&apos;',"'").replaceAll('&amp;','&')
  const ids=new Set(Array.from(html.matchAll(/\sid="([^"]+)"/g),m=>unescapeId(m[1])))
  const sections=parse.sections.flatMap(s=>[s.anchor,s.linkAnchor].filter(Boolean))
  anchors.set(title,new Set(sections.filter(id=>ids.has(id))))
  articles.get(title).lastrevid=parse.revid
}
await Promise.all(Array.from({length:3},async()=>{while(queue.length)await check(queue.shift())}))
for(const k of targets){
  const [target,explicit]=k.split('#'),redirect=redirects.get(target)
  const name=redirect?.to||target,p=articles.get(name)
  const section=(explicit||redirect?.tofragment)?.replaceAll(' ','_')
  const url=wikiURL(k),resolved=wikiURL(name+(section?'#'+section:''))
  const resource=uri=>decodeURIComponent(new URL(uri).pathname)
  const ok=!!(p?.pageid&&p.lastrevid&&anchors.has(name)&&resource(resolved)===resource(p.fullurl)&&
    (redirect||resource(url)===resource(p.fullurl))&&(!section||anchors.get(name).has(section)))
  results[k]={url,ok,canonical:name,revision:p?.lastrevid,pageID:p?.pageid,section,resolved}
  if(!ok)console.error(k,p?.fullurl,section,[...(anchors.get(name)||[])].slice(0,25))
}
const valid=Object.values(results).filter(v=>v.ok).length
console.log(valid+'/'+targets.length+' Wiki links, '+pages.length+' titles, '+articles.size+' article targets, '+redirects.size+' redirects.')
const report={date:new Date().toISOString(),method:'Fandom MediaWiki query + parse, rendered article bodies and section IDs',titles:pages.length,articles:articles.size,redirects:redirects.size,results}
if(valid===targets.length)await writeFile(new URL('../qa/wiki.json',import.meta.url),JSON.stringify(report,null,2)+'\n')
if(valid!==targets.length)process.exitCode=1
