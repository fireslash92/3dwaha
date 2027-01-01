// The 3D stage: one renderer that films the untouched 2D simulation.
import * as T from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {load,Actor,heading,crowdMesh,canvasTex} from './cast.js'
import {loadEnv,courtSet,streetSet,arenaSet,roomSet,clearSet,wind,gust,night,wet,netKick,mirror,mirrorOn,screen} from './world3d.js'
import {Sky} from './sky.js'
import {ink,wave,penLines} from './anime.js'
const {sin,cos,tan,atan2,hypot,PI,max,min,abs,floor}=Math,clamp=(x,a=0,b=1)=>min(b,max(a,x)),sm=x=>{x=clamp(x);return x*x*(3-2*x)}
export const S={on:false,scale:1.1}
let R,scene,cam,sky,sun,fill,hemi,spots,set,dyn,overlay,ball,blobs,glowPts,pools,ring,rain,dust,decal,decalCv,decalTx,mirrorRT,envRoom,pm,envSky,cv,out={},key='',lightKey='',time=0,Q=2,W=1,H=1,dpr=1,cup
const inv=(u,v)=>[(22*u+24*v)/1192,(40*v-13*u)/1192]
export async function boot(canvas,data){
 cv=canvas
 R=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NeutralToneMapping;R.setClearColor(0,0)
 await Promise.all([load(data),loadEnv(data.env)])
 scene=new T.Scene;scene.fog=new T.Fog('#fff',40,230);cam=new T.PerspectiveCamera(26,1,.4,700);sky=new Sky(scene)
 pm=new T.PMREMGenerator(R);envRoom=pm.fromScene(new RoomEnvironment,.04).texture
 hemi=new T.HemisphereLight('#fff','#a87',.4);sun=new T.DirectionalLight('#fff',3);sun.castShadow=true;sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;fill=new T.DirectionalLight('#9fc6ff',.5);scene.add(hemi,sun,sun.target,fill,fill.target)
 spots=[0,1].map(i=>{const s=new T.SpotLight('#ffe9bd',0,46,.95,.85,1.1);s.position.set(i?15.6:-15.6,8.2,8.8);s.target.position.set(i?6:-6,0,0);scene.add(s,s.target);s.visible=false;return s})
 set=new T.Group;dyn=new T.Group;overlay=new T.Group;scene.add(set,dyn,overlay)
 ball=new T.Mesh(new T.SphereGeometry(.121,32,22),new T.MeshStandardMaterial({map:ballTex(),roughness:.62,envMapIntensity:.8}));ball.castShadow=true;dyn.add(ball)
 const soft=canvasTex(128,128,(c,w)=>{const g=c.createRadialGradient(64,64,2,64,64,63);g.addColorStop(0,'#fff');g.addColorStop(.35,'#ffffff90');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,w,w)}),flatP=new T.PlaneGeometry(1,1);flatP.rotateX(-PI/2)
 blobs=new T.InstancedMesh(flatP,new T.MeshBasicMaterial({map:soft,color:'#0a0f1c',transparent:true,opacity:.62,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}),64);blobs.frustumCulled=false;blobs.renderOrder=1;overlay.add(blobs)
 glowPts=new T.Points(new T.BufferGeometry,new T.PointsMaterial({map:soft,size:1.9,transparent:true,blending:T.AdditiveBlending,depthWrite:false,color:'#ffd28a',fog:false}));glowPts.frustumCulled=false;overlay.add(glowPts)
 pools=new T.InstancedMesh(flatP,new T.MeshBasicMaterial({map:soft,color:'#ffb55e',transparent:true,opacity:.34,blending:T.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),40);pools.frustumCulled=false;overlay.add(pools)
 ring=new T.Mesh(flatP,new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,uniforms:{e:{value:-1},t:{value:0},col:{value:new T.Color('#54ffd8')},pw:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 u;uniform float e,t,pw;uniform vec3 col;float b(float r,float a,float w){float f=fwidth(r)*1.2;return smoothstep(a-w-f,a-w,r)*(1.-smoothstep(a+w,a+w+f,r));}void main(){float r=length(u),g=atan(u.x,u.y)/6.2832+.5;float k=b(r,.62,.028);vec3 c=col;float q=e<0.?0.:b(r,.78,.022)*(g<e?1.:.22);float p=pw*b(r,.92,.03)*(.5+.5*sin(g*50.+t*9.));float glow=.16*(1.-smoothstep(.1,.62,r));c=mix(c,vec3(1.,.72,.25),p/(k+q+p+.001));gl_FragColor=vec4(c,clamp(k*.95+q*.8+p+glow,0.,1.));}'}));ring.scale.setScalar(1.75);ring.renderOrder=2;overlay.add(ring)
 weatherFX();decalInit(flatP)
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();S.on=false;cv.style.display='none'});S.on=true
}
const ballTex=(base='#d9682b',seam='#1c1512',grain=true)=>canvasTex(1024,512,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);for(let i=0;i<15000;i++){const x=(i*769.13)%w,y=(i*331.7+i*i*.013)%h;c.fillStyle=i%2?(grain?'#8e35121f':'#0000001c'):grain?'#ffb06a2e':'#ffffff1c';c.fillRect(x,y,3,3)}c.strokeStyle=seam;c.lineWidth=11;const l=f=>{c.beginPath();for(let i=0;i<=128;i++)c.lineTo(i/128*w,f(i/128));c.stroke()};l(()=>h/2);for(const x of[0,.25,.5,.75,1]){if(x%.5===0){c.beginPath();c.moveTo(x*w,0);c.lineTo(x*w,h);c.stroke()}}l(u=>h/2+h*.29*cos(u*4*PI));l(u=>h/2-h*.29*cos(u*4*PI))})
function weatherFX(){
 const n=2600,p=new Float32Array(n*6),r=()=>Math.random();for(let i=0;i<n;i++){const x=r()*44-22,y=r()*16,z=r()*36-18;p.set([x,y,z,x,y+.55,z],i*6)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(p,3))
 rain=new T.LineSegments(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:wind,o:{value:new T.Vector3}},vertexShader:'uniform float t;uniform vec3 o;varying float a;void main(){vec3 p=position;float top=p.y;p.y=mod(p.y-t*15.,16.);p.x+=(p.y)*.08;a=.32*smoothstep(0.,2.,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(p+vec3(o.x,0.,o.z),1.);}',fragmentShader:'varying float a;void main(){gl_FragColor=vec4(.82,.9,1.,a);}'}));rain.frustumCulled=false;rain.visible=false;overlay.add(rain)
 const m=420,q=new Float32Array(m*3);for(let i=0;i<m;i++)q.set([r()*40-20,r()*7,r()*34-17],i*3);const d=new T.BufferGeometry;d.setAttribute('position',new T.BufferAttribute(q,3))
 dust=new T.Points(d,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:wind,o:rain.material.uniforms.o,w:gust,c:{value:new T.Color('#ffdca0')},px:{value:1}},vertexShader:'uniform float t,w,px;uniform vec3 o;varying float a;void main(){vec3 p=position;p.x=mod(p.x+20.+t*w*(.25+fract(p.z*7.)*.5)*w,40.)-20.;p.y+=sin(t*.6+p.x)*.3;a=.35+.3*sin(t+p.z*9.);vec4 q=viewMatrix*vec4(p+vec3(o.x,0.,o.z),1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(1.+fract(p.z*3.)*2.);}',fragmentShader:'uniform vec3 c;varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c,a*.45*smoothstep(.5,.1,r));}'}));dust.frustumCulled=false;overlay.add(dust)
}
function decalInit(g){decalCv=document.createElement('canvas');decalCv.width=decalCv.height=4;decalTx=new T.CanvasTexture(decalCv);decalTx.colorSpace=T.SRGBColorSpace;decalTx.generateMipmaps=false;decalTx.minFilter=T.LinearFilter
 decal=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,uniforms:{m:{value:decalTx},r:screen},vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D m;uniform vec2 r;void main(){gl_FragColor=texture2D(m,gl_FragCoord.xy/r);if(gl_FragColor.a<.01)discard;}'}));decal.scale.set(44,1,34);decal.position.y=.02;decal.renderOrder=2;decal.visible=false;overlay.add(decal)}
// ------------------------------------------------------------- crowd
let fansSit,fansUp,crowd=[]
const FANS=[{id:8,color:'#ffffff'},{id:12},{id:11},{id:14},{id:9,color:'#ffffff'}]
const crowdMat=()=>{const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:T.DoubleSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aCheer,aSkin,aTint;attribute float aCloth,aHype;').replace('#include <begin_vertex>','vec3 transformed=mix(position,aCheer,aHype);').replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb=mix(aSkin,aSkin*aTint,aCloth);')};m.customProgramCacheKey=()=>'crowd';return m}
let cm
class Crowd{
 constructor(list,sit){ // {x,y,z,ry,tint,side,v}
  cm??=crowdMat();const G=sit?fansSit??=FANS.map(p=>crowdMesh(p,'sit')):fansUp??=FANS.map(p=>crowdMesh(p,'idle'));this.sets=[]
  const q=new T.Quaternion,Y=new T.Vector3(0,1,0),c=new T.Color
  G.forEach((g,v)=>{const L=list.filter(f=>f.v===v);if(!L.length)return;const h=new T.BufferGeometry;for(const k in g.attributes)h.setAttribute(k,g.attributes[k]);const tint=new Float32Array(L.length*3),hy=new T.InstancedBufferAttribute(new Float32Array(L.length),1);hy.setUsage(T.DynamicDrawUsage)
   const o=new T.InstancedMesh(h,cm,L.length);L.forEach((f,i)=>{c.set(f.tint);tint.set([c.r,c.g,c.b],i*3)});h.setAttribute('aTint',new T.InstancedBufferAttribute(tint,3));h.setAttribute('aHype',hy);h.setAttribute('color',g.attributes.aSkin);o.frustumCulled=false;o.receiveShadow=!sit;o.userData.keep=1;this.sets.push({o,L,hy,h});dyn.parent.add(o)})
  this.q=q;this.Y=Y;this.m=new T.Matrix4;this.v=new T.Vector3;this.s=new T.Vector3;this.place()
 }
 place(){for(const {o,L} of this.sets){L.forEach((f,i)=>o.setMatrixAt(i,this.m.compose(this.v.set(f.x,f.y+(f.z||0),f.d),this.q.setFromAxisAngle(this.Y,f.ry),this.s.setScalar(f.s||1.05))));o.instanceMatrix.needsUpdate=true}}
 tick(fn,dt,move){for(const {L,hy} of this.sets){L.forEach((f,i)=>{const g=fn(f);hy.array[i]+=(g-hy.array[i])*min(1,dt*9)});hy.needsUpdate=true}if(move)this.place()}
 free(){for(const {o,h} of this.sets){o.removeFromParent();o.dispose();for(const k of['aTint','aHype'])h.deleteAttribute(k)}}
}
// ------------------------------------------------------------- sets and light
function dress(o){
 const k=[o.zone,o.venue,o.zone==='room'?o.room:o.area,o.zone==='room'||o.venue?0:[o.culture>=16,o.culture>=36,o.culture>=56].join(),o.restored,Q>2].join('|')
 if(k!==key){key=k;for(const c of crowd)c.free();crowd=[];clearSet(set)
  const res=min(R.capabilities.maxTextureSize,Q>2?4096:Q>1?3072:2048),g=min(...[o.area]);out=o.venue?arenaSet(set,o,res):o.zone==='room'?roomSet(set,o):o.zone==='lane'?streetSet(set,o,res):courtSet(set,o,res)
  for(const h of set.children.slice())if(h.isGroup&&h.children.length&&h.position.x&&abs(abs(h.position.x)-12.4)<.01){h.userData.hoop=1}
  if(o.venue){let i=0;const n=[90,170,420,640][Q],seats=out.seats,step=seats.length/n,L=[];for(let j=0;j<n;j++){const s=seats[floor((j+.5*sin(j*91.7)*.9+.5)*step)%seats.length];L.push({x:s[0],y:s[1]-.02,d:s[2]+.02,ry:s[3],v:[0,1,2,0,4,1,3,0][j*5%8],tint:['#13878a','#c8443a','#f2ead8','#e8b13e','#31507c','#5fae95','#d8d2c4'][(j*7+(j>>3))%7],side:s[0]>4?1:s[0]<-4?0:j%2,ph:(j*.618)%1,s:.98+.1*((j*.37)%1)})}crowd.push(new Crowd(L,true))}
  if(Q>0)penLines(set)
  lightKey=''
  const P=out.glow;glowPts.geometry.dispose();glowPts.geometry=new T.BufferGeometry;glowPts.geometry.setAttribute('position',new T.Float32BufferAttribute(P.flatMap(p=>p.slice(0,3)),3))
  const m=new T.Matrix4;let n=0;if(o.zone!=='room'&&!o.venue)for(const p of P)if(p[1]<6&&n<40){pools.setMatrixAt(n++,m.makeScale(6.5,1,6.5).setPosition(p[0],.03,p[2]+.4))}pools.count=n;pools.instanceMatrix.needsUpdate=true
 }
 const L=[o.zone,o.venue,o.hour,o.weather,Q].join('|');if(L===lightKey)return;lightKey=L
 const inside=o.venue||o.zone==='room',r=sky.set(o.hour,o.weather);sky.group.visible=!inside;set.visible=true
 night.value=inside?(o.venue?1:r.night?1:.15):r.night?1:o.hour>=17?.35:0;wet.value=!inside&&o.weather===3?1:0;gust.value=o.weather===2?2.2:1
 R.toneMappingExposure=inside?1.16:r.exp
 sun.shadow.mapSize.setScalar(Q>2?3072:Q>1?2048:1024);sun.shadow.map?.dispose();sun.shadow.map=null;sun.shadow.radius=2.2;sun.castShadow=Q>0
 if(envSky)envSky.dispose(),envSky=null
 if(o.venue){scene.environment=envRoom;scene.environmentIntensity=.42;scene.background=new T.Color('#0a1424');scene.fog.color.set('#0c1829');scene.fog.near=40;scene.fog.far=95;sun.color.set('#fff6e4');sun.intensity=2.9;out.dir=new T.Vector3(-.28,1,.30).normalize();fill.color.set('#9cc4ff');fill.intensity=.7;hemi.color.set('#dce9ff');hemi.groundColor.set('#8a5f3c');hemi.intensity=.5}
 else if(o.zone==='room'){scene.environment=envRoom;scene.environmentIntensity=.5;scene.background=new T.Color('#0f1b2a');scene.fog.near=60;scene.fog.far=200;scene.fog.color.set('#0f1b2a');sun.color.set(r.night?'#ffd9a0':'#fff0d6');sun.intensity=r.night?1.9:2.7;out.dir=new T.Vector3(.5,.95,.62).normalize();fill.color.set('#ffc98a');fill.intensity=.5;hemi.color.set('#fff');hemi.groundColor.set('#b07a4c');hemi.intensity=.5}
 else{scene.background=null;const keep=sky.group.parent,s=new T.Scene;s.add(sky.group);R.toneMapping=T.NoToneMapping;envSky=pm.fromScene(s,.02,1,900).texture;R.toneMapping=T.NeutralToneMapping;keep.add(sky.group);scene.environment=envSky;scene.environmentIntensity=r.env;scene.fog.color.copy(r.fogC);scene.fog.near=o.weather===2?26:o.weather===3?34:48;scene.fog.far=o.weather===2?120:o.weather===3?160:250
  sun.color.set(r.sun);sun.intensity=r.si;out.dir=r.dir.clone();fill.color.set(r.night?'#7ea6ff':'#a9cdf5');fill.intensity=r.night?.55:.35;hemi.color.set(r.amb);hemi.groundColor.set(r.ground);hemi.intensity=r.hemi}
 for(const s of spots){const q=!inside&&r.night&&o.zone==='court';s.visible=q;s.intensity=q?42:0}
 glowPts.visible=inside?true:r.night||o.hour>=17;glowPts.material.opacity=inside?.35:r.night?.8:.3;glowPts.material.size=o.venue?2.6:1.9;pools.visible=!inside&&r.night
 rain.visible=!inside&&o.weather===3&&Q>0;dust.visible=!inside&&o.weather!==3&&Q>1;dust.material.uniforms.c.value.set(r.night?'#9fc4ff':'#ffdfa6')
}
// ------------------------------------------------------------- actors
const pool=new Map;let stamp=0
function actor(p,seen){const k=Actor.key(p),n=seen[k]=(seen[k]||0)+1,id=k+'#'+n;let a=pool.get(id);if(!a){a=new Actor(p);a.root.scale.multiplyScalar(S.scale);pool.set(id,a);dyn.add(a.root)}a.stamp=stamp;return a}
function sweep(){for(const [k,a] of pool){if(a.stamp!==stamp){a.root.visible=false;if(stamp-a.stamp>600||pool.size>34){a.root.removeFromParent();a.dispose();pool.delete(k)}}}}
let release={t:9,v:new T.Vector3},heldLast=false,spin=0
const tmp=new T.Vector3,prevB=new T.Vector3
let skin=0
export function ballSkin(i,list){if(!ball||i===skin)return;skin=i;const [, ,a,b]=list[i];ball.material.map?.dispose();ball.material.map=i?ballTex(a,b,false):ballTex();ball.material.needsUpdate=true}
function showBall(b,holder,dt){
 ball.visible=!!(b||holder);if(!ball.visible){heldLast=false;return}
 prevB.copy(ball.position)
 if(holder){holder.heldWorld(ball.position);release.v.copy(ball.position);release.t=0;heldLast=true}
 else{release.t+=dt;tmp.set(b.x,max(.12,b.z),b.y);const k=heldLast?sm(release.t/.14):1;if(heldLast&&release.v.distanceTo(tmp)>2.2)heldLast=false;ball.position.lerpVectors(release.v,tmp,k)}
 const dx=ball.position.x-prevB.x,dz=ball.position.z-prevB.z,l=hypot(dx,dz);if(l>.002&&l<2){tmp.set(dz/l,0,-dx/l);ball.rotateOnWorldAxis(tmp,(holder?1.5:b&&b.z>.3?-7*dt*60*.02/ (l*8+.2)*l*8:l*8))}
}
// ------------------------------------------------------------- frame
let view={p:0,yaw:0,t:new T.Vector3,d:20,f:26}
export function resize(w,h,scale,q){if(!R)return;if(q!==Q){Q=q;key='';lightKey=''}if(w===W&&h===H&&scale===dpr)return;W=w;H=h;dpr=scale;R.setPixelRatio(1);R.setSize(floor(w*scale),floor(h*scale),false);screen.value.set(floor(w*scale),floor(h*scale));mirrorRT?.dispose();mirrorRT=null;cam.aspect=w/h}
const YAW=.541 // matches the control axes of the original oblique view
// Who looks where, and whose hands are up
function attend(A,p,o){
 const b=o.ball,h=o.people.find(q=>q.has),live=(b||h)&&o.zone==='court'&&p.number!==undefined&&o.people.length>1;A.aim=null;A.alert=0
 if(o.heads?.get(p)!==undefined)return
 if(live){
  if(/shoot|layup|dunk|charge/.test(p.action||'')||b&&b.shooter===p&&p.dir)A.aim={x:12.4*(p.dir||1),y:0,z:3.05}
  else if(p.has){let q=null,d=3.2;for(const k of o.people)if(k.team!==p.team&&k!==p){const e=Math.hypot(k.x-p.x,k.y-p.y);if(e<d){d=e;q=k}}const near=q?clamp((3.2-d)/1.9):0;A.aim={x:p.x+Math.cos(0)*(p.dir||1)*6,y:p.y*.6,z:1.5,near};if(!p.dir)A.aim=null}
  else{const q=h||b,d=Math.hypot(q.x-p.x,q.y-p.y);A.aim={x:q.x,y:q.y,z:h?1.15:b.z,near:clamp((3.4-d)/2)};if(p.dir&&!p.lock&&(h?h.team===p.team:b.mode==='pass'&&b.last?.team===p.team))A.alert=b&&b.target===p?2:1}
 }else if(o.focus&&p!==o.focus){const d=Math.hypot(o.focus.x-p.x,o.focus.y-p.y);if(d<4.5)A.aim={x:o.focus.x,y:o.focus.y,z:1.6}}
}
export function frame(o){
 stamp++;time+=o.dt;if(!o.still){wind.value=o.t%1000;sky.u.t.value=o.t%1000}ring.material.uniforms.t.value=o.t
 o={zone:'court',venue:false,...o};dress(o)
 // camera from the 2D rig: x, y and k keep their meaning
 const portrait=W<H,fov=portrait?38:24,width=W/o.cam.k/46.6,[gx,gz]=inv(o.cam.x,o.cam.y+(o.lift??56))
 let pitch=clamp(8+width*.80,12,o.zone==='room'?30:27),yaw=YAW,tx=gx,ty=o.ty??1.12,tz=gz,wv=width*(o.zoom||(o.zone==='court'?.87:.92)),f=fov
 if(o.shot){const s=o.shot;pitch=s.pitch;yaw=s.yaw??yaw;tx=s.x;ty=s.y;tz=s.z;wv=s.width;f=s.fov||f}
 cam.fov=f;const hf=2*Math.atan(tan(f*PI/360)*W/H),d=wv/2/tan(hf/2),a=pitch*PI/180
 cam.position.set(tx+sin(yaw)*cos(a)*d,ty+sin(a)*d,tz+cos(yaw)*cos(a)*d);cam.up.set(0,1,0);cam.lookAt(tx,ty,tz)
 if(o.shot?.dx){const s=o.shot.dx*wv;cam.position.x+=cos(yaw)*s;cam.position.z-=sin(yaw)*s}
 cam.near=max(.3,d*(o.shot?.near||.08));cam.updateProjectionMatrix();cam.updateMatrixWorld(true)
 const pxPerM=W/wv
 // the stand turns to glass when it would hide the player being controlled
 for(const h of set.children)if(h.userData.fade){let v=1;if(o.focus){const px=h.position.x+Math.sign(h.position.x)*2.2,ax=o.focus.x,az=o.focus.y,dx=cam.position.x-ax,dz=cam.position.z-az,u=((px-ax)*dx-az*dz)/(dx*dx+dz*dz);if(u>0&&u<.9&&Math.hypot(ax+dx*u-px,az+dz*u)<1.25)v=.2}h.userData.fade(v)}
 // light rides with the camera target
 const ext=clamp(wv*.62+3,6,Q>1?24:19),sc=sun.shadow.camera;if(abs(sc.right-ext)>.6){Object.assign(sc,{left:-ext,right:ext,top:ext,bottom:-ext,near:1,far:90});sc.updateProjectionMatrix()}
 const st=2*ext/sun.shadow.mapSize.x*8;sun.target.position.set(Math.round(tx/st)*st,0,Math.round(tz/st)*st);sun.position.copy(sun.target.position).addScaledVector(out.dir,42);fill.target.position.copy(sun.target.position);fill.position.set(tx+sin(yaw+.9)*20,9,tz+cos(yaw+.9)*20)
 rain.material.uniforms.o.value.set(tx,0,tz);dust.material.uniforms.px.value=dpr*max(1.2,pxPerM*.03)
 wave.value=o.t%1000;ink.value=clamp(1.5/pxPerM,.0016,.016)
 // people
 const seen={},m=new T.Matrix4;let n=0,holder=null
 for(const p of o.people){const A=actor(p,seen),h=o.heads?.get(p)??heading(p.face||0);A.root.visible=true;attend(A,p,o);A.update(p,o.t,A.fresh===stamp-1?o.dt:0,h);A.fresh=stamp;A.lod(Q>1&&pxPerM*1.8>(Q>2?230:330)?0:1);if(p.has)holder=A
  A.flame(p.power>0&&!o.still?p.team?2:1:0);for(const q of A.inks)q.visible=Q>0||p.power>0
  if(n<64){const z=p.z||0,s=1.15+z*.9;blobs.setMatrixAt(n++,m.makeScale(s,1,s).setPosition(p.x,.024,p.y))}
  if(p.cupLift!=null)showCup(A,p.cupLift);A.p=p}
 if(cup&&!o.people.some(p=>p.cupLift!=null))cup.visible=false
 sweep();showBall(o.ball,holder,o.dt)
 if(ball.visible&&n<64){const b=ball.position,s=.42+b.y*.12;blobs.setMatrixAt(n++,m.makeScale(s,1,s).setPosition(b.x,.026,b.z))}
 blobs.count=n;blobs.instanceMatrix.needsUpdate=true;blobs.material.opacity=o.venue?.5:.6
 ring.visible=!!o.focus;if(o.focus){ring.position.set(o.focus.x,.03,o.focus.y);const u=ring.material.uniforms;u.e.value=o.energy??-1;u.pw.value=o.focus.power>0?1:0}
 netKick[0].value=o.net?.[0]||0;netKick[1].value=o.net?.[1]||0
 // crowd
 if(o.venue&&crowd[0]){const e=o.event,el=e?o.clock-e.at:9;crowd[0].tick(f=>{const on=e&&el>f.ph*.4&&el<(e.big?2.6:1.5)+f.ph*.7&&(f.side===0)===(e.team===0);return on?.72+.28*sin(o.t*9+f.ph*20):o.hype&&f.ph<o.hype?.5+.3*sin(o.t*6+f.ph*30):0},o.dt)}
 else if(o.fans){const k=o.fans.length;if(!crowd[0]||crowd[0].n!==k){crowd[0]?.free();crowd=k?[Object.assign(new Crowd(o.fans.map((p,i)=>({x:p.x,y:0,d:p.y>0?9.5:-8.75,ry:p.y>0?PI:0,v:[0,1,2,4,1,3][i%6],tint:p.color||['#e9ddc3','#4f8f9c','#c7803c','#7f9c6c'][i%4],i,z:0,s:1.08})),false),{n:k})]:[]}
  crowd[0]?.tick(f=>{const p=o.fans[f.i];f.z=p.z;return p.action==='cheer'?.8+.2*sin(o.t*8+f.i*2):0},o.dt,true)}
 else if(!o.venue&&crowd[0]){crowd[0].free();crowd=[]}
 for(const c of out.cars||[]){const x=((o.t*c.v+c.o)%84+84)%84-42;c.g.position.set(x,0,c.z);c.g.rotation.y=c.v<0?PI:0}
 if(out.led&&!o.still)out.led.offset.x=(o.t*.012)%1
 // mirrored cast for polished wood and wet tiles
 const mir=Q>1&&(o.venue||wet.value>0)&&o.zone==='court';mirrorOn.value=mir?1:0
 if(mir){mirrorRT??=new T.WebGLRenderTarget(floor(W*dpr*.5),floor(H*dpr*.5),{type:T.HalfFloatType});mirror.value=null
  const H_=set.children.filter(h=>h.userData.hoop),hid=[],others=[overlay,sky.group,...crowd.flatMap(c=>c.sets.map(s=>s.o))];for(const h of H_)dyn.add(h);for(const x of[set,...others]){hid.push([x,x.visible]);x.visible=false}
  dyn.scale.y=-1;dyn.updateMatrixWorld(true);const bg=scene.background,sh=sun.castShadow,fg=scene.fog;scene.background=null;scene.fog=null;R.shadowMap.autoUpdate=false;sun.castShadow=false;const lv=[];for(const a of pool.values())if(a.root.visible&&a.level===0){lv.push(a);a.lod(1)}
  R.setRenderTarget(mirrorRT);R.clear();R.render(scene,cam);R.setRenderTarget(null)
  dyn.scale.y=1;dyn.updateMatrixWorld(true);for(const h of H_)set.add(h);for(const a of lv)a.lod(0);scene.background=bg;scene.fog=fg;sun.castShadow=sh;R.shadowMap.autoUpdate=true;for(const [x,v] of hid)x.visible=v;mirror.value=mirrorRT.texture}
 if(o.under){const w=floor(W*min(1,dpr)),h=floor(H*min(1,dpr));if(decalCv.width!==w||decalCv.height!==h){decalCv.width=w;decalCv.height=h;decalTx.dispose()}const c=decalCv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.scale(w/W,h/H);o.under(c);decalTx.needsUpdate=true;decal.visible=true}else decal.visible=false
 R.setViewport(0,0,floor(W*dpr),floor(H*dpr));R.render(scene,cam)
}
export function at(x,y,z=0){tmp.set(x,z,y).project(cam);return [(tmp.x+1)/2*W,(1-tmp.y)/2*H]}
const ray=new T.Raycaster,plane=new T.Plane(new T.Vector3(0,1,0),0)
export function ground(sx,sy){ray.setFromCamera({x:sx/W*2-1,y:1-sy/H*2},cam);const v=ray.ray.intersectPlane(plane,new T.Vector3);return v?{x:v.x,y:v.z}:null}
export const headOf=p=>{for(const a of pool.values())if(a.p===p&&a.stamp===stamp)return a.C.height*S.scale*(p.junior?1.02:1)+(p.z||0);return 2+(p.z||0)}
function makeCup(){
 const g=new T.Group,m=new T.MeshStandardMaterial({color:'#ffc53d',metalness:1,roughness:.18,envMapIntensity:1.6}),pr=[[.0,0],[.10,0],[.10,.035],[.05,.05],[.022,.10],[.02,.15],[.05,.17],[.10,.24],[.125,.34],[.13,.42],[.12,.42],[.11,.34],[.08,.25],[0,.2]].map(p=>new T.Vector2(...p))
 g.add(new T.Mesh(new T.LatheGeometry(pr,40),m));for(const s of[-1,1]){const h=new T.Mesh(new T.TorusGeometry(.075,.012,10,28,PI*1.15),m);h.position.set(s*.13,.33,0);h.rotation.z=s>0?-PI*.58:PI*.42;g.add(h)}
 const b=new T.Mesh(new T.CylinderGeometry(.11,.125,.09,28),new T.MeshStandardMaterial({color:'#14253a',roughness:.35}));b.position.y=-.045;g.add(b);g.scale.setScalar(1.15);g.traverse(o=>{o.castShadow=true});dyn.add(g);return g
}
function showCup(a,k){cup??=makeCup();cup.visible=true;const c=a.J[a.idx.upperarm_l].y;a.root.localToWorld(cup.position.set(0,c-.36+.72*k,.27));cup.rotation.y=a.root.rotation.y}
// ------------------------------------------------------------- portraits for cards and menus
let pScene,pCam,pSun
const cast2=new Map
export function sprite(c,p,t){
 if(!S.on)return false
 if(!pScene){pScene=new T.Scene;pScene.environment=envRoom;pScene.environmentIntensity=.6;pCam=new T.OrthographicCamera(-1,1,1,-1,.1,30);pSun=new T.DirectionalLight('#fff0da',2.6);pSun.position.set(-2,4,5);const f=new T.DirectionalLight('#8fc0ff',1.1);f.position.set(4,2,-3);pScene.add(pSun,f)}
 const k=Actor.key(p);let a=cast2.get(k);if(!a){a=new Actor(p);cast2.set(k,a);if(cast2.size>14){const [q,b]=cast2.entries().next().value;b.dispose();cast2.delete(q)}}
 const m=c.getTransform(),s=hypot(m.a,m.b),UW=112,UH=142,U=1.36*40 // canvas units per metre
 const w=min(cv.width,Math.ceil(UW*s)),h=min(cv.height,Math.ceil(UH*s));if(w<4||h<4)return true
 a.pose=null;a.update({...p,x:0,y:0,z:0},t,0,(()=>{const q=p.face??1.57;return PI/2-q})());a.lod(h>330?0:1)
 const E=[a.root];if(p.cupLift!=null){showCup(a,p.cupLift);E.push(cup)}if(p.has){a.heldWorld(ball.position);E.push(ball);ball.visible=true}for(const e of E)pScene.add(e)
 const top=118/U,bot=-24/U,hw=UW/2/U;Object.assign(pCam,{left:-hw,right:hw,top:(top-bot)/2,bottom:-(top-bot)/2});pCam.position.set(0,(top+bot)/2+1.2,8);pCam.lookAt(0,(top+bot)/2,0);pCam.updateProjectionMatrix()
 const ik=ink.value;ink.value=clamp(1.35*UW/U/w,.0016,.012);const ex=R.toneMappingExposure;R.toneMappingExposure=1.05;R.setViewport(0,cv.height-h,w,h);R.setScissor(0,cv.height-h,w,h);R.setScissorTest(true);const sh=R.shadowMap.enabled;R.shadowMap.autoUpdate=false;R.clear();R.render(pScene,pCam);R.shadowMap.autoUpdate=true;R.setScissorTest(false);ink.value=ik;R.toneMappingExposure=ex;R.setViewport(0,0,cv.width,cv.height)
 c.drawImage(cv,0,0,w,h,-UW/2,-118-(p.z||0)*40,UW,UH)
 pScene.remove(a.root);if(E.includes(cup)){dyn.add(cup);cup.visible=false}if(E.includes(ball))dyn.add(ball);return true
}
export const info=()=>({...R.info.render,prog:R.info.programs.length})
