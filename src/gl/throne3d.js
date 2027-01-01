// أشياء المدينة القديمة بالمجسّمات: القصر الذي يدقّ، والتماثيل الماشية، والأحجار والمقاعد والمواقد، ومجلس المدينة ومصابيحها
'use strict';

const TC={st:'#a49cc0',st2:'#c8c0dc',dk:'#3a3458',dk2:'#565078',gold:'#ffcf5a',gold2:'#c8903a',red:'#d8304a',roof:'#5a6ac0',roof2:'#8a5ab8',ink:'#1a1430',wood:'#8a5a38',wood2:'#c8925a',warm:'#ffe0a0',teal:'#4aa8a0'};
const KCOL=['#ff7a5a','#7fc4ff','#ffb05a'];
// the three signs: a fang, a wing, a rock
const signIt=(k,s,y,z,r=0)=>k===0?[shp(cyl(20*s,0,11*s,6),KCOL[0],0,y,z,{r:[r+Math.PI,0,0]})]:k===1?[-1,0,1].map(i=>shp(boxm((18-Math.abs(i)*4)*s,4*s,3*s),KCOL[1],i*2*s,y+i*6*s,z,{r:[r,0,.35]})):[shp(ico(9*s,1),KCOL[2],0,y,z,{s:[1.1,.9,.5]})];
const colm=(x,z,h,r=8)=>[shp(cyl(6,r*2.8,r*3,10),TC.st,x,3,z),shp(cyl(h,r*1.7,r*2,12),TC.st2,x,h/2,z),shp(cyl(6,r*3,r*2,10),TC.gold2,x,h+1,z)];
BLD3.hall=(f,at)=>{
  gvMesh(f,[shp(cyl(4,164,172,26),TC.dk2,0,2,0),shp(cyl(3,128,132,26),TC.st,0,5,0)]);
  // the seats: twelve, in a ring, none higher than the next
  gvMesh(f,Array.from({length:8},(_,i)=>{const a=i/8*TAU,c=Math.cos(a),q=Math.sin(a);return [shp(cyl(13,16,18,8),i%2?TC.wood2:TC.wood,c*42,12,q*34),shp(cyl(3,17,17,8),[GV.cap,GV.cap2,GV.gold,'#d8889a'][i%4],c*42,20,q*34)];}).flat(),at(1));
  const fl=gvGlow(MB().CreateSphere('hf',{diameter:14,segments:8},GL.scene),TC.gold,f.x,18,-f.y,null,at(1),t=>{fl.scaling.set(1+.1*Math.sin(t*6),1.3+.2*Math.sin(t*5),1);});
  gvMesh(f,[0,1,2,3,4,5].flatMap(i=>{const a=(i+.5)/6*TAU;return colm(Math.cos(a)*70,Math.sin(a)*56,64,5.4);}),at(2));
  gvMesh(f,[shp(MB().CreateTorus('ht',{diameter:142,thickness:9,tessellation:30},GL.scene),TC.gold2,0,70,0,{s:[1,1,.8]}),...[0,1,2,3,4,5].map(i=>{const a=(i+.5)/6*TAU;return shp(boxm(11,24,2),[TC.red,GV.gold,TC.roof,GV.moss,TC.roof2,TC.teal][i],Math.cos(a)*72,54,Math.sin(a)*58-4);})],at(3));
  gvMesh(f,[0,1,2,3,4,5].map(i=>{const a=(i+.5)/6*TAU,x=Math.cos(a)*36,z=Math.sin(a)*29;return shp(cyl(84,3,5,6),TC.gold2,x,94,z,{r:[-Math.sin(a)*.88*-1,0,Math.cos(a)*.88]});}).concat([shp(cyl(8,26,34,12),TC.gold,0,122,0)]),at(4));
  const st=gvGlow(MB().CreatePolyhedron('hs',{type:1,size:10},GL.scene),TC.warm,f.x,146,-f.y,null,at(5),t=>{st.rotation.y=t;st.position.y=146+Math.sin(t*1.7)*3;});
};
Object.assign(MARSH3D,{
  solid17(){},
  palace17(f,geo,z){
    const tower=(x,zz,h,r,c)=>[shp(cyl(h,r*1.8,r*2.1,14),TC.st,x,h/2,zz),shp(cyl(8,r*2.3,r*2,14),TC.gold2,x,h+2,zz),shp(cyl(h*.42,0,r*2.4,14),c,x,h+6+h*.21,zz),shp(sph(1,8),TC.gold,x,h*1.44+8,zz,{s:[8,12,8]}),...[.45,.7].map(k=>shp(boxm(r*.4,r*.8,4),TC.ink,x,h*k,zz-r*.98))];
    gvMesh(f,[shp(boxm(430,10,150),TC.dk2,0,5,40),shp(boxm(330,9,40),TC.st,0,4,-46),shp(boxm(290,9,30),TC.st2,0,12,-36),shp(boxm(250,9,24),TC.st,0,20,-26),
      shp(boxm(300,170,90),TC.st,0,95,60),shp(boxm(312,10,100),TC.gold2,0,182,60),shp(boxm(200,64,70),TC.st2,0,216,64),shp(boxm(210,8,78),TC.gold2,0,250,64),
      ...tower(-170,50,230,34,TC.roof),...tower(170,50,230,34,TC.roof),...tower(-96,76,290,26,TC.roof2),...tower(96,76,290,26,TC.roof2),
      shp(cyl(110,96,112,18),TC.st2,0,300,76),shp(sph(1,16),TC.gold,0,356,76,{s:[108,84,108]}),shp(cyl(60,0,10,8),TC.gold,0,424,76),
      ...[-118,-78,78,118].flatMap(x=>colm(x,4,126,9)),shp(boxm(280,16,26),TC.st2,0,138,4),
      shp(boxm(104,112,12),TC.gold2,0,78,12),shp(cyl(12,104,104,22),TC.gold2,0,134,12,{r:[Math.PI/2,0,0]}),shp(boxm(84,106,14),TC.ink,0,74,10),shp(cyl(14,84,84,22),TC.ink,0,127,10,{r:[Math.PI/2,0,0]}),
      // forty little crowns, as many as would fit
      ...Array.from({length:10},(_,i)=>shp(cyl(8,9,6,6),TC.gold,-126+i*28,196,8))]);
    const beat=t=>{const q=(time-CITY.bt);return P.flags.c17boss?.25:.35+.65*Math.max(0,1-q*1.6)+.35*Math.max(0,1-Math.abs(q-.34)*5);};
    const w=gvGlow(MB().CreateDisc('pw',{radius:30,tessellation:30},GL.scene),'#ff5a6a',f.x,216,z+27,null,null,t=>{const b=beat(t);w.visibility=b;w.scaling.setAll(.86+b*.2);});
    gvMesh(f,[shp(MB().CreateTorus('pr',{diameter:70,thickness:8,tessellation:28},GL.scene),TC.gold,0,216,28,{r:[Math.PI/2,0,0]}),...[0,1,2,3].map(i=>shp(boxm(66,3,4),TC.gold2,0,216,25,{r:[0,0,i*Math.PI/4]}))]);
    // the doors: three locks, then light
    const open=()=>seats17()>2&&F17('city'),dr=gvMesh(f,[-1,1].flatMap(s=>[shp(boxm(41,104,6),TC.wood,s*21,73,2),...[0,1,2].map(i=>shp(boxm(41,5,8),TC.gold2,s*21,40+i*34,0))]),()=>!open());
    for(let k=1;k<4;k++){const g=gvGlow(MB().CreateSphere('lk',{diameter:13,segments:8},GL.scene),KCOL[k-1],f.x-30+(k-1)*30,98,z-6,null,()=>F17('k'+k)&&!open());}
    const lt=gvGlow(MB().CreatePlane('pd',{width:80,height:120},GL.scene),TC.warm,f.x,80,z+1,null,open,t=>{lt.visibility=.45+.12*Math.sin(t*2);});
    // each beat runs down the avenue
    const rg=gvGlow(tor(100,5,40),'#ff6a7a',f.x,3,z-20,null,()=>!P.flags.c17boss,t=>{const q=time-CITY.bt;rg.visibility=Math.max(0,.55-q*.34);const s=1+q*6;rg.scaling.set(s,1,s*.8);});},
  statue17(f,geo,z){const vis=()=>!F17('st'+f.v),it=[shp(cyl(8,40,44,10),TC.dk2,0,4,0),shp(cyl(40,20,32,10),TC.st2,0,28,0),shp(sph(1,12),TC.st2,0,44,0,{s:[28,22,22]}),shp(sph(1,12),TC.st2,0,62,-2,{s:[20,22,20]}),shp(cyl(8,18,14,8),TC.gold,0,76,0),...[-1,1].flatMap(s=>[...[0,1,2].map(i=>shp(boxm(11,46-i*9,5),i%2?TC.st2:TC.st,s*(13+i*7),47-i*5,9+i*1.5,{r:[0,s*.35,s*-.3-s*i*.12]})),shp(boxm(8,22,8),TC.st,s*13,42,-12,{r:[-1,0,0]}),shp(sph(1,6),TC.ink,s*4.4,63,-11,{s:[4,5,3]})])],m=gvMesh(f,it,vis);
    const e=[-1,1].map(s=>gvGlow(MB().CreateSphere('se',{diameter:3.6,segments:6},GL.scene),'#ff5a6a',0,0,0,null,()=>vis()&&awake17()&&Object.keys(CITY.lit).length<3));
    W3.dyn.push({m,vis,anim:t=>{const s=CITY.st[f.v]||f,a=s.a==null?Math.PI/2:s.a,r=-a*-1;m.position.set(s.x,s.go?Math.abs(Math.sin(t*14))*2.4:0,-s.y);m.rotation.y=Math.PI/2+a-Math.PI;const c=Math.cos(a),q=Math.sin(a);e.forEach((g,i)=>{const o=(i?1:-1)*4.4;g.position.set(s.x+c*13-q*o,63,-s.y-q*13-c*o);});}});},
  block17(f,geo,z){const c=KCOL[f.v],m=gvMesh(f,[shp(boxm(58,44,48),TC.dk2,0,22,0),shp(boxm(52,6,42),TC.st2,0,46,0),shp(boxm(62,6,52),c,0,4,0),...signIt(f.v,1.25,24,-26),...signIt(f.v,1.1,50,0,Math.PI/2)]);
    W3.dyn.push({m,anim:()=>{const b=CITY.b[f.v]||f;m.position.set(b.x,0,-b.y);}});const g=gvGlow(tor(76,4,28),c,f.x,3,z,null,()=>!!(CITY.b[f.v]&&CITY.b[f.v].on),t=>{const b=CITY.b[f.v];if(b)g.position.set(b.x,3,-b.y);g.visibility=.6+.3*Math.sin(t*3);});},
  plate17(f,geo,z){const c=KCOL[f.v];gvMesh(f,[shp(boxm(72,3,60),TC.dk,0,1.5,0),shp(boxm(60,3,48),TC.dk2,0,2.6,0),...signIt(f.v,1.3,4.4,0,Math.PI/2)]);const g=gvGlow(MB().CreateGround('pg',{width:66,height:54},GL.scene),c,f.x,5,z,null,()=>!(CITY.b[f.v]&&CITY.b[f.v].on),t=>{g.visibility=.14+.08*Math.sin(t*2.4+f.v);});},
  kbraz(f,geo,z){gvMesh(f,[shp(cyl(6,34,40,8),TC.dk2,0,3,0),shp(cyl(26,10,18,8),TC.st,0,18,0),shp(cyl(12,38,20,10),TC.gold2,0,36,0),shp(cyl(3,30,30,10),TC.ink,0,42,0)]);const lit=()=>!!CITY.lit[f.v];gvFlame(f.x,44,z,2.6,lit);const g=gvGlow(MB().CreateDisc('kb',{radius:74,tessellation:32},GL.scene),'#ff9a4a',f.x,2.4,z,null,lit);g.rotation.x=Math.PI/2;g.visibility=.16;const h=gvGlow(tor(62,3,28),TC.gold,f.x,3,z,null,()=>!lit()&&F17('camp'));h.visibility=.6;},
  kseat(f,geo,z){const c=KCOL[f.v-1];gvMesh(f,[shp(boxm(112,6,84),TC.dk2,0,3,6),shp(boxm(92,6,66),TC.st,0,9,8),shp(boxm(52,22,38),TC.st2,0,22,10),shp(boxm(58,84,12),TC.st,0,54,30),shp(boxm(64,7,16),TC.gold2,0,98,30),...[-1,1].flatMap(s=>[shp(boxm(10,18,38),TC.gold2,s*29,38,10),shp(cyl(26,0,10,6),TC.gold,s*26,114,30)]),shp(cyl(34,0,13,6),TC.gold,0,118,30),shp(boxm(44,4,32),c,0,35,8),...signIt(f.v-1,1.7,72,22)]);
    const g=gvGlow(tor(128,4,40),c,f.x,3,z,null,()=>!F17('k'+f.v)&&F17('camp')&&(f.v===1||f.v===2&&Object.keys(CITY.lit).length>2||f.v===3&&CITY.b.length>0&&CITY.b.every(b=>b.on)),t=>{g.visibility=.6+.3*Math.sin(t*3);});const d=gvGlow(MB().CreateSphere('kd',{diameter:10,segments:8},GL.scene),c,f.x,140,z-30,null,()=>F17('k'+f.v),t=>{d.position.y=140+Math.sin(t*1.5+f.v)*4;});},
  oldhouse(f,geo,z){geo.add(protoOf('tcold'+f.v,()=>{const r=[TC.roof,TC.roof2,TC.teal][f.v],o=[shp(boxm(100,62,74),TC.st,0,31,6),shp(boxm(106,7,80),TC.st2,0,62,6),shp(boxm(26,40,4),TC.ink,-18,20,-32),shp(cyl(4,26,26,12),TC.ink,-18,40,-32,{r:[Math.PI/2,0,0]}),shp(boxm(18,18,4),TC.ink,24,36,-32),shp(boxm(22,3,6),TC.gold2,24,26,-33)];
      if(f.v===0)o.push(shp(sph(1,14),r,-14,64,8,{s:[66,62,66]}),shp(cyl(18,0,6,6),TC.gold,-14,102,8),shp(ico(12,1),TC.st2,40,68,-10),shp(ico(9,1),TC.st,58,7,-32));
      if(f.v===1)o.push(shp(cyl(86,40,44,12),TC.st2,30,80,14),shp(cyl(40,0,54,12),r,30,142,14),shp(boxm(8,16,4),TC.ink,30,104,-8),shp(ico(13,1),TC.st,-50,8,-38),shp(ico(8,1),TC.st2,-34,5,-46));
      if(f.v===2)o.push(shp(boxm(44,30,70),TC.st2,-26,80,6),...[0,1,2].map(i=>shp(cyl(24-i*6,7,9,7),TC.st2,10+i*17,76-i*3,-24)),shp(boxm(50,4,74),r,-26,97,6,{r:[0,0,.1]}),shp(ico(11,1),TC.st,46,7,-40));return o;},true),f.x,0,z,(f.x%3-1)*.06,1);},
  citylamp(f,geo,z){geo.add(protoOf('tclamp',()=>[shp(cyl(7,18,22,8),TC.dk2,0,3.5,0),shp(cyl(60,4,6,8),TC.dk,0,34,0),shp(cyl(5,18,10,8),TC.gold2,0,66,0),shp(cyl(10,2,20,8),TC.gold2,0,88,0),...[0,1,2,3].map(i=>shp(cyl(17,1.4,1.4,4),TC.gold2,Math.cos(i*TAU/4+.8)*7,76,Math.sin(i*TAU/4+.8)*7))],true),f.x,0,z,0,1);const g=gvGlow(MB().CreateSphere('cl',{diameter:11,segments:7},GL.scene),TC.warm,f.x,76,z,null,null,t=>{g.scaling.setAll(1+.06*Math.sin(t*5+f.x));});},
  cityarch(f,geo,z){gvMesh(f,[...[-1,1].flatMap(s=>[shp(boxm(30,14,34),TC.dk2,s*74,7,0),shp(boxm(22,118,26),TC.st,s*74,64,0),shp(boxm(30,7,34),TC.gold2,s*74,124,0),shp(boxm(20,52,2),s>0?TC.red:TC.roof,s*74,86,-15),shp(cyl(5,13,13,10),TC.gold,s*74,92,-17,{r:[Math.PI/2,0,0]})]),...Array.from({length:9},(_,i)=>{const a=i/8*Math.PI;return shp(boxm(30,22,26),i===4?TC.gold2:i%2?TC.st:TC.st2,Math.cos(a)*68,126+Math.sin(a)*42,0,{r:[0,0,a-Math.PI/2]});})]);},
  paldoor(f,geo,z){gvMesh(f,[shp(boxm(124,120,18),TC.st,0,60,12),shp(boxm(134,10,26),TC.gold2,0,124,12),shp(boxm(74,92,20),TC.gold2,0,46,10),shp(boxm(62,86,22),TC.ink,0,43,8),...[-1,1].flatMap(s=>colm(s*58,-2,106,7)),shp(cyl(12,40,28,8),TC.gold,0,138,10),...[-1,0,1].map(s=>shp(cyl(18,0,9,6),TC.gold,s*13,152,10))]);
    gvMesh(f,[-1,1].flatMap(s=>[shp(boxm(30,84,5),TC.red,s*15.5,42,-4),shp(sph(1,8),TC.gold,s*5,42,-8,{s:[6,6,5]})]),()=>!F17('guard'));const g=gvGlow(MB().CreatePlane('pq',{width:60,height:84},GL.scene),'#ff7a8a',f.x,43,z-4,null,()=>F17('guard'),t=>{g.visibility=.34+.16*Math.sin(t*4);});},
  throne17(f,geo,z){const on=()=>!P.flags.c17boss;
    gvMesh(f,[shp(boxm(150,6,110),TC.dk2,0,3,0),shp(boxm(122,7,88),TC.st,0,9,4),shp(boxm(26,2,150),TC.red,0,1.4,-60)]);
    gvMesh(f,[shp(boxm(78,22,54),TC.dk2,0,24,6),shp(boxm(82,120,16),TC.dk2,0,84,34),shp(cyl(16,82,82,20),TC.dk2,0,144,34,{r:[Math.PI/2,0,0]}),shp(boxm(50,5,44),TC.red,0,37,4),
      ...[-1,1].flatMap(s=>[shp(boxm(16,20,50),TC.dk2,s*39,46,4),shp(boxm(19,5,54),TC.gold2,s*39,57,4),shp(boxm(7,118,20),TC.gold2,s*42,86,32),...[0,1,2].map(i=>shp(cyl(28,0,9,6),TC.gold,s*(54-i*4),92+i*26,32,{r:[0,0,s*(-1+i*.22)]}))]),
      shp(MB().CreateTorus('te',{diameter:44,thickness:6,tessellation:26},GL.scene),TC.gold,0,118,24,{r:[Math.PI/2,0,0]}),...[0,1,2,3,4].map(i=>shp(cyl(i%2?18:28,0,9,6),TC.gold,(i-2)*13,194-Math.abs(i-2)*5,34))],on);
    gvMesh(f,[...[-1,1].flatMap(s=>[-1,1].map(q=>shp(cyl(20,4,5,6),TC.wood,s*13,22,q*11))),shp(boxm(34,4,30),TC.wood2,0,33,0),shp(boxm(34,30,3),TC.wood2,0,50,14),shp(boxm(8,12,2),TC.gold2,30,16,-20,{r:[1.4,.4,0]}),shp(boxm(9,20,2),TC.gold2,-36,14,-14,{r:[1.5,-.5,0]})],()=>!on()&&!F17('seat'));
    const ey=gvGlow(MB().CreateDisc('ty',{radius:17,tessellation:26},GL.scene),'#ffe9d8',f.x,118,z+23,null,on,t=>{ey.scaling.y=Math.sin(t*.7)>.985?.1:.8;}),pu=gvGlow(MB().CreateDisc('tp',{radius:8,tessellation:20},GL.scene),'#d8304a',f.x,118,z+21,null,on,()=>{pu.position.x=f.x+clamp((hero.x-f.x)*.06,-7,7);pu.position.y=118-clamp((hero.y-f.y)*.02,0,5);});
    const h=gvGlow(MB().CreateSphere('th',{diameter:15,segments:10},GL.scene),'#ff4a5a',f.x,50,z,null,on,t=>{h.scaling.setAll(1+.3*Math.max(0,Math.sin(t*6.6))**6);});},
  citydeco(f,geo,z){
    if(f.v===0){gvMesh(f,[shp(cyl(7,16,20,8),GV.st,0,3.5,0),shp(cyl(56,4,5,7),GV.wd,0,31,0),shp(cyl(6,0,24,9),GV.cap,0,84,0),shp(cyl(3,20,20,9),GV.gold,0,61,0)],f.on);const g=gvGlow(MB().CreateSphere('cd',{diameter:15,segments:8},GL.scene),TC.warm,f.x,71,z,null,f.on,t=>{g.scaling.setAll(1+.06*Math.sin(t*4+f.x));}),d=gvGlow(MB().CreateDisc('cg',{radius:46,tessellation:26},GL.scene),TC.warm,f.x,2.2,z,null,f.on);d.rotation.x=Math.PI/2;d.visibility=.12;return;}
    if(f.v===4){gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(92,14,20,9),GV.st2,0,46,s*46),shp(cyl(26,0,30,9),s>0?GV.cap:GV.cap2,0,105,s*46),shp(boxm(3,30,18),s>0?GV.red:GV.gold,-10,66,s*46)]).concat([shp(cyl(92,2,2,5),GV.wd,0,88,0,{r:[Math.PI/2,0,0]}),...[-2,-1,0,1,2].map(i=>shp(boxm(2,15,11),[GV.red,GV.gold,GV.cloth,GV.moss,GV.cap2][i+2],0,80-Math.abs(2-Math.abs(i)),i*16))]),f.on);return;}
    const c=[0,GV.cap,GV.cap2,GV.gold][f.v];gvMesh(f,[...hutItems(0,0,1.15,c),...hutItems(0,6,.1,c),shp(cyl(40,24,30,9),'#e6dcf0',0,62,4),shp(sph(1,10),c,0,82,4,{s:[50,32,50]}),shp(cyl(3,9,9,9),TC.warm,0,62,-10,{r:[Math.PI/2,0,0]}),shp(cyl(22,5,6,6),GV.st,22,66,10)],f.on);const g=gvGlow(MB().CreateSphere('cw',{diameter:8,segments:7},GL.scene),TC.warm,f.x,62,z-12,null,f.on);},
  oldchair(f,geo,z){gvMesh(f,[...[[-10,-9],[10,-9],[-10,9],[10,9]].map(([x,q])=>shp(cyl(18,3.4,4,6),TC.wood,x,9,q)),shp(boxm(26,4,24),TC.wood2,0,19,0),shp(boxm(26,4,3),TC.wood,0,46,10),...[-9,-3,3,9].map(x=>shp(cyl(28,2.4,2.4,5),TC.wood2,x,33,10)),shp(boxm(22,3,19),GV.cloth,0,22,-1)],f.on);}
});
Object.assign(MARSH2D,{
  solid17(){},palace17(g,x,y){const r=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h);};r(TC.st,-200,-190,400,190);r(TC.gold2,-206,-196,412,8);r(TC.st2,-100,-250,200,60);for(const s of [-170,170]){r(TC.st2,s-30,-250,60,250);g.fillStyle=TC.roof;g.beginPath();g.moveTo(x+s-40,y-250);g.lineTo(x+s,y-330);g.lineTo(x+s+40,y-250);g.fill();}v2(g,TC.gold,x,y-256,54,44);r(TC.gold2,-52,-118,104,118);r(seats17()>2&&F17('city')?TC.warm:TC.ink,-42,-108,84,108);g.save();g.globalAlpha=P.flags.c17boss?.3:.4+.6*Math.max(0,1-(time-CITY.bt)*1.6);v2(g,'#ff5a6a',x,y-165,24);g.restore();},
  statue17(g,x,y,f){if(F17('st'+f.v))return;const s=CITY.st[f.v]||f;v2(g,TC.dk2,s.x,s.y,22,10);g.fillStyle=TC.st2;g.fillRect(s.x-13,s.y-50,26,50);v2(g,TC.st2,s.x,s.y-60,12);g.fillStyle=TC.gold;g.fillRect(s.x-9,s.y-78,18,7);if(awake17()&&Object.keys(CITY.lit).length<3){v2(g,'#ff5a6a',s.x-4,s.y-61,2.4);v2(g,'#ff5a6a',s.x+4,s.y-61,2.4);}},
  block17(g,x,y,f){const b=CITY.b[f.v]||f;g.fillStyle=TC.dk2;g.fillRect(b.x-29,b.y-44,58,60);g.fillStyle=TC.st2;g.fillRect(b.x-26,b.y-46,52,34);v2(g,KCOL[f.v],b.x,b.y-29,11);g.fillStyle='#1a1430';g.font='700 12px '+(typeof UI_FONT==='string'?UI_FONT:'sans-serif');g.textAlign='center';g.fillText(SIGN17[f.v],b.x,b.y+8);},
  plate17(g,x,y,f){g.fillStyle=TC.dk;g.fillRect(x-36,y-30,72,60);g.strokeStyle=KCOL[f.v];g.lineWidth=3;g.strokeRect(x-31,y-25,62,50);v2(g,KCOL[f.v],x,y,10);},
  kbraz(g,x,y,f){g.fillStyle=TC.st;g.fillRect(x-8,y-30,16,30);v2(g,TC.gold2,x,y-34,18,7);if(CITY.lit[f.v]){v2(g,'#ff9a4a',x,y-48,11,16);v2(g,'#ffe08a',x,y-44,6,9);}},
  kseat(g,x,y,f){g.fillStyle=TC.st;g.fillRect(x-30,y-88,60,88);g.fillStyle=TC.gold2;g.fillRect(x-33,y-94,66,8);g.fillStyle=KCOL[f.v-1];g.fillRect(x-22,y-34,44,8);v2(g,KCOL[f.v-1],x,y-64,11);},
  oldhouse(g,x,y,f){g.fillStyle=TC.st;g.fillRect(x-50,y-66,100,70);v2(g,[TC.roof,TC.roof2,TC.teal][f.v],x-8,y-68,40,24);g.fillStyle=TC.ink;g.fillRect(x-30,y-36,24,40);g.fillRect(x+14,y-44,18,18);},
  citylamp(g,x,y){g.fillStyle=TC.dk;g.fillRect(x-2,y-62,4,62);v2(g,TC.warm,x,y-68,7);},
  cityarch(g,x,y){g.fillStyle=TC.st;g.fillRect(x-86,y-120,22,120);g.fillRect(x+64,y-120,22,120);g.fillRect(x-86,y-138,172,20);},
  paldoor(g,x,y){g.fillStyle=TC.st;g.fillRect(x-62,y-120,124,120);g.fillStyle=F17('guard')?'#ff7a8a':TC.red;g.fillRect(x-31,y-86,62,86);},
  throne17(g,x,y){if(P.flags.c17boss){if(!F17('seat')){g.fillStyle=TC.wood2;g.fillRect(x-17,y-30,34,5);g.fillRect(x-17,y-60,34,30);}return;}g.fillStyle=TC.dk2;g.fillRect(x-42,y-140,84,140);g.fillStyle=TC.gold2;g.fillRect(x-46,y-140,6,130);g.fillRect(x+40,y-140,6,130);g.fillRect(x-46,y-148,92,8);v2(g,'#ffe9d8',x,y-106,18,13);v2(g,'#d8304a',x,y-106,8);g.fillStyle=TC.red;g.fillRect(x-25,y-40,50,8);v2(g,'#ff4a5a',x,y-56,8);},
  citydeco(g,x,y,f){if(!f.on())return;if(f.v===0){g.fillStyle=GV.wd;g.fillRect(x-2,y-58,4,58);v2(g,TC.warm,x,y-64,8);v2(g,GV.cap,x,y-74,12,5);}else if(f.v===4){for(const s of [-46,46]){g.fillStyle=GV.st2;g.fillRect(x-8,y+s-80,16,80);v2(g,GV.cap,x,y+s-82,15,10);}}else{g.fillStyle='#cfc2dc';g.fillRect(x-22,y-36,44,36);v2(g,[0,GV.cap,GV.cap2,GV.gold][f.v],x,y-40,38,22);v2(g,TC.ink,x,y-10,8,12);}},
  oldchair(g,x,y,f){if(!f.on())return;g.fillStyle=TC.wood2;g.fillRect(x-13,y-22,26,5);g.fillStyle=TC.wood;g.fillRect(x-13,y-48,3,48);g.fillRect(x+10,y-48,3,48);g.fillRect(x-13,y-48,26,5);}
});
MON3D.throne=MON3D.slion=MON3D.kdrake=MON3D.dawnbird=MON3D.mountking=MON3D.spirit;
Object.assign(MON_GLB_KIND,{throne:'mon_throne',slion:'mon_slion',kdrake:'mon_kdrake',dawnbird:'mon_dawnbird',mountking:'mon_mountking'});Object.assign(MON_ART,{mon_throne:'ghthrone',mon_slion:'ghstat',mon_kdrake:'gdrake',mon_dawnbird:'gdawn',mon_mountking:'gmount'});
BOSS_FX.throne={glow:()=>'#ff6a7a',hot:()=>['#ffd0d8','#d8304a'],at:[96,196,.2]};
for(const [k,h] of [['throne',150],['slion',80],['kdrake',112],['dawnbird',104],['mountking',108]])MONSTER_ART[k]=(g,t,p,o,e)=>{const type=Object.keys(ENEMIES).find(q=>ENEMIES[q]===e.d);if(type)monArt2D(g,type,0,0,h*(o.scale||1),false);};
