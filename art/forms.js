import {TAU, PI, cos,sin,point,mix,tint,black,cream,vermilion} from './ink.js'

// A broken edge, like a stone relief pulled from a sheet of printmaking ink.
export function earth(b,{x=0,z=0,y=0,r=10,depth=3.4,rough=.035,top=0xe9e6dd,rock=0x222023,ice=false,scatter=1,flat=false,facets=128}={}){
  const R=b.rand, n=b.detail?facets*2:facets
  let last,first
  for(let i=0;i<=n;i++){
    const t=i*TAU/n, w=r*(1+rough*(R(-.65,.65)+sin(t*5)*.7+sin(t*13)*.36))
    const g=depth*(.6+sin(7*t)*.12+cos(13*t)*.11+R(-.08,.25))
    const edge=point(t,w,y,x,z),lip=point(t,w*(1+R(-.02,.016)),y-R(.09,.33),x,z)
    const mid=point(t,w*R(.75,.97),y-g*.56,x,z)
    const deep=point(t,w*R(.4,.88),y-g*R(.82,1.25),x,z)
    const q=i===n?first:[edge,lip,mid,deep]
    if(last){
      const f=R(.42,1)
      b.tri([x,y,z],last[0],q[0],top)
      b.quad(last[0],q[0],q[1],last[1],flat?rock:tint(top,f*.89),0x282525)
      b.tri(last[1],q[1],q[2],ice?b.pick([0xb1c8da,0x88a5b9,0x43586a]):tint(rock,R(.6,2.12)))
      b.tri(last[1],q[2],last[2],tint(rock,f))
      b.quad(last[2],q[2],q[3],last[3],tint(rock,R(.48,1.2)))
      b.tri(q[3],last[3],[x,y-depth*1.1,z],tint(rock,.58))
      if(R()<.55)b.line(q[0],q[2],black)
      if(R()<.4)b.tri(q[1],mix(last[1],q[1],.65),mix(q[1],q[2],R(.2,.9)),tint(top,f*.9))
      if(R()<.35)b.line(q[1],mix(q[1],q[2],.75),tint(top,.43))
    }else first=q
    last=q
  }
  // Restrained flecks, fractured strata and flying nib marks, kept near the cut.
  for(let i=0;i<scatter*(b.detail?526:421);i++){
    const a=R(0,TAU),rad=r*R(.61,1.105), h=depth*R(.26,1.13)
    const [u,,v]=point(a,rad,y,x,z)
    const m=R(.011,.133),cold=R()<.76?black:rock
    const bottom=y-h
    if(i%7===0&&rad<r*.98){
      const tx=R(0,.25)
      b.tri([u,y-depth*.27,v],[u+.026,y-depth*.38,v],[u+tx,bottom-.21,v-.05],cold)
    }else if(i%4===0){
      b.tri([u-m,bottom,v],[u,bottom+R(.5,1.6)*m,v+m],[u+m*.6,bottom-m*.4,v],cold)
      for(let j=0;j<4;j++){
        const k=u+R(-.36,.36),l=bottom+R(-.2,.25)
        b.line([k,l,v],[k+.024,l-.012,v+.034],cold)
      }
    }else b.line([u,bottom+.01,v],[u+R(.0,.06),bottom-R(.011,.084),v],cold)
  }
}

export function roof(b,x,y,z,w,d,h,c=black,rot=0,lip=.13){
  const v=(u,j,k)=>[x+u*cos(rot)-k*sin(rot),y+j,z+u*sin(rot)+k*cos(rot)]
  const top=w*.21, e=lip*h
  const a=v(-top,h,0),p=v(top,h,0)
  for(const s of [-1,1]){
    const A=v(-w*.5,e,d*s*.5),B=v(w*.5,e,d*s*.5)
    const L=v(-w*.35,.28*h,d*s*.26),M=v(w*.35,.28*h,d*s*.26)
    b.quad(A,B,M,L,tint(c,s===1?1:.69))
    b.quad(L,M,p,a,tint(c,s===1?.92:1.22))
    const q=v(s*top,h,0),l=v(s*.5*w,e,-d*.5),r=v(s*.5*w,e,d*.5)
    const f=v(s*.35*w,.28*h,-d*.26),g=v(s*.35*w,.28*h,d*.26)
    b.quad(l,f,g,r,tint(c,1.6));b.tri(f,q,g,tint(c,.76))
    b.line(l,r,black);b.line(A,B,black)
    if(b.detail&&w>.84){
      for(let j=0;j<14;j++)b.line(mix(A,B,j/14),mix(L,M,j/14),tint(c,j%2?1.75:.65))
      for(const [corner,bend,end] of [[A,L,a],[B,M,p]])b.path([corner,bend,end],tint(c,1.65))
    }
  }
  b.rod(v(-w*.28,h,0),v(w*.28,h,0),w*.016,tint(c,1.09))
}
export function hall(b,x,y,z,w,d,h,levels=1,c=0x292830,rot=0,accent=false){
  b.box(x,y,z,w*1.03,h*.13,d*1.04,0xcac5b9,rot,black)
  y+=h*.13
  for(let k=0;k<levels;k++){
    b.box(x,y,z,w,h*.69,d,cream,rot,black)
    if(w>1 || (b.detail&&w>.66)){
      for(let j=-2;j<=2;j++){
        const u=w*.192*j,v=d*.508
        b.box(x+u*cos(rot)-v*sin(rot),y,z+u*sin(rot)+v*cos(rot),w*.033,h*.7,d*.025,j===0&&accent?vermilion:black,rot)
      }
      for(const s of [-1,1])b.box(x-sin(rot)*s*d*.51,y+h*.52,z+cos(rot)*s*d*.51,w*.98,h*.12,d*.05,black,rot)
      b.box(x-sin(rot)*d*.515,y,z+cos(rot)*d*.515,w*.32,h*.59,d*.02,accent?vermilion:0x413637,rot)
    }
    roof(b,x,y+h*.64,z,w*1.24,d*1.3,h*.57,c,rot)
    w*=.82;d*=.83;y+=h*.94;h*=.94
  }
  return y
}

export function pagoda(b,x,y,z,s,n=4,c=0x202024){
  const h=hall(b,x,y,z,s,s*.93,s*.48,n,c,.09,true)
  b.cyl(x,h,z,.035*s,.72*s,black,6,0)
  for(let i=0;i<6;i++)b.cyl(x,h+s*(.21+i*.06),z,s*(.08-i*.008),s*.02,black,8)
}
export function gate(b,x,y,z,w,rot=0,c=vermilion){
  const across=(a,h,u,v,col)=>b.box(x+cos(rot)*a*w,y+h*w,z+sin(rot)*a*w,u*w,v*w,.076*w,col,rot)
  for(const s of [-1,1]){
    across(s*.32,0,.071,.84,c)
    across(s*.32,0,.1,.15,0x1a191a)
  }
  across(0,.78,1,.075,c)
  across(0,.86,1.07,.045,black)
  across(0,.58,.88,.049,c)
  across(0,.625,.09,.18,black)
}
export function tree(b,x,y,z,h,c=0x393939,sparse=false){
  const R=b.rand
  b.rod([x,y,z],[x,y+h*.82,z],h*.06,sparse?c:black,h*.012,4)
  const n=b.detail?7:4
  for(let i=0;i<n;i++){
    const a=i*2.4, w=R(.08,.32)*h, t=R(.48,.9)*h
    const p=[x,y+t*.68,z],q=point(a,w,y+t,x,z)
    if(sparse){
      b.rod(p,q,.023*h,c,.014*h,3)
      const h1=point(a+.4,w*1.5,y+t+h*R(.04,.19),x,z)
      b.rod(q,h1,.015*h,c,.002*h,3)
      b.rod(q,point(a-.34,w*1.1,y+t+.14*h,x,z),.012*h,c,.003*h,3)
    }else{
      const rad=h*R(.15,.29)
      b.cyl(q[0],q[1]-.08*h,q[2],rad,h*.22,tint(c,R(.6,1.2)),5,rad*.5)
      b.cyl(q[0],q[1]-.15*h,q[2],rad*.6,h*.07,c,5,rad)
    }
  }
}
export function mountain(b,x,y,z,r,h,c=0x535052,n=17){
  const R=b.rand
  let last,first
  const peak=[x+R(-.4,.4)*r,y+h,z+R(-.3,.3)*r]
  for(let i=0;i<=n;i++){
    const a=i/n*TAU, p=i===n?first:[point(a,r*R(.85,1.12),y,x,z),point(a,r*R(.31,.83),y+h*R(.3,.83),x,z)]
    if(last){
      const f=(.75+.28*sin(a+2))*R(.72,1.14)
      b.tri(last[0],last[1],p[0],tint(c,.61*f))
      b.tri(last[1],p[1],p[0],tint(c,f*.84))
      b.tri(last[1],peak,p[1],tint(c,f))
      if(i%3===0)b.path([...p,peak],tint(c,.56))
    } else first=p
    last=p
  }
}
export function crescent(b,x,y,z,r,c=cream,angle=.24){
  let prev
  for(let i=0;i<=56;i++){
    const a=(i/56-.5)*PI, p=sin(a),d=cos(a)
    const f=u=>[x+r*(cos(angle)*u+sin(angle)*p),y+r*(cos(angle)*p-sin(angle)*u),z]
    const v=[f(-d),f(-d*.55)]
    if(i)b.quad(prev[0],prev[1],v[1],v[0],c)
    prev=v
  }
}
export function dots(b,x,y,z,w,h,c=black,n=90){
  const R=b.rand
  for(let i=0;i<n;i++){
    const a=R(0,TAU),d=R(.75,1.13),r=R(.013,.065)
    const p=point(a,w*d,y+h*R(-.4,.6),x,z)
    b.tri(p,[p[0]+r,p[1]+r*.35,p[2]],[p[0]+r*.5,p[1]+r*R(.55,2.3),p[2]+r],c)
  }
}
