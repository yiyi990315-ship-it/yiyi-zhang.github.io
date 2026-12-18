import{W as nt,S as lt,O as st,B as ct,C as dt,a as pt,A as ft,V as $,P as mt,b as tt,M as V}from"./three-DNsTKcSi.js";function vt(s){const Y=s.closest(".hero-stage,.textile-stage"),et="#ffffff",E=1;let M;try{M=new nt({canvas:s,alpha:!0,antialias:!1,powerPreference:"high-performance"})}catch{return null}const O=new lt,p=new st(-1,1,1,-1,.1,20);p.position.z=5;const j=matchMedia("(pointer:coarse)").matches;let h=j?1e4:15e3,I=j?1.6:2,o,a,_;const g=new ct;function U(t){const e=new Float32Array(3*t),n=new Float32Array(t);for(let i=0;i<t;i++){let l=1-(2*i+1)/t,f=Math.sqrt(1-l*l),R=i*Math.PI*(3-Math.sqrt(5));e.set([f*Math.cos(R),l,f*Math.sin(R)],3*i),n[i]=Math.random()}g.dispose(),g.setAttribute("position",new tt(e,3)),g.setAttribute("seed",new tt(n,1))}U(h);const r={shift:{value:new $},time:{value:0},dotSize:{value:1},cursor:{value:new $},force:{value:0},tint:{value:new dt(et).convertLinearToSRGB()},zoom:{value:1}},X=new pt({uniforms:r,transparent:!0,depthWrite:!1,depthTest:!1,blending:ft,vertexShader:`
 attribute float seed;
 uniform float time,dotSize,force,zoom;
 uniform vec2 cursor,shift;
 varying float light;
 vec3 grad(vec3 i){
  vec3 q=fract(i*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yxz+33.33);
  return normalize(fract((q.xxy+q.yxx)*q.zyx)*2.-1.+.0001);
 }
 float simplex(vec3 p){
  vec3 i=floor(p+dot(p,vec3(1./3.)));
  vec3 a=p-i+dot(i,vec3(1./6.));
  vec3 g=step(a.yzx,a.xyz);
  vec3 j=min(g,1.-g.zxy),k=max(g,1.-g.zxy);
  vec3 b=a-j+1./6.,c=a-k+1./3.,d=a-.5;
  vec4 t=max(.6-vec4(dot(a,a),dot(b,b),dot(c,c),dot(d,d)),0.);
  return 42.*dot(t*t*t*t,vec4(dot(grad(i),a),dot(grad(i+j),b),dot(grad(i+k),c),dot(grad(i+1.),d)));
 }
 float field(vec3 p){
  float flow=time*1.52;
  return simplex(p*.71+vec3(flow*.095,-flow*.071,flow*.12))+.135*simplex(p*1.65+flow*.082);
 }
 void main(){
  vec3 p=position;
  float f=field(p);
  vec3 dir=normalize(cross(p,vec3(.35,.83,-.44)));
  float slope=(field(p+.025*dir)-f)*40.;
  float ribbon=exp(-62.*f*f);
  p=normalize(p-dir*.083*tanh(slope*1.3)*tanh(f*14.)*exp(-6.*f*f));
  vec3 v=mat3(modelViewMatrix)*p;
  float edge=exp(-25.*v.z*v.z);
  v*=zoom*(1.+.029*sin(time*1.18)+.044*f+.022*ribbon);
  vec2 delta=v.xy-cursor;
  float r=length(delta);
  v.xy+=delta/max(r,.001)*.135*force*exp(-18.*r*r);
  gl_Position=projectionMatrix*vec4(v.xy,v.z-5.,1.);
  gl_Position.xy+=shift;
  float s=seed*seed;
  light=(.128+1.03*ribbon+.45*edge+.16*exp(-9.*f*f))*(.39+1.16*s)*(.84+.16*p.z);
  gl_PointSize=max(1.5,dotSize*(.73+1.37*s+.49*ribbon)*pow(zoom,.32));
 }`,fragmentShader:`
 uniform vec3 tint; varying float light;
 void main(){
  vec2 q=gl_PointCoord*2.-1.;
  float r=dot(q,q);
  gl_FragColor=vec4(tint,light*(exp(-10.*r)+.12*exp(-3.8*r)));
 }`}),H=new mt(g,X);O.add(H);function T(){o=Math.max(1,Y.clientWidth),a=Math.max(1,Y.clientHeight),_=devicePixelRatio;const t=Math.min(I,_,Math.sqrt(47e5/(o*a)));M.setPixelRatio(t),M.setSize(o,a,!1);const e=Math.min(o,a);p.right=o/e,p.left=-o/e,p.top=a/e,p.bottom=-a/e,p.updateProjectionMatrix(),r.dotSize.value=t*Math.max(1.75,Math.min(o,a)*.0041)*Math.sqrt(15e3/h)}let z=0,q=0,S=0,P=null;const Z=new AbortController,y=(t,e)=>window.addEventListener(t,e,{signal:Z.signal,passive:!0});let b=1,w=0,W=.12,k=0,u=0,v=0,A=1,F=0,D=0;const c=new Map,J=()=>{const[t,e]=c.values();return Math.hypot(t.x-e.x,t.y-e.y)},K=t=>b=V.clamp(t,.72,1.45);function G(t){var e,n;return S>0&&Math.hypot(t.clientX-z,t.clientY-q)<S*1.15&&!((n=(e=t.target).closest)!=null&&n.call(e,"button,a,input,textarea,dialog,.overlay"))}function N(t){P=t,w=c.size>1?0:1}y("pointerdown",t=>{G(t)&&(c.set(t.pointerId,t),s.style.cursor="grabbing",u=v=A=0,N(t))}),y("pointermove",t=>{const e=c.get(t.pointerId);if(!e&&!G(t)){w=0;return}if(N(t),!e)return;let n=c.size===2?J():0;if(c.set(t.pointerId,t),n){K(b*J()/n);return}let i=(t.x-e.x)*4/Math.min(o,a),l=(t.y-e.y)*4/Math.min(o,a);W+=l,k+=i;const f=Math.max(.008,(t.timeStamp-e.timeStamp)/1e3);u=.55*u+.45*V.clamp(l/f,-6,6),v=.55*v+.45*V.clamp(i/f,-6,6),D=performance.now()});function ot(t){c.delete(t.pointerId),performance.now()-D>100&&(u=v=0),c.size||(s.style.cursor="grab"),t.pointerType!=="mouse"&&(w=0)}for(const t of["pointerup","pointercancel","lostpointercapture"])y(t,ot);y("pointerleave",()=>w=0),y("wheel",t=>{G(t)&&K(b*Math.exp(-31e-5*t.deltaY*(t.deltaMode?16:1)))});let Q=0,x=0,L=0,C=0;function at({scale:t,turn:e,pitch:n,shiftX:i,shiftY:l,drift:f,x:R,y:it}){const m=f*1e3,B=s.getBoundingClientRect();z=B.left+(1+i)*o/2,q=B.top+(1-l)*a/2;const rt=Math.min(o*(1-Math.abs(i)),a*(1-Math.abs(l)))/Math.min(o,a);t=Math.max(t,Math.min(t*1.26,.88*rt)),S=Math.min(o,a)*t*b/2,j&&(s.style.visibility="visible",s.style.pointerEvents="auto",s.style.touchAction="pan-y",s.style.clipPath="circle("+Math.ceil(S*1.14)+"px at "+(z-B.left)+"px "+(q-B.top)+"px)"),P&&r.cursor.value.set((P.clientX-z)/Math.min(o,a),(q-P.clientY)/Math.min(o,a)),r.shift.value.set(i,l),_!==devicePixelRatio&&T();const d=Math.max(0,Math.min(.05,(m-Q)/1e3));Q=m,c.size||(A+=(1-A)*(1-Math.exp(-d*1.35)),W+=u*d,k+=(v+A*.17*E)*d,u*=Math.exp(-d*2.45),v*=Math.exp(-d*2.45)),H.rotation.set(W+n+it*.24,k+e+R*.24,-.24,"YXZ"),r.time.value+=d*E,r.zoom.value+=(b*t-r.zoom.value)*(1-Math.exp(-d*13)),(!m||!x)&&(r.zoom.value=t),F+=((w-r.force.value)*175-F*19)*d,r.force.value+=F*d,M.render(O,p),x||(x=m),L++,m-x>1200&&(C=Math.round(L*1e3/(m-x))<48?C+1:0,C>=2&&h>8e3&&(h=Math.max(8e3,h-3500),I=Math.max(1,I-.35),U(h),T(),C=0),x=m,L=0)}return{resize:T,render:at,dispose(){Z.abort(),g.dispose(),X.dispose(),M.dispose()}}}export{vt as createTextileRenderer};
