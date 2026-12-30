// Five panoramic woodcuts in the passage directory. Their irregular lines
// are generated once, at display time. Each one opens its corresponding map.
import {seedRandom} from '../art/ink.js'
import {escape as esc,icon} from './icons.js'

const paper='#f7f4eb',ink='#111114',red='#e8391e'
const n=v=>Math.round(v*10)/10
const pt=(x,y)=>n(x)+' '+n(y)
const path=(s,c=ink,a='none',w=0)=>'<path d="'+s+'" fill="'+c+'" stroke="'+a+'" stroke-width="'+w+'"/>'
const line=(x,y,u,v,c=ink,w=1)=>path('M'+pt(x,y)+'L'+pt(u,v),'none',c,w)
const repeat=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('')
const rect=(x,y,w,h,c=ink)=>'<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" fill="'+c+'"/>'
const circle=(x,y,r,c=ink)=>'<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+n(r)+'" fill="'+c+'"/>'
const screen=(x,y,w,h,c,spacing=7)=>'<g>'+repeat(Math.ceil(h/spacing),i=>repeat(Math.ceil(w/spacing),j=>circle(x+j*spacing+(i%2)*spacing/2,y+i*spacing,1.44,c)))+'</g>'
const butterflies=(R,x,y,k=1)=>repeat(k,i=>{
  const u=x+(i===0?0:R(-93,323)),v=y+(i===0?0:R(-82,48)),s=i===0?1:R(.16,.56)
  return '<g transform="translate('+pt(u,v)+') rotate('+n(R(-31,-9))+') scale('+s+')">'+
    path('M0 0C-90 -119 -43 12 -18 3C-42 24 -3 29 0 1C19 37 45 19 19 3C53 11 78 -95 0 0Z')+
    path('M-10 0Q-32 -4 -35 -22Q-23 -14 -10 0M6 2Q26 -13 31 -13Q21 -2 6 2',red)+
    path('M0 4Q-7 -18 -11 -21M0 6Q4 -13 12 -22','none',ink,1.62)+'</g>'
})
function doors(R){
  let p=rect(0,0,1000,440,'#c8c1b5')+screen(0,0,1000,440,'#81786d',9)
  p+=circle(527,206,185,red)+rect(255,56,562,317)+rect(284,80,504,264,paper)
  p+=path('M195 39Q520 62 883 39L864 67H221Z')+rect(224,61,644,13)
  for(const x of [291,618]){
    p+=rect(x,87,154,266)+rect(x+8,95,138,248,'#ebdfca')
    for(let j=0;j<6;j++)p+=rect(x+7+j*27,94,3,249)
    for(let j=0;j<9;j++)p+=rect(x+6,107+27*j,140,j===3?10:3)
    p+=rect(x,294,154,50)
    for(let j=0;j<14;j++)p+=rect(x+9+j*10,299,2,40,'#817565')
  }
  p+=path('M0 291H283V352H799V297H1000V440H0Z')
  for(let j=0;j<104;j++){
    const x=R(0,1000)
    if(x>237&&x<846)continue
    p+=path('M'+pt(x,308)+'l'+pt(R(-38,34),-R(22,155))+'L'+pt(x+15,339)+'Z')
  }
  p+=path('M445 340H619L815 440H268Z',paper)
  for(let i=0;i<9;i++)p+=line(129,352+i*i*1.51,901,352+i*i*1.51,i%2?ink:'#696258',i*.36+.6)
  p+=butterflies(R,524,209,5)
  return p
}
function rift(R){
  let p=rect(0,0,1000,440)+circle(806,83,42,paper)+circle(819,64,42)
  // The friable spirit path narrows at the horizon and breaks into shards.
  for(let i=0;i<55;i++){
    const t=i/54,w=6+127*t*t,x=673-182*t*t+47*Math.sin(7*t),y=177+288*t*t
    const c=R()<.33?'#aaa7a2':paper
    p+=path('M'+pt(x-w*R(.71,1.27),y)+'L'+pt(x+w*R(.69,1.34),y-R(.3,5))+'l'+pt(-R(0,17),3+t*11)+'L'+pt(x-w*.617,y+7*t+3)+'Z',c)
    for(const s of [-1,1]){
      const u=x+s*(w+R(2,1.04*w+27))
      p+=path('M'+pt(u,y)+'l'+pt(s*R(4,35),R(0,8))+'l'+pt(-s*R(1,32),R(2,13))+'Z',c)
    }
  }
  for(let i=0;i<427;i++){
    const x=R(-44,1067),y=R(-40,490)
    if(i%4===1)p+=line(x,y,x+R(1,7),y+.52,paper,R(.51,2.8))
    if(y>81&&y<381)continue
    const k=R(.009,.136)
    p+=line(x,y,x+(652-x)*k,y+(188-y)*k,'#958f94',R(.28,1.6))
  }
  for(const s of [0,1]){
    p+='<g transform="'+(s?'translate(1000 440) rotate(180)':'translate(0 0)')+'">'
    p+=path('M0 57L165 16L273 47L441 13L653 22L786 5L984 39L1000 47V0H0Z',paper)
    p+=repeat(53,i=>{
      const x=R(0,1099)
      return path('M'+pt(x,-2)+'l'+pt(R(-71,69),R(28,91))+'l'+pt(R(-47,48),-87)+'Z')
    })+'</g>'
  }
  return p
}
function pillar(R){
  let p=rect(0,0,1000,440,'#eadbbb')+circle(591,184,157,red)
  for(let i=0;i<125;i++){
    const x=R(-1,1000),y=R(-161,392)
    p+=line(x,y,x,y+R(19,266),i%7===0?ink:paper,R(.444,2.9))
  }
  for(const x of [338,440,714,808])p+=rect(x,0,6,440,'#ab7723')
  p+=path('M460 46H678L659 262L560 379L474 259Z',ink)+path('M474 57H665L642 255L566 356L489 255Z',paper)
  for(let i=0;i<10;i++){
    const x=480+i*19.7
    p+=line(x,52,568+(x-568)*.81,253,i%3?'#a67322':ink,4.2)
    p+=line(568+(x-568)*.81,253,562,359,'#6c4c21',1.87)
  }
  p+=rect(440,34,255,28)+rect(445,43,242,6,'#ac8539')
  p+=path('M469 222H664L651 261H478Z')+rect(481,236,173,7,'#ab8245')
  p+=circle(568,155,52,ink)+circle(568,155,45,paper)
  for(let j=0;j<6;j++)p+='<g transform="rotate('+j*60+' 568 155)">'+path('M568 114L578 137L568 150L558 137Z')+'</g>'
  for(let j=0;j<15;j++){
    const x=R(0,1000)
    if(Math.abs(x-562)<86)continue
    const y=R(308,404),w=R(22,73)
    p+=rect(x,y,w,188)+path('M'+pt(x-14,y)+'l'+pt(w*.5+14,-59)+'l'+pt(w*.5+14,59)+'Z')
    for(let k=0;k<4;k++)p+=rect(x+7+k*w/5,y+10,3,136,'#746556')
  }
  return p
}
function shadow(R){
  let p=rect(0,0,1000,440,'#101623')+circle(579,222,179,'#9fb3c9')
  for(let j=0;j<2;j++){
    if(j)p+='<g transform="translate(0 440) scale(1 -1)">'
    for(let i=0;i<69;i++){
      const x=R(0,1000),w=R(14,56),h=R(21,104)
      const y=219-h,c=j?'#40546d':'#141722'
      p+=rect(x,y,w,h,c)+path('M'+pt(x-5,y)+'l'+pt(w/2+5,-w*R(.27,1.622))+'l'+pt(w/2+5,w*.95)+'Z',c)
      p+=rect(x+w*.596,y+4,4,h*.582,j?'#8ba2b8':'#525361')
    }
    if(j)p+='</g>'
  }
  p+=rect(510,61,137,171,'#f8f9fc')+rect(646,61,29,163,ink)
  p+=rect(572,83,13,121)+rect(539,116,79,14)
  p+=path('M422 219L534 160H651L755 219Z',paper,ink,4)
  for(let j=0;j<16;j++)p+=line(539+j*7,161,456+j*16,219,'#64738a',2)
  p+=path('M483 220H679L649 280H504L523 354H633L606 282H521Z',ink)
  p+=rect(0,219,1000,5,red)
  p+=repeat(270,()=>circle(R(0,1037),R(0,440),R(.45,1.77),paper))
  return p
}
function hell(R){
  let p=rect(0,0,1000,440,'#741915')
  for(let i=0;i<68;i++)p+=rect(i*15,0,14,440,i%2?'#1c1115':'#2e1012')
  p+=path('M0 36H1000V79H0ZM0 374H1000V411H0Z')
  for(let i=0;i<35;i++)for(const y of [57,395])p+=circle(i*31,y,5,'#502420')
  p+=path('M489 0H595L813 440H297Z',ink)+path('M535 0H568L704 440H403Z',red)
  for(let j=0;j<194;j++){
    const y=R(0,440),x=548+R(-1,1)*(18+y*.321)
    p+=line(x,y,x+R(-1.4,3.74),y+R(.5,18),'#f8903c',R(.61,2.615))
  }
  for(const s of [-1,1])for(let j=0;j<34;j++){
    const x=j*31,y=236+s*(x-473)*.248+34*Math.sin(x/281)
    p+='<g transform="translate('+pt(x,y)+') rotate('+(s*13)+')"><ellipse rx="23" ry="'+(j%2?9:18)+'" fill="none" stroke="#100e10" stroke-width="11"/></g>'
  }
  return p
}
const windows={door:doors,rift,pillar,shadow,hell},panels={}
function study(p){
  if(p.kind==='rift')return ['data-layer="void"','Enter the Garganta']
  if(p.kind==='shadow')return ['data-overlap="soul"','Compare the two cities']
  if(p.kind==='door')return p.a==='human'?['data-place="shop-gate"','Urahara’s Senkaimon']:['data-place="fixed-gate"','Seireitei’s Senkaimon']
  if(p.kind==='pillar')return ['data-place="tenchuren"','Inspect the palanquin']
  return ['data-place="gates"','Approach the gates']
}
export function passagePanel(p){
  const art=panels[p.kind]??=windows[p.kind](seedRandom(35271))
  const [action,name]=study(p)
  return '<button class="passage-panel" '+action+' aria-label="'+esc(name)+'">'+
    '<span class="print"><svg aria-hidden="true" viewBox="0 0 1000 440">'+art+'</svg>'+
    '<span lang="ja">'+esc(p.jp)+'</span></span><strong>'+icon(p.kind,17)+esc(name)+icon('next',19)+'</strong></button>'
}
