import {chromium,webkit} from 'playwright'
import {serve} from '../start.mjs'
import {mkdir} from 'node:fs/promises'
const [key='v1',size='1600x940',hashes='overview',platform='chrome',ratio='1']=process.argv.slice(2)
const [width,height]=size.split('x').map(Number)
const b=platform==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const {app,url}=await serve(0)
await mkdir('qa/working/'+key,{recursive:true})
try{
const p=await b.newPage({viewport:{width,height},deviceScaleFactor:+ratio,reducedMotion:'reduce'})
p.on('pageerror',e=>{process.exitCode=1;console.log('Page error:',e.stack)})
p.on('console',m=>{if(['warning','error'].includes(m.type()))console.log(m.text().slice(0,1600))})
for(const hash of hashes.split(',')){
 await p.goto(url+'/?'+Date.now()+'#'+(hash==='overview'?'':hash))
 await p.evaluate(()=>document.fonts.ready)
 if(await p.locator('.no-gl').count())throw Error('3D renderer failed to start on '+hash)
 await p.waitForTimeout(500)
 const dest='qa/working/'+key+'/'+hash.replaceAll('/','-')+'-'+size+'-'+platform+'.png'
 await p.screenshot({path:dest})
 console.log(dest)
}
}finally{await b.close();app.close()}
