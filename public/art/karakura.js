// Street-scale façades for the town's two most important thresholds.
import {TAU,PI,cos,sin,point,tint,black,cream,vermilion} from './ink.js'
import {tree,roof} from './forms.js'
const glass=0x353d42,stone=0xd7d4c9,umber=0x493933
function pane(b,x,y,z,w,h,n=3,wood=false){
  b.box(x,y,z,w,h,.03,wood?umber:0x1f2126,0,black)
  for(let i=0;i<n;i++){
    const u=x+(i-(n-1)/2)*w/n
    b.box(u,y+.014,z+.021,w/n-.018,h-.025,.014,i%2?0x66757a:glass)
    if(b.detail){
      const a=u-w/n*.5+.013
      b.line([a,y+h*.96,z+.03],[a+w/n*.61,y+h*.73,z+.03],0x91979b)
      b.line([a,y+h*.89,z+.03],[a+w/n*.37,y+h*.75,z+.03],0x96959b)
    }
  }
  b.box(x,y+.034,z+.04,w,.011,.008,stone)
  b.box(x,y+h*.81,z+.04,w,.012,.008,wood?umber:0x232329)
}
function pot(b,x,y,z,h){
  b.cyl(x,y,z,h*.22,h*.31,0x873722,8,h*.28,black)
  b.cyl(x,y+h*.25,z,h*.3,h*.044,0xd09365,8)
  for(let k=0;k<12;k++){
    const a=k*TAU/12,c=b.pick([0x2b3124,0x344535,0x272b23,0x645c33])
    b.rod([x,y+h*.33,z],point(a,.39*h,y+b.rand(.6,1.22)*h,x,z),.044,c,0,4)
  }
}
function bike(b,x,z){
  for(const s of [-1,1]){
    let p
    for(let j=0;j<=21;j++){
      const t=j*TAU/21,o=[x+.174*s+cos(t)*.107,.165+sin(t)*.107,z]
      if(p)b.rod(p,o,.011,black,.011,3)
      if(j%2)b.line([x+.174*s,.165,z],o,0x9a9484)
      p=o
    }
  }
  const a=[x-.174,.165,z],d=[x+.174,.165,z],seat=[x-.092,.38,z],pedal=[x-.04,.149,z],u=[x+.123,.33,z]
  for(const [p,q] of [[a,seat],[pedal,seat],[a,pedal],[pedal,u],[d,u],[u,seat],[u,[x+.087,.432,z]]])b.rod(p,q,.01,black)
  b.box(x-.091,.39,z,.102,.027,.046,black)
  b.box(x+.076,.43,z,.036,.017,.154,black)
}
function curb(b,x,z,w=3.06){
  b.box(x,.01,z+.58,w,.045,1.78,0xcac8bf,0,0x564e4c)
  b.box(x,.012,z+1.85,w+.19,.025,.79,0x676564)
  for(let i=0;i<15;i++)b.box(x+(i-7)*w/15,.01,z+1.47,w/15-.006,.072,.094,stone,0,0x555353)
  b.box(x,.039,z+1.62,w,.005,.041,cream)
  if(b.detail)for(let j=0;j<4;j++)b.box(x+(j-1.5)*.63,.04,z+2.05,.37,.005,.041,cream)
}
function aircon(b,x,y,z){
  b.box(x,y,z,.305,.205,.125,0xe1e0d9,0,black)
  for(let i=0;i<10;i++)b.line([x-.128,y+.031+i*.016,z+.065],[x+.074,y+.031+i*.016,z+.065],0x404345)
  b.box(x+.114,y+.081,z+.064,.04,.049,.012,0x5b5c59)
}
export function clinic(b,x,z){
  curb(b,x,z)
  b.box(x,0,z,2.18,.11,1.5,0x918f88,0,black)
  b.box(x,.11,z,2.09,.72,1.47,cream,0,black,.79)
  b.box(x,.83,z-.15,2.09,.57,1.17,0xf8f1df,0,black,.7)
  // Glazed front doors set back under the sign.
  pane(b,x-.56,.35,z+.74,.74,.365,3)
  pane(b,x+.4,.12,z+.74,.67,.602,2)
  b.box(x+.4,.12,z+.787,.017,.58,.028,cream)
  b.box(x+.397,.36,z+.79,.62,.041,.006,0xc35942)
  b.box(x,.797,z+.72,2.27,.11,.71,0xc1b9ad,0,black)
  b.box(x,.826,z+1.08,2.3,.065,.022,0xc33122)
  b.box(x+.19,.923,z+.928,1.67,.225,.057,cream,0,black)
  b.sign('クロサキ医院',x+.344,1.034,z+.963,1.24,.19)
  const red=0xd52518
  b.box(x-.49,.993,z+.965,.15,.053,.02,red)
  b.box(x-.49,.947,z+.965,.048,.15,.02,red)
  b.box(x-.873,.065,z+1.13,.058,1.39,.06,0x171819)
  b.box(x-.873,1.19,z+1.13,.311,.32,.1,cream,0,black)
  b.box(x-.873,1.31,z+1.201,.242,.079,.02,red)
  b.box(x-.873,1.23,z+1.201,.082,.243,.02,red)
  for(let j=0;j<3;j++)pane(b,x+.61*(j-1),.968,z+.45,.486,.322,2)
  b.box(x,.855,z+.604,2.22,.038,.26,glass,0,black)
  b.box(x,1.096,z+.71,2.14,.021,.019,black)
  for(let j=0;j<26;j++)b.box(x-1.059+j*.084,.897,z+.71,.007,.205,.008,black)
  roof(b,x,1.38,z-.123,2.41,1.53,.382,0x292c30)
  b.box(x,1.397,z+.614,2.42,.044,.039,0x191b1f)
  b.box(x-.381,1.592,z-.01,.029,.78,.024,black)
  b.box(x-.38,2.25,z-.01,.316,.018,.023,black)
  for(let i=0;i<5;i++)b.box(x-.5+i*.06,2.23,z-.01,.009,.069,.138,black)
  for(const s of [-1,1]){
    b.box(x+s*1.03,.05,z+.73,.046,1.35,.048,0x363637)
    for(let j=0;j<3;j++){
      b.box(x+s*1.049,1.016,z-.58+j*.38,.018,.26,.19,glass,0,black)
      b.box(x+s*1.049,.394,z-.58+j*.38,.018,.28,.21,glass,0,black)
    }
  }
  b.box(x+.4,.056,z+.87,.93,.052,.39,cream,0,0x686560)
  b.box(x+.4,.056,z+1.15,.9,.025,.21,stone,0,0x676563)
  b.box(x-.15,.06,z+.98,.052,.81,.054,0x24272a)
  if(b.detail){
    aircon(b,x+.889,.072,z+.88)
    for(const [u,v] of [[-.72,1.12],[-1.12,1.0],[.983,1.14],[-.28,1.02]])pot(b,x+u,.062,z+v,.22)
    bike(b,x-.563,z+1.285)
  }
  tree(b,x+1.32,.062,z+.29,1.43,0x465240)
}
function crate(b,x,z){
  b.box(x,.081,z,.252,.112,.164,0x865533,0,black)
  for(let j=0;j<4;j++)for(let q=0;q<2;q++)b.cyl(x-.099+j*.064,.178,z-.037+q*.072,.031,.044,b.pick([0xdc622c,0xa24122,0x859753,0xe6b658]),6,.014)
}
function delivery(b,x,z){
  b.box(x,.115,z,.69,.28,.371,0xdee0dc,0,black)
  b.box(x-.06,.365,z,.562,.194,.36,cream,0,black)
  b.box(x+.29,.29,z,.19,.19,.362,0x3f4747)
  b.box(x,.46,z,.703,.102,.391,cream,0,black)
  for(const s of [-1,1]){
    b.box(x,.18,z+s*.19,.67,.041,.011,0x305944)
    for(const u of [-.223,.202]){
      b.box(x+u,.34,z+s*.19,.16,.127,.012,glass,0,black)
      const v=z+s*.198
      b.rod([x+u,.128,v-s*.078],[x+u,.128,v+s*.043],.085,black,.084,19)
      for(const [w,r,c] of [[.043,.085,black],[.05,.051,0x858782],[.057,.021,black]]){
        b.rod([x+u,.128,v+s*w],[x+u,.128,v+s*(w+.006)],r,c,0,19)
      }
      b.box(x+u,.304,v,.051,.014,.012,0x58595d)
    }
    b.box(x+.342,.164,z+s*.137,.024,.074,.089,0xe8ce99)
  }
}
export function shop(b,x,z){
  curb(b,x,z,3.21)
  b.box(x,0,z,2.51,.124,1.61,0x68635f,0,black)
  b.box(x,.12,z-.05,2.24,.87,1.41,0xb59167,0,black,.76)
  b.box(x,.133,z+.658,1.889,.66,.041,0x221e1c,0,black)
  for(let j=0;j<4;j++){
    const u=x-.713+j*.476
    if(j!==2)pane(b,u,.21,z+.69,.432,.446,3,true)
    if(j!==2)b.box(u,.127,z+.71,.438,.158,.022,umber)
  }
  for(let i=-5;i<=5;i++)b.box(x+.217*i,.116,z+.71,.037,.715,.05,umber)
  for(let j=0;j<9;j++){
    const u=x+(j-4)*.249,v=z+.73
    const c=j%2?0x294534:0xefe7cc
    b.quad([u-.123,.92,v],[u+.123,.92,v],[u+.123,.736,v+.28],[u-.123,.736,v+.28],c)
    b.box(u,.607+(j%3)*.009,v+.28,.247,.13,.024,c)
    b.line([u-.122,.605,v+.3],[u+.121,.605,v+.3],0x34241f)
  }
  for(const s of [-1,1])b.box(x+s*1.075,.079,z+.923,.053,.93,.056,umber)
  b.box(x,.95,z,2.51,.124,1.78,umber,0,black)
  roof(b,x,1.03,z,2.85,2.05,.54,0x2b2929)
  b.box(x,1.066,z+.922,2.78,.065,.11,black)
  for(let j=-15;j<=15;j++)b.box(x+j*.088,.966,z+.81,.03,.093,.302,umber)
  b.box(x,1.09,z+.829,1.188,.364,.073,0x5f3e27,0,black)
  b.sign('浦原商店',x,1.272,z+.873,1.09,.284,{bg:'#e5cf9d',fg:'#1b1916'})
  b.box(x-1.164,.164,z+.84,.11,1.36,.094,umber)
  b.box(x-1.167,.592,z+1.033,.25,.84,.058,0xf3e4bd,0,black)
  b.sign('浦原商店',x-1.167,1.013,z+1.069,.227,.76,{vertical:true,bg:'#f0e2bf',fg:'#201a19'})
  b.box(x+.864,.071,z+1.071,.334,.604,.28,0xab2e20,0,black)
  b.box(x+.864,.342,z+1.224,.29,.264,.021,0xeadcb9)
  b.box(x+.864,.154,z+1.22,.19,.049,.027,black)
  if(b.detail){
    for(let j=0;j<4;j++)for(let q=0;q<3;q++)b.box(x+.758+j*.069,.371+q*.076,z+1.244,.041,.056,.016,b.pick([0x222e26,0x50747a,0x882922,0xe9582c]))
    for(let j=0;j<3;j++)crate(b,x-.82+.285*j,z+.995)
    pot(b,x+.616,.04,z+1.19,.29)
    delivery(b,x+1.55,z+1.64)
    bike(b,x-.67,z+1.275)
  }
  tree(b,x-1.473,.031,z+.15,1.48,0x43452e)
  tree(b,x+1.33,.042,z-.65,1.38,0x575438)
}

// Everyday Karakura. Fewer façade lines on the atlas, shop names and
// schoolyard fittings at street scale.
export function residence(b,x,z,type){
  const warm=type==='arisawa'||type==='asano',wall=warm?0xe5d1ae:cream
  b.box(x,0,z,1.15,.08,1.06,0x888887,0,black)
  b.box(x,.08,z,1.114,.79,.87,wall,0,black)
  b.box(x,.437,z,1.14,.034,.882,umber)
  if(type==='ishida'){
    b.box(x,.861,z,1.249,.063,.995,0xd2d5d3,0,black)
    b.box(x-.21,.92,z-.138,.489,.204,.44,cream,0,black)
    b.box(x-.21,1.124,z-.138,.517,.039,.473,0x455561,0,black)
    for(let j=-2;j<=2;j++)b.box(x-.21+j*.078,.96,z+.092,.053,.121,.016,glass)
    b.box(x+.528,.068,z+.353,.23,.924,.316,0x8ca3b2,0,black)
    for(let j=0;j<7;j++)b.box(x+.531,.13+j*.101,z+.51,.242,.019,.022,cream)
  }else if(type==='kojima'){
    b.box(x,.813,z,1.128,.332,.871,0xececdf,0,black)
    b.box(x,1.142,z,1.277,.041,.991,0x373e46,0,black)
    pane(b,x,.892,z+.436,.836,.19,5)
    b.box(x-.487,.052,z+.441,.131,1.092,.119,0xdad8ce,0,black)
  }else if(type==='asano'){
    roof(b,x-.221,.854,z,.891,1.067,.31,0x4a453b)
    b.box(x+.279,.853,z,.513,.346,.884,0xd6b18b,0,black)
    pane(b,x+.321,.908,z+.448,.361,.224,3)
    roof(b,x+.306,1.187,z,.778,1.092,.245,0x554536)
  }else roof(b,x,.843,z,1.32,1.109,.255,type==='inoue-home'?0x714031:0x36383c)
  pane(b,x-.24,.16,z+.434,.419,.23,3,true)
  pane(b,x-.23,.529,z+.434,.43,.21,3,true)
  pane(b,x+.31,.529,z+.434,.32,.21,2,true)
  b.box(x+.24,.09,z+.45,.238,.34,.051,umber,0,black)
  b.box(x+.19,.22,z+.48,.027,.08,.023,cream)
  b.box(x,.416,z+.499,1.2,.034,.184,0x34373c)
  if(b.detail){
    pot(b,x-.422,.067,z+.55,.206)
    if(warm)tree(b,x+.55,.079,z+.366,.74,0x4b593c)
  }
}
export function store(b,x,z,id){
  const [title,w,col,back]={
    hirohyaku:['スーパーヒロヒャク',1.85,0xab372b,'#ae3120'],
    sewing:['ヒマワリソーイング',1.094,0xe29b29,'#bd7627'],
    'shop-street':['空座商店街',1.77,0x37414e,'#303746']
  }[id]
  b.box(x,0,z,w,.86,.795,cream,0,black)
  pane(b,x,.085,z+.394,w*.88,.39,6)
  b.box(x,.807,z,w+.083,.078,.886,0xded9c9,0,black)
  b.box(x,.59,z+.391,w+.031,.193,.091,col,0,black)
  b.sign(title,x,.683,z+.441,w*.937,.151,{fg:'#fff8ef',bg:back})
  for(let j=0;j<9;j++)b.box(x+w*(j-4)/9,.532,z+.466,w/9,.066,.263,j%2?cream:col)
  if(id==='sewing'){
    b.box(x-.39,.862,z-.145,.16,.169,.173,0x9e8658)
    b.cyl(x,.86,z-.012,.165,.197,0xc0b39b,12,.164,black)
    b.cyl(x,1.054,z-.012,.179,.034,stone,12,.179,black)
  }
}
export function schoolyard(b,x,z){
  b.box(x,.019,z+1.204,2.68,.021,1.023,0xd1c09d)
  b.box(x,1.557,z+.704,.281,.28,.024,cream,0,black)
  const hand=(a,t,r)=>[x+r*cos(a),1.696+r*sin(a),z+.731+t]
  for(let i=0;i<12;i++)b.line(hand(i*PI/6,0,.125),hand(i*PI/6,0,.108),black)
  b.line(hand(0,0,0),hand(PI*.56,0,.08),black)
  b.line(hand(0,0,0),hand(PI*.085,0,.099),black)
  b.box(x,.012,z+.699,.449,.568,.148,glass,0,black)
  pane(b,x,.016,z+.78,.402,.54,3)
  b.box(x,.591,z+.695,.77,.066,.369,stone,0,black)
  b.sign('空座高校',x,.798,z+.674,.477,.213)
  for(const s of [-1,1]){
    b.box(x+s*.96,.037,z+1.21,.027,.319,.472,cream,0,black)
    b.box(x+s*.96,.053,z+1.21,.039,.277,.42,0xb3a890)
    for(const v of [-1,1])b.line([x+s*.996,.045,z+1.211+v*.477],[x-s*.996,.045,z+1.211+v*.477],cream)
    b.line([x+s*.996,.045,z+.733],[x+s*.996,.045,z+1.688],cream)
  }
  b.ring(x,.045,z+1.207,.238,cream,20)
  b.line([x,.045,z+.741],[x,.045,z+1.689],cream)
}
export function station(b){
  const x=4.43
  b.box(x,0,-.49,2.68,.436,.502,0xabaa9d,0,black)
  for(const j of [-1,0,1]){
    b.box(x+j*1.11,.413,-.56,.06,.618,.061,0x292c2b)
    b.box(x+j*1.11,.92,-.43,.05,.053,.55,black)
  }
  b.box(x,.962,-.496,2.83,.061,.739,cream,0,black)
  b.box(x,.693,-.194,.963,.225,.047,cream,0,black)
  b.sign('空座本町駅',x,.806,-.164,.816,.194)
  for(let k=0;k<6;k++)b.box(x-1.33-k*.132,.017,-.54,.15,.388-k*.063,.48,stone,0,black)
  for(let k=0;k<20;k++)b.box(x-1.25+k*.13,.435,-.313,.104,.012,.051,0xe6ab44)
}
export function waterway(b,end){
  const z=-7.5
  const line=t=>z+.112*Math.sin(t*1.83)
  for(let x=-6.46;x<end;x+=.27){
    const a=line(x),n=line(x+.27)
    b.quad([x,.032,a-.314],[x+.27,.032,n-.314],[x+.27,.032,n+.314],[x,.032,a+.314],0x98adb0)
    for(const s of [-1,1]){
      b.quad([x,.032,a+s*.296],[x+.27,.032,n+s*.296],[x+.27,.127,n+s*.344],[x,.127,a+s*.344],s===1?0x615e58:0xe1d7c6,0x282828)
    }
    b.line([x,.051,a+.03],[x+.149,.051,a+.026],cream)
  }
  b.box(-2.89,.146,z,.66,.137,1.31,0xc9bfae,0,black)
  for(const s of [-1,1]){
    b.line([-2.89+.306*s,.493,z-.62],[-2.89+.306*s,.493,z+.62],black)
    for(let j=-3;j<=3;j++)b.box(-2.89+.306*s,.255,z+j*.2,.033,.242,.031,black)
  }
}
export function park(b,id,x,z){
  const R=b.rand
  b.cyl(x,.012,z,.82,.041,0x99a087,16)
  for(let j=0;j<5;j++){
    const [u,,v]=point(j*.97-2.32,.641,.049,x,z)
    tree(b,u,.046,v,R(.467,.867),b.pick([0x354032,0x565439,0x645c37]))
  }
  if(id==='yumisawa'){
    for(const s of [-1,1])for(const v of [-1,1])b.rod([x+s*.386,.036,z+v*.187],[x+s*.386,.522,z],.024,vermilion)
    b.rod([x-.418,.506,z],[x+.418,.506,z],.033,black)
    for(const s of [-1,1])b.line([x+s*.11,.181,z],[x+s*.11,.529,z],black)
    b.box(x,.143,z,.249,.058,.207,vermilion)
  }else{
    b.cyl(x,.046,z,.29,.099,stone,20,.307,black)
    b.cyl(x,.145,z,.253,.012,0x799d9f,20)
    b.cyl(x,.147,z,.036,.303,stone,8)
    b.cyl(x,.414,z,.055,.052,stone,12,.165,black)
    b.cyl(x,.469,z,.121,.01,0x799d9f,14)
  }
}
// Larger street studies use the same scale drawings as the map.
export {bike,pot,aircon,pane,crate,delivery}
