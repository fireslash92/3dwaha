// هيئة الوحش في العالم والمعركة، وأهل قرية المنسيّين، وصورهم، ومباني القرية وهي تكبر درجة بعد درجة
'use strict';

/* =========================================================
   PICTURES: small photographs of the models, taken by tools/monster-pics.mjs; the drawings stand in for any that has none
   ========================================================= */
const monPic=type=>typeof MON_PICS!=='undefined'&&MON_PICS[type]||beastPic(type);
const monImg={};
function monImage(type){const src=monPic(type);let c=monImg[type];if(!c||c.src0!==src){c=monImg[type]=new Image();c.src0=src;c.src=src;}return c;}
// who has a beast's face in the talk box: the forgotten, and Nasser himself
const monFace=n=>n&&n.look&&n.look.mon?n.look.mon:beastLook()&&n===TALKERS.hero?P.mon.form:null;
function monPortrait(px,s,type){
  const g=px.createRadialGradient(s*.4,s*.32,3,s/2,s/2,s*.75);g.addColorStop(0,'#8a7ac4');g.addColorStop(1,'#2a2146');px.fillStyle=g;px.fillRect(0,0,s,s);
  const im=monImage(type),put=()=>{const h=s*.96,w=h*im.width/im.height;px.drawImage(im,(s-w)/2,s*.04,w,h);};if(im.complete&&im.width)put();else im.onload=put;
}
// the drawn fallback in the flat world: the picture itself, standing on the ground
function monArt2D(g,type,x,y,h,left){const im=monImage(type);if(!im.complete||!im.width)return;const w=h*im.width/im.height;g.save();g.translate(x,y);g.fillStyle='rgba(20,10,40,.3)';ell(g,0,0,w*.32,4);g.fill();if(left)g.scale(-1,1);g.drawImage(im,-w/2,-h*.94,w,h);g.restore();}

/* =========================================================
   IN THE WORLD
   ========================================================= */
const MW={sc:null,m:new Map()};
const MON_YAW={right:0,left:Math.PI,down:Math.PI/2,up:-Math.PI/2};
const FORM_SIZE={1:.74,2:.6,3:.64,4:.7,5:.8};   // by tier: the first form is tiny, but not so tiny that a thumb loses it
function mwSync(){if(MW.sc===scene)return;for(const o of MW.m.values())if(o.m)disposeMonster3D(o.m);MW.m.clear();MW.sc=scene;}
function mwPut(key,type,x,y,dir,s,moving,phase,dt,t,face){
  let o=MW.m.get(key);
  if(o&&(o.type!==type||o.m&&o.m.pend&&RIG.st[o.m.pend]!=='loading')){if(o.m)disposeMonster3D(o.m);MW.m.delete(key);o=null;}
  if(!o){const e={type,d:ENEMIES[type]};o={type,m:makeMonster3D(e),yaw:MON_YAW[dir]||0,seen:0,ph:x*.13+y*.07};MW.m.set(key,o);}
  const m=o.m;if(!m)return null;o.seen=GL.mwFrame;
  let want=MON_YAW[dir]||0;if(face)want=Math.atan2(face.y-y,face.x-x);
  const d=Math.atan2(Math.sin(want-o.yaw),Math.cos(want-o.yaw));o.yaw+=d*Math.min(1,dt*10);
  const fly=ENEMIES[type].fly,S=m.scale*s;m.root.setEnabled(true);
  m.root.position.set(x,(key==='me'&&scene.id==='m_rapids'?9:!fly&&(key==='me'||key==='pet'||key==='pet2')&&wetAt(x,y)?-17*Math.min(1.5,s*1.6)+Math.sin(t*3+o.ph)*1.5:0)+(fly?7+Math.sin(t*2.6+o.ph)*2.4:0)+(moving?Math.abs(Math.sin(phase))*2.6:0),-y);
  m.root.rotation.set(0,m.faceCam?Math.PI/2:o.yaw-(m.yaw||0)*.5,(moving?Math.sin(phase)*.07:0)+(fly?0:.24*Math.max(0,Math.sin(o.yaw))));   // walking toward us he holds his nose up, so his face shows
  const br=1+.03*Math.sin(t*2.4+o.ph),run=moving?1+.05*Math.sin(phase*2):1;m.root.scaling.set(S*run,S*br/run,S);
  if(m.anim)m.anim(m,t);return m;
}
const FORM_FIT={gdrake:.64,gdawn:.58,gmount:.74};   // the wide ones walk smaller, or they would hide the road
const heroMonSize=()=>FORM_SIZE[FORMS[P.mon.form].tier]*(FORM_FIT[P.mon.form]?FORM_FIT[P.mon.form]:P.mon.form==='ggolem'||P.mon.form==='gobsid'||P.mon.form==='gscorp'?.82:1);
function monWorld(dt,t,show,tn){
  mwSync();GL.mwFrame=(GL.mwFrame||0)+1;
  if(beastLook()&&show&&!asAisha())mwPut('me',P.mon.form,hero.x,hero.y,hero.dir,heroMonSize(),hero.moving,hero.phase,dt,t,tn);
  for(const n of NPCS)if(n.scene===scene.id&&n.look&&n.look.mon)mwPut(n.id,n.look.mon,n.x,n.y,n.dir,(n.look.s||1)*.66,n.moving,n.phase,dt,t,tn===n?hero:null);
  if(inGhabash())for(const f of scene.area.features)if(f.pris&&f.on())mwPut('cg_'+f.id,f.pris,f.x,f.y,'down',.5,false,0,dt,t);
  // the pack brother trots behind
  const walk=(key,p,back,sx)=>{if(!p||trail.length<=2)return;const q=trail[Math.max(0,trail.length-back)],side=q.dir==='up'||q.dir==='down'?24*sx:0;if(Math.hypot(q.x-hero.x,q.y-hero.y)>14)mwPut(key,p.type,q.x+side,q.y+(side?0:7*sx),q.dir,.44,hero.moving,hero.phase*.9+back,dt,t);};
  if(isMon()&&show&&!tn&&!asAisha()&&scene.id!=='m_rapids'){const w=P.flags.aisha?7:0;walk('pet',activePet(),15+w,1);walk('pet2',activePet2(),24+w,-1);}
  for(const o of MW.m.values())if(o.seen!==GL.mwFrame&&o.m)o.m.root.setEnabled(false);
}

/* =========================================================
   THINGS OF GHABASH: embers, heaps, cages, the mirror pool, bones, the cave's mouth, and the village
   ========================================================= */
const GV={dk:'#3a3252',st:'#6a6284',st2:'#857ca4',bn:'#d8d0bc',bn2:'#b8ae96',wd:'#5a4a5e',moss:'#5fae7a',cap:'#b07ad8',cap2:'#7fc4e0',glow:'#9affe0',gold:'#e9c86a',red:'#c8503c',cloth:'#8a4a70'};
const gmat=c=>GV['m_'+c]&&GV['m_'+c].getScene()===GL.scene?GV['m_'+c]:(()=>{const m=new BABYLON.StandardMaterial('gvglow',GL.scene);m.disableLighting=true;m.emissiveColor=col3(c);return GV['m_'+c]=m;})();
function gvMesh(f,items,vis,name='gv'){const m=dynMesh(items,name,vis,true);m.position.set(f.x,0,-f.y);return m;}
function gvGlow(m,c,x,y,z,sc,vis,anim){m.material=gmat(c);m.position.set(x,y,z);if(sc)m.scaling.copyFrom(sc);W3.own.push(m);W3.dyn.push({m,vis,anim});return m;}
const gvFlame=(x,y,z,s,vis)=>{const n=W3.own.length;flameAt(x,y,z,s);const [a,b]=W3.own.slice(n);W3.dyn.push({m:a,vis},{m:b,vis});};
const shroomItems=(x,z,h,r,c)=>[shp(cyl(h,h*.12,h*.2,6),'#e6dcf0',x,h/2,z),shp(sph(1,9),c,x,h,z,{s:[r*2,r*1.15,r*2]}),shp(sph(1,5),'#fff4ff',x+r*.4,h+r*.42,z-r*.5,{s:[r*.4,r*.25,r*.4]}),shp(sph(1,5),'#fff4ff',x-r*.45,h+r*.4,z-r*.35,{s:[r*.3,r*.2,r*.3]})];
const boneItem=(x,y,z,l,o={})=>[shp(cyl(l,3,3,6),GV.bn,x,y,z,o)];
function hutItems(x,z,s,c,door=1){const S=s*34;return [shp(cyl(S*.8,S*1.15,S*1.35,10),'#cfc2dc',x,S*.4,z),shp(sph(1,12),c,x,S*.82,z,{s:[S*2.1,S*1.25,S*2.1]}),shp(cyl(S*.1,S*1.7,S*1.8,12),'#e6dcf0',x,S*.78,z),
  shp(sph(1,8),'#241a34',x,S*.24,z-S*.6*door,{s:[S*.56,S*.78,S*.24]}),shp(sph(1,6),'#fff4ff',x+S*.5,S*1.28,z-S*.5,{s:[S*.3,S*.14,S*.3]}),shp(sph(1,6),'#fff4ff',x-S*.42,S*1.34,z-S*.4,{s:[S*.22,S*.12,S*.22]})];}
const BLD3={
  fire(f,at){
    gvMesh(f,Array.from({length:9},(_,i)=>shp(ico(8+i%3*1.6,1),i%2?GV.st:GV.st2,Math.cos(i/9*TAU)*30,5,Math.sin(i/9*TAU)*22)).concat([shp(cyl(2,46,50,12),'#2a2236',0,1,0)]));
    gvMesh(f,[0,1,2].map(i=>shp(cyl(34,5,6,6),'#4a3528',Math.cos(i*2.1)*6,8,Math.sin(i*2.1)*6,{r:[1.1,i*2.1,0]})),at(1));
    // many tongues, each new level adding taller ones to the heart of it
    const F=(x,z,h,k,l)=>gvFlame(f.x+x,h,-f.y+z,k,at(l));
    F(0,0,8,2.3,1);F(-8,-5,6,1.6,1);F(9,-4,6,1.7,1);F(-15,1,6,1.8,2);F(15,2,6,1.9,2);F(1,7,12,2.9,2);F(-7,8,14,3.2,3);F(9,9,12,2.8,3);F(0,10,20,3.8,4);F(-20,-3,4,1.6,4);F(20,-2,4,1.7,4);F(2,12,28,4.4,5);
    gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(74,3,8,7),GV.bn,s*40,36,4,{r:[0,0,s*.22]}),shp(cyl(40,0,4,6),GV.bn,s*24,82,4,{r:[0,0,s*1.05]}),shp(ico(9,1),GV.st,s*48,4,4)]),at(2));
    gvMesh(f,[0,1,2,3].map(i=>shp(boxm(13,34,3),[GV.red,GV.gold,GV.cloth,GV.moss][i],-48+i*32,58,18,{r:[0,0,(i%2-.5)*.1]})).concat([shp(cyl(108,1.4,1.4,5),GV.wd,0,76,18,{r:[0,0,Math.PI/2]})]),at(3));
    gvMesh(f,[0,1,2,3,4,5].map(i=>shp(cyl(30,0,11,5),'#ff9a5a',Math.cos(i/6*TAU)*62,14,Math.sin(i/6*TAU)*40)),at(4));
  },
  den(f,at){
    gvMesh(f,[shp(sph(1,10),'#4a4266',0,0,0,{s:[96,16,62]})]);
    gvMesh(f,hutItems(0,4,1,GV.cap),at(1));gvMesh(f,hutItems(-58,-10,.74,GV.cap2),at(2));gvMesh(f,hutItems(58,-6,.8,'#d8889a'),at(3));gvMesh(f,hutItems(-32,42,.86,'#8ac47a'),at(4));gvMesh(f,hutItems(36,44,1.05,GV.gold),at(5));
  },
  farm(f,at){
    const row=(k,z)=>[0,1,2,3,4].flatMap(i=>shroomItems(-52+i*26,z,13+((i*7+k*3)%5)*2,6.5+((i+k)%3),[GV.cap,GV.cap2,'#d8889a'][(i+k)%3]));
    gvMesh(f,[-26,0,26].map(z=>shp(boxm(134,3,15),'#3e3048',0,1.5,z)));
    gvMesh(f,row(0,0),at(1));gvMesh(f,row(1,-26),at(2));gvMesh(f,row(2,26),at(3));
    gvMesh(f,[-1,1].flatMap(s=>shroomItems(s*78,14,54,26,s>0?GV.cap:GV.cap2)),at(4));
    gvMesh(f,shroomItems(0,48,84,38,GV.gold),at(5));
  },
  ring(f,at){
    gvMesh(f,[shp(cyl(2,150,154,20),'#8a7a86',0,1,0)]);
    gvMesh(f,Array.from({length:10},(_,i)=>i===7?[]:[shp(cyl(26,3,4.4,6),GV.bn,Math.cos(i/10*TAU)*76,13,Math.sin(i/10*TAU)*58)]).flat(),at(1));
    gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(34,3.4,4,6),GV.wd,s*30,17,20),shp(sph(1,8),'#a8906a',s*30,30,20,{s:[17,22,15]}),shp(cyl(28,2.6,2.6,5),GV.wd,s*30,30,20,{r:[0,0,Math.PI/2]})]),at(2));
    gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(64,2.4,3,6),GV.wd,s*84,32,10),shp(boxm(22,30,2),GV.red,s*84+12,48,10)]),at(3));
    gvMesh(f,[shp(boxm(40,10,24),GV.st,0,5,58),shp(boxm(28,8,18),GV.st2,0,14,58),shp(sph(1,8),GV.gold,0,26,58,{s:[14,16,14]})],at(4));
    gvMesh(f,Array.from({length:8},(_,i)=>shp(cyl(22,0,7,5),GV.red,Math.cos((i+.5)/8*TAU)*92,11,Math.sin((i+.5)/8*TAU)*72)),at(5));
  },
  craft(f,at){
    gvMesh(f,[shp(cyl(6,84,90,9),GV.st,0,3,0)]);
    gvMesh(f,[shp(boxm(36,16,18),GV.st2,0,14,-18),shp(boxm(48,6,22),GV.dk,0,24,-18)].concat([-1,1].flatMap(s=>[shp(cyl(62,4,6,6),GV.bn,s*34,34,14)]),[shp(cyl(76,4.4,4.4,6),GV.bn2,0,64,14,{r:[0,0,Math.PI/2]})]),at(1));
    gvMesh(f,[-2,-1,0,1,2].map(i=>shp(cyl(56,2.4,4.2,6),GV.bn,i*17,64,-4,{r:[1.25,0,0]})).concat([shp(boxm(82,3,46),GV.cloth,0,70,-4,{r:[-.12,0,0]})]),at(2));
    gvMesh(f,[shp(cyl(30,16,24,8),GV.st,48,15,8),shp(cyl(20,9,13,8),GV.st2,48,38,8)],at(3));gvFlame(f.x+48,20,-f.y-12,1.6,at(3));
    gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(34,0,8,6),GV.bn,s*36,82,14,{r:[0,0,s*-.5]})]).concat([shp(sph(1,9),GV.bn,0,80,10,{s:[28,24,24]}),shp(sph(1,6),'#241a34',-6,82,-1,{s:[8,8,5]}),shp(sph(1,6),'#241a34',6,82,-1,{s:[8,8,5]})]),at(4));
    gvMesh(f,[0,1,2,3].map(i=>shp(cyl(24,0,9,5),GV.gold,-54+i*36,12,-40)),at(5));
  },
  wall(f,at){
    const seg=(z0,h,c)=>[0,1,2,3].flatMap(i=>[shp(cyl(h,2,13,6),c,(i%2)*5,h/2,z0-i*17)]);
    gvMesh(f,[shp(boxm(20,8,70),GV.st,0,4,-26)]);
    gvMesh(f,seg(0,40,GV.wd),at(1));gvMesh(f,seg(60,48,GV.wd),at(2));
    gvMesh(f,seg(-190,48,GV.wd).concat(seg(-250,42,GV.wd)),at(2));
    gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(76,20,28,8),GV.st2,0,38,s*52-120),shp(cyl(12,32,30,8),GV.st,0,80,s*52-120)]),at(3));
    gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(26,0,34,8),GV.cloth,0,98,s*52-120)]),at(4));gvMesh(f,seg(120,56,GV.st2).concat(seg(-310,56,GV.st2)),at(5));
  },
  shrine(f,at){
    gvMesh(f,[shp(cyl(8,64,74,8),GV.st,0,4,0),shp(cyl(8,46,54,8),GV.st2,0,12,0)]);
    const c=gvGlow(MB().CreatePolyhedron('gvc',{type:1,size:9},GL.scene),'#9ad8ff',f.x,46,-f.y,null,at(1),t=>{const k=.75+townLv('shrine')*.22;c.scaling.set(k,k*1.6,k);c.rotation.y=t*.8;c.position.y=44+townLv('shrine')*3+Math.sin(t*1.8)*3;});
    gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(46,6,12,5),GV.st2,s*36,23,10,{r:[0,0,s*-.16]})]),at(2));gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(66,6,14,5),GV.st,s*56,33,16,{r:[0,0,s*-.12]})]),at(3));
    for(let i=0;i<5;i++){const o=gvGlow(MB().CreatePolyhedron('gvo',{type:1,size:2.6},GL.scene),i%2?'#d8b8ff':'#9affe0',f.x,40,-f.y,null,at(4),t=>{const a=t*.9+i/5*TAU;o.position.set(f.x+Math.cos(a)*34,50+Math.sin(t*2+i)*6,-f.y+Math.sin(a)*24);o.rotation.y=t*2;});}
    gvMesh(f,[shp(cyl(8,120,126,10),GV.dk,0,1,0)],at(5));
  }};
function monFeature3D(sc,f,geo){
  const z=-f.y,k=f.kind;if(MARSH3D[k]){MARSH3D[k](f,geo,z);return;}
  if(k==='bld'){BLD3[f.b](f,l=>()=>townLv(f.b)>=l);return;}
  if(k==='glow'){geo.add(crystalProto('mushroom',f.v),f.x,0,z,f.x,1.25*f.s);return;}
  if(k==='ember'){const m=gvGlow(MB().CreatePolyhedron('ember',{type:1,size:3.6},GL.scene),'#ffd98a',f.x,14,z,null,f.on,t=>{m.rotation.y=t*1.6;m.position.y=14+Math.sin(t*2.6+f.x)*3;});
    const h=gvGlow(MB().CreatePlane('eh',{size:34},GL.scene),'#ffb060',f.x,14,z,null,f.on,t=>{h.visibility=.42+.18*Math.sin(t*4+f.x);h.position.y=m.position.y;});if(!GV.halo||GV.halo.getScene()!==GL.scene){const q=GV.halo=new BABYLON.StandardMaterial('eh',GL.scene);q.emissiveColor=col3('#ffb060');q.opacityTexture=GL.glowTex;q.disableLighting=true;q.alphaMode=BABYLON.Engine.ALPHA_ADD;q.disableDepthWrite=true;q.fogEnabled=false;}h.material=GV.halo;h.billboardMode=BABYLON.Mesh.BILLBOARDMODE_ALL;return;}
  if(k==='heap'){const I={moss:()=>[0,1,2,3].flatMap(i=>[shp(sph(1,7),i%2?'#5fae7a':'#7fd09a',Math.cos(i*1.7)*9,4,Math.sin(i*1.7)*7,{s:[16,9,14]})]),bone:()=>[...boneItem(-3,5,0,30,{r:[0,.4,1.45]}),...boneItem(4,9,2,26,{r:[0,-.6,1.7]}),shp(sph(1,8),GV.bn,8,7,-7,{s:[14,12,12]}),shp(sph(1,5),'#2a2036',5,8,-12.4,{s:[3.6,4,2]}),shp(sph(1,5),'#2a2036',11,8,-12.4,{s:[3.6,4,2]})],
      bstone:()=>[0,1,2,3].map(i=>shp(ico(8-i,1),i%2?'#4a4660':'#6a6488',Math.cos(i*1.9)*9,4+(i===3?8:0),Math.sin(i*1.9)*6)),dream:()=>[0,1,2].map(i=>shp(sph(1,9),[SQ.pink,SQ.vio,SQ.blue][i],Math.cos(i*2.1)*9,8+i*3,Math.sin(i*2.1)*6,{s:[15-i*2,15-i*2,15-i*2]})),nglass:()=>glassItems(.42),facedust:()=>[0,1,2,3].flatMap(i=>[shp(sph(1,9),['#e6c88a','#a890e8','#f08a7a','#9ae0b0'][i],Math.cos(i*1.7)*9,6+i%2*4,Math.sin(i*1.7)*7,{s:[13,15,6],r:[.5-i*.3,i*.9,i*.4]}),shp(sph(1,5),'#1c1030',Math.cos(i*1.7)*9-2.4,8+i%2*4,Math.sin(i*1.7)*7-3,{s:[3,2.4,2]}),shp(sph(1,5),'#1c1030',Math.cos(i*1.7)*9+2.4,8+i%2*4,Math.sin(i*1.7)*7-3,{s:[3,2.4,2]})]),mshard:()=>[0,1,2,3,4].map(i=>shp(boxm(7-i%2*2,20-i*2.4,1.6),['#eaf8ff','#a8dcff','#7fb0f0','#d8c8ff','#c4e8ff'][i],Math.cos(i*1.6)*9,8+i%2*2,Math.sin(i*1.6)*7,{r:[.3*Math.sin(i*2),i*1.1,.45*Math.cos(i*2.3)]})),clay:()=>[...[0,1,2].map(i=>shp(sph(1,8),[RV.clay,RV.clay2,RV.dk][i],Math.cos(i*2.1)*9,5,Math.sin(i*2.1)*7,{s:[19,12,16]})),...jarIt(1,8,0,.42,RV.clay2)],marble:()=>[...[[-8,5,-3,14,.3],[8,5,4,13,-.5],[0,14,1,12,.9]].map(([x,y,z,s,r])=>shp(boxm(s+3,s*.7,s),TC.st2,x,y,z,{r:[.1,r,.08]})),shp(boxm(16,1.6,2),TC.gold,0,18.6,1,{r:[0,.9,.08]}),shp(cyl(18,5,5,9),TC.st,14,9,-8,{r:[.5,0,.5]})],reed:()=>[-8,-4,0,4,8].map((x,i)=>shp(cyl(30-i%2*5,2.6,3.4,6),i%2?MSH.reed:'#b0b06a',x*.6,6+i%2*4,x*.4,{r:[0,.2*i,1.35]})).concat([shp(tor(15,2.6,10),MSH.reed2,0,8,0,{r:[0,0,Math.PI/2]})]),shroom:()=>[...shroomItems(-7,0,14,7,GV.cap),...shroomItems(8,3,18,8,GV.cap2),...shroomItems(1,-8,9,5,'#d8889a')]}[f.res]();   // only the one shape is made: an unused one would stay in the scene
   gvMesh(f,I,f.on);return;}
  if(k==='mirror'){geo.add(protoOf('gvmirror',()=>Array.from({length:14},(_,i)=>shp(ico(9+i%3*2,1),i%2?GV.st:GV.st2,Math.cos(i/14*TAU)*44,5,Math.sin(i/14*TAU)*30)).concat([shp(cyl(3,80,84,18),'#1e2a4a',0,1.5,0,{s:[1,1,.68]})]),true),f.x,0,z,0,1);
    const w=gvGlow(MB().CreateDisc('mw',{radius:38,tessellation:28},GL.scene),'#7fb8e8',f.x,3.6,z,null,null,t=>{w.visibility=.72+.14*Math.sin(t*1.3);});w.rotation.x=Math.PI/2;w.scaling.y=.68;return;}
  if(k==='cage'){gvMesh(f,Array.from({length:10},(_,i)=>shp(cyl(56,2.6,3.4,5),GV.bn,Math.cos(i/10*TAU)*24,28,Math.sin(i/10*TAU)*20)).concat([shp(cyl(5,56,58,10),GV.bn2,0,57,0),shp(cyl(4,58,62,10),GV.dk,0,2,0),shp(cyl(12,3,14,8),GV.bn2,0,64,0)]),f.on); f.pris=f.id==='raf'?'ghbat':f.id==='hud'?'ghcrow':'ghmask';return;}
  if(k==='ribs'){geo.add(protoOf('gvribs',()=>[0,1,2,3,4].flatMap(i=>[-1,1].flatMap(s=>[shp(cyl(44-i*4,2,5,6),GV.bn,-40+i*21,20-i*1.6,s*24,{r:[s*.28,0,0]}),shp(cyl(26,1,3,6),GV.bn2,-40+i*21,44-i*4,s*11,{r:[s*1.1,0,0]})])).concat([shp(cyl(112,6,8,6),GV.bn2,2,47,0,{r:[0,0,Math.PI/2-.09]}),shp(sph(1,9),GV.bn,-72,18,0,{s:[42,32,32]}),shp(sph(1,6),'#2a2036',-82,22,-12,{s:[10,11,8]})]),true),f.x,0,z,.4,f.s);return;}
  if(k==='maw'){geo.add(protoOf('gvmaw',()=>[shp(sph(1,12),'#4a4266',0,30,26,{s:[180,130,90]}),shp(sph(1,10),'#5a5278',-62,18,10,{s:[80,70,60]}),shp(sph(1,10),'#5a5278',64,20,10,{s:[84,76,60]}),shp(sph(1,12),'#0e0a18',0,26,-10,{s:[84,82,40]})].concat([-3,-2,-1,0,1,2,3].flatMap(i=>[shp(cyl(24-Math.abs(i)*3,8,0,6),GV.bn,i*11,60-Math.abs(i)*7,-27),shp(cyl(15,0,8,6),GV.bn,i*12+4,7,-29)]),[-1,1].map(s=>shp(sph(1,8),'#ffcf6a',s*40,72,-14,{s:[14,18,8]}))),true),f.x,0,z,0,1.15);return;}
}
// the flat world's drawings: simple shapes, for devices without 3D
function monFeature2D(g,f){
  const x=f.x,y=f.y,on=!f.on||f.on(),l=f.b?townLv(f.b):0;if(MARSH2D[f.kind]){MARSH2D[f.kind](g,x,y,f);return;}if(f.b&&f.on&&!f.on())return;
  if(f.kind==='ember'){if(!on)return;g.fillStyle='rgba(255,190,100,.35)';circ(g,x,y-10,11);g.fillStyle='#ffd98a';drawStar(g,x,y-10,5);return;}
  if(f.kind==='heap'){if(!on)return;g.fillStyle=ITEMS[f.res].col;[[-7,0],[6,1],[0,-6]].forEach(([a,b])=>{ell(g,x+a,y+b-4,8,6);g.fill();});return;}
  if(f.kind==='glow'){g.fillStyle='#d8e8dc';g.fillRect(x-1.5,y-14,3,14);g.fillStyle=['#7be0c0','#9ad0ff','#c8a0ff'][f.v];ell(g,x,y-15,10*f.s,6*f.s);g.fill();return;}
  if(f.kind==='mirror'){g.fillStyle=GV.st;ell(g,x,y,48,32);g.fill();g.fillStyle='#7fb8e8';ell(g,x,y,38,25);g.fill();return;}
  if(f.kind==='cage'){if(!on)return;g.strokeStyle=GV.bn;g.lineWidth=3;for(let i=-2;i<3;i++){g.beginPath();g.moveTo(x+i*10,y);g.lineTo(x+i*10,y-54);g.stroke();}return;}
  if(f.kind==='maw'){g.fillStyle='#4a4266';ell(g,x,y-30,96,60);g.fill();g.fillStyle='#0e0a18';ell(g,x,y-16,44,34);g.fill();return;}
  if(f.kind==='ribs'){g.strokeStyle=GV.bn;g.lineWidth=4;for(let i=0;i<4;i++){g.beginPath();g.arc(x-40+i*26,y,22,Math.PI,0);g.stroke();}return;}
  const b=townOf(f.b);g.fillStyle=GV.dk;ell(g,x,y,40,14);g.fill();if(!l)return;g.fillStyle=b.col;ell(g,x,y-14-l*4,18+l*4,14+l*4);g.fill();g.fillStyle='#241a34';ell(g,x,y-5,8,9);g.fill();
}
// the kinds that never had a drawing of their own stand in the flat battles as their photographs
for(const k of ['spider','lizard'])if(!MONSTER_ART[k])MONSTER_ART[k]=(g,t,p,o,e)=>{const type=Object.keys(ENEMIES).find(q=>ENEMIES[q]===e.d);if(type)monArt2D(g,type,0,0,44,false);};
