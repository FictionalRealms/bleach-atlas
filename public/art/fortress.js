import {TAU,PI,cos,sin,point,mix,tint,cream,black} from './ink.js'
import {dots} from './forms.js'
import {layers} from '../data/locations.js'

const navy=0x152030,ink=0x253247,frost=0xeff5fa,silver=0x94a6ba,gray=0x677997
const gold=0xcbb272,blue=0x526ba1,red=0x7f1930
const mark=(b,x,y,z,r,color=navy)=>{
  const v=(a,d)=>[x+sin(a)*d,y+cos(a)*d,z]
  for(let i=0;i<5;i++){
    const a=i*TAU/5
    b.quad(v(a-.11,r),v(a+.11,r),v(a+.59,.18*r),v(a-.59,.18*r),color)
  }
}
function column(b,x,z,h=2.84,w=.155){
  b.box(x,0,z,w*3.09,.16,w*3.09,frost,0,ink)
  b.cyl(x,.13,z,w*1.42,.151,silver,8,w,navy)
  b.cyl(x,.279,z,w,h-.56,frost,10,w*.863,ink)
  b.cyl(x,h-.31,z,w,.172,silver,8,w*1.47,ink)
  b.box(x,h-.16,z,w*3.09,.16,w*3.09,frost,0,ink)
  for(const k of [-.47,.47])b.line([x+k*w,.28,z+w*.89],[x+k*w*.91,h-.31,z+w*.858],gray)
}
function torch(b,x,z,h=.86){
  const R=b.rand
  b.cyl(x,0,z,.18,.139,navy,7,.12,ink)
  b.cyl(x,.1,z,.069,h-.1,navy,7,.047,black)
  b.cyl(x,h,z,.057,.16,gold,8,.159,black)
  for(let i=0;i<8;i++){
    const [u,y,v]=point(i*TAU/8,.073,h+.159,x,z)
    b.rod([u,y,v],[x+R(-.11,.1),y+R(.15,.39),z+R(-.079,.08)],.058,i%2?0xfd6523:0xffce61,.004)
  }
}
function foundation(b,w,d,c=0xe6e7eb){
  b.box(0,-.57,0,w-.289,.57,d-.287,silver,0,navy)
  b.box(0,-.441,0,w-.133,.167,d-.13,ink,0,black)
  b.box(0,-.21,0,w,.21,d,c,0,black)
  for(let j=0;j<15;j++){
    const x=(j-7)*w/16,h=.19+b.rand(.14,.82)
    b.rod([x,-.392,d*.485-.17],[x-.031,-.441-h,d*.453],b.rand(.076,.182),b.pick([navy,gray,silver,frost]),.004,4)
  }
  for(let i=0;i<10;i++){
    const z=(i-5)*d/10,x=(i-5)*w/10
    const clr=c===navy?0x455578:0xb6c1cb
    b.line([-w/2,.009,z],[w/2,.009,z],clr)
    b.line([x,.009,-d/2],[x,.009,d/2],clr)
  }
  for(const s of [-1,1])for(const k of [0,.088]){
    b.box((w*.5-.125-k)*s,0,0,.039,.017,d-.15,gray)
    b.box(0,0,(d*.5-.125-k)*s,w-.18,.017,.039,gray)
  }
}
function windowPanel(b,x,z,w,h){
  const pane=(u,v)=>[x+u*w,v*h,z+.037]
  b.box(x,.1,z,w,.78*h,.066,navy,0,black)
  b.tri(pane(-.5,.78),pane(0,1.04),pane(.5,.78),navy,black)
  for(const s of [-1,1]){
    b.box(x+.467*w*s,.05,z+.052,w*.049,h*.727,.065,frost)
    b.rod(pane(.47*s,.78),pane(0,1.04),.036,frost,.037,4)
    for(let i=0;i<3;i++){
      const k=.064+.124*i
      b.rod(pane(s*k,.787-k*.246),pane(0,.81+k*.242),.012,gold)
      b.rod(pane(s*k,.787-k*.246),pane(s*k,.14),.012,gold)
    }
  }
  for(let j=0;j<3;j++)b.box(x,h*(.18+j*.136),z+.055,w*.96,.023,.034,gold)
  mark(b,x,.604*h,z+.072,w*.28,cream)
}
export function throne(b,ornate,open=false){
  const clr=ornate?navy:frost,seat=ornate?0x243453:0x702031
  foundation(b,4.86,4.72,ornate?navy:0xd0d8e0)
  b.box(0,.014,1.42,1.56,.041,1.81,seat,0,gold)
  for(let j=0;j<7;j++)b.box(0,.034+j*.086,-.694-j*.048,3.41-j*.156,.097,3.046-j*.21,clr,0,ornate?silver:navy)
  b.box(0,.65,-.818,1.018,.42,.932,silver,0,ink)
  b.box(0,1.054,-.816,1.068,.153,.996,seat,0,gold)
  b.box(0,.97,-1.223,1.142,1.25,.221,clr,0,black)
  b.box(0,1.13,-1.089,.82,.923,.056,seat,0,gold)
  for(const s of [-1,1]){
    b.box(s*.464,1.172,-.745,.188,.25,.941,clr,0,ink)
    b.box(s*.464,1.425,-.754,.224,.073,.987,gold,0,black)
    b.box(s*.511,1.151,-1.098,.071,1.18,.107,gold,0,navy)
    b.cyl(s*.511,2.27,-1.098,.081,.297,ornate?frost:gold,5,.006,black)
    for(let j=0;j<2;j++)torch(b,s*(1.51+j*.404),.76+j*1.069,.867+.196*j)
    column(b,s*2,-1.387,3.296)
    if(!ornate&&!open)column(b,s*2,.089,3.296)
  }
  mark(b,0,1.734,-1.034,.277,cream)
  if(ornate){
    for(let j=-6;j<=6;j++){
      const x=j*.092,h=1.03-.13*Math.abs(j)
      b.box(x,2.129,-1.305,.092,h,.143,frost,0,navy)
      b.cyl(x,2.129+h,-1.305,.083,.194,gold,5,.008)
    }
    for(const r of [1,1.22,1.34]){
      let prev
      for(let j=0;j<=80;j++){
        const a=j*TAU/80,q=[sin(a)*r,2.168+r*cos(a),-1.54]
        if(prev)b.rod(prev,q,.019,gold)
        prev=q
      }
    }
  }else if(!open){
    b.box(0,.01,-2.17,4.81,3.06,.282,ink,0,navy)
    for(let j=-2;j<=2;j++)windowPanel(b,j*.876,-1.946,.831,j===0?3.73:3.295)
    for(const s of [-1,1])b.box(s*1.986,3.267,-.79,.396,.17,2.29,frost,0,navy)
  }
}
function table(b){
  foundation(b,4.72,6.32,navy)
  for(const s of [-1,1]){
    b.box(s*1.83,.015,0,.054,.021,5.92,gold)
    for(let j=0;j<7;j++){
      const z=-2.24+j*.746
      b.box(1.29*s,.04,z,.434,.41,.571,gray,0,ink)
      b.box(1.486*s,.21,z,.12,1.01,.601,frost,0,navy)
      b.box(1.247*s,.464,z,.359,.081,.552,0x566897)
    }
    for(let i=-1;i<=1;i++)column(b,s*2.063,i*2.41,2.61,.124)
  }
  for(const z of [-2.22,-.229,2.22])b.box(0,.062,z,1.34,.683,.321,frost,0,ink)
  b.box(0,.702,0,1.76,.079,5.49,silver,0,navy)
  b.box(0,.785,0,1.731,.07,5.436,0xe9f4ff,0,black)
  b.box(0,.856,0,.112,.021,5.269,blue)
  for(let i=-5;i<=5;i++){
    const z=.452*i
    b.line([-.83,.872,z],[.83,.872,z],0x78859c)
  }
  for(let i=-2;i<=2;i++)windowPanel(b,i*.88,-2.986,.859,2.37)
}
function assembly(b){
  foundation(b,5.68,4.608)
  b.box(0,.022,.41,1.68,.026,3.51,blue,0,gold)
  for(let j=0;j<6;j++)b.box(0,j*.113,-1.48-j*.031,4.044-j*.282,.163,2.37-j*.26,frost,0,navy)
  b.box(0,.61,-1.341,1.367,.679,.487,navy,0,black)
  b.box(0,1.31,-1.341,1.516,.054,.61,silver,0,ink)
  mark(b,0,.979,-1.086,.286,cream)
  for(let j=-3;j<=3;j++)windowPanel(b,j*.72,-2.16,.711,2.961)
  for(const s of [-1,1]){
    for(let j=-2;j<=2;j++){
      column(b,2.52*s,j*.965,3.417,.143)
      b.box(2.212*s,1.994,j*.965,.022,1.326,.441,blue)
    }
    b.box(2.52*s,3.38,0,.61,.331,4.726,frost,0,navy)
    for(let j=0;j<6;j++){
      const z=.068+j*.349
      b.box(1.651*s,.078,z,1.244,.09,.093,silver,0,navy)
    }
    torch(b,1.925*s,-.185,1.06)
  }
}

function apartment(b,commander){
  foundation(b,4.59,4.23,commander?0xbecbd7:0xceb5bf)
  b.box(0,0,-1.97,4.52,2.74,.226,commander?ink:0x5b3447,0,navy)
  for(let i=-2;i<=2;i++)windowPanel(b,.794*i,-1.78,.718,2.47)
  for(const s of [-1,1])column(b,2*s,-1.56,2.74)
  const fabric=commander?blue:red
  b.cyl(-.26,.048,.326,1.518,.026,fabric,36)
  for(const r of [1.21,1.34,1.396])b.ring(-.26,.08,.326,r,gold)
  for(let i=0;i<8;i++){
    const t=i*TAU/8
    b.line(point(t,1.22,.082,-.26,.326),point(t+PI*.75,1.22,.082,-.26,.326),silver)
  }
  if(commander){
    b.box(-.51,.09,-.68,.61,.54,.69,ink,0,navy)
    b.box(-.51,.14,-.968,.61,1.17,.114,frost,0,ink)
    for(const s of [-1,1])b.box(-.51+.969*s,.04,.051,.281,.739,.683,navy,0,black)
    b.box(-.51,.77,.044,2.44,.103,.83,frost,0,navy)
    for(let j=0;j<4;j++)b.box(-.114+j*.044,.89+j*.016,.04,.422,.012,.51,cream,j*.124,gray)
    b.box(1.34,0,-1.361,1.08,2.016,.477,navy,0,black)
    for(let j=0;j<4;j++){
      b.box(1.34,.51*j,-1.111,1.08,.066,.481,frost,0,ink)
      for(let k=0;k<7;k++)b.box(.916+.136*k,.51*j+.068,-1.11,.119,b.rand(.211,.41),.247,b.pick([blue,0x796456,gold,cream]),0,navy)
    }
    torch(b,-1.687,1.43,.91)
  }else{
    b.box(-.81,.09,-.55,1.883,.248,2.226,ink,0,navy)
    b.box(-.81,.36,-.55,1.877,.192,2.133,cream,0,ink)
    b.box(-.81,.554,-.18,1.928,.079,1.342,red,0,navy)
    b.box(-.81,.65,-.58,1.94,.033,.181,0xd9a597,0,ink)
    for(const s of [-1,1])b.box(-.81+.449*s,.55,-1.289,.689,.131,.422,cream,s*.14,ink)
    for(const x of [-1.736,.096])for(const z of [-1.59,.4]){
      b.box(x,.143,z,.081,2.01,.078,navy)
      b.cyl(x,2.149,z,.083,.2,gold,6,.026)
    }
    b.box(1.394,.056,-.71,.974,.857,.72,frost,0,navy)
    for(let i=0;i<4;i++){
      b.box(1.394,.133+i*.184,-.332,.894,.144,.069,0x818699,0,navy)
      b.box(1.394,.177+i*.184,-.284,.117,.049,.054,gold)
    }
    b.box(1.339,.917,-.71,.57,.12,.417,frost,.356,black)
    b.cyl(1.321,1.017,-.683,.261,.179,frost,16,.188,navy)
    b.box(1.081,.006,1.19,.691,.381,.546,frost,0,ink)
  }
}
export function suspended(b,stairs=true){
  foundation(b,4.19,3.68,navy)
  const R=b.rand
  b.box(0,.01,-1.69,4.11,2.91,.194,ink,0,silver)
  for(const s of [-1,1]){
    column(b,1.715*s,-1.26,3.17,.179)
    column(b,1.715*s,1.502,3.17,.179)
    b.box(1.731*s,3.17,.064,.622,.232,3.42,frost,0,navy)
    for(let i=0;i<7;i++)b.cyl(s*1.77,.109,-.928+i*.346,.043,3.069,silver,6,.038)
    for(let i=0;i<2;i++){
      const a=[s*(.35+i*.13),i===0?1.92:.46,-.45],v=[s*1.6,i===0?2.69:.26,-1.13]
      b.cyl(...a,.135,.158,0xb68768,8,.121,ink)
      for(let k=0;k<13;k++){
        const q=mix(a,v,k/13),d=mix(a,v,(k+1)/13)
        const r=.048*sin(k*PI*.5),w=.048*cos(k*PI*.5)
        b.rod(q,d,.024,0xad946c)
        b.rod([q[0],q[1]+r,q[2]+w],[d[0],d[1]+w,d[2]-r],.016,silver)
      }
    }
  }
  b.cyl(0,.027,0,.831,.249,silver,24,.795,navy)
  b.cyl(0,.287,0,.754,.011,0x1c3145,24)
  for(let j=0;j<23;j++){
    const x=R(-1.59,1.59),z=R(-1.23,1.64)
    b.rod([x,.064,z],[x+R(-.29,.29),.057,z+.108],.038,0x415885,.02)
  }
  if(stairs)for(let i=0;i<11;i++)b.box(0,-.146-i*.144,1.942+i*.141,1.32,.147,.164,frost,0,ink)
}
function seed(b){
  foundation(b,4.46,4.27,navy)
  const R=b.rand
  for(let i=0;i<91;i++){
    const a=R(0,TAU),r=R(1.34,2.11),h=R(.56,2.36)*(.68+cos(a)*.53)
    const p=point(a,r,.011),q=point(a,r*1.21,h)
    b.rod(p,q,R(.12,.33),b.pick([silver,frost,0x6d9ebd,0xbce6f0]),.001,4)
  }
  for(let i=0;i<6;i++){
    b.cyl(0,i*.13,0,1.29-i*.12,.139,i%2?navy:silver,8,1.16-i*.121,ink)
    b.ring(0,.041,0,1.49+.05*i,0x9edfe7)
  }
  b.cyl(0,.82,0,.042,.81,0x612153,8,.708,black)
  b.cyl(0,1.627,0,.708,.89,0x9d2654,8,.024,black)
  for(let i=0;i<10;i++){
    const a=i*TAU/10,k=point(a,.736,1.626)
    b.rod([0,.887,0],k,.063,0x2d1c37,.036)
    b.rod(k,[0,2.541,0],.036,0x511d44,.057)
  }
  for(const r of [.86,1.11,1.292]){
    let prev
    for(let i=0;i<=72;i++){
      const a=i*TAU/72,q=[r*sin(a),1.659+r*cos(a),r*.351*cos(a*2)]
      if(prev)b.rod(prev,q,.019,0x8bcee7)
      prev=q
    }
  }
}
export function sunGate(b){
  const rim=[.49,.719,.832,1.11,1.23]
  b.local([4.983,.12,3.32],1,.337,()=>{
    b.box(0,.014,0,2.56,.129,.761,silver,0,navy)
    b.box(0,.12,0,2.362,2.438,.177,ink,0,navy)
    for(let i=0;i<48;i++){
      const a=i*TAU/48,t=a+TAU/48
      const q=(a,r)=>[r*sin(a),1.33+r*cos(a),.103]
      for(const [j,r] of rim.entries()){
        b.rod(q(a,r),q(t,r),j%2?.017:.027,j%2?0xe6d9ac:gold)
        if(i%3===1)b.line(q(a,.718),q(a,1.11),gold)
      }
      if(i%2===0)b.tri(q(a,.78),q(t,.79),q(a+.04,1.16),0xc2a366)
    }
    mark(b,0,1.33,.112,.651,frost)
  })
}
const interiors={
  'throne-room':b=>throne(b,false),'yhwach-room':b=>throne(b,true),
  won:table,assembly,quarters:b=>apartment(b,false),jugram:b=>apartment(b,true),
  prison:suspended,seed
}
export function fortress(b,only){
  for(const p of layers.fortress){
    if(only&&p.id!==only)continue
    b.local(p.base,1,0,()=>interiors[p.id](b))
    dots(b,p.base[0],p.base[1]-.41,p.base[2],2.73,1.446,0xbdc8d6,54)
  }
  if(only)return
  const up=(x,y,z,h,d,n,w=1.34)=>{
    for(let j=0;j<n;j++)b.box(x,y+j*h/n-.1,z-j*d/n,w,.127,d/n+.026,frost,0,ink)
  }
  for(const s of [-1,1]){
    b.box(s*3.136,-.19,4.494,1.594,.176,1.13,frost,0,navy)
    b.box(s*3.206,1.127,-1.69,2.48,.166,1.077,silver,0,ink)
    up(s*1.374,1.31,-3.11,1.32,2.41,13,1.36)
    up(s*5.886,.067,1.513,s===1?1.938:1.098,2.442,16)
  }
  up(0,.047,2.648,1.282,1.338,10,2.71)
  for(let j=0;j<17;j++){
    const p=point(TAU*j/17,8.49,-.4)
    b.line(p,[p[0],-1.87,p[2]],gray)
  }
  dots(b,0,2,0,10.31,9.59,0x8fb6d7,266)
}
