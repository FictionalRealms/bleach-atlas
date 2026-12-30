import {TAU,PI,cos,sin,point,mix,tint,cream,black,vermilion} from './ink.js'
import {tree,earth,mountain,roof,dots} from './forms.js'

// A separate plate for the film. The levels hang from a single, broken
// length of chain so that they still read as a descent at a low angle.
const coal=0x271e20,bone=0xe4d7b4,ash=0x796454,fire=0xffba32
function ashfall(b,x,y,z,r,depth,n=110){
  const R=b.rand
  for(let j=0;j<n;j++){
    const a=R(0,TAU),d=R(.54,1)*r,[u,h,v]=point(a,d,y-R(.14,depth),x,z)
    const c=b.pick([0x773329,0xc9421e,0xeb9632,0xb49371,0xe4d6bd])
    if(j%5)b.line([u,h,v],[u+.02,h-R(.03,.29),v-.02],c)
    else b.tri([u-.035,h,v],[u+.06,h+.029,v+.04],[u+.012,h-.17,v-.024],c)
  }
}
function blocks(b){
  const R=b.rand,blue=0x3977ad
  const tile=(x,z,side,y=.027)=>{
    b.box(x,y-.21,z,side,.21,side,blue,0,0x93d4dc)
    for(const s of [-1,1])b.line([x+s*side*.41,y+.012,z-side*.45],[x+s*side*.41,y+.012,z+side*.45],0x7dbadb)
  }
  for(let i=-5;i<6;i++){
    for(let j=-5;j<6;j++){
      const d=Math.hypot(i,j),x=i*.698,z=j*.698
      if(d>5.46||Math.abs(i)<1||Math.abs(j)<1||i===-3||j===3)continue
      const h=R(.27,1.24)*(.94+.29*cos(j*.52)),y=R(-.3,.13)
      if(j>=2&&i>=2&&R()<.62)continue
      const w=R(.46,.69)
      b.box(x,y,z,w,h,w,cream,0,0x485368,.55)
      if(R()<.45)b.box(x,y+h+.183,z,w*.78,w*.84,w*.78,0xf7eee0,0,0x858795,.56)
      if(j%2===0)b.box(x,y-.56,z,w*.68,.39,w*.68,0x9bafc2,0,coal)
    }
    for(const [u,v] of [[i,0],[0,i],[i,3],[-3,i]])if(Math.hypot(u,v)<5.67)tile(.698*u,.698*v,.684)
  }
  for(let i=0;i<43;i++){
    const a=R(0,TAU),p=point(a,R(3.26,4.44),R(-1.24,1.7)),s=R(.051,.309)
    b.box(...p,s,s,s,cream,0,black)
  }
  for(let i=0;i<5;i++)tile(3.93+.5*i,.021,.49,-.32*i)
}
function lily(b,x,z,k){
  b.local([x,.037,z],k,-.46,()=>{
    b.cyl(0,.01,0,.84,.14,0x927a75,16,.94,black)
    for(let j=0;j<15;j++){
      const a=j*TAU/15,r=j%2?.95:1.11
      const bottom=point(a,.21,.13),spine=point(a,r,.26),tip=point(a,r*1.23,.51)
      for(const u of [-1,1]){
        const edge=point(a+u*.23,r*.82,.33)
        b.tri(bottom,spine,edge,u===1?0xe6cfbd:0xc7aba3,0x4b3a3e)
        b.tri(spine,tip,edge,u===1?0xf0dec8:0xb99995,0x4b3a3e)
      }
    }
    // Ribs around a stone spike.
    b.rod([0,.18,0],[-.13,1.76,0],.12,0x68332d,.02)
    b.rod([.16,.28,0],[-.29,1.24,-.14],.085,bone,.093)
    for(let j=0;j<6;j++){
      const q=[.11-.053*j,.41+j*.113,0],w=.22+.11*sin(j*.47)
      for(const s of [-1,1]){
        const mid=[q[0]+w*s,q[1]+.035,.09]
        b.rod(q,mid,.042,bone,.03);b.rod(mid,[mid[0]*.75,mid[1]-.096,.26],.03,bone,.012)
      }
    }
    b.box(-.28,1.1,-.04,.312,.27,.36,bone,.14,coal)
    for(const s of [-1,1])b.box(-.3+.075*s,1.188,.129,.089,.093,.05,coal,.14)
  })
}
function lake(b){
  const R=b.rand
  earth(b,{r:4.11,depth:1.15,top:0x6297a6,rock:0x395067,scatter:.08,rough:.013})
  for(let j=0;j<120;j++){
    const a=R(0,TAU),d=R(.13,4.03),x=sin(a)*d
    b.line([x,.022,d*cos(a)],[x+R(.037,.49),.022,d*cos(a)],b.pick([cream,0xb0c7ce,0x294f69]))
  }
  for(const [x,z,k] of [[0,0,1.25],[-2.38,1,.77],[2.58,1.21,.79],[1.81,-1.92,.83],[-1.64,-2.09,.91],[.24,2.9,.67]]){
    lily(b,x,z,k)
    for(let i=0;i<3;i++)b.ring(x,.024,z,k*(1.29+i*.085),0xc7dce1,26,.28,4.27)
  }
  for(let j=0;j<41;j++){
    const a=R(0,TAU),p=point(a,4.12,.015)
    b.line(p,[p[0],-R(.29,1.29),p[2]],0x99d7da)
  }
}
function caldera(b,x,z,r){
  const R=b.rand
  b.cyl(x,0,z,r*1.36,r*.31,0x614239,16,r*.95,black)
  b.cyl(x,.297*r,z,.918*r,.04,fire,24,r*.904,0xed4c0e)
  for(let i=0;i<24;i++){
    const p=point(i*TAU/24,r*.99,r*.21,x,z)
    mountain(b,...p,r*R(.08,.29),r*R(.16,.41),b.pick([coal,0x442627,0x704337]),5)
  }
  for(let i=0;i<12;i++)b.band(x,r*.31+.042,z,r*R(.28,.881),r*.037,b.pick([0xf95312,0xffdc68]),11,R(0,3),R(3.41,6))
}
function craters(b){
  const R=b.rand
  earth(b,{r:4.2,depth:1.28,rough:.05,top:0x39282a,rock:0x251e22,scatter:.26})
  for(let j=0;j<134;j++){
    const a=R(0,TAU),rad=R(2.16,4.2)
    mountain(b,...point(a,rad),R(.19,.84),R(.14,1.21)*(1+.5*cos(a)),b.pick([ash,0x442b2b,coal]),6)
  }
  for(const [x,z,r] of [[-.86,.67,1.39],[1.48,-.88,.91],[-1.8,-1.72,.55],[1.86,1.42,.68]])caldera(b,x,z,r)
  for(let j=0;j<5;j++){
    const x=-1.19+j*.761,z=-2.3+j*.2
    b.box(x,.17,z,.481,.68,.432,0x69231c,0,black)
    roof(b,x,.78,z,.7,.6,.48,0x302128)
    b.box(x,.43,z+.22,.28,.33,.03,fire)
    b.box(x,.43,z+.24,.022,.33,.025,0x592524)
  }
}
function pit(b){
  const R=b.rand
  earth(b,{r:4.03,depth:1.26,top:0xc8aa75,rock:0x432420,scatter:.23})
  for(let j=0;j<37;j++){
    const a=R(-1.37,1.37),p=point(a,R(2.71,3.75))
    b.cyl(...p,R(.34,.72),R(.86,2.17),b.pick([ash,0x693d33,0x3d2624]),7,.32,0x382727)
  }
  for(let j=0;j<17;j++){
    const x=(j-8)*.071,h=R(1.42,2.19),col=b.pick([fire,0xf25819,0xffd357])
    b.rod([x,h,-2.18],[x-.19,.07,-1.03],.058,col,.067,4)
  }
  caldera(b,-.21,.4,1.53)
  for(let j=0;j<6;j++){
    const z=-1.02+.54*j,r=1.83-j*.121
    for(const s of [-1,1]){
      let last=[0,r+.27,z]
      for(let i=1;i<=7;i++){
        const a=PI*.5*i/7
        const p=[s*r*1.15*sin(a),r*cos(a)+.32+(i===7?-.33:0),z+.12*sin(a)]
        b.rod(last,p,.146-i*.007,bone,.139-i*.007,7)
        last=p
      }
    }
    b.cyl(0,r+.21,z,.194,.249,bone,7,.22,coal)
  }
  for(let j=0;j<10;j++)b.cyl(...point(j/10*TAU,3.098),.156,R(.62,1.38),bone,7,.139,coal)
}
function basalt(b){
  const R=b.rand
  earth(b,{r:4.71,depth:1.63,top:0x312226,rock:0x211b20,scatter:.31})
  for(let i=0;i<89;i++){
    const a=i*.618*TAU,r=4.52*Math.sqrt((i+1)/90)
    const [x,y,z]=point(a,r)
    const h=R(.15,1.16)*(.8+cos(a)*.57)+(i>55&&cos(a)>.12?R(.61,1.21):0)
    const w=R(.3,.69)
    b.cyl(x,-.12,z,w,h+.15,b.pick([coal,0x2b1b20,0x491c21]),6,w*.85,0x7a2420,.47)
    const k=x+R(-.09,.09),q=[k,h+.06,z+w*.7]
    b.rod([k+.04,h+.051,z],q,.027,0xff6728,.015)
    b.rod(q,[k-.14,.05,z+w],.028,0xe4311a,.006)
  }
  for(const [x,z,h] of [[.1,1.49,2.49],[-2.23,.61,1.69],[2.73,.34,1.61]])tree(b,x,.15,z,h,bone,true)
}
export function inferno(b,only){
  for(const [i,[x,y,z,draw]] of [[-3.31,5.24,-.91,blocks],[3.22,2.67,-.64,lake],[-3.34,-.19,.51,craters],[3.15,-2.61,.46,pit],[-2.18,-5.14,1.31,basalt]].entries()){
    if(only!==undefined&&only!==i)continue
    b.local([x,y,z],1,0,()=>draw(b))
    ashfall(b,x,y,z,4.3,2.15)
  }
  if(only!==undefined)return
  for(let i=0;i<30;i++){
    const x=.05,y=5.54-i*.391,z=-2.31
    let last
    for(let j=0;j<=14;j++){
      const a=j*TAU/14,r=.149*cos(a),p=[x+(i%2?r:0),y+.286*sin(a),z+(i%2?0:r)]
      if(last)b.rod(last,p,.033,i%2?0xe2b289:0x986457)
      last=p
    }
  }
  for(let j=0;j<65;j++)b.band(0,-5.86,0,b.rand(3.23,9.12),b.rand(.012,.051),b.pick([0x872621,0x511616,vermilion]),16,j*.629,j*.629+b.rand(.06,.81))
  dots(b,0,.5,0,9,11,0xac3a23,185)
}
