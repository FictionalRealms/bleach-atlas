// Use projected 3D markers as witnesses to the camera position.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {serve} from '../start.mjs'
import {chromium,webkit} from 'playwright'
const [engine='chrome',mode='normal',size='1440x900']=process.argv.slice(2)
const [width,height]=size.split('x').map(Number)
const {app,url}=await serve(0)
const browser=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const p=await browser.newPage({viewport:{width,height},reducedMotion:mode==='normal'?'no-preference':'reduce'})
const checks=[],errors=[],folder='qa/working/return'
p.on('pageerror',e=>errors.push(e.message))
p.setDefaultTimeout(4200)
await mkdir('qa/reports',{recursive:true})
await mkdir(folder,{recursive:true})
try{
  const wait=async delay=>p.waitForTimeout(mode==='normal'?delay:140)
  const marks=async()=>p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('#pins button[data-place]:not([hidden])')].map(e=>{const m=new DOMMatrix(e.style.transform);return [e.dataset.place,[m.m41,m.m42]]}).filter(([,v])=>v.every(Number.isFinite))))
  function compare(a,b){
    const d=Object.keys(a).filter(k=>b[k]).map(k=>Math.hypot(a[k][0]-b[k][0],a[k][1]-b[k][1]))
    assert.ok(d.length>1)
    return Math.max(...d)
  }
  for(const [layer,id,action] of [['soul','hill','Escape'],['human','shop','browser'],['hueco/noches','espada','folio'],['human/replica','kira-pillar','Escape'],['shadow','sky-stair','browser']]){
    const layerName=layer.split('/').at(-1)
    await p.goto(url+'/#/'+layer)
    await p.waitForSelector('#atlas[data-layer="'+layerName+'"]:not(.article)')
    await p.evaluate(()=>document.fonts.ready)
    await wait(960)
    const initial=await marks()
    await p.locator('#map').focus()
    for(const key of ['ArrowUp','ArrowRight','ArrowRight','Shift+ArrowLeft','+'])await p.keyboard.press(key)
    await wait(833)
    const moved=await marks()
    assert.ok(compare(initial,moved)>2)
    const pin=p.locator('#pins [data-place="'+id+'"]')
    await pin.waitFor()
    await pin.focus();await p.keyboard.press('Enter')
    await p.locator('#atlas[data-subject="'+id+'"]').waitFor()
    await wait(838)
    // This change belongs only to the article.
    await p.locator('#map').focus()
    await p.keyboard.press('ArrowLeft')
    await wait(161)
    if(action==='browser')await p.goBack()
    if(action==='Escape')await p.keyboard.press('Escape')
    if(action==='folio')await p.locator('#folio .back').click()
    await p.waitForSelector('#atlas[data-layer="'+layerName+'"]:not(.article)')
    await wait(962)
    const back=await marks()
    const deviation=compare(moved,back)
    console.log(layer,action,deviation)
    assert.ok(deviation<1.1,layer+' camera moved on return by '+deviation+' px')
    await p.keyboard.press('r')
    await wait(918)
    assert.ok(compare(initial,await marks())<1.1)
    checks.push({layer,id,action,deviation})
  }
  assert.deepEqual(errors,[])
  await writeFile('qa/reports/return-'+engine+'-'+mode+'-'+size+'.json',JSON.stringify({date:new Date(),version:browser.version(),engine,mode,size,checks,errors},null,2)+'\n')
}catch(e){
  await p.screenshot({path:folder+'/'+engine+'-'+size+'-problem.png'})
  throw e
}finally{await browser.close();app.close()}
