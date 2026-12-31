// أشياء مستنقع الصدى بالمجسّمات: جرار الأصوات، وأحجار اللحن، والقيثارة، وباب المسرح، وبيوت الضفادع، واللوتس والقصب، والسفارة
'use strict';

const MSH={pot:'#4a7a88',pot2:'#7ab8c0',lily:['#4f9a6a','#5aa88a','#7aa84f'],lily2:['#7fd09a','#8ae0c4','#b8d878'],pink:'#f2a0c0',pink2:'#ffe0ea',gold:'#e9c86a',stone:'#4a6670',stone2:'#6a8a92',dark:'#142228',reed:'#8a9a5a',reed2:'#6a4a34'};
const lotusItems=(x,y,z,k,c,c2)=>Array.from({length:8},(_,i)=>shp(sph(1,7),i%2?c2:c,x+Math.cos(i/8*TAU)*4.4*k,y+3*k,z+Math.sin(i/8*TAU)*4.4*k,{s:[3.4*k,8*k,3.4*k],r:[Math.sin(i/8*TAU)*.55,0,-Math.cos(i/8*TAU)*.55]})).concat([shp(sph(1,7),MSH.gold,x,y+3.6*k,z,{s:[4*k,4*k,4*k]})]);
const reedItems=()=>[[-9,0,64,.06],[-3,4,78,-.04],[4,-2,70,.05],[9,3,58,-.09],[0,-5,50,.12]].flatMap(([x,z,h,r])=>[shp(cyl(h,1.1,2,5),MSH.reed,x,h/2,z,{r:[0,0,r]}),shp(cyl(13,3.6,3.6,7),MSH.reed2,x-r*h*.92,h*.9,z,{r:[0,0,r]})]).concat([-1,1].map(s=>shp(sph(1,6),'#7ab07a',s*9,16,2,{s:[3,36,7],r:[0,0,s*-.45]})));
const jarItems=()=>[shp(cyl(4,18,20,12),MSH.stone,0,2,0),shp(sph(1,12),MSH.pot,0,19,0,{s:[28,32,28]}),shp(cyl(7,13,18,12),MSH.pot2,0,34,0),shp(cyl(4,17,17,12),MSH.reed2,0,39,0),shp(tor(27,2.4,14),MSH.gold,0,20,0),shp(tor(15,2,12),MSH.gold,0,36,0)];
function hutLily(v,s){const c=MSH.lily[v],c2=MSH.lily2[v],S=s*34;return [shp(cyl(S*.24,S*2.1,S*2.2,14),'#5a4a3e',0,S*.12,0),shp(cyl(S*.95,S*1.35,S*1.6,14),'#d8d4b0',0,S*.65,0),shp(sph(1,9),'#1c2c2c',0,S*.52,-S*.74,{s:[S*.62,S*.86,S*.24]}),
  shp(cyl(S*.12,S*2.5,S*2.6,18),c,0,S*1.16,0),shp(sph(1,14),c2,0,S*1.2,0,{s:[S*2.1,S*.9,S*2.1]}),...lotusItems(S*.1,S*1.6,0,s*1.5,MSH.pink,MSH.pink2),shp(sph(1,7),'#ffe9a0',S*.52,S*.82,-S*.66,{s:[S*.2,S*.24,S*.12]}),shp(sph(1,7),'#ffe9a0',-S*.52,S*.82,-S*.66,{s:[S*.2,S*.24,S*.12]})];}
BLD3.embassy=(f,at)=>{
  gvMesh(f,[shp(cyl(5,104,112,16),MSH.stone,0,2.5,0),shp(cyl(4,88,94,16),MSH.stone2,0,6,0)]);
  gvMesh(f,hutLily(1,1.05),at(1));
  gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(66,2.4,3.2,6),GV.wd,s*46,33,-14),shp(boxm(24,30,1.6),s>0?'#3f8a94':GV.cloth,s*46-12,50,-14),shp(sph(1,7),MSH.gold,s*46,68,-14,{s:[6,6,6]})]),at(2));
  gvMesh(f,[-1,1].flatMap(s=>shroomItems(s*64,18,34,15,s>0?GV.cap2:GV.cap)).concat([shp(cyl(10,40,44,12),'#d8d4b0',0,62,0),shp(cyl(4,52,54,14),MSH.lily[0],0,69,0),shp(sph(1,12),MSH.lily2[0],0,70,0,{s:[44,26,44]})]),at(3));
  gvMesh(f,Array.from({length:7},(_,i)=>{const a=(i/6-.5)*2.5;return shp(cyl(30,2,2.6,6),'#d9d48a',Math.sin(a)*24,92+Math.cos(a)*14,0,{r:[0,0,-a*.85]});}),at(4));
  gvMesh(f,[0,1,2,3,4,5].flatMap(i=>lotusItems(Math.cos(i/6*TAU)*62,4,Math.sin(i/6*TAU)*54,1.5,i%2?MSH.pink:'#b8d8ff',i%2?MSH.pink2:'#f0f8ff')),at(5));
};
const MARSH3D={
  lotus(f,geo,z){geo.add(protoOf('gvlotus'+f.v,()=>[[0,0,17],[21,9,12],[-17,12,13],[5,-15,11]].flatMap(([x,q,r],i)=>[shp(cyl(1.4,r*2,r*2,14),MSH.lily[(i+f.v)%3],x,2.6+i*.12,q)]).concat(lotusItems(0,4,0,1.25,f.v?'#b8d8ff':MSH.pink,f.v?'#f0f8ff':MSH.pink2)),true),f.x,0,z,f.x,f.s);},
  mreed(f,geo,z){geo.add(protoOf('gvreed',reedItems,true),f.x,0,z,f.x,f.s*.9);},
  lilyhut(f,geo,z){geo.add(protoOf('gvlily'+f.v,()=>hutLily(f.v,1),true),f.x,0,z,0,f.s);},
  choirstep(f,geo,z){geo.add(protoOf('gvchoir',()=>[shp(cyl(3,150,156,20),MSH.stone,0,1.5,0,{s:[1,1,.62]}),shp(cyl(3,110,116,20),MSH.stone2,0,4,0,{s:[1,1,.62]})].concat([-1,1].flatMap(s=>[shp(cyl(30,1.6,2.2,5),GV.wd,s*72,15,8),shp(sph(1,8),'#ffe9a0',s*72,33,8,{s:[10,11,10]})])),true),f.x,0,z,0,1);},
  jar(f,geo,z){gvMesh(f,jarItems(),f.on);[0,1,2].forEach(i=>{const m=gvGlow(MB().CreateSphere('mv',{diameter:4.4-i*.7,segments:8},GL.scene),['#ffe9a8','#8fe0d0','#ffc0d8'][i],f.x,44,z,null,f.on,t=>{const a=t*(1.1+i*.3)+i*2.1;m.position.set(f.x+Math.cos(a)*13,46+Math.sin(t*2+i*2)*7,z+Math.sin(a)*9);});});},
  echost(f,geo,z){const s=SONG_ST[f.v];
    geo.add(protoOf('gvecho',()=>[shp(cyl(8,42,48,7),MSH.stone,0,4,0),shp(cyl(58,18,30,6),MSH.stone2,0,34,0),shp(cyl(16,3,18,6),MSH.stone,0,70,0)],true),f.x,0,z,f.v,1);
    const m=gvGlow(MB().CreateTorus('es',{diameter:17,thickness:3.4,tessellation:20},GL.scene),s.c,f.x,40,z-15.5,null,null,()=>{const k=songLit(f.v);m.scaling.setAll(1+k*.5);m.visibility=.55+.45*k;});m.rotation.x=Math.PI/2;
    const h=gvGlow(MB().CreatePlane('esh',{size:1},GL.scene),s.c,f.x,44,z-20,null,null,()=>{const k=songLit(f.v);h.visibility=k*.95;h.scaling.setAll(40+k*110);});
    const id='halo'+f.v;if(!MSH[id]||MSH[id].getScene()!==GL.scene){const q=MSH[id]=new BABYLON.StandardMaterial('esh',GL.scene);q.emissiveColor=col3(s.c);q.opacityTexture=GL.glowTex;q.disableLighting=true;q.alphaMode=BABYLON.Engine.ALPHA_ADD;q.disableDepthWrite=true;q.fogEnabled=false;}h.material=MSH[id];h.billboardMode=BABYLON.Mesh.BILLBOARDMODE_ALL;},
  lyre(f,geo,z){geo.add(protoOf('gvlyre',()=>[shp(cyl(8,40,46,10),MSH.stone,0,4,0),shp(sph(1,10),MSH.reed2,0,22,0,{s:[30,26,14]})].concat([-1,1].flatMap(s=>[shp(cyl(34,4,5,7),'#d9d48a',s*15,40,0,{r:[0,0,s*-.22]}),shp(cyl(24,3,4,7),'#d9d48a',s*15,66,0,{r:[0,0,s*.34]}),shp(sph(1,7),MSH.gold,s*10,78,0,{s:[7,7,7]})]),[shp(cyl(40,3,3,6),MSH.gold,0,60,0,{r:[0,0,Math.PI/2]})]),true),f.x,0,z,0,1);
    [-9,-3,3,9].forEach((x,i)=>{const m=gvGlow(MB().CreateCylinder('ls',{height:36,diameter:1,tessellation:5},GL.scene),SONG_ST[i].c,f.x+x,43,z,null,null,()=>{const k=songLit(i);m.scaling.set(1+k*1.6,1,1+k*1.6);m.visibility=P.flags.m11_song?1:.4+.6*k;});});},
  hallgate(f,geo,z){geo.add(protoOf('gvhall',()=>[shp(boxm(230,10,70),MSH.stone,0,5,6),shp(boxm(200,10,60),MSH.stone2,0,14,10),shp(sph(1,14),MSH.dark,0,60,30,{s:[150,150,50]})]
      .concat([-1,1].flatMap(s=>[shp(cyl(110,16,20,10),MSH.stone2,s*66,74,0),shp(cyl(12,28,22,10),MSH.gold,s*66,132,0),shp(cyl(92,12,15,10),MSH.stone,s*98,64,8),shp(sph(1,8),MSH.lily2[1],s*98,114,8,{s:[24,18,24]})]),
      [shp(cyl(14,176,176,3),MSH.stone2,0,150,0,{r:[Math.PI/2,Math.PI/6,0],s:[1,1,.42]}),shp(boxm(170,10,26),MSH.stone,0,140,0)],Array.from({length:9},(_,i)=>{const a=(i/8-.5)*2.4;return shp(cyl(44-Math.abs(i-4)*5,3,4,6),'#d9d48a',Math.sin(a)*46,168+Math.cos(a)*22,-4,{r:[0,0,-a*.8]});}))),f.x,0,z,0,1);
    [-3,-2,-1,0,1,2,3].forEach(i=>{const c=gvGlow(MB().CreatePlane('hc',{width:15,height:104},GL.scene),i%2?'#7a2a4a':'#9a3a5c',f.x+i*15,66,z-6,null,()=>!P.flags.m11_song,null);c.material=GL.mats.people&&c.material;});
    const g=gvGlow(MB().CreatePlane('hg',{width:84,height:96},GL.scene),'#8fe0d0',f.x,62,z+1,null,()=>!!P.flags.m11_song,t=>{g.visibility=.34+.12*Math.sin(t*1.6);});}
};
const MARSH2D={
  lotus(g,x,y,f){g.fillStyle=MSH.lily[f.v];ell(g,x,y,18*f.s,9*f.s);g.fill();g.fillStyle=f.v?'#b8d8ff':MSH.pink;ell(g,x,y-5,7*f.s,6*f.s);g.fill();},
  mreed(g,x,y){g.strokeStyle=MSH.reed;g.lineWidth=2;for(let i=-2;i<3;i++){g.beginPath();g.moveTo(x+i*4,y);g.lineTo(x+i*5,y-46-(i&1)*10);g.stroke();}},
  lilyhut(g,x,y,f){g.fillStyle='#d8d4b0';g.fillRect(x-22,y-34,44,34);g.fillStyle='#1c2c2c';ell(g,x,y-10,9,12);g.fill();g.fillStyle=MSH.lily2[f.v];ell(g,x,y-38,40,16);g.fill();},
  choirstep(g,x,y){g.fillStyle=MSH.stone2;ell(g,x,y,70,40);g.fill();},
  jar(g,x,y,f){if(!f.on())return;g.fillStyle=MSH.pot;ell(g,x,y-18,14,18);g.fill();g.fillStyle=MSH.gold;g.fillRect(x-8,y-38,16,5);},
  echost(g,x,y,f){const k=songLit(f.v);g.fillStyle=MSH.stone2;g.beginPath();g.moveTo(x-14,y);g.lineTo(x-8,y-62);g.lineTo(x+8,y-62);g.lineTo(x+14,y);g.fill();g.globalAlpha=.6+.4*k;g.fillStyle=SONG_ST[f.v].c;circ(g,x,y-36,8+k*10);g.globalAlpha=1;},
  lyre(g,x,y){g.strokeStyle='#d9d48a';g.lineWidth=5;g.beginPath();g.moveTo(x-14,y-10);g.lineTo(x-18,y-60);g.moveTo(x+14,y-10);g.lineTo(x+18,y-60);g.stroke();[0,1,2,3].forEach(i=>{g.strokeStyle=SONG_ST[i].c;g.lineWidth=1.5;g.beginPath();g.moveTo(x-9+i*6,y-12);g.lineTo(x-9+i*6,y-50);g.stroke();});},
  hallgate(g,x,y){g.fillStyle=MSH.stone2;g.fillRect(x-90,y-120,180,120);g.fillStyle=P.flags.m11_song?'#5ab0a4':'#7a2a4a';g.fillRect(x-48,y-96,96,96);g.fillStyle=MSH.gold;g.fillRect(x-96,y-128,192,10);}
};
/* ---------- the three new beasts: sculpted (tools/sculpt/marsh.py); older bodies stand in until they load ---------- */
MON3D.gator=MON3D.lizard;MON3D.bell=MON3D.spirit;MON3D.diva=MON3D.spirit;
Object.assign(MON_GLB_KIND,{gator:'mon_gator',bell:'mon_bell',diva:'mon_diva'});Object.assign(MON_ART,{mon_gator:'ghgator',mon_bell:'ghbell',mon_diva:'ghdiva'});
BOSS_FX.diva={glow:()=>'#ffe9a8',hot:()=>['#ffe27a','#ff7a9a'],at:[112,190,.26]};
for(const k of ['gator','bell','diva'])MONSTER_ART[k]=(g,t,p,o,e)=>{const type=Object.keys(ENEMIES).find(q=>ENEMIES[q]===e.d);if(type)monArt2D(g,type,0,0,k==='diva'?130:46,false);};
