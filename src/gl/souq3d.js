// أشياء سوق الأحلام وغرفة اللعب بالمجسّمات: الدكاكين والفوانيس والفقاعات والقارب والمزاد، والألعاب العملاقة، ومرفأ القوافل
'use strict';

const SQ={wood:'#8a5a34',wood2:'#b8804a',dk:'#4a2c22',gold:'#ffcf5a',pink:'#ff9ad0',blue:'#7ad0ff',yel:'#ffe08a',vio:'#b8a0ff',cream:'#fff0d0',red:'#e0584a',teal:'#3aa0a0',navy:'#2a3a7a',green:'#5ab07a'};
const SQ_GLOW=[SQ.pink,SQ.yel,SQ.blue,SQ.vio],SQ_CLOTH=[[SQ.red,SQ.cream],[SQ.teal,SQ.cream],[SQ.vio,SQ.navy],[SQ.gold,SQ.red],[SQ.pink,SQ.cream]];
const sqJar=(x,y,z,c,k=1)=>[shp(sph(1,9),c,x,y+6*k,z,{s:[11*k,12*k,11*k]}),shp(cyl(4*k,6*k,5*k,8),SQ.wood2,x,y+13*k,z)];
const moveItems=(a,dx,dz,dy=0)=>a.map(i=>{i.m.position.x+=dx;i.m.position.z+=dz;i.m.position.y+=dy;return i;});
// a hull bent from one skin, planks painted as bands, with a slanting sail of stripes
const skin=(path)=>MB().CreateRibbon('rb',{pathArray:path,sideOrientation:BABYLON.Mesh.DOUBLESIDE},GL.scene);
function boatItems(){
  const st=u=>{const w=26*Math.pow(Math.max(0,1-u*u),.55)+.6,top=30+20*u*u*(u>0?1.35:.85),bot=4+22*Math.pow(Math.abs(u),3.2);return {x:u*(u>0?88:74),w,top,bot};},U=Array.from({length:15},(_,i)=>i/14*2-1),o=[];
  for(let j=0;j<8;j++){const row=q=>U.map(u=>{const s=st(u),a=q/8*Math.PI;return V3(s.x,s.top-(s.top-s.bot)*Math.pow(Math.sin(a),.75),-Math.cos(a)*s.w);});o.push(shp(skin([row(j),row(j+1)]),j%2?SQ.wood2:SQ.wood,0,0,0));}
  for(const s of [-1,1])o.push(shp(skin([U.map(u=>{const q=st(u);return V3(q.x,q.top+3,s*(q.w+1.6));}),U.map(u=>{const q=st(u);return V3(q.x,q.top-3,s*(q.w+1.6));})]),SQ.gold,0,0,0));
  o.push(shp(skin([U.slice(1,-1).map(u=>V3(st(u).x,20+8*u*u,-st(u).w*.86)),U.slice(1,-1).map(u=>V3(st(u).x,20+8*u*u,st(u).w*.86))]),SQ.dk,0,0,0),shp(cyl(92,3,5,8),SQ.dk,-4,66,0),shp(cyl(128,1.8,3,6),SQ.wood,4,84,0,{r:[0,0,-.95]}),shp(cyl(34,2,4,7),SQ.dk,92,64,0,{r:[0,0,-.35]}));
  const A=[-46,121],B=[56,47],C=[-52,44];for(let i=0;i<7;i++){const at=(k,h)=>{const x0=A[0]+(B[0]-A[0])*k,y0=A[1]+(B[1]-A[1])*k,x1=C[0]+(B[0]-C[0])*k,y1=C[1]+(B[1]-C[1])*k;return V3(x0+(x1-x0)*h,y0+(y1-y0)*h,-14*Math.sin(h*Math.PI)*(1-k)-2);},H=[0,.25,.5,.75,1];o.push(shp(skin([H.map(h=>at(i/7,h)),H.map(h=>at((i+1)/7,h))]),i%2?SQ.cream:SQ.pink,0,0,0));}
  return o;}
BLD3.port=(f,at)=>{
  gvMesh(f,[shp(boxm(150,6,88),SQ.dk,0,3,0),...Array.from({length:10},(_,i)=>shp(boxm(13,3,90),i%2?SQ.wood:SQ.wood2,-65+i*14.5,7,0)),...[-1,1].flatMap(s=>[-1,1].map(q=>shp(cyl(26,7,8,8),SQ.dk,s*72,12,q*42)))]);
  gvMesh(f,[shp(boxm(74,40,40),SQ.wood2,0,28,22),shp(boxm(22,28,3),SQ.dk,-14,22,1),shp(boxm(18,12,3),SQ.yel,18,32,1),...moveItems(clothItems(88,58,52,SQ_CLOTH[4],7,4),0,20)],at(1));
  gvMesh(f,[[-52,-20,14],[-38,-24,12],[-46,-21,11,14]].flatMap(([x,z,w,y=0])=>[shp(boxm(w,w,w),SQ.wood2,x,8+y+w/2,z,{r:[0,x,0]}),shp(boxm(w+.6,2,w+.6),SQ.dk,x,8+y+w/2,z,{r:[0,x,0]})]),at(2));
  gvMesh(f,[shp(cyl(104,3,5,8),SQ.dk,58,56,18),shp(cyl(52,2,2.6,6),SQ.wood,42,102,18,{r:[0,0,1.35]}),shp(boxm(30,22,1.6),SQ.pink,42,86,18),shp(sph(1,8),SQ.gold,58,110,18,{s:[8,8,8]})],at(3));
  gvMesh(f,[...sqJar(30,8,-26,SQ.blue),...sqJar(44,8,-22,SQ.pink),...sqJar(37,8,-34,SQ.yel,.8),shp(cyl(7,18,16,12),SQ.red,0,12,-28)],at(4));
  gvMesh(f,moveItems(boatItems().map(i=>{i.m.scaling.scaleInPlace(.5);i.m.position.scaleInPlace(.5);return i;}),-6,-66,4),at(5));
  for(const [x,l] of [[-72,1],[72,3]])gvGlow(MB().CreateSphere('pl',{diameter:10,segments:8},GL.scene),SQ.yel,f.x+x,30,-f.y-42,null,at(l));
};
const sway=(m,y,h=4,sp=1.1,ph=0)=>W3.dyn.push({m,anim:t=>{m.position.y=y+Math.sin(t*sp+ph)*h;m.rotation.z=Math.sin(t*sp*.7+ph)*.03;}});
Object.assign(MARSH3D,{
  dstall(f,geo,z){const c=SQ_CLOTH[f.v%5];geo.add(protoOf('sqst'+f.v%5,()=>[shp(boxm(92,24,26),SQ.wood,0,12,-20),shp(boxm(98,4,32),SQ.wood2,0,26,-20),shp(boxm(92,44,5),SQ.dk,0,34,30),shp(boxm(84,3,12),SQ.wood2,0,42,22),...moveItems(clothItems(108,62,74,c,8,6),0,4),
      ...[-36,-22,-8,8,22,36].flatMap((x,i)=>sqJar(x,28,-22+(i%2)*7,SQ_GLOW[(i+f.v)%4],.72)),...[-30,-12,8,28].flatMap((x,i)=>sqJar(x,43,22,SQ_GLOW[(i*3+f.v)%4],.62)),shp(boxm(18,14,16),SQ.wood2,-58,7,-22,{r:[0,.4,0]}),...sqJar(-58,14,-22,SQ_GLOW[f.v%4],.9)],true),f.x,0,z,0,1);
    for(const x of [-46,46]){const g=gvGlow(MB().CreateSphere('sl',{diameter:9,segments:8},GL.scene),SQ_GLOW[(f.v+(x>0?1:0))%4],f.x+x,58,z-32);sway(g,58,1.6,1.6,x);}},
  lantpole(f,geo,z){geo.add(protoOf('sqlp',()=>[shp(cyl(6,14,18,8),SQ.dk,0,3,0),shp(cyl(84,3,4.4,7),SQ.wood,0,42,0),shp(cyl(26,2,2,6),SQ.wood,9,82,0,{r:[0,0,1.2]}),shp(cyl(5,2,13,8),SQ.gold,20,78,0),shp(cyl(4,12,7,8),SQ.gold,20,60,0)],true),f.x,0,z,0,1);
    const g=gvGlow(MB().CreateSphere('lg',{diameter:14,segments:10},GL.scene),SQ_GLOW[f.v%4],f.x+20,69,z);W3.dyn.push({m:g,anim:t=>g.scaling.setAll(1+.06*Math.sin(t*2.3+f.x))});},
  dbubble(f,geo,z){const s=26*f.s,y=70+f.v*12,c=SQ_GLOW[f.v%4],g=gvGlow(MB().CreateSphere('db',{diameter:s,segments:14},GL.scene),c,f.x,y,z);g.visibility=.3;sway(g,y,9,.7,f.x);const k=gvGlow(MB().CreateSphere('dk',{diameter:s*.36,segments:8},GL.scene),'#fff4ff',f.x,y,z);sway(k,y,9,.7,f.x);
    const h=gvGlow(MB().CreateSphere('dh',{diameter:s*.16,segments:6},GL.scene),'#ffffff',f.x-s*.24,y+s*.24,z-s*.3);sway(h,y+s*.24,9,.7,f.x);},
  dreamboat(f,geo,z){const vis=()=>!f.on||f.on(),m=gvMesh(f,boatItems(),vis);sway(m,5,3,.9);const g=gvGlow(MB().CreateSphere('bl',{diameter:15,segments:10},GL.scene),SQ.pink,f.x+100,82,z,null,vis);sway(g,82,3.4,.9,.3);},
  wreck(f,geo,z){const m=gvMesh(f,boatItems());m.rotation.x=.34;m.scaling.setAll(f.s);W3.dyn.push({m,anim:t=>{m.position.y=-6+Math.sin(t*.6+f.x)*2;m.rotation.z=.2+Math.sin(t*.4)*.02;}});},
  aucstage(f,geo,z){geo.add(protoOf('sqauc',()=>[shp(cyl(10,186,196,26),SQ.dk,0,5,0,{s:[1,1,.62]}),shp(cyl(5,176,180,26),SQ.wood2,0,12,0,{s:[1,1,.62]}),shp(cyl(3,120,122,26),SQ.red,0,15,0,{s:[1,1,.56]}),shp(cyl(30,15,20,8),SQ.gold,0,31,-8),shp(cyl(4,24,24,12),SQ.dk,0,47,-8),...moveItems(clothItems(190,50,118,SQ_CLOTH[2],10,10),0,40),
      ...[-1,1].flatMap(s=>[shp(cyl(118,4,6,8),SQ.gold,s*92,59,18),shp(boxm(20,96,4),s>0?SQ.pink:SQ.vio,s*78,62,44,{r:[0,0,s*.06]})]),shp(boxm(170,96,3),SQ.navy,0,62,54),...Array.from({length:9},(_,i)=>shp(sph(1,6),SQ.yel,-70+i*17.5,54+(i*37%50),51,{s:[4,4,2]}))],true),f.x,0,z,0,1);
    const g=gvGlow(MB().CreateSphere('aj',{diameter:21,segments:12},GL.scene),SQ.pink,f.x,60,z-8,null,()=>!P.flags.m13_song);sway(g,60,1.4,1.4);},
  toybox(f,geo,z){const c=[SQ.red,SQ.teal,SQ.gold,SQ.vio][f.v%4];geo.add(protoOf('tybx'+f.v%4,()=>[shp(boxm(50,26,34),c,0,13,0),shp(boxm(54,4,38),SQ.cream,0,2.4,0),...[-1,1].map(s=>shp(boxm(5,27,35.4),SQ.cream,s*17,13.4,0)),shp(boxm(9,9,3),SQ.gold,0,21,-18)],true),f.x,0,z,0,1);
    const lid=gvMesh(f,[shp(boxm(52,7,36),c,0,3.5,-18),shp(boxm(53,3,37),SQ.cream,0,.6,-18)]);lid.position.set(f.x,26,z+18);let a=0;W3.dyn.push({m:lid,anim:()=>{const w=toyShown(f.v)?1.75:0;a+=(w-a)*.2;lid.rotation.x=a;}});
    const kinds={};for(const k of TOYS){const col=TOY_COL[k],m=k==='gem'?MB().CreatePolyhedron('ty',{type:1,size:9},GL.scene):k==='flame'?MB().CreateCylinder('ty',{height:26,diameterTop:0,diameterBottom:17,tessellation:10},GL.scene):k==='leaf'?MB().CreateTorus('ty',{diameter:20,thickness:7,tessellation:20},GL.scene):MB().CreateSphere('ty',{diameter:20,segments:10},GL.scene);kinds[k]=gvGlow(m,col,f.x,52,z,null,()=>toyShown(f.v)&&toyOf(f.v)===k,t=>{m.rotation.y=t*1.6;m.position.y=54+Math.sin(t*2+f.v)*3;if(k==='leaf')m.rotation.x=Math.PI/2+.3*Math.sin(t);});}},
  wardrobe(f,geo,z){geo.add(protoOf('tywr',()=>[shp(boxm(212,14,84),SQ.dk,0,7,20),shp(boxm(200,232,70),SQ.wood,0,130,24),shp(boxm(220,16,90),SQ.dk,0,252,22),shp(boxm(150,22,40),SQ.wood2,0,268,24),shp(cyl(12,34,34,18),SQ.gold,0,272,2,{r:[Math.PI/2,0,0]}),...[-1,1].flatMap(s=>[shp(boxm(90,206,6),SQ.wood2,s*47,128,-13),shp(boxm(70,86,4),SQ.wood,s*47,176,-17),shp(boxm(70,86,4),SQ.wood,s*47,80,-17),shp(sph(1,10),SQ.gold,s*8,126,-20,{s:[11,11,11]}),shp(cyl(8,14,10,8),SQ.gold,s*47,176,-20,{r:[Math.PI/2,0,0]})])],true),f.x,0,z,0,1);
    const g=gvGlow(MB().CreatePlane('wg',{width:9,height:204},GL.scene),SQ.yel,f.x,128,z-18,null,()=>!!P.flags.m13_mem3,t=>{g.visibility=.7+.2*Math.sin(t*2);});},
  blocks(f,geo,z){geo.add(protoOf('tybl'+f.v,()=>[[-24,0,0,SQ.red,.1],[24,0,4,SQ.teal,-.2],[0,46,2,SQ.gold,.3]].flatMap(([x,y,w,c,r],i)=>[shp(boxm(44,44,44),c,x,22+y,w,{r:[0,r,0]}),shp(boxm(33,33,45),SQ.cream,x,22+y,w,{r:[0,r,0]}),shp(i%2?sph(1,10):boxm(1,1,1),c,x-Math.sin(r)*22,22+y,w-Math.cos(r)*22.6,{s:[17,17,3],r:[0,r,i%2?0:.78]})]),true),f.x,0,z,f.v*.5,1);},
  topspin(f,geo,z){const m=gvMesh(f,[shp(cyl(28,50,3,18),SQ.red,0,15,0),shp(cyl(9,42,50,18),SQ.gold,0,33,0),shp(cyl(11,12,42,18),SQ.teal,0,43,0),shp(cyl(26,5,6,8),SQ.cream,0,60,0),shp(sph(1,8),SQ.red,0,74,0,{s:[11,11,11]}),...Array.from({length:6},(_,i)=>shp(boxm(6,6,3),SQ.cream,Math.cos(i*TAU/6)*24,33,Math.sin(i*TAU/6)*24,{r:[0,-i*TAU/6+Math.PI/2,0]}))]);
    W3.dyn.push({m,anim:t=>{m.rotation.y=t*7;m.rotation.x=.13*Math.sin(t*1.7+f.v);m.rotation.z=.13*Math.cos(t*1.7+f.v);m.position.x=f.x+Math.cos(t*.8+f.v)*7;}});},
  toyball(f,geo,z){geo.add(protoOf('tyba'+f.v,()=>{const c=SQ_CLOTH[f.v];return [shp(sph(1,18),c[1],0,34,0,{s:[70,70,70]}),shp(cyl(16,71,71,24),c[0],0,34,0,{r:[.5,0,.4]}),shp(sph(1,12),c[0],-13,63,6,{s:[26,13,26]})];}),f.x,0,z,f.v,1);},
  ringtower(f,geo,z){geo.add(protoOf('tyri',()=>[shp(cyl(6,66,72,20),SQ.wood2,0,3,0),shp(cyl(92,8,9,10),SQ.cream,0,48,0),...[SQ.red,SQ.gold,SQ.green,SQ.blue,SQ.vio].map((c,i)=>shp(MB().CreateTorus('r',{diameter:44-i*6,thickness:15,tessellation:22},GL.scene),c,0,14+i*14,0)),shp(sph(1,10),SQ.red,0,96,0,{s:[18,18,18]})]),f.x,0,z,0,1);},
  crayon(f,geo,z){const c=[SQ.blue,SQ.pink,SQ.green][f.v];geo.add(protoOf('tycr'+f.v,()=>[shp(cyl(110,17,17,10),c,0,9,0,{r:[0,0,Math.PI/2]}),shp(cyl(22,3,15,10),c,-65,9,0,{r:[0,0,Math.PI/2]}),shp(cyl(80,18,18,10),SQ.cream,6,9,0,{r:[0,0,Math.PI/2]}),shp(cyl(52,18.6,18.6,10),c,6,9,0,{r:[0,0,Math.PI/2]})],true),f.x,0,z,.4+f.v*1.1,1);},
  drum(f,geo,z){geo.add(protoOf('tydr',()=>[shp(cyl(46,72,72,22),SQ.red,0,25,0),shp(cyl(7,77,77,22),SQ.gold,0,4,0),shp(cyl(7,77,77,22),SQ.gold,0,47,0),shp(cyl(2,68,68,22),SQ.cream,0,51,0),...Array.from({length:12},(_,i)=>shp(cyl(44,1.8,1.8,5),SQ.cream,Math.cos(i*TAU/12)*36.4,25,Math.sin(i*TAU/12)*36.4,{r:[0,0,i%2?.18:-.18]})),shp(cyl(64,5,5,8),SQ.wood2,8,56,-4,{r:[1.45,.6,0]}),shp(sph(1,8),SQ.cream,27,58,22,{s:[11,11,11]})]),f.x,0,z,0,1);}
});
const pencilProto=v=>protoOf('typen'+v%5,()=>{const c=[SQ.red,SQ.teal,SQ.gold,SQ.blue,SQ.pink][v%5],h=96+v%3*22;return [shp(cyl(h,19,19,8),c,0,h/2,0),shp(cyl(9,20,20,8),SQ.cream,0,h*.28,0),shp(cyl(22,6,19,8),'#f0cfa0',0,h+11,0),shp(cyl(9,0,6,8),c,0,h+26,0)];},true);
const sqc=(g,c,x,y,r)=>{g.fillStyle=c;circ(g,x,y,r);g.fill();},sqr=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
const boat2=(g,x,y)=>{g.fillStyle=SQ.wood;g.beginPath();g.moveTo(x-66,y-26);g.quadraticCurveTo(x,y+18,x+76,y-34);g.lineTo(x+58,y-10);g.quadraticCurveTo(x,y+26,x-54,y-8);g.fill();sqr(g,SQ.dk,x-8,y-84,4,80);g.fillStyle=SQ.pink;g.beginPath();g.moveTo(x-4,y-84);g.lineTo(x+44,y-34);g.lineTo(x-4,y-24);g.fill();sqc(g,SQ.yel,x+80,y-44,7);};
Object.assign(MARSH2D,{
  dstall(g,x,y,f){const c=SQ_CLOTH[f.v%5];sqr(g,SQ.wood,x-46,y-26,92,26);for(let i=0;i<8;i++)sqr(g,c[i%2],x-52+i*13,y-74,13,24);for(let i=0;i<6;i++)sqc(g,SQ_GLOW[(i+f.v)%4],x-36+i*14.5,y-32,5);},
  lantpole(g,x,y,f){sqr(g,SQ.wood,x-2,y-80,4,80);g.save();g.globalAlpha=.25;sqc(g,SQ_GLOW[f.v%4],x,y-80,22);g.restore();sqc(g,SQ_GLOW[f.v%4],x,y-80,8);},
  dbubble(g,x,y,f){g.save();g.globalAlpha=.35;sqc(g,SQ_GLOW[f.v%4],x,y-66,13*f.s);g.globalAlpha=1;sqc(g,'#fff4ff',x,y-66,4*f.s);g.restore();},
  dreamboat(g,x,y,f){if(!f.on||f.on())boat2(g,x,y);},wreck(g,x,y){boat2(g,x,y);},
  aucstage(g,x,y){g.fillStyle=SQ.wood2;ell(g,x,y,92,46);g.fill();sqr(g,SQ.navy,x-84,y-116,168,96);sqr(g,SQ.gold,x-8,y-40,16,34);if(!P.flags.m13_song)sqc(g,SQ.pink,x,y-52,11);},
  toybox(g,x,y,f){const c=[SQ.red,SQ.teal,SQ.gold,SQ.vio][f.v%4];sqr(g,c,x-25,y-28,50,28);sqr(g,SQ.cream,x-25,y-32,50,5);if(toyShown(f.v))sqc(g,TOY_COL[toyOf(f.v)],x,y-50,11);},
  wardrobe(g,x,y){sqr(g,SQ.wood,x-100,y-230,200,230);sqr(g,SQ.wood2,x-92,y-216,88,206);sqr(g,SQ.wood2,x+4,y-216,88,206);sqc(g,SQ.gold,x-8,y-110,5);sqc(g,SQ.gold,x+8,y-110,5);if(P.flags.m13_mem3)sqr(g,SQ.yel,x-3,y-216,6,206);},
  blocks(g,x,y){sqr(g,SQ.red,x-46,y-44,44,44);sqr(g,SQ.teal,x+2,y-44,44,44);sqr(g,SQ.gold,x-22,y-88,44,44);},topspin(g,x,y){g.fillStyle=SQ.red;g.beginPath();g.moveTo(x-25,y-34);g.lineTo(x+25,y-34);g.lineTo(x,y);g.fill();sqr(g,SQ.cream,x-3,y-60,6,28);},
  toyball(g,x,y,f){const c=SQ_CLOTH[f.v];sqc(g,c[1],x,y-32,34);sqr(g,c[0],x-33,y-40,66,16);},ringtower(g,x,y){[SQ.red,SQ.gold,SQ.green,SQ.blue,SQ.vio].forEach((c,i)=>{g.fillStyle=c;ell(g,x,y-10-i*14,32-i*4,9);g.fill();});},
  crayon(g,x,y,f){sqr(g,[SQ.blue,SQ.pink,SQ.green][f.v],x-55,y-14,110,16);},drum(g,x,y){sqr(g,SQ.red,x-36,y-46,72,46);g.fillStyle=SQ.cream;ell(g,x,y-46,36,12);g.fill();}
});
MON3D.hoarder=MON3D.spirit;MON3D.toyhorse=MON3D.lizard;MON3D.lantfish=MON3D.lizard;
Object.assign(MON_GLB_KIND,{hoarder:'mon_hoarder',toyhorse:'mon_toyhorse',lantfish:'mon_lantfish'});Object.assign(MON_ART,{mon_hoarder:'ghhoard',mon_toyhorse:'ghtoy',mon_lantfish:'ghlant'});
BOSS_FX.hoarder={glow:()=>'#ff9ad0',hot:()=>['#fff0c0','#ff9ad0'],at:[84,180,.24]};
for(const [k,h] of [['hoarder',134],['toyhorse',66],['lantfish',62]])MONSTER_ART[k]=(g,t,p,o,e)=>{const type=Object.keys(ENEMIES).find(q=>ENEMIES[q]===e.d);if(type)monArt2D(g,type,0,0,h,false);};
