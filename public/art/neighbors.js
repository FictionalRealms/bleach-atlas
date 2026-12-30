// The towns on either side of Karakura and a separate, paired London inset.
import {TAU,PI,point,sin,cos,tint,mix,seedRandom,black,cream,vermilion} from './ink.js'
import {earth,roof,tree,gate,hall,dots,mountain} from './forms.js'
const blue=0x374854,gold=0xc79152
function clockFace(b,x,y,z,r){
  const p=(t,d,h=0)=>[x+sin(t)*r*d,y+cos(t)*r*d,z+h]
  for(let i=0;i<60;i++){
    const a=i*TAU/60
    b.tri(p(0,0),p(a,1),p(a+TAU/60,1),0xfff1cd)
    b.line(p(a,1,.007),p(a+TAU/60,1,.007),black)
    b.line(p(a,.937,.007),p(a,i%5===0?.692:.865,.007),black)
  }
  for(const [a,h] of [[.46,.86],[4.47,.641]])b.rod(p(0,0,.013),p(a,h,.013),r*.061,black,r*.034,4)
}
function clock(b,stone,metal){
  const dark=tint(stone,.47)
  b.box(0,0,0,1.823,7.774,1.856,stone,0,black,.82)
  for(let i=0;i<4;i++)b.local([0,0,0],1,PI*i/2,()=>{
    for(let j=-2;j<=2;j++){
      b.box(.314*j,.631,.937,.173,4.724,.041,dark)
      b.box(.314*j,4.034,.955,.129,1.124,.043,0x202331)
      b.box(.314*j,2.139,.955,.143,.918,.046,0x29242d)
    }
    b.box(0,5.832,.946,1.759,1.842,.13,metal,0,black)
    clockFace(b,0,6.746,1.025,.806)
    for(const s of [-1,1]){
      b.box(s*.864,0,.933,.148,8.397,.156,stone,0,black)
      b.cyl(s*.864,8.397,.933,.119,1.113,gold,5,.008)
    }
    for(let j=0;j<5;j++)b.box(0,.284+j*1.196,.941,1.887,.068,.087,0xffdf99)
  })
  for(const y of [.018,5.514,5.65,7.61,7.76])b.box(0,y,0,2.164,.17,2.135,stone,0,black)
  b.cyl(0,7.912,0,1.426,1.631,metal,4,.914,black,.38,PI/4)
  b.cyl(0,9.539,0,1.039,.744,stone,4,.986,black,.42,PI/4)
  b.cyl(0,10.303,0,1.178,1.846,metal,4,.108,black,.36,PI/4)
  b.cyl(0,12.122,0,.107,.796,gold,7,.011)
}
function kiosk(b,x,z){
  b.box(x,.018,z,.648,1.413,.679,0xc21a16,0,black)
  b.box(x,1.425,z,.71,.122,.736,vermilion,0,black)
  b.cyl(x,1.537,z,.471,.143,0xb71c15,4,.307,black,.55,PI/4)
  for(let j=-1;j<=1;j++)for(let k=0;k<6;k++){
    b.box(x+j*.166,.14+k*.179,z+.345,.136,.149,.019,0x39282b)
    b.box(x-.33,.14+k*.179,z+j*.166,.043,.139,.136,0x31252c)
  }
  b.box(x,1.234,z+.35,.469,.11,.027,cream)
}
function london(b,reverse){
  const R=seedRandom(58137)
  const stone=reverse?0xbfc8d0:0xd7b875,slate=reverse?0x242438:0x374443
  const brick=reverse?[0x9f9bae,0xadadb3,0xd1c5bf]:[0x865341,0xa66b48,0xbc9271]
  earth(b,{r:9.089,rough:.051,top:reverse?0x75748a:0x988e82,rock:reverse?0x151526:0x27242c,depth:2.376,facets:56,scatter:.48})
  // Water, a shallow-arched bridge and an embankment on both sides.
  for(let i=-13;i<13;i++){
    const x=i*.59,f=u=>3.174+.029*u*u
    const a=f(x),c=f(x+.59)
    b.quad([x,.028,a-1.243],[x+.59,.028,c-1.243],[x+.59,.028,c+1.156],[x,.028,a+1.156],reverse?0x657596:0x74939b)
    for(const s of [-1,1])b.box(x+.295,0,(a+c)*.5+s*1.217,.613,.219,.146,stone,Math.atan((c-a)/.59),black)
    for(let k=0;k<4;k++)b.line([x,.049,a+k*.492-.89],[x+R(.114,.441),.049,a+k*.492-.91],cream)
  }
  for(const x of [-3.773,.227,4.224]){
    b.box(x,.329,3.41,1.442,.211,4.811,0x534b43,0,black)
    for(const s of [-1,1]){
      b.box(x+s*.716,.53,3.41,.098,.22,4.711,stone,0,black)
      b.box(x,.047,3.319+s*.831,1.658,.411,.442,stone,0,black)
      for(let j=-2;j<=2;j++){
        b.cyl(x+s*.71,.73,3.29+j*.941,.043,.436,black,6)
        b.cyl(x+s*.71,1.154,3.29+j*.941,.088,.169,0xffdc86,7)
      }
    }
  }
  b.local([-3.228,.083,-1.731],.827,.091,()=>clock(b,stone,slate))
  for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){
    const x=j*1.744,z=k*1.883
    if(k===4||Math.hypot(x,z)>8.315||z>1.46&&z<5.522||Math.hypot(x+3.2,z+1.73)<1.53||x===0||Math.abs(x-1.744)<.1&&z===0)continue
    if(k===3&&(j%2===0||Math.abs(j)<3)){
      tree(b,x,.069,z+.801,R(.667,1.341),0x465445)
      continue
    }
    const h=R(1.312,3.494)*(k===3?.36:1),w=R(1.216,1.603),d=1.52
    const c=brick[Math.floor(R(0,3))]
    b.box(x,.067,z,w,h,d,c,0,black,.81)
    roof(b,x,.059+h,z,w*1.091,d*1.11,R(.449,1.33),slate)
    const rows=Math.round(h/.759)
    for(let row=0;row<rows;row++){
      b.box(x,h*(row+.264)/rows,z+d*.499,w*1.063,.077,.142,stone)
      for(let u=-1;u<=1;u++){
        b.box(x+u*.372,h*(row+.343)/rows,z+d*.513,.216,.339,.043,R()<.133?0xf9bd6b:0x191b26)
      }
    }
    b.box(x+.448,h+.19,z-.366,.248,.858,.33,c,0,black)
    b.box(x+.448,h+1.006,z-.366,.314,.11,.389,black)
  }
  // Matching buildings on both sides. Change the light, preserve the plan.
  b.local([3.37,.097,-3.412],.5,-.113,()=>clock(b,stone,slate))
  kiosk(b,1.662,.492)
  for(const dir of [-1,1]){
    const x=dir*3.458,z=6.721
    b.box(x,.092,z,2.173,.672,.561,0xc02d23,0,black)
    for(const y of [.266,.542])for(const side of [-1,1]){
      b.box(x,y,z+.282*side,2.051,.148,.034,0x1d272a)
      for(let i=0;i<6;i++)b.box(x-.8+.33*i,y,z+.301*side,.024,.143,.021,cream)
    }
    b.box(x,.434,z+.303,.916,.103,.044,cream)
    for(const a of [-1,1])b.rod([x+a*.716,.171,z-.366],[x+a*.716,.171,z+.334],.137,black,.137,8)
  }
  for(const s of [-1,1])for(let i=0;i<6;i++)tree(b,s*.541,.084,-6.179+i*1.359,R(1.026,1.791),reverse?0x29423f:0x526638)
  if(reverse)for(let i=0;i<93;i++){
    const a=R(0,TAU)
    b.line(point(a,R(5.328,7.5),4+2*sin(a*2.1)),point(a+.02,R(5.47,7.62),4+2*sin(a*2.1)),0xffaf5f)
  }
  dots(b,0,-1.12,0,9.31,2.546,slate,134)
}
export function coin(b){
  const R=b.rand,copper=0xbd7434,light=0xffe1a3
  const p=(r,j,z)=>[r*cos(j)+1.367*z*.23,r*sin(j)+.026*z*z,z]
  const rim=(t,u)=>p(.467+u**3*5.974,t,-8.15+11.518*u)
  for(let k=0;k<74;k++){
    const a=TAU*k/74,u=a+TAU/74
    for(let i=0;i<26;i++){
      const s=i/26,r=(i+1)/26
      const side=k%2===0?(i<21?0x745132:copper):i<21?0x52382b:0x85552e
      b.quad(rim(a,s),rim(a,r),rim(u,r),rim(u,s),side)
      if(k%2===0)b.rod(rim(a,s),rim(a,r),.024,i>21?light:0xe69c4a,.029,3)
    }
    for(const [r,n] of [[1,.083],[.981,.041],[.969,.035],[.936,.061],[.711,.027]])b.rod(rim(a,r),rim(u,r),n,light,n,5)
    b.rod(rim(a,.948),rim(a,.979),.039,0xe8bb62,.042,4)
    if(k%6===0)b.rod(rim(a,1),p(R(6.852,7.493),a,3.337),.051,0xffbd52,.014)
  }
  for(let i=0;i<200;i++){
    const a=R(0,TAU),r=R(.61,4.366)
    b.rod(p(r*.374,a,-3.621),p(r,a,3.722),.029,i%3?0xffad4b:cream,.006,3)
  }
  for(let i=0;i<88;i++){
    const a=R(0,TAU),r=R(6.557,8.132)
    b.line(p(r,a,3.315),p(r,a+.036,3.315),gold)
  }
}
export function front(b,key){london(b,key==='reverse')}

// Naruki's industrial roofs and Kagamino's lower neighborhoods.
function block(b,x,z,w,d,h,c,lit){
  b.box(x,0,z,w,h,d,c,0,black)
  b.box(x,h,z,w+.055,.076,d+.059,0xd2c9b6,0,black)
  b.box(x+.16*w,h+.059,z-.18*d,.29*w,.136,.36*d,c,0,black)
  const m=Math.max(2,Math.floor(h/.31))
  for(let j=0;j<m;j++){
    const y=(j+.612)*h/m
    b.box(x,y,z+.501*d,.861*w,.081,.016,j%3===0&&lit?0xffb641:0x1b2533)
    b.box(x-.504*w,y,z,.016,.086,d*.843,0x222633)
    for(let k=-2;k<=2;k++)b.line([x+k*w/6,y,z+.501*d+.023],[x+k*w/6,y+.103,z+.501*d+.023],0xb6b3ad)
  }
}
export function naruki(b){
  const R=b.rand
  earth(b,{r:4.034,rough:.045,top:0x656974,rock:0x232634,depth:1.952,facets:63,scatter:.261})
  for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){
    const x=j*.788,z=k*.771
    if(Math.hypot(x,z)>3.601||Math.abs(z-.369)<.56||Math.abs(x-.364)<.42||Math.hypot(x+.941,z-1.23)<.866||Math.hypot(x-1.934,z-1.69)<1.042||Math.hypot(x-1.469,z+2.192)<1.027)continue
    const h=R(.395,1.014)+Math.max(0,1-Math.hypot(x+1,z+1.832)*.26)*R(1,2.86)
    block(b,x,z,.632,.648,h,b.pick([0xbac0c8,0x989da4,0xe4ded3,0xb0afa9]),R()<.29)
    if(h>2.2||R()>.7){
      b.cyl(x,h+.055,z,.023,.62,black,4)
      for(let i=0;i<3;i++)b.box(x,h+.419+i*.091,z,.383,.025,.023,black)
    }
  }
  b.box(0,.047,0,.647,.029,7.837,0x2d3744,0,black)
  b.box(0,.044,.367,7.91,.037,.49,0x2d3744,0,black)
  for(let j=-7;j<=7;j++){
    b.line([0,.085,j*.519],[0,.085,j*.519+.312],cream)
    b.line([j*.519,.086,.38],[j*.519+.24,.086,.38],cream)
  }
  block(b,-.951,1.347,1.39,.975,1.454,0xd8d4c6,false)
  b.box(-.951,.012,1.914,1.147,.478,.145,black,0,black)
  b.sign('XCUTION',-.951,.306,1.997,.987,.166,{bg:'#16171a',fg:'#fff1ce'})
  block(b,1.47,-2.121,1.334,1.252,2.2,blue,false)
  b.cyl(1.28,2.282,-2.237,.171,.391,0xc3beab,9,.17,black)
  for(let j=0;j<54;j++){
    const x=R(.57,2.418),y=R(2.36,3.129),z=R(-2.913,-1.396)
    b.line([x,y,z],[x-.091,y+.259,z],0x708693)
  }
  b.local([1.949,.025,1.647],.536,0,()=>{
    b.box(0,0,0,2.913,1.344,1.856,0xe0ccb4,0,black)
    roof(b,0,1.343,0,3.12,2.1,.838,0x52272a)
    for(let j=0;j<4;j++)b.cyl((j-1.5)*.691,.021,1.034,.057,1.529,cream,6,.062,black)
    b.box(0,.066,.956,.63,1,.267,0x502128)
  })
  for(let i=0;i<6;i++)tree(b,-2.8+i*.862,.095,2.42,.462,0x343f3d)
}
export function kagamino(b){
  const R=b.rand
  earth(b,{r:3.716,rough:.061,top:0xc8c1a6,rock:0x354038,depth:1.751,facets:69,scatter:.32})
  for(let i=-8;i<=8;i++){
    const a=i*.183
    mountain(b,...point(a,2.725),R(.617,1.173),R(.941,2.231),b.pick([0x424740,0x4a5448,0x5b6353]),9)
  }
  for(let j=-4;j<=4;j++)for(let k=-1;k<=4;k++){
    const x=j*.713,z=k*.725
    if(Math.hypot(x,z)>3.323||Math.abs(z-1.12)<.441||Math.abs(x+.665*z)<.261)continue
    if(z<-.01&&j<=0)block(b,x,z,.601,.584,R(.78,1.993),0xe3e2d9,false)
    else{
      const h=R(.28,.679)
      b.box(x,0,z,.544,h,.494,cream,0,black)
      roof(b,x,h,z,.68,.62,.314,b.pick([0x6d3931,0x36373a,0x414f53]))
    }
  }
  b.box(0,.008,1.124,6.822,.036,.612,0x5d5c5b,0,black)
  b.box(0,.025,0,.42,.026,6.964,0x5d5c5b,.583,black)
  for(let j=-7;j<=7;j++)b.box(j*.456,.066,1.137,.263,.027,.039,cream)
  for(let j=0;j<33;j++){
    const [x,,z]=point(R(-1.429,1.056),R(1.6,2.648))
    tree(b,x,.254,z,R(.592,1.487),0x383d34)
  }
  b.cyl(1.624,.093,-.454,.143,3.023,0xddd9c5,8,.094,black)
  for(let j=0;j<5;j++)b.cyl(1.624,1.323+j*.362,-.454,.144,.138,0xb9321d,8)
  b.box(-.451,.077,.79,1.267,.053,.066,black)
  for(const t of [-1,1])b.box(-.451+t*.416,.047,.776,.059,.446,.063,black)
  b.box(-.451,.362,.78,1.218,.317,.058,0x1f4038,0,black)
  b.sign('鏡野市',-.451,.509,.815,.944,.213,{bg:'#1c4438',fg:'#f6f2e7'})
}
export function beyond(b){
  b.local([-5.491,0,2.523],1,0,()=>naruki(b))
  b.local([5.371,0,2.483],1,0,()=>kagamino(b))
  for(const s of [-1,1])b.local([s*3.983,1.434,-5.482],.311,0,()=>london(b,s===1))
  b.local([-.09,1.523,-4.324],.128,1.165,()=>coin(b))
  for(const s of [-1,1]){
    const p=[s*1.371,.066,2.527]
    for(let j=0;j<6;j++)b.line([p[0]+s*.152*j,.066,2.527],[p[0]+s*(j+.541)*.152,.066,2.527],0x756658)
  }
  // The east and west directions continue beyond the town map.
  b.line([-1.362,.066,2.527],[1.362,.066,2.527],0x756658)
  b.cyl(0,.02,2.527,.082,.141,vermilion,7)
}
