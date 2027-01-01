// أشياء قاعة المرايا بالمجسّمات: الأقنعة التي عليها وجه ناصر، والشعاع ومراياه، والزجاج الطويل، وباب المقبضين، وصالة الوجوه، ونول عائشة
'use strict';

const MC={st:'#8a9cd8',st2:'#c4d2f6',dk:'#242c66',dk2:'#3c4890',gold:'#ffcf5a',gold2:'#c8903a',ice:'#a8dcff',ice2:'#eaf8ff',pink:'#ff9ab8',vio:'#a890e8',warm:'#ffdf9a',wood:'#8a5a38',wood2:'#c8925a'};
const PCOL=['#ffcf5a','#ff9ab8','#8fe8d0'];
/* =========================================================
   NASSER'S FACE, WORN: a curved oval of glass with his picture in it and a gold rim, hung on the creature's own head
   ========================================================= */
// for each body: where the mask sits from the head bone [forward, up], how big, how far it tips
const FACE_AT={sultan:[22,12,1.5,0],diva:[13,9,1.1,0],hoarder:[24,4,1.35,0],fangqueen:[26,2,1.15,-.25],shade:[15,8,1.25,0],watcher:[18,8,1.5,0],lethe:[22,6,1.35,-.1],throne:[26,26,1.7,0]};
const faceImg=(()=>{const i=new Image();i.src=FACE_PIC;return i;})();
function faceMat(){
  const S=GL.scene;if(GL.faceMat&&GL.faceMat.getScene()===S)return GL.faceMat;const keep=GL.matSink;GL.matSink=null;
  const t=new BABYLON.DynamicTexture('facepic',{width:192,height:192},S,true),m=new BABYLON.StandardMaterial('facepic',S),put=()=>{const g=t.getContext(),q=g.createLinearGradient(0,0,0,192);q.addColorStop(0,'#dff2ff');q.addColorStop(1,'#4a6ac0');g.fillStyle=q;g.fillRect(0,0,192,192);g.drawImage(faceImg,0,0);g.fillStyle='rgba(120,190,255,.16)';g.fillRect(0,0,192,192);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=7;g.beginPath();g.moveTo(40,92);g.lineTo(96,22);g.stroke();g.lineWidth=3;g.beginPath();g.moveTo(52,98);g.lineTo(108,28);g.stroke();t.update(true);};
  if(faceImg.complete&&faceImg.width)put();else faceImg.addEventListener('load',()=>{if(GL.faceMat===m)put();},{once:true});
  m.diffuseTexture=t;m.diffuseColor=new BABYLON.Color3(.3,.3,.3);m.emissiveColor=new BABYLON.Color3(.95,.95,1);m.specularColor=new BABYLON.Color3(.2,.2,.25);m.backFaceCulling=false;GL.matSink=keep;return GL.faceMat=m;
}
function faceDome(){   // the front of an egg, its picture laid straight on
  const m=new BABYLON.Mesh('facemask',GL.scene),v=new BABYLON.VertexData(),p=[],u=[],ix=[],R=7,N=26;p.push(4.6,0,0);u.push(.53,.45);
  for(let r=1;r<=R;r++)for(let i=0;i<N;i++){const a=i/N*TAU,k=r/R;p.push(4.6*(1-k*k),12.4*k*Math.sin(a),10.4*k*Math.cos(a));u.push(.53+.30*k*Math.cos(a),.46+.36*k*Math.sin(a));}
  for(let i=0;i<N;i++)ix.push(0,1+i,1+(i+1)%N);for(let r=0;r<R-1;r++)for(let i=0;i<N;i++){const a=1+r*N+i,b=1+r*N+(i+1)%N;ix.push(a,a+N,b,b,a+N,b+N);}
  const n=[];BABYLON.VertexData.ComputeNormals(p,ix,n);v.positions=p;v.indices=ix;v.normals=n;v.uvs=u;v.applyToMesh(m);return m;
}
function wearFace(M,g0,kind){
  const A=FACE_AT[kind],h=g0.getDescendants(false).find(n=>n.name==='mon_head');if(!A||!h)return;const t=new BABYLON.TransformNode('facehang',GL.scene);t.parent=h;t.position.set(A[0],A[1],0);t.rotation.z=A[3];t.scaling.setAll(A[2]);
  const f=faceDome();f.parent=t;f.material=faceMat();const r=MB().CreateTorus('facerim',{diameter:1,thickness:.13,tessellation:30},GL.scene);r.parent=t;r.rotation.z=Math.PI/2;r.scaling.set(25.6,9,21.6);r.material=rigTintMat(MC.gold);
  for(const q of [f,r]){q.receiveShadows=false;q.alwaysSelectAsActiveMesh=true;M.meshes.push(q);}glCast(f);
}

/* ---------- a standing mirror's glass: painted sky with two gleams; the same picture for every mirror in the hall ---------- */
function glassMat(){
  const S=GL.scene;if(GL.glassM&&GL.glassM.getScene()===S)return GL.glassM;const keep=GL.matSink;GL.matSink=null;
  const t=new BABYLON.DynamicTexture('mglass',{width:128,height:256},S,true),g=t.getContext(),q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,'#f2fbff');q.addColorStop(.35,'#8fc8f6');q.addColorStop(.62,'#4a6ac8');q.addColorStop(1,'#2a2e7a');g.fillStyle=q;g.fillRect(0,0,128,256);
  g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<26;i++){const x=(i*47)%128,y=(i*71)%120;g.fillRect(x,y,1.6,1.6);}g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=13;g.beginPath();g.moveTo(-10,150);g.lineTo(110,0);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(14,166);g.lineTo(138,10);g.stroke();t.update(true);
  const m=new BABYLON.StandardMaterial('mglass',S);m.diffuseTexture=t;m.disableLighting=true;m.emissiveColor=new BABYLON.Color3(.92,.92,.96);m.backFaceCulling=false;GL.matSink=keep;return GL.glassM=m;
}
function paneMat(){const S=GL.scene;if(GL.paneM&&GL.paneM.getScene()===S)return GL.paneM;const keep=GL.matSink;GL.matSink=null;const m=new BABYLON.StandardMaterial('mpane',S);m.disableLighting=true;m.emissiveColor=col3('#9ad0ff');m.alpha=.2;m.backFaceCulling=false;GL.matSink=keep;return GL.paneM=m;}
function gvTex(m,mat,x,y,z,vis,anim){m.material=mat;m.position.set(x,y,z);W3.own.push(m);W3.dyn.push({m,vis,anim});return m;}
const bar3=(a,b,r,c)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);return shp(cyl(L,r,r,7),c,(a[0]+b[0])/2,(a[1]+b[1])/2,a[2]||0,{r:[0,0,-Math.atan2(dx,dy)]});};
// an oval frame standing on two feet: v picks the crown on top
const frameIt=(v,w,h,y)=>[shp(tor(1,.09,36),MC.gold,0,y,0,{r:[Math.PI/2,0,0],s:[w,5,h]}),shp(tor(1,.05,36),MC.gold2,0,y,-2,{r:[Math.PI/2,0,0],s:[w*.9,4,h*.92]}),...[-1,1].flatMap(s=>[shp(cyl(16,5,7,8),MC.gold2,s*w*.3,6,0,{r:[0,0,s*.3]}),shp(sph(1,8),MC.gold,s*w*.5,y,0,{s:[9,9,9]}),shp(sph(1,8),MC.gold2,s*w*.38,y+h*.36,0,{s:[7,7,7]})]),
  ...(v===0?[shp(cyl(20,0,9,6),MC.gold,0,y+h/2+9,0),...[-1,1].map(s=>shp(cyl(14,0,7,6),MC.gold2,s*10,y+h/2+4,0,{r:[0,0,-s*.5]}))]:v===1?[shp(sph(1,10),MC.ice,0,y+h/2+7,0,{s:[13,13,9]}),shp(tor(18,3,18),MC.gold,0,y+h/2+7,0,{r:[Math.PI/2,0,0]})]:[-2,-1,0,1,2].map(i=>shp(sph(1,7),i%2?MC.gold2:MC.gold,i*7,y+h/2+5-Math.abs(i)*2.4,0,{s:[8,8,7]})))];
BLD3.loom=(f,at)=>{
  const z=-f.y;gvMesh(f,[shp(cyl(4,104,112,16),MC.dk2,0,2,0),shp(cyl(2,92,98,16),'#8a6a9a',0,4.5,0)]);
  gvMesh(f,[...[-1,1].flatMap(s=>[shp(boxm(6,72,7),MC.wood,s*30,40,8),shp(boxm(8,5,34),MC.wood,s*30,7,4)]),shp(cyl(68,6,6,8),MC.wood2,0,74,8,{r:[0,0,Math.PI/2]}),shp(cyl(64,5,5,8),MC.wood2,0,16,8,{r:[0,0,Math.PI/2]}),...Array.from({length:11},(_,i)=>shp(cyl(58,.9,.9,4),'#fff4e0',-25+i*5,45,8)),
    ...[0,1,2,3,4].map(i=>shp(boxm(54,5.4,2.4),['#c8405a','#ffcf5a','#3a62c0','#f2f0ff','#2a9a8a'][i],0,20+i*5.4,8)),shp(boxm(26,10,12),MC.wood,0,9,-18),shp(cyl(3,24,24,12),MC.pink,0,15,-18)],at(1));
  gvMesh(f,[-1,1].flatMap(s=>[shp(cyl(12,13,16,10),'#c89a6a',s*44,10,-14),...[0,1,2].map(i=>shp(sph(1,8),[MC.pink,MC.gold,MC.ice][(i+(s>0?1:0))%3],s*44+Math.cos(i*2.1)*4,18,-14+Math.sin(i*2.1)*4,{s:[9,9,9]}))]),at(2));
  gvMesh(f,[...[-1,1].flatMap(s=>[-1,1].map(q=>shp(cyl(96,4,5,6),MC.wood,s*48,48,q*30))),...[-2,-1,0,1,2].map(i=>shp(boxm(21,2.4,76),['#c8405a','#fff4e0','#3a62c0','#ffcf5a','#2a9a8a'][i+2],i*21,97+4*Math.cos(i),0,{r:[0,0,-i*.05]}))],at(3));
  gvMesh(f,[-1,1].flatMap(s=>Array.from({length:4},(_,i)=>shp(boxm(8,22,1.6),[MC.pink,MC.gold,MC.ice,MC.vio][i],s*(14+i*10),80,-32,{r:[.06,0,0]}))).concat([shp(cyl(100,1.4,1.4,5),MC.wood,0,91,-32,{r:[0,0,Math.PI/2]})]),at(4));
  const m=gvGlow(MB().CreatePolyhedron('lm',{type:1,size:7},GL.scene),MC.ice2,f.x,116,z,null,at(5),t=>{m.rotation.y=t;m.position.y=116+Math.sin(t*1.6)*3;});
};
Object.assign(MARSH3D,{
  mframe(f,geo,z){gvMesh(f,frameIt(f.v,62*f.s,98*f.s,62*f.s));const g=gvTex(MB().CreateDisc('mg',{radius:.5,tessellation:30},GL.scene),glassMat(),f.x,62*f.s,z+1,null,null);g.scaling.set(58*f.s,94*f.s,1);},
  orb18(f,geo,z){const c=[MC.ice,MC.pink,MC.gold,MC.vio][Math.abs(f.x|0)%4],g=gvGlow(MB().CreateSphere('o8',{diameter:9,segments:8},GL.scene),c,f.x,52,z,null,null,t=>{g.position.y=52+Math.sin(t*1.2+f.x)*6;});geo.add(protoOf('mcorb',()=>[shp(cyl(5,18,22,8),MC.dk2,0,2.5,0),shp(cyl(26,4,7,8),MC.st,0,18,0),shp(cyl(4,16,8,10),MC.gold2,0,32,0)],true),f.x,0,z,0,1);},
  moon18(f,geo,z){gvMesh(f,[shp(cyl(8,44,50,12),MC.dk2,0,4,0),shp(cyl(24,16,26,10),MC.st,0,18,0),shp(cyl(8,36,18,12),MC.gold2,0,33,0)]);const g=gvGlow(MB().CreateSphere('mo',{diameter:24,segments:12},GL.scene),'#fff6d8',f.x,48,z,null,null,t=>{g.scaling.setAll(1+.05*Math.sin(t*2));});const d=gvGlow(MB().CreateDisc('md',{radius:70,tessellation:30},GL.scene),MC.warm,f.x,2.4,z);d.rotation.x=Math.PI/2;d.visibility=.16;},
  win18(f,geo,z){gvMesh(f,[shp(boxm(60,10,26),MC.dk2,0,5,0),shp(boxm(54,70,12),MC.st,0,44,4),shp(cyl(12,54,54,20),MC.st,0,79,4,{r:[Math.PI/2,0,0]}),shp(boxm(60,5,18),MC.gold2,0,80,4)]);const g=gvGlow(MB().CreateDisc('wg',{radius:20,tessellation:26},GL.scene),MC.warm,f.x,52,z-3,null,null,t=>{const k=F18('light')||LIT.win;g.visibility=k?.95:.18+.06*Math.sin(t*2);});gvMesh(f,[shp(boxm(3,40,3),MC.gold2,0,52,-4),shp(boxm(40,3,3),MC.gold2,0,52,-4),shp(tor(42,4,26),MC.gold,0,52,-3,{r:[Math.PI/2,0,0]})]);},
  crys18(f,geo,z){gvMesh(f,[shp(cyl(6,24,28,8),MC.dk2,0,3,0),shp(cyl(10,10,16,8),MC.st,0,10,0)]);const lit=()=>LIT.on.includes(f.v)||F18('light'),a=gvGlow(MB().CreatePolyhedron('cr',{type:1,size:9},GL.scene),PCOL[f.v],f.x,34,z,null,lit,t=>{a.rotation.y=t*1.4;a.scaling.set(1,1.6,1);}),b=gvGlow(MB().CreatePolyhedron('cs',{type:1,size:9},GL.scene),'#5a68a8',f.x,34,z,null,()=>!lit());b.scaling.set(1,1.6,1);const d=gvGlow(MB().CreateDisc('ct',{radius:36,tessellation:24},GL.scene),PCOL[f.v],f.x,2.4,z,null,lit);d.rotation.x=Math.PI/2;d.visibility=.25;},
  turn18(f,geo,z){gvMesh(f,[shp(cyl(5,38,42,14),MC.dk2,0,2.5,0),shp(tor(38,3,26),MC.gold2,0,5,0)]);
    const m=gvMesh(f,[shp(cyl(14,6,9,8),MC.gold2,0,12,0),shp(boxm(50,38,5),MC.gold2,0,37,0),shp(boxm(10,8,8),MC.gold,0,58,0)]),g=[-1,1].map(s=>{const p=MB().CreatePlane('tg',{width:44,height:32},GL.scene);p.material=glassMat();p.parent=m;p.position.set(0,37,s*2.9);return p;});void g;
    W3.dyn.push({m,anim:()=>{const w=LIT.m[f.v]?Math.PI/4:-Math.PI/4;const d=w-m.rotation.y;m.rotation.y+=d*.18;}});
    // '/' on the map climbs to the right; the thread shows which one turns with it
    for(const k of LT18[f.v])if(k!==f.v){const [c,r]=LM18[k],x=GX18(c),y=GY18(r),L=Math.hypot(x-f.x,y-f.y),t=gvGlow(MB().CreateBox('th',{width:L-44,height:1,depth:2},GL.scene),'#dfe8fa',(x+f.x)/2,3.4,-(y+f.y)/2,null,()=>!F18('light'));t.rotation.y=Math.atan2(y-f.y,x-f.x);t.visibility=.5;}
    const h=gvGlow(tor(54,2.4,28),MC.ice,f.x,4,z,null,()=>!F18('light')&&F18('camp'),t=>{h.visibility=.35+.25*Math.sin(t*3+f.v);});},
  beam18(f,geo,z){for(let i=0;i<8;i++){const c=gvGlow(MB().CreateBox('bm',{size:1},GL.scene),'#fff2c0',0,38,0,null,()=>!!LIT.seg[i],t=>{const s=LIT.seg[i];if(!s)return;c.position.set((s[0]+s[2])/2,38,-(s[1]+s[3])/2);const w=3.4+.6*Math.sin(t*8+i);c.scaling.set(Math.abs(s[2]-s[0])+w,w,Math.abs(s[3]-s[1])+w);}),d=gvGlow(MB().CreateBox('bg',{size:1},GL.scene),MC.warm,0,2.2,0,null,()=>!!LIT.seg[i],()=>{const s=LIT.seg[i];if(!s)return;d.position.set((s[0]+s[2])/2,2.2,-(s[1]+s[3])/2);d.scaling.set(Math.abs(s[2]-s[0])+15,.4,Math.abs(s[3]-s[1])+15);});d.visibility=.2;}},
  glass18(f,geo,z){const y0=AR18.y0-22,y1=AR18.y1+22,L=y1-y0,w=GL18*2-AR18.x0-GL18+22,whole=()=>!F18('glass');
    // her room: a lower, darker floor with a low wall about it
    gvMesh(f,[shp(boxm(w,2.4,L),MC.dk,w/2,1.2,0),...[-1,1].map(s=>shp(boxm(w+14,26,12),MC.dk2,w/2,13,s*(L/2))),...[-1,1].map(s=>shp(boxm(w+14,5,16),MC.gold2,w/2,28,s*(L/2))),shp(boxm(12,26,L),MC.dk2,w,13,0),shp(boxm(16,5,L),MC.gold2,w,28,0),...Array.from({length:30},(_,i)=>shp(boxm(36,.8,36),i%2?'#2c3678':'#323e86',24+(i%5)*50,2.8,-L/2+50+Math.floor(i/5)*88))]);
    const dark=gvGlow(MB().CreateGround('dk',{width:w,height:L},GL.scene),'#0a0c2c',f.x+w/2,30,z,null,()=>!F18('light'));dark.visibility=.82;
    gvMesh(f,[...[-1,0,1].map(s=>shp(boxm(12,126,12),MC.gold2,0,63,s*(L/2))),shp(boxm(9,9,L),MC.gold,0,124,0),shp(boxm(9,6,L),MC.gold2,0,3,0),...[-1,1].map(s=>shp(cyl(26,0,14,6),MC.gold,0,138,s*(L/2)))]);
    const p=gvTex(MB().CreatePlane('gl',{width:L,height:118},GL.scene),paneMat(),f.x,62,z,whole);p.rotation.y=Math.PI/2;
    const br=Array.from({length:26},(_,i)=>{const a=(i*37%26)/26,s=i%2?1:-1;return shp(boxm(1.4,14+i*7%22,10+i*5%16),i%3?MC.ice:MC.ice2,0,i%2?8+i%5*3:112-i%5*4,(a-.5)*L*.97,{r:[a*6,0,0]});});gvMesh(f,br,()=>!whole());
    // each pair they find leaves its crack in the glass
    for(let k=0;k<2;k++){const [,y]=PL18[k];gvMesh(f,Array.from({length:7},(_,i)=>{const a=i/7*TAU+k;return shp(boxm(1.6,30+i%3*9,1.6),MC.ice2,-1.4,56+Math.cos(a)*16,f.y-y+Math.sin(a)*16,{r:[-a,0,0]});}),()=>whole()&&TWIN.on.filter(Boolean).length>k);}},
  plate18(f,geo,z){const c=PCOL[f.v],on=()=>!!TWIN.on[f.v]||F18('glass');gvMesh(f,[shp(cyl(3,46,50,20),MC.dk2,0,f.her?4:1.6,0)]);const g=gvGlow(tor(40,4,28),c,f.x,f.her?6:3.6,z,null,glassOn,t=>{g.visibility=on()?.95:.45+.25*Math.sin(t*3+f.v);}),d=gvGlow(MB().CreateDisc('pd',{radius:18,tessellation:24},GL.scene),c,f.x,f.her?6:3.6,z,null,()=>on()&&isMon());d.rotation.x=Math.PI/2;d.visibility=.5;},
  rock18(f,geo,z){gvMesh(f,[shp(boxm(f.hw*2,20,f.hh*2),MC.st,0,12,0),shp(boxm(f.hw*2+4,5,f.hh*2+4),MC.st2,0,23,0)]);},
  gate18(f,geo,z){gvMesh(f,[shp(boxm(270,10,80),MC.dk2,0,5,20),shp(boxm(230,8,30),MC.st,0,4,-34),shp(boxm(230,170,34),MC.st,0,88,22),...[-1,1].flatMap(s=>[shp(cyl(190,26,34,14),MC.st2,s*112,95,14),shp(sph(1,12),MC.ice,s*112,204,14,{s:[32,32,32]}),shp(cyl(8,42,34,14),MC.gold2,s*112,188,14),shp(cyl(8,40,44,14),MC.gold2,s*112,10,14)]),
      shp(cyl(34,190,190,30),MC.st2,0,172,22,{r:[Math.PI/2,0,0]}),shp(cyl(36,150,150,30),MC.dk,0,172,21,{r:[Math.PI/2,0,0]}),shp(tor(156,9,36),MC.gold,0,172,3,{r:[Math.PI/2,0,0]}),shp(boxm(132,140,8),MC.gold2,0,74,2)]);
    // above the door, his face: taken apart into four, coming back piece by piece
    const q=gvTex(MB().CreateDisc('gf',{radius:.5,tessellation:30},GL.scene),faceMat(),f.x,206,z-1,()=>faces18()>3);q.scaling.set(96,96,1);const e=gvGlow(MB().CreateDisc('ge',{radius:48,tessellation:30},GL.scene),'#16184a',f.x,206,z-.6,null,()=>faces18()<4);e.visibility=1;
    const op=()=>F18('gate');gvMesh(f,[-1,1].flatMap(s=>[shp(boxm(58,126,7),s>0?'#5a6ac0':'#7a5ab8',s*30,70,-4),shp(boxm(46,50,3),MC.gold2,s*30,102,-8),shp(boxm(46,42,3),MC.gold2,s*30,44,-8),shp(boxm(40,44,4),s>0?'#6a7ad0':'#8a6ac8',s*30,102,-9),shp(boxm(40,36,4),s>0?'#6a7ad0':'#8a6ac8',s*30,44,-9)]),()=>!op());
    [-1,1].forEach(s=>{const h=gvGlow(tor(17,4,20),s>0?MC.ice:MC.pink,f.x+s*9,72,z-13,null,()=>!op(),t=>{h.visibility=(s>0||F18('aisha'))?.75+.25*Math.sin(t*3):.35;});h.rotation.x=Math.PI/2;});
    const lt=gvGlow(MB().CreatePlane('gp',{width:118,height:128},GL.scene),MC.ice,f.x,70,z-1,null,op,t=>{lt.visibility=.5+.14*Math.sin(t*2);});},
  face18(f,geo,z){const w=WALL18[f.v],done=()=>F18('f'+f.v);gvMesh(f,[shp(boxm(104,124,9),MC.gold2,0,76,8),shp(boxm(92,112,6),'#1a1846',0,76,3),...[-1,1].flatMap(s=>[shp(boxm(9,132,13),MC.gold,s*52,76,6),shp(cyl(16,6,10,8),MC.gold2,s*36,7,8),shp(sph(1,8),MC.gold,s*52,144,6,{s:[16,16,14]})]),shp(boxm(112,9,13),MC.gold,0,142,6),shp(boxm(112,9,13),MC.gold,0,12,6),shp(cyl(20,0,14,6),MC.gold,0,156,6)]);
    const cv=document.createElement('canvas');cv.width=184;cv.height=224;const g=cv.getContext('2d'),mat=canvasMat('wall'+f.v,cv);mat.emissiveColor=new BABYLON.Color3(.7,.7,.75);const draw=()=>{const q=g.createLinearGradient(0,0,0,224);q.addColorStop(0,'#3a4aa8');q.addColorStop(1,'#14103e');g.fillStyle=q;g.fillRect(0,0,184,224);const im=monImage(w.t);if(im.complete&&im.width){const W=180,H=W*im.height/im.width;g.drawImage(im,2,224-H-26,W,H);}mat.diffuseTexture&&mat.diffuseTexture.update();};draw();const im=monImage(w.t);if(!im.complete)im.addEventListener('load',draw,{once:true});
    const p=texQuad('wp'+f.v,[f.x-45,132,z-1],[f.x+45,132,z-1],[f.x+45,21,z-1],[f.x-45,21,z-1],[0,0,1,1],mat);W3.own.push(p);
    const r=gvGlow(tor(120,4,36),'#ff8ad0',f.x,3,z-20,null,()=>isMon()&&!done(),t=>{r.visibility=.5+.3*Math.sin(t*3+f.v);}),ok=gvGlow(MB().CreateSphere('wk',{diameter:12,segments:8},GL.scene),MC.ice,f.x,172,z,null,done,t=>{ok.position.y=172+Math.sin(t*1.5+f.v)*4;});},
  gdoor18(f,geo,z){const op=()=>faces18()>3;gvMesh(f,[shp(boxm(132,126,18),MC.st,0,63,12),shp(boxm(142,10,26),MC.gold2,0,130,12),shp(boxm(74,98,20),MC.ink||'#14123a',0,49,10),...[-1,1].map(s=>shp(cyl(118,15,18,12),MC.st2,s*60,59,0)),...Array.from({length:10},(_,i)=>shp(sph(1,9),[MC.pink,MC.ice,MC.gold,MC.vio][i%4],(i%5-2)*25,i<5?112:120+12,-2,{s:[17,21,8]}))]);
    gvMesh(f,[-1,1].flatMap(s=>[shp(boxm(34,94,5),'#5a4ab0',s*17.5,47,-3),shp(sph(1,8),MC.gold,s*6,46,-7,{s:[6,6,5]})]),()=>!op());const g=gvGlow(MB().CreatePlane('gq',{width:68,height:94},GL.scene),MC.ice,f.x,47,z-4,null,op,t=>{g.visibility=.4+.16*Math.sin(t*3);});},
  pool18(f,geo,z){const on=f.on;gvMesh(f,Array.from({length:16},(_,i)=>shp(ico(10+i%3*3,1),i%2?MC.st:MC.dk2,Math.cos(i/16*TAU)*74,5,Math.sin(i/16*TAU)*52)));const w=gvTex(MB().CreateDisc('pl',{radius:.5,tessellation:34},GL.scene),glassMat(),f.x,3,z,on,t=>{w.scaling.set(140+Math.sin(t*1.4)*3,98,1);});w.rotation.x=Math.PI/2;
    // what stands in it: a shape that is almost his
    const b=gvMesh(f,[shp(cyl(56,16,34,12),MC.st2,0,32,0),shp(sph(1,12),MC.st2,0,72,0,{s:[28,30,28]}),shp(sph(1,10),'#4a5aa8',0,82,3,{s:[33,20,32]}),...[-1,0,1].map(i=>shp(cyl(20,0,10,6),'#4a5aa8',i*9,92,-4,{r:[-.8,0,-i*.4]})),shp(tor(20,5,16),'#d83a4a',0,58,0)],on);W3.dyn.push({m:b,vis:on,anim:t=>{b.position.y=Math.sin(t*1.1)*3;b.rotation.y=Math.sin(t*.5)*.2;}});
    for(let i=0;i<8;i++){const k=gvGlow(MB().CreateSphere('pm',{diameter:10,segments:8},GL.scene),[MC.gold,MC.ice,MC.vio,MC.pink][i%4],f.x,80,z,V3(.9,1.2,.5),on,t=>{const a=t*.7+i/8*TAU;k.position.set(f.x+Math.cos(a)*44,78+Math.sin(t*1.6+i)*6,z+Math.sin(a)*24);});}},
  homedoor18(f,geo,z){gvMesh(f,[shp(boxm(150,132,20),'#e8d8b8',0,66,14),shp(boxm(160,9,28),'#c8b088',0,135,14),shp(boxm(76,104,8),MC.wood,0,52,3),shp(boxm(66,98,6),MC.wood2,0,50,0),...[20,46,72].map(y=>shp(boxm(66,4,3),MC.wood,0,y,-4)),shp(boxm(3,98,3),MC.wood,0,50,-4),...[-1,1].flatMap(s=>[0,1,2].map(i=>shp(sph(1,6),MC.gold2,s*18,20+i*26,-6,{s:[5,5,4]}))),shp(boxm(1.6,20,1.4),'#5a3a20',-22,40,-5,{r:[0,0,.4]}),shp(tor(11,2.6,14),MC.gold,22,52,-7,{r:[Math.PI/2,0,.25]}),shp(boxm(90,5,26),'#c8b088',0,2.5,-10),shp(cyl(16,14,10,9),'#b06a48',-58,8,-8),...[0,1,2].map(i=>shp(sph(1,7),'#4a9a5a',-58+(i-1)*5,22+i%2*5,-8,{s:[11,13,10]}))],f.on);
    const g=gvGlow(MB().CreateBox('hl',{width:66,height:4,depth:3},GL.scene),MC.warm,f.x,3.4,z-6,null,f.on,t=>{g.visibility=.85+.1*Math.sin(t*3);}),d=gvGlow(MB().CreateDisc('hd',{radius:62,tessellation:30},GL.scene),MC.warm,f.x,2.2,z-34,null,f.on);d.rotation.x=Math.PI/2;d.scaling.y=.6;d.visibility=.3;},
  mirgate(f,geo,z){gvMesh(f,frameIt(1,70,112,70),f.on);const g=gvTex(MB().CreateDisc('vg',{radius:.5,tessellation:30},GL.scene),glassMat(),f.x,70,z+1,f.on,t=>{g.scaling.set(66+Math.sin(t*1.8),108,1);});const d=gvGlow(MB().CreateDisc('vd',{radius:48,tessellation:28},GL.scene),MC.ice,f.x,2.2,z-10,null,f.on);d.rotation.x=Math.PI/2;d.scaling.y=.7;d.visibility=.25;}
});
const box2=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
Object.assign(MARSH2D,{
  mframe(g,x,y,f){v2(g,MC.gold,x,y-62*f.s,33*f.s,51*f.s);v2(g,'#6a9ae0',x,y-62*f.s,27*f.s,45*f.s);v2(g,MC.ice2,x-8,y-78*f.s,7*f.s,12*f.s);},orb18(g,x,y){box2(g,MC.st,x-3,y-32,6,32);v2(g,MC.ice,x,y-48,6);},
  moon18(g,x,y){box2(g,MC.st,x-12,y-34,24,34);v2(g,'#fff6d8',x,y-46,13);},win18(g,x,y){box2(g,MC.st,x-27,y-80,54,80);v2(g,F18('light')||LIT.win?MC.warm:'#4a5490',x,y-50,18);},
  crys18(g,x,y,f){box2(g,MC.dk2,x-10,y-12,20,12);g.fillStyle=LIT.on.includes(f.v)||F18('light')?PCOL[f.v]:'#5a68a8';g.beginPath();g.moveTo(x,y-50);g.lineTo(x+9,y-31);g.lineTo(x,y-14);g.lineTo(x-9,y-31);g.fill();},
  turn18(g,x,y,f){v2(g,MC.dk2,x,y,20,10);if(!F18('light'))for(const k of LT18[f.v])if(k!==f.v){g.strokeStyle='rgba(223,232,250,.5)';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.lineTo(GX18(LM18[k][0]),GY18(LM18[k][1]));g.stroke();}g.save();g.translate(x,y-20);g.rotate(LIT.m[f.v]?Math.PI/4:-Math.PI/4);box2(g,MC.gold,-25,-5,50,10);box2(g,MC.ice2,-22,-3,44,6);g.restore();},
  beam18(g){g.save();g.strokeStyle='rgba(255,242,192,.9)';g.lineWidth=5;g.beginPath();for(const s of LIT.seg){g.moveTo(s[0],s[1]-20);g.lineTo(s[2],s[3]-20);}g.stroke();g.restore();},
  glass18(g,x,y){const a=AR18,w=GL18-a.x0+22,t=a.y0-22,h=a.y1-a.y0+44;box2(g,F18('light')?'#2c3678':'#0a0c2c',x,t,w,h);g.strokeStyle=MC.gold2;g.lineWidth=6;g.strokeRect(x,t,w,h);if(!F18('glass')){g.save();g.globalAlpha=.35;box2(g,MC.ice,x-5,t-60,10,h+60);g.restore();}
    // the floor is painted here, so what lies on it is painted after it
    PL18.forEach(([, ,u,v],i)=>{g.strokeStyle=PCOL[i];g.lineWidth=4;g.beginPath();g.ellipse(u,v,20,13,0,0,TAU);g.stroke();});for(const b of BK18)box2(g,MC.st2,b[0]-b[2],b[1]-b[3]-14,b[2]*2,b[3]*2+14);if(glassOn())drawPerson(g,TWIN.x,TWIN.y,AISHA18.dir,LOOKS.aisha,time,AISHA18.moving,AISHA18.phase);},
  plate18(g,x,y,f){if(f.her)return;g.strokeStyle=PCOL[f.v];g.lineWidth=TWIN.on[f.v]?7:4;g.beginPath();g.ellipse(x,y,20,13,0,0,TAU);g.stroke();},rock18(){},
  gate18(g,x,y){box2(g,MC.st,x-125,y-180,250,180);v2(g,MC.st2,x,y-180,96,70);box2(g,F18('gate')?MC.ice:'#5a5ac0',x-60,y-134,120,134);v2(g,MC.ice,x+9,y-70,6);v2(g,MC.pink,x-9,y-70,6);},
  face18(g,x,y,f){box2(g,MC.gold,x-52,y-142,104,130);box2(g,'#2a2e7a',x-44,y-134,88,114);const im=monImage(WALL18[f.v].t);if(im.complete&&im.width)g.drawImage(im,x-42,y-108,84,84*im.height/im.width);if(F18('f'+f.v))v2(g,MC.ice,x,y-158,7);},
  gdoor18(g,x,y){box2(g,MC.st,x-66,y-126,132,126);box2(g,faces18()>3?MC.ice:'#5a4ab0',x-36,y-96,72,96);},pool18(g,x,y,f){if(!f.on())return;v2(g,'#8ab8f0',x,y,70,40);box2(g,MC.st2,x-10,y-58,20,56);v2(g,MC.st2,x,y-70,14,15);v2(g,'#4a5aa8',x,y-80,17,10);box2(g,'#d83a4a',x-10,y-58,20,5);},
  homedoor18(g,x,y,f){if(!f.on())return;box2(g,'#e8d8b8',x-75,y-134,150,134);box2(g,MC.wood2,x-34,y-100,68,100);box2(g,MC.warm,x-34,y-4,68,5);v2(g,MC.gold,x+22,y-50,5);},
  mirgate(g,x,y,f){if(!f.on())return;v2(g,MC.gold,x,y-66,36,56);v2(g,'#7ab0ee',x,y-66,30,50);v2(g,MC.ice2,x-9,y-84,7,14);}
});
MON3D.mirrorling=MON3D.shardhog=MON3D.faceless=MON3D.spirit;
Object.assign(MON_GLB_KIND,{mirrorling:'mon_mirrorling',shardhog:'mon_shardhog',faceless:'mon_faceless'});Object.assign(MON_ART,{mon_mirrorling:'ghmirr',mon_shardhog:'ghshard',mon_faceless:'ghface'});
BOSS_FX.faceless={glow:()=>'#9ad0ff',hot:()=>['#dff2ff','#ff7ab0'],at:[92,190,.2]};
for(const [k,h] of [['mirrorling',78],['shardhog',62],['faceless',150]])MONSTER_ART[k]=(g,t,p,o,e)=>{const type=Object.keys(ENEMIES).find(q=>ENEMIES[q]===e.d);if(type)monArt2D(g,type,0,0,h*(o.scale||1),false);};
