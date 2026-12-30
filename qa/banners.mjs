// Probe the actual painted area using model coordinates, independently of
// the button's own dimensions. The adjacent number is tested in doors.mjs.
import assert from 'node:assert/strict'
import {chromium,webkit} from 'playwright'
import {serve} from '../start.mjs'
import {mkdir,writeFile} from 'node:fs/promises'
const [engine='chrome',size='1600x960',suffix='banners']=process.argv.slice(2)
const [width,height]=size.split('x').map(Number)
const {app,url}=await serve(0)
const browser=engine==='chrome'?await chromium.launch({channel:'chrome'}):await webkit.launch()
const issues=[],checks=[]
const out='qa/working/'+suffix+'-'+engine+'-'+size
await mkdir(out,{recursive:true})
try{
  const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
  p.setDefaultTimeout(4900)
  p.on('pageerror',e=>issues.push(e.message))
  await p.goto(url+'/#/soul/soul/council')
  await p.evaluate(()=>document.fonts.ready)
  await p.locator('.standard').first().waitFor()
  await p.evaluate(async()=>{
    const {Renderer}=await import('./app/renderer.js')
    const {standards}=await import('./data/locations.js')
    const old=Renderer.prototype.paint
    Renderer.prototype.paint=function(t){
      const v=old.call(this,t)
      if(this.view.place?.id==='council'){
        window.marks=standards.map(s=>{
          const [x,b,z]=s.xyz,w=s.squad===1?1.897:1.214
          const at=(u,v)=>this.project([x+u*w*Math.cos(s.angle),b+(s.top-b)*v,z+u*w*Math.sin(s.angle)])
          const tests=[at(0,.55),at(-.355,.27),at(.355,.27),at(-.355,.82),at(.355,.82)]
          return {id:s.id,tests}
        })
      }
      return v
    }
  })
  await p.locator('#map').focus()
  for(const [view,keys] of [['front',['r']],['right',['ArrowRight','ArrowDown']],['left',['r','ArrowLeft','ArrowDown']]]){
    for(const key of keys)await p.keyboard.press(key)
    await p.waitForFunction(()=>!!window.marks)
    await p.waitForTimeout(405)
    const points=await p.evaluate(()=>window.marks.map(({id,tests})=>{
      const btn=document.querySelector('.standard[data-place="'+id+'"]')
      const hits=tests.map(({x,y})=>document.elementFromPoint(x,y)?.closest('button')?.dataset.place||null)
      return {id,center:tests[0],corner:tests[3],hidden:btn.hidden,hits: hits.map(h=>h===id),other:hits.map(h=>h!==id?h:null)}
    }))
    const visible=points.filter(t=>!t.hidden)
    const wrong=visible.filter(t=>!t.hits.every(Boolean))
    const center=visible.filter(t=>!t.hits[0])
    const good=visible.reduce((n,t)=>n+t.hits.filter(Boolean).length,0)
    checks.push({view,visible:visible.length,good,total:visible.length*5,wrong})
    console.log(engine,view,good+'/'+visible.length*5,'points,',center.length,'missed centers',wrong.map(t=>t.id).join(' '))
    if(visible.length!==13||wrong.length)issues.push({view,center,wrong})
    const chosen=visible.find(t=>t.id===(view==='right'?'squad-8':'squad-12'))||visible[0]
    const pointer=view==='right'?chosen.corner:chosen.center
    await p.mouse.move(pointer.x,pointer.y)
    await p.waitForTimeout(215)
    await p.screenshot({path:out+'/'+view+'.png'})
    await p.mouse.move(1,1)
  }
  // A small turn can make a rectangular control protrude over its
  // neighbor. Revisit the particular point that used to open Squad 10.
  await p.keyboard.press('r')
  await p.keyboard.press('ArrowRight')
  await p.keyboard.press('ArrowDown')
  await p.waitForTimeout(455)
  const {x,y}=await p.evaluate(()=>window.marks.find(t=>t.id==='squad-8').tests[3])
  await p.mouse.click(x,y)
  await p.locator('#atlas[data-subject="squad-8"]').waitFor()
  await mkdir('qa/reports',{recursive:true})
  await writeFile('qa/reports/'+suffix+'-'+engine+'-'+size+'.json',JSON.stringify({at:new Date(),engine,version:browser.version(),size,checks,issues},null,2)+'\n')
  assert.deepEqual(issues,[])
}finally{await browser.close();app.close()}
