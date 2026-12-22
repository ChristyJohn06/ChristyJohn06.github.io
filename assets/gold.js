(()=>{
const c=document.getElementById('gold'),button=document.getElementById('motion')
const tau=Math.PI*2, sin=Math.sin, cos=Math.cos
const norm=a=>{const d=Math.hypot(...a);return a.map(x=>x/d)}
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d]
const path=t=>[(2+cos(3*t))*cos(2*t),(2+cos(3*t))*sin(2*t),1.04*sin(3*t)]
const vertices=[],idx=[]
for(let i=0;i<=384;i++){
 const t=tau*i/384,p=path(t),tangent=norm(path(t+.001).map((v,j)=>v-p[j]))
 const u=norm(cross(tangent,[0,0,1])),v=cross(tangent,u)
 for(let j=0;j<=48;j++){
  const a=tau*j/48,n=u.map((x,k)=>x*cos(a)+v[k]*sin(a))
  vertices.push(...p.map((x,k)=>x+.58*n[k]),...n,t,a)
  if(i&&j){const b=i*49+j;idx.push(b-50,b-49,b,b-50,b,b-1)}
 }
}
let x=.27,y=-.16,z=.48,drag=null,running=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,req=0,last=0
const gl=c.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false})
let draw
if(gl){
 const program=gl.createProgram()
 function shader(type,src){let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(program,sh)}
 shader(gl.VERTEX_SHADER,`attribute vec3 position,normal;attribute vec2 uv;uniform vec3 rot;varying vec3 N;varying vec2 coord;
 void main(){
 vec3 a=cos(rot),b=sin(rot);
 mat3 m=mat3(a.z,b.z,0.,-b.z,a.z,0.,0.,0.,1.)*mat3(a.y,0.,b.y,0.,1.,0.,-b.y,0.,a.y)*mat3(1.,0.,0.,0.,a.x,b.x,0.,-b.x,a.x);
 vec3 p=m*position;
 N=m*normal;coord=uv;
 gl_Position=vec4(p.x/4.05,p.y/3.65,-p.z/5.,1.-p.z*.035);
 }`)
 shader(gl.FRAGMENT_SHADER,`precision highp float;
 varying vec3 N; varying vec2 coord;
 void main(){
 vec3 n=normalize(N);vec3 r=reflect(vec3(0.,0.,-1.),n);
 float h=r.y*.67+r.x*.28+r.z*.22;
 float band=0.55+0.42*sin(h*6.+.5)+.09*cos(h*12.);
 float f=clamp(.1+band*.6+n.y*.18+.11*n.z,.0,1.);
 vec3 col=mix(vec3(.22,.105,.025),vec3(1.,.765,.32),f);
 col+=vec3(.21,.22,.19)*smoothstep(.3,.9,f);
 col+=vec3(.6,.53,.53)*pow(max(0.,1.-abs(h-.49)),12.);
 col+=vec3(.55,.48,.31)*pow(max(0.,1.-abs(h+.72)),20.);
 col+=vec3(.31,.23,.1)*pow(1.-abs(n.z),2.);
 col*=.97+.03*cos(coord.y*32.+coord.x*6.);
 gl_FragColor=vec4(col,1.);
 }`)
 gl.linkProgram(program);gl.useProgram(program)
 function buffer(type,data){gl.bindBuffer(type,gl.createBuffer());gl.bufferData(type,data,gl.STATIC_DRAW)}
 buffer(gl.ARRAY_BUFFER,new Float32Array(vertices));buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx))
 for(const [name,count,offset] of [['position',3,0],['normal',3,12],['uv',2,24]]){
 const i=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,count,gl.FLOAT,false,32,offset)}
 gl.enable(gl.DEPTH_TEST);const loc=gl.getUniformLocation(program,'rot')
 draw=()=>{gl.viewport(0,0,c.width,c.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform3f(loc,x,y,z);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0)}
}else{
 const ctx=c.getContext('2d')
 draw=()=>{
 const w=c.width,h=c.height,f=w/8;ctx.clearRect(0,0,w,h)
 let pts=Array.from({length:520},(_,i)=>{let [a,b,d]=path(i*tau/520);[b,d]=[b*cos(x)-d*sin(x),b*sin(x)+d*cos(x)];[a,d]=[a*cos(y)-d*sin(y),a*sin(y)+d*cos(y)];return [w/2+f*(a*cos(z)-b*sin(z)),h/2-f*(b*cos(z)+a*sin(z)),d]})
 for(let [a,b] of pts.sort((a,b)=>a[2]-b[2])){let rad=.58*f,g=ctx.createLinearGradient(a-rad*.68,b-rad*.72,a+rad*.68,b+rad*.72)
 ;['#80501d','#ffe7a0','#c58d35','#603709','#e2b45c'].forEach((v,i)=>g.addColorStop(i/4,v))
 ctx.beginPath();ctx.arc(a,b,rad,0,tau);ctx.fillStyle=g;ctx.fill()}
 }
}
function frame(t){req=0;if(!visible||document.hidden||!running||drag)return
 if(t-last>32){const dt=Math.min(t-last,60);last=t;z+=dt*.00016;x+=dt*.000047;y+=dt*.000057;draw()}start()}
function start(){if(!req&&visible&&running&&!drag&&!document.hidden)req=requestAnimationFrame(frame)}
new ResizeObserver(()=>{const w=Math.max(1,Math.round(c.clientWidth*Math.min(2,devicePixelRatio)));c.width=w;c.height=Math.round(w*.9);draw()}).observe(c)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()}).observe(c)
document.addEventListener('visibilitychange',start)
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}
c.onpointermove=e=>{if(!drag)return;y-=(e.clientX-drag[0])*.011;x-=(e.clientY-drag[1])*.011;drag=[e.clientX,e.clientY];draw()}
c.onlostpointercapture=()=>{drag=null;start()}
c.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();x+=e.key==='ArrowUp'?.15:e.key==='ArrowDown'?-.15:0;y+=e.key==='ArrowLeft'?.15:e.key==='ArrowRight'?-.15:0;draw()}
function label(){button.textContent=running?'Pause motion':'Play motion'}
button.onclick=()=>{running=!running;label();start()};label();draw();start()
})()