// أشياء هضبة السهر وأحلام عائشة بالمجسّمات: البرج وأشعته، والجفون الحجرية، وأسرّة الغيم، والأجراس والنجوم والعيون، ومهد النوم
'use strict';

const VG={st:'#4a5690',st2:'#6a78b8',dk:'#141a40',gold:'#ffd27a',gold2:'#c88a3a',cream:'#fff4de',cloud:'#f4f0ff',cloud2:'#d0c8f8',pink:'#ffb8d8',blue:'#8fc8ff',wood:'#6a4a3a',iris:'#ffb43a',lid:'#6a58b8',lid2:'#8a78d8'};
const cloudItems=(w,h,d,c=VG.cloud,c2=VG.cloud2,q=10)=>[[0,0,1],[-.34,.05,.72],[.34,-.04,.76],[-.16,.3,.62],[.2,.26,.6],[-.48,.28,.44],[.5,.24,.46]].map(([x,z,s],i)=>shp(q<6?ico(.5,2):sph(1,q),i%3?c:c2,x*w,h*.5*s+1,z*d,{s:[w*.56*s,h*s,d*.8*s]}));
const ringT=(d,t,n=26)=>MB().CreateTorus('vt',{diameter:d,thickness:t,tessellation:n},GL.scene);
BLD3.cradle=(f,at)=>{
  gvMesh(f,[shp(cyl(6,112,120,16),VG.st,0,3,0),shp(cyl(4,98,102,16),VG.st2,0,7,0)]);
  const m=gvMesh(f,[...cloudItems(78,24,48).map(i=>{i.m.position.y+=16;return i;}),shp(boxm(50,7,32),'#5a78d8',0,40,-4),shp(boxm(18,9,26),VG.cream,-24,42,-4),...[-1,1].flatMap(s=>[shp(ringT(74,6),VG.gold2,s*34,24,0,{r:[Math.PI/2,Math.PI/2,0]})])],at(1));
  W3.dyn.push({m,vis:at(1),anim:t=>{m.rotation.z=.07*Math.sin(t*1.3);}});
  gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(104,3.4,5,7),VG.wood,s*52,52,26),shp(sph(1,8),VG.gold,s*52,107,26,{s:[9,9,9]})]).concat([shp(boxm(112,4,4),VG.wood,0,100,26)]),at(2));
  gvMesh(f,[0,1,2,3,4].flatMap(i=>{const x=-40+i*20,y=78+(i%2)*9;return [shp(cyl(100-y,.9,.9,4),VG.cream,x,(100+y)/2,26),shp(sph(1,8),[VG.pink,VG.gold,VG.blue,'#c8a0ff','#9ae0b0'][i],x,y-5,26,{s:[11,11,11]})];}),at(3));
  gvMesh(f,[...[-1,1].flatMap(s=>[...cloudItems(40,20,26,VG.pink,VG.cloud).map(i=>{i.m.position.x+=s*62;i.m.position.z-=30;return i;})])],at(4));
  const g=gvGlow(ringT(54,7),VG.gold,f.x,124,-f.y-26,null,at(5),t=>{g.rotation.y=t*.6;});g.rotation.x=Math.PI/2;
};
// a tree of the dream: a short trunk under a cloud, low enough to see over
const puffProto=v=>protoOf('vgpuff'+v%3,()=>{const c=['#ffd0ec','#e4dcff','#fff0d8'][v%3],k=.85+v%3*.12;return [shp(cyl(34,5,8,7),'#a88ad0',0,16,0),...cloudItems(58*k,40*k,48*k,c,VG.cloud,4).map(i=>{i.m.position.y+=24;return i;})];},false);
Object.assign(MARSH3D,{
  hush(f,geo,z){geo.add(protoOf('vghush',()=>[shp(sph(1,9),VG.st,0,18,12,{s:[104,96,52]}),shp(sph(1,9),VG.st2,0,24,16,{s:[92,88,48]}),shp(sph(1,7),VG.dk,0,14,-6,{s:[76,64,30]}),...Array.from({length:7},(_,i)=>{const a=(i-3)*.36;return shp(cyl(26,0,5,5),VG.st2,Math.sin(a)*50,24+Math.cos(a)*44,-4,{r:[-.5,0,-a]});}),shp(ringT(84,5,14),VG.gold2,0,14,-10,{r:[Math.PI/2,0,0],s:[1,1,.9]})],true),f.x,0,z,0,1);
    const g=gvGlow(ringT(f.hide*2,2.2,34),VG.blue,f.x,2,z,null,()=>state!=='battle'&&Math.hypot(hero.x-f.x,hero.y-f.y)<220);g.scaling.z=.87;g.visibility=.45;},
  cbed(f,geo,z){const live=()=>!f.v||!F15('d'+f.v),m=gvMesh(f,[...cloudItems(104,30,62),shp(boxm(22,11,34),VG.cream,-30,34,-2,{r:[0,0,.12]}),shp(boxm(44,5,38),f.v===2?VG.blue:f.v===3?'#c8a0ff':VG.pink,14,32,-2),...[0,1,2].map(i=>shp(sph(1,6),VG.gold,4+i*11,36,-8+(i%2)*9,{s:[5,2,5]}))]);
    W3.dyn.push({m,anim:t=>{m.position.y=5+Math.sin(t*1.2+f.x)*3;}});const g=gvGlow(ringT(112,3),VG.pink,f.x,3,z,null,live);g.visibility=.7;
    for(let i=0;i<5;i++){const s=gvGlow(MB().CreateSphere('zz',{diameter:5,segments:5},GL.scene),VG.cream,f.x,30,z,null,live,t=>{const q=(t*.28+i/5)%1;s.position.set(f.x+Math.sin(i*2.4+t*.7)*30,30+q*60,z+Math.cos(i*1.9)*16);s.visibility=(1-q)*.9;});}},
  vlamp(f,geo,z){geo.add(protoOf('vglamp',()=>[shp(cyl(6,18,24,8),VG.st,0,3,0),shp(cyl(56,3.4,5,7),VG.dk,0,32,0),shp(cyl(4,16,12,8),VG.gold2,0,61,0),shp(cyl(4,6,18,8),VG.gold2,0,82,0),shp(sph(1,7),VG.gold,0,87,0,{s:[6,8,6]}),...[0,1,2,3].map(i=>shp(cyl(18,1.4,1.4,4),VG.gold2,Math.cos(i*Math.PI/2+.8)*6.6,71,Math.sin(i*Math.PI/2+.8)*6.6))],true),f.x,0,z,0,1);
    const g=gvGlow(MB().CreateSphere('vl',{diameter:11,segments:8},GL.scene),scene.area.aisha?VG.pink:VG.gold,f.x,71,z,null,null,t=>{g.scaling.setAll(1+.08*Math.sin(t*5+f.x));if(scene.id==='m_drm3')g.material=gmat(F15('d3')||lidPhase(time)===0?'#9ae0b0':lidPhase(time)<.9?VG.gold:'#ff5a4a');});},
  vigil(f,geo,z){geo.add(protoOf('vgtower',()=>{const o=[shp(cyl(12,196,214,20),VG.dk,0,6,0),shp(cyl(10,176,186,20),VG.st,0,17,0)];
      for(let i=0;i<6;i++){const r=132-i*13;o.push(shp(cyl(42,r-9,r,16),i%2?VG.st2:VG.st,0,42+i*42,0));o.push(shp(cyl(5,r+5,r+5,16),VG.gold2,0,62+i*42,0));if(i)for(let j=0;j<5;j++){const a=j/5*TAU+i*.5-Math.PI/2;o.push(shp(sph(1,8),VG.cream,Math.cos(a)*(r/2-3),42+i*42,Math.sin(a)*(r/2-3),{s:[14,9,14]}));o.push(shp(sph(1,7),VG.iris,Math.cos(a)*(r/2+2),42+i*42,Math.sin(a)*(r/2+2),{s:[7,7,7]}));o.push(shp(sph(1,5),VG.dk,Math.cos(a)*(r/2+4.4),42+i*42,Math.sin(a)*(r/2+4.4),{s:[3.4,4.4,3.4]}));}}
      o.push(shp(cyl(14,112,76,16),VG.gold2,0,294,0),shp(cyl(8,120,120,16),VG.dk,0,304,0));for(let i=0;i<8;i++){const a=i/8*TAU;o.push(shp(cyl(56,5,5,6),VG.gold2,Math.cos(a)*48,334,Math.sin(a)*48));}
      o.push(shp(cyl(12,92,120,16),VG.gold2,0,366,0),shp(cyl(58,0,104,16),VG.lid,0,400,0),shp(sph(1,9),VG.gold,0,434,0,{s:[18,18,18]}));
      for(const s of [-1,1])o.push(shp(cyl(74,0,11,7),VG.gold,s*56,402,0,{r:[0,0,s*-.34]}));
      o.push(shp(boxm(64,92,20),VG.gold2,0,58,-62),shp(boxm(50,80,20),VG.dk,0,54,-66),shp(cyl(20,64,64,16),VG.gold2,0,104,-62,{r:[Math.PI/2,0,0]}),shp(cyl(21,50,50,16),VG.dk,0,104,-64,{r:[Math.PI/2,0,0]}));return o;}),f.x,0,z,0,1);
    const eye=gvMesh(f,[shp(sph(1,18),VG.cream,0,0,0,{s:[68,60,68]}),shp(sph(1,14),VG.iris,0,0,-22,{s:[36,36,28]}),shp(sph(1,10),VG.dk,0,0,-31,{s:[16,20,14]})]);W3.dyn.push({m:eye,anim:t=>{const shut=lamps15()>2;eye.position.set(f.x,336,z);eye.rotation.y=shut?0:Math.sin(t*.7)*1.3;eye.rotation.x=shut?0:-.3;eye.scaling.y=P.flags.c15boss?.16:1;}});
    const door=gvGlow(MB().CreatePlane('vd',{width:44,height:74},GL.scene),VG.gold,f.x,54,z-77,null,()=>F15('warden'),t=>{door.visibility=.4+.14*Math.sin(t*2);});
    for(let k=0;k<3;k++){const vis=()=>beamOn(k),disc=gvGlow(MB().CreateDisc('bd',{radius:BEAM_R,tessellation:40},GL.scene),'#ffe9a8',0,2.4,0,null,vis,null),rim=gvGlow(ringT(BEAM_R*2,4,44),'#ffc04a',0,3,0,null,vis,null),cone=gvGlow(MB().CreateCylinder('bc',{height:1,diameterTop:26,diameterBottom:BEAM_R*1.9,tessellation:24,cap:BABYLON.Mesh.NO_CAP},GL.scene),'#ffe9a8',0,0,0,null,vis,null);
      disc.rotation.x=Math.PI/2;disc.scaling.y=1/1.2;rim.scaling.z=1/1.2;disc.visibility=.24;rim.visibility=.75;cone.visibility=.085;cone.rotationQuaternion=new BABYLON.Quaternion();const up=V3(0,1,0),top=V3(f.x,338,z);
      W3.dyn.push({m:cone,vis,anim:()=>{const b=beamAt(k,time),e=V3(b.x,2,-b.y),d=top.subtract(e),L=d.length();disc.position.set(b.x,2.4,-b.y);rim.position.set(b.x,3,-b.y);cone.position.copyFrom(e.add(d.scale(.5)));cone.scaling.y=L;BABYLON.Quaternion.FromUnitVectorsToRef(up,d.scale(1/L),cone.rotationQuaternion);}});}},
  bell15(f,geo,z){geo.add(protoOf('vgbell',()=>[shp(cyl(5,34,40,12),VG.cloud2,0,2.5,0),...[-1,1].map(s=>shp(cyl(74,3.4,4.4,6),VG.wood,s*19,38,0,{r:[0,0,s*.06]})),shp(boxm(46,5,6),VG.wood,0,74,0)],true),f.x,0,z,0,1);
    const c=BELL_C[f.v],m=gvMesh(f,[shp(cyl(22,13,28,14),c,0,-17,0),shp(sph(1,12),c,0,-7,0,{s:[14,12,14]}),shp(ringT(28,3.4),VG.gold,0,-28,0),shp(sph(1,7),VG.gold,0,-31,0,{s:[7,7,7]})]);W3.dyn.push({m,anim:t=>{m.position.set(f.x,72,z);const q=CHM.lit===f.v?Math.max(0,1-(time-CHM.lt)/1.1):0;m.rotation.z=Math.sin((time-CHM.lt)*15)*.55*q;m.scaling.setAll(1+.22*q);}});
    const g=gvGlow(ringT(70,4),c,f.x,3,z,null,()=>bellLit(f.v),()=>{const q=Math.min(1,(time-CHM.lt)/.5);g.scaling.setAll(.6+q);g.visibility=1-q*.8;}),h=gvGlow(MB().CreateSphere('bh',{diameter:54,segments:10},GL.scene),c,f.x,52,z,null,()=>bellLit(f.v));h.visibility=.34;},
  mbox(f,geo,z){gvMesh(f,[shp(boxm(50,24,34),'#8a4a7a',0,13,0),shp(boxm(54,5,38),VG.gold,0,26,0),shp(boxm(54,4,38),VG.gold,0,3,0),shp(boxm(50,30,4),'#8a4a7a',0,42,17,{r:[-.3,0,0]}),shp(boxm(42,22,2),VG.pink,0,42,14,{r:[-.3,0,0]}),shp(cyl(3,10,10,10),VG.gold,28,14,0,{r:[0,0,Math.PI/2]}),shp(boxm(3,14,3),VG.gold,32,18,0)]);
    const m=gvMesh(f,[shp(cyl(3,20,20,14),VG.cream,0,0,0),shp(cyl(15,3,13,8),VG.pink,0,9,0),shp(sph(1,8),'#e0b090',0,20,0,{s:[7.6,8,7.6]}),shp(sph(1,8),'#2a1a18',0,22.4,1.4,{s:[8.6,7,8]})]);W3.dyn.push({m,anim:t=>{m.position.y=29;m.rotation.y=CHM.show>=0?t*4:t*.5;}});const g=gvGlow(ringT(92,3),VG.gold,f.x,2.6,z,null,()=>!F15('d1')&&!CHM.seq.length);g.visibility=.7;},
  star15(f,geo,z){const vis=()=>!SKY.got[f.v]&&!F15('d2'),it=[];for(let i=0;i<5;i++){const a=i/5*TAU+Math.PI/2;it.push(shp(cyl(17,0,11,4),VG.gold,Math.cos(a)*11,Math.sin(a)*11,0,{r:[0,0,a-Math.PI/2],s:[1,1,.55]}));}it.push(shp(sph(1,9),'#ffe9a8',0,0,0,{s:[17,17,9]}));
    const m=gvMesh(f,it,vis);W3.dyn.push({m,vis,anim:t=>{m.position.y=26+Math.sin(t*2+f.x)*4;m.rotation.y=t*1.6;}});const g=gvGlow(ringT(52,3),VG.gold,f.x,2.6,z,null,vis);g.visibility=.8;},
  eye15(f,geo,z){const vis=()=>!F15('d2'),m=gvMesh(f,[shp(sph(1,16),VG.cream,0,0,0,{s:[46,40,46]}),shp(sph(1,12),'#8a5ae0',0,0,-15,{s:[25,25,19]}),shp(sph(1,9),VG.dk,0,0,-21,{s:[11,14,10]}),shp(sph(1,6),'#ffffff',5,6,-25,{s:[6,6,4]}),...[-1,1].map(s=>shp(sph(1,9),VG.cloud,s*30,-2,6,{s:[32,15,10],r:[0,0,s*.35]}))],vis),g=gvGlow(MB().CreateDisc('ed',{radius:48,tessellation:32},GL.scene),'#a06ae8',0,2.4,0,null,vis,null);g.rotation.x=Math.PI/2;g.scaling.y=.87;g.visibility=.34;
    W3.dyn.push({m,vis,anim:t=>{const a=eye15(f.v,time),b=eye15(f.v,time+.1);m.position.set(a.x,44+Math.sin(t*2.2+f.v)*4,-a.y);m.rotation.y=clamp((a.x-b.x)*.09,-.8,.8);g.position.set(a.x,2.4,-a.y);}});},
  biglid(f,geo,z){gvMesh(f,[...cloudItems(330,70,80),shp(sph(1,22),VG.cream,0,104,20,{s:[210,128,90]}),shp(sph(1,18),VG.iris,0,98,-12,{s:[88,88,40]}),shp(sph(1,14),VG.dk,0,98,-28,{s:[40,50,18]}),shp(sph(1,8),'#ffffff',16,116,-34,{s:[18,18,8]}),...[-1,0,1].flatMap(s=>cloudItems(120,44,50,VG.cloud,VG.pink).map(i=>{i.m.position.x+=s*120;i.m.position.z-=34;return i;}))]);
    const m=gvMesh(f,[shp(sph(1,22),VG.lid,0,0,0,{s:[222,138,104]}),...Array.from({length:9},(_,i)=>{const a=(i-4)*.3;return shp(cyl(34,0,6,5),VG.dk,Math.sin(a)*96,-52+Math.abs(i-4)*5,-34,{r:[-.9,0,a]});}),shp(ringT(190,4),VG.lid2,0,-20,-20,{r:[.2,0,0],s:[1,1,.44]})]);
    W3.dyn.push({m,anim:t=>{const q=F15('d3')?0:lidPhase(time),s=1-.74*q;m.scaling.y=s;m.position.set(f.x,104+69*(1-s)+(q>0&&q<.36?Math.sin(t*50)*1.6:0),z+20);}});
    const g=gvGlow(MB().CreateGround('lg',{width:150,height:620},GL.scene),'#ff7a5a',f.x,2,-565,null,()=>!F15('d3')&&lidPhase(time)>.9);g.visibility=.22;}
});
const v2=(g,c,x,y,a,b)=>{g.fillStyle=c;ell(g,x,y,a,b||a);g.fill();};
Object.assign(MARSH2D,{
  hush(g,x,y){v2(g,VG.st,x,y-22,46,40);v2(g,VG.dk,x,y-12,32,24);},
  cbed(g,x,y,f){v2(g,VG.cloud2,x,y-10,54,18);v2(g,VG.cloud,x-6,y-16,44,16);v2(g,f.v&&F15('d'+f.v)?VG.cloud2:VG.pink,x+12,y-20,24,9);},
  vlamp(g,x,y){g.fillStyle=VG.dk;g.fillRect(x-2,y-60,4,60);v2(g,VG.gold,x,y-66,7);},
  vigil(g,x,y){g.fillStyle=VG.st;g.beginPath();g.moveTo(x-72,y);g.lineTo(x-42,y-210);g.lineTo(x+42,y-210);g.lineTo(x+72,y);g.fill();v2(g,VG.cream,x,y-236,38,P.flags.c15boss?5:30);if(!P.flags.c15boss)v2(g,VG.iris,x,y-234,16);g.fillStyle=F15('warden')?VG.gold:VG.dk;g.fillRect(x-22,y-70,44,70);
    for(let k=0;k<3;k++)if(beamOn(k)){const b=beamAt(k,time);g.save();g.globalAlpha=.28;v2(g,'#ffe9a8',b.x,b.y,BEAM_R,BEAM_R/1.2);g.restore();}},
  bell15(g,x,y,f){const c=BELL_C[f.v];if(bellLit(f.v)){g.save();g.globalAlpha=.4;v2(g,c,x,y-34,40);g.restore();}g.fillStyle=VG.wood;g.fillRect(x-20,y-66,4,66);g.fillRect(x+16,y-66,4,66);g.fillRect(x-22,y-68,44,5);v2(g,c,x,y-48,13,15);},
  mbox(g,x,y){g.fillStyle='#8a4a7a';g.fillRect(x-25,y-26,50,26);g.fillStyle=VG.gold;g.fillRect(x-27,y-29,54,5);v2(g,VG.pink,x,y-38,7,9);},
  star15(g,x,y,f){if(!SKY.got[f.v]&&!F15('d2')){v2(g,'rgba(255,210,122,.35)',x,y-16,24);v2(g,VG.gold,x,y-18,11);}},
  eye15(g,x,y,f){if(F15('d2'))return;const e=eye15(f.v,time);v2(g,'rgba(160,106,232,.34)',e.x,e.y,48,42);v2(g,VG.cream,e.x,e.y-34,22,19);v2(g,'#8a5ae0',e.x,e.y-33,11);v2(g,VG.dk,e.x,e.y-33,5);},
  biglid(g,x,y){const q=F15('d3')?0:lidPhase(time);v2(g,VG.cream,x,y-30,100,56);v2(g,VG.iris,x,y-30,40);v2(g,VG.dk,x,y-30,18);g.save();g.beginPath();g.rect(x-110,y-92,220,124*(1-.8*q));g.clip();v2(g,VG.lid,x,y-30,104,60);g.restore();}
});
MON3D.watcher=MON3D.vowl=MON3D.vmoth=MON3D.spirit;
Object.assign(MON_GLB_KIND,{watcher:'mon_watcher',vowl:'mon_owl',vmoth:'mon_moth'});Object.assign(MON_ART,{mon_watcher:'ghwatcher',mon_owl:'ghowl',mon_moth:'ghnoddy'});
BOSS_FX.watcher={glow:()=>'#ffd27a',hot:()=>['#fff4c0','#ff9a4a'],at:[96,196,.2]};
for(const [k,h] of [['watcher',150],['vowl',74],['vmoth',66]])MONSTER_ART[k]=(g,t,p,o,e)=>{const type=Object.keys(ENEMIES).find(q=>ENEMIES[q]===e.d);if(type)monArt2D(g,type,0,0,h*(o.scale||1),false);};
