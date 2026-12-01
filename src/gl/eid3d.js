// العيد بالـ 3D: رجال العرضة يرفعون العصي على إيقاع الرحماني، ولافتة «عيدكم مبارك» وفوانيس فوق الساحة، والمريحانة تتأرجح وناصر عليها
'use strict';

const EID_BPM=96;
/* ---------- the ʿarḍa: sticks raised and lowered together on the beat, the drummer beats the rahmani ---------- */
function eidDance(f,n,t){
  // on phones, only the dancers' bodies cast shadows: their arms, legs and sticks would double the draw calls of the square
  if(!f.lite&&lookTier()<2){f.lite=true;setTimeout(()=>{for(const m of f.root.getChildMeshes())if(m!==f.body&&m.name!=='head'&&GL.casters&&GL.casters.has(m)){GL.sg.removeShadowCaster(m,false);GL.casters.delete(m);}},0);}
  const beat=t*EID_BPM/60,ph=beat*Math.PI,b=Math.abs(Math.sin(ph)),i=+(n.id.slice(4))||0;
  if(n.dance==='stick'){
    if(!f.stick){const m=protoMesh(protoOf('ardastick',()=>[shp(cyl(30,1.3,1.5,6),'#6b4a2b',0,-12,0),shp(sph(2.6,6),'#4a2e18',0,3,0)],false),'stick',GL.mats.people);m.parent=f.armR.elbow;m.position.set(0,-5.6,-1.5);m.rotation.x=Math.PI*.62;glCast(m);f.stick=m;}
    const up=Math.sin(ph*.5+(i>=4?Math.PI*.15:0));
    f.armR.rotation.x=-2.3-up*.45;f.armR.rotation.z=.18;f.armR.elbow.rotation.x=.2+Math.max(0,-up)*.5;
    f.armL.rotation.x=-.5;f.armL.rotation.z=-.35;f.armL.elbow.rotation.x=1.25;
    f.lift.position.y=b*1.4;f.legL.rotation.x=f.legR.rotation.x=0;f.legL.knee.rotation.x=f.legR.knee.rotation.x=-b*.25;
    f.head.rotation.x=.08-b*.08;
  }else{
    if(!f.drum){const m=protoMesh(protoOf('rahmani',()=>[shp(cyl(11,13,13,16),'#8a5a2e',0,0,0,{r:[0,0,Math.PI/2]}),shp(cyl(.6,13.4,13.4,16),'#efe2c4',5.8,0,0,{r:[0,0,Math.PI/2]}),shp(cyl(.6,13.4,13.4,16),'#efe2c4',-5.8,0,0,{r:[0,0,Math.PI/2]}),
      shp(tor(13.2,.6,16),'#3a2418',0,0,0,{r:[0,0,Math.PI/2]})],false),'drum',GL.mats.people);m.parent=f.lift;m.position.set(0,17,-9);glCast(m);f.drum=m;}
    const l=Math.max(0,Math.sin(ph)),r=Math.max(0,Math.sin(ph+Math.PI));
    f.armL.rotation.x=-1.05-l*.5;f.armL.elbow.rotation.x=.6;f.armL.rotation.z=-.5;
    f.armR.rotation.x=-1.05-r*.5;f.armR.elbow.rotation.x=.6;f.armR.rotation.z=.5;
    f.lift.position.y=b*.6;f.head.rotation.x=.1;
  }
}

/* ---------- the square on Eid: a banner, strings of lanterns, and the swing ---------- */
function eidBanner(){
  const cv=document.createElement('canvas');cv.width=512;cv.height=96;const g=cv.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,96);gr.addColorStop(0,'#a8322a');gr.addColorStop(1,'#7a2018');g.fillStyle=gr;g.fillRect(0,0,512,96);
  g.strokeStyle='#e9c86a';g.lineWidth=5;g.strokeRect(8,8,496,80);
  for(let x=24;x<512;x+=48){g.fillStyle='#e9c86a';g.beginPath();g.moveTo(x,8);g.lineTo(x+8,18);g.lineTo(x,28);g.lineTo(x-8,18);g.fill();}
  g.fillStyle='#fff3cf';g.font='800 46px system-ui,"SF Arabic",sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillText('عيدكم مبارك',256,54);
  return cv;
}
function eidDecor3D(){
  const on=()=>eidOn()&&hourNow()>=5.5,sw=()=>swingOn();
  // banner between the two northern lamps, lanterns strung between all four
  const L=MAP.lamps,mt=canvasMat('eidbanner',eidBanner());mt.backFaceCulling=false;
  const bx0=L[0].x+36,bx1=L[1].x-36,by=L[0].y-2,bm=texQuad('eidbanner',[bx0,74,-by],[bx1,74,-by],[bx1,50,-by],[bx0,50,-by],[0,0,1,1],mt);W3.own.push(bm);W3.dyn.push({m:bm,vis:on});
  const poles=dynMesh([[bx0,by],[bx1,by]].map(([x,y])=>shp(boxm(3,76,3),'#6b4a2b',x,38,-y)),'eidpoles',on);
  const lan=[],glow=[];
  for(const [a,b] of [[0,2],[1,3],[0,1],[2,3]]){const A=L[a],B2=L[b],n=7;
    for(let k=1;k<n;k++){const u=k/n,x=A.x+(B2.x-A.x)*u,y=A.y+(B2.y-A.y)*u,h=62-Math.sin(u*Math.PI)*12,c=['#e9c86a','#c0392b','#2f7d4a'][k%3];
      lan.push(shp(cyl(6,4.6,4.6,6),c,x,h-4,-y),shp(cyl(1.6,2,5,6),'#6b4a2b',x,h,-y));glow.push(shp(sph(3.4,6),'#fff0b0',x,h-4,-y));}}
  dynMesh(lan,'eidlanterns',on);
  const gm=dynMesh(glow,'eidglow',on);const gmat=new BABYLON.StandardMaterial('eidglow',GL.scene);gmat.emissiveColor=new BABYLON.Color3(1,.86,.5);gmat.disableLighting=true;gm.material=gmat;GL.ownMats&&GL.ownMats.push(gmat);
  W3.dyn.push({m:gm,anim:t=>{gmat.alpha=.35+.65*nightAmount();}});
  // the swing: two A-frames and a crossbar; the ropes and the seat hang from a pivot
  const x=SWING_AT.x,z=-SWING_AT.y,H=96,frame=[];
  for(const s of [-1,1]){const px=x+s*26;frame.push(shp(boxm(4,100,4),'#6b4a2b',px,48,z-14,{r:[-.16,0,0]}),shp(boxm(4,100,4),'#6b4a2b',px,48,z+14,{r:[.16,0,0]}),shp(boxm(4,4,22),'#57381f',px,26,z));}
  frame.push(shp(cyl(56,3.4,3.4,8),'#7a5636',x,H,z,{r:[0,0,Math.PI/2]}));
  for(let i=0;i<5;i++)frame.push(shp(sph(3,6),['#c0392b','#e9c86a','#2f7d4a'][i%3],x-20+i*10,H-3,z));
  dynMesh(frame,'swingframe',sw);
  const piv=new BABYLON.TransformNode('swingpiv',GL.scene);piv.position.set(x,H,z);
  const RL=SWING_L*27,seat=dynMesh([shp(cyl(RL,.8,.8,4),'#cfb488',-12,-RL/2,0),shp(cyl(RL,.8,.8,4),'#cfb488',12,-RL/2,0),shp(boxm(28,2.4,9),'#8a5a2e',0,-RL,0),shp(boxm(30,1,10),'#a8322a',0,-RL+1.6,0)],'swingseat',sw);
  seat.parent=piv;W3.swing={piv,RL,H,x,z};W3.own.push({dispose:()=>piv.dispose(false,false)});
  W3.dyn.push({m:seat,anim:t=>{piv.rotation.x=SWG?-SWG.th:Math.sin(t*1.7)*.08;}});
}
// while swinging: Nasser sits on the seat, holding the ropes, and the camera watches from the side
function glSwingPose(){
  const S=SWG,w=W3.swing,f=W3.hero;if(!S||!w||!f)return;
  const th=S.th,sy=w.H-Math.cos(th)*w.RL,sz=w.z+Math.sin(th)*w.RL;
  f.root.position.set(w.x,sy-HIP_Y*1.06+.6,sz);f.root.rotation.set(-th,0,0);f.yaw=0;
  f.legL.rotation.x=f.legR.rotation.x=-1.45;f.legL.knee.rotation.x=f.legR.knee.rotation.x=1.2+Math.sin(th*2)*.25;
  f.armL.rotation.x=f.armR.rotation.x=-2.75;f.armL.rotation.z=-.42;f.armR.rotation.z=.42;f.armL.elbow.rotation.x=f.armR.elbow.rotation.x=.25;
  f.lift.position.y=0;f.head.rotation.x=-.1;
  const cam=GL.cam,D=185;cam.fov=.82;cam.position.set(w.x+D,w.H*.72,w.z-D*.2);cam.setTarget(V3(w.x,w.H*.5,w.z));
}
