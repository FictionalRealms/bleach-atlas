import {black,cream,TAU,PI,point,cos,sin,mix,tint} from './ink.js'
import {dots,earth,hall,roof} from './forms.js'

const iron=0x292733, night=0x12121b,edge=0x777281, gilded=0xbd9867,light=0xf0e0be, cinnabar=0xf15632

function strap(b,a,c,w,color,detail=true){
  const p=[a[0],a[1]+w,a[2]],q=[c[0],c[1]+w,c[2]]
  b.quad(a,p,q,c,color,0x07070d)
  if(detail)b.line(p,q,edge)
}

// The entrance and the sealed level are a single vertical composition. The
// tall empty centre is deliberate. Neither scene contains a character.
function lock(b,x,z,active){
  b.cyl(x,.01,z,.353,.054,night,24,.321,gilded)
  b.cyl(x,.06,z,.288,.059,active?0xff7043:0xc8a065,24,.268,black)
  b.ring(x,.122,z,.201,active?cream:iron,26)
  b.cyl(x,.116,z-.038,.074,.018,0x0a090b,14)
  b.quad([x-.029,.139,z],[x+.029,.139,z],[x+.071,.139,z+.134],[x-.071,.139,z+.134],black)
  for(const s of [-1,1])b.cyl(x+s*.234,.114,z,.016,.007,black,6)
}
function bindings(b){
  const R=b.rand
  b.cyl(0,.03,0,1.806,.189,iron,10,1.666,edge)
  b.cyl(0,.194,0,1.478,.23,0x14151f,10,1.327,gilded)
  b.box(0,.424,0,1.878,5.34,1.63,0x24212b,0,edge)
  for(const s of [-1,1]){
    const x=s*.851
    b.box(x,.426,0,.177,5.7,1.677,0x070810,0,edge)
    for(let j=0;j<3;j++){
      b.box(x,.77+j*2.393,0,.258,.086,1.774,gilded,0,black)
      for(const t of [-1,1])b.box(x+t*.045,.478,1.68*t*.5,.019,5.589,.037,0x716252)
    }
    b.box(s*.373,.483,.82,.61,5.08,.315,night,0,black)
    for(let j=0;j<5;j++)b.box(s*.42,5.27+j*.124,.749,.67,.086,.214,iron,0,black)
  }
  for(let i=0;i<34;i++){
    const y=.493+i*.149,d=R(-.55,.41)
    const c=b.pick([0x121017,0x10131c,0x242630,0x262630,0x0b0911])
    const a=[-1.012,y,.862],v=[-.656,y+d*.22,1.038+i*.001],w=[.656,y+d*.78,1.038+i*.001],e=[1.012,y+d,.862]
    strap(b,a,v,.167,c)
    strap(b,v,w,.167,c)
    strap(b,w,e,.167,c)
    strap(b,a,[-1.012,y+.02,-.85],.172,c,false)
    strap(b,e,[1.012,y+.014,-.85],.172,c,false)
  }
  for(const s of [-1,1]){
    for(let j=0;j<5;j++){
      const a=[s*.989,1.01+j*.957,.762],p=[s*(3.36+.59*j),.15,.75-j*1.151]
      strap(b,a,p,.121,night)
      b.box(...p,.352,.241,.488,iron,0,edge)
      b.box(p[0],.29,p[2],.397,.101,.516,j===4?cinnabar:gilded,0,black)
    }
  }
}
export function muken(b){
  const R=b.rand,base=0x191923
  b.cyl(0,-.229,0,9.753,.221,base,128,9.873)
  for(let i=0;i<19;i++){
    const a=(i+.5)*TAU/19,[x,,z]=point(a,3.247)
    const active=[7,9,11].includes(i)
    lock(b,x,z,active)
    b.line(point(a,3.695,.021),point(a,8.952,.019),active?0xce5431:0x464450)
    b.band(0,.014,0,3.811,.044,active?cinnabar:gilded,20,a-.113,a+.113)
    b.line(point(a,1.725,.013),point(a,2.798,.021),0x67606b)
  }
  for(const rad of [1.97,2.491,2.786,3.658,4.282,7.643,8.943])b.ring(0,.023,0,rad,rad<4?0x958066:0x373544,162)
  for(let j=0;j<178;j++){
    const r=R(4.41,13.4),a=R(0,TAU)
    b.band(0,R(.012,.057),0,r,R(.012,.073),r>9?0x15151f:b.pick([0x282737,0x242432,0x10101b]),21,a,a+R(.07,.361))
  }
  bindings(b)
  // The tower is deliberately alone, beyond a long causeway.
  b.local([5.43,0,-6.202],.73,-.583,()=>{
    for(let i=0;i<13;i++)b.box(0,.05,1.214+i*.412,.969,.067,.396,i===0?light:0x373544,0,black)
    b.cyl(0,0,0,1.35,1.387,0x282733,14,1.141,edge)
    b.cyl(0,1.387,0,1.133,7.14,iron,14,.718,0x645e60)
    for(let i=0;i<13;i++)b.cyl(0,i*.679,0,1.292-i*.037,.071,i===3?cinnabar:0x656171,14)
    for(let j=0;j<10;j++){
      const a=TAU*j/10
      b.rod(point(a,1.36,.03),point(a,.81,8.518),.045,0x14111f)
    }
    b.box(0,.099,1.24,.614,3.465,.23,0x321f24,0,gilded)
    b.box(0,.134,1.377,.087,3.311,.036,0xffe4bc)
    b.box(0,.122,1.415,.024,3.311,.025,cream)
    b.cyl(0,8.513,0,.756,.251,0x383944,24,.976,edge)
    b.cyl(0,8.773,0,.965,.062,cinnabar,24)
  })
  // Sparse streaks out in the darkness establish the scale.
  for(let i=0;i<290;i++){
    const p=point(R(0,TAU),R(6.41,13),R(-1.42,7.96))
    b.line(p,[p[0]+.009,p[1]+R(.024,.118),p[2]],b.pick([0x898692,0x5a5064,0xf9d0b7,0xae503c]))
  }
}
export function shugo(b){
  const R=b.rand,wood=0x532728
  earth(b,{r:8.95,top:0x4f4650,rock:iron,depth:2.61,rough:.042,facets:86})
  // A vaulted row of sealed cells around the demonstration chamber.
  for(let j=-5;j<=5;j++){
    const a=j*.327,[x,,z]=point(a,7.45)
    b.local([x,.03,z],1,a,()=>{
      b.box(0,0,-.271,2.425,5.893,.437,0x180e18,0,0x08080e)
      for(let i=-5;i<=5;i++)b.box(i*.217,0,.45,.101,5.524,.148,wood,0,0x120d14)
      for(let j=0;j<5;j++)b.box(0,.213+j*1.201,.499,2.55,.139,.192,0x77332e,0,black)
      for(const s of [-1,1]){
        const x=s*1.15
        b.box(x,0,.417,.29,6.51,.567,0x282330,0,edge)
        for(const y of [0,.39,4.828,5.846])b.box(x,y,.417,.399,.144,.667,gilded,0,black)
      }
      roof(b,0,5.815,.17,2.97,2.193,.535,iron)
      b.box(0,5.1,.693,.704,.83,.096,night,0,gilded)
      b.sign('封',0,5.503,.751,.49,.614,{bg:'#18161b',fg:'#d8956a'})
      for(const x of [-.623,0,.623]){
        const h=R(2.423,3.71)
        b.box(x,h,.708,.288,1.248,.042,0xc7b085,0,black)
        for(let j=0;j<6;j++)b.box(x,h+.153+j*.143,.735,R(.044,.198),.059,.021,0x723020)
        b.box(x,h+1.032,.735,.178,.168,.02,cinnabar)
      }
    })
  }
  for(let i=0;i<5;i++)b.cyl(0,.028+i*.182,1.211,4.607-i*.187,.183,i===3?gilded:0x91848a,12,4.53-i*.187,black)
  for(const r of [1.893,2.94,3.68])b.band(0,.964,1.211,r,.08,0x502025)
  for(let i=0;i<6;i++){
    const a=TAU*i/6
    const p=point(a,2.947,.987,0,1.211)
    b.line(p,point(a+TAU/3,2.947,.987,0,1.211),0x470d19)
    const [x,,z]=point(a+.53,3.433,.962,0,1.211)
    const h=cos(a+.53)>0?3.972:1.363
    b.box(x,.962,z,.379,h,.38,iron,a,black)
    for(let j=0;j<4;j++)b.box(x,h+.341+j*.177,z,.45,.068,.451,j===3?cinnabar:gilded,a,black)
    b.cyl(x,h+1,z,.11,.488,0xffbf4f,8,.012)
  }
  for(let i=0;i<270;i++){
    const q=point(R(0,TAU),R(5.48,9),R(.02,4))
    b.line(q,[q[0]-.011,q[1]+.069,q[2]],i%7?0xbf8159:light)
  }
  dots(b,0,-1.36,0,9.1,2.21,0x574747,240)
}

// A section cut down through the compound and the stone underneath it.
// Only levels III and VIII are individually identified in the source.
function roofCourt(b,y){
  b.local([0,y,0],1,0,()=>{
    b.cyl(0,-.42,0,4.617,.417,0xb5a18b,30,4.83,black)
    b.cyl(0,0,0,4.713,.046,0xe4d5b6,39)
    for(let j=-9;j<=9;j++){
      const t=j*.287,[x,,z]=point(t,4.449)
      b.box(x,.061,z,1.307,.754,.242,cream,t,black)
      b.box(x,.802,z,1.343,.122,.382,night,t,black)
      b.box(x,.71,z,1.33,.06,.313,0x54392a,t)
    }
    for(const s of [-1,1]){
      hall(b,s*2.712,.063,.19,1.264,2.74,.897,1,0x30303a,0,true)
      b.box(s*.817,.065,2.794,.057,.778,1.787,wood)
      for(let i=0;i<6;i++)b.box(s*.82,.064,1.911+i*.319,.088,.871,.091,0x4e2b1c)
    }
    b.box(0,.06,-.717,4.341,.58,2.633,0x744738,0,black)
    hall(b,0,.638,-.71,4.17,2.617,1.316,1,0x1d1c26,0,true)
    b.box(0,.623,.61,1.346,1.259,.092,0x321b1c,0,gilded)
    for(let j=-4;j<=4;j++)b.box(.144*j,.631,.673,.024,1.158,.031,0xc69657)
    b.box(0,1.796,.752,1.381,.328,.14,0x12121a,0,gilded)
    b.sign('一番隊',0,1.943,.833,1.216,.251,{bg:'#181316',fg:'#f3d6a1'})
    for(let j=0;j<7;j++)b.box(0,.052+.082*j,2.564-j*.231,1.411,.097,1.453-j*.154,0xdfd2b7,0,black)
    b.box(0,.031,3.417,1.592,.036,1.981,0x3f3741)
    for(let i=0;i<10;i++)b.box(0,.053,2.53+.211*i,1.5,.063,.142,i<7?iron:0x9f754c,0,black)
  })
}
const wood=0x5d3025
function strata(b){
  const R=b.rand
  for(let j=0;j<56;j++){
    const a=R(-1.69,1.55)
    const [x,,z]=point(a,R(4.41,6.712))
    const r=R(.28,1.42),y=R(-6.414,-2.624),h=3.52-y+R(-.45,1.039)
    const c=b.pick([0x262431,0x2d2a34,0x39333d,0x272430,0x423740])
    b.cyl(x,y,z,r*.786,h,c,5,r,0x19161d)
    b.cyl(x,y-2.823,z,.046,2.874,0x211f28,5,r*.786)
    for(let k=0;k<5;k++){
      const v=R(.053,.889)
      b.cyl(x,y+h*v,z,r*(.86+.187*v),R(.045,.134),tint(c,R(.46,.763)),5)
    }
  }
}
function chain(b,p,q,size=.254){
  const n=Math.ceil(Math.hypot(...q.map((v,i)=>v-p[i]))/size)
  for(let j=0;j<n;j++){
    const a=mix(p,q,j/n),c=mix(p,q,(j+1)/n)
    const h=mix(a,c,.5),pts=[a,[h[0]-.076,h[1],h[2]+(j%2?.051:0)],c,[h[0]+.076,h[1],h[2]-(j%2?.051:0)]]
    for(let i=0;i<4;i++)b.rod(pts[i],pts[(i+1)%4],.023,i%2?edge:night,.021,3)
  }
}
export function prison(b){
  const R=b.rand
  strata(b)
  for(let i=0;i<8;i++){
    const y=4.92-i*1.49,r=3.49+.156*i
    const c=i===2?0xac4c39:i===7?0x3a3344:0x5f5866
    b.cyl(0,y,0,r,.163,c,64,r,0x988e9c)
    b.band(0,y+.185,0,r-.25,.154,i===2?gilded:edge)
    b.ring(0,y+.194,0,r-.77,i===7?gilded:0x817476)
    if(!i){roofCourt(b,y+.01);continue}
    if(i<7){
      b.cyl(0,y-.048,0,r+.096,.09,night,64,r+.096,edge)
      for(let j=0;j<34;j++){
        const a=TAU*j/34
        const q=point(a,r-.218,y+.173)
        if(j%4===0||cos(a)>.018){
          b.box(...q,.121,1.351,.161,0x211927,a,0x0b0a12)
          for(const v of [.181,.318,1.361])b.box(...point(a,r-.218,y+v),.16,.064,.193,gilded,a)
        }
        if(cos(a)>.03)b.box(...point(a,r-.214,y+.192),.81,1.236,.142,0x342c39,a)
        if(cos(a)<-.04&&i!==2&&i!==5&&i!==3){
          b.box(...point(a,r-1.145,y+.181),.794,1.286,.083,0x181621,a)
          for(let k=0;k<5;k++)b.box(...point(a+(k-2)*.038,r-.82,y+.174),.048,1.316,.061,0x918083,a)
        }
        if(j%5===1&&cos(a)<-.2){
          const [x,,z]=q
          b.cyl(x,y+1.129,z,.116,.216,i===2?0xffa45c:0xfc7733,9)
          b.cyl(x,y+1.327,z,.146,.061,black,9)
          b.cyl(x,y+1.102,z,.147,.041,black,9)
        }
      }
      for(let j=0;j<13;j++){
        const a=PI-.712+(j+i*5)*.072
        b.box(...point(a,r-.552,y+.181+j*.109),.372,.117,.694,i===2?0xbf8265:0x88808a,a,black)
      }
      if(i===2)b.local([-.96,y+.178,2.558],.193,0,()=>{
        for(const s of [-1,1]){
          b.box(s*3.34,0,0,.581,5.372,.631,wood,0,gilded)
          b.box(s*3.34,.052,0,.851,.675,.863,iron,0,edge)
        }
        b.box(0,4.592,0,8.316,.636,.922,0x881818,0,black)
        b.box(0,5.386,0,9.315,.451,1.226,black,0,gilded)
        b.box(0,4.47,.522,2.661,1.428,.332,night,0,gilded)
        b.sign('衆合',0,5.165,.699,2.33,1.21,{bg:'#140e0f',fg:'#f7cf8c'})
      })
    }else{
      // Eight. Leave this level open into the surrounding darkness.
      for(let j=0;j<14;j++){
        const a=TAU*j/14
        b.band(0,y+.16,0,7.011+j*.176,.024,0x8f7e81,38,a,a+.359)
      }
      b.local([0,y+.178,0],.196,0,()=>bindings(b))
      for(let j=0;j<19;j++)b.cyl(...point(j*TAU/19,.872,y+.182),.047,.047,gilded,5)
    }
  }
  for(const s of [-1,1]){
    for(let j=0;j<4;j++){
      const x=s*(3.364+j*.489),y=R(-5.73,-3.49)
      chain(b,[x,y,1.71],[s*(4.312+j*.34),4.99,-.43],.303)
      b.cyl(x,y-.818,1.71,.221,.849,0x37323c,6,.115,edge)
      b.cyl(x,y-.897,1.71,.254,.122,cinnabar,6)
    }
  }
  b.cyl(2.44,-5.33,-.41,.65,10.54,0x282630,12,.65,edge)
  for(let i=0;i<8;i++)b.cyl(2.44,-5.4+i*1.5,-.41,.76,.11,0xa84735,12)
  dots(b,0,-3.5,0,6.7,6.3,0xb8acb9,190)
}
