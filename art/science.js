// The institute and satellite rooms inside Squad Twelve. The three doors
// connect topics, not a known floor plan. Each room has its own palette.
import {black,cream,PI,TAU,sin,cos,tint,point,mix} from './ink.js'
import {side,ink,gold,paper} from './first.js'
const teal=0x48bdaf,night=0x191f27,glow=0x90e7d9,red=0xf7683b,steel=0x708188,navy=0x343f4b,white=0xdce1da,chrome=0x9fa8a7,lemon=0xf0ac42
function rim(b,r=8.667,c=navy,e=glow){
  b.cyl(0,-1.094,0,r-.662,1.062,night,56,r,black)
  b.cyl(0,-.398,0,r-.031,.103,e,56,r,black)
  b.cyl(0,-.268,0,r+.073,.298,c,56,r+.192,black)
  b.band(0,.036,0,r-.321,.122,steel)
  b.band(0,.038,0,r-1.042,.043,e)
  for(let j=0;j<48;j++){
    const a=j*TAU/48
    b.box(...point(a,r-.684,.042),.15,.015,.461,j%4?night:e,a)
  }
}
function loop(b,x,z,y,r,c,w=.18,n=44){
  for(let j=0;j<n;j++){
    const q=t=>point(t*TAU/n,r,y,x,z)
    b.rod(q(j),q(j+1),w,c,w,8)
  }
}
function cable(b,a,c,r,color,dip=.761){
  const p=i=>{
    const [x,y,z]=mix(a,c,i/21)
    return [x,y-dip*sin(i*PI/21),z]
  }
  for(let j=0;j<21;j++)b.rod(p(j),p(j+1),r,color)
}
function monitor(b,x,y,z,w,h,mode=0,color=glow){
  b.box(x,y,z,w+.267,h+.342,.317,night,0,black)
  b.box(x,y+.148,z+.168,w,h,.083,0x0b2025,0,black)
  const p=(u,v)=>[x+(u-.5)*w,y+.162+h*v,z+.218]
  if(!mode){
    for(let j=0;j<11;j++)b.line(p(.08*j+.093,.112),p(.08*j+.093,.9),0x2d5655)
    for(let j=0;j<8;j++)b.line(p(.048,.1*j+.115),p(.96,.1*j+.115),0x2d5655)
    for(let j=-1;j<=1;j++){
      const pts=[]
      for(let i=0;i<112;i++){
        const u=.047+i*.0081,f=.5+.224*j+.046*sin(u*18+j*4)+.024*sin(u*69-j)+.131*Math.exp(-((u-.491-.122*j)**2)/.0022)*cos(u*126.2+j)
        pts.push(p(u,f))
      }
      b.path(pts,j===0?red:color)
      b.path(pts.map(([x,y,z])=>[x,y+.023,z+.003]),j===0?red:color)
    }
  }else{
    for(let j=0;j<15;j++){
      const y=.102+.0562*j,c=j%4===1?lemon:color
      const last=b.rand(.32,.815)
      for(let i=.059;i<last;i+=b.rand(.054,.162))b.line(p(i,y),p(i+.034,y),c)
      b.line(p(.86,y),p(.96,y),j%2?c:0x3a7a80)
    }
  }
  b.box(x+w*.386,y+.053,z+.167,.277,.039,.042,color)
}
function consoleDesk(b,x,z,angle=0,lit=glow){
  b.local([x,.069,z],1,angle,()=>{
    b.box(0,0,0,2.644,1.117,1.517,0x444e57,0,black)
    b.box(0,1.076,0,3.01,.199,1.97,chrome,0,ink)
    b.box(0,1.265,.128,2.352,.094,1.033,night,0,ink)
    for(let i=-6;i<=6;i++)for(let j=-2;j<=2;j++)b.box(i*.163,1.367,.14+j*.182,.133,.042,.098,b.pick([navy,chrome,lit,steel]))
    monitor(b,0,1.293,-.662,2.371,1.493,1,lit)
    b.cyl(0,.052,1.782,.521,.162,night,12,.326,ink)
    b.cyl(0,.184,1.782,.104,.762,steel,12,.139)
    b.cyl(0,.931,1.782,.536,.222,0x39333d,16,.571,ink)
    b.box(0,1.082,2.168,.691,1.026,.231,0x232c34,0,ink)
  })
}
function portal(b,x,y,z,word,color=teal,numeral=''){
  b.local([x,y,z],1,0,()=>{
    b.box(0,0,0,4.537,5.871,2.161,steel,0,ink)
    b.box(0,.015,1.102,3.697,4.683,.299,night,0,black)
    for(const s of side){
      b.box(.777*s,.081,1.221,1.482,4.291,.27,0x455962,0,black)
      b.box(s*1.767,.083,1.251,.081,4.506,.079,color)
      b.box(s*1.405,.117,1.348,.053,4.134,.043,navy)
      for(let j=0;j<3;j++)b.box(s*.614,3.367+j*.131,1.37,.889,.059,.081,black)
    }
    b.box(0,4.518,1.278,3.565,.097,.229,color)
    b.sign(word,0,5.204,1.109,3.963,.838,{fg:'#d4eee5',bg:'#16272a'})
    if(numeral)b.sign(numeral,.739,2.026,1.373,.946,1.193,{fg:'#bbebe3',bg:'transparent'})
    for(let k=0;k<4;k++)b.box(0,.092*k,2.069-.23*k,4.311,.094,.449,chrome,0,black)
  })
}
export function institute(b){
  rim(b,9.412,navy,teal)
  // An exposed service arc. Three separate thresholds, with signs high
  // enough that the traveler can still read them above the door controls.
  for(let i=-9;i<=9;i++){
    const a=i*.184,h=7.789-.165*Math.abs(i)
    b.local(point(a,8.732,.038),1,a,()=>{
      b.box(0,.012,0,1.632,h,.352,0x526068,0,black)
      b.box(-.778,.012,.164,.118,h+.21,.311,night,0,ink)
      for(let j=0;j<6;j++)b.box(0,h-1.41+j*.181,.179,1.192,.107,.098,night)
      b.box(0,h-.331,.19,1.456,.094,.136,glow)
    })
  }
  const names=['霊能','電波計測','通信技術']
  for(let j=-1;j<=1;j++){
    const x=j*5.852,z=j===0?-5.031:-1.717
    portal(b,x,.05,z,names[j+1],j?glow:lemon)
    for(const s of side){
      const u=x+1.479*s
      b.cyl(u,5.881,z,.379,2.771,chrome,12,.38,ink)
      for(let k=0;k<5;k++)b.cyl(u,6.12+k*.533,z,.443,.162,navy,14,.45,ink)
      cable(b,[u,8.649,z],[u*.762,9.584,-4.299],.224,steel,.103)
    }
    const a=j*.913
    b.box(...point(a,3.21,.063,0,2.711),.23,.053,4.172,0x91a892,a)
  }
  b.box(0,9.049,-4.713,14.31,1.121,1.431,steel,0,ink)
  b.sign('技術開発局',0,9.615,-3.98,5.361,1.016,{bg:'#1d242c',fg:'#eeedda'})
  b.cyl(0,.051,3.763,2.412,.294,night,43,2.132,ink)
  b.cyl(0,.348,3.763,1.806,1.214,steel,42,1.498,ink)
  loop(b,0,3.763,.852,1.799,navy,.157)
  b.cyl(0,1.56,3.763,2.316,.293,ink,42,2.431,black)
  b.cyl(0,1.852,3.763,2.138,.083,0x173a41,43)
  for(let j=0;j<5;j++)b.ring(0,1.941,3.763,.4+j*.347,teal)
  for(let j=0;j<36;j++){
    const a=j*TAU/36
    b.line(point(a,.54,1.949,0,3.763),point(a,2.082,1.949,0,3.763),0x428b87)
  }
}
export function instruments(b){
  rim(b,8.843,0x63534a,gold)
  // A golden soul pill suspended in a measuring frame. No claim about
  // which specific invention originated in this particular room.
  b.cyl(0,.046,0,3.687,.994,night,48,3.752,ink)
  b.cyl(0,1.069,0,3.38,.599,steel,48,2.634,ink)
  b.cyl(0,1.67,0,2.501,.148,0x171e23,54)
  for(let i=0;i<9;i++)b.ring(0,1.824,0,.586+.206*i,lemon)
  for(const s of side){
    const x=s*4.182
    b.cyl(x,.04,-.978,1.003,7.715,steel,9,.703,ink)
    for(let i=0;i<9;i++)b.cyl(x,.44+i*.881,-.978,1.083-.028*i,.183,night,11,1.06-i*.028,black)
    b.rod([x,7.722,-.978],[x*.481,9.816,-.978],.381,steel)
    b.rod([x*.481,9.816,-.978],[.262*s,8.912,-.034],.255,gold)
    b.rod([x,4.871,-.87],[x*.499,5.302,.02],.463,night,.31)
    b.rod([x*.511,5.302,.02],[1.472*s,5.298,.02],.31,chrome,.064)
    for(let i=0;i<5;i++)cable(b,[x,7.241+i*.115,-.677],[x*1.579,1.469,.71+i*.29],.099,i%2?steel:night,1.783)
  }
  // Meridian rings, a fine plumb line and a faceted amber sphere.
  for(let j=0;j<3;j++){
    const a=PI/3*j+.21,r=3.987-j*.206
    const at=t=>[r*cos(a)*sin(t),5.514+r*cos(t),r*sin(a)*sin(t)]
    for(let i=0;i<72;i++){
      const t=i*TAU/72
      b.rod(at(t),at(t+TAU/72),.064,j?gold:0xeeaf52)
      if(i%4===0)b.cyl(...at(t),.083,.129,cream,6)
    }
  }
  for(let j=-10;j<10;j++){
    const y=j*.139
    const r=t=>Math.sqrt(Math.max(0,1.39**2-t*t))
    b.cyl(0,5.505+y,0,r(y),.14,j>6?0xffda7d:lemon,28,r(y+.139))
  }
  b.rod([0,1.804,0],[0,9.201,0],.027,paper)
  for(const s of side)consoleDesk(b,s*4.802,3.634,s*.351,lemon)
}
export function measure(b){
  rim(b,9.366,navy,teal)
  for(let i=-2;i<=2;i++){
    const a=i*.474
    b.local(point(a,7.886,.063),1,a,()=>{
      b.box(0,0,0,3.897,7.781,.484,0x495969,0,ink)
      for(let j=0;j<2;j++)monitor(b,0,1.12+j*3.244,.316,3.396,2.811,i===2&&j===1?1:0)
      b.box(0,.923,.328,3.59,.089,.115,teal)
    })
  }
  // The Human World measured in miniature.
  b.cyl(0,.064,.371,5.734,.379,night,47)
  b.cyl(0,.442,.371,4.685,1.127,steel,47,4.372,ink)
  b.cyl(0,1.546,.371,5.168,.339,night,51,5.422,black)
  b.cyl(0,1.89,.371,5.077,.103,0x13383c,49)
  for(let i=0;i<7;i++)b.ring(0,1.998,.371,4.973-.246*i,teal)
  for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){
    if(i*i+j*j>37||i===0||j===2)continue
    const h=b.rand(.118,.866)+(j<-2?.342:0)
    b.box(.513*i,2.003,.511*j+.341,.406,h,.378,b.pick([0x20746d,0x3f7e7f,0x2c5154]),0,glow)
  }
  for(let j=0;j<3;j++){
    const x=1.334-j*1.471,z=j-1.6
    const c=j===1?red:glow
    b.cyl(x,2.002,z,.051,2.397,c,7,.046)
    b.ring(x,4.42,z,.402,c)
    b.ring(x,4.42,z,.217,c)
  }
  for(const s of side)consoleDesk(b,s*4.318,4.162,s*.596)
}


export function comms(b){
  const signal=0xaad778
  rim(b,9.494,0x454b4b,signal)
  // One door leads into the separate ninth room. The light green
  // arcs connect racks of receivers to a pair of deployed handsets.
  portal(b,4.581,.088,-3.945,'第九通信室',signal,'九')
  for(let j=-4;j<=0;j++){
    const a=j*.414
    b.local(point(a,7.988,.052),1,a,()=>{
      b.box(0,0,0,3.231,7.391,.522,navy,0,ink)
      monitor(b,0,4.114,.353,2.761,2.647,1,signal)
      for(let i=0;i<8;i++){
        const y=.274+i*.437
        b.box(0,y,.434,2.989,.346,.551,night,0,black)
        for(let k=-5;k<=5;k++){
          if(b.rand()>.58)continue
          b.box(k*.231,y+.146,.739,.121,.112,.121,b.pick([red,steel,signal]))
        }
        if(i===0||i===6)cable(b,[-.782,y+.172,.742],[1.047,y+1.966,.742],.035,signal,.327)
      }
    })
  }
  for(let i=0;i<9;i++){
    const x=-5.441+.511*i
    cable(b,[x,7.443,-3.981-.377*i],[3.048+i*.381,5.964,-3.714],.064,i%3===1?gold:ink,-1.616)
  }
  // Hinged Denreishinki models held in their service fixtures.
  for(const s of side){
    const x=s*2.289
    b.local([x,.067,3.372],1,.174*s,()=>{
      b.cyl(0,0,0,1.727,.261,night,22,1.591,black)
      b.cyl(0,.247,0,1.416,1.276,steel,14,1.073,black)
      b.cyl(0,1.479,0,1.353,.171,ink,24)
      b.box(0,1.646,0,1.703,.351,2.491,0x24262e,0,black)
      b.box(0,1.844,-1.049,1.731,2.799,.298,s>0?0x423442:0xe0d8be,0,black)
      b.box(0,2.378,-.873,1.417,1.758,.137,night,0,ink)
      b.box(0,2.452,-.791,1.218,1.554,.049,0x485e43)
      b.sign(s>0?'通信':'空座',0,3.201,-.756,.871,.511,{bg:'transparent',fg:'#baff8b'})
      b.box(0,4.293,-.891,.596,.093,.093,night)
      b.cyl(-.713,4.592,-1.068,.074,1.414,steel,8,.05)
      for(let i=-1;i<2;i++)for(let j=0;j<4;j++)b.box(i*.433,1.986,-.416+j*.446,.338,.128,.292,j===0&&i===1?red:chrome,0,ink)
    })
  }
}
function globe(b,x,y,z,r,c,w=1){
  for(let j=-7;j<=7;j++){
    const at=t=>r*cos(t*PI/15)
    const u=t=>r*w*sin(t*PI/15)
    b.cyl(x,y+u(j-.5),z,at(j-.5),u(j+.5)-u(j-.5),c,26,at(j+.5))
  }
}
export function samples(b){
  const violet=0xb8adf6
  rim(b,9.297,0x48405d,violet)
  b.box(0,.028,-6.42,12.931,7.29,.463,night,0,black)
  b.sign('第九通信室',0,6.555,-6.148,5.433,.98,{bg:'transparent',fg:'#dcd4ff'})
  for(let j=-2;j<=2;j++)monitor(b,2.498*j,.912,-6.093,2.072,4.661,j%2,violet)
  for(const s of side){
    b.local([s*6.386,.065,-.231],1,.588*s,()=>{
      b.box(0,0,0,2.239,5.165,2.478,steel,0,black)
      monitor(b,0,1.766,1.359,1.879,2.783,0,violet)
      b.box(0,.696,1.336,2.041,.421,.253,ink,0,black)
      for(let j=0;j<3;j++)b.cyl((j-1)*.524,5.171,0,.184,.423,chrome,10,.181,black)
    })
  }
  b.cyl(0,.088,.876,4.264,1.639,0x353144,12,3.143,night)
  b.cyl(0,1.715,.876,3.562,.329,steel,19,3.74,black)
  b.cyl(0,2.031,.876,3.337,.052,0x282337,46)
  for(let j=0;j<8;j++)b.ring(0,2.087,.876,.343+j*.396,violet)
  for(const [x,y,z,degree] of [[-2.165,4.212,.956,11],[1.856,4.62,.134,8],[-.186,6.442,-.018,12],[.46,3.162,2.011,5]]){
    const top=[x,y,z]
    b.line([x,2.085,z],top,teal)
    globe(b,x,y,z,.247,violet)
    for(let j=0;j<degree;j++){
      const a=j*TAU/degree
      const p=point(a,b.rand(.589,1.122),y+b.rand(-.89,.936),x,z)
      b.line(top,p,0xada1f3)
      b.cyl(...p,.103,.171,j%2?violet:teal,5,.146)
    }
  }
  consoleDesk(b,.33,5.176,-.108,violet)
}


// A separate comic sideline of the Twelfth Division, with the silhouette
// of a reclining treatment chair and swing-arm lights.
export function cosmetic(b){
  const plum=0x582d50,rose=0xa5506b,copper=0xba8952
  b.box(0,-.721,0,16.561,.679,12.452,0x514149,0,ink)
  for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++)b.box(i*1.497,-.052,j*1.378,1.485,.084,1.368,(i+j)%2?0xddc9bc:0xe3d5cd)
  b.box(0,.007,-6.021,16.512,7.371,.317,0xb9a7a4,0,ink)
  b.box(0,7.371,-6.022,16.638,.213,.461,plum,0,ink)
  b.box(0,4.901,-5.731,13.946,1.906,.248,plum,0,ink)
  b.sign('マジカル☆クリニック',0,5.883,-5.569,12.867,1.312,{bg:'transparent',fg:'#fff0ca'})
  // Reagent cabinet and bottles.
  for(const s of side){
    const x=s*5.581
    b.box(x,.032,-4.978,4.889,2.003,1.518,0xe6dece,0,ink)
    b.box(x,1.994,-4.963,5.031,.154,1.684,plum,0,black)
    for(let i=0;i<3;i++)for(let j=0;j<4;j++){
      const u=x-1.603+i*1.599
      b.box(u,.119+j*.461,-4.191,1.526,.426,.071,chrome,0,ink)
      b.box(u,.392+j*.461,-4.132,.728,.074,.154,steel,0,ink)
    }
    for(let i=0;i<9;i++){
      const u=x-2.04+i*.513,z=b.rand(-5.414,-4.697),h=b.rand(.521,1.504)
      b.cyl(u,2.146,z,.192,h,b.pick([0x908038,plum,copper,night,0x66a7a0]),13,.196,ink)
      b.cyl(u,2.142+h,z,.176,.156,steel,11,.125,night)
      b.cyl(u,2.349,z,.197,h*.36,white,13)
    }
  }
  b.cyl(0,.056,.497,1.674,.419,navy,32,1.359,ink)
  b.cyl(0,.47,.497,.627,1.096,chrome,24,.561,ink)
  b.box(0,1.562,.373,2.931,.513,2.59,plum,0,ink)
  b.box(0,2.072,.37,2.747,.244,2.513,rose,0,ink)
  const tilted=(p,q,u,t,width,color)=>{
    for(const s of side)b.quad([s*width,...p],[s*width,...q],[s*width,...u],[s*width,...t],plum,black)
    for(const [a,c] of [[p,q],[q,u],[u,t],[t,p]])b.quad([-width,...a],[-width,...c],[width,...c],[width,...a],a===p?color:plum,black)
  }
  tilted([2.292,-.854],[4.139,-3.542],[3.673,-3.839],[1.581,-1.116],1.384,rose)
  tilted([2.268,1.653],[1.362,3.554],[.917,3.409],[1.597,1.374],1.287,rose)
  b.box(0,4.091,-3.62,2.311,.793,.914,plum,0,ink)
  for(const s of side){
    b.box(s*1.521,1.775,.39,.159,1.06,.292,chrome,0,black)
    b.box(s*1.593,2.804,.305,.397,.215,2.517,plum,0,black)
  }
  b.cyl(-5.828,.051,.857,.693,.388,steel,20,.435,black)
  b.cyl(-5.828,.436,.857,.151,6.131,chrome,16)
  const p=[-5.818,6.568,.857],q=[-3.271,7.859,.567],t=[.11,7.021,-.514]
  b.rod(p,q,.311,chrome);b.rod(q,t,.243,steel)
  for(const v of [p,q,t])globe(b,...v,.415,plum)
  b.cyl(.134,6.031,-.517,1.686,.822,chrome,24,.579,ink)
  b.cyl(.134,5.88,-.517,1.744,.223,plum,29,1.688,black)
  for(let i=0;i<12;i++)b.cyl(...point(i*TAU/12,1.267,5.784,.134,-.517),.271,.123,cream,11)
  monitor(b,5.724,2.102,.836,3.131,2.166)
  b.cyl(5.724,.046,.836,.611,.181,steel,17,.322,ink)
  b.cyl(5.724,.209,.836,.118,2.144,steel,13)
}
export function doubles(b){
  // A repeating double helix in open containment columns. The two
  // colors echo the scientist's own divided appearance.
  const green=0x7adeaa,amber=0xe5b757
  rim(b,9.181,0x323445,amber)
  for(let j=-1;j<2;j++){
    const x=5.648*j,z=j?-.536:-3.271
    b.local([x,0,z],j?.797:1,0,()=>{
      for(let i=0;i<3;i++){
        const y=.084+i*.418,r=3.301-i*.19
        b.cyl(0,y,0,r,.414,i===1?steel:night,24,r-.151,ink)
        b.cyl(0,9.702+y,0,3.021,.415,i===1?steel:night,24,3.054,ink)
      }
      b.cyl(0,1.312,0,2.194,.161,j>0?green:amber,33,2.194)
      for(let i=-6;i<=6;i++){
        const a=i*.399,[x,,z]=point(a,2.647)
        b.box(x,1.261,z,.159,8.563,.172,steel,a,black)
        if(i%2===0)b.box(x*.96,1.773,z*.96,.067,7.426,.063,i<0?amber:green,a)
      }
      for(const y of [1.73,9.3])loop(b,0,0,y,2.826,steel,.171)
      const at=(k,s)=>point(PI*(k/21+j)+PI*s,1.448,1.616+.085*k)
      for(let i=0;i<90;i++){
        if(i%3===1)b.rod(at(i,0),at(i,1),.036,0x547585)
        b.rod(at(i,0),at(i+1,0),.096,green)
        b.rod(at(i,1),at(i+1,1),.096,amber)
      }
      b.sign(String(j+2).padStart(2,'0'),0,10.437,3.118,1.414,.976,{bg:'#191d28',fg:'#eae5d5'})
    })
  }
  for(const s of side){
    cable(b,[s*5.629,8.64,-.371],[s*1.346,11.029,-3.049],.27,steel,-.857)
    consoleDesk(b,2.736*s,3.329,s*.601,s<0?amber:green)
  }
}
export function convergence(b){
  const violet=0xaf698b,plum=0x713958
  rim(b,9.336,0x2e232e,violet)
  b.cyl(0,.042,0,5.763,.493,ink,19,4.091,black)
  b.cyl(0,.514,0,3.347,1.316,plum,17,3.326,black)
  for(let i=0;i<5;i++)loop(b,0,0,.686+.223*i,3.393,i%2?gold:night,.104)
  b.cyl(0,1.822,0,2.231,1.811,steel,14,1.087,black)
  // Unfolding petals surround the sample. Masses escaping through the
  // outside pipes cross the base of the room.
  for(let j=0;j<14;j++){
    const a=j*TAU/14,k=j%2
    const at=(u,t)=>{
      const r=1.334+(4.064+k*1.711)*sin(t*1.503)
      const y=2.265+(k?2.81:6.15)*t**2+.571*sin(PI*t)
      const h=.279*sin(PI*t)**.65
      return point(a+h*u,r,y+.337*(1-Math.abs(u))*sin(t*PI))
    }
    for(let i=0;i<16;i++){
      const t=i/16,u=(i+1)/16
      for(const s of side){
        b.quad(at(s,t),at(0,t),at(0,u),at(s,u),tint(s<0?plum:violet,.72+t*.44))
        b.line(at(s,t),at(s,u),black)
      }
      b.line(at(0,t),at(0,u),0xebba80)
    }
    const x=7.503*sin(a),z=-7.503*cos(a)
    b.cyl(x,.067,z,.701,1.087,chrome,9,.522,ink)
    b.cyl(x,1.171,z,.563,.257,ink,9,.531,black)
    for(let i=0;i<26;i++){
      const r=1-i/26
      b.cyl(x+r*.643*sin(i),1.398,z+r*.504*cos(i),r*.141,.23+(j<4?3.272:1.329)*b.rand(),cream,6,.024)
    }
  }
  b.cyl(0,3.614,0,.859,1.876,night,16,.353,ink)
  b.cyl(0,5.478,0,.576,.236,gold,22,.62,ink)
  b.cyl(0,5.73,0,.459,1.379,0xe0ebdb,18,.46,ink)
  b.cyl(0,5.922,0,.462,.602,0xa63741,18)
  b.cyl(0,7.113,0,.489,.19,ink,18,.492)
  b.cyl(0,7.296,0,.344,.082,gold,18)
}

