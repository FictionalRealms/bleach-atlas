// Small buildings hold the detail of the human world. Each study borrows
// the fittings drawn on the town plan, enlarged here at street level.
import {TAU,PI,cos,sin,point,mix,tint,black,cream,vermilion} from './ink.js'
import {earth,hall,roof,gate,tree,mountain,dots} from './forms.js'
import {bike,pot,aircon,pane,crate,delivery,store,residence} from './karakura.js'
import {overhead} from './river.js'

const stone=0xbebbb2,wood=0x713f2b,steel=0x52555a,ink=0x26272d,gray=0x77787a,gold=0xc69551
function street(b,top=0xccc5b5){
  b.box(0,-.769,0,15.9,.619,11.063,0x353335,0,black)
  b.box(0,-.154,0,16,.165,11.12,top,0,black)
  b.box(0,-.251,6.402,16,.251,1.956,0x5a5a5c,0,black)
  for(let i=-9;i<=9;i++){
    b.box(.84*i,-.027,5.467,.836,.192,.392,stone,0,steel)
    if(i%2===0)b.box(.83*i,.013,6.677,1.078,.024,.176,cream)
  }
  b.box(0,.013,5.905,15.87,.016,.104,cream)
  for(let i=0;i<165;i++){
    const x=b.rand(-7.7,7.71),z=b.rand(-4.33,5.251)
    b.line([x,.02,z],[x+.162,.019,z+.009],gray)
  }
}
function bench(b,x,z){
  for(const s of [-1,1]){
    b.box(x+1.451*s,.022,z,.144,.813,.872,ink,0,black)
    b.box(x+1.451*s,.72,z-.478,.091,.964,.137,ink)
  }
  for(let i=-1;i<=1;i++){
    b.box(x,.813,z+i*.314,3.638,.111,.279,wood,0,black)
    b.box(x,1.413+.238*i,z-.473,3.638,.198,.104,0x8e5839,0,black)
  }
}
function fence(b,x,z,w,h=1.59){
  for(const y of [.082,h-.147])b.box(x,y,z,w,.085,.128,steel,0,black)
  const n=Math.round(w/.234)
  for(let i=0;i<=n;i++)b.cyl(x+w*(i/n-.5),0,z,i%6?.035:.06,h,steel,6)
}
function building(b,ruin=false){
  const R=b.rand,wall=ruin?0x9e9e91:0xeee7d6,rim=ruin?0x555254:0x79858e
  // A wider school building and a taller hospital share a concrete frame.
  const w=ruin?11.421:13.614,h=ruin?8.261:6.183,z=-2.217,m=ruin?4:3,n=ruin?7:9
  b.box(0,.014,z,w,h,4.753,wall,0,black)
  for(let k=0;k<m;k++){
    const y=k*h/m
    b.box(0,y+.09,z,w+.231,.18,4.935,rim,0,black)
    for(let i=0;i<n;i++){
      const x=(i-(n-1)/2)*(w-.91)/n
      if(k===0&&Math.abs(x)<1.506)continue
      b.box(x,y+.478,.173,1.236,1.347,.157,ink,0,black)
      for(const s of [-1,1]){
        b.box(x+.298*s,y+.53,.266,.531,1.203,.071,ruin?0x292d2f:0x53656a)
        if(ruin&&R()<.52){
          b.tri([x+.284*s-.252,y+1.72,.319],[x+.282*s+.251,y+1.72,.319],[x+.315*s,y+1.113,.328],0x879799)
          b.rod([x-.522,y+R(.593,1.632),.353],[x+.541,y+R(.672,1.681),.361],.072,0x6e5139,.073,4)
        }else{
          b.line([x+.28*s-.242,y+1.721,.316],[x+.28*s+.182,y+1.153,.32],stone)
          b.line([x+.28*s-.242,y+1.563,.316],[x+.28*s+.054,y+1.19,.314],cream)
        }
        b.box(w*.501*s,y+.514,z-1, .089,1.072,1.187,0x4c565a,0,black)
        b.box(w*.501*s,y+.514,z+1, .089,1.072,1.187,0x45535b,0,black)
      }
      b.box(x,y+1.437,.324,1.17,.058,.053,ink)
    }
    if(ruin)for(let i=0;i<24;i++){
      const x=R(.923,w/2)*b.pick([-1,1])
      b.rod([x,y+2.195,.171],[x+.034,y+R(.371,1.981),.167],.039,0x595949,.001)
    }
  }
  b.box(0,h,z,w+.463,.262,5.07,stone,0,black)
  b.box(0,h+.074,z-1.07,w-.314,.29,2.486,rim,0,black)
  b.box(0,.013,.252,3.298,2.205,.821,ink,0,black)
  b.box(0,2.04,.344,4.373,.389,1.938,rim,0,black)
  for(let i=-2;i<=2;i++)b.box(i*.678,.036,.74,.073,2.042,.121,steel)
  if(ruin){
    for(let i=0;i<6;i++)b.rod([-1.62,.447+i*.261,.836],[1.626,1.557-i*.188,.852],.108,i%2?wood:0x59412e,.115,4)
    b.box(0,2.426,.563,4.223,.854,.334,0xc2ac8a,0,black)
    b.sign('松倉病院',0,2.888,.751,3.875,.741,{bg:'#c6bd9e'})
    for(let i=-1;i<=1;i++)b.rod([2.981+i*.537,h+.189,z],[2.981+i*.537,h+1.62,z],.09,ink)
    b.cyl(2.936,h+1.469,z,.882,1.464,0x97664c,17,.83,black)
    b.cyl(2.936,h+2.929,z,.92,.132,steel,17,.91,black)
    for(let i=0;i<35;i++){
      const x=R(w*.321,w*.505)*b.pick([-1,1]),u=R(1.211,6.775)
      for(let j=0;j<u;j+=.17){
        const p=[x+.235*sin(2*j+i),j+.324,.513+.227*cos(j*.9)]
        b.rod(p,[p[0]+R(-.169,.167),p[1]+.307,p[2]],.148,b.pick([0x515137,0x494831,0x37442e]),.009)
      }
    }
  }else{
    b.box(0,.104,-.221,2.649,7.447,.936,cream,0,black)
    b.box(0,0,.372,2.245,2.012,.483,0x3f484d,0,black)
    for(let j=0;j<4;j++)b.box((j-1.5)*.491,.071,.647,.071,1.973,.067,stone)
    b.box(0,7.53,-.221,2.96,.179,1.178,rim,0,black)
    b.sign('馬芝中',0,3.222,.311,2.254,.712)
    b.box(0,5.29,.339,1.891,1.897,.245,ink,0,black)
    const p=(a,d)=>[d*sin(a),6.252+d*cos(a),.52]
    for(let i=0;i<60;i++){
      const a=i*TAU/60
      b.tri([0,6.25,.48],p(a,.886),p(a+TAU/60,.886),cream)
      if(i%5===0)b.rod(p(a,.786),p(a,.66),.042,ink)
    }
    b.rod([0,6.262,.549],p(2.252,.48),.055,ink)
    b.rod([0,6.262,.549],p(-1.556,.711),.041,ink)
    fence(b,0,-4.293,w-.277,7.274)
  }
}
function tripod(b,x,z,light){
  for(let j=0;j<3;j++)b.rod(point(j*TAU/3,.691,.075,x,z),[x,1.873,z],.055,ink,.075)
  b.cyl(x,1.873,z,.12,light?1.304:.224,black,7)
  if(light){
    b.box(x,3.105,z,1.087,.751,.461,ink,0,black)
    for(let i=-1;i<=1;i++)b.box(x+i*.327,3.185,z-.261,.304,.527,.081,0xffdd96)
  }else{
    b.box(x,1.996,z,.669,.676,1.196,0x2a282d,0,black)
    b.rod([x,2.291,z-.46],[x,2.283,z-1.114],.232,black,.361,11)
    b.box(x+.388,2.169,z+.214,.48,.326,.316,stone,0,black)
    b.box(x,2.694,z,.173,.11,.173,vermilion)
    b.rod([x+.18,2.152,z+.466],[x+.559,1.992,z+1.311],.04,black)
    b.box(x,2.136,z+.604,.427,.361,.035,0x81a5ac)
  }
}
export function hospital(b){
  street(b,0x949588)
  building(b,true)
  for(const s of [-1,1]){
    tripod(b,4.171*s,3.59,true)
    for(let i=0;i<4;i++)tree(b,s*b.rand(6.548,7.679),.019,b.rand(-4.599,.825),b.rand(2.195,5.955),0x383d30)
  }
  tripod(b,-2.355,4.362,false)
  tripod(b,2.124,5.737,false)
  for(let j=0;j<96;j++){
    const x=b.rand(-7.117,6.763),z=b.rand(.736,5.143)
    b.box(x,.023,z,b.rand(.108,.421),b.rand(.028,.146),.213,b.pick([stone,steel,0x797464]),j,black)
  }
  for(let j=0;j<4;j++){
    const x=j*4.892-7.412
    b.cyl(x,.013,5.127,.079,1.074,steel,6,.059,black)
    if(j>0){
      b.box(x-2.441,.914,5.137,4.885,.183,.066,0xf1b425)
      for(let k=0;k<13;k++)b.rod([x-4.904+k*.38,.905,5.192],[x-4.717+k*.38,1.1,5.193],.064,ink)
    }
  }
}
export function middle(b){
  street(b,0xcdbd9a)
  building(b)
  for(const s of [-1,1]){
    b.box(s*4.889,.017,2.986,.117,3.592,.109,steel,0,black)
    b.box(s*4.786,3.313,2.986,.139,1.168,2.023,cream,0,black)
    const x=4.36*s
    for(let j=0;j<21;j++){
      const a=j*TAU/21
      b.rod(point(a,.381,3.391,x,2.989),point(a+TAU/21,.381,3.391,x,2.989),.028,vermilion)
      b.line(point(a,.381,3.391,x,2.989),point(a+.28,.271,2.834,x,2.989),cream)
    }
    b.box(s*5.119,.023,2.979,.045,.044,4.036,cream)
    b.box(0,.023,2.979+2.035*s,10.277,.044,.06,cream)
    tree(b,s*6.981,.04,2.824,4.721,0x506143)
  }
  b.band(0,.062,3.013,.987,.072,cream)
  b.box(0,.027,3,.053,.039,4.04,cream)
  b.local([-6.656,.09,5.135],3.537,0,()=>bike(b,0,0))
  b.local([6.172,.09,5.038],3.441,.342,()=>bike(b,0,0))
}

export function shrine(b){
  const R=b.rand
  earth(b,{r:8.336,top:0x626245,rock:0x252925,depth:1.873})
  for(let i=0;i<16;i++){
    const z=5.673-.614*i
    b.box(-3.392,0,z,3.583,.197+.199*i,.622,stone,0,0x403d38)
    for(const s of [-1,1])b.box(-3.393+1.847*s,.027,z,.288,.442+.199*i,.66,0x858682,0,black)
  }
  gate(b,-3.34,1.132,2.456,5.372)
  for(let i=0;i<51;i++){
    const a=i*TAU/51,r=R(6.335,7.798)
    if(cos(a)<-.417)continue
    tree(b,...point(a,r,.026),R(2.544,5.471)*(1+.287*cos(a)),b.pick([0x1b3228,0x313b2a,0x223329,0x263229]))
  }
  for(let j=0;j<95;j++){
    const p=point(R(0,TAU),R(.46,1.345),.019,2.381,2.57)
    mountain(b,...p,R(.16,.545),R(.22,.746),b.pick([stone,gray,steel]),6)
  }
  b.box(2.31,.511,2.44,1.418,1.332,1.116,0x8f8a7c,0,black)
  b.box(2.31,.707,3.015,.844,.863,.123,0x212321,0,black)
  roof(b,2.312,1.841,2.445,2.161,1.837,.988,0x534f45)
  for(let j=0;j<196;j++){
    const a=R(0,TAU),p=point(a,R(5.19,7.96),.019)
    if(p[0]<-1.33&&p[0]>-5.84)continue
    mountain(b,...p,R(.236,.944),R(.465,1.287),b.pick([0x404729,0x44522c,0x5d5728]),6)
  }
  const q=(a,r)=>[2.36+cos(a)*r,3.514+sin(a)*r,-.269]
  for(let j=0;j<88;j++){
    const a=j*TAU/88,t=a+TAU/88
    b.tri(q(a,3.31),q(t,3.31),q(0,0),0x101014)
    b.rod(q(a,3.29),q(t,3.29),.107,0x4b2326)
    if(j%2===1&&Math.abs(sin(a))>.522){
      const p=q(t,R(2.509,3.041))
      p[2]+=.122
      b.tri(q(a,3.262),q(t+.062,3.262),p,0xf6e6c3,0x312a21)
    }
  }
  for(let j=-1;j<=1;j++){
    const x=2.256+2.75*j,y=6.051-Math.abs(j)*1.591
    for(let k=0;k<24;k++){
      const u=(t,d)=>[x+t,y+d*Math.sin(PI*(t+1)/2)*.537,.688]
      const l=k/12-1,r=(k+1)/12-1
      b.quad(u(l,1),u(l,-1),u(r,-1),u(r,1),cream)
      for(const s of [-1,1])b.rod(u(l,s),u(r,s),.069,black)
    }
    b.rod([x,y,.685],[x,y,.754],.361,0x891720,0,22)
    b.rod([x,y,.722],[x,y,.788],.214,0x120e13,0,15)
    b.rod([x-.091,y+.117,.767],[x-.091,y+.117,.802],.063,cream,0,9)
  }
  dots(b,2.592,3.385,.316,2.704,2.389,0x431926,128)
}
// Kariya retrieves an antique clock from the wreckage of the mansion.
function clock(b,x,y,z){
  b.box(x,y,z,1.617,.376,1.341,0x301e1a,0,black)
  b.box(x,y+.327,z,1.372,4.256,1.172,wood,0,black)
  b.box(x,y+4.417,z,1.746,.307,1.423,0x4b2823,0,black)
  b.box(x,y+.622,z+.617,1.021,2.383,.064,0x17151a,0,gold)
  b.box(x,y+1.043,z+.703,.086,1.975,.054,gold)
  const disk=(u,v,r,d,c)=>b.rod([u,v,z+d],[u,v,z+d+.064],r,c,0,36)
  disk(x,y+1.182,.369,.719,gold)
  disk(x,y+3.737,.613,.617,0xe5cf9e)
  const q=(a,r)=>[x+r*cos(a),y+3.737+r*sin(a),z+.706]
  for(let j=0;j<12;j++)b.rod(q(j*PI/6,.38),q(j*PI/6,.522),.026,black)
  for(const a of [-.252,2.28])b.rod(q(0,0),q(a,.384),.031,black)
  for(const s of [-1,1]){
    b.rod([x+s*.73,y+4.694,z],[x,y+5.146,z],.171,0x512b24)
    b.cyl(x+.647*s,y+.556,z+.617,.097,3.576,gold,8)
  }
}
export function foyer(b){
  const R=b.rand,red=0x662028,wall=0x461e20
  b.box(0,-1,0,15.6,1,11.34,0x322326,0,black)
  for(let i=-7;i<=7;i++)for(let k=-5;k<=5;k++)
    b.box(i*1.027,.008,k*1.024,1.026,.069,1.023,(i+k)%2?0x33282a:0xd2bd94,0,black)
  b.box(0,0,-5.474,15.577,8.931,.412,wall,0,black)
  for(let y=1;y<9;y+=1.739)b.box(0,y,-5.226,15.668,.169,.244,wood,0,black)
  for(let i=0;i<12;i++)b.box((i-5.5)*1.3,.042,-5.127,.16,8.691,.183,0x392020,0,black)
  b.box(0,8.361,-5.279,15.923,.724,.932,0x352024,0,black)
  b.box(0,8.433,-4.749,15.827,.109,.127,gold)
  b.box(0,2.896,-4.271,15.531,.338,2.114,wood,0,black)
  b.box(0,.084,1.11,4.638,.073,8.946,red,0,black)
  for(const s of [-1,1]){
    b.box(s*2.146,.161,1.005,.083,.008,9.091,gold)
    for(const u of [1.711,6.96]){
      b.cyl(s*u,.049,-3.899,.237,8.451,wood,12,.222,black)
      for(const v of [.182,.413,2.843,3.102,7.814,8.001])b.cyl(s*u,v,-3.905,.32,.126,gold,14,.335,black)
    }
    for(let j=0;j<12;j++){
      const z=1.978-j*.465,h=j*.267
      b.box(4.351*s,0,z,3.098,h+.28,.469,0x512e27,0,black)
      b.box(4.351*s,h+.281,z,2.161,.042,.483,red,0,black)
      b.box(4.351*s,h,z+.247,2.17,.304,.032,red)
      for(const d of [-1,1]){
        const x=4.353*s+d*1.46
        b.cyl(x,h+.219,z,.063,1.127,wood,8,.072,black)
        b.cyl(x,h+.616,z,.113,.21,gold,8,.1)
        b.rod([x,h+1.351,z+.242],[x,h+1.625,z-.223],.082,wood)
      }
    }
    b.box(4.277*s,3.767,-4.85,2.716,3.669,.33,0x301e23,0,gold)
    for(let j=0;j<11;j++){
      const x=4.277*s+(j-5)*.233
      b.box(x,4.008,-4.665,.202,3.201,.062,tint(0x556087,.8+.196*cos(j)))
      b.box(x,6.128,-4.621,.252,.049,.081,gold)
      if(Math.abs(j-5)>=3)b.box(x,3.347,-4.32,.224,4.636,.472,j%2?red:wall)
    }
    for(const d of [-1,1])b.box(4.277*s+.463*d,3.777,-4.613,.065,3.519,.07,black)
  }
  // Wall hanging behind the stairs, reduced to a burned skyline.
  b.box(0,3.559,-4.919,2.803,4.226,.256,0x302629,0,gold)
  for(let i=0;i<34;i++){
    const x=(i-16.5)*.078,h=R(.432,1.943)
    b.box(x,3.634,-4.773,.079,h,.062,i%2?gold:0xc14f21)
  }
  for(let i=-1;i<=1;i++)b.box(i*.691,4.228,-4.722,.161,2.061,.065,black)
  clock(b,-6.253,.085,3.082)
  const lamp=[0,6.115,-.884]
  b.rod([0,8.984,-5.204],[0,8.984,-.884],.126,wood)
  b.rod([0,8.984,-.884],lamp,.06,gold)
  for(let i=0;i<12;i++){
    const a=i*TAU/12,p=point(a,1.814,6.451,0,-.884)
    b.rod(lamp,p,.059,gold)
    b.rod(p,[p[0],6.967,p[2]],.081,0xffe3ae)
    b.rod([p[0],6.951,p[2]],[p[0],7.241,p[2]],.097,0xff8626,0)
    for(let j=1;j<6;j++){
      const q=mix(lamp,p,j/6)
      b.rod(q,[q[0],q[1]-R(.163,.713),q[2]],.097,0xe2bd7e,.015)
    }
  }
}
export function ruins(b){
  const R=b.rand
  street(b,0x90897e)
  for(let k=0;k<2;k++){
    const z=k?-.126:-4.174
    for(let j=-3;j<=3;j++){
      const h=(1.817+R(.08,2.194))*(k===0?1.536:.798)
      b.box(2.354*j,.021,z,.538,h,.734,0xb5aca1,0,black)
      for(let i=0;i<3;i++)b.rod([2.354*j+.134*(i-1),h,z],[2.354*j+R(-.256,.308),h+R(.19,1.836),z+.16],.053,steel)
      if(j>-3&&j!==1)b.box(2.354*j-1.138,h*.81,z,2.49,.426,.568,0x86817b,0,ink)
    }
  }
  for(let j=0;j<426;j++){
    const x=R(-7.687,7.481),z=R(-4.677,3.829),h=R(.049,.981)*(.876+.387*cos(x*1.637+z))
    b.box(x,0,z,R(.19,1.252),h,R(.179,.823),b.pick([stone,gray,0x615c56,0xb3a89b,0x444245]),j,0x514b47)
    if(j%13===0)b.rod([x,h*.5,z],[x+R(-1.32,2.311),R(.52,2.52),z+R(-.75,1.089)],.134,steel,.173,4)
  }
  fence(b,0,4.343,15.9,1.791)
  b.box(-2.881,.361,4.457,3.279,1.777,.143,cream,0,black)
  b.sign('スカリビル',-2.882,1.717,4.542,2.937,.559)
  b.sign('立入禁止',-2.882,.909,4.542,2.94,.759,{bg:'#be2716',fg:'#fff2cf'})
  for(const s of [-1,1])for(let i=0;i<3;i++){
    const x=(3.686+1.377*i)*s
    b.box(x,.146,5.243,.831,.102,.828,ink)
    b.cyl(x,.256,5.242,.336,1.191,vermilion,13,.073,black)
    b.cyl(x,.886,5.242,.217,.175,cream,13,.16)
  }
}

function spool(b,x,z,h,c){
  b.cyl(x,.092,z,.338,h,c,14,.333,black)
  for(const y of [.072,h+.087])b.cyl(x,y,z,.434,.096,0xf0dbb0,14,.431,black)
  for(let j=0;j<16;j++)b.ring(x,.221+j*(h-.221)/16,z,.338,tint(c,.63),17)
}
function cart(b,x,z){
  for(const s of [-1,1])for(const d of [-1,1]){
    b.cyl(x+.391*s,.059,z+.279*d,.119,.246,ink,8,.11,black)
    b.rod([x+.391*s,.301,z+.279*d],[x+.642*s,1.771,z+.469*d],.037,steel)
  }
  for(let j=0;j<7;j++){
    const w=.912+.06*j,t=.712+j*.044,h=.641+j*.174
    for(const d of [-1,1]){
      b.box(x,h,z+t*.5*d,w,.048,.041,steel)
      b.box(x+w*.5*d,h,z,.052,.057,t,steel)
    }
  }
  b.box(x+.648,1.846,z,.173,.132,1.144,vermilion,0,black)
}
export function shops(b,id){
  street(b)
  const all=id==='shop-street',cloth=id==='sewing',supermarket=id==='hirohyaku'
  const scale=all?3.167:cloth?8.038:6.883
  if(all){
    for(const [i,shop] of ['hirohyaku','sewing','shop-street'].entries()){
      const x=[-4.868,.18,4.911][i]
      b.local([x,.025,-.775],scale,0,()=>store(b,0,0,shop))
      for(let s=0;s<3;s++)b.local([x+(s-1)*1.183,s===0?.036:-.222,1.628],3.11,0,()=>s===0?pot(b,0,0,0,.348):crate(b,0,0))
    }
    for(const d of [-1,1]){
      b.box(6.548*d,.018,3.857,.224,6.729,.311,0x293140,0,black)
      for(let i=0;i<3;i++)b.box(6.548*d,1.608*i+1.387,3.854,.337,.122,.411,gold,0,black)
    }
    b.box(0,6.173,3.848,13.711,.644,.511,0x293140,0,black)
    b.box(0,5.956,3.87,7.593,1.326,.778,0x293140,0,black)
    b.sign('空座商店街',0,6.606,4.282,6.038,1.113,{bg:'#293140',fg:'#f4d79b'})
    for(let j=-5;j<=5;j++){
      const x=j*1.086
      b.cyl(x,4.573+.041*j*j,3.864,.037,1.731-.042*j*j,black,6)
      b.cyl(x,4.182+.041*j*j,3.864,.282,.671,j%2?cream:vermilion,12,.276,black)
      b.cyl(x,4.073+.041*j*j,3.864,.174,.129,black,10,.187)
    }
    b.local([4.111,.04,3.431],3.329,-.165,()=>bike(b,0,0))
    b.local([-4.035,-.123,3.139],3.673,.263,()=>delivery(b,0,0))
    return
  }
  b.local([0,.021,-1.608],scale,0,()=>store(b,0,0,id))
  if(supermarket){
    for(let i=0;i<6;i++)b.local([-5.83+i*.927,-.251,2.173],3.652,0,()=>crate(b,0,0))
    b.local([4.323,-.221,3.756],5.931,.462,()=>delivery(b,0,0))
    for(let i=0;i<3;i++)cart(b,-3.459-i*.731,4.337)
    for(let i=-6;i<=6;i++)b.box(i*.942,1.725,1.452,.869,.181,.026,vermilion)
    for(const s of [-1,1])b.local([s*5.451,5.917,-2.475],4.926,0,()=>aircon(b,0,0,0))
  }else{
    for(let i=0;i<7;i++){
      spool(b,-4.146+i*.792,2.854,b.rand(.913,2.164),b.pick([0x5c415f,0xb24c35,0x879b91,0xdd9f2e,0x51668f]))
    }
    b.local([3.044,.064,4.174],5.148,-.19,()=>bike(b,0,0))
    b.local([-3.253,.014,4.273],4.576,0,()=>pot(b,0,0,0,.527))
    for(let i=0;i<5;i++){
      const x=-3.818+i*.778
      for(let k=0;k<13;k++){
        const a=TAU*k/13
        b.rod([x,6.907,1.871],[x+.42*cos(a),6.907+.42*sin(a),1.902],.059,0xffc346,.093)
      }
      b.rod([x,6.906,1.981],[x,6.907,2.021],.211,0x482915,0,16)
    }
    for(const s of [-1,1])for(let j=0;j<2;j++)tree(b,s*(5.691+j*.985),.03,-j*1.986,4.035+j*2.425,0x525136)
  }
}
export function restaurant(b){
  const R=b.rand
  street(b)
  b.box(0,.034,-4.247,14.033,6.851,.477,0x38211d,0,black)
  for(let i=0;i<40;i++)b.box((i-19.5)*.343,.041,-3.987,.324,6.55,.1,tint(wood,R(.733,1.233)),0,black)
  b.box(0,.017,-1.118,14.159,.236,6.396,wood,0,black)
  for(let i=-4;i<=4;i++){
    b.box(i*1.409,2.38,-3.839,1.051,1.862,.172,0xe8cb99,0,black)
    for(let j=0;j<8;j++)b.box(i*1.409,2.752+j*.162,-3.741,R(.033,.556),.044,.061,black)
    b.box(i*1.409,2.514,-3.741,.273,.079,.092,vermilion)
  }
  b.box(0,.217,-3.256,12.993,1.673,1.212,gray,0,black)
  for(const x of [-4.814,-3.359,-1.926,2.116,3.532,4.992]){
    b.cyl(x,1.883,-3.175,.488,.613,stone,16,.493,black)
    for(const s of [-1,1])b.box(x+s*.494,2.308,-3.175,.25,.127,.227,black)
    b.cyl(x,2.48,-3.171,.542,.12,steel,16,.538,black)
    b.cyl(x,2.593,-3.171,.091,.121,black,8)
  }
  b.box(0,.19,.574,13.1,1.763,1.029,wood,0,black)
  b.box(0,1.861,.633,13.642,.243,1.726,0xc68a59,0,black)
  for(let i=-3;i<=3;i++){
    const x=i*1.755
    b.cyl(x,.092,2.414,.414,.115,ink,16,.377,black)
    b.cyl(x,.192,2.414,.1,.849,steel,10,.1,black)
    b.cyl(x,1.031,2.414,.566,.287,0x981d15,20,.559,black)
    for(const s of [-1,1])b.cyl(x+.488+s*.092,2.107,.133,.071,.379,s===1?0x8c2e12:0x332b22,9)
    b.cyl(x-.027,2.117,.809,.237,.328,cream,18,.46,black)
    b.cyl(x-.027,2.45,.809,.403,.024,0xaa6424,18)
    for(let j=0;j<8;j++)b.ring(x+.019,2.479,.809,R(.04,.29),0xffd875,13,j*.613,j*.613+3.912)
    b.cyl(x-.113,2.486,.954,.096,.016,cream,10)
    for(let j=0;j<2;j++)b.rod([x+.218,2.434,.636],[x+.716,2.91+j*.16,.504],.026,0x543322)
  }
  for(const s of [-1,1]){
    b.box(6.874*s,.043,-.45,.458,6.952,7.69,0x48251e,0,black)
    for(let j=0;j<17;j++)b.box(6.481*s,.221,-3.432+j*.394,.266,6.629,.096,wood,0,black)
    b.cyl(s*5.914,4.028,3.442,.533,1.974,vermilion,18,.565,black)
    for(let j=0;j<16;j++)b.ring(s*5.914,4.148+j*.11,3.441,.573,0x861d0e,22)
    for(const y of [3.935,5.986])b.cyl(s*5.914,y,3.442,.358,.184,black,12)
  }
  b.box(0,6.356,-.431,15.329,.417,8.573,0x292124,0,black)
  roof(b,0,6.509,-.47,16.112,9.336,1.932,0x761e12)
  for(let j=0;j<4;j++){
    const x=(j-1.5)*2.116
    b.box(x,4.701,3.578,2.038,1.861,.195,0x7d241c,0,black)
    b.sign(Array.from('ラーメン')[j],x,5.609,3.695,1.52,1.488,{bg:'#752015',fg:'#f7deb0'})
  }
}

function flowerPots(b,x,z,n){
  for(let j=0;j<n;j++){
    const u=x+j*.632
    b.local([u,.032,z],3.512,0,()=>pot(b,0,0,0,b.rand(.25,.449)))
    for(let k=0;k<5;k++){
      const y=b.rand(.957,1.369),p=point(k*TAU/5,.244,y,u,z)
      b.rod(p,[p[0],y+.039,p[2]+.061],.091,j%2?cream:0xff6653,.103)
    }
  }
}
function garden(b){
  const R=b.rand
  for(let i=0;i<640;i++){
    const x=R(-7.86,7.88),z=R(-5.377,4.46)
    if(Math.abs(x)>4.486)b.tri([x,.026,z],[x+.141,.023,z],[x-.084,.213,z+.119],b.pick([0x545835,0x6c7346,0x807d56]))
  }
  for(const s of [-1,1]){
    b.box(s*5.934,.011,4.938,4.071,1.382,.423,stone,0,ink)
    for(let k=1;k<5;k++)b.line([3.976*s,.281*k,5.166],[7.934*s,.281*k,5.166],gray)
    for(let k=-3;k<4;k++)b.box(s*5.923+k*.52,1.033,5.178,.376,.139,.02,ink)
    b.box(5.928*s,1.376,4.96,4.17,.142,.596,steel,0,black)
    for(let i=0;i<4;i++)tree(b,s*b.rand(5.281,7.447),.021,b.rand(-5.071,2.368),b.rand(2.483,6.038),b.pick([0x354331,0x3d4f34,0x565733]))
  }
}
function gatepost(b,x,z,h){
  b.box(x,0,z,.781,h,.706,0xb7b4a8,0,black)
  b.box(x,h,z,.899,.196,.837,0x7a7570,0,black)
  b.box(x,h+.174,z,.341,.611,.342,0xffdf9f,0,black)
  b.box(x,h+.777,z,.465,.118,.458,ink,0,black)
}
function porch(b,x,w){
  b.box(x,2.776,2.155,w,.219,1.221,stone,0,black)
  for(let j=0;j<16;j++)b.box(x+w*(j/15-.5),2.989,2.717,.048,.962,.078,steel)
  b.box(x,3.934,2.717,w+.081,.11,.131,ink)
}
function washing(b,x,z){
  for(const d of [-1,1]){
    b.rod([x+2.753*d,0,z],[x+2.753*d,3.938,z],.069,steel)
    b.cyl(x+2.753*d,.048,z,.256,.224,stone,8,.217,ink)
  }
  b.rod([x-2.778,3.637,z],[x+2.778,3.637,z],.057,ink)
  for(let k=0;k<4;k++){
    const u=x+(k-1.5)*1.379,h=b.rand(1.12,2.186)
    b.box(u,3.593-h,z,1.221,h,.093,b.pick([0xd9dad9,0xd7bc93,0xf7eed5,0x9f382c,0x9eadb6]),0,0x635a52)
    for(const d of [-1,1])b.box(u+.393*d,3.528,z,.068,.258,.172,gold,0,black)
  }
}
export function home(b,id){
  const tatsuki=id==='arisawa',guest=id==='asano',ishida=id==='ishida',kojima=id==='kojima',old=id==='inoue-home'
  street(b,ishida?0xbdb6a3:0x979373)
  b.box(0,.018,.713,8.781,.04,9.171,0xada89b,0,steel)
  b.local([0,.041,-1.311],7.121,0,()=>residence(b,0,0,id))
  for(let j=0;j<6;j++)b.box(1.611,.072,2.312+j*.512,2.245,.029,.497,tint(stone,j%2?.897:1),0,gray)
  if(!old)garden(b)
  else{
    for(let k=-4;k<=4;k++){
      b.box(k*1.684,.061,4.883,1.686,1.328,.521,gray,0,black)
      for(let j=0;j<4;j++)b.box(k*1.684+.386*(j-1.5),.81,5.168,.242,.276,.011,0x313231)
    }
    for(const s of [-1,1]){
      for(let j=0;j<23;j++)b.box(s*6.512,.017,-4.171+.303*j,.195,2.238,.272,0x786349,0,black)
      for(const y of [.417,1.886])b.box(s*6.604,y,-.824,.184,.239,7.12,wood,0,black)
    }
    flowerPots(b,3.621,3.744,4)
    for(let j=0;j<13;j++)b.box(-3.365+.292*j,3.613,1.899,.283,1.771,.122,0x544b49,0,ink)
    tree(b,-5.346,.088,.591,6.251,0x443c34,true)
    b.local([5.466,.064,2.271],5.022,0,()=>aircon(b,0,0,0))
  }
  if(!guest)b.local([3.292,.067,2.279],3.422,0,()=>aircon(b,0,0,0))
  if(tatsuki){
    flowerPots(b,-4.047,4.023,4)
    b.local([-.752,-.224,3.421],5.12,.156,()=>bike(b,0,0))
    porch(b,-1.823,3.469)
    gatepost(b,3.873,4.879,1.92)
    b.box(3.851,1.039,5.276,.444,.681,.048,0x593928,0,black)
    b.sign('有沢',3.852,1.376,5.311,.341,.571,{vertical:true,fg:'#eee2c9',bg:'#543722'})
  }else if(guest){
    washing(b,-2.183,3.574)
    for(const x of [1.57,2.11,2.85]){
      for(const s of [-1,1])b.box(x+.104*s,.139,2.137,.181,.137,.461,x<2?0xd7ccb0:ink,x*.111,black)
    }
    b.local([4.12,-.137,4.587],5.458,-.27,()=>bike(b,0,0))
  }else if(kojima){
    porch(b,-.062,7.133)
    b.rod([2.266,8.35,-1.284],[2.266,9.773,-1.284],.061,ink)
    for(let i=-3;i<=3;i++){
      b.box(2.266+.378*i,9.181,-1.284,.044,.045,1.257-.13*i,steel)
    }
    b.box(2.266,9.143,-1.284,2.496,.068,.054,black)
    b.local([-2.174,-.131,4.144],5.162,-.222,()=>delivery(b,0,0))
    flowerPots(b,2.88,4.152,3)
  }else if(ishida){
    for(const s of [-1,1]){
      gatepost(b,s*3.621,4.948,2.13)
      fence(b,s*1.657,4.938,3.317,2.027)
      b.box(3.631*s,2.041,1.779,.458,2.927,.333,cream,0,black)
      for(let i=0;i<8;i++){
        const p=point(TAU*i/8,1.439,.17,5.618*s,-.514)
        b.cyl(...p,.574,1.21,0x43513b,9,.617,0x32402c)
      }
    }
    b.box(1.752,2.993,1.93,1.911,.135,.674,ink,0,black)
    b.box(1.761,2.832,1.933,2.298,.189,1.227,steel,0,black)
    b.box(-2.82,.33,3.071,2.994,.287,1.326,stone,0,black)
    flowerPots(b,-3.001,3.024,4)
  }
}
export function flooring(b,w,d){
  b.box(0,-.881,0,w,.883,d,wood,0,black)
  for(let i=0;i<32;i++){
    const x=w*((i+.5)/32-.5)
    b.box(x,.018,0,w/32-.009,.081,d,tint(0xbf936a,b.rand(.827,1.01)),0,0x734f37)
  }
}
function couch(b,x,z){
  b.box(x,.103,z,4.183,.553,1.517,0x494439,0,black)
  b.box(x,.639,z-.664,4.051,1.174,.29,0x5e533d,0,ink)
  for(const s of [-1,1]){
    b.box(x+s*.886,.621,z+.073,1.751,.299,1.212,0x977a54,0,black)
    b.box(x+s*1.922,.659,z,.397,.696,1.553,0x6b543a,0,black)
  }
}
function bass(b,x,z){
  b.box(x,.143,z-.491,3.027,2.477,1.071,0x272427,0,black)
  b.box(x,.251,z+.061,2.792,2.249,.139,0x3a3737,0,black)
  for(let j=0;j<39;j++)b.box(x,.319+j*.047,z+.143,2.593,.019,.032,black)
  for(let j=0;j<7;j++)b.cyl(x+(.326*j-.974),2.526,z+.349,.062,.092,gold,8)
  // Solid body with a waisted outline, four strings and a long fretboard.
  const ring=(a,d)=>[x+.704*cos(a)*(.83-.282*cos(5*a-PI/2)+.146*sin(a*3)),1.027+.92*sin(a),z+d]
  for(let j=0;j<76;j++){
    const a=TAU*j/76,h=a+TAU/76
    b.tri([x,1.027,z+.729],ring(a,.729),ring(h,.729),0xd78643)
    b.quad(ring(a,.729),ring(a,.481),ring(h,.481),ring(h,.729),0x6e271b,ink)
  }
  b.box(x,1.066,z+.701,.35,3.966,.141,0x3c2a1e,0,black)
  b.box(x,4.972,z+.714,.51,.691,.153,0xae6633,.041,black)
  for(let j=0;j<19;j++)b.box(x,1.734+j*.169,z+.781,.379,.023,.141,stone)
  for(let j=0;j<4;j++){
    b.box(x+(j-1.5)*.079,.733,z+.871,.021,4.71,.024,cream)
    b.box(x-.244,5.051+j*.162,z+.722,.262,.076,.101,stone,0,black)
  }
  for(let j=0;j<3;j++)b.box(x,.738+j*.256,z+.799,.661,.109,.111,ink,0,black)
}
function room(b,chad){
  const bg=chad?0x82776a:0xe5d9b8
  flooring(b,14.552,11.541)
  b.box(0,0,-5.604,14.534,6.512,.278,bg,0,black)
  const depth=chad?2.346:7.336,z=-5.589+depth/2
  b.box(-7.149,0,z,.263,6.523,depth,bg,0,black)
  b.box(0,6.479,-5.607,14.821,.241,.369,0x593b32,0,black)
  b.box(-7.148,6.472,z,.373,.246,depth+.174,0x593b32,0,black)
  b.box(-2.941,1.247,-5.286,6.195,4.145,.292,0x3e474a,0,black)
  for(let j=0;j<4;j++){
    const x=-2.911+(j-1.5)*1.473
    b.box(x,1.357,-5.116,1.388,3.951,.073,0xb3c7c9,0,black)
    for(let k=0;k<4;k++)b.line([x-.597,5.199-.373*k,-5.055],[x+.588,3.512-.373*k,-5.051],cream)
  }
  for(const s of [-1,1])for(let j=0;j<6;j++)b.box(-2.93+(3.181-.181*j)*s,.914,-4.807+.077*(j%2),.214,4.517,.24,tint(chad?0x434134:0xd79a5b,j%2?.89:1.13),0,0x58432e)
  b.box(-2.94,5.43,-4.789,7.026,.16,.194,wood)
  if(chad){
    b.box(4.2,.096,-4.64,4.414,1.32,1.405,0x332821,0,black)
    for(let i=0;i<24;i++)b.box(2.143+i*.178,.208,-3.92,.131,.956,.199,b.pick([cream,wood,gray,ink,0x884547]),0,black)
    b.box(4.189,1.439,-4.561,3.144,2.286,1.526,ink,0,black)
    b.box(4.123,1.723,-3.756,2.489,1.778,.183,0x41484f,0,black)
    for(const s of [-1,1])b.rod([4.202,3.689,-4.629],[4.202+s*.911,4.716,-4.938],.039,ink,.011)
    couch(b,-3.767,-3.142)
    b.box(-.608,.103,1.444,8.796,.114,5.491,0x424839,0,0x332718)
    for(let j=0;j<14;j++)b.box(-.608,.22,(j-6.5)*.398+1.446,8.756,.011,.044,0x6a705b)
    return
  }
  b.box(4.396,.032,-5.189,3.96,5.991,.394,wood,0,black)
  for(let l=0;l<5;l++){
    if(l!==3)b.box(4.378,.231+l*1.226,-4.641,4.105,.107,1.155,0x553522,0,black)
    for(let j=0;j<19;j++){
      if(l>=2&&l<=3&&j>4&&j<14)continue
      b.box(2.546+j*.197,.326+l*1.226,-4.69,.182,b.rand(.51,1.032),.852,b.pick([0x957243,cream,0x91626b,0x4f4445,0xd3c0a7,0x68584b]),0,black)
    }
  }
  couch(b,-3.78,-3.128)
  b.cyl(0,.121,.916,3.625,.086,0xd9c28d,52,3.624,black)
  b.band(0,.213,.916,3.236,.109,0xa05038)
}
export function bedroom(b,id){
  const chad=id==='sado'
  room(b,chad)
  if(chad){
    b.local([4.581,.033,.986],1.086,-.196,()=>bass(b,0,0))
    b.box(-1.785,.647,.889,3.72,.219,2.291,wood,0,black)
    for(const s of [-1,1])for(const d of [-1,1])b.box(-1.785+1.497*s,.193,.889+.748*d,.15,.491,.154,ink)
    b.cyl(-1.639,.884,.873,.319,.079,gold,22,.336,black)
    b.ring(-1.639,.97,.873,.253,0x573e24,22)
    for(let i=0;i<72;i++){
      const f=t=>[-1.557+1.197*sin(TAU*t),.931+.011*cos(PI*t),1.443-.481*cos(TAU*t)]
      b.rod(f(i/72),f((i+1)/72),.026,0x342d22)
    }
    b.local([-6.022,.136,.216],3.882,0,()=>pot(b,0,0,0,.769))
  }else{
    // The wall breaks out toward the viewer, leaving a view of the altar.
    for(let j=0;j<22;j++){
      const z=(j-10.5)*.52,h=6.412-5.731*Math.cos((j-10.5)*.132)
      b.box(7.131,.045,z,.293,h+b.rand(.016,.748),.519,0xb6aa93,0,0x796350)
      for(let k=0;k<6;k++)b.box(b.rand(4.423,7.645),.137,z,.298,b.rand(.08,.342),.298,stone,k*.45,0x635952)
    }
    b.cyl(.029,.211,1.139,.631,.777,0x59412d,9)
    b.cyl(.029,.989,1.139,2.092,.206,wood,44,2.095,black)
    for(let j=0;j<3;j++){
      const p=point(TAU*j/3,1.379,1.197,0,1.139)
      b.cyl(...p,.249,.221,cream,14,.454,black)
      b.cyl(p[0],p[1]+.218,p[2],.421,.019,0x9f5141,14)
    }
    b.box(4.312,2.824,-4.382,1.234,1.759,.152,black,0,gold)
    b.box(4.292,2.993,-4.292,.947,1.483,.04,0x6b7172,0,cream)
    for(const s of [-1,1])b.cyl(4.318+s*.767,2.871,-4.274,.109,.432,cream,9,.171,black)
    b.local([1.014,.088,-3.918],5.411,0,()=>pot(b,0,0,0,.699))
    for(const x of [-2.676,2.724])b.box(x,.213,1.887,1.528,.285,1.311,0xb55a3a,x*.094,0x66251a)
  }
}

function fountain(b){
  const R=b.rand
  b.cyl(0,.043,0,3.648,.464,0x918c80,52,3.691,black)
  b.cyl(0,.477,0,3.797,.273,0xe6decd,54,3.672,black)
  b.cyl(0,.748,0,3.219,.042,0x81a4b0,56,3.209,steel)
  b.cyl(0,.755,0,.613,1.886,0xb0ada5,15,.413,black)
  b.cyl(0,2.561,0,.653,.736,stone,32,2.201,black)
  b.cyl(0,3.254,0,2.282,.202,0xeae6d9,36,2.297,black)
  b.cyl(0,3.459,0,2.091,.032,0x91bfcb,39,2.075,steel)
  for(let i=0;i<42;i++){
    const a=TAU*i/42,h=R(1.186,2.316),r=R(.749,2.049)
    const q=t=>point(a,r*t,3.49+4*h*(1-t)*t)
    const l=t=>point(a,2.267+.519*t,3.486+.11*sin(PI*t)-2.713*t*t)
    for(let j=0;j<16;j++){
      b.rod(q(j/16),q((j+1)/16),.021,i%2?cream:0x8ab8cb,.013,4)
      if(i%4!==2)b.rod(l(j/16),l((j+1)/16),.044,i%3?cream:0x769ca9,.023,4)
    }
    const p=l(1)
    b.ring(p[0],.798,p[2],R(.071,.334),0xd4efee,16)
  }
}
function play(b){
  const red=0xbd3024
  for(const s of [-1,1])for(const d of [-1,1])
    b.rod([2.553+2.716*s,.041,-1.324+1.721*d],[2.553+2.716*s,4.635,-1.324],.123,red)
  b.rod([-.428,4.632,-1.324],[5.591,4.632,-1.324],.131,ink)
  for(const i of [-1,1]){
    const x=2.553+i*1.279
    for(const s of [-1,1]){
      const u=x+.712*s
      b.rod([u,4.612,-1.324],[u,1.031,-.426-.477*i],.037,ink)
      for(let j=0;j<12;j++)b.cyl(u,1.034+j*.305,-.426-.477*i-(.895-.477*i)*j/12,.069,.126,0x81653e,6,.062)
    }
    b.box(x,.879,-.426-.477*i,1.657,.222,.803,red,0,black)
  }
  for(const d of [-1,1]){
    const x=-3.111+.915*d
    b.box(x,.033,-1.861,.184,4.219,.197,steel,0,black)
    b.rod([x,4.178,-1.871],[x,4.182,-.508],.093,red)
    b.rod([x,4.182,-.508],[x,.956,3.918],.127,red)
    b.rod([x,3.273,-.632],[x,.38,3.697],.129,red)
    for(let j=0;j<14;j++)b.rod([x,3.257-.2*j,-.591+j*.309],[x,4.123-.223*j,-.495+j*.31],.037,red)
  }
  for(let j=0;j<8;j++)b.rod([-4.019,.261+j*.457,-1.861],[-2.192,.261+j*.457,-1.861],.067,gold)
  b.box(-3.116,3.173,-1.21,1.922,.149,1.533,steel,0,black)
  b.quad([-4,3.318,-.459],[-2.226,3.318,-.459],[-2.226,.378,3.786],[-4,.378,3.786],0xaabac1,black)
  b.box(-3.112,.278,4.146,1.903,.108,.86,0xaabac1,0,black)
  b.cyl(2.397,.027,3.188,2.338,.22,0x9c703b,12,2.368,black)
  b.cyl(2.397,.248,3.188,2.181,.05,0xdcc18d,12,2.177,black)
  b.cyl(3.178,.317,3.498,.311,.47,red,11,.387,ink)
}
export function gardenPark(b,id){
  const R=b.rand,playground=id==='yumisawa',bloom=id==='town-park'
  earth(b,{r:8.46,top:bloom?0x929570:0x99976f,depth:1.35,rock:0x2b2d29})
  b.cyl(0,.023,0,5.982,.029,bloom?0xb9b49f:playground?0xd6c499:0xb4b192,58,5.978,steel)
  for(let j=0;j<24;j++){
    const a=j*TAU/24,r=R(6.639,7.737)
    if(cos(a)<-.342)continue
    const p=point(a,r,.014),c=b.pick(bloom?[0xb78677,0xd4a086,0xf6c1ae,0xa05f4d]:[0x353f37,0x444e3d,0x68703c,0x2f3924])
    tree(b,...p,R(3.144,7.021),c)
    for(let k=0;k<25;k++){
      const u=point(a+R(-.14,.143),R(6.216,7.689),.044)
      b.rod(u,[u[0]+.089,u[1]+R(.261,1.123),u[2]],.218,tint(c,.842),.025)
    }
  }
  if(playground)play(b)
  else if(bloom){
    // Open pavilion, central table, bicycles under the trees.
    b.cyl(0,.066,-1.556,3.871,.394,wood,8,3.877,ink)
    for(let j=0;j<8;j++){
      const [x,,z]=point(j*TAU/8,3.489,0,0,-1.556)
      b.box(x,.448,z,.23,4.363,.247,wood,0,black)
    }
    b.cyl(0,4.788,-1.557,4.317,.191,wood,8,4.457,ink)
    b.cyl(0,4.967,-1.557,4.561,2.168,0x273b36,8,.14,black)
    for(let j=0;j<8;j++)b.rod(point(j*TAU/8,4.55,4.961,0,-1.557),[0,7.21,-1.557],.074,0x253630)
    b.cyl(0,.458,-1.472,.417,.973,wood,12,.266)
    b.cyl(0,1.403,-1.472,1.491,.23,0xa5764c,12,1.511,black)
    bench(b,0,-3.727)
    for(const s of [-1,1])b.local([s*2.263,-.209,4.42],4.253,.182*s,()=>bike(b,0,0))
    for(let j=0;j<467;j++){
      const [x,,z]=point(R(0,TAU),R(3.822,8.223))
      b.tri([x,.066,z],[x+.183,.066,z],[x+.068,.071,z+.121],0xffd8bf)
    }
  }else{
    fountain(b)
    bench(b,0,-4.946)
    for(const s of [-1,1])b.local([4.642*s,0,.551],1,s*PI/2,()=>bench(b,0,0))
    for(let j=0;j<52;j++){
      const a=TAU*j/52
      b.line(point(a,3.812,.079),point(a,5.957,.079),0x81816b)
    }
  }
  for(const s of [-1,1]){
    const x=s*5.747,z=3.267
    b.cyl(x,.037,z,.254,.48,ink,7,.174)
    b.cyl(x,.493,z,.083,3.707,0x2a3131,8,.053,black)
    b.cyl(x,4.176,z,.248,.701,0xffe7b3,6,.399,ink)
    b.cyl(x,4.871,z,.481,.39,0x303435,6,.037,black)
    flowerPots(b,x-.735,z+1.292,3)
  }
  const name=playground?'弓沢児童公園':bloom?'空座ふれあい公園':'椿台公園'
  for(const u of [-1.061,1.061])b.box(3.635+u,.018,6.007,.136,1.456,.162,wood,0,black)
  b.box(3.635,.643,6.007,3.249,.812,.262,wood,0,black)
  b.sign(name,3.635,1.045,6.16,2.977,.637,{bg:'#603a29',fg:'#fff8e5'})
}

export function dojo(b){
  flooring(b,15.72,11.216)
  for(let i=-4;i<5;i++)for(let j=-1;j<=1;j++){
    b.box(i*1.586,.104,.5+j*2.978,1.571,.142,2.963,(j+i)%2?0xb5a47a:0xd5c499,0,wood)
    b.box(i*1.586+.735,.248,.5+j*2.978,.061,.014,2.963,0x283633)
  }
  b.box(0,.041,-5.184,15.677,6.212,.326,0xc5b28f,0,black)
  for(let j=-3;j<=3;j++){
    const x=j*2.167
    b.box(x,.016,-4.937,.294,6.407,.46,0x453323,0,black)
    if(Math.abs(j)>1){
      b.box(x-.873,.543,-4.988,1.542,4.42,.147,cream,0,black)
      for(let k=1;k<9;k++)b.box(x-.87,.523+k*.531,-4.88,1.526,.053,.08,wood)
      for(let k=-1;k<=1;k++)b.box(x-.87+k*.393,.543,-4.877,.046,4.42,.081,wood)
    }
  }
  for(const y of [.128,5.013,6.249])b.box(0,y,-4.923,15.984,.287,.48,0x473028,0,black)
  b.box(0,.067,-4.339,5.363,.759,1.993,0x6e4029,0,black)
  b.box(0,.9,-4.469,2.221,4.124,.171,cream,0,black)
  b.sign('空手道',0,3.081,-4.341,1.43,3.657,{vertical:true,bg:'#eee2c6'})
  b.box(0,5.088,-4.711,5.422,1.363,.256,0x3d291e,0,black)
  b.sign('風臨会館',0,5.804,-4.559,4.115,1.118,{bg:'#3a2219',fg:'#efdfbd'})
  for(const s of [-1,1]){
    const x=7.334*s
    for(let i=-2;i<=2;i++)b.box(x,.069,2.054*i,.422,5.461,.388,0x4a2f24,0,black)
    b.box(x,5.367,0,.519,.414,10.686,wood,0,black)
    for(let k=0;k<3;k++){
      const z=.838*(k-1)-1.4
      b.box(s*5.994,.253,z,1.347,.182,.672,0x78302d,0,black)
      b.box(s*5.995,.429,z,.517,.071,.74,ink,0,black)
    }
    for(let i=0;i<2;i++){
      const x=1.415*s+(i-.5)*.556,z=2.543+(i===0?.091:-.148)
      b.cyl(x,.258,z,.324,.477,s===1?0x304a66:0x8b281f,9,.396,black)
      b.cyl(x,.723,z,.383,.183,s===1?0x304a66:0x8b281f,9,.229,black)
      b.box(x,.252,z+.336,.553,.356,.353,cream,0,black)
    }
  }
  b.band(0,.273,.06,3.774,.092,0x984435,62)
}
export function warehouse(b){
  street(b,0xa5a29a)
  for(let j=-1;j<=1;j++){
    const x=j*4.794,h=4.917
    b.box(x,.026,-1.044,4.781,h,7.825,0x878480,0,black)
    for(let i=0;i<37;i++)b.box(x+(i-18)*.129,.045,2.885,.044,h,.083,0x615d58)
    b.box(x,.071,2.964,3.581,3.61,.098,0x19191d,0,black)
    for(let k=0;k<20;k++){
      const y=3.52-k*.174
      if(j===0&&k>6)continue
      b.box(x,y,3.064,3.455,.163,.104,0x706c69,0,0x3d3834)
    }
    for(let k=-2;k<=2;k++){
      b.box(x+k*.739,3.881,2.953,.681,.757,.131,0x282b30,0,black)
      if(k%2===0)b.tri([x+k*.739-.341,4.61,3.04],[x+k*.739-.34,3.9,3.04],[x+k*.739+.24,4.62,3.04],0x7a888c)
    }
    // Saw-tooth industrial roof.
    const p=(s,d)=>[x+2.437*s,h,d*4.011-1.037],q=d=>[x+.73,h+2.076,d*4.011-1.037]
    for(const s of [-1,1]){
      b.tri(p(-1,s),p(1,s),q(s),0x615f5c,black)
      b.quad(p(s,1),p(s,-1),q(-1),q(1),0x3a4246,black)
      for(let k=1;k<15;k++)b.rod(p(s,k/7.5-1),q(k/7.5-1),.031,0x252b33)
    }
    b.box(x,4.79,3.092,4.852,.177,.454,0x383536,0,black)
  }
  overhead(b,-.03,-4.857,13.862,8.497,.772)
  for(let i=0;i<6;i++){
    const x=i<3?-6.083+i:2.671+i*.538
    b.cyl(x,.019,4.081,.465,1.402,i%3?0x734439:0x495963,18,.464,black)
    for(let j=0;j<3;j++)b.cyl(x,.14+j*.551,4.081,.481,.109,ink,16,.479)
  }
  for(const x of [-2.242,2.242]){
    b.cyl(x,.061,3.676,.139,1.761,0xd39d2b,8,.129,black)
    for(let i=0;i<4;i++)b.cyl(x,.149+i*.414,3.676,.149,.166,ink,8,.148)
  }
  for(let j=0;j<29;j++){
    const x=b.rand(-6.549,7.371)
    b.box(x,.038,b.rand(3.363,5.786),b.rand(.049,.633),.057,.239,0x645a53,j,0x393a35)
  }
}
