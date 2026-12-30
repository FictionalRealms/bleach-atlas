import {TAU,PI,point,sin,cos,tint,mix,black,cream,vermilion} from './ink.js'
import {roof,tree,dots,earth} from './forms.js'
const wood=0x6c3922,dark=0x26191a,oak=0xab6b3c,brass=0xd8ac62,brandy=0x9b5128,leather=0x721f26,light=0xffdc7a
function boards(b){
  const R=b.rand
  b.box(0,-.443,0,15.669,.39,10.961,0x241b20,0,black)
  for(let i=0;i<22;i++){
    const z=i*.494-5.19
    for(let j=-2;j<=2;j++){
      const x=j*3.111
      b.box(x,-.111,z,3.1,.116,.492,tint(wood,R(.82,1.34)),0,dark)
      b.line([x-1.477,.021,z-.156],[x+1.276,.021,z-.096],0x6f4134)
      b.line([x-.784,.019,z+.175],[x+1.381,.018,z+.141],0x4b2b21)
    }
  }
}
function bottle(b,x,y,z,c,s){
  b.local([x,y,z],s,0,()=>{
    b.cyl(0,0,0,.141,.442,c,9,.141,black)
    b.cyl(0,.442,0,.141,.093,c,9,.055)
    b.cyl(0,.535,0,.055,.169,c,7)
    b.cyl(0,.702,0,.061,.054,brass,7)
    b.cyl(0,.135,0,.145,.214,0xe5d8b8,9)
    b.cyl(0,.223,0,.15,.034,leather,9)
    b.line([-.061,.04,.13],[-.061,.421,.13],cream)
  })
}
function upholstered(b,x,z,a,sofa){
  const w=sofa?3.64:1.69,c=sofa?leather:0x432b28
  b.local([x,.041,z],1,a,()=>{
    for(const s of [-1,1])for(const t of [-1,1])b.box(s*(w*.5-.14),0,.71*t,.144,.413,.156,black)
    b.box(0,.342,0,w,.404,1.776,tint(c,.74),0,black)
    b.box(0,.524,-.728,w,1.283,.423,c,0,black)
    for(let i=0;i<(sofa?6:3);i++){
      const x=(i-(sofa?2.5:1))*(sofa?.541:.43)
      b.box(x,.797,-.508,sofa?.534:.429,.905,.261,c,0,0x351e19)
      for(let j=0;j<3;j++)b.box(x,.958+j*.271,-.368,.033,.041,.018,brass)
    }
    for(const s of [-1,1]){
      b.box(s*w*.213,.679,.173,w*.4,.231,1.294,tint(c,1.205),0,black)
      b.box(s*(w*.5-.123),.621,.039,.331,.69,1.736,c,0,black)
      b.rod([s*(w*.5-.123),1.31,-.742],[s*(w*.5-.123),1.31,.898],.19,c,.211,8)
      b.line([s*(w*.5-.123),1.487,-.742],[s*(w*.5-.123),1.507,.898],0x925649)
    }
  })
}
export function xcution(b){
  const R=b.rand
  boards(b)
  b.box(0,0,-5.388,15.61,6.787,.314,0x49322d,0,black)
  b.box(7.674,0,-.09,.287,6.72,10.876,0x40292b,0,black)
  for(let i=0;i<17;i++){
    const x=-7.653+i*.934
    b.box(x,.082,-5.213,.096,6.472,.087,oak,0,black)
  }
  for(const y of [.114,.627,1.731,6.343,6.637]){
    b.box(0,y,-5.114,15.789,.122,.303,wood,0,black)
    b.box(7.329,y,.017,.341,.154,10.784,wood,0,black)
  }
  for(let j=0;j<11;j++){
    const z=-4.933+j*1.003
    b.box(7.43,1.851,z,.14,4.441,.078,brass,0,black)
    if(j%2){
      b.box(7.388,2.887,z,.111,2.736,.708,0x9e7442,0,black)
      b.box(7.263,3.054,z,.135,2.393,.598,0x1a1621,0,black)
    }
  }
  b.box(.579,0,-4.991,10.673,5.959,.591,dark,0,black)
  b.box(.58,1.69,-4.672,10.51,3.037,.212,0x594437,0,black)
  for(let i=0;i<3;i++){
    const h=1.867+i*.99
    b.box(.611,h,-4.362,10.719,.139,.648,oak,0,black)
    b.box(.611,h+.154,-4.125,10.61,.046,.11,light)
    for(let k=0;k<26;k++){
      if(R()<.158)continue
      bottle(b,k*.39-4.37,h+.146,-4.411,b.pick([brandy,0x46542c,0x765235,0x2c313b,0x54171d]),R(.721,1.056))
    }
  }
  for(let j=0;j<5;j++)b.box(-4.884+j*2.728,0,-4.164,.176,5.944,.312,wood,0,black)
  b.box(.51,4.872,-4.491,5.39,.907,.646,black,0,brass)
  b.sign('XCUTION',.51,5.318,-4.151,4.686,.659,{bg:'#171516',fg:'#eac186'})
  b.box(.282,.039,-2.369,10.361,1.632,1.514,dark,0,black)
  for(let i=0;i<7;i++){
    const x=i*1.454-4.083
    b.box(x,.311,-1.583,1.34,1.118,.068,wood,0,black)
    b.box(x,.426,-1.541,1.094,.897,.051,0x431b16,0,black)
  }
  b.box(.277,1.647,-2.364,10.876,.185,1.767,oak,0,black)
  b.box(.271,1.832,-2.364,10.923,.061,1.81,brass,0,black)
  b.rod([-4.971,.305,-1.416],[5.543,.305,-1.416],.041,brass)
  for(let i=0;i<6;i++){
    const x=-4.041+i*1.659
    b.cyl(x,.053,-.881,.376,.12,0x2a2826,14,.341,black)
    b.cyl(x,.16,-.881,.086,.892,brass,9)
    b.cyl(x,1.031,-.881,.384,.193,leather,16,.388,black)
    b.ring(x,1.201,-.881,.368,brass)
    b.rod([x,4.862,-2.331],[x,6.435,-5.211],.032,black)
    b.rod([x,4.002,-2.331],[x,4.862,-2.331],.027,brass)
    b.cyl(x,3.765,-2.331,.397,.324,0x222423,11,.107,black)
    b.cyl(x,3.654,-2.331,.239,.11,0xffca4f,12)
    if(i%2)bottle(b,x,1.914,-2.121,0x54422d,1.252)
  }
  // Door and the coded card reader at the far end.
  b.box(-6.251,.018,-5.066,2.447,4.424,.263,black,0,brass)
  b.box(-6.251,.018,-4.858,2.102,4.168,.188,0x42342f,0,black)
  b.box(-5.474,1.882,-4.703,.372,.798,.253,0x212226,0,black)
  for(let j=0;j<12;j++)b.box(-5.566+j%3*.092,1.953+.114*Math.floor(j/3),-4.547,.062,.063,.027,cream)
  b.box(-5.489,2.485,-4.547,.249,.078,.027,0xd75929)
  // A velvet seating group and low table in front.
  b.box(2.52,.026,2.842,8.06,.045,4.563,0xaa8749)
  b.box(2.52,.072,2.842,7.786,.017,4.361,0x331e26)
  for(let i=0;i<10;i++)b.box(-.673+i*.704,.093,2.834,.374,.013,.374,0x5b3c34,PI/4)
  upholstered(b,5.616,2.974,PI/2,true)
  upholstered(b,-.33,2.739,-PI/2,false)
  upholstered(b,2.566,4.13,PI,true)
  b.box(2.494,.091,2.167,2.372,.412,.812,dark,0,black)
  b.box(2.494,.501,2.167,3.086,.136,1.384,wood,0,black)
  b.box(2.494,.635,2.167,3.121,.093,1.416,0x8b7868,0,brass)
  b.box(2.121,.741,2.374,.643,.044,.423,black,.241)
  b.box(2.119,.792,2.374,.433,.019,.083,brass,.241)
  bottle(b,3.449,.742,1.932,brandy,.893)
  for(let j=0;j<2;j++)b.cyl(2.814+j*.514,.738,2.466,.159,.332,0xdbceac,11,.149,black)
  for(const x of [-6.898,6.967]){
    b.cyl(x,.046,3.459,.458,.894,wood,11,.617,black)
    tree(b,x,.883,3.459,2.519,0x425439)
  }
  dots(b,0,-.413,0,8.498,.961,0x4f2921,129)
}

// A double staircase. A handful of treads are drawn in both the old and
// altered positions, as if the history of the stair itself has changed.
export function mansion(b){
  const R=b.rand,marble=0xebdcc4,shadow=0xa89480
  b.box(0,-.589,0,15.491,.528,12.521,dark,0,black)
  for(let i=-6;i<=6;i++)for(let j=-5;j<=5;j++){
    b.box(i*1.184,-.097,j*1.123,1.178,.119,1.119,(i+j)%2?marble:0x433a39)
  }
  b.box(0,.018,-6.079,15.5,8.381,.259,marble,0,black)
  for(let j=0;j<5;j++){
    const x=(j-2)*3.064
    b.box(x,.09,-5.783,2.529,7.722,.418,oak,0,black)
    b.box(x,.117,-5.529,2.211,7.431,.177,0xa38169,0,black)
    b.box(x,5.139,-5.416,1.876,1.849,.121,0x322737,0,black)
    for(let k=0;k<5;k++)b.box(x-.758+k*.381,5.174,-5.331,.037,1.767,.048,brass)
    b.box(x,6.098,-5.309,1.849,.079,.067,marble)
    for(const s of [-1,1]){
      const u=x+s*.932
      b.box(u,4.847,-5.21,.218,2.476,.252,leather,0,black)
      b.box(u,5.893,-5.071,.237,.089,.06,brass)
    }
    if(!j)continue
    const a=x-1.491
    b.cyl(a,.029,-5.121,.292,8.171,cream,11,.228,shadow)
    for(const y of [.243,.387,4.392,7.571,8.082])b.cyl(a,y,-5.121,.423,.153,brass,11,.423,black)
  }
  b.box(0,8.068,-5.976,15.914,.263,1.661,wood,0,black)
  b.box(0,4.083,-4.411,15.28,.464,2.819,oak,0,black)
  b.box(0,4.518,-4.431,15.453,.116,2.899,marble,0,black)
  for(let i=-7;i<=7;i++)if(Math.abs(i)!==4&&Math.abs(i)!==5){
    const x=i*.987
    b.box(x,4.645,-3.168,.101,.998,.089,wood,0,black)
    b.box(x,5.572,-3.168,1.01,.118,.189,wood,0,black)
  }
  b.box(0,.04,-5.358,2.718,3.977,.361,dark,0,black)
  for(const s of [-1,1]){
    b.box(s*.664,.057,-5.061,1.177,3.686,.258,wood,0,brass)
    b.cyl(s*.183,1.763,-4.831,.084,.144,light,7)
    const x=s*4.447
    const ledge=(i,side)=>[x+side*1.432,1.122+i*.203,5.202-i*.368]
    for(let i=0;i<22;i++){
      const z=5.202-i*.368,y=.06+i*.203
      const shift=s===1&&i>7&&i<14
      if(shift){
        b.local([R(.39,1.343),R(.261,.837),R(-.197,.57)],1,R(-.21,.189),()=>{
          b.box(x,y,z,3.1,.228,.391,marble,0,black)
          b.box(x,y+.219,z,1.874,.044,.383,leather)
        })
        for(let k=0;k<11;k++){
          const p=[x+R(-1.131,2.534),y+R(-.592,1.323),z+R(-.457,.562)]
          b.cyl(...p,R(.071,.221),R(.076,.147),marble,4,.042,black)
        }
      }else{
        b.box(x,.024,z,3.11,y+.209,.383,shadow,0,black)
        b.box(x,y+.195,z,3.192,.076,.403,marble,0,black)
        b.box(x,y+.073,z,1.917,.209,.417,leather)
        b.box(x,y+.285,z,1.886,.025,.411,0xb63627)
        for(const side of [-1,1]){
          b.cyl(x+side*1.421,y+.281,z,.046,.861,wood,6,.061,black)
          b.rod(ledge(i,side),ledge(i+1,side),.087,oak,.087,7)
          if(i%3===0)b.cyl(x+side*1.428,y+.748,z,.112,.071,brass,7,.069)
        }
      }
    }
    for(const t of [-1,1]){
      b.cyl(x+1.421*t,.067,5.356,.231,1.216,wood,8,.158,black)
      b.cyl(x+1.421*t,1.281,5.356,.204,.322,brass,7,.069,black)
    }
  }
  b.box(0,.064,.928,3.776,.031,10.625,leather,0,black)
  for(const s of [-1,1])b.box(s*1.671,.097,.928,.079,.013,10.584,brass)
  b.rod([0,6.544,-1.074],[0,8.865,-1.074],.046,brass)
  for(let j=0;j<8;j++){
    const a=j*TAU/8,p=point(a,1.288,6.467,0,-1.074)
    b.rod([0,6.439,-1.074],p,.056,brass)
    b.cyl(...p,.123,.454,cream,8,.117,brass)
    b.cyl(p[0],6.909,p[2],.083,.214,light,7,.014)
    b.rod(p,[0,7.573,-1.074],.019,brass)
    b.cyl(p[0],6.087,p[2],.022,.346,0xd99b39,5,.093)
  }
  dots(b,0,-.47,0,8.19,1.31,dark,174)
}
function heart(b,x,y,z,r,c){
  const p=t=>[x+r*sin(t)**3,y+r*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(t*4))/16,z]
  for(let j=0;j<30;j++)b.tri([x,y,z],p(j*TAU/30),p((j+1)*TAU/30),c)
}
function gable(b,x,y,z,w,h,d,c){
  for(const s of [-1,1]){
    const p=(a,t)=>[x+s*a*w,y+h*(1-a),z+t*d]
    b.quad(p(0,-1),p(0,1),p(1,1),p(1,-1),c,black)
    b.tri([x,y,z-d],p(0,-1),p(1,-1),cream,black)
    for(let j=0;j<=13;j++)b.rod(p(j/13,1),p(j/13,-1),.057,0xa74345)
  }
}
export function dollhouse(b){
  const R=b.rand,cherry=0xba3542,petal=0xf9bcc2,sweet=0xfcefdb
  for(let j=0;j<3;j++)b.box(0,j*.156-.41,0,15.119-j*.205,.159,9.147-j*.231,j%2?sweet:cherry,0,black)
  for(let i=-6;i<=6;i++)for(let j=-3;j<=3;j++)b.box(i*1.105,.058,j*1.18,1.096,.097,1.167,(i+j)%2?sweet:petal)
  b.box(0,.047,-4.269,14.778,8.039,.221,petal,0,black)
  for(let i=0;i<23;i++)b.box(-7.155+i*.651,.154,-4.138,.378,7.984,.049,sweet)
  for(let i=-2;i<=2;i++){
    const x=3.11*i
    b.box(x,3.834,-4.024,1.856,3.311,.226,sweet,0,black)
    b.box(x,4.04,-3.874,1.597,2.884,.094,0x7db9cf)
    b.box(x,5.419,-3.795,1.624,.093,.093,cream)
    b.box(x,4.056,-3.795,.101,2.88,.097,cream)
    heart(b,x,7.641,-4.006,.432,cherry)
    b.box(x,3.646,-3.886,1.978,.212,.778,sweet,0,black)
  }
  for(const s of [-1,1]){
    b.box(s*7.213,.021,-.718,.243,6.02,6.85,petal,0,black)
    b.box(s*7.212,.057,2.654,.389,6.614,.544,sweet,0,black)
    b.cyl(s*7.212,6.653,2.654,.349,.592,cherry,9,.146,black)
    gable(b,s*5.21,7.449,-2.436,2.403,1.736,2.201,cherry)
  }
  gable(b,0,7.711,-2.266,3.36,2.776,2.44,cherry)
  heart(b,0,8.354,.207,.799,0xcf4057)
  b.box(0,.124,-4.013,2.394,3.412,.497,cherry,0,black)
  b.box(0,.124,-3.734,2.083,3.211,.131,sweet)
  heart(b,0,2.233,-3.642,.734,cherry)
  b.box(.769,1.205,-3.611,.139,.137,.206,brass)
  // A tilted wooden alphabet set, a tea service and a bright wind-up key.
  for(let j=0;j<7;j++){
    const [x,z,y]=[[-4.791,1.946,.16],[-3.252,1.957,.16],[-4.046,1.821,1.651],[4.446,-1.724,.16],[5.839,-1.549,.16],[5.064,-1.727,1.666],[4.312,2.239,.16]][j]
    const a=R(-.36,.361),c=[0xb94c6c,0x6388ad,0xd08a28][j%3]
    b.local([x,y,z],1,a,()=>{
      b.box(0,0,0,1.473,1.48,1.473,c,0,black)
      b.box(0,.093,.742,1.264,1.286,.052,sweet,0,black)
      b.sign('ABCLOVE'[j],0,.721,.778,.853,.891,{fg:'#a53c4c',bg:'#fcefdb'})
    })
  }
  for(const x of [-3.121,3.037]){
    b.cyl(x,.093,-1.49,.832,.181,cherry,18,.744,black)
    b.cyl(x,.256,-1.49,.156,1.288,0xbc7b43,9,.139)
    b.cyl(x,1.533,-1.49,1.229,.148,cream,24,1.293,black)
    for(let j=0;j<=3;j++){
      const p=point(j*PI/2,.673,1.692,x,-1.49)
      b.cyl(...p,.327,.056,sweet,12,.291,black)
      b.cyl(p[0],1.745,p[2],.134,.318,j%2?cherry:sweet,12,.215,black)
      b.cyl(p[0],2.066,p[2],.188,.017,wood,12)
    }
  }
  b.cyl(0,.153,1.556,1.824,.314,cherry,30,1.799,black)
  b.cyl(0,.468,1.556,1.584,.212,petal,30,1.496,black)
  for(let i=0;i<17;i++){
    const a=TAU*i/17
    b.cyl(...point(a,1.42,.671,0,1.556),.192,.259,sweet,7,.022)
  }
  b.cyl(0,.676,1.556,.144,1.775,brass,9)
  for(const s of [-1,1])for(let j=0;j<24;j++){
    const p=n=>[s*.543+.498*cos(TAU*n/24),2.893+.522*sin(TAU*n/24),1.553]
    b.rod(p(j),p(j+1),.101,brass,.099,6)
  }
  dots(b,0,-.479,0,8.198,1.241,cherry,104)
}

// A split game space. The missing pixels at each edge are geometry, so
// the silhouette changes when the game is turned over in the reader's hand.
export function game(b){
  const R=b.rand,ink=0x111525,mint=0x58ffb6,crimson=0xfc573f,wire=0x355568
  for(let i=-9;i<=9;i++)for(let k=-7;k<=7;k++){
    const d=Math.abs(i)+Math.abs(k)
    if(d>=12&&R()<.36)continue
    const x=i*.877,z=k*.878,h=d<11?0:R(-1.684,-.072)
    b.box(x,h-.486,z,.866,.48,.863,(k+i)%2?0x11212f:ink,0,wire)
    if(d>=11&&R()<.23)b.box(x,h-.049,z,.853,.055,.853,k>0?crimson:mint)
  }
  const tile=(x,z,y=0,w=.887,c=mint)=>{
    b.box(x,y,z,w,w,w,ink,0,c)
    b.box(x,y+w*.942,z,w*1.014,.027,w*1.014,c)
  }
  for(let i=-8;i<=8;i++){
    for(let k=0;k<3;k++){
      if(Math.abs(i)<4)continue
      const h=R(0,1)+(.54+.51*cos((i+k)*2.42))*3.918
      for(let j=0;j<h;j++)tile(i*.891,-4.97+k*.89,j*.886,.883,i>0?mint:crimson)
    }
  }
  for(let i=-2;i<=2;i++)for(let k=-3;k<=3;k++){
    if(i*i+k*k>10)b.box(i*.634,.051,k*.633,.605,.036,.602,i>0?mint:crimson)
  }
  // The cell at the centre of the floor acts as a vanishing point.
  for(let i=0;i<8;i++){
    const a=i*PI/4
    for(let j=0;j<7;j++){
      const p=point(a,1.372+j*.471,.096)
      b.box(...p,.207,.028,.266,j<4?wire:mint,a)
    }
  }
  for(const s of [-1,1]){
    const c=s<0?crimson:mint,x=s*3.88
    b.box(x,6.183,-4.92,6.512,.873,.188,ink,0,c)
    for(let j=0;j<21;j++){
      const u=x+s*(j-10)*.293
      b.box(u,6.321,-4.811,.241,.547,.082,j<(s===1?16:10)?c:wire)
    }
    for(let j=0;j<4;j++){
      const u=s*(1.357+j*.64)
      b.box(u,5.586,-4.775,.463,.47,.527,j===3&&s<0?ink:c,0,c)
      b.box(u,5.61,-4.504,.266,.261,.061,ink)
    }
  }
  b.box(0,6.039,-4.904,1.619,1.184,.184,ink,.01,cream)
  b.sign('∞',0,6.701,-4.776,1.371,.864,{bg:'#111525',fg:'#e1ffef'})
  for(let j=0;j<211;j++){
    const x=R(-9.01,9.024),y=R(-2.442,6.124),z=R(-6.977,5.492)
    if(Math.abs(x)<4.4&&z>-2.497)continue
    const s=R(.03,.182),c=x<0?crimson:mint
    b.box(x,y,z,s,s,s,j%5?0x223043:c,R(-.5,.51),j%5===0?c:wire)
    if(j%6===0)b.line([x,y,z],[x,y+R(.19,.917),z],c)
  }
}

export function rain(b){
  const R=b.rand,sky=0x293747,iron=0x121821,ledge=0x465669,warm=0xe4a755
  // A lower cluster of shuttered office buildings beyond the targeted roof.
  for(let i=0;i<28;i++){
    const a=R(-1.662,1.537),r=R(8.268,11.072),[x,,z]=point(a,r)
    const h=R(1.276,8.02)-1.89*Math.max(0,1-Math.abs(x)*.423)
    b.box(x,-4.172,z,1.518,h,1.448,0x17232e,0,iron)
    b.box(x,h-4.161,z,1.572,.126,1.461,ledge,0,iron)
    for(let k=0;k<h-.272;k+=.507){
      for(let j=0;j<4;j++){
        b.box(x+(j-1.5)*.323,-4.03+k,z+.729,.246,.237,.017,R()<.28?warm:0x09141f)
      }
    }
  }
  b.box(0,-3.773,0,14.871,3.608,10.94,sky,0,black)
  for(let j=0;j<5;j++){
    b.box(0,-.613-j*.663,5.491,14.693,.409,.064,0x101922)
    for(let k=0;k<15;k++){
      b.box(k-7,-.66-j*.663,5.544,.089,.59,.115,ledge)
      if(R()<.227&&k<14)b.box(k-6.5,-.585-j*.664,5.534,.85,.357,.136,warm)
    }
  }
  for(let i=-7;i<=7;i++)for(let j=-5;j<=5;j++){
    b.box(i*.99,-.228,j*.991,.981,.227,.983,tint(ledge,R(.64,1.27)),0,0x344454)
  }
  // Stairwell, rooftop gravity tank and guard rails.
  b.box(-4.162,.018,-3.531,4.338,3.517,3.419,0x372933,0,black)
  b.box(-4.162,3.461,-3.531,4.677,.238,3.819,sky,0,black)
  b.box(-4.066,.063,-1.788,1.678,2.772,.194,0x2a3442,0,black)
  for(let i=0;i<8;i++)b.box(-4.031,.437+i*.18,-1.672,1.447,.096,.052,iron)
  b.box(-4.073,2.861,-1.511,1.168,.116,.32,0xefd7a7)
  for(const a of [-1,1])for(const c of [-1,1]){
    b.box(4.771+a*.891,0,-3.265+c*.864,.141,2.24,.139,iron,0,black)
    b.rod([4.771+a*.891,0,-3.265+c*.864],[4.771-a*.891,2.035,-3.265+c*.864],.042,iron)
  }
  b.cyl(4.773,1.943,-3.264,1.539,2.582,0x818084,19,1.538,iron)
  b.cyl(4.773,4.517,-3.264,1.747,.627,sky,19,.217,iron)
  for(let j=0;j<4;j++)b.cyl(4.773,2.109+j*.741,-3.264,1.552,.067,iron,19)
  for(let i=0;i<14;i++){
    const x=(i-6.5)*1.06
    b.box(x,0,-5.243,.053,1.311,.065,iron)
    if(i===7||i===8)continue
    b.box(x,.15,4.827,.069,1.061,.069,iron)
    for(const h of [.281,1.034])b.box(x,h,4.827,1.066,.057,.096,0x8798a6,0,black)
  }
  const c=[.495,.031,.156]
  for(let i=0;i<46;i++){
    const a=TAU*i/46,r=R(1.64,2.287)
    const p=point(a,r,c[1],c[0],c[2]),q=point(a+.177,r,c[1],c[0],c[2])
    b.tri(c,p,q,b.pick([0x111822,0x1a2330,iron]))
    b.tri(p,q,point(a,R(2.5,4.684),.018),0x242733)
    b.cyl(p[0],.037,p[2],.149,R(.069,.399),sky,4,.11,black)
  }
  for(let j=0;j<81;j++){
    const x=R(-6.968,6.847),z=R(-4.48,5.115)
    b.ring(x,.064,z,R(.053,.276),j%3?0x526272:0x93bbca,14)
    if(j%4===0)b.ring(x,.066,z,.337,0x869fa9,16)
  }
  for(let i=0;i<933;i++){
    const p=point(R(0,TAU),R(.53,10.313),R(.047,7.683)),h=R(.109,.741)
    b.line(p,[p[0]+.314*h,p[1]+h,p[2]-.042],b.pick([0x53758b,0x86a7bb,0xb4d8d9,0x475363]))
  }
  b.rod([.164,.15,.279],[4.05,4.885,2.039],.052,0x96eaff,.006)
  dots(b,0,-3.118,0,8.429,2.293,sky,124)
}
