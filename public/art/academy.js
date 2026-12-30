import {PI,TAU,sin,cos,point,tint,mix,black,cream} from './ink.js'
import {tree,roof,earth} from './forms.js'
import {platform,paperScreen,manuscript,writingDesk,cedar,ink,red,flax,gold,soot,paper,side} from './first.js'
const amber=0xb17642,sage=0x3b4d46,hemp=0xd2ac78,pine=0xca975d

function hallFrame(b,w,d,color,sideWall){
  platform(b,w,d,color)
  for(let i=-2;i<3;i++)paperScreen(b,i*w*.197,0,-d*.486,w*.197,6.63,0,0xf4dbab,0x6c4030)
  for(const s of side){
    for(let j=0;j<3;j++){
      if(s!==sideWall)continue
      paperScreen(b,w*.485*s,0,-d*(.396-j*.192),d*.193,6.708,-s*PI/2,flax,cedar)
    }
    b.box(s*w*.486,0,-d*.48,.338,7.046,.419,cedar,0,ink)
  }
  b.box(0,6.542,-d*.478,w+.119,.417,.486,0x46271c,0,ink)
}
export function lecture(b){
  hallFrame(b,17.038,13.862,0xad805b,1)
  b.box(0,0,-5.072,14.764,.479,3.179,cedar,0,ink)
  b.box(0,.421,-5.081,14.851,.104,3.245,pine,0,ink)
  b.box(0,1.93,-6.541,10.863,4.159,.212,ink,0,black)
  b.box(0,2.078,-6.394,10.587,3.837,.122,0x3c4340,0,black)
  b.box(0,1.903,-6.336,11.056,.144,.46,cedar,0,ink)
  // The four disciplines in the academy's own handwriting.
  ;['斬術','白打','歩法','鬼道'].forEach((word,i)=>{
    const x=4.326-i*1.261
    b.sign(word,x,4.196,-6.321,.903,2.024,{vertical:true,bg:'transparent',fg:'#fff4d6'})
    for(let j=0;j<6;j++){
      const a=x-.246+j*.099
      b.line([a,2.514,-6.313],[a,b.rand(2.718,3.037),-6.313],flax)
    }
  })
  const p=(i,k=1)=>[-2.149+1.553*k*sin(i*TAU/32),3.947+1.55*k*cos(i*TAU/32),-6.3]
  for(let i=0;i<32;i++){
    b.line(p(i),p(i+1),flax)
    if(i%8===0)b.line(p(i),p(i+16),paper)
    if(i%4===0)b.line(p(i,.819),p(i+4,.819),0xb8ad99)
  }
  b.box(0,.53,-4.643,2.501,1.764,1.456,0x613c2f,0,ink)
  b.box(0,2.241,-4.662,2.892,.203,1.649,amber,0,ink)
  manuscript(b,0,2.447,-4.617,1.664,1.179,-.156)
  b.sign('真央霊術院',0,1.632,-3.904,2.121,.467,{bg:'transparent',fg:'#fce6a4'})
  for(let j=0;j<4;j++){
    const z=-2.051+j*2.389
    b.box(0,.009,z+.613,16.743,j*.159+.073,2.389,0x9b6245,0,ink)
    for(let k=-2;k<=2;k++){
      const x=k*3.072,y=j*.159+.082
      b.box(x,y,z+1.311,1.872,.21,1.029,k%2===0?sage:0x6b393a,0,black)
      for(const s of side)b.box(x+.954*s,y,z,.117,.853,1.193,cedar,0,ink)
      b.box(x,y+.82,z,2.503,.144,1.245,amber,0,ink)
      if((k+j)%3)manuscript(b,x-.19,y+.969,z,.898,.981,b.rand(-.16,.047))
      else b.rod([x-.513,y+1.103,z],[x+.669,y+1.103,z],.125,flax)
      b.box(x+.84,y+.969,z+.19,.357,.082,.598,ink,0,black)
      b.rod([x+.652,y+1.087,z-.337],[x+1.036,y+1.11,z+.423],.023,0xcda472)
    }
  }
}
function practiceSword(b,a,d,r=.083){
  const at=t=>mix(a,d,t)
  b.rod(a,at(.258),r,0x522e21,r*1.122)
  for(let i=0;i<10;i++){
    const p=.024*i
    b.rod(at(p),at(p+.006),r*1.164,gold)
  }
  b.rod(at(.258),at(.277),r*3.057,ink,r*3.057,12)
  b.rod(at(.277),d,r*1.152,hemp,r*.561,8)
  const up=([x,y,z])=>[x,y,z+r*.971]
  b.line(up(at(.289)),up(d),cedar)
}
export function swords(b){
  hallFrame(b,17.837,13.273,0x975c37,-1)
  const plum=0x452637
  b.box(0,.011,-6.235,7.354,6.574,.224,0x493324,0,black)
  b.box(0,.271,-6.083,6.872,5.94,.228,plum,0,gold)
  b.sign('斬術',0,5.397,-5.951,2.267,.935,{fg:'#fff0c3',bg:'transparent'})
  for(const s of side){
    practiceSword(b,[2.651*s,1.183,-5.741+.211*s],[-2.644*s,4.419,-5.741+.211*s],.129)
    b.box(5.662*s,.01,-4.223,3.392,.527,1.312,cedar,0,ink)
    for(let j=-2;j<=2;j++){
      const x=s*5.677+.571*j
      practiceSword(b,[x,.534,-4.073],[x+.123,4.691,-4.672])
    }
    for(const t of side)b.box(s*5.665+t*1.566,.39,-4.294,.171,2.257,.218,soot,0,ink)
    b.box(s*5.665,2.209,-4.115,3.323,.211,.216,cedar,0,ink)
    // Bound straw targets show where two opposing lines meet.
    for(let j=0;j<2;j++){
      const z=-.642+j*4.2,x=s*(3.672+j*1.567)
      b.box(x,.011,z,1.644,.246,1.293,0x4c3025,0,black)
      b.box(x,.253,z,.34,1.393,.368,cedar,0,ink)
      b.cyl(x,1.176,z,.361,2.451,hemp,14,.373,ink)
      for(let i=0;i<8;i++)b.cyl(x,1.313+.28*i,z,.381,.05,cedar,13,.386)
      if(j===1&&s===1)continue
      for(let i=0;i<26;i++){
        const a=TAU*i/26
        b.line(point(a,.332,3.57,x,z),point(a,b.rand(.264,.613),b.rand(3.717,4.113),x,z),i%2?cedar:flax)
      }
    }
  }
  for(const x of [-1.197,1.197])b.box(x,.014,.941,.046,.012,9.359,flax)
  practiceSword(b,[-1.537,.167,4.773],[2.858,.197,2.253])
  practiceSword(b,[2.054,.179,5.462],[-2.028,.206,2.512])
}
function target(b,x,z,hit){
  b.box(x,.036,z,.441,3.451,.371,cedar,0,black)
  b.box(x,.039,z,2.119,.273,1.052,0x534438,0,black)
  const front=z+.296
  b.rod([x,3.099,z-.12],[x,3.099,front],1.59,ink,1.599,36)
  b.disc(x,3.099,z-.121,1.593,cedar,36,black)
  b.disc(x,3.099,front-.001,1.59,ink)
  for(let i=0;i<5;i++){
    const at=front+.014*i
    b.disc(x,3.099,at+.016,1.474-.284*i,i===4?red:i%2?0x2c2423:flax,44)
  }
  if(!hit)return
  for(let j=0;j<74;j++){
    const a=b.rand(0,TAU),l=b.rand(.741,2.831)
    const p=[x+.23*sin(a),3.1+.263*cos(a),front+.121],v=[x+l*sin(a),3.1+l*cos(a),front+b.rand(-.38,1.31)]
    b.tri(p,[p[0]+.143,p[1]+.13,p[2]],v,b.pick([cream,0x5fb6bf,0xa7f2ff,0x92f4f8]))
  }
}
export function spells(b){
  earth(b,{r:9.62,depth:1.54,top:0xd8bc90,rough:.033,rock:0x43372d})
  for(let j=-5;j<=5;j++){
    const [x,,z]=point(j*.214,8.857)
    b.box(x,0,z,2.021,3.22,.318,flax,j*.214,ink)
    b.box(x,0,z,2.024,.758,.369,0x403738,j*.214,ink)
    roof(b,x,3.123,z,2.051,.838,.432,0x393035,j*.214)
    if(Math.abs(j)>2)tree(b,x*.889,.013,z*.854,b.rand(3.053,5.136),0x535743)
  }
  for(let j=-1;j<=1;j++)target(b,j*4.347,-4.279,!j)
  for(let j=-1;j<=1;j++){
    b.ring(j*4.347,.037,4.637,1.357,ink,31)
    b.band(j*4.347,.04,4.637,1.508,.068,cream)
  }
  // The trace of a missed and a successful cast.
  for(let i=0;i<52;i++){
    const v=i/51,x=-4.56+2.179*v,z=3.449-v*5.527
    b.cyl(x+b.rand(-.447,.451),.028,z,.346,.037,b.pick([0x866546,0x443731,0x453938]),5)
  }
  for(let j=0;j<17;j++){
    const trace=[]
    const a=j*TAU/17,r=b.rand(.034,.387)
    for(let i=0;i<39;i++){
      const t=i/38,f=a+t*11.437
      trace.push([r*sin(f)+.089*sin(t*4.628),2.161+.931*t+r*cos(f),4.524-8.204*t])
    }
    b.path(trace,b.pick([0x509ebb,0xb9fbff,cream,0xd9efff]))
    if(j<4)for(let i=1;i<39;i++)b.rod(trace[i-1],trace[i],.046,j%2?cream:0x89e6f7)
  }
}

