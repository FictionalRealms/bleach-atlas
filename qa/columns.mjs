// Set all article columns at several sizes without paying the cost of
// uploading a 3D model for each. See places.mjs for full in-app visits.
import {serve} from '../start.mjs'
import {writeFile,mkdir} from 'node:fs/promises'
import {chromium,webkit} from 'playwright'
const [engine='chrome',sizes='320x658,390x844,844x390,820x696,1024x768,1152x720,1280x720,1366x768,1440x900,1512x952,1600x960,1920x800,1920x1080,2560x1440,3440x1440,3840x2160']=process.argv.slice(2)
const browser=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const {app,url}=await serve(0)
const measurements=[],problems=[]
try{
 const page=await browser.newPage({reducedMotion:'reduce'})
 await page.route('**/app/main.js',r=>r.fulfill({body:'',contentType:'text/javascript'}))
 await page.goto(url)
 await page.evaluate(async()=>{
   const {placeColumn}=await import('./app/reading.js')
   const {host,renderFolio}=await import('./app/places.js')
   const {layers,locations,streetViews,byId}=await import('./data/locations.js')
   const {compare}=await import('./app/state.js')
   const q=s=>document.querySelector(s),f=q('#folio'),atlas=q('#atlas'),fit=placeColumn(f)
   const views=[
     ...[...locations,...Object.values(streetViews),byId['district-w2']].map(place=>({id:host(place.layer),layer:place.layer,place})),
     ...Object.keys(layers).map(layer=>({id:host(layer),layer})),compare('soul',50),compare('human',50)
   ]
   const rows=views.map(v=>({key:(v.place?.id??v.layer)+(v.mix?' split':'')+(v.place?.street?' street':''),html:renderFolio(v),v}))
   atlas.dataset.realm='soul'
   f.innerHTML=rows.map(({html})=>html).join('')
   void f.offsetWidth
   await document.fonts.ready
   window.checkColumns=()=>{
     let n=0,overflow=0,small=0
     const bad=[],long=[]
     for(const {key,html,v} of rows){
        n++
        atlas.dataset.realm=v.id
        atlas.dataset.layer=v.layer
        atlas.dataset.subject=v.place?.id||''
        atlas.classList.toggle('article',!!v.place)
        f.innerHTML=html
        f.scrollTop=0
        fit()
        if(f.dataset.spacing)small++
        const rect=f.getBoundingClientRect(),pager=f.querySelector('.prev-next')
        const body=f.scrollHeight-f.clientHeight
        if(body>3){overflow++;long.push([key,body])}
        if(f.scrollWidth>f.clientWidth+1)bad.push([key,'width'])
        if(pager){
          const b=pager.getBoundingClientRect(),top=pager.parentNode.getBoundingClientRect().top
          if(b.bottom>rect.bottom+1||b.top<rect.top-1||b.right>rect.right+1||top<q('#brand').getBoundingClientRect().bottom-1)bad.push([key,'nav'])
        }
        if((body>3)!==f.classList.contains('more-below'))bad.push([key,'scroll cue'])
        const last=f.lastElementChild,visible=last.getBoundingClientRect().bottom<=rect.bottom+1
        if(!visible&&innerWidth>=1280&&innerHeight>=720&&innerWidth/innerHeight<=2.4)bad.push([key,'footer',body])
     }
     return {n,overflow,small,bad,long:long.sort((a,b)=>b[1]-a[1]).slice(0,4)}
   }
 })
 for(const size of sizes.split(',')){
   const [width,height]=size.split('x').map(Number)
   await page.setViewportSize({width,height})
   const {n,overflow,small,bad,long}=await page.evaluate(()=>window.checkColumns())
   console.log(size,n,overflow,'scroll,',bad.length,'issues',JSON.stringify(bad.slice(0,4)),JSON.stringify(long.slice(0,3)))
   measurements.push({size,articles:n,scrollable:overflow,condensed:small,tallest:long})
   problems.push(...bad.map(row=>[size,...row]))
 }
 await mkdir('qa/reports',{recursive:true})
 await writeFile('qa/reports/columns-'+engine+'.json',JSON.stringify({at:new Date(),engine,version:browser.version(),measurements,problems},null,2)+'\n')
 if(problems.length)process.exitCode=1
}finally{await browser.close();app.close()}

