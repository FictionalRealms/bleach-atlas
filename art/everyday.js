// Three thresholds between the jobs of a teenager and those of a Soul Reaper.
// These working rooms are deliberately messier than their counterparts in
// the other realms. All printed matter, including the covers, is built here.
import {PI,TAU,sin,cos,point,tint,black,cream} from './ink.js'
import {flooring} from './addresses.js'
import {pot,aircon} from './karakura.js'
const steel=0x676b71,ink=0x27262b,pine=0xaf7551,paint=0xeee7d5,slate=0x354851,walnut=0x663e2a,brass=0xb79162
const sides=[-1,1],books=[0x324752,cream,0x823726,0x7b796b,0x684a3e,0xe08438,0x45383a]
function book(b,x,y,z,w,d,col,open=false){
  const h=open?.058:.104
  b.box(x,y,z,w,.022,d,col,0,black)
  b.box(x,y+.022,z,w-.034,h,d-.05,cream,0,0x7f7867)
  if(open){
    b.box(x,y+.07,z,.024,.013,d-.077,walnut)
    for(let j=0;j<11;j++)for(const s of sides){
      const u=x+w*.244*s,v=(j-5)*d*.07
      b.line([u-w*.181,y+.085,z+v],[u+w*.162,y+.085,z+v],steel)
    }
  }else b.box(x,y+h+.023,z,w,.023,d,col,0,black)
}
function spines(b,x,y,z,n){
  for(let j=0;j<n;j++){
    const h=b.rand(.713,1.086),a=x+j*.182
    b.box(a,y,z,.181,h,.646,b.pick(books),0,black)
    b.box(a,y+h*.691,z+.33,.147,.103,.031,cream)
    b.box(a,y+.108,z+.339,.103,.043,.023,ink)
  }
}
function chair(b,x,z,c=0x466770){
  for(const s of sides){
    for(const t of sides)b.box(x+.501*s,.116,z+t*.42,.064,.911,.081,steel,0,black)
    b.box(x+.52*s,.888,z+.472,.076,1.317,.066,steel,0,black)
  }
  b.box(x,.908,z,1.18,.171,1.094,c,0,ink)
  b.box(x,1.588,z+.508,1.24,.612,.128,c,0,black)
}
function sash(b,w,h,c,y=0){
  b.box(0,y,0,w+.301,h+.26,.178,ink,0,black)
  b.box(0,y+.11,.087,w,h,.042,c)
  for(const s of sides){
    const x=w*.25*s
    for(let k=0;k<4;k++){
      const d=.066+.114*k
      b.line([x-w*.213,y+h-d,.133],[x+w*.185,y+h*.43-d,.133],tint(c,1.36))
    }
  }
  b.box(0,y,.149,.079,h+.261,.139,steel,0,black)
  b.box(0,y-.035,.058,w+.511,.146,.471,paint,0,ink)
}
function dormer(b){
  const night=0x263747
  b.box(0,.017,-5.736,15.366,7.133,.316,paint,0,ink)
  b.box(0,7.073,-5.708,15.469,.229,.429,walnut,0,black)
  b.box(0,.103,-5.52,15.451,.228,.167,walnut,0,ink)
  b.box(-7.487,.017,-1.13,.312,7.137,9.157,paint,0,black)
  b.box(-7.486,7.104,-1.146,.416,.212,9.497,walnut,0,black)
  b.box(-7.336,.089,-1.109,.192,.281,9.189,walnut)
  // The open pane on a dark street. The distant lit windows are tiny
  // prisms in the same coordinate frame as the furniture.
  b.local([-2.996,0,-5.422],1,0,()=>{
    sash(b,6.48,3.862,night,1.684)
    for(let i=0;i<18;i++){
      const x=i*.361-3.078,h=b.rand(.247,1.108)
      b.box(x,1.824,.156,.336,h,.04,0x131c28)
      for(let j=0;j<3;j++)if(h>.312*j+.114)b.box(x,1.886+j*.312,.186,.094,.135,.014,b.pick([brass,cream,night]))
    }
    b.box(0,1.783,.21,.085,3.811,.046,ink)
    for(const s of sides)b.box(1.577*s,1.723,.197,.071,3.966,.078,steel,0,black)
    b.box(0,5.866,.319,7.546,.062,.071,ink)
    for(const s of sides)for(let j=0;j<14;j++){
      const x=(3.578-j*.079)*s
      b.box(x,1.403+.126*sin(j*.692),.345+.099*cos(j*.92),.134,4.281,.091,tint(0x778886,.848+.194*cos(j*.94)),0,0x454e53)
      b.box(x,5.712,.354,.059,.158,.056,steel)
    }
    // A fluttering edge of curtain above the desk.
    for(let j=0;j<22;j++){
      const fold=(i,v)=>[-2.447+.713*v-.101*sin(i*.601),5.58-i*.172,.386+.078*cos(7*v)+i*i*.002661]
      b.quad(fold(j,0),fold(j,1),fold(j+1,1),fold(j+1,0),tint(0xa1b1ac,.923+.134*sin(.633*j)))
      b.line(fold(j,1),fold(j+1,1),steel)
    }
  })
}
function notebookDesk(b){
  b.box(-2.399,1.783,-3.994,5.938,.223,2.198,pine,0,black)
  b.box(-2.399,1.968,-3.994,6.055,.089,2.236,0xd3ae7c,0,black)
  for(const s of sides)b.box(-2.377+s*2.744,.119,-4.036,.231,1.689,2.001,walnut,0,ink)
  for(let j=0;j<3;j++){
    b.box(-.529,.158+j*.529,-4.041,1.394,.528,1.961,pine,0,walnut)
    b.box(-.529,.485+j*.529,-3.019,.4,.067,.105,ink)
  }
  b.local([-2.415,2.051,-3.721],1,.196,()=>book(b,0,.009,0,1.617,1.18,0x814538,true))
  spines(b,-1.092,2.061,-4.626,7)
  b.cyl(-4.694,2.051,-4.072,.326,.078,steel,22,.322,black)
  b.rod([-4.694,2.148,-4.072],[-5.046,3.487,-4.364],.042,ink)
  b.rod([-5.046,3.487,-4.364],[-4.003,3.924,-4.222],.045,ink)
  b.cyl(-4.011,3.494,-4.201,.473,.425,0x456460,22,.22,black)
  b.cyl(-4.011,3.466,-4.201,.416,.075,0xffdb97,22,.397)
  b.local([-2.45,.163,-2.272],1,-.204,()=>chair(b,0,0,slate))
}
function cupboard(b){
  // The right door slides over the left. A second bed is hidden in
  // an alcove between the spare bedding and the storage boxes.
  b.box(4.517,.034,-5.263,5.5,6.864,.217,walnut,0,black)
  for(const s of sides)b.box(4.517+2.666*s,.04,-4.113,.203,6.844,2.616,pine,0,walnut)
  for(const y of [.241,2.752,5.617,6.792])b.box(4.517,y,-4.16,5.452,.162,2.756,pine,0,ink)
  for(let i=0;i<3;i++){
    b.box(2.774+1.763*i,5.806,-2.826,1.701,.973,.104,0xdbb984,0,black)
    b.box(3.114+1.763*i,6.063,-2.752,.171,.074,.052,black)
  }
  b.box(3.307,.331,-2.622,2.947,5.228,.201,0xdaaf80,0,black)
  for(let i=0;i<13;i++)b.line([1.889+.23*i,.471,-2.507],[1.891+.23*i,5.513,-2.507],0xab8763)
  b.box(4.353,2.291,-2.48,.138,.787,.089,walnut,0,black)
  for(let i=0;i<2;i++){
    b.box(5.483+i*1.023,.452,-3.947,.966,1.104,1.973,0xab8254,0,black)
    b.box(5.492+i*1.023,1.128,-2.927,.55,.245,.037,cream,0,ink)
  }
  b.box(5.861,2.918,-4.012,2.343,.244,1.993,cream,0,black)
  b.box(5.857,3.167,-3.696,2.302,.319,1.326,0x818390,0,ink)
  b.box(6.085,3.149,-4.649,1.648,.37,.656,cream,0,ink)
  b.box(5.826,3.457,-4.114,2.271,.081,.414,boneColor,0,ink)
}
const boneColor=0xe8dfd1
export function ichigo(b){
  flooring(b,15.314,11.74)
  dormer(b);cupboard(b);notebookDesk(b)
  b.box(.223,.131,1.161,8.134,.096,6.909,0x9d9561,0,0x66503d)
  for(let i=0;i<8;i++)b.box(-3.183+i*.986,.229,1.166,.097,.016,6.899,0xc1b993)
  b.local([2.534,.118,3.146],1,0,()=>{
    b.box(0,0,0,8.418,.751,3.891,walnut,0,black)
    b.box(4.137,.018,0,.254,2.568,4.054,pine,0,black)
    b.box(0,.739,0,8.218,.446,3.853,boneColor,0,ink)
    b.box(2.997,1.183,.071,1.444,.389,2.874,cream,.017,ink)
    b.box(-.946,1.189,0,6.166,.348,3.966,0x53677c,0,ink)
    b.box(-.961,1.499,0,6.233,.204,3.981,0x526477,0,slate)
    b.box(1.534,1.657,0,1.095,.171,3.961,0x899499,-.024,ink)
    for(let j=0;j<9;j++)b.line([-3.89,1.711,j*.434-1.761],[1.065,1.722,j*.431-1.662],0x394963)
    b.box(-1,.688,1.987,6.112,.89,.076,0x425368,0,ink)
  })
  b.local([-6.503,.087,.736],1,-PI/2,()=>{
    b.box(0,0,0,3.711,4.114,1.117,walnut,0,black)
    for(let j=0;j<3;j++){
      b.box(0,.216+j*1.266,.566,3.635,1.142,.061,ink)
      spines(b,-1.621,.247+j*1.268,.774,19)
    }
  })
  for(let j=0;j<4;j++)b.local([-3.086,.269+j*.161,3.612],1,b.rand(-.46,.46),()=>book(b,0,0,0,1.132,1.572,b.pick(books)))
}

const sweets=[0xe8cf7e,0xc43623,0xd57727,0x254639,0x677f68,0xefe2bb,0x3a515d]
function provisions(b,x,y,z,col,h,r=.242){
  b.cyl(x,y,z,r*.854,h,col,12,r,black)
  b.cyl(x,y+h-.024,z,r*1.094,.061,cream,12,r*1.094,ink)
  b.box(x,y+h*.307,z+r,.276,h*.474,.028,0xffefd5,0,walnut)
  b.box(x,y+h*.374,z+r+.022,.167,h*.169,.024,col)
}
function packets(b,x,y,z,color){
  for(let j=0;j<5;j++){
    const a=x+(j-2)*.446
    const h=b.rand(.436,.798),d=b.rand(.522,.671)
    b.box(a,y,z,.409,h,d,color,0,black)
    b.box(a,y+h*.42,z+d*.5,.292,.177,.021,cream)
    b.box(a,y+h*.436,z+d*.5+.017,.178,.071,.014,black)
    b.box(a,y+h-.077,z,.432,.052,d+.042,0xd6af68)
  }
}
function shelf(b){
  b.box(0,.081,-.318,5.29,5.758,.25,walnut,0,ink)
  for(const x of [-2.59,0,2.59])b.box(x,.15,0,.108,5.881,1.631,pine,0,walnut)
  for(let i=0;i<=5;i++){
    const y=.353+1.097*i
    b.box(0,y,0,5.257,.134,1.726,0xba9468,0,black)
    if(i===5)continue
    for(const s of sides){
      if((i+s+1)%3){
        packets(b,1.297*s,y+.157,.34,b.pick(sweets))
      }else for(let j=0;j<4;j++)provisions(b,1.301*s+(j-1.5)*.574,y+.157,.381,b.pick(sweets),.78)
      b.box(s*1.41,y-.104,.907,.565,.271,.043,cream,0,ink)
      b.box(s*1.41,y-.074,.938,.323,.041,.016,walnut)
    }
  }
  for(let i=0;i<5;i++)b.box(i-2,6.011,.121,.889,b.rand(.447,.927),.942,b.pick([pine,brass,cream]),b.rand(.014,.115),walnut)
}
function register(b){
  b.box(0,.041,0,1.547,.431,1.072,0x58615c,0,black)
  b.box(0,.172,.571,1.28,.171,.107,0x262b29,0,black)
  b.box(0,.45,-.274,1.416,.936,.586,0x737969,0,black)
  b.box(0,.868,.031,1.092,.405,.066,ink,0,black)
  b.sign('¥500',0,1.093,.077,.848,.259,{bg:'#171e1a',fg:'#dcf2ae'})
  for(let j=0;j<7;j++)for(let k=0;k<3;k++)b.box(.184*j-.56,.496+.077*k,.473-.176*k,.148,.087,.134,j===6?0xaa2d1e:cream,0,black)
}
export function counter(b){
  flooring(b,15.182,11.531)
  const green=0x264537,dark=0x3d271b
  b.box(0,.018,-5.594,15.162,7.161,.277,0xe5d8b9,0,walnut)
  b.box(7.371,0,-1.274,.318,7.114,8.779,0xc0b59c,0,walnut)
  for(const x of [-7.41,-2.063,2.131,7.351])b.box(x,0,-5.404,.32,7.276,.436,walnut,0,black)
  b.box(0,6.93,-5.484,15.412,.34,.538,dark,0,black)
  b.local([-4.656,.066,-4.795],.948,0,()=>shelf(b))
  b.local([4.768,.066,-4.795],.948,0,()=>shelf(b))
  b.local([6.554,.014,-.653],.964,PI/2,()=>shelf(b))
  b.box(0,.125,-5.308,3.922,5.618,.127,0x1f1b18,0,ink)
  b.box(0,5.693,-5.105,4.328,.196,.411,dark,0,black)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*1.016
    b.box(x,3.176,-4.978,.992,2.466,.082,green,0,black)
    b.box(x,3.392,-4.929,.986,.066,.03,cream)
    b.sign('浦原商店'[i],x,4.381,-4.927,.726,.89,{bg:'#274337',fg:'#fff4cd'})
  }
  b.box(-1.354,.131,-1.484,9.632,1.954,1.986,dark,0,black)
  for(let i=0;i<21;i++)b.box(-5.883+i*.457,.22,-.467,.426,1.769,.114,tint(pine,b.rand(.648,.862)),0,walnut)
  b.box(-1.353,2.058,-1.446,9.891,.179,2.249,pine,0,black)
  b.local([-4.73,2.234,-1.418],1.216,.174,()=>register(b))
  for(let j=0;j<5;j++)provisions(b,-2.645+j*.893,2.239,-1.278,sweets[j],j%2?1.179:.906,.386)
  b.local([2.312,2.237,-1.324],.789,-.173,()=>{
    b.box(0,0,0,1.957,.411,1.638,pine,0,black)
    for(let i=0;i<7;i++)for(let j=0;j<5;j++)b.cyl(.26*i-.781,.394,.255*j-.49,.122,b.rand(.197,.346),b.pick(sweets),8,.096,black)
  })
  for(let j=0;j<3;j++){
    const x=j*2.491-.318
    b.box(x,.11,3.15,2.396,.986,2.818,walnut,0,black)
    for(let k=0;k<3;k++){
      b.box(x,1.049+.352*k,4.017-k*.899,2.337,.349+.021*k,1.03,pine,0,black)
      packets(b,x,1.412+.353*k,4.027-k*.897,b.pick(sweets))
    }
    b.box(x,.336,4.585,1.031,.419,.051,boneColor,0,black)
    b.sign(['¥50','¥20','¥100'][j],x,.556,4.621,.88,.321)
  }
  // An open trapdoor is the local entrance to the underground landscape.
  b.box(-4.409,.124,2.964,3.749,.065,3.564,0x161312,0,black)
  b.box(-4.408,.144,1.205,3.774,3.176,.174,pine,0,black)
  for(let i=0;i<8;i++)b.box(-6.052+.468*i,.27,1.302,.433,2.941,.072,tint(walnut,b.rand(.849,1.11)),0,ink)
  for(const s of sides){
    b.box(-4.411+s*.921,.283,1.412,.197,2.984,.092,brass,0,black)
    b.box(-4.407+s*1.826,.16,2.933,.12,.116,3.611,brass,0,walnut)
    b.rod([-4.408+s*.883,.213,2.501],[-4.408+s*.882,1.213,1.997],.058,steel)
  }
  for(let i=0;i<3;i++)b.box(-4.408,.211+.279*i,2.522-.147*i,1.769,.08,.115,steel,0,black)
}

function schoolDesk(b,x,z){
  b.box(x,1.488,z,1.717,.147,1.136,0xdba971,0,walnut)
  b.box(x,1.144,z,1.53,.302,1.002,0x838786,0,black)
  b.box(x,1.176,z+.506,1.396,.209,.01,ink)
  for(const s of sides){
    b.box(x+s*.693,.183,z,.084,1.131,.127,steel,0,slate)
    b.box(x+s*.693,.113,z,.103,.127,1.009,steel,0,slate)
  }
  b.local([x,.093,z+.822],.775,b.rand(-.138,.144),()=>chair(b,0,0,0xc99556))
  if(b.rand()>.77)b.local([x,1.638,z],.69,b.rand(-.163,.31),()=>book(b,0,0,0,1.414,1.19,b.pick(books),b.rand()>.313))
}
export function highClass(b){
  const chalk=0x284e41,sky=0x9cbfc6
  flooring(b,15.984,12.737)
  b.box(0,0,-6.177,15.994,6.311,.337,paint,0,steel)
  b.box(0,.134,-5.946,15.936,1.351,.183,0xa9a38f,0,steel)
  b.box(-7.798,.046,-1.352,.311,6.211,9.967,paint,0,ink)
  for(let j=0;j<4;j++){
    const z=-4.652+j*2.303
    b.local([-7.501,0,z],1,-PI/2,()=>sash(b,1.933,3.649,sky,1.673))
  }
  b.box(0,6.133,-6.101,16.217,.213,.495,slate,0,ink)
  b.box(0,.074,-4.747,11.421,.297,2.517,brass,0,walnut)
  b.box(0,1.504,-5.853,11.118,3.469,.253,walnut,0,black)
  b.box(0,1.598,-5.698,10.878,3.269,.072,chalk)
  b.box(0,1.452,-5.524,11.242,.115,.603,pine,0,black)
  b.box(2.789,1.584,-5.371,.684,.212,.293,0xe0a94f,0,ink)
  for(let i=0;i<5;i++)b.cyl(-3.36+.151*i,1.563,-5.337,.049,.169,i%2?cream:0xd19f7f,6)
  b.sign('朽木ルキア',.289,3.595,-5.643,4.222,1.028,{bg:'#284e41',fg:'#fcf6e2'})
  b.sign('日直',4.721,3.825,-5.633,.41,1.146,{bg:'#284e41',fg:'#dbd8ca',vertical:true})
  for(let j=0;j<3;j++)b.line([-3.398-j*.267,2.241+j*.176,-5.631],[2.473-j*.442,2.262+j*.205,-5.632],0x638273)
  b.box(0,.417,-4.447,2.929,1.966,1.326,pine,0,walnut)
  b.box(0,2.376,-4.494,3.121,.181,1.496,brass,0,ink)
  b.local([.379,2.552,-4.454],.782,.164,()=>book(b,0,.014,0,1.557,1.225,0x2d5262,true))
  b.box(6.67,0,-5.853,1.976,5.488,.347,0x697977,0,black)
  b.box(6.702,2.447,-5.627,1.633,2.531,.164,sky,0,ink)
  for(let j=-1;j<=1;j++)b.box(6.714+j*.403,2.439,-5.523,.033,2.521,.047,slate)
  b.box(7.34,1.839,-5.598,.099,.543,.169,ink)
  for(let i=-2;i<=2;i++)for(let j=0;j<4;j++){
    const x=i*2.664+b.rand(-.072,.072),z=-1.893+j*2.104+b.rand(-.061,.082)
    b.local([x,0,z],1,b.rand(-.061,.074),()=>schoolDesk(b,0,0))
  }
  // A new desk just inside the sliding door.
  b.local([6.546,.066,-2.826],.74,-.883,()=>schoolDesk(b,0,0))
}
function lunch(b,x,z,c){
  b.local([x,.044,z],1,b.rand(-.636,.186),()=>{
    b.box(0,0,0,1.354,.249,.912,c,0,black)
    b.box(0,.246,0,1.219,.043,.815,cream)
    b.cyl(-.286,.294,0,.129,.081,0xb13523,16)
    for(let i=0;i<4;i++)b.box(.194+i*.107,.286,0,.092,.106,.624,i%2?0x8b4f2c:0xc49d4a,0,ink)
    for(const s of sides)b.box(0,.055,.694+s*.079,1.485,.047,.047,brass,.036,walnut)
    b.cyl(.846,.012,-.449,.211,.902,0x526b56,20,.203,black)
    b.cyl(.846,.91,-.449,.219,.097,cream,20,.212,black)
  })
}
export function highRoof(b){
  const fence=(w)=>{
    for(let j=0;j<12;j++)b.box((j-5.5)*w/11,0,0,.083,2.587,.085,slate,0,ink)
    for(let i=0;i<99;i++)b.box((i-49)*w/98,0,0,.022,2.568,.029,steel)
    for(const y of [.283,1.026,2.532])b.box(0,y,0,w+.038,.071,.112,slate,0,ink)
  }
  b.box(0,-1.073,0,16.034,1.122,12.184,0xd3cdbf,0,ink)
  b.box(0,-.162,0,16.287,.166,12.417,cream,0,ink)
  for(let j=-6;j<=6;j++)b.line([j*1.178,.053,-6.039],[j*1.178,.053,5.959],0xb8ae9e)
  for(let j=-4;j<=4;j++)b.line([-8.013,.053,j*1.194],[8.013,.053,j*1.194],0xb8ae9e)
  b.local([0,.047,-5.973],1,0,()=>fence(15.882))
  b.local([-7.935,.047,0],1,PI/2,()=>fence(11.991))
  b.box(-3.023,.037,-2.658,5.294,4.954,4.721,paint,0,ink)
  b.box(-3.021,4.98,-2.646,5.783,.311,5.27,0xc0beb0,0,black)
  b.box(-3.451,.072,-.27,2.021,4.057,.131,slate,0,ink)
  b.box(-3.455,.081,-.158,1.777,3.934,.139,0x7c999f,0,ink)
  b.box(-3.433,2.291,-.062,1.156,1.28,.066,0x31414e,0,black)
  b.box(-3.929,1.651,.053,.514,.078,.141,brass,0,black)
  for(let i=0;i<6;i++)b.box(-3.455,.287+i*.124,-.052,1.211,.049,.061,ink)
  b.sign('屋上',-3.466,4.573,-.274,1.109,.468)
  for(let j=0;j<2;j++)b.local([1.586+j*2.724,0,-4.355],7.427,0,()=>aircon(b,0,0,0))
  for(let j=0;j<3;j++)b.local([-6.516,0,1.327+j*1.487],1,0,()=>pot(b,0,0,0,b.rand(1.091,1.679)))
  b.box(.176,.051,2.248,4.589,.024,3.532,0x657b8d,.087,slate)
  lunch(b,-.811,2.131,0x973221)
  lunch(b,1.151,2.479,0x384441)
  for(const s of sides)b.box(-3.136+s*.441,1.452,-2.566,.104,5.637,.086,steel)
  b.box(-3.101,5.39,-2.561,2.952,1.221,2.968,steel,0,black)
  for(let i=0;i<10;i++)b.box(-3.104,5.441+i*.108,-1.047,2.714,.044,.041,ink)
}
