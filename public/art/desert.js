// Polar nights outside Las Noches. The camp and the laboratory share
// these small landmarks with their location on the surface relief.
import {TAU,PI,cos,sin,point,tint,mix,cream,black} from './ink.js'
import {earth,tree,mountain,dots} from './forms.js'
const white=0xf7f6ee,shade=0x39383b,blue=0x213053,deep=0x0f1018,stone=0xc4bbac

export function tower(b,h,r,type=0){
  const k=type===0
  b.cyl(0,0,0,r*.982,h-.152,white,24,r,shade,.586)
  b.cyl(0,h-r*.97,0,r*1.037,r*.584,0x222127,24,r*1.072,black)
  b.cyl(0,h-r*.612,0,r*1.089,r*.612,cream,24,r*1.146,black,.64)
  if(!b.detail)return
  b.band(0,h+.006,0,r*.897,r*.063,0x706867,32)
  b.cyl(0,h+.012,0,r*.636,.018,stone,24)
  b.cyl(0,h+.032,0,r*.532,.018,deep,24)
  for(let j=0;j<16;j++){
    const a=j*TAU/16
    if(j%2===0){
      b.rod(point(a,r*.99,h-r*3.091),point(a,r*.992,h-r*1.13),.037*r,shade,.041*r,4)
      b.rod(point(a,r*1.027,h-r*.974),point(a,r*1.103,h-r*.377),.043*r,0x776f63)
    }
    if(j%4===0){
      const [x,,z]=point(a,r*.984)
      b.cyl(x,h-.049*r,z,.124*r,r*(k?.84:.464),white,7,.09*r,shade)
      b.line([x,h+.087*r,z],[x,h+r*(k?.873:.466),z],shade)
    }
    if(j%4===1)b.line(point(a,r*.99,.023),point(a,r,h-r*.971),0x8f8e8a)
  }
  if(k){
    b.cyl(0,h+.093*r,0,r*.633,.146*r,white,20,r*.621,shade)
    b.cyl(0,h+.24*r,0,r*.433,.266*r,white,20,r*.433,shade)
    b.cyl(0,h+.504*r,0,r*.449,.213*r,shade,20,r*.439,black)
  }
}

function bivouac(b){
  const R=b.rand
  b.cyl(0,.037,0,2.393,1.961,0xf1ead7,12,2.226,shade,.676)
  b.cyl(0,1.955,0,2.546,1.726,white,12,.221,shade,.54)
  b.cyl(0,1.855,0,2.444,.129,blue,12,2.493,black)
  b.cyl(0,3.657,0,.067,.691,shade,8,.044)
  b.box(0,.049,2.268,1.524,1.864,.089,deep,0,black)
  for(const s of [-1,1]){
    b.tri([s*.901,1.891,2.352],[s*.169,1.894,2.352],[s*.941,.064,2.648],white,shade)
    b.tri([s*.771,.084,2.385],[s*.169,1.894,2.352],[s*.941,.064,2.648],0xbab3a9,shade)
  }
  if(!b.detail)return
  for(let j=0;j<12;j++){
    const a=j/12*TAU
    if(j===6)continue
    b.path([point(a,2.398,.074),point(a,2.463,1.924),point(a,.201,3.664)],0x6b6672)
    if(j%2){
      b.rod(point(a,2.487,1.917),point(a,3.171,.067),.023,shade,.019)
      b.cyl(...point(a,3.173,.04),.049,.351,0x413432,6)
    }
    b.line(point(a,2.273,1.971),point(a-.125,2.33,1.463+R(-.149,.28)),0x7a756e)
  }
}

function flag(b,h,lean){
  b.cyl(0,0,0,.07,h,blue,8,.043,black)
  b.cyl(0,h,0,.112,.421,stone,6,.002,black)
  b.cyl(0,h-.38,0,.124,.239,shade,8)
  const fold=(x,t)=>[x,h-.361-t-.14*sin(1.87*x+t*.211),.311*sin(x*2.650+.291*t)*x*.326+lean*x]
  for(let i=0;i<27;i++){
    for(let j=0;j<18;j++){
      const x=i*.099,v=x+.099,y=j*.099,w=y+.099
      const mark=i===13&&j>=2&&j<16||i>6&&i<20&&j===8||Math.abs(Math.hypot(i-13,j-8)-4)<.47
      const c=mark||j===0||j===17?blue:tint(white,.957+.04*cos(i*.289))
      b.quad(fold(x,y),fold(v,y),fold(v,w),fold(x,w),c)
    }
  }
  for(const y of [0,1.781])for(let i=0;i<27;i++)b.line(fold(i*.099,y),fold(i*.099+.099,y),shade)
}

function blockwork(b,x,z,w,h,d){
  const R=b.rand
  const n=Math.round(h/.526)
  for(let i=0;i<n;i++){
    const u=w*R(.942,1.034),y=i*h/n
    b.box(x,y,z,u,h/n-.012,d,b.pick([0xc8bfb2,0xd6ccba,0xd2c5ac,0xb8ae9b]),R(-.042,.052),0x606065)
    b.line([x-.171,y+h/n*.5,z+d*.51],[x+.122,y+h/n*.77,z+d*.512],0x766e65)
  }
}

export function outpost(b,lab=false){
  if(lab){
    for(let i=0;i<5;i++){
      blockwork(b,-4.7+i*2.35,-2.714,1.799,4.46+1.3*sin(i*1.18),1.31)
      if(i!==4)b.box(-3.533+i*2.35,2.38,-2.618,2.053,.574,1.345,stone,0,shade)
    }
    for(let i=0;i<3;i++)blockwork(b,4.362,i*1.719-.872,1.453,3.161-i*.749,1.648)
    b.box(-1.912,.055,1.122,2.041,1.378,.966,0x47464b,0,black)
    b.box(-1.912,1.317,1.122,2.136,.124,1.153,cream,0,shade)
  }else{
    for(const [x,z,k,a] of [[-4.51,.062,.788,-.597],[.031,-3.37,1.348,.063],[4.486,.504,.874,.532]]){
      b.local([x,0,z],k,a,()=>bivouac(b))
    }
    if(b.detail)b.local([-2.967,.038,-.624],.921,-.17,()=>flag(b,6.821,-.158))
  }
}
function floor(b){
  const R=b.rand
  earth(b,{r:9.224,depth:1.232,rough:.077,top:0xeae4d7,rock:0x222024,scatter:.6})
  for(let j=0;j<257;j++){
    const a=R(0,TAU),r=R(2.072,9.211),s=R(.021,.211)
    b.rod(point(a,r,.024),point(a+s,r+R(-.131,.152),.021),.013,b.pick([0x898384,stone,white]),.007,3)
    if(j%6===0&&r>6.491)mountain(b,...point(a,r),R(.223,.68),R(.153,.611),0x928c84,6)
  }
  for(const a of [-1.393,-.514,1.078])tree(b,...point(a,7.6),R(3.293,5.991),0x484548,true)
  dots(b,0,.28,0,9.57,2.51,0xe2d7c8,181)
}
function shackles(b,x,y,z){
  let p=[x-.819,y+.373,z]
  for(let i=0;i<=13;i++){
    const u=i/13,q=[x-.815+u*1.63,y+.067+(u-.5)**2*1.21,z]
    if(i)b.rod(p,q,.034,0x1a2335,.037,4)
    if(i%2)b.rod([q[0]-.03,q[1]-.029,q[2]-.054],[q[0]+.021,q[1]+.029,q[2]+.059],.026,shade)
    p=q
  }
  for(const s of [-1,1]){
    b.cyl(x+s*.825,y,z,.081,.657,blue,7,.077,black)
    b.cyl(x+s*.825,y+.645,z,.121,.082,stone,7,.113,black)
    b.ring(x+s*.693,y+.044,z+.324,.193,black,19)
    b.band(x+s*.693,y+.042,z+.324,.209,.054,0x202234,21)
  }
}
export function camp(b){
  floor(b)
  outpost(b)
  b.local([4.678,.051,2.711],1.065,-.237,()=>flag(b,6.936,.175))
  b.local([-6.092,.043,2.819],.73,.371,()=>flag(b,6.793,.112))
  for(let j=0;j<4;j++){
    for(const s of [-1,1])b.local([s*(2.362+.851*j),.071,1.449+j*1.434],.792,.37*s,()=>shackles(b,0,0,0))
  }
  for(let i=0;i<16;i++){
    const x=b.rand(-.47,.47),z=2.332+i*.342
    b.box(x,.036,z,.114,.037,.264,0x978771,b.rand(-.341,.302))
  }
  for(let j=0;j<6;j++)b.box(-2.136+j*.843,.024,-7.401,1.23,b.rand(.38,2.178),1.277,stone,j*.133,shade)
  for(const s of [-1,1]){
    b.cyl(s*1.264,.053,1.631,.093,1.442,shade,8)
    b.cyl(s*1.264,1.495,1.631,.228,.409,0xfcf0be,7,.221,black)
    b.cyl(s*1.264,1.893,1.631,.281,.115,deep,7,.201,black)
  }
}


function wire(b,points,c){
  for(let i=1;i<points.length;i++)b.rod(points[i-1],points[i],.047,c,.05)
}
function monitor(b,x,y,z){
  b.box(x,y,z,1.442,.98,.207,0x262832,0,black)
  b.box(x,y+.07,z+.115,1.286,.821,.022,0x10353e,0,black)
  for(let j=0;j<7;j++)b.line([x-.535,y+.14+.1*j,z+.136],[x+.55,y+.14+.1*j,z+.136],0x12646d)
  let p
  for(let i=0;i<=47;i++){
    const q=[x-.572+i*.024,y+.458+.312*sin(i*.416)*Math.sin(i*.135),z+.146]
    if(p)b.rod(p,q,.019,0x8bffe8,.017)
    p=q
  }
}
export function ruins(b){
  floor(b)
  outpost(b,true)
  const R=b.rand
  b.box(-.132,.043,-.646,5.238,1.436,1.189,0x48505a,0,deep)
  b.box(-.132,1.472,-.646,5.431,.131,1.381,0xf5ede0,0,black)
  for(let j=-1;j<=1;j++){
    const x=j*1.566-.13
    monitor(b,x,1.667,-.952)
    b.box(x,1.604,-.256,1.162,.091,.48,0x312b2a,0,black)
    for(let i=0;i<13;i++)for(let u=0;u<3;u++)b.box(x-.476+i*.081,1.694,-.344+u*.108,.055,.023,.069,u===0?0xa36f36:0xd4ccba)
    b.cyl(x,.396,1.663,.447,.18,shade,16,.379,black)
    b.cyl(x,.12,1.663,.116,.771,shade,8,.116,black)
    b.cyl(x,.857,1.663,.484,.129,0x614338,14,.473,black)
    b.box(x,.993,2.071,.819,.586,.094,shade,0,black)
    for(let i=0;i<3;i++)b.cyl(x-.23+i*.213,1.411,3.66,.065,.449,0xb8fcfd,7,.047,0x127a83)
  }
  b.box(.225,1.348,3.613,5.747,.187,1.147,white,0,deep)
  for(const x of [-2.298,2.791])b.box(x,.05,3.613,.172,1.341,1.012,shade,0,black)
  b.box(1.131,1.55,3.744,1.121,.043,.566,0x958171,.163,black)
  b.box(1.11,1.593,3.761,.912,.03,.475,white,.163,0x574944)
  for(let j=0;j<5;j++)b.line([.793,1.632,3.572+j*.061],[1.345,1.634,3.66+j*.061],shade)
  for(let i=0;i<3;i++){
    const x=-4.036-.988*i,z=.336+i*.155
    b.cyl(x,.053,z,.463,2.873,0x9d9587,13,.463,black)
    b.cyl(x,.621,z,.478,1.535,0x257a7a,13,.478,black)
    for(const y of [.246,.554,2.25,2.632])b.cyl(x,y,z,.494,.131,0x222637,13,.477,black)
    b.cyl(x,2.931,z,.126,.344,0xe75e31,7)
    wire(b,[[x,3.196,z],[x,3.162,z+.683],[x,.142,z+1.13],[x+.527,.137,z+1.764],[x+2.33,.132,z+2.074],[-2.231,1.314,3.391]],i===0?0xaa4c2a:blue)
  }
  for(let j=0;j<28;j++){
    const t=R(0,TAU),r=R(5.799,8.477)
    b.box(...point(t,r,.035),R(.113,.638),R(.073,.471),R(.133,.73),stone,t,shade)
  }
  // Part of the old arch still spans two piers.
  const p=(u,r,z)=>[r*cos(u),2.927+r*sin(u),z]
  for(let j=0;j<21;j++){
    if(j===6||j===7)continue
    const t=PI*j/21,f=t+PI/21-.006,inset=-2.073
    const a=p(t,4.371,inset),d=p(t,5.188,inset),e=p(f,5.188,inset),g=p(f,4.371,inset)
    b.quad(a,d,e,g,tint(stone,.828+.161*sin(t)),shade)
    b.quad(d,e,p(f,5.188,-3.338),p(t,5.188,-3.338),white,shade)
    b.quad(a,g,p(f,4.371,-3.338),p(t,4.371,-3.338),0x7a7267,shade)
    b.quad(p(t,4.371,-3.338),p(t,5.188,-3.338),p(f,5.188,-3.338),p(f,4.371,-3.338),stone,shade)
    for(const v of [t,f])b.quad(p(v,5.188,inset),p(v,4.371,inset),p(v,4.371,-3.338),p(v,5.188,-3.338),0x958f86)
  }
  b.local([4.818,.071,3.496],.678,.573,()=>{
    for(let j=0;j<3;j++){
      b.box(0,j*.941,0,1.421,.931,1.066,blue,0,black)
      for(let i=0;i<8;i++)b.box(-.214,j*.941+.163+.088*i,.541,.692,.028,.029,0x637687)
      for(let i=0;i<3;i++)b.cyl(.352,j*.941+.169+i*.174,.58,.051,.054,i%2?0xd86f41:0x8dffcf,7)
    }
    b.rod([.24,2.827,0],[.36,6.439,0],.059,black,.017)
  })
}

// A piece of the dome taken out of its setting. The irregular rim has
// thickness, so it is possible to orbit from the desert into the false day.
export function breach(b){
  const R=b.rand,c=110
  const rim=Array.from({length:c},(_,i)=>3.221+.344*sin(i*TAU/c*7)+R(-.429,.341))
  const shell=(i,r,v=0)=>point(i*TAU/c,r,1.428-.023*r*r+v,.212,-.194)
  for(let i=0;i<c;i++){
    const a=i*TAU/c,t=a+TAU/c
    const p=rim[i],q=rim[(i+1)%c],k=(j,r)=>r+(9.516-r)*j/10
    for(let j=0;j<10;j++){
      const a0=shell(i,k(j,p)),a1=shell(i,k(j+1,p)),d0=shell(i+1,k(j,q)),d1=shell(i+1,k(j+1,q))
      b.quad(a0,d0,d1,a1,tint(white,.967+.066*j*cos(a-3.901)/10))
      if(i%9===0&&j>2)b.line(a0,a1,0xb3b0ae)
    }
    const edge=tint(0xbcbcc5,.83+.12*sin(a)+R(-.13,.119))
    b.quad(shell(i,p),shell(i+1,q),shell(i+1,q,-.458),shell(i,p,-.477),edge,shade)
    b.quad(shell(i,9.514),shell(i+1,9.514),shell(i+1,9.514,-.48),shell(i,9.514,-.48),0x566477)
    b.quad(shell(i,p,-.477),shell(i+1,q,-.458),shell(i+1,9.514,-.48),shell(i,9.514,-.48),0x9ad8ec)
    if(i%4===0){
      let at=shell(i,p,.024)
      for(let j=1;j<=11;j++){
        const r=p+j*.358
        const next=shell(i+R(-.944,.874),r,.026)
        b.rod(at,next,.027*(12-j)*.171,0x463a3d,.024*(11-j)*.153,4)
        if(R()>.6)b.line(next,shell(i-3,r+.239,.04),shade)
        at=next
      }
    }
    if(i%3===1){
      const r=R(2.14,5.613),h=R(.08,2.94),s=R(.106,.631)
      const at=shell(i,r,h),u=shell(i+1,r+s,h-.341),v=shell(i+3,r,h+.131),w=shell(i+1,r-.192,h-s*.5)
      b.tri(at,u,v,white,shade);b.tri(at,v,w,0xb9b5af,shade);b.tri(v,w,u,0x6c6d70,shade);b.tri(u,w,at,stone)
    }
    if(i%2===0){
      const v=point(a,4.728,-4.981)
      b.box(...v,.467,R(.77,2.984),.462,cream,t,0x31688a)
    }
  }
  b.cyl(0,-5.296,0,5.066,.39,0x5f9dce,64,5.174,shade,.75)
  for(let j=0;j<42;j++){
    const a=j*TAU/42
    b.quad(point(a,5.238,-5.063),point(a+TAU/42,5.238,-5.063),point(a+TAU/42,5.238,.47),point(a,5.238,.47),tint(0x5ba3d2,.879+.121*cos(a)))
    b.line(point(a,5.238,-4.613),point(a,5.238,.477),0x8bb4cd)
    const r=R(1.548,4.221)
    b.cyl(...point(a,r,-4.909),.22,R(.122,1.812),0xe1f0f7,9,.204,0x45839e)
  }
  for(let j=0;j<12;j++){
    const r=R(.618,2.284),a=R(0,TAU)
    b.band(0,-4.897,0,r,.087,cream,42,a,a+2.097)
  }
  for(const [x,z,h,r] of [[-5.916,-3.2,5.174,.729],[4.458,-5.496,7.229,1.14],[7.584,-.872,2.483,.566]]){
    b.local([x,.116,z],1,0,()=>tower(b,h,r,1))
  }
  for(const r of [6.249,8.124,8.41,8.664])b.ring(.212,1.453-.023*r*r,-.194,r,0xa09b91,104)
  // A dark stroke arcing out of the hole. Its center is hollow.
  for(let i=0;i<23;i++){
    const a=R(0,TAU),y=R(1.244,2.064),r=R(2.71,3.71),h=R(.946,5.732)
    let p=point(a,r,y)
    for(let j=1;j<=11;j++){
      const t=j/11,q=point(a+t*1.414,r+t*1.254,y+t*h)
      b.rod(p,q,(1.12-t)*.063,i%4?0x16141d:0x40c597,(1-t)*.062,4)
      p=q
    }
  }
  dots(b,0,2.241,0,7.218,5.672,0xe2e4e3,248)
}


export function quartz(b,id){
  const R=b.rand
  const stone=0x626a75
  const lower=id==='forest'
  for(let j=0;j<97;j++){
    const a=j*TAU/97,t=a+TAU/97
    const top=(v,r,h)=>point(v,r,4.273+h+.028*r*(sin(v*6)+cos(v*3)))
    const hole=t=>lower?2.21+.431*cos(t*5):.04
    b.quad(top(a,hole(a),0),top(t,hole(t),0),top(t,7.998,0),top(a,7.998,0),tint(white,.94+.08*cos(a*3+.31)))
    b.quad(top(a,hole(a),0),top(t,hole(t),0),top(t,hole(t),-.718),top(a,hole(a),-.718),stone)
    b.quad(top(a,7.998,0),top(t,7.998,0),top(t,7.998,-.34),top(a,7.998,-.34),0xa3a4a5)
    b.quad(top(a,7.998,-.34),top(t,7.998,-.34),top(t,6.931,-1.109),top(a,6.931,-1.109),0x44444d)
    b.quad(top(a,hole(a),-.718),top(t,hole(t),-.718),top(t,6.931,-1.109),top(a,6.931,-1.109),shade)
    b.tri(top(a,7.998,-.348),top(t,7.998,-.348),top(a,6.953,R(-1.769,-.927)),0x3f4551)
    if(lower&&j%3===0)b.line(top(a,hole(a),.021),top(t,3.794,.021),0x727179)
  }
  b.local([0,-4.087,0],.977,.152,()=>earth(b,{r:9.36,depth:2.176,rough:.052,top:0x353946,rock:0x191b21}))
  for(let j=0;j<15;j++){
    const a=(j+.341)*TAU/15,r=R(3.357,7.196)
    if(lower&&cos(a)<-.631)continue
    const [x,,z]=point(a,r),w=R(.573,1.097)
    const foot=[x,-4.093,z],knee=point(a+.07,r-.239,.316),crown=[x+.211,4.353,z]
    b.rod(foot,knee,w,stone,w*.56,6)
    b.rod(knee,crown,w*.56,0x818995,w*.31,6)
    for(let s=0;s<5;s++){
      const mid=point(s*TAU/5,w*.582,.452,knee[0],knee[2])
      const u=point(s*TAU/5,w*1.572,-4.079,x,z)
      b.rod(mid,u,w*.163,0x8d95a4,w*.38,6)
      if(s%2===0)b.rod(mid,point(s*TAU/5,w*1.871,3.339,x,z),w*.116,0x9399a8,w*.233,5)
      b.line(mid,u,0xcadbe8)
    }
    tree(b,x+.211,3.713,z,R(2.245,4.113),j%3?0x393841:0x74767b,true)
  }
  if(!lower){
    tree(b,-.157,4.146,.721,5.052,shade,true)
    b.rod([-.157,-4.081,.721],[-.157,4.242,.721],1.389,0xb0b6bf,.32,6)
  }else{
    for(let i=0;i<121;i++){
      const a=R(0,TAU),r=R(.21,2.018),h=R(-3.965,4.214),s=R(.017,.167)
      b.rod(point(a,r,h),point(a,r,h+s),s*.598,white,s*.301,5)
    }
    for(let i=0;i<27;i++)b.ring(0,-4.027,.276,R(1.441,3.191),0x949eab,24,i,i+R(.4,3.034))
  }
  for(let i=0;i<73;i++){
    const a=R(0,TAU),r=R(2.513,8.643)
    mountain(b,...point(a,r,-4.112),R(.099,.739),R(.149,.922),0x434957,6)
  }
  dots(b,0,.265,0,8.332,11.123,0x959eae,266)
}

export function dunes(b){
  const R=b.rand
  const elevation=(x,z)=>.553+.374*cos(.396*x+.931*z)+.284*sin(1.064*z-.268*x)+.345*Math.abs(sin(.814*z+.174*x))-.038*z
  const pl=(a,r)=>{const [x,,z]=point(a,r);return [x,elevation(x,z),z]}
  const n=146
  for(let i=0;i<n;i++){
    const a=i*TAU/n,f=a+TAU/n
    for(let j=0;j<36;j++){
      const r=j*.27,s=r+.27
      const u=pl(a,r),v=pl(f,r),w=pl(f,s),d=pl(a,s)
      const l=(d[1]-u[1])*cos(a)+(v[1]-u[1])*sin(a)
      b.quad(u,v,w,d,tint(white,.904+.522*l))
      if(l<-.176&&R()>.686)b.line(d,w,0xaaa19a)
    }
    const u=pl(a,9.72),v=pl(f,9.72)
    const x=point(a,9.363,-.601),y=point(f,9.363,-.601)
    b.quad(u,v,y,x,tint(stone,.721+.211*cos(a)))
    b.tri(x,y,[0,-1.073,0],shade)
    b.tri(u,v,point(a,8.941,R(-1.363,-.574)),tint(0x91796d,.681+.128*sin(a-.185)))
  }
  for(const [x,z,h] of [[-6.289,-1.933,3.547],[-4.4,4.059,4.151],[6.076,2.714,1.964],[4.671,-3.969,2.293],[-7.111,1.673,1.557]]){
    tree(b,x,elevation(x,z)-.141,z,h,shade,true)
  }
  for(let j=0;j<37;j++){
    const z=8.983-j*.387,x=.341*sin(.843*z)+1.364*sin(.562*z)+.149*(-1)**j
    b.cyl(x,elevation(x,z)-.034,z,.088,.107,0xa8a092,8,.079)
  }
  b.local([0,1.315,-5.669],.778,0,()=>{
    for(let j=0;j<16;j++){
      const a=j/16*PI/2,v=a+PI/32
      b.cyl(0,1.83*sin(a)-.331,0,3.851*cos(a),1.83*(sin(v)-sin(a)),white,46,3.851*cos(v),false,.712+.288*sin(a))
    }
    for(let i=0;i<5;i++)b.local(point(i*TAU/5,1.967,.818),1,0,()=>tower(b,3.02-i*.143,.282,i))
    for(let j=0;j<29;j++)b.cyl(...point(j*TAU/29,3.731,-1.127),.413,R(1.071,2.245),white,10,.377,shade)
  })
  for(let j=0;j<141;j++){
    const p=pl(R(0,TAU),R(2.415,9.414))
    if(Math.abs(p[0])<2.251)continue
    mountain(b,p[0],p[1]-.051,p[2],R(.096,.316),R(.043,.291),0x898688,5)
  }
}

