// Four memories, each with a different idea of where the ground lies.
import {TAU,PI,cos,sin,mix,point,tint,cream,black} from './ink.js'
import {roof,dots} from './forms.js'
import {horizontal} from './inner.js'
const deep=0x101b2c,haze=0x436980,sky=0x90c1d5,white=0xf4faff,light=0xb9e4f3
const sides=[-1,1]
const glass=[0x98b2c9,0x44556c,0x80a6bb,0xbdd5e1,0x263442]
function fall(b,n=612){
  const R=b.rand
  for(let j=0;j<n;j++){
    const x=R(-9.292,9.292),z=R(-7.28,7.718),y=R(-6.8,7.645)
    b.line([x,y,z],[x-.034,y-R(.038,1.21),z],b.pick([0x40576b,0x60748a,0x8194aa,0x819aac]))
  }
}
function cloudburst(b,x,y,z,r){
  const R=b.rand
  for(let j=0;j<13;j++){
    const a=R(0,TAU),d=R(.191,1.091)
    b.ring(x,y,z,r*d,j%3?0xcceffe:0x608598,24,a,a+R(.7,4.47))
  }
  for(let j=0;j<17;j++){
    const a=R(0,TAU),d=R(.029,.191)*r,h=R(.024,.248)*r
    const p=point(a,d,y,x,z),q=point(a,d*1.72,y+h,x,z)
    b.rod(p,q,.019*r,white,.002,3)
  }
}
function roofWorks(b,x,y,z,w,tall=false){
  b.box(x,y,z,w*.43,.091,w*.563,0x6d8496,0,deep)
  b.box(x+.083,y+.091,z,w*.319,tall?.498:.172,w*.329,0xafc5d0,0,deep)
  if(tall){
    const T=y+.592
    b.cyl(x,T,z,.035,1.41,deep,5,.027)
    for(let i=0;i<3;i++)b.box(x,T+.76+i*.219,z,.4-.054*i,.041,.046,haze,0,black)
    for(const s of sides)b.line([x,T+.71,z],[x+s*w*.21,y+.08,z],deep)
  }
}
export function rainCity(b){
  // Ragged towers at the horizon and two rows of facades on their side.
  const R=b.rand
  for(const s of sides){
    for(let j=0;j<15;j++){
      const x=-(9.316-.574*cos(j))*s,y=(j%8-3.5)*1.586,z=-6.542+Math.floor(j/8)*2.044
      const k=R(1.57,5.197)
      horizontal(b,x,y,z,k,R(1.073,1.559),R(1.258,1.924),s,b.pick(glass))
    }
    for(let i=0;i<8;i++){
      const y=R(-5.103,5.318),z=R(-2.62,1.513)
      horizontal(b,-s*9.271,y,z,R(1.736,4.358),R(.697,1.382),R(.984,1.513),s,b.pick(glass))
    }
  }
  // The upper pane is the pavement. Pavement seams become windows on
  // rotation, with a strip of raindrops over the near edge.
  horizontal(b,-9.03,-2.56,3.02,11.37,2.774,4.281,1,0xa2c5d9)
  horizontal(b,9.03,1.183,-2.138,9.157,2.716,3.915,-1,0x587c99)
  for(let j=-9;j<2;j++){
    for(let k=0;k<3;k++)b.box(j+.428,-1.13,1.14+k*1.842,.927,.023,.095,0x354152,0,deep)
    b.box(j,-1.147,3.028,.069,.103,4.242,0x375062,0,deep)
    if(j%3===0)cloudburst(b,j+.144,-1.033,4.172,R(.216,.895))
  }
  for(let j=0;j<4;j++){
    const y=-2.56+.693*(j-1.5)
    b.box(2.416,y-.208,1.307,.247,.416,.238,0x60798a,0,deep)
    b.box(2.42,y-.023,1.454,.214,.08,.081,black)
  }
  for(let i=0;i<5;i++)cloudburst(b,R(.774,7.832),2.576,R(-3.117,-.782),R(.299,1.049))
  b.rod([-9,-.984,5.153],[2.273,-.984,5.153],.038,deep,.038,4)
  for(let i=0;i<4;i++)b.box(-7.914+i*2.194,-3.953,2.746,.327,2.901,5.301,deep,0,black)
  fall(b,761)
}
function house(b,x,y,z,r){
  const R=b.rand,h=R(.773,1.673),d=r*.942
  const c=b.pick([0x3d657c,0x7896a5,0x7097a8,0x5d8095,0x486375])
  b.box(x,y,z,r,h,d,c,0,deep)
  for(let j=0;j<3;j++)for(const s of sides){
    if(j===0)b.box(x+s*.221*r,y+h*.514,z+d*.508,.363*r,.236,.052,deep,0,0x243046)
    if(j===0)b.box(x+s*.221*r,y+h*.519,z+d*.533,.244*r,.163,.025,haze)
    b.box(x-r*.507,y+.387+j*.261,z+s*.283,.036,.184,.211,deep)
  }
  if(R()>.296)roof(b,x,y+h,z,r*1.227,d*1.124,.386,b.pick([deep,0x324c61,0x2a3749,0x537384]))
  else roofWorks(b,x,y+h,z,r,R()>.56)
}
function bubble(b,x,y,z,w){
  const R=b.rand,a=R(.16,.643)
  const f=(t,r=1)=>[x+cos(t)*w*r,y+sin(t)*w*r,z+.28*cos(t+a)*w]
  for(let j=0;j<19;j++){
    const u=TAU*j/19,v=TAU*(j+1)/19
    const c=j>2&&j<8?white:0x6b9ab5
    b.line(f(u),f(v),c)
    if(j>4&&j<=7)b.quad(f(u),f(v),f(v,.787),f(u,.781),light)
  }
}
function ripple(b,x,y,z,r){
  const R=b.rand
  for(let j=0;j<109;j++){
    const a=R(0,TAU),d=R(r*.133,r)
    b.band(x,y+R(-.058,.062),z,d,R(.019,.094),b.pick([sky,0x6e9db6,light,white,0x4f849f]),26,a,a+R(.16,2.389))
  }
}
function pole(b,x,z,lower){
  b.cyl(x,-4.19,z,.134,5.476+lower,0x385868,10,.103,deep)
  for(let i=0;i<2;i++){
    b.box(x,.589+lower+.427*i,z,2.166,.075,.099,deep,0,black)
    for(const k of [-2,-1,1,2]){
      const q=x+k*.473,h=.632+lower+.427*i
      b.cyl(q,h,z,.049,.174,0x2c4257,5,.033)
      b.cyl(q,h+.154,z,.092,.062,sky,6)
    }
  }
}
export function drowned(b){
  const R=b.rand
  const colors=[0x162436,0x273c50,0x436377,0x384d61]
  for(let j=0;j<84;j++){
    const [x,,z]=point(j*TAU/84,R(6.742,7.799))
    const h=R(.272,2.272)
    b.cyl(x,-6.731-h*.325,z,.019,h+1.428,b.pick(colors),4,R(.627,1.573))
  }
  b.cyl(0,-5.714,0,7.776,1.481,0x213646,84,8.132,deep)
  b.box(0,-4.213,0,2.841,.176,15.167,0x263c4c,0,deep)
  for(let j=-9;j<=9;j++)b.box(0,-4.034,j*.775,.164,.039,.47,sky)
  for(const s of sides)for(let j=-4;j<=4;j++){
    const z=j*1.446,r=7.167-.085*z*z
    for(let k=0;k<4;k++){
      const x=(2.14+1.554*k)*s
      if(Math.abs(x)>r)continue
      if(k>0&&R()>.612){
        const h=R(1.937,4.763)
        b.box(x,-4.22,z,1.472,h,1.404,haze,0,deep)
        for(let i=1;i<h-.25;i+=.399){
          b.box(x,-4.22+i,z,1.489,.204,1.442,0x1b344b,0,0x225371)
          b.box(x,-4.071+i,z,.977,.034,1.455,0x6893b1)
        }
        roofWorks(b,x,h-4.213,z,1.455,R()>.48)
      }else house(b,x,-4.197,z,1.274)
    }
  }
  const poles=[[-1.413,-5.284,1.06],[-1.421,-1.657,0],[-1.513,2.338,-.119],[-1.483,5.827,-.32]]
  for(const [i,[x,z,h]] of poles.entries()){
    pole(b,x,z,h)
    if(!i)continue
    const [X,Z,H]=poles[i-1]
    for(const j of [-2,-1,2]){
      const line=[]
      for(let k=0;k<=20;k++){
        const t=k/20,q=j*.473
        const u=[x+q,1.254+h,z],v=[X+q,1.254+H,Z]
        const p=mix(u,v,t)
        p[1]-=sin(t*PI)*.344
        line.push(p)
      }
      b.path(line,0x9cbfd0)
    }
  }
  ripple(b,0,2.64,0,8.39)
  for(let i=0;i<106;i++){
    const [x,y,z]=point(R(0,TAU),R(.53,7.974),R(-3.817,2.614))
    bubble(b,x,y,z,R(.039,.217))
    bubble(b,x-.063,y+.263,z-.058,R(.02,.082))
  }
  for(let j=0;j<116;j++){
    const u=R(.01,TAU),r=R(.29,7.957),p=point(u,r,2.663)
    const z=p[2],x=p[0],h=R(2.539,7.106)
    b.line(p,[x+.323,h,z+.27],b.pick([0x6993a8,0x446579,0x729fbe]))
    if(j%4===0)cloudburst(b,x,2.744,z,R(.416,.983))
  }
  dots(b,0,0,0,9.383,12.594,sky,279)
}

function buried(b,origin,lean,r,style){
  const tall=style===0,reach=(a,h=0,z=0)=>[origin[0]+a*r*cos(lean)+h*r*sin(lean),origin[1]+h*r*cos(lean)-a*r*sin(lean),origin[2]+z*r]
  const w=tall?.123:.063
  for(const s of sides){
    const a=reach(s*w*.56,.0),d=reach(w*s*1.417,1.668)
    b.quad(a,d,reach(0,1.668,.063),reach(0,.0,.026),s>0?0x8fabbc:glint(tall),deep)
    b.quad(a,d,reach(0,1.668,-.064),reach(0,.0,-.026),s>0?glint(tall):haze)
  }
  if(tall||style%3===1){
    const k=tall?.427:.269
    b.rod(reach(-k,1.624),reach(k,1.624),.061,0xeaaf63,.061,6)
    b.rod(reach(-k,1.666),reach(k,1.666),.041,deep,.047,6)
  }else b.rod(reach(0,1.603),reach(0,1.718),.162,0x4d5960,.153,6)
  b.rod(reach(0,1.672),reach(0,2.296),.066,style%2?deep:0x273046,.057,8)
  b.rod(reach(0,2.282),reach(0,2.351),.087,tall?0xeac16e:0xb4a58f,.078,7)
  for(let i=0;i<5;i++){
    const y=1.74+i*.103
    b.line(reach(-.063,y,.039),reach(.062,y+.058,.054),cream)
    if(tall)b.line(reach(.065,y,.049),reach(-.061,y+.062,.059),cream)
  }
  return reach(0,2.354)
}
const glint=bold=>bold?white:0xc6e6ee
function stream(b,tip,s=1,len=5){
  let a,d
  for(let j=0;j<=100;j++){
    const t=j/100,x=tip[0]+s*len*t,y=tip[1]+sin(13*t)*.282+t*1.279,z=tip[2]+.673*sin(8*t)
    const w=(.284-.1*t)*cos(t*12)
    const p=[x,y+w,z-.099*sin(14*t)],q=[x,y-w,z+.099*sin(14*t)]
    if(j){
      b.quad(a,d,q,p,Math.abs(w)<.087?sky:cream)
      b.line(a,p,black);b.line(d,q,black)
    }
    a=p;d=q
  }
}
export function field(b){
  const R=b.rand
  // A curtain wall laid flat under the rain.
  horizontal(b,-8.2,-1.674,0,16.7,2.95,10.212,1,0x7294ae)
  for(let j=0;j<23;j++){
    const i=j%2?-1:1
    horizontal(b,i*-9.632,R(-4.196,2.971),R(-7.748,-6.028),R(.957,6.811),R(.737,1.927),R(.668,1.415),i,b.pick(glass))
  }
  for(let j=0;j<18;j++){
    const x=R(-8.09,8.019),z=R(-4.753,4.917)
    cloudburst(b,x,-.157,z,R(.257,1.002))
  }
  for(let j=0;j<11;j++){
    for(let i=0;i<19;i++){
      const x=(i-9)*.826+R(-.316,.314),z=(j-5)*.894+R(-.198,.2)
      if(Math.abs(x+.363*z)<1.989&&z>-.952)continue
      const h=R(.519,1.74)
      buried(b,[x,-.19,z],R(-.464,.381),h,1+(j*7+i)%8)
    }
  }
  const tip=buried(b,[-.456,-.182,2.414],-.169,2.788,0)
  stream(b,tip,1,4.87)
  fall(b,396)
}
function blade(b,x,z,h,w,s){
  // Slash of light and slash of darkness share one edge.
  const a=[x-w*.428,.01,z],d=[x+w*.421,.01,z]
  const left=[x-w*.694+s*h*.166,h*.827,z-w*.176]
  const right=[x+w*.47+s*h*.166,h*.902,z-w*.176]
  const tip=[x+s*h*.149,h,z-.186]
  const c=s<0?deep:white
  for(const k of sides){
    const v=[x,.02,z+k*w*.204],p=[x+w*.084+h*s*.166,h*.882,z-w*.126+k*w*.258]
    b.quad(a,v,p,left,s<0?0x263849:light,deep)
    b.quad(v,d,right,p,c,deep)
    b.tri(left,p,tip,c,deep)
    b.tri(right,p,tip,s<0?0x263849:0x97b6ca,deep)
  }
  b.rod(d,right,.037,s<0?white:deep,.031)
  b.rod(right,tip,.033,s<0?white:deep,.006)
}
export function pair(b){
  const R=b.rand
  b.shadowless=true
  for(let i=0;i<149;i++){
    const a=R(0,TAU),r=R(.711,7.498)
    b.band(0,-.166+R(-.189,.132),0,r,R(.162,.419),b.pick([0x131d26,0x13181f,0x29394a,0x455564]),36,a,a+R(.418,2.046))
  }
  ripple(b,0,.041,0,6.883)
  blade(b,-.827,.192,9.952,2.021,-1)
  blade(b,.753,-.114,7.881,1.471,1)
  for(let j=0;j<2;j++){
    const s=j?1:-1
    for(let i=0;i<74;i++){
      const alpha=R(-.354,.351),ra=R(3.183,4.793),r=R(.083,.351),y=R(.218,1.57),span=R(1.38,3.46)
      let l,p
      const col=i%12===0?0xe38e63:b.pick(j?[white,0x9bbbce,sky,light]:[0x1a2732,0x1c2b3c,0x0c131c,0x40515f])
      for(let k=0;k<=33;k++){
        const t=k/33,a=alpha+t*span-1.462
        const v=(r,h)=>[s*(1.272+r*cos(a)),y+3.266+r*sin(a)+h,.618*cos(4.276*t)+alpha*2.617+t-.553]
        const A=v(ra,.0),B=v(ra+r*sin(t*PI),.061)
        if(k){
          b.quad(l,p,B,A,col)
          if(i%5===0)b.line(l,A,j?white:0x6c869a)
        }
        l=A;p=B
      }
    }
    for(let i=0;i<63;i++){
      const a=R(-PI/2,PI/2),r=R(4.961,6.613),x=s*(.581+cos(a)*r),y=4.173+sin(a)*r,z=R(-1.927,1.794)
      b.rod([x,y,z],[x+.228,y+.347,z+.249],R(.014,.074),i%5===0?0xe59259:j?light:0x486378,.003)
    }
  }
  for(let i=0;i<27;i++)cloudburst(b,R(-4.628,4.182),.113,R(-3.904,4.758),R(.272,.941))
  fall(b,271)
}
