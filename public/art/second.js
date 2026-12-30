import {PI,TAU,sin,cos,point,black,cream,mix,tint} from './ink.js'
import {tree,earth,roof,mountain} from './forms.js'
import {platform,paperScreen,cedar,ink,red,flax,gold,soot,paper,side} from './first.js'
const brass=0xd5ae6c,copper=0x986544,ash=0x554a41,night=0x292531
function maple(b,x,y,z,a,r,c){
  // A folded-leaf seal of four maples, designed for this interpretation
  // of the audience chamber.
  const v=(t,d)=>[x+sin(t+a)*d*r,y+cos(t+a)*d*r,z]
  for(let j=-3;j<=3;j++){
    const t=j*.617,tip=v(t,1-Math.abs(j)*.121)
    const origin=[x,y,z+.079]
    for(const s of side){
      const shade=tint(c,(s===1?1.06:.77))
      const e=v(t+s*.294,.277)
      b.tri(origin,e,tip,shade,0x634130)
      b.tri(e,v(t+s*.172,.577),tip,shade)
    }
  }
}
export function audience(b){
  // A low audience floor in front of the relief.
  platform(b,17.852,11.643,0x7b492f)
  for(let i=-3;i<=3;i++){
    for(let j=0;j<3;j++){
      const x=i*2.461,z=j*2.71-1.374
      b.box(x,.018,z,2.43,.079,2.681,0xcab380,0,0x34272b)
      for(const s of side)b.box(x+s*1.123,.1,z,.047,.011,2.674,soot)
    }
  }
  b.box(0,.032,-4.088,17.312,.66,3.211,soot,0,black)
  b.box(0,.668,-4.088,17.48,.114,3.299,gold,0,black)
  b.box(0,.048,-2.387,9.83,.325,.72,cedar,0,black)
  b.box(0,.347,-2.387,9.901,.093,.763,gold,0,ink)
  b.box(0,.633,-5.564,11.021,8.32,.381,0x482e24,0,black)
  b.box(0,1.054,-5.324,9.94,7.591,.143,0x16161e,0,brass)
  b.box(0,8.94,-5.538,12.881,.297,.97,soot,0,black)
  for(const s of side){
    for(let j=0;j<2;j++){
      const x=s*(6.132+j*1.731)
      paperScreen(b,x,.778,-5.584,1.83,7.72,0,0xf0bf6d,0x422627)
    }
    paperScreen(b,8.633*s,.733,-3.143,4.784,7.66,-PI*s/2,0xda994a,0x3c2526)
    b.box(5.19*s,0,-5.132,.51,8.989,.536,0x402c31,0,black)
    for(const y of [.77,1.134,7.915,8.512])b.box(s*5.201,y,-5.132,.626,.182,.695,gold,0,black)
    b.box(0,s===1?8.361:1.185,-5.224,10.27,.093,.179,brass,0,black)
    for(let i=0;i<4;i++){
      const z=i*1.859-1.125
      b.box(s*5.7,.139,z,1.684,.19,1.32,0x36303f,0,ink)
      b.box(s*5.7,.323,z,1.48,.034,1.143,0x574255,0,black)
    }
  }
  for(let j=0;j<4;j++){
    const a=j*PI/2+PI/4
    maple(b,1.898*sin(a),4.781+1.898*cos(a),-5.118,a,1.482,brass)
  }
  // Doubled border, built in relief so its thickness is readable on orbit.
  for(const r of [3.42,3.615]){
    const at=t=>[r*sin(t),4.796+r*cos(t),-5.103]
    for(let j=0;j<58;j++)b.rod(at(j*TAU/58),at((j+1)*TAU/58),r<3.5?.073:.026,brass)
  }
  b.sign('四',0,4.781,-5.093,1.303,1.301,{fg:'#e5b969',bg:'transparent'})
  b.box(0,.779,-3.446,2.516,.217,1.579,red,0,black)
  b.box(0,.995,-3.446,2.224,.12,1.331,0xb83f24,0,ink)
}
function pail(b,x,y,z,r){
  b.cyl(x,y,z,r*.776,r*.964,0xb8874e,16,r,ink)
  b.cyl(x,y+r*.965,z,r*.888,.023,0x514030,16,r*.888,black)
  b.cyl(x,y+r*.989,z,r*.746,.011,0x97cdbb,20)
  for(let k=0;k<2;k++)b.cyl(x,y+r*(.208+.477*k),z,r*(.864+.096*k),r*.066,gold,20)
  for(const s of side)b.rod([x+r*.81*s,y+r*.949,z],[x+r*.61*s,y+1.76*r,z],.057,cedar)
  b.rod([x-r*.643,y+r*1.745,z],[x+r*.643,y+r*1.745,z],.068,cedar)
}
export function bath(b){
  // Heat channels are visible in the cut edge of the floor.
  const water=0x8cc5be
  platform(b,17.682,13.272,0xbc865a)
  for(let k=0;k<14;k++){
    const x=k*1.211-7.952
    b.box(x,-.723,6.682,.521,.423,.119,0x4a362f,0,ink)
    b.rod([x,-.486,6.698],[x,-.486,6.841],.191,0xd55d21,.168,11)
    b.rod([x,-.486,6.841],[x,-.486,6.858],.114,0xffb648,.115,10)
  }
  for(let i=-2;i<3;i++)paperScreen(b,i*3.519,0,-6.478,3.515,5.813,0,0xeedcb8,0x5e412f)
  b.box(0,5.751,-6.418,17.824,.312,.631,cedar,0,black)
  // Overlapping pools of cool pigment, a rim of granite.
  b.cyl(-1.417,0,-.516,5.356,.781,ash,44,5.306,black)
  b.cyl(-1.417,.768,-.516,4.956,.062,water,64)
  b.band(-1.417,.835,-.516,4.898,.351,0x40777b)
  for(let i=0;i<26;i++){
    const p=point(i*TAU/26,5.06,.211,-1.417,-.516)
    b.cyl(...p,b.rand(.722,1.05),b.rand(.824,p[2]<-2?2.437:1.177),b.pick([0x84786c,0x504d46,0x5c554f,0x8e8382]),6,b.rand(.493,.836),0x3a3131)
  }
  for(let j=0;j<82;j++){
    const [x,y,z]=point(b.rand(0,TAU),b.rand(.146,4.477),.835,-1.417,-.516)
    b.line([x-.149,y,z],[x+b.rand(.173,.583),y,z],b.pick([cream,0xb9dfc9,0x67acb0]))
  }
  // Open timber spout projects past the rim. Steam is drawn in broken
  // contours so it cannot hide the water behind it.
  b.box(-5.839,.029,-3.865,.9,3.497,.937,cedar,0,black)
  b.box(-4.895,3.177,-3.864,3.297,.182,1.074,copper,0,ink)
  for(const s of side)b.box(-4.895,3.326,-3.863+.5*s,3.378,.278,.128,cedar,0,black)
  b.box(-4.922,3.348,-3.856,3.376,.113,.835,water)
  for(let j=0;j<14;j++){
    const z=-4.243+j*.056
    b.path([[-3.347,3.458,z],[-3.117,3.412,z],[-2.939,3.223,z],[-2.832,.837,z]],b.pick([0xbae4da,cream,0x76b8bc]))
  }
  for(let i=0;i<4;i++)b.ring(-2.816,.845,-3.78,.372+.16*i,cream,29,-.34,4.702)
  for(let j=0;j<15;j++){
    const x=b.rand(-4.024,1.557),z=b.rand(-2.668,1.038),p=[]
    for(let i=0;i<13;i++)p.push([x+.176*sin(.562*i+j),1.263+.21*i+.376*cos(j),z+.068*cos(i*.276)])
    b.path(p,j%2?cream:0xafd3ce)
  }
  for(const i of [0,1]){
    const z=-2.179+4.108*i
    b.box(6.147,.008,z,2.738,.851,1.258,cedar,0,ink)
    b.box(6.147,.826,z,2.834,.208,1.431,0xd8aa68,0,ink)
    b.box(6.004,1.042,z,1.355,.163,.957,cream,0,ink)
    b.box(6.367,1.211,z,1.357,.119,.964,flax,.12,ink)
    pail(b,5.173,.022,z+1.439,.623)
  }
  tree(b,-7.413,.012,-2.418,7.184,0x415d47)
}


export function nest(b){
  const lake=0x294552,slate=0x525159
  earth(b,{r:9.676,depth:1.758,rough:.036,top:lake,rock:0x2c2930,facets:104})
  for(let j=0;j<129;j++){
    const [x,y,z]=point(TAU*b.rand(),b.rand(1.614,9.141),.05)
    b.line([x-.311,y,z],[x+.312,y,z],b.pick([0x455c63,0x416982,0x577888]))
  }
  // The ward sits behind the moat. One cell is sealed within an otherwise
  // open cave. Cut one side away so the chains can be seen from the bridge.
  b.local([0,0,-3.516],1,0,()=>{
    b.cyl(0,-.07,0,5.282,.544,ash,46,4.951,black)
    b.cyl(0,.466,0,4.99,.086,slate,57,4.936,ink)
    for(let j=-21;j<=21;j++){
      const a=2.633*j/21,[x,,z]=point(a,4.862)
      b.cyl(x,.372,z,.823,b.rand(4.15,7.216),b.pick([0x746a6a,0x665359,0x45404a,0x514651]),6,b.rand(.372,.846),0x1d1d21)
    }
    for(let j=-14;j<=14;j++){
      const a=2.733*j/14,[x,,z]=point(a,5.654)
      b.box(x,.06,z,1.233,7.517,.277,0xcbbba3,a,ink)
      for(const y of [1.418,3.582,5.697])b.box(x,y,z,1.253,.096,.36,0x766861,a,ink)
      roof(b,x,7.447,z,1.286,.872,.308,ink,a)
      b.box(x+.529*cos(a),.21,z+.529*sin(a),.128,7.137,.383,night,a,black)
    }
    // One barred alcove, iron cuffs and a tarnished chain.
    b.box(-.147,.29,-2.551,4.396,4.229,2.342,0x17171d,0,ink)
    for(let j=-8;j<=8;j++)b.box(j*.258,.401,-1.225,.069,4.216,.091,0x78737b,0,black)
    for(const y of [.667,2.258,4.329])b.box(0,y,-1.152,4.343,.142,.189,night,0,black)
    for(let j=0;j<16;j++){
      const i=j/15,x=-1.957+3.869*i,y=2.655-1.081*sin(i*PI)
      b.rod([x,y,-1],[x+.298,y-.216*cos(i*PI),-1],.061,j%2?ink:gold,.043)
    }
    b.local([0,0,2.131],1,0,()=>{
    for(const s of side){
      b.box(s*2.558,.468,3.526,.583,5.548,.673,0x32252c,0,black)
      b.box(s*2.41,4.614,3.584,2.13,.336,.674,cedar,0,black)
      b.cyl(s*1.88,3.057,3.619,.349,.944,0xe46623,15,.36,ink)
      for(let k=0;k<6;k++)b.cyl(s*1.88,3.155+k*.151,3.619,.374,.024,ink,14)
      b.rod([s*1.88,4.014,3.619],[s*1.88,4.619,3.619],.031,ink)
    }
    b.box(0,5.72,3.618,6.338,.45,.779,soot,0,black)
    roof(b,0,6.021,3.577,7.21,1.562,.544,ink)
    b.sign('蛆虫の巣',0,5.865,4.092,3.236,.907,{fg:'#d9c7a0',bg:'#151419'})
    for(const s of side)for(const h of [.742,1.24,5.626])b.box(s*2.558,h,3.526,.686,.152,.785,gold,0,black)
    })
  })
  for(let j=0;j<28;j++){
    const z=.51+.316*j,y=.521+.39*sin(j/27*PI)
    b.box(0,y,z,3.253,.196,.308,tint(0x896143,b.rand(.61,1)),0,ink)
    for(const s of side){
      const x=s*1.461
      if(j%4===0)b.box(x,.041,z,.169,y+1.153,.167,cedar,0,black)
      b.rod([x,y+1.105,z-.166],[x,y+1.105+.045*cos(j/27*PI),z+.171],.064,cedar)
    }
  }
}

