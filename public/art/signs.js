// Small pieces of typographic scenery. Painted locally at high resolution and
// combined on one texture so twenty house signs cost one draw call.
import * as T from '../vendor/three.module.min.js'
export function lettering(signs,uniforms){
  if(!signs.length||typeof document==='undefined')return null
  // A long shop name can fill 1,400 pixels of a 4K close view, while a
  // single gate mark might occupy only eighty. Pack shelves by aspect ratio
  // so the GPU samples the long sign at full resolution in both directions.
  const pad=10,limit=2176
  const cells=signs.map(s=>{
    const span=Math.max(s.w,s.h)
    const scale=Math.min(2048,Math.max(428,span*236,s.text.length*136))/span
    const width=2*pad+Math.max(128,Math.ceil(s.w*scale))
    const height=2*pad+Math.max(128,Math.ceil(s.h*scale))
    return {s,width,height}
  }).sort((a,b)=>b.height-a.height)
  let col=0,row=0,bottom=0,wide=0
  for(const cell of cells){
    if(col+cell.width>limit){col=0;row=bottom}
    cell.left=col;cell.top=row
    col+=cell.width
    wide=Math.max(wide,col)
    bottom=Math.max(bottom,row+cell.height)
  }
  const sheet=document.createElement('canvas')
  // Keep dense sets such as the 46 numbered seats under 12 MiB at base level.
  const factor=Math.min(1,Math.sqrt(2.9e6/(wide*bottom)),3584/bottom)
  sheet.width=Math.ceil(wide*factor);sheet.height=Math.ceil(bottom*factor)
  const ctx=sheet.getContext('2d'),positions=[],uv=[]
  ctx.scale(sheet.width/wide,sheet.height/bottom)
  for(const {s,width,height,left,top} of cells){
    const {x,y,z,w,h,text,bg,fg,yaw,vertical}=s
    ctx.fillStyle=bg;ctx.fillRect(left,top,width,height)
    ctx.fillStyle=fg;ctx.textBaseline='middle';ctx.textAlign='center'
    ctx.save()
    ctx.translate(left+width/2,top+height/2)
    ctx.font='800 144px "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif'
    const u=width-pad*2,v=height-pad*2
    if(vertical){
      ctx.scale(u*.78/144,v*.9/(144*text.length))
      Array.from(text).forEach((k,j)=>ctx.fillText(k,0,(j-(text.length-1)*.5)*144))
    }else{
      ctx.scale(u*.9/ctx.measureText(text).width,v*.74/144)
      ctx.fillText(text,0,3)
    }
    ctx.restore()
    for(const [a,c] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){
      positions.push(x+(a-.5)*w*Math.cos(yaw),y+(.5-c)*h,z+(a-.5)*w*Math.sin(yaw))
      uv.push((left+pad+a*u)/wide,1-(top+pad+c*v)/bottom)
    }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const tex=new T.CanvasTexture(sheet)
  tex.anisotropy=8
  const mat=new T.ShaderMaterial({
    uniforms:{...uniforms,labels:{value:tex}},side:T.DoubleSide,
    vertexShader:'varying vec2 vUV; varying vec3 pos; void main(){vUV=uv; pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform sampler2D labels;varying vec2 vUV; varying vec3 pos;uniform float uWipe;uniform float uCompare;uniform float uSide;uniform float reveal;
      void main(){
        if(reveal<1.&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>reveal)discard;
        float d=uCompare>0.?gl_FragCoord.x-gl_FragCoord.y*.15838444:
          length(pos.xz)+sin(pos.x*6.)*.12+cos(pos.z*11.)*.08;
        if(uSide!=0.&&(d-uWipe)*uSide<0.) discard;
        vec4 printColor=texture2D(labels,vUV);
        if(printColor.a<.43)discard;
        gl_FragColor=vec4(printColor.rgb,1.);
      }`
  })
  const obj=new T.Mesh(geometry,mat);obj.renderOrder=2
  return obj
}
