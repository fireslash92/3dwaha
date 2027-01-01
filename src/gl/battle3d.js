// ساحة المعركة ثلاثية الأبعاد: أرض وأشجار وصخور من بيئة المنطقة، ناصر وعائشة مجسّمان، والوحوش لوحات حيّة واقفة في الساحة
'use strict';

/* =========================================================
   3D BATTLE ARENA
   The battle keeps its own stage coordinates (x across, y = depth). A long-lens camera is placed so
   that the 3D arena lines up with them, which lets hit sparks, numbers and marks stay on the 2D layer.
   ========================================================= */
const GLB={B:null,own:[],mats:[],figs:{},en:new Map(),mod:new Map(),pet:null,Z0:40000};
const BT=.45,BSIN=Math.sin(BT),BCOS=Math.cos(BT),BFOV=.24;
const bZ=y=>GLB.Z0-(y-220)/BSIN;
function battleColors(){
  const W2=scene.wadi||scene.fort;
  return scene.area&&BIOMES[scene.biome].bt?BIOMES[scene.biome].bt:W2?{s0:'#6b3f2a',s1:'#d39a62',r0:'#7a4a32',r1:'#a8694a',g0:'#d8bf8e',g1:'#b8956a',grass:'rgba(120,90,55,.5)'}:{s0:'#16261a',s1:'#2e4a2c',r0:'#1b2c1b',r1:'#24391f',g0:'#7f9f4c',g1:'#547a35',grass:'rgba(40,70,24,.5)'};
}
function glBattleEnd(){
  if(!GLB.B)return;
  if(typeof bfxEnd==='function')bfxEnd();
  for(const m of GLB.own)m.dispose();for(const m of GLB.mats)m.dispose(true,true);
  for(const k in GLB.figs)disposeFigure(GLB.figs[k]);if(GLB.rig){rigFree(GLB.rig);GLB.rig=null;}if(GLB.rigA){rigFree(GLB.rigA);GLB.rigA=null;}
  for(const m of GLB.mod.values())if(m)disposeMonster3D(m);GLB.mod.clear();
  GLB.own=[];GLB.mats=[];GLB.figs={};GLB.en.clear();GLB.pet=null;GLB.B=null;W3.snap=true;
}
function glBattleBuild(){
  GLB.B=B;const s=GL.scene,C=battleColors(),Z0=GLB.Z0,sink=GL.matSink;GL.matSink=GLB.mats;
  // far ground, and a painted patch under the fighters
  const far=new BABYLON.StandardMaterial('bfar',s);far.diffuseColor=col3(C.g1);far.specularColor=BABYLON.Color3.Black();GLB.mats.push(far);
  const big=MB().CreateGround('bground',{width:5000,height:5000},s);big.position.set(0,-.6,Z0);big.material=far;big.receiveShadows=true;GLB.own.push(big);
  const PW=1100,PH=820,cv=document.createElement('canvas');cv.width=PW;cv.height=PH;const g=cv.getContext('2d'),R=mulberry(31+scene.W);
  const gr=g.createRadialGradient(PW/2,PH/2,40,PW/2,PH/2,PW*.5);gr.addColorStop(0,C.g0);gr.addColorStop(.75,C.g1);gr.addColorStop(1,C.g1);g.fillStyle=gr;g.fillRect(0,0,PW,PH);
  // worn earth where the fight is: many soft, uneven patches instead of one clean oval
  for(let i=0;i<150;i++){const a=R()*TAU,q=Math.pow(R(),.7),x=PW/2+Math.cos(a)*q*250,y=PH/2+8+Math.sin(a)*q*120,r=22+R()*52,k=(1-q*.75)*.2,bg=g.createRadialGradient(x,y,0,x,y,r);bg.addColorStop(0,`rgba(${i%3?'168,132,84':'122,94,58'},${k})`);bg.addColorStop(1,'rgba(140,110,70,0)');g.fillStyle=bg;g.fillRect(x-r,y-r,r*2,r*2);}
  g.strokeStyle=C.grass;g.lineWidth=1.4;g.beginPath();for(let i=0;i<900;i++){const x=R()*PW,y=R()*PH;g.moveTo(x,y);g.lineTo(x-2,y-7);g.moveTo(x,y);g.lineTo(x+2,y-7);}g.stroke();
  for(let i=0;i<260;i++){g.fillStyle=i%2?'rgba(0,0,0,.08)':'rgba(255,255,255,.08)';circ(g,R()*PW,R()*PH,1+R()*2.4);}
  const eg=g.createRadialGradient(PW/2,PH/2,PW*.3,PW/2,PH/2,PW*.52);eg.addColorStop(0,'rgba(0,0,0,0)');eg.addColorStop(1,C.g1);g.fillStyle=eg;g.fillRect(0,0,PW,PH);
  const pm=canvasMat('bpatch',cv);pm.alphaCutOff=0;if(lookTier()>0){glSurface(pm,{amt:.8,warm:scene.area&&scene.biome==='snow'?0:.6,ground:true});glSurface(far,{amt:.8,ground:true});}
  const patch=texQuad('bpatch',[-PW/2,0,Z0+PH/2],[PW/2,0,Z0+PH/2],[PW/2,0,Z0-PH/2],[-PW/2,0,Z0-PH/2],[0,0,1,1],pm);patch.receiveShadows=true;GLB.own.push(patch);
  // scenery from the land we are fighting in
  const geo=new Geo(),B0=scene.area?BIOMES[scene.biome]:null,dark=!!scene.dark;
  const tree=B0?(B0.tree||(dark?null:'snowpine')):scene.wadi||scene.fort?'palm':null,rock=B0?(B0.rock==='pillar'?'col':B0.rock||'snowrock'):scene.wadi||scene.fort?'wadi':null;
  const put=(x,z)=>{const r=R(),sz=1.7+R()*.5;geo.sw=.8;
    if(dark){if(r<.55)geo.add(crystalProto(B0.crystal==='brazier'?'crystal':B0.crystal||'crystal',(r*30)|0),x,0,z,R()*TAU,sz*1.3);else geo.add(rockProto('mudrock',(r*9)|0),x,0,z,R()*TAU,sz,sz,sz,hex3(B0.wall[2]));return;}
    if(r<.62)geo.add(tree?treeProto(tree,(r*40)|0):treeProto(r<.3?'pine':'oak',(r*40)|0),x,0,z,R()*TAU,sz);
    else if(r<.85&&rock)geo.add(rock==='col'?columnProto((r*20)|0):rockProto(rock,(r*20)|0),x,0,z,R()*TAU,sz*.9);
    else geo.add(B0&&B0.bare?tuftProto(B0.bare,(r*20)|0):bushProto((r*20)|0),x,0,z,R()*TAU,sz);};
  const war=typeof isWar==='function'&&isWar();
  for(let i=0;i<(war?14:46);i++){const x=(R()-.5)*1300,z=Z0+(war?470:175)+R()*430;put(x,z);}
  if(!war)for(let i=0;i<10;i++){const sd=i%2?1:-1;put(sd*(380+R()*260),Z0-120+R()*280);}
  if(dark){const wc=hex3(B0.wall[1]),f='#'+wc.map(v=>Math.round(v*170).toString(16).padStart(2,'0')).join('');for(let i=-9;i<=9;i++)geo.box(i*80,0,Z0+640+((i*7)%3)*18,82,150+((i*5)%4)*26,60,f,B0.wall[1]);}
  // what grows at their feet: grass and flowers on green land, stubble and pebbles on dry land
  if(lookTier()>0){const gc=hex3(C.g0),ge=hex3(C.g1),green=gc[1]>gc[0]*1.02,snow=B0&&scene.biome==='snow',N=dark||snow?0:lookTier()>1?(green?620:260):(green?300:130),grass=new Geo(),peb=pebbleProto();grass.foot=true;grass.sw=.9;
    for(let i=0;i<N;i++){const x=(R()-.5)*1000,z=Z0+(R()-.42)*620,in0=Math.hypot(x/235,(z-Z0)/115);if(in0<.95&&R()<.94)continue;const m=Math.min(1,Math.hypot(x,z-Z0)/480),q=R(),k=1.12+R()*.25,s=1+R()*.7,t=[0,1,2].map(j=>(gc[j]+(ge[j]-gc[j])*m)*k);
      if(green&&q<.06)grass.add(grassProto(2),x,0,z,R()*TAU,s,s,s,[[1,1,1],[1,.85,.35],[.98,.5,.62],[.74,.62,1]][i%4]);
      else if(!green&&q<.4){grass.sw=0;grass.add(peb,x,0,z,R()*TAU,s*1.2,s,s*1.2,t.map(v=>v*.7));grass.sw=.9;}
      else grass.add(grassProto(green?(q<.55?0:1):3),x,0,z,R()*TAU,s,s*(.8+R()*.4),s,t);}
    GLB.own.push(...grass.finish(false));}
  if(war)warScenery(geo,R,Z0);
  GLB.own.push(...geo.finish(true));
  if(war&&glQuality())warSmoke(Z0);
  GL.matSink=sink;
  // the party
  // Nasser is the Blender model when it is in use, the built figure otherwise
  GLB.rig=!isMon()&&typeof rigBattleMake==='function'?rigBattleMake():null;
  GLB.rigA=(GLB.rig||isMon())&&typeof rigBattleMake==='function'&&members().includes('aisha')?rigBattleMake('aisha'):null;
  members().forEach(id=>{if(id==='hero'&&(GLB.rig||isMon())||id==='aisha'&&GLB.rigA)return;const f=id==='hero'?heroFigure():makeFigure(LOOKS.aisha,'','b_aisha');f.yaw=DIR_YAW.left;f.root.scaling.scaleInPlace(1.82);GLB.figs[id]=f;});
}
function battleSprite(key,L,Rr,up,dn){
  let sp=GLB.en.get(key);
  const s=Math.min(2.5,Math.max(1,view.dpr*stageDims().sc*1.05));
  if(sp&&Math.abs(sp.s-s)>.3){sp.mesh.dispose();sp.mat.dispose(true,true);GLB.en.delete(key);sp=null;}
  if(!sp){
    const cv=document.createElement('canvas');cv.width=Math.ceil((L+Rr)*s);cv.height=Math.ceil((up+dn)*s);
    const sink=GL.matSink;GL.matSink=GLB.mats;const mat=canvasMat('en',cv,true);GL.matSink=sink;
    const H=(up+dn)/BCOS,mesh=texQuad('en',[-L,H,0],[Rr,H,0],[Rr,0,0],[-L,0,0],[0,0,1,1],mat);GLB.own.push(mesh);
    sp={cv,g:cv.getContext('2d'),s,mat,mesh,L,up,dn};GLB.en.set(key,sp);
  }
  return sp;
}
function battleSpriteDraw(sp,x,y,SW,draw){
  const g=sp.g,s=sp.s;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,sp.cv.width,sp.cv.height);g.setTransform(s,0,0,s,-(x-sp.L)*s,-(y-sp.up)*s);
  try{draw(g);}catch(_){}
  sp.mat.diffuseTexture.update(true);sp.mesh.position.set(x-SW/2,0,bZ(y+sp.dn));
}
// returns true when the arena was drawn in 3D (the caller then draws only sparks and numbers on top)
function glBattle(t,so,z,fx0,fy0){
  if(!GL.ok)return false;
  if(GLB.B!==B){glBattleEnd();if(GLR.R)glRaceEnd();if(GLD.D)glDiveEnd();glBattleBuild();}
  const {sc,ox,oy,SW}=stageDims(),cam=GL.cam,Z0=GLB.Z0;
  // camera: line the arena up with the stage coordinates
  const k=sc*z,xc=(view.w/2-(ox+so[0])-sc*fx0*(1-z))/k,yc=(view.h/2-(oy+so[1])-sc*fy0*(1-z))/k,D=view.h/(2*k*Math.tan(BFOV/2));
  const tx=xc-SW/2+Math.sin(t*.35)*3,tz=bZ(yc);
  cam.fov=BFOV;cam.position.set(tx,D*BSIN,tz-D*BCOS);cam.setTarget(V3(tx,0,tz));
  // light
  const n=(scene.dark?.8:scene.interior?0:nightAmount())*.6,du=scene.dark?0:duskAmount(),sun=GL.sun,d=sun.direction;
  sun.intensity=.92*(1-n)+.12;CINE.see.w=0;d.set(.5,-1,.42);d.normalize();sun.diffuse.set(1,mix(.95,.66,du),mix(.84,.42,du));
  GL.hemi.intensity=mix(.68,.52,n);GL.hemi.diffuse.set(mix(1,.5,n),mix(.97,.58,n),mix(.92,.95,n));GL.hemi.groundColor.set(mix(.6,.2,n),mix(.55,.22,n),mix(.45,.36,n));
  GL.sg.darkness=mix(.38,.7,n);
  sun.position.set(-d.x*1500,-d.y*1500,Z0-d.z*1500);sun.orthoLeft=-520;sun.orthoRight=520;sun.orthoTop=520;sun.orthoBottom=-520;
  if(W3.lantern)W3.lantern.setEnabled(false);
  const C=battleColors(),fc=hex3(C.g1),li=mix(.95,.4,n);
  GL.scene.clearColor.set(fc[0]*li,fc[1]*li,fc[2]*mix(1,1.4,n)*li,1);GL.scene.fogColor.set(fc[0]*li,fc[1]*li,fc[2]*mix(1,1.4,n)*li);GL.scene.fogStart=D+260;GL.scene.fogEnd=D+760;
  // party
  for(const id of members()){
    const f=GLB.figs[id],rig=id==='hero'?GLB.rig:id==='aisha'?GLB.rigA:null;if(!f&&!rig)continue;if(id==='hero'&&B.beast>0){(rig||f).root.setEnabled(false);if(f&&rig)f.root.setEnabled(false);continue;}
    const m=B.m[id],p=mPos(id),ha=time-m.actT,hh=time-m.hitT,ko=mHP(id)<=0;let dx=0,dy=0;
    const lunging=m.act==='lunge'&&ha<.5;
    if(lunging)dx=-Math.sin(ha/.5*Math.PI)*46;
    if(m.act==='cast'&&ha<.6)dy=Math.sin(ha/.6*Math.PI)*10;
    if(m.act==='win')dy=Math.abs(Math.sin(ha*6+(id==='aisha'?1:0)))*10*Math.max(0,1-ha/2.5);
    if(hh<.35)dx+=Math.sin(hh*70)*3;
    if(rig){const mv=k=>m.act===k?ha:-1;rig.root.setEnabled(!(hh<.35&&Math.floor(hh*20)%2&&!ko));
      rigBattle(rig,{x:p.x-SW/2+dx,z:bZ(p.y),h:dy,ko,lunge:mv('lunge'),cast:mv('cast'),win:mv('win'),low:mHP(id)<mStat(id,'hp')*.3,hit:hh<.35?hh:-1,t,dt:.016});continue;}
    poseFigure(f,p.x-SW/2+dx,0,'left',lunging,lunging?ha*20:0,.016,t,id==='hero'?0:2);
    f.root.position.set(p.x-SW/2+dx,ko?2:dy,bZ(p.y));
    f.root.rotation.x=ko?-1.35:0;
    const cast=m.act==='cast'&&ha<.6,win=m.act==='win'&&ha<2.5;
    if(cast||win){f.armL.rotation.x=-2.4;f.armR.rotation.x=f.cane?-.25:-2.4;}else if(lunging){f.armR.rotation.x=-1.6+Math.sin(ha/.5*Math.PI)*1.2;}
    f.root.setEnabled(!(hh<.35&&Math.floor(hh*20)%2&&!ko));
  }
  // monsters and the tamed companion: their own drawings, standing in the arena
  const seen=new Set();
  const model=(key,e)=>{const w=GLB.mod.get(key);if(w&&(w.pend&&RIG.st[w.pend]!=='loading'||w.look!==e.d)){disposeMonster3D(w);GLB.mod.delete(key);}if(!GLB.mod.has(key)){const n=makeMonster3D(e);if(n)n.look=e.d;GLB.mod.set(key,n);}return GLB.mod.get(key);};
  const place=(m,x,y,face,sc0,actT,hitT,dieT,boss)=>{
    const act=time-actT<.5,hit=time-hitT<.35,kb=hit?Math.max(0,1-(time-hitT)/.25)*(boss?4:9):0,age=dieT!=null?time-dieT:0,k=dieT!=null?Math.max(.02,1-age/.6):1;
    m.root.setEnabled(dieT!=null?age<.6:true);
    m.root.position.set(x-SW/2+face*((act?Math.sin(Math.min(1,(time-actT)/.5)*Math.PI)*22:0)-kb)+(hit?Math.sin((time-hitT)*60)*3:0),dieT!=null?-age*14:0,bZ(y));
    m.root.rotation.y=m.faceCam?(m.faceCam===true?Math.PI/2:m.faceCam):face>0?m.yaw||0:Math.PI-(m.yaw||0);m.root.rotation.z=dieT!=null?-face*age*1.6:0;
    // squash and stretch: breathing at rest, a crouch then a stretch into the attack, a squash when struck
    let sx=1,sy=1+.025*Math.sin(t*2.2+(m.ph||(m.ph=Math.random()*6))),sz=1;
    if(act){const q=(time-actT)/.5;if(q<.3){const w=Math.sin(q/.3*Math.PI/2);sy*=1-.14*w;sx*=1+.1*w;sz*=1+.08*w;}else{const w=Math.sin((q-.3)/.7*Math.PI);sx*=1+.16*w;sy*=1-.06*w;}}
    if(hit){const w=Math.max(0,1-(time-hitT)/.3);sy*=1-.16*w;sx*=1+.1*w;sz*=1+.1*w;}
    const S=m.scale*sc0*k;m.root.scaling.set(S*sx,S*sy,S*sz);
    // a white flash on the first instant of a hit
    const fl=time-hitT<.12;if(m.flash!==fl){m.flash=fl;for(const me of m.meshes||[]){me.renderOverlay=fl;me.overlayColor=BABYLON.Color3.White();me.overlayAlpha=.75;}}
    if(m.atk&&act&&m.atT!==actT&&dieT==null){m.atT=actT;monAttack(m);}
    if(m.anim)m.anim(m,t);
  };
  const SCALE_BOSS={guardian:1,serpent:1,golem:1};
  B.enemies.forEach((e,i)=>{
    const m3=model('e'+i,e);
    if(m3){place(m3,e.x,e.y,1,1,e.actT,e.hitT,e.dieT,e.d.boss);if(typeof bossTick==='function')bossTick(m3,e,t);return;}
    if(e.dieT!=null&&time-e.dieT>.6)return;
    const boss=!!e.d.boss,sp=battleSprite('e'+i+(boss?'b':''),boss?150:90,boss?160:110,boss?230:140,boss?26:16);
    seen.add(sp);sp.mesh.setEnabled(true);battleSpriteDraw(sp,e.x,e.y,SW,g=>drawEnemy(g,e,t));
  });
  if(!isMon()&&!(B.beast>0)){const w=GLB.mod.get('me');if(w)w.root.setEnabled(false);}
  if(isMon()||B.beast>0){const me=model('me',{type:P.mon.form,d:ENEMIES[P.mon.form]}),h=B.m.hero,p=mPos('hero');if(me){place(me,p.x,p.y,-1,P.mon.form==='dabling'?1.12:.95,h.actT,h.hitT,null,false);if(curHP()<=0){me.root.rotation.z=1.35;me.root.position.y=10;}else if(h.act==='win')me.root.position.y=Math.abs(Math.sin((time-h.actT)*6))*12*Math.max(0,1-(time-h.actT)/2.5);}}
  for(const id of ['pet','pet2']){const pt=B[id],q=mPos(id),hitT=B.m[id].hitT,pm=pt?model(id,{type:pt.type,d:pt.d}):null,on=pt&&(pt.hp>0||time-hitT<.6);
    if(pm){if(on)place(pm,q.x,q.y,-1,B.pet2?.74:.85,pt.actT,hitT,null,false);else pm.root.setEnabled(false);}
    else if(on){const sp=battleSprite(id,90,90,130,16);seen.add(sp);sp.mesh.setEnabled(true);battleSpriteDraw(sp,q.x,q.y,SW,g=>drawPetStage(g,t,id));}}
  for(const sp of GLB.en.values())if(!seen.has(sp))sp.mesh.setEnabled(false);
  if(typeof bfxTick==='function')bfxTick(SW);
  glDraw();
  return true;
}

/* ---------- war battles: two armies on the horizon with their banners, and the White City's walls in the siege ---------- */
function warScenery(geo,R,Z0){
  const L=WAR_LOOK[ARENA_RUN.id]||WAR_LOOK.plain,head=protoOf('wsHead',()=>[shp(sph(8,6),'#ffffff',0,0,0)]),flag=protoOf('wsFlag',()=>[shp(boxm(1,26,15),'#ffffff',0,0,7.5)]);
  const army=(x0,x1,side,dir)=>{
    const c=hex3(side.body);
    for(let row=0;row<3;row++)for(let x=x0;x<x1;x+=14+R()*6){const z=Z0+205+row*20+R()*8,h=20+R()*5;
      geo.box(x,0,z,9,h,8,side.body);geo.add(head,x,h+4,z,0,1,1,1,c);geo.box(x+dir*6,h-6,z-2,1.6,30,1.6,'#2a1c12');}
    for(let x=x0+20;x<x1;x+=70+R()*30){const z=Z0+196;geo.box(x,0,z,2.4,70,2.4,'#2a1c12');geo.add(flag,x,58,z,dir>0?0:Math.PI,1,1,1,hex3(side.flags[0]));geo.box(x+dir*4,56,z,8,3,1.2,side.flags[1]);}
  };
  if(L.walls){
    army(-700,-170,L.left,1);
    const wz=Z0+260;geo.box(330,0,wz,560,90,30,'#d9d0bf','#efe7d6');for(let x=60;x<610;x+=20)geo.box(x,90,wz-8,11,11,14,'#bfb4a0');
    for(const tx of [80,330,580]){geo.box(tx,0,wz-18,46,140,40,'#e6dccb','#efe7d6');for(let k=0;k<3;k++)geo.box(tx-15+k*15,140,wz-30,9,11,9,'#c9bfa8');geo.box(tx,0,wz-39,14,36,2,'#3a2a1c');
      geo.box(tx,150,wz-18,2,40,2,'#6b4a2b');geo.add(flag,tx,172,wz-18,Math.PI,1,1,1,hex3(L.right.flags[0]));}
    for(const tx of [-560,-380]){geo.box(tx,0,Z0+250,34,120,34,'#4a3424','#5a4030');for(let k=1;k<5;k++)geo.box(tx,k*24,Z0+232,36,3,2,'#2a1c12');geo.box(tx,120,Z0+250,2,26,2,'#2a1c12');geo.add(flag,tx,138,Z0+250,0,1,1,1,hex3(L.left.flags[1]));}
  }else{army(-720,-150,L.left,1);army(150,720,L.right,-1);}
}
function warSmoke(Z0){
  const s=GL.scene,L=WAR_LOOK[ARENA_RUN.id]||WAR_LOOK.plain,c=L.smoke.split(',').map(v=>v/255);
  if(typeof BJS_TEX!=='undefined')GLB.smokeTex=glBjsTex('cloud');
  if(!GLB.smokeTex){const t=new BABYLON.DynamicTexture('smoke',{width:64,height:64},s,false),g=t.getContext(),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);t.update();t.hasAlpha=true;GLB.smokeTex=t;}
  [-520,-220,240,560].forEach((x,i)=>{
    const ps=new BABYLON.ParticleSystem('smoke'+i,GL.coarse?40:70,s);ps.particleTexture=GLB.smokeTex;ps.emitter=V3(x,6,Z0+300+i*20);ps.minEmitBox=V3(-10,0,-10);ps.maxEmitBox=V3(10,0,10);
    ps.direction1=V3(8,40,0);ps.direction2=V3(22,60,4);ps.gravity=V3(6,0,0);ps.minLifeTime=4;ps.maxLifeTime=6.5;ps.minSize=40;ps.maxSize=90;ps.emitRate=GL.coarse?8:14;
    ps.color1=new BABYLON.Color4(c[0],c[1],c[2],.5);ps.color2=new BABYLON.Color4(c[0]*1.1,c[1]*1.1,c[2]*1.1,.4);ps.colorDead=new BABYLON.Color4(c[0],c[1],c[2],0);ps.blendMode=BABYLON.ParticleSystem.BLENDMODE_STANDARD;
    ps.preWarmCycles=200;ps.start();GLB.own.push(ps);
    const fire=new BABYLON.ParticleSystem('fire'+i,30,s);fire.particleTexture=glBjsTex('flare');fire.emitter=V3(x,4,Z0+300+i*20);fire.minEmitBox=V3(-8,0,-8);fire.maxEmitBox=V3(8,0,8);fire.direction1=V3(-2,14,0);fire.direction2=V3(2,26,0);
    fire.minLifeTime=.5;fire.maxLifeTime=1;fire.minSize=12;fire.maxSize=26;fire.emitRate=24;fire.blendMode=BABYLON.ParticleSystem.BLENDMODE_ADD;fire.color1=new BABYLON.Color4(1,.6,.2,1);fire.color2=new BABYLON.Color4(1,.4,.1,1);fire.colorDead=new BABYLON.Color4(.6,.2,0,0);fire.start();GLB.own.push(fire);
  });
}
