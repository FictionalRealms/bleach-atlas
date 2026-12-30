import {TAU,PI,sin,cos,black,cream,point,mix,tint} from './ink.js'
import {earth,mountain} from './forms.js'
import {layers} from '../data/locations.js'

const white=0xfffef7,ash=0x999994,sand=0xe3dccd,slate=0x34363c
// Curved interior wall with a genuine section, including the open ends.
export function wall(b,r,y,h,a=-1.64,e=1.64,col=white,thickness=.134){
  let prev
  const k=Math.ceil(36*(e-a)/TAU)
  for(let i=0;i<=k;i++){
    const t=a+(e-a)*i/k,edge=point(t,r,y),inner=point(t,r-thickness,y)
    const lip=point(t,r,y+h),rim=point(t,r-thickness,y+h)
    if(!i||i===k)b.quad(edge,inner,rim,lip,col,black)
    if(prev){
      const [u,v,w,x]=prev
      b.quad(edge,u,w,lip,tint(col,.64+.31*sin(t+.15)))
      b.quad(v,inner,rim,x,tint(col,.74+.16*cos(t+.84)))
      b.quad(lip,w,x,rim,col)
      b.line(lip,w,black);b.line(x,rim,black)
    }
    prev=[edge,inner,lip,rim]
  }
}
function chair(b,x,y,z,w,c=black,r=0){
  b.local([x,y,z],w,r,()=>{
    b.box(0,0,0,.776,.875,.854,c,0,0x39383b)
    b.box(0,.82,-.373,.781,1.19,.132,c,0,0x39383b)
    b.box(0,.91,.05,.659,.091,.73,0x383539)
    for(const s of [-1,1])b.box(s*.359,.842,.063,.108,.348,.64,c)
  })
}
function platform(b,h=1,c=cream){
  b.cyl(0,0,0,1.157,h,c,32,1.157,0x564e4a)
  b.cyl(0,h-.095,0,1.193,.086,c===black?slate:0xceccc5,36,1.19,black)
  b.cyl(0,h,.0,1.24,.058,c,36,1.24,black)
  b.ring(0,h+.063,0,.923,0x968f88,48)
  b.box(0,.015,1.154,.346,h*.81,.068,black,0,0x252328)
}
function gathering(b){
  b.cyl(0,.05,0,1.947,.45,cream,48,1.947,black)
  b.cyl(0,.485,0,1.986,.075,0xd0ceca,48,1.986,black)
  b.cyl(0,.555,0,1.951,.042,white,48,1.951,black)
  wall(b,1.899,.58,1.586,-1.37,1.37)
  for(let j=-5;j<=5;j++){
    const [x,y,z]=point(j*.255,1.714,.631)
    b.box(x,y,z,.09,1.471,.06,j===0?black:0xbebbb5,j*.255)
  }
  b.box(0,.61,0,2.56,.245,.739,black)
  b.box(0,.842,0,2.73,.114,.884,white,0,black)
  b.box(0,.961,0,2.714,.009,.078,0x24262b)
  for(let i=-2;i<=2;i++)for(const s of [-1,1]){
    chair(b,i*.514,.598,.68*s,.267,black,s<0?0:PI)
    const a=i*.514+.089
    b.cyl(a,.955,.277*s,.073,.016,cream,12,.076,black)
    b.cyl(a,.97,.277*s,.042,.065,white,10,.056,black)
    b.cyl(a,1.036,.277*s,.042,.007,0x634131,10)
  }
  chair(b,-1.638,.597,0,.31,white,-PI*.5)
  b.ring(0,.604,0,1.59,0x76706a)
  for(let j=0;j<5;j++)b.box(0,0,1.765+j*.115,.86,.58-.114*j,.156,cream,0,0x65635f)
}
function fifth(b){
  platform(b,2.44)
  for(let j=-4;j<=4;j++){
    const a=PI*.297+j*.59
    b.box(...point(a,1.16,.43),.143,1.74,.068,slate,a)
  }
  wall(b,1.143,2.491,1.354,-1.19,1.19)
  for(let j=0;j<7;j++)b.box(0,2.5,.932-j*.17,1.41-j*.066,.082*(j+1),.184,0xdbdad2,0,0x5a5c60)
  b.box(0,2.456,-.459,.98,.637,.639,white,0,black)
  chair(b,0,3.083,-.451,.686,0x25252b)
  for(const s of [-1,1])b.box(.57*s,2.487,-.5,.158,1.821,.213,white,0,black)
  b.box(0,3.835,-.757,.063,1.138,.065,black)
}
function jail(b){
  platform(b,.573)
  for(const s of [-1,1]){
    b.box(s*.919,.624,-.134,.107,1.845,1.494,white,0,black)
    b.box(s*.568,.624,-.859,.674,1.85,.138,white,0,black)
    b.box(s*.896,2.44,-.159,.206,.056,1.592,ash)
  }
  b.box(0,.624,-.859,.52,.411,.138,cream,0,black)
  b.box(0,2.129,-.859,.546,.345,.138,cream,0,black)
  b.box(0,1.038,-.892,.476,1.09,.012,0x86b5d7)
  b.box(0,1.147,-.879,.468,.058,.012,0xe8f5ff)
  b.box(0,.63,.196,1.328,.016,.923,0x4d4950,0,black)
  for(let i=-2;i<=2;i++){
    const x=i*.254
    b.box(x,.651,.19,.144,.008,.822,0xcdc0af)
    b.box(x,.664,.2,.113,.015,.113,0x625851,PI/4)
  }
  b.cyl(-.58,.644,-.418,.139,.286,0x8b8272,10,.129,black)
  b.cyl(-.58,.932,-.418,.199,.024,white,14,.191,black)
}
function laboratory(b){
  platform(b,.646)
  wall(b,1.22,.694,1.88,-1.93,1.77,slate)
  for(let j=-3;j<=3;j++){
    const [x,,z]=point(.49*j,.859)
    const h=j%2===0?1.496:1.031
    b.cyl(x,.69,z,.171,h,0xb58da8,12,.172,0x362535)
    b.cyl(x,.69+h,z,.189,.096,black,12,.193,black)
    for(let i=0;i<4;i++)b.ring(x,.72+h*i/4,z,.174,0x593645,14)
    b.rod([x,h+.81,z],[x,h+.901,z-.104],.026,black)
    b.rod([x,h+.9,z-.104],[0,2.611,-.607],.029,black)
    b.line([x,.733,z+.18],[x,h+.631,z+.18],white)
  }
  b.box(0,.69,.324,.703,.227,.604,black,0,black)
  b.box(0,.91,.328,.817,.046,.612,white,0,black)
  for(let j=-2;j<=2;j++)b.cyl(j*.139,.963,.343,.041,.164,0x946989,8,.021)
}
function darkness(b){
  platform(b,.931,black)
  b.cyl(0,.966,0,1.142,.094,0x35343b,36)
  wall(b,1.2,1.036,2.139,-2.47,.84,0x282732)
  wall(b,1.199,1.032,1.881,1.271,1.94,0x221f27)
  for(let j=-4;j<=2;j++){
    const a=j*.486-.25
    const [u,,v]=point(a,.96)
    b.cyl(u,1.05,v,.076,1.141,black,8,.072,0x5a5761)
    b.cyl(u,2.185,v,.15,.053,0xbfbcc2,8,.157,black)
    let p=[u,2.24,v]
    for(let k=1;k<=7;k++){
      const q=point(a,.96*cos(k/7*PI*.5),2.238+.973*sin(k/7*PI*.5))
      b.rod(p,q,.047,0x635b66);p=q
    }
  }
  b.tri([.969,1.065,-.654],[.273,1.065,.816],[-.1,1.065,.707],0xe1dccf)
  b.ring(0,1.07,0,.42,0xcdbeb2)
}
function hall(b,id){
  const high=id==='harribel',y=high?1.224:.344,ink=id==='nel'?0x829f96:0x302e33
  platform(b,y)
  wall(b,1.12,y+.054,high?1.539:1.06,-1.986,1.847)
  if(high){
    for(let j=-3;j<=3;j++){
      const a=j*.516,[x,,z]=point(a,.951)
      b.box(x,y+.067,z,.169,1.529,.058,0x494645,a)
      b.cyl(x,y+1.576,z,.096,.59,white,6,0,black)
    }
    for(const s of [-1,1]){
      b.box(.676*s,y+.073,.431,.325,.236,.519,white,0,black)
      b.box(.676*s,y+.296,.431,.268,.018,.411,0xe3ac58)
    }
    chair(b,0,y+.068,-.414,.53,white)
  }else if(id==='zommari'){
    for(let j=-2;j<=2;j++)b.box(j*.247,y+.069,-.766,.099,1.75,.09,slate,0,black)
    for(let j=0;j<5;j++)b.cyl(0,y+.062+.065*j,0,.896-.114*j,.062,j%2?white:ash,28,.903-.114*j,black)
    b.cyl(0,y+.384,0,.284,.093,0x55505f,16)
    for(let j=0;j<12;j++)b.line(point(j*PI/6,.852,y+.132),point(j*PI/6,1.062,y+.064),ash)
  }else if(id==='starrk'||id==='nel'){
    b.box(-.186,y+.068,-.133,1.236,.226,.736,ink,0,black)
    b.box(-.186,y+.287,-.133,1.265,.105,.725,0xe5dbc6,0,black)
    b.box(-.579,y+.392,-.138,.253,.124,.538,white,.062,black)
    b.box(.498,y+.067,-.132,.117,.717,.788,ink)
    b.box(.09,y+.387,-.116,.67,.049,.743,ink,.013,black)
    if(id==='nel'){
      for(const s of [-1,1])b.cyl(.809*s,y+.066,.439,.094,.879,white,7,.098,black)
      b.band(0,y+.07,0,.927,.077,ink,36)
    }else b.box(-.396,y+.172,-.813,.632,.658,.108,black,0,black)
  }else{
    for(let j=-2;j<=2;j++){
      const a=j*.481
      b.box(...point(a,.967,y+.437),.413,.563,.092,black,a)
      b.box(...point(a,.913,y+.482),.324,.416,.021,0x647d82,a)
      b.box(...point(a,.875,y+.599),.171,.108,.021,0xc7d4d2,a)
    }
    b.box(0,y+.074,-.266,1.237,.311,.429,black,0,black)
    chair(b,.179,y+.079,.186,.284,slate,PI)
  }
}
function battlefield(b,id){
  const R=b.rand
  if(id==='barragan'){
    for(let j=0;j<3;j++)b.cyl(0,.059+j*.126,0,.916-j*.119,.123,0x514f51,9,.917-j*.119,black)
    chair(b,0,.437,-.171,.51,0x393539)
    for(let j=0;j<12;j++){
      const [x,,z]=point(j*TAU/12,.867)
      b.rod([x,.071,z],[1.18*x,R(.172,.967),1.16*z],.083,0x756f65,0)
    }
    return
  }
  const count={arena:21,nnoitra:34,yammy:39}[id]||16
  if(id==='arena')b.band(0,.081,0,1.038,.04,0xbda98e,38)
  for(let j=0;j<count;j++){
    const a=R(0,TAU)
    const v=point(a,R(.62,1.042),.061)
    mountain(b,...v,R(.087,.286),R(.098,id==='arena'?.342:.622),b.pick([0x978e7b,0xc3b8a2,0xbdb3a1]),6)
    if(j%2===0)b.path([v,point(a+.074,.437,.073),point(a+.001,.167,.065)],0x716d69)
  }
  if(id==='yammy')for(let j=0;j<5;j++)b.cyl(-.614+j*.301,.094,-.392,.187,.023,0xbbaa95,7)
}
function privaron(b,id){
  b.cyl(0,0,0,.682,.145,white,24,.699,black)
  b.cyl(0,.141,0,.562,.041,id==='cirucci'?0x897992:0xb7997e,24)
  wall(b,.681,.166,id==='dordoni'?.837:.462,-1.96,1.96)
  if(id==='cirucci')for(let j=0;j<6;j++){
    const x=.42*cos(j*TAU/6),z=.42*sin(j*TAU/6)
    b.cyl(x,.176,z,.045,.944,0x4e434a,7,.074,black)
    b.rod([x,1.16,z],[0,1.44,0],.026,black)
  }
  if(id==='ganten')for(let j=0;j<12;j++)b.line(point(j*PI/6,.108,.201),point(j*PI/6,.51,.202),black)
  if(id==='dordoni')for(let j=-2;j<=2;j++)b.box(j*.146,.21,-.343,.058,.86,.066,black)
}
function passage(b,id){
  if(id==='pillars'){
    for(let j=-1;j<=1;j++)for(const s of [-1,1]){
      const x=j*.607,z=.369*s,h=j===0&&s>0?.427:1.036+j*.301
      b.cyl(x,.031,z,.105,h,0xae3525,10,.113,black)
      b.cyl(x,h+.012,z,.126,.068,0x72261c,10)
    }
    return
  }
  for(let j=-2;j<=2;j++)for(const s of [-1,1]){
    b.box(s*.298,.062,j*.352,.057,1.354,.087,slate)
    b.box(0,1.395,j*.352,.647,.075,.064,cream,0,black)
  }
  b.box(0,.033,0,.658,.043,1.751,0x514e4c,0,black)
}

export function noches(b){
  earth(b,{r:9.6,depth:1.47,top:sand,rough:.004,flat:true,scatter:.21})
  // The wall is opened towards the camera like an architectural section.
  // Voids between the ribs signal moonlight above a man-made day.
  for(let i=0;i<96;i++){
    const a=i*TAU/96
    if(cos(a)<-.436)continue
    const h=1.55+cos(a)*1.711
    b.box(...point(a,9.124),.625,h,.617,white,a,0x857e74,.7)
    if(i%4===0){
      b.box(...point(a,8.782),.284,h+.371,.597,0xede7d9,a,black)
      b.box(...point(a,8.453),.095,h*.87,.029,0x514e51,a)
    }
    b.box(...point(a,9.1,h),.646,.147,.766,cream,a,0x68655e)
  }
  for(let i=0;i<6;i++)for(let j=0;j<10;j++){
    const a=j/10*TAU+i*.36
    b.band(0,.024,0,2.95+i*1.023,.053,0xb7ac9b,21,a,a+.517)
  }
  for(let j=0;j<16;j++){
    const a=j*TAU/16
    b.quad(point(a-.024,2.04,.031),point(a+.024,2.041,.031),point(a+.014,8.79,.031),point(a-.014,8.79,.031),0xede7d7)
  }
  for(const p of layers.noches){
    const [x,,z]=p.xyz
    b.local([x,.039,z],1,0,()=>{
      switch(p.id){
        case 'espada':gathering(b);break
        case 'throne':fifth(b);break
        case 'cell':jail(b);break
        case 'dark':darkness(b);break
        case 'lab':laboratory(b);break
        case 'harribel':case 'zommari':case 'starrk':case 'nel':case 'gin':hall(b,p.id);break
        case 'arena':case 'nnoitra':case 'barragan':case 'yammy':battlefield(b,p.id);break
        case 'tres':
          for(const s of [-1,1]){
            b.box(s*.43,.037,0,.351,1.576,.74,cream,0,black)
            b.box(s*.43,.067,.381,.168,1.27,.017,black)
          }
          b.box(0,1.486,0,1.445,.262,.745,white,0,black)
          b.sign('三桁の巣',0,1.621,.378,1.156,.191)
          break
        case 'cirucci':case 'dordoni':case 'ganten':privaron(b,p.id);break
        case 'pillars':case 'cuatro':passage(b,p.id);break
        case 'entrance':
          b.box(0,0,0,1.505,1.21,.54,white,0,black)
          b.box(0,0,.277,.892,1.055,.037,black)
          b.box(0,0,.303,.025,1.07,.026,white)
          break
      }
    })
  }
}
