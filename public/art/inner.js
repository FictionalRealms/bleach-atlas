import {TAU,point,cos,sin,mix,tint,black,cream} from './ink.js'
import {dots} from './forms.js'
// The glass-city memory and flooded-town memory share one impossible horizon.
// The towers grow horizontally. Their outer curtain walls double as roads.
export function horizontal(b,x,y,z,h,w,d,sgn,f){
  const center=x+h*.5*sgn
  b.box(center,y-w*.5,z,h,w,d,f,0,black,.65)
  const t=x+h*sgn
  b.box(t,y-w*.52,z,.108,w*1.04,d*1.04,0x293748,0,black)
  b.box(t+sgn*.064,y-w*.42,z,.028,w*.84,d*.84,0xacc4d1,0,black)
  for(let i=0;i<Math.floor(h/.25);i++){
    const u=x+sgn*i*.25
    const c=i%5===0?0x0d1927:0x334152
    b.box(u,y-w*.49,z+d*.501,.035,w,.018,c)
    b.line([u,y+w*.505,z-d*.5],[u,y+w*.505,z+d*.5],c)
    if(i%9===0)b.box(u-.07,y-w*.49,z,.092,w,d*1.021,0x26313b,0,black)
  }
  for(let i=0;i<=7;i++){
    const Y=y+w*(i/7-.5),Z=z+d*(i/7-.5)
    b.line([x,Y,z+d*.502],[t,Y,z+d*.502],0x111b24)
    b.line([x,y+w*.502,Z],[t,y+w*.502,Z],0x243146)
    if(i%2===0)b.line([x,Y+.03,z+d*.504],[t,Y+.03,z+d*.504],0xc4d5dc)
  }
  for(let j=0;j<3;j++)b.box(t+sgn*.254,y-w*.28,z+d*.22*(j-1),.42,w*.21,d*.2,0x4c5e6d,0,black)
}
export function inner(b){
  const R=b.rand
  for(let j=0;j<2;j++){
    const s=j===0?1:-1
    for(let i=0;i<22;i++){
      const t=i/22*TAU,y=cos(t)*4.55,z=sin(t)*6
      const length=R(1.3,5.71)+1.19*cos(t-.8)
      horizontal(b,-s*10.45,y,z,length,R(.89,2.06),R(1,1.64),s,b.pick([0x304159,0x415667,0x859cb1,0xccdfe1,0xb0cbdd]))
    }
    for(let i=0;i<17;i++){
      const y=R(-3.95,3.9),z=R(-5.38,1.25)
      horizontal(b,-s*10.62,y,z,R(3.31,7.62),R(1.08,1.69),R(1.01,2.15),s,b.pick([0x465769,0x1e2b38,0x7592a8,0x9dabb3]))
    }
  }
  for(let i=0;i<52;i++){
    const a=R(.13,TAU-.13),d=R(1.06,4.55),x=cos(a)*d,z=sin(a)*d
    b.box(x,-4.76,z,.69,R(.19,1.15),.58,0x36505f,0,black)
    for(let j=0;j<3;j++)b.line([x-.32,-3.82-j*.23,z+.294],[x+.32,-3.82-j*.23,z+.294],0x61798a)
  }
  for(let j=0;j<82;j++){
    const a=R(0,TAU),d=R(.1,4.93)
    b.ring(0,-3.7,0,d,0xa8bfcb,12,a,a+.61)
  }
  for(let j=0;j<530;j++){
    const x=R(-10.81,10.81),z=R(-4.21,7.82),y=R(-6,7.93)
    b.line([x,y,z],[x-.035,y-R(.2,1.27),z],b.pick([0x40576b,0x60748a,0x8194aa]))
  }
  for(let i=0;i<30;i++){
    const x=R(-5.7,-2.9),z=R(2,3.89),h=R(-2,.1)
    b.rod([x,h,z],[x+.17,h+.94,z],.042,cream,.023,4)
    b.rod([x+.05,h+.94,z],[x+.312,h+.928,z],.022,black)
    b.rod([x+.17,h+.93,z],[x+.22,h+1.25,z],.033,black)
  }
  dots(b,0,.5,0,10.24,13.07,0xeaf6ff,243)
}
