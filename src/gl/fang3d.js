// أشياء سهول الأنياب بالمجسّمات: رايات الحرب، وخيام الجلد، وسواري الأنياب، وبوابة العرين، وطبل الحرب في القرية
'use strict';

const FNG={wood:'#6a4430',wood2:'#8a5a3a',dk:'#2e1a1c',iv:'#f0e2c0',iv2:'#c8b088',red:'#b8262e',red2:'#e0584a',gold:'#f0b84a',hide:'#b8865a',hide2:'#8a5a3c',blue:'#3a6ac8',cream:'#fff0d0',stone:'#8a6250'};
const fang=(x,y,z,h,r,o={})=>[shp(cyl(h*.55,r*1.5,r*2,8),FNG.iv2,x,y+h*.25,z,o),shp(cyl(h*.55,0,r*1.52,8),FNG.iv,x+(o.r?-Math.sin(o.r[2]||0)*h*.5:0),y+h*.72,z+(o.r?Math.sin(o.r[0]||0)*h*.5:0),{r:o.r?[o.r[0]*1.25,o.r[1]||0,(o.r[2]||0)*1.25]:[0,0,0]})];
const bannerItems=(c,c2)=>{const o=[];for(let i=0;i<7;i++)for(let j=0;j<3;j++)o.push(shp(boxm(8.6,16.4-(i*.9),1.8),i===3&&j===1?c2:(i+j)%5===4?c2:c,7+i*8.2,104-j*15.5-(j?0:i*.4),Math.sin(i*.9+j*.3)*3.4,{r:[0,-Math.cos(i*.9)*.35,0]}));return o;};
BLD3.drum=(f,at)=>{
  gvMesh(f,[shp(cyl(8,118,126,14),FNG.stone,0,4,0),shp(cyl(4,104,106,14),FNG.hide,0,9,0)]);
  gvMesh(f,[shp(cyl(44,66,58,20),FNG.red,0,38,0),shp(cyl(4,69,69,20),FNG.gold,0,18,0),shp(cyl(5,71,71,20),FNG.gold,0,59,0),shp(cyl(2.4,66,66,20),FNG.cream,0,62.4,0),shp(cyl(.6,26,26,16),FNG.red2,0,64,0),...Array.from({length:10},(_,i)=>shp(cyl(42,2,2,5),FNG.iv,Math.cos(i/10*TAU)*32,38,Math.sin(i/10*TAU)*32,{r:[Math.sin(i/10*TAU)*-.08,0,Math.cos(i/10*TAU)*.08]}))],at(1));
  gvMesh(f,[-1,1].flatMap(s=>[...fang(s*48,8,16,84,7,{r:[0,0,s*.22]}),shp(cyl(30,3.4,3.4,6),FNG.wood,s*20,72,-6,{r:[1.1,s*.7,0]}),shp(sph(1,8),FNG.cream,s*29,80,-16,{s:[11,11,11]})]),at(2));
  gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(110,3,4.4,8),FNG.wood,s*56,58,34),shp(boxm(24,48,2),s>0?FNG.blue:FNG.red,s*56+s*14,88,34),shp(sph(1,8),FNG.gold,s*56,115,34,{s:[8,8,8]})]),at(3));
  gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(24,30,26,14),FNG.red2,s*46,20,-34),shp(cyl(3,32,32,14),FNG.gold,s*46,32,-34),shp(cyl(1.6,29,29,14),FNG.cream,s*46,34,-34)]),at(4));
  gvMesh(f,[shp(MB().CreateTorus('dr',{diameter:96,thickness:7,tessellation:30},GL.scene),FNG.gold,0,98,36,{r:[Math.PI/2,0,0]}),...Array.from({length:8},(_,i)=>fang(Math.cos(i/8*TAU)*48,98+Math.sin(i/8*TAU)*48-7,36,20,3.4,{r:[0,0,i/8*TAU-Math.PI/2]})).flat()],at(5));
  const d=gvGlow(MB().CreateDisc('dd',{radius:34,tessellation:30},GL.scene),'#ffcf8a',f.x,65,-f.y,null,at(1),t=>{const k=(t*1.6)%2;d.visibility=Math.max(0,.34-k*.4);d.scaling.setAll(1+k*.25);});d.rotation.x=Math.PI/2;
};
Object.assign(MARSH3D,{
  warflag(f,geo,z){geo.add(protoOf('fgbase',()=>[shp(cyl(7,46,54,9),FNG.stone,0,3,0),shp(cyl(112,3.4,5.4,8),FNG.wood,0,58,0),shp(boxm(62,3.6,3.6),FNG.wood2,26,112,0),shp(sph(1,9),FNG.gold,0,118,0,{s:[11,11,11]}),...[0,1,2,3,4].flatMap(i=>fang(Math.cos(i/5*TAU+.3)*21,4,Math.sin(i/5*TAU+.3)*17,24,4,{r:[Math.sin(i/5*TAU+.3)*.4,0,-Math.cos(i/5*TAU+.3)*.4]}))],true),f.x,0,z,0,1);
    const won=()=>F14('four')||heldFlag(f.fid);for(const [c,c2,vis] of [[FNG.red,FNG.iv,()=>!won()],[FNG.blue,FNG.gold,won]]){const m=gvMesh(f,bannerItems(c,c2),vis);W3.dyn.push({m,anim:t=>{m.rotation.y=.16*Math.sin(t*1.5+f.x);m.scaling.x=1+.035*Math.sin(t*3.1+f.y);}});}
    const h=gvGlow(MB().CreateTorus('fh',{diameter:96,thickness:2.4,tessellation:36},GL.scene),FNG.gold,f.x,2,z,null,won);h.visibility=.6;},
  htent(f,geo,z){geo.add(protoOf('fgtent'+f.v,()=>{const o=[];for(let i=0;i<9;i++){const a=i/9*TAU;o.push(shp(cyl(78,2,40,3),i%2^f.v?FNG.hide:FNG.hide2,Math.cos(a)*25,36,Math.sin(a)*25,{r:[-Math.sin(a)*.6,0,Math.cos(a)*.6]}));o.push(shp(cyl(104,1.8,3.4,5),FNG.wood,Math.cos(a+.35)*25,46,Math.sin(a+.35)*25,{r:[-Math.sin(a+.35)*.52,0,Math.cos(a+.35)*.52]}));}
      return o.concat([shp(sph(1,10),FNG.dk,0,18,-44,{s:[34,54,18]}),...[-1,1].flatMap(s=>fang(s*24,0,-48,50,5,{r:[0,0,s*.3]})),shp(boxm(20,14,2),FNG.red,0,60,-31,{r:[.5,0,0]}),shp(sph(1,9),FNG.iv,0,49,-41,{s:[17,15,14]}),shp(sph(1,6),FNG.dk,-4,50,-47.6,{s:[5,5,3]}),shp(sph(1,6),FNG.dk,4,50,-47.6,{s:[5,5,3]})]);},true),f.x,0,z,0,1);},
  tuskpole(f,geo,z){geo.add(protoOf('fgpole',()=>[shp(cyl(86,5,8,7),FNG.wood,0,43,0),shp(sph(1,10),FNG.iv,0,90,-2,{s:[26,22,24]}),shp(sph(1,6),FNG.dk,-6,91,-13,{s:[7,7,4]}),shp(sph(1,6),FNG.dk,6,91,-13,{s:[7,7,4]}),shp(boxm(13,7,8),FNG.iv2,0,80,-8),...[-1,1].flatMap(s=>[...fang(s*13,88,0,30,3.6,{r:[0,0,s*-.9]}),shp(boxm(9,34,1.6),s>0?FNG.red:FNG.red2,s*9,58,-3,{r:[.06,0,s*.1]})]),shp(cyl(5,9,9,7),FNG.gold,0,74,0)],true),f.x,0,z,0,f.s);},
  fanggate(f,geo,z){geo.add(protoOf('fggate',()=>[...[-1,1].flatMap(s=>[...Array.from({length:5},(_,i)=>fang(s*(72+i*27),0,8+(i%2)*9,150-i*13,12,{r:[0,0,s*(.04+i*.035)]})).flat(),shp(cyl(38,54,66,9),FNG.stone,s*66,19,4),shp(boxm(150,8,8),FNG.wood,s*126,58,2,{r:[0,0,s*-.05]}),shp(boxm(150,8,8),FNG.wood,s*126,26,2),shp(boxm(26,78,2.4),FNG.red,s*98,86,-6),shp(sph(1,8),FNG.gold,s*98,88,-8,{s:[12,12,4]})]),
      shp(boxm(136,20,28),FNG.wood2,0,146,8),shp(sph(1,12),FNG.iv,0,172,2,{s:[62,50,52]}),shp(sph(1,8),FNG.dk,-14,174,-20,{s:[16,16,9]}),shp(sph(1,8),FNG.dk,14,174,-20,{s:[16,16,9]}),...[-1,1].flatMap(s=>fang(s*32,166,2,64,8,{r:[0,0,s*-.8]})),...[-2,-1,0,1,2].map(i=>shp(cyl(22,7,0,7),FNG.iv,i*11,142,-14)),shp(boxm(118,132,6),FNG.dk,0,66,30)],true),f.x,0,z,0,1);
    const doors=[-1,1].map(s=>{const m=gvMesh(f,Array.from({length:4},(_,i)=>shp(cyl(118-i%2*8,9,14,7),i%2?FNG.wood:FNG.wood2,0,58,0)).map((q,i)=>{q.m.position.x=-s*(7+i*14);return q;}).concat([shp(boxm(58,8,6),FNG.gold,-s*28,36,-7),shp(boxm(58,8,6),FNG.gold,-s*28,86,-7)]));m.position.set(f.x+s*58,0,z);return m;});
    let a=F14('gate')?1:0;W3.dyn.push({m:doors[0],anim:()=>{a+=((F14('gate')?1:0)-a)*.05;doors[0].rotation.y=-a*1.9;doors[1].rotation.y=a*1.9;}});
    for(const s of [-1,1]){const g=gvGlow(MB().CreateSphere('fgl',{diameter:22,segments:10},GL.scene),'#ffa04a',f.x+s*66,48,z-4,null,null,t=>{g.scaling.set(1+.1*Math.sin(t*9+s),1.5+.25*Math.sin(t*7+s),1);});}}
});
const fgr=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h);},fgf=(g,x,y,w,h)=>{g.fillStyle=FNG.iv;g.beginPath();g.moveTo(x-w,y);g.lineTo(x,y-h);g.lineTo(x+w,y);g.fill();};
Object.assign(MARSH2D,{
  warflag(g,x,y,f){const w=F14('four')||heldFlag(f.fid);fgr(g,FNG.wood,x-2,y-110,5,110);fgr(g,w?FNG.blue:FNG.red,x+3,y-108,54,42);g.fillStyle=w?FNG.gold:FNG.iv;circ(g,x+30,y-87,9);g.fill();fgf(g,x-18,y,6,20);fgf(g,x+18,y,6,20);},
  htent(g,x,y,f){g.fillStyle=f.v?FNG.hide2:FNG.hide;g.beginPath();g.moveTo(x-50,y);g.lineTo(x,y-86);g.lineTo(x+50,y);g.fill();g.fillStyle=FNG.dk;g.beginPath();g.moveTo(x-13,y);g.lineTo(x,y-44);g.lineTo(x+13,y);g.fill();},
  tuskpole(g,x,y){fgr(g,FNG.wood,x-3,y-78,6,78);g.fillStyle=FNG.iv;circ(g,x,y-84,12);g.fill();fgr(g,FNG.dk,x-6,y-87,4,5);fgr(g,FNG.dk,x+2,y-87,4,5);},
  fanggate(g,x,y){for(let i=0;i<5;i++){fgf(g,x-72-i*27,y,13,150-i*13);fgf(g,x+72+i*27,y,13,150-i*13);}fgr(g,F14('gate')?FNG.dk:FNG.wood2,x-58,y-122,116,122);fgr(g,FNG.wood,x-68,y-140,136,20);g.fillStyle=FNG.iv;circ(g,x,y-160,26);g.fill();}
});
MON3D.fangqueen=MON3D.starwolf=MON3D.tusker=MON3D.lizard;
Object.assign(MON_GLB_KIND,{fangqueen:'mon_fangqueen',starwolf:'mon_starwolf',tusker:'mon_tusker'});Object.assign(MON_ART,{mon_fangqueen:'ghqueen',mon_starwolf:'gstar',mon_tusker:'ghtusk'});MON_CATS.add('ghlynx');
BOSS_FX.fangqueen={glow:()=>'#ffb43a',hot:()=>['#ffe0a0','#ff7a3a'],at:[92,176,.2]};
for(const [k,h] of [['fangqueen',112],['starwolf',84],['tusker',78]])MONSTER_ART[k]=(g,t,p,o,e)=>{const type=Object.keys(ENEMIES).find(q=>ENEMIES[q]===e.d);if(type)monArt2D(g,type,0,0,h,false);};
