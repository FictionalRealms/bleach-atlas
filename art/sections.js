import {TAU,PI,cos,sin,point,mix,tint,black,cream,vermilion} from './ink.js'
import {tear} from './shaft.js'
import {tree,dots,earth,mountain,pagoda,gate,hall} from './forms.js'

export function study(b){
  const R=b.rand,dust=0xd3a975,ground=0xeacb92
  // A deep, open shaft. The terrain is made from annuli so there is a real
  // hole through the floor and the interior strata can be seen on orbit.
  const x=-4.45,z=1.9,r=1.78
  const rim=(a,m,y)=>point(a,m,y,x,z)
  const n=112
  for(let i=0;i<n;i++){
    const a=i*TAU/n,A=(i+1)*TAU/n
    const rim0=rim(a,r,0),rim1=rim(A,r,0)
    const l=point(a,9.97),u=point(A,9.97)
    b.quad(rim0,rim1,u,l,tint(ground,R(.97,1.035)))
    const edge=point(a,R(8.48,10.18),R(-.6,-1.71))
    b.tri(edge,u,l,tint(dust,R(.5,1)))
    b.tri(edge,point(A,9.97,-.7),u,tint(dust,.76))
    b.quad(l,u,point(A,9,-.84),point(a,9,-.84),0x8f624c)
    // Join the underside to the pit. A cap through the center would
    // cover the hollow when looking straight down.
    b.quad(point(a,9,-.84),point(A,9,-.84),rim(A,r+.117,-1.068),rim(a,r+.117,-1.068),0x4a322c)
    b.quad(rim(a,r+.117,-1.068),rim(A,r+.117,-1.068),rim(A,r,-5.256),rim(a,r,-5.256),0x765644)
    const shade=R(.79,1.095)
    for(let k=1;k<=18;k++){
      const top=-(k-1)*.293,bot=-k*.293
      const s=t=>r+sin(t*.664)*.043
      const c=tint([0x996a45,0x9b6946,0x926045,0x9a7154][Math.floor(R(0,4))],shade*(1-.045*k))
      b.quad(rim(a,s(k-1),top),rim(A,s(k-1),top),rim(A,s(k),bot),rim(a,s(k),bot),c)
    }
  }
  b.cyl(x,-5.46,z,r,.21,0x211513,46,r,black)
  b.band(x,.025,z,r+.24,.26,0x875832)
  for(let j=0;j<5;j++)b.ring(x,-.152-j*.873,z,r-.06,j>2?0x443021:0xc59b73)
  for(let j=0;j<58;j++){
    const a=j*TAU/58,d=R(7.39,9.38)
    if(sin(a)<-.51&&cos(a)<.41)continue
    const h=R(.81,2.77)*(1+cos(a)*.51)
    mountain(b,...point(a,d),R(.36,1.34),h,b.pick([0xb88550,0xd8a265,0x9a6143,0x96593a]),8)
  }
  for(let j=0;j<130;j++){
    const a=R(0,TAU),d=R(.56,9.3),[u,,v]=point(a,d)
    if(Math.hypot(u-x,v-z)<2.22)continue
    if(j%11===0)tree(b,u,.02,v,R(.63,1.67),0x493120,true)
    else if(j%2)mountain(b,u,.01,v,R(.08,.35),R(.06,.24),0x9a6f4f,5)
    else b.line([u,.02,v],[u+.49,.02,v-.08],0x8e5d32)
  }
  // A wooden gate and the independent posts for a Garganta.
  for(const s of [-1,1]){
    const u=2.8+s*1.6
    b.box(u,0,-5.1,.25,3.88,.36,black,0,black)
    b.box(2.8+s*.96,.18,-5.1,1.15,3.46,.16,cream,0,black)
    for(let i=0;i<=5;i++)b.box(2.8+s*(.39+i*.23),.18,-4.998,.032,3.46,.024,black)
    for(let i=0;i<=10;i++)b.box(2.8+s*.96,i*.34+.16,-4.99,1.14,.034,.02,black)
    const xx=5.5+s*1.8
    mountain(b,xx,0,2.75,1.14,2.59,0x875c48)
    b.box(xx,1.69,2.75,.33,2.66,.38,0x41332d,0,black)
    for(let i=0;i<3;i++)b.box(xx,3.62+i*.13,2.75,.36,.069,.41,0xe9debd)
  }
  b.box(2.8,3.77,-5.1,4.16,.31,.65,0x262324)
  b.box(2.8,.02,-5.1,4.11,.19,.71,0x342320)
  b.box(2.8,4.09,-5.1,4.68,.13,.88,cream,0,black)
  b.local([5.5,2.45,2.75],.337,0,()=>tear(b,true))
  dots(b,0,-.65,0,9.9,3,0x523720,120)
}
function chair(b,a,r,h,n,judge=false){
  const q=(dist,y)=>point(a,dist,h+y)
  const w=judge?1.18:.85
  b.box(...q(r,0),w,.26,.68,0x3c2b22,a,black)
  b.box(...q(r+.28,.12),w,1.16,.096,0x684537,a,black)
  b.box(...q(r-.39,.16),w+.03,.59,.31,0x3d2923,a,black)
  b.box(...q(r-.44,.69),w+.07,.12,.48,0x91734b,a,black)
  b.box(...q(r-.48,.8),w*.78,.79,.06,cream,a,black)
  b.sign(String(n),...q(r-.519,1.21),w*.64,.51,{yaw:a,bg:'#efe8d6'})
  for(const s of [-1,1]){
    const p=q(r+.02,.29)
    b.box(p[0]+s*w*.4,p[1],p[2]+s*w*.4,.07,.38,.49,0x271f1e,a,black)
  }
}
export function court(b){
  // Octagonal cutaway with 18 + 22 sages and six raised judges.
  const n=8
  b.cyl(0,-.61,0,9.83,.61,0x785742,n,9.83,black,.49,PI/8)
  b.cyl(0,0,0,6.2,.53,0x936c50,64,6.2,black)
  b.cyl(0,.53,0,3.28,.03,0xe9d9b2,48,3.28,black)
  b.ring(0,.57,0,3.15,0x884e32)
  for(let j=0;j<23;j++){
    const a=j*TAU/23
    b.line(point(a,3.28,.554),point(a,6.22,.554),0x412a20)
  }
  for(const [r,h,k,offset] of [[4.3,.55,18,0],[5.94,1.29,22,18]]){
    b.band(0,h,0,r+.58,1.14,0x946a45)
    for(let j=0;j<k;j++){
      const a=PI+.25+(TAU-.5)*(j+.5)/k
      b.box(...point(a,r,-.02),1.78,h,1.25,0x926748,a,black,.55)
      chair(b,a,r,h,offset+j+1)
    }
  }
  for(let i=-3;i<=3;i++){
    const a=i*PI/4
    b.box(...point(a,8.76,0),7.23,5.93,.51,0x47312c,a,black)
    for(let j=-4;j<=4;j++){
      const x=j*.74
      const p=point(a,8.47,.027)
      b.box(p[0]+cos(a)*x,p[1],p[2]+sin(a)*x,.067,5.82,.07,0x29191c,a)
    }
    // Exterior joinery remains visible when the courtyard lifts away.
    b.local([0,0,0],1,a,()=>{
      for(const x of [-3.514,-1.786,0,1.786,3.514]){
        b.box(x,.051,-9.067,.113,5.873,.167,0x342521,0,0x1d1818)
        for(const h of [.36,2.147,5.292])b.box(x,h,-9.141,.194,.119,.137,0xc8a878,0,black)
      }
      for(const h of [.137,2.131,5.283,5.772])b.box(0,h,-9.022,7.135,.142,.178,0x241c1d,0,0x171414)
      for(let i=-8;i<=8;i++){
        const x=i*.412
        b.line([x,2.272,-9.019],[x,5.259,-9.019],0x614439)
        if(i%2===1)b.box(x,4.658,-9.024,.168,.387,.063,0x211b1b,0,black)
      }
    })

    for(const h of [.28,2.38,5.03,5.83])b.box(...point(a,8.43,h),7.22,.21,.31,0x171217,a,black)
    const q=point(a+PI/8,9.15,0)
    b.cyl(...q,.23,6.15,0x352127,8,.18,black)
    for(const s of [-1,1]){
      const p=point(a,8.13,2.14),k=s*2.24
      b.box(p[0]+cos(a)*k,p[1],p[2]+sin(a)*k,.81,3.36,.05,0xb83622,a,black)
      b.sign('四十六',p[0]+cos(a)*k-.05*sin(a),3.92,p[2]+sin(a)*k+.05*cos(a),.61,2.29,{fg:'#fcf0d7',bg:'#a9231d',yaw:a,vertical:true})
    }
  }
  for(let i=0;i<6;i++){
    const a=(i-2.5)*.783
    b.box(...point(a,7.57,0),2.01,2.54,1.91,0x735036,a,black)
    for(let j=0;j<6;j++)b.box(...point(a,6.42+j*.14,.3*j+.39),1.8,.43,.23,0xaa8251,a,black)
    chair(b,a,7.29,2.54,41+i,true)
  }
  for(let i=0;i<15;i++)b.box(0,.52+i*.114,3.06+i*.43,1.84,.15,.45,0xc1a175,0,0x5b4030)
}
function planted(b,x,z,h,a,w){
  b.local([x,.014,z],h,a,()=>{
    const p=[.13,.817,0]
    for(const s of [-1,1]){
      const k=w/2*s
      b.quad([k,.005,0],[.13+k,.818,0],[.135,.818,.021],[0,.006,.013],s>0?0xfdf4de:0x9c9d95)
      b.line([k,0,0],[.13+k,.82,0],0x322922)
    }
    b.rod([-.028,.837,0],[.28,.788,0],.028,black,.029)
    b.rod(p,[.184,1.142,0],.041,black,.033,7)
    for(let j=0;j<5;j++){
      const x=.142+j*.009,y=.87+j*.051
      b.rod([x,y,0],[x+.003,y+.019,0],.044,j===0?0xa87132:0xe0caa5,.044)
    }
  })
}
function pool(b){
  const R=b.rand
  b.cyl(0,0,0,2.336,.162,0x53665c,50,2.51,0x604439)
  b.cyl(0,.151,0,2.41,.062,0x84bfc3,50,2.41)
  for(let j=0;j<51;j++){
    const a=j*TAU/51,r=R(.24,.58)
    b.cyl(...point(a,R(2.23,2.59)),r,R(.34,.61)*(1+cos(a)*.37),b.pick([0x938779,0xcdb993,0x8f7165,0x756059]),7,r*.64,0x46362c)
  }
  for(let j=0;j<54;j++){
    const a=R(0,TAU),r=R(.18,2)
    b.ring(0,.23,0,r,b.pick([0xcbf4ed,0x578388]),10,a,a+R(.119,1.74))
  }
  // Little cedar water chute with a ribbon of white water.
  b.box(0,.22,-2.75,.15,1.24,.15,0x562f1c,0,black)
  for(const d of [-1,1])b.box(d*.216,1.282,-2.55,.08,.29,2.12,0xb08045,0,black)
  b.box(0,1.27,-2.55,.39,.093,2.12,0x77502e,0,black)
  for(let j=0;j<8;j++){
    const u=R(-.19,.19),v=R(-1.28,-1.02)
    b.path([[u,1.406,-3.5],[u,1.42,-1.47],[u,1.23,-1.33],[u,.212,v]],cream)
  }
  for(let j=0;j<4;j++)b.ring(0,.23,-1.11,.21+j*.132,cream)
  for(let j=0;j<11;j++){
    const a=R(0,TAU),d=R(.26,1.53)
    let prev=point(a,d,.25)
    for(let i=1;i<=9;i++){
      const next=point(a+.086*sin(j+i*.8),d+.139*sin(i*.72+j),.25+i*.14)
      b.rod(prev,next,.015,0xfbf4e1,.012,3);prev=next
    }
  }
}
export function training(b){
  const R=b.rand
  earth(b,{r:9.87,rough:.071,depth:2.98,top:0xdec194,rock:0x684531})
  for(let i=0;i<75;i++){
    const a=R(-1.92,1.86),d=R(7.48,9.32),h=R(1.52,4.03)*(1+.26*cos(a*4))
    const x=sin(a)*d,z=-cos(a)*d,r=R(.59,1.35)
    b.cyl(x,0,z,r,h,b.pick([0xab7851,0x906448,0xb8895d]),7,r*.93,0x624836)
    b.cyl(x,h-.07,z,r*.97,.112,0xe1c299,7,r*.88,0x67432b)
    mountain(b,x*.95,0,z*.95,r*1.12,h*.71,0x966943,6)
  }
  for(let i=0;i<163;i++){
    const a=R(0,TAU),d=R(1.13,9.29),[x,,z]=point(a,d)
    if(Math.hypot(x-4.42,z-2.32)<3.31)continue
    if(i%3===2)mountain(b,x,0,z,R(.123,.457),R(.07,.267),b.pick([0x795438,0xbe8e69,0xae7d54]),6)
    else b.line([x,.01,z],[x+R(.24,.77),.01,z+R(.04,.16)],0x99704b)
  }
  for(const [x,z,h] of [[-5.38,-3.46,2.56],[1.62,-4.63,3.2],[-7.01,3.22,1.75],[7.65,-.3,2.24]])tree(b,x,.01,z,h,0x483225,true)
  for(let i=0;i<68;i++){
    const a=i*2.4,r=4.46*Math.sqrt(i/68)
    planted(b,-2.05+r*sin(a),1.54+r*cos(a),R(.61,1.89),R(-1.26,1.24),R(.059,.172))
  }
  b.local([4.42,0,2.32],1,.21,()=>pool(b))
  // The overhang at the back of the chamber shelters the way down.
  for(const s of [-1,1])b.cyl(-1.9+s*1.51,0,-5.32,1.13,2.3,0x815537,7,.89,0x503524)
  b.box(-1.9,1.92,-5.42,4.09,.68,1.79,0xa7784a,.07,0x38241b)
  b.box(-1.9,0,-5.69,1.72,1.92,.53,0x281a1a,.04)
  for(let i=0;i<8;i++)b.box(-1.9,0,-3.66-i*.24,1.28,.11+i*.123,.26,0xbd8d57,0,0x583522)
  for(let i=0;i<21;i++){
    const a=R(0,TAU)
    b.band(-2.05,.012,1.54,R(3.7,4.4),R(.018,.042),0xac7955,12,a,a+R(.2,1.19))
  }
  dots(b,0,-.33,0,10,2.45,0x483434)
}
