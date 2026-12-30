import {miniature} from './compounds.js'
import {clinic,shop,residence,store,schoolyard,station,waterway,park} from './karakura.js'
import {TAU,PI,sin,cos,point,mix,tint,black,cream,vermilion} from './ink.js'
import {earth,mountain,tree,hall,gate,pagoda,dots,roof} from './forms.js'
import {layers,districtList} from '../data/locations.js'

export function tenement(b,x,y,z,w,d,h,clr,detail=0){
  const R=b.rand, levels=Math.max(1,Math.floor(h/.29))
  b.box(x,y,z,w,h,d,clr,0,0x28272a,.42)
  const c=tint(clr,.245)
  if(levels>1){
    for(let i=1;i<=levels;i++){
      const fy=y+(i-.55)*h/levels
      if(b.detail||detail){
        b.box(x,fy,z+d*.503,w*.83,.08,.014,i%4?c:0x564c48)
        b.line([x-w*.505,fy,z-d*.44],[x-w*.505,fy,z+d*.44],c)
        if(b.detail||detail)for(let j=0;j<5;j++){
          const u=x+w*(j-2)*.19
          b.line([u,fy,z+d*.503+.012],[u,fy+.084,z+d*.503+.012],cream)
        }
      }else{
        b.line([x-w*.41,fy,z+d*.508],[x+w*.41,fy,z+d*.508],c)
      }
    }
    b.box(x,y+h,z,w*1.028,.07,d*1.028,0xd9d8ce,0,black)
    if(R()>.3)b.box(x+w*.24,y+h+.05,z-.12*d,w*.27,h*.08,d*.37,0xbcb8b3,0,black)
    if(R()>.55)b.line([x,y+h,z],[x,y+h+R(.14,.53),z],black)
    if(b.detail&&levels>2){
      const type=Math.abs(Math.floor(x*36+z*52))%5
      for(let k=0;k<levels;k++){
        if(type===0){
          b.box(x,y+h*k/levels+.074,z+d*.55,w*.99,.054,d*.16,0xbab8af,0,black)
          b.line([x-.48*w,y+h*k/levels+.16,z+d*.64],[x+.48*w,y+h*k/levels+.16,z+d*.64],black)
          for(let j=0;j<=6;j++)b.line([x+w*(j-3)/6,y+h*k/levels+.07,z+d*.64],[x+w*(j-3)/6,y+h*k/levels+.16,z+d*.64],black)
        }
        if(type===2)for(const s of [-1,1])b.box(x+s*w*.51,y+h*k/levels+.08,z,.024,.07,d*.94,0x36383b)
      }
      if(type===4){
        b.cyl(x-.145*w,y+h,z,w*.137,.29,0xc4b7a2,9,w*.137,black)
        b.cyl(x-.145*w,y+h+.225,z,w*.146,.04,0x343435,9)
      }
      if(type===3&&levels>4){
        b.box(x+.4*w,y,z+.5*d,.087,h+.16,.08,0x342c25)
        b.box(x+.4*w,y+h-.54,z+.5*d+.065,.15,.72,.048,0xac3222)
      }
    }
  }else{
    roof(b,x,y+h,z,w*1.15,d*1.13,.19,b.pick([0x2f3032,0x626366,0x17191e,0x757478]))
  }
}
function pylon(b,x,z,h){
  const w=h*.096
  for(const s of [-1,1]){
    b.rod([x+w*s,0,z],[x,h,z],.026,black,.014,4)
    for(let j=0;j<8;j++){
      const t=j/8
      b.line([x+w*s*(1-t),t*h,z],[x-w*s*(1-t-.125),(t+.125)*h,z],black)
    }
  }
  for(const t of [.62,.76,.91])b.box(x,h*t,z,w*3.7,.043,.052,black)
}
function wire(b,p,q,bow=.45,c=black){
  let u=p
  for(let i=1;i<=16;i++){
    const t=i/16,v=mix(p,q,t);v[1]-=bow*4*t*(1-t)
    b.line(u,v,c);u=v
  }
}
export const river=t=>.7+sin(t*.38)*.8-t*.12
function bridge(b,z,train){
  const x=river(z)
  for(const s of [-1,1]){
    b.box(x+s*1.22,-.22,z,.21,.64,.66,0xa5a5a2,0,black)
    b.box(x,.27,z+s*.4,3.82,.25,.04,train?black:0x424245)
    for(let i=0;i<8;i++){
      const u=x-1.9+.475*i
      b.line([u,.72,z+s*.405],[u+.475,.72,z+s*.405],black)
      b.line([u,.72,z+s*.405],[u,.52,z+s*.405],black)
    }
  }
  b.box(x,.25,z,3.96,.22,.82,0xbebcb5)
  if(train){
    for(let i=0;i<6;i++){
      const px=x-3+i*1.21
      b.box(px,.47,z,1.17,.39,.4,cream,0,black)
      b.box(px,.545,z+.21,1.14,.077,.016,vermilion)
      for(let j=0;j<6;j++)b.box(px-.48+j*.19,.67,z+.215,.145,.105,.016,black)
    }
  }
}
function antenna(b,x,z,h){
  for(const s of [-1,1])for(const f of [-1,1]){
    const a=[x+s*h*.091,0,z+f*h*.091],p=[x+s*.085,h*.67,z+f*.085]
    b.rod(a,p,.089,vermilion,.038)
    for(let i=0;i<6;i++){
      const v=mix(a,p,i/6), w=mix(a,p,(i+1)/6)
      w[0]=2*x-w[0]
      b.rod(v,w,.027,i%2?vermilion:black,.019,3)
    }
  }
  b.box(x,.52*h,z,.89,.47,.88,black,0,black)
  b.box(x,.52*h+.25,z,.91,.12,.91,cream)
  b.cyl(x,.54*h,z,.13,h*.46,vermilion,8,.021)
  for(let i=0;i<4;i++)b.cyl(x,h*(.66+i*.077),z,.119-i*.017,.13,cream,7)
}
function landmark(b,id,x,z){
  const red=vermilion
  if(id==='senna'){
    for(let i=-2;i<=2;i++)for(let k=-1;k<=1;k++){
      const a=x+i*.226,d=z+k*.29
      b.box(a,.08,d,.22,.191,.222,0x8d8680,0,black)
      b.box(a,.21,d,.114,.23+b.rand(.02,.19),.133,0xc7bfad,0,black)
    }
    for(const s of [-1,1])tree(b,x+.65*s,0,z-.35,1.13,0x465338)
  }else if(id==='koga'){
    earth(b,{x,z,y:.27,r:1.269,facets:29,depth:1.24,top:0xa39f93,rock:0x282526,scatter:.06})
    b.cyl(x,.27,z,1.14,.036,0x86a7b5,22,1.12,0x536370)
    for(let i=0;i<40;i++){
      const a=i*TAU/40
      mountain(b,...point(a,1.11,.274,x,z),.238,b.rand(.08,.21),0x73736c,5)
      b.line(point(a,.77,.311,x,z),point(a+.17,.77,.314,x,z),0xacc6d2)
    }
    for(let j=0;j<4;j++){
      const p=point(j*TAU/4,.51,.28,x,z)
      b.cyl(...p,.113,1.02,0xd2cabd,6,.085,0x302a24)
      b.ring(x,.32+j*.067,z,.54,0x472437,26)
    }
    b.cyl(x,.28,z,.281,.92,0x3b3332,7,.217,black)
  }else if(['asano','arisawa','kojima','inoue-home','ishida','sado'].includes(id))residence(b,x,z,id)
  else if(['sewing','hirohyaku','shop-street'].includes(id))store(b,x,z,id)
  else if(['park','town-park','yumisawa'].includes(id))park(b,id,x,z)
  else if(id==='mashiba'){
    tenement(b,x,0,z,1.65,.92,1.106,cream,1)
    b.sign('馬芝中',x,.712,z+.493,.712,.205)
  }else if(id==='furin'){
    hall(b,x,.03,z,1.58,.974,.72,1,0x3b464b)
    b.sign('風臨会館',x,.462,z+.524,.734,.159)
  }else if(id==='sukari'){
    for(let i=0;i<25;i++){
      const u=b.rand(-.57,.57),v=b.rand(-.47,.47)
      b.box(x+u,.05,z+v,b.rand(.13,.35),b.rand(.05,.28),b.rand(.15,.34),b.pick([0x999683,0x4e4d4a,0xc6c3bf]),i*.852,black)
    }
  }else if(id==='bount'){
    b.box(x,0,z,1.55,1.34,.95,0xaf9782,0,black)
    roof(b,x,1.32,z,1.9,1.24,.83,0x493e3d)
    for(const s of [-1,1]){
      b.cyl(x+.69*s,0,z+.49,.27,1.773,0xc0ac98,8,.29,black)
      b.cyl(x+.69*s,1.77,z+.49,.32,.794,0x2d333b,8,0,black)
    }
    for(let j=0;j<3;j++)b.box(x+.29*(j-1),.638,z+.48,.172,.405,.029,black)
    b.box(x,0,z+.495,.361,.522,.047,0x392627,0,black)
  }else if(id==='clinic')clinic(b,x,z)
  else if(id==='shop')shop(b,x,z)
  else if(id==='school'){
    tenement(b,x,0,z,2.8,1,1.5,cream,1)
    // The railings, roof hut and air handlers echo the lunch stop above.
    b.box(x-.815,1.565,z-.134,.493,.393,.467,cream,0,black)
    b.box(x-.815,1.957,z-.134,.568,.058,.495,0xbcbbae,0,black)
    b.box(x-.849,1.576,z+.106,.204,.334,.037,0x47525a,0,black)
    b.box(x-.818,2.018,z-.126,.321,.103,.337,0x686a67)
    if(b.detail){
      for(const s of [-1,1]){
        b.line([x-1.379,1.762,z+.474*s],[x+1.379,1.762,z+.474*s],black)
        b.line([x+1.375*s,1.762,z-.471],[x+1.375*s,1.762,z+.471],black)
        for(let j=0;j<39;j++){
          const u=x-1.376+.0724*j
          b.line([u,1.582,z+.474*s],[u,1.764,z+.474*s],j%4?0x585a59:black)
        }
        for(let j=0;j<12;j++){
          const v=z-.47+.087*j
          b.line([x+1.375*s,1.565,v],[x+1.375*s,1.764,v],0x444446)
        }
      }
      for(let j=0;j<2;j++)b.box(x+.589+j*.238,1.588,z-.238,.17,.139,.132,0x7e807e,0,black)
      b.box(x-.494,1.583,z+.232,.376,.011,.253,0x596477,.128)
    }
    b.box(x,0,z+.36,.53,1.98,.6,cream,0,black)
    b.box(x,1.58,z+.68,.32,.31,.014,black)
    b.box(x,1.6,z+.7,.24,.24,.014,cream)
    b.box(x,0,z+1.15,2.7,.033,1.11,0xb9b2a0)
    schoolyard(b,x,z)
  }else if(id==='hospital'){
    tenement(b,x,0,z,2.03,1.16,2.65,cream,1)
    b.box(x-.7,0,z+.42,.53,3.06,.6,0xf0efe9,0,black)
    b.box(x-.7,2.73,z+.74,.36,.1,.04,red)
    b.box(x-.7,2.59,z+.74,.1,.36,.04,red)
    b.box(x,.636,z+.671,1.37,.293,.33,cream,0,black)
    b.sign('空座総合病院',x,.779,z+.843,1.24,.219)
    b.box(x,.02,z+.625,1.05,.624,.185,0x353d42,0,black)
    for(let i=-2;i<=2;i++)b.box(x+.203*i,.036,z+.74,.022,.599,.017,cream)
  }else if(id==='warehouse'){
    for(let i=0;i<3;i++){
      const u=x+(i-1)*.68
      b.box(u,0,z,.66,.89,1.52,0xb5b5af,0,black)
      roof(b,u,.88,z,.71,1.58,.37,0x535155)
      b.box(u,.1,z+.764,.47,.47,.018,black)
    }
  }else if(id==='matsukura'){
    tenement(b,x,0,z,1.51,.97,2.18,0xb3b0a5,1)
    b.box(x,.06,z+.541,.693,.565,.094,0x222125)
    b.sign('松倉病院',x,.84,z+.526,1.036,.294,{bg:'#d7ccb4'})
    for(let j=-1;j<2;j++)b.rod([x-.32,.19+j*.1,z+.61],[x+.33,.472+j*.107,z+.61],.036,0x675548)
  }else tenement(b,x,0,z,1.04,.98,1.18,cream)
}
export function human(b){
  const R=b.rand
  earth(b,{rough:.054,depth:2.86,top:0xbcbcb5,rock:0x26272b})
  // Two low banks, a glancing river and three crossings.
  for(let i=-20;i<20;i++){
    const a=i/2,c=(i+1)/2,x=river(a),u=river(c)
    b.quad([x-1,.029,a],[u-1,.029,c],[u+1,.029,c],[x+1,.029,a],0xcad4d5)
    for(const s of [-1,1]){
      b.quad([x+s*.92,.03,a],[u+s*.92,.03,c],[u+s*1.22,.23,c],[x+s*1.22,.23,a],s===1?0x8d8e94:0xe1ded6,black)
      for(let j=0;j<4;j++){
        const xx=x+R(-.75,.75),zz=a+R(0,.42)
        b.line([xx,.04,zz],[xx+R(.02,.22),.04,zz],cream)
      }
    }
  }
  waterway(b,river(-7.5)-1.15)
  station(b)
  gate(b,5.94,.13,-5.94,1.26,.25)
  hall(b,6.38,0,-6.37,.96,.72,.64,1)
  hall(b,-2.1,.025,.64,1.28,.91,.83,1,0x5b2721)
  b.sign('ラーメン',-2.1,.484,1.133,.89,.28,{bg:'#b42a24',fg:'#f4e4cd'})
  const locked=layers.human.filter(p=>!p.parent&&!['onose','fake','karakura','station','karasu','hollow-fort','takakomo','ramen'].includes(p.id))
  for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
    const x=i*.93,z=j*.9,q=Math.hypot(x,z)
    if(z<-6.74&&z>-8.38&&x<1.33||Math.abs(x-4.41)<1.705&&Math.abs(z+.52)<.81)continue
    if(Math.hypot(x+2.1,z-.64)<1.05||Math.hypot(x-6.12,z+6.12)<1.089)continue
    if(q>9.73||Math.abs(x-river(z))<1.52||Math.abs(z)<.39||Math.abs(x+2.86)<.28)continue
    if((z>4.61&&x>-6.46&&x<-2.95&&z<7.23)||(z>5.18&&x>3.67&&x<7.15&&z<7.38))continue
    if(locked.some(p=>['clinic','shop'].includes(p.id)&&
      Math.abs(x-p.xyz[0])<(z>p.xyz[2]?2.34:1.87)&&z>p.xyz[2]-1.42&&z<p.xyz[2]+2.57))continue
    if(locked.some(p=>Math.abs(p.xyz[0]-x)<(p.id==='school'?1.85:1.22)&&Math.abs(p.xyz[2]-z)<(p.id==='school'?1.95:1.15))) continue
    const d=Math.hypot(x+1.8,z+2.9)
    const h=R(.17,.7)+Math.max(0,1-d/5.2)*R(1,4.6)
    tenement(b,x,0,z,R(.57,.83),R(.52,.78),h,b.pick([0xf3f1eb,0xbec0bd,0xe2e2df,0xe5e4e0,0xededeb,0xa6a7a9]))
  }
  for(const p of locked)landmark(b,p.id,p.xyz[0],p.xyz[2])
  bridge(b,-5.6,false);bridge(b,0,true);bridge(b,5.5,false)
  for(const a of [-.21,.21])b.line([-9.9,.32,a],[9.9,.32,a],black)
  for(let i=-9;i<=9;i+=2.24){
    if(Math.abs(i-.7)<1.9)continue
    b.box(i,0,0,.13,.24,.73,0xb2b4b1)
  }
  for(const x of [-3.07,7.32]){
    let prev
    for(let j=0;j<4;j++){
      const z=j*3.66-5.55, h=R(1.6,2.26),p=[x,h,z]
      b.cyl(x,0,z,.042,h,black,5);b.box(x,h-.1,z,.65,.054,.06,black)
      if(prev)for(const a of [-.24,0,.24])wire(b,[x+a,prev[1]-.1,prev[2]],[x+a,h-.1,z],.26)
      prev=p
    }
  }
  for(let i=0;i<48;i++){
    const a=R(0,TAU),[x,y,z]=point(a,R(8.6,9.9))
    if(z>5&&x>3&&x<7.5)continue
    if(Math.abs(x-river(z))>1.4)tree(b,x,y,z,R(.4,1.22),b.pick([0x3a3831,0x5f6153,0x25292a,0x929383]))
  }
  for(let j=0;j<9;j++)mountain(b,-7.48+j*.148,.023,-6.79,.547,.75+.38*cos((j-4)*.48),0x544d43,6)
  b.box(-6.94,.01,-6.89,.42,.43,.88,black,.13)
  b.box(-6.94,.01,-6.15,.42,.43,.25,black,.13)
  antenna(b,-1.35,-4.56,6.55)
  pylon(b,4.1,-7.65,3.8);pylon(b,-5.9,-6.5,3.8)
  for(const h of [2.36,2.9,3.46])wire(b,[-5.9,h,-6.5],[4.1,h,-7.65],.92)
  dots(b,0,-1,0,10.5,3)
}
function tower(b){
  const x=1.1,z=-.4
  b.cyl(x,.02,z,1.02,.81,0xe9e7de,32,.77,black)
  b.cyl(x,.85,z,.78,3.7,cream,44,.49,black,.64)
  for(let i=0;i<16;i++){
    const a=i/16*TAU
    b.line(point(a,.78,.85,x,z),point(a,.495,4.55,x,z),0x686567)
  }
  b.cyl(x,4.54,z,.59,.45,cream,32,.59,black,.62)
  for(let i=0;i<12;i++){
    const a=i*TAU/12
    b.rod(point(a,.592,4.7,x,z),point(a,.592,4.89,x,z),.042,black)
  }
  for(const h of [4.52,4.93,5.07])b.cyl(x,h,z,.66,.077,0x242326,36)
  b.cyl(x,5.13,z,.53,.12,cream,36,.46,black)
  b.cyl(x,5.25,z,.35,.14,cream,28,.3,black)
  b.cyl(x,5.39,z,.042,.75,black,8,0)
}
function sokyoku(b){
  const R=b.rand
  const x=-1.33,z=.42
  b.cyl(x,0,z,1.94,2.67,0xc1b7a4,35,1.24,black,.56)
  for(let i=0;i<47;i++){
    const a=TAU*i/47
    const p=point(a,R(1.7,2.32),0,x,z), q=point(a,R(.98,1.24),R(2.28,2.72),x,z)
    b.rod(p,q,R(.15,.43),b.pick([0xbeb6a8,0xe3d9bc,0xb6af9d,0x868070,0xd3cebf]),R(.07,.2))
    b.line(p,q,0x4b413e)
  }
  b.cyl(x,2.64,z,1.34,.12,0xe7d9bf,23,1.35,0x58514c)
  for(let i=0;i<82;i++){
    const a=R(0,TAU),r=R(.85,1.28)
    b.tri(point(a,r,2.77,x,z),point(a+.07,r-.13,2.77,x,z),point(a+.025,r-.17,2.77,x,z),0x978975)
  }
  for(let i=0;i<12;i++){
    const a=i*TAU/12
    b.rod(point(a,1.2,2.76,x,z),point(a,1.2,2.89,x,z),.018,black)
    b.line(point(a,1.2,2.86,x,z),point(a+TAU/12,1.2,2.86,x,z),0x292525)
  }
  const k=vermilion
  b.box(x-.16,2.72,z,.11,1.74,.09,black)
  b.box(x-.16,4.12,z,1.06,.11,.09,black)
  for(const s of [-1,1])b.box(x-.16+.43*s,4.06,z,.07,.3,.09,black)
  b.cyl(x+.43,2.8,z-.57,.056,2.59,k,6,.034)
  b.rod([x+.43,5.3,z-.57],[x+.42,5.92,z-.57],.16,black,0)
  for(let i=0;i<4;i++)b.line([x+.41,4.82+i*.05,z-.57],[x+R(.78,1.46),4.85+i*.063,z-.56],k)
  b.box(-.1,2.61,-.15,2.28,.12,.37,cream,-.35,black)
}
function settlement(b){
  const R=b.rand
  // Cluster narrow homes along a few curving streets, with the outer rings much looser.
  for(let j=0;j<4;j++){
    const t=j*PI/2
    b.quad(point(t-.034,6.47,.026),point(t+.034,6.47,.026),point(t+.027,10.5,.026),point(t-.027,10.5,.026),0xdfd6be,0x908679)
    for(let i=0;i<6;i++){
      const a=t+(i+.5)*PI/12
      b.line(point(a,6.6,.02),point(a-.04,10.2,.02),0x9b957e)
    }
  }
  for(const p of districtList){
    const [x,,z]=p.xyz,t=Math.atan2(x,-z),radius=Math.hypot(x,z)
    const outer=p.number>50, inner=p.number<38
    const n=b.detail?outer?3:5:outer?2:4
    const blocks=R()
    for(let j=0;j<n;j++){
      const a=t+(j-(n-1)/2)*.14/n+R(-.012,.012)
      if(Math.abs(Math.sin(a*2))<.064)continue
      const [u,,v]=point(a,radius+R(-.175,.17))
      const h=R(.092,outer?.31:.47),w=R(.17,.34),d=R(.14,.39),r=a+R(-.28,.26)
      if((blocks<.17&&outer)||R()<.075){
        const c=b.pick([0x303537,0x313228,0x4d4b42,0x757162,0x816f4e])
        b.cyl(u,.06,v,R(.18,.34),R(.34,.79),c,6,R(.045,.164))
        continue
      }
      if(outer&&blocks<.23)continue
      b.box(u,.027,v,w,h,d,b.pick([0xd8d2be,0xe9e3d7,0xaeaa9b,0xc6c3b3]),r)
      const g=b.pick([0x292725,0x484440,0x2e3033,0x4c4844,0x888477,0x5b5853])
      const cr=cos(r),sr=sin(r)
      for(const s of [-1,1]){
        const f=d*s*.58
        const off=k=>[u+k*w*.57*cr-f*sr,h+.037,v+k*w*.57*sr+f*cr]
        const ridge=k=>[u+k*w*.57*cr,h+.14,v+k*w*.57*sr]
        b.quad(off(-1),off(1),ridge(1),ridge(-1),tint(g,s===1?1.2:.78))
        if(b.detail||j===0)b.line(off(-1),off(1),black)
      }
    }
    if((p.main||p.number%5===0)&&b.detail)tree(b,x,0,z,R(.42,1.02),p.main?0xad3924:0x34352f)
  }
}
export function soul(b,occupied=null){
  const R=b.rand
  earth(b,{r:10.65,rough:.049,depth:3.44,rock:0x222123,top:0xc8beaa,facets:152})
  settlement(b)
  // The walls form a perfect circle, interrupted only at the four main roads.
  b.cyl(0,.01,0,6.53,.09,cream,112,6.53,black)
  for(let j=0;j<4;j++){
    const t=PI/2*j
    for(let i=0;i<30;i++){
      const a=t+(i+.5)*PI/60,[x,,z]=point(a,6.38)
      if(i===0||i===29)continue
      b.box(x,0,z,.35,.89,.32,cream,a,0x575551,.62)
      b.box(x,.875,z,.36,.068,.37,0x45433d,a)
      if(i%5===0)b.box(x,0,z,.11,1.05,.46,0xe3ddcc,a,black)
    }
    const [x,,z]=point(t,6.4)
    b.box(x,0,z,.91,.91,.45,0x202025,t,black)
    hall(b,x,.85,z,1.18,.66,.48,1,0x1b1a1a,t,true)
    const g=point(t,6.99)
    gate(b,g[0],.04,g[2],.78,t)
  }
  // Seireitei is the part replaced. Keep the wall, suburbs and horizon
  // registered to exactly the same coordinates through the transition.
  if(occupied){
    b.local([0,.113,0],.613,0,()=>occupied(b,'invasion'))
    shiba(b)
    return
  }
  for(const r of [1.86,3,3.68,4.05,5.2,5.95]){
    b.band(0,.106,0,r,.095,0xcac5b9)
    b.ring(0,.111,0,r,0x89827b)
  }
  const reserved=[...layers.squads,...layers.soul.filter(p=>['academy','manor','46','srdi'].includes(p.id))]
  for(let ring=0;ring<10;ring++){
    const r=1.38+ring*.51
    const n=Math.floor(TAU*r/.5)
    for(let i=0;i<n;i++){
      const a=(i+.53)*TAU/n, [x,,z]=point(a,r)
      if(Math.abs(x)<.18||Math.abs(z)<.18||Math.hypot(x+1.25,z-.4)<1.58||Math.hypot(x-1.1,z+.4)<1||
        reserved.some(p=>Math.hypot(p.xyz[0]-x,p.xyz[2]-z)<.89))continue
      if(R()<.1){tree(b,x,.09,z,R(.38,.82),R()<.23?0xb23c27:0x444c3f);continue}
      const h=R(.14,.49),w=R(.33,.48),d=R(.23,.38)
      b.box(x,.09,z,w,h,d,cream,a,0x4b4b48,.67)
      const c=b.pick([0x202125,0x353438,0x242526,0x686664,0x7f7c78])
      if(b.detail||i%2===0)roof(b,x,.09+h,z,w*1.11,d*1.16,.16,c,a)
      else b.box(x,.09+h,z,w*1.16,.08,d*1.25,c,a)
    }
  }
  for(const p of layers.squads)miniature(b,p,p.number)
  hall(b,-2.83,.15,-3.13,.98,.6,.54,2,0x422325)
  hall(b,-3.1,.15,2.76,1.13,.82,.58,2,0x3d3a38,.31)
  b.cyl(3.9,.2,-1.9,.92,.66,cream,12,.8,black)
  b.cyl(3.9,.86,-1.9,.96,.49,0x343335,12,.085)
  pagoda(b,2.96,.28,-2.97,.94,5)
  for(const [x,z] of [[-4.65,.6],[3.1,3.65],[-2,-2.5],[1.8,2.5]])pagoda(b,x,.16,z,.78,4)
  tower(b);sokyoku(b)
  shiba(b)
}
function shiba(b){
  hall(b,-7.51,.112,3.77,.762,.531,.51,1,0x514831)
  b.cyl(-8.04,.15,3.8,.184,1.85,0x282528,12,.153,black)
  for(let i=0;i<5;i++)b.cyl(-8.04,.76+.296*i,3.8,.185,.063,0x715440,12)
  b.box(-7.56,.672,4.085,.81,.181,.076,black)
  dots(b,0,-.5,0,11,3.4,black,160)
}

export function transferPillar(b,fallen){
  const R=b.rand,stone=0xefe4cc,ink=0x33252c
  for(let i=0;i<5;i++)b.box(0,i*.146,0,1.67-i*.17,.153,1.67-i*.17,stone,0,ink)
  const h=fallen?1.13:5.66
  b.box(0,.73,0,.87,h,.87,stone,0,ink)
  for(const s of [-1,1])for(const t of [-1,1]){
    b.box(.42*s,.74,.42*t,.066,h,.069,ink)
    for(let j=0;j<4;j++)b.box(.442*s,.86+j*.166,.442*t,.124,.083,.125,0xa67944,0,black)
  }
  if(fallen){
    // Sheared edge, with blocks scattered into a widening fault.
    for(let i=0;i<18;i++)mountain(b,R(-.397,.397),1.81,R(-.39,.39),.132,R(.21,.62),b.pick([ink,stone,0xbd8160]),5)
    const block=(k)=>b.box(.11*k,.12,-1.19-k*.46,.83,.94,.46,tint(stone,R(.6,.97)),k*.159,ink)
    for(let i=0;i<6;i++)block(i)
    for(let j=0;j<36;j++)b.box(R(-.96,1.73),R(.01,.38),R(-1.18,1.8),R(.1,.38),R(.1,.35),.21,stone,j*.65,ink)
    for(let j=0;j<27;j++){
      const p=[R(-.35,.38),R(1.88,4.25),R(-.33,.43)],d=R(.01,.086)
      b.box(...p,d,d*.91,d,b.pick([black,cream,0xb0180d]),j*.59)
    }
    return
  }
  for(const h of [1.27,5.84,6.29,6.47])b.box(0,h,0,1.1,.117,1.1,ink,0,black)
  b.box(0,6.54,0,1.42,.21,1.42,stone,0,ink)
  for(let j=0;j<4;j++)b.local([0,0,0],1,j*PI/2,()=>{
    b.box(0,1.53,.446,.479,3.99,.03,0xcbb493,0,0x85513d)
    b.box(0,1.61,.467,.41,3.82,.033,0xc53121)
    for(let i=0;i<8;i++){
      const y=1.81+i*.46,w=.12
      b.line([0,y-w,.493],[-w,y,.493],0xffeeca)
      b.line([-w,y,.493],[0,y+w,.493],0xffeeca)
      b.line([0,y+w,.493],[w,y,.493],0xffeeca)
      b.line([w,y,.493],[0,y-w,.493],0xffeeca)
    }
  })
  for(let i=0;i<6;i++){
    const k=R(0,TAU)
    b.band(0,R(6.9,7.17),0,R(.86,1.21),R(.023,.05),0xe53c24,15,k,k+R(.59,3.1))
  }
}
export function replica(b){
  human(b)
  const p=layers.replica.slice(0,4),R=b.rand
  for(const [i,{xyz:[x,,z]}] of p.entries()){
    b.local([x,0,z],1,0,()=>transferPillar(b,i===0))
    const [u,,v]=p[(i+1)%4].xyz
    // Edges are cartographic. The gaps show where the square has failed.
    for(let j=0;j<3;j++){
      const h=6.96+j*.092,c=j===0?0xffce84:0xe94923
      const a=[x,h,z],q=[u,h,v]
      for(let k=0;k<44;k++){
        if(i===0&&k<19||i===3&&k>24||j&&R()<.68)continue
        b.line(mix(a,q,k/44),mix(a,q,(k+.98)/44),c)
      }
    }
  }
  for(let j=0;j<140;j++){
    const a=R(0,TAU),d=R(1.41,4.1)
    const v=point(a,d,R(4.23,6.86))
    b.line(v,[v[0]+R(.012,.084),v[1]+.07,v[2]],b.pick([0xffc474,0xbf3017,0x5a3027]))
  }
}
