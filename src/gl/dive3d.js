// الغوص على اللؤلؤ ثلاثي الأبعاد: قاع رملي بشعاب ومحار، السنبوك على السطح، غوّاص مجسّم وحبل، وأسماك وأشعة ضوء
'use strict';

/* =========================================================
   3D PEARL DIVE
   The dive keeps its own numbers (x across 0..1, depth 0..1). Here the sea is a side-on 3D tank:
   X across, Y down from the surface, and a little depth along Z for the reef behind the diver.
   ========================================================= */
const GLD={D:null,own:[],mats:[],oy:[],fish:[],shafts:[],diver:null,rope:null,WD:600,Z0:120000};
const DIVE_H=340;
function glDiveEnd(){GLD.caustics=null;
  if(!GLD.D)return;
  for(const m of GLD.own)m.dispose();for(const m of GLD.mats)m.dispose(true,true);
  if(GLD.diver)GLD.diver.root.dispose(false,false);if(GLD.rope)GLD.rope.dispose();
  GLD.own=[];GLD.mats=[];GLD.oy=[];GLD.fish=[];GLD.shafts=[];GLD.diver=null;GLD.rope=null;GLD.D=null;W3.snap=true;
}
function diverFigure(){
  const sc=GL.scene,skin='#a8714a',root=new BABYLON.TransformNode('diver',sc),mk=(items,x,y)=>{const m=protoMesh(makeProto(items,false),'dv',GL.mats.people);m.parent=root;m.position.set(x,y,0);glCast(m);return m;};
  const body=mk([shp(sph(1,10),skin,0,0,0,{s:[15,24,11]}),shp(cyl(9,15,16,10),'#f3ead8',0,-9,0),shp(sph(13,10),skin,0,18,0),shp(sph(1,8),'#1f1712',0,21.5,1.5,{s:[13.4,8,13]}),
    shp(sph(2,5),'#2a1d18',-2.6,18.6,-5.8),shp(sph(2,5),'#2a1d18',2.6,18.6,-5.8),shp(boxm(5,1.6,2),'#e9dcc0',0,16.4,-6.2),shp(cyl(9,8,6,8),'#8a6a3a',8,2,-5)],0,0);
  const arm=()=>[shp(cyl(16,3.6,3.2,6),skin,0,-8,0),shp(sph(4,5),skin,0,-17,0)],leg=()=>[shp(cyl(18,4.4,3.6,6),skin,0,-9,0),shp(sph(1,5),skin,0,-19,-2,{s:[4,3,8]})];
  return {root,body,aL:mk(arm(),-8,8),aR:mk(arm(),8,8),lL:mk(leg(),-3.4,-12),lR:mk(leg(),3.4,-12),tilt:0};
}
function glDiveBuild(){
  const D=DIVE,s=GL.scene,Z0=GLD.Z0,WD=GLD.WD,sink=GL.matSink,Rn=mulberry(515);GLD.D=D;GL.matSink=GLD.mats;
  const geo=new Geo();
  // sky above, deep water behind, the sandy bed
  geo.quad([-3000,900,Z0+900],[3000,900,Z0+900],[3000,0,Z0+900],[-3000,0,Z0+900],'#8fc4e0','#f3e2b8');
  geo.quad([-3000,0,Z0+900],[3000,0,Z0+900],[3000,-DIVE_H-200,Z0+900],[-3000,-DIVE_H-200,Z0+900],'#3f9fc0','#0c3346');
  const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');g.fillStyle='#c9b08a';g.fillRect(0,0,256,256);
  for(let i=0;i<700;i++){g.fillStyle=i%3?'rgba(90,70,40,.12)':'rgba(255,245,215,.16)';g.fillRect(Rn()*256,Rn()*256,1+Rn()*3,1+Rn()*2);}
  for(let i=0;i<10;i++){g.strokeStyle='rgba(120,95,60,.16)';g.lineWidth=2;g.beginPath();const y=Rn()*256;g.moveTo(0,y);g.bezierCurveTo(80,y+10,170,y-10,256,y);g.stroke();}
  const t=new BABYLON.DynamicTexture('bed',cv,s,true);t.update();t.uScale=14;t.vScale=5;
  const bm=new BABYLON.StandardMaterial('bed',s);bm.diffuseTexture=t;bm.specularColor=BABYLON.Color3.Black();GLD.mats.push(bm);
  const bed=MB().CreateGround('bed',{width:4200,height:1500},s);bed.position.set(0,-DIVE_H-8,Z0+450);bed.material=bm;bed.receiveShadows=true;GLD.own.push(bed);
  // reef: coral, rocks and sea grass behind the diver, and ledges under the oysters that sit higher up
  for(let i=0;i<70;i++){const x=(Rn()-.5)*1700,z=Z0+40+Rn()*560,r=Rn(),sz=1.3+Rn()*1.6;
    if(r<.45)geo.add(crystalProto('coralp',(r*40)|0),x,-DIVE_H-8,z,Rn()*TAU,sz*1.3);else if(r<.75)geo.add(rockProto('coral',(r*40)|0),x,-DIVE_H-8,z,Rn()*TAU,sz);else geo.add(tuftProto('reeds',(r*40)|0),x,-DIVE_H-8,z,Rn()*TAU,sz,sz,sz,[.5,1,.8]);}
  const ledge=protoOf('ledge',()=>[shp(cyl(1,34,60,7),'#8a7a66',0,-.5,0),shp(cyl(.06,40,34,7),'#b8a888',0,.02,0)]);
  for(const o of D.oy){const x=(o.x-.5)*WD,y=-o.d*DIVE_H-7,h=DIVE_H+8+y;if(h>26)geo.add(ledge,x,y,Z0+16,o.ph,1,h,1,[.9+Rn()*.2,.9+Rn()*.2,1]);}
  // the dhow overhead, with its mast and sail
  geo.add(protoOf('hull',()=>[shp(sph(1,12),'#7a4a2a',0,0,0,{s:[250,54,74]}),shp(boxm(200,5,56),'#9a6a3d',0,22,0),shp(cyl(120,4,5,6),'#4a3a26',0,82,0),shp(boxm(8,22,8),'#f3ead8',-56,36,0),shp(sph(9,6),'#a8714a',-56,52,0)]),0,2,Z0+6,0,1);
  geo.quad([4,136,Z0+6],[44,94,Z0+6],[84,48,Z0+6],[4,48,Z0+6],'#e9dcc0');
  GLD.own.push(...geo.finish(true));
  // water surface, seen from below
  const wm=new BABYLON.StandardMaterial('surf',s);wm.diffuseColor=col3('#bfe6f2');wm.emissiveColor=col3('#5fb4cf');wm.alpha=.5;wm.specularColor=BABYLON.Color3.Black();wm.backFaceCulling=false;GLD.mats.push(wm);
  const surf=MB().CreateGround('surf',{width:4200,height:1100},s);surf.position.set(0,0,Z0+350);surf.material=wm;GLD.own.push(surf);
  // light shafts
  const lm=new BABYLON.StandardMaterial('shaft',s);lm.emissiveColor=new BABYLON.Color3(.78,.94,1);lm.disableLighting=true;lm.alpha=.085;lm.alphaMode=BABYLON.Engine.ALPHA_ADD;lm.backFaceCulling=false;lm.disableDepthWrite=true;lm.fogEnabled=false;GLD.mats.push(lm);
  for(let i=0;i<6;i++){const m=texQuad('shaft',[-22,0,0],[22,0,0],[70,-DIVE_H-10,0],[26,-DIVE_H-10,0],[0,0,1,1],lm);m.position.set((i-2.5)*WD*.2,0,Z0+120+i*30);GLD.own.push(m);GLD.shafts.push(m);}
  // oysters and fish
  const oyP=protoOf('oyster',()=>[shp(sph(1,8),'#6f6a5a',0,0,0,{s:[20,7,15]}),shp(sph(1,8),'#9a9280',0,3,0,{s:[18,5,13]}),shp(sph(2.4,5),'#ffffff',6,5,-4)],false);
  GLD.oy=D.oy.map(o=>{const m=protoMesh(oyP,'oy',GL.mats.people);m.position.set((o.x-.5)*WD,-o.d*DIVE_H-4,Z0);m.rotation.y=o.ph;m.scaling.setAll(1.35);glCast(m);GLD.own.push(m);return m;});
  const cols=['#f2b33c','#e07a63','#9fd0ea','#f6e7c8'];
  for(let i=0;i<10;i++){const c=cols[i%4],m=protoMesh(protoOf('fish'+c,()=>[shp(sph(1,6),c,0,0,0,{s:[16,7,4]}),shp(cyl(8,0,9,3),c,-10,0,0,{r:[0,0,-Math.PI/2]})],false),'fish',GL.mats.people);
    GLD.own.push(m);GLD.fish.push({m,y:-40-Rn()*(DIVE_H-90),z:Z0+90+Rn()*380,sp:(18+Rn()*30)*(i%2?1:-1),ph:Rn()*900,s:.7+Rn()*.9});}
  GL.matSink=sink;
  GLD.diver=diverFigure();
  if(typeof diveCaustics==='function')diveCaustics();
  GLD.rope=MB().CreateLines('rope',{points:[V3(0,0,0),V3(0,1,0),V3(0,2,0),V3(0,3,0),V3(0,4,0),V3(0,5,0),V3(0,6,0)],updatable:true},s);GLD.rope.color=new BABYLON.Color3(.92,.87,.74);
}
// returns true when the dive was drawn in 3D (bubbles and the HUD are then drawn on the 2D layer here)
function glDive(){
  if(!GL.ok)return false;
  const D=DIVE,asp=view.w/Math.max(1,view.h),Vh=DIVE_H/.66,WD=Math.round(clamp(Vh*asp*.94,200,900)/20)*20;
  if(GLD.D!==D||GLD.WD!==WD){glDiveEnd();if(GLB.B)glBattleEnd();if(GLR.R)glRaceEnd();GLD.WD=WD;glDiveBuild();}
  const Z0=GLD.Z0,cam=GL.cam,t=time,Dc=Vh/(2*Math.tan(.25)),cy=-DIVE_H*.42,sun=GL.sun,d=sun.direction;
  cam.fov=.5;cam.position.set(0,cy,Z0-Dc);cam.setTarget(V3(0,cy,Z0));
  sun.intensity=.55;sun.diffuse.set(.85,.97,1);GL.hemi.intensity=.78;GL.hemi.diffuse.set(.8,.95,1);GL.hemi.groundColor.set(.3,.5,.6);GL.sg.darkness=.55;
  sun.position.set(-d.x*1500,-DIVE_H/2-d.y*1500,Z0-d.z*1500);sun.orthoLeft=-600;sun.orthoRight=600;sun.orthoTop=600;sun.orthoBottom=-600;
  if(W3.lantern)W3.lantern.setEnabled(false);
  GL.scene.clearColor.set(.1,.3,.4,1);GL.scene.fogColor.set(.12,.36,.47);GL.scene.fogStart=Dc+80;GL.scene.fogEnd=Dc+1100;
  // diver: head first on the way down, upright on the way up
  const f=GLD.diver,dx=(D.x-.5)*WD,dy=-D.depth*DIVE_H-6,down=fishHold&&D.phase==='run'&&time-D.black>1.6&&D.left>0,k=Math.sin(t*8)*(down||D.depth>.03?.55:.15);
  f.tilt+=((down?Math.PI:0)-f.tilt)*.12;f.root.position.set(dx,dy+(D.depth<.03?Math.sin(t*2)*2:0),Z0);f.root.rotation.z=f.tilt;f.root.scaling.setAll(2.1);
  f.aL.rotation.z=2.6-k*.4;f.aR.rotation.z=-2.6+k*.4;f.aL.rotation.x=k*.5;f.aR.rotation.x=-k*.5;f.lL.rotation.x=k;f.lR.rotation.x=-k;
  const bx=-48,by=24,pts=[];for(let i=0;i<7;i++){const q=i/6,sag=Math.sin(q*Math.PI)*-14;pts.push(V3(bx+(dx-bx)*q,by+(dy+24-by)*q+sag,Z0));}
  GLD.rope=MB().CreateLines('rope',{points:pts,instance:GLD.rope});
  D.oy.forEach((o,i)=>{GLD.oy[i].setEnabled(!o.taken);});
  for(const q of GLD.fish){const span=WD*1.6+500,x=((q.ph+t*q.sp)%span+span)%span-span/2;q.m.position.set(x,q.y+Math.sin(t*1.3+q.ph)*8,q.z);q.m.rotation.y=q.sp>0?0:Math.PI;q.m.scaling.setAll(q.s);}
  GLD.shafts.forEach((m,i)=>{m.rotation.z=Math.sin(t*.4+i)*.05;m.visibility=.7+.3*Math.sin(t*.7+i*2);});
  if(typeof diveCausticsTick==='function')diveCausticsTick(time);
  GL.scene.render();
  // 2D layer: bubbles and the HUD
  const g=ctx,dp=view.dpr,W=view.w,H=view.h;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height);g.setTransform(dp,0,0,dp,0,0);
  const pj=(x,y)=>{const e=GL.engine,p=BABYLON.Vector3.Project(V3(x,y,Z0),BABYLON.Matrix.IdentityReadOnly,GL.scene.getTransformMatrix(),cam.viewport.toGlobal(e.getRenderWidth(),e.getRenderHeight())),q=view.w/e.getRenderWidth();return [p.x*q,p.y*q];};
  for(const b of D.bubbles){const q=(time-b.t0)/1.6,p=pj((b.x-.5)*WD+Math.sin(time*5+b.t0)*4,-b.d*DIVE_H+q*90+16);g.strokeStyle=`rgba(230,250,255,${.75*(1-q)})`;g.lineWidth=1.2;g.beginPath();g.arc(p[0],p[1],2+q*2.5,0,TAU);g.stroke();}
  drawDiveHud(g,W,H,pj(0,0)[1]);
  return true;
}
