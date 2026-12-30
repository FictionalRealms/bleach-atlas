// Exploded section. The upper section is an interpretation of the small
// visible part of the compound. Its staircase opens the full chamber.
import {TAU,PI,sin,cos,point,tint,black,cream,vermilion} from './ink.js'
import {court} from './sections.js'
import {hall,roof,dots,tree} from './forms.js'
const dark=0x30282a,metal=0x463d3a,sand=0xd4c7b2,wood=0x694636
function courthouse(b){
  const R=b.rand,n=8,offset=PI/8
  b.cyl(0,-.379,0,7.148,.422,0xd4cab6,n,7.288,black,.71,offset)
  b.cyl(0,-.621,0,6.989,.267,dark,n,7.194,black,.52,offset)
  for(let j=0;j<8;j++){
    const a=j*PI/4
    b.local([0,.053,0],1,a,()=>{
      const w=j===4?1.63:5.722
      for(const s of j===4?[-1,1]:[0]){
        const x=s*2.006
        b.box(x,.004,-6.556,w,1.074,.224,cream,0,dark)
        b.box(x,.027,-6.561,w,.38,.278,0x847466,0,dark)
        roof(b,x,1.071,-6.56,w*1.053,.568,.286,0x302e32)
        for(let i=0;i<w/.6;i++){
          const u=x-w*.5+.192+i*.596
          b.box(u,.088,-6.675,.04,.911,.074,metal)
          b.box(u,.676,-6.694,.139,.19,.047,dark)
        }
      }
      if(j===4){
        for(const s of [-1,1]){
          b.box(s*1.247,.012,-6.39,.327,1.761,.472,black,0,metal)
          b.box(s*.848,.012,-6.423,.705,1.594,.221,wood,0,black)
          b.box(s*.831,.191,-6.538,.128,1.181,.061,0x3a2320)
          b.box(s*1.236,.012,-6.396,.391,.239,.571,0x716455,0,black)
        }
        b.box(0,1.654,-6.37,3.352,.294,.6,dark,0,black)
        roof(b,0,1.884,-6.347,4.205,1.275,.514,0x232024)
      }
      if(j!==4&&j!==5&&j!==3){
        hall(b,.06,0,-4.596,2.429,1.528,1.077,1,0x343136)
        tree(b,1.769,.051,-4.792,R(.911,2.21),j===6?0x9f2721:0x47463b)
      }
    })
  }
  for(let j=-2;j<=2;j++)for(let i=0;i<10;i++){
    b.box(j*.372,.068,2.871+i*.396,.354,.048,.373,tint(cream,R(.763,.984)),0,0x746a59)
  }
  b.cyl(0,.071,0,2.863,.273,sand,8,2.783,black,.634,offset)
  b.cyl(0,.352,0,2.487,1.417,cream,8,2.482,dark,.73,offset)
  for(let i=0;i<8;i++)b.local([0,0,0],1,i*PI/4,()=>{
    for(const s of [-1,1]){
      b.box(s*.672,.373,2.304,.134,1.496,.153,dark,0,black)
      b.box(s*.642,.371,2.313,.241,.213,.236,metal,0,dark)
    }
    b.box(0,.437,2.31,1.18,1.242,.053,wood,0,black)
    for(let j=-4;j<=4;j++)b.box(j*.111,.527,2.35,.064,1.032,.034,dark,0,black)
    b.box(0,1.481,2.36,1.861,.127,.172,metal,0,black)
    b.box(0,1.599,2.366,.243,.241,.116,0xa85c34,0,dark)
  })
  b.cyl(0,1.743,0,2.917,.214,black,8,2.967,dark,.735,offset)
  for(let j=0;j<5;j++){
    const r=3.106-.58*j,y=1.961+j*.27
    b.cyl(0,y,0,r,.272,0x343135,8,r-.601,black,.5,offset)
  }
  b.cyl(0,3.242,0,.267,.451,black,8,.038)
  for(let i=0;i<38;i++){
    const a=R(0,TAU),r=R(3.12,6.142)
    b.line(point(a,r,.083),point(a+.053,r+.11,.088),0x816e59)
  }
  for(const s of [-1,1]){
    const x=s*1.293
    b.box(x,.097,3.97,.136,2.916,.142,black,0,metal)
    b.box(x+s*.46,.638,3.966,.719,2.067,.144,vermilion,0,dark)
    b.box(x+s*.46,2.698,3.966,1.228,.098,.118,metal)
    b.sign('四十六',x+s*.46,1.673,4.045,.537,1.717,{fg:'#fff5ef',bg:'#c02a1a',vertical:true})
  }
}
export function judiciary(b){
  b.local([0,-4.616,.181],.832,0,()=>court(b))
  b.local([0,3.438,-.417],1,0,()=>courthouse(b))
  // Thin projection lines distinguish the drawing's lifting of the lid
  // from an actual upper storey supported on columns.
  for(let j=0;j<8;j++){
    const a=j*PI/4+PI/8
    for(let i=0;i<23;i++){
      const h=i*.321-4.323
      b.line(point(a,7.064,h),point(a,7.064,h+.166),0x7e6751)
    }
  }
  dots(b,0,-4.783,0,8.295,1.89,0x4b291d,117)
}
