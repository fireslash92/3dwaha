// تأثيرات المعارك بالـ 3D، بنفس أسلوب اللعبة المرسوم: قوس ضربة يلمع ويختفي، وغبار يتطاير عند سقوط الوحش،
// وحلقة نور على الأرض للشفاء والدفاع والاستدعاء، ودائرة سحر تحت من يلقي التعويذة، وكرات نار ونور تطير بذيل من الشرر
'use strict';

const BFX={live:[],seen:new WeakSet(),tex:{},mats:[],castT:{}};
// canvas pictures, made once per scene: a crescent for the slash, a soft ring, a magic circle, a round glow
function bfxTex(key){
  let t=BFX.tex[key];if(t&&t.getScene()===GL.scene&&!t.isDisposed?.())return t;
  const S=128,cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d'),c=S/2;
  if(key==='slash'){   // a crescent: bright along its outer edge, fading inward and toward both tips
    for(let i=0;i<60;i++){const a0=-1.25+i/60*2.5,a1=a0+2.5/60,w=Math.sin((i/60)*Math.PI);g.strokeStyle=`rgba(255,255,255,${.95*w})`;g.lineWidth=2+9*w;g.beginPath();g.arc(c,c+18,50,a0-Math.PI/2,a1-Math.PI/2);g.stroke();}
    const gr=g.createRadialGradient(c,c+18,30,c,c+18,56);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.75,'rgba(0,0,0,0)');g.globalCompositeOperation='destination-out';g.fillStyle=gr;g.fillRect(0,0,S,S);}
  if(key==='ring'){const gr=g.createRadialGradient(c,c,c*.55,c,c,c*.98);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.6,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,S,S);}
  if(key==='glow'){const gr=g.createRadialGradient(c,c,0,c,c,c);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,S,S);}
  if(key==='circle'){   // two rings with tick marks and a six-pointed star, like a drawn sigil
    g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3;g.beginPath();g.arc(c,c,58,0,TAU);g.stroke();g.lineWidth=2;g.beginPath();g.arc(c,c,46,0,TAU);g.stroke();
    for(let i=0;i<24;i++){const a=i/24*TAU;g.beginPath();g.moveTo(c+Math.cos(a)*47,c+Math.sin(a)*47);g.lineTo(c+Math.cos(a)*(i%2?52:56),c+Math.sin(a)*(i%2?52:56));g.stroke();}
    for(const o of [0,Math.PI/3]){g.beginPath();for(let i=0;i<=3;i++){const a=o+i/3*TAU-Math.PI/2;g[i?'lineTo':'moveTo'](c+Math.cos(a)*44,c+Math.sin(a)*44);}g.stroke();}
    g.beginPath();g.arc(c,c,12,0,TAU);g.stroke();}
  t=new BABYLON.DynamicTexture('bfx_'+key,cv,GL.scene,true);t.update();t.hasAlpha=true;return BFX.tex[key]=t;
}
function bfxMat(key,col){const m=new BABYLON.StandardMaterial('bfx',GL.scene);const t=bfxTex(key);m.disableLighting=true;m.opacityTexture=t;   // the picture gives the shape (its alpha); the colour is the effect's own
  m.emissiveColor=new BABYLON.Color3(...col);
  m.alphaMode=BABYLON.Engine.ALPHA_ADD;m.disableDepthWrite=true;m.backFaceCulling=false;m.fogEnabled=false;return m;}
// a picture on a square: facing the camera, or lying flat on the ground
function bfxQuad(key,col,flat){const p=MB().CreatePlane('bfx',{size:1},GL.scene);p.material=bfxMat(key,col);p.isPickable=false;if(flat)p.rotation.x=Math.PI/2;else p.rotation.x=BT;return p;}   // facing the arena's fixed camera, so a slash keeps its own tilt
function bfxAdd(o){o.t0=time;BFX.live.push(o);return o;}
// a point of the 2D stage (x across, y on screen) at the depth of the nearest figure under it
function bfxAt(x,y,SW){
  let best=null;const cand=[...B.enemies.filter(e=>e.alive||e.dieT!=null).map(e=>e.y),...members().map(id=>mPos(id).y)];
  for(const gy of cand)if(gy>=y-6&&(best==null||Math.abs(gy-y)<Math.abs(best-y)))best=gy;if(best==null)best=y;
  return V3(x-SW/2,Math.max(0,(best-y)/BCOS),bZ(best));
}
function bfxSpawn(f,SW){
  const k=f.kind,P0=bfxAt(f.x,f.y,SW),ground=V3(P0.x,1,P0.z);
  if(k==='slash'){
    for(let i=0;i<(f.big?2:1);i++){const q=bfxQuad('slash',f.big?[1,.7,.2]:[1,.88,.6]);q.position.copyFrom(P0);const r=(i?.7:-.8)+(Math.random()-.5)*.3;
      bfxAdd({m:[q],life:.3,tick:(o,k)=>{q.scaling.setAll((f.big?150:115)*(.6+k*.6));q.rotation.z=r+k*(i?-.5:.5);q.visibility=(1-k)**1.3;}});}
    if(glQuality())bfxBurst(P0,'spark',[1,.9,.6,.9],f.big?26:14,[2,4],[.25,.5],[25,55],-20);
  }
  if(k==='burst'){bfxBurst(ground,'cloud',[.86,.76,.6,.55],18,[18,34],[.6,1.1],[10,26],-6,false);if(glQuality())bfxBurst(P0,'spark',[1,.92,.7,.9],16,[2,4],[.3,.6],[20,40],-10);}
  if(k==='heal'){bfxRing(ground,[.25,1,.35],.9,30,120);bfxBurst(ground,'spark',[.45,1,.5,.95],22,[2.5,4.5],[.7,1.1],[8,16],14,true,[0,1,0],.25,10);}
  if(k==='guard'){const s=MB().CreateSphere('bfx',{diameter:1,segments:16},GL.scene);s.material=bfxMat('glow',[.2,.5,1]);s.material.alpha=.55;s.position.set(P0.x,P0.y+6,P0.z);
    bfxAdd({m:[s],life:.6,tick:(o,k)=>{s.scaling.setAll(60+k*30);s.visibility=.9*(1-k);}});bfxRing(ground,[.3,.6,1],.6,40,110);}
  if(k==='palm'){bfxRing(ground,[.25,.9,.3],.9,30,140);bfxRing(ground,[.6,1,.3],.9,20,100,.15);}
  if(k==='summon'){bfxCircle(ground,[1,.75,.25],.9,110);const c=MB().CreateCylinder('bfx',{height:1,diameter:1,tessellation:20,cap:BABYLON.Mesh.NO_CAP},GL.scene);c.material=bfxMat('glow',[1,.7,.25]);c.position.copyFrom(ground);
    bfxAdd({m:[c],life:.8,tick:(o,k)=>{c.scaling.set(40*(1-k*.5),160*Math.min(1,k*4),40*(1-k*.5));c.position.y=80*Math.min(1,k*4);c.visibility=.6*(1-k);}});}
  if(k==='fireball'||k==='orb'){
    const fire=k==='fireball',col=fire?[1,.42,.08]:[.5,1,.3],to=bfxAt(f.tx,f.ty,SW),g=bfxQuad('glow',col),h=bfxQuad('glow',fire?[1,.85,.5]:[.85,1,.7]);
    const em=new BABYLON.TransformNode('bfxem',GL.scene),tr=glPuff(em,{tex:'spark',add:true,n:60,box:2.5,c1:fire?[1,.7,.3,.9]:[.8,1,.6,.9],size:[3,6],life:[.15,.35],power:[1,4],grav:0,rate:120});
    bfxAdd({m:[g,h,em],ps:[tr],life:.4,tick:(o,k)=>{const p=BABYLON.Vector3.Lerp(P0,to,k);p.y+=Math.sin(k*Math.PI)*28;g.position.copyFrom(p);h.position.copyFrom(p);em.position.copyFrom(p);
      g.scaling.setAll(fire?46:36);h.scaling.setAll(fire?18:14);g.visibility=h.visibility=1;},end:()=>{bfxBurst(to,'spark',fire?[1,.7,.3,.9]:[.8,1,.6,.9],20,[2.5,5],[.25,.5],[20,45],-10);}});
  }
}
function bfxBurst(at,tex,c1,n,size,life,power,grav,add=true,dir=[0,1,0],spread=1,box=3){
  const em=new BABYLON.TransformNode('bfxem',GL.scene);em.position.copyFrom(at);
  const ps=glPuff(em,{tex,add,n,box,c1,size,life,dir,spread,power,grav,rate:0,burst:n});
  bfxAdd({m:[em],ps:[ps],life:life[1]+.1});
}
function bfxRing(at,col,life,r0,r1,delay=0){const q=bfxQuad('ring',col,true);q.position.copyFrom(at);q.visibility=0;
  bfxAdd({m:[q],life:life+delay,tick:(o,k0)=>{const k=Math.max(0,(k0*(life+delay)-delay)/life);q.scaling.setAll(r0+(r1-r0)*(1-(1-k)**2));q.visibility=k>0?(1-k):0;}});}
function bfxCircle(at,col,life,r){const q=bfxQuad('circle',col,true);q.position.copyFrom(at);
  bfxAdd({m:[q],life,tick:(o,k)=>{q.scaling.setAll(r*(.7+.3*Math.min(1,k*4)));q.rotation.y=k*1.6;q.visibility=Math.min(1,k*6)*(1-k)**.7;}});}
// called by glBattle every frame, before the scene is drawn
function bfxTick(SW){
  if(!B)return;
  for(const f of B.fx)if(!BFX.seen.has(f)){BFX.seen.add(f);try{bfxSpawn(f,SW);}catch(err){(window.__bfxErr=window.__bfxErr||[]).push(String(err));}}
  // a magic circle under whoever is casting
  for(const id of members()){const m=B.m[id];if(m.act==='cast'&&BFX.castT[id]!==m.actT){BFX.castT[id]=m.actT;const p=mPos(id);bfxCircle(V3(p.x-SW/2,1,bZ(p.y)),id==='aisha'?[.9,.4,1]:[1,.72,.25],.75,100);}}
  BFX.live=BFX.live.filter(o=>{const k=(time-o.t0)/o.life;
    if(k>=1){if(o.end)o.end();bfxFree(o);return false;}
    if(o.tick)o.tick(o,Math.max(0,k));return true;});
}
function bfxFree(o){for(const p of o.ps||[]){p.stop();p.dispose();}for(const m of o.m){if(m.material&&m.material.name==='bfx')m.material.dispose();m.dispose();}}
function bfxEnd(){for(const o of BFX.live)bfxFree(o);BFX.live=[];BFX.castT={};}
