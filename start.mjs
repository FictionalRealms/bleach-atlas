// Zero-install loopback server. Nothing outside public/ is served.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { resolve, sep, extname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('./public', import.meta.url))
const types = {
  '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.json':'application/json',
  '.svg':'image/svg+xml', '.woff2':'font/woff2', '.txt':'text/plain', '.png':'image/png'
}
export function serve(port=4173) {
  const app=createServer(async(req,res)=>{
    try {
      const url=new URL(req.url,'http://127.0.0.1')
      const path=resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname))
      const ext=extname(path)
      if (!['GET','HEAD'].includes(req.method)||!path.startsWith(root+sep)||!types[ext]) throw 404
      const body=await readFile(path)
      res.writeHead(200,{'Content-Type':types[ext]+(/html|css|js|txt|svg/.test(ext)?'; charset=utf-8':''),
        'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin',
        'Content-Security-Policy':"default-src 'self'; base-uri 'none'; frame-ancestors 'none'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; frame-src https://www.youtube-nocookie.com; object-src 'none'",
        'Cache-Control':/fonts|vendor/.test(path)?'max-age=3600':'no-cache'
      })
      res.end(req.method==='HEAD'?null:body)
    } catch {res.writeHead(404);res.end('Not found')}
  })
  return new Promise((ok,fail)=>{
    const start=p=>app.listen(p,'127.0.0.1')
    app.on('listening',()=>ok({app,url:'http://127.0.0.1:'+app.address().port}))
    app.on('error',e=>{if(e.code==='EADDRINUSE'&&port!==0)start(0);else fail(e)})
    start(port)
  })
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const {url}=await serve(Number(process.env.PORT??4173))
  console.log('\n  BLEACH    /    Realm Atlas\n\n  Open '+url+'\n  Press Control-C to stop.\n')
}
