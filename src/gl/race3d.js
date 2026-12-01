// سباق الهجن ثلاثي الأبعاد: مضمار رملي بثلاثة مسارات، نوق مجسّمة تعدو، جبال الحجر في الأفق، والكاميرا تلاحق «الريح»
'use strict';

/* =========================================================
   3D CAMEL RACE
   The race logic is untouched (distance in metres, three lanes). Here one metre is RM units along X,
   lanes are spread along Z, and the 2D layer keeps the HUD, name tags and the rhythm ring.
   ========================================================= */
const GLR={R:null,own:[],mats:[],camels:[],Z0:80000,labels:[]};
const RM=12,LANE_Z=44;
const raceZ=lane=>GLR.Z0+(1-lane)*LANE_Z;
function camelProtos(col,rider){
  const key='camel'+col+rider,dk=shade3(col,-.18),lt=shade3(col,.12);
  return {body:protoOf(key,()=>[
    shp(sph(1,10),col,0,36,0,{s:[40,19,17]}),shp(sph(1,8),lt,-3,47,0,{s:[19,16,13]}),
    shp(cyl(28,6,9,7),col,22,49,0,{r:[0,0,-.62]}),shp(sph(1,8),col,32,63,0,{s:[13,8,8]}),shp(sph(1,6),lt,38,61,0,{s:[8,6,6]}),
    shp(sph(1.8,5),'#2a1d18',35,64.5,3.4),shp(sph(1.8,5),'#2a1d18',35,64.5,-3.4),shp(cyl(4,0,2.6,4),dk,28,68,3),shp(cyl(4,0,2.6,4),dk,28,68,-3),
    shp(cyl(15,1.2,2.4,5),dk,-21,34,0,{r:[0,0,.5]}),shp(sph(3.4,5),dk,-25,27,0),
    shp(boxm(17,3,19),rider,-3,55.5,0),shp(boxm(19,1.4,21),'#e9c86a',-3,53.6,0),
    shp(cyl(15,7,10,8),'#f4efe4',-3,65,0),shp(sph(8.5,8),'#c48a5e',-3,77,0),shp(sph(1,8),rider,-3,81,0,{s:[11,6,11]}),
    shp(cyl(9,2.6,2.8,5),'#f4efe4',2,66,5,{r:[0,0,-1]}),shp(cyl(9,2.6,2.8,5),'#f4efe4',2,66,-5,{r:[0,0,-1]})],false),
    leg:protoOf('cleg'+col,()=>[shp(cyl(17,5.4,4,6),col,0,-8,0),shp(cyl(15,3.4,3,6),dk,0,-22,0),shp(sph(1,6),dk,1,-30.5,0,{s:[7,3.4,6]})],false)};
}
function shade3(h,k){const c=hex3(h);return '#'+c.map(v=>Math.round(clamp(v*(1+k),0,1)*255).toString(16).padStart(2,'0')).join('');}
function makeCamel(col,rider){
  const pr=camelProtos(col,rider),sc=GL.scene,root=new BABYLON.TransformNode('camel',sc),lift=new BABYLON.TransformNode('cl',sc);lift.parent=root;
  const body=protoMesh(pr.body,'cbody',GL.mats.people);body.parent=lift;glCast(body);
  const legs=[[14,5],[14,-5],[-14,5],[-14,-5]].map(([x,z])=>{const m=protoMesh(pr.leg,'cleg',GL.mats.people);m.parent=lift;m.position.set(x,32,z);glCast(m);return m;});
  return {root,lift,legs};
}
function poseCamel(c,x,z,ph,run,wob){
  c.root.position.set(x,0,z);c.root.rotation.z=wob||0;
  const a=ph*TAU,k=run?.62:.04;
  c.legs[0].rotation.z=Math.sin(a)*k;c.legs[1].rotation.z=Math.sin(a+Math.PI)*k;c.legs[2].rotation.z=Math.sin(a+Math.PI*.9)*k;c.legs[3].rotation.z=Math.sin(a-.3)*k;
  c.lift.position.y=run?Math.abs(Math.sin(a))*2.6:0;c.lift.rotation.z=run?Math.sin(a*2)*.03:0;
}
function glRaceEnd(){
  if(!GLR.R)return;
  for(const m of GLR.own)m.dispose();for(const m of GLR.mats)m.dispose(true,true);for(const c of GLR.camels)c.root.dispose(false,false);
  GLR.own=[];GLR.mats=[];GLR.camels=[];GLR.labels=[];GLR.R=null;W3.snap=true;
}
function glRaceBuild(){
  const R=RACE,s=GL.scene,Z0=GLR.Z0,len=R.r.len*RM,night=nightAmount()>.5;GLR.R=R;
  const sink=GL.matSink;GL.matSink=GLR.mats;
  // sand
  const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d'),Rn=mulberry(77);
  g.fillStyle='#dcb682';g.fillRect(0,0,256,256);for(let i=0;i<900;i++){g.fillStyle=i%3?'rgba(120,80,40,.10)':'rgba(255,240,200,.14)';g.fillRect(Rn()*256,Rn()*256,1+Rn()*3,1+Rn()*1.5);}
  for(let i=0;i<14;i++){g.strokeStyle='rgba(150,105,60,.12)';g.lineWidth=2;g.beginPath();const y=Rn()*256;g.moveTo(0,y);g.bezierCurveTo(80,y+8,170,y-8,256,y);g.stroke();}
  const t=new BABYLON.DynamicTexture('sand',cv,s,true);t.update();t.uScale=(len+3200)/260;t.vScale=3000/260;
  const sm=new BABYLON.StandardMaterial('sand',s);sm.diffuseTexture=t;sm.specularColor=BABYLON.Color3.Black();GLR.mats.push(sm);
  const ground=MB().CreateGround('rground',{width:len+3200,height:3000},s);ground.position.set(len/2,0,Z0+700);ground.material=sm;ground.receiveShadows=true;GLR.own.push(ground);
  const geo=new Geo(),flat=(x0,x1,z0,z1,c)=>geo.quad([x0,.5,z1],[x1,.5,z1],[x1,.5,z0],[x0,.5,z0],c);
  // packed track, lane dashes, start line and the chequered finish
  flat(-500,len+700,Z0-LANE_Z*1.65,Z0+LANE_Z*1.65,'#cfa46c');
  for(let i=0;i<4;i++){const z=Z0+(1.5-i)*LANE_Z;for(let x=-200;x<len+400;x+=30)geo.quad([x,.9,z+1.1],[x+14,.9,z+1.1],[x+14,.9,z-1.1],[x,.9,z-1.1],'#f6e8c8');}
  for(let i=0;i<12;i++)for(let j=0;j<2;j++)geo.quad([len+j*6,1,Z0+LANE_Z*1.5-i*LANE_Z*.25],[len+j*6+6,1,Z0+LANE_Z*1.5-i*LANE_Z*.25],[len+j*6+6,1,Z0+LANE_Z*1.5-(i+1)*LANE_Z*.25],[len+j*6,1,Z0+LANE_Z*1.5-(i+1)*LANE_Z*.25],(i+j)%2?'#1d1a1c':'#ffffff');
  geo.box(len+6,0,Z0+LANE_Z*1.75,7,96,7,'#7a5636');geo.box(len+6,0,Z0-LANE_Z*1.75,7,96,7,'#7a5636');geo.box(len+6,84,Z0,10,22,LANE_Z*3.6,'#a8322a','#c0453a');
  GLR.labels.push({x:len+6,y:95,z:Z0-LANE_Z*1.75,txt:'خط النهاية',big:true});
  // fence, distance posts, the crowd at both ends
  const fz=Z0+LANE_Z*1.9;
  for(let x=-480;x<len+680;x+=46)geo.box(x,0,fz,4,20,4,'#7a5636');
  geo.box(len/2+100,14,fz,len+1160,3,2.4,'#8a6440');geo.box(len/2+100,7,fz,len+1160,3,2.4,'#8a6440');
  for(let m=100;m<R.r.len;m+=100){geo.box(m*RM,0,fz+10,4,44,4,'#6b4a2b');geo.box(m*RM,40,fz+10,44,17,3,'#fff6e2');GLR.labels.push({x:m*RM,y:49,z:fz+10,txt:`${AR(m)} م`});}
  const robe=['#f4efe4','#f4efe4','#1d1a1c','#c0392b','#2f6b4f','#e9c86a'],head=protoOf('rhead',()=>[shp(sph(8,6),'#b97d52',0,0,0)]);
  for(let m=-36;m<R.r.len+56;m+=1.5){if(!(m<30||m>R.r.len-50))continue;const R2=mulberry(Math.round(m*10)+3);
    for(let row=0;row<3;row++){const x=m*RM+R2()*8,z=fz+18+row*17+R2()*6,c=robe[(R2()*robe.length)|0],h=22+R2()*6;geo.box(x,row*5,z,9,h,7,c);geo.add(head,x,row*5+h+4,z,0,1);}}
  // obstacles
  for(const o of R.obs){const x=(o.d+1.2)*RM,z=raceZ(o.lane);if(o.kind==='rock')geo.add(rockProto('wadi',(o.d|0)),x,0,z,o.d,.62,.6,.62,[1.1,1.1,1.12]);else geo.add(tuftProto('shrub',(o.d|0)),x,0,z,o.d,1.5);}
  // palms and rocks beside the course, dunes and the Hajar range behind
  for(let x=-400;x<len+900;x+=170+Rn()*200){const z=fz+95+Rn()*150;if(Rn()<.6)geo.add(palmProto((Rn()*3)|0),x,0,z,Rn()*TAU,1.6+Rn()*.5);else geo.add(rockProto('mesa',(Rn()*4)|0),x,0,z,Rn()*TAU,1.5+Rn()*1.2);}
  for(let x=-600;x<len+900;x+=240+Rn()*260)geo.add(tuftProto('shrub',(Rn()*4)|0),x,0,Z0-LANE_Z*2.3-Rn()*90,Rn()*TAU,1.4+Rn());
  const hill=protoOf('hill',()=>[shp(ico(1,1),'#ffffff',0,0,0)]),mc=hex3(night?'#4a3f52':'#b98d6c'),m2=hex3(night?'#5a4a48':'#cfa077'),dn=hex3(night?'#6a5642':'#e2b980');
  for(let x=-1200;x<len+2200;x+=330){geo.add(hill,x+Rn()*200,-20,Z0+1500+Rn()*260,Rn()*TAU,330+Rn()*220,230+Rn()*240,240,mc);geo.add(hill,x+160+Rn()*200,-20,Z0+1080+Rn()*160,Rn()*TAU,280+Rn()*160,120+Rn()*130,200,m2);
    geo.add(hill,x+Rn()*260,-14,Z0+520+Rn()*180,Rn()*TAU,260+Rn()*160,34+Rn()*40,150,dn);}
  GLR.own.push(...geo.finish(true));
  GL.matSink=sink;
  GLR.camels=[makeCamel(R.mine.col,'#a8322a'),...R.riv.map(o=>makeCamel(o.col,o.rider))];
  GLR.dust=GLR.camels.map(c=>{const e=new BABYLON.TransformNode('dust',s);const ps=glPuff(e,{n:GL.coarse?30:60,box:6,c1:[.86,.72,.52,.45],size:[10,22],life:[.5,1],dir:[-1,.4,0],spread:.5,power:[6,14],grav:-1,rate:0});GLR.own.push(ps,e);return {e,ps};});
}
// returns true when the race was drawn in 3D; the caller then stops (HUD is drawn here too)
function glRace(){
  if(!GL.ok)return false;
  const R=RACE;if(GLR.R!==R){glRaceEnd();if(GLB.B)glBattleEnd();if(GLD.D)glDiveEnd();glRaceBuild();}
  const Z0=GLR.Z0,cam=GL.cam,asp=view.w/Math.max(1,view.h),k=time-R.t0,X=R.d*RM,so=shakeOffset(),pull=Math.max(1,1.25/asp),run=R.phase!=='count';
  cam.fov=.5;cam.position.set(X-70*pull+so[0],215*pull+so[1],Z0-400*pull);cam.setTarget(V3(X+(asp<1?30:95),30,Z0+6));
  const n=nightAmount()*.75,du=duskAmount(),sun=GL.sun,d=sun.direction;
  sun.intensity=.72*(1-n)+.06;sun.diffuse.set(1,mix(.93,.66,du),mix(.8,.42,du));
  GL.hemi.intensity=mix(.62,.44,n);GL.hemi.diffuse.set(mix(1,.5,n),mix(.96,.58,n),mix(.88,.95,n));GL.hemi.groundColor.set(mix(.66,.2,n),mix(.56,.22,n),mix(.42,.36,n));
  GL.sg.darkness=mix(.36,.75,n);
  sun.position.set(X-d.x*1500,-d.y*1500,Z0-d.z*1500);sun.orthoLeft=-560;sun.orthoRight=560;sun.orthoTop=560;sun.orthoBottom=-560;
  if(W3.lantern)W3.lantern.setEnabled(false);
  const sky=n>.4?[.16,.18,.3]:[mix(.98,.95,du),mix(.86,.66,du),mix(.66,.44,du)];
  GL.scene.clearColor.set(sky[0],sky[1],sky[2],1);GL.scene.fogColor.set(sky[0],sky[1],sky[2]);GL.scene.fogStart=900;GL.scene.fogEnd=2600;
  const st=time-R.stumble<.6;
  poseCamel(GLR.camels[0],X,raceZ(R.lane),R.gait||0,run,st?Math.sin((time-R.stumble)*20)*.1:0);
  R.riv.forEach((o,i)=>poseCamel(GLR.camels[i+1],o.d*RM,raceZ(o.lane),o.phase||0,run,0));
  if(GLR.dust){const pos=[[X,raceZ(R.lane),R.v||0],...R.riv.map(o=>[o.d*RM,raceZ(o.lane),o.v||0])];GLR.dust.forEach((q,i)=>{const [x,z,v]=pos[i];q.e.position.set(x-20,2,z);q.ps.emitRate=run?Math.min(60,v*4):0;});}
  GL.scene.render();
  // 2D layer: signs, name tags, HUD
  const g=ctx,dp=view.dpr,W=view.w,H=view.h;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height);g.setTransform(dp,0,0,dp,0,0);
  g.textAlign='center';g.textBaseline='middle';
  const pj=(x,y,z)=>{const e=GL.engine,p=BABYLON.Vector3.Project(V3(x,y,z),BABYLON.Matrix.IdentityReadOnly,GL.scene.getTransformMatrix(),cam.viewport.toGlobal(e.getRenderWidth(),e.getRenderHeight())),q=view.w/e.getRenderWidth();return [p.x*q,p.y*q,p.z];};
  for(const L of GLR.labels){if(Math.abs(L.x-X)>900)continue;const p=pj(L.x,L.y,L.z);if(p[2]<0||p[2]>1||p[0]<-60||p[0]>W+60)continue;
    g.font=`700 ${L.big?13:11}px system-ui,-apple-system,"SF Arabic",sans-serif`;g.fillStyle=L.big?'#fff6e2':'#6b4a2b';g.fillText(L.txt,p[0],p[1]);}
  g.font='700 10px system-ui,-apple-system,"SF Arabic",sans-serif';
  const tag=(x,z,name,mine)=>{const p=pj(x,96,z);if(p[0]<-30||p[0]>W+30)return p;g.fillStyle=mine?'rgba(169,71,42,.9)':'rgba(30,18,8,.55)';rr(g,p[0]-20,p[1]-7,40,14,6);g.fill();g.fillStyle=mine?'#fff':'#fdf3dc';g.fillText(name,p[0],p[1]);return p;};
  R.riv.forEach(o=>tag(o.d*RM,raceZ(o.lane),o.name,false));
  const me=tag(X,raceZ(R.lane),R.mine.name,true);
  drawRaceHud(g,W,H,me[0],me[1]-7,k);
  return true;
}
