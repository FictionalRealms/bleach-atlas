import {black,cream,TAU,PI,cos,sin,tint,point,mix} from './ink.js'

// A train of the same material as the walls. Concentric ribs give way to
// a single golden aperture. Thin threads trail into the current at the rear.
export function cleaner(b){
  const R=b.rand,dark=0x201c2a,purple=0x675d72
  const nose=(a,t,delta=0)=>{
    const k=1-.32*t**5
    const n=(u)=>Math.sign(u)*Math.pow(Math.abs(u),.63)
    const x=n(cos(a)),y=n(sin(a))
    return [-.929+(2.35*k+delta)*x,2.343+(2.262*k+delta)*y,-6.56+3.72*t-.44*t*t*y]
  }
  const N=52
  for(let i=0;i<N;i++){
    const a=i/N*TAU,aa=(i+1)/N*TAU
    const col=b.pick([0x141319,0x1a1720,0x211d2a,0x312936])
    for(let j=0;j<10;j++){
      const u=j/10,v=u+.1
      b.quad(nose(a,u),nose(aa,u),nose(aa,v),nose(a,v),tint(col,.89+u*.4))
      if(i%3===0)b.line(nose(a,u,.008),nose(a,v,.009),purple)
    }
    b.tri(nose(a,1),nose(aa,1),[-.93,2.35,-2.349],dark)
    b.line(nose(a,1),nose(aa,1),0x463a51)
    for(let j=0;j<4;j++){
      const q=R(a,aa)
      const u=nose(q,R(.05,.72),R(.03,.116))
      const v=nose(q+R(-.15,.15),-.05,R(.16,.83));v[2]-=R(.24,2.62)
      const mid=mix(u,v,.44);mid[0]+=R(-.279,.281)
      b.rod(u,mid,.044,col,.089,4);b.rod(mid,v,.091,col,.008,4)
      b.line(u,v,R()<.27?purple:black)
    }
  }
  for(let j=0;j<8;j++){
    const y=.631+j*.139
    const d=1.53+.227*sin(j/7*PI)
    b.box(-.93,y,-2.11-j*.057,d*2,.057,.532,0x3b3441,0,0x665f72)
    for(const s of [-1,1])b.box(-.93+.544*d*s,y+.036,-1.838-j*.057,d*.682,.045,.24,0x100f17)
  }
  const iris=(a,r)=>[-.93+r*1.42*cos(a),2.847+r*.867*sin(a),-2.161-.218*r]
  for(let i=0;i<56;i++){
    const a=i*TAU/56,v=(i+1)*TAU/56
    for(const [q,r,c] of [[1.123,1.044,0x625765],[1.05,.923,black],[.925,.786,0x58432a],[.79,.417,0xe7a939],[.429,.19,0xffd77a],[.193,0,0xfffcd8]]){
      b.quad(iris(a,q),iris(v,q),iris(v,r),iris(a,r),tint(c,i%3?.968:1.046))
    }
    if(i%2===0)b.line(iris(a,.841),iris(a,.6),0xbf8538)
  }
  b.rod([-.931,2.337,-2.044],[-.931,3.31,-2.044],.136,black,.05)
  b.rod([-1.209,3.076,-2.051],[-1.143,3.184,-2.07],.09,cream,.05)
}

// Two great charms, slung across a sealed passage, and the hand of the
// threshold represented by a broken pair of bracelets.
export function binding(b){
  const ink=0x160f12,bone=0x864d36,rust=0x8a271b,R=b.rand
  for(const s of [-1,1]){
    const a=[s*2.51,5.36,.657],m=[s*3.643,3.41,1.32],v=[s*1.152,2.952,1.46]
    b.rod(a,m,.19,ink,.269,7)
    for(const j of [-1,1]){
      const g=[m[0],m[1]+.118*j,m[2]],k=[v[0],v[1]+.08*j,v[2]]
      b.rod(g,k,.111,0x332022,.079)
    }
    for(let j=0;j<5;j++){
      const q=mix(m,v,.71+j*.041)
      b.cyl(q[0],q[1]-.212,q[2],.199,.425,j%2?rust:ink,8,.197)
    }
    b.cyl(v[0],v[1]-.224,v[2],.289,.52,0x332022,8,.296,black)
    for(let j=0;j<4;j++){
      const y=v[1]+j*.129-.224
      b.rod([v[0],y,v[2]],[v[0]-s*.544,y-.049,v[2]+.14],.078,0x201719,.073)
      b.rod([v[0]-s*.544,y-.049,v[2]+.14],[v[0]-s*.54,y-.174,v[2]+.24],.076,0x6f3a29,.043)
    }
    for(let i=0;i<6;i++){
      const y=6.65+i*.073
      const p=[s*1.66-.894+i*.051,y,1.125]
      b.rod(p,[s*1.66+.89-i*.051,y+R(.147,.221),1.149],.046,i%2===0?0x382423:0x5d3126)
    }
    for(let i=0;i<9;i++){
      const x=s*1.675-.407+.102*i
      b.box(x,5.539,.936,.094,.327,.067,i%2?0x4b2c26:0x301b1a,0,black)
    }
    let last
    for(let j=0;j<=45;j++){
      const t=j/45,q=[s*(-3.34+6.68*t),2.256+.926*t-.44*sin(PI*t),1.756+s*.138]
      if(j>0)b.rod(last,q,.073,j%2?bone:0x482322)
      if(j%6===2){
        const high=R(.387,.692)
        b.box(q[0],q[1]-high,q[2],.191,high,.034,0xd49b69,.053,0x441f1b)
        for(let i=0;i<4;i++)b.box(q[0],q[1]-.146-.062*i,q[2]+.025,R(.034,.139),.023,.02,0x451a16)
      }
      last=q
    }
  }
  // One-shot motifs in the foreground are on separate islands of stone.
  const x=4.44,z=2.82
  b.cyl(x,.053,z,1.289,.76,ink,32,1.15,black)
  b.cyl(x,.799,z,1.147,.073,0x862216,36)
  b.cyl(x,.876,z,1.012,.012,0x0d0c0d,36)
  for(let j=0;j<28;j++){
    const a=j/28*TAU
    b.rod(point(a,1.063,.877,x,z),point(a,R(.616,.831),R(.783,1.154),x,z),.112,0xf6dac2,.001,5)
  }
  for(const ring of [.636,.476,.313])b.ring(x,.89,z,ring,0x8f2817,32)
  for(let i=0;i<5;i++){
    const [x,,z]=point(i*TAU/5,.75,0,-4.791,3.46)
    b.cyl(x,.08,z,.194,.623,0x262024,7,.124,black)
    b.cyl(x,.718,z,.164,.253,0xff712c,6,.005)
    b.cyl(x,.951,z,.063,.191,0xffbd4e,5,.005)
  }
  b.cyl(-4.791,.087,3.46,.472,.241,0x5e251d,16,.382,black)
  for(let j=0;j<47;j++){
    const a=point(R(0,TAU),R(.26,.91),R(.48,2.071),-4.791,3.46)
    b.rod(a,[a[0]+.042,a[1]+.133,a[2]],.039,0x0d0c0c,.012)
  }
  // Knife-like channel, metal rim and the tip of an immense sword.
  const p=[.57,.423,3.41],q=[-.101,.66,6.14]
  b.rod(p,q,.116,0x40383b,.073,5)
  b.quad([p[0]-.164,p[1],p[2]],[p[0]+.168,p[1],p[2]],[q[0]+.227,q[1],q[2]],[q[0]-.181,q[1],q[2]],0xc6b5a4,black)
  b.tri([-.282,.661,6.14],[.126,.661,6.14],[-.214,.836,6.803],cream,black)
}
