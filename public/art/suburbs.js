// Details within the town plan. The viaduct and the station share a
// two-car red-striped train. The course and the bridges are inferred.
import {black,cream,vermilion,TAU,PI,cos,sin,mix,point,tint} from './ink.js'
import {earth,mountain,dots,tree,roof} from './forms.js'
import {tenement} from './cities.js'
import {overhead} from './river.js'
import {bike} from './karakura.js'
const tar=0x2d2d31,steel=0x595654,ivory=0xe9e6da,grey=0xbeb9ae,metal=0x4a494c,sky=0xaeccce
const sides=[-1,1]
function train(b,x,z){
  for(const s of sides){
    const cx=x+s*3.521
    b.box(cx,.541,z,6.831,1.981,1.991,0xe8e4dd,0,black,.747)
    b.box(cx,2.519,z,6.864,.094,2.033,0xb0b1ac,0,tar)
    b.box(cx,.438,z,6.82,.284,1.947,metal,0,black)
    for(const side of sides){
      const Z=z+side*1.013
      for(const j of [-1,1]){
        const u=cx+j*2.376
        b.box(u,.214,z,.958,.332,1.264,tar,0,black)
        for(let i=-1;i<=1;i++){
          b.rod([u+i*.396,.288,Z-.099],[u+i*.396,.288,Z+.023],.202,black,.202,12)
        }
        b.box(u,2.607,z,1.503,.199,1.181,grey,0,steel)
        for(let i=0;i<8;i++)b.box(u-.636+i*.181,2.814,z,.054,.014,.981,steel)
      }
      b.box(cx,.936,Z,6.843,.237,.028,vermilion)
      b.box(cx,1.24,Z,6.84,.033,.031,vermilion)
      for(let j=-1;j<=1;j++){
        const v=cx+j*2.194
        b.box(v,1.481,Z,.929,.773,.045,tar,0,black)
        b.box(v,1.568,Z,.827,.603,.049,0x374342)
        b.box(v,1.475,Z,.056,.796,.062,grey)
        b.box(v+.08,1.993,Z,.649,.041,.071,0x777470)
      }
      for(let j=-1;j<=1;j+=2){
        const u=cx+j*1.084
        b.box(u,.71,Z,1.042,1.641,.05,ivory,0,steel)
        b.box(u,.941,Z,1.031,.237,.066,vermilion)
        b.box(u,1.24,Z,1.03,.033,.066,vermilion)
        for(const v of sides)b.box(u+.249*v,1.424,Z,.331,.741,.067,tar,0,black)
        b.box(u,.716,Z,.028,1.626,.091,0x585555)
      }
      for(const j of [-1,1])b.box(cx+j*3.037,1.454,Z,.532,.773,.04,tar,0,black)
    }
    const X=x+s*6.952
    b.box(X,.672,z,.06,1.777,1.946,0x31363c,0,black)
    b.box(X+s*.051,.938,z,.063,.234,1.935,vermilion)
    b.box(X+s*.063,1.202,z,.073,.768,.568,cream,0,black)
    b.box(X+s*.124,1.278,z,.065,.593,.476,0x243138)
    for(const j of sides){
      b.box(X+s*.056,1.369,z+j*.622,.041,.689,.572,0x728b91,0,black)
      b.box(X+s*.078,.806,z+j*.672,.068,.172,.179,0xffd7a4)
    }
  }
  for(const s of sides){
    b.rod([x-.323,2.612,z+s*.37],[x+.209,3.063,z+s*.37],.026,black)
    b.rod([x+.209,3.063,z+s*.37],[x-.294,3.522,z+s*.37],.028,tar)
  }
  b.box(x-.293,3.486,z,.111,.052,1.436,black)
}
function rails(b,len){
  b.box(0,-.244,0,len,.226,2.391,0x777775,0,black)
  for(let i=-len;i<=len;i++)b.box(.494*i,-.014,0,.213,.087,2.121,0x4a3d36,0,black)
  for(const s of sides)b.box(0,.037,s*.682,len,.073,.079,steel,0,black)
}
function fence(b,x1,x2,y,z){
  const n=Math.ceil((x2-x1)/.529)
  for(let i=0;i<=n;i++)b.box(x1+(x2-x1)*i/n,y,z,.043,.835,.067,tar)
  for(let i=0;i<3;i++)b.box((x1+x2)*.5,y+.248+i*.291,z,x2-x1,.043,.048,i?black:metal)
}
function building(b,x,z,w,h,y=0){
  const R=b.rand
  tenement(b,x,y,z,w,1.798,h,b.pick([0x86817d,0xe3dbcb,0xb5a599,0xa49078,0xdddcd5]))
  if(h<1.179)roof(b,x,y+h,z,w*1.122,2.146,.562,b.pick([0x5a524c,0x393339,0x4a4848]))
  if(R()>.38){
    const a=x-.243*w
    b.cyl(a,y+h,z,.036,1.161,tar,6,.031)
    for(let j=0;j<3;j++)b.box(a,y+h+.781+j*.143,z,.731,.029,.034,black)
  }
}
export function stationStop(b){
  const R=b.rand
  b.box(0,-1.557,0,18.337,1.297,10.715,0x7d786f,0,black)
  b.box(0,-.266,-.005,18.361,.139,10.812,0xb8aea0,0,tar)
  b.local([0,0,1.656],1,0,()=>{rails(b,18);train(b,-.644,0)})
  b.box(0,-.239,-1.166,17.921,.903,3.278,0xaba090,0,black)
  b.box(0,.637,-1.166,18,.121,3.321,0xeeece1,0,black)
  for(let i=-39;i<=39;i++){
    b.box(i*.224,.765,.223,.185,.027,.151,0xd99832)
    b.box(i*.224,.756,-2.46,.025,.021,2.845,0xb1a797)
  }
  for(const s of sides){
    for(let i=-3;i<=3;i++){
      const x=i*2.22
      b.box(x,.759,-1.35+s*.811,.131,3.411,.153,steel,0,tar)
      b.box(x,3.983,-1.328,.14,.183,3.814,steel,0,tar)
      b.rod([x,3.21,-1.35+s*.811],[x,4.045,-1.35+s*1.582],.056,tar)
    }
    b.box(0,4.169,-1.268+s*.91,14.57,.169,1.946,0xe6e1d4,0,black)
    for(let i=-29;i<=29;i++)b.line([i*.247,4.354,-1.287+s*1.884],[i*.247,4.354,-1.267],0x8f8474)
    b.box(0,4.184,-1.258+s*1.841,14.714,.243,.098,tar)
  }
  for(const j of [-1,1]){
    b.box(3.431*j,.714,-2.091,2.614,.277,.552,tar)
    b.box(3.431*j,.972,-2.091,2.711,.094,.632,0x835744)
    b.box(3.431*j,1.072,-2.394,2.711,.694,.082,0x7c4c35)
  }
  fence(b,-8.613,8.613,.772,-2.786)
  b.box(.262,2.799,.579,3.944,1.194,.121,cream,0,tar)
  b.box(.262,2.94,.652,3.894,.121,.034,vermilion)
  b.sign('空座本町駅',.262,3.512,.65,3.419,.68)
  for(let i=-4;i<=4;i++)building(b,i*1.986,-4.218,1.903,R(1.076,4.615),-.148)
  for(let j=0;j<3;j++)b.local([4.576+j*.849,-.29,4.294],1.714,-.54,()=>bike(b,0,0))
  fence(b,-8.981,8.981,-.16,3.478)
  b.local([0,-.042,3.502],.58,0,()=>overhead(b,-.038,0,27.177,10.829,.552))
  for(let i=0;i<214;i++){
    const x=R(-9.032,9.03),z=R(-5.276,5.211),y=R(-2.436,-1.532)
    b.tri([x-.214,-1.482,z],[x+.456,-1.482,z-.351],[x,y,z-.382],b.pick([steel,tar,0x403733]))
  }
  brokenBase(b,9.17,5.362)
  dots(b,0,.086,0,8.639,4.845,0x645542,173)
}

export function banks(b,id){
  const R=b.rand,large=id==='onose'
  const riverWidth=large?6.52:3.453
  const radius=riverWidth*.5
  b.box(0,-1.614,.0,17.91,1.299,12.82,0x514c48,0,black)
  b.box(0,-.338,0,17.97,.296,riverWidth+.138,large?0x7e9ca6:0x547279,0,steel)
  for(let i=0;i<1286;i++){
    const x=R(-8.916,8.445),z=R(-radius,radius),length=R(.037,.519)
    b.line([x,.016,z],[x+length,.016,z-.017],b.pick([0x314756,sky,cream,0xb3c5c6]))
    if(i%41===0)b.ring(x,.036,z,.081,sky,17)
  }
  for(const s of sides){
    const depth=6.413-radius,mid=radius+depth*.5
    b.box(0,-.324,s*mid,17.927,1.213,depth,0xb4ad9f,0,tar)
    for(let i=-10;i<=10;i++){
      const x=i*.852
      b.box(x,-.244,s*(radius+.017),.841,1.139,.232,large?0xa49886:0x948d83,0,tar)
      for(let j=0;j<5;j++)b.box(x,-.222+j*.218,s*(radius-.073),.828,.075,.073,0x5c5954)
      b.box(x,.851,s*(radius+.169),.842,.145,.644,0xddd7c8,0,tar)
    }
    if(!large){
      const z=s*(radius+.371)
      fence(b,-8.551,-2.836,.91,z)
      fence(b,-.26,8.724,.91,z)
    }else{
      b.box(0,.892,s*(radius+1.893),17.952,.096,2.433,s<0?0x989181:0x768066)
      if(s>0)for(let i=0;i<1924;i++){
        const x=R(-8.92,8.849),z=R(radius+1.281,6.294)
        b.tri([x-.051,.947,z],[x+.032,.947,z],[x-.141,R(1.066,1.35),z+.106],b.pick([0x4e6952,0x768958,0x8d9861,0x748958,0xc4bf83]))
      }
    }
    for(let i=-4;i<=4;i++){
      const x=i*1.96,z=(6.403-(large?.953:1.115))*s
      if(s===-1&&Math.abs(i+2)>0)
        building(b,x,z,1.833,large?R(1.028,4.228):R(.927,2.764),.912)
      else if(!large||s<0){
        if(s===1&&(i===-1||i===0))continue
        tree(b,x,.914,z,R(1.868,3.933),b.pick([0x44483a,0x576346,0x544e38]))
        b.cyl(x,.874,z,.811,.113,0x7e8468,17)
      }
    }
  }
  if(large){
    // The elevated railway crosses the Onose.
    b.local([-3.849,2.418,0],.874,-1.502,()=>{
      b.box(0,-.81,0,15.89,.6,2.896,0x604443,0,black)
      for(const s of sides){
        b.box(s*3.326,-2.832,0,.694,2.034,2.518,0x86817e,0,steel)
        b.box(0,-.472,s*1.476,15.97,.495,.133,brick,0,tar)
        fence(b,-7.805,7.784,-.019,s*1.471)
        for(let i=-12;i<=12;i++){
          const x=i*.644
          b.box(x,-.731,s*1.547,.104,.928,.102,0x5a3833)
        }
      }
      rails(b,15.84);train(b,.31,0)
    })
    b.local([0,1.002,-4.241],.678,0,()=>overhead(b,0,0,22.297,10.495,.431))
    b.local([2.719,.925,4.113],2.073,.044,()=>bike(b,0,0))
  }else{
    const x=-1.584
    b.box(x,.874,.0,2.263,.196,riverWidth+1.823,0xd2ccbc,0,tar)
    for(const s of sides){
      const X=x+s*1.063
      b.box(X,.992,0,.166,.187,riverWidth+1.727,0x7d695c,0,black)
      for(let i=-4;i<=4;i++)b.box(X,1.153,i*.606,.063,.684,.079,tar)
      for(let i=0;i<3;i++)b.box(X,1.381+i*.207,0,.081,.077,5.016,tar)
    }
    b.local([-1.927,.942,0],2.172,PI/2,()=>bike(b,0,0))
    b.local([0,.921,-2.917],.834,0,()=>overhead(b,-.433,0,14.864,7.183,.743))
    b.box(1.851,.944,4.017,2.922,.218,.597,0x674933,0,black)
    for(const s of sides)b.box(1.851+s*1.05,.762,4.016,.211,.346,.431,tar,0,black)
  }
  for(let i=0;i<86;i++){
    const x=R(-8.949,8.939),z=R(-6.389,6.363)
    b.rod([x,-1.473,z],[x+R(-.17,.233),R(-2.411,-1.614),z],R(.143,.914),b.pick([0x524941,0x645444,0x443e3c]),.023)
  }
  brokenBase(b,8.96,6.416)
  dots(b,0,-.537,0,8.93,3.881,0x312c2a,191)
}
const brick=0x9c4333

function brokenBase(b,w,d){
  const R=b.rand
  for(const s of sides)for(let i=0;i<2;i++){
    const p=(t,r,h)=>i===0?[t*w,h,r*d*s]:[r*w*s,h,t*d]
    const n=i===0?37:29
    const pointAt=(j,u,h)=>p(-1+j*2/n,u,h)
    for(let j=0;j<n;j++){
      const a=pointAt(j,1,-1.451),q=pointAt(j+1,1,-1.451)
      const k=pointAt(j,1,-.991+.315*cos(j*.773))
      const m=pointAt(j+1,.916,-1.983)
      const l=pointAt(j,.957,-1.976+.313*cos(.951*j)+R(-.374,.136))
      if(j%5===0)b.tri(a,k,q,0x423a38)
      b.tri(a,q,l,b.pick([0x362f2c,tar,0x4e4845,0x5b564e,black]))
      b.tri(l,q,m,b.pick([tar,black,steel]))
      b.line(a,l,black)
      if(j%3===0)b.line(l,pointAt(j+.196,.956,l[1]-.139),0x544740)
    }
  }
}

