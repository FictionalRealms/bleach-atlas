// A survey of the four corners of the empty town. The city and these
// ground-level views share a pillar model with the same point of failure.
// Feathers, thorns and chain are visual references to the individual duels.
import {TAU,cos,sin,PI,point,mix,black,cream,vermilion} from './ink.js'
import {tree,earth,mountain,dots} from './forms.js'
import {replica,tenement,transferPillar} from './cities.js'
import {chain} from './otherworlds.js'
import {tear} from './shaft.js'
const brick=0x8e3f38,honey=0xf6d4ad,ink=0x231f23
const sides=[-1,1]
function streets(b,angle,id){
  const R=b.rand
  const fallen=id==='ikkaku-pillar',green=id==='yumichika-pillar',viaduct=id==='kira-pillar'
  earth(b,{r:8.329,top:0x453e41,rock:0x1c181a,depth:1.946,scatter:.74,rough:.035})
  // Facing the center of town from each successive corner.
  b.local([0,0,0],1,angle,()=>{
    const ledge=0xa39183
    for(let j=0;j<3;j++){
      for(const s of sides){
        const x=(5.124+j*.773)*s,z=3.81-j*3.426
        const start=s>0?z:-z
        if((viaduct||fallen)&&start>0||green)continue
        b.box(x,.033,start,1.376,.214,3.096,ledge,0,black)
        for(let i=0;i<2;i++){
          const h=R(1.017,3.942)+(s>0?.391*j:.196*(3-j))+(viaduct?1.78:fallen?-.97:.662)
          tenement(b,x,.244,start+i*1.371-.716,1.278,1.322,h,b.pick([0xefdcca,0xa89183,0xb7aaa1,0xccbfb1]))
        }
      }
    }
    for(let j=-3;j<=3;j++){
      const x=j*1.468,z=-6.593+.142*x*x
      const h=green?.43:fallen?R(.401,1.36):R(1.147,3.142)+Math.abs(j)*.669
      tenement(b,x,.016,z,1.428,1.471,h,b.pick([0xd9caba,0xc3b4a1,0x9e897e,0x897f7d]))
    }
    if(green){
      // A retaining wall at the edge of a stand of trees.
      for(let j=0;j<33;j++){
        const a=-2.463+j*4.919/32
        const [x,,z]=point(a,5.781)
        b.box(x,.017,z,1.04,1.037,.276,0x817770,a,ink)
        b.box(x,1.042,z,1.138,.125,.354,0xdad0bf,a,ink)
        tree(b,...point(a,7.012),R(1.738,5.843),b.pick([0x544451,0x3e3537,0x272330]),j%4!==0)
      }
      for(let j=0;j<37;j++){
        const a=R(0,TAU),p=point(a,R(3.854,6.755),.042)
        b.cyl(...p,R(.13,.393),.081,0x54454a,6)
      }
      for(let j=0;j<6;j++){
        b.box(0,.018,4.436+j*.452,4.577+j*.166,.062+.094*j,.454,0xaf9e94,0,ink)
      }
    }
    if(viaduct){
      for(const s of sides){
        const x=5.618*s
        for(let j=0;j<4;j++)b.box(x,.011,-3.384+j*2.145,.612,1.347,.74,0xb3a999,0,black)
        b.box(x,1.243,.0,1.779,.275,10.529,0x857675,0,black)
        for(const t of sides){
          b.box(x+t*.78,1.519,.0,.123,.269,10.47,0xc1bdb3,0,ink)
          b.box(x+t*.516,1.521,.0,.079,.072,10.477,ink,0,black)
        }
        for(let j=0;j<34;j++)b.box(x,1.558,-5.034+j*.304,1.29,.104,.094,0x6e473c)
      }
      // Rooftop transmitters and a sagging pair of overhead leads.
      for(const s of sides){
        const x=s*5.014
        for(const z of [-2,1,4]){
          b.cyl(x,.032,z,.083,4.225,ink,6,.067)
          b.box(x+s*.446,4.208,z,1.694,.091,.092,ink,0,black)
        }
        for(let k=0;k<3;k++){
          const pts=[]
          for(let j=0;j<=32;j++)pts.push([x+s*(.198+j*.001+k*.269),4.263-Math.abs(sin(j*PI/16))*.164,-2+j*6/32])
          b.path(pts,ink)
        }
      }
    }
    if(fallen){
      for(let j=0;j<45;j++){
        const x=R(-4.412,4.424),z=R(3.487,6.612),w=R(.194,1.059)
        b.box(x,.023,z,w,R(.063,.325),w*.611,b.pick([ink,0x695e5f,0x726868]),R(-.37,.293),black)
      }
      for(const s of sides)for(let j=0;j<16;j++){
        const x=s*R(4.362,5.979),z=R(1.171,4.111)
        b.rod([x,.014,z],[x+s*R(-.61,.73),R(.727,2.517),z+.112],.113,ink,.089,4)
      }
      for(let j=0;j<8;j++){
        const x=R(3.763,5.542),z=R(3.136,5.179)
        b.box(x,.052,z,.838,.674,.773,b.pick([0xbba896,0x706153,cream]),j,ink)
      }
    }

    for(const s of sides)for(let j=-7;j<=7;j++){
      const z=j*.821,x=s*4.426
      b.box(x,.018,z,.414,.151,.791,0xbca997,0,ink)
      b.box(x-s*.347,.021,z,.104,.054,.818,cream)
    }
    // A zebra crossing and the dividing line.
    if(!green&&!viaduct&&!fallen)for(let i=-7;i<=7;i++)b.box(i*.475,.025,5.563,.234,.051,1.63,cream,0,0x2e2426)
    for(let j=0;j<=7;j++)b.box(0,.026,j*.63-4.75,.078,.043,.361,0xde9b4c)
    for(let k=-5;k<=5;k++){
      for(let i=-5;i<=5;i++)if(k*k+i*i<35){
        const x=i*.526,z=k*.526
        b.box(x,.081,z,.52,.064,.521,b.pick([0xb4a395,0x9a877d,0xbb9d82,0x92817a]),0,0x45383b)
      }
    }
    if(!green&&!viaduct&&!fallen)for(const s of sides){
      const x=s*4.056,z=4.543
      b.cyl(x,.081,z,.087,3.349,ink,8,.059,black)
      b.box(x,.084,z,.228,.298,.219,0x978475,0,black)
      b.box(x,2.819,z,.529,.079,.426,ink,0,black)
      b.box(x,3.103,z,.212,.489,.716,black,0,ink)
      for(let i=0;i<3;i++)b.box(x,3.186,z+.041+.214*(i-1),.227,.262,.166,i===0?0xec4122:0x325051,0,black)
    }
  })
  const h=fallen?3.558:8.16
  for(let j=0;j<91;j++){
    const a=R(0,TAU),d=R(.714,8.216),y=R(.027,h)
    const u=point(a,d,y)
    b.rod(u,[u[0]+R(.017,.092),y+.131,u[2]-.014],R(.004,.051),b.pick([0xeb9b47,0xd23019,0xcc8876,cream]),.006,4)
  }
}
function wing(b,x,y,z,u,v,w){
  const R=b.rand
  const pt=(t,r)=>[x+cos(u)*t+w*(t*t*.136+sin(u)*r),y+v*t+.09*sin(t*PI),z+sin(u)*t-cos(u)*r]
  const h=R(.821,1.466)
  b.rod(pt(0,0),pt(h,0),.039,ink,.006)
  for(let k=0;k<16;k++){
    const t=k/16,l=(k+1)/16
    const r=.174*sin(PI*t)**.372
    const c=b.pick([0x74192a,vermilion,0xb32f26,0x952113])
    for(const s of sides)b.quad(pt(t*h,0),pt(l*h,0),pt(l*h+.124,r*s),pt(t*h+.066,r*s),c)
  }
}
function feather(b){
  const R=b.rand
  for(let i=0;i<67;i++){
    const a=R(0,TAU),r=R(1.658,4.124),y=R(.176,.292)
    wing(b,...point(a,r,y),a,0,.4)
  }
  for(let j=0;j<29;j++){
    const a=R(.347,5.821),r=R(2.216,4.192),y=R(.252,4.532)
    wing(b,...point(a,r,y),a,R(.823,1.089),.381)
  }
}
function thorn(b,origin,point,shade){
  b.rod(origin,point,.104,shade,.057,5)
  for(let j=0;j<3;j++){
    const p=mix(origin,point,.173+j*.31)
    b.rod(p,[p[0]+(j%2?-.212:.128),p[1]+.276,p[2]-.169],.096,ink,.01,4)
  }
}
function flowers(b){
  const R=b.rand
  for(let j=0;j<49;j++){
    const a=j/49*TAU,r=R(2.616,3.929)
    const h=R(4.812,8.334)*(1-Math.max(0,-cos(a))*.899)
    let q=point(a,r,.122)
    const shift=R(.134,.348)
    for(let i=0;i<8;i++){
      const t=(i+1)/8,p=point(a+shift*t+sin(15*t+a)*.124,r+.494*sin(t*4),.122+t*h)
      thorn(b,q,p,i%2?ink:black)
      q=p
    }
    for(let i=0;i<4;i++){
      const d=i*PI*.5,P=point(d,.424,q[1]+.163,q[0],q[2])
      b.rod(q,P,.143,b.pick([0x927eaf,0xc6b1d6,0x7d528f]),.029)
    }
    b.cyl(...q,.119,.184,0xd39088,6,.084)
  }
  for(let i=0;i<163;i++){
    const a=R(0,TAU),p=point(a,R(1.483,4.613),R(.195,5.887))
    b.rod(p,[p[0]+.131,p[1]+.059,p[2]+.03],.081,b.pick([0xb270bb,0x8663a9,0xb398d3,0xdfc1e1]),.008)
  }
}
function links(b){
  // Loose chain drawn in two intersecting curves. Pale shards catch the light.
  const R=b.rand
  const f=(t,s)=>point(t*6.383+s*1.218,3.218+.561*sin(t*5),.312+t*4.738+.237*sin(t*16))
  chain(b,t=>f(t,1),63,.298,0x1c1a1e)
  chain(b,t=>f(t,-1),63,.298,0x2a2527)
  for(let i=0;i<46;i++){
    const a=R(0,TAU),r=R(1.761,3.157),y=R(.292,4.623),v=point(a,r,y)
    b.tri(v,point(a+.082,r,y+.277),point(a+.096,r+.163,y+.127),cream,0x7f736d)
  }
}
function rubble(b){
  const R=b.rand
  for(let i=0;i<34;i++){
    const a=R(0,TAU),d=R(1.687,4.782),w=R(.154,.64),p=point(a,d,.103)
    mountain(b,...p,w,R(.2,.633),b.pick([stoneGray,0xd5c4af,brick,ink,cream]),6)
  }
  for(let j=0;j<84;j++){
    const a=R(0,TAU),r=R(.317,3.923),y=R(.318,5.361),w=R(.044,.294)
    b.box(...point(a,r,y),w,w*.892,w*.71,b.pick([0xf0dac8,0xe6b489,0xb75236,0xa9968e,black]),a,ink)
  }
  for(let i=0;i<29;i++){
    const x=R(-1.017,1.429),y=R(2.456,5.191),z=R(-1.346,1.163)
    b.rod([x,y,z],[x*1.34,y+R(.283,1.743),z+.141],.019,i%3===0?vermilion:honey,.004,4)
  }
}
const stoneGray=0x9e928c
export function corner(b,id){
  const fallen=id==='ikkaku-pillar'
  const angle=({'ikkaku-pillar':-.18,'kira-pillar':.19,'hisagi-pillar':.073,'yumichika-pillar':-.211})[id]
  streets(b,angle,id)
  b.local([0,.147,0],fallen?1.476:1.35,fallen?-1.331:angle,()=>transferPillar(b,fallen))
  if(fallen)rubble(b)
  if(id==='kira-pillar')feather(b)
  if(id==='yumichika-pillar')flowers(b)
  if(id==='hisagi-pillar')links(b)
  dots(b,0,3.682,0,8.792,8.021,0x8b5433,210)
}
export function overTown(b){
  b.local([0,-3.372,0],.796,.142,()=>replica(b))
  b.local([.589,5.791,-2.156],1.326,-.087,()=>tear(b,false,.67))
  for(let i=0;i<107;i++){
    const a=b.rand(0,TAU),q=point(a,b.rand(1.527,6.963),b.rand(-1.115,5.488))
    b.line(q,[q[0]+.083,q[1]+.163,q[2]-.052],b.pick([vermilion,cream,ink]))
  }
}
