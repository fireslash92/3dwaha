// أشياء قلب الغبش بالمجسّمات: النار البيضاء، والقناديل التسعة وبوابتها، وأبواب خاطر الأربعة، وباب الاسم، ومقعد صاحب الوجوه، ومجلس الحلفاء
'use strict';

const HC={st:'#cdb8dc',st2:'#f2e6f0',dk:'#6a5088',dk2:'#8f76a8',gold:'#ffcf5a',gold2:'#c8903a',rose:'#ff9ad0',warm:'#ffe6b0',wood:'#8a5a38',wood2:'#c8925a',ink:'#1c1030'};
const MASKC=['#e6c88a','#7ac8c0','#a890e8','#f0a860','#f08a7a','#8fb0ff','#9ae0b0','#f0c8d8'];
// a theatre mask hung on a wall: k above 0 laughs, below 0 weeps
const maskIt=(x,y,z,s,c,k)=>[shp(sph(1,10),c,x,y,z,{s:[16*s,20*s,7*s]}),...[-1,1].map(q=>shp(sph(1,6),HC.ink,x+q*3.4*s,y+2.4*s,z-3*s,{s:[4*s,3*s,2*s]})),shp(tor(7*s,1.3*s,12),HC.ink,x,y+(k>0?-3:-7)*s,z-2.6*s,{r:[Math.PI/2,0,0],s:[1,1,k>0?.55:.4]})];
FACE_AT.faceless=[15.5,10,1.22,0];
BLD3.majlis=(f,at)=>{
  gvMesh(f,[shp(cyl(4,118,126,20),HC.dk,0,2,0),shp(cyl(2,104,110,20),'#8a3a5a',0,5,0),shp(tor(96,3,28),HC.gold2,0,6,0)]);
  gvMesh(f,Array.from({length:7},(_,i)=>{const a=i/7*TAU+.2;return shp(sph(1,9),[HC.rose,HC.gold,'#8fe8d0','#9ab8ff','#ff8a5a','#b89aff','#fff'][i],Math.cos(a)*38,10,Math.sin(a)*30,{s:[22,10,18]});}).concat([shp(cyl(6,26,30,12),HC.wood,0,9,0),shp(cyl(12,5,7,8),HC.gold,0,18,0),shp(sph(1,8),HC.gold,0,26,0,{s:[10,8,10]})]),at(1));
  gvMesh(f,[0,1,2,3,4].flatMap(i=>{const a=(i+.5)/5*TAU,x=Math.cos(a)*56,z=Math.sin(a)*46;return [shp(cyl(74,4,5.4,7),HC.wood,x,37,z),shp(sph(1,7),HC.gold,x,76,z,{s:[8,8,8]})];}),at(2));
  gvMesh(f,[shp(cyl(58,6,126,10),'#c8405a',0,106,0),shp(cyl(6,128,132,10),HC.gold,0,75,0),shp(cyl(16,0,12,8),HC.gold,0,140,0)],at(3));
  gvMesh(f,Array.from({length:8},(_,i)=>{const a=i/8*TAU;return maskIt(Math.cos(a)*62,62,Math.sin(a)*52,.62,MASKC[i],1);}).flat(),at(4));
  const g=gvGlow(MB().CreatePolyhedron('mj',{type:1,size:8},GL.scene),HC.warm,f.x,160,-f.y,null,at(5),t=>{g.rotation.y=t;g.position.y=160+Math.sin(t*1.6)*3;});
};
Object.assign(MARSH3D,{
  heartgate(f,geo,z){const on=f.on;
    gvMesh(f,[...[-1,1].flatMap(s=>[shp(cyl(96,7,11,8),HC.st2,s*38,46,0,{r:[0,0,s*.12]}),shp(cyl(44,0,7,7),HC.st2,s*20,100,0,{r:[0,0,s*1.05]}),shp(ico(11,1),HC.st,s*46,5,0)]),shp(cyl(3,92,98,18),HC.st,0,1.5,0)],on);
    const a=gvGlow(MB().CreateDisc('hg',{radius:.5,tessellation:34},GL.scene),'#fff6ea',f.x,52,z+1,null,on,t=>{a.scaling.set(56+Math.sin(t*2)*3,94+Math.sin(t*1.4)*4,1);a.visibility=.92;}),b=gvGlow(MB().CreateDisc('hh',{radius:.5,tessellation:34},GL.scene),HC.rose,f.x,52,z+2,V3(72,108,1),on,t=>{b.visibility=.3+.1*Math.sin(t*2);});
    gvFlame(f.x-34,8,z-6,1.5,on);gvFlame(f.x+34,8,z-6,1.5,on);const d=gvGlow(MB().CreateDisc('hd',{radius:60,tessellation:30},GL.scene),HC.warm,f.x,2.2,z-12,null,on);d.rotation.x=Math.PI/2;d.scaling.y=.65;d.visibility=.3;},
  lamp19(f,geo,z){const lit=()=>LP.n>f.v||F19('lamps'),c=LAMPC[f.v];
    gvMesh(f,[shp(cyl(8,42,50,9),HC.dk,0,4,0),shp(cyl(6,32,38,9),HC.st,0,10,0),shp(cyl(44,7,11,8),HC.st2,0,34,0),shp(cyl(5,30,16,9),HC.gold2,0,57,0),shp(cyl(4,28,30,9),HC.gold2,0,90,0),shp(cyl(14,2,26,9),HC.gold,0,99,0),shp(sph(1,7),HC.gold,0,108,0,{s:[7,7,7]}),...[0,1,2,3,4,5].map(i=>shp(cyl(30,1.8,1.8,5),HC.gold2,Math.cos(i*TAU/6)*13,74,Math.sin(i*TAU/6)*13)),shp(boxm(30,18,4),HC.dk2,0,26,-9,{r:[-.2,0,0]}),...[0,1,2].map(i=>shp(boxm(22-i*4,1.6,1.4),HC.warm,0,31-i*4.6,-11.6+i*.9))]);
    const a=gvGlow(MB().CreateSphere('l9',{diameter:19,segments:10},GL.scene),c,f.x,74,z,null,lit,t=>{a.scaling.setAll(1+.08*Math.sin(t*3+f.v));});gvMesh(f,[shp(sph(1,8),'#5a4a78',0,74,0,{s:[15,17,15]})],()=>!lit());
    const d=gvGlow(MB().CreateDisc('l8',{radius:78,tessellation:30},GL.scene),c,f.x,2.3,z,null,lit);d.rotation.x=Math.PI/2;d.visibility=.24;const h=gvGlow(tor(62,2.6,28),c,f.x,3.4,z,null,()=>!lit()&&F19('camp'),t=>{h.visibility=.3+.2*Math.sin(t*3+f.v);});},
  gate19(f,geo,z){const op=()=>F19('lamps');
    gvMesh(f,[shp(boxm(280,10,84),HC.dk,0,5,20),shp(boxm(236,8,30),HC.st,0,4,-34),shp(boxm(236,176,34),HC.st,0,90,22),...[-1,1].flatMap(s=>[shp(cyl(196,26,36,12),HC.st2,s*114,98,14),shp(cyl(8,42,34,12),HC.gold2,s*114,194,14),shp(cyl(34,0,40,10),HC.rose,s*114,214,14),shp(cyl(8,40,46,12),HC.gold2,s*114,10,14)]),shp(cyl(34,196,196,32),HC.st2,0,176,22,{r:[Math.PI/2,0,0]}),shp(cyl(36,158,158,32),HC.dk,0,176,21,{r:[Math.PI/2,0,0]}),shp(tor(164,9,38),HC.gold,0,176,3,{r:[Math.PI/2,0,0]}),shp(boxm(134,142,8),HC.gold2,0,74,2),
      ...Array.from({length:9},(_,i)=>{const a=Math.PI*(1-i/8);return shp(cyl(5,20,20,12),HC.ink,Math.cos(a)*64,176+Math.sin(a)*58,0,{r:[Math.PI/2,0,0]});}),shp(cyl(6,40,40,20),HC.ink,0,190,0,{r:[Math.PI/2,0,0]}),shp(tor(42,4,22),HC.gold,0,190,-2,{r:[Math.PI/2,0,0]})]);
    for(let i=0;i<9;i++){const a=Math.PI*(1-i/8),g=gvGlow(MB().CreateDisc('g9',{radius:8.5,tessellation:18},GL.scene),LAMPC[i],f.x+Math.cos(a)*64,176+Math.sin(a)*58,z-4,null,()=>LP.n>i||op(),t=>{g.visibility=.85+.15*Math.sin(t*3+i);});}
    gvMesh(f,[-1,1].flatMap(s=>[shp(boxm(59,128,7),HC.dk2,s*30.5,70,-4),...[0,1,2].map(i=>maskIt(s*30,34+i*36,-9,1.1,MASKC[(i*2+(s>0?1:0))%8],(i+(s>0?1:0))%2?1:-1)).flat()]),()=>!op());
    const l=gvGlow(MB().CreatePlane('gl',{width:120,height:130},GL.scene),HC.warm,f.x,71,z-1,null,op,t=>{l.visibility=.6+.14*Math.sin(t*2);});},
  // a little island that came loose: a lump of ground in the air with one small thing still standing on it
  isle19(f,geo,z){const c=['#8fd0a0','#ffd0a0','#c8b0f0','#a0d8e8','#ffb8d0'][f.v],top=[()=>[shp(boxm(16,13,13),'#f2e0c4',0,15,0),shp(cyl(10,0,24,4),'#d0693f',0,26,0,{r:[0,.78,0]}),shp(boxm(4,7,1),HC.wood,0,12,-7)],()=>[shp(cyl(28,3,4.4,6),HC.wood,0,20,0,{r:[0,0,.12]}),...[0,1,2,3,4].map(i=>shp(sph(1,6),'#5fae7a',-2+Math.cos(i*1.26)*9,34,Math.sin(i*1.26)*9,{s:[17,4,7],r:[0,-i*1.26,0]}))],()=>[shp(cyl(24,7,10,9),HC.st2,0,20,0),shp(cyl(12,0,14,9),'#8a5ab8',0,38,0)],()=>[shp(sph(1,9),HC.wood2,0,13,0,{s:[28,10,12]}),shp(cyl(22,1.4,1.4,5),HC.wood,0,24,0),shp(boxm(12,13,1),'#fff6e2',6,26,0)],()=>[shp(cyl(14,2,2.6,6),'#5fae7a',0,15,0),...[0,1,2,3,4,5].map(i=>shp(sph(1,7),'#ff8ab8',Math.cos(i*1.05)*6,24,Math.sin(i*1.05)*6,{s:[9,5,9]})),shp(sph(1,7),HC.gold,0,25,0,{s:[7,7,7]})]][f.v]();
    const m=gvMesh(f,[shp(cyl(8,50,40,9),c,0,4,0),shp(cyl(26,38,7,8),HC.dk2,0,-13,0),shp(ico(7,1),HC.dk,10,-18,6),...top]),d=gvMesh(f,[shp(cyl(1,52,52,18),'#8f7aae',0,1,0)]);W3.dyn.push({m,anim:t=>{m.position.y=74+Math.sin(t*.9+f.x)*7;m.rotation.y=Math.sin(t*.25+f.y)*.5;m.rotation.z=Math.sin(t*.7+f.x)*.04;}});},
  mem19(f,geo,z){const done=()=>F19('k'+f.v),c=['#4a7ad0','#c8405a','#8a86a8',HC.wood2][f.v],c2=['#6a9af0','#ff8a6a','#b8b4d0',HC.wood][f.v];
    // a door with its frame and nothing behind it
    gvMesh(f,[shp(boxm(104,6,40),HC.dk,0,3,4),...[-1,1].map(s=>shp(boxm(11,118,15),HC.st2,s*38,60,3)),shp(boxm(94,13,18),HC.st2,0,122,3),...(f.v===1?[-2,-1,0,1,2].map(i=>shp(sph(1,7),i%2?HC.gold:HC.rose,i*17,134-Math.abs(i)*2,0,{s:[11,11,9]})):f.v===0?[0,1,2,3].map(i=>shp(ico(9+i%2*3,1),'#6a8ab0',-58+i*9,6,-14+i*3)):f.v===2?[0,1,2,3,4].map(i=>shp(sph(1,8),'#a8a0c8',(i-2)*24,10+i%2*6,-10,{s:[34,18,22]})):[shp(boxm(2,40,2),'#a83a3a',45,26,-6),...[0,1,2].map(i=>shp(boxm(7,1.4,2),'#a83a3a',45,16+i*12,-7))])]);
    gvMesh(f,[shp(boxm(65,110,7),c,0,60,2),...[0,1].flatMap(i=>[-1,1].map(s=>shp(boxm(23,40,3),c2,s*15,34+i*48,-3))),shp(sph(1,8),HC.gold,22,58,-5,{s:[7,7,6]})],()=>!done());
    const m=gvMesh(f,[shp(boxm(65,110,7),c,32,60,0),shp(sph(1,8),HC.gold,54,58,-6,{s:[7,7,6]})],done);m.position.x=f.x-32.5;m.position.z=z+2;m.rotation.y=-1.15;
    const l=gvGlow(MB().CreatePlane('ml',{width:64,height:108},GL.scene),HC.warm,f.x,60,z+4,null,done,t=>{l.visibility=.75+.1*Math.sin(t*2+f.v);}),d=gvGlow(MB().CreateDisc('md',{radius:58,tessellation:28},GL.scene),HC.warm,f.x,2.2,z-34,null,done);d.rotation.x=Math.PI/2;d.scaling.y=.6;d.visibility=.28;
    const cv=document.createElement('canvas');cv.width=cv.height=96;const g=cv.getContext('2d');g.fillStyle='#3a2450';g.beginPath();g.arc(48,48,46,0,7);g.fill();g.strokeStyle='#ffcf5a';g.lineWidth=5;g.stroke();g.fillStyle='#ffe6b0';g.font='700 60px "Reem Kufi","SF Arabic","Geeza Pro",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(MEM19[f.v].c,48,46);
    const mt=canvasMat('mem'+f.v,cv);mt.emissiveColor=new BABYLON.Color3(.8,.8,.8);const q=texQuad('mq'+f.v,[f.x-17,168,z-2],[f.x+17,168,z-2],[f.x+17,134,z-2],[f.x-17,134,z-2],[0,0,1,1],mt);W3.own.push(q);W3.dyn.push({m:q,vis:done});
    const r=gvGlow(tor(112,4,34),HC.rose,f.x,3,z-20,null,()=>isMon()&&!done(),t=>{r.visibility=.45+.3*Math.sin(t*3+f.v);});},
  namedoor19(f,geo,z){const op=()=>F19('gate'),L=[...NAME19];
    gvMesh(f,[shp(boxm(176,150,18),HC.dk,0,75,14),shp(boxm(188,11,28),HC.gold2,0,154,14),shp(boxm(92,112,20),HC.ink,0,56,10),...[-1,1].map(s=>shp(cyl(142,17,22,10),HC.st,s*80,71,0)),...[-1,1].flatMap(s=>[0,1,2,3].map(i=>maskIt(s*60,26+i*32,-1,.95,MASKC[(i+(s>0?4:0))%8],(i+(s>0?1:0))%2?1:-1)).flat()),...[0,1,2,3].map(i=>shp(boxm(24,24,6),HC.gold2,(i-1.5)*27,134,0))]);
    gvMesh(f,[shp(boxm(82,104,6),HC.dk2,0,54,-3),...[0,1,2].flatMap(j=>[0,1,2].map(i=>maskIt((i-1)*25,24+j*30,-7,.82,MASKC[(i+j*3)%8],(i+j)%2?1:-1)).flat())],()=>!op());
    const cv=document.createElement('canvas');cv.width=256;cv.height=64;const g=cv.getContext('2d'),mt=canvasMat('name19',cv);mt.emissiveColor=new BABYLON.Color3(.85,.85,.85);let was='';const q=texQuad('nq',[f.x-54,146,z-4],[f.x+54,146,z-4],[f.x+54,122,z-4],[f.x-54,122,z-4],[0,0,1,1],mt);W3.own.push(q);
    W3.dyn.push({m:q,anim:()=>{const k=L.map((_,i)=>F19('name')?1:0).join('')+mems19();if(k===was)return;was=k;g.fillStyle='#2a1a3e';g.fillRect(0,0,256,64);L.forEach((c,i)=>{const x=224-i*64;g.strokeStyle='#ffcf5a';g.lineWidth=3;g.strokeRect(x-26,6,52,52);if(F19('name')){g.fillStyle='#ffe6b0';g.font='700 44px "Reem Kufi","SF Arabic","Geeza Pro",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(c,x,31);}});mt.diffuseTexture.update();}});
    const l=gvGlow(MB().CreatePlane('nl',{width:84,height:106},GL.scene),HC.warm,f.x,54,z-4,null,op,t=>{l.visibility=.6+.14*Math.sin(t*2);});},
  lordseat19(f,geo,z){gvMesh(f,[shp(cyl(7,168,182,24),HC.dk,0,3.5,0),shp(tor(158,5,34),HC.gold2,0,8,0),...Array.from({length:26},(_,i)=>{const a=i/26*TAU,r=70+i%3*9;return maskIt(Math.cos(a)*r,9+i%2*5,Math.sin(a)*r*.62+4,.9+i%3*.14,MASKC[i%8],i%2?1:-1);}).flat()],f.on);
    const d=gvGlow(MB().CreateDisc('ld',{radius:96,tessellation:34},GL.scene),HC.rose,f.x,2.4,z,null,f.on,t=>{d.visibility=.2+.06*Math.sin(t*2);});d.rotation.x=Math.PI/2;d.scaling.y=.66;
    for(let i=0;i<6;i++){const c=MASKC[i],m=gvMesh({x:0,y:0},maskIt(0,0,0,.9,c,i%2?1:-1),f.on);W3.dyn.push({m,vis:f.on,anim:t=>{const a=t*.5+i/6*TAU;m.position.set(f.x+Math.cos(a)*84,96+Math.sin(t*1.3+i)*9,z+Math.sin(a)*40);m.rotation.y=Math.sin(t+i)*.3;}});}}
});
const mask2=(g,x,y,s,c)=>{v2(g,c,x,y,8*s,10*s);v2(g,HC.ink,x-3*s,y-2*s,2*s,1.6*s);v2(g,HC.ink,x+3*s,y-2*s,2*s,1.6*s);box2(g,HC.ink,x-3*s,y+4*s,6*s,1.6*s);};
Object.assign(MARSH2D,{
  heartgate(g,x,y,f){if(!f.on())return;v2(g,HC.rose,x,y-52,37,55);v2(g,'#fff6ea',x,y-52,29,48);box2(g,HC.st2,x-44,y-96,7,96);box2(g,HC.st2,x+37,y-96,7,96);},
  lamp19(g,x,y,f){const on=LP.n>f.v||F19('lamps');v2(g,HC.dk,x,y,22,10);box2(g,HC.st2,x-4,y-56,8,56);if(on){g.save();g.globalAlpha=.35;v2(g,LAMPC[f.v],x,y-72,26,26);g.restore();}v2(g,on?LAMPC[f.v]:'#5a4a78',x,y-72,10,12);box2(g,HC.gold,x-13,y-90,26,5);},
  gate19(g,x,y){box2(g,HC.st,x-125,y-190,250,190);v2(g,HC.st2,x,y-190,98,72);box2(g,F19('lamps')?HC.warm:HC.dk2,x-62,y-136,124,136);for(let i=0;i<9;i++){const a=Math.PI*(1-i/8);v2(g,LP.n>i||F19('lamps')?LAMPC[i]:HC.ink,x+Math.cos(a)*64,y-176-Math.sin(a)*52,9,9);}},
  isle19(g,x,y,f){g.save();g.globalAlpha=.25;v2(g,'#3a2450',x,y,24,9);g.restore();v2(g,HC.dk2,x,y-62,15,16);v2(g,['#8fd0a0','#ffd0a0','#c8b0f0','#a0d8e8','#ffb8d0'][f.v],x,y-72,25,8);box2(g,'#f2e0c4',x-7,y-88,14,14);},
  mem19(g,x,y,f){const d=F19('k'+f.v);box2(g,HC.st2,x-42,y-124,84,124);box2(g,d?HC.warm:['#4a7ad0','#c8405a','#8a86a8',HC.wood2][f.v],x-32,y-112,64,112);if(d){g.fillStyle='#5a3a70';g.font='700 34px "Reem Kufi","SF Arabic","Geeza Pro",sans-serif';g.textAlign='center';g.fillText(MEM19[f.v].c,x,y-46);}else v2(g,HC.gold,x+22,y-54,4);},
  namedoor19(g,x,y){box2(g,HC.dk,x-88,y-152,176,152);box2(g,F19('gate')?HC.warm:HC.dk2,x-41,y-104,82,104);if(!F19('gate'))for(let i=0;i<9;i++)mask2(g,x+(i%3-1)*25,y-24-Math.floor(i/3)*30,.9,MASKC[i%8]);g.font='700 20px "Reem Kufi","SF Arabic","Geeza Pro",sans-serif';g.textAlign='center';[...NAME19].forEach((c,i)=>{const q=x+40-i*27;box2(g,HC.gold2,q-11,y-144,22,24);if(F19('name')){g.fillStyle='#2a1a3e';g.fillText(c,q,y-126);}});},
  lordseat19(g,x,y,f){if(!f.on())return;v2(g,HC.dk,x,y,86,44);for(let i=0;i<14;i++){const a=i/14*TAU;mask2(g,x+Math.cos(a)*74,y+Math.sin(a)*36,.8,MASKC[i%8]);}monArt2D(g,'ghlord',x,y,130,false);}
});
MON3D.husk=MON3D.maskling=MON3D.facelord=MON3D.khatir=MON3D.spirit;
Object.assign(MON_GLB_KIND,{husk:'mon_husk',maskling:'mon_maskling',facelord:'mon_facelord',khatir:'mon_khatir'});Object.assign(MON_ART,{mon_husk:'ghhusk',mon_maskling:'ghpile',mon_facelord:'ghlord',mon_khatir:'ghlord3'});
BOSS_FX.facelord={glow:()=>'#ff9ad0',hot:()=>['#ffe6f4','#c8a0ff'],at:[110,210,.2]};
for(const [k,h] of [['husk',78],['maskling',66],['facelord',190],['khatir',130]])MONSTER_ART[k]=(g,t,p,o,e)=>{const type=[...MON_WILD,...MON_SKINS].find(q=>ENEMIES[q]===e.d);if(type)monArt2D(g,type,0,0,h*(o.scale||1),false);};
