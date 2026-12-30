import * as T from '../vendor/three.module.min.js'
// Bake a pair of orthographic height fields once. R looks along the key light.
// G looks straight down for contact shading. The light stays attached to the
// model as a reader rotates it, so the engraved shadow composition is stable.
export function bake(positions,detail){
  const n=detail?1024:512
  const depths=new Float32Array(n*n*2).fill(-20),scale=n/32
  for(let k=0;k<2;k++){
    const dx=k?0:.76,dz=k?0:-.42
    for(let j=0;j<positions.length;j+=9){
      const h=positions[j+1],b=positions[j+4],c=positions[j+7]
      const x=(positions[j]+h*dx+16)*scale,z=(positions[j+2]+h*dz+16)*scale
      const x1=(positions[j+3]+b*dx+16)*scale,z1=(positions[j+5]+b*dz+16)*scale
      const x2=(positions[j+6]+c*dx+16)*scale,z2=(positions[j+8]+c*dz+16)*scale
      const u=x1-x,v=z1-z,s=x2-x,t=z2-z
      const det=u*t-v*s
      if(Math.abs(det)<.001)continue
      const a=Math.max(0,Math.ceil(Math.min(x,x1,x2)-.5)),A=Math.min(n-1,Math.floor(Math.max(x,x1,x2)-.5))
      const d=Math.max(0,Math.ceil(Math.min(z,z1,z2)-.5)),D=Math.min(n-1,Math.floor(Math.max(z,z1,z2)-.5))
      for(let row=d;row<=D;row++){
        const l=row+.5-z
        let e=((a+.5-x)*t-l*s)/det,f=(l*u-(a+.5-x)*v)/det
        for(let col=a;col<=A;col++,e+=t/det,f-=v/det){
          if(e<0||f<0||e+f>1)continue
          const ind=2*(row*n+col)+k
          const y=h+(b-h)*e+(c-h)*f
          if(y>depths[ind])depths[ind]=y
        }
      }
    }
  }
  return {depths,n}
}
export function heightTexture({depths,n}){
  const result=new T.DataTexture(depths,n,n,T.RGFormat,T.FloatType)
  result.needsUpdate=true
  return result
}
export const printGLSL=`
  uniform highp sampler2D heights;
  uniform float softness;
  float contact(vec2 q,float h){
    return smoothstep(.038,.42,texture2D(heights,q).g-h);
  }
  float light(vec2 q,float h){
    return smoothstep(.045*softness,.12*softness,texture2D(heights,q).r-h);
  }
  vec3 shade(vec3 c,vec3 p){
    vec2 uv=p.xz/32.+.5;
    vec2 key=uv+vec2(.76,-.42)*p.y/32.;
    vec2 s=vec2(.0038,0.);
    float ao=.25*(contact(uv+s,p.y)+contact(uv-s,p.y)+contact(uv+s.yx,p.y)+contact(uv-s.yx,p.y));
    vec2 d=vec2(.00036*softness,0.);
    float sun=light(key,p.y)*.44+(light(key-d,p.y)+light(key+d.yx,p.y)+light(key+d,p.y)+light(key-d.yx,p.y))*.14;
    float k=1.-smoothstep(.02,.34,length(c));
    float dark=min(.58,.285*sun+ao*.185)*(1.-k*.65)*(1.-.58*max(0.,c.r-c.g));
    return c*(1.-dark*vec3(1.06,1.,.94));
  }
`
