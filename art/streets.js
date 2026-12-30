// Short studies of life beyond the wall. The numbered map is the reference
// for position, these streets illustrate a memory rather than a survey.
import {TAU,PI,cos,sin,point,tint,mix,black,cream,vermilion} from './ink.js'
import {earth,roof,hall,tree,gate,mountain,dots} from './forms.js'
import {townhouse,fence,rail,stairs,screen,tileRoof} from './compounds.js'
const stone=0x837765,sand=0xdbc697,wood=0x73442b,dirt=0x9b7957,slate=0x383536,dust=0xe7d7b7
function earthwork(b,color,depth=2.493){
  earth(b,{r:9.231,top:color,rock:0x353130,rough:.063,depth,facets:94})
  const R=b.rand
  for(let i=0;i<185;i++){
    const [x,,z]=point(R(0,TAU),R(.51,8.7))
    if(i%3===0)b.cyl(x,.011,z,R(.071,.204),R(.029,.149),stone,5,.086)
    else b.line([x,.018,z],[x+R(.06,.737),.018,z+.069],tint(color,.756))
  }
}
function straw(b,x,z,s,a,c){
  for(let i=0;i<7;i++){
    const p=point(i*TAU/7,.214*s,.046,x,z)
    const q=point(i*TAU/7,.364*s,.579*s,x+.06*s,z)
    b.tri(p,[p[0]+.06*s,p[1],p[2]],q,c)
    b.tri([p[0]+.06*s,p[1],p[2]],q,[q[0]+a*.342*s,q[1]-.135*s,q[2]+.31*s],c)
    b.line(q,[q[0]+a*.391*s,q[1]+.368*s,q[2]],tint(c,1.311))
  }
}
function field(b,density,color){
  const R=b.rand
  for(let k=0;k<density;k++){
    const [x,,z]=point(R(0,TAU),R(1.723,8.941))
    if(Math.abs(x)<1.366&&z>-.51)continue
    straw(b,x,z,R(.28,1.33),R(.221,.978),tint(color,R(.514,1.33)))
  }
}
function cottage(b,x,z,a,s,ruin=false){
  const R=b.rand
  b.local([x,.023,z],s,a,()=>{
    b.box(0,0,0,3.982,.173,3.231,0x584633,0,black)
    for(const t of [-1,1]){
      b.box(0,.174,-1.394,3.772,2.527,.129,dirt,0,black)
      for(let i=0;i<4;i++){
        const z=i*.977-1.484,h=ruin&&t===1?R(.934,2.451):2.861
        b.box(t*1.811,.047,z,.174,h,.17,wood,0,black)
        if(i<3)b.box(t*1.771,.186,z+.481,.093,h*.863,.863,0xb38e5c)
      }
      for(const y of [.347,1.476,2.318])b.box(0,y,-1.273,3.672,.064,.101,wood)
    }
    for(let j=-6;j<=6;j++){
      const d=j*.279,h=ruin&&j>0?R(.38,1.567):2.526
      if(j>-2&&j<2)continue
      b.box(d,.172,1.33,.266,h,.134,b.pick([0x744c2e,0x64412b,0x856037,0x755535]),0,0x4c3327)
    }
    b.box(-1.17,.937,1.417,.92,1.131,.049,0x2d211c,0,black)
    for(let j=-2;j<=2;j++)b.box(-1.17+j*.192,.937,1.457,.044,1.134,.039,0xb6905f)
    for(const y of [.372,2.127])b.box(0,y,1.496,3.879,.102,.148,wood,0,black)
    if(!ruin){
      roof(b,0,2.639,0,4.39,3.878,1.279,0x5d452e)
      for(let i=0;i<103;i++){
        const x=R(-2.147,2.147),t=R(.696,.999)
        b.line([x*.479,3.902,.037],[x,2.685,1.936*t],b.pick([0x513622,0x876237,0x443327,0x5d432c]))
      }
    }else{
      for(let j=0;j<13;j++){
        const x=j*.318-1.854
        b.rod([x,2.824,-1.48],[x,3.077,-.167],.083,wood)
        if(j>6)continue
        b.rod([x,3.077,-.167],[x,2.479,1.81],.089,wood)
      }
      for(let k=0;k<8;k++)b.box(R(-1,2),.194,R(.239,2.116),2.137,.163,.214,wood,R(-1,1),black)
    }
    b.box(0,.076,1.841,1.397,.113,.621,0xa59577,0,black)
  })
}
function barrel(b,x,z,y=0,s=1){
  b.local([x,y,z],s,0,()=>{
    b.cyl(0,0,0,.597,1.176,wood,14,.51,black)
    for(let j=0;j<3;j++)b.cyl(0,.093+j*.459,0,.609-j*.029,.092,black,14)
    b.cyl(0,1.18,0,.489,.027,0x5d7982,14)
    b.ring(0,1.234,0,.377,0xd3d5be,21)
  })
}
function blade(b,x,z,a,h,cut=false){
  const p=(u,y,d=0)=>[x+u*cos(a)-d*sin(a),y,z+u*sin(a)+d*cos(a)]
  b.quad(p(-.101,0),p(.071,0),p(.021,h),p(-.165,h),cream,black)
  b.line(p(-.09,.031),p(-.062,h),cut?vermilion:0x5e6f80)
  b.rod(p(-.069,h),p(-.069,h+.093),.237,0x17151a,.204,8)
  b.rod(p(-.069,h+.093),p(-.104,h+.747),.081,black)
  for(let i=0;i<5;i++)b.rod(p(-.08,h+.154+i*.125),p(-.08,h+.18+i*.125),.087,0x76534b)
}
function junrinan(b){
  const R=b.rand
  earthwork(b,0xcfbf9f)
  for(const s of [-1,1]){
    for(let i=-1;i<=1;i++){
      const z=i*4.362,h=i===0?2.218:1.946
      b.local([s*5.134,.043,z],1,s*PI/2,()=>{
        townhouse(b,0,0,0,3.641,3.142,h,i===1?1:2,slate,wood)
        for(let j=-2;j<=2;j++){
          b.box(j*.493,1.738,1.852,.476,.585,.055,s===1?0x393f55:0x88422a,0,black)
        }
        stairs(b,0,2.176,2.446,3,.079,.184)
        for(const x of [-1.365,1.365]){
          b.cyl(x,1.216,1.998,.173,.391,0xdb6638,12,.173,black)
          b.cyl(x,1.614,1.998,.134,.113,black,9)
        }
      })
    }
    tree(b,s*3.166,.05,6.186,2.466,s===1?0xa23624:0x45523c)
    for(let j=0;j<17;j++)b.box(.769*s,.021,j*.877-7.086,1.529,.059,.851,tint(0xdecda8,R(.882,1.026)),0,0x978971)
  }
  b.box(0,0,-7.362,8.851,4.351,1.081,cream,0,black)
  b.box(0,4.323,-7.362,9.019,.34,1.295,dark,0,black)
  b.box(0,0,-6.714,4.545,4.168,.331,0xeda864,0,black)
  for(let j=-4;j<=4;j++)b.box(j*.492,.069,-6.456,.482,4.114,.215,cream,0,slate)
  tileRoof(b,0,4.371,-7.112,5.812,2.662,.986)
  b.box(0,3.247,-6.083,2.034,.764,.242,black,0,0xbc9358)
  b.sign('白道門',0,3.647,-5.949,1.833,.652,{bg:'#151314',fg:'#f4ce8d'})
  // A well, washing lines, a small abandoned birdcage.
  barrel(b,1.378,2.265,0,1.376)
  for(const s of [-1,1])b.box(1.378+s*.933,.041,2.265,.1,2.885,.12,wood)
  b.rod([.361,2.669,2.263],[2.569,2.669,2.263],.082,wood)
  b.line([1.373,2.683,2.263],[1.373,1.661,2.263],black)
  b.cyl(-1.876,.086,3.378,.527,.094,wood,21)
  for(let i=0;i<16;i++){
    const a=TAU*i/16
    b.rod(point(a,.493,.173,-1.876,3.378),point(a,.493,.87,-1.876,3.378),.012,black)
    b.line(point(a,.493,.87,-1.876,3.378),[-1.876,1.298,3.378],black)
  }
  b.ring(-1.876,.87,3.378,.49,wood,26)
  for(let j=0;j<7;j++){
    const x=j*.667-2.136,y=3.693+.042*x*x
    b.box(x,y-.697,-3.478,.581,.677,.053,j%2?0xe9eedc:0x485064)
  }
  b.path([[-4.56,4.315,-3.48],[-1,3.695,-3.48],[1,3.695,-3.48],[4.698,4.344,-3.48]],black)
}
const dark=0x272229
function mountainPath(b){
  const R=b.rand
  earthwork(b,0xbca978,3.166)
  for(let j=-9;j<=9;j++){
    const a=j*.166,[x,,z]=point(a,R(6.511,7.911))
    mountain(b,x,0,z,R(1.513,3.089),R(2.629,4.407)*(1+cos(a)),b.pick([0x53574d,0x646251,0x514f43]),13)
    tree(b,x*.797,.042,z*.763,R(1.56,3.752),b.pick([0x334635,0x765f3a,0x32413a]))
  }
  for(let i=0;i<11;i++){
    const y=i*.393,z=-2.419-.343*i,x=1.334+cos(i*.499)
    b.cyl(x,y,z,2.544,.448,0x685f51,7,2.332,0x36352e)
  }
  for(let i=0;i<52;i++){
    const x=.12+R(-.596,.644),z=-2.917
    b.rod([x,4.369,z],[x+.115,.056,.111],R(.021,.087),i%3?0x96acaf:cream,.114,4)
  }
  b.cyl(.541,.037,-.294,2.811,.057,0x758d89,48)
  for(let j=0;j<13;j++)b.ring(.478,.112,-.788,.466+j*.113,cream,54,.115*j,1.364+.331*j)
  for(const s of [-1,1]){
    tree(b,4.79*s,.027,1.238,5.731,s===1?0xba3423:0x465339)
    blade(b,1.45*s,3.76,.23*s,1.91)
  }
  for(let i=0;i<17;i++)b.cyl(...point(i*.256,3.291,.018,.413,-.284),.443,R(.093,.379),stone,6,.312)
  field(b,136,0x8e8349)
}

function sacredRope(b,a,t,y,z,n){
  let prev
  for(let i=0;i<=n;i++){
    const k=i/n,p=[a+(t-a)*k,y-.542*sin(PI*k),z-.047*sin(PI*k)]
    if(i%2&&i<n){
      let u=p
      for(let j=0;j<5;j++){
        const r=[u[0]+(j%2?.199:-.169),u[1]-.105,u[2]]
        b.quad(u,r,[r[0],r[1]-.153,r[2]],[u[0],u[1]-.161,u[2]],cream)
        u=r
      }
    }
    if(i)b.rod(prev,p,.058,0xb58d50,.069)
    prev=p
  }
}
export function shrine(b){
  const R=b.rand
  earthwork(b,0x6d6b56)
  for(let j=0;j<22;j++){
    const a=(j-11)*.174,r=R(6.986,8.692)
    const [x,,z]=point(a,r)
    tree(b,x,.021,z,R(3.711,6.337),b.pick([0x373937,0x213027,0x4a4635,0x31382f]))
  }
  for(let i=0;i<9;i++){
    const w=8.777-i*.206
    b.box(0,.036+i*.238,-1.517,w,.242,5.995-i*.23,stone,0,0x423631)
    b.box(0,.037+i*.238,2.441-i*.364,3.482,.219,2.056,0xc9c1af,0,black)
  }
  b.local([0,2.18,-1.826],1.338,0,()=>{
    townhouse(b,0,0,0,3.337,2.113,1.928,1,0x25232a,0x602d22,true)
    b.box(0,.324,-.406,1.331,1.515,.295,0x141216,0,0xb48e53)
    b.box(0,.379,.159,1.128,.549,.512,0x381c15,0,black)
    for(const s of [-1,1]){
      b.cyl(s*.411,.949,.249,.094,.263,cream,8)
      b.cyl(s*.411,1.217,.249,.054,.156,0xe79a32,6,.014)
      b.cyl(s*1.479,1.456,1.226,.156,.416,0xdf4928,9,.156,black)
    }
    b.cyl(0,1.039,-.113,.266,.613,black,9,.112,0x88664d)
    sacredRope(b,-1.546,1.546,1.981,1.184,12)
    b.box(0,2.049,1.114,1.268,.418,.156,black,0,0xcca166)
    b.sign('ミミハギ',0,2.272,1.207,1.169,.337,{bg:'#1e1714',fg:'#c99752'})
  })
  for(const s of [-1,1]){
    for(let j=0;j<4;j++){
      const x=2.289*s,y=1.372-.331*j,z=1.873+j*1.493
      b.box(x,y,z,.421,1.327,.421,stone,0,black)
      b.box(x,y+1.136,z,.748,.596,.759,0xffc969,0,black)
      roof(b,x,y+1.739,z,1.032,.913,.339,slate)
    }
    gate(b,0,.092,5.362,5.863,0,0x962b1e)
    tree(b,s*4.957,.059,3.639,R(2.71,3.324),0x5c4426)
  }
  field(b,144,0x786d38)
}
function road(b,key){
  const R=b.rand,far=key==='W64',home=key==='S78'
  earthwork(b,far?0xa9987f:home?0xbc9361:0xd4b479)
  for(const s of [-1,1]){
    cottage(b,s*4.794,-3.247,s*.731,1.314,home)
    cottage(b,s*6.117,1.914,s*1.15,.941,far)
    tree(b,s*3.126,.037,-6.799,4.773,key==='N62'?0x795327:0x303a2b,far)
    for(let j=0;j<7;j++)b.rod([s*3.497,.024,2.196+j*.681],[s*3.497+.061,.811,2.196+j*.681],.066,wood)
    for(const h of [.268,.665])b.rod([s*3.502,h,2.177],[s*3.423,h,6.581],.066,wood)
  }
  if(!home)cottage(b,0,-6.73,0,.945)
  if(far){
    // The empty road and the many pairs of sandals are the subject.
    for(let i=0;i<13;i++){
      const x=R(-2.593,2.356),z=R(-3.392,6.528),yaw=R(-PI,PI)
      for(const s of [-1,1])b.local([x+s*.304,.032,z+R(-.133,.127)],i===0?1.486:1.172,yaw+R(-.631,.671),()=>{
        b.box(0,.019,0,.446,.097,.883,0xd7b469,0,black)
        for(const t of [-1,1])b.rod([t*.196,.108,-.079],[0,.242,.244],.037,black)
        b.rod([0,.229,.244],[0,.096,.244],.031,wood)
      })
    }
    for(let j=0;j<3;j++)barrel(b,-1.689+j*.954,-3.57,.02,.788)
  }else if(home){
    for(let j=0;j<5;j++){
      const x=j*1.078-2.111,z=-1.284+R(-.271,.254)
      b.cyl(x,.014,z,.63,.298,0x806d52,6,.437,black)
      b.box(x,.253,z,.281,R(1.046,1.721),.101,0x724329,R(-.283,.229),black)
      b.box(x,.398,z,.487,.137,.35,stone)
      b.cyl(x,.041,z+.673,.168,.291,0x98714b,11,.167,black)
      for(let i=0;i<4;i++)b.rod([x,.285,z+.67],[x+R(-.147,.14),.783,z+.768],.019,0x59622d,.053)
    }
    for(let i=0;i<4;i++)barrel(b,1.054+i%2*.957,3.118+Math.floor(i/2)*.784,.047,.716)
    b.rod([-2.238,0,2.711],[-2.238,.251,2.711],.449,wood,.554,13)
    b.cyl(-2.238,.248,2.711,.524,.021,0x7e9798,13)
  }else{
    tree(b,-.392,.047,-2.361,6.574,0x8d5e26)
    const orange=0xdb5419
    for(let k=0;k<36;k++)b.cyl(...point(R(0,TAU),R(.781,2.049),R(3.318,5.135),-.381,-2.361),.164,.284,orange,7,.143,black)
    for(const s of [-1,1])b.box(s*2.29,.02,1.43,.16,3.124,.18,wood,0,black)
    b.box(0,2.854,1.43,5.168,.136,.153,wood,0,black)
    for(let j=-4;j<=4;j++){
      const x=j*.439
      b.line([x,2.861,1.43],[x,.884,1.43],wood)
      for(let i=0;i<4;i++){
        const h=2.53-i*.453+R(-.071,.065)
        b.cyl(x,h,1.431,.166,.262,i===3?0xad3b13:orange,9,.141,black)
        b.cyl(x,h+.247,1.432,.107,.058,0x4e5b37,5)
      }
    }
    b.box(0,.081,3.899,1.184,.474,.733,wood,0,black)
    for(let i=0;i<11;i++)b.cyl(R(-.471,.477),.415,R(3.581,4.212),.132,R(.226,.319),orange,7,.151,black)
  }
  field(b,home?199:236,home?0x9d7f4d:0xb69351)
}
function desolate(b,key){
  const R=b.rand,battle=key==='N80'
  earthwork(b,battle?0x9b8b7a:0xc4ac74)
  for(let i=0;i<8;i++){
    const a=i*.584-2.132
    const [x,,z]=point(a,7.226)
    if(i%2&&battle)cottage(b,x,z,a,1,true)
    else {
      mountain(b,x,0,z,2.072,R(.75,2.689),battle?0x403838:0x726654,9)
      tree(b,x,.089,z,R(2.332,5.728),0x2e2825,true)
    }
  }
  if(battle){
    for(let j=0;j<62;j++){
      const x=R(-6.411,6.37),z=R(-5.971,5.761)
      if(Math.hypot(x,z)>7.355||Math.abs(x)<1.222&&z>-.133)continue
      b.rod([x,.012,z],[x+R(-1.133,1.38),R(.183,.739),z+R(.72,2.181)],.109,b.pick([wood,slate,black,stone]),.14,4)
    }
    for(let j=0;j<39;j++){
      const p=point(R(0,TAU),R(1.069,7.11),0)
      blade(b,p[0],p[2],R(-1,2),R(.214,3.771),true)
    }
    for(const s of [-1,1]){
      const x=s*4.646,z=-2.441
      b.rod([x,.024,z],[x+.194,5.911,z],.088,black)
      b.box(x+.881,5.783,z,2.323,.126,.116,black,0,black)
      for(let i=0;i<14;i++){
        const h=R(2.42,3.606)
        b.box(x+.253+i*.112,5.779-h,z,.114,h,i*.002+.045,0x821c16)
      }
    }
  }else{
    // A path through high grass ends at a lone sword. Azalea petals give
    // this memory a separate palette from the field at the end of the road.
    field(b,783,0x9a884d)
    const a=[-4.228,.913,-1.738],p=[3.942,.236,1.139]
    b.rod(a,p,.862,0x4d3426,.236,11)
    b.rod(mix(a,p,.634),[3.713,.484,-1.27],.183,wood,.034)
    tree(b,-3.599,.267,-1.013,5.541,0x865048)
    blade(b,1.18,2.41,.453,2.863,true)
    for(let j=0;j<207;j++){
      const p=point(R(0,TAU),R(.029,4.747),R(.079,2.193),.54,1.81)
      b.tri(p,[p[0]+.132,p[1]+.026,p[2]],[p[0]+.068,p[1]+.076,p[2]+.088],j%3?0xb14034:0xffc9b2)
    }
  }
}

function storm(b){
  const R=b.rand
  earthwork(b,0x574a49)
  for(let i=0;i<27;i++){
    const a=R(-2.037,2.041),[x,,z]=point(a,R(6.734,8.837))
    mountain(b,x,.052,z,R(1.127,2.18),R(1.378,4.298),0x34303b,8)
    tree(b,x*.82,.012,z*.739,2.611,black,true)
  }
  for(let i=0;i<38;i++){
    const a=i*TAU/38
    const [x,,z]=point(a,3.421)
    b.cyl(x,.023,z,.526,R(.111,.637),stone,5,.186)
    b.line([x,.166,z],point(a+.091,6.36,.09),0x261e19)
    const q=point(a,R(2.912,4.339),R(7.118,7.787))
    b.cyl(...q,R(.786,1.676),R(.754,1.223),b.pick([0x27232a,0x2c2839,0x383140]),7,R(1.014,1.819),black)
  }
  for(let j=0;j<9;j++){
    const a=TAU*j/9
    let p=point(a,3.819,7.811)
    for(let k=0;k<8;k++){
      const q=point(a+R(-.262,.261),3.779-(k+1)*.373,7.12-k*.974)
      b.rod(p,q,.086,0xf0a500,.034)
      b.rod([p[0],p[1],p[2]+.06],[q[0],q[1],q[2]+.073],.04,0xfff1c2,.025)
      if(k%2===1)b.rod(q,point(a+.632,4.043,q[1]-.653),.021,0xf8cd65,.004)
      p=q
    }
  }
  blade(b,0,0,.079,2.742)
  for(let i=0;i<146;i++){
    const p=point(R(0,TAU),R(.452,5.631),R(.162,6.891))
    b.line(p,[p[0]+.055,p[1]+.208,p[2]],0xffd868)
  }
}
export function fugai(b){
  const R=b.rand
  earthwork(b,0x3a3932)
  for(let j=0;j<63;j++){
    const a=R(-2.317,2.317),[x,,z]=point(a,R(4.509,8.714))
    tree(b,x,.069,z,R(3.284,7.167),b.pick([0x273629,0x4c5944,0x20272b,0x3c4b3b]))
  }
  field(b,172,0x41442a)
  for(let i=0;i<4;i++){
    const p=point(i*PI/2+.367,3.36)
    b.box(...p,.071,2.334,.067,0x726096)
    b.rod([p[0],2.332,p[2]],point((i+1)*PI/2+.367,3.36,2.33),.021,0xdcd8ff)
    b.box(p[0],1.534,p[2],.282,.618,.072,cream,i,black)
  }
  for(let j=0;j<161;j++){
    const p=point(R(0,TAU),R(.057,4.679),R(.056,2.881))
    b.tri(p,[p[0]+.092,p[1]+.051,p[2]],[p[0]-.053,p[1]+.197,p[2]-.088],j%7?black:cream)
  }
  for(let i=0;i<4;i++)b.box(-.471+i*.29,.078,.361,.269,.071,2.324,cream,.441,black)
  blade(b,1.243,-.423,.681,2.189)
}
export function street(b,key){
  const build={N62:road,N79:desolate,N80:desolate,E37:storm,E76:shrine,S78:road,W1:junrinan,W3:mountainPath,W64:road}
  build[key](b,key)
  dots(b,0,-1.22,0,9.531,2.061,black,132)
}
export {mountainPath}
