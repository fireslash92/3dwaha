// مجسّمات العالم: الأشجار والنخيل والصخور والشجيرات والأعمدة والأسوار والبيوت والنافورة
'use strict';

/* =========================================================
   3D PROPS (built once as prototypes, then stamped into the scene)
   ========================================================= */
const PROTO={};
function protoOf(key,make,flat=true){return PROTO[key]||(PROTO[key]=makeProto(make(),flat));}

const ROCK_COL={snowrock:['#6e7880','#8a949c','#f4f8fa'],mudrock:['#5a4a36','#7a6a4e','#5f8a44'],mossrock:['#5a4a36','#7a6a4e','#5f8a44'],coral:['#c9b08a','#e6d2b0','#e07a63'],mesa:['#a8583a','#c9784a','#e0a070'],wadi:['#8a6a4e','#a98563',null],cityrock:['#5a5478','#8a82a8',null]};
function lampProto(){return protoOf('lamp',()=>[
  shp(cyl(4,9,11,8),'#3a322c',0,2,0),shp(cyl(48,2.6,3.4,6),'#2f2924',0,26,0),shp(boxm(11,2,11),'#2f2924',0,50,0),
  shp(boxm(8,11,8),'#ffdf9a',0,56.5,0),shp(cyl(5,2,13,4),'#2f2924',0,64,0,{r:[0,Math.PI/4,0]}),shp(sph(2.4,5),'#2f2924',0,67.5,0)]);}
function benchProto(){return protoOf('bench',()=>[
  shp(boxm(42,3,13),'#9a6a3d',0,11,0),shp(boxm(42,10,2.4),'#8a5c33',0,20,5.5),shp(boxm(3,11,3),'#5a3a1c',-18,5.5,-4),shp(boxm(3,11,3),'#5a3a1c',18,5.5,-4),shp(boxm(3,24,3),'#5a3a1c',-18,12,5.5),shp(boxm(3,24,3),'#5a3a1c',18,12,5.5)]);}
function barrelProto(){return protoOf('barrel',()=>[shp(cyl(24,17,17,10),'#8a5c33',0,12,0),shp(cyl(12,20,20,10),'#9a6a3d',0,12,0),shp(cyl(2,20.6,20.6,10),'#4a4038',0,6,0),shp(cyl(2,20.6,20.6,10),'#4a4038',0,18,0),shp(cyl(.6,15,15,10),'#6a4526',0,24.2,0)],false);}
function crateProto(){return protoOf('crate',()=>[shp(boxm(24,18,22),'#a8794a',0,9,0),shp(boxm(25,3,23),'#7d5434',0,2,0),shp(boxm(25,3,23),'#7d5434',0,16.5,0),shp(boxm(3,18,23),'#7d5434',-11,9,0),shp(boxm(3,18,23),'#7d5434',11,9,0)]);}
function columnProto(v){return protoOf('column'+v%2,()=>v%2?[shp(cyl(5,22,24,8),'#b8a078',0,2.5,0),shp(cyl(34,15,17,8),'#cdb890',0,22,0),shp(cyl(8,11,15,6),'#b8a078',3,42,0,{r:[0,0,.2]})]
  :[shp(cyl(5,22,24,8),'#b8a078',0,2.5,0),shp(cyl(58,14,17,8),'#cdb890',0,34,0),shp(cyl(5,21,15,8),'#b8a078',0,65,0),shp(boxm(22,4,22),'#a8906a',0,69,0)]);}
function crystalProto(kind,v){return protoOf('cr'+kind+v%3,()=>{
  if(kind==='mushroom'){const c=['#7be0c0','#9ad0ff','#c8a0ff'][v%3];return [[0,20,10],[-8,12,7],[8,9,6]].flatMap(([x,h,r])=>[shp(cyl(h,2.2,3,5),'#d8e8dc',x,h/2,0),shp(sph(1,6),c,x,h,0,{s:[r*2,r*1.1,r*2]})]);}
  if(kind==='coralp'){const c=['#e07a63','#d2577a','#f2b33c'][v%3],a=[shp(cyl(18,3.5,5,5),c,0,9,0)];[[-.5,10,22],[.45,-9,24],[-.1,2,34]].forEach(([r,x,y])=>a.push(shp(cyl(16,2,3.4,5),c,x,y,0,{r:[0,0,r]})));return a;}
  const c=['#bfe3f0','#9fd0ea','#d8f0fa'][v%3];return [[-8,28,12,.2],[2,46,15,0],[10,24,10,-.25]].map(([x,h,d,r],k)=>shp(cyl(h,0,d,5),k===1?c:'#8fc2dc',x,h/2,0,{r:[0,k,r]}));});}

function treeProto(kind,v){
  return kind==='pine'?pineProto(v):kind==='snowpine'?pineProto(v,true):kind==='palm'?palmProto(v):kind==='acacia'?acaciaProto(v):
    kind==='frank'?frankProto(v):kind==='mangrove'?mangroveProto(v):kind==='dead'?deadProto():kind==='gdead'?deadProto(true):kind==='pencil'?pencilProto(v):kind==='puff'?puffProto(v):oakProto(v);
}

/* ---------- houses: the painted front is kept, the body and roof are built around it ---------- */
function houseFacade(h,spr){
  const pad=2,cv=document.createElement('canvas'),s=spr.cv.width/spr.w;
  cv.width=spr.cv.width;cv.height=spr.cv.height;cv.getContext('2d').drawImage(spr.cv,0,0);
  return {cv,u:x=>(x+spr.ox)/spr.w,v:y=>(y+spr.oy)/spr.h,s,pad};
}
function buildHouse(geo,h,spr,depth,list){
  const W=h.w,Hh=h.wallH,x0=h.x,zf=-h.base,zb=zf+depth,F=houseFacade(h,spr),mat=canvasMat('house'+h.x,F.cv);
  const flat=!!h.arish,rise=flat?0:Math.min(46,h.roofH*.6),ov=flat?4:14,wall=flat?'#b8935a':h.wall?h.wall[0]:'#e6cfa2',wallSh=flat?'#96763f':h.wall?(h.wall[1]||h.wall[0]):'#c9ae80';
  // front wall, straight from the drawing
  const front=texQuad('hf',[x0,Hh,zf],[x0+W,Hh,zf],[x0+W,0,zf],[x0,0,zf],[F.u(0),F.v(-Hh),F.u(W),F.v(0)],mat,[0,.55,-.83]);
  list.push(front);glCast(front);front.receiveShadows=true;
  // side and back walls
  geo.quad([x0,Hh,zb],[x0,Hh,zf],[x0,0,zf],[x0,0,zb],wallSh);geo.quad([x0+W,Hh,zf],[x0+W,Hh,zb],[x0+W,0,zb],[x0+W,0,zf],wallSh);
  geo.quad([x0,Hh,zb],[x0+W,Hh,zb],[x0+W,0,zb],[x0,0,zb],wall);
  if(flat){
    geo.box(x0+W/2,Hh-1,zf+depth/2,W+ov*2,5,depth+ov*2,'#a8834e','#b9975c');
    const top=texQuad('hr',[x0-ov,Hh+h.roofH*.5,zf-ov+2],[x0+W+ov,Hh+h.roofH*.5,zf-ov+2],[x0+W+ov,Hh-2,zf-ov],[x0-ov,Hh-2,zf-ov],[F.u(-ov),F.v(-Hh-h.roofH-8),F.u(W+ov),F.v(-Hh+4)],mat,[0,.6,-.8]);
    list.push(top);
    return;
  }
  // hipped roof: the front slope carries the drawn tiles, the rest is coloured
  const eave=Hh-6,ridge=Hh+rise,zm=zf+depth/2,r0=h.roof?h.roof[0]:'#d0693f',r1=h.roof?h.roof[1]:'#a5432a',in9=20;
  const slope=texQuad('hr',[x0-ov+2,ridge,zm],[x0+W+ov-2,ridge,zm],[x0+W+ov,eave,zf-ov],[x0-ov,eave,zf-ov],[F.u(-ov),F.v(-Hh-h.roofH),F.u(W+ov),F.v(-Hh+7)],mat,[0,.8,-.6]);
  list.push(slope);glCast(slope);
  const back=texQuad('hb',[x0-ov+2,ridge,zm],[x0+W+ov-2,ridge,zm],[x0+W+ov,eave,zb+ov],[x0-ov,eave,zb+ov],[F.u(-ov),F.v(-Hh-h.roofH),F.u(W+ov),F.v(-Hh+7)],mat,[0,.8,.6]);list.push(back);
  geo.quad([x0-ov+in9,ridge,zm],[x0-ov+in9,ridge,zm],[x0-ov,eave,zf-ov],[x0-ov,eave,zb+ov],r1);
  geo.quad([x0+W+ov-in9,ridge,zm],[x0+W+ov-in9,ridge,zm],[x0+W+ov,eave,zb+ov],[x0+W+ov,eave,zf-ov],r1);
  geo.quad([x0-ov,eave,zf-ov],[x0+W+ov,eave,zf-ov],[x0+W+ov,eave,zb+ov],[x0-ov,eave,zb+ov],'#5b3820');
  if(h.snow){geo.quad([x0-ov+in9,ridge+1.5,zm],[x0+W+ov-in9,ridge+1.5,zm],[x0+W+ov-6,eave+rise*.45,zf+depth*.18],[x0-ov+6,eave+rise*.45,zf+depth*.18],'#f4f8fa');}
  // chimney
  const cx=x0+W*.78;geo.box(cx,ridge-rise*.5,zm+depth*.12,16,rise*.5+16,14,'#9a8670','#6f6456');
  h.smoke3={x:cx,y:ridge+18,z:zm+depth*.12};
}

/* ---------- the plaza fountain ---------- */
function buildFountain(F,list){
  const sc=GL.scene,root=new BABYLON.TransformNode('fountain',sc);root.position.set(F.x,0,-F.y);root.scaling.z=42/66;
  const stone=protoMesh(makeProto([
    shp(cyl(13,128,134,22),'#b9ad98',0,6.5,0),shp(cyl(3,134,134,22),'#d2c8b4',0,13.5,0),shp(cyl(4,140,140,22),'#9a8e7a',0,2,0),
    shp(cyl(34,12,17,10),'#c9bda6',0,17,0),shp(cyl(5,38,12,12),'#b9ad98',0,36.5,0),shp(cyl(3,40,38,12),'#d2c8b4',0,40.5,0),shp(cyl(16,7,9,8),'#c9bda6',0,48,0),shp(sph(9,8),'#d9cdb6',0,58,0)],false),'fstone');
  stone.parent=root;stone.receiveShadows=true;glCast(stone);list.push(stone);
  const wm=new BABYLON.StandardMaterial('water',sc);wm.diffuseColor=col3('#2a86a8');wm.emissiveColor=col3('#1a6680');wm.specularColor=new BABYLON.Color3(.6,.6,.55);wm.specularPower=140;
  if(typeof waterTexture==='function'){const tx=rippleTex(.5);wm.bumpTexture=tx;wm.bumpTexture.level=.3;LOOK.water.push({m:wm,tx,sp:.01});}wm.specularColor=new BABYLON.Color3(.9,.9,.8);wm.specularPower=48;wm.alpha=.86;if(GL.matSink)GL.matSink.push(wm);
  const water=MB().CreateDisc('fw',{radius:59,tessellation:24},sc);water.rotation.x=Math.PI/2;water.position.y=15.6;water.parent=root;water.material=wm;list.push(water);
  const bowl=MB().CreateDisc('fb',{radius:17,tessellation:14},sc);bowl.rotation.x=Math.PI/2;bowl.position.y=41.6;bowl.parent=root;bowl.material=wm;list.push(bowl);
  // falling water
  let ps=null;
  if(glQuality()){
    ps=new BABYLON.ParticleSystem('jet',GL.coarse?90:160,sc);ps.particleTexture=GL.dropTex||(GL.dropTex=(()=>{const t=new BABYLON.DynamicTexture('drop',{width:16,height:16},sc,false),g=t.getContext();const gr=g.createRadialGradient(8,8,0,8,8,8);gr.addColorStop(0,'rgba(240,252,255,1)');gr.addColorStop(1,'rgba(200,236,255,0)');g.fillStyle=gr;g.fillRect(0,0,16,16);t.update();t.hasAlpha=true;return t;})());
    ps.emitter=V3(F.x,60,-F.y);ps.minEmitBox=V3(-1,0,-1);ps.maxEmitBox=V3(1,0,1);
    ps.direction1=V3(-26,34,-20);ps.direction2=V3(26,48,20);ps.gravity=V3(0,-150,0);ps.minLifeTime=.5;ps.maxLifeTime=.85;ps.minSize=2;ps.maxSize=4.5;ps.emitRate=GL.coarse?70:130;
    ps.color1=new BABYLON.Color4(.9,.97,1,.9);ps.color2=new BABYLON.Color4(.75,.9,1,.7);ps.colorDead=new BABYLON.Color4(.8,.95,1,0);ps.blendMode=BABYLON.ParticleSystem.BLENDMODE_STANDARD;ps.minEmitPower=1;ps.maxEmitPower=1.2;ps.updateSpeed=.016;
    ps.start();list.push(ps);
  }
  return {water,bowl,ps,root};
}
