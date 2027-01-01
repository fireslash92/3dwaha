// The cast: MakeHuman-derived bodies, garment shaders and a procedural basketball rig.
import * as T from 'three'
import {patchLight,inkMaterial,shapeHead,faceGeometry,faceMaterial,hairGeometry,hairColor,farEyes,mood} from './anime.js'
const {sin,cos,PI,atan2,hypot,abs,max,min,sqrt,sign}=Math
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,ease=(a,b,v)=>{const x=clamp((v-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k
let man,buf,tex={},geoCache=new Map,sharedCache=new Map
export let ready=false
const TY={'<i2':Int16Array,'<u2':Uint16Array,'<u4':Uint32Array,'|i1':Int8Array,'|u1':Uint8Array}
const arr=([o,n,t])=>new TY[t](buf,o,n)
export async function load(data){
 patchLight();man=data.man;buf=data.bin
 await Promise.all(Object.entries(data.tex).map(async([k,url])=>{
  const im=new Image;im.src=url;await im.decode()
  const t=new T.Texture(im);t.colorSpace=T.SRGBColorSpace;t.flipY=true;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;tex[k]=t
 }))
 ready=true
}
const BONES=()=>man.bones
function sharedAttr(key){
 let g=sharedCache.get(key);if(g)return g
 const s=man.shared[key];g={index:new T.BufferAttribute(arr(s.index),1),lod:(s.lod||[s.index,s.index]).map(x=>x[0]===s.index[0]?null:new T.BufferAttribute(arr(x),1))}
 if(s.uv)g.uv=uvAttr(s.uv)
 if(s.skin){g.skinIndex=new T.BufferAttribute(arr(s.skin),4);g.skinWeight=new T.BufferAttribute(arr(s.weight),4,true)}
 sharedCache.set(key,g);return g
}
function uvAttr(r){const a=arr(r),f=new Float32Array(a.length);for(let i=0;i<f.length;i++)f[i]=a[i]/4096;return new T.BufferAttribute(f,2)}
function geometry(ch,part,skin){
 const id=ch+'/'+part+'/'+(skin||'');let g=geoCache.get(id);if(g)return g
 const C=man.chars[ch],P=C.parts[part];if(!P)return null
 const S=sharedAttr(P.s);g=new T.BufferGeometry
 if(skin&&geoCache.has(ch+'/'+part+'/any')){const o=geoCache.get(ch+'/'+part+'/any');for(const k in o.attributes)g.setAttribute(k,o.attributes[k]);g.morphAttributes=o.morphAttributes;g.morphTargetsRelative=true}
 else{
  const p=arr(P.pos),f=new Float32Array(p.length);for(let i=0;i<f.length;i++)f[i]=p[i]/10000
  const N=part==='body'?shapeHead(ch,f,arr(P.nrm),Float32Array.from(arr(C.parts.eyes.pos),x=>x/10000)):null
  g.setAttribute('position',new T.BufferAttribute(f,3));if(N)g.setAttribute('aInk',new T.BufferAttribute(N.ink,1));g.setAttribute('normal',N?new T.BufferAttribute(N,3):new T.BufferAttribute(arr(P.nrm),3,true))
  g.setAttribute('uv',P.uv?uvAttr(P.uv):S.uv);g.setAttribute('skinIndex',S.skinIndex);g.setAttribute('skinWeight',S.skinWeight)
  if(P.edge){const e=arr(P.edge),n=e.length/(f.length/3),q=new Float32Array(e.length);for(let i=0;i<q.length;i++)q[i]=e[i]/100000;g.setAttribute(n===2?'aField':'aEdge',new T.BufferAttribute(q,n))}
  if(P.beard)g.setAttribute('aBeard',new T.BufferAttribute(arr(P.beard),1,true))
  if(P.morph){g.morphAttributes.position=P.morph.map(m=>{const a=arr(m),q=new Float32Array(a.length);for(let i=0;i<q.length;i++)q[i]=a[i]/20000;return new T.BufferAttribute(q,3)});g.morphTargetsRelative=true}
  if(skin)geoCache.set(ch+'/'+part+'/any',g)
  if(skin){const h=new T.BufferGeometry;for(const k in g.attributes)h.setAttribute(k,g.attributes[k]);h.morphAttributes=g.morphAttributes;h.morphTargetsRelative=true;g=h}
 }
 g.setIndex(skin?new T.BufferAttribute(arr(C.parts.skins[skin]),1):S.index)
 g.userData.lod=[g.index,...(skin?C.parts.skinLod[skin].map(x=>new T.BufferAttribute(arr(x),1)):S.lod.map(x=>x||S.index))]
 g.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),3)
 geoCache.set(id,g);return g
}
function lodGeometry(f,n){
 const c=f.userData.lods??={};if(c[n])return c[n]
 const h=new T.BufferGeometry;for(const k in f.attributes)h.setAttribute(k,f.attributes[k])
 h.morphAttributes=f.morphAttributes;h.morphTargetsRelative=true;h.setIndex(f.userData.lod[n]);h.boundingSphere=f.boundingSphere;return c[n]=h
}
// ------------------------------------------------------------------ materials
const hex=c=>new T.Color(c)
function inject(m,key,vert,vertMain,frag,fragMain,uniforms={}){
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,uniforms)
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+vert).replace('#include <begin_vertex>','#include <begin_vertex>\n'+vertMain)
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+frag).replace('#include <map_fragment>','#include <map_fragment>\n'+fragMain[0]).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(fragMain[1]||'')).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+(fragMain[2]||'')).replace('#include <lights_fragment_begin>',key==='skin'?T.ShaderChunk.lights_fragment_begin.replaceAll('&& receiveShadow','&& receiveShadow && vI > .5'):'#include <lights_fragment_begin>').replace('#include <opaque_fragment>',(fragMain[3]||'')+'\n#include <opaque_fragment>')}
 m.customProgramCacheKey=()=>key;return m
}
const NOISE='float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}'
const RIM='{float fr=smoothstep(.70,.74,1.-saturate(dot(normal,normalize(vViewPosition))))*smoothstep(-.1,.3,normal.y)*.55;outgoingLight+=diffuseColor.rgb*fr*RIMC;}'
function skinMaterial(skin,tint,look){
 const m=new T.MeshStandardMaterial({color:hex(tint),roughness:.9,envMapIntensity:.75})
 return inject(m,'skin','attribute vec2 aField;attribute float aBeard,aInk;varying float vI;varying vec2 vF;varying float vB;varying vec3 vR;','vI=aInk;vF=aField;vB=aBeard;vR=position;',
 'varying float vI;varying vec2 vF;varying float vB;varying vec3 vR;uniform vec3 uSock,uTrim,uSleeve,uBeard;uniform vec2 uOn;float cl;'+NOISE,
 [`cl=0.;{float b=vB*uOn.y;b=smoothstep(.13,.16,b);diffuseColor.rgb=mix(diffuseColor.rgb,uBeard,b);
  if(vF.x>0.){diffuseColor.rgb=uSock;if(vF.x<.055&&vF.x>.035)diffuseColor.rgb=uTrim;cl=1.;}
  if(vF.y>0.&&uOn.x>0.){diffuseColor.rgb=uSleeve;if(vF.y<.012||(vF.y>.13&&vF.y<.14))diffuseColor.rgb=uTrim;cl=1.;}}`,
 '','roughnessFactor=mix(roughnessFactor,.92,max(cl,vB*uOn.y));',RIM.replace('RIMC','vec3(.62,.36,.24)*(1.-cl)')],
 {uSock:{value:hex(look.sock)},uTrim:{value:hex(look.trim)},uSleeve:{value:hex(look.sleeve||'#fff')},uBeard:{value:hex(look.beard)},uOn:{value:new T.Vector2(look.sleeve?1:0,1)}})
}
function clothMaterial(o){
 const m=new T.MeshStandardMaterial({color:hex(o.color||'#fff'),map:o.map||null,roughness:o.rough??.82,side:T.DoubleSide,envMapIntensity:.7})
 const dep=o.edge?'attribute float aEdge;':'',key='cloth'+[!!o.edge,!!o.map,o.kind]
 const sway={torso:'float lo=pow(1.-clamp(uv.y,0.,1.),1.6);',legs:'float lo=smoothstep(.62,.36,uv.y);',robe:'float lo=smoothstep(.95,.05,position.y)*1.4;',none:'float lo=0.;'}[o.sway||'none']
 inject(m,key,dep+'uniform vec3 uSway;varying float vE;varying vec3 vR;varying vec3 vN0;varying vec2 vU;',
 `vE=${o.edge?'aEdge':'9.'};vR=position;vN0=normal;vU=uv;{${sway}transformed.xz+=lo*(uSway.xz+.010*vec2(sin(position.y*19.+uSway.y),cos(position.x*23.+uSway.y*1.3))*min(1.,length(uSway.xz)*22.));}`,
 'varying float vE;varying vec3 vR;varying vec3 vN0;varying vec2 vU;uniform vec3 uTrim,uSide;uniform vec4 uOpt;'+NOISE,
 [`if(vE<0.)discard;{float w=max(fwidth(vE),.0004);
  if(uOpt.z>.5){float s=1.-smoothstep(.115,.125,vU.x);float s2=1.-smoothstep(.080,.090,vU.x);diffuseColor.rgb=mix(diffuseColor.rgb,uTrim,s);diffuseColor.rgb=mix(diffuseColor.rgb,uSide,s2);}
  float tr=(1.-smoothstep(uOpt.x-w,uOpt.x+w,vE))${o.map?'*smoothstep(1.06,1.14,vR.y)':''};diffuseColor.rgb=mix(diffuseColor.rgb,uTrim,tr*uOpt.y);
  
  if(!gl_FrontFacing)diffuseColor.rgb*=.42;}`,
 `{vec2 q=vec2(vR.x*9.+vR.z*7.,vR.y*3.2);float a=vn(q+vn(q*1.7)*1.4),b=vn(q+vec2(.08,0.)+vn(q*1.7)*1.4),c=vn(q+vec2(0.,.08)+vn(q*1.7)*1.4);normal=normalize(normal+uOpt.w*vec3(a-b,a-c,0.)*6.);}`,'',
 RIM.replace('RIMC','vec3(.35)')],
 {uSway:o.uSway||{value:new T.Vector3},uTrim:{value:hex(o.trim||'#fff')},uSide:{value:hex(o.side||'#fff')},uOpt:{value:new T.Vector4(o.trimW??.011,o.trimA??1,o.stripe?1:0,o.fold??.5)}})
 if(o.edge)m.userData.depth=inject(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide}),'clothdepth','attribute float aEdge;varying float vE;','vE=aEdge;','varying float vE;',['if(vE<0.)discard;'])
 return m
}
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
const lum=c=>{const k=hex(c);return .3*k.r+.6*k.g+.1*k.b}
const jerseys=new Map
function jerseyTex(color,number,trim){
 const k=color+number;if(jerseys.has(k))return jerseys.get(k)
 const t=canvasTex(1024,640,(c,w,h)=>{
  const dark=hex(color).multiplyScalar(.62).getStyle(),ink=lum(color)>.45?'#14243a':'#fff6e2'
  c.fillStyle=color;c.fillRect(0,0,w,h)
  for(const x of[w*.25,w*.75]){c.fillStyle=dark;c.beginPath();c.moveTo(x-54,h);c.lineTo(x-30,h*.42);c.lineTo(x+30,h*.42);c.lineTo(x+54,h);c.fill();c.fillStyle=trim;c.fillRect(x-60,h*.42,0,0)
   c.strokeStyle=trim;c.lineWidth=7;for(const s of[-1,1]){c.beginPath();c.moveTo(x+s*56,h);c.lineTo(x+s*32,h*.42);c.stroke()}}
  
  c.textAlign='center';c.lineJoin='round'
  const put=(s,x,y,f,l)=>{c.font=f;c.lineWidth=l;c.strokeStyle=ink==='#fff6e2'?'#0e1c30':'#fff6e2';c.strokeText(s,x,y);c.fillStyle=ink;c.fillText(s,x,y)}
  for(const x of[0,w])put('البريمي',x,h*.375,'bold 46px rim,Arial',6),put(String(number),x,h*.70,'900 190px "Arial Black",Impact,Arial',16)
  put(String(number),w/2,h*.66,'900 235px "Arial Black",Impact,Arial',18);put('BURAIMI',w/2,h*.255,'900 44px Arial',6)
  for(const x of[0,w]){c.fillStyle=trim;c.fillRect(x-64,h*.41,128,6)}
 });jerseys.set(k,t);return t
}
let kummaT,bandT={}
const kumma=()=>kummaT??=canvasTex(512,128,(c,w,h)=>{c.fillStyle='#fbf6ea';c.fillRect(0,0,w,h);for(let i=0;i<16;i++){const x=i*32+16;c.strokeStyle=i%2?'#a9683c':'#2d6a72';c.lineWidth=2.4;for(const y of[30,62,94]){c.beginPath();for(let a=0;a<=8;a++){const r=a%2?5:12;c.lineTo(x+r*cos(a*PI/4),y+r*sin(a*PI/4))}c.stroke()}c.fillStyle='#c49255';c.beginPath();c.arc(x+16,46,2.6,0,7);c.arc(x+16,78,2.6,0,7);c.fill()}c.fillStyle='#b27f4a';for(const y of[8,14,114,120])c.fillRect(0,y,w,2)})
const massar=()=>bandT.m??=canvasTex(512,256,(c,w,h)=>{c.fillStyle='#8a3038';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){c.fillStyle=y%64?'#d9a14a':'#f0dcb4';c.fillRect(0,y,w,5);c.fillStyle='#5b1c2a';for(let x=0;x<w;x+=24){c.beginPath();c.moveTo(x,y+18);c.lineTo(x+8,y+11);c.lineTo(x+16,y+18);c.lineTo(x+8,y+25);c.fill()}}})
// ------------------------------------------------------------------ who is who
const BY={0:'salem',1:'mazen',2:'rashid',3:'hamad',4:'nasser',5:'yusuf',6:'maryam',7:'dad'}
const TONE={salem:'#e0a878',mazen:'#c68a5c',rashid:'#a86e48',hamad:'#bd8558',nasser:'#9a6040',yusuf:'#7c4a34',maryam:'#e3b08a',dad:'#b87e54',ath1:'#d29a6c',ath2:'#a06a46',kid1:'#e6b184',kid2:'#b47a50'}
function look(p){
 const id=+p.id||0,i=id%8,civil=!p.color
 let ch=BY[id];const robe=civil&&[0,3,6,7].includes(i)
 if(p.junior)ch=['kid1','kid2'][id%2]
 else if(robe)ch=i===6?'maryam':i===3||i===7?(id<8?BY[i]:'rashid'):(id===0?'salem':'mazen')
 else if(!ch||['hamad','maryam','dad'].includes(ch))ch=['ath1','ath2','mazen','nasser','rashid','yusuf','ath1','ath2','salem','nasser'][id*7%10]
 return {ch,robe,civil,id,i}
}
const TEAMS=c=>lum(c)>.5?'#173049':'#ffe7b8'
const tmp=new T.Vector3,Q=new T.Quaternion,X=new T.Vector3(1,0,0),Y=new T.Vector3(0,1,0),Z=new T.Vector3(0,0,1)
const eul=new T.Euler
const qe=(x,y,z,o='YXZ')=>new T.Quaternion().setFromEuler(eul.set(x,y,z,o))
const inkOf=[],auraOf=[]
// ------------------------------------------------------------------ actor
export class Actor{
 constructor(p){
  const L=this.look=look(p);this.key=Actor.key(p);const C=this.C=man.chars[L.ch]
  this.root=new T.Group;const j=C.joints;this.J=man.bones.map((_,i)=>new T.Vector3(j[i*3],j[i*3+1],j[i*3+2]))
  this.B={};this.idx={}
  this.list=man.bones.map((n,i)=>{const b=new T.Bone;b.name=n;this.B[n]=b;this.idx[n]=i;const q=man.parents[i];b.position.copy(this.J[i]);if(q>=0)b.position.sub(this.J[q]);return b})
  man.parents.forEach((q,i)=>q>=0&&this.list[q].add(this.list[i]))
  this.root.add(this.list[0]);this.root.updateMatrixWorld(true)
  this.skeleton=new T.Skeleton(this.list,this.J.map(v=>new T.Matrix4().makeTranslation(-v.x,-v.y,-v.z)))
  this.W=man.bones.map(()=>new T.Quaternion);this.P=this.J.map(v=>v.clone())
  this.uSway={value:new T.Vector3};this.meshes=[];this.inks=[];this.morphs=[];this.pose=null;this.last=null
  const trim=p.color?(L.id===2?'#f3c06a':TEAMS(p.color)):'#f3e6c8',kit=p.color||['#f5efe0','#d9a13c','#7d3b49','#f5efe0','#2c8f88','#3a4a78','#26262f','#efe9db'][L.i]
  const sock='#f3efe6',sleeve=p.color&&(L.i===1||L.i===5)?(L.i===1?'#1d2c44':'#f2ead6'):null
  const body=skinMaterial(C.skin,TONE[L.ch],{sock:L.robe?'#6a4b38':sock,trim:p.color||'#c96b3a',sleeve,beard:['hamad','dad'].includes(L.ch)?'#a7a09a':hex(hairColor(L.ch)).multiplyScalar(.5)})
  const outfit=L.robe?'robe':p.color?'kit':'tee'
  if(L.robe){body.userData.robe=1}
  this.add('body',body,outfit)
  this.cell={value:0};this.head(faceGeometry,'face',faceMaterial(L.ch,this.cell),false)
  const cl=(part,o)=>this.add(part,clothMaterial({uSway:this.uSway,edge:!!C.parts[part].edge,...o}))
  if(outfit==='kit'){
   cl('jersey',{map:jerseyTex(p.color,p.number??L.id+1,trim),trim,sway:'torso',kind:1,fold:.42})
   cl('shorts',{color:p.color,trim,side:hex(p.color).multiplyScalar(.6),stripe:1,trimW:.014,sway:'legs',kind:2,fold:.7})
  }else if(outfit==='tee'){
   cl('tee',{color:kit,trim:hex(kit).multiplyScalar(.7),trimW:.012,sway:'torso',kind:1,fold:.55})
   cl('pants',{color:['#28303f','#3d4a5c','#4b4034','#2d3540'][L.id%4],trim:kit,stripe:L.id%2,trimW:.01,sway:'none',kind:3,fold:.8})
  }else{
   const c=L.ch==='maryam'?'#22212b':L.i===7?'#e9dfc8':L.i===3?'#fbf7ee':'#f1ead9'
   cl('robe',{color:c,trim:L.ch==='maryam'?'#3fb7a3':'#b28a57',trimW:.008,trimA:L.ch==='maryam'?1:.75,kind:4,fold:.55,rough:.78})
   cl('skirt',{color:c,sway:'robe',kind:5,fold:.55,edge:false,rough:.78})
  }
  const shoe=L.robe?(L.ch==='maryam'?'#2c2a33':null):p.color?(L.id%3===1?'#ffb46b':L.id%3===2?'#c9d6e6':'#ffffff'):'#d9d4cc'
  if(shoe)this.add('shoes',new T.MeshStandardMaterial({color:hex(shoe),roughness:.5,envMapIntensity:.9}))
  if(L.ch==='maryam')cl('hijab',{color:'#2f2d3a',trim:'#5fd6c0',trimW:.006,kind:6,fold:.35,sway:'none'})
  else if(L.robe&&(L.i===3||L.i===0||L.ch!=='dad')){if(L.i===7)cl('massar',{map:massar(),kind:7,fold:.3,edge:false});else cl('kumma',{map:kumma(),kind:7,fold:0,edge:false})}
  else if(L.robe)cl('massar',{map:massar(),kind:7,fold:.3,edge:false})
  const hat=L.robe||L.ch==='maryam',hm=hat&&L.ch==='maryam'?null:new T.MeshStandardMaterial({color:hex(['hamad','dad'].includes(L.ch)?'#8f8882':hairColor(L.ch)),roughness:.85,envMapIntensity:.8})
  // a band of shine across the crown, the way hair is inked
  if(hm)this.head((c,b)=>hairGeometry(c,b,hat),hat?'hairline':'hair',inject(hm,'hair','varying vec3 vH;varying vec2 vQ;','vH=normal;vQ=uv;','varying vec3 vH;varying vec2 vQ;',['','','','{float z=vH.y+.10*sin(atan(vH.x,vH.z)*14.);outgoingLight+=diffuseColor.rgb*(smoothstep(.62,.65,z)-smoothstep(.76,.79,z))*.85;}'+RIM.replace('RIMC','vec3(.5)')]),!hat)
  const band=p.color?{0:'#4fd9bd',4:'#f3b64e',18:'#ff7243',19:'#e2f6ff',2:'#26304a',10:trim,13:trim}[L.id]:null
  if(band)cl('band',{color:band,kind:8,fold:0,edge:false,rough:.9})
  // every part wears its own ink line
  for(const m of this.meshes.slice()){if(m.name==='face'||m.name==='hairline')continue;const o=new T.SkinnedMesh(m.geometry,inkOf[m.geometry.attributes.aEdge?1:m.geometry.attributes.aInk?2:0]??=inkMaterial(m.geometry.attributes.aEdge?1:m.geometry.attributes.aInk?2:0));o.bind(this.skeleton,new T.Matrix4);o.name='ink';o.userData.kind=m.geometry.attributes.aEdge?1:m.geometry.attributes.aInk?2:0;o.userData.of=m;m.userData.ink=o;this.root.add(o);this.inks.push(o)}
  this.root.traverse(o=>{if(o.isMesh)o.frustumCulled=false})
  this.scale=p.junior?1.02:1;this.root.scale.setScalar(this.scale)
 }
 lean={x:0,z:0,turn:0};gaze={w:0,yaw:0,pitch:0,side:0,near:0}
 static key(p){return [p.id,p.color||'',p.number??'',!!p.junior,!!p.medal].join()}
 add(part,mat,skin,shadow=true){
  const g=geometry(this.look.ch,part,skin);if(!g)return
  const m=new T.SkinnedMesh(g,mat);m.bind(this.skeleton,new T.Matrix4);m.castShadow=shadow;m.receiveShadow=true
  if(mat.userData.depth)m.customDepthMaterial=mat.userData.depth
  if(g.morphAttributes.position){m.updateMorphTargets();this.morphs.push(m)}
  m.name=part;this.root.add(m);this.meshes.push(m);return m
 }
 // While a signature move is on, the ink burns
 flame(n){if(this.lit===n)return;this.lit=n;for(const o of this.inks){const k=o.userData.kind;o.material=n?auraOf[n*3+k]??=inkMaterial(k,n>1?'#ff5136':'#ffc42e'):inkOf[k]}}
 head(make,part,mat,shadow){
  const id=this.look.ch+'/'+part;let g=geoCache.get(id);if(!g){g=make(this.look.ch,this.idx.head);geoCache.set(id,g)}
  const m=new T.SkinnedMesh(g,mat);m.bind(this.skeleton,new T.Matrix4);m.castShadow=shadow;m.receiveShadow=part!=='face';m.name=part;if(part==='face')m.renderOrder=3;this.root.add(m);this.meshes.push(m);return m
 }
 dispose(){for(const m of this.meshes)m.material.dispose();this.skeleton.dispose()}
 // -------- targets. x: wearer's left, y: up, z: forward; metres in the actor's own frame
 target(p,t,ball){
  const J=n=>this.J[this.idx[n]],a=act(p),style=p.style||'',R=this.ready||0,v=clamp(p.phase||0),id=+p.id||0,z=p.z||0,pulse=sin(v*PI),H=this.C.height
  const s=clamp((p.speed||0)/6),run=ease(0,.17,s)*(1-.85*ease(.02,.38,z)),g=p.gait??(t*(p.speed||0)*3.18+id)
  const shot=/shoot|layup|dunk|shot|charge/.test(a),block=/block|jump|rebound/.test(a),guard=/defen|guard|shuffle/.test(a),low=/stepback|cross|steal|spin|behind/.test(a),sit=a==='sit',sad=/sad|tired|exhaust|disappoint/.test(a),joy=/celebr|cheer|happy|lift/.test(a),talk=a==='talk'
  const h=(p.hand??1)<0?1:-1 // wearer's left is +x; hand 1 dribbles right-handed
  const gather=ease(0,.18,v),load=gather*(1-ease(.18,.41,v)),settle=ease(.72,1,v),lift=shot?ease(.17,.5,v)*(1-settle):block?ease(.02,.34,v)*(1-ease(.62,.98,v)):0
  const br=sin(t*2.2+id*1.7),hipR=J('thigh_l').y,shY=J('upperarm_l').y,shX=J('upperarm_l').x,ground=0
  const o={}
  const ride=ease(.02,.3,z)
  let crouch=.025+.05*run+.025*s
  if(p.has&&!shot)crouch+=.05
  if(guard)crouch=.17;if(low)crouch+=.11*pulse;if(shot)crouch=mix(crouch,.03,gather)+.16*load;if(block)crouch+=.14*ease(0,.09,v)*(1-ease(.09,.22,v));if(a==='catch')crouch+=.06*pulse;if(sad)crouch=.045
  crouch+=.1*ease(.86,.93,v)*(1-ease(.93,1,v))*(shot||block?1:0)
  if(joy)crouch+=.05*abs(sin(t*6+id))
  const fall=a==='stumble'?ease(0,.24,v)*(1-ease(.66,1,v)):0,idle=(1-run)*(shot||block||sit||low?0:1),shift=sin(t*.62+id*2.4)*idle
  crouch+=.36*fall+.055*R*(1-run*.5)+(a==='fake'?-.04*pulse:0)
  if(sit)crouch=hipR-.47
  o.hip=[.022*shift*(1-R),-crouch+run*(.035*s*cos(2*g)*-1)+.004*br*(1-run),(sit?-.02:-.02*run)-.16*fall]
  o.pitch=.05+.20*s*run+(p.has&&!shot?.10:0)+(guard?.42:0)+(low?.22*pulse:0)+(a==='pass'?.16*pulse:0)+(sad?.20:0)+(shot?-.05*lift+.16*load:0)+(sit?.04:0)+(a==='stepback'?-.18*pulse:0)
  if(guard)o.pitch=.46
  o.pitch+=.13*R*(1-run)-.34*fall+(style==='fade'?-.24*lift:0)+(a==='fake'?-.06*pulse:0)
  o.yaw=run*.10*sin(g)+(p.has&&!shot&&!talk?h*-.16:0);o.roll=run*.05*cos(g)-.035*shift+.22*fall*sin(v*7)
  o.spitch=(guard?.12:0)+.05*s+(sad?.22:0)+(p.has&&!shot?.06:0)-(shot?.05*lift:0)+(joy?-.08:0)+.012*br
  o.syaw=-run*.30*sin(g)+(shot?h*.18*lift:0);o.sroll=0
  if(a==='hesitate')o.sroll=.16*sin(2*PI*v)
  o.sroll+=.045*shift+.25*fall*sin(v*9+1)
  // weight leads the run: lean into acceleration, sit back to brake, bank through turns
  const L=this.lean;o.pitch+=clamp(L.z*.021,-.17,.17);o.spitch+=clamp(L.z*.010,-.08,.08);o.roll-=clamp(L.x*.017,-.15,.15);o.hip[0]+=clamp(L.x*.006,-.06,.06);o.hip[1]-=min(.05,hypot(L.x,L.z)*.004);o.syaw+=clamp(L.turn*.045,-.3,.3)
  if(/cross|behind/.test(a))o.sroll=h*.14*cos(v*PI)
  o.head=[-o.pitch*.75-o.spitch*.7+(sad?.5:0)+(shot?-.26*gather:0)+(p.has&&!shot?.02:0)+(joy?-.1:0),talk?.10*sin(t*1.1+id):(1-run)*.12*sin(t*.55+id*2.1),talk?.05*sin(t*1.7+id):0]
  if(block)o.head[0]-=.3*lift
  // eyes follow the play; the neck makes up what the chest does not cover
  const lk=this.gaze;if(lk.w>.01&&!sad){o.head[1]=mix(o.head[1],clamp(lk.yaw-o.syaw-o.yaw,-1.05,1.05),lk.w);o.head[0]=mix(o.head[0],clamp(-o.pitch*.75-o.spitch*.7+lk.pitch,-1.1,.7),lk.w)}
  // legs: planted feet travel backwards at ground speed, exactly cancelling the root's motion
  const fx=this.vel.x,fz=this.vel.z,ratio=p.gaitRatio||(p.vx!==undefined?3.18:2.7)
  const leg=(j,name)=>{
   const th=atan2(-sin(g)*j,-cos(g)*j),span=1.42-.51*s,air=clamp((abs(th)-span)/(PI-span)),arc=sin(min(1,air)*PI*.5)**2
   const stride=run*(-th+(th<0?-1:1)*PI*ease(0,1,air))/ratio,back=th<0?-1:1
   const slide=guard?abs(fx)*run:0,wide=guard?.24+.10*slide:shot||block?.13:.105+.02*(p.has?1:0),stag=guard?.05*j:shot?(j===h?.07:-.05):p.has?(j===h?-.11:.12):talk||!p.speed?j*.035:0
   const f=[j*wide+fx*stride*(1-.35*slide),arc*run*(.09+.24*s)*(1+.4*(th>0?1:0)),stag*(1-run)+fz*stride]
   let pit=run*(.75*s*ease(.55,1,abs(th)/span)*(th>0?1:-.35)*(1-air)+air*.9*(th>0?1:-.2)*(1-ease(.55,1,air)))
   if(sit){f[2]=.40+.03*j;f[1]=0;f[0]=j*.13;pit=0}
   if(z>.01){const drive=(a==='layup'||a==='dunk')&&style!=='two'&&j!==h;f[1]+=ride*(drive?.42:a==='dunk'?.16:.03);f[2]+=ride*(drive?.20:shot?-.06:block?-.14:-.10);pit=mix(pit,drive?.35:.75,ride)}
   if(fall){f[0]+=j*.10*fall;f[2]+=(j===h?.26:.10)*fall;pit-=.25*fall}
   if(style==='fade'&&z>.01&&j===h)f[2]+=.16*ride
   o[name]=[f[0],f[1],f[2],pit]
   return arc
  }
  leg(1,'fl');leg(-1,'fr')
  if(z>.01){} // jump height comes from the root
  // arms
  const S_=(j)=>[j*shX,shY-crouch,.0],B=ball
  const arm=(j,name)=>{
   const holds=p.has&&(j===(/^(cross|spin|behind)$/.test(a)&&v<.5?-h:h)),c=shY-crouch
   let q,elbow=[j*.55,-.75,-.6],curl=.45,palm=0
   const both=a==='dunk'&&style==='two'
   if(shot){
    const rel=j===h||both?1-ease(.80,.99,v):1-ease(.42,.62,v)
    const by=[B[0],B[1],B[2]]
    const up=j===h?[by[0]-h*.0,by[1]-.115,by[2]-.075]:[by[0]+j*.125,by[1]-.02,by[2]-.02]
    const flick=ease(.5,.62,v)
    if(!p.has){up[0]=j===h?h*.10:-h*.14;up[1]=c+(j===h?.52:.40);up[2]=j===h?.30+.08*flick:.26}
    if(a==='dunk'&&!p.has){up[1]=c+.40-.2*ease(.62,.8,v);up[2]=.45}
    if(both){up[0]=j*.13;up[1]=B[1]-.03;up[2]=B[2]-.03;if(!p.has){up[1]=c+.42-.2*ease(.62,.8,v);up[2]=.42}}
    const rest=[j*(shX+.10),c-.42,.12]
    q=up.map((x,i)=>mix(rest[i],x,(p.has?gather:1)*rel));elbow=[j*.35,-.6*(1-lift)-.1,.9];if(j!==h)elbow=[j*.9,-.4,.4]
    curl=.18+.25*flick;palm=j===h?-1.25*(1-flick)+.75*flick:0
   }else if(a==='stumble'){const k=fall;q=j===h?[j*mix(.34,.42,k),mix(c-.44,.20,k),mix(.14,-.40,k)]:[j*mix(.34,.62,k),c-mix(.44,.02,k)+.06*sin(v*17),mix(.14,.22,k)];curl=.15;elbow=[j*.6,-.2,-.9]
   }else if(a==='fake'){q=[B[0]+(j===h?0:j*.13),B[1]-(j===h?.11:.03),B[2]-.05];elbow=[j*.75,-.6,.2];curl=.2;palm=j===h?-.9:0
   }else if(a==='lift'){const k=p.cupLift||0;q=[j*.17,c-.28+.72*k,.27];elbow=[j*.9,-.3,.1];curl=.5}
   else if(a==='celebrate'&&id%2){const punch=ease(.1,.33,v)*(1-ease(.62,.94,v));q=j===h?[j*.24,c-.05+.42*punch,.24]:[j*.30,c-.38,.18];curl=1.25;elbow=[j*.9,-.5,.1]}
   else if(joy&&id%4===2){const w=abs(sin(t*9+id));q=[j*(.05+.19*w),c-.02,.36];curl=.1;palm=-.5;elbow=[j,-.3,-.1]} // clap
   else if(joy&&id%4===3){const w=sin(t*3.2+id);q=[j*(.62+.03*w),c+.12+.05*w,.16];curl=.15;elbow=[j*.5,-.9,-.3]} // arms wide
   else if(joy){const w=sin(t*8+j+id);q=[j*(.30+.06*w),c+.40+.05*w,.10];curl=.12;elbow=[j,-.1,.2]}
   else if(block){q=[j*(.16+.05*(1-lift)),mix(c-.32,c+.53,lift),mix(.2,.16,lift)];curl=.08;elbow=[j*.7,-.3,.5];if(a==='block'&&j!==h){q[1]-=.18*lift;q[0]+=j*.1}}
   else if(/pass|catch/.test(a)){
    if(a==='pass'){const k=ease(0,.36,v)*(1-ease(.6,1,v));q=[j*(.11+.05*k),c-.17+.03*k,.22+.32*k];palm=.4*k;curl=.12}
    else{const k=ease(.6,1,v);q=[j*.125,B[1]-.01,B[2]-.02];if(j!==h)q=[mix(q[0],j*.33,k),mix(q[1],c-.45,k),mix(q[2],.14,k)];curl=.3}
    elbow=[j*.9,-.55,-.2]
   }
   else if(holds){const top=max(B[1]+.115,.70);q=[B[0],min(top,c-.24),B[2]-.05];palm=-.15;curl=.28;elbow=[j*.7,-.25,-.8]}
   else if(/cross|spin|behind/.test(a)){q=[j*(.27+.12*pulse),c-.36+.08*pulse,(a==='behind'?-.10:.20)*pulse+.12]}
   else if(guard){const up=clamp(j*this.gaze.side*.5+.5),near_=this.gaze.near;q=[j*(.56+.02*br-.12*up*near_),c-.24+.03*sin(t*5+j)+.30*up*near_,.24+.12*up*near_];curl=.12;palm=-.5;elbow=[j*.4,-.9,-.3]}
   else if(a==='steal'){q=j===h?[j*(.25-.2*pulse),c-.36,.28+.30*pulse]:[j*.42,c-.3,.05];curl=.2}
   else if(talk&&(j===h||sin(t*.7+id)>.2)){q=[j*(.23+.05*sin(t*2.3)),c-.30+.06*sin(t*3.1+j)+.03*sin(t*5.3),.30+.05*sin(t*1.9)];curl=.35;palm=-.25;elbow=[j*.45,-.9,-.4]}
   else if(sit){q=[j*.16,.56,.34]}
   else if(sad){q=[j*.20,c-.50,.17];if(a==='tired'&&!p.speed)q=[j*.17,c-.47,.26]}
   else if(p.has){const gd=this.gaze.near;q=[j*(.36+.10*gd),c-.27+.10*gd,.20+.12*gd];curl=.2;palm=-.4;elbow=[j*.7,-.8,-.3]}
   else{
    const w=-sin(g)*j*run, // counter-swing
    len=mix(.545,.34,ease(.25,.8,s));
    const base=[j*(shX+.075-.03*run),c-mix(.545,.30,ease(.1,.7,s)*run)*(H/1.8),.045+.03*br*0]
    q=[base[0]-j*.05*max(0,w)*s,base[1]+(.05+.10*max(0,w))*abs(w)*s,base[2]+w*(.18+.20*s)+.04*s];curl=.45+.5*s;elbow=[j*.35,-.3,-1]
    if(R>.01&&!sad){const k=R*(1-.75*run),hi=this.recv||0;q=q.map((x,i)=>mix(x,[j*mix(.25,.14,hi),c-mix(.30,.10,hi)+.012*sin(t*2.6+id),mix(.27,.38,hi)][i],k));curl=mix(curl,.15,k);elbow=[j*.7,-.6,-.5]}
    else if(idle>.5&&!talk&&!sad&&id%5===1&&p.still){q=[j*.235,c-.47,.03];curl=1;elbow=[j,-.1,-.45]} // hands on hips
   }
   o[name]=q;o[name+'e']=elbow;o[name+'c']=[curl,palm]
  }
  arm(1,'hl');arm(-1,'hr')
  o.face=[talk?.25+.75*abs(sin(t*9.3+id))*abs(sin(t*2.7+id)):joy?.55:shot?.12:s>.7?.22:0,joy?1:talk?.3:sad?0:.22,((t+id*.9)%4.3<.13)?1:joy?.25:0,(guard||shot||block||low||s>.7)?1:sad?.5:0]
  return o
 }
 // Momentum and attention, both smoothed, in the actor's own frame
 feel(p,dt,c,s){
  const sp=p.speed||0,wx=this.dirX*sp,wz=this.dirZ*sp,L=this.lean,G=this.gaze,D=dt>0?dt:0
  if(!D||this.px===undefined||hypot(p.x-this.px,p.y-this.pz)>1.2){this.sx=wx;this.sz=wz;this.yaw0=this.root.rotation.y;L.x=L.z=L.turn=0;if(!D)G.w=0}
  const f=1-Math.exp(-D*7.5),ax=(wx-this.sx)*7.5,az=(wz-this.sz)*7.5;this.sx+=(wx-this.sx)*f;this.sz+=(wz-this.sz)*f
  const e=1-Math.exp(-D*12),tr=D&&p.action!=='spin'?atan2(sin(this.root.rotation.y-this.yaw0),cos(this.root.rotation.y-this.yaw0))/D:0;this.yaw0=this.root.rotation.y
  L.x+=(ax*c-az*s-L.x)*e;L.z+=(ax*s+az*c-L.z)*e;L.turn+=(clamp(tr,-9,9)-L.turn)*e;this.px=p.x;this.pz=p.y
  const A=this.aim;let w=0,y=0,pt=0
  if(A){const dx=A.x-p.x,dz=A.y-p.y,d=hypot(dx,dz);if(d>.25){y=atan2(dx*c-dz*s,dx*s+dz*c);pt=clamp(atan2(this.C.height*.93+(p.z||0)-A.z,d),-.7,.6);w=1-ease(1.9,2.7,abs(y));G.side=mix(G.side,clamp(y*2.2,-1,1),e);G.near=mix(G.near,A.near??0,e)}}
  const g=D?1-Math.exp(-D*8):1;G.w+=(w-G.w)*g;G.yaw+=(clamp(y,-1.5,1.5)-G.yaw)*g;G.pitch+=(pt-G.pitch)*g
  this.ready=(this.ready||0)+((this.alert?1:0)-(this.ready||0))*(1-Math.exp(-D*6));this.recv=(this.recv||0)+((this.alert===2?1:0)-(this.recv||0))*(1-Math.exp(-D*12))
 }
 // Where the held ball sits in the actor's frame
 held(p){
  const a=act(p),style=p.style||'',v=clamp(p.phase||0),h=(p.hand??1)<0?1:-1,pulse=sin(v*PI),c=this.J[this.idx.upperarm_l].y,s=clamp((p.speed||0)/6)
  const tr=/^(cross|behind|spin)$/.test(a),side=h*(tr?-cos(v*PI)*.34:.34),b=clamp(((p.bounce??.95)-.16)/.9)
  const d=[side*(1+(a==='behind'?.5*pulse:0)),mix(.13,.92,b)*(tr?.8:1),mix(.36,.24,tr?0:.3)+.12*s-(a==='behind'?.62*pulse:0)]
  if(a==='pass')return [0,c-.15,.24+.2*ease(0,.36,v)]
  if(a==='fake'){const k=sin(v*PI)**.7;return d.map((x,i)=>mix(mix(x,[h*.07,c-.20,.28][i],min(1,k*2)),[h*.10,c+.20,.27][i],ease(.35,1,k)))}
  if(a==='catch'){const k=ease(.65,1,v);return [mix(0,d[0],k),mix(c-.20,d[1],k),mix(.40-.13*v,d[2],k)]}
  if(/shoot|layup|dunk|shot|charge/.test(a)){
   const g=ease(0,.18,v),u=ease(.14,.5,v),mid=[h*.06,c-.22,.27],top=a==='dunk'?style==='two'||style==='oop'?[h*.03,c+.60,.36+.10*u]:style==='tomahawk'?[h*.19,c+.58,mix(-.16,.48,ease(.36,.56,v))]:[h*.17,c+.62,.34+.12*u]:style==='floater'?[h*.13,c+.52,.36]:a==='layup'?[h*.16,c+.56,.38]:[h*.115,c+.44,.24]
   if(style==='windmill'){const w=ease(.10,.56,v)*2*PI,k=sin(min(1,w/(2*PI))*PI);return d.map((x,i)=>mix(mix(mix(x,mid[i],g),top[i],u),[h*.40,c+.10-.52*cos(w*.5+2.2),.05-.50*sin(w*.5+2.2)][i],k*.85))}
   if(style==='oop'&&v<.5)return top
   return d.map((x,i)=>mix(mix(x,mid[i],g),top[i],u))
  }
  return d
 }
 update(p,t,dt,heading,ballWorld){
  const root=this.root;root.position.set(p.x,(p.z||0),p.y);root.rotation.set(0,heading,0)
  if(p.action==='spin')root.rotation.y-=((p.hand??1)<0?-1:1)*2*PI*ease(0,1,p.phase||0)
  const c=cos(root.rotation.y),s=sin(root.rotation.y)
  // travel direction in the actor's frame
  let vx=p.vx,vz=p.vy;const sp=p.speed||0
  if(!(Number.isFinite(vx)&&hypot(vx,vz)>.1)){vx=sin(heading);vz=cos(heading)}else{const l=hypot(vx,vz);vx/=l;vz/=l}
  this.dirX=vx;this.dirZ=vz;this.vel={x:vx*c-vz*s,z:vx*s+vz*c}
  this.feel(p,dt,c,s)
  const A=act(p),key=A+(p.has?1:0);if(key!==this.was){this.was=key;this.since=0}else this.since=(this.since??9)+dt
  const settle_=ease(0,.20,this.since),cont=this.pose&&dt>0
  let ball=[0,1,.3]
  if(p.has||/shoot|layup|dunk|catch/.test(A))ball=this.held(p)
  // one blended path for the ball; the hands are solved onto it, so they never part
  if(p.has&&this.ballLocal&&cont&&this.hadBall){const kb=1-Math.exp(-dt*mix(15,60,settle_));ball=ball.map((x,i)=>mix(this.ballLocal[i],x,kb))}
  this.hadBall=!!p.has;this.ballLocal=ball
  const o=this.target(p,t,ball),k=cont?1-Math.exp(-dt*mix(11,24,settle_)):1,q=this.pose
  if(q&&k<1)for(const n in o){if(n==='fl'||n==='fr'){const st=1-Math.exp(-dt*mix(18,75,settle_));for(let i=0;i<4;i++)o[n][i]=mix(q[n][i],o[n][i],st)}
   else if(Array.isArray(o[n])){const kk=(n==='hl'||n==='hr')&&p.has?1-Math.exp(-dt*mix(20,55,settle_)):k;for(let i=0;i<o[n].length;i++)o[n][i]=mix(q[n][i],o[n][i],kk)}else o[n]=mix(q[n],o[n],k)}
  this.pose=o
  // garments trail the acceleration
  const sway=this.uSway.value,tx=-this.vel.x*sp*.006,tz=-this.vel.z*sp*.007-.003;sway.x+=(tx-sway.x)*min(1,dt*9||1);sway.z+=(tz-sway.z)*min(1,dt*9||1);sway.y=t*7+(p.gait||0)*2
  this.solve(o);root.updateMatrixWorld(true)
  this.cell.value=mood(o.face,A)
 }
 // Level of detail: 0 portrait, 1 play. Each level shares every vertex buffer.
 lod(n){
  if(this.level===n)return;this.level=n
  for(const m of this.meshes){m.userData.full??=m.geometry;const f=m.userData.full;m.geometry=n?lodGeometry(f,n):f;if(m.userData.ink)m.userData.ink.geometry=m.geometry}
 }
 heldWorld(out){const b=this.ballLocal;return this.root.localToWorld(out.set(b[0],b[1],b[2]))}
 solve(o){
  const {J,P,W,idx}=this,I=n=>idx[n],par=man.parents
  const set=(n,q)=>{const i=I(n),u=par[i];W[i].copy(q);if(u>=0)P[i].copy(J[i]).sub(J[u]).applyQuaternion(W[u]).add(P[u])}
  set('Root',Q.identity());const pel=I('pelvis');W[pel].copy(qe(o.pitch*.55,o.yaw,o.roll));P[pel].copy(J[pel]);P[pel].x+=o.hip[0];P[pel].y+=o.hip[1];P[pel].z+=o.hip[2]-o.pitch*.10
  const base=W[pel],sp=['spine_01','spine_02','spine_03'];let acc=base.clone()
  sp.forEach((n,i)=>{acc.multiply(qe((o.pitch*.45+o.spitch)/3,o.syaw/3,o.sroll/3));set(n,acc)})
  const ch=acc.clone();set('neck_01',acc.clone().multiply(qe(o.head[0]*.4,o.head[1]*.4,o.head[2]*.4)));set('head',acc.clone().multiply(qe(o.head[0],o.head[1],o.head[2])))
  for(const [sd,j] of[['l',1],['r',-1]]){
   // shoulder girdle rises with the hand
   const tg=o['h'+sd],up=clamp((tg[1]-P[I('spine_03')].y-.10)/.55);set('clavicle_'+sd,ch.clone().multiply(qe(0,-j*.12*clamp(tg[2]/.6),j*.42*up)))
   const e=o['h'+sd+'e'],cp=o['h'+sd+'c'];this.limb('upperarm_'+sd,'lowerarm_'+sd,'hand_'+sd,tg,e)
   const hi=I('hand_'+sd),lo=I('lowerarm_'+sd);W[hi].copy(W[lo])
   // palm twist about the forearm, wrist flexion across it
   const ax=tmp.copy(J[hi]).sub(J[lo]).normalize().clone(),side=new T.Vector3().crossVectors(ax,Z).normalize()
   {const d=new T.Vector3().subVectors(J[I('middle_01_'+sd)],J[hi]).normalize(),a=new T.Vector3().subVectors(J[I('pinky_01_'+sd)],J[I('index_01_'+sd)]);a.addScaledVector(d,-a.dot(d)).normalize();W[hi].multiply(new T.Quaternion().setFromAxisAngle(a,cp[1]*j))}
   for(const f of['thumb','index','middle','ring','pinky'])for(let k=1;k<4;k++){
    const n=f+'_0'+k+'_'+sd,i=I(n),u=par[i],d=new T.Vector3().subVectors(J[I('middle_01_'+sd)],J[hi]).normalize(),nrm=new T.Vector3().crossVectors(d,new T.Vector3().subVectors(J[I('index_01_'+sd)],J[I('pinky_01_'+sd)])).normalize(),bend=new T.Vector3().crossVectors(d,nrm)
    const an=f==='thumb'?cp[0]*.35:cp[0]*(k===1?.75:1)*(1+.12*'xindexmiddleringpinky'.indexOf(f)/20);P[i].copy(J[i]).sub(J[u]).applyQuaternion(W[u]).add(P[u]);W[i].copy(W[u]).multiply(Q.setFromAxisAngle(bend,an*j))
   }
   const f=o['f'+sd],an=I('foot_'+sd),ankle=[f[0],f[1]+J[an].y+max(0,sin(f[3]))*.13,f[2]+J[an].z-.02-(1-cos(f[3]))*.05];this.limb('thigh_'+sd,'calf_'+sd,'foot_'+sd,ankle,[j*.16,.1,1],1)
   W[an].copy(qe(f[3],j*.14,0));const b=I('ball_'+sd);P[b].copy(J[b]).sub(J[an]).applyQuaternion(W[an]).add(P[an]);W[b].copy(qe(f[3]>0?f[3]*.35:f[3],j*.14,0))
  }
  this.B.head.scale.setScalar(1.12)
  const inv=new T.Quaternion
  this.list.forEach((b,i)=>{const u=par[i];if(u<0){b.quaternion.identity();return}b.quaternion.copy(inv.copy(W[u]).invert()).multiply(W[i]);if(i===pel)b.position.copy(P[i]).sub(P[u])})
 }
 // Two-bone IK. `pole` points toward the elbow or knee.
 limb(a,b,c,target,pole,leg){
  const {J,P,W,idx}=this,i=idx[a],k=idx[b],m=idx[c],u=man.parents[i]
  P[i].copy(J[i]).sub(J[u]).applyQuaternion(W[u]).add(P[u])
  const A=P[i],l1=J[i].distanceTo(J[k]),l2=J[k].distanceTo(J[m]),d=new T.Vector3(target[0],target[1],target[2]).sub(A);let r=d.length();const R=(l1+l2)*.997;if(r>R){d.multiplyScalar(R/r);r=R}if(r<.12){d.setLength(.12);r=.12}
  const n=d.clone().normalize(),pv=new T.Vector3(pole[0],pole[1],pole[2]);pv.addScaledVector(n,-pv.dot(n)).normalize()
  const x=(l1*l1-l2*l2+r*r)/(2*r),y=sqrt(max(0,l1*l1-x*x)),K=A.clone().addScaledVector(n,x).addScaledVector(pv,y),E=A.clone().add(d)
  // orient each bone with its rest bend plane so elbows and knees hinge the right way
  const frame=(dir,pol)=>{const z=dir.clone().normalize(),xx=new T.Vector3().crossVectors(pol,z).normalize(),yy=new T.Vector3().crossVectors(z,xx);return new T.Matrix4().makeBasis(xx,yy,z)}
  const r1=new T.Vector3().subVectors(J[k],J[i]),r2=new T.Vector3().subVectors(J[m],J[k])
  let rp=leg?new T.Vector3(0,0,1):new T.Vector3(sign(J[i].x)*.12,-.25,-1).normalize()
  const f1=frame(new T.Vector3().subVectors(K,A),pv),f2=frame(new T.Vector3().subVectors(E,K),pv),g1=frame(r1,rp),g2=frame(r2,rp)
  W[i].setFromRotationMatrix(f1.multiply(g1.transpose()));P[k].copy(K);W[k].setFromRotationMatrix(f2.multiply(g2.transpose()));P[m].copy(E)
 }
}
// Freeze the cast into light meshes that hold a resting and a cheering pose, for instanced crowds.
const flatOf={}
function flat(tx,uv,i,out){
 if(!tx?.image)return out.setRGB(1,1,1)
 const c=flatOf[tx.uuid]??=(()=>{const n=64,cv=document.createElement('canvas');cv.width=cv.height=n;const q=cv.getContext('2d',{willReadFrequently:true});q.drawImage(tx.image,0,0,n,n);return q.getImageData(0,0,n,n).data})()
 const u=((uv.getX(i)%1)+1)%1,v=((uv.getY(i)%1)+1)%1,k=(min(63,u*64|0)+64*min(63,(tx.flipY?1-v:v)*64|0))*4
 return out.setRGB(c[k]/255,c[k+1]/255,c[k+2]/255,T.SRGBColorSpace)
}
export function crowdMesh(p,rest){
 const a=new Actor({...p,number:0}),P=[],Q2=[],N=[],C=[],M=[],v=new T.Vector3,col=new T.Color
 const E=[];const shots=[rest,'cheer'].map(action=>{a.pose=null;a.update({...p,x:0,y:0,z:0,speed:0,phase:.4,action,hand:1},action==='cheer'?.2:1,0,0);a.skeleton.update();const hm=new T.Matrix4().fromArray(a.skeleton.boneMatrices,a.idx.head*16);E.push(farEyes(a.look.ch).map(q=>new T.Vector3(...q).applyMatrix4(hm)))
  return a.meshes.map(m=>{if(/face|hairline/.test(m.name))return null;const g=m.geometry,ix=g.userData.lod[2],o=[];for(let i=0;i<ix.count;i++){const k=ix.getX(i);v.fromBufferAttribute(g.attributes.position,k);m.applyBoneTransform(k,v);o.push(v.x,v.y,v.z)}return o})})
 a.meshes.forEach((m,j)=>{const A=shots[0][j],B=shots[1][j];if(!A)return
  const g=m.geometry,ix=g.userData.lod[2],e=g.attributes.aEdge,cloth=/jersey|tee|robe|skirt|shorts/.test(m.name),mc=m.material.color
  for(let t=0;t<ix.count;t+=3){if(e&&(e.getX(ix.getX(t))<0&&e.getX(ix.getX(t+1))<0))continue
   for(let q=0;q<3;q++){const i=t+q,k=ix.getX(i);P.push(A[i*3],A[i*3+1],A[i*3+2]);Q2.push(B[i*3],B[i*3+1],B[i*3+2])
    if(m.name==='jersey')col.setRGB(1,1,1);else flat(m.material.map,g.attributes.uv,k,col).multiply(mc)
    C.push(col.r,col.g,col.b);M.push(cloth?1:0)}}})
 E[0].forEach((q,i)=>{P.push(q.x,q.y,q.z);const k=E[1][i];Q2.push(k.x,k.y,k.z);C.push(.012,.007,.02);M.push(0)})
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('aCheer',new T.Float32BufferAttribute(Q2,3));g.setAttribute('aSkin',new T.Float32BufferAttribute(C,3));g.setAttribute('aCloth',new T.Float32BufferAttribute(M,1));g.computeVertexNormals();a.dispose();return g
}
// Floaters use the one-hand lift of a layup
const act=p=>p.style==='floater'&&p.action==='shoot'?'layup':p.action||''
export const heading=q=>{const a=cos(q),b=sin(q);return atan2(22*a+24*b,40*b-13*a)}
export {tex,canvasTex,hex,ease,mix,clamp,inject,NOISE}
