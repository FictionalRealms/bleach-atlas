import {black,cream,PI,TAU,point,sin,cos,mix,tint} from './ink.js'
import {gold,red,side,ink,paper,cedar} from './first.js'

const iron=0x3c3840,brass=0xd9a662,rust=0x833a22,steel=0x617080
function die(b,r,y,c,n=48){
  b.cyl(0,y,0,r,.223,c,n,r,black)
  b.cyl(0,y+.223,0,r*.981,.093,tint(c,.691),n,r*.982,black)
}
function aperture(b){
  // Progressively recessed blades wind toward the dark mouth of the gun.
  const at=(a,r,z)=>[r*sin(a),4.146+r*cos(a),z]
  b.rod([0,4.146,2.226],[0,4.146,4.014],3.271,0x2b2527,3.147,61)
  b.disc(0,4.146,4.021,3.152,0x18151a,64,black)
  b.disc(0,4.146,4.029,3.061,0xc29963,64)
  b.disc(0,4.146,4.038,2.947,0x302b30,64)
  for(let j=0;j<18;j++){
    const a=j*TAU/18,u=a+TAU/18
    for(let k=0;k<4;k++){
      const ring=(v,n)=>at(v+.143*n,2.874-.239*n,4.083-.009*n)
      b.quad(ring(a,k),ring(u,k),ring(u,k+1),ring(a,k+1),tint(0x676065,.919-.093*k))
      b.line(ring(a,k),ring(a,k+1),black)
    }
    const [x,y,z]=at(a,2.791,4.091)
    b.disc(x,y,z,.06,gold,8)
  }
  b.disc(0,4.146,4.051,1.978,0x120f16,52,black)
  b.disc(-.152,4.196,4.059,1.748,0x030208,54)
  for(let j=0;j<4;j++){
    const start=j*PI*.5+.05
    for(let i=0;i<10;i++){
      const a=start+i*.093
      b.line(at(a,1.811,4.069),at(a+.094,1.811,4.069),0x42383b)
    }
  }
}
function crank(b,x,y,z){
  b.local([x,y,z],1,0,()=>{
    b.box(0,0,0,1.431,1.819,1.055,cedar,0,black)
    b.box(0,1.798,0,1.686,.306,1.298,brass,0,ink)
    b.rod([0,2.011,0],[0,2.011,1.112],.228,iron)
    const p=t=>[1.398*sin(t),1.994+1.398*cos(t),.976]
    for(let i=0;i<48;i++){
      b.rod(p(i*TAU/48),p((i+1)*TAU/48),.119,0x845230)
      if(i%6===0)b.rod([0,2.005,.976],p(i*TAU/48),.086,brass)
    }
    b.disc(0,2.01,1.131,.324,brass,21,black)
    b.rod(p(-1.164),[-1.279,2.539,1.77],.114,brass)
  })
}
export function shibaGun(b){
  b.cyl(0,-1.1,0,9.469,1.251,0x483c3a,74,9.421,ink)
  b.band(0,.158,0,8.969,.231,gold,73)
  b.band(0,.159,0,6.513,.626,ink,71)
  b.band(0,.161,0,6.281,.057,brass,71)
  // Segmented service room with slits opening to daylight at its rim.
  for(let i=-9;i<=9;i++){
    const a=i*TAU/27,[x,,z]=point(a,8.764)
    b.local([x,.141,z],1,a,()=>{
      const h=Math.abs(i)>=8?4.924:Math.abs(i)>=6?8.824:10.824
      b.box(0,0,0,2.036,h,.337,0x3c2c2b,0,black)
      if(h>6){
        b.box(0,h-2.001,.183,1.431,1.509,.143,0xf7cd8d,0,black,.931)
        for(let j=0;j<4;j++)b.box(0,h-1.876+j*.336,.277,1.576,.121,.248,ink,0,black)
      }
      b.box(-.957,0,.136,.171,h+.149,.484,0x77422b,0,ink)
      b.box(0,h,0,2.104,.244,.581,ink,0,black)
    })
  }
  b.cyl(0,.15,0,4.924,.891,0x1b181b,72,4.762,black)
  b.cyl(0,.968,0,4.085,11.776,0x201e22,84,3.845,black)
  for(const y of [1.077,1.562,7.213,7.574,11.912,12.355])die(b,4.208-y*.016,y,y===1.562||y===7.213?gold:0x372929)
  b.cyl(0,12.737,0,3.617,.052,black,74)
  for(let j=0;j<43;j++){
    const a=TAU*j/43
    b.line(point(a,4.102,1.01),point(a,3.851,12.537),0x121012)
    b.cyl(...point(a,4.48,1.058),.137,.138,brass,7)
  }
  aperture(b)
  for(const s of side){
    crank(b,5.927*s,.161,1.474)
    b.box(s*6.112,.175,-1.664,1.541,4.523,1.026,rust,0,black)
    b.sign('花鶴大砲',6.112*s,2.443,-1.127,1.202,4.07,{vertical:true,bg:'transparent',fg:'#ffecc1'})
  }
  for(let j=0;j<14;j++){
    const z=8.764-.356*j,h=.156+.143*j
    b.box(0,.143,z,3.034,h,.383,0x836349,0,ink)
    b.box(0,.154+h,z,3.139,.057,.386,0xc99554,0,ink)
    for(const s of side)if(j%3===0)b.box(1.544*s,.131,z,.116,h+1.264,.134,red,0,ink)
  }
  for(const s of side)b.rod([s*1.537,1.495,8.818],[s*1.537,3.378,4.068],.073,red)
}
function capsule(b){
  // The replica needs an engine and a pilot. Show the capsule raised
  // above the firing cradle for a clear view of both.
  const white=0xe7e2d3,rose=0x8f2020
  for(const s of side){
    b.cyl(s*.903,1.281,0,.864,1.641,0x443d44,19,.438,ink)
    b.cyl(s*.903,1.24,0,.877,.128,0x997044,19,.881,black)
  }
  b.cyl(0,2.354,0,1.327,2.012,steel,36,1.683,ink)
  b.cyl(0,4.358,0,1.694,4.736,white,36,1.641,ink)
  b.cyl(0,9.081,0,1.66,2.377,white,36,.472,ink)
  b.cyl(0,11.45,0,.474,1.297,rose,36,.043,ink)
  for(const y of [3.993,4.49,8.873])die(b,1.733,y,y===4.49?rose:ink)
  for(let k=0;k<4;k++)b.local([0,0,0],1,k*PI/2+.786,()=>{
    b.quad([1.28,2.985,0],[2.746,1.636,0],[2.742,3.143,0],[1.591,6.013,0],0x823426,black)
    b.rod([2.72,1.642,0],[2.703,3.188,0],.092,ink)
    b.rod([2.714,3.126,0],[1.653,5.933,0],.081,ink)
    b.rod([1.332,3.269,0],[1.64,8.884,0],.05,steel)
  })
  b.rod([0,6.768,1.387],[0,6.768,1.772],.856,steel,.856,36)
  b.disc(0,6.768,1.781,.851,ink,38)
  b.disc(0,6.768,1.787,.683,0x536880,38)
  b.disc(.16,7.081,1.792,.226,0xb3c7d3,21)
}
export function oneShot(b){
  const navy=0x242531,orange=0xc34721
  b.cyl(0,-1.201,0,8.882,1.194,navy,12,9.321,black)
  b.cyl(0,0,0,8.339,.218,0x625d60,36,8.369,black)
  b.cyl(0,.198,0,4.431,.144,0x100f13,57,4.463,black)
  b.band(0,.366,0,4.3,.205,orange)
  for(let j=0;j<46;j++){
    const a=j*TAU/46
    b.box(...point(a,5.133,.223),.239,.097,1.037,j%2?0xe7b755:ink,a,black)
  }
  for(const s of side){
    // Scaffold and the two articulated arms.
    const x=s*5.732,z=-.986
    for(const t of side)for(const d of side)b.box(x+t*.793,.014,z+d*.713,.228,11.895,.221,steel,0,ink)
    for(let i=0;i<7;i++){
      const y=.195+1.696*i
      b.box(x,y,z,2.199,.209,2.102,iron,0,black)
      b.rod([x-.748,y,z+.768],[x+.748,y+1.693,z+.768],.098,steel)
      b.rod([x+.748,y,z+.768],[x-.748,y+1.693,z+.768],.078,steel)
    }
    b.box(x,11.994,z,2.202,.261,2.127,orange,0,ink)
    b.rod([x,12.236,z],[x,13.414,z],.088,steel)
    b.cyl(x,13.326,z,.142,.192,0xff4c22,9)
    for(const h of [4.143,8.623]){
      b.rod([x,h+1.732,z],[1.571*s,h+.113,-.535],.278,orange)
      b.rod([x,h,z],[1.543*s,h,-.33],.18,steel)
      b.box(1.737*s,h-.287,-.528,.568,.821,.897,iron,0,ink)
    }
    for(let j=0;j<4;j++){
      const pts=[]
      for(let k=0;k<22;k++){
        const a=k/21
        pts.push([x*(1-a)+1.417*s*a,11.449-a*4.927-sin(a*PI)*(3.948+j*.374),z+.496*j+a*.635])
      }
      b.path(pts,j===0?0xe2943a:ink)
    }
  }
  b.cyl(0,.241,0,2.763,.876,steel,20,2.26,ink)
  b.cyl(0,1.108,0,2.45,.148,navy,20,2.423,black)
  capsule(b)
}

