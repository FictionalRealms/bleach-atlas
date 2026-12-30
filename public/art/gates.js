import {TAU,PI,cos,sin,point,tint,mix,black,cream,vermilion} from './ink.js'
import {earth,roof,hall,gate,pagoda,tree,mountain,dots} from './forms.js'
import {soul} from './cities.js'

const paper=0xf8f5e9,dark=0x282529,slate=0x33333c,sand=0xe9dabb,brass=0xc19552,wood=0x56372c
// The gate names and direction are given. The motifs and pigments are the
// atlas's own key, echoed on the road, the lintel and the seal.
const gates={
  west:['白道門',0xe9dcc5,0x4a4241,0x4a4a34],
  north:['黒陵門',0x20232b,0xc5b493,0x22262b],
  east:['青流門',0x235364,0x91bebe,0x455749],
  south:['朱洼門',0x9e2c1b,0xdc9767,0x923523]
}
function rampart(b,s){
  const R=b.rand
  for(let i=0;i<7;i++){
    const x=s*(3.777+.884*i),z=-.141-.037*(x*x-13),a=-.068*x
    b.box(x,0,z,.996,5.416,1.214,paper,a,0x8e8c82,.92)
    for(const h of [.136,.379,5.024])b.box(x,h,z,1.057,.141,1.31,0xcfc6b6,a,0x8e8b81,.82)
    b.box(x,5.189,z,1.046,.221,1.495,slate,a,black)
    b.box(x,5.412,z,1.128,.138,1.648,black,a,black)
    b.box(x,5.557,z,1.057,.108,1.382,0x716960,a,black)
    if(i%3===1){
      b.box(x,0,z,.394,5.61,1.613,cream,a,0x45413e,.84)
      roof(b,x,5.601,z,.729,1.922,.391,dark,a)
    }
    for(let j=0;j<6;j++){
      const p=[x+R(-.374,.394),R(.529,4.891),z+.678]
      b.line(p,[p[0]+.037,p[1]-.178,p[2]],0xb5b2ab)
    }
  }
}
function littleDoor(b,x,y,z){
  b.box(x,y,z,1.217,2.029,.108,dark,0,black)
  b.box(x,y+.061,z+.087,.972,1.821,.18,wood,0,black)
  for(let i=0;i<6;i++)b.box(x-.391+i*.153,y+.14,z+.199,.03,1.665,.041,0x2c2526)
  for(const h of [.19,1.54,1.9])b.box(x,y+h,z+.246,1.195,.085,.073,black)
  b.box(x+.273,y+.813,z+.258,.117,.161,.157,brass,0,black)
}
function lintel(b,key){
  const [name,c,trim]=gates[key],up=key==='west'?.973:.042
  b.box(0,up,-.061,6.671,5.316-up,1.029,0xe1d4bc,0,black)
  for(let i=-6;i<=6;i++)b.box(.475*i,up,.491,.456,5.284-up,.263,c,0,0x4d433c,.83)
  for(const x of [-3.246,3.246]){
    b.box(x,0,.116,.786,6.066,1.964,dark,0,black)
    for(const t of [-1,1])b.box(x+.313*t,.374,1.102,.046,5.657,.076,trim)
    for(const y of [.021,.391,4.159,5.474])b.box(x,y,.138,.945,.291,2.131,0x171519,0,black)
    for(let i=0;i<4;i++)b.cyl(x,.713+i*.937,1.15,.113,.119,brass,8)
    b.box(x*1.191,1.111,.471,.451,2.686,.273,c,0,black)
    b.box(x*1.19,1.214,.614,.253,2.003,.047,trim)
    b.box(x*1.191,3.314,.611,.169,.22,.049,trim)
  }
  for(const y of [up+.203,3.071,4.375,5.311]){
    b.box(0,y,.667,6.127,.286,.229,dark,0,black)
    b.box(0,y+.069,.792,6.131,.038,.024,trim)
    for(let j=-7;j<=7;j++)b.rod([.389*j,y+.173,.813],[.389*j,y+.173,.934],.068,j%2?brass:0x49484d,.047,6)
  }
  littleDoor(b,key==='west'?-1.217:1.549,up+.031,.684)
  // Pinions and winding drums, with the west gate raised just off the road.
  for(const s of [-1,1]){
    b.rod([s*2.71,4.795,.398],[s*2.71,4.795,1.222],.443,black,.398,11)
    b.rod([s*2.71,4.795,1.216],[s*2.71,4.795,1.297],.282,brass,.287,11)
    for(let i=0;i<14;i++){
      const h=up+.416+(4.225-up)*i/14
      b.box(s*2.71,h,1.061,i%2?.113:.222,.286,i%2?.222:.11,0x3e3431,0,black)
    }
    b.box(s*2.713,up+.127,.788,.432,.339,.79,dark,0,black)
  }
  b.box(0,5.527,0,8.079,.582,1.96,0x2b2421,0,black)
  for(let i=-13;i<=13;i++)b.box(i*.292,5.977,0,.162,.191,2.865,wood,0,black)
  roof(b,0,6.166,.021,8.835,3.48,1.057,slate,0,.231)
  b.box(0,4.617,1.116,2.98,1.366,.329,dark,0,brass)
  b.box(0,4.733,1.298,2.724,1.143,.075,brass,0,black)
  b.sign(name,0,5.334,1.351,2.547,.968,{bg:'#1b1a1a',fg:'#ecc884'})
}
function lantern(b,x,z){
  b.box(x,.043,z,.593,.21,.57,dark,0,black)
  b.box(x,.221,z,.264,1.687,.244,wood,0,black)
  b.box(x,1.663,z,.571,.744,.599,0xffdc8a,0,black)
  for(const s of [-1,1])b.box(x+s*.27,1.671,z+.301,.059,.762,.052,black)
  roof(b,x,2.409,z,.98,1.022,.336,slate)
}
export function entrance(b,key){
  const R=b.rand,wall=key==='wall'
  if(wall)key='west'
  const north=key==='north',south=key==='south',east=key==='east'
  earth(b,{r:9.53,depth:2.161,rough:.047,top:north?0xcdc7b9:east?0xa8a38d:0xd1bd99,rock:0x393438,facets:84})
  for(const s of [-1,1]){
    rampart(b,s)
    for(let i=0;i<4;i++){
      const x=s*(1.81+i*1.528)
      hall(b,x,.058,-3.607+i*.363,1.594,1.313,1.529,2,slate,s*.209)
      if(!i||i===2)pagoda(b,x,.057,-6.148,2.291,i===2?5:4,slate)
    }
    for(let i=0;i<8;i++){
      const x=s*R(5.419,8.616),z=R(1.126,5.063)
      if(Math.hypot(x,z)>9)continue
      if(i%3===0||north)mountain(b,x,.022,z,R(.593,1.716),R(.51,north?3.66:1.271),north?0x464343:0x797163,10)
      else tree(b,x,.046,z,R(1.226,3.638),gates[key][3])
    }
    lantern(b,s*3.31,2.11)
    lantern(b,s*3.19,6.473)
  }
  for(let j=0;j<14;j++){
    const z=j*.824-2.053
    for(let k=-3;k<=3;k++){
      if(east&&z>2.885&&z<6.749)continue
      b.box(k*.762,.019,z,.754,.036,.809,tint(sand,R(.906,1.041)),0,0x8e8376)
    }
  }
  lintel(b,key)
  if(east){
    b.box(0,.057,4.544,14.211,.041,3.537,0x658994,.018,black)
    for(let j=0;j<17;j++){
      const z=2.677+j*.237,y=.341*sin(PI*j/16)
      b.box(0,.105+y,z,3.771,.116,.228,wood,0,black)
      for(const s of [-1,1]){
        b.box(1.782*s,1.078+y,z,.099,.081,.269,vermilion)
        if(j%2===0)b.box(1.782*s,.179+y,z,.099,1.058,.112,vermilion,0,black)
      }
    }
    for(let j=0;j<75;j++){
      const x=R(-6.818,6.73),z=R(3.31,6.07)
      b.line([x,.121,z],[x+.55,.121,z],0xb6d1d0)
    }
  }else if(south){
    for(const s of [-1,1]){
      gate(b,0,.086,5.585+s*1.449,4.47,0,0xb92012)
      for(let j=0;j<27;j++){
        const p=[s*R(1,5.71),R(.186,4.97),R(1.716,6.17)]
        b.tri(p,[p[0]+.147,p[1]+.072,p[2]],[p[0]+.259,p[1]-.021,p[2]+.114],vermilion)
      }
    }
  }else if(north){
    for(let i=0;i<321;i++){
      const p=point(R(0,TAU),R(1.551,9.13),R(.25,7.85))
      b.line(p,[p[0]+.157,p[1]+.079,p[2]+.027],0xfffaf2)
    }
  }else{
    for(let j=0;j<30;j++){
      const p=point(R(-1.881,1.883),R(.19,2.188),.083,.39,5.173)
      b.line([.39,.081,5.173],p,0x6c5044)
      b.cyl(...p,.116,R(.049,.297),0x827966,4,.116,black)
    }
  }
  dots(b,0,-1.24,0,9.786,2.492,black,157)
}

export function shield(b){
  const R=b.rand
  b.local([0,0,0],.829,.264,()=>soul(b))
  // An open meridian section delineates the hemisphere below ground.
  const r=5.442
  for(let j=0;j<36;j++){
    const a=j*TAU/36
    const path=[]
    for(let i=0;i<=50;i++){
      const t=(i/50-.5)*PI
      path.push(point(a,r*cos(t),r*sin(t)))
    }
    b.path(path,j%9===0?vermilion:0x8d7362)
  }
  for(let i=-9;i<=9;i++){
    const a=i*.1547
    b.ring(0,sin(a)*r,0,cos(a)*r,i===0?vermilion:0xa48669,90)
  }
  for(let i=0;i<783;i++){
    const a=R(0,TAU),t=R(-1.529,1.526),d=r*cos(t)
    const p=point(a,d,r*sin(t))
    b.tri(p,point(a+.031,d,r*sin(t)),point(a+.044,d-.054,r*sin(t)+.076),i%6?0x8d715c:0xeb482b)
  }
  const pos=[-3.09,4.083,1.913]
  b.cyl(...pos,.159,.294,vermilion,7,.083)
  for(let i=0;i<14;i++){
    const a=TAU*i/14
    const from=[-8.12+cos(a)*.201,6.77+sin(a)*.293,3.2+sin(a)*.133]
    const to=[pos[0]+cos(a)*.127,pos[1]+sin(a)*.152,pos[2]+sin(a)*.129]
    b.rod(from,to,.013,vermilion,.032)
  }
  for(let j=0;j<49;j++){
    const p=point(R(0,TAU),R(.33,1.677),pos[1]+R(-1.056,1.119),pos[0],pos[2])
    b.tri(pos,mix(pos,p,.91),[p[0]+.063,p[1],p[2]+.068],j%3===0?vermilion:0x222326)
  }
}

// Looking over the sill toward the hill is the key spatial fact of this cell.
// A broken cylinder keeps the interior readable from the outside as well.
export function cell(b){
  const R=b.rand
  const r=5.511,n=64
  b.cyl(0,-1.782,0,5.347,1.209,cream,64,5.61,0x776f6b)
  b.cyl(0,-.773,0,5.863,.472,dark,64,5.893,black)
  b.cyl(0,-.271,0,5.704,.302,paper,64,5.61,0x9f9383)
  for(let j=-5;j<=5;j++){
    const d=Math.sqrt(5.39**2-j*j)
    b.line([j,.045,-d],[j,.045,d],0xc3b9a9)
    b.line([-d,.046,j],[d,.046,j],0xc3b9a9)
  }
  for(let j=-21;j<22;j++){
    const a=j*TAU/n,d=a+TAU/n,c=tint(cream,R(.903,.993))
    const panel=(y,h,color=c,offset=0)=>{
      const p=(u,t)=>point(u,r+offset,t)
      const q=(u,t)=>point(u,r-.486-offset,t)
      b.quad(p(a,y),p(d,y),p(d,y+h),p(a,y+h),color)
      b.quad(q(a,y),q(d,y),q(d,y+h),q(a,y+h),color)
      b.quad(q(a,y+h),q(d,y+h),p(d,y+h),p(a,y+h),color,0x9b9183)
      for(const u of [a,d])b.quad(p(u,y),p(u,y+h),q(u,y+h),q(u,y),tint(color,.68))
    }
    panel(0,1.617)
    if(j<-9||j>=9){
      panel(1.617,3.091)
      if(j%4===1)b.rod(point(a,r-.507,1.525),point(a,r-.507,4.869),.049,0x8b867e)
    }else if(j%3===0){
      b.rod(point(a,r-.189,1.609),point(a,r-.189,4.782),.049,0x2b2928)
    }
    panel(4.708,.924)
    panel(.083,.176,dark,.063)
    panel(1.571,.129,0x766961,.072)
    panel(4.656,.119,slate,.075)
    panel(5.528,.363,dark,.147)
    panel(5.89,.129,0xc9c2ac,.099)
    if(j%4===0)for(const y of [.43,5.173])b.line(point(a,r-.498,y-.15),point(a,r-.498,y+.137),0x595451)
  }
  // A folded futon, sandals, a cup and a letter.
  b.local([-2.68,.056,-.736],1,.517,()=>{
    b.box(0,0,0,1.982,.167,3.74,0xd1c19f,0,0x635f52)
    for(let j=0;j<4;j++)b.box(0,.169+j*.198,.267,1.945,.191,1.734,j%2?0xeee5d5:0xd8d0b9,0,0x817764)
    b.box(0,.198,-1.334,1.348,.374,.651,0xf5efd9,0,0x968c76)
    for(const x of [-.286,.286]){
      b.box(x,.043,2.536,.368,.144,.741,wood,0,black)
      for(const s of [-1,1])b.rod([x+s*.16,.171,2.436],[x,.352,2.677],.022,black)
    }
  })
  b.local([2.314,.052,.914],1,.131,()=>{
    for(const s of [-1,1])for(const t of [-1,1])b.box(s*.891,0,t*.571,.107,.693,.111,dark)
    b.box(0,.615,0,2.192,.17,1.578,wood,0,black)
    b.cyl(.521,.802,0,.192,.442,paper,12,.231,dark)
    b.cyl(.521,1.239,0,.196,.021,0x78673e,12)
    b.box(-.413,.811,.23,.931,.036,.561,cream,-.131,black)
    b.box(-.351,.849,.184,.136,.027,.158,vermilion)
  })
  // A high scaffold in the distance. The apparent distance is compressed to
  // preserve the sightline from the window, even at the starting angle.
  b.local([2.043,.587,-9.861],.564,.055,()=>{
    b.cyl(0,-3.545,0,4.422,3.651,0xaaa08a,22,3.047,black)
    b.cyl(0,.058,0,3.074,.258,sand,22,3.372,black)
    for(let i=0;i<18;i++)b.cyl(...point(i*TAU/18,3.033,.298),.042,.417,black,5)
    b.box(-.621,.313,0,.189,3.372,.148,black)
    b.box(-.621,3.079,0,2.394,.18,.146,black)
    for(const s of [-1,1])b.box(-.621+1.073*s,2.879,0,.166,.607,.156,black)
    b.cyl(1.162,.277,0,.069,3.797,vermilion,7)
    b.cyl(1.162,4.022,0,.261,.778,black,7,.011)
  })
  dots(b,0,-1.474,0,6.556,1.089,0x857d72,119)
}
