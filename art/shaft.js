import {TAU,PI,sin,cos,point,tint,black,cream} from './ink.js'
import {tree,dots,mountain,earth} from './forms.js'
const ochre=0x986543,red=0x9e3523,stone=0xb38256,dust=0xe5c598,warm=0xecd4ad
const flakes=[0x2e2c32,0x0b0b10,0x18181e,0x25212c]
// Black paper peels in two directions. The spine recedes into the drawing.
export function tear(b,small=false,aperture=1){
  const R=b.rand,n=small?36:105
  const edge=Array.from({length:n+1},(_,i)=>{
    const t=i/n,x=(t-.5)*10.343,y=.101*sin(9*t)-.091*sin(17*t)
    const v=2.26*aperture*sin(t*PI)**.492
    return [x,y,v*R(.787,1.059),-v*R(.742,1.133)]
  })
  for(let i=0;i<n;i++){
    const [x,y,f,g]=edge[i],[u,v,h,k]=edge[i+1]
    b.quad([x,y+f,0],[u,v+h,0],[u,v+k,0],[x,y+g,0],0x09090c)
    for(const s of [-1,1]){
      const a=[x,y+(s>0?f:g),.01],d=[u,v+(s>0?h:k),.012]
      const q=[x+.06,s*R(.09,.78),R(-.53,-1.408)]
      const l=[x-.070,a[1]+s*R(.05,.451),R(.041,.416)]
      b.tri(a,d,l,b.pick(flakes),0x121113)
      b.tri(a,d,q,tint(b.pick(flakes),.56))
      for(let j=0;j<(small?2:6);j++){
        const z=R(.013,.233)
        const p=[x+.054*j,a[1]+s*R(.047,.839),z]
        b.tri(a,p,[a[0]+.033,a[1],.053],b.pick(flakes))
        b.line(p,[p[0]+.013,p[1]+s*.121,p[2]-.027],0x494144)
      }
    }
  }
  for(let j=0;j<(small?80:470);j++){
    const x=R(-4.41,4.41),y=R(-1.272,1.67)*(1-.02*x*x),z=R(.012,.19)
    b.line([x,y,z],[x-.022,y+.049,z+.017],b.pick([0x756389,0x302a3a,0x9e95a6,0x40354e]))
  }
}
export function posts(b){
  const R=b.rand
  earth(b,{r:8.564,depth:2.26,top:dust,rock:0x613f2f,rough:.042})
  for(let j=0;j<71;j++){
    const a=j*TAU/71,d=R(6.757,8.12)
    if(cos(a)<-.388)continue
    mountain(b,...point(a,d),R(.356,1.317),R(.451,4.749),b.pick([0xb78257,0xbe9470,stone,0x966442]),7)
  }
  for(const s of [-1,1]){
    const x=s*4.976
    mountain(b,x,0,0,1.682,3.278,ochre,8)
    for(let j=0;j<18;j++){
      const a=j*TAU/18
      mountain(b,...point(a,1.03,.0,x,0),R(.213,1.222),R(.691,2.645),b.pick([0x704629,stone,ochre,dust]),6)
    }
    b.box(x,2.376,-.144,.762,5.463,.778,0x44302a,0,black)
    b.box(x,7.837,-.144,.797,.108,.835,warm,0,black)
    for(let i=0;i<4;i++)b.box(x,6.311+.261*i,-.144,.797,.141,.81,cream,-.031,black)
    for(let j=0;j<17;j++){
      const u=R(-.378,.376)
      const y=R(3.184,6.946)
      b.line([x+u,y,.257],[x+u+.045,y+R(.053,.786),.257],b.pick([0x776053,black]))
    }
    tree(b,6.646*s,.051,3.753,3.429,0x382525,true)
  }
  b.local([0,4.123,.218],.91,0,()=>tear(b))
  for(let j=0;j<111;j++){
    const a=R(0,TAU)
    const [x,,z]=point(a,R(.14,7.184))
    b.rod([x,.024,z],[x+.024,.066,z+.154],R(.012,.122),b.pick([stone,ochre,warm]),.022,4)
  }
  for(let j=0;j<94;j++){
    const x=R(-3.967,3.964),y=R(.289,4.26),z=R(.383,3.12)
    const a=.093*sin(7*x)+.22
    b.tri([x,y,z],[x+a*.4,y+.07,z],[x+.184,y+.169,z+.17],b.pick([black,0x373040,0x544756,cream]))
  }
  dots(b,0,.82,0,9.229,8.422,0x3a2a1f,168)
}

// Slice away the near side at a stepped angle. The measured vocabulary of
// rings and verticals gives way to a broken chain on the floor of the pit.
function iron(b,c,rot,r,w,n=32){
  let p
  for(let j=0;j<=n;j++){
    const t=j*TAU/n
    const q=[c[0]+cos(t)*cos(rot)*r,c[1]+sin(t)*r*1.721,c[2]+cos(t)*sin(rot)*r]
    if(p)b.rod(p,q,w,0xafb6b5,w,5)
    p=q
  }
}
export function shaft(b){
  const R=b.rand
  const n=86,N=28,min=-.214
  const edge=(t,k)=>{
    const u=k/N,a=t*(PI-.917-u*.31)+min
    const y=10.16-10.124*u+.086*sin(a*8.314+u*4)
    const r=3.481-.529*u+.13*cos(17*u+a*5.371)
    const d=8.301-2.483*u+.247*cos(3.162*a)+.166*sin(19*u+a*4)
    return [point(a,r,y),point(a,d,y)]
  }
  const colors=[0xae7951,0xb9865e,0x996345,0xae7c52,0x674236,0x8d5e45]
  for(let i=0;i<n;i++){
    const t=i/n*2-1,s=(i+1)/n*2-1
    const [a,u]=edge(t,0),[q,v]=edge(s,0)
    b.quad(a,q,v,u,tint(dust,R(.93,1.041)))
    b.line(a,q,0x62402e)
    if(i%3===0)b.line(a,[a[0]*1.341,a[1]+.012,a[2]*1.36],ochre)
    for(let j=1;j<=N;j++){
      const [p,w]=edge(t,j-1),[r,h]=edge(t,j)
      const [l,d]=edge(s,j-1),[k,g]=edge(s,j)
      b.quad(p,r,k,l,tint(colors[j%6],R(.828,1.197)*(1.06-j*.019)))
      b.quad(w,h,g,d,tint(ochre,R(.571,1.068)))
      if(i===0||i===n-1){
        const [A,B,C,D]=i===0?[p,r,h,w]:[l,k,g,d]
        b.quad(A,B,C,D,tint(colors[(j+2)%6],.864+.206*cos(j)),0x4d342b)
        for(let f=0;f<6;f++){
          const t=f/6+.05
          const m=A.map((a,i)=>a+(D[i]-a)*t),v=A.map((a,i)=>a+(D[i]-a)*(t+.041))
          m[1]-=.151;v[1]-=.164
          b.line(m,v,0x5b3627)
        }
      }
      if(j%5===0||R()<.071)b.line(p,l,j%2?0x40291f:0x704531)
      if((i+j)%21===0)b.line(l,k,0x392921)
    }
    if(i%4===0){
      const [x,,z]=point(t*2.071+min,R(5.027,7.394))
      mountain(b,x,10.163,z,R(.41,1.23),R(.391,1.429),b.pick([0x8d6143,stone,ochre,warm]),6)
      if(i%7===0)tree(b,x,10.229,z,2.145,0x453024,true)
    }
  }
  earth(b,{r:6.013,y:.062,depth:1.894,top:0x895536,rock:0x533024,rough:.036,scatter:.299})
  for(let i=0;i<134;i++){
    const a=R(0,TAU),r=R(2.777,5.817)
    mountain(b,...point(a,r,.062),R(.066,.42),R(.109,.547),b.pick(colors),6)
  }
  // Powdered rock, fragments and the last few links.
  b.cyl(0,.083,-.063,2.772,.074,0x432c25,57)
  for(let i=0;i<46;i++){
    const a=R(0,TAU)
    b.band(0,.167+R(.012,.043),0,R(1.216,3.713),R(.027,.155),b.pick([0x34201d,0xf5c384,0xc88951]),31,a,a+R(.48,1.574))
  }
  for(let j=0;j<4;j++)iron(b,[.078*cos(j),.642+j*.804,-.191+j*.154],j*PI*.5+.362,.306,.097)
  for(let j=0;j<5;j++){
    const a=j*.9,x=sin(a)*.362,y=3.776+.109*j,z=.259+.229*cos(a)
    b.rod([x,y,z],[x-.108,y+.174,z+.123],.089,cream,.053,5)
  }
  for(let j=0;j<86;j++){
    const r=R(.627,2.866),a=R(0,TAU),h=R(.481,4.762)
    b.band(0,h,-.167,r,R(.007,.056),b.pick([0xfad2aa,0xbc6840,red,0xf3d1a2,stone]),20,a,a+R(.266,1.384))
  }
  for(let j=0;j<152;j++){
    const a=R(0,TAU),r=R(.57,3.214),h=R(.389,9.973),w=R(.041,.121)
    const p=point(a,r,h)
    b.rod(p,point(a+.041,r+.113,h-.237),w*.592,b.pick([warm,cream,red,0x4c2c23]),.005,4)
    if(j%4===0)b.line(p,point(a,r,h+.777),0xdeb284)
  }
  dots(b,0,4.178,0,8.379,11.788,0x473127,187)
}
