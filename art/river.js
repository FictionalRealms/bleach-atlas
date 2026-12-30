// On the river the rain falls through the whole section, including the air
// above the houses. The two graveyards use different stone, light and views.
import {black,cream,vermilion,PI,TAU,sin,cos,point,tint,mix} from './ink.js'
import {earth,tree,mountain,roof} from './forms.js'
import {chain} from './otherworlds.js'

const wet=0x465969,rail=0x33353a,silver=0xbdd2d7,wind=0x657480
function lines(b,f,r=.023,c=black,n=18){
  for(let j=0;j<n;j++)b.rod(f(j/n),f((j+1)/n),r,c)
}
export function overhead(b,x,z,span,h,slope){
  for(const s of [-1,1]){
    const u=x+s*span*.5
    b.cyl(u,0,z,.134,h,0x51505a,9,.087,black)
    for(const y of [h-1.31,h-.512]){
      b.box(u,y,z,1.628,.115,.121,rail,0,black)
      for(const d of [-1,1]){
        b.cyl(u+d*.651,y+.107,z,.073,.229,0xcacbc3,7,.071)
        b.rod([u+d*.54,y,z],[u,y-.662,z],.037,black)
      }
    }
    b.cyl(u+.235,h-2.721,z,.266,.898,0x636367,12,.277,black)
    b.box(u,h-2.136,z,.677,.131,.162,rail)
  }
  for(const d of [-1,1])for(const y of [h-.218,h-1.016,h-1.576])
    lines(b,t=>[x+span*(t-.5)+.643*d,y-slope*sin(t*PI),z+sin(t*PI)*.174*d])
}
function umbrella(b){
  // Local basis tilted into the current. The rim touches the water on one side.
  const at=(a,r,h)=>[1.831*cos(a)*r,1.488+.364*h+1.793*r*sin(a),.366*sin(a)*r-1.785*h]
  for(let i=0;i<10;i++){
    const a=TAU*i/10,q=a+TAU/10
    const c=i%3===0?0xdc1c11:i%3===1?0xcb170e:0xe52813
    const p=at(a,1,0),v=at(q,1,0),l=at(a,.7,.452),m=at(q,.7,.452),top=at(0,0,.71)
    b.quad(p,l,m,v,c,black)
    b.tri(l,top,m,tint(c,1.172),black)
    b.rod(p,l,.018,0x501313)
    b.rod(l,top,.018,0x53141d)
    b.rod(p,at(a,1.052,-.053),.031,black)
    b.rod(at(a,.739,.392),at(0,0,.069),.027,0x2d2020)
  }
  b.rod(at(0,0,.903),at(0,0,-.61),.058,black)
  lines(b,t=>[.23*(1-cos(t*PI)),1.266-.053*sin(t*PI),1.089+.222*sin(t*PI)],.067)
}
export function river(b){
  const R=b.rand
  b.box(0,-.834,.042,16, .729,11.311,0x252d36,0,black)
  b.box(0,-.111,3.31,16.094,.175,5.031,wet,0,rail)
  // Stone revetment and a staircase interrupt the grassy embankment.
  const lift=z=>1.227-z*.554
  for(const s of [-1,1]){
    const x=s*8,c=1.253*s
    b.box(s*4.623,-.16,-2.34,6.765,.82,6.349,0x636971,0,rail)
    b.quad([x,lift(.881),.881],[c,lift(.881),.881],[c,lift(-3.517),-3.517],[x,lift(-3.517),-3.517],0x647066,black)
    for(let j=0;j<6;j++){
      const x=s*(1.784+j*1.132)
      b.box(x,-.062,.932,1.128,.789,.19,wind,0,rail)
    }
    for(let j=0;j<1232;j++){
      const x=R(1.258,7.99)*s,z=R(-3.502,.794),h=lift(z),u=R(.045,.23)
      b.tri([x-.037,h,z],[x+.034,h,z],[x-u*.55,h+u,z+.039],b.pick([0x485347,0x74816e,0x909682,0x4f5a58,0x86907d]))
    }
  }
  b.box(0,-.13,-4.568,16,3.319,2.13,0x53585c,0,black)
  for(let i=0;i<15;i++){
    const h=.221+i*.211,z=1.234-i*.325
    b.box(0,-.11,z,2.52,h,.346,i%3===0?0x999f9e:0x969694,0,rail)
    if(i%4===1)b.box(1.217,h-.125,z,.065,.856,.066,silver,0,black)
  }
  b.rod([1.216,1.029,1.065],[1.216,3.847,-3.271],.059,rail)
  for(let i=-7;i<=7;i++){
    b.box(i,3.183,-3.589,.06,.852,.076,rail)
    if(i%2===0)b.box(i,3.195,-4.811,1.11,.015,.097,silver)
  }
  for(const y of [3.654,4.014])b.box(0,y,-3.588,15.927,.064,.074,rail,0,black)
  for(let i=-7;i<=7;i++){
    const h=R(.502,1.754),x=i*.985,z=-5.162
    b.box(x,3.191,z,.971,h,.88,0xa6adb3,0,black)
    roof(b,x,3.195+h,z,1.069,.964,.37,0x303741)
    for(const d of [-1,1])b.box(x+d*.211,3.303,z+.449,.272,.316,.019,rail)
  }
  overhead(b,-.32,-4.253,11.233,8.055,.755)
  for(let i=0;i<906;i++){
    const x=R(-7.999,7.617),z=R(1.231,5.722)
    b.line([x,.083,z],[x+R(.028,.55),.081,z],b.pick([0x8197aa,0xb7c6cc,0x677b85,0x3a535f]))
    if(i%11===0)b.ring(x,.09,z,R(.07,.219),silver,13)
  }
  b.local([-1.864,.052,3.018],1,-.883,()=>umbrella(b))
  for(let j=0;j<5;j++)b.ring(-1.864,.099,3.018,1.574+j*.178,silver,47,j+1.6,j+5.83)
  for(let i=0;i<1977;i++){
    const x=R(-8.61,8.678),z=R(-5.621,5.623),h=R(.138,9.253),r=R(.086,.853)
    b.line([x,h,z],[x+.34*r,h+r,z-.09*r],b.pick([0xc8d5d4,0xa8babb,0xd5dadd,0x718395,0x778493]))
  }
}
function flowers(b,x,y,z){
  b.cyl(x,y,z,.136,.612,0x536267,12,.184,black)
  for(let i=0;i<14;i++){
    const a=i*TAU/14,p=point(a,b.rand(.13,.371),y+b.rand(.881,1.483),x,z)
    b.rod([x,y+.22,z],p,.026,0x2d4d2e)
    const u=mix([x,y+.22,z],p,.753)
    b.rod(u,point(a,.541,p[1]-.148,x,z),.081,0x405535,.002)
    for(let j=0;j<7;j++){
      const q=j*TAU/7
      b.rod(p,[p[0]+.119*sin(q),p[1]+.119*cos(q),p[2]+.072],.047,i%4===1?0xf1b849:cream,.066)
    }
    b.rod(p,[p[0],p[1],p[2]+.127],.069,0xed9c27)
  }
}
function stone(b,x,z,h,c){
  b.box(x,.016,z,1.932,.282,1.983,tint(c,.83),0,black)
  b.box(x,.308,z,1.649,.401,1.42,c,0,black)
  b.box(x,.701,z,1.365,.323,1.199,tint(c,.86),0,black)
  b.box(x,1.022,z,.959,h,.88,c,0,black)
  b.box(x,.271,z+1.023,1.39,.289,.489,c,0,black)
  b.box(x,.506,z+1.048,.544,.157,.336,0x727775)
  for(let j=0;j<10;j++)b.box(x,.516,z+1.135-j*.022,.482,.019,.012,black)
  for(const s of [-1,1]){
    b.cyl(x+s*.623,.404,z+.957,.103,.414,0x444947,8,.085,black)
    for(let k=0;k<3;k++)b.box(x+s*(.71+k*.162),.267,z-.833,.114,h+.906,.068,0xb59d76,0,0x594b39)
  }
}
function ribbon(b){
  // Narrow red cloth turning in the wind, tapering into two free ends.
  const edge=(t,s,d)=>[.08+4.218*t+.08*d*cos(14*t),3.173+.111*d+.557*sin(6.55*t)-.863*t+s*.697*t,.622+.31*sin(9*t)+d*.09*sin(t*16)+s*.56*t]
  for(const s of [-1,1])for(let j=0;j<69;j++){
    const lo=j/69,hi=(j+1)/69
    b.quad(edge(lo,s,1),edge(lo,s,-1),edge(hi,s,-1),edge(hi,s,1),tint(vermilion,.825+.172*sin(lo*23)),0xa3201a)
  }
  for(const s of [-1,1])lines(b,t=>[.106+.58*s*sin(t*PI),3.201+.23*sin(TAU*t)+.218*sin(t*PI),.62+.196*sin(t*PI)],.097,vermilion,30)
}
export function cemetery(b,id){
  const R=b.rand,film=id==='senna'
  const rear=film?0x656677:0x817e72
  earth(b,{r:8.367,rough:.036,top:film?0xbcb8c1:0xc4b99b,rock:0x303034,depth:1.477})
  for(let j=-6;j<=6;j++)for(let i=-1;i<=1;i++)
    b.box(i*.851,.012,j*1.071,.836,.046,1.058,b.pick([0xa9a69f,0x97948e,0xb4afa7]),0,0x6e6c64)
  for(let j=0;j<1200;j++){
    const a=R(0,TAU),r=R(.81,8.137),p=point(a,r,.025)
    if(Math.abs(p[0])>1.289)b.line(p,[p[0]+R(.02,.127),.029,p[2]],tint(rear,R(.66,1.466)))
  }
  for(let i=-2;i<=2;i++)for(let k=-2;k<=2;k++){
    if(i===0&&k>=0||i===0&&k===-1||Math.abs(i)===2&&Math.abs(k)===2)continue
    const x=i*2.842,z=k*2.733
    b.local([x,.025,z],k>0?.728:.923,0,()=>stone(b,0,0,R(.878,1.975),tint(rear,R(.87,1.38))))
  }
  for(let i=0;i<11;i++){
    const a=(i-5)*.303
    tree(b,...point(a,7.218,.029),R(3.14,6.541),b.pick(film?[0x4e4d52,0x47485b,0x363844]:[0x4c513e,0x747842,0x75693d,0x314433]))
  }
  b.local([0,.022,-.828],1.732,0,()=>stone(b,0,0,2.267,film?0x383844:0x52514f))
  for(const s of [-1,1])flowers(b,1.046*s,1.073,.866)
  if(film)ribbon(b)
  else{
    b.sign('黒崎家之墓',0,3.728,-.048,.677,2.949,{vertical:true,fg:'#eee9da',bg:'#444342'})
    for(let j=0;j<5;j++)b.rod([(j-2)*.094,1.068,1.227],[(j-2)*.115,1.615,1.21],.018,0x542b21)
    for(let j=0;j<5;j++){
      const d=R(-.059,.059)
      const f=t=>[d-.235*sin(8*t+d*4)-1.993*t**.658,1.609+t*3.008,1.204+.111*cos(9*t)]
      for(let k=0;k<52;k++)b.line(f(k/52),f((k+1)/52),j%2?silver:cream)
    }
  }
}

// The four weapons of Shisō Keppū converge on a single locked box.
export function lake(b){
  const R=b.rand
  earth(b,{r:8.848,depth:1.717,rough:.036,ice:true,top:0x6e98a8,rock:0x29415a})
  for(let i=0;i<125;i++){
    const a=i*TAU/125,r=R(7.526,8.433)
    mountain(b,...point(a,r),R(.342,1.044),R(.289,2.481)*(1+.869*cos(a)),b.pick([0x8ea7b3,0x44546a,0x374456,0xaebdcc]),6)
    if(i%3===0&&cos(a)>-.25)tree(b,...point(a,r,.291),R(1.983,4.954),b.pick([0x1b3945,0x254140,0x334651]))
  }
  for(let i=0;i<13;i++){
    const a=TAU*i/13
    let last=point(a,.248,.021)
    for(let j=1;j<10;j++){
      const q=point(a+R(-.103,.13),j*.811,.019)
      b.rod(last,q,R(.026,.066),0xe0f5ff,.027,4)
      for(let k=0;k<4;k++)b.line(q,point(a+.23,(j+k*.33)*.81,.026),0x466c83)
      last=q
    }
    b.ring(0,.029,0,i*.536,0xb0d9df,76,a,a+5.316)
  }
  for(let i=0;i<54;i++){
    const a=i*TAU/54,r=R(1.776,3.477)
    mountain(b,...point(a,r),R(.129,.677),R(.277,2.251)*(1+.766*cos(a)),b.pick([0x57b6d0,0xaccbd9,0xf4ffff]),5)
  }
  b.box(0,1.454,0,2.281,5.794,1.799,0x19191f,0,black)
  for(const s of [-1,1]){
    b.box(1.081*s,1.449,0,.134,5.821,1.899,0x454453,0,black)
    b.box(0,4.383+s*2.753,0,2.348,.298,1.948,0x3b3744,0,black)
    b.box(0,3.991,s*.922,.855,.855,.076,0x621224,.088,black)
  }
  b.sign('封',0,4.446,1.022,.712,.729,{bg:'#681417',fg:'#ffd09a'})
  for(const s of [-1,1])for(const y of [2.393,6.012]){
    const h=y>4?1:-1
    const p=[.521*s,y,-.441],q=[s*(h<0?6.883:5.532),y+h*(h===1?2.799:1.492),h===s?2.112:-2.464]
    b.rod(p,q,.091,black,.084,8)
    for(let j=1;j<7;j++)b.rod(mix(p,q,j*.141),mix(p,q,j*.141+.026),.121,0xc98353)
    b.rod(mix(p,q,.13),mix(p,q,.349),.233,0x657185,.144,7)
    const tip=mix(p,q,.407),u=mix(p,q,.195),v=mix(p,q,.328)
    const l=[tip[0],tip[1]+.581,tip[2]+.103]
    b.tri(u,l,v,0xb5bec6,black)
    b.rod(l,u,.043,0xe2e6ef)
    b.rod(q,mix(p,q,1.171),.16,0x29262d,.01)
    chain(b,t=>[(4.659*t+1.051)*s,y*(1-t)+.146*t-sin(PI*t)*.649,1.827*sin(PI*t)+.883],16,.316,0x29282c)
  }
  for(let j=0;j<5;j++){
    const h=2.157+1.004*j
    chain(b,t=>[-1.28+t*2.616,h+.72*(t-.5)*(j%2===0?-1:1),1.01],9,.283,0x62616a)
    for(const s of [-1,1])b.box(s*1.139,h-.043,0,.2,.231,2.05,0x4c4959,0,black)
  }
  for(let i=0;i<212;i++){
    const a=R(0,TAU),r=R(2.482,7.956),h=R(.038,5.153)
    b.rod(point(a,r,h),point(a+.023,r+.142,h+.163),.072,i%6?cream:0x618399,.009)
  }
}
