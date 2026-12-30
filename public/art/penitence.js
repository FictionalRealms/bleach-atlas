// One architectural relief follows the whole route between the prison,
// the high bridge, the execution ground and the foot of the cliff.
import {TAU,PI,cos,sin,point,mix,tint,black,cream,vermilion} from './ink.js'
import {earth,tree,hall,mountain,dots} from './forms.js'
const chalk=0xf8f6ee,steel=0x313136,sand=0xdccfb1,hair=0x504338,clay=0x755749
const sides=[-1,1]
function tower(b){
  // Ring of very narrow windows. A larger one faces the bridge and carries
  // the link to the view from inside Rukia's cell.
  b.cyl(0,.021,0,2.181,1.076,chalk,40,1.814,black)
  b.cyl(0,1.09,0,1.844,.233,steel,44,1.833)
  b.cyl(0,1.32,0,1.823,7.641,chalk,54,1.196,hair,.61)
  for(let i=0;i<32;i++){
    const a=i*TAU/32
    b.line(point(a,1.823,1.319),point(a,1.199,8.966),i%4===0?0x77767b:0xb9b9b5)
  }
  for(let j=0;j<12;j++){
    const y=1.76+j*.573
    b.ring(0,y,0,1.832-(y-1.32)*.0816,0xadaaa6)
  }
  b.cyl(0,8.96,0,1.282,.182,steel,56)
  b.cyl(0,9.141,0,1.521,.19,steel,56)
  b.cyl(0,9.323,0,1.377,1.572,chalk,48,1.377,black,.714)
  for(let i=0;i<20;i++){
    const a=i*TAU/20
    const [x,,z]=point(a,1.378)
    b.box(x,9.638,z,i===14?.311:.145,i===14?.943:.769,.053,steel,a,black)
    b.box(x,9.628,z,.25,.043,.114,black,a)
    if(i!==14)b.box(x,9.675,z,.031,.703,.06,cream,a)
  }
  for(const [i,r] of [1.491,1.531,1.568,1.516].entries())b.cyl(0,10.892+i*.124,0,r,.128,i===1?cream:steel,56)
  b.cyl(0,11.387,0,1.374,.235,chalk,48,1.164,steel)
  b.cyl(0,11.623,0,.947,.348,chalk,44,.791,steel)
  b.cyl(0,11.958,0,.185,.284,black,12,.149)
  b.cyl(0,12.232,0,.087,.963,black,8,.009)
  b.box(-1.487,5.613,.127,.542,1.741,1.04,steel,0,black)
  b.box(-1.712,5.818,.143,.146,1.349,.676,0x151315,0,black)
  for(const z of [-.397,.669])b.box(-1.563,5.771,z,.46,1.657,.202,cream,0,black)
  b.box(-1.753,7.33,.129,.91,.168,1.571,black,0,black)
}

function bridge(b){
  const beg=-1.722,n=36,len=6.452
  b.box(beg+len*.5,5.248,.132,len,.413,1.072,0x938474,0,hair)
  b.box(beg+len*.5,5.394,.132,len,.212,1.165,0xd6c8ad,0,hair)
  for(let i=0;i<=n;i++){
    const x=beg+len*i/n
    b.box(x,5.644,.132,len/n+.001,.127,1.213,tint(cream,.947+.034*cos(i*.83)),0,hair)
    for(const s of sides){
      const z=.132+.618*s
      if(i%3===0){
        b.box(x,5.48,z,.088,.746,.089,cream,0,hair)
        b.box(x,6.192,z,.119,.089,.118,steel,0,black)
      }
      if(i!==n)for(const y of [5.829,6.118])b.box(x+.088,y,z,.194,.042,.061,steel,0,black)
      if(i%4===0){
        b.box(x,5.117,z-s*.066,.097,.561,.098,0xaca494,0,hair)
        b.rod([x,5.347,z],[x+.374,5.582,z],.046,0x826c5c)
      }
    }
  }
}
function yard(b){
  const x=-4.085,z=.338
  // A plain scaffold stands against a restrained slash of red.
  b.cyl(x,5.795,z,.581,.089,0xc5b293,16,.591,steel)
  b.box(x,5.834,z,.236,3.611,.257,black,0,hair)
  b.box(x,8.749,z,2.072,.239,.224,black,0,hair)
  for(const s of sides){
    b.box(x+.839*s,8.589,z,.114,.671,.149,black)
    b.box(x+.837*s,9.146,z,.181,.179,.199,steel)
    for(let j=0;j<4;j++)b.box(x+.837*s,8.634+j*.103,z,.138,.044,.179,0xd4b985)
    b.rod([x+.076*s,6.728,z],[x+.326*s,5.837,z+.218],.094,steel,.129)
    b.box(x,5.893,z+s*.237,.438,.821,.124,steel)
  }
  const rx=x+1.218,rz=z-1.724
  b.cyl(rx,5.739,rz,.093,5.525,0xcc2c18,8,.092,black)
  for(let j=0;j<9;j++)b.cyl(rx,10.081+j*.09,rz,.109,.054,j%3===0?cream:0x6e311c,7)
  b.rod([rx,11.179,rz],[rx,12.528,rz],.292,black,.001,6)
  for(let j=0;j<7;j++){
    let last
    for(let i=0;i<=32;i++){
      const t=i/32,r=t*(1.526+j*.16)
      const p=[rx+r,10.759-j*.059+.19*sin(8*t+.173*j)+.242*t,rz+.138*sin(t*5.92)+j*.015]
      if(last)b.rod(last,p,(1-t)*.037,vermilion,(1-t)*.037,4)
      last=p
    }
  }
}
function hill(b){
  const R=b.rand
  const n=83,x=-5.012,z=.071
  const contour=(i,k)=>{
    const a=i*TAU/n
    const f=1+.034*sin(11*a)+.023*cos(17*a)
    const r=([3.911,3.453,3.296,3.287,3.671,3.703][k]-.801*Math.max(0,sin(a))*(k<3?1:.08))*f
    return point(a,r,[.06,1.675,3.913,5.057,5.516,5.731][k]+(k===5?0:.113*sin(13*a+k)),x,z)
  }
  for(let i=0;i<n;i++){
    const c=R(.812,1.137)
    for(let j=0;j<5;j++){
      const a=contour(i,j),p=contour(i+1,j),l=contour(i,j+1),m=contour(i+1,j+1)
      b.quad(a,p,m,l,tint([0x8f7966,0xb4a28a,0xcdbea2,0x84715f,0xe1d3b8][j],c*R(.941,1.052)))
      b.line(a,l,i%7===0?0x534537:0x796450)
      if(R()<.33){
        const k=mix(a,p,.516)
        b.tri(a,k,mix(a,l,.445),tint(0x766253,c))
      }
      if(j===4){
        b.tri(l,m,[x,5.731,z],0xdecdaa)
        b.line(l,m,hair)
      }
    }
  }
  b.cyl(x,5.736,z,3.531,.058,sand,49,3.46,hair)
  b.cyl(x,5.795,z,2.989,.018,0xeee1c8,63)
  for(let j=0;j<74;j++){
    const a=R(0,TAU),r=R(.181,3.371)
    b.line(point(a,r,5.817,x,z),point(a+.054,r+.041,5.818,x,z),0x8b806d)
  }
  // White woodland on the side furthest from the bridge.
  for(let i=0;i<37;i++){
    const a=R(-2.483,-.861),r=R(2.128,3.376),q=point(a,r,5.792,x,z)
    tree(b,...q,R(.591,1.967),b.pick([0xe9ece2,0xadae9f,cream,0x9a9b93]),true)
  }
  for(let j=0;j<28;j++){
    const a=(j+.442)*TAU/28
    if(cos(a)<-.74||Math.abs(a-PI/2)<.29)continue
    const p=point(a,3.202,5.792,x,z),q=point(a,3.202,6.092,x,z)
    b.rod(p,q,.036,black,.039,5)
    if(sin(a)>.139&&Math.abs(a-PI/2)>.553)b.line(q,point(a+TAU/28,3.202,6.09,x,z),0x64503f)
  }
  yard(b)
}
function switchbacks(b){
  const R=b.rand
  const n=5,h=5.667/n,each=15
  for(let j=0;j<n;j++){
    const sign=j%2?-1:1,z=3.798-.117*j
    for(let i=0;i<=each;i++){
      const f=i/each,x=-4.612+sign*(f-.5)*3.342,y=.101+(j+f)*h
      b.box(x,y-.273,z-.328,.238,.216,1.587,0x826f5c,0,0x463735)
      b.box(x,y-.084,z,.236,.094,.963,0xd7c2a2,0,hair)
      if(i%3===0){
        b.box(x,y-.124,z+.397,.068,.421,.054,0x6f5240,0,hair)
        if(i<each)b.rod([x,y+.245,z+.393],[x+.677*sign,y+.477,z+.393],.023,black)
      }
    }
    const x=-4.612+sign*1.95,y=.112+(j+1)*h
    b.box(x,y-.294,z-.126,.684,.271,.902,0xa4876b,0,hair)
    if(j===n-1)b.box(x,y-.12,z-.899,.679,.129,1.346,0xcead84,0,hair)
  }
  // Force the dark opening in front of the stone without hiding the
  // thickness of the portal. Low limestone steps lead down into the cave.
  const X=-6.971,Z=3.682
  for(let i=0;i<46;i++){
    const t=PI*(i/45-.5)
    const a=[X+1.144*sin(t),1.366*cos(t)+.267,Z-.209*Math.abs(sin(t))]
    const q=[X+1.438*sin(t)+R(-.217,.198),2.041*cos(t)+R(.04,.541),1.751]
    const color=tint([0xc49673,0xaa7e5a,0x906f57,0x937963][i%4],R(.86,1.084))
    b.rod(a,q,.254,color,.438,6)
    if(i%2===0){
      const k=mix(a,q,R(.159,.623))
      mountain(b,k[0],k[1]-.272,k[2],R(.219,.463),R(.523,.912),b.pick([clay,0x937458,0x94785c,0xb29172]),5)
    }
    b.rod(a,[a[0]+.118*cos(t),a[1]-.13,a[2]+.112],.271,color,.213,5)
  }
  for(const s of sides){
    b.rod([X+s*1.076,.06,Z-.176],[X+s*1.116,.487,Z-.257],.379,0x785d45,.291,5)
    b.box(X+s*.72,.032,Z-.214,.131,1.071,.221,0x282123,0,black)
  }
  b.box(X,.018,Z-.128,1.776,1.142,.341,0x101011)
  b.box(X,1.136,Z-.116,1.212,.324,.313,0x171415)
  for(let i=0;i<4;i++)b.box(X,.016,Z+.074+.097*i,1.28,.059+i*.023,.124,0x46392c,0,black)
  for(let i=0;i<15;i++){
    b.box(X+i*.232,.045,Z+.213+.196*i,.787,.055+.021*cos(i),.315,tint(sand,R(.76,1.062)),.432,hair)
  }
}
export function heights(b){
  const R=b.rand
  earth(b,{r:10.652,top:0x9b9184,rock:0x423931,depth:2.279,rough:.046,scatter:.462})
  // A line of roofs establishes the distance down to the streets.
  for(let i=-8;i<=8;i++){
    for(let j=0;j<3;j++){
      const x=i*1.12,z=-4.183-j*1.762
      if(x*x+z*z>99||(x<-4&&j===0))continue
      hall(b,x,.061,z,1.103,1.553,R(.551,1.135),R()>.694?2:1,b.pick([0x40383b,0x2b2b31,0x282427,0x474143]),0)
    }
  }
  for(let i=0;i<77;i++){
    const a=R(0,TAU),r=R(8.427,10.162),p=point(a,r)
    if(p[0]<-.749&&p[2]>.132)continue
    if(i%4===0)tree(b,...p,R(.659,2.436),0x433d38)
    else mountain(b,...p,R(.171,.733),R(.247,.854),b.pick([0x817669,0x695d53,0x564e49]),5)
  }
  for(let i=0;i<28;i++){
    const a=TAU*i/28,r=5.328,q=point(a,r,0,2.821,.145)
    if(q[2]<2.963||q[0]<-1.024)continue
    hall(b,q[0],.04,q[2],1.027,1.148,.786,1,0x252226,a)
  }
  b.local([6.091,.0,0],1,0,()=>tower(b))
  for(let i=0;i<5;i++)b.ring(6.091,.044,0,2.413+i*.14,0x514a49)
  bridge(b)
  hill(b)
  switchbacks(b)
  dots(b,0,.15,0,10.638,3.185,0x332422,122)
}
