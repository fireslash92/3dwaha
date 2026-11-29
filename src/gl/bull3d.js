// حلبة المناطحة ثلاثية الأبعاد، وثيران مجسّمة (وأبقار وعجول وهجن للمزرعة) بحركة المشي
'use strict';

/* =========================================================
   3D BULLS, COWS, CALVES AND FARM CAMELS (models face +X)
   ========================================================= */
function bovineProtos(col,collar,cow){
  const key='bov'+col+collar+(cow?'c':''),dk=shade3(col,-.22),lt=shade3(col,.14),horn='#efe2c4';
  return {body:protoOf(key,()=>{const a=[
    shp(sph(1,12),col,0,30,0,{s:[56,26,26]}),shp(sph(1,10),lt,4,26,0,{s:[40,16,22]}),
    cow?shp(sph(1,8),'#f3d6d0',-6,17,0,{s:[14,7,12]}):shp(sph(1,10),dk,10,44,0,{s:[20,15,15]}),
    shp(sph(1,10),col,26,34,0,{s:[18,20,17]}),shp(sph(1,10),col,36,30,0,{s:[18,15,14]}),shp(sph(1,8),'#c9a28a',44,25,0,{s:[10,9,11]}),
    shp(sph(2.6,6),'#1c120a',41,35,6.4),shp(sph(2.6,6),'#1c120a',41,35,-6.4),shp(sph(1,6),dk,32,40,8.4,{s:[6,3,8]}),shp(sph(1,6),dk,32,40,-8.4,{s:[6,3,8]}),
    shp(cyl(20,1.2,2.4,5),dk,-30,25,0,{r:[0,0,.25]}),shp(sph(3,5),dk,-32,15,0),
    shp(cyl(4,22,24,10),collar,20,33,0,{r:[0,0,1.2]})];
    if(cow){[-1,1].forEach(s=>a.push(shp(cyl(9,1,3,5),horn,34,43,s*6,{r:[s*.6,0,.3]})));for(let i=0;i<5;i++)a.push(shp(sph(1,6),'#f4efe4',-16+i*8,34+((i*5)%7),(i%2?1:-1)*11,{s:[7,6,4]}));}
    else [-1,1].forEach(s=>{a.push(shp(cyl(14,3,5,5),horn,34,44,s*10,{r:[s*1.2,0,0]}),shp(cyl(10,.4,3,5),horn,36,51,s*15,{r:[s*.3,0,-.3]}));});
    return a;},false),
    leg:protoOf('bleg'+col,()=>[shp(cyl(17,6,4.6,6),col,0,-8,0),shp(cyl(4,5,5,6),'#3a2a1c',0,-17,0)],false)};
}
function makeBovine(col,collar,cow,sc0=1){
  const pr=bovineProtos(col,collar,cow),root=new BABYLON.TransformNode('bov',GL.scene),lift=new BABYLON.TransformNode('bl',GL.scene);lift.parent=root;root.scaling.setAll(sc0);
  const body=protoMesh(pr.body,'bbody',GL.mats.people);body.parent=lift;glCast(body);
  const legs=[[16,6],[16,-6],[-16,6],[-16,-6]].map(([x,z])=>{const m=protoMesh(pr.leg,'bleg',GL.mats.people);m.parent=lift;m.position.set(x,19,z);glCast(m);return m;});
  return {root,lift,legs,body};
}
function poseBovine(c,x,z,a,ph,moving,push){
  c.root.position.set(x,0,z);c.root.rotation.y=-a;
  const s=moving?Math.sin(ph*TAU):0,k=moving?.5:0;
  c.legs[0].rotation.z=s*k;c.legs[1].rotation.z=-s*k;c.legs[2].rotation.z=-s*k;c.legs[3].rotation.z=s*k;
  c.lift.rotation.z=push?-.08:0;c.lift.position.y=moving?Math.abs(s)*1.2:0;
}
// a riderless camel for the farm (same body as the race camels)
function farmCamelProtos(col){
  const dk=shade3(col,-.18),lt=shade3(col,.12);
  return {body:protoOf('fcam'+col,()=>[shp(sph(1,10),col,0,36,0,{s:[40,19,17]}),shp(sph(1,8),lt,-3,47,0,{s:[19,16,13]}),shp(cyl(28,6,9,7),col,22,49,0,{r:[0,0,-.62]}),
    shp(sph(1,8),col,32,63,0,{s:[13,8,8]}),shp(sph(1,6),lt,38,61,0,{s:[8,6,6]}),shp(sph(1.8,5),'#2a1d18',35,64.5,3.4),shp(sph(1.8,5),'#2a1d18',35,64.5,-3.4),
    shp(cyl(4,0,2.6,4),dk,28,68,3),shp(cyl(4,0,2.6,4),dk,28,68,-3),shp(cyl(15,1.2,2.4,5),dk,-21,34,0,{r:[0,0,.5]}),shp(sph(3.4,5),dk,-25,27,0)],false),
    leg:protoOf('cleg'+col,()=>[shp(cyl(17,5.4,4,6),col,0,-8,0),shp(cyl(15,3.4,3,6),dk,0,-22,0),shp(sph(1,6),dk,1,-30.5,0,{s:[7,3.4,6]})],false)};
}
function makeFarmCamel(col,sc0=1){
  const pr=farmCamelProtos(col),root=new BABYLON.TransformNode('fc',GL.scene),lift=new BABYLON.TransformNode('fcl',GL.scene);lift.parent=root;root.scaling.setAll(sc0);
  const body=protoMesh(pr.body,'fcb',GL.mats.people);body.parent=lift;glCast(body);
  const legs=[[14,5],[14,-5],[-14,5],[-14,-5]].map(([x,z])=>{const m=protoMesh(pr.leg,'fcleg',GL.mats.people);m.parent=lift;m.position.set(x,32,z);glCast(m);return m;});
  return {root,lift,legs,body};
}

/* =========================================================
   THE RING
   ========================================================= */
const GLBULL={B:null,own:[],mats:[],bulls:[],Z0:200000};
const BU=44;   // ring units to world units
function glBullEnd(){
  if(!GLBULL.B)return;
  for(const m of GLBULL.own)m.dispose();for(const m of GLBULL.mats)m.dispose(true,true);for(const c of GLBULL.bulls)c.root.dispose(false,false);
  GLBULL.own=[];GLBULL.mats=[];GLBULL.bulls=[];GLBULL.B=null;W3.snap=true;
}
function glBullBuild(){
  const B2=BULL,s=GL.scene,Z0=GLBULL.Z0,sink=GL.matSink,R=RING_R*BU,Rn=mulberry(707);GLBULL.B=B2;GL.matSink=GLBULL.mats;
  const ground=MB().CreateGround('bg',{width:4000,height:4000},s);ground.position.set(0,-.5,Z0);const gm=new BABYLON.StandardMaterial('bgm',s);gm.diffuseColor=col3('#cdb488');gm.specularColor=BABYLON.Color3.Black();GLBULL.mats.push(gm);ground.material=gm;ground.receiveShadows=true;GLBULL.own.push(ground);
  // sand of the ring, raked
  const cv=document.createElement('canvas');cv.width=cv.height=512;const g=cv.getContext('2d');
  const gr=g.createRadialGradient(256,256,20,256,256,256);gr.addColorStop(0,'#e3c48e');gr.addColorStop(1,'#c9a066');g.fillStyle=gr;g.fillRect(0,0,512,512);
  for(let i=0;i<1800;i++){g.fillStyle=i%3?'rgba(120,80,40,.10)':'rgba(255,240,205,.16)';g.fillRect(Rn()*512,Rn()*512,1+Rn()*3,1+Rn()*2);}
  g.strokeStyle='rgba(140,95,50,.14)';g.lineWidth=2;for(let r=30;r<256;r+=18){g.beginPath();g.arc(256,256,r,0,TAU);g.stroke();}
  const sm=canvasMat('sand',cv);sm.alphaCutOff=0;
  const sand=MB().CreateDisc('sand',{radius:R+10,tessellation:48},s);sand.rotation.x=Math.PI/2;sand.position.set(0,.4,Z0);sand.material=sm;sand.receiveShadows=true;GLBULL.own.push(sand);
  // sand uv: disc UVs are 0..1 by default, which maps the picture across it
  const geo=new Geo();
  // the low wall round the ring, with gaps for the handlers, and a white boundary line
  for(let i=0;i<48;i++){const a0=i/48*TAU,a1=(i+1)/48*TAU;if(i%12===0)continue;const r=R+14;
    const p0=[Math.cos(a0)*r,Z0+Math.sin(a0)*r],p1=[Math.cos(a1)*r,Z0+Math.sin(a1)*r];
    geo.quad([p0[0],18,p0[1]],[p1[0],18,p1[1]],[p1[0],0,p1[1]],[p0[0],0,p0[1]],i%2?'#b8925a':'#a8834f');
    geo.quad([p0[0],18,p0[1]],[p1[0],18,p1[1]],[p1[0]*1.04,18,Z0+(p1[1]-Z0)*1.04],[p0[0]*1.04,18,Z0+(p0[1]-Z0)*1.04],'#e3c596');}
  for(let i=0;i<72;i++){const a0=i/72*TAU,a1=(i+.6)/72*TAU,r=R;geo.quad([Math.cos(a0)*r,1,Z0+Math.sin(a0)*r],[Math.cos(a1)*r,1,Z0+Math.sin(a1)*r],[Math.cos(a1)*(r-4),1,Z0+Math.sin(a1)*(r-4)],[Math.cos(a0)*(r-4),1,Z0+Math.sin(a0)*(r-4)],'#f6efe0');}
  // the crowd: rings of people behind the wall, more on the far side
  const robe=['#f4efe4','#f4efe4','#efe7d6','#1d1a1c','#c0392b','#2f6b4f','#e9c86a','#7a2f5a'],head=protoOf('rhead',()=>[shp(sph(8,6),'#b97d52',0,0,0)]);
  for(let row=0;row<3;row++)for(let i=0;i<110+row*16;i++){const a=i/(110+row*16)*TAU+row*.05;if(Math.sin(a)<-.55)continue;const r=R+34+row*20+Rn()*6,x=Math.cos(a)*r,z=Z0+Math.sin(a)*r,c=robe[(Rn()*robe.length)|0],h=22+Rn()*6;
    geo.box(x,row*8,z,12,h*1.3,10,c);geo.add(head,x,row*8+h*1.3+5,z,0,1.3);if(Rn()<.5){const hc=hex3(Rn()<.5?'#f7f3ea':'#a8322a');geo.add(protoOf('rcap',()=>[shp(cyl(5,13,14,8),'#ffffff',0,0,0)]),x,row*8+h*1.3+11,z,0,1.3,1.3,1.3,hc);}}
  // shade awnings, palms and the sea beyond the town
  for(const a of [Math.PI*.35,Math.PI*.5,Math.PI*.65]){const r=R+90,x=Math.cos(a)*r,z=Z0+Math.sin(a)*r;
    geo.box(x-38,0,z,3,60,3,'#6b4a2b');geo.box(x+38,0,z,3,60,3,'#6b4a2b');geo.quad([x-44,62,z-14],[x+44,62,z-14],[x+44,58,z+18],[x-44,58,z+18],'#e9dcc0');}
  for(let i=0;i<14;i++){const a=Rn()*Math.PI*.9+Math.PI*.05,r=R+130+Rn()*140;geo.add(palmProto((Rn()*3)|0),Math.cos(a)*r,0,Z0+Math.sin(a)*r,Rn()*TAU,1.5+Rn()*.5);}
  geo.quad([-3000,0,Z0+900],[3000,0,Z0+900],[3000,-2,Z0+2400],[-3000,-2,Z0+2400],'#4f9fb8');
  GLBULL.own.push(...geo.finish(true));
  GL.matSink=sink;
  GLBULL.bulls=[makeBovine(B2.a.col,B2.a.collar,false,1.05),makeBovine(B2.b.col,B2.b.collar,false,1.05)];
}
function glBull(){
  if(!GL.ok)return false;
  const B2=BULL;if(GLBULL.B!==B2){glBullEnd();if(GLB.B)glBattleEnd();if(GLR.R)glRaceEnd();if(GLD.D)glDiveEnd();glBullBuild();}
  const Z0=GLBULL.Z0,cam=GL.cam,A=B2.a,Bb=B2.b,mx=(A.x+Bb.x)/2*BU,mz=Z0+(A.z+Bb.z)/2*BU,sep=Math.hypot(A.x-Bb.x,A.z-Bb.z)*BU,asp=view.w/Math.max(1,view.h),so=shakeOffset();
  const D=(520+sep*.55)*Math.max(1,1.3/asp);
  GLBULL.cx=(GLBULL.cx??mx)+(mx-(GLBULL.cx??mx))*.08;GLBULL.cz=(GLBULL.cz??mz)+(mz-(GLBULL.cz??mz))*.08;GLBULL.d=(GLBULL.d??D)+(D-(GLBULL.d??D))*.05;
  cam.fov=.5;cam.position.set(GLBULL.cx*.6+so[0],GLBULL.d*.62+so[1],GLBULL.cz-GLBULL.d*.9);cam.setTarget(V3(GLBULL.cx*.6,20,GLBULL.cz+20));
  const n=nightAmount()*.7,du=duskAmount(),sun=GL.sun,d=sun.direction;
  sun.intensity=.74*(1-n)+.08;sun.diffuse.set(1,mix(.94,.66,du),mix(.82,.42,du));GL.hemi.intensity=mix(.62,.46,n);GL.hemi.diffuse.set(mix(1,.5,n),mix(.96,.58,n),mix(.9,.95,n));GL.hemi.groundColor.set(mix(.66,.22,n),mix(.56,.22,n),mix(.42,.36,n));
  GL.sg.darkness=mix(.36,.72,n);sun.position.set(-d.x*1500,-d.y*1500,Z0-d.z*1500);sun.orthoLeft=-700;sun.orthoRight=700;sun.orthoTop=700;sun.orthoBottom=-700;
  if(W3.lantern)W3.lantern.setEnabled(false);
  const sky=n>.4?[.16,.18,.3]:[mix(.62,.95,du),mix(.8,.66,du),mix(.92,.48,du)];GL.scene.clearColor.set(sky[0],sky[1],sky[2],1);GL.scene.fogColor.set(sky[0],sky[1],sky[2]);GL.scene.fogStart=1600;GL.scene.fogEnd=3600;
  [A,Bb].forEach((b,i)=>{const m=GLBULL.bulls[i],sp=Math.hypot(b.vx,b.vz);poseBovine(m,b.x*BU,Z0+b.z*BU,b.a,b.gait,sp>.25||b.push,b.push&&b.clash);
    m.lift.position.x=b.slamT>0?6:0;m.root.setEnabled(!(time-b.hitT<.3&&Math.floor((time-b.hitT)*20)%2));});
  GL.scene.render();
  const g=ctx,dp=view.dpr;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height);g.setTransform(dp,0,0,dp,0,0);
  // dust where the horns meet
  const e=GL.engine;for(const p of B2.dust){const q=(time-p.t0)/.9,pp=BABYLON.Vector3.Project(V3(p.x*BU,10+q*30,Z0+p.z*BU),BABYLON.Matrix.IdentityReadOnly,GL.scene.getTransformMatrix(),cam.viewport.toGlobal(e.getRenderWidth(),e.getRenderHeight())),k=view.w/e.getRenderWidth();
    g.fillStyle=`rgba(225,195,150,${.5*(1-q)})`;g.beginPath();g.arc(pp.x*k+(q*20*Math.sin(p.t0*9)),pp.y*k,6+q*16,0,TAU);g.fill();}
  drawBullHud(g,view.w,view.h);
  return true;
}

/* ---------- the ring master's corner in Pearl Harbour: a small pen with a tethered bull ---------- */
function bullPen3D(f){
  const geo=new Geo(),x=f.x,z=-f.y;
  for(let i=0;i<12;i++){const a=i/12*TAU;geo.box(x+Math.cos(a)*34,0,z+Math.sin(a)*24,4,22,4,'#6f4a2b','#57381f');}
  for(let i=0;i<12;i++){const a0=i/12*TAU,a1=(i+1)/12*TAU;for(const h of [9,17])geo.quad([x+Math.cos(a0)*34,h+2,z+Math.sin(a0)*24],[x+Math.cos(a1)*34,h+2,z+Math.sin(a1)*24],[x+Math.cos(a1)*34,h,z+Math.sin(a1)*24],[x+Math.cos(a0)*34,h,z+Math.sin(a0)*24],'#9a6a3d');}
  geo.box(x+14,0,z+8,16,8,8,'#7a5a3a','#3f6fa0');
  W3.own.push(...geo.finish(true));
  const b=makeBovine('#2b2724','#a8322a',false,.62);W3.penBull=b;b.root.position.set(x-6,0,z);b.root.rotation.y=.4;
  W3.dyn.push({m:b.body,anim:t=>{b.lift.rotation.z=Math.sin(t*.8)*.03;b.legs[0].rotation.z=Math.max(0,Math.sin(t*.5))*.2;}});
  W3.own.push({dispose:()=>b.root.dispose(false,false)});
}

/* =========================================================
   THE FARM: pens with gates, troughs and hay, and your herd wandering inside
   ========================================================= */
function farmYard3D(sc){
  const geo=new Geo();
  for(const k in PENS){const p=PENS[k],gx=(p.x0+p.x1)/2,gy=p.gate==='n'?p.y0:p.y1;
    const run=(x0,y0,x1,y1)=>{const len=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.round(len/26));
      for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;geo.box(x,0,-y,5,24,5,'#6f4a2b','#57381f');}
      const mx=(x0+x1)/2,my=(y0+y1)/2,h=y0===y1;for(const hh of [9,17])geo.box(mx,hh,-my,h?len:3,3.4,h?3:len,'#9a6a3d','#bd8e58');};
    run(p.x0,p.y0===gy?p.y1:p.y0,p.x1,p.y0===gy?p.y1:p.y0);run(p.x0,p.y0,p.x0,p.y1);run(p.x1,p.y0,p.x1,p.y1);
    run(p.x0,gy,gx-30,gy);run(gx+30,gy,p.x1,gy);
    // trough, hay and a shade roof in the back corner
    const by=p.gate==='n'?p.y1-26:p.y0+26;
    geo.box(p.x0+60,0,-by,70,12,16,'#7a5a3a','#3f6fa0');
    for(let i=0;i<3;i++)geo.box(p.x1-40-i*16,0,-(by+(p.gate==='n'?-8:8)),14,10+i%2*4,14,'#d9b860','#e9cc78');
    const sx=p.x1-60,sz=-by;geo.box(sx-34,0,sz,4,44,4,'#6b4a2b');geo.box(sx+34,0,sz,4,44,4,'#6b4a2b');geo.box(sx-34,0,sz+(p.gate==='n'?-30:30),4,40,4,'#6b4a2b');geo.box(sx+34,0,sz+(p.gate==='n'?-30:30),4,40,4,'#6b4a2b');
    geo.quad([sx-40,46,sz],[sx+40,46,sz],[sx+40,40,sz+(p.gate==='n'?-34:34)],[sx-40,40,sz+(p.gate==='n'?-34:34)],'#d9c08e');
  }
  W3.own.push(...geo.finish(true));
  // the herd: kept in step with P.farm every frame
  const live=new Map();
  const ctl={m:{isEnabled:()=>true,setEnabled(){}},anim:t=>{
    const F=farm(),ids=new Set();
    if(F)for(const a of F.herd){ids.add(a.id);let o=live.get(a.id);
      if(!o){const p=PENS[a.sp],m=a.sp==='camel'?makeFarmCamel(a.col,.9):makeBovine(a.col,a.collar,a.sp==='cow',a.sp==='bull'?.78:.7);
        o={m,a,p,x:rnd2(p.x0+40,p.x1-40),y:rnd2(p.y0+40,p.y1-40),dir:Math.random()*TAU,tx:null,wait:Math.random()*3,ph:0};live.set(a.id,o);}
      const dt=Math.min(.05,t-(o.last??t));o.last=t;
      if(o.wait>0){o.wait-=dt;o.moving=false;}
      else{if(o.tx==null){o.tx=rnd2(o.p.x0+30,o.p.x1-30);o.ty=rnd2(o.p.y0+30,o.p.y1-30);}
        const dx=o.tx-o.x,dy=o.ty-o.y,d=Math.hypot(dx,dy);
        if(d<4){o.tx=null;o.wait=2+Math.random()*5;o.moving=false;}
        else{const sp=a.sp==='camel'?22:16;o.x+=dx/d*sp*dt;o.y+=dy/d*sp*dt;const ta=Math.atan2(-dy,dx);let df=Math.atan2(Math.sin(ta-o.dir),Math.cos(ta-o.dir));o.dir+=clamp(df,-2*dt,2*dt);o.moving=true;o.ph+=dt*.9;}}
      if(a.sp==='camel'){o.m.root.position.set(o.x,0,-o.y);o.m.root.rotation.y=-o.dir;const s=o.moving?Math.sin(o.ph*TAU):0;o.m.legs.forEach((l,i)=>l.rotation.z=(i%2?s:-s)*.45);}
      else poseBovine(o.m,o.x,-o.y,o.dir,o.ph,o.moving,false);
    }
    for(const [id,o] of live)if(!ids.has(id)){o.m.root.dispose(false,false);live.delete(id);}
  }};
  W3.dyn.push(ctl);
  W3.own.push({dispose:()=>{for(const o of live.values())o.m.root.dispose(false,false);live.clear();}});
}
