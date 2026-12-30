import {sunGate,suspended} from './fortress.js'
import {estate} from './estates.js'
import {TAU,PI,cos,sin,point,mix,tint,cream,black,vermilion} from './ink.js'
import {tree,dots,gate,hall,pagoda,earth,mountain} from './forms.js'
import {layers} from '../data/locations.js'

function dais(b,x,y,z,r){
  b.cyl(x,y-r*.51,z,.008,r*.41,0xe7e1cd,36,r,black,.74)
  b.cyl(x,y-r*.12,z,r,.12*r,cream,44,r,black,.71)
  for(const f of [.09,.19,.32,.38]){
    b.cyl(x,y-r*f,z,r*(f<.16?1:(.51-f)/.39),.04,f===.09?0x292731:0x996044,42)
  }
  b.ring(x,y+.02,z,r*.89,0x998764)
  for(let j=0;j<13;j++){
    const a=j*TAU/13,p=point(a,r*.91,y-.15,x,z)
    b.line([x,y-r*.5,z],p,0x57504a)
  }
  b.line([x,y-r*.51,z],[x,y-r*.93,z],0x604a3a)
  b.cyl(x,y-r*.8,z,.059,.12,vermilion,6,.012)
}
export function royal(b,id='royal'){
  const R=b.rand
  const selected=id.split(':')[1]
  if(selected){
    const row=layers.royal.find(p=>p.id===selected)
    const [x,h,z]=row.xyz,i=layers.royal.indexOf(row)-2,r=i===4?2.45:2.57
    dais(b,x,h-.83,z,r)
    b.local([x,h-.83,z],1,0,()=>estate(b,i,r))
    dots(b,x,h-.86,z,2.48,2.63,0x67574c,68)
    return
  }
  // The axis is the approach. Five towns hang freely above this processional way.
  b.box(0,-.32,5,3.5,.32,8.6,cream,0,black)
  b.box(0,-.15,5,1.74,.21,8.79,0xdacfb1)
  for(let i=0;i<34;i++){
    const z=9.7-i*.31,y=.035+Math.max(0,i-10)*.083
    b.box(0,y,z,2.65,.11,.33,cream,0,0x69625b)
    if(i%4===0)for(const s of [-1,1]){
      b.cyl(1.55*s,y-.48,z,.125,2.48,cream,9,.125,black)
      b.cyl(1.55*s,y+1.92,z,.168,.09,vermilion,10)
    }
  }
  gate(b,0,.12,7,2.32)
  if(b.detail){
    b.cyl(-1.939,.355,5,.28,1.242,cream,16,.28,black)
    for(const h of [.369,.526,1.49])b.cyl(-1.939,h,5,.287,.054,0x8b4b22,16,.301)
  }
  b.cyl(0,3,0,.06,2.15,0xe4d9b8,40,1.52,black,.6)
  b.cyl(0,5.15,0,1.52,3.25,cream,40,1.52,black,.58)
  b.cyl(0,8.4,0,1.52,2.18,0xf3eddf,40,.045,black,.71)
  b.cyl(0,10.55,0,.033,.87,black,6,0)
  for(const y of [5.15,5.3,7.98,8.4,8.5]){
    b.cyl(0,y,0,1.58,.065,0x2c2421,42);b.cyl(0,y+.046,0,1.61,.04,0xebc574,42)
  }
  for(let i=0;i<24;i++){
    const a=i*TAU/24
    const p=point(a,1.52,5.14),q=point(a,1.52,8.4)
    b.path([[0,3,0],p,q,[0,10.57,0]],0x443d36)
    if(i%2===0)b.rod(point(a,1.525,6),point(a,1.525,7.66),.074,0x201c1d)
  }
  b.ring(0,6.15,0,2.27,0xbe8b49)
  for(let i=0;i<5;i++){
    const [x,h,z]=layers.royal[i+2].xyz, y=h-.83, r=i===4?2.45:2.57
    dais(b,x,y,z,r)
    if(b.detail)b.local([x,y,z],1,0,()=>estate(b,i,r))
    else{
    for(let j=0;j<26;j++){
      const a=j*TAU/26,t=R(.61,.88)*r
      const [u,,v]=point(a,t,y,x,z)
      if(j%3===0)tree(b,u,y,v,R(.48,1),b.pick([0x3c3c2d,0x782e27,0xcd592b]))
      else hall(b,u,y,v,.48,.34,R(.17,.45),j%2?1:2,0x383437,a)
    }
    if(i===4){
      mountain(b,x,y,z,1.79,1.7,0xb2a789)
      hall(b,x,y+1.49,z,1.07,.86,.6)
    }else if(i===2){
      b.cyl(x,y+.02,z,1.5,.02,0x8ea9ac,26)
      hall(b,x,y+.03,z,1,.85,.76)
      pagoda(b,x+1.2,y,z-.34,.97,3,0x69271f)
    }else if(i===0){
      b.cyl(x,y+.025,z,.96,.07,0xb4371e,20)
      hall(b,x,y,z-.8,2.1,1.07,.86,2)
      for(let j=0;j<19;j++){
        const p=[x+R(-.71,.8),y+.06,z+R(-.3,.63)]
        b.line(p,[p[0]+.15,p[1]+R(.27,.94),p[2]],cream)
      }
    }else if(i===3){
      pagoda(b,x,y,z,1.64,4,0x383033)
      for(let j=0;j<6;j++){
        const [u,,v]=point(j*TAU/6,1.33,y,x,z)
        b.box(u,y+.18,v,.16,1.74,.05,j%2?vermilion:0x2a2633,j*TAU/6)
      }
    }else hall(b,x,y,z,2.33,1.44,.96,2,0x562b21)
    }
  }
  dots(b,0,2,0,9.1,6,0x67574c,54)
}

const frost=0xe2e5ee,ice=0xf9fcff,mist=0x8b9db0,blue=0x293544

export function keep(b,k=1,y=0){
  const x=0,z=-3.15
  b.box(x,y,z,2.38*k,7.37*k,1.77*k,frost,0,black,.48)
  b.box(x,y+7.37*k,z,2.54*k,.17*k,1.94*k,ice,0,black)
  for(let i=0;i<4;i++){
    const a=i*PI/2
    const f=(d,h,w,r,c)=>{
      const p=point(a,d*k,y+h*k,x,z)
      b.box(...p,w*k,r*k,.074*k,c,a)
    }
    const d=i%2?1.21:.9
    f(d,3.47,.28,3.54,blue);f(d,5.65,1.52,.32,blue)
    for(const j of [-1,1]){
      const u=point(a,d*k,y+4.25*k,x,z)
      b.box(u[0]+cos(a)*.72*k,y,u[2]+sin(a)*.72*k,.083*k,4.7*k,.054*k,mist,a)
    }
  }
}
function arch(b,s){
  let l
  for(let i=0;i<15;i++){
    const a=i/14*1.14
    const v=[s*(.58+2.72*cos(a)),.1+4.22*sin(a),2.22-.48*sin(a)],w=.37*(1-i/15)
    if(l)b.rod(l,v,w+.03,ice,w,6)
    if(l)b.line([l[0],l[1],l[2]+w],[v[0],v[1],v[2]+w],0x465978)
    l=v
  }
}
function silbern(b,y=0){
  const k=0x132438
  b.box(0,y,0,6.34,1.32,4.83,k,0,black)
  for(let i=0;i<6;i++){
    const x=(i-2.5)*1.05
    b.cyl(x,y,2.5,.205,1.55,ice,8,.2,0x293747,.7)
    b.cyl(x,y+1.37,2.5,.273,.11,frost,8)
  }
  b.box(0,y+1.47,0,6.97,.28,5.61,frost,0,black,.62)
  b.box(0,y+1.76,-.37,3.73,.86,3.29,k,0,black)
  for(let i=0;i<12;i++)b.box((i-5.5)*.35,y+1.74,1.39,.178,1.05,.27,ice,0,0x435467)
  b.box(0,y+2.79,-.37,4.54,.2,3.98,ice,0,black)
  for(let i=0;i<13;i++)b.box(0,y+i*.065,5-i*.18,2.96,.09,.24,ice,0,0x59616c)
  arch(b,1);arch(b,-1)
}
function iceHouse(b,x,y,z,w,h,ang){
  const R=b.rand,c=b.pick([ice,0xe7e6e6,0xc5ceda,0x7c8595,0xd4d9df])
  b.box(x,y,z,w,h,w*.9,c,ang,0x263341,.47)
  const [u,,v]=point(ang+PI,w*.45,y,x,z)
  b.box(u,y+h*.16,v,w*.15,h*.72,.057,blue,ang)
  b.box(x,y+h,z,w*1.16,h*.11,w,ice,ang,0x4f5d6e)
  if(R()>.46)b.cyl(x,y+h*1.11,z,w*.64,R(.25,1.64),R()<.7?cream:blue,4,0,0x485264,.6,ang+.75)
}
export function shadow(b,layer='shadow'){
  const R=b.rand,over=layer==='invasion'
  if(over)b.cyl(0,-.043,0,10.179,.048,0x91a3b3,112)
  else earth(b,{r:10,rough:.045,depth:3.2,rock:0x192331,ice:true,top:0xacb5bf})
  for(let i=0;i<320;i++){
    const a=R(0,TAU),r=R(5.2,9.8),[x,y,z]=point(a,r)
    if(z>2&&Math.abs(x)<1.95||!over&&(Math.hypot(x-4.98,z-3.32)<1.96||z>3.2&&Math.abs(x-(4.98-.359*(z-3.32)))<1.746))continue
    if(over&&(Math.hypot(x+.42,z+7.856)<1.502||Math.hypot(x-6.97,z-5.18)<1.282))continue
    const h=R(.49,2.24)+Math.max(0,-z)*.16
    iceHouse(b,x,y,z,R(.44,.91),h,Math.round(a*4/PI)*PI/4)
  }
  if(!over)for(let i=0;i<188;i++){
    const a=i*TAU/188,r=R(9.4,10.2),h=R(.26,3.6)
    const [x,,z]=point(a,r)
    b.rod([x,.25,z],[x+.34*sin(a),-h,z-.34*cos(a)],R(.09,.45),b.pick([0x192433,0x364156,0xa9b8c4]),.005,4)
    if(i%4===0)b.rod([x,.12,z],point(a,r+.46,R(.4,1.95)),R(.22,.48),ice,0,4)
  }
  for(let i=0;i<3;i++)b.ring(0,.037,0,4.2+i*.32,blue,8)
  keep(b);silbern(b)
  if(!over)sunGate(b)
  b.local([3.9,2.4,-1.6],.376,0,()=>suspended(b,false))
  for(let i=0;i<11;i++)b.box(3.9,i*.22,-i*.23+1.3,.82,.1,.32,ice,0,black)
  if(over){
    for(let i=0;i<30;i++){
      const x=R(-1.32,.574),z=R(-8.61,-6.98)
      b.box(x,.058,z,R(.118,.406),R(.067,.551),R(.083,.37),b.pick([0x644644,0x9d8273,0x3c353a,0x9c9c9b]),i,black)
    }
    b.box(-1.17,.13,-7.989,.17,1.25,.176,0x57413b)
    b.box(-.5,.978,-7.991,1.88,.219,.21,0x392935)
    b.cyl(7.05,.04,5.078,1.115,1.06,0xcfebff,16,.977,0x657887)
    b.cyl(7.05,1.111,5.078,.931,.239,0xffffff,24,.72)
    b.ring(7.05,1.356,5.078,.557,0x5c7b91)
    for(let i=0;i<42;i++){
      const a=R(0,TAU),p=point(a,R(3.5,9.2),R(.8,2.46))
      b.rod(p,[p[0]+.3,p[1]+R(.22,1.87),p[2]],R(.08,.32),0x2e1620,0,4)
    }
  }
  if(!over)dots(b,0,0,0,10.65,4,blue,190)
}
// Each arm retains a trace of the city it displaced. The correspondence
// is a composition choice. The canon does not assign those addresses.
function road(b,n){
  const R=b.rand
  b.box(0,-.482,-4.03,1.787,.543,5.61,frost,0,blue)
  b.box(0,.064,-4.12,.701,.024,5.414,0xbec9df)
  for(const s of [-1,1]){
    b.box(.355*s,.091,-4.6,.06,.02,5.51,blue)
    b.box(.858*s,.046,-4.16,.093,.254,5.535,frost,0,blue)
    for(let j=0;j<16;j++){
      const z=-1.86-.31*j
      b.box(.78*s,.23,z,.125,.166,.166,ice,0,0x546177)
      if(j%3===0)iceHouse(b,1.06*s,.006,z,.324,R(.27,.621),.001)
      b.line([-.22*s,.103,z],[.22*s,.103,z],grayInk)
    }
    for(let j=0;j<9;j++){
      const z=-1.85-.44*j
      b.rod([s*.839,-.37,z],[s*.78,-R(.59,1.27),z+.098],.154,j%2?mist:blue,.019)
    }
  }
  // One angular terrace at the end of each radial street.
  b.local([0,0,-7.018],1,0,()=>{
    const z=0,r=2.418
    b.cyl(0,-.966,z,r*.84,.947,0xc1cfdc,20,r,blue)
    b.cyl(0,-1.842,z,.082,.901,blue,20,r*.848,black)
    for(const k of [.23,.41,.82])b.cyl(0,-k,z,r*(1-k*.151),.042,blue,20)
    b.cyl(0,-.016,z,r,.085,ice,28,r,navyInk)
    b.band(0,.079,0,1.953,.11,blue)
    for(let j=0;j<32;j++){
      const a=TAU*j/32,d=R(1.59,2.23)
      if(cos(a)<-.59&&Math.abs(sin(a))<.48)continue
      const h=R(.34,1.18)*(.94+.34*cos(a))
      iceHouse(b,...point(a,d,.063),R(.238,.413),h,a)
      if(j%3===0)b.rod(point(a,d,-.811),point(a,d*1.05,-R(1.02,2.39)),.221,mist,.003,4)
    }
    b.box(0,.079,.629,.58,.022,3.275,0xc1cbda)
    for(let j=0;j<5;j++)b.box(0,.061+j*.051,.316-j*.115,1.291,.061,.164,frost,0,blue)
    // The street is allowed to open up around its individual landmark.
    const pale=0xd9e4f0
    for(let j=0;j<n+1;j++)b.box(-n*.107+j*.212,.149,1.31,.113,.03,.356,navyInk,0,navyInk)
    if(n===0){
      b.cyl(0,.201,-.352,1.063,.788,blue,12,1.01,navyInk)
      b.cyl(0,1,-.352,1.138,.143,pale,20,1.161,navyInk)
      for(let j=0;j<16;j++)b.cyl(...point(j*TAU/16,1.034,.096,0,-.352),.073,.992,ice,6,.061,blue)
      b.cyl(0,1.137,-.352,.78,.886,0x606988,16,.244,navyInk)
      b.cyl(0,2,-.352,.327,.6,frost,9,.008,navyInk)
    }else if(n===1){
      b.box(0,.12,-.75,1.851,.95,.954,pale,0,blue)
      b.box(0,1.088,-.753,2.071,.101,1.131,navyInk,0,black)
      b.box(0,1.189,-.753,1.131,1.277,.882,frost,0,blue)
      b.box(0,1.462,-.293,.132,.845,.081,blue)
      b.box(0,1.992,-.296,.69,.109,.081,blue)
      for(let k=0;k<8;k++)b.box(.2*(k-3.5),.136,-.244,.091,.739,.046,navyInk)
    }else if(n===2){
      b.cyl(0,.096,-.51,1.132,.122,0x82bdd9,23,1.179,navyInk)
      for(const s of [-1,1])for(let j=0;j<4;j++){
        iceHouse(b,(j===0?.775:1)*s,.17,j*.47-1,.476,j===0?1.53:.587,0)
      }
      for(let j=0;j<10;j++)b.rod([.332*R(-1,1),.33*R(1,2),-1],[.313*R(-1,1),R(1.28,2.19),-1.22],.26,b.pick([blue,ice,mist]),.005)
    }else if(n===3){
      // A cut through the blocks on the fourth road.
      for(const s of [-1,1]){
        for(let j=0;j<30;j++){
          const x=s*R(.24,1.23),z=R(-1.2,.91)
          b.box(x,.11,z,.231,R(.18,.681),.323,b.pick([pale,blue,ice]),R(.07,1.63),navyInk)
        }
        b.box(s*.689,.02,-1.079,.568,1.67,.437,pale,.34*s,navyInk)
        b.box(s*.689,1.7,-1.079,.64,.124,.47,frost,.34*s,navyInk)
      }
      for(let j=0;j<7;j++){
        const q=[R(-.32,.32),R(.376,1.2),-.67]
        b.rod(q,[R(-1.13,1.13),R(.136,.836),R(.05,1.431)],.063,0x704042,.011)
      }
    }else{
      b.box(0,.113,-.738,1.81,.82,1.091,blue,0,black)
      for(let i=0;i<7;i++){
        const x=(i-3)*.273
        b.box(x,.14,-.12,.105,1.028,.129,ice,0,grayInk)
      }
      b.box(0,1.181,-.741,2.047,.134,1.437,ice,0,blue)
      for(let i=-1;i<=1;i++){
        b.cyl(i*.557,1.311,-.731,.366,.494,pale,7,.347,blue)
        b.cyl(i*.557,1.799,-.731,.369,.989-.4*Math.abs(i),blue,7,.007,navyInk)
      }
    }
  })
}
const navyInk=0x182333,grayInk=0x7c91a3
export function avenue(b,i){
  b.local([0,0,0],1,i*TAU/5,()=>road(b,i))
  dots(b,...point(i*TAU/5,7.02,-1),2.861,1.9,0xa4bdde,87)
}
export function wahr(b){
  const R=b.rand
  for(let i=0;i<5;i++)b.local([0,0,0],1,i*TAU/5,()=>road(b,i))
  b.cyl(0,-1.86,0,.31,1.322,navyInk,16,2.816,black)
  b.cyl(0,-.53,0,2.81,.601,paleInk,16,2.89,blue)
  b.cyl(0,.077,0,2.437,.477,blue,10,2.46,navyInk)
  b.cyl(0,.551,0,2.49,.197,ice,10,2.469,navyInk)
  // Buttresses, galleries and a high platform with Silbern at its crown.
  for(let j=0;j<3;j++){
    const y=.76+j*1.117,r=1.669-.134*j
    b.cyl(0,y,0,r,.957,silverInk,10,r-.051,blue,.571,PI/10)
    b.cyl(0,y+.957,0,r+.1,.116,ice,10,r+.07,navyInk,.61,PI/10)
    b.cyl(0,y+1.072,0,r,.086,blue,10,r,navyInk,.6,PI/10)
    for(let k=0;k<20;k++){
      const a=k*TAU/20+PI/20
      b.box(...point(a,r-.015,y+.043),.152,.861,.113,k%2?frost:blue,a)
    }
  }
  for(let j=0;j<32;j++){
    const a=j*TAU/32
    if(j%3===0)b.rod(point(a,2.43,.21),point(a,1.33,3.69),.145,ice,.108,5)
    else iceHouse(b,...point(a,2.36,.461),.365,R(.24,.971),a)
  }
  b.cyl(0,4.12,0,1.367,.481,ice,12,2.331,black)
  b.cyl(0,4.57,0,2.415,.295,0xb1c0d1,12,2.421,blue)
  for(let j=0;j<24;j++)b.box(...point(TAU*j/24,2.368,4.55),.255,.486,.13,frost,TAU*j/24,navyInk)
  b.local([0,4.88,0],.457,0,()=>{keep(b);silbern(b)})
  for(let i=0;i<84;i++){
    const a=R(0,TAU),d=R(7.55,10.047)
    b.ring(0,R(-1.35,-.6),0,d,b.pick([0x516584,0x7383ac,0xb0c2d4]),12,a,a+R(.03,.445))
  }
  dots(b,0,1,0,10.12,5.24,0x7488a5,383)
}
const paleInk=0xb9cbdf,silverInk=0xa5b2cb
