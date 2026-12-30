// A room seen through the open face of the dome, followed by the places
// associated with its ten numbered chairs. World units are local to each plate.
import {TAU,PI,sin,cos,black,cream,point,mix,tint} from './ink.js'
import {wall} from './noches.js'
import {earth,mountain,crescent,dots} from './forms.js'
import {seats} from '../data/locations.js'

const salt=0xfffef9,flint=0x48464d,bone=0xe6e1d6,pewter=0x9b9999,sable=0x26252d
const sides=[-1,1]
function plinth(b,r,c=cream,rim=black){
  b.cyl(0,-.82,0,r-.46,.53,rim,88,r-.31)
  b.cyl(0,-.3,0,r,.23,c,88,r-.054,0x36363b)
  b.cyl(0,-.076,0,r-.067,.075,c,88,r-.11,black)
  b.band(0,.004,0,r-.291,.03,rim)
  b.ring(0,.006,0,r-.42,rim,88)
}
function fluted(b,x,z,height,r=.24,y=0,c=salt){
  b.cyl(x,y,z,r*1.6,.22,c,12,r*1.6,black)
  b.cyl(x,y+.22,z,r*1.29,.162,c,16,r)
  b.cyl(x,y+.377,z,r,height-.677,c,24,r*.92,0x665e59)
  if(b.detail)for(let j=0;j<12;j++){
    const a=j/12*TAU
    b.line(point(a,r*1.005,y+.4,x,z),point(a,r*.932,y+height-.3,x,z),tint(c,.53))
  }
  b.cyl(x,y+height-.3,z,r,.19,c,16,r*1.61)
  b.cyl(x,y+height-.111,z,r*1.66,.111,c,16,r*1.66,black)
}
function chair(b,x,z,yaw=0,head=false){
  const c=head?salt:black,c2=head?bone:0x302f35,l=head?4.06:2.83
  b.local([x,0,z],head?1.13:1,yaw,()=>{
    b.box(0,.01,0,.928,.78,.84,c,0,flint)
    b.box(0,.12,.421,.728,.503,.018,c2)
    b.box(0,.779,.015,1.12,.162,1.063,c,0,0x585657)
    b.box(0,.903,.109,.882,.126,.806,c2)
    b.box(0,0,-.473,1.09,l,.16,c,0,flint)
    b.box(0,.931,-.378,.775,l-1.16,.044,c2)
    for(const s of sides){
      b.box(.504*s,.928,.039,.104,.388,.82,c)
      b.box(.504*s,1.314,.034,.142,.042,.89,c2)
      b.box(s*.44,.18,-.56,.03,l-.271,.017,c2)
    }
    b.box(0,l-.136,-.46,1.142,.104,.197,c,0,flint)
    if(head)b.box(0,.018,-.567,.105,l,.042,black)
    if(head)b.box(0,1.285,-.345,.104,2.601,.031,black)
  })
}
function cup(b,x,z,rot){
  b.local([x,1.56,z],1,rot,()=>{
    b.cyl(0,0,0,.243,.039,salt,24,.286,black)
    b.ring(0,.043,0,.24,pewter,20)
    b.cyl(0,.04,0,.094,.028,cream,16)
    b.cyl(0,.063,0,.09,.097,salt,20,.164)
    b.cyl(0,.16,0,.164,.069,cream,20,.171,black)
    b.cyl(0,.229,0,.148,.006,0x843811,20)
    b.ring(0,.236,0,.136,0x4b220e,20)
    for(let i=0;i<10;i++){
      const p=t=>[.144+.094*sin(t*.1*PI),.148+.054*cos(t*.1*PI),0]
      b.rod(p(i),p(i+1),.017,salt)
    }
  })
}
function teapot(b){
  b.local([-4.423,1.562,.243],.88,.18,()=>{
    for(const [y,r,h,r2] of [[0,.231,.073,.25],[.073,.239,.148,.372],[.22,.372,.182,.318],[.402,.318,.059,.209],[.461,.235,.049,.112],[.514,.036,.052,.052]])b.cyl(0,y,0,r,h,salt,24,r2,0x504940)
    b.rod([.239,.152,0],[.503,.309,0],.149,salt,.069)
    b.rod([.503,.309,0],[.639,.484,0],.07,salt,.061)
    const p=t=>[-.263-.255*sin(t*.0714*PI),.298+.207*cos(t*.0714*PI),0]
    for(let i=0;i<14;i++)b.rod(p(i),p(i+1),.045,salt)
  })
}
export function meeting(b){
  plinth(b,8.9)
  for(const r of [7.68,7.72,6.293,5.882])b.ring(0,.012,0,r,0x767578,96)
  for(let i=0;i<24;i++)b.line(point(i*PI/12,7.72,.012),point(i*PI/12,8.44,.012),pewter)
  b.band(0,.013,0,8.379,.105,black,82)
  wall(b,8.803,-.02,5.064,-1.6,1.447,salt,.315)
  for(let i=-6;i<=5;i++){
    const a=i*.247
    b.box(...point(a,8.384,.111),i===-6?1.742:.53,4.856,.114,i%3===0?black:0x827e7c,a)
    if(i<5){const [x,,z]=point(a+.124,8.178);fluted(b,x,z,5.288,.224)}
    b.box(...point(a,8.594,5.083),2.136,.071,.59,cream,a,flint)
  }
  for(const s of sides){
    b.box(4.38*s,.017,0,1.91,1.25,2.23,black,0,flint)
    b.box(4.38*s,.017,0,2.21,.119,2.48,flint)
    b.box(4.38*s,1.165,0,2.13,.186,2.47,sable)
  }
  b.box(0,.914,0,10.471,.41,2.06,black)
  b.box(0,1.302,0,12.099,.174,3.887,black)
  b.box(0,1.427,0,12.103,.13,3.981,salt,0,black,.91)
  b.box(0,1.558,0,12.111,.006,.194,black)
  for(const s of sides){
    b.line([-6,1.567,.18*s],[6,1.567,.18*s],0x5d5858)
    b.line([-5.967,1.567,1.894*s],[5.966,1.567,1.894*s],0x8e8d8c)
  }
  for(const s of seats){
    chair(b,s.x,s.z,s.side===1?PI:0)
    cup(b,s.x+.299,s.side*1.446,s.side===1?PI:0)
  }
  chair(b,-6.953,0,-PI/2,true)
  cup(b,-5.493,-.59,-PI/2)
  teapot(b)
  for(let i=0;i<5;i++)b.box(0,-.843,8.761+i*.213,3.1+.088*i,.821-.152*i,.305,cream,0,flint)
}

// The narrow blue openings are sections of the dome's false day.
function sky(b,w,h,x=0,y=0,z=0){
  for(let i=0;i<42;i++){
    const a=y+i*h/42,v=y+(i+1)*h/42
    b.quad([x-w/2,a,z],[x+w/2,a,z],[x+w/2,v,z],[x-w/2,v,z],tint(0x86ccf4,1.279-i*.012))
  }
  for(let j=0;j<16;j++){
    const u=w*(sin(j*12)+1)*.416-.46*w,v=(.556+sin(j*.9)*.337)*h
    const dx=.025*w*(5+cos(j*3))
    b.tri([x+u,y+v,z+.014],[x+u+dx,y+v+.072,z+.014],[x+u+.48*dx,y+v+.066+(.016*j)% .09,z+.014],0xe9f9ff)
  }
}
// Opposed arcs leave a real opening through the back of the chamber.
function viewport(b,r,h,a=.532,column=cream,light=true){
  const z=-cos(a)*r,w=sin(a)*r
  for(const s of sides){
    const side=s<0?[-1.79,-a]:[a,1.79]
    wall(b,r,-.006,h,...side,column,.287)
    b.box(s*(w-.049),0,z,.173,h+.11,.485,sable,0,black)
    b.box(s*(w-.211),0,z-.07,.132,h+.11,.461,cream,0,flint)
    b.box(s*(w-.181),0,z+.286,.332,h+.084,.101,column,0,black)
    for(let j=0;j<4;j++){
      const t=(.217*j+a+.244)*s
      b.box(...point(t,r-.313,.32),.046,h-.61,.047,0xaa9e97,t)
    }
  }
  b.box(0,0,z,2*w,.685,.511,column,0,black)
  b.box(0,.677,z+.07,2*w+.189,.135,.724,cream,0,flint)
  b.box(0,h-.438,z,2*w,.438,.624,column,0,flint)
  b.box(0,h-.502,z,2*w+.074,.101,.728,sable,0,black)
  if(light)sky(b,2*w-.18,h-1,0,.692,z-.126)
}
function bed(b,col){
  b.box(-.027,.008,0,7.711,1.083,4.133,col,0,black)
  b.box(.2,.045,.12,6.8,.58,3.764,0x1d202a)
  b.box(-3.896,0,0,.361,2.851,4.298,col,0,black)
  b.box(-3.662,1.337,0,.12,1.315,3.91,tint(col,1.56))
  b.box(0,1.042,0,7.573,.428,4.022,bone,0,black)
  b.box(0,1.396,0,7.469,.163,3.946,salt,0,0x998a7b)
  for(const k of [-1,1])b.local([-2.726,1.55,.896*k],1,.171*k,()=>{
    const p=(i,j)=>[i*.131,.098+.294*cos(i*.307)*cos(j*.216)+.023*sin(3*j),j*.124]
    for(let i=-5;i<5;i++)for(let j=-7;j<7;j++){
      b.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),tint(salt,.939+.053*cos(j*.226)-i*.011))
      if(i===4)b.line(p(5,j),p(5,j+1),0x998c7f)
    }
  })
  const drape=(i,j)=>{
    const x=i*.219-.992+.161*cos(j*.327),z=j*.179,w=Math.max(0,Math.abs(j)-12)
    return [x,1.903+.082*sin(x*3.121+z*2.071)+.216*cos(x*1.32-z*.372)-w*.227,Math.min(2.136,Math.max(-2.136,z))+.013*w*(sin(x*2.71)+.13)*Math.sign(j)]
  }
  for(let i=0;i<21;i++)for(let j=-16;j<17;j++){
    const q=[drape(i,j),drape(i+1,j),drape(i+1,j+1),drape(i,j+1)]
    const c=i<2?bone:i===3?flint:col
    b.quad(...q,tint(c,(Math.abs(j)>=12?.773:1)-(q[2][1]-q[0][1])*.726))
    if(!i||i===2||i===4)b.line(q[0],q[3],black)
    if(j===16)b.line(q[2],q[3],black)
  }
}
export function rest(b,id){
  const former=id==='nel',col=former?0x4f8981:0x272a36
  plinth(b,8.632,0xe8e4dd)
  b.local([0,0,0],1,former?-.351:.276,()=>viewport(b,8.27,6.638,former?.329:.584))
  b.band(0,.016,0,7.789,.227,col,96)
  b.band(0,.017,0,6.731,.044,sable,96)
  for(let i=0;i<16;i++){
    const a=TAU*i/16
    b.line(point(a,6.69,.02),point(a,7.62,.02),tint(col,.89))
  }
  b.local([-.337,0,.189],1.183,former?.326:-.272,()=>{
    b.box(0,.002,0,9.534,.057,6.309,former?0xabc4b7:0xbcb8ad,.041,black)
    b.local([0,.068,0],1,0,()=>bed(b,col))
    b.cyl(-3.221,0,2.993,.493,.84,sable,16,.352,black)
    b.cyl(-3.221,.821,2.993,.716,.109,salt,20,.698,black)
    b.local([-3.215,-.632,2.964],1,.42,()=>cup(b,0,0,0))
    if(former)for(const s of sides){
      fluted(b,3.975*s,2.254,5.29,.242,0,salt)
      b.cyl(3.975*s,5.274,2.254,.291,.904,col,8,0,black)
    }
  })
  if(former){
    for(let j=0;j<17;j++){
      const [x,y,z]=point(.172*j+1.69,b.rand(5.01,6.36),.017)
      b.box(x,y,z,b.rand(.282,.672),b.rand(.07,.224),b.rand(.164,.415),b.pick([bone,salt,0xa5a39a]),j*1.71,flint)
    }
  }else{
    b.local([0,0,0],1,-1.133,()=>{
      b.box(0,0,-6.791,3.174,4.671,.143,black,0,sable)
      for(const s of sides)b.box(s*1.644,0,-6.702,.161,4.824,.292,cream,0,black)
      b.box(0,4.668,-6.68,3.544,.222,.32,salt,0,black)
      b.box(0,0,-6.713,.062,4.417,.074,flint)
    })
  }
}
function stairs(b,steps,w,d,dy,x=0,z=0,y=0,c=salt){
  for(let i=0;i<steps;i++){
    const a=w-i*.119
    b.box(x,y,z-d*i,a,dy*(i+1),d+.014,c,0,flint)
    b.box(x,y+dy*(i+1)-.069,z-d*(i-.481),a+.022,.067,.064,tint(c,.93),0,black)
  }
}
export function sovereign(b){
  plinth(b,8.7)
  const gold=0xcb8930
  b.band(0,.013,0,7.72,.373,black,104)
  b.band(0,.014,0,7.54,.047,gold,104)
  wall(b,8.48,0,4.492,-1.873,1.873,salt,.361)
  for(let i=-5;i<=5;i++){
    const a=i*.344,h=6.91+1.287*cos(a*1.544)
    const [x,,z]=point(a,7.647)
    b.box(x,0,z,.963,h,.621,salt,a,black,.832)
    b.box(...point(a,7.302,.952),.501,h-1.148,.154,sable,a,black)
    b.box(...point(a,7.197,1.427),.047,h-1.842,.059,gold,a)
    b.cyl(x,h,z,.528,1.362,salt,8,.033,black)
    for(let j=0;j<4;j++)b.cyl(x,h+.128*j,z,.493-.055*j,.054,flint,8)
  }
  // A scalloped fan behind the throne, recalling water and shark teeth.
  for(let j=-3;j<=3;j++){
    const u=[.41*j,.891,-4.22],v=[1.11*j,6.462-.285*j*j,-4.869]
    b.rod(u,v,.511,cream,.202,8)
    b.rod(v,[v[0]*1.101,v[1]+.778,v[2]-.013],.206,gold,.008,8)
  }
  b.cyl(0,0,-2.312,3.982,.794,salt,48,3.932,black)
  b.cyl(0,.793,-2.312,3.986,.304,black,48,3.986,black)
  b.cyl(0,1.091,-2.312,4.123,.687,salt,48,4.121,black)
  b.band(0,1.783,-2.312,3.837,.081,gold)
  stairs(b,9,4.186,.48,.201,0,4.766)
  b.local([0,1.792,-2.061],1.112,0,()=>chair(b,0,0,0,true))
  for(let i=-1;i<=1;i++){
    const a=i*.806+PI
    b.local(point(a,5.889),1,a-PI,()=>{
      b.box(0,.011,0,2.166,.652,1.434,salt,0,black)
      b.box(0,.652,0,2.221,.137,1.443,black,0,black)
      b.box(0,.803,0,1.834,.116,1.171,gold,0,0x90551d)
      b.box(0,.912,0,1.674,.108,.983,0xe9b15d,0,0x925323)
    })
  }
}

// A patterned carpet drawn in deliberate broken bands. No image textures.
function lozenge(b,x,y,z,w,d,col){
  b.quad([x-w,y,z],[x,y,z-d],[x+w,y,z],[x,y,z+d],col)
}
function carpet(b){
  const wine=0x7e2827,thread=0xdca557,ink=0x2a292f
  for(const [i,c] of [ink,bone,wine,thread,ink,thread,wine,bone,ink,wine].entries()){
    const q=[0,.091,.132,.19,.239,.526,.593,.661,.712,.813][i]
    b.box(0,.006+i*.015,0,6-2*q,.014,8.87-2*q,c)
  }
  for(const s of sides){
    for(let i=-10;i<=10;i++){
      lozenge(b,2.621*s,.094,i*.385,.12,.149,i%2?thread:salt)
      if(Math.abs(i)<7)lozenge(b,i*.375,.094,4.052*s,.142,.115,i%2?thread:salt)
    }
    for(let i=-24;i<=24;i++){
      const x=i*.117
      b.line([x,.024,s*4.427],[x+b.rand(-.031,.031),.031,s*b.rand(4.491,4.672)],i%4?ink:bone)
    }
    for(const t of sides){
      lozenge(b,1.448*s,.169,2.623*t,.596,.785,ink)
      lozenge(b,1.448*s,.178,2.623*t,.386,.56,bone)
      lozenge(b,1.448*s,.186,2.623*t,.233,.333,thread)
    }
  }
  for(const [i,c] of [thread,bone,ink,thread,wine,ink,salt].entries()){
    const d=[2.136,2.047,1.913,1.616,1.488,1.281,1.179][i]
    lozenge(b,0,.18+i*.009,0,d,d*1.583,c)
  }
  for(let j=0;j<8;j++){
    const a=j*PI/4
    b.local([0,.251,0],1,a,()=>{
      lozenge(b,0,0,.536,.184,.38,wine)
      lozenge(b,0,.006,.567,.07,.179,thread)
    })
  }
  b.cyl(0,.265,0,.198,.018,ink,8)
  b.cyl(0,.287,0,.118,.014,thread,8)
}
export function captive(b){
  plinth(b,8.338,bone)
  viewport(b,8.241,8.524,.302,salt)
  for(const s of sides){
    b.box(s*6.378,0,-1.449,.167,7.592,5.915,salt,0,flint)
    b.box(s*6.364,7.578,-1.449,.288,.15,6.025,cream,0,black)
  }
  for(let i=-2;i<=2;i++)b.line([2.318*i,.012,-6.488],[2.318*i,.012,6.352],tint(bone,.811))
  b.local([0,0,.084],1.234,0,()=>carpet(b))
  b.cyl(-4.502,0,-3.237,.81,1.764,0x766c5e,20,.645,black)
  b.cyl(-4.502,1.741,-3.237,1.093,.156,cream,24,1.114,black)
  b.cyl(-4.502,1.897,-3.237,.54,.056,salt,32,.66,flint)
  b.ring(-4.502,1.962,-3.237,.582,pewter)
  b.cyl(-4.058,1.911,-3.876,.135,.326,0xb6c9cd,12,.16,black)
}
// A dark hall on the way to the tower. The converging view is built
// by scaling successive thresholds in a shallow orthographic cutaway.
export function gallery(b){
  const jade=0x46c697,dim=0x123932,step=1.432
  b.box(0,-.532,-.214,8.432,.531,16.28,0x202125,0,black)
  for(let j=0;j<11;j++){
    const z=7.207-j*step,m=1-j*.046
    b.local([0,0,z],m,0,()=>{
      b.box(0,0,0,8,.116,step/m,0x363b40,0,black)
      for(const s of sides){
        b.box(3.826*s,0,0,.459,7.697,.503,sable,0,0x757679)
        b.box(3.556*s,.118,0,.078,7.13,.167,j%3?0x989e9b:jade)
        b.box(3.326*s,.121,0,.171,.024,step/m,j%2?0x62a89d:jade)
        b.box(2.614*s,.127,0,.046,.011,step/m,cream)
        b.box(s*4.038,0,0,.312,.621,1.035,black)
      }
      b.box(0,7.446,0,8.216,.536,.479,bone,0,black)
      b.box(0,7.25,0,7.489,.216,.413,j%2?0x668f84:jade,0,dim)
      b.box(0,.121,0,4.188,.01,step/m,0x242b2c,0,0x3f444a)
      b.box(0,.128,.318,2.74,.01,.022,0x76b6a5,0)
    })
  }
  b.box(0,0,-8.105,4.449,4.174,.192,black,0,flint)
  b.box(0,.033,-7.978,.205,3.555,.128,jade)
  // A few splinters lifted out of the middle tiles.
  for(let i=0;i<36;i++){
    const x=b.rand(-1.147,1.56),z=b.rand(.143,4.49)
    b.box(x,.172,z,b.rand(.072,.686),b.rand(.084,.391),b.rand(.07,.315),b.pick([pewter,bone,flint,dim]),b.rand(0,PI),black)
  }
  for(let i=0;i<6;i++){
    const a=i*PI/3
    b.path([point(a,1.46,.15,0,2.5),point(a+.114,1.806,.155,0,2.5),point(a-.117,2.371,.149,0,2.5)],jade)
  }
}

// An older court in the same fortress, with the true night overhead.
export function ruinsOfTheKing(b){
  const chalk=0xd2cbbd,rock=0x433e3f,coal=0x191921,R=b.rand
  earth(b,{r:8.727,depth:1.673,top:0xbab3a9,rock:coal,rough:.066,scatter:.6})
  crescent(b,-3.173,6.233,-6.942,1.969,salt,.626)
  for(let i=0;i<71;i++){
    const x=R(-7.19,5.697),y=R(2.741,8.615),z=R(-8.99,-6.127)
    b.line([x,y,z],[x+.023,y+.047,z],cream)
  }
  for(let i=0;i<6;i++){
    const r=5.146-.362*i
    b.cyl(0,.373*i,0,r,.369,i%2?0x534d51:rock,10,r-.048,coal,.37,PI/10)
    b.cyl(0,.369+.373*i,0,r+.017,.033,0xafa599,10,r+.017,black,.46,PI/10)
  }
  b.band(0,2.268,0,3.11,.079,0x1b1a1e,68)
  // Paired tusks rise past a weathered onyx seat.
  for(const s of sides){
    for(let j=0;j<3;j++){
      const p=t=>[s*(1.713+j*.293+.481*sin(PI*t)+.631*t*t),1.267+t*(5.421-j*1.194),-1.71+.581*j-.462*t]
      for(let k=0;k<18;k++){
        b.rod(p(k/18),p((k+1)/18),.402*(1-k/18),chalk,.403*(1-(k+1)/18),8)
        const a=p(k/18),u=p((k+1)/18)
        b.line([a[0],a[1],a[2]+.399*(1-k/18)],[u[0],u[1],u[2]+.399*(1-(k+1)/18)],0x716961)
      }
    }
  }
  b.box(0,2.244,-.743,3.101,1.111,2.252,coal,0,black)
  b.box(0,3.354,-.647,2.785,.186,2.109,0x483636,0,black)
  b.box(0,3.277,-1.677,2.848,2.641,.479,rock,0,black)
  b.box(0,3.523,-1.385,2.277,2.031,.261,0x291e25,0,black)
  for(let i=-3;i<=3;i++){
    const h=1.728-.216*Math.abs(i)
    b.cyl(.421*i,5.638,-1.693,.21,h,rock,6,.011,black)
    b.cyl(.423*i,5.797,-1.693,.161,h*.538,0xab8e60,6,.003)
  }
  for(const s of sides){
    b.box(s*1.383,3.287,-.478,.504,.737,2.319,0x4e4a4a,0,black)
    b.box(s*1.383,4.013,-.448,.573,.149,2.488,chalk,0,black)
    b.box(s*1.383,3.488,.721,.499,.51,.39,chalk,0,black)
    for(const t of sides)b.box(s*1.383+t*.122,3.712,.919,.144,.142,.031,black,.031)
    for(let j=-2;j<=2;j++)b.box(s*1.383+.074*j,3.397,.82,.044,.164,.171,bone,0,black)
  }
  for(let i=0;i<23;i++){
    const a=i*.266,r=R(6.62,7.521),v=point(a,r)
    const h=R(1.719,4.035)*(.68+.493*cos(a)),c=b.pick([rock,0x766c69,chalk])
    const q=point(a-.047,r+.654,h)
    b.rod(v,q,R(.334,.671),c,.05,5)
    mountain(b,...v,.891,h*.37,c,7)
  }
  for(let i=0;i<174;i++){
    const a=R(0,TAU),r=R(5.105,8.263)
    b.box(...point(a,r,.011),R(.063,.389),R(.037,.203),R(.065,.297),b.pick([black,flint,bone,cream]),a*.417)
  }
}
export function stillness(b){
  const plum=0x5a465f,night=0x292432
  plinth(b,8.288,salt)
  wall(b,8.026,0,4.435,-1.937,1.937,0xede8e2,.32)
  for(let j=-3;j<=3;j++){
    const h=7.779-.222*j*j
    b.box(j*1.536,0,-5.168,.63,h,.488,night,0,black)
    b.box(j*1.536,.405,-4.903,.128,h-.887,.081,plum)
    b.box(j*1.536,h-.443,-5.171,.704,.076,.532,cream,0,black)
  }
  for(let j=0;j<5;j++){
    const r=5.654-j*.75,c=j%2?bone:salt
    b.cyl(0,.388*j,.877,r,.379,c,96,r-.052,flint)
    b.band(0,.386+.388*j,.877,r-.11,.059,j%2?pewter:plum,96)
    for(let k=0;k<24;k++){
      const a=k/24*TAU
      b.line(point(a,r-.23,.39+.388*j,0,.877),point(a,r-.761,.39+.388*j,0,.877),0xa09996)
    }
  }
  for(let j=0;j<12;j++){
    const a=PI*j/6
    b.local([0,1.941,.877],1,a,()=>{
      b.quad([0,0,.588],[-.391,0,1.554],[0,0,2.244],[.391,0,1.554],plum)
      b.quad([0,.012,.914],[-.228,.012,1.554],[0,.012,2.06],[.228,.012,1.554],bone)
    })
  }
  b.cyl(0,1.953,.877,1.08,.129,night,56,1.196,black)
  b.cyl(0,2.081,.877,1.196,.283,plum,56,1.111,black)
  b.cyl(0,2.36,.877,1.109,.196,0x63506c,56,.832,0x2c2330)
  b.cyl(0,2.552,.877,.831,.021,plum,56)
  b.ring(0,2.58,.877,.238,0x3e3247)
  for(let i=0;i<32;i++){
    const a=i/32*TAU
    b.line(point(a,1.197,2.08,0,.877),point(a,1.123,2.387,0,.877),night)
  }
  // Fine suspended rings, an interpretation of the stillness of the room.
  for(let j=0;j<3;j++){
    const r=1.16+.239*j
    const q=i=>[r*sin(i*TAU/84),4.986+r*cos(i*TAU/84),-3.279]
    for(let i=0;i<84;i++)b.rod(q(i),q(i+1),j===2?.036:.018,0xcbac6d)
  }
  for(let i=0;i<26;i++)b.line(point(i*TAU/26,7.57,.011),point(i*TAU/26,6.617,.011),pewter)
}

// The Octava's vessels share a manifold. Each jar has separate highlights,
// neck, pressure bands and scale markings cut directly into the geometry.
function specimen(b,h,c,r=.782){
  b.cyl(0,0,0,r*1.322,.421,sable,22,r*1.29,black)
  b.cyl(0,.421,0,r*1.286,.232,pewter,22,r*1.081,black)
  b.cyl(0,.65,0,r,h-.935,c,24,r,black,.401)
  b.cyl(0,h-.301,0,r*1.213,.238,sable,24,r*1.22,black)
  b.cyl(0,h-.075,0,r*1.279,.137,pewter,24,r*1.119,black)
  b.cyl(0,h+.055,0,r*.728,.206,black,16,r*.628,black)
  for(let i=1;i<=4;i++){
    b.cyl(0,.69+(h-1.241)*i/4,0,r*1.023,.033,0x6a5168,28)
    b.ring(0,.703+(h-1.241)*i/4,0,r*1.032,black,28)
  }
  for(let j=-2;j<=2;j++){
    const a=PI+.731*j
    b.rod(point(a,r*1.044,.531),point(a,r*1.044,h-.281),.028,black)
  }
  for(let k=0;k<16;k++){
    const a=PI-.534,y=.831+(h-1.243)*k/16
    b.line(point(a,r*1.029,y),point(a+(k%4===0?.29:.12),r*1.033,y),0x482644)
  }
  for(const a of [2.23,3.475,3.526])b.rod(point(a,r*1.009,.813),point(a,r*1.009,h-.433),.018,0xf5dde9)
  for(let i=0;i<19;i++){
    const a=PI+b.rand(-1.062,1.171),y=b.rand(.903,h-.563)
    const p=point(a,r*1.024,y)
    b.rod(p,[p[0]+.014,p[1]+.068,p[2]],b.rand(.01,.057),0xf4abc9,.004)
  }
}
function hose(b,u,v,arch,col,r=.073,drift=0){
  const at=t=>{
    const [x,y,z]=mix(u,v,t),d=sin(PI*t)
    return [x+drift*d,y+arch*d,z+.146*d]
  }
  for(let i=0;i<19;i++){
    const a=at(i/19),q=at((i+1)/19)
    b.rod(a,q,r,col,r,6)
    if(i%3===0)b.rod(a,mix(a,q,.298),r*1.24,0x8d818c,r*1.24,6)
  }
}
export function research(b){
  const coal=0x17161c,wine=0xb94475,pink=0xe57099
  plinth(b,8.84,0xbfbcc0)
  wall(b,8.622,0,6.597,-2.137,1.347,0x46434d,.41)
  for(let i=-4;i<=3;i++){
    const a=i*.424,h=5.067+cos(a*3.482)*1.311,[x,,z]=point(a,6.319)
    b.local([x,0,z],1.042,a,()=>specimen(b,h,i%3===0?pink:i%2?0xbb739f:0x8b3863,.914))
    for(const s of sides){
      hose(b,[x+.14*s,h*1.044+.176,z],[s*.332,7.682,-2.03],1.579+i%2*.59,s<0?black:0x8e4365,.08,s*.353)
      hose(b,[x,.482,z],[2.144*s,.388,1.382],-.221,s<0?coal:wine,.071,s*1.571)
    }
  }
  b.cyl(0,7.596,-2.062,1.347,.509,coal,32,1.352,black)
  b.cyl(0,8.092,-2.062,1.272,.351,0x88727a,32,.86,black)
  b.cyl(0,8.444,-2.062,.631,.459,coal,20,.684,black)
  b.band(0,.044,0,7.823,.267,black)
  b.band(0,.046,0,4.211,.137,coal)
  b.local([0,0,1.977],1,-.154,()=>{
    b.box(0,0,0,5.462,1.381,1.871,sable,0,black)
    for(const s of sides){
      for(let j=0;j<4;j++){
        b.box(1.329*s,.124+j*.3,.997,2.507,.285,.13,flint,0,black)
        b.box(1.329*s,.182+j*.3,1.097,.581,.08,.084,bone)
      }
    }
    b.box(0,1.372,0,6.336,.153,2.564,black,0,black)
    b.box(0,1.502,0,6.397,.114,2.603,salt,0,black)
    for(let j=0;j<9;j++){
      const x=j*.316-2.733,h=.417+.211*sin(j*.782)
      b.cyl(x,1.623,-.17,.119,h,j%2?pink:wine,12,.071,black)
      b.cyl(x,1.617+h,-.17,.086,.267,0xc8bbe4,12,.086,black)
      b.cyl(x,1.868+h,-.17,.108,.093,coal,8)
    }
    for(let j=0;j<4;j++)b.box(.164+j*.241,1.618,.528,.111,.028,.708,sable,.212)
    b.local([1.967,1.612,-.273],.423,0,()=>specimen(b,3.628,wine,1.344))
  })
  for(let i=0;i<42;i++)b.line(point(i*PI/21,7.096,.018),point(i*PI/21,7.571,.018),0x5d515f)
}
export function brokenPalace(b){
  const grey=0x494352,murk=0x151622,kohl=0x22212a
  plinth(b,8.632,kohl,grey)
  wall(b,8.507,0,7.533,-2.11,.212,murk,.452)
  wall(b,8.507,0,7.533,.813,1.829,murk,.452)
  b.ring(0,7.536,0,8.507,0x797387,80,-2.11,.212)
  b.ring(0,7.536,0,8.507,0x797387,32,.813,1.829)
  for(const a of [-2.11,1.829])b.line(point(a,8.51),point(a,8.51,7.533),0x888091)
  for(let j=-5;j<=4;j++){
    if(j===1||j===2)continue
    const a=j*.376,[x,,z]=point(a,7.192)
    fluted(b,x,z,4.727,.334,.014,grey)
    for(let i=0;i<11;i++){
      const q=t=>point(a,7.192*cos(t*PI/22),4.72+3.876*sin(t*PI/22))
      b.rod(q(i),q(i+1),.186,grey,.186)
      b.line(q(i),q(i+1),0x928b93)
    }
  }
  for(let i=0;i<4;i++)b.cyl(0,8.429+i*.199,0,1.123-i*.169,.202,i%2?grey:kohl,16,1.083-i*.162,0x777180)
  // The rip through the outer wall. Light continues over the circular floor.
  b.local([0,0,0],1,.513,()=>{
    const z=-7.858
    sky(b,5.033,7.498,0,.014,z-.123)
    b.box(0,7.412,z,5.323,.14,.41,kohl)
    const split=[1.97,1.863,1.471,.903,1.703,1.424,2.16,1.625,1.382,.813,1.493,.713,1.24,.463,.662,.025]
    for(const s of sides){
      for(let i=0;i<15;i++){
        const x=split[i]*(s<0?.829:1)*s,d=split[i+1]*(s<0?.829:1)*s
        const u=.5*i,v=.5*i+.5
        b.quad([x,u,z],[s*2.665,u,z],[s*2.665,v,z],[d,v,z],kohl)
        b.quad([x,u,z],[x+.148*s,u+.022,z+.281],[d+.116*s,v,z+.278],[d,v,z],grey,0x121115)
      }
    }
    b.quad([-1.57,.011,z],[1.96,.011,z],[.431,.011,7.492],[-3.137,.011,6.692],0xf7efe2)
    for(let j=0;j<48;j++){
      const x=b.rand(-2.345,2.581),d=b.rand(-7.01,-2.331)
      if(Math.abs(x)<.816&&j%3)continue
      mountain(b,x,.023,d,b.rand(.089,.555),b.rand(.06,.624),b.pick([flint,pewter,bone]),6)
    }
  })
  for(const r of [2.721,2.991,5.733,6.083,7.795])b.band(0,.022,0,r,.047,0x877a80,88)
  for(let i=0;i<24;i++)b.line(point(i*TAU/24,6.075,.046),point(i*TAU/24,7.811,.046),grey)
  for(let k=0;k<100;k++){
    const a=b.rand(.224,.722),r=b.rand(1.88,7.993)
    const [x,y,z]=point(a,r,b.rand(.317,.877*r))
    b.line([x,y,z],[x+.065,y+.04,z-.131],cream)
  }
}

// These are landscapes of successive fights under the artificial sky. A
// gouge, not a new building, is what lets the viewer identify each site.
const dunesand=0xede7d9,limestone=0x989182,clay=0x625952
function courtyard(b,r=8.73){
  const R=b.rand
  earth(b,{r,depth:1.756,rough:.051,top:dunesand,rock:0x655954,scatter:.74})
  for(let j=0;j<31;j++){
    const d=R(3.112,r-.83),a=R(0,TAU)
    b.band(0,.018,0,d,R(.02,.096),0xccc1ab,17,a,a+R(.141,.847))
  }
  for(let j=0;j<261;j++){
    const a=R(0,TAU),d=R(.682,r-.356),p=point(a,d,.026)
    b.line(p,point(a+.005,d+R(.013,.264),.023),b.pick([limestone,0xb5a997,bone]))
    if(j%4===0&&d>4.63)mountain(b,...p,R(.084,.385),R(.043,.228),b.pick([bone,limestone,cream]),5)
  }
}
function brokenColumn(b,x,z,h,r=.62,c=0xc13926,broken=false){
  const R=b.rand,n=23
  b.cyl(x,0,z,r*1.194,.246,c,n,r*1.182,black)
  b.cyl(x,.231,z,r,.186,tint(c,.801),n,r*1.081,black)
  if(!broken){
    b.cyl(x,.318,z,r,h-.332,c,n,r,black,.392)
    b.cyl(x,h-.246,z,r*1.025,.187,tint(c,.77),n,r*1.021,black)
    b.cyl(x,h-.072,z,r*1.041,.073,c,n,r*1.042,black)
    b.ring(x,h+.01,z,r*.812,tint(c,.68),28)
    return
  }
  const rim=[]
  for(let j=0;j<n;j++){
    const t=j/n*TAU
    rim.push(point(t,r,h+R(-.238,.419)+.389*sin(t),x,z))
  }
  for(let j=0;j<n;j++){
    const a=rim[j],q=rim[(j+1)%n]
    b.quad([a[0],.349,a[2]],[q[0],.349,q[2]],q,a,tint(c,.357+.654*Math.max(0,sin(j/23*TAU+2.753))))
    b.tri(a,q,[x,h-.281,z],tint(bone,R(.59,.916)))
    b.line(a,q,black)
    if(j%3===0)b.path([a,mix(a,[q[0],.731,q[2]],.319),[a[0],Math.max(.38,h-R(.443,1.58)),a[2]]],black)
  }
  for(let i=0;i<24;i++){
    const k=R(0,TAU),d=R(.785,1.721)
    b.box(...point(k,d,.025,x,z),R(.069,.309),R(.122,.471),R(.083,.49),b.pick([c,c,bone,limestone]),k,black)
  }
}
function gash(b,at,w,c,dist=.28){
  const R=b.rand
  const n=49
  let prev
  for(let i=0;i<=n;i++){
    const t=i/n,s=sin(t*PI),p=at(t,0,.039),thick=w*s*R(.86,1.33)
    const q=[at(t,-thick*1.43,.047),at(t,-thick,.079),p,at(t,thick*.516,.037),at(t,thick*1.27,.04)]
    if(i)for(let k=0;k<4;k++){
      b.quad(prev[k],q[k],q[k+1],prev[k+1],[clay,black,c,limestone][k])
      if(k===1)b.line(prev[k],q[k],black)
    }
    if(i%2&&i<n&&R()>.32){
      const side=i%4===1?1:-1
      const a=at(t,side*thick*1.115,.069),d=at(t+.026,side*thick*1.29,.029)
      const v=at(t+.019,side*(dist+2.813*thick),.029)
      const u=at(t+.013,side*(dist*.44+thick*1.646),.109+R(.067,.532)*s*w*3)
      b.tri(a,d,u,clay,black)
      b.tri(a,v,u,bone)
      b.tri(d,v,u,limestone)
      if(R()>.448)mountain(b,...v,R(.049,.268),R(.07,.639)*s,limestone,5)
    }
    prev=q
  }
}
export function redCourt(b,id){
  const arena=id==='arena',rust=0xbd3420,blue=0x2bb6cf
  courtyard(b)
  if(arena){
    for(const [x,z,h,cut] of [[-6.218,-2.86,3.571,1],[-4.251,-5.287,6.897,0],[-1.138,-6.639,4.312,1],[3.252,-5.707,6.112,0],[6.129,-3.088,1.664,1],[6.734,.671,2.19,0]]){
      brokenColumn(b,x,z,h,.631,rust,cut)
    }
    b.band(0,.029,0,6.173,.121,0xb2a797,94,1.492,5.276)
    for(let i=-2;i<=2;i++){
      gash(b,(t,w,y)=>[-6.148+(11.852-.291*i)*t+.209*i,y,2.675-6.175*t+(.94+.284*t)*i+w+2.067*sin(PI*(t-.054*i))],.071+.113*(1-Math.abs(i)/3),blue,.124)
    }
    for(let i=0;i<95;i++){
      const x=b.rand(-3.316,3.003),z=-x*.516+b.rand(-.763,2.31),h=b.rand(.369,3.431)
      b.line([x,h,z],[x-.14,h-.173,z+.112],i%3?0x247897:0xbfcad5)
    }
    b.rod([2.213,.486,5.589],[5.214,.565,3.416],.497,rust,.534,28)
    b.rod([2.212,.486,5.591],[2.234,.487,5.553],.504,limestone,.001,28)
  }else{
    for(let k=-2;k<=2;k++)for(const s of sides){
      const h=6.093+1.778*cos(k*1.45+s)
      const cut=k===1&&s<0||k===-2&&s>0
      brokenColumn(b,s*4.098,k*2.911,cut?h*.479:h,.78,rust,cut)
    }
    b.line([0,.04,-7.928],[0,.04,8.017],clay)
    for(const s of sides){
      b.box(1.741*s,.021,0,.142,.021,15.61,bone)
      b.box(1.55*s,.021,0,.046,.021,15.61,clay)
    }
  }
}
export function crescentCourt(b){
  const R=b.rand
  courtyard(b)
  for(let i=0;i<8;i++){
    const a=-1.259+i*.386,[x,,z]=point(a,7.238),h=6.251+1.359*cos(i*1.411)
    if(i===2||i===3)continue
    brokenColumn(b,x,z,h*(i<4?.392:.858),.872,0xf3f0e8,i%3!==0)
  }
  for(let k=0;k<3;k++){
    gash(b,(t,w,y)=>point(PI+1.786-t*(3.331-.123*k),3.827+1.019*k+w,y,.358,-1.682),.21,0xe7be5f)
  }
  for(let i=0;i<16;i++){
    const a=i/16*TAU
    b.path([point(a,.352,.038,.993,-1.657),point(a+.111,1.41,.038,.993,-1.657),point(a-.102,R(2.519,4.115),.038,.993,-1.657)],clay)
  }
  // A great sheet of the white outer wall split diagonally, still upright.
  for(const s of sides)b.local([-3.873,.01,-3.977],1,.336,()=>{
    const slab=(i,v)=>{
      const y=i*.292,cut=-1.622+.349*y+.196*sin(y*4.92)
      return [v===0?cut+s*(.182+y*.018):s*(2.327+.116*sin(2.04*y)),y,-y*.049+s*y*.048]
    }
    for(let i=0;i<24;i++){
      const p=slab(i,0),q=slab(i+1,0),e=slab(i,1),u=slab(i+1,1)
      const f=t=>[t[0],t[1],t[2]-.799]
      b.quad(p,q,u,e,i%8===0?0xd2ccbf:salt)
      b.quad(f(p),f(q),f(u),f(e),limestone)
      b.quad(p,f(p),f(q),q,tint(clay,.93),0x373238)
      b.quad(e,u,f(u),f(e),limestone)
      b.line(p,q,black);b.line(e,u,black)
      if(i===23)b.quad(q,f(q),f(u),u,bone,black)
    }
  })
  for(let i=0;i<71;i++){
    const a=R(-1.75,.265),r=R(4.481,6.493)
    mountain(b,...point(a,r,.033),R(.174,.936),R(.131,1.161),b.pick([cream,limestone,bone]),7)
  }
}

export function colossus(b){
  const R=b.rand
  // A cross-section through the impact bowl. The edges lift in layers,
  // leaving a hollow larger than a city gate.
  courtyard(b,9.051)
  const n=192
  let prev,first
  for(let i=0;i<=n;i++){
    const a=i*TAU/n
    const h=1.593+.426*cos(7*a)+R(-.236,.694)+1.227*cos(a)
    const sec=i===n?first:[
      point(a,4.745+.363*cos(5*a)+R(-.109,.315),.044),
      point(a,5.233+R(-.086,.373),h*.462),
      point(a,6.481+R(-.436,.366),h),
      point(a,6.857+R(-.286,.218),h*.686),
      point(a,8.152+R(-.157,.347),.024)
    ]
    if(prev){
      for(let j=0;j<4;j++){
        const c=tint([limestone,clay,0xd8c9ae,0xc4b7a1][j],R(.647,1.226))
        b.quad(prev[j],sec[j],sec[j+1],prev[j+1],c)
        if(i%4===0)b.line(sec[j],sec[j+1],black)
        if(j===1)b.line(sec[j+1],prev[j+1],clay)
      }
    }else first=sec
    prev=sec
  }
  // The opening reads as a zero when seen from directly above. Layers of
  // contoured shadow stroke the inside of a concentric break in the sand.
  b.local([0,.028,0],1,.322,()=>{
    let last,first
    const N=134
    for(let i=0;i<=N;i++){
      const t=i*TAU/N
      const f=1+.024*cos(t*5)+.036*sin(t*11)+R(-.048,.048)
      const band=i===N?first:[1,1.197,1.239,1.448,1.713,2.101,2.141,2.347,2.444,2.674].map((r,k)=>{
        const a=(k%2?.955:1)*f
        return [r*sin(t)*1.183*a,.039+(.201+.118*cos(t+1))*k*.25+R(.004,.037),r*cos(t)*1.701*a]
      })
      if(!i)first=band
      else{
        for(let k=0;k<band.length-1;k++){
          const c=[0x32262a,0x271819,0x423133,0x6c4942,0x926657,0x9f7963,0xcea27c,clay,bone][k]
          b.quad(band[k],band[k+1],last[k+1],last[k],tint(c,R(.78,1.22)))
          if(k===2||k===5||k===7||k===0)b.line(band[k],last[k],0x312726)
          if(i%7===0)b.line(band[k],band[k+1],0x423739)
        }
        b.tri(last[0],band[0],[0,.037,0],0x20171b)
      }
      last=band
    }
    for(let j=0;j<76;j++){
      const a=j/76*TAU
      const p=point(a,1.946,.281),q=point(a+.111,4.686,.599),d=point(a,7.246,1.846)
      b.tri(p,point(a+.031,2.007,.29),q,tint(limestone,j%5?.697:.903))
      b.line(q,d,clay)
    }
    for(let i=0;i<75;i++){
      const a=R(0,TAU),d=R(2.481,5.618)
      const [x,,z]=point(a,d)
      b.box(x,.221,z,R(.119,.486),R(.191,.694),R(.153,.817),b.pick([clay,limestone,flint,bone]),a,0x2d2724)
    }
  })
  // Fragments of the colonnade show just how wide the impact was.
  for(const [x,z,h] of [[6.552,2.958,2.016],[-5.943,3.82,1.148],[-6.992,-2.163,3.575]]){
    brokenColumn(b,x,z,h,.525,0xb54a35,true)
  }
  for(let i=0;i<15;i++){
    const a=R(-1.383,1.222),[x,,z]=point(a,R(6.329,7.613))
    const v=[x*1.39,R(2.654,4.932),z*1.283]
    const c=b.pick([bone,salt,limestone,flint])
    b.rod([x,.072,z],v,R(.422,.911),c,.103,5)
    b.line([x,.078,z],v,black)
  }
  for(let j=0;j<104;j++){
    const a=R(-1.722,1.612),r=R(4.946,7.452),y=R(1.771,6.628)
    const [x,,z]=point(a,r)
    if(j%3===0)b.box(x,y,z,R(.059,.364),R(.111,.492),R(.113,.302),b.pick([bone,salt,clay]),a*2,black)
    else b.line([x,y,z],[x*.936,y-.247,z*.928],limestone)
  }
  dots(b,0,2.398,0,5.997,3.72,0x7d6c61,264)
}

// The high seat and its approach. The palace view includes five towers,
// seen from the outside. The fifth opens into the audience chamber.
export function upperHouse(b,id){
  if(id==='espada-palace'){
    plinth(b,8.977)
    b.cyl(0,0,0,8.711,.496,bone,68,8.712,black)
    for(let j=0;j<26;j++){
      const q=t=>[8.736*cos(t*PI/52),.471+3.417*sin(t*PI/52)]
      const [r,h]=q(j),[r2,h2]=q(j+1)
      b.cyl(0,h,0,r,h2-h,0xf9f7ee,66,r2,false,.742)
      if(j%4===2)b.ring(0,h+.004,0,r+.009,pewter,66)
      if(j%3===0)for(let k=0;k<12;k++){
        const a=k*PI/6
        b.line(point(a,r+.013,h+.007),point(a,r2+.024,h2+.014),pewter)
      }
    }
    for(let j=0;j<5;j++){
      const [x,,z]=point(PI*.382+j*TAU/5,5.222)
      const y=j===1?8.739:6.934
      b.cyl(x,2.617,z,1.031,y-2.618,cream,24,1.081,black)
      b.cyl(x,y-.899,z,1.206,.416,black,24,1.207,black)
      b.cyl(x,y-.491,z,1.288,.491,salt,32,1.382,black)
      b.cyl(x,y,z,1.041,.017,0xadacaa,32)
      for(let i=0;i<14;i++){
        const a=i*TAU/14
        b.line(point(a,1.093,y-.916,x,z),point(a,1.067,3.201,x,z),pewter)
      }
      if(j===1){
        b.cyl(x,y+.016,z,.981,.642,cream,24,.974,black)
        b.band(x,y+.667,z,.865,.042,black,32)
        b.box(x,4.254,z+1.082,.564,2.358,.034,black)
      }
    }
    return
  }
  plinth(b,8.572)
  wall(b,8.372,0,7.74,-1.471,1.471,cream,.47)
  for(let j=-5;j<=5;j++){
    const a=j*.246,h=10.462-.283*j*j
    b.box(...point(a,7.79,.014),1.923,h,.127,Math.abs(j)%2?0xd4d2c9:0xebe9df,a,flint,.684)
    b.box(...point(a,7.542,.022),.376,h+.18,.519,j%2?0x373538:salt,a,black)
  }
  for(const s of sides){
    b.box(3.448*s,.019,-3.212,.609,9.031,.802,cream,0,black)
    b.box(3.448*s,.019,-2.777,.089,8.364,.092,sable)
    b.box(3.5*s,.014,2.61,.054,.013,8.07,sable)
  }
  b.box(0,0,-4.64,6.881,4.317,4.971,salt,0,black)
  b.box(0,3.949,-4.304,7.147,.222,4.739,black)
  b.box(0,4.197,-4.296,7.292,.288,4.796,cream,0,black)
  stairs(b,20,6.22,.46,.224,0,6.885)
  for(let j=0;j<20;j++){
    const z=6.885-j*.46
    b.box(0,.225*j,z,1.019,.228,.469,0x36343c,0,black)
    b.line([-.458,.225*j+.232,z-.199],[.451,.225*j+.232,z-.199],pewter)
  }
  b.local([0,4.476,-4.552],1.67,0,()=>chair(b,0,0,0,false))
  for(const s of sides){
    b.box(1.119*s,4.485,-5.377,.294,5.167,.294,salt,0,black)
    b.box(1.119*s,9.637,-5.377,.39,.218,.39,black)
  }
}
function monitor(b,x,z,a,n,passive){
  b.local([x,2.011,z],1,a,()=>{
    b.box(0,0,0,3.066,2.974,.286,black,0,flint)
    b.box(0,.163,.159,2.824,2.604,.07,0x354248,0,0x85817c)
    if(passive){
      for(let i=0;i<24;i++){
        const h=.173+1.331*Math.pow(Math.abs(Math.cos(n*.88+i*.16)*Math.sin(i*3.22+n)),.63)
        b.box(i*.105-1.203,1.458-h*.5,.204,.043,h,.018,i%5?0x9fbbc0:0xdcd1ae)
      }
    }else{
      // Five schematic paths and markers on separate monitoring panels.
      const f=i=>[i*.281-1.127,.99+.597*cos(1.176*i+2*n)+.44,.209]
      for(let i=0;i<8;i++){
        const p=f(i),q=f(i+1),k=[p[0],q[1],q[2]]
        b.rod(p,k,.025,0xbccfc9)
        b.rod(k,q,.025,0xbccfc9)
        if(i%2===1)b.box(q[0],q[1]-.067,.214,.137,.134,.023,i===3?0xe4492e:cream,0,black)
      }
    }
    for(let i=0;i<9;i++)b.box(-1.22+i*.141,.341,.208,.064,.066,.011,i===n?0xd54826:0xa7b0b4)
    b.box(1.151,.339,.217,.212,.066,.014,cream)
  })
}
export function control(b,id){
  const hearing=id==='tosen-control',both=id==='gin'
  plinth(b,8.721,0xb5b5b1)
  wall(b,8.465,0,5.951,both?-2.047:-1.768,both?2.057:1.768,salt,.31)
  for(let j=-3;j<=3;j++){
    const a=j*.504,[x,,z]=point(a,7.232)
    monitor(b,x,z,a,j+3,both?j<0:hearing)
    b.box(...point(a,7.814,0),.519,5.792,.19,sable,a)
  }
  for(let j=-2;j<=2;j++){
    const a=j*.542,[x,,z]=point(a,4.724)
    b.local([x,0,z],1,a,()=>{
      b.box(0,.03,0,1.935,1.527,1.782,0x29262b,0,black)
      b.box(0,1.55,0,2.465,.164,2.021,flint,0,black)
      b.box(-.623,1.719,.033,.098,.088,1.483,black)
      b.box(-.938,1.719,.033,.098,.088,1.483,black)
      for(let j=0;j<2;j++)b.box(-.944+j*.313,1.807,b.rand(-.449,.491),.241,.129,.216,salt,0,black)
      for(let i=0;i<6;i++)for(let k=0;k<4;k++){
        b.box(-.274+i*.229,1.732,-.631+k*.27,.147,.081,.178,b.pick([0x94acb1,0xa5ada9,0x847562,0xcf3024,salt]),0,black)
      }
    })
  }
  b.band(0,.025,0,3.347,.068,black)
  for(const a of both?[-.704,.704]:[0]){
    const [x,,z]=point(a,2.237)
    chair(b,x,z,PI+a,false)
  }
  if(hearing)for(let i=0;i<8;i++)b.band(0,.028,2.612,1.042+i*.328,.069,sable,82)
  else for(let i=0;i<8;i++){
    const x=i*.736-2.617
    b.path([[x,.014,1.278],[x,.014,4.384],[x+.561,.014,4.386],[x+.561,.014,6.4]],flint)
  }
}

// The three-digit quarter. Numbered entrances allow the visitor to follow
// a particular fight. The grouping is a reading aid, not a canon floor plan.
export function threeFigures(b,id){
  if(id==='entrance'){
    courtyard(b)
    for(const s of sides){
      b.box(4.922*s,0,-2.577,6.616,8.441,1.924,salt,0,black)
      b.box(5.744*s,0,-1.468,4.696,8.472,.326,bone,0,flint)
      b.box(3.5*s,0,-1.061,.521,8.591,.731,salt,0,black)
      b.box(2.881*s,0,-1.437,.236,8.487,.163,black)
      b.box(1.892*s,0,-1.347,.413,6.776,.733,cream,0,black)
      b.box(.88*s,0,-1.846,1.763,6.785,.286,black,0,0x434341)
      for(let i=0;i<7;i++){
        b.line([3.811*s,1.104*i+.617,-1.296],[8.067*s,1.104*i+.617,-1.296],0x91887c)
      }
    }
    b.box(0,6.76,-2.587,3.462,1.679,1.923,cream,0,flint)
    b.box(0,6.745,-1.482,4.664,.474,.785,salt,0,black)
    b.box(0,8.433,-2.447,16.671,.396,2.411,salt,0,black)
    b.box(0,.026,-1.658,.052,6.618,.095,salt)
    for(let i=0;i<72;i++){
      const x=b.rand(-3.747,3.101),z=b.rand(-1.113,2.641)
      if(Math.abs(x)<.793&&z>-.341)continue
      b.box(x,.079,z,b.rand(.113,1.091),b.rand(.135,.827),b.rand(.112,.612),b.pick([salt,cream,limestone]),b.rand(0,PI),flint)
    }
    return
  }
  plinth(b,8.787)
  for(const s of sides)wall(b,8.579,0,5.918,...(s<0?[-1.862,-.573]:[.573,1.862]),cream,.367)
  for(let j=0;j<3;j++){
    const a=(j-1)*.796
    b.local(point(a,6.511),1,a,()=>{
      b.box(0,0,-.15,4.367,6.105,1.653,cream,0,black)
      b.box(0,.012,.704,3.321,4.784,.122,black,0,flint)
      for(let i=0;i<4;i++){
        const v=1.491-i*.24
        b.path([[-v,.021,.775],[-v,4.475-i*.545,.775],[v,4.475-i*.545,.775],[v,.021,.775]],0x75716c)
      }
      const sign=String(103+j*2)
      b.sign(sign,0,5.387,.697,1.907,1.03)
      for(const s of sides){
        b.box(s*1.93,0,.861,.333,5.110,.341,cream,0,black)
        b.box(1.368*s,.014,3.961,.043,.021,6.041,black)
      }
      b.box(0,4.721,.927,4.384,.325,.673,salt,0,black)
    })
  }
  b.box(0,6.051,-6.692,6.003,1.689,1.096,salt,0,black)
  b.sign('三桁の巣',0,6.871,-6.128,5.321,1.284)
  b.cyl(0,.036,.248,2.087,.073,flint,48,2.061,black)
  b.cyl(0,.121,.248,1.847,.047,salt,48,1.847,black)
  for(const r of [.47,.714,1.069,1.444])b.ring(0,.174,.248,r,sable)
}
export function privaronCourt(b,id){
  const dance=id==='dordoni',wing=id==='cirucci'
  const accent=dance?0xa24b27:wing?0x745e84:0xb18356
  plinth(b,8.487,0xe8dfcf)
  wall(b,8.317,0,wing?4.838:6.344,-1.766,1.766,wing?0x514960:cream,.394)
  b.band(0,.012,0,7.423,.39,accent)
  const n=dance?'103':wing?'105':'107'
  for(let j=-4;j<=4;j++){
    const a=j*.38,h=wing?7.228:6.573
    if(j===0)continue
    const [x,,z]=point(a,7.662)
    if(wing){
      fluted(b,x,z,h,.297,0,sable)
      b.rod([x,h+.051,z],[0,h+1.772,0],.142,flint,.13)
    }else b.box(x,0,z,dance?.44:.171,h,.449,dance?black:accent,a,black)
  }
  b.box(0,0,-7.506,3.566,6.661,.516,salt,0,black)
  b.box(0,.02,-7.227,2.66,4.651,.085,black,0,flint)
  b.sign(n,0,5.631,-7.219,2.092,1.225)
  if(dance){
    // The traces of two twisting winds.
    for(const s of sides){
      const x=s*2.938
      for(let k=0;k<6;k++){
        const q=t=>point(t*11.387+k*TAU/6,.276+t*1.851+.34*cos(t*6),.106+t*6.621,x+s*t*.471,-.346)
        for(let j=0;j<63;j++){
          const p=q(j/63),u=q((j+1)/63)
          const a=.015+.073*sin(j/63*PI)
          b.rod(p,u,a,k%2?accent:black,a*.96,4)
        }
      }
      for(let i=0;i<55;i++)b.box(...point(b.rand(0,TAU),b.rand(.216,1.991),b.rand(.011,1.658),x,-.346),.148,.111,.136,b.pick([bone,limestone,clay]),i*.691)
    }
  }else if(wing){
    b.cyl(0,8.745,0,1.077,.311,flint,20,.919,black)
    for(let k=0;k<32;k++){
      const a=k*TAU/32,d=3.947+1.224*cos(a*2.449)
      const p=point(a,.951,8.794),q=point(a,4.642,d)
      const t=point(a+.137,4.743,d-1.253)
      b.line(p,q,pewter)
      b.tri(q,t,point(a+.122,4.291,d-.454),k%3?accent:cream,black)
    }
    for(let i=0;i<4;i++)b.band(0,.01,0,3.788+i*.433,.121,accent)
  }else{
    for(let j=0;j<5;j++)b.band(0,.024,0,2.442+j*.906,.112,j%2?0xe8b773:flint)
    for(let i=0;i<20;i++){
      const a=i/20*TAU,r=b.rand(3.978,6.878)
      b.tri([0,.041,.653],point(a,r,.048),point(a+.264,.979,.053),clay)
      b.path([point(a+.034,r,.052),point(a+.137,r+.293,.052),point(a+.069,r+.594,.052)],black)
      mountain(b,...point(a,.801,.035),.58,b.rand(.246,1.084),limestone,8)
    }
    for(let i=0;i<54;i++){
      const x=b.rand(-3.28,3.463),z=b.rand(-3.23,3.412)
      b.box(x,b.rand(.236,2.352),z,b.rand(.187,.738),b.rand(.161,.817),b.rand(.172,.651),b.pick([bone,limestone,accent]),i*.847,black)
    }
  }
}
