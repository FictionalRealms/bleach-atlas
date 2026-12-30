import {tower,outpost} from './desert.js'
import {cleaner,binding} from './thresholds.js'
import {TAU, PI, cos,sin,point,mix,tint,black,cream,vermilion} from './ink.js'
import {tree,dots,earth,mountain,crescent} from './forms.js'
export {noches} from './noches.js'
const chalk=0xf7f5ec,night=0x111216,coal=0x27262a
export function hueco(b){
  const R=b.rand
  earth(b,{depth:2.18,rough:.08,rock:0x1c1b20,top:0xe8e5da})
  // Uneven alluvial dunes deflect around the fortress, with broken lines on the crests.
  const H=(a,r)=>.001+Math.max(0,r-4)*Math.max(0,Math.min(1,(9.7-r)/1.39))*(.077*sin(a*9+r*.91)+.095*cos(4*a-r*.54)+.17)
  const n=b.detail?184:104
  for(let i=0;i<n;i++){
    const a=i/n*TAU,v=(i+1)/n*TAU
    for(let j=0;j<10;j++){
      const r=4+j*.57,s=r+.57
      const A=point(a,r,H(a,r)),B=point(v,r,H(v,r)),C=point(v,s,H(v,s)),D=point(a,s,H(a,s))
      const k=(H(a,s)-H(a,r))*(.28+sin(a-1)*.4)+(H(a,r)-H(v,r))*.23
      b.quad(A,B,C,D,tint(chalk,Math.min(1.04,.978+k*.65)))
      if(R()<.21&&j>3)b.line(A,B,0x998f83)
    }
  }
  for(let i=0;i<41;i++){
    const a=R(0,TAU),r=R(6,9.4)
    const [x,y,z]=point(a,r,H(a,r)-.12)
    if(i%3===0)tree(b,x,y,z,R(.9,2.44),b.pick([0x434246,0x323339,0x969595]),true)
    else mountain(b,x,y,z,R(.21,.71),R(.11,.48),0x807b72,5)
  }
  // Dome with a white curtain wall. Five towers pierce the false sky.
  b.cyl(0,0,0,4.45,.91,chalk,72,4.45,0x535057,.62)
  for(let j=0;j<16;j++){
    const a=j/16*PI/2,v=a+PI/32
    b.cyl(0,.91+2.38*sin(a),0,4.45*cos(a),2.38*(sin(v)-sin(a)),tint(chalk,.84+.16*sin(a)),72,4.45*cos(v),false,.66+.34*sin(a))
  }
  for(let j=0;j<6;j++){
    const a=.1+j*.17
    b.ring(0,.91+2.39*sin(a),0,4.45*cos(a),0xb2afaa)
  }
  for(let j=0;j<25;j++){
    const a=j*TAU/25,[x,,z]=point(a,4.66),r=R(.29,.5),h=R(.6,1.75)
    b.cyl(x,.02,z,r,h,chalk,12,r,black,.55)
    if(j%2===0){
      b.cyl(x,h,z,r*1.09,.084,coal,12)
      b.cyl(x,h+.084,z,r,.35,cream,12,r*.75,0x565253)
    }
  }
  for(let i=0;i<5;i++){
    const a=(i+.1)*TAU/5,[x,,z]=point(a,2.4)
    const h=[5.7,4.6,3.83,4.49,5.02][i]
    b.local([x,1.188,z],1,a,()=>tower(b,h-1.188,[.463,.392,.361,.45,.393][i],i))
  }
  for(let j=0;j<74;j++){
    const a=j*TAU/74
    if(Math.abs(a-PI)<.257)continue
    const h=1.154+.145*sin(a*23)
    b.box(...point(a,4.484),.392,h,.353,chalk,a,b.detail&&0x736d67)
    if(j%2===0)b.box(...point(a,4.495,h),.431,.087,.393,night,a)
  }
  b.box(0,0,4.9,1.96,1.77,.48,cream,0,black)
  b.box(0,0,5.2,.91,1.46,.12,black)
  if(b.detail){
    for(const s of [-1,1]){
      b.box(s*.934,.013,4.936,.229,1.871,.521,chalk,0,black)
      b.box(s*.966,1.616,4.947,.257,.086,.562,coal,0)
      b.box(s*.493,.032,5.172,.053,1.428,.137,coal,0)
    }
    b.box(0,1.766,4.945,2.136,.197,.645,chalk,0,black)
    for(let k=0;k<7;k++)b.box(0,.011,5.24+.402*k,.934,.076,.35,0xddd8cf,0,0x928e84)
  }
  b.local([-6.663,.419,-3.436],.226,.336,()=>outpost(b,true))
  b.local([6.162,.643,-3.895],.274,.321,()=>outpost(b))
  if(b.detail)tree(b,-3.1,.39,7.2,2.57,0x39373a,true)
  dots(b,0,-1,0,10.1,3.9,night,128)
}
export function shelter(b){
  const R=b.rand
  for(let j=0;j<29;j++){
    const a=R(-1.91,1.91),d=R(1.41,2.26),h=1.93+.74*cos(a)+R(0,.94)
    b.cyl(...point(a,d),R(.44,.784),h,b.pick([0x45424e,0x626470,0x535662,0x383741]),6,.416,0x262733)
  }
  for(const s of [-1,1]){
    b.rod([1.13*s,.02,.49],[.672*s,1.834,.361],.541,0x727381,.409)
    b.rod([1.34*s,.01,-.61],[1.086*s,2.15,.02],.727,0x636576,.561)
    b.rod([1.11*s,.04,.743],[.53*s,1.751,.585],.057,0xcfcdbf,.086)
    b.rod([1.1*s,.08,.75],[1.9*s,.01,1.19],.026,0x979486)
  }
  b.box(0,0,-.84,1.916,1.93,.31,0x131217)
  b.cyl(0,1.757,-.31,1.62,.511,0x434657,8,1.38,black)
  b.cyl(-.27,2.191,-.389,1.341,.394,0x6f7180,8,1.15,0x242934)
  for(let j=0;j<43;j++){
    const x=R(-1.18,1.36),v=R(.681,1.369)
    b.rod([x,2.15,v-.31],[x+.274,1.89,v+.21],.029,0x535361,.007)
  }
  // Memorial swords mark the path into the shelter.
  for(let i=0;i<6;i++){
    const s=i%2?1:-1,x=1.39*s+R(-.24,.26),z=.947+Math.floor(i/2)*.493,h=R(.75,1.27)
    b.rod([x,.027,z],[x-.139,h,z],.022,0xd9d9df,.048)
    b.rod([x-.139,h,z],[x-.19,h+.281,z],.04,0x1c1921,.045)
    b.rod([x-.297,h-.027,z],[x+.024,h+.022,z],.033,0x322f32)
  }
  for(let j=0;j<8;j++){
    const x=sin(j*.5)*.254,z=-.1+j*.339
    b.cyl(x,0,z,.264,.044,0x8f8b86,6,.197)
  }
  for(let j=0;j<10;j++){
    const p=point(j*TAU/10,.332,.044,-.69,.719)
    b.cyl(...p,.103,.13,0x686a76,6,.073,black)
  }
  b.cyl(-.69,.042,.719,.23,.039,0xff7a31,11)
  for(let j=0;j<14;j++){
    const h=R(.14,.36)
    b.rod([-.69+R(-.21,.21),.058,.719+R(-.13,.13)],[-.69,h,.746],.043,b.pick([0xe45128,0xffae4a]),.011)
  }
}
export function ravine(b){
  const R=b.rand
  for(const s of [-1,1]){
    for(let i=0;i<6;i++){
      const x=(i*.451+.74)*s,z=i*.238,h=(6-i*.611)*R(.911,1.1),col=b.pick([0x525865,0x626e77,0x454450,0x616573])
      const a=[x-.167*s,0,z],u=[x-.26*s,h,z+.11]
      b.rod(a,u,i===0?.243:.419,col,.37,5)
      for(let j=0;j<3;j++)b.line([a[0]+.09*j,.43,z+.34],[u[0]+.07*j,h-.02,z+.38],0x191923)
    }
    for(let j=0;j<11;j++){
      const x=s*R(.54,2.37)
      mountain(b,x,.015,R(.54,1.62),R(.25,.64),R(.411,1.98),0x495461,6)
    }
  }
  b.box(0,0,-.48,1.628,5.296,.594,0x242935)
  for(let j=0;j<19;j++){
    const a=j/19,u=(j+1)/19
    const p=t=>[.13*sin(t*14)-.036,t*4.818+.18,-.14],q=p(a),r=p(u)
    const v=p(a),w=p(u)
    v[0]-=.261*sin(PI*a);w[0]-=.261*sin(PI*u);q[0]+=.164*sin(PI*a);r[0]+=.164*sin(PI*u)
    b.quad(q,r,w,v,lightBlue)
  }
  for(let j=0;j<58;j++){
    const x=R(-.25,.093),w=R(.023,.152),z=R(.54,3.76)
    b.tri([x,.041,.036],[x+w,.043,.042],[x+.36*z,.048,z],b.pick([0x606777,0xc7dce9,0xe6e8ea]))
  }
}
const lightBlue=0xf4fbff

export function forest(b){
  const R=b.rand
  earth(b,{rough:.072,depth:3.6,top:0x42444d,rock:0x090a0c})
  for(let i=0;i<68;i++){
    const a=R(0,TAU), r=R(3.7,9.63),[x,y,z]=point(a,r)
    if(z>3.16&&Math.abs(x)<5.881||z>-.17&&Math.hypot(x+4.5,z-3.5)<2.657)continue
    if(z>-5.48&&Math.abs(x-(5.2-.187*(z+4.5)))<1.553)continue
    const h=R(3.21,8.9),w=R(.19,.56)
    const p=[x+R(-1.1,.91),h,z+R(-1,1)]
    const c=b.pick([0x718087,0xd4d8d6,0x8d949c,0x42434b,0x788291])
    b.rod([x,0,z],p,w,c,w*.53,7)
    for(let j=0;j<5;j++){
      const angle=a+j*TAU/5
      const q=point(angle,w*R(2,4),.02,x,z)
      b.rod([x,h*.17,z],q,w*.59,c,.02,5)
      const f=mix([x,y,z],p,R(.52,.87)),u=point(angle,R(.73,2),f[1]+R(.53,1.85),f[0],f[2])
      b.rod(f,u,w*.46,c,.094)
      b.rod(u,[u[0]+R(-1,1),u[1]+1.44,u[2]+R(-.35,.43)],.108,c,0)
    }
  }
  for(let i=0;i<140;i++){
    const a=R(0,TAU),r=R(2,9)
    const p=point(a,r)
    if(Math.hypot(p[0]+4.5,p[2]-3.5)<2.98||Math.hypot(p[0]-5.2,p[2]+3.45)<2.5)continue
    mountain(b,...p,R(.16,.56),R(.25,.91),0x555461,5)
  }
  b.local([-4.5,.025,3.5],1,-.282,()=>shelter(b))
  b.local([5.2,.06,-4.5],1,.27,()=>ravine(b))
  dots(b,0,3,0,8.64,10,cream,420)
}
function slideGate(b,x,y,z,w,h){
  const c=0x242224
  for(const s of [-1,1]){
    b.box(x+s*w*.52,y,z,w*.086,h,.34,c)
    b.box(x+s*w*.331,y,z,w*.325,h,.12,0xfffaf0)
    for(const side of [-1,1]){
      for(let j=0;j<=4;j++)b.box(x+s*w*(.17+j*.08),y,z+.083*side,.032,h,.017,c)
      for(let j=0;j<=8;j++)b.box(x+s*w*.333,y+j*h*.125,z+.076*side,w*.33,.045,.02,c)
    }
  }
  b.box(x,y+h,z,w*1.26,.29,.71,black)
  b.box(x,y+h+.28,z,w*1.38,.105,.85,cream)
  b.box(x,y,z,w*1.28,.18,.75,black)
}
function vortex(b){
  const R=b.rand
  // Torn concentric brushstrokes on a receding helix, framing the Senkaimon.
  const plane=(a,r,d)=>[r*cos(a)*1.18,1.12+r*sin(a)*.82,d]
  for(let i=0;i<141;i++){
    const a=R(0,TAU),r=R(3.72,7.42),len=R(.5,2.27),sw=R(.032,1.3),z=R(-1.33,.31)
    const c=i%9===0?0x646170:b.pick([0x18161e,0x0f0e11,0x212029,0x0e0d0f,0x141114])
    let u,v
    for(let j=0;j<=17;j++){
      const f=j/17,t=a+f*len,th=r+sin(f*4+a*6)*.36+R(-.068,.068)
      const p=plane(t,th,z-f*1.3),q=plane(t,th-sw*sin(f*PI),z-f*1.3)
      if(j)b.quad(u,v,q,p,c)
      u=p;v=q
    }
    for(let j=0;j<3;j++){
      const a2=a+R(-.1,.1),r2=r+R(.55,2.95)
      b.line(plane(a2,r2,z),plane(a2+.046,r2-.097,z),c)
    }
  }
  for(let i=0;i<48;i++){
    b.tri([0,1.12,-1.5],plane(i/48*TAU,5,-1.5),plane((i+1)/48*TAU,5,-1.5),night)
  }
  slideGate(b,.97,-2.2,2,7.96,6.33)
  for(let i=0;i<12;i++){
    b.box(.97,-2.22-i*.138,2.68+i*.32,5.7+i*.08,.15,.37,i%2?0x86818a:cream,0,black)
  }
}
export function dangai(b){
  if(!b.detail){vortex(b);return}
  const R=b.rand
  const p=(u,a,r)=>[u*.2+cos(a)*r,2.96+sin(a)*r,u]
  for(let i=0;i<210;i++){
    const a=R(0,TAU),d=R(-9.2,-3.62),end=R(3.2,8.3),t=R(.025,.22),w=R(3.54,5.12),v=R(.1,.36)
    const k=b.pick([0x1c1a23,0x15131b,0x1d1a22,0x4b4658,0x3e384b,0x343141])
    let l
    for(let j=0;j<=20;j++){
      const f=j/20,u=d+(end-d)*f,g=a+f*v*1.64,r=w+.17*sin(f*11+a*2)+R(-.04,.04)
      if(sin(g)+cos(g)*1.24>.35 && u>-8)break
      const q=p(u,g,r),s=p(u,g+t*sin(f*PI),r+.06)
      if(l){
        b.quad(l[0],l[1],s,q,k)
        b.line(l[0],q,i%5===0?0xb5a8bf:0x100f12)
      }
      l=[q,s]
    }
  }
  for(let i=0;i<33;i++){
    const u=i*.5-8.2
    b.box(u*.2,.012,u,3.15,.125,.46,0x353440,0,0x86859a)
    for(const s of [-1,1])b.box(u*.2+s*1.37,.14,u,.067,.04,.39,cream)
  }
  for(let j=0;j<19;j++){
    const u=R(-7.3,7)
    for(const s of [-1,1]){
      const a=[.2*u+s*1.47,.25,u],q=[.2*u+s*3.05,.3,u+.21]
      b.line(a,q,0xada3b4)
    }
  }
  slideGate(b,1.46,.12,7.55,4.96,5.72)
  slideGate(b,-1.56,.12,-7.75,4.4,5.74)
  cleaner(b)
  for(let i=0;i<160;i++){
    const u=R(-9,9),r=R(4,5.2),a=R(0,TAU)
    b.line(p(u,a,r),p(u+.51,a+.051,r),0x514d5e)
  }
}
export {voidWorld} from './garganta.js'

export function chain(b,f,n,w,c=black){
  const N=b.detail?14:10
  for(let i=0;i<n;i++){
    const p=f(i/n),u=f((i-.5)/n),v=f((i+.5)/n)
    let l
    for(let j=0;j<=N;j++){
      const a=TAU*j/N
      const q=p.map((k,t)=>k+.68*(v[t]-u[t])*cos(a))
      q[i%2?1:2]+=w*.5*sin(a)
      if(l)b.rod(l,q,w*.132,c,w*.131,4)
      l=q
    }
  }
}
export function hell(b){
  const R=b.rand
  earth(b,{r:8.79,depth:4.65,rough:.14,top:0x301313,rock:0x1c1012})
  for(let i=0;i<180;i++){
    const a=R(0,TAU),r=R(4.73,9.15)
    if(cos(a)<-.22&&Math.abs(sin(a))<.63)continue
    const [x,y,z]=point(a,r)
    if(b.detail&&(Math.hypot(x+4.791,z-3.46)<2.031||Math.hypot(x-4.44,z-2.82)<2.251))continue
    mountain(b,x,y,z,R(.44,1.47),R(.81,4.16)*(1+.55*cos(a)),b.pick([0x251317,0x211317,0x432126,0x4d1316,0x151215]),6)
  }
  for(let j=0;j<75;j++){
    const a=R(0,TAU)
    b.band(0,.025,0,R(2,8.1),R(.03,.31),b.pick([0xff6c28,0xb31c10,0xf83d11]),12,a,a+R(.1,1.1))
  }
  for(let i=0;i<9;i++)b.box(0,.03*i,i*.59,6.2,.13,.58,0x221819,0,0x8f291c)
  // Twin doors, ropes, ribs and a narrow break in the seal.
  b.box(0,.19,-.4,6.74,8.21,.49,0xff521e)
  for(const s of [-1,1]){
    b.box(s*1.8,.21,0,3.31,7.63,.47,0xc61e15,0,black)
    b.box(s*3.65,0,0,.52,8.52,1.03,0x221115)
    b.box(s*3.65,8.49,0,.74,.29,1.33,0x211417)
    for(let i=0;i<10;i++){
      const x=s*(.23+i*.34)
      b.box(x,.26,.28,.045,7.58,.054,0x511412)
    }
    for(const y of [.32,1.1,7.2,7.6])b.box(s*1.86,y,.33,3.52,.21,.13,0x261013)
    b.box(s*1.71,2.65,.35,.28,3.43,.33,0x120e0e)
    for(let i=0;i<6;i++)for(const t of [-1,1]){
      const y=3.36+i*.38,a=1.68*s
      b.rod([a,y,.58],[a+t*(.57+i*.099),y-.32,.68],.18,0x211617,.035)
    }
    b.cyl(s*1.68,5.72,.53,.49,1.04,0x231418,8,.91)
    b.cyl(s*1.68,6.76,.53,.91,.47,0x1b1214,8,.49)
    for(const t of [-1,1])b.box(s*1.68+t*.31,6.3,1.27,.26,.16,.12,0xff5515)
    chain(b,t=>[s*(.11+t*9.96),3.54-3.1*sin(t*PI)+1.67*t,.74+t*2.83],22,.45)
    chain(b,t=>[s*(.2+t*10.56),2.72+4.5*t-2*sin(t*PI),1.3-3.19*t],21,.49)
  }
  b.box(0,7.86,0,8.7,.46,1.24,0x130f12)
  b.box(0,8.3,0,9.66,.22,1.56,0x211012)
  chain(b,t=>[-4+t*8,5.65-2.25*sin(t*PI),1.18],16,.59)
  b.cyl(0,2.73,1.02,.38,1,0xdf3618,8,.39,black)
  if(b.detail)binding(b)
  dots(b,0,2,0,9.5,9,0xe4341e,275)
}
