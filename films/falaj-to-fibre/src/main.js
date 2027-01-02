import * as THREE from 'three';
import gsap from 'gsap';
import { build, C, X, at, uOfX, LEN, ss, clamp, rng } from './world.js';
export const DUR=70;
// Scene starts sit on 2.5 s bars (96 bpm), shared with score.py.
const S=[0,7.5,15,20,30,37.5,45,52.5,60];

const renderer=new THREE.WebGLRenderer({canvas:document.getElementById('c'),antialias:true,preserveDrawingBuffer:true});
renderer.setSize(1920,1080,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
renderer.toneMapping=THREE.NeutralToneMapping;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(28,16/9,1,9000);
scene.fog=new THREE.Fog(0xffffff,60,260);
const sun=new THREE.DirectionalLight(0xffffff,3),hemi=new THREE.HemisphereLight(0xffffff,0xffffff,1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-48,right:48,top:40,bottom:-40,near:10,far:260});sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;scene.add(sun,sun.target,hemi);
const sky=new THREE.Mesh(new THREE.SphereGeometry(6000,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{a:{value:new THREE.Color()},b:{value:new THREE.Color()}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(0.,.32,p.y)),1.);\n#include <colorspace_fragment>\n}'}));scene.add(sky);

// ---------- continuous camera: monotone-tangent Hermite through keys, so it never stops or cuts
// t, tx,ty,tz, dist, azimuth(deg, + = from downstream), elevation(deg), fov
const K=[
 [0,   -5.5,2.9,-9, 34, 7, 6, 30],
 [3.4, -2,2.5,-7, 41, 5, 8,30],
 [7,    8,2.8,-4, 50, 1, 10, 30],
 [10, X.village-2,5.2,-5, 64,-6,12,30],
 [14.2,X.village+4,5,-5,60,-10,12,30],
 [17,  X.turn-3,2.2,-1, 36,-14,17,30],
 [19.6,X.turn+6,3,-2, 40,-8,15,30],
 [23,  X.tiles-2,6.4,-6, 62, -5, 15,30],
 [28.8,X.tiles+3,6.2,-6, 57, 5, 14,30],
 [32.4,X.tank+1,4.1,-4, 46, 8, 9,30],
 [36.4,X.tank+3.5,4.1,-4, 43, 3, 8,30],
 [39.8,X.phone+2,4.6,-4, 45, -7, 7, 30],
 [44,  X.phone+4,4.7,-4, 42,-1, 6, 30],
 [47,  X.rank-2,5.4,-4, 48, 7, 7, 30],
 [51.4,X.rank,5.8,-4, 44, -2, 6, 30],
 [55,  X.grove-1,5.8,-9, 66, -5,13,30],
 [58.9,X.grove+1,5.9,-9, 72,-2,16,30],
 [61.2,205,3,2, 400, 0, 36,30],
 [62.9,-260,0,90, 1500, 0, 54,30],
 [64.9,-900,0,190, 3350, 0, 62,30],
 [70,  -935,0,190, 3560, 0, 66,30]];
function camAt(t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],u=clamp((t-a[0])/h);
  const f=v=>v.map((q,j)=>j===4?Math.log(q):q),P=j=>f(K[clamp(j,0,K.length-1)]);
  const slope=(j,c)=>{const p=P(j-1),q=P(j),n=P(j+1);if(j<=0)return (n[c]-q[c])/(n[0]-q[0]);if(j>=K.length-1)return 0;const l=(q[c]-p[c])/(q[0]-p[0]),r=(n[c]-q[c])/(n[0]-q[0]);return l*r<=0?0:2*l*r/(l+r)};
  const A=f(a),B=f(b),o=[];for(let c=1;c<8;c++){const m0=slope(i,c)*h,m1=slope(i+1,c)*h,u2=u*u,u3=u2*u;o.push((2*u3-3*u2+1)*A[c]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*B[c]+(u3-u2)*m1)}o[3]=Math.exp(o[3]);return o}

// ---------- one day of light
// t, sunAz, sunEl, sunColor, sunI, hemiSky, hemiGround, hemiI, skyTop, skyHorizon(=fog), glow
const L=[
 [0,  -34,27,'#ffcf9c',3.3,'#d0d6f5','#d9a27a',1.5,'#8fb2d9','#ffd9b0',.25],
 [9,  -48,34,'#fff0d2',3.5,'#cfe4f5','#dcae7c',1.25,'#6fb4dc','#f6e6c8',.25],
 [26, -28,50,'#fff8ea',3.5,'#d5ecf8','#e0b584',1.3,'#58a9da','#e4eede',.3],
 [42,  34,42,'#fff0d4',3.5,'#d3e7f4','#e0b584',1.25,'#5fabd6','#f3e8cf',.35],
 [49,  44,28,'#ffdcae',3.4,'#cfd4f0','#dfa679',1.5,'#7fa3d2','#ffd6a0',.5],
 [55,  44,19,'#ffab78',2.5,'#b6aee6','#c98a80',1.7,'#5a5fa6','#f8ab85',.95],
 [59,  44,22,'#d9a0c0',1.5,'#8e92dc','#8d6a90',1.7,'#2c3470','#a77a9e',1.3],
 [63,  40,45,'#b9c0ff',1.5,'#8f97d8','#5a5080',1.3,'#12162f','#1c2244',1.6],
 [70,  40,45,'#b9c0ff',1.5,'#8f97d8','#5a5080',1.3,'#12162f','#1c2244',1.6]];
const c1=new THREE.Color(),c2=new THREE.Color(),mixC=(o,a,b,u)=>o.copy(c1.set(a)).lerp(c2.set(b),u);
const W=build(scene);

// ---------- phone screen: an invented service grid, not a copy of the portal
const icons=['M6 16V9l8-5 8 5v7M4 24h20M10 24v-6h8v6','M3 17h22l-3-7H6zM7 21h.1M21 21h.1M3 17v5h22v-5','M14 5v18M5 14h18','M5 7h18v14H5zM5 12h18','M14 4c5 7 7 9 7 13a7 7 0 0 1-14 0c0-4 2-6 7-13z','M7 4h14v20H7zM11 10h6M11 15h6','M14 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 24c1-6 5-8 9-8s8 2 9 8','M4 22h20M7 22V12M14 22V6M21 22v-7','M15 4L6 16h7l-1 9 10-13h-8z','M3 12l11-6 11 6-11 6zM8 15v6c4 3 8 3 12 0v-6','M5 24V12l9 4V9l9 5v10z','M4 20c4-4 6 2 10-2s6 2 10-2M14 15V5l6 7z'].map(d=>new Path2D(d));
function screen(t){const g=W.screen.getContext('2d'),w=768,h=1600;g.fillStyle='#fdf6e8';g.fillRect(0,0,w,h);g.fillStyle='#0f8f8a';g.fillRect(0,0,w,330);g.fillStyle='#fff';g.font='700 104px Alexandria';g.textAlign='center';g.textBaseline='alphabetic';g.fillText('gov.om',w/2,215);
  for(let i=0;i<12;i++){const x=54+(i%3)*228,y=390+Math.floor(i/3)*288,on=clamp((t-i*.34)*3.2);g.save();g.translate(x+102,y+125);const s=1+.1*Math.sin(Math.PI*on);g.scale(s,s);g.fillStyle=on>.5?'#12a59c':'#efdcb9';g.beginPath();g.roundRect(-102,-125,204,250,38);g.fill();g.strokeStyle=on>.5?'#fff':'#8a5f50';g.lineWidth=1.9;g.lineCap=g.lineJoin='round';g.scale(4.6,4.6);g.translate(-14,-14);g.stroke(icons[i]);g.restore()}W.screenTex.needsUpdate=true}

// ---------- GSAP drives every authored move; seek() makes it frame-exact
const st={m2:0,m4:0,m5:0,m6:0,m8:0,count:0,tank:73,tx:0,s0:0,s1:0,s2:0,gold:0,front:0,net:0,spout:0};
const tl=gsap.timeline({paused:true});
const rise=(k,t,d=1.1)=>tl.to(st,{[k]:1,duration:d,ease:'power4.out'},t);
rise('m2',8.4,1.4);tl.to(st,{front:1,duration:5.2,ease:'power1.in'},15.6);
rise('m4',20.9);tl.to(st,{count:1,duration:5.4,ease:'none'},21.9);
rise('m5',31);tl.to(st,{spout:1,duration:.3,ease:'power2.in'},32.2).to(st,{tank:94,duration:2.3,ease:'power2.inOut'},32.5).to(st,{spout:0,duration:.35,ease:'power2.out'},34.7);
rise('m6',38.6);rise('s0',45.6,.9);rise('s1',46.5,.9);tl.to(st,{s2:1,duration:1.2,ease:'back.out(1.25)'},47.8);
rise('m8',54,1.3);tl.to(st,{gold:1,duration:2,ease:'none'},54.6);tl.to(st,{net:1,duration:3.6,ease:'none'},62.7);
const caps=[['k1',.7,6.6],['k2',9,14.2],['k3',16.1,19.9],['k4',21.6,29],['k5',31.7,36.6],['k6',39.2,44.2],['k7',47.4,51.9],['k8',55,58.9]];
for(const[id,a,b]of caps){const e=document.getElementById(id);tl.set(e,{autoAlpha:1},a);
  // type enters and leaves with the film's current: each language from its own reading side
  tl.fromTo(e.querySelectorAll(':scope>div:not(.ar) .ln>span'),{yPercent:115},{yPercent:0,duration:.75,ease:'power4.out',stagger:.1},a);
  tl.fromTo(e.querySelectorAll('.ar .ln>span'),{yPercent:115},{yPercent:0,duration:.75,ease:'power4.out',stagger:.1},a+.15);
  tl.to(e.querySelectorAll('.ln>span'),{yPercent:-125,duration:.5,ease:'power3.in',stagger:.03},b-.55);tl.set(e,{autoAlpha:0},b+.1)}
tl.set('#end',{autoAlpha:1},63.4).fromTo('#end .ln>span',{yPercent:120},{yPercent:0,duration:.95,ease:'power4.out',stagger:.16},63.4).fromTo('#src',{autoAlpha:0},{autoAlpha:1,duration:.6},66);
const pins={};const side={Muscat:1,Sur:1,Salalah:1,Khasab:1,Haima:1};
for(const k in side){const d=document.createElement('div');d.className='pin';d.textContent=`${k}  ${W.city[k][2]}`;document.getElementById('pins').append(d);pins[k]=d}

const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),sc=new THREE.Vector3(),col=new THREE.Color();
const paper=new THREE.Color(0xf3dcae),teal=new THREE.Color(0x12aaa0),goldC=new THREE.Color(C.gold),palmC=new THREE.Color(C.palm);
const goldSet=[93,71,46,18,55,82,37,4,69].map((_,i)=>[22,45,17,71,38,64,86,53,29][i]);
const fmt=n=>Math.round(n).toLocaleString('en-US');
const uTurn=uOfX(60);
function seek(t){t=clamp(t,0,DUR-1e-4);tl.time(t);
  // light
  let i=0;while(i<L.length-2&&t>L[i+1][0])i++;const a=L[i],b=L[i+1],u=ss(0,1,(t-a[0])/(b[0]-a[0])),n=j=>a[j]+(b[j]-a[j])*u;
  const[tx,ty,tz,dist,az,el,fov]=camAt(t),A=az*Math.PI/180,E=el*Math.PI/180;
  cam.fov=fov;cam.position.set(tx+Math.sin(A)*Math.cos(E)*dist,ty+Math.sin(E)*dist,tz+Math.cos(A)*Math.cos(E)*dist);cam.lookAt(tx,ty,tz);cam.near=Math.max(1,dist*.04);cam.updateProjectionMatrix();
  const sa=n(1)*Math.PI/180,se=n(2)*Math.PI/180;sun.target.position.set(tx,0,tz-4);sun.position.set(tx+Math.sin(sa)*Math.cos(se)*120,Math.sin(se)*120,tz-4+Math.cos(sa)*Math.cos(se)*120);
  mixC(sun.color,a[3],b[3],u);sun.intensity=n(4);mixC(hemi.color,a[5],b[5],u);mixC(hemi.groundColor,a[6],b[6],u);hemi.intensity=n(7);
  mixC(sky.material.uniforms.a.value,a[8],b[8],u);mixC(sky.material.uniforms.b.value,a[9],b[9],u);scene.fog.color.copy(sky.material.uniforms.b.value);
  scene.fog.near=dist*1.15+20;scene.fog.far=dist*3.2+120;sky.position.copy(cam.position);
  const gl=n(10);W.data.emissiveIntensity=gl*.9+.12;
  // stream
  W.water.map.offset.x=-t*.62;W.fall.map.offset.x=-t*.9;W.rings.forEach((o,i)=>{const f=(t*.7+i/3)%1;o.scale.setScalar(.6+2.1*f);o.material.opacity=.55*(1-f)});W.data.map.offset.x=-t*1.15;
  const s0=Math.round(uTurn*900),s1=Math.round((uTurn+(1-uTurn)*st.front)*900);W.dataMesh.geometry.setDrawRange(s0*6,Math.max(0,s1-s0)*6);
  const uF=s1/900;for(let k=0;k<150;k++){const w=((k+.35*rng(k)())/150+t*6.4/LEN)%1,uu=uTurn+w*(1-uTurn),p=at(uu),p2=at(uu+.002);const sz=ss(uTurn,uTurn+.01,uu)*ss(uF,uF-.01,uu);
    m.compose(v.set(p.x,.42+.05*Math.sin(t*5+k*2),p.z+(rng(k+50)()-.5)*.7),q.setFromEuler(e.set(0,-Math.atan2(p2.z-p.z,p2.x-p.x)+(rng(k+9)()-.5)*.5,0)),sc.setScalar(Math.max(.0001,sz)));W.packets.setMatrixAt(k,m)}W.packets.instanceMatrix.needsUpdate=true;
  // monuments
  for(const k of['m2','m4','m5','m6','m8']){const M=W[k];M.group.position.y=-(M.h+.5)*(1-st[k])+({m2:10.6,m4:10.3,m8:7.6}[k]||0)*st[k];M.group.visible=st[k]>0.001&&t<61.5}
  W.m8.front.material.emissive.set(C.gold);W.m8.front.material.emissiveIntensity=.35;
  // tiles
  W.tiles.visible=t>12;if(t>12&&t<61.5){let done=0;const c=Math.cos(.62-Math.PI/2),s=Math.sin(.62-Math.PI/2);W.tileData.forEach((d,k)=>{const f=d.done?clamp((st.count*1.1-d.d)/.1):0;if(f>=.5)done++;const g=f*f*(3-2*f);
      const ly=(14-d.row)*.5;// along the slope
      m.compose(v.set(d.x,4.55+ly*Math.sin(.62)+(.12+.9*Math.sin(Math.PI*g))*Math.cos(.62),-9.2-ly*Math.cos(.62)+(.12+.9*Math.sin(Math.PI*g))*Math.sin(.62)),q.setFromEuler(e.set(.62-Math.PI/2+g*Math.PI,0,0)),sc.setScalar(1));
      W.tiles.setMatrixAt(k,m);W.tiles.setColorAt(k,col.copy(paper).lerp(teal,g>.5?1:0))});W.tiles.instanceMatrix.needsUpdate=true;W.tiles.instanceColor.needsUpdate=true;W.m4.set(fmt(done))}
  // cistern
  const lv=st.tank/10;W.tank.scale.y=lv;W.tankTop.position.y=.6+lv+.02+.03*Math.sin(t*7)*st.spout;W.m5.set(Math.round(st.tank)+'%');
  W.spout.visible=st.spout>.01;{const top=11.5,bot=.6+lv;W.spout.scale.set(st.spout,top-bot,st.spout);W.spout.position.y=(top+bot)/2;W.spout.material.map.offset.x=-t*.62}
  // phone: one confirmed transaction roughly every 1.09 s (29M / year)
  W.coins.visible=W.ticks.visible=t>38&&t<52;if(t>35&&t<61.5){screen(t-38.4);for(let k=0;k<10;k++){const a0=t-(38.9+k*1.087),f=clamp(a0/3.2),on=a0>0&&f<1;const px=X.phone-4.6+f*13+1.2*Math.sin(f*3),py=8+2.6*Math.sin(f*Math.PI)-f*f*8.2,s=on?ss(0,.1,f)*ss(1,.9,f):.0001;
      q.setFromEuler(e.set(Math.PI/2,0,0));m.compose(v.set(px,py,-4.4+f*5.4),q,sc.setScalar(Math.max(.0001,s)));W.coins.setMatrixAt(k,m);q.identity();m.compose(v.set(px,py,-4.27+f*5.4),q,sc.setScalar(Math.max(.0001,s)));W.ticks.setMatrixAt(k,m)}W.coins.instanceMatrix.needsUpdate=W.ticks.instanceMatrix.needsUpdate=true}
  W.steps.forEach((G,k)=>{const s=st['s'+k];G.position.y=-G.userData.h*(1-s);G.visible=s>0.001});
  // nine palms of a hundred
  for(let k=0;k<9;k++){const f=ss(0,1,(st.gold*10-k)/1.2);W.grove.setColorAt(goldSet[k],col.copy(palmC).lerp(goldC,f).multiplyScalar(1+1.6*f))}W.grove.instanceColor.needsUpdate=true;
  // national network
  const far=ss(59.8,62.5,t);W.base.color.set(0x262b47);{const f=ss(61.6,62.9,t);W.terrain.material.transparent=f>0;W.terrain.material.opacity=1-f;W.terrain.castShadow=f<.3;W.terrain.visible=f<1;W.land.emissive.set(0xc79a78);W.land.emissiveIntensity=.2*f}
  for(const l of W.links){const f=clamp(st.net*4-(l.o-1));l.m.visible=f>0;l.m.geometry.setDrawRange(0,Math.floor(l.n*f/6)*6);l.pulse.visible=f>=1;if(f>=1){l.pulse.position.copy(l.crv.getPoint(((t*.55+l.o*.23)%1)))}}
  for(const k in W.nodes){const N=W.nodes[k],f=clamp((st.net*4-N.userData.o+.15)*3.2),s=f<=0?.001:1+.55*Math.sin(Math.PI*f);N.scale.setScalar(f<=0?.001:f*s);N.visible=far>.3}
  renderer.render(scene,cam);
  for(const k in pins){v.copy(W.nodes[k].position).project(cam);pins[k].style.transform=`translate(${(v.x+1)*960+20}px,${(1-v.y)*540-17}px)`;pins[k].style.opacity=clamp((st.net*4-W.nodes[k].userData.o)*3)}
}
window.seek=seek;window.DUR=DUR;
Promise.all(['800 40px Alexandria','600 40px Alexandria','400 40px Alexandria'].flatMap(f=>[document.fonts.load(f,'Oman 33'),document.fonts.load(f,'عُمان')])).then(()=>{
  for(const k of['m2','m4','m5','m6','m8']){const s=W[k].s;W[k].s=null;W[k].set(s)}W.redraw?.();
  const q=new URLSearchParams(location.search);if(q.has('render')){seek(0);window.ready=true;return}
  const stage=document.getElementById('stage'),fit=()=>{const s=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`translate(${(innerWidth-1920*s)/2}px,${(innerHeight-1080*s)/2}px) scale(${s})`};fit();addEventListener('resize',fit);seek(5);
  const b=document.createElement('button');b.id='play';b.textContent='Play';document.body.append(b);const au=new Audio('score.m4a');b.onclick=()=>{b.hidden=true;au.currentTime=0;au.play();const f=()=>{seek(au.currentTime);au.ended?b.hidden=false:requestAnimationFrame(f)};f()};window.ready=true});
