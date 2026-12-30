// The section exposes the vertical surface of the current. Every stroke
// follows an independent curve in space. A few fibers escape the main flow.
import {TAU,PI,cos,sin,point,mix,black,cream,tint} from './ink.js'
const deep=0x15131c,iron=0x2b2537,mist=0xb8aad0,glint=0xfffbea,gold=0xd48953
const shades=[0x23202f,0x39324a,0x2d2937,0x252332,0x605475,0x3e374d,0x534b64,0x201e28]
function strip(b,steps,f,col,edge){
  let a,d
  for(let k=0;k<=steps;k++){
    const t=k/steps
    const [p,q]=f(t)
    if(k){
      b.quad(a,d,q,p,col)
      if(edge)b.line(a,p,edge)
    }
    a=p;d=q
  }
}
function passage(b,still){
  const R=b.rand
  // A curling section like a breaking wave, open to one side.
  for(let i=0;i<208;i++){
    const c=b.pick(shades),a=R(-1.92,1.264),w=R(.4,1.92),r=R(4.71,6.57)
    const slope=R(.1,still?.53:1.88),phase=R(0,TAU)
    const delta=R(-2.36,2.36),length=R(9.02,17.01)
    const u=R(.056,.483)
    strip(b,32,t=>{
      const s=t*2-1
      const x=s*length*.54+delta
      const alpha=a+slope*(.318*sin(5.36*t+phase)+.154*s)
      const v=r+.112*sin(t*PI*5+phase)+.041*sin(t*21)
      const h=u*sin(PI*t)
      const vec=(f,m)=>[x,3.837+sin(f)*m*.871,-cos(f)*m+w*.14]
      return [vec(alpha,v),vec(alpha+h,v+.253)]
    },c,i%6===0?mist:deep)
  }
  for(let i=0;i<211;i++){
    const [x,y,z]=[R(-10.1,10.1),R(-2.34,8.45),R(-5.38,4.71)]
    const d=R(.044,.419)
    b.line([x,y,z],[x+d,y+.145*d,z-.081],b.pick([0xb0a2c8,0x59516b,0x756c8c,0x6d6477]))
  }
  for(let i=0;i<35;i++){
    const x=(i-17)*.497,y=.189*cos(.39*x)-.154
    const depth=3.709+R(.074,.37)
    b.box(x,y,1.48,.47,.182,depth,i%4===0?0x4b4556:0x302e3c,0,0x80788e)
    b.box(x,y+.011,1.501,.28,.183,.061,cream)
    for(const s of [-1,1]){
      const z=s*(depth*.5-.101)+1.48
      b.box(x,y+.186,z,.37,.024,.054,mist)
      if(i%3)b.rod([x,y,z],[x-.267,y-R(.261,1.12),z-.079],.069,0x3b374b,.005)
    }
  }
}
function fiber(b,p,q,c,w,fn){
  let l
  for(let j=0;j<=44;j++){
    const t=j/44,pt=fn(mix(p,q,t),sin(t*PI),t)
    if(l)b.rod(l,pt,w,c,w,4)
    l=pt
  }
}
function pin(b,x,y,z){
  for(const s of [-1,1]){
    b.rod([x+s*.252,y,z-.42],[x+s*.233,y,z+1.151],.063,cream,.103,5)
    b.rod([x+s*.234,y,z+1.142],[x,y,z+1.459],.109,glint,.112,5)
    b.rod([x+s*.267,y,z+.698],[x+s*.268,y,z+1.073],.115,0x393140,.122,5)
  }
  b.rod([x,y,z+1.441],[x,y,z+2.127],.192,gold,.219,7)
  for(let i=0;i<4;i++)b.rod([x,y,z+1.513+i*.167],[x,y,z+1.562+i*.167],.204+i*.008,black,.21+i*.008,7)
  for(let j=0;j<49;j++){
    const a=TAU*j/49,d=b.rand(.437,1.295)
    const p=(u,h)=>[x+sin(a)*u,y+cos(a)*u,z+h+.126*sin(9*a)]
    b.rod(p(.127,.53),p(d,.374),.039,b.pick([mist,0x666074,glint,0x473e58]),.002,4)
  }
  for(let i=0;i<3;i++){
    const r=.544+i*.194
    strip(b,50,t=>{
      const a=t*TAU
      const v=h=>[x+cos(a)*h,y+sin(a)*h,z+.42+i*.015]
      return [v(r),v(r-.032)]
    },i===0?cream:0x9386a5)
  }
  return [x,y,z+2.134]
}
export function trainingPassage(b){
  b.shadowless=true
  passage(b,true)
  const R=b.rand
  // Four anchors pin the flow. Copper arcs mark the two rates of time.
  for(const s of [-1,1]){
    for(const i of [0,1]){
      const x=s*(i?5.464:3.873),y=i?2.053:6.294
      const p=pin(b,x,y,-4.532),q=[s*.273,1.516-i*.314,.029]
      fiber(b,p,q,glint,.046,([x,y,z],m)=>[x,y-.436*m,z+.66*m])
      fiber(b,p,q,gold,.017,([x,y,z],m)=>[x,y-.69*m,z+1.04*m])
    }
  }
  b.box(0,.244,-.01,.837,1.421,.432,deep,0,black)
  for(let i=0;i<9;i++){
    const a=i*.654
    b.box(.08*cos(a),.519+i*.122,.04,.881,.093,.476,i%3?gold:mist,.079*cos(a),iron)
  }
  for(let k=0;k<18;k++){
    const a=R(0,TAU),r=R(1.473,3.672),y=.292+Math.pow(R(),2)*1.227
    b.band(0,y,1.241,r,R(.008,.044),b.pick([cream,gold,mist,0x8a5b5e]),46,a,a+R(.81,5.774))
  }
  for(let k=0;k<120;k++){
    const a=k*TAU/120,t=k%10===0,r=2.086
    b.rod(point(a,r,.379,0,1.241),point(a,r+(t?.339:.146),.379,0,1.241),t?.029:.012,t?cream:gold)
  }
  b.cyl(0,.235,2.083,.796,.017,deep,42,.799,mist)
  for(let i=0;i<2;i++){
    const z=1.872+.244*i
    b.box(0,.256,z,.331,.257,.314,0x714c44,0,iron)
    b.rod([-.31,.467,z],[.244,.448,z],.092,black,.067)
  }
  // A calligraphic coil standing up from the floor.
  for(let j=0;j<16;j++){
    const phase=R(0,TAU),r=R(.17,.618)
    strip(b,48,t=>{
      const a=t*9.389+phase,w=r*(.446+t)
      return [[sin(a)*w,1.404+t*R(1.77,1.854),cos(a)*w],
        [sin(a+.254)*w,1.406+t*1.798,cos(a+.254)*w]]
    },j%6===0?glint:0xdf8753)
  }
}
function tornCloth(b){
  const R=b.rand
  // A torn white hem swept up in the black material.
  const panel=(t,k)=>[3.773-7.229*t+.289*cos(k*4+t*6),
    4.934-3.324*t+1.03*sin(6.973*t)+k*(.966+.267*sin(t*8))+.336*cos(k*4+t*13),
    1.128+2.06*sin(t*7.27)-.702*k+.14*cos(7*k)-.265*cos(11*t+k*3)]
  const n=27
  for(let j=0;j<n;j++){
    const u=j/n,length=R(.743,1.113)
    const c=j===2||j===4?iron:tint(glint,.903+.08*cos(j*.92))
    strip(b,49,t=>[panel(t*length,u),panel(t*length,u+.039)],c,j%9?0:0x776e8d)
  }
  for(let j=0;j<43;j++){
    const k=R(.013,.977),d=R(.61,1.119)
    b.line(panel(d,k),panel(d+.031,k),cream)
  }
}
export function flow(b){
  b.shadowless=true
  passage(b,false)
  const R=b.rand
  for(let i=0;i<123;i++){
    const a=R(0,TAU),r=R(.197,1.925),x=R(-7.248,-3.545),y=R(.32,5.288)
    const span=R(.81,1.14),w=R(.073,.389),freq=R(3.981,7.885)
    strip(b,42,t=>{
      const psi=a+freq*t
      const f=sin(t*PI)
      const p=k=>[x+(5.533-x)*t*span,
        y*(1-t)+5.612*t-1.245*sin(PI*t)+k*sin(psi),
        -3.82*(1-t)+1.81*t+1.749*f+k*cos(psi)]
      return [p(r),p(r+w*f)]
    },b.pick([0x1f1d25,0x121018,0x2c273c,0x453c5a,deep,black]),i%12===0?mist:iron)
  }
  tornCloth(b)
}
