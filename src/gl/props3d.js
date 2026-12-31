// العناصر الباقية بالـ 3D: الحصن القديم (أسوار، أبراج، بوابات، جرار، مواقد، بئر، منصة)، الصناديق، أعمدة القوافل،
// المشاعل، الدرج، العربات، الحواجز، بوابات الفلج، والمباني الكبيرة (القلعة، الحلبة، المرصد، الضريح، المنجم، الخيام) بسُمك حقيقي
'use strict';

/* =========================================================
   3D PROPS FOR EVERYTHING THAT WAS STILL A CUT-OUT
   Each builder adds coloured shapes to the scene's geometry, or its own meshes when the thing changes with
   the story (a chest opens, a gate rises, a pot breaks). Those register in W3.dyn and are checked each frame.
   ========================================================= */
const PR_S='#d2ae78',PR_SL='#ecd3a6',PR_SD='#a8834f',PR_W='#6e4527',PR_WD='#4a2f1b',PR_I='#2f2924',PR_G='#d9ae4f';
function dynMesh(items,name,vis,flat){
  const pr=makeProto(items,!!flat),m=protoMesh(pr,name);m.receiveShadows=true;glCast(m);W3.own.push(m);
  if(vis)W3.dyn.push({m,vis});return m;
}
// flames: a small emissive tongue that flickers (night glow comes from the scene's own light list)
function flameAt(x,y,z,s=1){
  if(!W3.flameMat){const m=new BABYLON.StandardMaterial('flame',GL.scene);m.disableLighting=true;m.emissiveColor=new BABYLON.Color3(1,.62,.22);m.alpha=.92;m.backFaceCulling=false;W3.flameMat=m;}
  const f=MB().CreateCylinder('flame',{height:14*s,diameterTop:0,diameterBottom:8*s,tessellation:6},GL.scene);f.material=W3.flameMat;f.position.set(x,y+7*s,z);W3.own.push(f);
  const core=MB().CreateCylinder('fcore',{height:8*s,diameterTop:0,diameterBottom:4.4*s,tessellation:5},GL.scene);core.material=W3.flameCore||(W3.flameCore=(()=>{const m=new BABYLON.StandardMaterial('fcore',GL.scene);m.disableLighting=true;m.emissiveColor=new BABYLON.Color3(1,.92,.55);return m;})());
  core.position.set(x,y+4.4*s,z-.5);W3.own.push(core);
  const ph=x*.13+z*.07;W3.dyn.push({m:f,anim:t=>{const k=.85+.25*Math.sin(t*11+ph)*Math.sin(t*7.3+ph*2);f.scaling.set(1,k,1);core.scaling.set(1,.9+.2*Math.sin(t*13+ph),1);}});
}

/* ---------- the old fort ---------- */
function fortWall3D(geo,w){
  const h=w.keep?78:64,x0=w.x0,x1=w.x1,z=-w.y+18,len=x1-x0;
  geo.box((x0+x1)/2,0,z,len,h,36,PR_S,PR_SL);
  geo.box((x0+x1)/2,h,z-14,len,8,8,PR_SL,'#f2dcb4');
  for(let x=x0+10;x<x1-6;x+=22)geo.box(x,h+8,z-14,12,12,8,'#e3c596','#f0d8ae');
  for(let x=x0+30;x<x1-20;x+=70)geo.box(x+3,h*.32,z-18.2,6,h*.3,.6,'#7a5430');
  if(w.keep)for(let x=x0+60;x<x1-40;x+=120){geo.box(x+11,20,z-18.3,22,26,.8,'#5c3b22');geo.box(x+11,22,z-18.6,18,22,.6,'#d9b27a');}
}
function fortGate3D(geo,y,h,inner){
  const z=-y+18,gw=GATE1-GATE0;
  geo.box(GATE0-3,0,z,10,h,40,'#c9a26a');geo.box(GATE1+3,0,z,10,h,40,'#c9a26a');
  geo.box((GATE0+GATE1)/2,h,z,gw+16,14,40,'#d9b98a','#e8cfa2');
  for(let k=0;k<7;k++){const a=Math.PI*(k/6),r=gw/2-2;geo.box((GATE0+GATE1)/2+Math.cos(a)*r,h-20+Math.sin(a)*14,z-20.4,8,5,.8,'#8a6a3e');}
  if(inner){const door=dynMesh([shp(boxm(gw-4,h-6,6),PR_W,0,(h-6)/2,0),...[0,1,2,3,4,5].map(i=>shp(boxm(2,h-6,6.6),PR_WD,-gw/2+10+i*12,(h-6)/2,0)),
      ...[0,1,2].flatMap(k=>[0,1,2,3,4].map(i=>shp(sph(3.6,5),PR_I,-gw/2+12+i*14,h-20-k*16,-3.4)))],'gate',()=>!P.flags.gateopen);door.position.set((GATE0+GATE1)/2,0,z-6);}
}
function fortTower3D(geo,t){
  const z=-t.y+20;
  geo.add(protoOf('ftower',()=>[shp(cyl(110,96,100,16),PR_S,0,55,0),shp(cyl(8,104,104,16),PR_SL,0,114,0),shp(cyl(4,98,98,16),PR_SD,0,2,0),
    ...[0,1,2,3,4,5,6,7,8,9,10,11].map(a=>shp(boxm(8,12,8),'#e3c596',Math.cos(a/12*TAU)*50,124,Math.sin(a/12*TAU)*50)),shp(boxm(10,22,4),'#5c3b22',0,70,-49)],false),t.x,0,z,0,1);
}
function fortPot3D(p){
  const z=-p.y;
  const pot=dynMesh([shp(sph(1,10),'#c98a4e',0,10,0,{s:[18,20,18]}),shp(cyl(5,9,12,10),'#b87a40',0,21,0),shp(cyl(2,11,11,10),'#8a5a2e',0,23.5,0),
    shp(cyl(1.4,18.6,18.6,10),'#e3b27a',0,12,0)],'pot',()=>!P.flags['pot_'+p.i]);pot.position.set(p.x,0,z);
  const sh=dynMesh([[-6,-2],[4,-1],[0,-4],[7,-3]].map(([dx,dz],i)=>shp(boxm(6,2,5),'#a8713e',dx,1,dz,{r:[0,i,0]})),'shards',()=>!!P.flags['pot_'+p.i]);sh.position.set(p.x,0,z);
}
function brazier3D(geo,x,y,s=1,col){
  geo.add(protoOf('brazier'+(col||''),()=>[shp(cyl(3,16,16,8),'#3a322c',0,1.5,0),shp(cyl(22,3.4,4.2,6),'#4a3b30',0,12,0),shp(cyl(8,24,14,8),PR_I,0,26,0),shp(cyl(2,25,25,8),col||'#6b4a2b',0,30,0)],false),x,0,-y,0,s);
  flameAt(x,30*s,-y,1.6*s);
}
function column3D(geo,x,y,v){geo.add(columnProto(v||0),x,0,-y,0,1.15);}
function fortProps3D(sc,d,geo){
  const F=FORT;
  const w=F.walls.find(w=>w.x0===d.x&&w.y===d.y);if(w){fortWall3D(geo,w);return true;}
  if(d.x===GATE0&&(d.y===860.5||d.y===560.5||d.y===300.5)){fortGate3D(geo,Math.round(d.y),d.y===300.5?78:64,d.y===560.5);return true;}
  const t=F.towers.find(t=>t.x===d.x&&t.y===d.y);if(t){fortTower3D(geo,t);return true;}
  const p=F.pots.find(p=>p.x===d.x&&p.y===d.y);if(p){fortPot3D(p);return true;}
  const b=F.braziers.find(b=>b.x===d.x&&b.y===d.y);if(b){brazier3D(geo,b.x,b.y,1.15);return true;}
  const c=F.columns.find(c=>c.x===d.x&&c.y===d.y);if(c){geo.add(protoOf('fcol',()=>[shp(cyl(6,30,30,10),'#d6b98a',0,3,0),shp(cyl(74,22,22,10),'#e0c496',0,40,0),shp(boxm(30,8,30),PR_SL,0,80,0)],false),c.x,0,-c.y,0,1);return true;}
  if(d.x===F.well.x&&d.y===F.well.y+20){const W=F.well;geo.add(protoOf('well',()=>[shp(cyl(16,72,72,16),'#d6b98a',0,8,0),shp(cyl(1,52,52,16),'#2f4a52',0,16.2,0),shp(boxm(4,44,4),'#5c3b22',-28,30,0),shp(boxm(4,44,4),'#5c3b22',28,30,0),shp(boxm(64,5,5),'#5c3b22',0,50,0),shp(boxm(10,9,10),'#8a5a31',0,28,0)],false),W.x,0,-W.y,0,1,1,.62);return true;}
  if(d.x===F.altar.x&&d.y===F.altar.y){const A=F.altar;geo.box(A.x,0,-A.y+6,68,26,30,'#8f7a5e','#a8936e');geo.box(A.x,26,-A.y+6,76,8,36,'#b8a07a','#cdb48e');
    for(let x=A.x-28;x<A.x+30;x+=14)geo.box(x+3,6,-A.y-9.4,6,14,.8,'#6e5a42');
    const st=dynMesh([shp(cyl(18,0,12,4),'#ffe9a0',0,9,0),shp(cyl(18,12,0,4),'#ffe9a0',0,-9,0)],'shard',()=>!P.flags.boss3,true);st.position.set(A.x,58,-A.y);st.material=W3.flameCore||st.material;
    W3.dyn.push({m:st,anim:t=>{st.rotation.y=t*1.2;st.position.y=58+Math.sin(t*2.4)*3;}});return true;}
  return false;
}

/* ---------- small things found everywhere ---------- */
function chest3D(f){
  const open=()=>!!P.flags['chest_'+f.id],z=-f.y;
  const base=dynMesh([shp(boxm(42,18,26),'#6e3f20',0,9,0),shp(boxm(43,2,27),PR_G,0,16,0),shp(boxm(43,2,27),PR_G,0,1,0),shp(boxm(6,8,1.4),PR_G,0,12,-13.6)],'chest');base.position.set(f.x,0,z);
  const lid=dynMesh([shp(boxm(42,10,26),'#8a5530',0,5,13),shp(boxm(43,1.6,27),PR_G,0,10,13)],'lid');lid.position.set(f.x,18,z+13);
  W3.dyn.push({m:lid,anim:()=>{lid.rotation.x=open()?-1.9:0;}});
}
function post3D(geo,f){geo.add(protoOf('cpost',()=>[shp(boxm(4,62,4),'#6b4a2b',0,31,0),shp(boxm(36,16,4),'#a8834e',0,52,-2.5),shp(boxm(28,10,4),'#d9b072',0,35,-2.5),shp(cyl(10,0,8,3),'#c9a046',22,52,-2.5,{r:[0,0,-Math.PI/2]})],false),f.x,0,-f.y,0,1.2);}
function torch3D(geo,x,y){geo.add(protoOf('wtorch',()=>[shp(boxm(4,16,4),'#4a3524',0,22,-2),shp(boxm(10,5,10),'#6b4a2b',0,30,-2)],false),x,0,-y+4,0,1.2);flameAt(x,38,-y+2,1);}
function stairs3D(geo,f,up){
  const z=-f.y+40;
  for(let i=0;i<5;i++){const c=up?`rgb(${150+i*14},${170+i*12},${185+i*10})`:`rgb(${90-i*14},${110-i*16},${130-i*16})`;const hex='#'+c.match(/\d+/g).map(v=>(+v).toString(16).padStart(2,'0')).join('');
    if(up)geo.box(f.x,0,z-8+i*7,56-i*4,4+i*5,7,hex);else geo.box(f.x,0,z-8+i*7,56-i*4,1.5,7,hex);}
  if(up)geo.add(protoOf('arrowup',()=>[shp(cyl(10,0,14,4),'#e9f4fa',0,0,0)],false),f.x,40,z+10,0,1);
}
function cart3D(geo,f){geo.add(protoOf('mcart',()=>[shp(cyl(22,40,32,4),'#5a4a3a',0,15,0,{r:[0,Math.PI/4,0],s:[1,1,.6]}),shp(boxm(42,4,24),'#8a6a4a',0,26,0),
  ...[[-12,-12],[12,-12],[-12,12],[12,12]].map(([x,z])=>shp(cyl(3,10,10,10),'#9aa6ae',x,5,z,{r:[Math.PI/2,0,0]})),shp(sph(1,6),'#b87333',0,30,0,{s:[30,8,18]})],false),f.x,0,-f.y,.2,1.1);}
function heart3D(f){
  const z=-f.y,idol=f.spr==='idol';
  const b=dynMesh(idol?[shp(cyl(20,56,64,6),'#3a5a54',0,10,0),shp(boxm(36,68,26),'#4f7a70',0,54,0),shp(boxm(28,20,27),'#6f9a8a',0,78,0)]
    :[shp(cyl(24,48,60,6),'#4f6478',0,12,0),shp(cyl(8,52,52,6),'#6f8fa8',0,28,0)],'altar');b.position.set(f.x,0,z);
  const gem=dynMesh([shp(cyl(20,0,22,4),idol?'#96ffd2':'#d8f0fa',0,10,0),shp(cyl(20,22,0,4),idol?'#96ffd2':'#d8f0fa',0,-10,0)],'gem',null,true);gem.position.set(f.x,idol?108:56,z);
  W3.dyn.push({m:gem,anim:t=>{gem.rotation.y=t;gem.position.y=(idol?108:56)+Math.sin(t*2.4)*3;}});
}
function barricade3D(){
  const Bq=MAP.barricade,m=dynMesh([...[-46,46].flatMap(x=>[shp(boxm(4,34,4),'#6e4a2b',x,14,0,{r:[0,0,.7]}),shp(boxm(4,34,4),'#6e4a2b',x,14,0,{r:[0,0,-.7]})]),
    shp(boxm(128,5,4),'#8a5c33',0,22,-2),shp(boxm(128,5,4),'#b53e2c',0,12,-2.4),shp(boxm(4,50,4),'#3e2a18',0,25,0),shp(boxm(34,16,3),'#c99a5e',0,44,-2.6)],'barricade',()=>!chapterDone);
  m.position.set(Bq.x,0,-Bq.y);
}
function eastRope3D(){
  const m=dynMesh([...[424,446,468].map(y=>shp(boxm(6,26,6),'#6f4a2b',0,13,-(y-446))),shp(boxm(2.4,2.4,64),'#b53e2c',0,20,0),shp(boxm(2,2,64),'#d9b27a',0,12,0),shp(boxm(4,16,26),'#c99a5e',-3,30,0)],'rope',()=>!P.flags.ch3);
  m.position.set(1111,0,-446);
}
function wadiGate3D(geo,i){
  const x=WADI.gates[i].x,z=-162;
  geo.box(x-16,0,z,8,34,10,'#8f8473','#a89c86');geo.box(x+16,0,z,8,34,10,'#8f8473','#a89c86');geo.box(x-16,34,z,12,6,12,'#b3a690');geo.box(x+16,34,z,12,6,12,'#b3a690');geo.box(x,40,z,26,4,8,'#5c3b22');
  const door=dynMesh([shp(boxm(24,20,5),'#8a5a31',0,10,0),shp(boxm(24.6,2,5.6),'#6b4528',0,6,0),shp(boxm(24.6,2,5.6),'#6b4528',0,13,0)],'sluice');door.position.set(x,0,z);
  W3.dyn.push({m:door,anim:()=>{const y=gateOpen(i)?20:2;door.position.y+=(y-door.position.y)*.12;}});
}
function rockfall3D(){
  const m=dynMesh([[876,470,18],[904,474,22],[926,468,16],[892,456,14],[916,452,12]].map(([x,y,r])=>shp(ico(1,1),'#8a6a4e',x-900,r*.7,-(y-470),{s:[r*1.3,r*1.2,r*1.1]})),'rockfall',()=>!P.flags.ch4,true);
  m.position.set(900,0,-470);
}
function sign3D(geo){const s=WADI.sign;geo.add(protoOf('wsign',()=>[shp(ico(1,1),'#9a8a76',0,14,0,{s:[20,26,12]}),shp(boxm(24,14,1),'#7a6a56',0,20,-11)],true),s.x,0,-s.y,0,1);}
function lightStone3D(){
  const s=FOREST.stone;
  const rock=dynMesh([shp(ico(1,1),'#6f7a72',0,22,0,{s:[18,26,14]}),shp(ico(1,1),'#57625b',8,18,4,{s:[10,22,10]}),shp(sph(1,6),'#4f7f3a',-8,3,-6,{s:[9,3,6]})],'stone',null,true);rock.position.set(s.x,0,-s.y);
  const star=dynMesh([shp(cyl(4,14,14,5),'#ffe9a0',0,0,0,{r:[Math.PI/2,0,0]})],'star',null,true);star.material=W3.flameCore||(W3.flameCore=(()=>{const m=new BABYLON.StandardMaterial('fcore',GL.scene);m.disableLighting=true;m.emissiveColor=new BABYLON.Color3(1,.92,.55);return m;})());
  star.position.set(s.x,26,-s.y-13);W3.dyn.push({m:star,anim:t=>{star.scaling.setAll(P.flags.boss?1:.6+.4*Math.abs(Math.sin(t*2)));star.setEnabled(!!(P.flags.boss||P.flags.stone||true));}});
}

/* ---------- big buildings: the painting gets real thickness by stacking it in depth ---------- */
function thickCut(spr,x,y,depth,slices){
  const cv=document.createElement('canvas');cv.width=spr.cv.width;cv.height=spr.cv.height;cv.getContext('2d').drawImage(spr.cv,0,0);
  const mat=canvasMat('thick',cv);
  const x0=x-spr.ox,x1=x0+spr.w,top=spr.oy,bot=spr.oy-spr.h;
  for(let i=0;i<slices;i++){const z=-y+depth*(i/(slices-1)-.5)*.9+depth*.2;
    const m=texQuad('slab',[x0,top,z],[x1,top,z],[x1,bot,z],[x0,bot,z],[0,0,1,1],mat,[0,.4,-.92]);m.receiveShadows=true;if(i===0||i===slices-1)glCast(m);W3.own.push(m);}
}
const PR_BIG={observatory:[70,6],festival:[40,5],expo:[40,5],tomb:[60,6],arena:[70,6],mine:[50,5],cave:[50,5],camp:[50,5],castle:[90,7],pen:[30,4],dhow:[40,5],boat:[40,5]};
function areaFeature3D(sc,f,geo){
  const k=f.kind;if(f.mon){monFeature3D(sc,f,geo);return true;}
  if(k==='chest'){chest3D(f);return true;}
  if(k==='post'){post3D(geo,f);return true;}
  if(k==='stairs'||k==='stairsUp'){stairs3D(geo,f,k==='stairsUp');return true;}
  if(k==='cart'){cart3D(geo,f);return true;}
  if(k==='column'){column3D(geo,f.x,f.y,f.v);return true;}
  if(k==='heart'){heart3D(f);return true;}
  if(typeof featureModel==='function'&&featureModel(geo,f))return true;
  const big=PR_BIG[k];if(big){const key=f.spr||{boat:'dhow'}[k]||k,spr=Array.isArray(ASPR[key])?ASPR[key][f.v||0]:ASPR[key];if(spr){thickCut(spr,f.x,f.y,big[0],big[1]);return true;}}
  return false;
}
function glProp3D(sc,d,geo){
  if(d.k&&d.k.key==='torch'){torch3D(geo,d.x,d.y+1);return true;}
  if(d.k&&d.k.key&&d.k.key.startsWith('brazier')){const v=+d.k.key.slice(7)||0;brazier3D(geo,d.x,d.y,1.1,['#7a5aa0','#4a8a5a','#a8322a'][v%3]);return true;}
  if(d.k)return false;
  if(sc.fort)return fortProps3D(sc,d,geo);
  if(sc.area){const f=(sc.area.features||[]).find(f=>Math.abs(f.x-d.x)<2&&(Math.abs(f.y-d.y)<2||((f.kind==='stairs'||f.kind==='stairsUp')&&Math.abs(f.y-40-d.y)<2)));
    if(f)return areaFeature3D(sc,f,geo);return false;}
  if(sc.id==='village'){if(d.x===MAP.barricade.x&&d.y===MAP.barricade.y){barricade3D();return true;}if(d.x===1112&&d.y===470){eastRope3D();return true;}return false;}
  if(sc.wadi){const i=WADI.gates.findIndex(g=>g.x===d.x);if(i>=0&&d.y===166){wadiGate3D(geo,i);return true;}if(d.x===900&&d.y===470){rockfall3D();return true;}if(d.x===WADI.sign.x&&d.y===WADI.sign.y){sign3D(geo);return true;}return false;}
  if(sc.forest&&d.x===FOREST.stone.x&&d.y===FOREST.stone.y){lightStone3D();return true;}
  return false;
}
function glDynTick(t){
  for(const o of W3.dyn){if(o.vis){const v=!!o.vis();if(o.on!==v){o.on=v;o.m.setEnabled(v);}}if(o.anim&&o.m.isEnabled())o.anim(t);}
}

/* ---------- furniture inside the three houses ---------- */
function interiorProp3D(geo,p){
  const x=p.x,z=-p.y,s=p.s||1;
  switch(p.t){
    case 'hearth':geo.add(protoOf('hearth',()=>[shp(boxm(56,22,26),'#a8906e',0,11,0),shp(boxm(60,5,30),'#c9b08a',0,24,0),shp(boxm(34,14,2),'#2a1a10',0,9,-13.4),
      shp(cyl(10,20,22,8),'#5a4a3a',0,30,2),shp(cyl(3,24,24,8),'#3a2e24',0,35,2)],false),x,0,z+8,0,1);flameAt(x-8,4,z-6,1.3);flameAt(x+6,4,z-6,1.1);return true;
    case 'tray':geo.add(protoOf('tray',()=>[shp(cyl(3,32,30,14),'#c9a046',0,6,0),shp(cyl(5,6,8,8),'#8a6a3a',0,2,0),shp(cyl(7,4,6,8),'#f3ead8',-6,10,-3),shp(cyl(7,4,6,8),'#f3ead8',4,10,3),
      shp(cyl(10,3,7,8),'#d9ae4f',8,12,-5),shp(sph(1,6),'#6b3a1e',-4,9,6,{s:[10,3,6]})],false),x,0,z,0,1);return true;
    case 'chest':geo.add(protoOf('ichest',()=>[shp(boxm(42,18,24),'#6e3f20',0,9,0),shp(boxm(42,8,24),'#8a5530',0,22,0),shp(boxm(43,2,25),PR_G,0,18,0),shp(boxm(6,8,1.4),PR_G,0,16,-12.6)],false),x,0,z+6,0,1);return true;
    case 'jar':geo.add(protoOf('jar',()=>[shp(sph(1,10),'#c98a4e',0,11,0,{s:[18,22,18]}),shp(cyl(6,9,12,10),'#b87a40',0,23,0),shp(cyl(2,11,11,10),'#8a5a2e',0,26.5,0),shp(cyl(1.4,18.6,18.6,10),'#e3b27a',0,13,0)],false),x,0,z+2,0,s);return true;
    case 'plant':geo.add(protoOf('plant',()=>[shp(cyl(12,16,12,10),'#b8693a',0,6,0),shp(cyl(2,17,17,10),'#8a4a2a',0,12,0),...[0,1,2,3,4,5].map(i=>shp(sph(1,6),i%2?'#4f8a3a':'#3f7430',Math.cos(i)*5,20+i%3*4,Math.sin(i)*5,{s:[5,14,5],r:[Math.cos(i)*.5,0,Math.sin(i)*.5]}))],false),x,0,z+2,0,1);return true;
    case 'bench':geo.add(protoOf('wbench',()=>[shp(boxm(80,5,24),'#9a6a3d',0,22,0),shp(boxm(4,20,4),'#5a3a1c',-36,10,-9),shp(boxm(4,20,4),'#5a3a1c',36,10,-9),shp(boxm(4,20,4),'#5a3a1c',-36,10,9),shp(boxm(4,20,4),'#5a3a1c',36,10,9),
      shp(boxm(14,6,8),'#8a8a8a',-20,27,0),shp(boxm(4,4,16),'#6b4a2b',12,26,0),shp(cyl(6,4,5,6),'#c9a046',26,28,2)],false),x,0,z+10,0,1);return true;
    case 'loom':geo.add(protoOf('loom',()=>[shp(boxm(4,52,4),'#6b4a2b',-40,26,0),shp(boxm(4,52,4),'#6b4a2b',40,26,0),shp(boxm(86,4,4),'#6b4a2b',0,50,0),shp(boxm(86,4,4),'#6b4a2b',0,8,0),
      ...[0,1,2,3,4,5].map(i=>shp(boxm(76,6,1.4),['#a8322a','#221b1a','#f2e3c2','#e0a83e','#a8322a','#2f5d4a'][i],0,14+i*6,0))],false),x,0,z+6,0,1);return true;
    case 'mabkhara':geo.add(protoOf('mabkhara',()=>[shp(cyl(4,16,18,4),'#c9a046',0,2,0),shp(cyl(10,14,10,4),'#8a5a2e',0,9,0),shp(cyl(3,16,14,4),'#c9a046',0,15,0),shp(sph(5,6),'#ff8a3c',0,17,0)],false),x,0,z,Math.PI/4,1);return true;
    case 'cat':geo.add(protoOf('cat',()=>[shp(sph(1,8),'#d9a24a',0,6,0,{s:[22,11,12]}),shp(sph(1,8),'#d9a24a',10,10,0,{s:[10,9,9]}),shp(cyl(5,0,4,3),'#d9a24a',11,15,3),shp(cyl(5,0,4,3),'#d9a24a',11,15,-3),
      shp(cyl(20,2,3,4),'#c08a3a',-12,4,0,{r:[0,0,1.3]}),shp(sph(1.4,4),'#2a1d18',14,11,3),shp(sph(1.4,4),'#2a1d18',14,11,-3)],false),x,0,z,-.3,1);return true;
  }
  return false;
}

/* ---------- festival days in the towns: four poles round the plaza with bunting between them ---------- */
function festDecor3D(sc){
  const P4=festPoles(sc),mats=[0,1].map(i=>{const m=new BABYLON.StandardMaterial('bunt'+i,GL.scene);m.specularColor=BABYLON.Color3.Black();m.backFaceCulling=false;GL.ownMats.push(m);return m;});
  const on=()=>{const F=festOf(sc.id);return !!F&&townStallsUp(sc.id);};
  const poles=dynMesh(P4.map(([x,y])=>shp(boxm(3,70,3),'#6b4a2b',x,35,-y)),'poles',on);
  const flags=[[],[]];
  for(const [a,b] of [[0,1],[2,3]]){const [x0,y0]=P4[a],[x1,y1]=P4[b],n=Math.max(6,Math.round((x1-x0)/16));
    for(let k=0;k<n;k++){const u=(k+.5)/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u,h=64-Math.sin(u*Math.PI)*14;flags[k%2].push(shp(cyl(9,0,8,3),'#ffffff',x,h-5,-y,{r:[0,0,Math.PI]}));}}
  flags.forEach((f,i)=>{const m=dynMesh(f,'bunting',on);m.material=mats[i];W3.dyn.push({m,anim:t=>{const F=festOf(sc.id);if(F&&F.bunt){const c=col3(hx(F.bunt[i%F.bunt.length],'#c0392b'));mats[i].diffuseColor=c;mats[i].emissiveColor=c.scale(.25*nightAmount());}m.rotation.x=0;}});});
}
