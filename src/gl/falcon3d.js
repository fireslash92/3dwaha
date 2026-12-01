// الصقارة بالـ 3D: سهل رملي فيه شجيرات وغاف، ووكر عليه الصقر ببرقعه، وصقر يرفرف وينقضّ على حبارى تراوغ، والكاميرا خلفه
'use strict';

const GLF={F:null,own:[],mats:[],Z0:300000,cam:null};
const FU=10;   // metres to world units
/* models face +Z, centred on the body */
function falconProtos(col){
  const [back,belly,head]=col,dk=shade3(back,-.25),key='falc'+back;
  return {
    body:protoOf(key+'b',()=>{const a=[shp(sph(1,12),back,0,0,0,{s:[3.2,2.9,7.4]}),shp(sph(1,10),belly,0,-.8,.9,{s:[2.7,2.4,5.4]}),
      shp(sph(1,12),head,0,1.35,4.3,{s:[2.6,2.5,2.9]}),shp(sph(1,8),belly,1.05,.85,4.9,{s:[.8,1.1,1.2]}),shp(sph(1,8),belly,-1.05,.85,4.9,{s:[.8,1.1,1.2]}),
      shp(sph(.75,6),'#141010',1.05,1.6,5.2),shp(sph(.75,6),'#141010',-1.05,1.6,5.2),shp(sph(1,6),'#e9c040',0,1.3,5.6,{s:[.8,.6,.8]}),
      shp(cyl(1.5,.15,.95,6),'#3a3a40',0,1.05,6.3,{r:[1.75,0,0]}),
      shp(boxm(2.6,.3,4.4),dk,0,-.1,-6.2,{r:[.08,0,0]}),shp(boxm(1.6,.3,1.2),belly,0,-.1,-8.1)];
      if(back==='#f2efe8')for(let i=0;i<14;i++)a.push(shp(sph(.5,4),'#3a3a40',((i*37)%5-2)*.6,1.6+(i%3)*.3,-3+i*.5));
      else for(let i=0;i<5;i++)a.push(shp(boxm(2.2,.15,.25),dk,0,-1.6,-1.5+i*1.1));
      return a;},false),
    wing:protoOf(key+'w',()=>[shp(boxm(6,.4,3.4),back,3,0,0),shp(boxm(5.2,.32,2.4),back,8.2,0,-.7,{r:[0,.18,0]}),shp(boxm(3.4,.26,1.4),dk,12,0,-1.7,{r:[0,.35,0]}),shp(boxm(6,.2,1),belly,3,-.25,-1.2)],false),
    legs:protoOf(key+'l',()=>[shp(cyl(1.8,.5,.6,5),'#d9b030',.8,-2.4,.6),shp(cyl(1.8,.5,.6,5),'#d9b030',-.8,-2.4,.6),shp(sph(1,6),'#2a2420',.8,-3.3,.9,{s:[.8,.3,1.1]}),shp(sph(1,6),'#2a2420',-.8,-3.3,.9,{s:[.8,.3,1.1]})],false),
    hood:protoOf('fhood',()=>[shp(sph(1,10),'#6b3a20',0,1.5,4.2,{s:[2.85,2.75,3.1]}),shp(cyl(1.6,.4,.9,6),'#4a2814',0,4.1,4.2),shp(sph(1,6),'#a8322a',0,5,4.2,{s:[.7,.7,.7]}),shp(tor(2.6,.25,10),'#e9c86a',0,1,4.4,{r:[.3,0,0]})],false),
  };
}
function preyProtos(kind){
  if(kind==='pigeon')return {body:protoOf('pigeon',()=>[shp(sph(1,10),'#8a9098',0,0,0,{s:[2.6,2.4,5]}),shp(sph(1,8),'#b8bec6',0,-.5,.6,{s:[2.2,2,3.8]}),shp(sph(1,8),'#5a6470',0,1.2,3,{s:[1.7,1.7,1.8]}),shp(sph(1,6),'#6a8a7a',0,.4,2.2,{s:[1.8,1.2,1]}),
      shp(cyl(.8,.1,.5,5),'#e9d6c6',0,1,4.2,{r:[1.6,0,0]}),shp(boxm(2,.25,2.6),'#5a6470',0,0,-4)],false),
    wing:protoOf('pigeonw',()=>[shp(boxm(4.6,.3,2.4),'#9aa0a8',2.3,0,0),shp(boxm(3,.25,1.6),'#4a5058',6,0,-.5)],false)};
  return {body:protoOf('houbara',()=>{const a=[shp(sph(1,12),'#c9a878',0,0,0,{s:[3.4,3.1,6.2]}),shp(sph(1,10),'#f4efe4',0,-.9,.8,{s:[3,2.4,4.6]}),
      shp(cyl(4,1.3,2,8),'#e6dcc6',0,2.2,3.4,{r:[.7,0,0]}),shp(boxm(.5,3.2,1.2),'#1d1a1c',1.05,2,3.2,{r:[.7,0,0]}),shp(boxm(.5,3.2,1.2),'#1d1a1c',-1.05,2,3.2,{r:[.7,0,0]}),
      shp(sph(1,8),'#d6c29c',0,3.8,5,{s:[1.5,1.5,1.9]}),shp(cyl(1.6,.1,.6,5),'#5a4a3a',0,3.6,6.4,{r:[1.6,0,0]}),shp(sph(.5,5),'#1d1a1c',.62,4,5.4),shp(sph(.5,5),'#1d1a1c',-.62,4,5.4),
      shp(boxm(.3,1.6,.9),'#f4efe4',0,4.8,4.6,{r:[-.5,0,0]}),shp(boxm(2.8,.3,3.4),'#a8885a',0,.2,-6)];
      for(let i=0;i<8;i++)a.push(shp(sph(.6,4),'#6b5236',((i*3)%5-2)*.7,2.3,-3+i*.8));return a;},false),
    wing:protoOf('houbaraw',()=>[shp(boxm(6,.4,3.6),'#c9a878',3,0,0),shp(boxm(5,.3,2.8),'#f4efe4',8.2,0,-.4),shp(boxm(2.6,.26,2.2),'#1d1a1c',11.6,0,-.6)],false)};
}
function makeFlier(pr,sc0,legs,hood){
  const root=new BABYLON.TransformNode('flier',GL.scene),tilt=new BABYLON.TransformNode('ftilt',GL.scene);tilt.parent=root;root.scaling.setAll(sc0);
  const body=protoMesh(pr.body,'fbody',GL.mats.people);body.parent=tilt;glCast(body);
  const wings=[1,-1].map(s=>{const pv=new BABYLON.TransformNode('fwp',GL.scene);pv.parent=tilt;pv.position.set(s*1.3,.9,.6);const w=protoMesh(pr.wing,'fwing',GL.mats.people);w.parent=pv;if(s<0)w.scaling.x=-1;glCast(w);return pv;});
  const o={root,tilt,body,wings};
  if(legs){o.legs=protoMesh(pr.legs,'flegs',GL.mats.people);o.legs.parent=tilt;}
  if(hood){o.hood=protoMesh(pr.hood,'fhood',GL.mats.people);o.hood.parent=tilt;}
  GLF.own.push(root);return o;
}
// spread = 0 folded at rest, 1 open; beat drives the flap; stoop sweeps the wings back
function poseFlier(o,x,y,z,yaw,pitch,roll,beat,spread,stoop){
  o.root.position.set(x*FU,y*FU,GLF.Z0+z*FU);o.root.rotation.y=yaw;o.tilt.rotation.x=-pitch;o.tilt.rotation.z=roll;
  const f=Math.sin(beat*TAU)*.75*spread;
  o.wings.forEach((w,i)=>{const s=i?-1:1;w.rotation.z=s*(f-(1-spread)*.25-(stoop?.15:0));w.rotation.y=s*((1-spread)*1.38+(stoop?.85:0));w.scaling.set(spread<.2?.62:1,1,1);});
}
// in the wadi: the falconer's perch and his hooded falcon, which turns its head now and then
function falconPerch3D(){
  const x=FALC_PERCH.x,z=-FALC_PERCH.y,geo=new Geo();
  geo.box(x,0,z,3,26,3,'#6b4a2b');geo.add(protoOf('wakr',()=>[shp(cyl(3,9,9,10),'#a8322a',0,0,0),shp(cyl(1.2,10,10,10),'#e9c86a',0,1.6,0)],false),x,26,z,0,.9);
  geo.quad([x-14,.4,z+8],[x+14,.4,z+8],[x+14,.4,z-10],[x-14,.4,z-10],'#8a2a22');
  W3.own.push(...geo.finish(true));
  const own=GLF.own;GLF.own=[];const f=makeFlier(falconProtos(FALCONS.shaheen.col),1.05,true,true);GLF.own=own;
  poseFlier(f,0,0,0,0,0,0,0,0,false);f.root.position.set(x,26+1.4+3.6,z);f.root.rotation.y=Math.PI*.5;
  W3.dyn.push({m:f.body,anim:t=>{f.tilt.rotation.y=Math.sin(t*.7)*.25*(Math.sin(t*.23)>0?1:0);f.wings.forEach((w,i)=>w.rotation.z=(i?-1:1)*(-.25+(Math.sin(t*.4)>.97?Math.sin(t*30)*.5:0)));}});
  W3.own.push({dispose:()=>f.root.dispose(false,false)});
}
function glFalconEnd(){
  if(!GLF.F)return;
  for(const m of GLF.own)m.dispose(false,true);for(const m of GLF.mats)m.dispose();GLF.own=[];GLF.mats=[];GLF.F=null;GLF.cam=null;W3.snap=true;falcPreyScr=null;
}
function glFalconBuild(){
  const F=FALC,s=GL.scene,Z0=GLF.Z0,Rn=mulberry(5151);GLF.F=F;
  const sink=GL.matSink;GL.matSink=GLF.mats;
  const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');
  g.fillStyle='#d9b37c';g.fillRect(0,0,256,256);for(let i=0;i<1100;i++){g.fillStyle=i%3?'rgba(120,80,40,.10)':'rgba(255,240,200,.15)';g.fillRect(Rn()*256,Rn()*256,1+Rn()*3,1+Rn()*1.5);}
  for(let i=0;i<16;i++){g.strokeStyle='rgba(150,105,60,.13)';g.lineWidth=2;g.beginPath();const y=Rn()*256;g.moveTo(0,y);g.bezierCurveTo(80,y+9,170,y-9,256,y);g.stroke();}
  const W=4400,t=new BABYLON.DynamicTexture('fsand',cv,s,true);t.update();t.uScale=t.vScale=W/300;
  const sm=new BABYLON.StandardMaterial('fsand',s);sm.diffuseTexture=t;sm.specularColor=BABYLON.Color3.Black();GLF.mats.push(sm);
  const ground=MB().CreateGround('fground',{width:W,height:W},s);ground.position.set(0,0,Z0+W*.35);ground.material=sm;ground.receiveShadows=true;GLF.own.push(ground);
  const geo=new Geo();
  // shrubs and ghaf-like trees scattered over the plain, thicker where the prey hides
  for(let i=0;i<340;i++){const x=(Rn()-.5)*W*.9,z=Z0+(Rn()-.15)*W*.85;if(Math.hypot(x,z-Z0)<120)continue;
    const r=Rn();if(r<.62)geo.add(tuftProto('shrub',(Rn()*6)|0),x,0,z,Rn()*TAU,1.1+Rn()*.9);else if(r<.86)geo.add(rockProto('mesa',(Rn()*6)|0),x,0,z,Rn()*TAU,.35+Rn()*.5);else geo.add(acaciaProto((Rn()*3)|0),x,0,z,Rn()*TAU,.9+Rn()*.5);}
  for(let i=0;i<7;i++){const a=FALC.prey,an=i/7*TAU+Rn()*.5,r=34+Rn()*40;geo.add(tuftProto('shrub',i%6),a.x*FU+Math.cos(an)*r,0,Z0+a.z*FU+Math.sin(an)*r,Rn()*TAU,.9+Rn()*.5);}
  // dunes and far hills
  const hill=protoOf('hill',()=>[shp(ico(1,1),'#ffffff',0,0,0)]);
  for(let a=0;a<TAU;a+=.16){const r=1900+Rn()*500;geo.add(hill,Math.sin(a)*r,-20,Z0+W*.3+Math.cos(a)*r,Rn()*TAU,320+Rn()*240,90+Rn()*160,260,hex3(Rn()<.5?'#d9ab72':'#c99a62'));}
  // the falconers' camp: a tent, a few onlookers and camels resting
  tent(geo,-140,Z0-130,['#3a2a1c','#e6dcc6'],'#a8322a');
  const robe=['#f4efe4','#f4efe4','#e6dcc6','#8a6a44'],head=protoOf('rhead',()=>[shp(sph(8,6),'#b97d52',0,0,0)]);
  for(let i=0;i<9;i++){const x=-90+i*22+Rn()*8,z=Z0-150-Rn()*30,h=34+Rn()*6;geo.box(x,0,z,11,h,9,robe[i%4]);geo.add(head,x,h+5,z,0,1.1);}
  // the perch (wakr): a post with a padded top, and a small rug
  geo.box(0,0,Z0,3,14,3,'#6b4a2b');geo.add(protoOf('wakr',()=>[shp(cyl(3,9,9,10),'#a8322a',0,0,0),shp(cyl(1.2,10,10,10),'#e9c86a',0,1.6,0)],false),0,14,Z0,0,1);
  geo.quad([-30,.6,Z0-20],[30,.6,Z0-20],[30,.6,Z0-60],[-30,.6,Z0-60],'#8a2a22');geo.quad([-24,.8,Z0-26],[24,.8,Z0-26],[24,.8,Z0-54],[-24,.8,Z0-54],'#e9c86a');
  GLF.own.push(...geo.finish(true));
  GL.matSink=sink;
  try{for(let i=0;i<2;i++){const c=makeFarmCamel(i?'#c49a62':'#8c6a44',1);c.root.position.set(-210+i*50,0,Z0-120-i*40);c.root.rotation.y=.6+i;c.lift.position.y=-14;GLF.own.push(c.root);}}catch(_){}
  const f=FALC.f;GLF.bird=makeFlier(falconProtos(f.col),1.45,true,true);GLF.prey=makeFlier(preyProtos(FALC.c.prey),FALC.c.prey==='pigeon'?1.5:2.1,false,false);
}
function glFalcon(){
  if(!GL.ok)return false;
  const F=FALC;if(GLF.F!==F){glFalconEnd();if(GLB.B)glBattleEnd();if(GLR.R)glRaceEnd();if(GLD.D)glDiveEnd();if(GLBULL.B)glBullEnd();if(GLT.G)glTilaEnd();glFalconBuild();}
  const Z0=GLF.Z0,cam=GL.cam,b=F.bird,p=F.prey,dt=Math.min(.1,GL.engine.getDeltaTime()/1000||.016);
  // the falcon on its perch, then in the air
  const perched=F.phase==='ready'||F.phase==='flush',gone=F.phase==='caught'||F.phase==='done'&&F.res!=null;
  GLF.bird.hood.setEnabled(F.phase==='ready');GLF.bird.legs.setEnabled(perched||gone);
  if(perched)poseFlier(GLF.bird,0,1.4+.32,0,F.phase==='flush'?Math.sin(time*9)*.15:0,0,0,0,F.phase==='flush'?.3+Math.sin(time*14)*.2:0,false);
  else{const bank=b.lastYaw!=null?clamp(angDiff(b.yaw,b.lastYaw)/Math.max(dt,.001)*-.25,-.8,.8):0;b.bank=(b.bank||0)+(bank-(b.bank||0))*Math.min(1,dt*5);b.lastYaw=b.yaw;
    poseFlier(GLF.bird,b.x,b.y,b.z,b.yaw,gone?0:b.pitch-(b.stoop?.25:0),b.bank,b.flap,gone?.15:b.stoop?.55:1,b.stoop&&!gone);}
  const pd=F.phase==='ready';GLF.prey.root.setEnabled(!pd||true);
  if(pd)poseFlier(GLF.prey,p.x,.35,p.z,p.yaw,0,0,0,0,false);
  else poseFlier(GLF.prey,p.x,p.y,p.z,p.yaw,gone?0:-.05,0,p.flap,gone?.2:1,false);
  if(F.phase==='caught'&&!F.puffed){F.puffed=true;const at=V3(p.x*FU,1,GLF.Z0+p.z*FU);GLF.own.push(glPuff(at,{n:60,burst:50,box:6,c1:[.86,.74,.56,.7],size:[8,20],life:[.6,1.3],power:[10,26],spread:1,grav:-4}),glPuff(at.add(V3(0,6,0)),{n:20,burst:16,box:3,tex:'spark',c1:[.96,.9,.78,1],size:[3,6],life:[.8,1.6],power:[8,18],spread:1.2,grav:-10}));}
  // camera: beside the perch looking down the field, then chasing behind the falcon
  let pos,tgt;
  if(perched){pos=V3(-26,34,Z0-70);tgt=V3(p.x*FU*.35,10,Z0+p.z*FU*.35);if(F.phase==='flush'){tgt=V3(p.x*FU*.6,p.y*FU*.5+12,Z0+p.z*FU*.6);}}
  else{const yaw=b.yaw,bx=b.x*FU,by=b.y*FU,bz=Z0+b.z*FU,back=gone?90:50;pos=V3(bx-Math.sin(yaw)*back,by+(gone?50:15),bz-Math.cos(yaw)*back);
    const mx=(b.x+p.x)/2,mz=(b.z+p.z)/2,dist=Math.hypot(p.x-b.x,p.z-b.z),w=dist<40?.35:0;tgt=V3(bx*(1-w)+mx*FU*w+Math.sin(yaw)*60*(1-w),by*.8+p.y*FU*.2,bz*(1-w)+(Z0+mz*FU)*w+Math.cos(yaw)*60*(1-w));}
  if(!GLF.cam||F.phase!==GLF.camPh){GLF.camPh=F.phase;if(!GLF.cam)GLF.cam={p:pos.clone(),t:tgt.clone()};}
  const k=Math.min(1,dt*(perched?2:4));GLF.cam.p.addInPlace(pos.subtract(GLF.cam.p).scale(k));GLF.cam.t.addInPlace(tgt.subtract(GLF.cam.t).scale(k*1.4));
  if(GLF.cam.p.y<6)GLF.cam.p.y=6;
  const so=shakeOffset();cam.fov=perched?.7:.78+(b.stoop?.1:0);cam.position.set(GLF.cam.p.x+so[0],GLF.cam.p.y+so[1],GLF.cam.p.z);cam.setTarget(GLF.cam.t);
  const n=nightAmount()*.6,sun=GL.sun,d=sun.direction;
  sun.intensity=.85*(1-n)+.08;sun.diffuse.set(1,.94,.82);GL.hemi.intensity=mix(.62,.44,n);GL.hemi.diffuse.set(1,.97,.92);GL.hemi.groundColor.set(.7,.56,.4);GL.sg.darkness=mix(.35,.7,n);
  const cx=b.x*FU,cz=Z0+b.z*FU;sun.position.set(cx-d.x*1500,-d.y*1500,cz-d.z*1500);sun.orthoLeft=-700;sun.orthoRight=700;sun.orthoTop=700;sun.orthoBottom=-700;
  if(W3.lantern)W3.lantern.setEnabled(false);
  const sky=hex3('#bcd6e6');GL.scene.clearColor.set(sky[0],sky[1],sky[2],1);GL.scene.fogColor.set(.86,.8,.7);GL.scene.fogStart=900;GL.scene.fogEnd=2600;
  GL.scene.render();
  // where the prey is on screen, for the arrow in the HUD
  const e=GL.engine,pv=BABYLON.Vector3.Project(V3(p.x*FU,p.y*FU+6,Z0+p.z*FU),BABYLON.Matrix.IdentityReadOnly,GL.scene.getTransformMatrix(),cam.viewport.toGlobal(e.getRenderWidth(),e.getRenderHeight())),sk=view.w/e.getRenderWidth();
  const fwd=GLF.cam.t.subtract(GLF.cam.p),rel=V3(p.x*FU,p.y*FU,Z0+p.z*FU).subtract(GLF.cam.p),front=BABYLON.Vector3.Dot(fwd,rel)>0;
  let qx=pv.x*sk,qy=pv.y*sk;if(!front){qx=view.w-qx;qy=view.h*1.2;}
  falcPreyScr=[qx,qy,front&&qx>20&&qx<view.w-20&&qy>60&&qy<view.h-40];
  const g=ctx,dp=view.dpr;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height);g.setTransform(dp,0,0,dp,0,0);
  drawFalconHud(g,view.w,view.h);
  return true;
}
