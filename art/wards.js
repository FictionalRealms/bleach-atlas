// Distinct rooms inside the squads. All sizes, light, patterns and
// furnishings beyond the descriptions of the rooms are interpretations.
import {PI,TAU,point,sin,cos,tint,black,cream} from './ink.js'
import {tree,roof} from './forms.js'
import {platform,paperScreen,manuscript,cedar,ink,red,flax,gold,soot,paper,side} from './first.js'

const steel=0x7d8281,linen=0xe6e2d9,teal=0x71a599,oak=0x93664c
function bed(b,x,z){
  b.local([x,0,z],1,0,()=>{
    for(const s of side){
      for(const t of side){
        b.box(s*1.197,0,2.211*t,.116,t<0?2.574:1.621,.119,steel,0,black)
        b.cyl(s*1.197,.027,t*2.211,.177,.136,ink,9,.172)
      }
      b.rod([-1.223,s<0?2.511:1.581,s*2.211],[1.223,s<0?2.511:1.581,s*2.211],.064,steel)
      b.box(0,1.218,s*2.204,2.293,s<0?1.191:.221,.081,s<0?teal:steel,0,ink)
    }
    b.box(0,.867,0,2.567,.261,4.512,0x596767,0,black)
    b.box(0,1.132,0,2.477,.321,4.228,cream,0,0x615546)
    b.box(0,1.453,-1.612,1.789,.273,.803,linen,0,0x766e5d)
    b.box(0,1.45,.588,2.57,.221,3.182,0xe0e9df,0,0x55615a)
    for(const s of side)b.box(1.273*s,1.143,.561,.059,.51,3.23,0xdae1d8,0,0x686e65)
    b.box(0,1.655,-.831,2.599,.123,.56,cream,0,0x8d998f)
    b.box(0,1.672,-.42,2.584,.014,.098,teal)
    b.box(.093,2.088,-2.118,.908,.327,.048,paper,0,black)
  })
}
function drip(b,x,z){
  b.cyl(x,.1,z,.244,.099,steel,13,.189,ink)
  for(let i=0;i<3;i++)b.rod([x,.165,z],point(TAU*i/3,.504,.018,x,z),.056,steel)
  b.rod([x,.128,z],[x,3.914,z],.049,steel)
  b.rod([x-.383,3.87,z],[x+.405,3.87,z],.036,steel)
  b.line([x-.282,3.855,z],[x-.282,3.568,z])
  b.cyl(x-.282,2.914,z,.192,.66,0xcaded7,10,.192,ink)
  b.cyl(x-.282,2.681,z,.074,.227,0x7ba49d,10,.192,ink)
  b.cyl(x-.282,3.161,z,.195,.169,linen,10,.195)
  const tail=[]
  for(let i=0;i<21;i++)tail.push([x-.282+.16*sin(i*.221),2.681-1.751*sin(i*.108),z+i*.071])
  b.path(tail,0x39423e)
}
export function ward(b){
  platform(b,18.582,12.819,0xcba978)
  for(let j=-3;j<4;j++)paperScreen(b,j*2.605,0,-6.216,2.617,6.651,0,0xe5efe8,0x89aba1)
  b.box(0,6.653,-6.163,18.638,.341,.384,0x3b4d4b,0,ink)
  for(let i=0;i<4;i++){
    const x=i*4.426-6.675
    bed(b,x,-2.746)
    b.box(x+1.738,.017,-4.43,.878,1.267,1.119,0x879988,0,ink)
    for(let j=0;j<3;j++){
      b.box(x+1.738,.126+j*.373,-3.855,.787,.328,.04,0xb2bfab,0,ink)
      b.box(x+1.738,.291+j*.373,-3.8,.25,.048,.068,steel,0,ink)
    }
    b.cyl(x+1.738,1.282,-4.541,.158,.317,cream,16,.143,ink)
    drip(b,x+1.79,-2.461)
    if(i===0)continue
    const u=x-2.114
    b.rod([u,4.875,-6.292],[u,4.875,.656],.049,steel)
    b.rod([u,.019,.564],[u,4.921,.564],.061,steel)
    for(let j=0;j<9;j++){
      const z=-5.932+j*.247
      const at=(n,y)=>[u+((j+n)%2?.158:-.14),y,z+.247*n]
      b.quad(at(0,.802),at(1,.802),at(1,4.641),at(0,4.641),j%2?0x789d91:0xc0cfc1)
      b.line([u,4.872,z],at(0,4.642))
    }
  }
  b.box(0,.012,4.231,16.969,.043,.092,teal)
  b.sign('綜合救護詰所',0,6.157,-5.958,5.025,.881,{bg:'#eef1e8',fg:'#1d433e'})
  // A trolley and bandages at the foot of the ward.
  b.local([4.812,0,2.84],1,.419,()=>{
    for(const s of side)for(const t of side){
      b.cyl(s*1.45,0,t*.635,.119,1.9,steel,7,.066,black)
      b.cyl(s*1.45,.022,t*.635,.171,.113,ink,10)
    }
    for(const y of [.335,1.559]){
      b.box(0,y,0,3.082,.191,1.384,0x91a8a0,0,ink)
      for(let j=0;j<4;j++)b.cyl(-1.084+j*.712,y+.197,-.263,.246,.393,cream,19,.245,0x7a7672)
      b.box(0,y+.203,.376,2.561,.221,.499,linen,0,0x908771)
    }
  })
}
const block=0x998e87,wall=0xcfc5b4,purple=0x632f4a,brass=0xd2a550
function chair(b){
  b.local([4.003,.015,-2.033],1,-.579,()=>{
    for(const s of side){
      for(const t of side){
        const x=s*.891,z=t*.711
        b.rod([x*1.183,.043,z*1.066],[x,1.351,z],.079,cedar,.172)
        b.cyl(x*1.183,0,z*1.066,.175,.174,brass,9,.128,ink)
      }
      b.cyl(s*.931,1.283,-.75,.104,2.632,cedar,11,.109,black)
      b.cyl(s*.931,3.832,-.75,.186,.479,brass,9,.021,ink)
      b.rod([s*.88,1.251,.653],[s*.946,2.176,.789],.086,cedar,.101)
      b.rod([s*.93,2.116,-.71],[s*.946,2.176,.889],.125,brass,.102)
    }
    b.box(0,1.137,0,2.032,.218,1.674,cedar,0,black)
    b.box(0,1.357,0,1.968,.296,1.669,purple,0,black)
    b.box(0,1.641,-.774,1.889,2.097,.197,brass,0,black)
    b.box(0,1.744,-.654,1.685,1.934,.169,purple,0,ink)
    for(let j=0;j<21;j++){
      const a=(j-10)*.155
      b.rod([.913*sin(a),3.611+.688*cos(a),-.708],[.913*sin(a+.155),3.611+.688*cos(a+.155),-.708],.097,brass)
      if(j%2===0)b.cyl(.763*sin(a),3.47+.628*cos(a),-.54,.055,.085,brass,6,.03)
    }
    b.cyl(0,4.155,-.675,.157,.408,brass,6,.036,ink)
    for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)b.cyl(j*.483,2.662+i*.527,-.531,.053,.076,gold,6)
  })
}
export function detention(b){
  const w=15.986
  b.box(0,-.972,0,w,.928,11.216,0x595354,0,ink)
  for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++)b.box(i*1.764,-.112,j*1.588,1.753,.122,1.583,tint(block,b.rand(.81,1.09)),0,0x796c66)
  // A single high opening in the wall.
  b.box(0,0,-5.393,w,3.961,.484,wall,0,ink)
  b.box(0,6.435,-5.393,w,1.663,.484,wall,0,ink)
  for(const s of side)b.box(s*5.069,3.953,-5.393,5.843,2.496,.481,wall)
  b.box(0,3.834,-5.128,4.713,.239,.952,0x726357,0,ink)
  for(let j=-4;j<=4;j++)b.rod([j*.431,3.993,-5.364],[j*.431,6.564,-5.364],.056,black)
  b.box(0,7.97,-5.406,w+.057,.233,.534,ink,0,black)
  b.box(-7.819,0,-.387,.328,8.17,10.377,0xa19685,0,ink)
  for(let j=0;j<65;j++){
    const x=b.rand(-7.494,7.023),y=b.rand(.549,3.286)
    b.line([x,y,-5.141],[x+b.rand(.071,.612),y+.021,-5.145],0x9e8e7c)
  }
  for(let i=0;i<10;i++){
    const x=(i-5)*.431
    b.quad([x,.019,-4.771],[x+.338,.019,-4.771],[x+2.547,.019,4.197],[x+2.196,.019,4.197],0xf4dab4)
  }
  b.box(-4.009,.02,-1.12,3.139,.312,6.098,cream,0,0x62574b)
  b.box(-4.021,.341,-3.239,2.21,.283,1.295,linen,0,0x62574b)
  b.box(-3.991,.335,.178,3.19,.196,3.593,0x999080,0,ink)
  b.box(-3.994,.526,-1.189,3.219,.082,.823,flax,0,ink)
  chair(b)
  // Bars survive only on one end of the cut.
  b.box(-6.222,.01,4.767,3.53,.414,.739,0x343338,0,ink)
  for(let j=0;j<7;j++)b.rod([-7.623+.477*j,.387,4.783],[-7.623+.477*j,7.341,4.783],.082,0x302d2f)
  b.box(-6.222,7.277,4.781,3.506,.359,.377,ink,0,black)
}


export function confinement(b){
  const basalt=0x514b55,cold=0x272335,bronze=0x926449,tag=0xdab888
  // A squat enclosure of wood and brass sunk into black rock. The front
  // is sliced away to expose the restraint and bands of paper seals.
  b.cyl(0,-1.04,0,8.746,1.063,basalt,8,9.176,black,.66,PI/8)
  b.cyl(0,.019,0,8.233,.144,0x2c2b33,8,8.354,black,.67,PI/8)
  b.cyl(0,.159,0,7.467,.624,0x553121,8,7.38,ink,.72,PI/8)
  b.cyl(0,.781,0,7.42,.071,0x7b4932,8,7.415,ink,.67,PI/8)
  for(let j=-3;j<=3;j++){
    b.local([0,0,0],1,j*PI/4,()=>{
      const cut=Math.abs(j)===3
      const h=cut?1.038:6.675
      b.box(0,.676,-6.826,5.691,h,.228,cold,0,black)
      for(let i=-6;i<=6;i++)b.box(i*.432,.721,-6.616,.193,h,.319,cedar,0,black)
      for(const y of [.709,.821+h-.496]){
        b.box(0,y,-6.571,5.502,.384,.646,0x241e27,0,black)
        for(let i=-2;i<=2;i++)b.cyl(i*1.106,y+.103,-6.256,.074,.139,brass,8)
      }
      if(!cut){
        b.box(0,7.377,-6.829,5.992,.291,.918,bronze,0,ink)
        for(let j=-2;j<=2;j++){
          const x=j*1.029
          b.box(x,2.597,-6.31,.422,2.433,.047,tag,0,black)
          b.sign('封',x,4.566,-6.272,.342,.361,{bg:'transparent',fg:'#902014'})
          for(let k=0;k<13;k++)b.box(x,4.232-k*.111,-6.275,b.rand(.078,.226),.041,.031,ink)
        }
      }
    })
  }
  for(let j=0;j<8;j++){
    const [x,,z]=point((j+.5)*TAU/8,7.343)
    const h=z>5?2.531:7.977
    b.cyl(x,.261,z,.349,h,0x311923,9,.328,black)
    for(const y of [.751,1.023,h-.159,h+.188])b.cyl(x,y,z,.412,.128,bronze,12,.414,ink)
    b.cyl(x,h+.28,z,.263,.387,gold,6,.097,ink)
  }
  b.cyl(0,.854,-.091,3.779,.219,cold,48,3.622,ink)
  b.band(0,1.075,-.091,3.556,.117,brass,48)
  b.band(0,1.075,-.091,3.169,.03,brass,48)
  for(let j=0;j<8;j++)b.box(...point(TAU*j/8,2.463,1.082,0,-.091),.27,.014,.612,red,j*TAU/8)
  // Steel rings suspended from the two uprights.
  for(const s of side){
    const x=s*1.91
    b.box(x,1.073,-.459,.605,.407,.654,bronze,0,black)
    b.box(x,1.453,-.453,.284,3.137,.281,ink,0,black)
    b.box(x,4.561,-.455,.371,.132,.351,brass,0,black)
    for(let j=0;j<8;j++){
      const p=k=>[x-k*s*.098,4.326-.694*sin(k*.191),-.501+.039*(k%2)]
      b.rod(p(j),p(j+1),.069,j%2?steel:ink)
    }
    const p=k=>[s*1.113+.294*sin(TAU*k/16),3.359+.315*cos(TAU*k/16),-.474]
    for(let j=0;j<16;j++)b.rod(p(j),p(j+1),.059,steel)
  }
}


function issue(b,x,y,z,scale=1){
  // A cover: type, a black field and a crescent of unprinted paper.
  b.local([x,y,z],scale,0,()=>{
    b.box(0,0,0,2.36,3.241,.213,linen,0,ink)
    b.box(0,.066,.116,2.229,3.123,.021,0xe7d8ba)
    b.box(0,.454,.133,2.111,1.893,.016,0x271e22)
    b.disc(.192,1.414,.143,.851,0xd14824)
    b.disc(.411,1.237,.149,.667,0x281e20)
    for(let i=0;i<4;i++)b.line([-.931,.197+i*.059,.162],[.263,.197+i*.059,.162],0x5e3730)
    b.sign('瀞霊廷通信',0,2.774,.153,2.116,.627,{bg:'transparent',fg:'#261a18'})
    b.sign('380',.791,.279,.158,.368,.228,{bg:'transparent'})
  })
}
export function editors(b){
  platform(b,17.043,11.062,0xb49670)
  b.box(0,.013,-5.332,16.971,7.464,.273,0xf3debc,0,ink)
  b.box(0,7.47,-5.312,17.201,.217,.31,ink,0,black)
  b.box(0,0,-5.233,16.899,2.203,.221,cedar,0,ink)
  // Proofs pinned to a board.
  b.box(1.502,2.542,-5.088,7.166,4.141,.215,ink,0,black)
  b.box(1.502,2.696,-4.961,6.883,3.864,.062,0xa57b51)
  for(let i=0;i<8;i++){
    const x=-1.125+(i%4)*1.757,z=-4.892,y=i<4?4.817:2.85
    if(i===7)continue
    b.box(x,y,z,1.231,1.561,.039,paper,0,0x64402f)
    b.disc(x,y+1.426,z+.034,.058,red,10)
    for(let j=0;j<9;j++){
      const u=x-.462+j*.116
      b.line([u,y+.219,z+.035],[u,y+b.rand(.841,1.309),z+.035],ink)
    }
  }
  issue(b,4.012,2.788,-4.782,.53)
  issue(b,6.706,2.422,-4.762,1.205)
  // Back issues, individual paper blocks and section markers.
  b.box(-5.402,0,-4.718,5.866,6.981,.423,0x4c2c20,0,black)
  for(let j=0;j<5;j++){
    const y=.152+1.34*j
    b.box(-5.402,y,-4.138,5.995,.106,1.73,cedar,0,black)
    for(let k=0;k<27;k++){
      const x=-8.018+k*.2
      b.box(x,y+.103,-3.996,.184,b.rand(.98,1.212),1.076,b.pick([linen,flax,0xc7ad8e]),0,0x514233)
      b.box(x,y+.328,-3.453,.173,.391,.031,b.pick([red,ink,0x97441f,0x394143]))
    }
  }
  // Editing tables and stacks of manuscripts.
  for(const [x,z,a] of [[-3.871,1.466,.18],[4.136,-1.338,0]]){
    b.local([x,0,z],1,a,()=>{
      for(const s of side)b.box(2.552*s,.01,.134,.186,1.68,2.771,cedar,0,ink)
      b.box(0,1.663,0,6.366,.238,3.388,oak,0,ink)
      for(let j=0;j<10;j++)manuscript(b,-1.713,1.906+j*.137,.044,1.421,2.262,b.rand(-.22,.18),.132)
      for(let k=0;k<4;k++)manuscript(b,.486+.113*k,1.916+k*.071,-.29+.166*k,1.738,2.156,b.rand(-.473,.32),.069)
      b.cyl(2.365,1.901,-.896,.361,.738,ink,13,.309)
      for(let j=0;j<13;j++)b.rod([2.391,2.298,-.881],[b.rand(2.033,2.76),b.rand(2.801,3.411),b.rand(-1.391,-.619)],.044,j%2?red:flax)
      b.box(.234,.044,-2.442,1.928,.73,1.201,cedar,0,ink)
      b.box(.234,.752,-2.44,2.212,.226,1.529,0x353334,0,black)
    })
  }
  issue(b,4.024,.041,2.351,.813)
  for(let i=0;i<7;i++)manuscript(b,1.528,.042+.181*i,2.524,1.83,2.161,.158,.179)
}
function fish(b,x,z,a,k){
  b.local([x,.137,z],k,a,()=>{
    const p=(t,u)=>[t,.01+.088*cos(t*1.6),u]
    for(let j=0;j<6;j++){
      const t=j/6*PI,v=(j+1)/6*PI
      const q=m=>p(.841*cos(m),.25*sin(m)*(1+.49*cos(m)))
      const r=m=>p(.841*cos(m),-.25*sin(m)*(1+.49*cos(m)))
      b.quad(q(t),q(v),r(v),r(t),j===0||j===3?0xe26426:cream,ink)
    }
    for(const s of side){
      b.tri(p(-.741,0),p(-1.19,-.239*s),p(-1.114,0),0xe6633b,ink)
      b.tri(p(.339,s*.156),p(-.012,s*.472),p(-.07,s*.179),paper,ink)
      b.cyl(.543,.098,.115*s,.042,.014,black,7)
    }
  })
}
export function retreat(b){
  // The room is cut open toward the koi pond, across the edge of a
  // veranda. A bridge enters from the left of the composition.
  b.box(0,-1.308,0,17.004,1.313,12.781,0x355853,0,black)
  b.box(0,-.041,0,16.983,.097,12.742,0x5c8a83)
  for(let j=0;j<132;j++){
    const x=b.rand(-8.227,7.572),z=b.rand(.83,6.331)
    b.line([x,.062,z],[x+b.rand(.123,.702),.065,z],b.pick([0x42605c,0xaacfc7,cream]))
  }
  for(let i=0;i<10;i++)fish(b,b.rand(-4.335,6.761),b.rand(2.631,5.856),b.rand(0,TAU),b.rand(.41,.837))
  for(let i=0;i<3;i++)b.ring(1.827,.076,4.482,.462+.189*i,0xddded0,42,.493*i,TAU-.21)
  for(const x of [-6.1,-2,2,6.1])b.box(x,-.066,.777,.367,1.791,.458,cedar,0,black)
  b.box(0,1.451,-2.418,13.617,.437,7.956,cedar,0,ink)
  for(let i=0;i<29;i++)b.box((i-14)*.464,1.896,-2.418,.457,.076,7.931,tint(0xb17c50,b.rand(.82,1.026)),0,0x754835)
  for(let i=-2;i<=2;i++)paperScreen(b,i*2.646,1.979,-6.14,2.646,5.511,0,flax,0x74482c)
  for(const s of side){
    paperScreen(b,s*6.541,1.979,-3.612,4.876,5.435,-s*PI/2,paper,cedar)
    b.box(s*6.555,1.689,.937,.24,5.988,.26,cedar,0,black)
    b.box(s*6.544,7.423,-2.5,.277,.246,7.386,soot,0,ink)
  }
  b.box(0,7.397,-6.086,13.731,.273,.37,soot,0,ink)
  b.box(0,7.401,.927,13.659,.269,.261,cedar,0,black)
  b.sign('雨乾堂',0,7.319,1.147,2.67,.871,{bg:'#37242a',fg:'#ffedbb'})
  for(let i=-2;i<=2;i++)b.box(2.237*i,1.973,-2.907,2.213,.051,5.364,0xdec9a1,0,ink)
  b.box(-2.141,2.03,-3.09,3.088,.279,4.755,cream,0,ink)
  b.box(-2.141,2.304,-2.53,3.206,.353,3.661,0x718180,0,ink)
  b.box(-2.141,2.287,-4.91,1.994,.337,.855,paper,0,ink)
  b.box(-2.141,2.654,-3.84,3.219,.119,.721,linen,0,ink)
  b.cyl(2.654,2.041,-2.113,1.015,.451,cedar,18,.923)
  b.cyl(2.654,2.493,-2.113,1.52,.142,0x643326,40,1.541,ink)
  b.cyl(2.991,2.633,-2.187,.394,.427,ink,14,.451,black)
  b.cyl(2.991,3.065,-2.187,.491,.157,soot,14,.182,black)
  b.rod([2.814,2.821,-2.152],[2.212,3.113,-2.285],.191,ink,.07)
  b.cyl(2.053,2.637,-1.714,.198,.343,cream,14,.23,black)
  for(let i=0;i<13;i++){
    const z=6.125-i*.432,y=1.732+.684*sin(i*PI/12)
    b.box(-6.09,y,z,2.097,.193,.432,red,0,black)
    for(const x of [-7.039,-5.144]){
      if(i%3===0)b.box(x,y-.314,z,.148,1.51,.149,0x65261b,0,ink)
      b.rod([x,y+1.025,z+.221],[x,y+1.025+.168*cos(i*PI/12),z-.226],.091,red)
    }
  }
  tree(b,7.179,0,-2.297,8.242,0x9c3320)
}

