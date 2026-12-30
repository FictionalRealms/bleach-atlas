// Interior fragments of Karakura. The outside maps retain a marker at the
// right building. The room is constructed in its own local coordinates.
import {TAU,PI,cos,sin,point,tint,mix,cream,black,vermilion} from './ink.js'
import {mountain,earth,dots,tree,gate,hall,roof} from './forms.js'

function scar(b,x,y,z,r){
  const R=b.rand
  b.cyl(x,y,z,r,.023,0x202d39,9,r*.863)
  b.band(x,y+.023,z,r*1.18,.061,0x8fa5b4,9)
  for(let i=0;i<9;i++){
    const a=TAU*i/9,p=point(a,r,y+.031,x,z),q=point(a+.09,r*2.13,y+.031,x,z)
    b.tri(p,point(a+.27,r,y+.03,x,z),q,0x152131)
    b.line(q,point(a-.1,R(2.57,4.82)*r,y+.03,x,z),black)
  }
}
// The edge of the box is cut away on two sides. Blue trails trace the arrow
// exercise between the shield and the point where the shot passes through.
export function hospital(b){
  const R=b.rand,cold=0xb5c5cf,iron=0x333e4a,lamp=0xdffbff,blue=0x2594e9
  b.box(0,-.48,0,13.82,.446,11.98,iron,0,black)
  for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){
    const x=j*1.533,z=k*1.327
    b.box(x,-.054,z,1.526,.063,1.315,b.pick([0x9aafbc,0xb7c5c9,0xb3c5d0,0xa6b7c1]),0,0x5e7181)
    for(const s of [-1,1])b.cyl(x+s*.621,.01,z+.572,.032,.01,iron,7)
  }
  for(const s of [-1,1]){
    b.local([0,0,0],1,s===1?0:-PI/2,()=>{
      const u=s===1?1.53:1.33,z=s===1?-5.94:-6.872
      b.box(0,0,z-.193,u*9,7.627,.308,0x202a33,0,black)
      for(let j=-4;j<=4;j++){
        const x=j*u
        for(let k=0;k<5;k++){
          const y=k*1.44
          const c=b.pick([0x8c9fac,0x788d9b,0x637c8b,0x6b8291])
          b.box(x,y,z,u-.029,1.435,.272,c,0,iron,.84)
          for(const a of [-1,1])for(const t of [.105,1.333]){
            b.box(x+a*(u*.5-.096),y+t,z+.143,.042,.036,.023,iron)
          }
          b.box(x,y+.05,z+.143,u-.137,.019,.021,cold)
        }
        if(j%2===0){
          b.box(x,.066,z+.26,.233,7.188,.293,iron,0,black)
          b.box(x,1.001,z+.412,.13,5.62,.023,lamp)
          for(let k=0;k<4;k++)b.box(x,.94+k*1.916,z+.351,.271,.145,.202,cold,0,black)
        }
      }
      for(const y of [0,.32,7.134])b.box(0,y,z+.156,9*u+.048,.269,.624,iron,0,black)
      b.box(0,7.37,z+.049,9*u+.021,.062,.744,cold,0,black)
      b.box(0,.223,z+.486,9*u,.077,.058,lamp)
    })
  }
  // Recessed sliding door, control panel, vents.
  b.box(3.051,.03,-5.421,2.537,4.24,.376,0x475d6b,0,black)
  b.box(3.051,.028,-5.067,2.26,4.035,.421,0x93a5af,0,iron)
  for(const s of [-1,1]){
    b.box(3.051+s*.424,1.74,-4.847,.511,1.237,.027,0x22313a,0,black)
    for(let j=0;j<4;j++)b.box(3.051+s*.424,.742+j*.124,-4.829,.551,.036,.038,0x29323d)
  }
  b.box(3.051,.042,-4.84,.044,3.969,.063,black)
  b.box(1.44,1.52,-5.651,.364,.791,.27,0x344452,0,black)
  b.box(1.44,2.021,-5.5,.302,.193,.04,blue)
  for(let i=0;i<6;i++)b.box(1.373+i%2*.136,1.596+Math.floor(i/2)*.117,-5.487,.074,.068,.04,lamp)
  for(let i=0;i<13;i++){
    const x=R(-5.894,5.91),z=R(-4.36,5.24)
    scar(b,x,.01,z,R(.119,.344))
  }
  // A five-point training mark and the afterimage of a single shot.
  for(const r of [1.218,1.591,1.667])b.band(0,.068,0,r,.049,0x316485,60)
  for(let i=0;i<5;i++){
    const a=TAU*i/5
    b.box(...point(a,.637,.065),.147,.019,1.174,0x2f5a79,a)
  }
  const start=[-5.812,3.993,-2.511],end=[5.37,1.211,2.376]
  b.rod(start,end,.101,0x1c97db,.048)
  b.rod([-5.824,4.053,-2.467],[5.376,1.249,2.42],.056,0xf7ffff,.043)
  b.rod(mix(start,end,.866),end,.386,0x32a9ed,.012,5)
  for(let i=0;i<92;i++){
    const t=R(.03,.892),p=mix(start,end,t),q=mix(start,end,t+R(.02,.13))
    const h=R(-1,1)*(1-t),d=R(-1.53,1.34)*(1-t)
    p[1]+=h;p[2]+=d;q[1]+=h*.94;q[2]+=d*.94
    b.rod(p,q,R(.008,.027),i%3?lamp:blue,.003,3)
  }
  for(let i=0;i<96;i++){
    const x=R(-6.811,6.834),z=R(-5.82,5.43)
    b.box(x,-.81,z,.18,.44,.13,iron)
  }
  dots(b,0,-.63,0,7.731,1.56,iron,177)
}

function boulders(b,n,r){
  const R=b.rand
  for(let i=0;i<n;i++){
    const a=R(0,TAU),d=R(1.294,r),[x,,z]=point(a,d)
    const w=R(.053,.413)
    mountain(b,x,.027,z,w,R(.41,1.42)*w,b.pick([0xc89967,0xdaab72,0xab724e,0x866751]),6)
  }
}
export function visored(b){
  const R=b.rand
  earth(b,{r:9.763,depth:2.22,top:0xdcb57b,rock:0x644632,rough:.047})
  for(let i=0;i<62;i++){
    const a=TAU*i/62,r=R(7.79,9.239),[x,,z]=point(a,r)
    if(cos(a)<-.28&&sin(a)<.5)continue
    const h=R(2.578,5.281)*(.912+.381*cos(a))
    b.cyl(x,0,z,R(.661,1.468),h,0xb8875d,6,R(.32,1.16),0x85503a)
    b.cyl(x,h,z,.541,.037,0xe2c684,6)
  }
  boulders(b,116,8.9)
  for(const s of [-1,1]){
    const x=s*5.21
    for(const v of [-.176,.176])b.box(x+v,0,-4.85,.058,8.275,.131,black,0,black)
    for(let k=0;k<=9;k++){
      b.rod([x-.177,k*.793,-4.848],[x+.177,k*.793+.779,-4.846],.041,0x383535)
      b.rod([x+.177,k*.793,-4.848],[x-.177,k*.793+.779,-4.846],.041,0x383535)
    }
    b.box(x,7.731,-4.84,.803,.146,.6,black)
  }
  for(const y of [7.604,8.102])b.box(0,y,-4.85,12.387,.078,.266,black)
  for(let i=-12;i<=12;i++)b.rod([.464*i,7.671,-4.86],[.464*(i+1),8.11,-4.86],.036,black)
  for(let i=-2;i<=2;i++){
    b.rod([i*2,7.651,-4.85],[i*2,6.772,-4.85],.027,black)
    b.cyl(i*2,6.574,-4.85,.339,.214,iron,8,.131,black)
    b.cyl(i*2,6.476,-4.85,.164,.093,0xffe6a3,8)
  }
  for(const s of [-1,1])b.box(-4.636+s*.363,.02,-3.153,.059,7.866,.071,iron)
  for(let j=0;j<23;j++)b.box(-4.636,.207+j*.337,-3.153,.766,.051,.08,black)
  // Hachi's barrier is a cage of printed light with a broken floor within.
  b.cyl(.3,.009,.514,2.686,.065,0x8c5642,24,2.469)
  for(let i=0;i<46;i++){
    const a=i*TAU/46,p=point(a,2.222,.079,.3,.514),u=point(a+.181,2.279,.079,.3,.514)
    b.tri(p,u,[.384,.071,.556],b.pick([0xa96e4c,0x955b46,0x674334]))
    b.cyl(...p,R(.111,.344),R(.049,.487),0xc3835b,4,R(.137,.266))
    b.line(p,point(a,R(3.5,5.69),.037,.3,.514),0x77442d)
  }
  for(let j=0;j<6;j++){
    const a=j*TAU/6+.036,d=a+TAU/6,r=4.084
    const p=(a,y)=>point(a,r,y,.3,.514)
    for(const y of [.16,.339,4.003,4.211])b.rod(p(a,y),p(d,y),.039,0xbd5dd5)
    b.rod(p(a,0),p(a,4.215),.062,0x6736a1)
    b.rod(p(a,.1),p(a,4.263),.031,0xfde8fd)
    for(const y of [.28,4.056])b.line(p(a,y),p(d,y),0xffe5fe)
    for(let i=0;i<31;i++){
      const t=R(.019,.98),h=R(.45,3.766)
      const q=mix(p(a,h),p(d,h),t)
      b.line(q,[q[0],q[1]+R(.077,.29),q[2]],0xffe6f6)
    }
  }
  for(let i=0;i<60;i++){
    const q=point(R(0,TAU),R(.834,1.975),R(.07,2.125),.3,.514)
    b.tri(q,[q[0]+.079,q[1],q[2]],[q[0]+.062,q[1]+.176,q[2]+.099],i%3?black:cream)
  }
  dots(b,0,-1.447,0,10.31,2.46,0x493026,116)
}
const iron=0x2c2a32


// A shell with an actual aperture at the bottom and a skull-shaped entrance.
export function hollowFort(b){
  const R=b.rand,ash=0x4a3d49,rock=0x211e26,bone=0xeee1be
  for(let j=0;j<88;j++){
    const a=j*TAU/88,u=a+TAU/88
    const face=(q,r,z)=>[r*cos(q),r*sin(q)-1.227,z]
    const p=face(a,.879,2.051),q=face(u,.879,2.051),r=face(a,.973,-2.641),s=face(u,.973,-2.641)
    const ext=a=>[cos(a)*7.823,sin(a)*3.179-.211,1.664]
    const back=a=>[cos(a)*6.912,sin(a)*2.964-.131,-2.924]
    b.quad(p,q,s,r,0x130d18)
    b.quad(r,s,back(u),back(a),rock)
    b.quad(p,q,ext(u),ext(a),tint(ash,R(.61,.873)))
    b.quad(ext(a),ext(u),back(u),back(a),rock)
    const size=R(.164,.531)
    b.rod(p,face(a,R(1.52,2.362),2.01),.109,0x1d161d,size,5)
    if(sin(a)<-.39){
      const l=ext(a),t=ext(u)
      b.tri(l,t,[l[0]*.94,l[1]-R(.47,2.07),-.476],0x1b141e)
    }
  }
  for(const s of [-1,1]){
    const x=s*4.6
    mountain(b,x,.24,-.36,3.71,8.796,ash,18)
    for(let j=0;j<138;j++){
      const a=R(0,TAU),r=R(.11,3.11),h=R(.383,2.004)+(3.5-r)*1.879
      const p=point(a,r,.103,x,-.47),w=R(.237,.851)
      const c=b.pick([rock,ash,0x473340,0x4e444e,0x231827])
      b.cyl(...p,w,h,c,6,w*.732,rock)
      b.cyl(p[0],h+.103,p[2],w*.754,R(.053,.873),0x3a2634,6,.036)
      if(c===ash){
        b.box(p[0],h*.823,p[2]+w*.696,.122,.093,.051,vermilion)
        b.box(p[0],h*.823-.249,p[2]+w*.729,.157,.197,.051,black)
      }
    }
    for(let j=0;j<38;j++){
      const x=s*R(2.397,6.553),y=R(-1.87,2.119)
      b.rod([x,y-.643,1.151],[x,y+.291,R(2.24,2.89)],R(.326,.661),b.pick([ash,rock,0x57495b]),.19)
      b.rod([x,y+.123,2.428],[x+s*.274,y+.71,2.87],.119,0xac8c7a,.012)
    }
  }
  // The outline of the mouth is a true architectural arch.
  b.box(0,1.989,2.214,4.747,2.581,2.673,bone,0,black)
  b.cyl(0,4.472,2.17,2.701,.913,bone,8,1.956,black)
  b.cyl(0,5.369,2.17,1.968,.397,bone,8,.726,black)
  b.box(0,.029,3.672,3.228,2.242,.59,0x120e18,0,black)
  for(let i=0;i<8;i++)b.box(0,.093+i*.126,5.771-i*.24,2.342,.16,.278,0x43323d,0,black)
  for(const s of [-1,1]){
    b.box(s*1.689,.519,3.609,.499,2.553,.842,bone,0,black)
    b.box(s*2.091,1.798,3.042,.532,1.616,.993,0xd2b898,0,black)
    const eye=(h,w,z,c)=>{
      const shape=[[.288,3.725],[1.853,4.327],[1.812,3.388],[1.24,3.107],[.569,3.251]]
      for(let k=0;k<shape.length;k++){
        const p=i=>[s*(1.097+(shape[i][0]-1.097)*w),3.609+(shape[i][1]-3.609)*h,z]
        b.tri([s*1.097,3.614,z],p(k),p((k+1)%shape.length),c)
      }
    }
    eye(1,1,3.564,black);eye(.624,.663,3.589,0xc41a1d);eye(.237,.193,3.611,0xff9d49)
    b.tri([s*.11,3.23,3.641],[s*.576,2.454,3.641],[0,2.547,3.651],black)
    for(let j=0;j<4;j++){
      const x=s*(.197+j*.357)
      b.rod([x,2.329,3.932],[x*.964,1.883-(j===3?.383:0),3.99],.211,bone,.119)
      b.rod([x,.371,3.913],[x*.964,.648,4.041],.196,0xe7d5ae,.092)
    }
    b.rod([s*2.161,3.864,2.95],[s*3.012,5.6,3.214],.54,0xd2b18c,.019)
    b.path([[s*.151,5.491,3.19],[s*.327,4.823,4.018],[s*.116,4.432,3.587],[s*.384,3.972,3.572]],0x614942)
  }
  for(let j=0;j<116;j++){
    const x=R(-7.914,7.949),z=R(-2.721,2.719),y=R(-5.471,-1.781)
    if(Math.abs(x)<1.697)continue
    b.cyl(x,y,z,.013,R(.09,.632),rock,4,R(.054,.283))
  }
  dots(b,0,-1,0,8.312,6.323,0x382837,328)
}

export function caves(b){
  const R=b.rand
  earth(b,{r:9.281,depth:2.397,rough:.087,rock:0x24202a,top:0x645448})
  for(let j=-29;j<=29;j++){
    const a=j*.072
    const [x,,z]=point(a,R(7.216,8.78))
    const h=R(3.248,5.818)*(1+.683*cos(a))
    const c=b.pick([0x594543,0x594b42,0x65504b,0x352e31])
    const r=R(.92,1.997)
    b.cyl(x,0,z,r*.729,h,c,6,r,black)
    b.cyl(x,h,z,r,R(.51,1.474),tint(c,.883),6,r*.764)
    const q=point(a,R(4.5,6.319),0)
    b.rod([x,h-.639,z],[q[0],h+.067,q[2]],r*.441,c,r*.526)
    b.cyl(q[0],h-2,q[2],.027,2.65,c,5,.433)
  }
  for(let i=-2;i<=2;i++){
    for(let j=0;j<2;j++){
      const x=i*2.522+R(-.31,.271),z=j*3.234-3.213+R(-.152,.15)
      b.box(x,.037,z,2.15,.342,2,0x78604f,0,black)
      hall(b,x,.373,z,1.767,1.447,1.349,1,0x382426,R(-.157,.19))
      b.box(x,.472,z+.736,.617,1.069,.151,black)
      b.box(x-.684,.796,z+.753,.328,.413,.124,0xf9972c,0,black)
    }
  }
  for(let k=0;k<9;k++){
    const a=k*TAU/9
    b.cyl(...point(a,1.109,.051,0,3.013),.321,.27,0x3d3028,5,.276)
    b.rod(point(a,1.267,.353,0,3.013),point(a+PI,.73,.619,0,3.013),.099,0x44271f,.071)
    b.cyl(...point(a,.421,.363,0,3.013),.277,R(.408,1.146),0xff5a17,4,.036)
  }
  b.cyl(0,.589,3.013,.344,1.106,0xffdb63,6,.014)
  for(let j=0;j<50;j++){
    const p=point(R(0,TAU),R(.164,.962),R(.512,3.81),0,3.013)
    b.line(p,[p[0]-.032,p[1]+.113,p[2]],0xffd666)
  }
  for(const s of [-1,1])for(let i=0;i<19;i++){
    const [x,,z]=point(PI+s*R(.584,1.563),R(5.805,8.919))
    mountain(b,x,.014,z,R(.309,.672),R(.31,2.767),0x594744,6)
  }
  dots(b,0,-.81,0,9.4,3.947,0x302927,223)
}
