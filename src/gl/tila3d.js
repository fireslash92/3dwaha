// لعبة التيلة بالـ 3D: بقعة تراب قريبة فيها دائرة الكون، وتيل زجاجي بنقوشه يتدحرج ويدور
'use strict';

const GLT={G:null,own:[],mats:{},meshes:new Map(),shot:null,Z0:240000};
const TS=130;   // circle units to world units
function tilaMat(k){
  if(GLT.mats[k])return GLT.mats[k];
  const t=TILA[k],cv=document.createElement('canvas');cv.width=128;cv.height=64;const g=cv.getContext('2d');
  g.fillStyle=t.col;g.fillRect(0,0,128,64);
  const c2=t.col2||'#ffffff';
  if(t.p==='cat'){g.fillStyle=c2;for(const x of [32,96]){g.beginPath();g.moveTo(x-14,32);g.quadraticCurveTo(x,6,x+14,32);g.quadraticCurveTo(x,58,x-14,32);g.fill();}}
  else if(t.p==='swirl'){g.strokeStyle=c2;g.lineWidth=7;for(let i=0;i<4;i++){g.beginPath();for(let x=0;x<=128;x+=4)g.lineTo(x,14+i*12+Math.sin(x/128*TAU*2+i)*8);g.stroke();}}
  else if(t.p==='stars'){g.fillStyle=c2;for(let i=0;i<26;i++){const x=(i*47)%128,y=(i*29)%64;g.beginPath();g.arc(x,y,1.6+(i%3),0,TAU);g.fill();}}
  else if(t.p==='milk'){const gr=g.createLinearGradient(0,0,128,64);gr.addColorStop(0,t.col);gr.addColorStop(.5,c2);gr.addColorStop(1,t.col);g.fillStyle=gr;g.fillRect(0,0,128,64);}
  else if(t.p==='metal'){const gr=g.createLinearGradient(0,0,0,64);gr.addColorStop(0,c2);gr.addColorStop(.5,t.col);gr.addColorStop(1,shade3(t.col,-.3));g.fillStyle=gr;g.fillRect(0,0,128,64);}
  else if(t.p==='pearl'){const gr=g.createLinearGradient(0,0,128,0);['#f6f2ea','#e0d4f0','#f0e6d0','#d8eef0','#f6f2ea'].forEach((c,i)=>gr.addColorStop(i/4,c));g.fillStyle=gr;g.fillRect(0,0,128,64);}
  else if(t.p==='eclipse'){g.strokeStyle=c2;g.lineWidth=6;g.beginPath();g.moveTo(0,32);g.lineTo(128,32);g.stroke();}
  else if(t.p==='clear'){g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,10,128,8);}
  const tx=new BABYLON.DynamicTexture('tila'+k,cv,GL.scene,true);tx.update();
  const m=new BABYLON.StandardMaterial('tila'+k,GL.scene);m.diffuseTexture=tx;m.specularColor=new BABYLON.Color3(1,1,1);m.specularPower=t.p==='metal'?40:96;
  if(t.p==='glow'||t.p==='eclipse')m.emissiveColor=col3(t.p==='glow'?'#3a8a6a':'#5a0a10');
  if(t.p==='clear'||t.p==='cat'){m.alpha=.86;}
  return GLT.mats[k]=m;
}
function glTilaEnd(){
  if(!GLT.G)return;
  for(const m of GLT.own)m.dispose();for(const m of GLT.meshes.values())m.dispose();if(GLT.shot)GLT.shot.dispose();
  GLT.own=[];GLT.meshes.clear();GLT.shot=null;GLT.G=null;W3.snap=true;
}
function glTilaBuild(){
  const G=TILA_G,s=GL.scene,Z0=GLT.Z0,Rn=mulberry(4242),B0=scene.area?BIOMES[scene.biome]:null,base=B0?B0.base:['#b8945e','#a8844e','#c9a46e'];GLT.G=G;
  const cv=document.createElement('canvas');cv.width=cv.height=512;const g=cv.getContext('2d');
  // packed earth, a little of the land around it showing at the edges
  const dirt=scene.area&&BIOMES[scene.biome].path||'#b8945e',gr=g.createRadialGradient(256,256,60,256,256,256);gr.addColorStop(0,dirt);gr.addColorStop(.7,dirt);gr.addColorStop(1,base[0]);g.fillStyle=gr;g.fillRect(0,0,512,512);
  for(let i=0;i<2400;i++){g.fillStyle=i%3?'rgba(70,45,20,.12)':'rgba(255,245,220,.14)';g.fillRect(Rn()*512,Rn()*512,1+Rn()*2.5,1+Rn()*2);}
  for(let i=0;i<40;i++){g.fillStyle='rgba(90,70,50,.35)';g.beginPath();g.ellipse(Rn()*512,Rn()*512,2+Rn()*4,1.5+Rn()*3,Rn()*3,0,TAU);g.fill();}
  // the circle scratched in the dirt with a stick
  g.strokeStyle='rgba(60,38,18,.75)';g.lineWidth=5;g.beginPath();g.arc(256,256,256*KOON_R/2.2,0,TAU);g.stroke();
  g.strokeStyle='rgba(255,240,210,.25)';g.lineWidth=2;g.beginPath();g.arc(256,256,256*KOON_R/2.2+3,0,TAU);g.stroke();
  const mt=canvasMat('koon',cv);mt.alphaCutOff=0;GLT.own.push(mt);
  const w=TS*4.4,gp=texQuad('koon',[-w/2,0,Z0+w/2],[w/2,0,Z0+w/2],[w/2,0,Z0-w/2],[-w/2,0,Z0-w/2],[0,0,1,1],mt);gp.receiveShadows=true;GLT.own.push(gp);
  const far=MB().CreateGround('kfar',{width:6000,height:6000},s);far.position.set(0,-.5,Z0);const fm=new BABYLON.StandardMaterial('kfar',s);fm.diffuseColor=col3(base[0]);fm.specularColor=BABYLON.Color3.Black();far.material=fm;far.receiveShadows=true;GLT.own.push(far,fm);
  // pebbles and tufts round the patch
  const geo=new Geo();for(let i=0;i<60;i++){const a=Rn()*TAU,r=TS*(1.35+Rn()*1.1);const x=Math.cos(a)*r,z=Z0+Math.sin(a)*r;if(Rn()<.6)geo.add(rockProto('wadi',(Rn()*9)|0),x,0,z,Rn()*TAU,.18+Rn()*.2);else geo.add(tuftProto(B0&&B0.bare||'fern',(Rn()*9)|0),x,0,z,Rn()*TAU,.9+Rn()*.5);}
  GLT.own.push(...geo.finish(true));
}
function tilaMesh(m,key){
  let s=GLT.meshes.get(key);
  if(!s){s=MB().CreateSphere('tila',{diameter:m.r*2*TS,segments:16},GL.scene);s.material=tilaMat(m.k);glCast(s);GLT.meshes.set(key,s);}
  return s;
}
function placeTila(s,m){s.position.set(m.x*TS,m.r*TS,GLT.Z0+m.z*TS);const v=Math.hypot(m.vx||0,m.vz||0);if(v>.001){s.rotation.x+=(m.vz||0)*.016/m.r*.5;s.rotation.z-=(m.vx||0)*.016/m.r*.5;}}
function glTila(){
  if(!GL.ok)return false;
  const G=TILA_G;if(GLT.G!==G){glTilaEnd();if(GLB.B)glBattleEnd();if(GLR.R)glRaceEnd();if(GLD.D)glDiveEnd();if(GLBULL.B)glBullEnd();glTilaBuild();}
  const Z0=GLT.Z0,cam=GL.cam,asp=view.w/Math.max(1,view.h),D=TS*(asp>1.2?3.9:5.2),so=shakeOffset();
  cam.fov=.5;cam.position.set(so[0],D*.84+so[1],Z0-D*.54-TS*.25);cam.setTarget(V3(0,0,Z0-TS*.12));
  const n=nightAmount()*.6,sun=GL.sun,d=sun.direction;
  sun.intensity=.78*(1-n)+.08;sun.diffuse.set(1,.95,.86);GL.hemi.intensity=mix(.6,.44,n);GL.hemi.diffuse.set(1,.97,.92);GL.hemi.groundColor.set(.62,.52,.4);GL.sg.darkness=mix(.35,.7,n);
  sun.position.set(-d.x*1500,-d.y*1500,Z0-d.z*1500);sun.orthoLeft=-500;sun.orthoRight=500;sun.orthoTop=500;sun.orthoBottom=-500;
  if(W3.lantern)W3.lantern.setEnabled(false);
  const bg=hex3(scene.bg||'#22301a');GL.scene.clearColor.set(bg[0],bg[1],bg[2],1);GL.scene.fogColor.set(bg[0],bg[1],bg[2]);GL.scene.fogStart=1400;GL.scene.fogEnd=3600;
  G.marbles.forEach((m,i)=>{const s=tilaMesh(m,'m'+i);s.setEnabled(m.won==null||Math.hypot(m.x,m.z)<2.1);placeTila(s,m);});
  // the shooter: on the line while aiming, rolling during a shot
  const sh=G.shot||(G.phase==='aim'||G.phase==='theirs'?{x:Math.cos(G.pos)*(KOON_R+.12),z:Math.sin(G.pos)*(KOON_R+.12),r:G.phase==='aim'?G.mySh.r:MR*1.3,k:G.phase==='aim'?G.shooterK:'dahl',vx:0,vz:0}:null);
  if(sh){if(!GLT.shot||GLT.shotK!==sh.k){if(GLT.shot)GLT.shot.dispose();GLT.shot=MB().CreateSphere('shooter',{diameter:sh.r*2*TS,segments:18},GL.scene);GLT.shot.material=tilaMat(sh.k);glCast(GLT.shot);GLT.shotK=sh.k;}GLT.shot.setEnabled(true);placeTila(GLT.shot,sh);}
  else if(GLT.shot)GLT.shot.setEnabled(false);
  GL.scene.render();
  const g=ctx,dp=view.dpr;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height);g.setTransform(dp,0,0,dp,0,0);
  if(G.phase==='aim'&&!G.charging||G.phase==='aim'){
    const e=GL.engine,pj=(x,z)=>{const p=BABYLON.Vector3.Project(V3(x*TS,2,Z0+z*TS),BABYLON.Matrix.IdentityReadOnly,GL.scene.getTransformMatrix(),cam.viewport.toGlobal(e.getRenderWidth(),e.getRenderHeight())),k=view.w/e.getRenderWidth();return [p.x*k,p.y*k];};
    const a=G.pos+Math.PI+G.aim,px=Math.cos(G.pos)*(KOON_R+.12),pz=Math.sin(G.pos)*(KOON_R+.12);
    g.fillStyle='#ffe08a';g.strokeStyle='rgba(40,20,5,.8)';g.lineWidth=1.5;
    for(let i=1;i<=9;i++){const q=pj(px+Math.cos(a)*i*.11,pz+Math.sin(a)*i*.11);g.globalAlpha=1-i*.08;g.beginPath();g.arc(q[0],q[1],4.2-i*.25,0,TAU);g.fill();g.stroke();}g.globalAlpha=1;
  }
  drawTilaHud(g,view.w,view.h);
  return true;
}
