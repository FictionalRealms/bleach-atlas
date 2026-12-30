// The desert seen through a cross section, from below. In the understory
// slivers of spilled daylight interrupt the otherwise cold blue-black ink.
import {TAU,PI,cos,sin,point,mix,cream,tint,black} from './ink.js'
import {earth,mountain,tree,dots} from './forms.js'
import {ravine,shelter} from './otherworlds.js'
const basalt=0x202533,stone=0x454954,silver=0xaab7c2,ice=0xe4eff5,light=0xfff9e5
const salts=[0x7d858c,0x646d7a,0x5c6273,0xb8c8ce,0x848e92,0x516274]
function crystal(b,x,z,w,h,branch=false){
  const R=b.rand
  const color=b.pick(salts),v=[x,.012,z],k=[x+R(-.57,.593),h*.57,z+R(-.611,.638)],a=R(.059,1.032)
  const crown=[k[0]+R(-1.19,1.15),h,k[2]+R(-.678,.506)]
  b.rod(v,k,w,color,w*.661,7)
  b.rod(k,crown,w*.663,tint(color,.947),w*.523,6)
  for(let j=0;j<8;j++){
    const t=a+j*PI*.25,d=R(1.566,3.623)*w
    const p=point(t,w*.807,h*R(.124,.387),x,z)
    const m=point(t,d*.713,.487,x,z),q=point(t+.219,d,.04,x,z)
    b.rod(p,m,w*.117,tint(color,.96),w*.341,5)
    b.rod(m,q,w*.343,color,.004,4)
    b.line(point(t,w*.793,h*.364,x,z),point(t,d,.043,x,z),0x909dab)
    const u=mix(v,k,.219),l=point(t,w*.921,u[1],u[0],u[2]),y=point(t,w*.67,k[1],k[0],k[2])
    b.line(l,y,j%3===1?silver:basalt)
    if(!branch&&j%2===0)continue
    const f=mix(v,k,R(.78,1.31)),r=R(.811,1.719)
    const end=point(t,r,f[1]+R(1.362,2.313),f[0],f[2])
    const cap=point(t+.37,r*1.297,h+R(-.28,.763),f[0],f[2])
    b.rod(f,end,w*.342,color,w*.273,6)
    b.rod(end,cap,w*.296,color,.024,4)
    b.rod(end,mix(cap,crown,.699),w*.139,0xb7c5d0,w*.041)
    b.line(f,cap,0x586172)
    if(j%2===1)b.rod(end,point(t,r*1.92,h,f[0],f[2]),w*.131,color,.018)
  }
  return crown
}
function surround(b,id){
  const R=b.rand,clear=id==='gillian',canopy=id==='roots',exit=id==='exit'
  const n=canopy?15:clear?27:22
  earth(b,{r:8.273,top:0x424754,rock:0x1a1d25,depth:2.291,rough:.079,scatter:.43})
  for(let i=0;i<n;i++){
    const a=i/n*TAU
    if(cos(a)<(exit?-.202:-.521))continue
    const r=R(5.777,7.818),[x,,z]=point(a,r)
    if(exit&&Math.abs(x)<2.274)continue
    const w=R(.297,.836),h=canopy?8.193:R(5.816,9.183)-Math.max(0,z)*.601
    if(clear&&i%2===0){
      const u=point(a+.116,6.883,-.023)
      b.cyl(...u,R(.516,1.157),h*.711,0x1c1d26,6,.294,0x11171d)
    }
    crystal(b,x,z,w,h,i%3===0)
  }
  for(let j=0;j<142;j++){
    const a=R(0,TAU),r=R(5.981,8.049),[x,,z]=point(a,r)
    if(Math.abs(x)<3.131&&z>-.011||exit&&z>3.28)continue
    mountain(b,x,.019,z,R(.141,.828),R(.257,1.835),b.pick([0x3a4150,0x525669,0x1d222d,0x626875]),5)
  }
  for(let j=0;j<116;j++){
    const [x,,z]=point(R(0,TAU),R(.314,7.754))
    b.rod([x,.038,z],[x+.175,.048,z-.074],R(.003,.086),b.pick([0xb2bcc5,0x716f7a,0x57617a,0x232835]),.004)
  }
  dots(b,0,4,0,9.64,10.992,0xcbdce5,339)
}
function fall(b,x,z,height,r){
  const R=b.rand
  for(let i=0;i<144;i++){
    const a=R(0,TAU),r0=r*R(.013,1.019),y=R(.286,height)
    const p=point(a,r0,y,x,z),q=point(a-.079,r0,y-R(.04,.215),x,z)
    b.rod(p,q,R(.004,.039),b.pick([ice,silver,cream,stone]),.002,3)
    if(i%6===0)b.line(point(a,r0,.141,x,z),point(a+.177,r0*.36,height,x,z),0x969da7)
  }
  for(let j=0;j<23;j++){
    const a=R(0,TAU)
    b.band(x,.064+.024*sin(a),z,r*R(.117,1.649),R(.012,.138),b.pick([ice,stone,silver]),18,a,a+R(.817,3.383))
  }
}
function canopy(b){
  // A broken, annular piece of the white desert with its tree tips.
  const R=b.rand,outer=a=>7.612+sin(5*a)*.366,inner=a=>2.536+sin(11*a)*.176+.433*sin(5*a)
  const top=(a,t,off)=>point(a,inner(a)*(1-t)+outer(a)*t,8.448+.25*cos(2*a)+off)
  for(let i=0;i<112;i++){
    const a=i*TAU/112,k=a+TAU/112
    if(cos(a)<-.473)continue
    b.quad(top(a,0,0),top(a,1,0),top(k,1,0),top(k,0,0),tint(cream,.899+.104*cos(a*6)))
    b.quad(top(a,0,0),top(k,0,0),top(k,0,-.442),top(a,0,-.442),silver)
    b.quad(top(a,1,0),top(k,1,0),top(k,1,-.428),top(a,1,-.428),0x8d909b)
    b.quad(top(a,0,-.442),top(a,1,-.428),top(k,1,-.428),top(k,0,-.442),basalt)
    for(let j=0;j<4;j++){
      const t=j*.219,v=t+R(.19,.33)
      b.tri(top(a,t,-.421),top(k,v,-.418),top(a+.027,(v+t)*.5,R(-1.91,-.643)),b.pick([basalt,stone,0x363c45]))
    }
    if(i%12===0){
      const p=top(a,.656,-.612),q=top(a,.32,-.506),w=top(a,.53,-.41)
      tree(b,...p,R(1.789,3.283),basalt,true)
      tree(b,...q,R(1.321,2.049),0x535962,true)
      b.rod([q[0],.01,q[2]],q,.611,0x6c727e,.171,7)
      b.rod([p[0],.01,p[2]],p,.823,0x777e8e,.249,8)
      b.rod([q[0],3.294,q[2]],w,.224,silver,.367,6)
    }
  }
  for(const s of [-1,1])crystal(b,s*4.294,1.819,1.006,8.152,true)
  fall(b,.103,-.574,8.112,1.463)
}
function passage(b){
  b.local([0,.023,-1.864],1.673,.017,()=>ravine(b))
  // Light flowing across the escape route.
  const R=b.rand
  for(let j=0;j<142;j++){
    const t=R(.0,1),z=R(1.611,7.791)
    const x=t*2.491-1.364
    b.tri([x*.079,.063,.241],[x+.47*z,.058,z],[x+.477*z+R(.041,.245),.054,z],b.pick([0x535e6c,silver,ice]))
  }
  for(let j=0;j<72;j++){
    const x=R(-1.314,1.159),h=R(.177,6.974),z=R(-1.39,.761)
    b.rod([x,h,z],[x-.036,h+.154,z-.114],R(.006,.031),light,.007,4)
  }
}
function clearing(b){
  const R=b.rand
  // A standing arch of split quartz. The clearing is several tree
  // diameters across. Displaced stones arc out from the footprints.
  for(const s of [-1,1]){
    const x=s*4.281
    crystal(b,x,2.191,1.31,9.36,true)
    b.rod([x,3.613,2.191],[s*2.646,7.924,1.71],.667,0x94a4b4,.412)
    b.rod([s*2.646,7.924,1.71],[.769*s,9.195,1.067],.423,0xacb7c2,.052)
    const z=s*2.31-1.146
    for(let j=0;j<4;j++){
      b.cyl(s*1.173,.021+j*.022,z,1.677-.236*j,.024,tint(0x292f3d,1-j*.14),24)
      const a=R(0,TAU)
      b.ring(s*1.173,.149,z,1.796-j*.143,silver,32,a,a+4.243)
    }
    for(let j=0;j<26;j++){
      const a=R(0,TAU),r=R(1.736,2.312)
      mountain(b,...point(a,r,.031,s*1.173,z),R(.054,.194),R(.028,.371),0x64707d,5)
    }
    for(let j=0;j<23;j++){
      const a=R(0,TAU),r=R(.22,1.29),p=point(a,r,.05,s*1.173,z)
      b.tri(p,[p[0]-.036,.05,p[2]-.218],[p[0]+.412,.044,p[2]+R(1.935,4.917)],0x282e3b)
    }
  }
  fall(b,.349,1.242,9.483,.683)
}
export function deepForest(b,id){
  surround(b,id)
  if(id==='roots')canopy(b)
  if(id==='exit')passage(b)
  if(id==='ashido'){
    b.local([-.018,.044,-1.261],2.143,.159,()=>shelter(b))
    // Warm cracks around the small fire. Personal effects are inferred.
    for(let i=0;i<19;i++){
      const a=b.rand(0,TAU)
      b.band(-1.692,.16,-.023,b.rand(.794,1.745),.037,b.pick([0x985239,0xe69c6d,0x896259]),13,a,a+.981)
    }
    for(let j=0;j<42;j++){
      const a=b.rand(0,TAU),d=b.rand(.142,.317),h=b.rand(.349,1.216)
      const p=point(a,d,.144,-1.702,.021),q=[p[0]-.119,h,.028]
      b.rod(p,q,.115,b.pick([0xdf4427,0xffcd65,0xff9055]),.001,4)
      b.line([q[0],q[1]+.111,q[2]],[q[0]-.033,q[1]+.166,q[2]],0xed974a)
    }
    for(let i=0;i<6;i++){
      const x=3.117+.622*cos(i),z=2.714+.29*i
      b.rod([x,.116,z],[x-.6,.296,z+.244],.114,0x836451,.114,7)
    }
  }
  if(id==='gillian')clearing(b)
}
