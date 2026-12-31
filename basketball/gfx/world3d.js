// Courts, neighbourhoods, the arena and interiors. Everything is generated; surfaces use CC0 Poly Haven scans.
import * as T from 'three'
import {Kit,rng,canvasTex} from './kit.js'
const {sin,cos,PI,max,min,abs,floor,hypot}=Math,TAU=PI*2
export const wind={value:0},gust={value:1},night={value:0},wet={value:0},netKick=[{value:0},{value:0}]
const M={}
let tx={}
export async function loadEnv(urls){
 await Promise.all(Object.entries(urls).map(async([k,u])=>{const im=new Image;im.src=u;await im.decode();const t=new T.Texture(im);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(k.endsWith('_d'))t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;tx[k]=t}))
 const std=(k,rep,rough,ns=1,o={})=>{const d=tx[k+'_d'].clone(),n=tx[k+'_n'].clone();for(const t of[d,n]){t.repeat.set(rep,rep);t.needsUpdate=true}return new T.MeshStandardMaterial({map:d,normalMap:n,normalScale:new T.Vector2(ns,ns),roughness:rough,vertexColors:true,...o})}
 M.plaster=std('plaster',.34,.93,1.2);M.adobe=std('adobe',.4,.95,1.5);M.paving=std('paving',.28,.86);M.herring=std('paver2',.42,.88,1.3);M.sand=std('sand',.12,.98,1.2);M.asphalt=std('asphalt',.2,.93)
 M.wood=std('wood',.55,.68,.8)
 M.plank=std('wood',.2,.5,.5)
 M.paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.62})
 M.metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.75})
 M.pole=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.75});M.pole.userData.cast=false
 M.gloss=new T.MeshStandardMaterial({vertexColors:true,roughness:.22,metalness:.2})
 M.cloth=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:T.DoubleSide})
 M.glow=new T.MeshStandardMaterial({vertexColors:true,emissive:'#fff',roughness:.5});M.glow.userData.cast=false
 M.glow.onBeforeCompile=s=>{s.uniforms.uNight=night;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uNight;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance=vColor.rgb*(.12+3.2*uNight);')}
 M.led=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});M.led.userData={cast:false}
}
const own=[] // textures made for the current set
const keep=t=>(own.push(t),t)
const ink='#26303f',cream='#ffeccb'
// A sheet of windows, doors and shopfronts. The night uniform lights the glass.
let facadeMat
const CELL={win:[0,0,.25,.5],arch:[.25,0,.5,.5],door:[.5,0,.75,.5],lattice:[.75,0,1,.5],shop:[0,.5,.5,1],kit:[.5,.5,1,1]}
function facade(){
 if(facadeMat)return facadeMat
 const paint=(em)=>canvasTex(1024,1024,(c,w,h)=>{
  const r=rng(7),q=(x,y,a,b,f)=>{c.fillStyle=f;c.fillRect(x,y,a,b)};q(0,0,w,h,em?'#000':'#6d4a35')
  const at=(k,f)=>{const [a,b,d,e]=CELL[k];c.save();c.beginPath();c.rect(a*w,(1-e)*h,(d-a)*w,(e-b)*h);c.clip();c.translate(a*w,(1-e)*h);f((d-a)*w,(e-b)*h);c.restore()}
  const glass=(x,y,a,b)=>{if(em){const g=c.createLinearGradient(0,y,0,y+b);g.addColorStop(0,'#ffc56e');g.addColorStop(1,'#e07a2c');c.fillStyle=g}else{const g=c.createLinearGradient(x,y,x+a,y+b);g.addColorStop(0,'#7fb0bd');g.addColorStop(.45,'#2f5566');g.addColorStop(.5,'#5b8b9b');g.addColorStop(1,'#1d3a4a');c.fillStyle=g}c.fillRect(x,y,a,b)}
  const wood=em?'#000':'#4e2f22',lit=em?'#000':'#8a5a38'
  at('win',(a,b)=>{q(0,0,a,b,em?'#000':'#e9dcc2');glass(22,22,a-44,b-44);for(let i=0;i<=3;i++)q(22+i*(a-52)/3,22,9,b-44,wood);for(let i=0;i<=5;i++)q(22,22+i*(b-52)/5,a-44,6,wood);if(!em){q(12,b-30,a-24,14,'#fff4dc')}})
  at('arch',(a,b)=>{q(0,0,a,b,em?'#000':'#f0dfbe');c.beginPath();c.moveTo(24,b-20);c.lineTo(24,a*.5);c.arc(a/2,a*.5,a/2-24,PI,0);c.lineTo(a-24,b-20);c.closePath();c.save();c.clip();glass(0,0,a,b);for(let i=-6;i<16;i++){c.strokeStyle=wood;c.lineWidth=5;c.beginPath();c.moveTo(i*34,0);c.lineTo(i*34+b,b);c.moveTo(i*34+a,0);c.lineTo(i*34+a-b,b);c.stroke()}c.restore();c.strokeStyle=lit;c.lineWidth=11;c.stroke()})
  at('door',(a,b)=>{q(0,0,a,b,em?'#000':'#e6cfa4');q(18,18,a-36,b-18,wood);for(const s of[0,1])for(let j=0;j<4;j++){const x=30+s*(a/2-20),y=34+j*118,ww=a/2-44;q(x,y,ww,102,lit);if(!em){c.strokeStyle='#d6a052';c.lineWidth=4;c.strokeRect(x+9,y+9,ww-18,84);c.beginPath();c.moveTo(x+ww/2,y+16);c.lineTo(x+ww-14,y+51);c.lineTo(x+ww/2,y+86);c.lineTo(x+14,y+51);c.closePath();c.stroke();c.fillStyle='#f3c264';for(const u of[14,ww-14])for(const v of[14,88]){c.beginPath();c.arc(x+u,y+v,5,0,7);c.fill()}}}if(!em){q(a/2-5,18,10,b,'#2d1a14');c.strokeStyle='#ffd27c';c.lineWidth=6;for(const s of[-1,1]){c.beginPath();c.arc(a/2+s*22,b*.55,11,0,7);c.stroke()}}})
  at('lattice',(a,b)=>{q(0,0,a,b,wood);for(let i=0;i<9;i++)for(let j=0;j<18;j++){const x=i*28+16,y=j*28+16;c.fillStyle=em?(r()<.8?'#ff9d45':'#8b4a18'):'#20303a';c.beginPath();for(let k=0;k<8;k++){const d=k%2?5:11;c.lineTo(x+d*cos(k*PI/4),y+d*sin(k*PI/4))}c.fill()}})
  const goods=(a,b,pal,shirt)=>{glass(0,0,a,b);if(em)c.globalAlpha=.75;for(let s=0;s<3;s++){const y=b*(.34+.28*s);if(shirt){for(let i=0;i<5;i++){const x=50+i*104,f=pal[(i+s)%pal.length];c.fillStyle=f;c.beginPath();c.moveTo(x-16,y-104);c.lineTo(x+16,y-104);c.lineTo(x+42,y-82);c.lineTo(x+30,y-60);c.lineTo(x+26,y-14);c.lineTo(x-26,y-14);c.lineTo(x-30,y-60);c.lineTo(x-42,y-82);c.fill();c.fillStyle='#fff';c.font='900 34px Arial';c.textAlign='center';c.fillText(String([7,11,23,8,4][i]),x,y-40)}}else for(let i=0;i<17;i++){const ht=38+r()*44;q(12+i*29,y-ht,24,ht,pal[floor(r()*pal.length)]);q(12+i*29,y-ht*.6,24,8,'#fff3d2')}if(!em)q(0,y,a,12,'#6e4129')}c.globalAlpha=1;for(let i=0;i<=3;i++)q(i*(a-14)/3,0,14,b,em?'#000':'#1d2a36');q(0,0,a,14,em?'#000':'#1d2a36');q(0,b-26,a,26,em?'#000':'#a04c32')}
  at('shop',(a,b)=>goods(a,b,['#e2643c','#f2b84e','#4f9d8c','#d8d5b4','#b34252','#77a94f']));at('kit',(a,b)=>goods(a,b,['#13878a','#c8443a','#e8b13e','#31507c'],true))
 })
 facadeMat=new T.MeshStandardMaterial({map:paint(false),emissiveMap:paint(true),emissive:'#fff',roughness:.5,vertexColors:true})
 facadeMat.onBeforeCompile=s=>{s.uniforms.uNight=night;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uNight;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=uNight*1.5;')}
 return facadeMat
}
const cellUV=k=>CELL[k]
// ---------------------------------------------------------------- foliage
let frondG,leafMat,trunkMat,dateMat,shrubMat
function swayed(m,k){m.onBeforeCompile=s=>{s.uniforms.uT=wind;s.uniforms.uG=gust;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT,uG;').replace('#include <begin_vertex>',`#include <begin_vertex>
 #ifdef USE_INSTANCING
 float ph=instanceMatrix[3].x*.7+instanceMatrix[3].z*1.3+float(gl_InstanceID)*.37;
 #else
 float ph=0.;
 #endif
 float w=${k};transformed.y+=sin(uT*1.7+ph)*.10*uG*w;transformed.x+=sin(uT*1.1+ph*1.7)*.12*uG*w;transformed.z+=cos(uT*1.4+ph)*.08*uG*w;`)};return m}
function foliage(){
 if(leafMat)return
 const leaf=canvasTex(512,256,(c,w,h)=>{c.clearRect(0,0,w,h);for(let s of[-1,1])for(let i=0;i<54;i++){const u=i/54,x=u*w*.95+6,l=(.24+.76*sin(min(1,u*1.25+.08)*PI)**.6)*h*.47,g=c.createLinearGradient(x,h/2,x+60,h/2+s*l);g.addColorStop(0,'#2e4f27');g.addColorStop(.6,'#5b7f35');g.addColorStop(1,'#a7b45a');c.fillStyle=g;c.beginPath();c.moveTo(x-5,h/2);c.quadraticCurveTo(x+22,h/2+s*l*.5,x+62,h/2+s*l);c.quadraticCurveTo(x+34,h/2+s*l*.42,x+8,h/2);c.fill()}c.fillStyle='#8f8a45';c.beginPath();c.moveTo(0,h/2-7);c.lineTo(w,h/2-1);c.lineTo(w,h/2+1);c.lineTo(0,h/2+7);c.fill()})
 leafMat=swayed(new T.MeshStandardMaterial({map:leaf,alphaTest:.4,side:T.DoubleSide,roughness:.75}),'uv.x*uv.x')
 leafMat.userData.depth=swayed(new T.MeshDepthMaterial({map:leaf,alphaTest:.4,depthPacking:T.RGBADepthPacking,side:T.DoubleSide}),'uv.x*uv.x')
 const g=frondG=new T.PlaneGeometry(1,1,9,2),p=g.attributes.position
 for(let i=0;i<p.count;i++){const u=p.getX(i)+.5,v=p.getY(i);const bend=1.05*u;p.setXYZ(i,2.6*sin(bend)/1.05*1.02,2.6*((cos(bend)-1)*1.15+.28*u)-abs(v)*.5*(.4+u*.5),v*1.25*(1-.15*u))}g.computeVertexNormals()
 trunkMat=new T.MeshStandardMaterial({map:canvasTex(256,256,(c,w,h)=>{const r=rng(3);c.fillStyle='#7a5a41';c.fillRect(0,0,w,h);for(let y=-1;y<9;y++)for(let x=0;x<7;x++){const a=x*w/6+(y%2?w/12:0),b=y*h/8;c.fillStyle=['#a27c57','#8a6546','#94704f'][floor(r()*3)];c.beginPath();c.moveTo(a-20,b+28);c.lineTo(a,b-4);c.lineTo(a+20,b+28);c.fill();c.strokeStyle='#3f2c20';c.lineWidth=3;c.stroke()}}),roughness:.95})
 dateMat=new T.MeshStandardMaterial({color:'#b5622a',roughness:.6})
 const sh=canvasTex(256,256,(c,w,h)=>{const r=rng(12);c.clearRect(0,0,w,h);for(let i=0;i<150;i++){const x=20+r()*216,y=h-r()*215*sin((x/w)*PI)-4;c.save();c.translate(x,y);c.rotate(r()*6);c.fillStyle=['#31542a','#47702f','#678a3a','#8fa54c'][floor(r()*4)];c.beginPath();c.ellipse(0,0,5+r()*6,13+r()*10,0,0,7);c.fill();c.restore()}for(let i=0;i<26;i++){c.fillStyle=r()<.5?'#e6467a':'#ff8f9e';c.beginPath();c.arc(40+r()*176,h-60-r()*110,6+r()*4,0,7);c.fill()}})
 shrubMat=swayed(new T.MeshStandardMaterial({map:sh,alphaTest:.45,side:T.DoubleSide,roughness:.85}),'uv.y*.5');shrubMat.userData.depth=swayed(new T.MeshDepthMaterial({map:sh,alphaTest:.45,depthPacking:T.RGBADepthPacking,side:T.DoubleSide}),'uv.y*.5')
}
function inst(root,g,m,list,cast=true){
 if(!list.length)return;const o=new T.InstancedMesh(g,m,list.length);list.forEach((q,i)=>o.setMatrixAt(i,q));o.castShadow=cast;o.receiveShadow=true;if(m.userData.depth)o.customDepthMaterial=m.userData.depth;o.frustumCulled=false;root.add(o);return o
}
const mat4=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),new T.Vector3(sx,sy,sz))
function grove(root,palms,shrubs,r){
 foliage();const F=[],D=[],S=[]
 const segs=9
 const trunks=[]
 for(const [x,z,k=1] of palms){
  const h=6.2*k,lx=(r()-.5)*.9*k,lz=(r()-.5)*.6*k,pts=[];for(let i=0;i<=segs;i++){const u=i/segs;pts.push(new T.Vector3(x+lx*u*u,h*u,z+lz*u*u))}
  const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts),segs,.17,9),p=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<p.count;i++){const q=pts[min(segs,floor(i/10))],u=i/p.count,w=(1.25-.4*u+(u<.1?(.1-u)*6:0))*(.85+.15*k);p.setX(i,q.x+(p.getX(i)-q.x)*w);p.setZ(i,q.z+(p.getZ(i)-q.z)*w);uv.setXY(i,uv.getY(i)*1.0,uv.getX(i)*h*.55)}
  g.computeVertexNormals();trunks.push(g)
  const X=x+lx,Z=z+lz,n=24
  for(let i=0;i<n;i++){const lay=i/n;F.push(mat4(X,h-.05,Z,0,i*2.4+r()*.4,.72-lay*1.25+(r()-.5)*.16,(.92+r()*.26)*(.8+.2*k)))}
  for(let i=0;i<5;i++)D.push(mat4(X+.42*cos(i*1.26),h-.55-r()*.2,Z+.42*sin(i*1.26),0,r()*3,0,.10,.24,.10))
 }
 for(const g of trunks){const o=new T.Mesh(g,trunkMat);o.castShadow=o.receiveShadow=true;root.add(o)}
 inst(root,frondG,leafMat,F);inst(root,new T.SphereGeometry(1,8,6),dateMat,D)
 for(const [x,z,s=1,y=0] of shrubs)for(let i=0;i<3;i++)S.push(mat4(x+(r()-.5)*.2,y+.42*s,z+(r()-.5)*.2,0,i*1.05+r()*.5,0,1.25*s,.9*s,1))
 inst(root,new T.PlaneGeometry(1,1),shrubMat,S)
}
// ---------------------------------------------------------------- architecture
const WALL=['#f7ead2','#f1dcb8','#f9f1e2','#eac79c','#f3e2c8','#e8bf92']
const signs={}
function sign(txt,bg,fg='#ffe8bd',w=1024,h=192){
 const k=txt+bg+w;return signs[k]??=(()=>{const m=new T.MeshStandardMaterial({map:canvasTex(w,h,(c)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle='#0002';for(let i=0;i<w;i+=22)c.fillRect(i,0,8,h);c.strokeStyle='#e8b35c';c.lineWidth=9;c.strokeRect(10,10,w-20,h-20);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font='bold '+h*.56+'px rim,Arial';c.fillText(txt,w/2,h*.52,w-150);c.fillStyle='#e8b35c';for(const x of[52,w-52]){c.beginPath();for(let i=0;i<16;i++){const d=i%2?13:24;c.lineTo(x+d*cos(i*PI/8),h/2+d*sin(i*PI/8))}c.fill()}}),roughness:.55,emissive:'#fff',emissiveIntensity:1});m.emissiveMap=m.map
  m.onBeforeCompile=s=>{s.uniforms.uNight=night;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uNight;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=uNight*.75;')};return m})()
}
function house(K,x,z,w,h,r,o={}){ // x = left edge, z = facade line facing +z
 const d=o.d||4.6,col=o.col||WALL[floor(r()*WALL.length)],mat=o.adobe?M.adobe:M.plaster,F=facade(),cx=x+w/2,trim=o.trim||'#fff8ea',band=o.band||['#b4714a','#8d5a45','#c98d57'][floor(r()*3)]
 K.box(mat,cx,0,z-d/2,w,h,d,col,0,'#d9b68c');K.box(mat,cx,0,z-d/2,w+.1,.55,d+.1,band)
 K.box(mat,cx,h-.42,z-d/2,w+.16,.16,d+.16,trim)
 // stepped parapet
 for(const [a,b,ww,dd] of[[cx,z-.09,w,.18],[cx,z-d+.09,w,.18],[x+.09,z-d/2,.18,d],[x+w-.09,z-d/2,.18,d]])K.box(mat,a,h,b,ww,.5,dd,col)
 const n=max(3,floor(w/.85));for(let i=0;i<n;i++){const u=x+(i+.5)*w/n;K.box(mat,u,h+.5,z-.09,w/n*.56,.24,.18,trim);K.box(mat,u,h+.74,z-.09,w/n*.26,.16,.18,trim)}
 for(const s of[x+.13,x+w-.13])K.box(mat,s,0,z+.04,.26,h+.2,.12,trim)
 const panel=(k,u,y,ww,hh,out=.05)=>{const Q=cellUV(k);K.box(mat,u,y-.09,z+out/2,ww+.26,hh+.2,out+.06,trim);K.quad(F,[u-ww/2,y,z+out+.035],[u+ww/2,y,z+out+.035],[u+ww/2,y+hh,z+out+.035],[u-ww/2,y+hh,z+out+.035],'#fff',Q)}
 const shop=o.shop
 if(shop){
  const Q=cellUV(shop==='kit'?'kit':'shop');K.box(M.paint,cx,0,z+.03,w-.3,2.75,.12,ink)
  const k=max(1,Math.round((w-1.6)/2.3)),ww=(w-1.7-.2*k)/k;for(let i=0;i<k;i++){const a=x+.35+i*(ww+.2);K.quad(F,[a,.35,z+.11],[a+ww,.35,z+.11],[a+ww,2.35,z+.11],[a,2.35,z+.11],'#fff',Q)}
  const dq=cellUV('door'),a=x+w-1.28;K.quad(F,[a,.02,z+.11],[a+1,.02,z+.11],[a+1,2.35,z+.11],[a,2.35,z+.11],'#fff',dq)
  const sg=sign(o.sign||'سوق البريمي',o.bg||'#1b5a60');K.box(M.paint,cx,2.72,z+.1,w-.2,.86,.18,ink);K.quad(sg,[x+.2,2.78,z+.2],[x+w-.2,2.78,z+.2],[x+w-.2,3.52,z+.2],[x+.2,3.52,z+.2],'#fff',[0,0,1,1])
  awning(K,x+.15,z+.1,w-.3,2.66,o.awn||'#c94f37')
 }else if(o.door!==false){panel('door',x+w*.28,.02,1.25,2.35,.08);K.box(mat,x+w*.28,0,z+.35,1.9,.14,.7,trim)}
 const floors=max(1,floor(h/3.1));for(let f=0;f<floors;f++){if(shop&&f===0)continue
  const m=max(1,floor(w/2.1));for(let i=0;i<m;i++){const u=x+(i+.5)*w/m;if(f===0&&!shop&&o.door!==false&&abs(u-x-w*.28)<1.4)continue;const kind=r()<.55?'arch':r()<.6?'lattice':'win';panel(kind,u,f*3.05+1.0,1.02,1.5);if(kind==='win'&&r()<.6){K.box(M.paint,u+.0,f*3.05+.38,z+.25,.86,.52,.34,'#e9e4d8');K.cyl(M.paint,u-.12,f*3.05+.64,z+.43,.19,.19,.02,'#47515c',{rx:PI/2,seg:16})}}}
 // roofscape
 if(r()<.7){const a=x+.9+r()*(w-1.8),b=z-d*.6;for(const [p,q] of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])K.box(M.metal,a+p,h,b+q,.06,.9,.06,'#56606a');K.cyl(M.paint,a,h+.9,b,.58,.58,1.05,r()<.5?'#f5f1e6':'#d9c9a7',{seg:18});K.cyl(M.paint,a,h+1.95,b,.58,.2,.2,'#cfc4ae',{seg:18})}
 if(r()<.55){const a=x+w-1,b=z-1.3;K.rod(M.metal,[a,h,b],[a,h+1,b],.035,'#8b939a');K.geo(M.paint,new T.SphereGeometry(.52,16,6,0,TAU,0,1),a,h+.72,b+.12,{col:'#e4e2da',rx:1.15,ry:.5})}
}
const stripes={}
function awning(K,x,z,w,y,col,out=1.05){
 const m=stripes[col]??=(()=>{const q=new T.MeshStandardMaterial({map:canvasTex(256,64,(c,W,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#fff1d4':col;c.fillRect(i*32,0,32,H)}c.fillStyle='#0003';c.fillRect(0,0,W,5)}),roughness:.9,side:T.DoubleSide,vertexColors:true});return q})()
 const u=w/1.6;K.quad(m,[x,y-.42,z+out],[x+w,y-.42,z+out],[x+w,y,z],[x,y,z],'#fff',[0,.2,u,1])
 const n=floor(w/.4);for(let i=0;i<n;i++){const a=x+i*w/n,b=a+w/n;K.quad(m,[a+.02,y-.64,z+out],[b-.02,y-.64,z+out],[b,y-.42,z+out],[a,y-.42,z+out],i%2?'#efe3cc':'#e0d6c4',[i/n*u,0,(i+1)/n*u,.2])}
 for(const s of[x+.06,x+w-.06])K.rod(M.metal,[s,y-.95,z],[s,y-.42,z+out],.02,'#3b3f47')
}
function bench(K,x,z,ry=0){
 const c=cos(ry),s=sin(ry),p=(a,b)=>[x+a*c+b*s,z-a*s+b*c]
 for(const a of[-.78,.78]){const [u,v]=p(a,0);K.box(M.metal,u,0,v,.07,.46,.48,'#343c49',ry);const [e,f]=p(a,-.22);K.box(M.metal,e,.4,f,.07,.52,.05,'#343c49',ry)}
 for(let i=0;i<4;i++){const [u,v]=p(0,-.2+i*.135);K.box(M.wood,u,.45,v,1.95,.045,.115,'#d28c55',ry)}
 for(let i=0;i<3;i++){const [u,v]=p(0,-.25);K.box(M.wood,u,.58+i*.13,v,1.95,.105,.035,'#c67f49',ry)}
}
function planter(K,x,z,w=1.5,d=.62,col='#c9774f'){K.box(M.plaster,x,0,z,w,.46,d,col);K.box(M.plaster,x,.42,z,w+.1,.07,d+.1,'#f3dcb0');K.box(M.sand,x,.44,z,w-.1,.06,d-.1,'#5d3c2b')}
function lamp(K,x,z,dir=1,glow){
 K.cyl(M.metal,x,0,z,.16,.12,.4,'#2b3644');K.cyl(M.metal,x,.4,z,.07,.05,4.4,'#2b3644');K.rod(M.metal,[x,4.75,z],[x+dir*.95,5.0,z],.04,'#2b3644');K.box(M.metal,x+dir*1.05,4.93,z,.62,.1,.26,'#2b3644');K.box(M.glow,x+dir*1.05,4.895,z,.52,.035,.2,'#ffe2a0');glow.push([x+dir*1.05,4.85,z])
}
function floodlight(K,x,z,glow){
 K.cyl(M.pole,x,0,z,.2,.16,.6,'#33404f');K.cyl(M.pole,x,.6,z,.11,.07,7.6,'#4a5868');const s=x<0?1:-1,k=z<0?1:-1
 K.box(M.pole,x+s*.1,8.1,z,.14,.12,1.7,'#33404f');for(const o of[-.6,0,.6]){K.box(M.pole,x+s*.22,7.95,z+o,.3,.42,.46,'#2a3441');K.box(M.glow,x+s*.38,7.99,z+o,.03,.34,.38,'#fff4d6');glow.push([x+s*.45,8.15,z+o,1.5])}
}
function crate(K,x,z,fruit,r){K.box(M.wood,x,0,z,.92,.62,.66,'#b5703f');K.box(M.wood,x,.62,z,.98,.05,.72,'#dba066');for(let i=0;i<16;i++)K.geo(M.gloss,new T.SphereGeometry(.085,8,6),x-.36+r()*.72,.7+r()*.05,z-.24+r()*.48,{col:fruit})}
function parasol(K,x,z,col){K.cyl(M.metal,x,0,z,.03,.03,2.4,'#dcd6c8');for(let i=0;i<10;i++){const a=i*TAU/10,b=a+TAU/10;K.quad(M.cloth,[x+1.3*cos(b),2.12,z+1.3*sin(b)],[x+1.3*cos(a),2.12,z+1.3*sin(a)],[x,2.62,z],[x,2.62,z],i%2?'#fff0d0':col)}}
function table(K,x,z){K.cyl(M.metal,x,0,z,.24,.05,.05,'#39424d');K.cyl(M.metal,x,0,z,.035,.035,.72,'#39424d');K.cyl(M.wood,x,.72,z,.42,.42,.04,'#d99a5c',{seg:22});for(const s of[-1,1]){K.cyl(M.wood,x+s*.72,.4,z+.1,.2,.2,.05,'#a5613a');for(let i=0;i<3;i++)K.rod(M.metal,[x+s*.72+.13*cos(i*2.1),.4,z+.1+.13*sin(i*2.1)],[x+s*.72+.19*cos(i*2.1),0,z+.1+.19*sin(i*2.1)],.014,'#39424d')}for(const [a,b] of[[-.14,.05],[.15,-.08]]){K.cyl(M.gloss,x+a,.76,z+b,.035,.045,.1,'#fdf6e6',{seg:12});K.cyl(M.gloss,x+a,.855,z+b,.04,.04,.004,'#9c5a30',{seg:12})}}
function car(col){
 const K=new Kit,g=new T.Group,s=new T.Shape;s.moveTo(-2.1,.42);s.lineTo(-2.12,.88);s.quadraticCurveTo(-2,1.02,-1.55,1.06);s.lineTo(-.95,1.52);s.quadraticCurveTo(.1,1.66,.75,1.5);s.lineTo(1.3,1.06);s.quadraticCurveTo(2.05,.98,2.12,.78);s.lineTo(2.12,.42);s.lineTo(-2.1,.42)
 K.geo(M.gloss,new T.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:true,bevelSize:.07,bevelThickness:.09,bevelSegments:3}),0,0,-.8,{col})
 for(const z of[-.905,.905]){K.quad(M.gloss,z>0?[-1.28,1.08,z]:[1.02,1.08,z],z>0?[1.02,1.08,z]:[-1.28,1.08,z],z>0?[.66,1.42,z]:[-.86,1.42,z],z>0?[-.86,1.42,z]:[.66,1.42,z],'#182635');for(const x of[-1.32,1.32]){K.cyl(M.paint,x,.34-.12,z*.95,.34,.34,.24,'#15181d',{rx:PI/2,seg:18});K.cyl(M.metal,x,.34-.13,z*1.0,.2,.2,.26,'#c2c8cd',{rx:PI/2,seg:12})}}
 K.quad(M.gloss,[1.36,1.1,.72],[1.36,1.1,-.72],[.86,1.5,-.62],[.86,1.5,.62],'#22364a');K.quad(M.gloss,[-1.62,1.1,-.72],[-1.62,1.1,.72],[-1.06,1.5,.62],[-1.06,1.5,-.62],'#22364a')
 for(const z of[-.6,.6]){K.box(M.glow,2.17,.68,z,.05,.14,.34,'#fff1c4');K.box(M.glow,-2.15,.74,z,.05,.13,.3,'#ff4030')}K.finish(g);return g
}
function fort(K,x,z,r){
 const col='#d99d68',top='#e8b885';K.box(M.adobe,x,0,z-1.6,13,4.4,3.2,col);for(let i=0;i<16;i++)K.box(M.adobe,x-6.1+i*.82,4.4,z-.15,.5,.62,.3,top)
 for(const s of[-6.5,6.5]){K.cyl(M.adobe,x+s,0,z-1,2.35,1.95,6.2,col,{seg:28,uv:[13,6]});K.cyl(M.adobe,x+s,6.2,z-1,2.1,2.1,.25,top,{seg:28,uv:[13,1]});for(let i=0;i<14;i++){const a=i*TAU/14;K.box(M.adobe,x+s+1.9*cos(a),6.45,z-1+1.9*sin(a),.5,.62,.32,top,-a+PI/2)}for(let i=0;i<5;i++){const a=.35+i*.6;K.box(M.paint,x+s+2.03*cos(a),4.7,z-1+2.03*sin(a),.16,.75,.16,'#3a2620',-a+PI/2)}K.rod(M.metal,[x+s,6.4,z-1],[x+s,9.2,z-1],.04,'#d8d4c8')}
 const Q=cellUV('door');K.box(M.adobe,x,0,z+.12,3.6,4.1,.35,top);K.quad(facade(),[x-1.15,.02,z+.32],[x+1.15,.02,z+.32],[x+1.15,3.1,z+.32],[x-1.15,3.1,z+.32],'#fff',Q);for(const a of[-4,-2.7,2.7,4])K.box(M.paint,x+a,2.4,z+.01,.2,.9,.06,'#3a2620')
}
// ---------------------------------------------------------------- hoops
const ringG=new T.TorusGeometry(.235,.0115,10,44)
let boardMat,netMat
export function hoop(side,indoor,district){
 const g=new T.Group,K=new Kit,pad=indoor?'#123c63':['#1f6f72','#a24a3a','#2f6b50','#3a4a7c','#2b5a88','#6c426a'][district]||'#1f6f72',col=indoor?'#202b3b':'#33404e'
 K.box(M.paint,2.55,0,0,1.15,.95,1.05,pad);K.box(M.metal,2.55,0,0,1.75,.12,1.3,'#1b2430');K.box(M.paint,2.55,.5,0,1.16,.1,1.06,'#f2a64e')
 K.box(M.paint,2.05,.95,0,.32,1.7,.44,pad);K.rod(M.metal,[2.25,.9,0],[2.05,2.75,0],.13,col,14);K.rod(M.metal,[2.05,2.7,0],[.5,3.45,0],.1,col,12);K.rod(M.metal,[2.62,.9,0],[1.7,3.05,0],.055,col)
 for(const s of[-.42,.42]){K.rod(M.metal,[1.1,3.16,0],[.5,3.0,s],.035,col);K.rod(M.metal,[1.1,3.3,0],[.5,3.8,s],.035,col)}
 // rim 12.4, board 12.86 -> local x: rim centre 0, board .46
 K.box(M.metal,.36,3.0,0,.2,.12,.18,'#d2491f');K.box(M.paint,.5,2.86,0,.07,.07,1.84,pad)
 K.finish(g);const post=g.children.slice()
 g.userData.fade=v=>{const now=g.userData.f??1,u=now+(v-now)*.16;if(abs(u-now)<.002)return;g.userData.f=u;for(const m of post){const s=m.userData.solid??=m.material,q=m.userData.ghost??=Object.assign(s.clone(),{transparent:true,depthWrite:false});q.opacity=u;m.material=u>.97?s:q}}
 boardMat??=new T.MeshPhysicalMaterial({map:canvasTex(1024,600,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='rgba(214,236,242,.30)';c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,w,h);g.addColorStop(.2,'#fff0');g.addColorStop(.3,'#ffffff55');g.addColorStop(.42,'#fff0');g.addColorStop(.5,'#ffffff30');g.addColorStop(.56,'#fff0');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=30;c.strokeRect(15,15,w-30,h-30);c.strokeStyle='#e0532c';c.lineWidth=17;c.strokeRect(w/2-168,h-300,336,254)}),transparent:true,roughness:.08,metalness:0,side:T.DoubleSide,envMapIntensity:1.5,depthWrite:false})
 const b=new T.Mesh(new T.BoxGeometry(.035,1.06,1.82),boardMat);b.position.set(.46,3.43,0);b.castShadow=true;b.renderOrder=3;g.add(b)
 for(const [y,z,a,d] of[[2.9,0,.05,1.86],[3.96,0,.05,1.86],[3.43,-.91,1.1,.04],[3.43,.91,1.1,.04]]){const f=new T.Mesh(new T.BoxGeometry(.06,a,d),metalOne());f.position.set(.46,y,z);g.add(f)}
 const r=new T.Mesh(ringG,rimMat());r.rotation.x=PI/2;r.scale.setScalar(.98);r.position.set(0,3.05,0);r.castShadow=true;g.add(r)
 netMat??=[0,1].map(i=>{const m=new T.MeshStandardMaterial({map:canvasTex(512,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=7;c.lineCap='round';for(let k=-4;k<16;k++)for(const s of[-1,1]){c.beginPath();for(let j=0;j<=16;j++){const v=j/16;c.lineTo((k+.5+s*v*2.0)*w/12,v*h)}c.stroke()}c.lineWidth=8;c.beginPath();c.moveTo(0,h-4);c.lineTo(w,h-4);c.stroke()}),alphaTest:.35,side:T.DoubleSide,roughness:.9,emissive:'#fff',emissiveIntensity:.08})
  m.onBeforeCompile=s=>{s.uniforms.uN=netKick[i];s.uniforms.uT=wind;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uN,uT;').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat q=1.-uv.y;transformed.xz*=1.-.45*uN*q*(1.-q)*sin(q*6.+uT*14.);transformed.y-=q*uN*.20-uN*uN*.12*q*sin(uT*22.);transformed.x+=q*(.05*uN*sin(uT*17.)+.012*sin(uT*2.));')};return m})
 const n=new T.CylinderGeometry(.228,.125,.44,24,8,true),N=new T.Mesh(n,netMat[side>0?1:0]);N.position.y=2.825;N.castShadow=true;N.frustumCulled=false;g.add(N)
 g.position.set(side*12.4,0,0);if(side<0)g.rotation.y=PI;return g
}
let _r,_m;const rimMat=()=>_r??=new T.MeshStandardMaterial({color:'#ee4b1c',roughness:.35,metalness:.35}),metalOne=()=>_m??=new T.MeshStandardMaterial({color:'#e9edf0',roughness:.4,metalness:.5})
// ---------------------------------------------------------------- playing surfaces
function lines(c,{paint,line,key}){
 c.strokeStyle=line;c.lineWidth=.06
 const arc=(x,y,r,a=0,b=TAU)=>{c.beginPath();c.arc(x,y,r,a,b);c.stroke()}
 for(const s of[-1,1]){c.save();c.scale(s,1);c.fillStyle=paint;c.fillRect(8.2,-2.45,5.8,4.9);if(key)key(c);c.strokeRect(8.2,-2.45,5.8,4.9);for(let i=0;i<4;i++)for(const b of[-1,1]){c.beginPath();c.moveTo(9.25+i*.94,b*2.45);c.lineTo(9.25+i*.94,b*2.72);c.stroke()}
  arc(8.2,0,1.8,PI/2,PI*1.5);c.setLineDash([.3,.26]);arc(8.2,0,1.8,-PI/2,PI/2);c.setLineDash([]);arc(12.4,0,1.25,PI/2,PI*1.5)
  const th=Math.asin(6.59/6.75);c.beginPath();c.moveTo(14,6.59);c.lineTo(12.4-6.75*cos(th),6.59);c.arc(12.4,0,6.75,PI-th,PI+th);c.lineTo(14,-6.59);c.stroke();c.restore()}
 c.strokeRect(-14,-7.5,28,15);c.beginPath();c.moveTo(0,-7.5);c.lineTo(0,7.5);c.stroke()
}
function ballMark(c,r,fill){c.fillStyle=fill;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.strokeStyle='#1b2634';c.lineWidth=r*.055;c.stroke();c.beginPath();c.moveTo(-r,0);c.lineTo(r,0);c.moveTo(0,-r);c.lineTo(0,r);c.stroke();for(const s of[-1,1]){c.beginPath();c.arc(s*r*1.35,0,r*.95,s>0?PI*.72:-PI*.28,s>0?PI*1.28:PI*.28);c.stroke()}}
const districts=['حماسة','سوق البريمي','الخضراء','ساحة الخندق','صعراء','حارة القاضي']
function outdoorFloor(root,{area,restored},res){
 const base=restored?['#1f7a7e','#b4543f','#2f7a58','#3b4f8c','#2867a3','#70456e'][area]:'#8a9d97',paint=restored?['#e2653a','#2a7d85','#efa23f','#ee7040','#f0b040','#3f9b90'][area]:'#b98068',apron=restored?['#154c57','#5e2c2e','#1c4a3c','#26305a','#17406a','#43294a'][area]:'#71817e'
 const W=30.1,H=17.1,k=res/W,h=Math.round(H*k),r=rng(565)
 const tex=keep(canvasTex(res,h,c=>{c.scale(k,k);c.translate(W/2,H/2);c.fillStyle=apron;c.fillRect(-W/2,-H/2,W,H);c.fillStyle=base;c.fillRect(-14,-7.5,28,15)
  lines(c,{paint,line:'#fff6de',key:q=>{q.save();q.globalAlpha=.16;q.strokeStyle='#fff';q.lineWidth=.05;for(let i=0;i<6;i++){q.beginPath();q.arc(14,0,1+i*1.1,PI/2,PI*1.5);q.stroke()}q.restore()}})
  c.fillStyle=apron;c.beginPath();c.arc(0,0,1.9,0,7);c.fill();c.strokeStyle='#fff6de';c.stroke();c.strokeStyle='#f3b25e';c.lineWidth=.035;c.beginPath();c.arc(0,0,1.7,0,7);c.stroke();c.fillStyle='#f6c274';c.beginPath();for(let i=0;i<16;i++){const q=i%2?1.02:1.55;c.lineTo(q*cos(i*PI/8),q*sin(i*PI/8))}c.fill();ballMark(c,.9,paint)
  if(restored){c.fillStyle='#ffe0a0';c.textAlign='center';c.textBaseline='middle';c.save();c.scale(.01,.01);c.font='bold 62px rim,Arial';for(const y of[-7.98,7.98])c.fillText(districts[area]+'   ◆   فوق السلة   ◆   '+districts[area],0,y*100);c.restore()
   for(const y of[-7.98,7.98])for(const s of[-1,1])for(let i=0;i<9;i++){c.strokeStyle=i%3?'#ffffff50':'#ffb95e';c.lineWidth=.08;const x=s*(5.6+i*.85);c.beginPath();c.moveTo(x,y-.22);c.lineTo(x+s*.22,y);c.lineTo(x,y+.22);c.stroke()}}
  // wear: scuffs, sun-bleaching, grain, tile joints
  for(let i=0;i<260;i++){c.strokeStyle=i%2?'#1a13241c':'#ffffff18';c.lineWidth=.012+r()*.02;c.beginPath();c.arc((i%2?10:-10)+(r()-.5)*8,(r()-.5)*11,.2+r()*.5,r()*6,r()*2+6);c.stroke()}
  for(let i=0;i<40;i++){const x=(r()-.5)*28,y=(r()-.5)*15,q=c.createRadialGradient(x,y,0,x,y,1.5+r()*3);q.addColorStop(0,i%2?'#ffffff12':'#0a102016');q.addColorStop(1,'#0000');c.fillStyle=q;c.fillRect(x-5,y-5,10,10)}
  c.fillStyle='#0e1a2420';for(let x=-15;x<=15;x+=.5)c.fillRect(x,-H/2,.012,H);for(let y=-8.5;y<=8.5;y+=.5)c.fillRect(-W/2,y,W,.012)
  for(let i=0;i<9000;i++){c.fillStyle=r()<.5?'#00000014':'#ffffff14';c.fillRect((r()-.5)*W,(r()-.5)*H,.03,.03)}
  if(!restored){const crack=(x,y,a,n,w)=>{for(let j=0;j<n;j++){const l=.08+r()*.16;a+=(r()-.5)*.95;const X=x+l*cos(a),Y=y+l*sin(a);for(const [q,f] of[[2.2,'#d8d2c030'],[1,'#20262ae0']]){c.strokeStyle=f;c.lineWidth=w*q*(1-j/n*.7);c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}x=X;y=Y;if(n>8&&r()<.14)crack(x,y,a+(r()<.5?-1:1)*(.6+r()*.6),floor(n*.4),w*.6)}};c.lineCap='round';for(let i=0;i<15;i++)crack((r()-.5)*27,(r()-.5)*14,r()*6.3,10+floor(r()*16),.022+r()*.016)}
  if(!restored)for(let i=0;i<30;i++){const x=(r()-.5)*28,y=(r()-.5)*15;c.save();c.translate(x,y);c.scale(1,.6);const q=c.createRadialGradient(0,0,0,0,0,1.2);q.addColorStop(0,'#d9bd9430');q.addColorStop(1,'#d9bd9400');c.fillStyle=q;c.scale(2+r()*2,1);c.fillRect(-2,-2,4,4);c.restore()}
 }))
 const m=reflective(new T.MeshStandardMaterial({map:tex,roughness:.62,envMapIntensity:.9}),'wet'),f=new T.Mesh(new T.PlaneGeometry(W,H),m);f.rotation.x=-PI/2;f.position.y=.012;f.receiveShadow=true;root.add(f);own.push(m,f.geometry);return f
}
// Screen-space planar reflection, sampled with a small blur that grows with distance from the contact point.
export const mirror={value:null},mirrorOn={value:0},screen={value:new T.Vector2(1,1)}
function reflective(m,kind){
 m.onBeforeCompile=s=>{s.uniforms.uMir=mirror;s.uniforms.uMOn=mirrorOn;s.uniforms.uScr=screen;s.uniforms.uWet=wet;s.uniforms.uT=wind
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uMir;uniform float uMOn,uWet,uT;uniform vec2 uScr;float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}')
  .replace('#include <roughnessmap_fragment>',kind==='wood'?'float roughnessFactor=.24+.10*ns(vMapUv*90.);':'float pud=smoothstep(.46,.60,ns(vMapUv*vec2(11.,7.))*.7+ns(vMapUv*vec2(37.,23.))*.3)*uWet;float roughnessFactor=mix(roughness,.34,uWet);roughnessFactor=mix(roughnessFactor,.05,pud);diffuseColor.rgb*=1.-.38*uWet-.12*pud;')
  .replace('#include <opaque_fragment>',`if(uMOn>.5){vec2 q=gl_FragCoord.xy/uScr;vec3 a=vec3(0.);float w=0.;for(int i=-2;i<=2;i++)for(int j=-1;j<=1;j++){vec2 o=vec2(float(j)*.0016,float(i)*.0032);vec4 t=texture2D(uMir,q+o);a+=t.rgb*t.a;w+=t.a;}w/=15.;a/=15.;float k=${kind==='wood'?'.40':'(.10+.75*pud)*uWet'};float fr=.35+.65*pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.);outgoingLight=mix(outgoingLight,a/max(w,.001),w*k*fr*1.25);}
  #include <opaque_fragment>`)}
 m.customProgramCacheKey=()=>'refl'+kind;return m
}
function woodFloor(root,res){
 const W=36,H=21,k=res/W,h=Math.round(H*k),r=rng(23425)
 const tex=keep(canvasTex(res,h,c=>{c.scale(k,k);c.translate(W/2,H/2);c.fillStyle='#10304c';c.fillRect(-W/2,-H/2,W,H)
  c.save();c.beginPath();c.rect(-15.4,-8.9,30.8,17.8);c.clip();for(let i=-60;i<60;i++)for(let j=-9+r()*2;j<10;j++){c.fillStyle='hsl('+(28+r()*7)+' '+(52+r()*10)+'% '+(58+r()*13)+'%)';c.fillRect(j*2,i*.152,2,.152);c.fillStyle='#5b301a38';c.fillRect(j*2,i*.152,2,.010);c.fillRect(j*2,i*.152,.012,.152);c.fillStyle='#8a4f2618';for(let q=0;q<3;q++)c.fillRect(j*2+r(),i*.152+r()*.14,.3+r()*.9,.006)}c.restore()
  c.fillStyle='#10304c';for(const [a,b,d,e] of[[-15.4,-8.9,30.8,1.4],[-15.4,7.5,30.8,1.4],[-15.4,-8.9,1.4,17.8],[14,-8.9,1.4,17.8]])c.fillRect(a,b,d,e)
  lines(c,{paint:'#0e7c7b',line:'#fffaf0'});c.fillStyle='#10304c';c.beginPath();c.arc(0,0,1.85,0,7);c.fill();c.strokeStyle='#fffaf0';c.lineWidth=.06;c.stroke();c.strokeStyle='#f5a344';c.lineWidth=.05;c.beginPath();c.arc(0,0,1.62,0,7);c.stroke();ballMark(c,1.05,'#ef8a3c')
  c.save();c.scale(.01,.01);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffe6b5';c.font='bold 88px rim,Arial';c.fillText('دوري الحواير    ◆    البريمي',0,822);c.font='900 84px Arial';c.fillText('B U R A I M I    H O O P S',0,-820);for(const s of[-1,1]){c.save();c.translate(s*1472,0);c.rotate(-s*PI/2);c.font='900 92px Arial';c.fillText('ABOVE THE RIM',0,0);c.restore()}c.restore()
 }))
 const m=reflective(new T.MeshStandardMaterial({map:tex,roughness:.3,envMapIntensity:.5}),'wood'),f=new T.Mesh(new T.PlaneGeometry(W,H),m);f.rotation.x=-PI/2;f.position.y=.012;f.receiveShadow=true;root.add(f);own.push(m,f.geometry);return f
}
// ---------------------------------------------------------------- sets
export function clearSet(root){
 root.traverse(o=>{if(o.isMesh&&!o.userData.keep){if(![frondG,ringG].includes(o.geometry))o.geometry.dispose();o.isInstancedMesh&&o.dispose()}});root.clear();for(const x of own)x.dispose();own.length=0
}
export function courtSet(root,o,res){
 const r=rng(99+o.area*7),K=new Kit,glow=[],{area,culture,restored}=o,out={glow,cars:[]}
 const tint=['#e9c79a','#deb088','#d8c79a','#e2b98a','#d6c6ae','#dcb8a2'][area]
 K.quad(M.sand,[-90,-.05,60],[90,-.05,60],[90,-.05,-70],[-90,-.05,-70],'#efc794')
 K.quad(M.paving,[-18.2,.0,11.4],[18.2,.0,11.4],[18.2,.0,-11.9],[-18.2,.0,-11.9],tint);K.quad(M.herring,[-34,-.012,-10.2],[42,-.012,-10.2],[42,-.012,-13.2],[-34,-.012,-13.2],'#d9a67c')
 for(const [x0,x1,z0,z1] of[[-60,60,12.6,18.2],[-25,-19.4,-60,60],[19.2,24.6,-60,60]])K.quad(M.asphalt,[x0,-.02+(z0>0&&x0<-50?.004:0),z1],[x1,-.02+(x0<-50?.004:0),z1],[x1,-.02+(x0<-50?.004:0),z0],[x0,-.02+(x0<-50?.004:0),z0],'#8c8d94')
 for(let i=-18;i<19;i++)if(i%2)K.box(M.paint,i*2.4,-.03,15.4,1.3,.035,.12,'#f3e7cb')
 for(let i=-18;i<18;i++){K.box(M.paint,i+.5,0,11.55,.99,.15,.3,i%2?'#f0b23f':'#2c343f');K.box(M.paint,18.3,0,i*.64+.3,.3,.15,.62,i%2?'#f0b23f':'#2c343f')}
 out.floor=outdoorFloor(root,o,res)
 // north row
 const row=[[0,6.2,4.1,{shop:1,sign:'كرك الحارة',bg:'#1d4d5c',awn:'#d0503a'}],[6.5,6.9,4.4,{shop:1,sign:'بقالة الواحة',bg:'#1c6a5a',awn:'#2f8d80'}],[13.7,5.4,7.4,area===1?{shop:'kit',sign:'سوق البريمي',bg:'#7a3038'}:{}]]
 for(const [x,w,h,q] of row)house(K,x,-13.1,w,h,r,q)
 for(let i=0;i<4;i++)house(K,20.5+i*5.8,-13.1,5.6,r()<.5?7.2:4.2,r,area===1?{shop:1,sign:['عطور الواحة','ذهب البريمي','توابل السوق','مخبز الفجر'][i],bg:['#6b2f45','#7a5a24','#8a4326','#30505f'][i],awn:['#8e3b58','#c59336','#c25a2e','#3a7f86'][i]}:{})
 if(area===3)fort(K,-7.6,-15.4,r);else if(area!==2){house(K,-6,-13.1,5.6,4.3,r,area===1?{shop:1,sign:'سوق البريمي',bg:'#8a3b2c'}:{});K.box(M.plaster,-12.2,0,-12.8,12,1.7,.32,'#f0cf9c');K.box(M.plaster,-12.2,1.7,-12.8,12.1,.12,.44,'#fff3da')}
 for(let i=-6;i<9;i++)house(K,i*6.2-3,-23-r()*2,6,4.2+r()*5.2,r,{door:false});for(let i=-5;i<9;i++)house(K,i*7.6,-34-r()*4,7.2,5+r()*7,r,{door:false})
 const S=new Kit;for(let i=0;i<8;i++)house(S,i*6.2-26,0,5.9,i<1?3.9:4+r()*4,r,{});const west=new T.Group;S.finish(west);west.rotation.y=PI/2;west.position.set(-26.5,0,0);west.updateMatrixWorld();west.children.forEach(c=>c.matrixAutoUpdate=false);root.add(west)
 if(area===3){K.box(M.adobe,-17.5,0,-12.6,3,1.8,.5,'#d99d68')}
 // sideline furniture
 for(let i=-8;i<9;i+=4)bench(K,i,10.5,PI)
 for(const x of[-10.4,-6,-2,2,6,10.4])planter(K,x,10.85)
 const shrubs=[-10.4,-6,-2,2,6,10.4].flatMap(x=>[[x-.4,10.85,.8,.42],[x+.4,10.85,.75,.42]])
 for(const [x,z] of[[-15.6,-8.8],[-15.6,9.2],[16.4,-9.2]])floodlight(K,x,z,glow)
 for(const x of[-9,9])lamp(K,x,-11.1,1,glow)
 for(const s of[-1,1])for(let i=0;i<3;i++){const x=s*(4.2+i*3.6);K.rod(M.metal,[x-1.7,.0,-9.2],[x-1.7,1.05,-9.2],.035,'#30404e');K.rod(M.metal,[x+1.7,0,-9.2],[x+1.7,1.05,-9.2],.035,'#30404e');for(const y of[.35,.7,1.05])K.rod(M.metal,[x-1.7,y,-9.2],[x+1.7,y,-9.2],.022,'#30404e')
  if(culture>=36){const a=[['دوري الحواير','#c8482f'],['فوق السلة','#15586a'],['كرك الحارة','#8a3a40']][i];K.quad(sign(a[0],a[1]),[x-1.62,.1,-9.12],[x+1.62,.1,-9.12],[x+1.62,.98,-9.12],[x-1.62,.98,-9.12],'#fff',[0,0,1,1]);K.quad(sign(a[0],a[1]),[x+1.62,.1,-9.16],[x-1.62,.1,-9.16],[x-1.62,.98,-9.16],[x+1.62,.98,-9.16],'#fff',[0,0,1,1])}}
 for(const x of[1.3,4.9]){table(K,x,-11.5)};parasol(K,3.1,-11.4,'#d9603a')
 for(let i=0;i<5;i++)crate(K,7.2+i*1.12,-12.3,['#f2703c','#f5b93f','#8fae46','#cc3f33','#e0d04e'][i],r)
 if(area===1)for(let i=0;i<4;i++){const z=-6.5+i*3;parasol(K,-17.1,z,['#c9482f','#2f8d80','#d08a2c','#6b3a6d'][i]);crate(K,-17.3,z,['#cb4e39','#df9131','#749839','#f9c248'][i],r);crate(K,-16.5,z,['#f9c248','#749839','#cb4e39','#df9131'][i],r)}
 if(area===2)for(let i=-14;i<=14;i+=4){planter(K,i,-10.4,2,.7,'#b98a5a');shrubs.push([i-.5,-10.4,1,.42],[i+.5,-10.4,1,.42])}
 if(culture>=56){const m=['#fff0cf','#f0753c','#1f9f95'];for(const [a,b] of[[-15,-1],[1,15.2]]){let q=null;for(let i=0;i<=26;i++){const f=i/26,x=a+(b-a)*f,y=4.6-1.1*sin(f*PI);if(q){K.rod(M.paint,q,[x,y,-10],.012,'#40332c',4);K.quad(M.cloth,[q[0]+.05,q[1]-.02,-10],[x-.05,y-.02,-10],[(x+q[0])/2,y-.4,-10],[(x+q[0])/2,y-.4,-10],m[i%3])}q=[x,y,-10]}for(const x of[a,b])K.cyl(M.wood,x,0,-10,.06,.05,4.7,'#8a5a38')}}
 for(let i=0;i<9;i++)shrubs.push([-16.5+r()*2,-11.5+r()*.6,.9+r()*.5]);
 const palms=[[-16.9,-5,.95],[-11,-11.2,1.05],[-4.6,-11.4,.9],[6.3,-11.9,1.25],[17.2,-6.6,1.0],[-17.2,5.2,.9],[19,-10.9,1.1],[25.6,-4,1],[25.8,6,.95],[-19,-10.4,1.15]]
 if(area===2)for(let i=0;i<16;i++)palms.push([-17+i*1.15+r(),-13.5-r()*6,.85+r()*.6])
 for(let i=0;i<8;i++)palms.push([-17+i*5+r(),19.6+r()*1.5,.55])
 for(let i=0;i<9;i++)palms.push([-30+i*8+r()*3,-20-r()*1.2,1.2+r()*.4])
 for(const [x,z] of palms.slice(0,6)){K.box(M.plaster,x,0,z,1.5,.34,1.5,'#c98058');K.box(M.plaster,x,.3,z,1.6,.08,1.6,'#f5dcae');shrubs.push([x,z,.8,.3])}
 grove(root,palms,shrubs,r);K.finish(root)
 for(const s of[-1,1])root.add(hoop(s,false,area))
 for(let i=0;i<3;i++){const g=car(['#d9d4c6','#c4472f','#2f6273'][i]);root.add(g);out.cars.push({g,z:i%2?16.8:13.9,v:i%2?-5.4:5.8,o:i*25})}
 return out
}
export function streetSet(root,o,res){
 const r=rng(311+o.area*13),K=new Kit,glow=[],{area,culture}=o,acc=['#137973','#bd4937','#408661','#ad6236','#126687','#754556'][area]
 const shops=[['بيت سالم','كرك الحارة'],['متجر الفريق','ركن الشاي'],['مخزن التمر','تدريب التمرير'],['معرض الحارة','مكتب الفعاليات'],['صالة صعراء','ورشة الدراجات'],['صف النشاط','المكتبة']][area]
 K.quad(M.sand,[-90,-.05,60],[90,-.05,60],[90,-.05,-70],[-90,-.05,-70],'#efc794');K.quad(M.herring,[-46,0,7.7],[46,0,7.7],[46,0,-7.3],[-46,0,-7.3],['#f0d3ae','#e8bd9b','#e6d2a6','#ecc9a0','#ddd2bf','#ead0bb'][area])
 K.quad(M.asphalt,[-60,-.02,16],[60,-.02,16],[60,-.02,9.4],[-60,-.02,9.4],'#8c8d94')
 // inlaid mosaic borders and medallion
 const mosaic=keep(canvasTex(256,64,(c,w,h)=>{c.fillStyle=acc;c.fillRect(0,0,w,h);for(let i=0;i<4;i++){const x=i*64+32;c.fillStyle='#ffdf9f';c.beginPath();c.moveTo(x-26,32);c.lineTo(x,8);c.lineTo(x+26,32);c.lineTo(x,56);c.fill();c.fillStyle=acc;c.beginPath();c.moveTo(x-13,32);c.lineTo(x,20);c.lineTo(x+13,32);c.lineTo(x,44);c.fill()}c.fillStyle='#fff2d0';c.fillRect(0,0,w,4);c.fillRect(0,h-4,w,4)})),mm=new T.MeshStandardMaterial({map:mosaic,roughness:.45,vertexColors:true});mm.userData.cast=false;own.push(mm)
 for(const z of[-2.3,2.3])K.quad(mm,[-46,.012,z+.24],[46,.012,z+.24],[46,.012,z-.24],[-46,.012,z-.24],'#fff',[0,0,48,1])
 const med=keep(canvasTex(1024,1024,(c,w)=>{c.translate(w/2,w/2);c.fillStyle=acc;c.beginPath();c.arc(0,0,506,0,7);c.fill();for(const [q,l,s] of[[496,14,'#ffdf9f'],[440,5,'#fff2d0'],[300,5,'#ffdf9f']]){c.strokeStyle=s;c.lineWidth=l;c.beginPath();c.arc(0,0,q,0,7);c.stroke()}for(let i=0;i<24;i++){c.save();c.rotate(i*TAU/24);c.fillStyle=i%2?'#ffdf9f':'#e88c4a';c.beginPath();c.moveTo(0,-432);c.lineTo(34,-370);c.lineTo(0,-308);c.lineTo(-34,-370);c.fill();c.restore()}c.fillStyle='#fff3d2';c.textAlign='center';c.textBaseline='middle';c.font='bold 74px rim,Arial';c.fillText('البريمي',0,-100);c.font='bold 128px rim,Arial';c.fillText(districts[area],0,45,520)})),dm=new T.MeshStandardMaterial({map:med,roughness:.5,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}),disc=new T.Mesh(new T.CircleGeometry(2.4,64),dm);disc.rotation.x=-PI/2;disc.position.y=.02;disc.receiveShadow=true;root.add(disc);own.push(dm)
 // premises with doors at x=-8 and x=7
 const F=facade(),front=-7.2
 ;[-8,7].forEach((x,i)=>{const kit=area===1&&!i,home=area===0&&!i,bg=['#1a5d63','#7d352c'][i],w=11.4,L=x-w/2
  const col=[['#f8ecd6','#efc894'],['#f0d2a6','#f6e8cf'],['#f4e4c0','#e9c795'],['#e4b27d','#f3d9ae'],['#efe6d8','#dfcbb0'],['#f5e2cf','#e8c0a0']][area][i],h=5.4+i*.9
  K.box(area===3?M.adobe:M.plaster,x,0,front-2.6,w,h,5.2,col);K.box(M.plaster,x,0,front-2.6,w+.12,.6,5.32,'#b87850');K.box(M.plaster,x,h-.6,front-2.6,w+.2,.16,5.4,'#fff7e6');for(let q=0;q<13;q++){const u=L+(q+.5)*w/13;K.box(M.plaster,u,h,front-.12,.52,.42,.24,'#fff7e6');K.box(M.plaster,u,h+.42,front-.12,.26,.2,.24,'#fff7e6')}
  for(const s of[-w/2+.2,-1.75,1.75,w/2-.2])K.box(M.plaster,x+s,0,front+.1,.36,h-.6,.24,'#fff7e6')
  // carved portal
  const P=new T.Shape;P.moveTo(-1.55,0);P.lineTo(-1.55,2.3);P.absarc(0,2.3,1.55,PI,0,true);P.lineTo(1.55,0);P.lineTo(1.12,0);P.lineTo(1.12,2.2);P.absarc(0,2.2,1.12,0,PI,false);P.lineTo(-1.12,0);K.geo(M.plaster,new T.ExtrudeGeometry(P,{depth:.4,bevelEnabled:false,curveSegments:20}),x,0,front,{col:'#ffe9c0'})
  K.quad(F,[x-1.12,.02,front+.06],[x+1.12,.02,front+.06],[x+1.12,2.3,front+.06],[x-1.12,2.3,front+.06],'#fff',CELL.door);const fan=new T.CircleGeometry(1.12,20,0,PI),u=fan.attributes.uv;for(let k=0;k<u.count;k++)u.setXY(k,.75+u.getX(k)*.25,u.getY(k)*.5);K.geo(F,fan,x,2.25,front+.06)
  K.box(M.plaster,x,0,front+.55,3.2,.12,.9,'#f1d3a0');sig(K,shops[i],bg,x,h-1.55,front+.2,4.6,.95)
  for(const s of[-1,1]){const c=x+s*3.65;K.box(M.plaster,c,.55,front+.05,3.1,2.35,.22,'#fff7e6');K.quad(F,[c-1.4,.7,front+.18],[c+1.4,.7,front+.18],[c+1.4,2.6,front+.18],[c-1.4,2.6,front+.18],'#fff',home?CELL.arch.map((v,k)=>v):kit||area===4?CELL.kit:CELL.shop);awning(K,c-1.65,front+.16,3.3,3.25,i?'#c94f37':acc,1);planter(K,c,front+.62,2.7,.55);K.rod(M.metal,[c+1.75*s,3.0,front],[c+1.75*s,3.0,front+.5],.02,ink);K.geo(M.glow,new T.SphereGeometry(.15,12,10),c+1.75*s,2.78,front+.5,{col:'#ffc66b',s:[1,1.4,1]});glow.push([c+1.75*s,2.78,front+.5,.6])}
  if(h>5)for(const s of[-3.65,3.65])K.quad(F,[x+s-.55,3.55,front+.02],[x+s+.55,3.55,front+.02],[x+s+.55,4.75,front+.02],[x+s-.55,4.75,front+.02],'#fff',CELL.lattice)
 })
 for(const [x,w,h] of[[-31.8,5.6,4.4],[-25.8,5.6,7.2],[-19.9,6,4.2],[-2.2,3.4,4.0],[12.9,6.2,7.1],[19.3,5.8,4.3],[25.3,6,6.8]])house(K,x,front,w,h,r)
 for(let i=-6;i<8;i++)house(K,i*6.4-3,-15-r()*2,6.1,6+r()*5,r,{door:false});for(let i=-5;i<8;i++)house(K,i*7.8,-27-r()*4,7.2,7+r()*7,r,{door:false})
 for(const x of[-13.4,-1.4,13.4])lamp(K,x,-6.2,1,glow);for(const x of[-11,0,11])lamp(K,x,7.5,1,glow)
 for(let i=-12;i<=12;i+=6)bench(K,i,7.35,PI);const shrubs=[];for(let i=-15;i<=15;i+=6){planter(K,i,7.55,2.2);shrubs.push([i-.6,7.55,.85,.42],[i+.6,7.55,.85,.42])}
 for(const x of[-8,7])for(const s of[-1,1])for(const q of[-.8,0,.8])shrubs.push([x+s*3.65+q,front+.62,.7,.42])
 K.box(M.plaster,0,0,8.4,92,.55,.3,'#eac08c');K.box(M.plaster,0,.55,8.4,92,.08,.4,'#fff1d6')
 table(K,2.4,-5.6);table(K,11.9,-5.2);parasol(K,11.9,-5.6,'#c94f37')
 for(let i=0;i<4;i++)crate(K,-3.6+i*1.05,-6.55,['#7c3b20','#a8622d','#f2b03e','#8fae46'][i],r)
 if(culture>=16)for(let i=-10;i<11;i++){K.rod(M.paint,[i*4.4-2.2,5.5,-6.9],[i*4.4,5.2,8.2],.01,'#40332c',4);if(culture>=16)for(let q=1;q<9;q++){const f=q/9;K.quad(M.cloth,[i*4.4-2.2+2.2*f,5.5-.3*f-.5*sin(f*PI),-6.9+15.1*f-.17],[i*4.4-2.2+2.2*f,5.5-.3*f-.5*sin(f*PI),-6.9+15.1*f+.17],[i*4.4-2.2+2.2*f,5.1-.3*f-.5*sin(f*PI),-6.9+15.1*f],[i*4.4-2.2+2.2*f,5.1-.3*f-.5*sin(f*PI),-6.9+15.1*f],['#fff0cf','#f0753c','#1f9f95'][q%3])}}
 const palms=[[-14.2,-5.4,.95],[-2.9,-5.5,.8],[3.1,-6.3,1.1],[14.6,-5.5,1],[-20,6,.8],[19.4,6.4,.85]];for(let i=0;i<12;i++)palms.push([-34+i*6.4+r()*2,17.5+r()*2,.5]);for(let i=0;i<8;i++)palms.push([-28+i*8+r()*2,-13.2,1.35+r()*.3]);if(area===2)for(let i=0;i<9;i++)palms.push([-30+i*7+r()*3,-13.6,1.2+r()*.5])
 for(const [x,z] of palms.slice(0,6)){K.cyl(M.plaster,x,0,z,.85,.85,.38,'#c98058',{seg:20});K.cyl(M.plaster,x,.36,z,.92,.92,.07,'#f5dcae',{seg:20});shrubs.push([x,z,.8,.34])}
 if(area===4){const g=car('#c4472f');g.position.set(17,0,-4.6);g.rotation.y=.3;root.add(g)}
 grove(root,palms,shrubs,r);K.finish(root);const cars=[];for(let i=0;i<2;i++){const g=car(['#e4dfd2','#2f6273'][i]);root.add(g);cars.push({g,z:i?14.4:11.2,v:i?-5:5.6,o:i*30})}
 return {glow,cars}
}
function sig(K,t,bg,x,y,z,w,h){K.box(M.wood,x,y-.05,z-.03,w+.16,h+.1,.12,'#6b4029');K.quad(sign(t,bg),[x-w/2,y,z+.05],[x+w/2,y,z+.05],[x+w/2,y+h,z+.05],[x-w/2,y+h,z+.05],'#fff',[0,0,1,1])}
// ---------------------------------------------------------------- the hall
export function arenaSet(root,o,res){
 const K=new Kit,seats=[],r=rng(9),out={glow:[],cars:[],seats,floor:woodFloor(root,res)}
 K.box(M.paint,0,-.6,0,90,.58,70,'#0d1c2e')
 const pal=['#14707a','#0f4a68','#d9683a','#205a80'],rows=11
 const stand=(ry,len,dist)=>{const c=cos(ry),s=sin(ry),W=(a,b)=>[a*c+b*s,-a*s+b*c];for(let i=0;i<rows;i++){const d=dist+i*.88,y=.35+i*.46;let [x,z]=W(0,-d);K.box(M.paint,x,-.05,z,len+i*1.2,y+.05,.9,'#28384d',ry);const n=floor((len+i*1.2)/.62);for(let j=0;j<n;j++){const a=(j-(n-1)/2)*.62;if(abs(abs(a)-len*.24)<.6)continue;const [u,v]=W(a,-d);const col=pal[(floor((a+40)/6.4)+(i>>2))%4];K.box(M.paint,u,y,v,.5,.38,.42,col,ry);const [e,f]=W(a,-d-.24);K.box(M.paint,e,y+.3,f,.5,.5,.07,col,ry);if(i>0)seats.push([u,y+.0,v,ry])}}
  const [x,z]=W(0,-dist-rows*.88-.6);K.box(M.paint,x,0,z,len+16,16,.6,'#16253a',ry)
  for(let j=-3;j<=3;j++){const [u,v]=W(j*len/6.4,-dist-rows*.88-.25);const b=[['حماسة','#1f7a7e'],['سوق البريمي','#b4543f'],['الخضراء','#2f7a58'],['ساحة الخندق','#3b4f8c'],['صعراء','#2867a3'],['حارة القاضي','#70456e'],['البريمي','#c98d2f']][j+3],q=(a,y)=>[u+a*c,y,v-a*s];K.quad(sign(b[0],b[1],'#fff3d4',512,384),q(-1.5,8.3),q(1.5,8.3),q(1.5,10.5),q(-1.5,10.5),'#fff',[0,0,1,1])}}
 stand(0,33,11.6);stand(PI/2,19,17.6);stand(-PI/2,19,17.6)
 // LED ribbon
 const led=keep(canvasTex(2048,128,(c,w,h)=>{c.fillStyle='#071426';c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#0c5a63');g.addColorStop(.5,'#12304f');g.addColorStop(1,'#0c5a63');c.fillStyle=g;c.fillRect(0,10,w,h-20);c.textBaseline='middle';c.fillStyle='#8dfbe6';c.font='bold 80px rim,Arial';c.fillText('فوق السلة',60,66);c.fillStyle='#ffb25e';c.font='italic 900 74px Arial';c.fillText('ABOVE THE RIM',440,68);c.fillStyle='#fff2cf';c.font='bold 78px rim,Arial';c.fillText('دوري الحواير',1180,66);c.fillStyle='#8dfbe6';c.font='italic 900 74px Arial';c.fillText('BURAIMI',1660,68)})),lm=new T.MeshBasicMaterial({map:led,vertexColors:true});lm.userData.cast=false;own.push(lm);out.led=led
 for(let i=-1;i<=1;i++){K.box(M.paint,i*10.3,0,-9.95,10.1,1.02,.22,'#0a1626');K.quad(lm,[i*10.3-5,.08,-9.83],[i*10.3+5,.08,-9.83],[i*10.3+5,.96,-9.83],[i*10.3-5,.96,-9.83],'#d8d8d8',[0,0,1,1])}
 for(const s of[-1,1]){K.box(M.paint,s*16.6,0,0,.22,1.02,12,'#0a1626');const a=[s*16.48,.08,s*5.9],b=[s*16.48,.08,-s*5.9];K.quad(lm,s>0?b:b,a,[a[0],.96,a[2]],[b[0],.96,b[2]],'#d8d8d8',[0,0,1.2,1])}
 // benches, scorer's table
 K.box(M.wood,0,0,-9.05,5.2,.78,.62,'#8a5636');K.quad(sign('طاولة التحكيم','#103a58'),[-2.5,.06,-8.72],[2.5,.06,-8.72],[2.5,.7,-8.72],[-2.5,.7,-8.72],'#fff',[0,0,1,1])
 for(const s of[-1,1])for(let j=0;j<7;j++){const x=s*(4+j*.75);K.box(M.paint,x,.42,-9.05,.56,.07,.5,s<0?'#13878a':'#b5423c');K.box(M.paint,x,.5,-9.28,.56,.5,.06,s<0?'#13878a':'#b5423c');for(const a of[-.22,.22])K.rod(M.metal,[x+a,0,-8.85],[x+a,.44,-8.85],.016,'#c9ced2',5)}
 // big screens hang over the far stand, clear of the film camera
 for(const x of[-9,9]){K.box(M.paint,x,7.2,-20.2,9.4,4.3,.5,'#0b1626');K.quad(lm,[x-4.5,7.35,-19.9],[x+4.5,7.35,-19.9],[x+4.5,8.1,-19.9],[x-4.5,8.1,-19.9],'#fff',[0,0,.62,1]);K.quad(sign('البريمي  ◆  الحواير','#0e4f5c','#8dfbe6',1024,340),[x-4.5,8.2,-19.9],[x+4.5,8.2,-19.9],[x+4.5,11.3,-19.9],[x-4.5,11.3,-19.9],'#fff',[0,0,1,1])}
 K.finish(root);for(const s of[-1,1])root.add(hoop(s,true,0));return out
}
// ---------------------------------------------------------------- interiors
const THEME=[['مجلس البيت','#f3dcb4','#d9a673','#8f2f38','#efad52'],['كرك الحارة','#8fbfae','#d6b88c','#1b5a60','#ffb94d'],['فنايل الفريق','#dbe5da','#b9c3c6','#193956','#ff6c3d'],['شاي على الجمر','#f0cda2','#c98a5e','#863c35','#f6bc51'],['تمور الواحة','#e8cd90','#c39a68','#355f48','#b8cc68'],['مركز التدريب','#bcd0d4','#7c97a6','#1b4d69','#f4ac40'],['حصن الخندق','#eab87f','#cb925f','#72393a','#feb550'],['دوري الحواير','#c8e0d6','#8bab9f','#1d524e','#e6af49'],['صالة اللياقة','#b9c4d2','#6d7a92','#282d4a','#fa7750'],['دراجات البريمي','#e0cfb0','#a88468','#3d4651','#fba746'],['فصل الرياضة','#efe6cb','#b3c6b2','#275d53','#cd8d37'],['مكتبة الحارة','#c0d8cb','#8aa49f','#5a3134','#ffbf64']]
export function roomSet(root,o){
 const n=o.room||0,[name,wall,floorC,acc,trim]=THEME[n]||THEME[0],K=new Kit,r=rng(40+n),F=facade(),glow=[],gym=[5,8].includes(n)
 K.box(M.paint,0,-.5,0,60,.1,60,'#13202f')
 K.box(gym?M.paint:M.plank,.1,-.25,-.1,13.6,.25,9.9,gym?'#7d8a94':n===1||n===3?'#b98a62':'#c99a68',0,gym?'#97a3ab':undefined);K.box(M.wood,.1,-.42,-.1,13.9,.2,10.2,'#6b4029')
 K.box(n===6?M.adobe:M.plaster,.1,0,-5.12,13.8,3.7,.24,wall);K.box(n===6?M.adobe:M.plaster,-6.82,0,-.1,.24,3.7,10,wall)
 for(const [y,h,c] of[[0,.22,'#6b4029'],[1.02,.09,trim],[3.52,.18,acc]]){K.box(M.wood,.1,y,-4.97,13.6,h,.08,c);K.box(M.wood,-6.68,y,-.1,.08,h,9.8,c)}
 // light through three mullioned windows
 for(let i=0;i<3;i++){const z=-3.2+i*3.0;K.box(M.wood,-6.69,1.12,z,.14,1.96,1.75,'#7a4a30');K.quad(F,[-6.6,1.2,z+.78],[-6.6,1.2,z-.78],[-6.6,3.0,z-.78],[-6.6,3.0,z+.78],'#fff',CELL.arch);for(const s of[-1,1])for(let q=0;q<3;q++)K.box(M.cloth,-6.52+.03*(q%2),.95,z+s*(.92+q*.09),.05,2.2,.1,q%2?acc:trim)}
 sig(K,name,acc,0,2.72,-4.93,3.6,.68);for(const x of[-4.1,4.1]){K.rod(M.metal,[x,3.7,-3.6],[x,3.0,-3.6],.012,ink,5);K.geo(M.metal,new T.ConeGeometry(.34,.3,20,1,true),x,2.98,-3.6,{col:'#c8893d'});K.geo(M.glow,new T.SphereGeometry(.12,12,10),x,2.84,-3.6,{col:'#ffcf7a'});glow.push([x,2.8,-3.6,.9])}
 // centre rug or court
 const rug=keep(canvasTex(1024,672,(c,w,h)=>{c.fillStyle=acc;c.fillRect(0,0,w,h);if(gym){c.strokeStyle='#fff3d8';c.lineWidth=10;c.strokeRect(20,20,w-40,h-40);c.beginPath();c.moveTo(w/2,20);c.lineTo(w/2,h-20);c.stroke();c.beginPath();c.arc(w/2,h/2,130,0,7);c.stroke();c.save();c.translate(w/2,h/2);ballMark(c,84,'#ea7a3c');c.restore();return}
  for(const [m,l,s] of[[14,12,trim],[34,5,'#fff0cf'],[86,7,trim]]){c.strokeStyle=s;c.lineWidth=l;c.strokeRect(m,m,w-2*m,h-2*m)}const star=(x,y,a,f)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<16;i++){const q=i%2?a*.55:a;c.lineTo(x+q*cos(i*PI/8),y+q*sin(i*PI/8))}c.fill()};for(let x=62;x<w-40;x+=36)for(const y of[60,h-60])star(x,y,13,(x/36|0)%2?'#fff0cf':trim);for(let y=62;y<h-40;y+=36)for(const x of[60,w-60])star(x,y,13,(y/36|0)%2?'#fff0cf':trim)
  for(let i=0;i<3;i++){const x=w*(.25+.25*i);star(x,h/2,132,trim);star(x,h/2,116,'#1b2738');star(x,h/2,84,'#fff0cf');star(x,h/2,62,acc);star(x,h/2,34,trim)}for(let x=130;x<w-100;x+=48)for(let y=130;y<h-100;y+=48)if(abs(y-h/2)>130)star(x,y,12,'#ffffff30');for(let i=0;i<9000;i++){c.fillStyle=i%2?'#0000000e':'#ffffff0c';c.fillRect(r()*w,r()*h,3,2)}})),rm=new T.MeshStandardMaterial({map:rug,roughness:gym?.35:.97}),rg=new T.Mesh(new T.BoxGeometry(8.6,.03,5.6),rm);rg.position.y=.012;rg.receiveShadow=true;root.add(rg);own.push(rm)
 const pal=['#af453e','#efad52','#236176','#338b85','#fff0cc','#c06749','#81c5ae'],pk=()=>pal[floor(r()*7)]
 // west seating: floor cushions in the majlis, benches elsewhere
 for(let i=0;i<6;i++){const z=-3.9+i*1.3;if(z>3.4)break;K.box(M.wood,-6.15,0,z,.86,.24,1.24,'#7a4a30');K.box(M.cloth,-6.13,.24,z,.84,.2,1.22,acc);K.box(M.cloth,-6.5,.44,z,.18,.52,1.2,trim);K.box(M.cloth,-6.36,.46,z,.14,.36,.5,i%2?'#fff0cf':acc)}
 const shelf=(x,w,fill)=>{K.box(M.wood,x,0,-4.8,w,2.5,.06,'#6b4029');for(const s of[-w/2,w/2])K.box(M.wood,x+s,0,-4.62,.07,2.5,.42,'#7d4c31');for(let j=0;j<4;j++){const y=.1+j*.62;K.box(M.wood,x,y,-4.62,w,.05,.42,'#8f5a3a');fill(y+.05,j)}}
 const counter=(x,w)=>{K.box(M.wood,x,0,-4.25,w,.88,.75,'#8a5636');for(let i=0;i<floor(w/.8);i++)K.box(M.wood,x-w/2+.45+i*.8,.14,-3.86,.62,.6,.03,acc);K.box(M.gloss,x,.88,-4.22,w+.12,.06,.88,'#f0dcb8')}
 for(let k=0;k<3;k++){const x=-4.0+k*4.0
  if(n===0){for(let i=0;i<4;i++){const u=x-1.35+i*.9;K.box(M.wood,u,0,-4.45,.88,.24,.8,'#7a4a30');K.box(M.cloth,u,.24,-4.42,.86,.2,.78,acc);K.box(M.cloth,u,.44,-4.8,.84,.5,.16,trim);K.box(M.cloth,u,.46,-4.66,.46,.34,.14,i%2?'#fff0cf':acc,.1)}const t=['الواحة','البريمي','الخندق'][k];if(k!==1)picture(K,x,1.35,t,k)}
  else if(n===1||n===3){if(k===1){counter(x,3.7);for(let i=0;i<3;i++){K.cyl(M.gloss,x-1.2+i*.6,.94,-4.2,.16,.12,.26,['#c8893d','#d9d4c8','#b4632e'][i],{seg:18});K.geo(M.gloss,new T.SphereGeometry(.13,14,10),x-1.2+i*.6,1.24,-4.2,{col:['#c8893d','#d9d4c8','#b4632e'][i]});K.rod(M.gloss,[x-1.08+i*.6,1.08,-4.1],[x-.92+i*.6,1.26,-4.0],.018,'#c8893d',6)}for(let i=0;i<8;i++)K.cyl(M.gloss,x+.6+(i%4)*.18,.94,-4.35+floor(i/4)*.2,.045,.06,.11,'#fdf6e6',{seg:12})}else shelf(x,3.4,(y)=>{for(let i=0;i<11;i++){const c=pk();r()<.6?K.cyl(M.gloss,x-1.45+i*.29,y,-4.6,.09,.09,.24+r()*.14,c,{seg:12}):K.box(M.paint,x-1.45+i*.29,y,-4.6,.2,.3+r()*.1,.22,c)}})}
  else if(n===2){K.rod(M.metal,[x-1.7,2.35,-4.55],[x+1.7,2.35,-4.55],.025,'#c9ced2');for(let i=0;i<5;i++)shirt(K,x-1.35+i*.68,1.95,-4.55,pal[(i+k)%7],[7,11,23,8,4,3,10][(i+k*2)%7]);K.box(M.wood,x,0,-4.4,3.4,.5,.6,'#8a5636');for(let i=0;i<5;i++)K.box(M.cloth,x-1.3+i*.65,.5,-4.4,.5,.12+r()*.16,.42,pk())}
  else if(n===4)shelf(x,3.4,(y,j)=>{for(let i=0;i<5;i++){const u=x-1.3+i*.65;K.cyl(M.wood,u,y,-4.6,.2,.26,.2,'#c08a55',{seg:14});for(let q=0;q<7;q++)K.geo(M.gloss,new T.SphereGeometry(.055,7,5),u+(r()-.5)*.3,y+.23,-4.6+(r()-.5)*.26,{col:['#6b2f1b','#a45a26','#3d1d14','#d39a3a'][(i+j)%4],s:[1.3,.8,.8]})}})
  else if(n===11||n===10&&k!==1)shelf(x,3.4,y=>{for(let u=-1.6;u<1.5;){const w=.05+r()*.07,h=.32+r()*.18;K.box(M.paint,x+u,y,-4.62,w,h,.28,pk());u+=w+.012}})
  else if(n===5||n===8){K.box(M.metal,x,.1,-4.5,3.2,.06,.5,'#2c3645');K.box(M.metal,x,.75,-4.5,3.2,.06,.5,'#2c3645');for(const s of[-1.6,1.6])K.box(M.metal,x+s,0,-4.5,.08,1.1,.5,'#2c3645');for(let j=0;j<2;j++)for(let i=0;i<6;i++)if(n===5)K.geo(M.paint,new T.SphereGeometry(.12,14,10),x-1.3+i*.52,.28+j*.65,-4.5,{col:'#e0702f'});else{K.rod(M.metal,[x-1.4+i*.52,.27+j*.65,-4.66],[x-1.4+i*.52,.27+j*.65,-4.34],.02,'#cfd4d8',6);for(const s of[-.13,.13])K.cyl(M.paint,x-1.4+i*.52,.27+j*.65-.04,-4.5+s,.1,.1,.08,'#1d232c',{rx:PI/2,seg:12})}if(n===8){K.box(M.wood,x,1.3,-4.95,3.4,1.75,.05,'#6b4029');const g=new T.Mesh(new T.PlaneGeometry(3.2,1.6),mirrorGlass());g.position.set(x,2.18,-4.9);g.userData.keep=1;root.add(g)}else picture(K,x,1.5,['01','02','03'][k],k)}
  else if(n===9){bike(K,x,-4.3,pal[k*2]);bike(K,x,-4.86,pal[k+1],1.35)}
  else{K.box(M.wood,x,1.15,-4.94,3.4,1.5,.06,'#7a4a30');K.quad(sign(['الدفاع','خطة اللعب','الهجوم'][k],n===7?'#a8713f':'#234f47','#fff3d4',1024,448),[x-1.6,1.22,-4.9],[x+1.6,1.22,-4.9],[x+1.6,2.58,-4.9],[x-1.6,2.58,-4.9],'#fff',[0,0,1,1]);counter(x,3.3);for(let i=0;i<4;i++)K.box(M.paint,x-1.2+i*.7,.94,-4.2,.34,.04+r()*.16,.26,pk(),r()*.6)}
 }
 for(const [x,z] of[[-6.1,3.9],[6.4,-4.3]]){K.cyl(M.plaster,x,0,z,.24,.34,.5,'#c96f45',{seg:18});K.cyl(M.plaster,x,.46,z,.36,.36,.07,'#f0c98c',{seg:18})}
 grove(root,[],[[-6.1,3.9,1.3,.5],[6.4,-4.3,1.3,.5]],r)
 K.box(M.cloth,0,.0,4.1,1.9,.03,.95,'#1b2f45');K.box(M.wood,0,-.42,5.2,2.3,.18,.7,'#8a5636')
 if([0,1,3].includes(n)){K.cyl(M.wood,2.9,0,1.7,.5,.62,.34,'#7a4a30',{seg:24});K.cyl(M.gloss,2.9,.34,1.7,.5,.5,.03,'#c8893d',{seg:24});K.cyl(M.gloss,2.9,.37,1.7,.09,.05,.26,'#d6a14c');for(let i=0;i<4;i++)K.cyl(M.gloss,2.9+.28*cos(i*1.6),.37,1.7+.28*sin(i*1.6),.03,.045,.07,'#fdf6e6',{seg:10})}
 K.finish(root);return {glow,cars:[]}
}
let _mg;const mirrorGlass=()=>_mg??=new T.MeshStandardMaterial({color:'#b9cbd4',roughness:.05,metalness:.95})
function picture(K,x,y,t,k){K.box(M.wood,x,y,-4.94,2.5,1.25,.07,'#6b4029');const s=signs['pic'+t]??=new T.MeshStandardMaterial({map:canvasTex(512,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5aa6b8');g.addColorStop(.65,'#ffd493');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff3c4';c.beginPath();c.arc(w*.7,h*.42,26,0,7);c.fill();for(const [q,f] of[[.5,'#b8745a'],[.66,'#8d4d49']]){c.fillStyle=f;c.beginPath();c.moveTo(0,h);for(let i=0;i<=16;i++)c.lineTo(i*w/16,h*(q+.12*sin(i*1.7+q*9+k)));c.lineTo(w,h);c.fill()}c.fillStyle='#3c2b2c';for(let i=0;i<14;i++)c.fillRect(i*38,h*.82-(i*37%30),32,h);c.fillStyle='#fff3d4';c.font='bold 46px rim,Arial';c.textAlign='center';c.fillText(t,w/2,h*.95)}),roughness:.6});K.quad(s,[x-1.16,y+.08,-4.9],[x+1.16,y+.08,-4.9],[x+1.16,y+1.17,-4.9],[x-1.16,y+1.17,-4.9],'#fff',[0,0,1,1])}
function shirt(K,x,y,z,col,num){const s=new T.Shape;s.moveTo(-.1,.3);s.lineTo(-.2,.26);s.lineTo(-.17,.1);s.lineTo(-.24,0);s.lineTo(-.23,-.42);s.lineTo(.23,-.42);s.lineTo(.24,0);s.lineTo(.17,.1);s.lineTo(.2,.26);s.lineTo(.1,.3);s.quadraticCurveTo(0,.14,-.1,.3);K.geo(M.cloth,new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),x,y,z,{col});const k='n'+num;const m=signs[k]??=new T.MeshStandardMaterial({map:canvasTex(128,128,c=>{c.clearRect(0,0,128,128);c.fillStyle='#fff';c.strokeStyle='#13243a';c.lineWidth=10;c.font='900 92px Arial';c.textAlign='center';c.textBaseline='middle';c.strokeText(num,64,68);c.fillText(num,64,68)}),transparent:true,roughness:.8});K.quad(m,[x-.15,y-.24,z+.1],[x+.15,y-.24,z+.1],[x+.15,y+.06,z+.1],[x-.15,y+.06,z+.1],'#fff',[0,0,1,1]);K.rod(M.metal,[x,y+.28,z+.03],[x,y+.4,z],.008,'#c9ced2',4)}
function bike(K,x,z,col,y=0){for(const s of[-.52,.52]){K.geo(M.paint,new T.TorusGeometry(.33,.022,8,30),x+s,y+.35,z,{col:'#1a1f27'});for(let i=0;i<6;i++){const a=i*PI/6;K.rod(M.metal,[x+s-.31*cos(a),y+.35-.31*sin(a),z],[x+s+.31*cos(a),y+.35+.31*sin(a),z],.004,'#ccd2d6',3)}}const R=(a,b,c,d,w=.018)=>K.rod(M.gloss,[x+a,y+b,z],[x+c,y+d,z],w,col);R(-.52,.35,-.16,.78);R(-.16,.78,.36,.8);R(.36,.8,-.05,.34);R(-.05,.34,-.16,.78);R(-.52,.35,-.05,.34);R(.52,.35,.33,.95);K.rod(M.paint,[x+.33,y+.95,z-.24],[x+.33,y+.95,z+.24],.016,ink);K.box(M.paint,x-.18,y+.86,z,.26,.05,.14,ink)}
export {M}
