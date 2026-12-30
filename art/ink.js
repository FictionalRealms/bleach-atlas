// A tiny flat-ink modeller. All solid faces and pen strokes in a sculpture are batched
// into two GPU buffers. Coordinates use an east/up/south frame with the ground at y=0.
import {lettering} from './signs.js'
import {bake,heightTexture,printGLSL} from './print.js'
import * as T from '../vendor/three.module.min.js'
export const TAU=Math.PI*2, sin=Math.sin, cos=Math.cos, PI=Math.PI
export const black=0x121214, cream=0xfaf9f2, vermilion=0xe03620
export const point=(a,r,y=0,x=0,z=0)=>[x+r*sin(a),y,z-r*cos(a)]
export const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
const rgb=c=>c<256?[c,c,c]:[c>>16,c>>8&255,c&255]
export function tint(c,f){
  const [r,g,b]=rgb(c)
  return (Math.min(255,Math.round(r*f))<<16)+(Math.min(255,Math.round(g*f))<<8)+Math.min(255,Math.round(b*f))
}
export function seedRandom(n){
  return (min=0,max=1)=>{
    n=(Math.imul(n,1664525)+1013904223)>>>0
    return min+(max-min)*(n/4294967296)
  }
}
const vert=`
  attribute vec3 ink;
  varying vec3 vInk;
  varying vec3 vP;
  void main(){
    vInk=ink;
    vP=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`
const frag=`
  varying vec3 vInk;
  varying vec3 vP;
  uniform float uDpr;
  uniform float uWipe;
  uniform float uCompare;
  uniform float uSide;
  uniform float reveal;
  ${printGLSL}
  void main(){
    #ifdef CUT
    if (reveal<1. && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>reveal) discard;
    if (uSide!=0.){
      float d=uCompare>0.?gl_FragCoord.x-gl_FragCoord.y*.15838444:
        length(vP.xz)+sin(vP.x*6.)*.12+cos(vP.z*11.)*.08;
      if ((d-uWipe)*uSide<0.) discard;
    }
    #endif
    vec3 c=vInk;
    #ifndef PEN
      c=shade(c,vP);
      float l=dot(c,vec3(.299,.587,.114));
      vec2 p=gl_FragCoord.xy/max(1.,uDpr*.84);
      float fleck=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));
      float hatch=fract((p.x+p.y*.61)*.36);
      float dotpat=step(.83,hatch)*.16;
      c-=vec3(dotpat*smoothstep(.13,.32,l)*(1.-smoothstep(.62,.92,l)));
      c+=vec3((fleck-.5)*.026);
    #endif
    gl_FragColor=vec4(c,1.);
  }`
class Batch{
  constructor(n=4000){
    this.p=new Float32Array(n*3);this.c=new Uint8Array(n*3);this.i=0
  }
  put(p,c){
    const i=this.i
    if(i===this.p.length){
      const pp=new Float32Array(i*2),cc=new Uint8Array(i*2)
      pp.set(this.p);cc.set(this.c)
      this.p=pp;this.c=cc
    }
    this.p[i]=p[0];this.p[i+1]=p[1];this.p[i+2]=p[2]
    if(c<256){this.c[i]=this.c[i+1]=this.c[i+2]=c}
    else {this.c[i]=c>>16;this.c[i+1]=c>>8;this.c[i+2]=c}
    this.i+=3
  }
  pack(){
    return {p:this.p.slice(0,this.i),c:this.c.slice(0,this.i)}
  }
}
export class Ink {
  constructor(seed=123,detail=true){
    this.rand=seedRandom(seed)
    this.detail=detail
    this.signs=[]
    this.faces=new Batch()
    this.pen=new Batch()
  }
  // Build a group in local coordinates without adding another draw call.
  // Lighting and height fields are still baked once for the finished model.
  local([x,y,z],scale,yaw,draw){
    const indices=[this.faces.i,this.pen.i],n=this.signs.length
    const a=cos(yaw)*scale,d=sin(yaw)*scale
    draw()
    for(const [k,batch] of [this.faces,this.pen].entries()){
      const p=batch.p
      for(let i=indices[k];i<batch.i;i+=3){
        const u=p[i],v=p[i+2]
        p[i]=x+u*a-v*d
        p[i+1]=y+p[i+1]*scale
        p[i+2]=z+u*d+v*a
      }
    }
    for(let i=n;i<this.signs.length;i++){
      const s=this.signs[i],u=s.x,v=s.z
      s.x=x+u*a-v*d;s.z=z+u*d+v*a;s.y=y+s.y*scale
      s.yaw+=yaw;s.w*=scale;s.h*=scale
    }
  }
  sign(text,x,y,z,w,h,{bg='#faf8f0',fg='#151514',yaw=0,vertical=false}={}){
    if(this.detail)this.signs.push({text,x,y,z,w,h,bg,fg,yaw,vertical})
  }
  pick(items){return items[Math.floor(this.rand()*items.length)]}
  line(a,b,c=black){this.pen.put(a,c);this.pen.put(b,c)}
  path(points,c=black,close=false){
    for(let i=1;i<points.length;i++)this.line(points[i-1],points[i],c)
    if(close)this.line(points.at(-1),points[0],c)
  }
  tri(a,b,c,col,stroke=false){
    const g=this.faces;g.put(a,col);g.put(b,col);g.put(c,col)
    if(stroke)this.path([a,b,c],stroke,true)
  }
  quad(a,b,c,d,col,stroke=false){
    this.tri(a,b,c,col);this.tri(a,c,d,col)
    if(stroke)this.path([a,b,c,d],stroke,true)
  }
  // A rotated footprint with four vertical sides. Y is its bottom.
  box(x,y,z,w,h,d,c=cream,rot=0,edge=false,shadow=.52){
    const a=cos(rot)*w/2,b=sin(rot)*w/2,e=sin(rot)*d/2,f=cos(rot)*d/2
    const pts=[[x-a+e,y,z-b-f],[x+a+e,y,z+b-f],[x+a-e,y,z+b+f],[x-a-e,y,z-b+f]]
    const up=pts.map(([x,y,z])=>[x,y+h,z])
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      const l=cos((i-2)*PI*.5+rot-.92)
      const k=shadow+(1-shadow)*Math.min(1,Math.max(0,l*1.5+.22))
      this.quad(pts[i],pts[j],up[j],up[i],tint(c,k*.97))
      if(edge)this.line(pts[i],up[i],edge)
    }
    this.quad(...up,c,edge)
    this.quad(...pts,tint(c,shadow*.72))
  }
  cyl(x,y,z,r,h,c=cream,n=20,r2=r,edge=false,shade=.49,offset=0){
    let a,b,first,up0
    const center=[x,y+h,z],bottom=[x,y,z]
    for(let i=0;i<=n;i++){
      const angle=offset+i*TAU/n
      const d=i===n?first:point(angle,r,y,x,z),e=i===n?up0:point(angle,r2,y+h,x,z)
      if(!i){first=d;up0=e}
      else {
        const l=cos(angle-PI/n+2.05)
        const f=shade+(1-shade)*Math.min(1,Math.max(0,l*1.5+.1))
        if(r2){
          this.tri(b,e,center,c)
          if(edge)this.line(b,e,edge)
        }
        if(r)this.tri(a,d,bottom,tint(c,shade*.7))
        if(h || r!==r2)this.quad(a,b,e,d,tint(c,f))
        if(edge&&n<=12)this.line(d,e,edge)
      }
      a=d;b=e
    }
  }
  // Round seals, dials and targets in the local vertical plane.
  disc(x,y,z,r,c=cream,n=36,edge=false){
    const center=[x,y,z]
    const at=t=>[x+r*sin(t),y+r*cos(t),z]
    for(let i=0;i<n;i++){
      const a=at(i*TAU/n),q=at((i+1)*TAU/n)
      this.tri(center,a,q,c)
      if(edge)this.line(a,q,edge)
    }
  }
  ring(x,y,z,r,c=black,n=64,from=0,to=TAU){
    let p
    for(let i=0;i<=n;i++){
      const q=point(from+i*(to-from)/n,r,y,x,z)
      if(p)this.line(p,q,c)
      p=q
    }
  }
  band(x,y,z,r,w,c=black,n=80,from=0,to=TAU){
    let a,b
    for(let i=0;i<=n;i++){
      const t=from+i*(to-from)/n
      const p=point(t,r,y,x,z),q=point(t,r-w,y,x,z)
      if(a)this.quad(a,b,q,p,c)
      a=p;b=q
    }
  }
  // Tapered brush along an arbitrary 3D segment.
  rod(a,b,r,c=black,r2=r,n=5){
    const ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],l=Math.hypot(ax,ay,az)
    if(!l)return
    const d=Math.hypot(ax,az)||1
    const u=ax===0&&az===0?[1,0,0]:[az/d,0,-ax/d]
    const v=[ay*u[2]/l,(az*u[0]-ax*u[2])/l,-ay*u[0]/l]
    let p,q
    for(let i=0;i<=n;i++){
      const t=i*TAU/n
      const vec=u.map((k,j)=>k*cos(t)+v[j]*sin(t))
      const p1=a.map((k,j)=>k+r*vec[j]),q1=b.map((k,j)=>k+r2*vec[j])
      if(p)this.quad(p,q,q1,p1,tint(c,i<=n*.55?1:.65))
      p=p1;q=q1
    }
  }
  prepare(){
    const faces=this.faces.pack(),pen=this.pen.pack()
    const heights=this.shadowless?{depths:new Float32Array([-20,-20]),n:1}:bake(faces.p,this.detail)
    return {faces,pen,heights,signs:this.signs,detail:this.detail}
  }
  finish(){return assemble(this.prepare())}
}
// The worker sends typed arrays here without copying them. Only the main
// thread owns WebGL resources or consults the available system fonts.
export function assemble(data){
    const obj=new T.Group()
    const texture=heightTexture(data.heights)
    const uniforms={heights:{value:texture},softness:{value:data.detail?1:1.7},uDpr:{value:globalThis.devicePixelRatio||1},uWipe:{value:0},uCompare:{value:0},uSide:{value:0},reveal:{value:1}}
    for(const pen of [false,true]){
      const batch=pen?data.pen:data.faces
      if(!batch.p.length)continue
      // The normal fragment shader has no discard. This lets the hardware
      // eliminate hidden fragments early, especially at street level in 4K.
      const make=extra=>new T.ShaderMaterial({uniforms,vertexShader:vert,fragmentShader:frag,side:T.DoubleSide,
        defines:pen?{PEN:1,...extra}:extra,polygonOffset:!pen,polygonOffsetFactor:1,polygonOffsetUnits:1})
      const mat=make({})
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.BufferAttribute(batch.p,3))
      g.setAttribute('ink',new T.BufferAttribute(batch.c,3,true))
      g.boundingSphere=new T.Sphere(new T.Vector3(),96)
      const mesh=pen?new T.LineSegments(g,mat):new T.Mesh(g,mat)
      mesh.userData.print=mat
      mesh.userData.cut=make({CUT:1})
      mesh.renderOrder=pen?1:0
      obj.add(mesh)
    }
    const art=lettering(data.signs,uniforms)
    if(art)obj.add(art)
    obj.userData.uniforms=uniforms
    return obj
}
