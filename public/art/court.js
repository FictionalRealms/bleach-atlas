// Seireitei at pedestrian scale. Reuse roof, screen and timber construction
// across the city while changing the street furniture and occupants' work.
import {TAU,PI,cos,sin,tint,mix,point,black,cream,vermilion} from './ink.js'
import {earth,hall,gate,tree,dots,roof,mountain,pagoda} from './forms.js'
import {townhouse,screen,tileRoof,fence,rail,desk,terrace,stairs,archives,pool,pavilion} from './compounds.js'
const wood=0x56382a,slate=0x323237,dark=0x242128,stone=0xa59983,pale=0xf6ebd7,brass=0xc89a53
function local(b,cb){
  b.local([0,0,0],2.38,0,()=>{terrace(b);cb()})
}
function lantern(b,x,y,z,color){
  b.cyl(x,y,z,.136,.292,color,14,.137,black)
  for(const h of [-.034,.293])b.cyl(x,y+h,z,.117,.051,black,9)
  for(let i=0;i<6;i++)b.ring(x,y+.032+i*.046,z,.139,0x674233,16)
}
const signs={
  'gin-tonbo':['銀蜻蛉',0x2b494a,'#214344'],
  mail:['煉獄商会',0x723129,'#833424'],
  tiger:['明日虎薬局',0xa27226,'#855721'],
  health:['死神健康ランド',0x4d6073,'#395c71']
}
function frontage(b,key){
  const [name,c,fg]=signs[key],R=b.rand,spa=key==='health'
  const optician=key==='gin-tonbo',box=key==='mail'
  local(b,()=>{
    townhouse(b,0,.011,-.889,4.641,1.839,1.556,1,0x312d2e,wood,true)
    stairs(b,0,.439,1.211,4,.077,.159)
    for(let j=-1;j<=1;j++){
      if(j===0)continue
      screen(b,1.469*j,.35,-.053,1.113,1.361,6,pale)
      lantern(b,j*2.079,1.033,.143,c)
    }
    for(let i=-2;i<=2;i++)b.box(i*.343,1.251,.17,.336,.467,.04,c,0,black)
    b.box(0,1.625,.402,2.512,.53,.072,black,0,brass)
    b.sign(name,0,1.887,.454,2.29,.404,{bg:fg,fg:'#fff5ce'})
    for(const s of [-1,1]){
      b.box(s*2.906,.019,-.995,.949,.52,1.873,stone,0,black)
      tree(b,s*2.891,.512,-1.351,1.743,key==='tiger'?0xb66c25:0x344433)
    }
    if(!spa){
      b.box(0,.339,-1.626,2.479,1.267,.191,dark,0,brass)
      for(let j=0;j<4;j++){
        b.box(0,.372+j*.268,-1.481,2.507,.043,.29,wood,0,black)
        for(let i=0;i<9;i++){
          const x=(i-4)*.251,y=.411+j*.267
          if(box){
            b.box(x,y,-1.466,.201,.223,.172,0xac7750,0,dark)
            b.box(x,y+.041,-1.377,.13,.089,.015,pale)
          }else if(optician){
            b.box(x,y,-1.388,.202,.116,.128,0x203733,0,brass)
            b.box(x,y+.116,-1.388,.215,.06,.137,0xb99b62)
          }else{
            b.cyl(x,y,-1.369,.067,.158,i%2===0?pale:0x782c1a,7,.062,black)
            b.cyl(x,y+.154,-1.369,.046,.054,brass,8)
          }
        }
      }
      desk(b,0,-.767,1.146)
    }else{
      b.box(0,.389,-1.368,1.276,1.127,.167,dark,0,black)
      b.box(.247,.413,-1.242,.535,1.06,.096,0x915235)
      b.box(-.277,.413,-1.242,.498,1.06,.096,0x414d63)
      b.sign('ゆ',-.277,1.089,-1.186,.326,.411,{bg:'#414d63',fg:'#f3e5cf'})
    }
    if(spa){
      pool(b,1.706,1.593,.827,false,true)
      pool(b,-1.644,1.604,.72,false,true)
      b.box(.08,.027,1.622,.682,.095,2.16,wood,0,black)
      for(let j=0;j<12;j++)b.box(.08,.121,.698+j*.151,.773,.062,.14,0xb69365,0,black)
      b.cyl(-2.786,.048,.632,.41,2.74,0x363134,12,.323,black)
      for(let i=0;i<10;i++)b.cyl(-2.786,1.341+i*.114,.632,.417,.024,stone,12)
      for(const s of [-1,1])fence(b,s*3.171,1.07,2.918,PI*.5,.722,0xbd9560)
      return
    }
    if(optician){
      // Spectacles above the lintel and individual lenses on a display mat.
      for(const s of [-1,1]){
        const center=.31*s
        for(let i=0;i<32;i++){
          const p=i=>[center+.264*cos(TAU*i/32),2.434+.229*sin(TAU*i/32),.308]
          b.rod(p(i),p(i+1),.039,black,.039,6)
          b.line(p(i),p(i+1),brass)
        }
      }
      b.box(0,2.483,.308,.208,.039,.068,black)
    }
    for(const s of [-1,1]){
      const x=s*1.714
      if(box){
        for(let j=0;j<11;j++){
          const h=Math.floor(j/4)*.328,z=j%2*.479+1.088,u=x+(Math.floor(j/2)%2-.5)*.693
          b.box(u,.043+h,z,.669,.315,.461,b.pick([0xb49059,0xdfbc86,0xb38f69]),0,black)
          b.box(u,.043+h,z,.053,.323,.475,wood)
          b.box(u,.047+h,z,.68,.327,.046,0xeccda9)
          b.box(u+.164,h+.18,z+.238,.174,.137,.017,pale)
          b.box(u+.159,h+.247,z+.249,.134,.019,.014,black)
        }
      }else{
        b.box(x,.021,1.222,1.644,.592,.824,wood,0,black)
        b.box(x,.609,1.222,1.757,.054,.927,c,0,black)
        for(let k=0;k<8;k++){
          const u=x+(k%4-1.5)*.404,z=1.039+.351*Math.floor(k/4)
          if(optician){
            for(const a of [-1,1]){
              b.cyl(u+a*.091,.688,z,.081,.033,k%2?0xd5c88e:0x7fa8a5,12,.081,black)
              b.ring(u+a*.091,.727,z,.082,black,18)
              b.rod([u+a*.163,.71,z],[u+a*.143,.71,z-.162],.012,black)
            }
            b.line([u-.035,.713,z],[u+.035,.713,z],black)
          }else{
            b.cyl(u,.68,z,.126,R(.274,.317),k%3?pale:0x564139,11,.128,black)
            b.cyl(u,.954,z,.129,.083,0x682c1b,9,.13,black)
            b.box(u,.743,z+.123,.121,.169,.017,k%3?vermilion:brass)
          }
        }
      }
    }
    if(box){
      b.box(-2.897,.01,1.072,.197,.721,.185,wood)
      b.box(-2.897,.711,1.072,.541,.66,.553,0xab2a17,0,black)
      b.box(-2.897,1.146,1.364,.395,.063,.03,black)
      b.sign('〒',-2.897,.918,1.361,.257,.225,{bg:'#b62417',fg:'#faf1df'})
    }
    for(let i=0;i<5;i++)b.box(0,.032,.811+i*.386,.787,.041,.319,0xcbbaa3,.112*sin(i),black)
  })
}
function estate(b,key){
  const heir=key==='kasumioji',sir=heir?0x85251b:0x463244
  local(b,()=>{
    for(const s of [-1,1]){
      fence(b,s*3.321,0,5.083,PI/2,.708)
      fence(b,s*2.187,2.454,2.174,0,.483)
      tree(b,s*2.45,.018,-1.191,2.331,heir?0xa14537:0x3d3b25)
      b.local([s*2.32,0,.066],.638,s*PI/2,()=>townhouse(b,0,0,0,2.394,1.496,1.214,1,dark))
    }
    townhouse(b,0,.043,-1.467,3.256,1.427,1.26,heir?2:1,dark,sir)
    stairs(b,0,-.267,1.313)
    pool(b,heir?1.583:-1.553,1.329,.726,true)
    gate(b,0,.024,2.357,1.853,0,heir?vermilion:dark)
    for(let i=-2;i<=2;i++)b.box(0,.039,1.115+i*.421,.762,.057,.392,0xaaa18b,.15*sin(i),black)
    if(heir){
      for(let i=0;i<72;i++){
        const p=point(b.rand(0,TAU),b.rand(.8,3.541),b.rand(.14,2.034))
        b.tri(p,[p[0]+.068,p[1]+.029,p[2]],[p[0]+.015,p[1]-.037,p[2]+.024],0xd48174)
      }
      b.local([-1.314,.021,1.406],.67,-.297,()=>{
        b.box(0,0,0,.644,.163,.597,wood,0,black)
        b.box(0,.173,0,.689,.262,.511,0x783224,0,brass)
        b.box(0,.461,0,.844,.146,.515,0xce9a40,0,black)
      })
    }else{
      for(let i=0;i<5;i++){
        const z=.893+i*.219
        b.box(1.614,.114,z,.97,.422,.213,0x302737,0,brass)
        b.box(1.614,.118,z,.078,.449,.238,brass)
      }
      for(const s of [-1,1])b.cyl(2.72*s,.164,-1.767,.369,2.352,dark,8,.233,black)
    }
  })
}

function home(b,key){
  const dojo=key==='dojo',street=key==='officers',R=b.rand
  local(b,()=>{
    for(const s of [-1,1]){
      fence(b,3.293*s,0,5.188,PI/2,street?.72:.473)
      if(!dojo){
        tree(b,s*2.817,.006,.283,R(1.173,2.188),s>0?0x783826:0x4a5847)
        if(street)b.local([2.542*s,.096,1.397],.698,PI*s/2,()=>townhouse(b,0,0,0,2.731,1.431,1.318,1,0x373436))
      }
    }
    if(street){
      for(const s of [-1,1])townhouse(b,1.654*s,.023,-1.444,2.493,1.499,1.22,2,dark)
      for(let j=0;j<11;j++)b.box(0,.053,j*.327-.825,1.086,.042,.305,0xcdbda1,0,0x51473a)
      for(const s of [-1,1])for(let j=0;j<3;j++)lantern(b,1.258*s,1.19,j*.899+.692,0xe37439)
      for(const s of [-1,1])for(let j=0;j<3;j++)b.box(1.258*s,.026,j*.899+.692,.052,1.631,.051,wood)
    }else if(dojo){
      townhouse(b,0,.053,-.839,4.871,2.217,1.674,1,dark,wood,true)
      for(const s of [-1,1])for(let i=0;i<3;i++){
        const x=(1.297+i*.539)*s
        b.cyl(x,.084,1.432,.115,1.023,wood,7,.091,black)
        for(let j=0;j<8;j++)b.cyl(x,.545+j*.066,1.432,.137,.062,0xc29958,8,.137,wood)
      }
      for(let j=0;j<9;j++){
        const x=-.72+j*.186
        b.rod([x,.392,-1.558],[x+.259,1.597,-1.665],.024,wood,.037)
      }
      for(const s of [-1,1]){
        b.box(0,.813,-1.45,2.042,.093,.062,dark,0,black)
        b.box(s*1.849,.411,-1.416,.593,.441,.416,slate,0,black)
      }
      b.box(0,1.636,.881,1.344,.371,.114,black,0,brass)
      b.sign('道場',0,1.832,.953,1.111,.246,{fg:'#f9e9cb',bg:'#1e1a1a'})
      b.rod([-.632,.131,1.763],[.451,.121,.678],.036,dark,.026)
      b.rod([.371,.091,1.916],[-.33,.176,1.162],.037,wood,.035)
    }else{
      townhouse(b,0,0,-1.091,3.712,1.831,1.391,1,dark,wood,true)
      for(const s of [-1,1])screen(b,1.286*s,.362,-.309,.826,1.203,4,pale)
      desk(b,0,-.903,1.119)
      stairs(b,0,.203,1.194)
      for(const x of [-1.432,1.398])b.box(x,.02,1.608,.057,1.426,.068,dark)
      b.rod([-1.498,1.409,1.608],[1.463,1.409,1.608],.022,wood)
      for(let i=0;i<5;i++){
        const c=i===3?0xc83c23:i%2?0x2b2730:pale,h=i===3?.421:.712
        b.box(-1.112+i*.518,1.419-h,1.613,.38,h,.033,c,0,0x61514b)
      }
      for(const j of [-1,1])b.cyl(-1.116+j*.111,.041,.569,.114,.136,0x865532,6)
      b.rod([1.613,.037,.547],[2.102,.037,.933],.042,wood)
    }
  })
}

function memorial(b){
  const R=b.rand
  earth(b,{r:8.254,rough:.063,depth:2.19,top:0xb1ab9a,rock:0x232027})
  for(let i=-11;i<=11;i++){
    const [x,,z]=point(i*.19,6.635)
    tree(b,x,.074,z,R(1.8,4.228),R()<.216?0x8b2b18:0x3a4339)
  }
  for(let j=0;j<4;j++)b.box(0,.351*j,-.684,4.732-j*.561,.362,4.09-.496*j,stone,0,black)
  b.box(0,1.42,-.766,1.543,3.934,1.08,0xb6aea1,0,black)
  b.box(0,1.48,-.187,1.089,3.607,.063,0x776f65,0,black)
  b.sign('浮竹十四郎',0,3.219,-.14,.687,3.149,{bg:'#aca497',fg:'#241e1e',vertical:true})
  for(const s of [-1,1]){
    b.cyl(s*.934,1.108,.51,.242,.526,slate,9,.18,black)
    for(let j=0;j<8;j++){
      const p=point(j*TAU/8,.327,1.982+R(.031,.666),s*.935,.511)
      b.rod([s*.934,1.421,.513],p,.027,0x425030)
      b.cyl(...p,.159,.181,j%3?cream:0xc96d59,6,.105)
    }
  }
  for(let j=0;j<7;j++)b.box(0,.029,2.095+.795*j,1.889,.087,.692,0xbfb6a8,.184*sin(j),black)
  for(let j=0;j<162;j++){
    const a=R(0,TAU),r=R(.959,4.622),y=R(1.526,7.456),p=point(a,r,y)
    b.cyl(...p,R(.037,.149),R(.067,.311),black,4,.024)
  }
  for(let j=0;j<9;j++){
    const [x,,z]=point(R(-2.148,2.164),R(3.714,5.734))
    b.box(x,.034,z,.96,.243,.98,stone,0,black)
    b.box(x,.24,z,.478,R(.926,2.31),.46,0xc2b8aa,0,black)
  }
}

function towerGrove(b){
  const R=b.rand
  earth(b,{r:9.283,rough:.033,depth:2.163,top:0xd1ccbd,rock:dark})
  for(let i=-7;i<=7;i++){
    const a=i*.347,[x,,z]=point(a,7.896)
    b.local([x,0,z],1,a,()=>tower(b,R(4.212,7.46)))
  }
  for(let j=-3;j<=3;j++){
    const a=j*.726,[x,,z]=point(a,4.354)
    b.local([x,0,z],1,a,()=>tower(b,R(4.446,6.154)))
  }
  tower(b,5.566)
  function tower(b,h){
    b.cyl(0,.021,0,.861,h,cream,18,.69,black,.74)
    b.cyl(0,h-.163,0,.942,.236,slate,18,.863,black)
    b.cyl(0,h+.091,0,.936,.55,dark,18,.276,black)
    for(let i=0;i<8;i++){
      const a=i*PI/4
      b.box(...point(a,.781,h*.432),.146,h*.267,.099,dark,a)
      b.rod(point(a,.987,.541),point(a,.995,1.144),.027,wood)
      for(let j=0;j<2;j++)b.rod(point(a,1.218,.931+.143*j),point(a+PI/4,1.218,.931+.143*j),.041,wood)
    }
    b.cyl(0,.479,0,1.25,.158,wood,18,1.251,black)
    b.box(0,.587,.837,.556,1.331,.094,wood,0,black)
    for(let i=0;i<5;i++)b.box(0,.027+i*.124,1.592-i*.124,.81,.132,.184,stone,0,black)
  }
  for(const s of [-1,1]){
    for(let i=0;i<9;i++)b.box(s*2.152,.047,1.858+.721*i,1.013,.05,.655,pale,0,stone)
    tree(b,s*4.371,.043,5.462,2.017,0x613329)
  }
}

function library(b){
  b.box(0,-.317,0,14.677,.326,12.181,wood,0,black)
  for(let j=0;j<26;j++)b.box(0,.019,j*.46-5.789,14.551,.032,.436,0x835338,0,wood)
  for(let j=-6;j<=6;j++){
    const a=.311*j,h=j%2?2:3
    b.local(point(a,6.957),1,a,()=>{
      for(let i=0;i<h;i++)b.local([0,i*1.84-.45,0],1.748,0,()=>archives(b,0,0,1.179))
      b.box(.98,.11,.187,.139,1.981*h,.421,0x342428,0,black)
      b.box(0,h*1.81+.263,0,2.251,.178,.999,dark,0,brass)
      if(j%2===0)lantern(b,0,h*1.826-.236,.581,0xf6ac43)
    })
  }
  for(const x of [-3.334,3.277]){
    b.local([x,-.683,2.148],2.237,0,()=>desk(b,0,0,1.748))
    for(let i=0;i<22;i++)b.box(x+1.325,1.057+i*.046,2.034,.913,.043,.753,i%4?pale:wood,i*.284)
  }
  b.box(0,.053,-1.441,3.345,.378,3.327,dark,0,black)
  b.box(0,.427,-1.441,3.555,.15,3.441,0x8d7161,0,black)
  b.box(0,.56,-1.516,2.426,1.037,1.548,wood,0,black)
  b.box(0,1.616,-1.51,3.171,.126,2.274,0x422924,0,brass)
  b.box(0,1.753,-1.482,1.691,.078,1.621,cream,0,black)
  for(const s of [-1,1])b.rod([s*.894,1.889,-2.402],[s*.894,1.889,-.56],.131,pale,.131,12)
  for(let j=0;j<9;j++)for(let i=0;i<11;i++)b.box(-.612+j*.147,1.841,-2.107+.113*i,.057,.011,.041,black)
  for(let j=0;j<13;j++)b.box(0,.061,.588+j*.42,1.717,.041,.372,0x73312b)
  for(let i=0;i<4;i++){
    const a=(i%2?1:-1)*.628,d=i<2?4.877:7.29
    const p=point(a,d,.127)
    b.cyl(...p,.261,7.561,wood,12,.226,black)
    for(const y of [.073,.402,6.98,7.493])b.cyl(p[0],y,p[2],.342,.144,brass,12)
  }
  dots(b,0,-.39,0,8.385,1.32,wood,207)
}
export const neighborhoods={
  grove:towerGrove,archive:library,officers:home,abarai:home,dojo:home,shihoin:estate,kasumioji:estate,
  grave:memorial,'gin-tonbo':frontage,mail:frontage,tiger:frontage,health:frontage
}
