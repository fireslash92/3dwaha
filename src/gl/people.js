// الشخصيات ثلاثية الأبعاد: ناصر وأهل القرية بأزيائهم العمانية، بهيكل له مفاصل (رقبة، كتفان، مرفقان، وركان، ركبتان)
// ووجه فيه عينان ترمشان وحاجبان وأنف وفم يتحرك وقت الكلام، وذيل دشداشة يتمايل، ورأس يلتفت نحو من يكلمه
'use strict';

/* =========================================================
   3D PEOPLE (models face south, -z). Joints:
   root → lift (hips, bob) → torso · hem · head(neck) · shoulder → elbow · hip → knee
   ========================================================= */
const FIG={},NECK=24.5,SHO_Y=22.4,SHO_X=8.4,HIP_Y=11,HIP_X=3.3;
function figureProtos(L,hero){
  const key=JSON.stringify(L)+(hero||'');if(FIG[key])return FIG[key];
  const torso=[],hem=[],hem2=[],tassel=[],veil=[],head=[],fem=isF(L),skin=L.skin||HP.skin,old=L.age==='old',child=!!L.child;
  const hh=(m,c,x,y,z,o)=>shp(m,c,x,y-NECK,z,o);            // head parts, measured from the neck joint
  const browC=L.beard||L.hair||(fem?'#2a1c16':'#2a1e16');
  // the face: skin, ears, eyes with whites and a glint, brows, nose, cheeks
  const face=(zf=0)=>{
    head.push(hh(sph(17,14),skin,0,31.5,0),hh(sph(3,6),skin,-8.3,31,0,{s:[.6,1,1]}),hh(sph(3,6),skin,8.3,31,0,{s:[.6,1,1]}));
    for(const s of [-1,1]){
      // set into the face: a flat white, a flat iris just on top of it, and a hooded upper lid
      head.push(hh(sph(3.1,12),'#f6efe4',s*3.1,32.2,-7.45+zf,{s:[1,1.12,.3]}),hh(sph(2.1,12),'#3a2418',s*3.1,32,-7.82+zf,{s:[1,1.15,.22]}),hh(sph(.7,6),'#ffffff',s*2.6,32.8,-8.02+zf,{s:[1,1,.4]}),
        hh(sph(3.5,10),shade3(skin,-.05),s*3.1,33.5,-7.25+zf,{s:[1.02,.55,.42]}));
      head.push(hh(boxm(3.6,.9,1),browC,s*3.3,35.6,-7.4+zf,{r:[0,0,s*(old?.18:-.08)]}));
      if(child||fem)head.push(hh(sph(1,8),'#e8907a',s*5.5,29.6,-6.6+zf,{s:[1.8,1,.4]}));
    }
    head.push(hh(sph(1,8),shade3(skin,-.06),0,30.4,-8.3+zf,{s:[1.4,1.8,1.3]}));
    if(old)head.push(hh(boxm(5,.4,.6),shade3(skin,-.14),0,34.1,-7.6+zf),hh(boxm(1.6,.4,.6),shade3(skin,-.12),-5,30,-7+zf,{r:[0,0,.6]}),hh(boxm(1.6,.4,.6),shade3(skin,-.12),5,30,-7+zf,{r:[0,0,-.6]}));
  };
  let arm,fore,thigh,shin,hemPivot=0,hemLen=0;
  if(hero==='tunic'){
    const P0=HP;
    torso.push(shp(cyl(13,13,16.6,14),P0.tunic,0,16.6,0),shp(sph(14,12),P0.tunic,0,22.4,0,{s:[1,.5,.9]}),shp(cyl(2.6,16.6,16.9,14),P0.belt,0,12.6,0),shp(boxm(3,3.2,1.4),P0.buckle,0,12.6,-8.2),
      shp(boxm(1.3,6.5,.8),P0.tunicHi,0,18.5,-7.3),shp(tor(12.5,4.4,12),P0.scarf,0,24.6,0),shp(boxm(3.4,8,1.6),P0.scarfSh,5,20.5,-6.6,{r:[0,0,.14]}),
      shp(boxm(11.5,11,5.5),P0.pack,0,17.6,8.4),shp(boxm(11.9,4,5.9),P0.packSh,0,21.4,8.4),shp(boxm(2,2,1),P0.buckle,0,19,11.4),shp(cyl(4,5.4,6,10),skin,0,25,0));
    face();
    head.push(hh(sph(19,12),P0.hair,0,33.6,1.9,{s:[1,.94,1]}),hh(sph(8,6),P0.hair,-3.4,38.2,-6,{s:[1.2,.7,1]}),hh(sph(8,6),P0.hair,3.6,38.4,-5.6,{s:[1.2,.7,1]}),
      hh(cyl(6,0,5,5),P0.hair,-2.4,43.4,0,{r:[0,0,.3]}),hh(cyl(6.5,0,5,5),P0.hairHi,1.6,43.8,.5,{r:[0,0,-.25]}),hh(cyl(5,0,4.4,5),P0.hair,4.6,42.2,1,{r:[0,0,-.6]}));
    arm=[shp(cyl(5.6,4.8,4.4,10),P0.tunicSh,0,-2.6,0),shp(sph(4.8,8),P0.tunicSh,0,0,0)];
    fore=[shp(cyl(4.4,4.4,4,10),P0.tunicSh,0,-2.2,0),shp(cyl(1.2,4.6,4.6,10),P0.tunic,0,-4.2,0),shp(sph(4.4,8),skin,0,-5.4,0)];
    thigh=[shp(cyl(4.6,4.9,4.5,10),P0.pants,0,-2.3,0)];
    shin=[shp(cyl(3.4,4.4,4.2,10),P0.pants,0,-1.7,0),shp(boxm(5.6,5,7.2),P0.boot,0,-4.6,-.8),shp(boxm(5.8,1.6,7.6),P0.bootSh,0,-6.3,-.8)];
  }else{
    const c=fem?L.dress:L.robe,cs=fem?L.dressSh:L.robeSh;
    if(fem){
      hemPivot=12.6;
      torso.push(shp(cyl(10.5,12,16.5,16),c,0,17.85,0),shp(sph(13.4,12),c,0,22.4,0,{s:[1,.5,.9]}),shp(boxm(5,7.5,1),L.emb||cs,0,18.6,-6.3),shp(boxm(2.4,2.4,1.2),L.emb2||c,0,19.8,-6.5));
      hemLen=5.25;hem.push(shp(cyl(5.3,16.5,18.75,16),c,0,-2.625,0));
      hem2.push(shp(cyl(5.25,18.75,21,16),c,0,-2.625,0),shp(cyl(2.6,20,21.4,16),L.emb||c,0,-3.95,0),shp(cyl(.9,19,19.4,16),L.emb2||cs,0,-1.35,0));
      for(let i=0;i<8;i++){const a=i/8*TAU;hem.push(shp(boxm(1.6,4.8,.6),shade3(c,-.12),Math.sin(a)*8.9,-2.6,-Math.cos(a)*8.9,{r:[0,-a,0]}));hem2.push(shp(boxm(1.6,4.6,.6),shade3(c,-.12),Math.sin(a)*10,-2.3,-Math.cos(a)*10,{r:[0,-a,0]}));}
      torso.push(shp(cyl(11,15,17.6,14),L.scarfSh||L.scarf,0,24.4,2.6));
      face(-.2);
      veil.push(shp(boxm(15,15,1.8),L.scarf,0,-7.2,0),shp(boxm(15.4,1.4,2),L.scarfTrim||L.scarfSh||L.scarf,0,-14.4,0),shp(sph(1,8),L.scarf,0,-1,0,{s:[8,2.6,1.6]}));
      head.push(hh(sph(20.4,14),L.scarf,0,32.6,2.4,{s:[1,1.02,.98]}),hh(tor(14.6,1.3,18),L.scarfTrim||L.scarfDot||L.scarf,0,32.4,-4.9,{r:[Math.PI/2-.12,0,0]}));
      if(!old)head.push(hh(sph(9,8),'#2a1c16',0,36.6,-4.6,{s:[1.5,.5,.6]}));
      if(L.scarfDot)for(let i=0;i<7;i++){const a=-1.2+i*.4;head.push(hh(sph(1.4,5),L.scarfDot,Math.sin(a)*10,33+Math.cos(a)*5,2.4-Math.cos(a)*8.6));}
    }else{
      hemPivot=13;
      torso.push(shp(cyl(10,12.6,14.9,16),c,0,18,0),shp(sph(14,12),c,0,22.4,0,{s:[1,.5,.9]}),
        shp(boxm(.6,9,.4),cs,0,19.5,-6.6),shp(cyl(3,6,6.6,10),skin,0,24.8,0));
      tassel.push(shp(cyl(5.6,.9,.9,5),L.tassel||cs,0,-2.8,0),shp(sph(2.2,6),L.tassel||cs,0,-6.2,-.3,{s:[1,1.6,1]}));
      hemLen=5;hem.push(shp(cyl(5.05,14.9,16.05,16),c,0,-2.5,0));
      hem2.push(shp(cyl(5,16.05,17.2,16),c,0,-2.5,0),shp(cyl(1.4,17,17.4,16),cs,0,-4.4,0));
      for(let i=0;i<7;i++){const a=i/7*TAU+.4;hem.push(shp(boxm(1.2,4.4,.5),shade3(c,-.08),Math.sin(a)*7.7,-2.3,-Math.cos(a)*7.7,{r:[0,-a,0]}));hem2.push(shp(boxm(1.2,4.2,.5),shade3(c,-.08),Math.sin(a)*8.3,-2.2,-Math.cos(a)*8.3,{r:[0,-a,0]}));}
      face(L.beard?-.3:0);
      if(L.hair&&L.head!=='none')head.push(hh(sph(17.8,12),L.hair,0,31.9,1.5));
      if(L.beard)head.push(hh(sph(15,12),L.beard,0,old?27:28,-1.9,{s:[1,old?.9:.72,.86]}),hh(sph(5,8),L.beard,0,29.4,-8,{s:[1.5,.4,.5]}));
      if(L.head==='kumma'){const hw=L.hw||['#f7f3ea','#a9472a'];head.push(hh(cyl(7,15.4,17,16),hw[0],0,38.4,.3),hh(cyl(2.4,17.3,17.5,16),hw[1],0,36.3,.3),hh(cyl(.7,9,9,12),hw[1],0,42,.3),hh(cyl(1.2,16,16.4,16),hw[1],0,40.4,.3));
        for(let i=0;i<10;i++){const a=i/10*TAU;head.push(hh(sph(1.4,4),hw[1],Math.cos(a)*8.3,38.6,.3+Math.sin(a)*8.3));}}
      else if(L.head==='massar'){const hw=L.hw||['#6d3b7a','#e3a23c','#f3ead8'];veil.push(shp(boxm(4.6,10,1.2),hw[0],0,-5,0),shp(boxm(4.8,1.6,1.4),hw[1],0,-9.6,0),shp(boxm(4.8,1,1.4),hw[2]||hw[1],0,-7.6,0));head.push(hh(sph(21,14),hw[0],0,38,.4,{s:[1,.56,1]}),hh(tor(17.6,3.6,16),hw[1],0,36,.4),hh(tor(13,2.6,14),hw[2]||hw[1],0,40.6,.4),hh(sph(5.4,8),hw[1],6.4,39.4,-6.6),
        hh(tor(15.6,1.2,16),hw[2]||hw[1],0,37.6,.4,{r:[.25,0,0]}));}
      else if(L.hair)head.push(hh(sph(19,12),L.hair,0,33.4,1.9));
    }
    if(L.cane)torso.push(shp(cyl(31,1.5,1.5,6),'#7b5231',11.6,15.5,-4),shp(sph(3.2,6),'#7b5231',11.6,31,-4));
    arm=[shp(cyl(5.6,4.9,4.7,10),cs,0,-2.6,0),shp(sph(5,8),cs,0,0,0)];
    fore=[shp(cyl(4.4,4.7,5.2,10),cs,0,-2.2,0),shp(sph(4.2,8),skin,0,-5.4,0)];
    thigh=null;
    shin=fem?[shp(cyl(4,3.4,3.2,8),L.sirwal||'#6a4126',0,-2,0),shp(sph(1,8),'#3a2418',0,-4.6,-1.2,{s:[4.6,2.4,7.6]})]
      :[shp(cyl(4,3,2.8,8),skin,0,-2,0),shp(sph(1,8),'#6b4026',0,-4.8,-1.2,{s:[5,2,8.4]}),shp(boxm(1.2,1.4,5),'#4a2a14',0,-3.6,-2)];
  }
  const mk=a=>a&&a.length?makeProto(a,false):null;
  const lids=makeProto([-1,1].map(s=>shp(sph(3.5,10),skin,s*3.1,-1.9,.15,{s:[1.02,1,.42]})),false);
  const mouth=makeProto([shp(sph(1,10),'#6a2a22',0,0,0,{s:[2.8,1,1]}),shp(sph(1,8),'#f6ece4',0,.35,-.3,{s:[2.2,.4,.6]})],false);
  return FIG[key]={torso:mk(torso),hem:mk(hem),hem2:mk(hem2),tassel:mk(tassel),veil:mk(veil),veilAt:fem?[0,35-NECK,9.2]:[5,36.5-NECK,8.6],hemLen,head:mk(head),arm:mk(arm),fore:mk(fore),thigh:mk(thigh),shin:mk(shin),lids,mouth,hemPivot,
    sc:child?.82:1,hero:!!hero,headScale:child?1.12:1,mouthZ:L.beard?-8.95:-8.1,eyeZ:fem?-7.7:L.beard?-7.8:-7.5};
}
function makeFigure(L,hero,name){
  const pr=figureProtos(L,hero),sc=GL.scene,N=(n,p,x=0,y=0,z=0)=>{const t=new BABYLON.TransformNode(n,sc);t.parent=p;t.position.set(x,y,z);return t;};
  const root=new BABYLON.TransformNode('p_'+name,sc),lift=N('l',root);root.scaling.setAll(pr.sc*1.06);
  const mesh=(p,n,parent,x=0,y=0,z=0,shadow=true)=>{if(!p)return null;const m=protoMesh(p,n,GL.mats.people);m.parent=parent;m.position.set(x,y,z);m.receiveShadows=false;if(shadow)glCast(m);return m;};
  const body=mesh(pr.torso,'torso',lift);
  const hem=pr.hem?mesh(pr.hem,'hem',lift,0,pr.hemPivot,0):null,hem2=hem&&pr.hem2?mesh(pr.hem2,'hem2',hem,0,-pr.hemLen,0):null,tassel=pr.tassel?mesh(pr.tassel,'tassel',lift,0,21.4,-6.9):null;
  const head=N('neck',lift,0,NECK,0);head.scaling.setAll(pr.headScale);mesh(pr.head,'head',head);
  const lids=mesh(pr.lids,'lids',head,0,34.4-NECK,pr.eyeZ,false);
  const veil=pr.veil?mesh(pr.veil,'veil',head,...pr.veilAt):null;
  const mouth=mesh(pr.mouth,'mouth',head,0,28.1-NECK,pr.mouthZ,false);
  const limb=(side,isArm)=>{
    const j=N(isArm?'shoulder':'hip',lift,side*(isArm?SHO_X:HIP_X),isArm?SHO_Y:HIP_Y,0);
    if(isArm){mesh(pr.arm,'upper',j);const e=N('elbow',j,0,-5.2,0);mesh(pr.fore,'fore',e);j.elbow=e;}
    else{if(pr.thigh)mesh(pr.thigh,'thigh',j);const k=N('knee',j,0,-4.4,0);mesh(pr.shin,'shin',k);j.knee=k;}
    return j;};
  const f={root,lift,body,hem,hem2,tassel,veil,head,lids,mouth,armL:limb(-1,true),armR:limb(1,true),legL:limb(-1,false),legR:limb(1,false),
    yaw:0,hero:pr.hero,cane:!!L.cane,blinkAt:1+Math.random()*3,lookY:0,lookX:0,talkA:0};
  f.armL.rotation.z=-.1;f.armR.rotation.z=.1;
  return f;
}
const DIR_YAW={down:0,up:Math.PI,left:Math.PI/2,right:-Math.PI/2};
// o: {look:{x,y}} turns the head toward someone, {talk:true} moves the mouth and hands
function poseFigure(f,x,y,dir,moving,phase,dt,t,seed=0,o){
  f.root.position.set(x,0,-y);
  let d=DIR_YAW[dir]-f.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));f.yaw+=d*Math.min(1,dt*12);f.root.rotation.y=f.yaw;
  const sw=moving?Math.sin(phase):0,cw=moving?Math.cos(phase):0,H=f.hero,A=H?.62:.42,K=H?.9:.55,ARM=H?.7:.45;
  // legs: thigh swings, knee bends while the leg travels forward
  f.legL.rotation.x=sw*A;f.legR.rotation.x=-sw*A;
  f.legL.knee.rotation.x=-K*Math.max(0,cw);f.legR.knee.rotation.x=-K*Math.max(0,-cw);
  // arms swing against the legs, elbows soften on the forward swing
  const idle=Math.sin(t*1.3+seed)*.035;
  f.armL.rotation.x=-sw*ARM+idle;f.armR.rotation.x=f.cane?-.25:sw*ARM-idle;
  f.armL.elbow.rotation.x=.22+Math.max(0,-sw)*.45;f.armR.elbow.rotation.x=f.cane?.5:.22+Math.max(0,sw)*.45;
  // hips bob and twist; the body breathes when still
  f.lift.position.y=moving?Math.abs(sw)*1.5:Math.sin(t*2.2+seed)*.3;
  f.lift.rotation.x=moving?.05:0;
  if(f.body){f.body.rotation.y=moving?sw*.07:0;f.body.scaling.y=moving?1:1+Math.sin(t*2.2+seed)*.012;}
  if(f.hem||f.veil)clothStep(f,x,y,moving,sw,cw,dt,t,seed);
  // the head looks at whoever is near, and nods while speaking
  let ly=0,lx=0;
  if(o&&o.look){const wx=o.look.x-x,wz=-(o.look.y-y),wa=Math.atan2(-wx,-wz);let rel=Math.atan2(Math.sin(wa-f.yaw),Math.cos(wa-f.yaw));ly=clamp(rel,-.9,.9);lx=.06;}
  else if(!moving)ly=Math.sin(t*.37+seed)*.25;
  const talk=!!(o&&o.talk);f.talkA+=((talk?1:0)-f.talkA)*Math.min(1,dt*8);
  f.lookY+=(ly-f.lookY)*Math.min(1,dt*6);f.lookX+=(lx-f.lookX)*Math.min(1,dt*6);
  f.head.rotation.y=f.lookY;f.head.rotation.x=f.lookX+f.talkA*Math.sin(t*7.3+seed)*.06+(moving?.04:0);f.head.rotation.z=f.talkA*Math.sin(t*3.1+seed)*.04;
  if(talk){f.armR.rotation.x=-.5-Math.max(0,Math.sin(t*2.6+seed))*.4;f.armR.elbow.rotation.x=1.1+Math.sin(t*5.2)*.15;f.armR.rotation.z=.25;}
  else f.armR.rotation.z=.1;
  // the mouth opens and closes with the words; eyes blink every few seconds
  if(f.mouth)f.mouth.scaling.y=1+f.talkA*Math.max(0,Math.sin(t*15+seed)*Math.sin(t*6.1+seed*2))*2.2;
  if(f.lids){if(t>f.blinkAt+.14)f.blinkAt=t+2+Math.random()*3.5;const b=t>f.blinkAt?1:.04;f.lids.scaling.y=b;f.lids.setEnabled(b>.05);}
}
/* the hem of the dishdasha or the dress lags behind the body, swings when it stops or turns, and flutters in the wind;
   the furakha at the neck swings on its own. Each is a spring (stiffness and damping) driven by the body's motion */
function clothStep(f,x,y,moving,sw,cw,dt,t,seed){
  const px=x,pz=-y,h=Math.max(dt,1e-3);let c=f.cl;
  if(!c)c=f.cl={px,pz,vx:0,vz:0,yaw:f.yaw,s:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]};
  let vx=(px-c.px)/h,vz=(pz-c.pz)/h;if(Math.hypot(vx,vz)>420){vx=vz=0;c.vx=c.vz=0;}
  const ax=clamp((vx-c.vx)/h,-1600,1600),az=clamp((vz-c.vz)/h,-1600,1600);c.px=px;c.pz=pz;c.vx=vx;c.vz=vz;
  let yr=(f.yaw-c.yaw);yr=Math.atan2(Math.sin(yr),Math.cos(yr))/h;c.yaw=f.yaw;
  // into the figure's own frame (it faces -z)
  const co=Math.cos(f.yaw),si=Math.sin(f.yaw),lvx=vx*co-vz*si,lvz=vx*si+vz*co,lax=ax*co-az*si,laz=ax*si+az*co;
  const wind=(scene&&!scene.interior?1:0)*(.012+.01*Math.sin(t*.41+seed))*Math.sin(t*2.3+seed*1.7);
  const tx=clamp(lvz*.0011+laz*.00022+(moving?-sw*.045-.02:0)+wind,-.3,.3),tz=clamp(-lvx*.0011-lax*.00022+(moving?cw*.03:0)+wind*.6,-.3,.3);
  const S=c.s,spring=(i,target,K,D)=>{S[i+1]+=((target-S[i])*K-S[i+1]*D)*h;S[i]+=S[i+1]*h;S[i]=clamp(S[i],-.38,.38);return S[i];};
  // the upper ring, then the lower one following it with more lag, then a little twist when turning
  if(f.hem){f.hem.rotation.x=spring(0,tx,95,11);f.hem.rotation.z=spring(2,tz,95,11);}
  if(f.hem2){f.hem2.rotation.x=spring(4,S[0]*.75+tx*.45,62,7);f.hem2.rotation.z=spring(6,S[2]*.75+tz*.45,62,7);}
  if(f.hem)f.hem.rotation.y=spring(8,clamp(-yr*.05,-.3,.3),70,9);
  // the shayla's back and the massar's end lift behind the head when walking, and stream in the wind
  if(f.veil){f.veil.rotation.x=spring(12,clamp(lvz*.0028+laz*.0006+wind*3-(moving?.08:0),-.9,.25),40,5);f.veil.rotation.z=spring(14,clamp(-lvx*.002+wind*1.6,-.5,.5),40,5);}
  if(f.tassel)f.tassel.rotation.x=spring(10,clamp(lvz*.002+laz*.0005+(moving?Math.sin(t*14+seed)*.12:0)+wind*2,-.7,.7),48,4);
}
function disposeFigure(f){f.root.dispose(false,false);}
const heroLookKey=()=>(P.eq.body==='dishdasha'||P.eq.body==='eidrobe'?'robe':'tunic')+(P.eq.head==='kumma'||P.eq.head==='eidkumma'?'K':'')+(P.eq.body==='eidrobe'||P.eq.head==='eidkumma'?'E':'');
const EID_KUMMA={hw:['#ffffff','#c9a046']};
function heroFigure(){
  const k=heroLookKey();
  const eid=k.endsWith('E'),kum=k.includes('K');
  if(k.startsWith('robe'))return makeFigure(Object.assign({},HERO_ROBE,eid?{tassel:'#c9a046',robe:'#ffffff'}:{},{head:kum?'kumma':'x',hw:(eid?EID_KUMMA:HERO_KUMMA).hw,hair:HP.hair,skin:HP.skin}),'','hero');
  if(kum){ // tunic with a kumma: reuse the tunic body and hide the spikes under the cap
    const f=makeFigure({skin:HP.skin},'tunic','hero'),cap=protoMesh(protoOf('herokumma'+(eid?'E':''),()=>[shp(cyl(7.4,16.6,18.6,16),(eid?EID_KUMMA:HERO_KUMMA).hw[0],0,39.4,1),shp(cyl(2.4,18.9,19.1,16),(eid?EID_KUMMA:HERO_KUMMA).hw[1],0,37,1),shp(cyl(5,10,16.4,14),(eid?EID_KUMMA:HERO_KUMMA).hw[0],0,44,1)],false),'cap',GL.mats.people);
    cap.parent=f.head;cap.position.y=-NECK;glCast(cap);return f;
  }
  return makeFigure({skin:HP.skin},'tunic','hero');
}
