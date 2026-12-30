// Vertical sections of the Royal Realm. The palanquin, the seventy-two
// layers and the breach share a common axis at entirely different scales.
import {TAU,PI,cos,sin,point,tint,black,cream,vermilion} from './ink.js'
import {hall,gate,pagoda,dots} from './forms.js'
import {shadow} from './palaces.js'
const gold=0xd49530, brass=0x8d4b15, ink=0x2b2122, sun=0xffd577, sand=0xe3c99e

function distantCity(b,r,ice=false){
  const R=b.rand
  b.cyl(0,-3.247,0,r*.79,.377,ice?0x1e2943:ink,56,r)
  b.cyl(0,-2.87,0,r,.184,ice?0x7f91a4:0xc7b297,56,r,black)
  if(ice){
    b.local([0,-2.678,0],r*.097,0,()=>shadow(b,'invasion'))
    return
  }
  b.cyl(0,-2.695,0,r*.606,.288,cream,48,r*.59,ink)
  b.cyl(0,-2.701,0,r*.541,.284,sand,48,r*.547)
  for(let i=0;i<305;i++){
    const a=i*2.399963,radius=r*Math.sqrt((i+8)/321)
    if(Math.abs(radius-r*.586)<.323||Math.abs(sin(a*2))<.1)continue
    const [x,,z]=point(a,radius)
    hall(b,x,radius>r*.61?-2.68:-2.398,z,r*.079,r*.063,R(.114,.349),i%8?1:2,b.pick([0x453738,0x594743,0x29262a]),a)
  }
  for(let j=0;j<4;j++){
    const a=j*PI/2
    gate(b,...point(a,r*.595,-2.711),1.127,a)
    for(const s of [-1,1])b.cyl(...point(a+s*.185,r*.596,-2.641),.118,.689,ink,8)
  }
  pagoda(b,-.516,-2.39,-.383,.749,3)
  b.cyl(.448,-2.398,.227,.351,1.199,cream,14,.3,ink)
  b.cyl(.448,-1.213,.227,.333,.243,ink,14,.011)
}
function wind(b,bright=false){
  const R=b.rand
  for(let j=0;j<146;j++){
    const a=R(0,TAU),r=R(1.53,8.779),y=R(-1.072,9.98)
    const h=R(.23,2.73)
    const c=bright?b.pick([0xffac5c,cream,0x8f97b1]):b.pick([0xb99759,0xdbb872,0xccbda3])
    b.line(point(a,r,y),point(a,r,y+h),c)
    if(j%8===0)b.rod(point(a,r,y),point(a,r,y+h*.7),.024,c,0)
  }
}

export function palanquin(b){
  b.cyl(0,.44,0,1.782,7.736,cream,52,1.782,ink,.74)
  for(const y of [.321,.51,.776,7.628,7.891,8.162]){
    b.cyl(0,y,0,1.844,.147,y===.51||y===7.891?gold:ink,56,1.836,black)
  }
  b.cyl(0,8.311,0,1.773,.298,cream,52,1.671,ink)
  for(let j=0;j<14;j++){
    const a=TAU*j/14
    b.rod(point(a,1.78,.887),point(a,1.78,7.667),.038,brass)
    for(const y of [1.056,7.413])b.rod(point(a-.06,1.791,y),point(a+.06,1.791,y),.041,ink)
  }
  b.cyl(0,8.613,0,.963,.138,ink,12,.88,gold)
  b.cyl(0,8.759,0,.634,.047,0x882310,12,.612)
  b.box(0,1.107,1.742,1.227,4.188,.178,ink,0,gold)
  b.box(0,1.279,1.842,.885,3.84,.079,0xa43c21,0,sun)
  b.sign('天柱輦',0,3.244,1.886,.719,3.207,{vertical:true,fg:'#fff8c7',bg:'#9c3216'})
}

export function tenchuren(b){
  const R=b.rand
  distantCity(b,7.744)
  palanquin(b)
  wind(b)
  for(let i=0;i<27;i++){
    const r=2.458+i*.24,y=.23+1.911*Math.sin(i*.262)+i*.197
    const a=R(0,TAU)
    b.band(0,y,0,r,i%5===0?.145:.041,i%4?gold:brass,61,a,a+R(.725,3.537))
    b.ring(0,y-.188,0,r+.12,0xb05427,61,a+.142,a+R(.725,3.537))
  }
}
function lantern(b,x,y,z,s){
  b.cyl(x,y,z,s*.029,s*1.08,sand,24,s*.788,brass)
  b.cyl(x,y+s*1.08,z,s*.788,s*1.72,cream,24,s*.788,brass,.707)
  b.cyl(x,y+s*2.8,z,s*.788,s*1.08,cream,24,.01,brass)
  for(let j=0;j<13;j++){
    const a=TAU*j/13
    b.rod(point(a,s*.781,y+s*1.07,x,z),point(a,s*.782,y+s*2.81,x,z),s*.041,ink)
  }
  for(const h of [1.08,2.8])b.cyl(x,y+h*s,z,s*.829,.059*s,brass,24,s*.856,gold)
}
export function barriers(b,id){
  const R=b.rand,breach=id==='return'
  distantCity(b,7.621,breach)
  if(!breach){
    lantern(b,0,7.592,0,.996)
    for(let i=0;i<5;i++){
      const [x,y,z]=point(i*TAU/5+.186,2.7,8.228)
      b.cyl(x,y,z,.2,.32,sand,24,.849,brass)
      b.cyl(x,y+.324,z,.866,.115,cream,24,.821,brass)
      pagoda(b,x,y+.436,z,.623,i===2?3:2)
    }
  }
  // Six stacks of twelve. The bright cut runs through every stack on
  // the invasion side. These are spaced for reading and carry no scale.
  for(let j=0;j<72;j++){
    const group=Math.floor(j/12),n=j%12
    const y=.028+.101*j+group*.149
    const r=6.893-.0337*j+.153*cos(j*.088)
    const a=breach?R(.074,.375):.314,f=PI-.16-a,t=PI-.16+a
    const red=breach?0xffae78:0xa74729
    const c=n===0?red:breach?0xbccadd:0x966b38
    const v=breach?.9+.7*sin(j*.11):.093
    const r0=breach?1.342+v*.577:.085
    b.ring(0,y,0,r,c,96,t,f+TAU)
    for(const u of [t,f])b.line(point(u,r,y),point(u,r0,y),c)
    if(n===0||n===11){
      b.band(0,y,0,r,.331,n===0?red:breach?0xeef4ff:gold,96,t,f+TAU)
      b.band(0,y,0,r0+.642,.637,n===0?red:gold,61,t,f+TAU)
      for(let k=0;k<22;k++){
        const h=k*TAU/22
        if(cos(h)<-.83)continue
        b.rod(point(h,r+.153,y),point(h,r-.428,y),.023,c)
      }
    }
    if(breach){
      const h=R(0,TAU),d=R(1,4.659)
      b.tri(point(h,d,y),point(h+.094,d+.22,y),point(h+.163,d-.739,y+.731),b.pick([0xff9568,0xff6436,0xfbf6ed]))
    }
  }
  if(!breach){
    b.rod([0,-1.317,0],[0,8.36,0],.129,gold,.029)
    for(let i=0;i<4;i++){
      const a=PI*.5*i+.644
      b.rod(point(a,2.253,-1.742),point(a,1.385,8.016),.052,ink,.039)
    }
  }else{
    for(let i=0;i<16;i++){
      const t=i*TAU/16
      b.rod(point(t,.117,-.378),point(t,R(.677,1.718),R(9.162,11.739)),i%3?.083:.192,i%2?0xff5421:0xffdca8,.006,5)
    }
    b.rod([0,-1.04,0],[0,12.56,0],.511,cream,.002,12)
    wind(b,true)
  }
}


export function chamber(b){
  const R=b.rand
  b.cyl(0,-1.231,0,7.339,.973,0x453139,60,8.207,brass)
  b.cyl(0,-.253,0,8.167,.267,cream,60,8.244,brass,.83)
  for(const r of [2.939,3.661,6.1,6.365,7.83,8.107])b.band(0,.022,0,r,.091,brass)
  for(let i=0;i<36;i++){
    const a=i*TAU/36,f=(i+1)*TAU/36
    b.line(point(a,3.68,.033),point(a,8.19,.033),gold)
    if(cos(a)<-.464)continue
    b.quad(point(a,7.758,0),point(f,7.758,0),point(f,7.758,8),point(a,7.758,8),i%3?0xf3e3bf:0xe4c18a)
    for(const y of [.036,.319,6.891,7.521,7.937])b.rod(point(a,7.666,y),point(f,7.666,y),.111,y===.319?ink:brass)
    b.rod(point(a,7.653,.097),point(a,7.653,7.912),.046,0x97703c)
    if(i%3===0){
      const [x,,z]=point(a,6.849)
      b.cyl(x,.046,z,.474,8.247,0xfff7e0,18,.388,brass,.73)
      for(const y of [.098,.561,6.531,7.204,7.873])b.cyl(x,y,z,.529,.316,y===6.531?ink:gold,18,.55,brass)
    }
  }
  for(let i=0;i<5;i++)b.cyl(0,.038+i*.269,0,2.898-i*.268,.267,cream,32,2.9-i*.268,brass)
  b.cyl(0,1.39,0,1.597,.125,ink,32,1.379,gold)
  b.band(0,1.527,0,1.237,.092,gold,36)
  // The four cables are recorded. The cut of the seal is interpretive.
  for(let i=0;i<4;i++){
    const a=PI*.5*i+.764
    const p=point(a,1.549,6.616),q=point(a,6.763,8.144)
    b.rod(p,q,.038,ink,.047)
    b.rod(point(a,1.43,6.552),point(a,1.831,6.686),.124,brass,.091)
    b.rod(point(a,6.461,8.073),point(a,6.89,8.223),.123,gold,.187)
  }
  const bands=[[.02,1.711],[1.118,2.472],[1.641,3.143],[1.69,6.656],[1.04,7.847],[.014,8.306]]
  for(let i=0;i<12;i++){
    const c=[0x6abee7,0xcafdfd,0x5397cc,0x124f97,0x053e91,0x106bbc,0x379eda,0x0f649c,0x539abd,0x9ce4f7,0x78d4ee,0x155ca2][i]
    for(let j=0;j<bands.length-1;j++){
      const v=(h,u)=>point(u*TAU/12+(h===1?.077:0),...bands[h])
      const a=v(j,i),d=v(j,i+1),e=v(j+1,i+1),f=v(j+1,i)
      b.tri(a,d,e,tint(c,.728+j*.097))
      b.tri(a,e,f,tint(c,.603+j*.172))
      b.line(a,f,0x468bb7)
      if(j===2&&i%3===0)b.tri(a,point((i+.165)*TAU/12,1.622,3.1),f,0xc2f1fb)
    }
  }
  for(let j=0;j<139;j++){
    const a=R(0,TAU),r=R(1.768,3.426),y=R(.851,8.169)
    b.line(point(a,r,y),point(a,r,y+R(.042,.32)),b.pick([0x176aa7,0xf9e6b7,gold]))
  }
  dots(b,0,3.312,0,8.161,7.159,brass,147)
}

function pearl(b,x,y,z,r,light,dark){
  const v=(t,a)=>point(a,r*sin(t),y+r*cos(t),x,z)
  for(let i=0;i<48;i++){
    const a=i*TAU/48,f=a+TAU/48
    for(let k=0;k<24;k++){
      const t=k*PI/24,u=t+PI/24
      const d=cos(a-3.856)*sin(t)*.639+cos(t)*.662
      const c=d>.635?cream:d>.239?light:d>-.111?tint(light,.829):d>-.349?tint(dark,1.36):dark
      b.quad(v(t,a),v(t,f),v(u,f),v(u,a),c)
    }
  }
}
export function sea(b){
  const R=b.rand
  const ripples=(a,r)=>.214*sin(4*r+a*2)+.241*cos(6*a+.687*r)+.139*sin(13*a-1.843*r)-.73*Math.exp(-r*r*.3)
  const p=(a,r)=>point(a,r,ripples(a,r))
  for(let i=0;i<144;i++){
    const a=i*TAU/144,f=a+TAU/144
    for(let j=1;j<=45;j++){
      const r=j*.21,s=r-.21,h=ripples(a,r),d=h-ripples(a,s)
      const col=r<2.54?0x0b2d3c:d>.102?0xf3ffff:d>.023?0x86c4c8:d>-.06?0x3b8997:d>-.099?0x1c6276:0x0d374b
      const v=p(a,r),w=p(f,r)
      b.quad(v,w,p(f,s),p(a,s),tint(col,.697+.323*(r/9)+R(-.123,.094)))
      if(j%5===0||d>.129)b.line(v,w,d>.037?0xe7fffe:0x002a3d)
      if(j===45)b.tri(v,w,point(a,.571,-1.845),i%8?0x143441:0x28516b)
    }
  }
  const worlds=[[-4.575,2.539,1.124,1.452,0xc6ecec,0x13536c],[.559,5.931,-1.524,2.228,0xffdf90,0x952c21],[4.68,2.279,1.268,1.487,0xc8dfed,0x14283f]]
  for(const [x,y,z,r,c,d] of worlds){
    pearl(b,x,y,z,r,c,d)
    for(let i=0;i<36;i++){
      const a=R(0,TAU),u=R(.102,1.46)*r
      const from=point(a,u,.321,x,z),to=point(a,r*.136,y-r,x,z)
      if(i%4===0)b.line(from,to,cream)
      const h=R(.06,.82)
      b.ring(x,h,z,u,c,18,a,a+R(.145,1.256))
    }
  }
  for(let j=0;j<126;j++){
    const a=R(0,TAU),r=R(1.128,10.01),y=R(.199,5.421)
    const [x,,z]=point(a,r)
    b.cyl(x,y,z,R(.023,.079),R(.054,.18),j%4?0x226375:cream,5,.006)
  }
  dots(b,0,1.349,0,9.248,4.663,0x205971,540)
}


export function citadel(b){
  const R=b.rand
  b.local([0,-2.549,0],3.168,0,()=>lantern(b,0,0,0,1))
  b.cyl(0,9.68,0,.067,1.847,ink,8,0)
  for(let i=0;i<26;i++){
    const a=i*TAU/26
    b.path([[0,-2.549,0],point(a,2.493,.878),point(a,2.493,6.32),[0,9.743,0]],ink)
    if(i%2)continue
    b.rod(point(a,2.54,2.141),point(a,2.54,5.84),.184,ink,.162,8)
    for(const h of [2.192,5.687])b.cyl(...point(a,2.54,h),.198,.129,gold,8)
  }
  for(let j=0;j<5;j++){
    const a=j*TAU/5+.447
    const [x,,z]=point(a,6.636)
    b.cyl(x,-1.475,z,.06,.787,sand,24,1.367,ink)
    b.cyl(x,-.689,z,1.372,.189,cream,24,1.399,brass)
    b.rod([x,-2.347,z],[x,-1.446,z],.009,brass,.066)
    pagoda(b,x,-.501,z-.177,.867,3)
    for(let k=0;k<8;k++)hall(b,...point(k*TAU/8,.947,-.489,x,z),.42,.51,.352,1,ink,k*TAU/8)
  }
  for(let i=0;i<16;i++){
    const a=R(0,TAU),r=R(3.21,7.94),y=R(2.263,4.17)
    b.ring(0,y,0,r,i%2?gold:brass,84,a,a+R(1.07,3.64))
    if(i%3===0)b.band(0,y,0,r,.086,gold,74,a,a+4.417)
  }
  dots(b,0,3.077,0,8.237,7.744,brass,393)
}

export function chokaimon(b){
  const R=b.rand
  b.cyl(0,-2.358,0,.123,1.921,sand,52,7.936,brass)
  b.cyl(0,-.446,0,7.929,.439,cream,52,8.011,brass)
  b.cyl(0,.019,0,7.482,.032,0x7299a6,52,7.438,ink)
  for(let i=0;i<99;i++){
    const a=R(0,TAU),r=R(1.882,7.256)
    b.ring(0,.058,0,r,i%3?cream:0x425477,22,a,a+R(.12,.536))
  }
  for(let i=0;i<19;i++){
    const z=7.112-i*.639
    b.box(0,.064,z,2.983,.19,.621,sand,0,brass)
    if(i%2===0)for(const s of [-1,1]){
      b.cyl(s*1.443,.064,z,.1,.56,ink,8,.109,brass)
      b.cyl(s*1.443,.622,z,.146,.069,gold,8,.145)
    }
  }
  // The aperture is a diagram of the two synchronized ends.
  const aperture=(t,r,z)=>[sin(t)*r,3.8+cos(t)*r,z]
  for(let i=0;i<84;i++){
    const a=i*TAU/84,f=(i+1)*TAU/84
    for(const k of [-1,1]){
      b.rod(aperture(a,3.376,k*.339),aperture(f,3.376,k*.339),.124,ink)
      b.rod(aperture(a,3.579,k*.339),aperture(f,3.579,k*.339),.071,gold)
      b.rod(aperture(a,2.917,k*.339),aperture(f,2.917,k*.339),.072,brass)
      if(i%7===0)b.rod(aperture(a,2.818,k*.339),aperture(a,3.641,k*.339),.105,gold)
      if(i%3===0)b.rod(aperture(a,3.273,k*.339),aperture(a,3.521,k*.339),.028,sun)
    }
    b.quad(aperture(a,3.369,-.334),aperture(a,3.369,.334),aperture(f,3.369,.334),aperture(f,3.369,-.334),i%7===0?gold:0x362c28)
    b.tri(aperture(a,3.38,0),aperture(f,3.38,0),[0,3.8,0],0x37282c)
    const r=R(1.559,2.918)
    b.line(aperture(a,1.163,.068),aperture(a,r,.068),R()>.5?gold:0x745030)
  }
  b.box(0,.878,.161,1.391,5.834,.127,0xffe9a8,0,brass)
  b.box(0,.932,.249,.75,5.733,.067,0xffffee)
  for(const s of [-1,1]){
    b.box(3.789*s,.065,-.022,.667,6.912,.733,ink,0,black)
    for(const h of [.183,1.026,5.999,6.617])b.box(s*3.789,h,-.023,.765,.325,.916,gold,0,ink)
    b.box(s*3.789,7.02,-.022,.623,1.091,.613,cream,0,brass)
    b.box(s*3.789,8.114,-.022,.779,.198,.792,ink,0,brass)
    for(let i=0;i<5;i++){
      const [x,,z]=point(s*(i*.32+.129),6.174)
      hall(b,x,.071,z,1.599,1.38,.873,i===2?3:1,ink,i*.32*s)
    }
  }
  dots(b,0,3.663,0,7.443,8.174,brass,295)
}
