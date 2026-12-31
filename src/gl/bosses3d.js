// مجسّمات الزعماء: حارس النور، حيّة العين، عملاق الحصن، الغول الأبيض، تنّين المستنقع، العفريت، وسلطان الكسوف
// (والأساطير الأربع بعد النهاية تستعمل الأجسام نفسها بألوانها)
'use strict';

/* =========================================================
   3D BOSSES
   Same format as the monster plans (facing +X, toward the party). Eyes and inner fire are built as a
   separate glowing part whose colour changes when the boss is enraged.
   ========================================================= */
Object.assign(CLASSIC,{guardian:['owl',{},{}],serpent:['serpent',{},{}],golem:['golem',{body:'#c49a5c'},{}]});   // the golem boss: the painted stone model (made big in monFromGlb), in the fort's sandstone
const BOSS_HOT={};
Object.assign(MON3D,{
  owl(p,o,e){
    const G='#f1d48a',C='#fff6dc',D='#b88a2a',a=[shp(sph(1,12),G,0,0,0,{s:[46,66,40]}),shp(sph(1,10),C,6,-2,0,{s:[34,50,32]}),
      shp(sph(1,12),G,4,34,0,{s:[34,32,34]}),shp(sph(1,10),C,12,34,0,{s:[18,28,30]}),shp(cyl(20,0,9,5),G,0,56,10,{r:[.25,0,-.15]}),shp(cyl(20,0,9,5),G,0,56,-10,{r:[-.25,0,-.15]}),
      shp(cyl(12,0,6,5),'#d99a2b',22,26,0,{r:[0,0,-Math.PI/2-.6]}),shp(cyl(22,4,12,6),G,-24,-28,0,{r:[0,0,-.7]})];
    for(let i=-2;i<=2;i++)a.push(shp(cyl(14,1.4,2.4,4),'#d99a2b',4+i*1.5,-36,i*5,{r:[0,0,.3]}));
    for(let r=0;r<4;r++)for(let i=-1;i<=1;i++)a.push(shp(cyl(4,0,5,3),D,20-r,8-r*9,i*8,{r:[0,0,-Math.PI/2-.3]}));
    const wing=s=>()=>{const w=[shp(sph(1,10),C,0,4,s*30,{s:[10,40,46]}),shp(sph(1,8),G,-1,-4,s*34,{s:[8,30,40]})];for(let i=0;i<7;i++)w.push(shp(sph(1,6),i%2?'#e6c47a':G,-2,-14-i*4,s*(28+i*7),{s:[4,30-i*2,9],r:[s*(.35+i*.1),0,0]}));return w;};
    return {body:a,y:74,faceCam:true,glow:'#ffe6a0',hot:['#ffb000','#ff6a2a'],eyes:[[18,36,8,5.4],[18,36,-8,5.4]],limbs:[[0,14,10,wing(1)],[0,14,-10,wing(-1)]],
      anim(m,t){const f=Math.sin(t*2.2)*.25;m.limbs[0].rotation.x=-.25-f;m.limbs[1].rotation.x=.25+f;m.lift.position.y=74+Math.sin(t*1.6)*4;if(m.halo){m.halo.scaling.setAll(220);m.halo.visibility=.45;}}};
  },
  serpent(p,o,e){
    const B='#2f6f86',L='#a8d8e0',F='#7fd0e0',a=[],pts=[[-70,6,0,26],[-50,4,-8,26],[-28,3,-10,25],[-6,4,-4,25],[12,14,2,24],[22,32,6,22],[22,52,4,21],[18,72,0,20],[24,92,0,19]];
    for(let k=0;k<(pts.length-1)*4;k++){const i=k>>2,u=(k&3)/4,A=pts[i],Bp=pts[i+1],x=A[0]+(Bp[0]-A[0])*u,y=A[1]+(Bp[1]-A[1])*u,z=A[2]+(Bp[2]-A[2])*u,d=A[3]+(Bp[3]-A[3])*u;
      a.push(shp(sph(d,10),B,x,y,z));if(k%2===0)a.push(shp(sph(d*.62,8),L,x+d*.24,y-d*.1,z));if(i>3&&k%2===0)a.push(shp(cyl(12,0,8,4),F,x-d*.45,y+8,z,{r:[0,0,.6]}));}
    a.push(shp(sph(1,12),B,40,112,0,{s:[46,22,26]}),shp(sph(1,10),L,46,106,0,{s:[30,9,20]}),shp(cyl(18,0,10,4),F,22,126,0,{r:[0,0,.7]}),shp(cyl(16,0,8,4),F,30,128,0,{r:[0,0,.4]}),
      shp(cyl(28,.6,1.2,3),F,66,106,8,{r:[.4,0,-1]}),shp(cyl(28,.6,1.2,3),F,66,106,-8,{r:[-.4,0,-1]}));
    return {body:a,hot:['#ffd36b','#ff6a2a'],eyes:[[48,118,10,4.6],[48,118,-10,4.6]],anim(m,t){m.lift.rotation.z=Math.sin(t*1.6)*.04;m.lift.position.y=Math.sin(t*1.6)*3;}};
  },
  golem(p,o,e){
    const S='#d2ae78',L='#ecd2a2',D='#8a6a3e',a=[shp(boxm(26,48,30),'#c4a06c',-25,24,-14),shp(boxm(26,48,30),'#c4a06c',25,24,14),shp(boxm(100,88,64),S,0,86,0),
      shp(boxm(104,6,68),D,0,70,0),shp(boxm(104,6,68),D,0,104,0),shp(boxm(56,46,46),'#d9b98a',0,150,0)];
    for(let x=-21;x<=21;x+=14)a.push(shp(boxm(11,13,11),'#e3c596',x,180,-17),shp(boxm(11,13,11),'#e3c596',x,180,17));
    [[-44,60,30],[36,118,32],[-30,124,-30]].forEach(q=>a.push(shp(sph(1,6),'#4f8a3a',q[0],q[1],q[2],{s:[10,4,8]})));
    const arm=()=>[shp(boxm(28,24,30),L,0,-6,0),shp(boxm(24,40,26),S,0,-36,0),shp(boxm(34,26,32),'#b8956a',0,-66,0)];
    return {body:a,flat:true,glow:'#ffd27a',hot:['#ffd36b','#ff6e32'],eyes:[[24,156,10,5],[24,156,-10,5],[50,94,0,9]],limbs:[[0,124,58,arm],[0,124,-58,arm]],
      anim(m,t){const b=Math.sin(t*1.4)*2;m.lift.position.y=0;m.limbs.forEach((l,i)=>{l.rotation.z=Math.sin(t*1.4+i)*.06;l.position.y=124+b;});if(m.halo){m.halo.position.y=94;m.halo.scaling.setAll(90);m.halo.visibility=.4;}}};
  },
  yeti(p,o,e){
    const B=hx(p.body,'#eef3f6'),L=hx(p.light,'#ffffff'),D=hx(p.dark,'#b8c8d4'),Fc=hx(p.face,'#9fb4c4'),H=hx(p.horn,'#6f8fa8'),a=[
      shp(sph(1,12),B,0,70,0,{s:[94,104,72]}),shp(sph(1,10),L,8,64,0,{s:[50,64,58]}),shp(sph(1,10),D,-18,8,14,{s:[30,18,28]}),shp(sph(1,10),D,-18,8,-14,{s:[30,18,28]}),
      shp(sph(1,10),B,18,112,0,{s:[50,40,48]}),shp(sph(1,10),Fc,34,104,0,{s:[22,30,34]}),shp(sph(1,8),'#2a1a1a',44,92,0,{s:[6,8,18]}),
      shp(cyl(34,2,10,6),H,14,136,14,{r:[.6,0,.2]}),shp(cyl(34,2,10,6),H,14,136,-14,{r:[-.6,0,.2]})];
    for(let i=0;i<14;i++){const an=i/13*Math.PI;a.push(shp(cyl(14,0,9,4),L,-4+Math.sin(an)*8,96+Math.sin(an)*28,Math.cos(an)*40,{r:[Math.cos(an)*.9,0,0]}));}
    [-6,0,6].forEach(z=>a.push(shp(cyl(6,0,3,3),'#ffffff',47,92,z,{r:[0,0,Math.PI]})));
    const arm=s=>()=>[shp(sph(1,10),B,0,-26,0,{s:[26,64,26]}),shp(sph(1,8),D,2,-58,0,{s:[24,18,24]}),...[-1,0,1].map(i=>shp(cyl(10,0,4,4),'#2a3440',6,-68,i*7,{r:[0,0,Math.PI]}))];
    return {body:a,hot:[hx(p.eye,'#5fd0ff'),'#ff6a4a'],eyes:[[42,110,7,3.6],[42,110,-7,3.6]],limbs:[[0,92,44,arm(1)],[0,92,-44,arm(-1)]],
      anim(m,t){m.lift.position.y=Math.sin(t*1.4)*2;const a2=Math.sin(t*2)*.12;m.limbs[0].rotation.x=.35+a2;m.limbs[1].rotation.x=-.35-a2;}};
  },
  ifrit(p,o,e){
    const B=hx(p.body,'#8a2a1a'),L=hx(p.light,'#c94a2a'),D=hx(p.dark,'#3a0a0a'),H=hx(p.horn,'#2a1a1a'),G=hx(p.glow,'#ff7828'),a=[
      shp(cyl(56,38,8,8),D,0,36,0),shp(sph(1,12),B,0,100,0,{s:[90,80,60]}),shp(sph(1,10),L,10,108,0,{s:[50,40,50]}),shp(cyl(8,44,44,10),'#c9a046',0,64,0),
      shp(sph(1,12),L,4,148,0,{s:[40,36,38]}),shp(cyl(36,1,10,5),H,0,170,14,{r:[.7,0,-.2]}),shp(cyl(36,1,10,5),H,0,170,-14,{r:[-.7,0,-.2]}),
      shp(boxm(6,2.6,22),D,22,154,0),shp(sph(1,8),'#1a0a0a',22,137,0,{s:[5,5,14]})];
    const arm=s=>()=>[shp(sph(1,10),B,0,-24,0,{s:[22,56,22]}),shp(cyl(8,20,20,8),'#c9a046',0,-34,0),shp(sph(12,8),'#fff6c8',2,-54,0)];
    return {body:a,glow:G,hot:[hx(p.eye,'#ffcc33'),'#fff2a0'],eyes:[[24,148,7,4],[24,148,-7,4]],flame:G,limbs:[[0,124,44,arm(1)],[0,124,-44,arm(-1)]],
      anim(m,t){m.lift.position.y=Math.sin(t*1.6)*3;m.limbs[0].rotation.x=.5+Math.sin(t*2)*.1;m.limbs[1].rotation.x=-.5-Math.sin(t*2)*.1;if(m.halo){m.halo.position.y=96;m.halo.scaling.setAll(260*(.85+.15*Math.sin(t*10)));m.halo.visibility=.55;}}};
  },
  sultan(p,o,e){
    const R=hx(p.body,'#2a0e14'),C=hx(p.cape,'#140608'),T=hx(p.trim,'#c9a046'),Hm=hx(p.helm,'#3a1a22'),a=[
      shp(cyl(128,48,104,12),C,-10,64,0),shp(cyl(128,48,68,12),R,2,64,0),shp(cyl(5,68,68,12),T,2,4,0),shp(boxm(10,110,8),T,24,68,0,{r:[.9,0,0]}),
      shp(sph(1,10),R,0,118,30,{s:[30,22,30]}),shp(sph(1,10),R,0,118,-30,{s:[30,22,30]}),shp(sph(1,8),T,0,124,30,{s:[20,8,20]}),shp(sph(1,8),T,0,124,-30,{s:[20,8,20]}),
      shp(sph(1,12),Hm,4,146,0,{s:[36,38,36]}),shp(sph(1,10),'#120608',14,142,0,{s:[18,24,26]}),shp(sph(1,10),T,2,164,0,{s:[46,24,46]}),shp(sph(8,8),'#ff505a',22,170,0),
      shp(cyl(12,0,4,4),T,20,182,0),shp(cyl(22,0,18,6),Hm,16,128,0,{r:[0,0,Math.PI]})];
    const arm=()=>[shp(sph(1,8),R,0,-16,0,{s:[18,40,18]}),shp(boxm(6,18,6),'#2a1218',8,-38,0),shp(boxm(16,4,8),T,8,-30,0)];
    return {body:a,glow:'#ff6a5a',hot:[hx(p.eye,'#ff5a5a'),'#ffe36a'],eyes:[[22,146,6,3.4],[22,146,-6,3.4]],blade:true,sun:true,limbs:[[6,112,34,arm]],
      anim(m,t){m.lift.position.y=Math.sin(t*1.3)*3;m.limbs[0].rotation.z=.6+Math.sin(t*2)*.1;if(m.halo){m.halo.position.y=150;m.halo.scaling.setAll(200*(.85+.15*Math.sin(t*2)));m.halo.visibility=.6;}
        if(m.sunMesh){m.sunMesh.position.set(0,150,30);m.sunMesh.rotation.y=-m.root.rotation.y;}}};
  },
  hydra(p,o,e){
    const B=hx(p.body,'#3f6a54'),Be=hx(p.belly,'#a8c48a'),F=hx(p.frill,'#a8322a'),a=[shp(sph(1,12),B,0,8,0,{s:[118,56,72]}),shp(sph(1,10),Be,10,4,0,{s:[90,24,60]}),shp(cyl(4,150,150,18),'#2f5a4a',0,0,0)];
    for(let i=0;i<7;i++){const x=-42+i*14;a.push(shp(cyl(16,0,10,4),F,x,30-Math.abs(x)*.25,0,{r:[0,0,0]}));}
    const neck=(i)=>()=>{const n=[],top=i===1?130:112;for(let k=0;k<22;k++){const u=k/21;n.push(shp(sph(19-u*5,8),B,u*u*10,u*top,0));if(k%2===0)n.push(shp(sph(10-u*3,6),Be,u*u*10+6,u*top,0));}
      n.push(shp(sph(1,10),B,24,top+6,0,{s:[48,22,26]}),shp(sph(1,8),'#5a1a1a',32,top-2,0,{s:[22,6,14]}),shp(cyl(16,0,8,4),F,4,top+18,0,{r:[0,0,.8]}),shp(cyl(14,0,7,4),F,10,top+22,0,{r:[0,0,.4]}));
      [-5,0,5].forEach(z=>n.push(shp(cyl(5,0,2.4,3),'#ffffff',36,top+1,z,{r:[0,0,Math.PI]})));return n;};
    return {body:a,hot:[hx(p.eye,'#ffe36a'),'#ff5a3a'],eyes:[[32,148,6,3],[32,148,-6,3]],eyeParent:1,limbs:[[-24,20,-26,neck(0)],[6,20,0,neck(1)],[30,20,26,neck(2)]],
      anim(m,t){m.limbs.forEach((l,i)=>{l.rotation.z=Math.sin(t*1.6+i*2)*.12-.05;l.rotation.x=(i-1)*.3+Math.cos(t*1.3+i)*.05;});}};
  },
});
// glowing parts (eyes, the golem's heart) and the sultan's black sun and blade, added after the body is built
function bossExtras(m,def,e){
  const sc=GL.scene;
  if(def.eyes){
    const em=new BABYLON.StandardMaterial('beye',sc);em.disableLighting=true;em.emissiveColor=col3(def.hot[0]);m.eyeMat=em;m.hot=def.hot;
    for(const [x,y,z,r] of def.eyes){const s=MB().CreateSphere('eye',{diameter:r*2,segments:6},sc);s.material=em;
      if(def.eyeParent!=null){const nk=m.limbs[def.eyeParent];s.parent=nk;s.position.set(x-2,y-10,z);}else{s.parent=m.lift;s.position.set(x,y,z);}}
  }
  if(def.sun){const sm=new BABYLON.StandardMaterial('bsun',sc);sm.disableLighting=true;sm.emissiveColor=new BABYLON.Color3(.04,.02,.03);m.sunMat=sm;
    const disc=MB().CreateDisc('sun',{radius:40,tessellation:28},sc);disc.material=sm;disc.parent=m.lift;m.sunMesh=disc;
    const rim=MB().CreateTorus('rim',{diameter:84,thickness:4,tessellation:28},sc);rim.material=m.eyeMat;rim.parent=disc;rim.rotation.x=Math.PI/2;}
  if(def.blade){const bm=new BABYLON.StandardMaterial('bblade',sc);bm.disableLighting=true;bm.emissiveColor=new BABYLON.Color3(1,.36,.36);bm.alpha=.92;m.bladeMat=bm;
    const bl=MB().CreateCylinder('blade',{height:90,diameterTop:0,diameterBottom:8,tessellation:4},sc);bl.material=bm;bl.parent=m.limbs[0];bl.position.set(14,-82,0);bl.rotation.z=-.35;}
  if(def.flame&&glQuality()){const ps=new BABYLON.ParticleSystem('flame',GL.coarse?40:80,sc);ps.particleTexture=glBjsTex('flare');ps.emitter=m.lift;ps.minEmitBox=V3(-20,0,-20);ps.maxEmitBox=V3(20,30,20);
    ps.direction1=V3(-4,30,-4);ps.direction2=V3(4,60,4);ps.minLifeTime=.4;ps.maxLifeTime=.8;ps.minSize=14;ps.maxSize=30;ps.emitRate=GL.coarse?40:80;ps.blendMode=BABYLON.ParticleSystem.BLENDMODE_ADD;
    const c=col3(def.flame);ps.color1=new BABYLON.Color4(c.r,c.g,c.b,1);ps.color2=new BABYLON.Color4(1,.85,.4,1);ps.colorDead=new BABYLON.Color4(c.r*.5,c.g*.3,0,0);ps.start();m.ps=ps;}
}
// the sculpted bosses' own lights: a halo, the sultan's black sun, the ifrit's fire
const BOSS_FX={owl:{glow:()=>'#ffe6a0',hot:()=>['#ffb000','#ff6a2a'],at:[80,230,.4]},serpent:{hot:()=>['#ffd36b','#ff6a2a']},yeti:{hot:p=>[hx(p.eye,'#5fd0ff'),'#ff6a4a']},hydra:{hot:p=>[hx(p.eye,'#ffe36a'),'#ff5a3a']},
  ifrit:{glow:p=>hx(p.glow,'#ff7828'),hot:p=>[hx(p.eye,'#ffcc33'),'#ffa040'],at:[90,260,.5],flame:true},sultan:{glow:()=>'#ff6a5a',hot:p=>[hx(p.eye,'#ff5a5a'),'#ffe36a'],at:[150,230,.5],sun:true}};
function bossGlbFx(m,sp){
  const F=BOSS_FX[sp.kind];if(!F)return;const hot=F.hot(sp.p),sc=GL.scene;
  bossExtras(m,{eyes:[],hot,sun:F.sun,flame:F.flame&&F.glow(sp.p)});
  m.eyeTex=m.meshes.filter(x=>/_eye/.test(x.name)).map(x=>x.material);for(const k of m.eyeTex)k.emissiveColor.set(.55,.55,.55);   // shared between battles: start calm
  if(F.glow){const c=F.glow(sp.p),gm=new BABYLON.StandardMaterial('mglow',sc);gm.emissiveColor=col3(c);gm.opacityTexture=GL.glowTex;gm.disableLighting=true;gm.alphaMode=BABYLON.Engine.ALPHA_ADD;gm.disableDepthWrite=true;gm.backFaceCulling=false;gm.fogEnabled=false;
    const h=MB().CreatePlane('halo',{size:1},sc);h.material=gm;h.billboardMode=BABYLON.Mesh.BILLBOARDMODE_ALL;h.parent=m.lift;h.position.y=F.at[0];m.halo=h;m.gm=gm;m.glowCol=c;}
  m.anim=(q,t)=>{if(m.halo){m.halo.scaling.setAll(F.at[1]*(.9+.1*Math.sin(t*(F.flame?10:2))));m.halo.visibility=F.at[2];}
    if(m.sunMesh){const y=m.root.rotation.y,s=Math.sin(y),c=Math.cos(y);m.sunMesh.position.set(-s*44,152,c*44);m.sunMesh.rotation.y=-y;m.sunMesh.scaling.setAll(1.35);}};
}
function bossTick(m,e,t){
  if(!m.eyeMat)return;
  if(m.eyeTex&&m.eyeTex.length){const h=!!(e&&e.enraged),k=h?1.05+.25*Math.sin(t*7):.5;for(const x of m.eyeTex)x.emissiveColor.set(k,h?k*.62:k,h?k*.42:k);}   // enraged: the eyes burn
  const hot=!!(e&&e.enraged);if(m.isHot!==hot){m.isHot=hot;m.eyeMat.emissiveColor=col3(m.hot[hot?1:0]);if(m.gm)m.gm.emissiveColor=col3(hot?m.hot[1]:m.glowCol||m.hot[0]);}
}
