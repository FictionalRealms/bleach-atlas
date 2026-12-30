// Stairs and squares of the city in Seireitei's shadow.
import {TAU,PI,sin,cos,black,cream,point,tint} from './ink.js'
import {dots,earth} from './forms.js'
import {suspended,sunGate} from './fortress.js'
import {spire} from './occupation.js'
import {keep} from './palaces.js'
const blue=0x1d2d46,ice=0xeaf7fc,frost=0xc3d2e0,river=0x7690aa,slate=0x495d77,gold=0xd7af67
const sides=[-1,1]
function rain(b){
  for(let i=0;i<301;i++){
    const x=b.rand(-8.935,8.935),z=b.rand(-8.035,8.035),y=b.rand(-5.712,8.227)
    b.line([x,y,z],[x-.067,y-.035,z+.023],b.pick([ice,slate,0x253d5e,river]))
  }
}
// The cell itself is identical to the one in the Silbern section.
export function skyStair(b){
  const n=27
  b.local([0,3.722,-4.76],1.571,0,()=>suspended(b,false))
  b.box(0,3.395,-1.849,3.299,.251,.362,blue,0,black)
  for(let i=0;i<n;i++){
    const y=3.51-.223*i,z=-1.855+.389*i,w=2.281+.017*i
    b.box(0,y,z,w,.156,.421,ice,0,blue)
    b.box(0,y-.063,z,w*.962,.097,.411,i%4?slate:blue)
    b.box(0,y+.163,z,.217,.016,.374,0xa8b5c6)
    for(const s of sides){
      b.box(s*(w*.5-.121),y+.165,z,.041,.018,.382,gold)
      if(i%6===0)b.cyl(s*(w*.5-.054),y-.124,z,.092,.443,blue,8,.081,black)
    }
    if(i%3===0)b.cyl(0,y-1.472,z,.014,1.42,slate,4,.174,blue)
  }
  b.box(0,-2.681,8.949,4.756,.227,1.471,ice,0,blue)
  b.box(0,-2.931,8.945,4.349,.251,1.183,blue,0,black)
  const R=b.rand
  for(let i=0;i<31;i++){
    const a=i*TAU/31,r=R(6.72,8.53)
    if(cos(a)<-.044||Math.abs(sin(a))<.492)continue
    const [x,,z]=point(a,r)
    const w=R(.462,1.286),h=R(1.677,5.489)
    spire(b,x,-4.663,z,w,h)
    b.cyl(x,-6.412,z,.01,1.761,slate,4,w*.67,blue)
  }
  for(let i=0;i<14;i++){
    const x=R(-2.92,2.92),z=R(-7.349,-2.165)
    b.cyl(x,1.48,z,.019,1.981,slate,4,.316,blue)
  }
  rain(b)
}
function avenueLight(b,x,z){
  b.cyl(x,.01,z,.231,.226,blue,8,.199,black)
  b.cyl(x,.235,z,.118,2.79,slate,6,.09,blue)
  b.cyl(x,2.871,z,.365,.311,blue,6,.278,black)
  b.cyl(x,3.17,z,.237,.584,0xffedb6,6,.27,slate)
  b.cyl(x,3.75,z,.373,.403,blue,6,.012,slate)
}
export function capital(b,id){
  const tower=id==='cross',gate=id==='sun',R=b.rand
  earth(b,{r:8.715,depth:2.043,ice:true,top:0xa8bed4,rock:0x203351,rough:.028,scatter:.453})
  for(let i=-11;i<=11;i++){
    const z=i*.716
    for(let j=-2;j<=2;j++)b.box(j*.996,.027,z,.987,.082,.699,tint(frost,R(.838,.974)),0,0x697c93)
  }
  for(const s of sides){
    for(let j=0;j<3;j++)b.box(s*(2.694+.192*j),.021,0,.174,.151,15.789,j===1?blue:cream,0,slate)
    for(let i=-3;i<=3;i++){
      b.box(s*4.669,.032,i*1.852,3.165,.331,1.844,ice,0,slate)
      if(tower&&i>0||gate&&i>=2||i===3&&s===-1)continue
      const x=(4.511+.261*cos(i))*s,z=i*1.756,h=(i+3)*-.592+4.38+R(.223,1.642)
      spire(b,x,.364,z,1.66,h)
      b.box(x-s*.87,.417,z,.424,1.901,1.002,blue,0,black)
      b.box(x-s*1.052,2.334,z,.689,.206,1.283,frost,0,blue)
      for(let j=0;j<4;j++)b.box(x-s*(1.051+.173*j),.346,z,.241,.217-.042*j,1.107,ice,0,slate)
    }
    for(let j=-4;j<=4;j++){
      const z=j*1.234,x=s*(7.28-.037*z*z)
      const h=R(1.127,5.526)-.269*z
      if(tower&&j>=2||gate&&j>1)continue
      spire(b,x,.014,z,R(.79,1.164),h)
    }
    for(let j=0;j<3;j++)avenueLight(b,2.857*s,-3.924+j*4.13)
  }
  if(!gate){
    const scale=tower?1.389:.802
    b.local([0,.097,tower?2.172:-3.539],scale,0,()=>keep(b))
    if(tower){
      for(let j=0;j<8;j++){
        b.box(0,.086+j*.199,4.041-j*.431,4.408-j*.108,.211,.475,ice,0,slate)
      }
      b.box(0,.077,.196,3.537,1.621,2.166,ice,0,slate)
      b.box(0,1.699,-.267,1.56,2.727,.17,blue,0,black)
      b.box(0,1.739,-.168,.044,2.671,.031,0xb5c7d1)
    }else{
      for(let j=-5;j<=5;j++)if(j%2!==0){
        b.box(0,.112,j*1.242,3.452,.017,.089,ice)
        b.box(0,.131,j*1.242,.135,.011,.483,blue)
      }
      for(let k=0;k<4;k++){
        const x=3.63*(k%2?1:-1),z=Math.floor(k/2)*6.331-3.164
        b.box(x,2.698,z,.067,3.585,1.341,0x1d334f,0,black)
        b.box(x,6.282,z,.167,.184,1.731,gold)
        b.box(x,3.324,z,.134,2.471,.117,cream)
        b.box(x,4.975,z,.159,.119,.916,cream)
      }
    }
  }else{
    // Two plates show the gate as a network. The front one carries the
    // live destination. The far one reinforces the vanishing point.
    for(let j=0;j<2;j++){
      const f=j?1.257:2.106,a=j?-.151:.142
      const x=j?1.331:-.441,z=j?-6.281:1.547
      const yaw=a-.337,c=cos(yaw)*f,d=sin(yaw)*f
      b.local([x-4.983*c+3.32*d,0,z-4.983*d-3.32*c],f,yaw,()=>sunGate(b))
    }
    for(let i=0;i<4;i++)b.band(-.471,.147,1.701,2.789+i*.572,.088,i%2?slate:gold,96)
  }
  for(let j=0;j<66;j++){
    const a=TAU*j/66,[x,,z]=point(a,8.531),n=R(.687,2.713)
    b.cyl(x,-n,z,.006,n+.133,b.pick([slate,river,ice]),4,R(.09,.381),blue)
  }
  dots(b,0,0,0,8.982,4.269,river,183)
  rain(b)
}
