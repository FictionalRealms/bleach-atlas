import {TAU,PI,cos,sin,point,mix,tint,cream,black} from './ink.js'
import {earth,mountain,tree,dots} from './forms.js'

// In the Garganta the drawing is a negative. Pale strokes sketch the
// surfaces on the far sides of tears. There is no continuous floor.
const pitch=0x07060b,mist=0xc5b7ce,light=0xfffdf5
const cubic=(a,b,c,d,t)=>mix(mix(mix(a,b,t),mix(b,c,t),t),mix(mix(b,c,t),mix(c,d,t),t),t)
function currents(b){
  const R=b.rand
  for(let i=0;i<284;i++){
    const a=R(-2.4,.56),d=R(.36,2.89),h=R(-2.8,1.86),r=R(7.63,10.17),n=34
    const c=b.pick([0x282435,0x353044,0x675e73,0x43394d,0x221d2b])
    let last
    for(let j=0;j<=n;j++){
      const t=a+j*d/n
      const p=point(t*2,r*sin(1.71+t*.31),h+.38*cos(a+t*2.13)+.7*t)
      if(last&&R()>.69)b.line(last,p,c)
      last=p
    }
  }
  for(let j=0;j<6;j++){
    const a=R(-PI,PI)
    for(let k=0;k<34;k++)b.ring(0,R(-2.87,-1.42),0,R(8.5,10.36),b.pick([0x54475f,0x3f374d,0x2a2935]),15,a+R(0,.45),a+R(.72,1.63))
  }
  for(let j=0;j<2900;j++){
    const p=point(R(0,TAU),R(1,11),R(-3.4,5.48))
    const g=R(.008,j%9?.027:.085)
    const [x,y,z]=p
    b.tri(p,[x+g*.87,y+g*.48,z],[x-g*.23,y-g,z-g*.57],b.pick([cream,mist,0x534b68,0x8e7e9a]))
    if(j%41===0){
      b.line([x-g*2,y,z],[x+g*2,y,z],mist)
      b.line([x,y-g*4,z],[x,y+g*4,z],mist)
    }
  }
}

function footholds(b){
  const R=b.rand
  const path=t=>t<.5?
    cubic([-4.45,.12,5.86],[1.28,-1.35,4.78],[-3.02,.62,1.02],[0,.57,0],t*2):
    cubic([0,.57,0],[2.12,.51,-.33],[6.36,1.34,1.87],[5.35,1.88,-2.89],t*2-1)
  const pos=(t,d,y=0)=>{
    const p=path(t),q=path(t+.001),dx=q[0]-p[0],dz=q[2]-p[2],l=Math.hypot(dx,dz)
    return [p[0]+d*dz/l,p[1]+y,p[2]-d*dx/l]
  }
  // Each new patch of footing crumbles into free spirit particles.
  for(let i=0;i<49;i++){
    const t=i/49,v=(i+R(.68,1.14))/49,r=R(.62,1.17)
    const y=R(-.065,.067),h=R(.064,.26)
    const left=pos(t,-r,y),right=pos(t,r,y-.05),p=pos(v,-r*.95,y+.02),q=pos(v,r+.02,y)
    const a=mix(left,q,.48)
    a[1]+=R(-.08,.088)
    b.tri(left,right,a,0xdcd9ed);b.tri(right,q,a,0xefe9ef);b.tri(q,p,a,0xcac4dc)
    b.tri(left,a,p,0xfaeeef)
    const low=pos(t+.013,0,-h)
    b.tri(left,p,low,0x9687a8);b.tri(q,right,low,0x84779b);b.tri(left,right,low,0x524c65)
    b.line(left,p,cream);b.line(q,right,cream)
    for(let j=0;j<24;j++){
      const k=R(0,1),u=R(-.38,.44),a=R(t,v),d=(j%2?1:-1)*(r+k*k*1.37+u*.4)
      const [x,y,z]=pos(a,d,R(-1,.38)*k)
      const w=R(.032,.301)*(1.143-k)
      b.tri([x,y,z],[x+w,y+w*.41,z+.5*w],[x-.38*w,y+w*.46,z-w],b.pick([light,0xe9e8ff,0xb5a6c5,0xa095ba]))
      if(j%2)b.line(pos(a,d,u*k),pos(a+.011,d,u*k),j%3?0xf1eff4:0x8c80a0)
    }
  }
  for(let j=0;j<88;j++){
    const t=R(0,.87),d=R(-1.43,1.42),v=t+R(.024,.16),h=R(-.56,.19)
    let last
    for(let k=0;k<15;k++){
      const p=pos(t+(v-t)*k/15,d,h)
      if(last)b.line(last,p,j%3?0xab98c7:cream)
      last=p
    }
  }
}
function valley(b){
  const R=b.rand
  earth(b,{y:0,r:2.72,depth:1.84,rough:.125,scatter:.21,rock:0x392e3f,top:0xe9dece,facets:56})
  for(let j=0;j<42;j++){
    const a=R(-1.93,1.91),d=R(1.7,2.67),[x,y,z]=point(a,d)
    const w=R(.26,.73),h=R(.62,2.47)*(1+.25*cos(a))
    b.cyl(x,0,z,w,h,b.pick([0x6a5a54,0xb49483,0xcfc5b2,0xa18f86]),R()<.5?5:7,w*.78,0x39303d)
    b.cyl(x,h-.055,z,w*.84,.099,0xf2e9d5,7,w*.75,0x5b4446)
    for(let i=0;i<3;i++)b.line([x-w*.51+i*w*.43,0,z+w*.73],[x-w*.45+i*w*.36,h*.91,z+w*.58],0x48373a)
  }
  for(let j=0;j<6;j++){
    const a=-1.64+j*.583,p=point(a,1.65,.19)
    b.local(p,.68,a,()=>{
      b.box(0,0,0,.689,1.62,.128,cream,0,black)
      for(const s of [-1,0,1])b.box(s*.34,0,.076,.052,1.77,.079,0x5b1820)
      for(let k=0;k<5;k++)b.box(0,.12+k*.38,.091,.694,.037,.044,0x421816)
      b.box(0,1.72,0,.92,.102,.26,0xaa3028,0,black)
      for(let i=-2;i<=2;i++)b.rod([i*.17,1.728,.16],[i*.17,1.4,.224],.019,cream,.062)
    })
  }
  for(let j=0;j<26;j++){
    const a=R(0,TAU),p=point(a,R(.27,1.26),R(.064,.72))
    b.cyl(...p,.068,.107,light,6,.02)
  }
  // A small edition of the railcar used to cross the void.
  for(const z of [1.16,1.45])b.box(.7,.166,z,3.99,.056,.072,black)
  for(let i=0;i<19;i++)b.box(-1.3+i*.23,.108,1.315,.091,.053,.52,0x67484d)
  b.box(.68,.23,1.303,1.85,.507,.537,0x837461,0,black)
  b.box(.68,.73,1.303,1.941,.105,.66,0x17161d,0,black)
  b.box(.68,.247,1.583,1.837,.068,.06,0xb13820)
  for(let i=0;i<6;i++)b.box(-.031+i*.286,.43,1.579,.206,.186,.047,cream,0,black)
  for(const x of [.02,.23,1.19,1.38])b.cyl(x,.177,1.526,.093,.114,black,6)
}

function posts(b){
  const R=b.rand
  for(const s of [-1,1]){
    const x=1.61*s
    for(let k=0;k<9;k++){
      const u=R(-.544,.54),v=R(-.53,.44)
      const col=b.pick([0x8e6758,0xbb8f70,0xe6b28b,0x8c7371])
      mountain(b,x+u,-.79,v,R(.369,.82),R(.72,1.33),col,7)
      b.cyl(x+u,-2.29,v,.044,1.56,col,6,R(.23,.663))
    }
    b.box(x,.22,0,.347,3.54,.363,0x604336,0,0xd8b598)
    b.box(x+.106*s,.31,.194,.046,3.37,.017,0x311f23)
    for(let j=0;j<4;j++)b.box(x,2.91+j*.148,0,.384,.073,.409,cream,-.04,black)
    b.box(x,3.753,0,.364,.047,.384,0xe0b892)
    for(let j=0;j<13;j++){
      const p=[x+R(-.28,.28),R(-.66,.41),R(.3,.83)]
      b.line(p,[p[0]+s*.12,p[1]+.16,p[2]],cream)
    }
  }
  for(let j=0;j<13;j++){
    const a=R(-1.3,1.31),g=R(.108,.525)
    b.tri([a,1.43,-.014],[a+.041,1.41,.01],[a,1.46+g,0],cream)
  }
  b.line([-1.47,1.43,0],[1.47,1.43,0],mist)
}
function opening(b,vertical){
  const R=b.rand
  const p=(t,d,z=0)=>vertical?[d,t,z]:[t,d+.131*sin(t*2),z]
  const size=vertical?3.2:2.69
  const n=32,points=[]
  for(let j=0;j<=n;j++){
    const u=j/n,t=size*(u*2-1)
    const w=(vertical?1.61:.889)*sin(u*PI)**.78
    const base=.104*sin(t*4.72)+.048*sin(17*t)
    const sides=[base+w*R(.68,1.18),base-w*R(.69,1.23)]
    points.push({u,t,w,sides})
    if(!j)continue
    const q=points[j-1]
    // The distant white sky and a thin, ragged strip of ground.
    b.quad(p(q.t,q.sides[0]),p(q.t,q.sides[1]),p(t,sides[1]),p(t,sides[0]),vertical?0xd4ddea:0xfffcf1)
    for(const side of [0,1]){
      const s=side?-1:1,edge=sides[side],a=p(q.t,q.sides[side],.021),d=p(t,edge,.021)
      const c=p(q.t,q.sides[side]+s*R(.073,.28),.111)
      b.tri(a,c,d,b.pick([0x655e78,0xfaf0dc,0xa897b5]),pitch)
      const h=p(t,edge+s*R(.22,.74),.014)
      b.line(a,h,j%3?0x9a8ba4:0x554c76)
      b.line(p(q.t,q.sides[side]-.015*s,.029),d,black)
      if(j%3===1){
        b.tri(a,p(q.t-.05,q.sides[side]+s*.38,.32),p(t,edge+s*.27,.115),0x51445f)
        b.tri(a,d,p(q.t+.032,q.sides[side]+s*.28,.118),0x17121c)
      }
      for(let k=0;k<7;k++){
        const x=R(q.t,t),y=edge+s*R(.02,1.47),d=R(.013,.087)
        b.tri(p(x,y),p(x-d,y+.028,.14),p(x-.038,y+.118,.073),b.pick([0x675c7e,cream,0x948ba4]))
      }
    }
  }
  if(vertical){
    for(let i=0;i<16;i++){
      const x=R(-1.06,1.14),w=R(.105,.392),h=R(.53,2.12)
      const y=-1.72+.42*Math.abs(x)
      b.box(x,y,.03,w,h,.14,b.pick([0x282733,0x424659,0x565b70]),0,pitch)
      for(let j=0;j<h*4;j++)b.box(x-w*.13,y+j*.212,.111,w*.54,.056,.02,0xd6ccc2)
    }
    b.rod([-.34,-.41,.123],[-.34,1.78,.123],.082,0x962520,.001)
    for(let i=0;i<5;i++)b.line([-.5,.9,.13],[.54,.774+.031*i,.13],0x3b3645)
  }else{
    for(let i=0;i<5;i++){
      const x=(i-2)*.363
      b.cyl(x,-.473,.12,.063,.72+.142*cos(i*3),0x383647,7,.064)
    }
    b.box(.09,-.492,.197,2.11,.229,.144,0xa6a299,0,black)
    b.box(.14,-.493,.301,.207,.28,.144,black)
  }
}
export function voidWorld(b){
  currents(b)
  footholds(b)
  b.local([-4.5,1.22,-4.45],1,-.34,()=>valley(b))
  b.local([-4.43,-.21,5.86],1,-.29,()=>posts(b))
  b.local([5.35,2.92,-2.89],1,-.4,()=>opening(b,true))
  b.local([4.79,1.03,4.34],.96,-.213,()=>opening(b,false))
}
