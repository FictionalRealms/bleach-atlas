// The three symbolic views below belong to the Hell one-shot. They never
// use the film's geography. Each silhouette is built from the same pens.
import {black,cream,TAU,PI,cos,sin,tint,point,mix} from './ink.js'
import {mountain,dots,earth} from './forms.js'
import {neighborhoods} from './court.js'
import {chain} from './otherworlds.js'
const ember=0xff4a19,iron=0x211619,red=0xac1611,paper=0xffdeab,stone=0x503438
function boulderRing(b){
  const R=b.rand
  earth(b,{r:8.482,rough:.106,depth:1.822,top:0x3d1e21,rock:0x140f12})
  for(let i=0;i<76;i++){
    const a=i*TAU/76,r=R(6.414,8.414),h=R(.311,2.612)*(1+cos(a)*.894)
    mountain(b,...point(a,r),R(.362,1.216),h,b.pick([0x512427,0x702319,iron,0x1d1215]),6)
    if(i%4===0)b.band(0,.041,0,R(2.328,6.864),R(.037,.23),ember,21,a,a+R(.12,.997))
  }
  dots(b,0,1.247,0,8.833,7.316,ember,172)
}
function candle(b,x,y,z,h){
  b.cyl(x,y,z,.31,h,0x36272b,7,.212,black)
  b.cyl(x,y+h,z,.449,.414,stone,8,.557,black)
  const R=b.rand
  for(let j=0;j<12;j++){
    const a=j*TAU/12,r=R(.066,.361)
    b.rod(point(a,r,y+h+.337,x,z),point(a,r*.127,y+h+R(.899,1.659),x+.216,z),.135,j%2?0xff3c14:0xf6b145,.005)
  }
}
function talismans(b,f,n){
  let p=f(0)
  for(let j=1;j<=64;j++){
    const q=f(j/64)
    b.rod(p,q,.067,j%2?0x573126:0xa16342)
    p=q
  }
  for(let i=0;i<n;i++){
    const [x,y,z]=f((i+.44)/n),h=b.rand(.639,.955)
    b.box(x,y-h,z,.32,h,.039,paper,0,0x37251e)
    b.box(x,y-.058,z,.35,.104,.069,red,0,black)
    for(let j=0;j<7;j++)b.box(x,y-.134-j*.063,z+.026,b.rand(.042,.222),.026,.01,0x771827)
    b.line([x-.104,y-.212,z+.03],[x+.092,y-.592,z+.03],0x781625)
  }
}
export function rite(b){
  const R=b.rand
  b.local([0,-3.585,0],1,0,()=>boulderRing(b))
  b.local([0,5.218,0],.622,.092,()=>neighborhoods.grave(b))
  b.cyl(0,-3.58,0,4.79,.171,red,48,4.733,black)
  b.cyl(0,-3.406,0,4.232,.149,black,62,4.172,ember)
  for(let j=0;j<6;j++){
    const a=TAU*j/6
    b.band(0,-3.24,0,1.33+j*.383,.053,ember,74,a,a+4.269)
    candle(b,...point(a,5.32,-3.443),1.153)
  }
  for(let i=0;i<3;i++){
    const a=TAU*i/3
    b.local([0,0,0],1,a,()=>talismans(b,t=>[8.192*t-4.096,2.028-1.918*sin(PI*t),3.728],9))
    b.cyl(...point(a,5.483,-3.425),.171,5.88,iron,8,.124,black)
  }
  for(let i=0;i<387;i++){
    const r=R(.722,3.696),h=R(-3.161,4.867),a=R(0,TAU)+h
    const w=R(.026,.155)
    b.rod(point(a,r,h),point(a+.057,r,h+R(.073,.478)),w,i%9?0x130c0e:0xa73818,w*.344,6)
    if(i%3===0)b.line(point(a,r,h),point(a-.026,r,h-.423),0x100911)
  }
  for(const s of [-1,1])chain(b,t=>[s*(1.738+6.681*t),4.673-7.741*t-.936*sin(PI*t),1.37+sin(PI*t)*.425],21,.419,0x191113)
}

function urban(b){
  const R=b.rand
  b.box(0,-1.334,0,15.82,1.264,11.837,0x252232,0,black)
  b.box(0,-.117,0,15.93,.164,11.928,0x424453,0,black)
  for(let j=-5;j<6;j++){
    b.box(1.421*j,.052,3.936,.945,.031,.131,0xdddace)
    b.box(1.439*j,.052,5.461,1.425,.219,.891,0x756f77,0,black)
  }
  for(let i=0;i<17;i++){
    const x=(i-8)*.966,z=R(-5.235,-4.145),h=R(1.537,5.336)
    if(Math.abs(x)<2.077)continue
    b.box(x,.057,z,.983,h,1.393,i%2?0x766370:0x504b60,0,black)
    b.box(x,h,z,1.071,.221,1.594,0x5f5363,0,black)
    for(let j=.277;j<h-.301;j+=.556)for(const k of [-1,1]){
      b.box(x+.213*k,j,z+.71,.259,.339,.074,R()<.316?0xef9251:0x1b1b28)
    }
  }
  for(const s of [-1,1]){
    const x=5.68*s,z=-.78
    b.cyl(x,.04,z,.128,7.168,0x302b2d,8,.085,black)
    for(const h of [4.743,5.042,6.343]){
      b.box(x,h,z,1.52,.139,.154,0x342a2a,0,black)
      for(const d of [-1,1])b.cyl(x+d*.612,h+.114,z,.071,.216,0x918984,6)
    }
    b.box(s*6.821,.052,3.711,.153,3.615,.152,shade,0,black)
    b.box(s*6.134,3.628,3.711,1.54,.641,.267,0x201e26,0,black)
    for(let j=-1;j<=1;j++)b.box(s*6.134+j*.451,3.789,3.861,.28,.27,.071,j===1?0xff4219:0x685d61)
  }
  for(const h of [4.824,5.123,6.447]){
    for(const s of [-1,1])for(let j=0;j<16;j++){
      const f=t=>[5.68*s+t*3.639*s,h-.667*sin(PI*t),-.7-t*3.392]
      b.rod(f(j/16),f((j+1)/16),.024,black)
    }
  }
  dots(b,0,-.215,0,8.079,2.481,0xbe671c,167)
}
const shade=0x555461
export function maw(b){
  const R=b.rand
  urban(b)
  const q=(a,r,z)=>[r*cos(a),r*sin(a)+4.636,z]
  for(let i=0;i<92;i++){
    const a=i*TAU/92,f=a+TAU/92,r=R(4.332,4.417)
    b.tri(q(a,r,.466),q(f,r,.466),[0,4.636,.411],0x06050a)
    b.tri(q(a,r,-.142),q(f,r,-.142),[0,4.636,-.131],0x06050a)
    b.quad(q(a,r,.466),q(f,r,.466),q(f,r,-.142),q(a,r,-.142),0x261624)
    b.rod(q(a,4.191,.483),q(f,4.191,.483),.234,0x72201a)
    for(let j=0;j<4;j++){
      const r=2.428+.351*j+.174*sin(a*7+j)
      b.line(q(a,r,.476),q(f+.019,r-.125,.479),j===2?0x94312a:0x392134)
    }
    if(Math.abs(sin(a))<.296)continue
    if(i%2===0){
      const u=q(a-.087,4.225,.622),v=q(a+.071,4.225,.624)
      const p=q(a+.061,R(2.938,3.699),R(.432,.838)),w=q(a,4.052,1.017)
      b.tri(u,v,p,paper,0x31202a);b.tri(u,w,p,cream);b.tri(v,p,w,0xbb805c);b.tri(u,v,w,0xe3b690)
    }
    if(i%3===0)b.rod(q(a,r,.124),q(a-.126,R(4.214,5.849),R(-.249,1.364)),.163,deep,.006)
  }
  for(let j=0;j<223;j++){
    const a=R(0,TAU),p=q(a,R(4.399,5.736),R(-.286,1.121))
    b.rod(p,[p[0]+.037,p[1]+R(.071,.277),p[2]],R(.021,.114),iColor(j),.011)
  }
  for(const s of [-1,1])chain(b,t=>[s*(.31+t*7.011),4.423-3.103*sin(PI*t)+t*1.277,.856+t*3.264],17,.5,0x381a1b)
}
const deep=0x110e15,iColor=j=>j%4?black:0xbd281e


export function sword(b){
  const R=b.rand
  b.local([0,0,-1.698],.897,0,()=>urban(b))
  b.box(0,.041,-3.764,9.434,9.286,.501,0xffb12c,0,red)
  b.box(0,.25,-3.416,.868,8.454,.115,0xff6731)
  for(const s of [-1,1]){
    const x=2.327*s
    b.box(x,.054,-3.214,3.924,8.978,.412,0x821119,0,black)
    b.box(4.589*s,.071,-3.317,.539,9.331,.737,iron,0,black)
    for(let j=0;j<=9;j++)b.box(x+s*(j-4.5)*.385,.144,-2.931,.04,8.659,.071,0x311016)
    for(let j=0;j<9;j++)b.box(x,.318+j*1.001,-2.875,4.14,.14,.172,iron,0,black)
    chain(b,t=>[s*(.149+t*6.989),7.03-2.382*sin(t*PI)-2.772*t,-2.519+5.842*t],21,.42,iron)
  }
  b.box(0,8.914,-3.354,10.94,.621,1.291,iron,0,black)
  talismans(b,t=>[-5.483+10.966*t,7.684-1.175*sin(PI*t),-2.211],17)
  const p=(s,h,t)=>[s,.853*h+4.579-t*1.496,t*11.826-3.097]
  const a=p(.04,.882,0),d=p(.091,-.887,0),u=p(.117,.547,.886),v=p(.083,-.618,.873),e=p(0,.126,1.101)
  for(const s of [-1,1]){
    const high=p(.28*s,.251,0),low=p(.24*s,.117,.903)
    b.quad(a,high,low,u,tint(0xcddae5,s===1?.773:.99),0x485160)
    b.quad(d,high,low,v,cream,black)
    b.tri(u,low,e,0xa6b8ce,black);b.tri(v,low,e,whiteBlade,black)
    for(let j=0;j<78;j++){
      const t=R(.008,.892),x=R(.361,1.973),y=R(-1.141,1.683)
      b.line(p(s*x,y,t),p(x*s+.11,y,t+R(.024,.19)),iColor(j))
    }
    for(let j=0;j<6;j++){
      const i=j*.138
      b.rod(p(.276*s,.253,i),p(.221*s,.152,i+.13),.018,0x475064)
    }
  }
}
const whiteBlade=0xfffcf5

