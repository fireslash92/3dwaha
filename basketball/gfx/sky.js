// Sky dome, the Hajar range, sun and image-based light for each hour and weather.
import * as T from 'three'
import {rng} from './kit.js'
const {sin,cos,PI,max,min}=Math,c=x=>new T.Color(x)
const LOOK={
 day:{top:'#2f7fc4',mid:'#8cc4e2',low:'#f3e3c4',sun:'#fff3dc',si:3.6,env:.85,hemi:.6,ground:'#d9ab78',fog:'#e9d6b8',m:['#b9a294','#a08373'],exp:1.08},
 dusk:{top:'#33649f',mid:'#e7a47c',low:'#ffd79a',sun:'#ffcf9c',si:4.0,env:.95,hemi:.7,ground:'#d79a68',fog:'#f0b98a',m:['#b0798a','#8a5a6b'],exp:1.18},
 night:{top:'#070f26',mid:'#1b2b52',low:'#5a4a6a',sun:'#ffe6bf',si:1.55,env:.5,hemi:.5,ground:'#2f2b40',fog:'#2a2f4e',m:['#2b3052','#1f2442'],exp:1.02}}
export const sunDir=(hour)=>{const n=hour>=19||hour<5;if(n)return new T.Vector3(-.62,.78,-.30).normalize();const a=(hour-12)*PI/14;return new T.Vector3(-sin(a)*.95-.12,max(.40,cos(a)*1.05),.50-.30*Math.abs(sin(a))).normalize()}
export class Sky{
 constructor(scene){
  this.u={top:{value:c('#000')},mid:{value:c('#000')},low:{value:c('#000')},gnd:{value:c('#000')},sun:{value:new T.Vector3(0,1,0)},sc:{value:c('#fff')},cl:{value:.5},st:{value:0},t:{value:0}}
  const m=new T.ShaderMaterial({uniforms:this.u,side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
   fragmentShader:`varying vec3 d;uniform vec3 top,mid,low,gnd,sun,sc;uniform float cl,st,t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,k=.5;for(int i=0;i<5;i++){a+=k*n(p);p=p*2.03+7.;k*=.5;}return a;}
void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(low,mid,smoothstep(-.01,.20,y));c=mix(c,top,smoothstep(.12,.72,y));
 float s=max(dot(v,sun),0.);c+=sc*(pow(s,900.)*6.*(1.-st)+pow(s,24.)*.28+pow(s,5.)*.13)*(1.-.8*st);
 if(y>.01){vec2 p=v.xz/(y+.16)*1.2+vec2(t*.006,0.);float q=fb(p),w=fb(p+sun.xz*.16);float a=smoothstep(.62-cl*.38,.92-cl*.24,q)*smoothstep(.01,.2,y);vec3 k=mix(mix(low,vec3(1.),.6),mix(mid,top,.35)*.75,clamp((w-q)*3.+q-.2,0.,1.));k=mix(k,mix(mid,top,.5)*1.3,st);c=mix(c,k,a*(.9-.55*st));}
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
