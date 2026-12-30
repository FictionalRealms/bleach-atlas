// First Division cutaways. The numbered flags in the assembly are a way
// of navigating the court. No order of precedence is implied by the arc.
import {standards} from '../data/locations.js'
import {black,cream,PI,TAU,point,sin,cos,tint} from './ink.js'
import {hall,tree,roof} from './forms.js'

export const ink=0x211c20,cedar=0x6e422d,red=0xa62717,flax=0xe7d4b2,gold=0xa47a41,soot=0x32272c,paper=0xfff3d9,side=[-1,1]
const pine=0xb07950
const numbers=['','一','二','三','四','五','六','七','八','九','十','十一','十二','十三']

export function platform(b,w,d,c=0x9d6847){
  b.box(0,-.81,0,w,.721,d,0x322524,0,black)
  b.box(0,-.203,0,w+.073,.08,d+.073,gold,0,black)
  b.box(0,-.123,0,w+.13,.069,d+.13,ink,0,black)
  const n=Math.floor(w*2.2)
  for(let i=0;i<n;i++){
    const x=w*((i+.5)/n-.5)
    b.box(x,-.059,0,w/n-.006,.059,d,tint(c,b.rand(.87,1.055)),0,tint(c,.471))
    for(let j=0;j<6;j++){
      const z=b.rand(-d/2,d/2-.8),xx=x+b.rand(-.191,.191)
      b.line([xx,.003,z],[xx,.003,Math.min(d*.5,z+b.rand(.26,2.31))],tint(c,b.rand(.61,1.35)))
    }
  }
  for(const s of side)for(let j=0;j<7;j++){
    const x=((j+.5)/7-.5)*w
    b.box(x,-.768,s*d*.5,.144,.563,.06,cedar,0,black)
    b.box(x,-.294,s*d*.5,.207,.071,.087,gold,0,ink)
  }
}
export function paperScreen(b,x,y,z,w,h,yaw=0,c=paper,style=0){
  b.local([x,y,z],1,yaw,()=>{
    b.box(0,0,0,w,h,.12,c,0,ink,.92)
    for(const s of side){
      b.box(s*w*.5,-.013,0,.131,h+.168,.229,cedar,0,black)
      b.box(0,s>0?h:0,0,w+.14,.14,.247,soot,0,black)
      b.box(0,s>0?h-.243:.251,.08,w,.041,.054,gold)
    }
    const n=Math.ceil(w/.49)
    for(let i=1;i<n;i++)b.box(w*(i/n-.5),.02,.079,.036,h-.042,.062,0x624d3e)
    for(let j=1;j<7;j++)b.box(0,h*j/7,.078,w,.039,.06,0x5e4939)
    if(style){
      b.box(0,0,.116,w,h*.21,.081,style,0,ink)
      b.box(0,h*.21,.14,w,.095,.132,ink,0,black)
    }
  })
}
export function manuscript(b,x,y,z,w,d,a=0,tall=.043){
  b.local([x,y,z],1,a,()=>{
    b.box(0,0,0,w,tall,d,paper,0,0x755745)
    for(let j=0;j<8;j++){
      const x=(j-3.5)*w*.1
      b.line([x,tall+.006,-.371*d],[x,tall+.006,b.rand(.05,.372)*d],0x473939)
    }
    b.box(-w*.293,tall+.008,d*.358,.12*w,.009,.124*w,red)
  })
}
function candle(b,x,y,z){
  b.cyl(x,y,z,.312,.102,ink,16,.271,black)
  b.cyl(x,y+.097,z,.171,.957,cedar,10,.061,black)
  b.cyl(x,y+1.041,z,.314,.193,gold,16,.43,black)
  b.cyl(x,y+1.236,z,.092,.314,cream,12)
  b.cyl(x,y+1.545,z,.108,.388,0xff912e,7,0)
  b.cyl(x,y+1.542,z,.111,.211,cream,7,.011)
}
function standard(b,s){
  const [x,y,z]=s.xyz,n=s.squad,high=n===1
  const h=high?9.398:7.85,w=s.breadth
  b.local([x,0,z],1,s.angle,()=>{
    const d=-.519
    b.box(0,.01,d,.394,h+.151,.38,0x341e17,0,black)
    for(const a of [.013,.171,1.475,h-.497,h-.13]){
      b.box(0,a,d,.484,.094,.445,gold,0,black)
    }
    b.box(0,h-.183,-.144,.18,.155,.964,cedar,0,black)
    b.rod([-w*.596,h-.289,0],[w*.596,h-.289,0],.059,0x1c1619)
    for(const t of side)b.rod([w*.536*t,h-.289,0],[w*.628*t,h-.289,0],.087,gold)
    const height=h-.34-y
    const c=high?0x991d16:0xf3e9d6
    b.box(0,y,-.068,w,height,.127,c,0,black)
    for(const t of side){
      b.box(w*t*.44,y,.012,.037,height,.036,high?gold:soot)
      b.box(w*t*.36,h-.46,-.027,.155,.202,.104,high?gold:0xdbd1bf,0,ink)
    }
    for(const a of [y+.169,y+.244,h-.655])b.box(0,a,.016,w,.037,.038,high?flax:0x251f1c)
    for(const t of side){
      const k=w*.341*t
      const p=[k,h-.519,.043],q=[k,h-.167,.086],f=[k+.087*t,h-.123,.043]
      b.rod(p,q,.023,high?gold:red);b.rod(q,f,.024,high?gold:red)
      b.line([k,y+.365,.035],[k,y+.923,.035],high?gold:red)
    }
    const word=numbers[n]
    const symY=(h+y)/2+.166
    b.sign(word,0,symY,.026,w*.683,w*.778*word.length,{fg:high?'#fffde9':'#1d1614',bg:'transparent',vertical:true})
    for(const t of side){
      b.tri([0,y+.01,0],[w*.5*t,y+.01,0],[w*.499*t,y-.392,0],c,ink)
      b.line([0,y+.162,.012],[w*.46*t,y-.281,.012],high?flax:ink)
    }
  })
}
export function assembly(b){
  const mahogany=0x694433
  platform(b,18.794,13.447,mahogany)
  // Beams, high windows and a darker wainscot behind the standards.
  for(let i=-3;i<=3;i++)paperScreen(b,i*2.64,.017,-6.51,2.64,7.273,0,0xd7b580,0x46261a)
  for(let j=0;j<3;j++)b.box(0,7.16+j*.167,-6.459,18.82,.151,.458,ink,0,black)
  for(const s of side){
    for(let i=0;i<3;i++)paperScreen(b,s*9.142,.009,-5.23+i*2.68,2.68,7.312,-s*PI/2,flax,mahogany)
    for(let i=0;i<3;i++){
      const z=3.495+1.35*i
      b.box(9.125*s,.012,z,.331,1.104,.299,red,0,black)
      b.box(9.125*s,1.113,z,.422,.138,.417,gold,0,black)
    }
    for(const y of [.362,.887])b.box(9.125*s,y,4.609,.174,.198,4.2,red,0,black)
  }
  // Narrow dark procession lane and a raised rostrum. Empty places mark
  // the two rows in which the captains stand for the assembly.
  b.box(0,.009,2.334,4.12,.021,8.561,0x33252b,0,black)
  for(const s of side){
    for(const x of [1.93,1.986])b.line([s*x,.033,-1.89],[s*x,.033,6.63],gold)
    for(let i=0;i<6;i++){
      const z=-1.621+i*1.364
      b.box(3.638*s,.015,z,1.308,.041,1.063,0xac8663,0,ink)
      for(const t of side)b.line([3.638*s+t*.556,.059,z-.518],[3.638*s+t*.556,.059,z+.518],soot)
    }
  }
  for(let j=0;j<4;j++){
    b.box(0,.241*j,-3.241-.195*j,5.94-.31*j,.241,4.477-.393*j,0x6b311e,0,black)
    b.box(0,.241*j+.172,-3.241-.195*j,6.024-.31*j,.085,4.53-.393*j,gold,0,ink)
  }
  b.box(0,.985,-3.689,4.756,.162,3.03,soot,0,black)
  b.box(0,1.134,-3.428,1.48,.115,1.27,0x4c3051,0,ink)
  for(const s of side)candle(b,1.967*s,1.147,-2.687)
  b.rod([.772,1.132,-3.08],[.984,3.649,-3.418],.076,0x774628,.11)
  b.rod([.984,3.649,-3.418],[1.153,3.92,-3.334],.171,0x69402c,.142)
  for(const s of standards)standard(b,s)
}


export function writingDesk(b,x,z,a=0,c=0x744534,w=4.93,y=0){
  b.local([x,y,z],1,a,()=>{
    for(const s of side){
      b.box(w*.413*s,.011,0,.184,1.163,1.872,ink,0,black)
      b.box(w*.413*s,.074,0,.307,.187,2.086,c,0,black)
      b.box(w*.413*s,1.024,0,.299,.166,2.091,gold,0,black)
    }
    b.box(0,.761,.324,w*.839,.347,.149,c,0,ink)
    b.box(0,1.122,0,w,.172,2.189,c,0,black)
    b.box(0,1.244,0,w+.092,.054,2.239,ink,0,black)
    manuscript(b,-.11,1.303,.021,1.382,1.64,-.11)
    // Inkstone and bamboo brush.
    b.box(w*.313,1.306,.19,.671,.088,.982,0x3a3639,0,black)
    b.cyl(w*.313,1.395,.462,.237,.013,black,26)
    b.rod([w*.293,1.42,.355],[w*.414,1.46,-.787],.034,pine)
    b.rod([w*.293,1.42,.355],[w*.271,1.391,.57],.042,black,0)
    b.cyl(-w*.327,1.299,-.433,.219,.343,0x677660,16,.243,ink)
    b.cyl(-w*.327,1.652,-.433,.204,.013,0x65542d,16)
  })
}
function balcony(b){
  for(let i=-8;i<=8;i++){
    b.box(.938*i,-.23,-5.171,.129,1.869,.149,red,0,ink)
    b.box(.938*i,1.591,-5.171,.182,.149,.186,gold,0,ink)
  }
  for(let j=0;j<3;j++)b.box(0,.438+j*.48,-5.208,15.074,.136,.131,red,0,ink)
  b.box(0,1.554,-5.208,15.12,.089,.225,soot,0,black)
}
export function office(b){
  // Three-dimensional distant roofs. The office looks down on the court.
  b.local([0,0,.676],1,0,()=>platform(b,15.854,11.858,pine))
  b.box(0,-1.128,-7.428,15.328,.313,4.72,soot,0,black)
  for(let j=-5;j<=5;j++){
    const x=1.334*j
    for(let k=0;k<3;k++){
      const z=-6.133-1.398*k,x1=x+(k%2?.43:-.19)
      const h=(k*.72+b.rand(.22,1.12))
      b.box(x1,-.862,z,1.125,h,1.05,paper,0,ink)
      roof(b,x1,h-.874,z,1.314,1.237,.55,0x37333a)
    }
  }
  b.cyl(-.881,.551,-8.618,.662,2.94,cream,32,.488,black)
  b.cyl(-.881,3.465,-8.618,.682,.884,cream,32,.682,black)
  for(let k=0;k<3;k++)b.cyl(-.881,3.557+k*.411,-8.618,.746,.051,soot,32)
  b.cyl(-.881,4.362,-8.618,.74,.371,paper,32,.371,ink)
  b.cyl(-.881,4.729,-8.618,.092,.537,black,12,.014)
  balcony(b)
  for(const s of side){
    for(let k=0;k<2;k++){
      paperScreen(b,s*(4.934+k*2),0,-4.127+k*.077,2.014,7.564,0,k?0x9e724e:flax,0x4e3036)
    }
    b.box(7.791*s,-.052,.348,.186,.269,9.68,ink,0,black)
    b.box(3.899*s,-.021,-4.035,.216,7.52,.219,ink,0,black)
    b.box(7.752*s,0,-4.03,.262,8.014,.419,cedar,0,black)
    for(let j=0;j<3;j++)b.box(7.752*s,.08+.251*j,-4.03,.329,.102,.482,gold,0,ink)
  }
  b.box(0,7.512,-4.131,16.131,.559,.511,0x38242b,0,black)
  for(let j=0;j<38;j++)b.box((j-18.5)*.416,7.63,-3.861,.203,.261,.144,cedar,0,black)
  for(const s of side)for(let j=0;j<2;j++){
    b.box((j+.5)*2.419*s,.009,.904,2.406,.078,6.656,0xdacba5,0,soot)
    for(let i=0;i<38;i++){
      const z=-2.269+i*.171
      b.line([j*s*2.419,.089,z],[(j+1)*s*2.419,.089,z],0xb69778)
    }
  }
  // A lacquered screen, an old sword stand and Kyoraku’s straw hat.
  paperScreen(b,7.668,0,-1.033,5.726,7.496,-PI/2,0xb9855a,soot)
  b.box(6.295,.01,-1.909,1.147,.256,2.96,0x512736,0,black)
  for(const t of side)b.box(6.324,.226,-1.918+.882*t,.351,1.16,.12,ink,0,black)
  b.rod([6.184,1.312,-3.914],[6.184,1.39,.173],.128,0x8b1b11)
  b.rod([6.184,1.392,.148],[6.184,1.455,1.445],.089,ink)
  b.box(6.2,1.104,.183,.519,.542,.048,gold,0,black)
  b.box(0,.088,-1.229,2.215,.281,1.721,0x4b3046,0,ink)
  writingDesk(b,0,1.115,0,0x692b23,6.497,.074)
  b.cyl(-2.192,1.382,1.626,1.517,.071,0x65422d,46,1.49,black)
  b.cyl(-2.192,1.461,1.626,1.527,.549,0xd5ac65,52,.388,0x43251a)
  b.cyl(-2.192,2.012,1.626,.413,.054,cedar,28,.374,black)
  for(let j=0;j<52;j++)b.line(point(j*TAU/52,1.498,1.48,-2.192,1.626),point(j*TAU/52,.392,2.019,-2.192,1.626),0x6f472c)
  b.box(-5.826,.103,-1.447,1.916,.679,2.732,cedar,0,ink)
  for(let j=0;j<5;j++)manuscript(b,-5.762,.778+.146*j,-1.444,1.57,1.74,b.rand(-.143,.15),.14)
  candle(b,5.85,.021,3.619)
}
export function deputies(b){
  // A different geometry from the formal hall. Thirteen places around
  // a circular low table, a message awaiting delivery, sliding doors ajar.
  platform(b,16.132,13.545,0xbb906a)
  for(const s of side){
    for(let i=0;i<2;i++)paperScreen(b,s*(3.427+3.006*i),0,-6.322-.211*i,3.009,6.076,0,0xeee2c5,0x3c3439)
    b.box(s*2.141,2.705,-6.165,.112,.613,.158,ink,0,black)
  }
  b.box(0,6.018,-6.39,16.01,.316,.853,0x45332d,0,ink)
  for(let i=-1;i<2;i++)paperScreen(b,-7.857,0,-2.574+2.418*i,2.424,6.213,PI/2,flax,0x4d3731)
  b.band(0,.012,.118,6.085,5.993,0xcebd9d,72)
  b.band(0,.017,.118,6.126,.123,0x34403c,72)
  for(let j=0;j<13;j++){
    const a=TAU*j/13
    b.local([0,.031,.118],1,a,()=>{
      b.box(0,0,-4.835,1.685,.273,1.543,0x394b4d,0,ink)
      b.box(0,.27,-4.835,1.554,.03,1.407,0x53605b,0,ink)
      b.box(0,0,-2.832,.182,1.079,.393,cedar,0,ink)
      if(j!==5&&j!==10)manuscript(b,0,1.187,-2.687,.772,1.056,b.rand(-.245,.126))
    })
  }
  b.cyl(0,1.043,.118,3.617,.164,0x693122,72,3.677,ink)
  b.band(0,1.208,.118,3.614,.083,pine)
  b.cyl(0,1.197,.118,1.603,.1,ink,42,1.611,black)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.481
    b.rod([x,1.494,-.372],[x,1.494,.617],.166,flax)
    b.rod([x,1.494,-.041],[x,1.494,.147],.183,red)
  }
  // A screen for each incoming dispatch.
  for(let i=0;i<6;i++)manuscript(b,6.484,.062+i*.091,3.746,1.584,1.083,b.rand(-.47,.2),.089)
  b.sign('副隊長',-3.629,5.382,-6.151,2.683,.744,{bg:'#282125',fg:'#fef2cd'})
}


export function prisonGate(b){
  // An exposed foundation and stair. Follow the round control through
  // the barred door for an independent section through all eight levels.
  const granite=0x7d7470
  b.box(0,-5.782,-2.495,16.363,9.134,6.841,0x2a2226,0,black)
  for(let i=-8;i<9;i++){
    const d=b.rand(.72,1.953)
    b.cyl(i*.915,-5.728,-1.14,.755,-d,ink,5,b.rand(.112,.651))
    for(let j=0;j<8;j++){
      const x=i*.925+(j%2?.418:0),z=1.022
      if(Math.abs(x)<2.642&&j<6)continue
      b.box(x,-5.457+j*1.11,z,.921,1.101,b.rand(.763,1.057),tint(granite,b.rand(.71,1.01)),0,ink)
    }
  }
  b.box(0,3.382,-2.15,16.763,.482,8.447,flax,0,black)
  b.box(0,3.222,-2.15,16.963,.163,8.61,soot,0,black)
  hall(b,0,3.868,-2.033,7.963,4.25,3.654,1,0x30282c,0,true)
  for(const s of side){
    b.box(s*6.644,3.865,-2.494,3.735,1.853,.353,paper,0,ink)
    roof(b,s*6.59,5.66,-2.516,4.01,.903,.325,ink)
    tree(b,s*6.691,3.88,-4.171,s>0?3.812:4.2,0x363538)
    b.cyl(s*3.883,3.869,.573,.064,4.531,ink,9)
    b.box(s*3.883,4.782,.622,1.262,3.508,.072,0x4b3757,0,black)
    b.sign('一番隊',s*3.883,6.558,.668,.871,2.813,{bg:'transparent',fg:'#fff9df',vertical:true})
  }
  b.box(0,-5.772,1.118,5.642,6.19,.241,0x0e0c13,0,black)
  for(let j=-8;j<=8;j++)b.box(j*.281,-5.04,1.525,.098,4.858,.122,0x5a5155,0,black)
  for(const y of [.016,-.49,-3.704,-4.773])b.box(0,y,1.593,5.696,.189,.286,soot,0,black)
  for(const s of side){
    b.box(2.68*s,-5.542,1.599,.41,5.814,.461,0x4c3734,0,black)
    for(let i=0;i<12;i++){
      const z=6.764-i*.491,y=-5.473+i*.127
      b.box(s*2.692,-5.953,z,.26,y+6.21,.491,granite,0,ink)
      if(s>0)b.box(0,-5.953,z,5.266,y+5.921,.49,tint(granite,1.16),0,ink)
      if(i%3===0)b.box(s*2.692,y+.241,z,.173,1.022,.151,ink,0,black)
    }
    b.rod([s*2.692,-4.283,7.011],[s*2.692,-2.883,1.588],.077,red)
    b.box(s*3.983,-2.289,1.836,.784,.253,.745,black)
    b.box(s*3.983,-2.036,1.874,.528,1.268,.559,0xff793a,0,black)
    for(let j=0;j<8;j++)b.box(s*3.983,-1.964+j*.146,1.874,.564,.045,.58,soot)
    b.box(s*3.983,-.761,1.873,.719,.139,.727,black)
  }
  b.box(0,.184,1.821,6.382,.463,.817,0x211c25,0,black)
  b.sign('地下大監獄',0,.487,2.312,4.025,.862,{fg:'#f9e6bd',bg:'#281e22'})
}

