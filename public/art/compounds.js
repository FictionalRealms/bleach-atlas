// Architectural studies for the Gotei, the academy and the noble estates.
// Everything here is drawn at courtyard scale. The city also uses a simpler
// silhouette of the same buildings, oriented toward the outer wall.
import {black,cream,vermilion,TAU,point,cos,sin,tint,mix,seedRandom} from './ink.js'
import {tree,hall,gate,mountain,roof,dots} from './forms.js'

const slate=0x333338,wood=0x513932,paper=0xf0e7d0,stone=0xb9ad9a
const kanji=['','一','二','三','四','五','六','七','八','九','十','十一','十二','十三']
const color=[0,0x4b3757,0xca6333,0x819561,0xaa7577,0x86a7a5,0x345580,0x987856,0x9e3652,0xac592e,0x2f574a,0x867890,0x767343,0x783332,0x9d392d,0x544634,0xb63823]

function terrace(b,n){
  const R=b.rand,cs=[0xccbda6,0xc6b9a8,0xafa797,0xe0d8c6,0xaaa192]
  b.box(0,-.78,0,6.92,.7,5.43,0x514b47,0,black)
  b.box(0,-.12,0,7,.13,5.52,n===16?0xb8ab7f:0xe0d9c9,0,black)
  for(let i=0;i<3;i++){
    for(const s of [-1,1]){
      for(let j=-6;j<=6;j++){
        const x=j*.514+(i%2?.114:-.05)
        b.box(x,-.78+.215*i,s*2.72,.503,.204,.09,b.pick(cs),0,0x67615c)
      }
      for(let j=-5;j<=5;j++){
        const z=j*.474+(i%2?-.061:.11)
        b.box(3.456*s,-.78+.215*i,z,.1,.204,.46,b.pick(cs),0,0x5b564f)
      }
    }
  }
  for(let i=0;i<74;i++){
    const x=R(-3.25,3.25),z=R(-2.38,2.38),r=R(.055,.57)
    b.line([x,.012,z],[x+Math.min(r,3.4-x),.012,z],0xb4aa9a)
  }
  for(let i=0;i<92;i++){
    const x=R(-3.3,3.3),z=R(-2.53,2.53)
    b.cyl(x,-.72,z,R(.12,.44),-R(.06,.62),b.pick([0x161619,0x353330,0x222125]),4,.04)
  }
  dots(b,0,-.5,0,4,.97,0x333335,68)
}
function fence(b,x,z,w,yaw=0,height=.52,c=paper){
  b.local([x,0,z],1,yaw,()=>{
    b.box(0,.01,0,w,height,.14,c,0,black)
    b.box(0,height,0,w+.07,.09,.22,slate,0,black)
    for(let j=-1;j<=1;j+=2){
      b.box(j*w*.49,.01,0,.075,height+.12,.21,wood)
      b.line([-.5*w,.106,j*.071],[.5*w,.106,j*.071],wood)
    }
    for(let x=-w/2;x<w/2;x+=.116)b.line([x,height+.091,-.11],[x,height+.091,.11],0x484749)
  })
}
function tileRoof(b,x,y,z,w,d,h,clr=slate){
  // Hip roof. Sweeping ridges on four corners, a second shallow change
  // of pitch near each eave, a run of parallel ribs and fired end tiles.
  const ridge=Math.max(.09,(w-d*.83)*.5)
  const V=(i,s,u)=>{
    const v=Math.abs(i)
    const lift=(.26*v**6+.026*v*v)*h*(1-u)
    return [x+mix([w*.5*i],[ridge*i],u)[0],y+h*(u*.55+u*u*.45)+lift,z+s*d*.5*(1-u)]
  }
  for(const s of [-1,1]){
    const top=tint(clr,s>0?1.14:.81),trims=tint(top,1.45)
    const N=Math.ceil(w*8)
    for(let j=0;j<N;j++){
      const t=j/N*2-1,r=(j+1)/N*2-1
      const q=V(t,s,0),p=V(r,s,0)
      b.quad(q,p,[p[0],p[1]-.084,p[2]],[q[0],q[1]-.084,q[2]],black)
      for(let k=0;k<3;k++){
        const a=V(t,s,k/3),d=V(t,s,(k+1)/3)
        b.quad(a,V(r,s,k/3),V(r,s,(k+1)/3),d,tint(top,k===0?.86:k===1?1:1.12))
        b.line(a,d,trims)
      }
      b.line(q,p,0x141419)
      b.rod(q,[q[0],q[1],q[2]+s*.067],.029,trims,.03)
    }
    for(let i=0;i<3;i++){
      const a=V(s,1,i/3),c=V(s,-1,i/3),u=V(s,1,(i+1)/3),v=V(s,-1,(i+1)/3)
      b.quad(a,c,v,u,tint(clr,s>0?.7:1.35))
      for(const [p,q] of [[a,u],[c,v]])b.rod(p,q,.037,0x1a181d)
    }
    const A=V(s,1,0),B=V(s,-1,0)
    b.line(A,B,black)
    b.quad(A,B,[x,y-.09,z],[x,y-.09,z],black)
    b.tri(V(-1,s,0),V(1,s,0),[x,y-.09,z],black)
    b.rod([x+s*ridge,y+h,z],[x+s*(ridge+.13),y+h+.094,z],.086,black,.06)
  }
  b.rod([x-ridge,y+h,z],[x+ridge,y+h,z],.082,black)
}
function rail(b,x,y,z,w,c=vermilion){
  for(let j=0;j<2;j++)b.box(x,y+.09+j*.18,z,w+.08,.039,.044,c)
  const k=Math.ceil(w/.34)
  for(let j=0;j<=k;j++)b.box(x+w*(j/k-.5),y,z,.035,.37,.037,c)
}
function stairs(b,x,z,w,n=4,h=.074,d=.127,c=stone){
  for(let i=0;i<n;i++)b.box(x,.011,z-i*d,w,h*(i+1),d+.01,c,0,0x4f4842)
}
function screen(b,x,y,z,w,h,panels=6,c=paper){
  b.box(x,y,z,w,h,.038,c,0,wood)
  for(let i=0;i<=panels;i++){
    const q=x+(i/panels-.5)*w
    b.box(q,y,z+.023,i%2?.022:.042,h,.025,wood)
  }
  for(let j=0;j<5;j++)b.line([x-w*.5,y+h*(j+1)/6,z+.024],[x+w*.5,y+h*(j+1)/6,z+.024],0x785d48)
  b.box(x,y+.03,z+.025,w,.078,.024,wood)
}
function townhouse(b,x,y,z,w,d,h,levels=1,roofC=slate,posts=wood,open=false){
  b.box(x,y,z,w+.13,.23,d+.22,0x716058,0,black)
  const front=z+d/2
  for(let j=0;j<levels;j++){
    const q=y+.23+j*(h+.14)
    b.box(x,q,z,w,.105,d,posts)
    b.box(x,q+.03,z,w+.27,.083,d+.34,0x996749,0,wood)
    b.box(x,q+.075,z-d*.46,w-.08,h-.09,.12,paper,0,black)
    for(const s of [-1,1]){
      b.box(x+s*(w*.5-.096),q+.075,z,.12,h-.08,d-.145,paper,0,black)
      for(let j=-2;j<=2;j++)b.box(x+s*(w*.5-.036),q+.085,z+j*d*.208,.078,h,.064,posts)
      b.box(x+s*w*.41,q+.08,front-.036,.073,h,.068,posts)
    }
    if(!open||j>0){
      screen(b,x,q+.1,front-.213,w-.15,h-.13,Math.ceil(w/.271),paper)
      for(let k=-1;k<=1;k+=2){
        b.box(x+k*w*.16,q+.097,front-.146,.068,h,.07,posts)
        b.box(x+k*w*.066,q+.1,front-.156,w*.127,h*.83,.062,0x4b3730)
        b.box(x+k*.045,q+.43,front-.12,.031,.171,.035,0xb89964)
      }
    }else{
      b.box(x,q+.083,z,w-.19,.035,d-.15,0xc9bb89)
      for(let j=-2;j<=2;j++)b.line([x+j*w*.178,q+.12,z-.41*d],[x+j*w*.178,q+.12,front-.061],wood)
    }
    b.box(x,q+h-.09,z,w+.36,.129,d+.29,posts,0,black)
    if(j>0)rail(b,x,q+.08,front+.14,w+.24,posts)
    tileRoof(b,x,q+h+.06,z,w+.79,d+.83,j===levels-1?.68:.37,roofC)
    w*=.847;d*=.87
  }
}
function pavilion(b,x,z,yaw,s=1){
  b.local([x,.015,z],s,yaw,()=>{
    for(const sign of [-1,1])b.box(.28*sign,0,0,.063,.78,.08,black)
    tileRoof(b,0,.79,0,1,.48,.32)
    screen(b,0,.2,0,.51,.46,4,paper)
  })
}
function pool(b,x,z,r,koi=false,hot=false){
  const R=b.rand,c=hot?0xbcd1c6:0x668b8e
  b.cyl(x,.016,z,r,.039,c,52)
  for(let j=0;j<32;j++){
    const [u,,v]=point(j*TAU/32,r,.03,x,z)
    b.cyl(u,.015,v,R(.084,.22),R(.057,.185),b.pick([0x777575,0x97958b,0x636363]),6,.053)
  }
  for(let j=0;j<21;j++){
    const [u,,v]=point(R(0,TAU),R(.12,.89)*r,.057,x,z)
    b.line([u,.058,v],[u+.145,.058,v-.047],0xd3dfda)
    if(koi&&j%3===0){
      const axis=R(0,TAU)
      b.local([u,.067,v],1,axis,()=>{
        b.rod([-.138,0,0],[.063,0,0],.014,cream,.06)
        b.rod([-.03,.005,0],[.054,.01,0],.04,vermilion,.063)
        b.rod([.064,0,0],[.15,0,0],.058,cream,0)
        b.tri([-.154,.01,-.06],[-.154,.01,.06],[-.073,.01,0],vermilion)
      })
    }
    if(hot&&j%3===1)b.path([[u,.072,v],[u-.067,.171,v],[u+.104,.37,v],[u,.56,v]],cream)
  }
}
function archives(b,x,z,w){
  b.box(x,.35,z,w,1.03,.24,wood,0,black)
  for(let i=0;i<3;i++){
    for(let j=0;j<20;j++){
      const c=b.pick([0x743423,0xf1e2cd,0xb5804b,0x151518,0x4f7875,0xdfbc7d])
      b.box(x+w*(j-9.5)/20,.375+.325*i,z+.153,w*.046,b.rand(.21,.29),.105,c)
    }
    b.box(x,.662+.325*i,z+.16,w+.047,.038,.17,wood)
  }
}
function desk(b,x,z,w,turntable=false){
  b.box(x,.37,z,w,.34,.49,wood,0,black)
  b.box(x,.71,z,w+.07,.063,.59,0x976746,0,black)
  if(turntable){
    b.box(x-.19,.782,z,.53,.066,.42,0x393536)
    b.cyl(x-.19,.851,z,.201,.026,black,24)
    b.cyl(x-.19,.88,z,.058,.008,0xd12f21,8)
    b.rod([x+.021,.96,z-.147],[x-.097,.9,z+.087],.022,cream)
  }else{
    b.box(x-.14,.78,z,.327,.05,.26,cream,.12,black)
    b.box(x+.22,.782,z-.08,.047,.31,.065,black)
  }
}
function laboratory(b){
  b.box(0,.02,-.73,4.46,.85,2.18,cream,0,black)
  b.box(0,.84,-.73,4.58,.13,2.27,black)
  for(let i=0;i<23;i++)b.box((i-11)*.188,.22,.367,.142,.52,.051,0x1e3036)
  b.cyl(-.41,.925,-.77,1.08,1.06,0xe2ddc8,32,1.06,black)
  for(let i=0;i<=6;i++){
    const t=i/7*Math.PI*.5,u=(i+1)/7*Math.PI*.5
    b.cyl(-.41,1.98+.91*sin(t),-.77,1.13*cos(t),.91*(sin(u)-sin(t)),0xd6d2b9,36,1.13*cos(u),0x55524c)
  }
  for(let j=0;j<12;j++){
    const v=point(j*TAU/12,1.064,1.14,-.41,-.77)
    b.box(...v,.22,.52,.06,0x343438,j*TAU/12)
  }
  for(const [x,z,h] of [[1.13,-1.03,2.58],[1.84,-1.34,2.94],[1.77,-.25,2.18],[-2.29,-.77,1.72],[-1.84,.22,1.52]]){
    b.cyl(x,.03,z,.305,h,0x899c99,16,.305,black)
    for(let i=0;i<6;i++)b.cyl(x,h*i/5,z,.338,.062,0x313438,16)
    b.rod([x,h,z],[x,h+.45,z],.045,black)
    b.line([x,h+.45,z],[1.5,3.7,-1.65],black)
  }
  b.box(0,.366,.48,2.09,.38,.192,black)
  b.sign('技術開発局',0,.561,.589,1.92,.305,{fg:'#fff8e8',bg:'#151517'})
  b.box(0,0,.69,.8,.381,.71,0x282629,0,black)
  for(let i=-2;i<=2;i++)b.box(.139*i,.03,1.061,.046,.284,.028,0xbaad8a)
}
function cannon(b){
  for(const q of [-1,1]){
    const x=q*1.92
    b.rod([x*1.16,.03,1.34],[x,.95,.97],.386,0xc8bba0,.275,7)
    b.rod([x,.95,.97],[x*.78,1.82,.57],.27,0xe1d4b6,.22,7)
    b.box(.753*x,1.78,.65,.53,.5,.36,0xdfcfb1,0,0x564945)
    for(let k=0;k<4;k++)b.box(.753*x+(k-1.5)*.118,2,.78,.109,.31,.19,0xf7e6c5,0,0x624936)
    b.box(x*.72,1.76,.901,.27,.153,.113,0xe5dabe)
  }
  b.box(0,2.01,.56,3.93,.455,.14,black)
  b.sign('志波空鶴',0,2.237,.644,2.34,.38,{fg:'#faf2dc',bg:'#181719'})
  townhouse(b,-.5,.01,-.72,2.72,1.53,1.17,1,0x5d5034)
  const x=1.64,z=-1
  b.cyl(x,.05,z,.448,4.8,0x363233,20,.391,black)
  for(let i=0;i<13;i++)b.cyl(x,.17+i*.381,z,.49-i*.005,.042,i%2===0?0x1b1718:0xa68865,20)
  b.cyl(x,4.75,z,.52,.19,0x8a4839,24,.48,black)
  b.cyl(x,4.94,z,.396,.014,0x0c0b0b,24)
  b.cyl(x,.03,z,.92,.35,0x6e5841,10,.63,black)
  for(let i=0;i<3;i++)tree(b,-2.48,.02,-1.86+1.36*i,.86+i*.24,0x4e4935)
}
function yard(b,n){
  const R=b.rand,c=color[n]
  if(n===16){cannon(b);return}
  for(const s of [-1,1]){
    fence(b,3.145*s,0,4.97,Math.PI*.5,.57)
    fence(b,s*1.92,2.391,2.42,0,.38)
    if(n!==13){
      b.box(s*2.2,.021,-1.8,.95,.115,.51,stone,0,0x57524c)
      tree(b,s*2.47,.083,-1.76,n===7?2.73:1.91,n===3?0x775526:n===15?0xc79788:0x394037)
    }
  }
  fence(b,0,-2.39,6.36,0,.75)
  // Thin approach paving and a framed division banner.
  for(let i=0;i<6;i++)for(let j=-1;j<=1;j++)
    b.box(j*.302,.011,2.54-i*.34,.295,.026,.327,b.pick([0xc4bdb1,0xd4c7b7,0xcac2b1]))
  b.cyl(-2.57,.05,1.91,.047,2.68,black,8)
  b.rod([-2.74,2.68,1.91],[-1.79,2.68,1.91],.035,black)
  b.box(-2.165,1.26,1.91,.664,1.36,.037,c,0,black)
  b.sign(n<14?kanji[n]+'番隊':n===14?'真央霊術院':'朽木家',-2.165,1.946,1.931,.43,1.14,{vertical:true,bg:'#'+c.toString(16).padStart(6,'0'),fg:'#f9f5e9'})
  for(const s of [-1,1]){
    b.box(s*.624,.01,2.34,.14,.68,.18,black)
    b.box(s*.624,.24,2.34,.222,.388,.248,paper,0,black)
    b.box(s*.624,.62,2.34,.3,.07,.31,black)
  }
  if(n===12){laboratory(b);return}
  if(n===13||n===15){
    pool(b,.24,.026,1.92,true)
    const size=n===15?3.45:2.21
    for(const x of [-.75,.75])for(const z of [-1.25,.19])b.cyl(x,.07,z,.06,.52,wood,8)
    b.box(0,.41,-.63,size+.57,.167,1.94,wood,0,black)
    townhouse(b,0,.57,-.72,size,1.39,1.04,n===15?2:1,slate,0x392621)
    b.box(0,.48,.983,.862,.078,1.366,0x91533d,0,black)
    for(let i=0;i<9;i++)b.line([-.43,.561,.37+i*.147],[.43,.561,.37+i*.147],wood)
    for(const s of [-1,1])b.local([s*.422,.55,.98],1,Math.PI/2,()=>rail(b,0,0,0,1.29))
    stairs(b,0,2.258,.865,6,.085,.104)
    for(const s of [-1,1])tree(b,s*2.3,.03,.6*s,1.86,n===15?0xdca29e:s>0?0xb33a23:0x485238)
    return
  }
  const big=n===1||n===14,open=[5,6,9,10].includes(n)
  const floors=([1,2,5,14].includes(n)?2:1)
  const ink=n===7?0x5b4441:n===8?0x47363d:n===14?0x4e2b25:slate
  townhouse(b,0,.01,-1.016,big?4.3:n===11?3.82:3.47,1.618,big?1.24:1.14,floors,ink,big||n===4?0x8b3225:wood,open)
  stairs(b,0,.36,big?1.79:1.27,4,.08,.12)
  switch(n){
    case 1:
    case 14:
      for(const q of [-1,1]){
        b.local([2.41*q,.01,.823],1,q*Math.PI*.5,()=>townhouse(b,0,.01,0,1.76,.812,.836))
        rail(b,q*1.43,.32,.044,.8)
      }
      if(n===1){
        // The small black grate leads into the prison below the barracks.
        b.box(1.204,.024,1.506,1.147,.143,1.288,0x5a524c,0,black)
        b.box(1.204,.166,1.506,1.063,.031,1.207,black,0,0xc79d65)
        for(let i=-3;i<=3;i++)b.box(1.204+i*.14,.198,1.506,.035,.032,1.178,0xb59665)
        for(const s of [-1,1])rail(b,1.204,.17,1.506+s*.576,1.076,black)
      }

      if(n===14)gate(b,0,.04,1.76,1.83)
      else for(let i=0;i<13;i++){
        const x=(i-6)*.202
        b.box(x,1.03,-.073,.158,.308,.026,cream,0,0x443934)
        b.sign(kanji[i+1],x,1.181,-.057,.139,.18)
      }
      break
    case 2:
      pool(b,1.83,1.069,.913,false,true)
      pavilion(b,-1.76,.56,-.23,1.36)
      for(const x of [-1.29,-.99,-.69])b.cyl(x,.08,1.28,.105,.3,0x938783,9)
      break
    case 3:
      for(const s of [-1,1]){
        tree(b,2*s,.037,.742,1.94,0x4d5636)
        for(let j=0;j<14;j++)b.cyl(s*2+R(-.55,.52),R(1.012,1.69),R(.42,1.16),.07,.096,0xeb7325,7,.049)
      }
      for(const x of [-1.72,-.78])b.box(x,.02,1.45,.056,1.08,.057,wood)
      b.box(-1.25,1.063,1.45,1.16,.055,.053,wood)
      for(let i=0;i<5;i++){
        const x=-1.647+i*.196
        b.line([x,1.08,1.45],[x,.36,1.45],black)
        for(let k=0;k<3;k++)b.cyl(x,.476+k*.194,1.45,.071,.124,0xde6726,7,.067)
      }
      break
    case 4:
      for(const s of [-1,1])b.local([s*2.19,.015,.884],1,s*Math.PI*.5,()=>townhouse(b,0,.001,0,1.807,.827,.797,1,0x6c6762))
      b.box(0,.838,-.119,2.033,.501,.147,paper,0,black)
      b.sign('綜合救護詰所',0,1.091,-.041,1.91,.33)
      for(let j=-1;j<=1;j+=2){b.box(j*1.074,.03,.75,.18,1.02,.18,0xb54c36);b.box(j*1.074,.91,.75,.58,.11,.25,0x311e1e)}
      break
    case 5:
      desk(b,-.538,-.737,1.353,true)
      for(let i=0;i<12;i++)b.box(.96+.04*i,.368,-1.014,.036,.542,.414,i%2?0x353331:0x90764e)
      pavilion(b,2.21,.937,.65,1.46)
      break
    case 6:
      archives(b,0,-1.591,3.04);desk(b,.516,-.72,1.254)
      for(const s of [-1,1])pavilion(b,2.33*s,.81,.53*s,1.39)
      break
    case 7:
      b.box(1.727,.046,1.075,1.048,.75,.782,0xab7954,0,wood)
      roof(b,1.727,.775,1.075,1.32,1.12,.467,0x574339)
      b.box(1.727,.025,1.477,.521,.597,.065,black)
      b.sign('五郎',1.727,.723,1.519,.423,.181)
      b.cyl(1.193,.047,1.813,.173,.116,0x8e8986,12,.217,black)
      b.cyl(1.193,.162,1.813,.17,.017,0x747876,12)
      tree(b,-1.573,.012,.58,1.99,0x814931)
      break
    case 8:
      for(let i=0;i<44;i++){
        const x=R(.79,2.91),z=R(.42,2.06)
        b.cyl(x,.04,z,R(.169,.342),R(.113,.654),b.pick([0x8d7f74,0xa5917d,0x382f32]),5,.065,black)
      }
      for(let j=0;j<6;j++)b.rod([R(1.04,2.7),.12,R(.5,1.8)],[R(.97,2.06),R(.46,1.065),R(.21,1.4)],.071,wood)
      break
    case 9:
      archives(b,.65,-1.56,1.672);desk(b,-.692,-.71,1.428)
      for(let i=0;i<7;i++)for(let j=0;j<6;j++)b.box(1.51+.426*(i%3),.013+j*.061,.36+Math.floor(i/3)*.541,.39,.052,.45,paper,.07,wood)
      b.box(1.853,.012,1.934,1.469,1.06,.102,wood,0,black)
      b.sign('瀞霊廷通信',1.853,.734,1.99,1.29,.427)
      break
    case 10:
      desk(b,.81,-.795,1.091)
      b.box(-.81,.352,-.831,1.453,.257,.636,0x293c38,0,black)
      b.box(-.81,.601,-1.084,1.45,.35,.174,0x344b45)
      for(const s of [-1,1])b.box(-.81+.68*s,.6,-.831,.14,.26,.65,0x344b45)
      tree(b,2.186,.03,.94,2.1,0x304338)
      tree(b,-1.5,.03,.89,1.29,0x728067)
      break
    case 11:
      for(const s of [-1,1]){
        for(let j=0;j<3;j++){
          const x=s*(1.17+j*.69)
          b.cyl(x,.039,.925,.093,.99,0x785138,7,.077,black)
          for(let j=0;j<8;j++)b.cyl(x,.54+.045*j,.925,.113,.027,0xb29d74,7)
        }
      }
      for(let j=0;j<7;j++)b.rod([1.03+j*.232,.079,1.862],[1.294+j*.232,.85,1.847],.029,wood)
      b.box(1.82,.39,1.918,1.919,.077,.093,black)
      break
  }
}
export function compound(b,n){
  b.rand=seedRandom(n*1162+103)
  b.local([0,0,0],2.27,0,()=>{terrace(b,n);yard(b,n)})
}
export function miniature(b,p,n){
  const [x,,z]=p.xyz,yaw=Math.atan2(-x,z)
  b.local([x,.11,z],.206,yaw,()=>{
    b.box(0,0,0,6.84,.34,5.36,0xd5cfc2,0,black)
    if(n===12){
      b.box(0,.34,0,5.44,1.37,2.87,cream,0,black)
      b.cyl(0,1.68,0,1.46,1.82,0xd8d7c9,10,1.41,black)
      b.cyl(0,3.51,0,1.5,.71,cream,10,.687,black)
      for(let j=0;j<3;j++)b.cyl(-2.09+j*.68,.34,-.41,.295,3.6+j*.627,0x818984,9,.29,black)
    }else{
      hall(b,0,.32,-.85,n===1?5.22:4.4,2.62,n===1?2.35:2.24,[1,2,5].includes(n)?2:1,0x292831,0,n===1||n===4)
      if(n===13||n===2)b.cyl(.45,.345,1.37,1.22,.035,0x789b99,12)
      if([1,4,9].includes(n))for(const s of [-1,1])hall(b,2.36*s,.3,1.032,2.2,1.32,1.057,1,slate,Math.PI/2)
      if([3,7,10,13].includes(n))tree(b,2.05,.337,1.026,2.683,n===3?0xab502b:0x3f432e)
    }
    if(b.detail){
      b.box(-2.57,.39,1.68,.094,4.49,.081,black)
      b.box(-2.02,2.79,1.68,1.027,2.1,.066,color[n],0,black)
      b.sign(kanji[n],-2.02,3.89,1.719,.86,1.11,{fg:'#fff9e9',bg:'#'+color[n].toString(16).padStart(6,'0')})
    }
  })
}

// Shared architectural elements, in the same courtyard units.
export {townhouse,fence,rail,stairs,screen,tileRoof,terrace,pool,pavilion,archives,desk}
