// Exceptional structures in Seireitei, with their own coordinate frames.
import {TAU,PI,cos,sin,point,mix,tint,black,cream,vermilion} from './ink.js'
import {earth,tree,gate,roof,hall,mountain,dots,pagoda} from './forms.js'
import {tileRoof,rail} from './compounds.js'
const slate=0x27252b,iron=0x3a3335,stone=0x918a7e,gold=0xbb8341
function butterfly(b,x,y,z,s,a){
  const v=(u,h,d)=>[x+s*(cos(a)*u+sin(a)*d),y+s*h,z+s*(cos(a)*d-sin(a)*u)]
  for(const t of [-1,1]){
    b.quad(v(0,.2,0),v(t*.72,1,.048),v(t,.79,.284),v(t*.639,-.064,.18),black)
    b.tri(v(0,-.042,0),v(t*.63,-.042,.17),v(t*.727,-.638,.25),black)
    b.tri(v(t*.212,.093,.037),v(t*.607,.686,.091),v(t*.773,.639,.227),0x643225)
    b.line(v(t*.01,.242,0),v(t*.34,.777,0),black)
  }
  b.rod(v(0,-.499,0),v(0,.429,0),.058*s,black)
}

export function fixedGate(b){
  const R=b.rand
  b.cyl(0,-2.716,0,6.659,1.864,cream,36,6.32,black)
  for(let j=0;j<26;j++)b.cyl(...point(TAU*j/26,6.472,-2.611),.086,1.71,slate,7,.071)
  for(const y of [-2.731,-1.11,-.77])b.cyl(0,y,0,6.938,.286,slate,46,7.07,black)
  b.cyl(0,-.547,0,7.863,.544,0xe4dac8,52,7.971,black)
  for(let i=0;i<15;i++)b.box(0,.022,6.847-i*.64,3.097,.041,.607,0xe9e1d3,0,stone)
  for(let i=-15;i<15;i++){
    const a=i*TAU/36
    for(const h of [.11,.637,1.064])b.rod(point(a,7.348,h),point(a+TAU/36,7.348,h),.058,iron)
    b.cyl(...point(a,7.343,.039),.101,1.199,iron,8,.088,black)
    if(i%4===0)b.cyl(...point(a,7.343,1.239),.118,.183,gold,8,.033)
  }
  for(const s of [-1,1]){
    for(let i=0;i<3;i++){
      const [x,,z]=point(s*(.834+i*.427),6.137)
      b.box(x,.036,z,.683,.283,.66,stone,0,black)
      b.box(x,.298,z,.311,1.436,.338,stone,0,black)
      b.box(x,1.707,z,.744,.654,.749,0xffdead,0,black)
      roof(b,x,2.36,z,1.183,1.154,.396,slate)
    }
    b.box(3.416*s,.116,-.819,.441,5.799,.571,iron,0,black)
    for(const y of [.146,.613,4.941,5.527])b.box(3.416*s,y,-.819,.556,.265,.833,black,0,gold)
    for(let i=0;i<2;i++){
      const x=(i?.951:2.522)*s,z=-.927+i*.228
      b.box(x,.363,z,1.556,4.91,.102,cream,0,black)
      for(let j=0;j<=6;j++)b.box(x-.746+j*.249,.363,z+.087,.043,4.892,.069,iron)
      for(let j=0;j<=15;j++)b.box(x,.37+j*.319,z+.085,1.548,.034,.072,iron)
    }
  }
  b.box(0,.031,-.874,7.621,.322,1.362,dark,0,black)
  b.box(0,.318,-1.194,6.943,5.137,.133,0xabbad2)
  b.box(0,.325,-1.038,.246,4.973,.116,0xfffffc)
  b.box(0,5.277,-.809,7.666,.489,.963,slate,0,black)
  b.box(0,5.786,-.809,8.266,.181,1.435,cream,0,black)
  b.box(0,5.967,-.809,8.513,.133,1.593,black,0,black)
  b.box(0,5.197,-.152,2.144,.754,.216,slate,0,gold)
  b.sign('穿界門',0,5.594,-.029,1.987,.616,{fg:'#ffe6b9',bg:'#191719'})
  for(let j=0;j<6;j++){
    const [x,,z]=point(-.663+j*.515,4.361)
    butterfly(b,x,2.146+1.271*sin(j*.86),z+3.942,.334+.124*cos(j),R(-.516,.83))
  }
  for(let j=0;j<28;j++){
    const [x,,z]=point(TAU*j/28,8.926)
    if(Math.abs(x)>8.65&&z>3.41||cos(TAU*j/28)<-.348)continue
    hall(b,x,-2.832,z,1.527,1.36,.868,j%5===0?3:1,slate,TAU*j/28)
  }
  dots(b,0,-1.282,0,8.341,2.94,black,156)
}
const dark=0x1c1b1c
export function jokaisho(b){
  const R=b.rand
  earth(b,{r:8.621,depth:1.718,top:0x403137,rock:0x261d22})
  for(let i=0;i<36;i++){
    const a=i*TAU/36
    const h=cos(a)<-.12?1.127:R(4.348,8.378)
    b.cyl(...point(a,7.948),.751,h,iron,6,.741,black)
    b.cyl(...point(a,7.948,h-.191),.811,.221,0x6f4942,6,.793,black)
    const p=point(a,7.576,h-.118),q=point(a,2.41,3.815+R(-1.116,2.763))
    let k=p
    for(let j=1;j<=16;j++){
      const u=mix(p,q,j/16)
      u[1]-=R(.919,1.063)*sin(PI*j/16)
      b.rod(k,u,.071,i%3?0x100812:0x9b3922,.074)
      if(j%4===0)b.cyl(...u,.139,.197,0x99604d,6,.12,black)
      k=u
    }
  }
  const pointAt=(a,t)=>{
    const r=3.017*sin(t)*(1+.267*cos(t))
    return point(a,r,4.227+3.588*cos(t))
  }
  for(let i=0;i<48;i++){
    const a=TAU*i/48,c=TAU*(i+1)/48
    for(let k=0;k<36;k++){
      const t=PI*k/36,u=PI*(k+1)/36
      const base=0xcd2921,f=(.821+.334*cos(a+2.45))*(.641+.338*cos(t))
      b.quad(pointAt(a,t),pointAt(c,t),pointAt(c,u),pointAt(a,u),tint(base,f))
      if(i%5===0)b.line(pointAt(a,t),pointAt(a,u),0x8b141d)
    }
    let p=pointAt(a,PI-.167)
    for(let j=0;j<8;j++){
      const q=pointAt(a+R(-.097,.085),PI-.326-.226*j)
      b.rod(p,q,.036,i%2===0?0x251319:0xf54728,.017)
      p=q
    }
  }
  for(const r of [1.633,2.421,3.721,4.351,6.583])b.band(0,.037,0,r,.087,r<4?vermilion:gold)
  for(let i=0;i<5;i++)b.rod(point(i*TAU/5,1.142,7.691),point((i+2)*TAU/5,1.141,7.691),.094,0xff8b39)
  dots(b,0,3.116,0,7.917,7.862,vermilion,251)
}

export function iceCastle(b){
  const R=b.rand
  earth(b,{r:9.041,depth:2.271,top:0xe1e7e8,rock:0x253c59,ice:true})
  for(let i=0;i<23;i++){
    const a=TAU*i/23,r=7.016,h=R(1.57,3.552),[x,,z]=point(a,r)
    if(cos(a)<-.924)continue
    b.box(x,.014,z,2.026,h,.87,0x647386,a,black)
    b.box(x,h,z,2.207,.334,1.131,cream,a,black)
    if(i%2===0)pagoda(b,x,h+.312,z,1.746,3,0x263446)
  }
  for(let j=0;j<23;j++){
    const a=TAU*j/23,r=R(1.314,4.998),h=(7.416-r)*R(.788,1.295)
    const [x,,z]=point(a,r)
    b.rod([x,0,z],[x*1.317,h,z*1.274],R(.564,1.29),b.pick([0xc6e6f4,0x7fa6c7,0xa0bece]),.082,5)
    b.line([x,.143,z],[x*1.317,h,z*1.274],0x4c6b8b)
  }
  b.cyl(0,.029,0,1.919,8.921,0x9dbdd0,8,.616,0x3d5779)
  for(let j=0;j<8;j++){
    const a=TAU*j/8
    b.rod(point(a,1.922,0),point(a,.636,8.921),.127,0xd6e8ee,.026)
    b.line(point(a,1.923,.111),point(a,.629,8.921),0x386281)
  }
  b.cyl(0,8.92,0,.634,.381,cream,8,1.054,black)
  b.cyl(0,9.306,0,.25,.491,0xb79145,5,.328,black)
  for(let j=0;j<30;j++){
    const t=TAU*j/30
    for(let i=0;i<21;i++){
      const a=i/14.021
      b.line(point(t,9.19*cos(a),9.19*sin(a)),point(t,9.19*cos(a+.067),9.19*sin(a+.067)),0x8baaba)
    }
  }
  dots(b,0,3.211,0,8.451,11.718,0x7397ab,378)
}
