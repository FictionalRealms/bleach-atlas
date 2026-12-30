// Scenes seen during the occupation. The open-air audience chamber reuses
// the emperor's seat from Silbern, this time above the new skyline.
import {TAU,PI,cos,sin,point,mix,tint,black,cream,vermilion} from './ink.js'
import {earth,hall,dots,mountain} from './forms.js'
import {throne} from './fortress.js'
const navy=0x182339,steel=0x5c6f8b,ice=0xc7daea,frost=0xf3f9fd,maroon=0x741622,gold=0xe0b559
export function spire(b,x,y,z,w,h){
  b.box(x,y,z,w,h,w,0xd4deeb,0,navy)
  for(let i=1;i<h;i+=1.13)for(const s of [-1,1]){
    const v=y+i-.74,u=s*w*.507
    b.box(x,v,z+u,.32*w,.816,.035,steel,0,navy)
    b.box(x+u,v,z,.035,.816,.32*w,0x425977,0,navy)
    b.box(x,v,z+u*1.042,.069*w,.821,.042,ice)
    b.box(x+u*1.042,v,z,.042,.821,.069*w,ice)
  }
  for(const [j,c] of [steel,frost].entries())b.box(x,y+h+j*.116,z,w*1.17,.151,w*1.17,c,0,navy)
  b.cyl(x,y+h+.267,z,w*.814,w*1.758,b.pick([0x536a8e,navy,ice,0x253452]),4,.012,navy,.534,PI/4)
  b.cyl(x,y+h+.267+w*1.644,z,.046,.568,steel,6,.027)
}
export function imperial(b){
  const R=b.rand
  for(let i=0;i<38;i++){
    const a=i*TAU/38,r=R(6.946,8.416),w=R(.822,1.651),h=R(1.212,6.76)*(1+.392*cos(a))
    const [x,,z]=point(a,r)
    if(cos(a)<-.59)continue
    spire(b,x,-5,z,w,h)
    b.cyl(x,-7.41,z,w*.139,2.422,steel,4,w*.719,navy)
  }
  b.local([0,.732,0],2.523,0,()=>throne(b,false,true))
  b.cyl(0,-4.262,0,3.553,4.01,steel,8,6.023,navy)
  b.box(0,-.921,0,11.281,.441,11.226,ice,0,black)
  b.box(0,-.765,0,11.785,.113,11.731,gold,0,black)
  for(const s of [-1,1]){
    const x=s*3.659
    b.box(x,.756,-4.483,.093,8.43,.111,navy,0,black)
    b.rod([x,9.091,-4.483],[x,10.034,-4.49],.114,gold,.003)
    b.box(x,8.844,-4.531,1.411,.093,.078,gold)
    b.box(x,4.267,-4.523,1.086,4.578,.032,maroon,0,navy)
    b.box(x,6.277,-4.492,.682,.132,.031,frost)
    b.box(x,5.342,-4.493,.127,1.529,.032,frost)
  }
  for(let i=0;i<7;i++){
    b.box(0,.373-i*.434,6.43+i*.399,5.72,.42,.42,frost,0,navy)
    b.box(0,.801-i*.434,6.43+i*.399,3.931,.035,.446,maroon,0,navy)
    b.box(0,.364-i*.434,6.652+i*.399,3.931,.459,.033,maroon)
  }
  dots(b,0,-2.126,0,8.34,5.172,ice,325)
}
export function command(b){
  const R=b.rand
  earth(b,{r:8.287,top:0x968372,depth:2.44,rock:0x302c32})
  // The old audience hall still stands on one side of Nanao's barrier.
  for(let i=0;i<8;i++){
    const a=(i-.452)*TAU/22
    spire(b,...point(a,6.549),R(.879,2.625),R(2.12,6.145)*(.83+.289*cos(a)))
  }
  hall(b,-3.871,.084,-2.521,5.484,4.45,3.892,1,0x26232b)
  b.box(-3.403,.143,1.088,5.561,.594,6.641,0x5c4236,0,black)
  for(let i=0;i<18;i++){
    const x=-6.092+.315*i
    b.box(x,.737,1.089,.302,.076,6.627,tint(0xa78363,R(.78,1.432)),0,0x6c5142)
  }
  for(let i=-2;i<=2;i++){
    b.box(-3.482+i*.935,.781,1.786,.906,.073,2.771,0xc8b495,0,navy)
  }
  b.box(-3.453,.827,1.61,2.26,.179,.893,0x4a2821,0,black)
  for(const s of [-1,1])b.box(-3.453+s*.842,.799,1.612,.187,.379,.706,0x321e1c)
  b.box(-3.586,1.019,1.644,.793,.023,.597,cream,.073,black)
  b.sign('一',-3.86,3.514,-.212,.881,.855,{bg:'#15151a',fg:'#fffbf3'})
  for(let j=0;j<482;j++){
    const x=R(-7.889,6.817),z=R(-5.182,6.22)
    if(x<-.895&&z<4.219||Math.hypot(x,z)>7.91)continue
    const w=R(.054,.741)
    b.box(x,.018,z,w,R(.02,.416),w*.815,b.pick([steel,ice,0x51453e,0x63443b,0x968373]),j,0x38312c)
  }
  for(let i=0;i<14;i++){
    const x=R(-.517,3.669),z=R(-3.457,5.761)
    b.rod([x,.169,z],[x+R(-1.421,4.066),R(.138,2.111),z+R(-1.112,1.191)],.143,0x352222,.111,4)
  }
  // Decreasing, interrupted outlines show the destruction of the shield.
  const p=(a,r)=>[-.562,3.501+r*cos(a),1.058+r*sin(a)]
  for(let j=0;j<9;j++){
    const r=1.476+j*.24
    for(let k=0;k<72;k++){
      if(j>4&&k>8&&k<31&&k%4)continue
      b.rod(p(TAU*k/72,r),p(TAU*(k+1)/72,r),j%3===0?.069:.021,j%3===0?0x2c929c:0x9af3ed)
    }
    if(j%2===0)for(let i=0;i<6;i++)b.rod(p(i*PI/3,r),p((i+2)*PI/3,r),.031,0x85ece9)
  }
  for(let j=0;j<178;j++){
    const h=R(.288,6.917),x=R(-.522,3.661),z=R(-2.344,4.28)
    b.rod([x,h,z],[x+R(.325,.925),h+.261,z+.131],R(.031,.135),b.pick([0x96e3e8,frost,navy]),.009,4)
  }
}

function monitor(b,x,y,z,w,h){
  const R=b.rand
  b.box(x,y,z,w,h,.196,frost,0,steel)
  b.box(x,y+.113,z+.11,w-.21,h-.21,.06,0x102839,0,navy)
  for(let j=0;j<5;j++){
    const v=y+.213+h*.129*j
    for(let k=0;k<10;k++){
      b.box(x+w*(k/11-.414),v,z+.143,R(.034,.112)*w/2,.034,.025,b.pick([gold,0x5ce3df,ice]))
    }
  }
}
export function lightRoom(b){
  b.shadowless=true
  const R=b.rand
  // The near walls are cut away. The light strips follow each wall panel.
  b.cyl(0,-1.163,0,7.012,.783,0x69798c,72,8.674,navy)
  b.cyl(0,-.389,0,8.713,.298,frost,72,8.688,navy)
  b.cyl(0,-.103,0,8.571,.121,0xfafaff,72,8.56,steel)
  for(let i=0;i<17;i++)b.ring(0,.03,0,.709+i*.467,0x97adba,80)
  for(let i=-8;i<=8;i++){
    const a=i*TAU/30
    b.local([0,0,0],1,a,()=>{
      b.box(0,.004,-8.186,1.775,6.716,.661,0x9aabba,0,navy)
      b.box(0,.27,-7.821,1.567,6.198,.316,0xfdfdff,0,0x8999aa)
      for(let j=0;j<7;j++){
        b.box(0,.416+.85*j,-7.61,1.423,.729,.166,0xfefeff,0,0xb9cbd1)
        for(let k=0;k<4;k++)b.box(0,.558+j*.85+k*.14,-7.51,1.324,.058,.052,0xecffff)
      }
      b.box(0,6.73,-8.166,1.814,.32,.934,ice,0,navy)
      if(i%3===0){
        b.box(0,.171,-6.944,1.289,2.237,.717,ice,0,navy)
        for(let j=0;j<3;j++)monitor(b,0,.304+j*.679,-6.56,1.157,.625)
      }
    })
  }
  for(const s of [-1,1]){
    b.local([4.423*s,.083,-1.735],1,s*.239,()=>{
      b.box(0,.015,0,3.318,1.137,1.739,0x667694,0,black)
      b.box(0,1.143,0,3.543,.24,1.916,frost,0,navy)
      monitor(b,0,1.441,-.329,3.028,1.768)
      b.box(0,1.407,.416,1.72,.089,.511,navy,.021)
      for(let i=0;i<14;i++)for(let j=-1;j<=1;j++)b.box((i-6.5)*.114,1.505,.425+j*.126,.094,.026,.09,frost)
      for(let j=0;j<3;j++)b.box(0,.12+j*.314,.881,3.032,.264,.092,frost,0,steel)
    })
    b.cyl(s*4.262,.035,3.362,.834,2.689,0xf8fcff,18,.787,steel)
    for(let i=0;i<4;i++)b.cyl(s*4.262,.194+.689*i,3.362,.904,.07,0x7996aa,18,.901,navy)
  }
  // The illuminated center console. Extra rings of lamps take the place
  // of a roof so the eye can see down to the bright instrument table.
  b.cyl(0,.059,0,2.018,.941,silverBlue,24,1.614,navy)
  b.cyl(0,1,0,2.197,.314,frost,24,2.198,steel)
  b.cyl(0,1.325,0,1.821,.038,0x509ba7,32,1.821,navy)
  for(let j=0;j<7;j++)b.band(0,1.373,0,.479+.209*j,.058,0xb9f3f4,49)
  for(let i=0;i<18;i++){
    const a=i*TAU/18
    b.cyl(...point(a,1.964,1.323),.112,R(.04,.21),i%4?steel:maroon,8)
    for(let j=0;j<4;j++){
      const h=R(1.379,3.15)
      b.rod(point(a,1.117,1.395),point(a,1.117,h),.025,0x8df3fd)
      b.line(point(a,1.117,h),point(a+.211,1.121,h-.133),navy)
    }
  }
  for(const s of [-1,1])b.rod([s*2.711,7.05,-7.46],[s*2.566,7.622,-.855],.119,steel)
  for(const r of [2.764,3.27]){
    for(let i=0;i<68;i++){
      b.rod(point(TAU*i/68,r,7.561,-.018,-.906),point(TAU*(i+1)/68,r,7.561,-.018,-.906),.132,i%5?0xe7ffff:steel)
    }
    b.ring(0,7.678,-.906,r,steel)
  }
}
const silverBlue=0xb2c4d7

export function frozen(b){
  const R=b.rand
  b.box(0,-.968,0,15.46,.942,13.681,steel,0,navy)
  for(let j=0;j<11;j++)for(let k=-6;k<=6;k++){
    const x=k*1.17,z=(j-5)*1.237
    b.box(x,-.043,z,1.165,.097,1.23,b.pick([0xa2b3c6,ice,0xc6d9e3]),0,0x6d7e91)
  }
  for(const s of [-1,1]){
    for(let j=0;j<5;j++){
      const z=-5.2+2.56*j,h=R(2.656,5.267)+(.78-j*.334)*2.142
      spire(b,s*(j%2===0?6.38:5.998),.032,z,2.284,h)
    }
    for(let i=0;i<24;i++){
      const u=R(2.544,4.342)*s,v=R(-5.819,5.716)
      b.box(u,.024,v,R(.282,.889),R(.136,.438),R(.267,.912),b.pick([navy,steel,ice]),i,navy)
    }
    for(let i=0;i<21;i++){
      const x=R(.129,6.9)*s
      b.rod([x,-.603,6.353],[x-.17,R(-2.041,-.961),6.115],.316,b.pick([navy,steel,ice]),.004,4)
    }
  }
  // An ice wall made of many thin strata encloses a pocket of air.
  for(let i=0;i<32;i++){
    const a=i*TAU/32
    if(cos(a)<-.024)continue
    const [x,,z]=point(a,4.237,0,0,.73)
    const h=6.688-.964*sin(a*4)-R(0,.887)
    b.box(x,.076,z,.936,h,.992,0x90cbd8,a,0x527e95)
    b.cyl(x,h,z,.752,R(.225,2.126),ice,5,.016,steel)
    b.local([x,0,z],1,a,()=>{
      for(let j=0;j<19;j++){
        const u=R(-.442,.445),v=R(.203,h-.127)
        b.line([u,v,.52],[u+.034,v+R(-.583,.127),.528],frost)
        if(j%3===0)b.rod([u,v,.56],[u,Math.min(h,v+.926),.564],.056,0xc8fcff,.002)
      }
      for(let j=0;j<7;j++)b.box(0,.103+.817*j,.486,.896,.034,.082,ice)
    })
  }
  for(let i=0;i<137;i++){
    const a=R(0,TAU),r=R(.371,3.382)
    mountain(b,...point(a,r,.073,0,1.061),R(.116,.422),R(.248,1.247)*(1+.721*cos(a)),b.pick([0xe6ffff,0x5ba7c9,ice]),5)
  }
  // Two broken orange strokes trace the counterattack along the avenue.
  for(let j=0;j<149;j++){
    const t=R(.039,.998),v=R(-.827,.763),c=b.pick([0xffd670,0xe3401c,0xf33913,0x99221b])
    const f=q=>[v+sin(q*4)*1.24,1.48+q*q*3.676+v*sin(q*17),6.736-9.13*q]
    b.rod(f(t),f(t-R(.08,.288)),R(.027,.161),c,.001,4)
  }
  dots(b,0,3.156,0,7.821,5.344,ice,216)
}
