// Gate artwork is vector ink laid over the scene while the destination is
// prepared. The two halves slide past the camera in opposite directions.
import {seedRandom} from '../art/ink.js'

const repeat=(n,render)=>Array.from({length:n},(_,i)=>render(i)).join('')
const path=(d,stroke,width=1,fill='none')=>'<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+width+'" fill="'+fill+'"/>'
const rect=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>'
const svg=(w,h,content)=>'<svg viewBox="0 0 '+w+' '+h+'" width="100%" height="100%" preserveAspectRatio="none">'+content+'</svg>'
const round=n=>Math.round(n*10)/10
function door(){
  const paper='#f5f0e6',ink='#1b191a'
  return svg(820,960,
    rect(0,0,820,960,ink)+
    rect(56,0,716,960,paper)+
    repeat(15,i=>rect(55+51*i,0,2.4,960,'#3d3833'))+
    repeat(16,i=>rect(46,18+i*66,730,3,'#332e29'))+
    repeat(3,i=>rect(48,147+i*330,732,12,ink))+
    repeat(2,i=>rect(210+406*i,0,9,960,ink))+
    rect(0,0,23,960,'#f5f0e6')+rect(789,0,3,960,'#887968')+
    rect(811,0,7,960,'#0d0c0c')+
    repeat(23,i=>path('M'+(53+i*2)+' 0l0 960','#211f1b0e')))
}
function pillar(){
  return svg(820,960,
    rect(0,0,820,960,'#f2eadb')+
    repeat(27,i=>rect(i*31,0,5,960,'#dacaa9'))+
    repeat(5,i=>{
      const x=i*192
      return rect(x-12,0,66,950,'#bba578')+rect(x,0,43,960,'#f9f5e9')+
        repeat(3,j=>rect(x-18,186+j*302,78,29,'#5f4531')+rect(x-20,192+j*302,84,12,'#b78231'))
    })+
    rect(782,0,17,960,'#ac7636')+rect(804,0,6,960,'#3d3026'))
}
function tear(shadow){
  const R=seedRandom(48221),bg=shadow?'#101827':'#0a090c',ink=shadow?'#35506b':'#29262d'
  let content=rect(0,0,2080,560,bg)
  if(shadow){
    for(let j=0;j<85;j++){
      const x=R(105,1948),w=R(25,159),h=R(109,438)
      content+=path('M'+x+' 0l'+round(w*.42)+' '+round(h)+'L'+round(x+w)+' 0Z','none',0,R()<.54?'#19293c':'#132132')
      content+=path('M'+x+' 0l'+round(w*.42)+' '+round(h),ink,1.5)
    }
  }
  // The top edge of a tear consists of hundreds of short, tapered strokes.
  for(let j=0;j<360;j++){
    const x=round(R(40,2040)),y=round(R(-20,86)),d=round(R(28,272)*(1.21-Math.sin(x*Math.PI/2080)*.41))
    const v=round((1040-x)*d/664)
    content+=path('M'+x+' '+y+'l'+v+' '+d+'L'+round(x+R(1.1,6.6))+' '+y+'Z','none',0,j%13===0?(shadow?'#7d9ab3':'#857e86'):ink)
  }
  for(let i=0;i<126;i++){
    const x=round(R(100,1980)),y=round(R(0,312)),d=round(R(2,11))
    content+=path('M'+x+' '+y+'l'+round((1040-x)*d/690)+' '+d,shadow?'#acbacd':'#ccc5bc',.75)
  }
  return svg(2080,560,content)
}
function inferno(){
  const R=seedRandom(9134)
  let content=rect(0,0,820,960,'#271013')
  for(let j=0;j<19;j++){
    const x=j*44
    content+=rect(x,0,39,960,j%2?'#431316':'#371012')+rect(x+43,0,1,960,'#873024')
  }
  for(const y of [151,231,727,806]){
    content+=rect(0,y,820,24,'#160e11')
    for(let k=0;k<14;k++)content+='<circle cx="'+(22+k*59)+'" cy="'+(y+12)+'" r="5" fill="#6c261b"/>'
  }
  for(let j=0;j<2;j++)for(let k=0;k<26;k++){
    const x=k*34,y=(j?922:38)+(j?-1:1)*(156*Math.sin(k/24*2.01)+k*4)
    const angle=(j?-1:1)*(18*Math.cos(k/24*2.01)+7)
    content+='<g transform="translate('+x+' '+round(y)+') rotate('+round(angle)+')"><ellipse cx="0" cy="0" rx="24" ry="'+(k%2?5:13)+'" stroke="#100c0e" stroke-width="8" fill="none"/></g>'
  }
  for(let k=0;k<146;k++){
    content+=path('M'+round(R(0,800))+' '+round(R(0,960))+'l-3 -6','#9e3121',1.3)
  }
  return svg(820,960,content+rect(782,0,34,960,'#160c0d')+rect(817,0,3,960,'#d13920'))
}
function rain(){
  const R=seedRandom(24481)
  let content=rect(0,0,820,960,'#101b27')
  for(let i=0;i<26;i++){
    const y=round(R(-108,891)),w=round(R(36,362)),h=round(R(53,167))
    content+=rect(0,y,w,h,'#172533')+rect(0,y,w,2,'#465664')
    for(let j=0;j<w-20;j+=14)content+=rect(j,y,3,h,'#223547')
    for(let j=13;j<h-6;j+=13)content+=rect(0,y+j,w,1,'#0a1623')
  }
  for(let i=0;i<401;i++){
    const x=round(R(0,834)),y=round(R(-140,960)),d=round(R(15,159))
    content+=path('M'+x+' '+y+'v'+d,i%17?'#41677e':'#8fb5c8',.73)
  }
  return svg(820,960,content)
}

const art={}
export function shutters(kind){
  const paint={door,pillar,rain,rift:()=>tear(false),shadow:()=>tear(true),hell:inferno}
  const design=art[kind]??=paint[kind]()
  return '<div class="wing left">'+design+'</div><div class="wing right">'+design+'</div>'
}
