// ما يقف على الأرض: بيوت عين الوادي ونافورتها، أشجار الغابة ونخيل الوادي، الصخور والعشب، حجر النور، برج المراقبة، والفلج والعين
'use strict';

// the first game's camera never saw the backs of things; this one walks round them, so every box gets its north face too
{const box=Geo.prototype.box;Geo.prototype.box=function(cx,y0,cz,w,h,d,col,top){
  box.call(this,cx,y0,cz,w,h,d,col,top);
  if(w<4&&h<4||d<=1.7)return;const z=cz+d/2,c=hex3(col).map(v=>v*.86),k=this.p.length/3;
  [[cx+w/2,y0+h],[cx-w/2,y0+h],[cx-w/2,y0],[cx+w/2,y0]].forEach(q=>{this.p.push(q[0],q[1],z);this.n.push(0,0,1);this.c.push(...c,1);});this.i.push(k,k+1,k+2,k,k+2,k+3);};}

const SCN={cells:[],cast:[],spin:[],lod:[]};
/* many copies of one plant or rock in a cell of the land: two draw calls whatever their number */
function stampMesh(pr,list,o={}){if(pr.uv&&!pr.leaf)return OW.real.stamp(pr,list,o);
  const out=[],top=pr.leaf?plantTop(pr):60,t=o.tint||[1,1,1],sw=o.sway||0,M=new Float32Array(list.length*16),q=new BABYLON.Quaternion(),mt=new BABYLON.Matrix();
  list.forEach((l,i)=>{BABYLON.Quaternion.RotationYawPitchRollToRef(l.a||0,0,0,q);BABYLON.Matrix.ComposeToRef(V3(l.s,l.s*(l.sy||1),l.s),q,V3(l.x,l.h,-l.y),mt);mt.copyToArray(M,i*16);});
  const mk=(p,n,c,ix,uv,mat)=>{if(!ix.length)return;const m=new BABYLON.Mesh('stamp',GL.scene),vd=new BABYLON.VertexData(),col=new Float32Array(c.length);
    for(let k=0;k<c.length/4;k++){col[k*4]=c[k*4]*t[0];col[k*4+1]=c[k*4+1]*t[1];col[k*4+2]=c[k*4+2]*t[2];col[k*4+3]=sw?1-(o.foot?clamp(p[k*3+1]/top,0,1):swayOf(p[k*3+1],top))*sw:1;}
    vd.positions=p;vd.normals=n;vd.colors=col;vd.indices=ix;if(uv)vd.uvs=uv;vd.applyToMesh(m);m.hasVertexAlpha=false;m.material=mat;m.receiveShadows=!!o.recv;
    m.thinInstanceSetBuffer('matrix',M,16,true);m.thinInstanceRefreshBoundingInfo(false);m.freezeWorldMatrix();out.push(m);};
  const rm=o.mat;mk(pr.p,pr.n,pr.c,pr.i,null,rm?rm.solid:GL.mats.solid);if(pr.leaf)mk(pr.leaf.p,pr.leaf.n,pr.leaf.c,pr.leaf.i,pr.leaf.u,rm?rm.leaf:leafMat());
  return out;
}
// a far tree: a few simple shapes in the same colours
const farProto=kind=>protoOf('far'+kind,()=>kind==='pine'?[shp(cyl(24,5,7,5),'#5a4030',0,10,0),shp(cyl(44,18,62,7),'#2c5f3c',0,36,0),shp(cyl(54,0,42,7),'#3f7846',0,76,0)]
  :kind==='palm'?[shp(cyl(78,6,10,5),'#7c5d3e',0,39,0),shp(sph(1,6),'#658f3c',0,82,0,{s:[84,26,84]})]
  :kind==='acacia'?[shp(cyl(44,6,10,5),'#6b5238',0,20,0),shp(sph(1,6),'#7f9440',0,64,0,{s:[92,24,76]})]
  :[shp(cyl(44,7,12,5),'#6b4e34',0,20,0),shp(ico(27,1),'#4f7d34',-9,62,4),shp(ico(25,1),'#63913c',12,72,-5)],true);

/* where everything grows: one seeded roll, so the land is the same every time */
function plantLand(){
  const C=560,cells=new Map(),R=mulberry(20261231),W=OW.wadi,put=(kind,x,y,s,o={})=>{if(OW.real&&!(kind=OW.real.kind(kind,x,y))){R();R();return false;}const k=Math.floor(x/C)+','+Math.floor(y/C);(cells.get(k)||cells.set(k,{x:(Math.floor(x/C)+.5)*C,y:(Math.floor(y/C)+.5)*C,by:{}}).get(k)).by[kind]=(cells.get(k).by[kind]||[]).concat({x,y,s,a:R()*TAU,sy:.92+R()*.2,h:heightAt(x,y)-(o.sink||2)-(OW.real?OW.real.sink(kind,x,y,s):0)});};
  const tree=(kind,x,y,s)=>{if(put(kind,x,y,s)===false)return;addSolid({x,y,r:(kind==='oak'?8:6.5)*s,top:90*s});};
  const rock=(kind,x,y,s)=>{if(put(kind,x,y,s,{sink:3})===false)return;if(s>.55)addSolid({x,y,r:19*s,top:22*s,stand:true});};
  // the village keeps its own trees and bushes where they were
  for(const t of MAP.trees){if(Math.abs(t.x-576)<66&&t.y<120)continue;tree(t.kind,t.x,t.y,1.12);}
  for(const b of MAP.bushes)put('bush',b.x,b.y,1.1);
  const clear=(x,y,m)=>nearLine(OW.forest,x,y).d>m&&nearLine(OW.trail,x,y).d>m*.75&&Math.hypot(x-OW.clearing.x,y-OW.clearing.y)>OW.clearing.r+m*.3&&Math.hypot(x-OW.hill.x,y-OW.hill.y)>130&&Math.hypot(x-560,y+1090)>150+m;
  // the forest, thick; the meadows between, thin
  for(let y=-2700;y<1700;y+=92)for(let x=-800;x<3950;x+=92){
    const tx=x+(R()-.5)*74,ty=y+(R()-.5)*74,s=Math.hypot(...slopeAt(tx,ty,20)),q=R(),k=R();
    if(villageOut(tx,ty)<70||s>.95||!clear(tx,ty,68))continue;
    const f=smooth(-240,-480,ty)*(1-smooth(1150,1560,tx)),dry=dryAt(tx,ty),dw=nearLine(W,tx,ty).d;
    if(dw<230&&tx>1000)continue;
    if(q<f*.6)tree(k<.55?'pine':'oak',tx,ty,1.3+R()*.75);
    else if(q<.1&&dry<.4)tree(k<.75?'oak':'palm',tx,ty,1.15+R()*.5);
    else if(q<.075&&dry>=.4)tree(k<.7?'acacia':'palm',tx,ty,1+R()*.5);
    else if(q>.965)rock(dry>.4?'rockw':'rockm',tx,ty,.6+R()*1.2);
    else if(q>.93)put(dry>.4?'shrub':'bush',tx,ty,1+R()*.5);}
  // the wadi bed: palms along the water, boulders fallen from the cliffs
  for(let i=0;i<150;i++){const x=1300+R()*2150,a=nearLine(W,x,420),side=R()<.5?-1:1,off=70+R()*95,y=a.y+side*off,q=R();
    if(Math.abs(x-2350)<130&&side<0)continue;if(Math.hypot(...slopeAt(x,y,18))>.7||nearLine(W,x,y).d<62)continue;
    if(Math.hypot((x-OW.spring.x)/(OW.spring.rx+30),(y-OW.spring.y)/(OW.spring.ry+30))<1)continue;
    if(q<.34)tree(q<.27?'palm':'acacia',x,y,1.05+R()*.45);else if(q<.72)rock('rockw',x,y,.45+R()*1.15);else put(q<.86?'reeds':'shrub',x,y,.9+R()*.6);}
  for(let i=0;i<16;i++){const a=i/16*TAU,S=OW.spring;if(Math.cos(a)<-.75)continue;const x=S.x+Math.cos(a)*(S.rx+34),y=S.y+Math.sin(a)*(S.ry+32);if(i%3)put('reeds',x,y,1+R()*.5);else tree('palm',x,y,1.25+R()*.3);}
  // grass and flowers, only where the earth is green
  for(let i=0;i<(GL.coarse?5200:8600);i++){const x=mix(-560,2500,R()),y=mix(-2350,1250,R()),d=dryAt(x,y),q=R();if(d>.5||MAP.onAnyPath(x,y,10)||!clear(x,y,34)&&q>.2)continue;
    if(MAP.houses.some(h=>x>h.x-8&&x<h.x+h.w+8&&y>h.base-126&&y<h.base+14))continue;put(q<.06?'flower':q<.55?'grass':'grassb',x,y,.8+R()*.6,{sink:.5});}
  for(let i=0;i<700;i++){const x=mix(1300,3600,R()),y=mix(-500,1000,R());if(dryAt(x,y)<.55||nearLine(W,x,y).d<46)continue;put('wheat',x,y,.6+R()*.6,{sink:.5});}
  const def={pine:v=>[pineProto(v),.8],oak:v=>[oakProto(v),.8],palm:v=>[palmProto(v),1],acacia:v=>[acaciaProto(v),.8],bush:v=>[bushProto(v),.5],shrub:v=>[tuftProto('shrub',v),.5],reeds:v=>[tuftProto('reeds',v),.7],
    rockw:v=>[rockProto('wadi',v),0],rockm:v=>[rockProto('mossrock',v),0],grass:()=>[grassProto(0),.9],grassb:()=>[grassProto(1),.9],flower:()=>[grassProto(2),.9],wheat:()=>[grassProto(3),.9]};
  if(OW.real)OW.real.defs(def);
  let v=0;const FL=[[1,1,1],[1,.86,.36],[.98,.5,.62],[.74,.62,1]];
  for(const c of cells.values()){c.near=[];c.far=[];c.small=[];v++;
    const fo=smooth(-240,-500,c.y),gr=[mix(.62,.45,fo),mix(.75,.58,fo),mix(.34,.28,fo)];
    for(const k in c.by){const [pr,sw,mat]=def[k](v),L=c.by[k],small=/grass|flower|wheat/.test(k);
      const ms=stampMesh(pr,L,{sway:sw,foot:small,recv:small||/rock/.test(k),tint:k==='flower'?FL[v%4]:k==='wheat'?[.92,.78,.48]:small&&!k.endsWith('R')?gr:null,mat});
      (small?c.small:c.near).push(...ms);if(/pine|oak|palm|acacia/.test(k)){const f=OW.real&&OW.real.far(k,v);c.far.push(...(f?stampMesh(f[0],L,{mat:f[2]}):stampMesh(farProto(k),L)));}else if(/rock/.test(k))c.far.push(...stampMesh(pr.lite||pr,L,{mat}));}
    for(const m of c.near)m.__cast=1;SCN.cells.push(c);delete c.by;}
}
/* a building made at the origin and set down on the land */
function setDown(x,y,build,cast=true,h){const g=new Geo();build(g);const ms=g.finish(false);h=h??heightAt(x,y);for(const m of ms){m.unfreezeWorldMatrix();m.position.set(x,h,-y);m.computeWorldMatrix(true);m.freezeWorldMatrix();m.refreshBoundingInfo();if(cast)SCN.cast.push({m,x,y});}return ms;}

function buildVillage(){
  const sc={id:'village'},own=[];
  for(const h of MAP.houses){const g=new Geo();omaniHouse(g,h,112,sc);const zb=-h.base+112,cx=h.x+h.w/2;
    // the back wall, which the first game never showed: small high windows and roof spouts
    for(const k of [.25,.5,.75]){g.box(h.x+h.w*k,40,zb+.6,14,20,1.8,'#2a1a10');g.box(h.x+h.w*k,37,zb+1.4,19,3,3,'#7a5230');}
    for(const sx of [h.x-.6,h.x+h.w+.6]){g.box(sx,34,zb-56,1.8,22,18,'#2a1a10');g.box(sx,34,zb-61,2.6,22,8,h.trim);g.box(sx,34,zb-51,2.6,22,8,h.trim);}
    g.box(cx,h.wallH,zb-2,h.w,8,4,'#dcc096','#e8d2aa');
    for(const m of g.finish(false))SCN.cast.push({m,x:cx,y:h.base-56});
    addSolid({x:h.x,y:h.base-112,w:h.w,h:112,top:h.wallH+10,stand:true,wall:true,base:0});}
  const g=new Geo();
  for(const l of MAP.lamps){g.add(lampProto(),l.x,0,-l.y,0,1.05);addSolid({x:l.x,y:l.y,r:5,top:66});}
  for(const b of MAP.benches){g.add(benchProto(),b.x,0,-b.y+5,0,1.05);addSolid({x:b.x-22,y:b.y-13,w:44,h:15,top:13,stand:true});}
  for(const b of MAP.barrels){g.add(barrelProto(),b.x,0,-b.y+4,0,1.05);addSolid({x:b.x,y:b.y-4,r:10,top:25,stand:true});}
  for(const c of MAP.crates){g.add(crateProto(),c.x,0,-c.y+4,0,1.05);addSolid({x:c.x-13,y:c.y-15,w:26,h:24,top:19,stand:true});}
  // the fences, low enough to jump
  for(const [a,b] of MAP.fences){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/38));if(a[1]===792&&b[1]===792){continue;}
    for(let i=0;i<=n;i++)g.box(mix(a[0],b[0],i/n),0,-mix(a[1],b[1],i/n),5.4,25,5.4,'#6f4a2b','#57381f');
    const hz=a[1]===b[1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;for(const y of [8.5,16])g.box(mx,y,-my,hz?L:2.4,3.4,hz?2.4:L,'#9a6a3d','#bd8e58');
    addSolid(hz?{x:a[0],y:a[1]-4,w:L,h:8,top:24}:{x:a[0]-4,y:Math.min(a[1],b[1]),w:8,h:L,top:24});}
  // the falaj's stone channel; a hop takes you over
  const F=MAP.falaj;for(const x of [F.x-1,F.x+F.w+1])g.box(x,0,-(F.y+F.h/2),5,7,F.h,'#b8ab94','#cfc3ab');
  addSolid({x:F.x-2,y:F.y,w:F.w+4,h:F.h,top:8,stand:true});
  for(const m of g.finish(false))SCN.cast.push({m,x:576,y:440});
  // names on the two ways out
  const post=(x,y,a)=>{setDown(x,y,q=>{q.box(0,0,0,5,52,5,'#6b4a2b');q.box(0,36,-3,44,13,3,'#a8834e','#c9a46a');q.box(0,20,-3,36,11,3,'#8a6238','#b89058');});addSolid({x,y,r:5,top:50});};
  post(638,-10);post(1236,392);
  const list=[];OW.fountain=buildFountain(MAP.fountain,list);for(const m of list)if(m.name==='fstone'){SCN.cast.push({m,x:576,y:436});}
  // the plaza is walked round from every side now: the basin a true circle
  OW.fountain.root.scaling.z=1;addSolid({x:MAP.fountain.x,y:MAP.fountain.y,r:68,top:16,stand:true});addSolid({x:MAP.fountain.x,y:MAP.fountain.y,r:17,top:62});
  const w=MB().CreateGround('falaj',{width:F.w-3,height:F.h},GL.scene);w.position.set(F.x+F.w/2,4.4,-(F.y+F.h/2));w.material=OW.real?OW.real.water('falaj',[0,26]):waterMat('#4f9fb8',.8,.6);if(OW.real)OW.fountain.water.material=OW.fountain.bowl.material=OW.real.water('fountain',[2,1],[MAP.fountain.x,MAP.fountain.y]);w.freezeWorldMatrix();
}
function buildLandmarks(){
  const C=OW.clearing,H=OW.hill,S=OW.spring;
  // the stone of light in the heart of the forest
  setDown(C.x,C.y-70,g=>{g.add(rockProto('mossrock',1),0,-3,0,0,1.5,2.7,1.5);g.add(rockProto('mossrock',2),26,-3,10,1,.7);g.add(rockProto('mossrock',0),-30,-3,4,2,.6);});addSolid({x:C.x,y:C.y-70,r:30,top:90});
  const star=protoMesh(makeProto([shp(cyl(5,16,16,5),'#ffe9a0',0,0,0,{r:[Math.PI/2,0,0]})],true),'star'),sm=new BABYLON.StandardMaterial('star',GL.scene);sm.disableLighting=true;sm.emissiveColor=new BABYLON.Color3(1,.92,.55);star.material=sm;star.position.set(C.x,heightAt(C.x,C.y-70)+100,-(C.y-70));SCN.spin.push(star);
  for(let i=0;i<8;i++){const a=i/8*TAU+.4,x=C.x+Math.cos(a)*132,y=C.y+Math.sin(a)*126;if(Math.sin(a)>.75)continue;setDown(x,y,g=>g.add(rockProto('mossrock',i),0,-3,0,a,.62,1.5,.62));addSolid({x,y,r:13,top:30});}
  // the watch tower on the hill, seen from everywhere
  const st='#c9a46e',sl='#e0c08a';setDown(H.x,H.y,g=>{g.add(protoOf('owtower',()=>[shp(cyl(150,64,82,16),st,0,72,0),shp(cyl(9,76,72,16),sl,0,150,0),shp(cyl(5,86,86,16),'#a8834f',0,1,0),...[0,1,2,3,4,5,6,7,8,9].map(i=>shp(boxm(12,13,8),sl,Math.sin(i/10*TAU)*33,161,Math.cos(i/10*TAU)*33,{r:[0,i/10*TAU,0]})),
    shp(boxm(24,44,4),'#4a2f1b',0,22,-39.5,{r:[.07,0,0]}),shp(boxm(30,5,6),sl,0,46,-39,{r:[.07,0,0]}),shp(boxm(7,20,3),'#2a1a10',0,92,-35.5),shp(boxm(3,20,7),'#2a1a10',35.5,92,0),shp(boxm(3,20,7),'#2a1a10',-35.5,92,0),shp(boxm(7,20,3),'#2a1a10',0,92,35.5),
    shp(cyl(56,2.4,3,6),'#6b4a2b',0,180,0),shp(boxm(30,16,1.4),'#a8322a',16,198,0)],true),0,0,0);});addSolid({x:H.x,y:H.y,r:42,top:160,wall:true});
  // the spring, and the falaj that runs from it down the wadi
  const base=heightAt(S.x,S.y),pool=MB().CreateDisc('spring',{radius:1,tessellation:40},GL.scene);pool.rotation.x=Math.PI/2;pool.scaling.set(S.rx,S.ry,1);pool.position.set(S.x,base+5,-S.y);pool.material=OW.real?OW.real.water():waterMat('#4f9fb8',.82,1.2);pool.freezeWorldMatrix();OW.pool=pool;
  if(OW.real)OW.real.spring(S,base);else setDown(S.x,S.y,g=>{for(let i=0;i<22;i++){const a=i/22*TAU;g.add(rockProto('wadi',i),Math.cos(a)*(S.rx+5),-3,-Math.sin(a)*(S.ry+5),i*1.7,.4+h2(i,3)*.2);}},true,base);
  const L=[];for(let x=S.x-S.rx+4;x>1420;x-=26){const a=nearLine(OW.wadi,x,420);L.push([x,a.y+58+16*Math.sin(x/120)]);}
  const p=[],u=[],n=[],ix=[],kp=[],kn=[],kc=[],ki=[],W=13;L.forEach((q,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),sx=-(b[1]-a[1])/l,sy=(b[0]-a[0])/l,h=Math.max(...[-1,0,1].map(k=>heightAt(q[0]+sx*W*k,q[1]+sy*W*k)))+1.6;
    for(const k of [-1,1]){p.push(q[0]+sx*W*k,h,-(q[1]+sy*W*k));n.push(0,1,0);u.push(i*.5,k*.4+.5);}
    if(i<L.length-1)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
    for(const k of [-1,1]){const b0=kp.length/3,c=hex3((i+k)%2?'#b8ab94':'#a89a82');for(const [o,e] of [[W-1,-7],[W-1,3.4],[W+6,3.4],[W+6,-7]]){kp.push(q[0]+sx*o*k,h+e,-(q[1]+sy*o*k));kn.push(sx*k*(o===W-1?-.4:.4),.9,-sy*k*(o===W-1?-.4:.4));kc.push(...c,1);}
      if(i<L.length-1)for(let e=0;e<3;e++)ki.push(b0+e,b0+e+1,b0+e+8,b0+e+1,b0+e+9,b0+e+8);}});
  const mesh=(P,N,U,C2,I,mat)=>{const m=new BABYLON.Mesh('falajbed',GL.scene),vd=new BABYLON.VertexData();vd.positions=P;vd.normals=N;if(U)vd.uvs=U;if(C2)vd.colors=C2;vd.indices=I;vd.applyToMesh(m);m.hasVertexAlpha=false;m.material=mat;m.receiveShadows=true;m.freezeWorldMatrix();return m;};
  const wm=OW.real?OW.real.water('run',[-30,0]):waterMat('#4f9fb8',.85,1);mesh(p,n,u,null,ix,wm);mesh(kp,kn,null,kc,ki,OW.real?OW.real.stone():GL.mats.solid);
}
/* near cells in full, far ones as simple shapes, the farthest not at all; only what is near throws a shadow */
let scnAt=[1e9,1e9],scnQ=null;
function sceneryTick(force){
  const x=GL.tgt.x,y=GL.tgt.y;const slow=OW.real&&OPT.quality!=='saver'&&(GL.auto||1)<.7,qk=OPT.quality+(slow?'-':'');if(!force&&scnQ===qk&&Math.hypot(x-scnAt[0],y-scnAt[1])<70)return;scnAt=[x,y];scnQ=qk;      // a phone that has had to drop pixels twice gets a shorter view of full detail as well
  const sv=OPT.quality==='saver',N=sv?620:slow?700:GL.coarse?880:1250,Gd=sv?430:slow?480:GL.coarse?650:850,Ld=sv||slow?330:GL.coarse?520:850,cast=[];
  for(const c of SCN.cells){const d=Math.hypot(Math.max(0,Math.abs(c.x-x)-280),Math.max(0,Math.abs(c.y-y)-280)),near=d<N-280,far=!near&&d<(sv?2300:3600);
    if(c.st!==(near?2:far?1:0)){c.st=near?2:far?1:0;for(const m of c.near)m.setEnabled(near);for(const m of c.far)m.setEnabled(far);}
    const g=d<Gd-280;if(c.gr!==g){c.gr=g;for(const m of c.small)m.setEnabled(g);}
    if(d<300)cast.push(...c.near);}
  for(const o of SCN.lod){const n=Math.hypot(o.x-x,o.y-y)<Ld;if(o.n!==n){o.n=n;o.full.setEnabled(n);o.lite.setEnabled(!n);}}
  for(const o of SCN.cast)if(Math.hypot(o.x-x,o.y-y)<800&&o.m.isEnabled())cast.push(o.m);
  if(GL.casters)for(const m of GL.casters)if(!m.isDisposed())cast.push(m);
  GL.sg.getShadowMap().renderList=cast;
}
