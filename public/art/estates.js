// Five royal towns. The upper surface of each disc is local Y=0.
import {TAU,PI,sin,cos,point,cream,tint,black,mix,vermilion,seedRandom} from './ink.js'
import {tree,mountain,hall,gate,pagoda,roof} from './forms.js'
const gold=0xb98944,dark=0x2b272c,lacquer=0x952b1d,wood=0x62392d
function spring(b,x,z,c){
  const R=b.rand
  b.cyl(x,.031,z,.712,.071,0xa59683,28,.71,black)
  b.cyl(x,.101,z,.674,.014,c,36,.668)
  for(let i=0;i<19;i++){
    const a=TAU/19*i
    b.cyl(...point(a,.663,.086,x,z),R(.068,.141),R(.066,.126),b.pick([0x71685f,0x8d8281,0x988f83]),6,.098)
    const [u,,v]=point(R(0,TAU),R(.05,.542),0,x,z)
    b.line([u,.119,v],[u+.118,.119,v-.014],cream)
    if(i%2===0)b.path([[u,.173,v],[u-.049,R(.23,.36),v],[u+.049,R(.4,.63),v],[u-.032,R(.67,1.02),v]],0xeeeae5)
  }
  b.cyl(x,.02,z-.707,.221,.475,0x6a5d4f,7,.13,black)
  b.box(x,.427,z-.598,.16,.062,.314,wood)
  b.box(x,.114,z-.474,.119,.37,.038,c)
}
function kirinden(b){
  hall(b,0,.024,-.79,2.244,.964,.892,2,0x3a3631)
  for(const s of [-1,1]){
    b.box(s*1.119,.041,-.259,.115,.88,.149,wood)
    b.box(s*.765,.231,-.243,.251,.676,.065,0xd8c4a0,0,black)
    b.sign('麒麟殿',s*.765,.553,-.202,.207,.58,{vertical:true,bg:'#e7d0a3'})
    for(let i=0;i<3;i++)b.box(s*(.38+i*.102),.213,-.262,.057,.421,.053,wood)
    b.box(s*1.533,.05,-.331,.57,.786,1.253,wood,0,black)
    roof(b,s*1.535,.824,-.331,.843,1.485,.458,dark)
    for(let k=0;k<5;k++)b.box(s*1.532,.132+k*.103,.318,.516,.057,.084,0xe9e2d0)
  }
  spring(b,-.816,.757,0x9fc1c6);spring(b,.797,.757,0xbd311b)
  b.rod([-1.722,.05,.71],[-1.722,.78,.71],.052,wood)
  b.rod([-1.994,.544,.71],[-1.195,.987,.71],.084,0x7a7952)
  b.rod([-1.195,.985,.71],[-1.19,.138,.71],.013,cream)
  for(let j=-1;j<=1;j++)b.box(j*.268,.053,1.65,.223,.065,.166,0x9c9386,.02,black)
}

function rotunda(b,r,h,open){
  const n=14
  b.cyl(0,.026,0,r,.177,0xe9d4ac,n,r+.014,black)
  b.cyl(0,.19,0,r*1.019,.066,wood,n)
  b.cyl(0,.25,0,r,.024,0xf0d6a6,n)
  for(let j=0;j<n;j++){
    const a=j*TAU/n
    if(open&&cos(a)<-.24)continue
    const [x,y,z]=point(a,r*.873,.254)
    b.cyl(x,y,z,.057,h,lacquer,6,.064,black)
    for(const k of [.021,h-.118])b.cyl(x,y+k,z,.076,.083,gold,6)
    if(cos(a)>(open?.014:-.9)){
      for(let i=0;i<2;i++){
        const theta=a+TAU*(.26+.495*i)/n
        const q=point(theta,r*.865,.58)
        b.box(...q,r*.181,h-.323,.039,0x9a3323,theta,0x461c1a)
        b.box(...point(theta,r*.895,.693),r*.184,.033,.016,gold,theta)
      }
    }
  }
  b.cyl(0,h+.221,0,r*1.153,.092,0x5f2d21,n,r*1.149,black)
  b.cyl(0,h+.308,0,r*1.219,.134,0x46241f,n,r*.82,black)
  b.cyl(0,h+.436,0,r*.823,.52,0x63271c,n,r*.197,black)
  for(let j=0;j<n;j++){
    const a=j*TAU/n
    b.path([point(a,r*1.21,h+.316),point(a,r*.823,h+.449),point(a,r*.19,h+.967)],0xc69955)
  }
  b.cyl(0,h+.912,0,.193,.081,gold,n,.142,black)
  b.cyl(0,h+.993,0,.081,.214,dark,6,.007)
  if(!open)return
  b.box(0,.292,.173,1.395,.315,.482,wood,0,black)
  b.box(0,.59,.171,1.502,.056,.561,0xc9a06b,0,black)
  for(let j=-2;j<=2;j++){
    const x=j*.274
    b.cyl(x,.651,.159,.107,.031,cream,12,.125,black)
    b.cyl(x,.687,.159,.073,.084,j%2?0xd3733e:0x837541,7,.026)
    for(const s of [-1,1])b.box(x,.284,.171+s*.431,.193,.204,.197,lacquer,0,black)
  }
  for(let j=-1;j<=1;j++){
    b.line([j*.462,h+.31,.31],[j*.462,h-.17,.31],black)
    b.cyl(j*.462,h-.413,.31,.119,.232,0xffcf72,9,.123,0x63271c)
    b.cyl(j*.462,h-.471,.31,.077,.068,black,8)
  }
}
function gatonden(b){
  for(const s of [-1,1])b.local([s*1.196,.02,-.427],.803,0,()=>rotunda(b,1.046,1.168,false))
  b.local([0,.06,.448],1,0,()=>rotunda(b,1.134,1.29,true))
  for(let j=0;j<4;j++)b.box(0,.043,1.641+j*.125,.98,.284-.064*j,.17,0xb89266,0,black)
}
function hooden(b){
  const R=b.rand
  // Enormous entrance hall and a weathered single-room shack.
  b.local([1.013,0,-.679],.875,-.4,()=>{
    b.cyl(0,.042,0,.863,.351,0x201d2a,12,.82,black)
    hall(b,0,.337,0,1.324,1.098,.782,2,0x742e22,0,true)
    for(let i=0;i<5;i++)b.cyl(0,1.141+i*.083,0,.76-i*.081,.044,i%2?gold:0x99261f,12)
    b.sign('GALAXY',0,.893,.631,1.134,.281,{fg:'#f6d789',bg:'#7d261e'})
    for(const s of [-1,1])for(let j=0;j<4;j++)b.cyl(s*.689,.26+j*.358,.547,.091,.133,0xf9dc8b,8,.089,black)
  })
  const x=-.734,z=.337
  for(let i=0;i<23;i++){
    const a=i/23*TAU
    const u=point(a,.926,.031,x,z)
    b.cyl(...u,.284,R(.88,1.22),b.pick([0x726862,0x847367,0x8a7565]),5,.246,0x393434)
  }
  b.cyl(x,1.122,z,1.126,.093,0x978574,32,1.094,black)
  b.box(x,1.217,z,.973,.625,.819,wood,0,black)
  for(let i=0;i<9;i++)b.line([x-.437+i*.112,1.218,z+.42],[x-.437+i*.112,1.828,z+.42],black)
  b.box(x,1.22,z+.426,.337,.462,.014,0x161518)
  roof(b,x,1.816,z,1.226,1.018,.359,0x56423a)
  b.sign('鳳凰殿',x,1.734,z+.451,.591,.164,{bg:'#ecd3a0'})
  for(const s of [-1,1]){
    b.box(x+.455*s,.04,1.479,.264,1.166,.077,0x95b3b9)
    for(let j=0;j<5;j++){
      const xx=x+.455*s-.115+.053*j
      b.line([xx,.079,1.532],[xx,R(.87,1.162),1.532],cream)
    }
  }
  b.box(x,.069,1.456,.618,.584,.047,0x1d191c,0,black)
  b.box(x,.101,1.491,.259,.124,.024,0xef631e)
  b.cyl(x,.039,1.614,.541,.059,0x93aeb0,18)
  b.box(x,.074,1.705,.426,.178,.216,dark,0,black)
  b.box(x,.25,1.705,.524,.081,.25,0x6c625b,0,black)
  b.rod([x-.368,.351,1.686],[x+.419,.35,1.714],.022,cream,.006)
}
function shutara(b){
  pagoda(b,-.16,.032,-.684,1.627,4,0x362332)
  for(let i=0;i<7;i++){
    const a=-1.81+i*3.62/6
    const [x,,z]=point(a,1.49)
    const p=b.pick([0x992b27,0xbd7f31,0x443544,0x324454])
    b.cyl(x,.039,z,.052,2.372,black,7)
    b.local([x,.024,z],1,a,()=>{
      b.box(0,2.226,0,.653,.061,.063,gold)
      for(let j=0;j<3;j++){
        const q=-.207+.207*j,c=j%2?tint(p,.72):p
        const dz=t=>.077*sin(t*10+j*1.16)
        let pair
        for(let k=0;k<=13;k++){
          const y=2.232-k*.136,h=dz(k/13)
          const pts=[[q-.118,y,h],[q+.08,y,h+.072]]
          if(pair)b.quad(...pair,pts[1],pts[0],k%4?c:tint(c,1.5))
          pair=pts
        }
      }
    })
  }
  for(let i=0;i<6;i++)b.box(0,.019,1.393-i*.176,1.126,.13+i*.122,.193,0x6c3b29,0,black)
  b.box(0,.736,.359,.816,.131,.491,0xa72426,0,black)
  for(let i=-1;i<=1;i++)b.box(i*.347,.694,.201,.051,.63,.062,wood)
  for(let j=0;j<3;j++)b.box(0,.926+j*.161,.193,.838,.053,.079,wood)
  for(let i=0;i<12;i++){
    const col=b.pick([0xb3886a,gold,lacquer,0x59506b])
    b.cyl(.666+i%3*.214,.066,.484+Math.floor(i/3)*.216,.092,b.rand(.23,.608),col,10,.081,black)
  }
}
function itanoma(b){
  mountain(b,0,.021,-.451,1.621,1.947,0xaa9e83)
  for(const s of [-1,1])mountain(b,s*.753,.054,.037,.838,1.515,0x968b76)
  b.cyl(0,1.807,-.372,.907,.244,0xbaafa0,12,.917,black)
  hall(b,0,2.039,-.412,1.169,.824,.658,1,dark)
  for(let i=0;i<21;i++)b.box(0,.044+i*.094,1.871-i*.09,.677,.098,.116,0xe4d8c7,0,0x504f4b)
  for(const s of [-1,1])for(let i=0;i<6;i++){
    b.box(s*.41,.09+.37*i,1.83-i*.358,.07,.268,.071,0x352f2c)
    b.cyl(s*.41,.345+.37*i,1.83-i*.358,.068,.071,0xf2d297,6)
  }
  gate(b,0,.1,1.938,1.09)
}
export function estate(b,j,r){
  b.rand=seedRandom(1863+j*1621)
  const R=b.rand,colors=[0x3c3c2d,0x782e27,0xb84b2b,0x454841]
  for(let k=0;k<32;k++){
    const a=k*TAU/32,t=R(.757,.858)*r
    if(cos(a)<-.56||(j===1&&cos(a)<.1)||j===2&&cos(a)<.45||j===4&&Math.abs(sin(a))<.26)continue
    const [x,,z]=point(a,t)
    if(k%3===0)tree(b,x,.011,z,R(.538,1.099),b.pick(colors))
    else hall(b,x,.024,z,.427,.328,R(.178,.412),k%2?1:2,dark,a)
  }
  for(let k=0;k<12;k++){
    const a=(k+.09)*TAU/12
    b.cyl(...point(a,r*.937,.012),.042,.31,wood,6)
    b.cyl(...point(a,r*.937,.311),.063,.069,gold,6,.042)
  }
  ;[kirinden,gatonden,hooden,shutara,itanoma][j](b)
}
