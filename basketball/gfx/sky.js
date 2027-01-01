// Sky dome, the Hajar range, sun and image-based light for each hour and weather.
import * as T from 'three'
import {rng} from './kit.js'
const {sin,cos,PI,max,min}=Math,c=x=>new T.Color(x)
const LOOK={
 day:{top:'#1668cf',mid:'#5ab8f0',low:'#d8f1f2',sun:'#fff4dc',si:3.5,env:.55,hemi:1.0,ground:'#b9a0c8',amb:'#b9b6ff',fog:'#cfe6ec',m:['#a79bc0','#7f86b4'],exp:1.2},
 dusk:{top:'#3a4fb0',mid:'#ff8f78',low:'#ffd884',sun:'#ffc07c',si:3.9,env:.5,hemi:1.0,ground:'#b07aa8',amb:'#b48be0',fog:'#ffb48c',m:['#a8689a','#74508f'],exp:1.24},
 night:{top:'#0a1240',mid:'#26408f',low:'#6a56a8',sun:'#cfdcff',si:1.5,env:.5,hemi:.75,ground:'#3a3566',amb:'#6f7fe0',fog:'#2f3a78',m:['#333c80','#222a63'],exp:1.2}}
export const sunDir=(hour)=>{const n=hour>=19||hour<5;if(n)return new T.Vector3(-.62,.78,-.30).normalize();const a=(hour-12)*PI/14;return new T.Vector3(-sin(a)*.95-.12,max(.40,cos(a)*1.05),.50-.30*Math.abs(sin(a))).normalize()}
export class Sky{
 constructor(scene){
  this.u={top:{value:c('#000')},mid:{value:c('#000')},low:{value:c('#000')},gnd:{value:c('#000')},sun:{value:new T.Vector3(0,1,0)},sc:{value:c('#fff')},cl:{value:.5},st:{value:0},t:{value:0}}
  const m=new T.ShaderMaterial({uniforms:this.u,side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
   fragmentShader:`varying vec3 d;uniform vec3 top,mid,low,gnd,sun,sc;uniform float cl,st,t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,k=.5;for(int i=0;i<5;i++){a+=k*n(p);p=p*2.03+7.;k*=.5;}return a;}
vec3 hi0(vec3 l,float s,vec3 m){return mix(mix(vec3(1.),l,.2),m*1.5,s);}
// Positive inside a heap of circles whose height follows heap
float puff(vec2 p,float heap){float d=-1.;vec2 g=floor(p*3.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 i=g+vec2(x,y);float r=h(i+.3);vec2 q=(i+.5+.5*vec2(r-.5,h(i+7.)-.5))/3.;float top=heap-abs(q.y)*(1.1+.5*r);d=max(d,min(top*1.5,.20+.12*r)-length(p-q));}return d;}
void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(low,mid,smoothstep(-.01,.20,y));c=mix(c,top,smoothstep(.12,.72,y));
 float s=max(dot(v,sun),0.);c+=sc*(smoothstep(.9982,.9986,s)*5.*(1.-st)+smoothstep(.985,.987,s)*.16+pow(s,24.)*.24+pow(s,5.)*.10)*(1.-.8*st);if(st>.01){float mo=dot(v,normalize(vec3(.35,.34,-.87)));c=mix(c,vec3(1.5,1.42,1.15),smoothstep(.9990,.9992,mo)*st);c+=vec3(.25,.28,.42)*smoothstep(.975,1.,mo)*st;}
 // Painted cumulus: heaps of round puffs on flat bases, lit from the sun's side, in three tones.
 if(y>-.01){for(int i=0;i<3;i++){float f=float(i),sc2=2.6+f*1.7;vec2 p=vec2(atan(v.x,-v.z)*sc2+t*(.004+.002*f)+f*3.7,(y-.05-.10*(2.-f))*sc2*1.5);
   float heap=(fb(vec2(p.x*.55+f*9.,f*4.))-.50+cl*.34)*2.3*(1.-.16*f);vec2 o=vec2(.03,.075);
   float a=puff(p,heap),b=puff(p+o,heap),g=puff(p+o*2.3,heap);float e=.007;float m=smoothstep(-e,e,a)*smoothstep(-.02,.03,p.y+.06+.05*n(p*3.));
   vec3 hi=mix(mix(vec3(1.),low,.18),mid*1.9,st),md=mix(mix(vec3(1.),mid,.42),mid*1.35,st),dk=mix(mix(mid,top,.28),mix(mid,top,.3)*1.25,st);
   vec3 k=mix(hi,md,smoothstep(.02-e,.02+e,b));k=mix(k,dk,smoothstep(.06-e,.06+e,g));c=mix(c,k,m*(.96-.25*st));}
  // thin brushed streaks high up
  vec2 q=v.xz/(y+.22);float w=fb(vec2(q.x*.7+q.y*.5,q.y*4.5-q.x*3.)+t*.003);c=mix(c,mix(c,hi0(low,st,mid),.55),smoothstep(.60,.64,w)*smoothstep(.34,.6,y)*.7);}
 if(st>.01&&y>.02){vec2 g=floor(v.xz/(y+.35)*150.);float r=h(g);c+=vec3(.9,.95,1.)*step(.9965,r)*st*(.5+.5*sin(t*2.+r*900.))*smoothstep(.02,.3,y);}
 c=mix(gnd,c,smoothstep(-.03,.0,y));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})
  this.dome=new T.Mesh(new T.SphereGeometry(400,48,24),m);this.dome.frustumCulled=false;this.dome.renderOrder=-10
  this.group=new T.Group;this.group.add(this.dome);scene.add(this.group)
  this.range=[0,1].map(k=>{const r=rng(71+k*9),R=[330,250][k],n=220,p=[],col=[],ix=[];const f=a=>{let h=0,q=1;for(const [w,s] of[[3,1],[7,.55],[13,.34],[29,.17],[61,.09]])h+=s*Math.abs(sin(a*w+k*2.3+w*.7))*q;return h}
   for(let i=0;i<=n;i++){const a=i/n*PI*2,h=(k?14:27)*f(a)*(.8+.3*sin(a*2+k))+3;p.push(R*cos(a),-6,R*sin(a),R*cos(a),h*.55,R*sin(a),R*cos(a),h,R*sin(a));const s=.86+r()*.22;col.push(.98,.98,.98,s,s,s,s*1.06,s*1.04,s);if(i<n){const o=i*3;ix.push(o,o+1,o+3,o+1,o+4,o+3,o+1,o+2,o+4,o+2,o+5,o+4)}}
   const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(ix);const o=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}));o.frustumCulled=false;this.group.add(o);return o})
 }
 // returns the light recipe
 set(hour,weather){
  const night=hour>=19||hour<5,L={...LOOK[night?'night':hour>=16||hour<8?'dusk':'day']},u=this.u,g=[0,.55,.35,.8][weather]||0,grey=c(night?'#2a3048':'#a9aeb2'),mix=(h,k)=>c(h).lerp(weather===2?c(night?'#4a3b3c':'#e2b27a'):grey,k)
  u.top.value=mix(L.top,g);u.mid.value=mix(L.mid,g*.9);u.low.value=mix(L.low,g*.7);u.gnd.value=c(L.ground);u.sun.value.copy(sunDir(hour));u.sc.value=c(L.sun).multiplyScalar(1-g);u.cl.value=[.42,.85,.5,1][weather];u.st.value=night?1-g:0
  this.range.forEach((o,i)=>{o.material.color.copy(mix(L.m[i],g*.8)).lerp(u.low.value,i?.12:.38)})
  return {...L,night,fogC:mix(L.fog,g*.7),si:L.si*(night?1:[1,.55,.72,.38][weather]),dir:u.sun.value,env:L.env*[1,1.12,1.05,1][weather]}
 }
}
