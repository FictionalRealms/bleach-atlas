import {PNG} from 'pngjs'
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
const [key,word,cols='2',size='740']=process.argv.slice(2)
const base='qa/working/'+key+'/'
const files=readdirSync(base).filter(n=>n.endsWith('.png')&&(!word||new RegExp(word).test(n))).sort()
if(!files.length)throw new Error('No matching screenshots in '+base+' for '+word)
const imgs=files.map(n=>PNG.sync.read(readFileSync(base+n))),w=+size,h=Math.round(w/imgs[0].width*imgs[0].height)
const image=new PNG({width:cols*w,height:h*Math.ceil(imgs.length/cols)})
imgs.forEach((q,i)=>{
 const dx=(i%cols)*w,dy=h*Math.floor(i/cols)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const index=((dy+y)*image.width+dx+x)*4
   let j=0,r=0,g=0,b=0
   for(let v=Math.floor(y*q.height/h);v<Math.floor((y+1)*q.height/h);v++){
   for(let u=Math.floor(x*q.width/w);u<Math.floor((x+1)*q.width/w);u++){
    const p=4*(v*q.width+u)
    r+=q.data[p];g+=q.data[p+1];b+=q.data[p+2];j++
   }}
   image.data[index]=r/j;image.data[index+1]=g/j;image.data[index+2]=b/j;image.data[index+3]=255
 }
})
writeFileSync('qa/working/'+key+'-contact.png',PNG.sync.write(image))
