// أشياء النهر الأسود بالمجسّمات: الماء الذي يلتف حول الجزر، والطاولات الثلاث، والقارب، وصخور المنحدر، وأكوام الجِرار، والمرسى
'use strict';

const RV={clay:'#c8744a',clay2:'#e8a878',dk:'#5a2c20',blue:'#3a66b8',cream:'#f6e4c0',wood:'#7a5238',wood2:'#a87a50',rope:'#e8c88a',ink:'#101a3c',foam:'#bfeaff',rock:'#3a4a5a',rock2:'#5a7078',moss:'#4a9a6a',gold:'#ffcf6a'};
const jarIt=(x,y,z,s,c=RV.clay,o={})=>[shp(sph(1,12),c,x,y+15*s,z,{s:[24*s,26*s,24*s]}),shp(cyl(5*s,12*s,12*s,10),RV.dk,x,y+2*s,z),shp(cyl(9*s,15*s,11*s,12),RV.clay2,x,y+30*s,z),shp(tor(15*s,3*s,14),c,x,y+35*s,z),shp(tor(24*s,1.8*s,16),RV.blue,x,y+19*s,z),shp(cyl(1,11*s,11*s,10),RV.ink,x,y+35.4*s,z)];
// the water: a net of squares whose inner corners are drawn to the edge of each island, so the shore is round
function glRiver(sc,add){
  const cfg=sc.area,R=cfg.river,L=R.v?sc.H:sc.W,nt=Math.ceil(L/26),ns=Math.ceil((R.b-R.a)/24),pos=[],uv=[],ind=[],inn=[];
  const isle=(x,y)=>R.isles.find(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<1);
  for(let i=0;i<=nt;i++)for(let j=0;j<=ns;j++){const t=i/nt*L,lo=riverBank(R,t),hi=riverBank(R,t,1),s=lo+(hi-lo)*j/ns;let x=R.v?s:t,y=R.v?t:s;const q=isle(x,y);inn.push(!!q);
    if(q){const k=Math.hypot((x-q[0])/q[2],(y-q[1])/q[3])||1;if(k>.62){x=q[0]+(x-q[0])/k;y=q[1]+(y-q[1])/k;}}pos.push(x,1.4,-y);uv.push(x/300,y/300);}
  const A=ns+1;for(let i=0;i<nt;i++)for(let j=0;j<ns;j++){const a=i*A+j,b=a+1,c=a+A,d=c+1;if(!(inn[a]&&inn[b]&&inn[c]))ind.push(a,b,c);if(!(inn[b]&&inn[d]&&inn[c]))ind.push(b,d,c);}
  const m=new BABYLON.Mesh('river',GL.scene),vd=new BABYLON.VertexData(),nor=[];for(let i=0;i<pos.length/3;i++)nor.push(0,1,0);vd.positions=pos;vd.indices=ind;vd.normals=nor;vd.uvs=uv;vd.applyToMesh(m);m.material=waterMat('#0e1c48',.5,1);add(m);
  // streaks on the surface that show which way it is going, and a little light from below
  const n=R.v?34:30,RR=mulberry(77);for(let i=0;i<n;i++){const t0=RR()*L,sp=R.v?150+RR()*60:34+RR()*16,s=R.a+40+RR()*(R.b-R.a-80),g=gvGlow(MB().CreateGround('fl',R.v?{width:2.6,height:46+RR()*40}:{width:40+RR()*50,height:2.2},GL.scene),RV.foam,0,2.2,0,null,null,tt=>{const t=R.v?(t0+tt*sp)%L:L-((t0+tt*sp)%L),q=s+Math.sin(tt*.6+i)*8,x=R.v?q:t,y=R.v?t:q;g.position.set(x,2.2,-y);g.visibility=riverWet(cfg,x,y,18)?.26+.14*Math.sin(tt*2+i):0;});}
  if(sc.id==='m_rapids'){const b=gvMesh({x:0,y:0},raftItems());W3.dyn.push({m:b,anim:t=>{b.position.set(hero.x,Math.sin(t*6)*1.6,-hero.y);b.rotation.z=-RAFT.v*.0016+Math.sin(t*5)*.03;b.rotation.x=Math.sin(t*4.1)*.05;const q=time<RAFT.hurt&&RAFT.hull<raftMax();b.visibility=q&&Math.sin(t*34)>.3?.35:1;}});
    for(const s of [-1,1]){const w=gvGlow(MB().CreateGround('wk',{width:5,height:96},GL.scene),RV.foam,0,2.4,0,null,null,t=>{w.position.set(hero.x+s*30,2.4,-hero.y-52);w.rotation.y=s*-.2;w.visibility=.34+.14*Math.sin(t*11+s);});}}
  else if(sc.id==='m_river'){const r=gvGlow(tor(54,2.4,30),RV.foam,0,2.4,0,null,()=>wet(),t=>{const k=(t*.9)%1;r.position.set(hero.x,2.4,-hero.y);r.scaling.setAll(.7+k*.7);r.visibility=(1-k)*.8;});}
}
const raftItems=()=>[...[-1,1].flatMap(s=>[shp(boxm(7,16,92),RV.wood2,s*23,11,2,{r:[0,0,s*-.26]}),shp(boxm(6,15,38),RV.wood2,s*14,12,60,{r:[0,s*-.62,s*-.2]}),shp(boxm(7,4,96),RV.rope,s*26,20,2)]),shp(boxm(42,5,90),RV.wood,0,5,2),shp(boxm(46,16,7),RV.wood,0,11,-44),shp(boxm(44,4,12),RV.wood2,0,15,-24),shp(cyl(22,4,7,7),RV.wood,0,17,76,{r:[.5,0,0]}),...[-28,6,36].map(z=>shp(boxm(54,2.6,4),RV.rope,0,8,z))];
BLD3.dock=(f,at)=>{
  const w=gvMesh(f,[shp(cyl(1.6,150,150,26),'#1c3070',-22,1,6,{s:[1,1,.72]}),shp(tor(150,7,30),RV.rock2,-22,1,6,{s:[1,1,.72]})]);
  gvMesh(f,[0,1,2,3,4].map(i=>shp(boxm(14,5,46),i%2?RV.wood:RV.wood2,-8+i*15,11,-4)).concat([[-10,18],[-10,-26],[30,18],[30,-26]].map(([x,z])=>shp(cyl(24,5,6,7),RV.dk,x,8,z))),at(1));
  gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(60,3,4,6),RV.wood,54,30,s*26),shp(sph(1,9),RV.gold,54,63,s*26,{s:[10,12,10]})]).concat([shp(tor(20,4,16),RV.rope,40,16,6)]),at(2));
  gvMesh(f,[...jarIt(64,0,48,1),...jarIt(88,0,38,.75,RV.clay2)],at(3));
  gvMesh(f,[shp(boxm(70,4,52),RV.blue,22,70,-4,{r:[0,0,.1]}),...[[-10,20],[-10,-28],[54,20],[54,-28]].map(([x,z])=>shp(cyl(70,3,4,6),RV.wood2,x,35,z))],at(4));
  gvMesh(f,[shp(cyl(96,3.4,5,7),RV.wood,-50,48,30),shp(boxm(44,34,2),RV.cream,-28,78,30),shp(boxm(44,6,2.4),RV.blue,-28,70,30)],at(5));
};
Object.assign(MARSH3D,{
  htable(f,geo,z){const k=f.v,live=()=>!F16('h'+k),T=[shp(boxm(70,6,42),RV.wood2,0,32,0),...[[-29,-15],[29,-15],[-29,15],[29,15]].map(([x,q])=>shp(cyl(32,5,6,6),RV.wood,x,15,q))];
    if(k===1)T.push(shp(cyl(20,7,9,9),RV.wood,-14,44,0),shp(tor(22,5,18),RV.rope,-14,40,0),shp(tor(19,5,18),RV.rope,-14,45,0),shp(tor(26,5,20),RV.rope,18,37.5,4),shp(cyl(40,4,4,7),RV.rope,20,38,-12,{r:[0,.3,Math.PI/2]}));
    if(k===2)T.push(shp(boxm(36,1,26),RV.cream,-6,35.8,-3,{r:[0,.12,0]}),shp(cyl(11,8,11,10),RV.ink,24,40,6),shp(cyl(30,.6,2.6,6),'#f4f4ff',26,54,7,{r:[0,0,-.4]}),...[0,1,2].map(i=>shp(boxm(22-i*5,.5,1.8),RV.ink,-5-i,36.6,4-i*6,{r:[0,.12,0]})));
    if(k===3){T.length=0;T.push(shp(cyl(10,54,62,16),RV.rock,0,5,0),shp(cyl(18,14,20,10),RV.rock2,0,18,0),...jarIt(40,0,18,.8),...jarIt(-42,0,14,.95,RV.clay2));const w=gvMesh(f,[shp(cyl(5,58,58,20),RV.wood2,0,0,0),shp(cyl(1,46,46,18),RV.clay2,0,3,0),shp(cyl(12,18,26,12),RV.clay,6*.3,9,0),shp(boxm(6,2,6),RV.dk,22,4,0)]);W3.dyn.push({m:w,anim:t=>{w.position.y=30;w.rotation.y=t*(F16('h3')?1.2:3);}});}
    gvMesh(f,T.concat(k<3?[shp(cyl(18,20,22,9),RV.wood,0,9,-40)]:[]));const g=gvGlow(tor(108,3,34),RV.gold,f.x,3,z,null,live);for(let i=0;i<4;i++){const s=gvGlow(MB().CreateSphere('hs',{diameter:5,segments:6},GL.scene),RV.gold,f.x,50,z,null,live,t=>{const a=t*.9+i*TAU/4;s.position.set(f.x+Math.cos(a)*40,54+Math.sin(t*2+i)*9,z+Math.sin(a)*26);});}},
  rboat(f,geo,z){const vis=()=>!f.on||f.on(),it=raftItems(),m=gvMesh(f,it,vis);m.rotation.y=f.wharf?-.9:f.home?.5:1.35;W3.dyn.push({m,vis,anim:t=>{m.position.y=Math.sin(t*1.6+f.x)*1.4;m.rotation.z=Math.sin(t*1.3+f.x)*.04;}});
    if(f.dock){gvMesh({x:f.x+10,y:f.y+36},[0,1,2,3,4,5].map(i=>shp(boxm(12,5,62),i%2?RV.wood:RV.wood2,-34+i*13.4,7,0)).concat([-36,38].map(x=>shp(cyl(34,5,6,7),RV.dk,x,12,26))));const g=gvGlow(tor(112,3,34),RV.gold,f.x,3,z,null,()=>hands16()>2&&!P.flags.c16boss);}},
  rrock(f,geo,z){const k=f.v/22;geo.add(protoOf('rvrock'+f.x%3,()=>[shp(ico(22,1),f.x%2?RV.rock:RV.rock2,0,8,0,{s:[1,1.25,.9],r:[0,f.x,0]}),shp(ico(14,1),RV.rock2,13,4,6),shp(sph(1,8),RV.moss,-2,31,0,{s:[24,7,20]})],true),f.x,0,z,f.x,k);const g=gvGlow(tor(f.v*2.5,3,24),RV.foam,f.x,2.6,z,null,null,t=>{g.scaling.setAll(1+.07*Math.sin(t*4+f.x));});g.visibility=.55;},
  rjar(f,geo,z){const vis=()=>!RAFT.got[f.v],m=gvMesh(f,jarIt(0,-6,0,.85,RV.clay2),vis);W3.dyn.push({m,vis,anim:t=>{m.position.y=Math.sin(t*3+f.v)*2.4;m.rotation.z=.2*Math.sin(t*2+f.v);}});const g=gvGlow(tor(44,3,24),RV.gold,f.x,2.8,z,null,vis);g.visibility=.8;},
  jarpile(f,geo,z){geo.add(protoOf('rvpile'+f.v,()=>[[...jarIt(0,0,0,1.15),...jarIt(26,0,-10,.8,RV.clay2),...jarIt(-22,0,8,.7)],[...jarIt(0,0,0,.95,RV.clay2),...jarIt(-26,0,-4,1.1),shp(sph(1,10),RV.clay,20,8,-14,{s:[24,18,20]})],[...jarIt(0,0,6,1.4),...jarIt(24,0,-12,.65,RV.clay2),shp(boxm(12,3,9),RV.clay,-20,2,-14,{r:[0,.5,.1]}),shp(boxm(9,3,7),RV.blue,-30,2,-6,{r:[.1,1,0]})]][f.v],true),f.x,0,z,0,1);},
  jardoor(f,geo,z){gvMesh(f,[shp(boxm(104,96,20),RV.clay,0,48,10),shp(boxm(118,12,26),RV.dk,0,100,10),shp(cyl(22,64,64,20),RV.dk,0,58,0,{r:[Math.PI/2,0,0]}),shp(boxm(64,58,22),RV.dk,0,29,0),...[-1,1].flatMap(s=>jarIt(s*66,0,2,1.25)),...[-2,-1,0,1,2].flatMap(i=>jarIt(i*24,104,10,.55,i%2?RV.clay2:RV.clay))]);
    const m=gvMesh(f,[...Array.from({length:12},(_,i)=>shp(sph(1,9),i%2?RV.clay2:RV.clay,-20+i%3*20,11+(i/3|0)*19,-12,{s:[21,20,14]}))],()=>!F16('guard')),g=gvGlow(MB().CreatePlane('jd',{width:56,height:70},GL.scene),'#8ff0ff',f.x,38,z-13,null,()=>F16('guard'),t=>{g.visibility=.35+.14*Math.sin(t*2);});}
});
const jar2=(g,x,y,s=1,c=RV.clay)=>{v2(g,c,x,y-13*s,12*s,13*s);g.fillStyle=RV.clay2;g.fillRect(x-7*s,y-32*s,14*s,9*s);g.strokeStyle=RV.blue;g.lineWidth=2*s;g.beginPath();g.moveTo(x-11*s,y-15*s);g.lineTo(x+11*s,y-15*s);g.stroke();},raft2=(g,x,y)=>{g.fillStyle=RV.wood;g.beginPath();g.moveTo(x-20,y+34);g.lineTo(x+20,y+34);g.quadraticCurveTo(x+28,y-10,x,y-52);g.quadraticCurveTo(x-28,y-10,x-20,y+34);g.fill();g.fillStyle=RV.wood2;g.beginPath();g.moveTo(x-14,y+28);g.lineTo(x+14,y+28);g.quadraticCurveTo(x+20,y-8,x,y-38);g.quadraticCurveTo(x-20,y-8,x-14,y+28);g.fill();};
Object.assign(MARSH2D,{
  htable(g,x,y,f){if(f.v===3){v2(g,RV.rock,x,y-8,30,14);v2(g,RV.wood2,x,y-18,28,10);jar2(g,x,y-18,.7);jar2(g,x+40,y,.8);}else{g.fillStyle=RV.wood;g.fillRect(x-33,y-26,66,26);g.fillStyle=RV.wood2;g.fillRect(x-36,y-34,72,12);if(f.v===1){g.strokeStyle=RV.rope;g.lineWidth=4;ell(g,x-8,y-32,13,5);g.stroke();}else{g.fillStyle=RV.cream;g.fillRect(x-18,y-34,30,9);v2(g,RV.ink,x+22,y-34,5);}}},
  rboat(g,x,y,f){if(!f.on||f.on())raft2(g,x,y-4);},rrock(g,x,y,f){v2(g,RV.rock,x,y-6,f.v*1.15,f.v);v2(g,RV.moss,x,y-16,f.v*.7,f.v*.4);},rjar(g,x,y,f){if(!RAFT.got[f.v])jar2(g,x,y+8,.8,RV.clay2);},
  jarpile(g,x,y){jar2(g,x,y,1.1);jar2(g,x+24,y+4,.8,RV.clay2);},jardoor(g,x,y){g.fillStyle=RV.clay;g.fillRect(x-52,y-96,104,96);g.fillStyle=F16('guard')?'#8ff0ff':RV.dk;g.fillRect(x-28,y-62,56,62);}
});
MON3D.lethe=MON3D.otter=MON3D.jarling=MON3D.spirit;
Object.assign(MON_GLB_KIND,{lethe:'mon_lethe',otter:'mon_otter',jarling:'mon_jarling'});Object.assign(MON_ART,{mon_lethe:'ghlethe',mon_otter:'ghotter',mon_jarling:'ghjar'});
BOSS_FX.lethe={glow:()=>'#8ff0ff',hot:()=>['#dffcff','#3a8ad8'],at:[96,196,.2]};
for(const [k,h] of [['lethe',150],['otter',72],['jarling',66]])MONSTER_ART[k]=(g,t,p,o,e)=>{const type=Object.keys(ENEMIES).find(q=>ENEMIES[q]===e.d);if(type)monArt2D(g,type,0,0,h*(o.scale||1),false);};
