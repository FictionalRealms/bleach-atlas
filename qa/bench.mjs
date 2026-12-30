import {chromium,webkit} from 'playwright'
import {mkdir,writeFile} from 'node:fs/promises'
import {serve} from '../start.mjs'
import {decode} from '../public/app/state.js'
const [platform='chrome',width='1920',height='1080',dpr='1',test='all,soul,human,shadow,hueco',log='test',mode='reload']=process.argv.slice(2)
const b=platform==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const {app,url}=await serve(0)
const out=[]
await mkdir('qa/reports',{recursive:true})
try{
  const page=await b.newPage({viewport:{width:+width,height:+height},deviceScaleFactor:+dpr})
  const errors=[]
  // Observe real Three model-view uploads. DOM pins are absent in comparison
  // mode and on many close views, and a centered pin can stay perfectly still.
  await page.addInitScript(()=>{
    const p=WebGL2RenderingContext.prototype,fn=p.getUniformLocation
    const views=new WeakSet()
    p.getUniformLocation=function(program,name){
      const slot=fn.apply(this,arguments)
      if(slot&&name==='modelViewMatrix')views.add(slot)
      return slot
    }
    globalThis.sampledViews=views
  })
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(url+'/#/')
  const info=await page.evaluate(()=>{
    let gl=document.querySelector('#world').getContext('webgl2')
    const e=gl?.getExtension('WEBGL_debug_renderer_info')
    return [gl?.drawingBufferWidth,gl?.drawingBufferHeight,e&&gl.getParameter(e.UNMASKED_RENDERER_WEBGL)]
  })
  console.log(info)
  for(const id of test.split(',')){
    const hash='#/'+(id==='all'?'':id)
    const expected=decode(hash)
    if(!expected.id&&id!=='all')throw Error('Unknown scene '+id)
    // A full page load for every view isolates its costs. The second mode
    // navigates in a single document, reusing the canvas and model cache.
    if(mode==='session'){
      await page.evaluate(hash=>{location.hash=hash},hash)
    }else await page.goto(url+'/?pass='+out.length+'&test='+id+hash)
    await page.waitForFunction(([realm,layer,subject,mix])=>{
      const root=document.getElementById('atlas')
      return root?.dataset.realm===realm&&root.dataset.layer===layer&&
        root.dataset.subject===subject&&root.classList.contains('comparing')===mix
    },[expected.id||'all',expected.layer||'',expected.place?.id||'',!!expected.mix],{timeout:5300})
    await page.waitForTimeout(mode==='session'?1240:760)
    const result=await page.evaluate(async()=>{
      const el=document.querySelector('#map'), samples=[], count=145
      const start=performance.now()
      const gl=document.querySelector('#world').getContext('webgl2')
      const base=gl.drawArrays
      let calls=0,active=0,last=-1
      gl.drawArrays=function(...args){calls++;return base.apply(this,args)}
      const push=gl.uniformMatrix4fv
      let matrix,prevMatrix,moving=0
      gl.uniformMatrix4fv=function(slot,transpose,values){
        if(matrix===undefined&&sampledViews.has(slot))matrix=values[2]+values[8]*.715+values[0]
        return push.apply(this,arguments)
      }
      const ev=(name,x,y)=>el.dispatchEvent(new PointerEvent(name,{pointerId:1,button:0,clientX:x,clientY:y,buttons:name==='pointerup'?0:1,pointerType:'mouse'}))
      Object.defineProperty(el,'setPointerCapture',{configurable:true,value:()=>{}})
      ev('pointerdown',420,425)
      await new Promise(resolve=>{
        let i=0
        function tick(t){
          ev('pointermove',420+Math.sin(i*.04)*224,425+Math.cos(i*.063)*14)
          if(i++>14){
            samples.push(t)
            if(last!==calls)active++
            if(matrix!==undefined&&prevMatrix!==matrix)moving++
            last=calls
          }
          prevMatrix=matrix
          matrix=undefined
          if(i<count)requestAnimationFrame(tick)
          else resolve()
        }
        requestAnimationFrame(tick)
      })
      ev('pointerup',420,425)
      gl.drawArrays=base
      gl.uniformMatrix4fv=push
      delete el.setPointerCapture
      const gaps=samples.slice(1).map((t,n)=>t-samples[n]).sort((a,b)=>a-b)
      return {calls,active,sampleCount:samples.length,wall_ms:Math.round(performance.now()-start),moving,fps:+((samples.length-1)*1000/(samples.at(-1)-samples[0])).toFixed(2),p95_ms:+gaps[Math.floor(gaps.length*.95)].toFixed(1),over24ms:gaps.filter(n=>n>24).length,max_ms:+gaps.at(-1).toFixed(1)}
    })
    if(result.active<result.sampleCount-3||!result.calls||result.moving<result.sampleCount-6)errors.push(id+' No continuous orbit')
    console.log(id,result.fps+' fps, p95 '+result.p95_ms+' ms, '+result.over24ms+' late')
    out.push({scene:id,...result})
  }
  if(errors.length)throw new Error(errors.join(' / '))
  await writeFile('qa/'+log+'-'+platform+'-'+width+'x'+height+'@'+dpr+'.json',JSON.stringify({at:new Date().toISOString(),engine:b.version(),mode,buffer:info,measurements:out},null,2)+'\n')
}finally{await b.close();app.close()}
