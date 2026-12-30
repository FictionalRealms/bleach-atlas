import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile,stat,readdir} from 'node:fs/promises'

// The atlas should still be usable after moving or unzipping it.
// No development dependencies are needed for these checks.
const root=new URL('../',import.meta.url)
const site=new URL('public/',root)

test('Documentation and review images all point to included files',async()=>{
  for(const path of ['README.md','DECISIONS.md','SOURCES.md','qa/README.md','qa/CRITIQUE.md']){
    const file=new URL(path,root)
    const text=await readFile(file,'utf8')
    for(const [,href] of text.matchAll(/\]\(([^)]+)\)/g)){
      if(/^https?:/.test(href))continue
      const dest=new URL(href,file)
      assert.ok(dest.href.startsWith(root.href),path+' includes a nonportable link '+href)
      assert.ok((await stat(dest)).size>0,path+' has an empty target '+href)
    }
  }
})

test('Installed map assets, fonts, modules and the worker are local',async()=>{
  const queue=[new URL('index.html',site)],seen=new Set()
  while(queue.length){
    const file=queue.shift()
    if(seen.has(file.href))continue
    seen.add(file.href)
    assert.ok(file.href.startsWith(site.href),'Resource outside public directory '+file.pathname)
    assert.ok((await stat(file)).size>0)
    const ext=file.pathname.split('.').at(-1)
    if(!['html','css','js'].includes(ext))continue
    const source=await readFile(file,'utf8')
    const re=ext==='html'?/(?:src|href)="([^"]+)"/g:
      ext==='css'?/url\(([^)"']+)\)/g:
      /(?:from\s*|import\s*|new URL\()["'](\.[^"']+\.js)["']/g
    for(const [,link] of source.matchAll(re))queue.push(new URL(link,file))
  }
  for(const name of ['art/worker.js','data/locations.js','data/worlds.js','data/clips.js','vendor/three.module.min.js','vendor/three.core.min.js']){
    assert.ok(seen.has(new URL(name,site).href),'Missing required resource '+name)
  }
  for(const dir of ['app/','art/','fonts/']){
    const folder=new URL(dir,site)
    for(const name of await readdir(folder)){
      if(/\.(js|woff2)$/.test(name))assert.ok(seen.has(new URL(name,folder).href),'Unused resource '+dir+name)
    }
  }
})

