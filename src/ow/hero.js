// ناصر في العالم المفتوح: مشي وجري وقفز وتدحرج وثلاث ضربات متتابعة بعصا السفر، على هيكله نفسه (hero-rig.js)
'use strict';

const H={x:576,y:640,h:0,vx:0,vy:0,vh:0,yaw:Math.PI,air:false,run:0,ph:0,act:null,at:0,combo:0,queue:false,comboT:0,inv:0,dodgeCd:0,hurtT:9,calm:9,down:0,steps:0,landT:9,rig:null,trail:[],staff:null,coyote:0,jumpQ:0,atkQ:0};
const RUN=196,WALK=84,GRAV=640,JUMP=236,ROLL_T=.52;
// each blow: how long, when it lands, how far it reaches, how wide, how strong, how far it carries him
const BLOWS=[{T:.40,hit:.15,next:.24,reach:60,arc:1.25,k:1,push:85,go:120},{T:.42,hit:.16,next:.26,reach:62,arc:1.35,k:1.15,push:95,go:120},{T:.66,hit:.29,next:.6,reach:78,arc:1.7,k:1.75,push:260,go:190,big:true}];
const fwdOf=yaw=>[-Math.sin(yaw),Math.cos(yaw)];             // in map terms: x east, y south
const yawTo=(dx,dy)=>Math.atan2(-dx,dy);
const angDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));

const heroModel=()=>OW.real?'nasser_real':'nasser_tunic';
function heroInit(){
  const I=H.rig=rigMake(heroModel());I.yaw=H.yaw;
  // the travelling staff: cedar wood, a metal foot and a bound grip
  H.staff=protoMesh(makeProto([shp(cyl(46,1.9,1.5,8),'#8a5a31',0,0,0),shp(cyl(3,2.5,2.2,8),'#c9a046',0,22,0),shp(sph(3.4,8),'#6b4526',0,24.4,0),shp(cyl(7,2.3,2.3,8),'#a8322a',0,-4,0),shp(cyl(2.4,1.9,1.4,8),'#5a5148',0,-22.4,0)],false),'staff',GL.mats.people);
  H.staff.rotationQuaternion=new BABYLON.Quaternion();H.staff.alwaysSelectAsActiveMesh=true;glCast(H.staff);
  I.after=staffFollow;if(OW.real)OW.real.hero(I);else heroHair(I);
  // the sweep of light the staff leaves
  const n=14,m=new BABYLON.Mesh('trail',GL.scene),vd=new BABYLON.VertexData(),ix=[],col=[];for(let i=0;i<n-1;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);for(let i=0;i<n;i++){const a=(1-i/(n-1))**1.4;col.push(a*.9,a*.78,a*.5,1,a*.12,a*.08,a*.03,1);}
  vd.positions=new Float32Array(n*6);vd.normals=new Float32Array(n*6).fill(1);vd.colors=col;vd.indices=ix;vd.applyToMesh(m,true);const tm=new BABYLON.StandardMaterial('trail',GL.scene);tm.disableLighting=true;tm.emissiveColor=new BABYLON.Color3(1,1,1);tm.alphaMode=BABYLON.Engine.ALPHA_ADD;tm.alpha=.95;tm.backFaceCulling=false;tm.disableDepthWrite=true;m.material=tm;m.hasVertexAlpha=false;m.alwaysSelectAsActiveMesh=true;m.isPickable=false;m.setEnabled(false);H.trailM=m;H.trailN=n;
}
// the camera now lives behind him, where the model's head is smooth: locks of hair over the back of it, moving with the head bone
function heroHair(I){
  const L=[],R=mulberry(77);[[76,4,8],[52,4,9],[26,6,9.5],[0,7,9.5],[-26,7,8]].forEach(([el,n,len],j)=>{for(let i=0;i<n;i++){
    const az=((i+.5)/n-.5)*2.5+(j%2?.12:-.1)+(R()-.5)*.14,e=el*Math.PI/180,r=9.3,x=Math.sin(az)*Math.cos(e),y=Math.sin(e),z=Math.cos(az)*Math.cos(e);
    // the lock starts on the skull and hangs down along it, its tip lifted a little
    const o=V3(x,y,z),dn=V3(0,-1,0).subtract(o.scale(-y)).normalize(),d=dn.add(o.scale(.02+R()*.12)).normalize(),m=cyl(len,.3,7.4,6);m.scaling.z=.42;
    const zz=o.subtract(d.scale(BABYLON.Vector3.Dot(o,d))).normalize(),xx=BABYLON.Vector3.Cross(d,zz),mt=new BABYLON.Matrix();BABYLON.Matrix.FromXYZAxesToRef(xx,d,zz,mt);
    m.bakeCurrentTransformIntoVertices();m.rotationQuaternion=BABYLON.Quaternion.FromRotationMatrix(mt);m.position=o.scale(r).add(d.scale(len*.34));L.push({m,c:['#54281a','#643220','#47200f'][(i+j)%3]});}});
  const h=H.hair=protoMesh(makeProto(L,false),'hair',RIG.hairMat||GL.mats.people),k=1.06;h.scaling.setAll(k);h.alwaysSelectAsActiveMesh=true;glCast(h);
  h.parent=null;
}
const HAIR_Y=10.2;
// placed once over the head in the first quiet frame, then carried by the head bone's own matrix
function hairFollow(I){
  rigBoneAt(I,'head');const w=I.nodes.head.getWorldMatrix(),h=H.hair;
  if(!H.hairM){const p=w.getTranslation(),q=BABYLON.Matrix.Compose(V3(1.06,1.06,1.06),BABYLON.Quaternion.RotationYawPitchRoll(I.yaw,0,0),V3(p.x-Math.sin(I.yaw)*1.4,p.y+HAIR_Y,p.z-Math.cos(I.yaw)*1.4));H.hairM=q.multiply(BABYLON.Matrix.Invert(w));}
  h.freezeWorldMatrix(H.hairM.multiply(w));h.setEnabled(I.root.isEnabled());
}
const heroGround=()=>floorAt(H.x,H.y,H.h);
const heroBusy=()=>H.down>0||!!H.act;

/* ---------- what the buttons ask for ---------- */
function heroJump(){H.jumpQ=.14;}
function heroAttack(){H.atkQ=.22;}
function heroDodge(){
  if(H.down>0||H.act==='dodge'||H.dodgeCd>0||H.air)return;
  const m=moveInput();let d=[m.x,m.y];if(Math.hypot(...d)<.2)d=fwdOf(H.yaw);const l=Math.hypot(...d);
  H.guard=false;H.act='dodge';H.at=0;H.dir=[d[0]/l,d[1]/l];H.yaw=yawTo(...H.dir);H.inv=Math.max(H.inv,.4);H.queue=false;H.combo=0;snd('dodge',.6);puffDust(H.x,H.y,H.h,7);
}
function startBlow(){
  const b=BLOWS[H.combo];H.act='atk';H.at=0;H.hitDone=false;H.queue=false;H.atkQ=0;H.trail.length=0;
  // turned by the stick, then helped onto the nearest monster in reach
  const m=moveInput();if(Math.hypot(m.x,m.y)>.3)H.yaw=yawTo(m.x,m.y);
  let best=null,bs=1e9;for(const f of targets()){if(f.dead)continue;const dx=f.x-H.x,dy=f.y-H.y,d=Math.hypot(dx,dy);if(d>185||Math.abs(f.h-H.h)>60)continue;const s=d+70*Math.abs(angDiff(yawTo(dx,dy),H.yaw))-(f===H.lock?400:0);if(s<bs){bs=s;best=f;}}
  if(best){H.yaw=yawTo(best.x-H.x,best.y-H.y);const gap=Math.hypot(best.x-H.x,best.y-H.y)-best.r-26;H.go=clamp(gap/b.hit,0,330);}else H.go=b.go;
  snd(b.big?'heavy':'swing',.6);
}
function landBlow(){const b=BLOWS[H.combo],[fx,fy]=fwdOf(H.yaw);if(!strikeArc(b)&&b.big)puffDust(H.x+fx*40,H.y+fy*40,H.h,6);}
function strikeArc(b){
  const [fx,fy]=fwdOf(H.yaw);let any=false;
  for(const f of targets()){if(f.dead)continue;const dx=f.x-H.x,dy=f.y-H.y,d=Math.hypot(dx,dy);if(d>b.reach+f.r||Math.abs(f.h-H.h)>52)continue;if(d>f.r+12&&Math.acos(clamp((dx*fx+dy*fy)/d,-1,1))>b.arc)continue;
    const reel=f.st==='stun'&&!f.boss&&f.stunT,crit=!!reel||Math.random()<.04+stat('luk')*.01,atk=stat('atk');foeHurt(f,rollDmg(Math.max(atk*.55,atk*2-f.d.def)*b.k*(crit?1.6:1)),fx,fy,b,crit);any=true;}
  if(any){OWT.stop=b.big?.085:.045;shakeCam(b.big?5:2.2);snd(b.big?'smash':'hit',.75);buzz(b.big?28:12);gainMP(1);gauge(b.big?7:4);}
  return any;
}
// f: who struck, for a guard to answer; shot: a thing thrown, which cannot be made to reel
function heroHurt(dmg,fromX,fromY,f=null,shot=false){
  if(H.inv>0||H.down>0)return false;if(A.ward>0)dmg=Math.ceil(dmg*.65);
  if(H.guard&&Math.abs(angDiff(yawTo(fromX-H.x,fromY-H.y),H.yaw))<1.9){if(H.guardT<PARRY){parried(shot?null:f);return 'parry';}
    dmg=Math.max(1,Math.round(dmg*.25));P.hp=Math.max(1,curHP()-dmg);H.calm=0;H.inv=.35;const q=Math.hypot(H.x-fromX,H.y-fromY)||1;H.vx=(H.x-fromX)/q*210;H.vy=(H.y-fromY)/q*210;popNum(H.x,H.y,H.h+56,AR(dmg),'dim');snd('guard',.6);shakeCam(2);gauge(3);return true;}
  gauge(4);P.hp=Math.max(0,curHP()-dmg);H.calm=0;H.hurtT=0;H.inv=.75;const d=Math.hypot(H.x-fromX,H.y-fromY)||1;H.kx=(H.x-fromX)/d*230;H.ky=(H.y-fromY)/d*230;H.act='hurt';H.at=0;H.queue=false;H.combo=0;
  popNum(H.x,H.y,H.h+56,AR(dmg),'bad');snd('hurt',.7);shakeCam(6);buzz(45);flashHurt();
  if(P.hp<=0){H.down=.001;H.act=null;H.inv=9;snd('down',.8);toast('وقع ناصر…',A.in&&A.down<=0&&A.cd.life<=0?'عائشة قريبة':BOSS.on?'الحارس يرجع لحجره':'يرجع للنافورة بعد لحظات');H.lock=null;for(const f of FOES)if(!f.dead&&f.st!=='wander')foeSet(f,'back');}
  return true;
}
function heroHome(far){const w=far==='clearing';H.x=w?590:576;H.y=w?-1690:560;H.h=w?heightAt(H.x,H.y):0;H.vx=H.vy=H.vh=0;H.lock=null;H.guard=false;P.mp=stat('mp');H.air=false;H.act=null;H.down=0;H.inv=2;H.yaw=Math.PI;P.hp=stat('hp');CAMR.yaw=0;CAMR.snap=true;if(A.in){A.down=0;A.st='follow';P.ally.hp=allyMax();allyTo();}saveOW();}

function heroStep(dt){
  H.at+=dt;H.hurtT+=dt;H.calm+=dt;H.landT+=dt;H.inv=Math.max(0,H.inv-dt);H.dodgeCd=Math.max(0,H.dodgeCd-dt);H.jumpQ=Math.max(0,H.jumpQ-dt);H.atkQ=Math.max(0,H.atkQ-dt);H.comboT=Math.max(0,H.comboT-dt);
  if(H.down>0){H.down+=dt;H.vx=H.vy=0;if(H.down>3.2)heroHome(Math.hypot(H.x-OW.clearing.x,H.y-OW.clearing.y)<BOSS.R+10?'clearing':0);}
  const m=moveInput(),ml=Math.min(1,Math.hypot(m.x,m.y)),running=ml>.05&&(m.run||ml>.86);
  let wx=0,wy=0,acc=11;
  if(H.down>0){}
  else if(H.act==='dodge'){const k=H.at/ROLL_T,v=355*(1-.55*k);wx=H.dir[0]*v;wy=H.dir[1]*v;acc=60;if(k>=1){H.act=null;H.dodgeCd=.12;}}
  else if(H.act==='hurt'){const k=Math.max(0,1-H.at/.3);wx=H.kx*k;wy=H.ky*k;acc=40;if(H.at>.36)H.act=null;}
  else if(H.act==='atk'){
    const b=BLOWS[H.combo],[fx,fy]=fwdOf(H.yaw);if(H.at<b.hit){wx=fx*H.go;wy=fy*H.go;}acc=26;
    if(H.atkQ>0&&H.at>.07){H.queue=true;H.atkQ=0;}
    if(!H.hitDone&&H.at>=b.hit){H.hitDone=true;landBlow();}
    if(H.queue&&H.hitDone&&H.at>=b.next){H.combo=(H.combo+1)%BLOWS.length;startBlow();}
    else if(H.at>=b.T||(H.hitDone&&H.at>b.next+.05&&ml>.3)){H.act=null;H.comboT=.45;H.combo=(H.combo+1)%BLOWS.length;}
  }else if(SKACT[H.act]){[wx,wy,acc]=skillMove();skillStep(dt);}
  else{
    const sp=H.guard?46:running?RUN*(heroSpeed()/SPEED):WALK*Math.max(.35,ml/.86);if(ml>.05){wx=m.x/Math.hypot(m.x,m.y)*sp;wy=m.y/Math.hypot(m.x,m.y)*sp;if(!H.guard)H.yaw+=angDiff(yawTo(m.x,m.y),H.yaw)*Math.min(1,dt*(H.air?5:14));}
    if(H.air)acc=3.2;
    if(H.atkQ>0&&!H.air&&!H.guard){if(H.comboT<=0)H.combo=0;startBlow();}
    if(H.jumpQ>0&&H.coyote>0){H.vh=JUMP;H.air=true;H.jumpQ=0;H.coyote=0;snd('jump',.4);puffDust(H.x,H.y,H.h,4);}
  }
  const e=1-Math.exp(-dt*acc);H.vx+=(wx-H.vx)*e;H.vy+=(wy-H.vy)*e;
  const ox=H.x,oy=H.y;moveBody(H,H.vx*dt,H.vy*dt,9,H.h,H.air);
  // bodies do not stand inside each other
  if(H.act!=='dodge')for(const f of targets()){if(f.dead||f.type==='wisp'||f.boss&&f.st==='swoop'||Math.abs(f.h-H.h)>40)continue;const dx=H.x-f.x,dy=H.y-f.y,d=Math.hypot(dx,dy)||.01,q=f.r+8;if(d<q)moveBody(H,dx/d*(q-d),dy/d*(q-d),9,H.h,H.air);}
  const g=heroGround();
  if(H.air){H.vh-=GRAV*dt;H.h+=H.vh*dt;if(H.h<=g&&H.vh<=0){H.air=false;H.h=g;H.landT=0;if(H.vh<-120){snd('land',.45);puffDust(H.x,H.y,H.h,5);}H.vh=0;}H.coyote=Math.max(0,H.coyote-dt);}
  else if(g<H.h-14){H.air=true;H.vh=-20;}
  else{H.h+=(g-H.h)*Math.min(1,dt*22);if(Math.abs(g-H.h)>12)H.h=g>H.h?g-12:g+12;
    const s=slopeAt(H.x,H.y,9),l=Math.hypot(...s);if(l>STEEP+.12&&g<=heightAt(H.x,H.y)+.5){const q=150*dt;moveBody(H,-s[0]/l*q,-s[1]/l*q,9,H.h,false);}      // too steep to stand on: he slides down
    H.coyote=.1;}
  H.moved=Math.hypot(H.x-ox,H.y-oy);H.speed=H.moved/Math.max(dt,.001);
  if(!H.air&&!H.act){H.ph+=H.moved/(H.speed>130?84:52)*TAU;H.steps+=H.moved;if(H.steps>(H.speed>130?42:26)){H.steps=0;snd('step',H.speed>130?.42:.25);if(H.speed>130&&Math.random()<.6)puffDust(H.x,H.y,H.h,1);}}
  // out of danger he gets his breath back
  if(H.calm>6&&H.down<=0&&curHP()<stat('hp')){H.regen=(H.regen||0)+dt*stat('hp')*.05;if(H.regen>=1){P.hp=Math.min(stat('hp'),curHP()+Math.floor(H.regen));H.regen%=1;}}
  hero.x=H.x;hero.y=H.y;hero.moving=H.speed>8;
}

/* ---------- his body, frame by frame ---------- */
const ease=k=>{k=clamp(k,0,1);return k*k*(3-2*k);};
function heroPose(dt,t){
  const I=H.rig,S=1.06,sp=H.speed||0,free=!H.act&&!H.air&&H.down<=0,run=free?smooth(100,165,sp):0;H.run+=(run-H.run)*Math.min(1,dt*10);
  const walking=free&&sp>10&&H.run<.6;let pitch=0,x=H.x,z=-H.y,h=H.h;
  const land=H.landT<.2?Math.sin(H.landT/.2*Math.PI):0;h-=land*2.4;
  if(H.act==='dodge'){const k=ease(H.at/ROLL_T);pitch=-TAU*k;const real=!!OW.real,c=(real?21.5:15)*S,[fx,fy]=fwdOf(H.yaw),up=Math.cos(pitch),fr=-Math.sin(pitch);
    // the body turns about its middle, not its feet
    x-=fx*c*fr;z+=fy*c*fr;h+=c*(1-up)-(real?Math.min(1,Math.sin(Math.PI*k)*1.7)*(13+19*Math.min(0,up)+(k>.5?12*Math.min(1,(k-.5)*8,(1-k)*12):0)):0);}
  if(H.down>0){pitch=1.45*ease(H.down/.45);h+=2*ease(H.down/.45);}
  rigDrive(I,{x,z,h,wx:H.x,wy:H.y,yaw:H.yaw,snap:H.act==='dodge',moving:walking,phase:H.ph,speed:clamp(sp/68,.6,2),dt,t,pitch,shut:H.down>.4,mood:H.down>0||H.hurtT<.5?'pain':H.act==='atk'||SKACT[H.act]||H.fight?'fierce':curHP()<=stat('hp')*.25?'tired':'calm'});
  if(OW.real)OW.real.heroFace(I,t,H.down>.4);
  const Bd=(n,a,b=0,c=0)=>{const q=I.bend[n]||[0,0,0];rigBend(I,n,q[0]+a,q[1]+b,q[2]+c);};
  const r=H.run,s=Math.sin(H.ph),c=Math.cos(H.ph);
  if(r>.01){
    I.root.position.y+=r*2.4*Math.abs(c);
    Bd('thigh.L',(-.95*s-.22)*r);Bd('thigh.R',(.95*s-.22)*r);Bd('shin.L',(.25+1.3*Math.max(0,c))*r);Bd('shin.R',(.25+1.3*Math.max(0,-c))*r);
    Bd('upperarm.L',(.95*s+.1)*r,0,.12*r);Bd('upperarm.R',(-.8*s+.05)*r,0,-.12*r);Bd('forearm.L',-1.35*r);Bd('forearm.R',-1.15*r);Bd('chest',.24*r,-.16*s*r);Bd('head',-.16*r,.1*s*r);}
  if(H.air){const up=clamp(H.vh/JUMP,-1,1);Bd('thigh.L',-1.05+.25*up);Bd('shin.L',1.25);Bd('thigh.R',-.15-.3*up);Bd('shin.R',.75);Bd('upperarm.L',-.5-.5*up,0,.75);Bd('upperarm.R',-.4-.5*up,0,-.75);Bd('forearm.L',-.5);Bd('forearm.R',-.5);Bd('chest',.14);}
  if(land>0){Bd('thigh.L',-.6*land);Bd('thigh.R',-.6*land);Bd('shin.L',1.0*land);Bd('shin.R',1.0*land);Bd('chest',.25*land);}
  if(H.act==='dodge'){const k=Math.sin(clamp(H.at/ROLL_T,0,1)*Math.PI);Bd('chest',.75*k);Bd('head',.5*k);for(const q of ['L','R']){Bd('thigh.'+q,-1.9*k);Bd('shin.'+q,2.0*k);Bd('upperarm.'+q,-1.2*k);Bd('forearm.'+q,-1.4*k);}}
  if(H.gk>.01){const g=H.gk,p=H.parryT<.3?Math.sin(H.parryT/.3*Math.PI):0;Bd('upperarm.R',(-1.15-.5*p)*g,0,.05*g);Bd('forearm.R',(-.75+.5*p)*g);Bd('upperarm.L',(-1.25-.5*p)*g,0,-.05*g);Bd('forearm.L',(-.7+.5*p)*g);Bd('chest',(.12+.15*p)*g);Bd('thigh.L',-.35*g);Bd('shin.L',.5*g);Bd('thigh.R',.12*g);Bd('shin.R',.3*g);Bd('head',-.05*g);I.root.position.y-=1.3*g;}
  if(H.act==='hurt'){const k=Math.sin(clamp(H.at/.36,0,1)*Math.PI);Bd('chest',-.45*k);Bd('head',-.3*k);Bd('upperarm.L',-.7*k,0,.4*k);Bd('upperarm.R',-.5*k,0,-.4*k);Bd('thigh.L',-.4*k);}
  H.swing=SKACT[H.act]?skillPose(Bd,I):0;
  if(H.act==='atk'){
    const b=BLOWS[H.combo],w=b.hit*.62,k=H.at,wind=ease(k/w)*(1-ease((k-w)/(b.hit*.75))),cut=ease((k-w)/(b.hit*.85)),out=1-ease((k-b.hit*1.55)/(b.T-b.hit*1.45)),on=out*ease(k/.05);H.swing=on;
    if(b.big){                                   // overhead, both hands, thrown down with the whole body
      if(OW.real){Bd('upperarm.R',.55*cut*on);Bd('upperarm.L',.5*cut*on);Bd('forearm.L',.4*cut*on);}
      const a=-3.0*wind-1.05*cut*(1-wind);Bd('upperarm.R',a*on,0,-.1*on);Bd('upperarm.L',a*.92*on,0,.32*on);Bd('forearm.R',(-.55*wind-.12)*on);Bd('forearm.L',(-.7*wind-.3)*on);Bd('chest',(-.38*wind+.62*cut)*on);Bd('head',(.2*wind-.35*cut)*on);
      Bd('thigh.L',-.95*cut*on);Bd('shin.L',.75*cut*on);Bd('thigh.R',.5*cut*on);I.root.position.y+=(9*Math.sin(clamp(k/b.hit,0,1)*Math.PI)-3.2*cut)*on;}
    else{                                        // flat sweeps, one way then back
      const d=H.combo?-1:1,tw=d*(1.0*wind-1.05*cut);Bd('chest',.16*on,tw*on);Bd('hips',0,tw*.25*on);Bd('head',0,-tw*.75*on);
      Bd('upperarm.R',-1.45*on,0,(d>0?-.95*wind+.35*cut:.55*wind-.75*cut)*on);Bd('forearm.R',(-.75*wind-.08)*on);Bd('upperarm.L',.35*on,0,.45*on);Bd('forearm.L',-.9*on);
      Bd('thigh.L',(d>0?-.65:.3)*cut*on);Bd('shin.L',.4*cut*on);Bd('thigh.R',(d>0?.35:-.6)*cut*on);Bd('shin.R',.3*cut*on);}
  }
  // the real boy's arms hang a little bent: straightened as he strikes, so the staff follows the blow
  if(OW.real&&H.swing>0)Bd('forearm.R',.52*H.swing);
  if(H.down>0){Bd('upperarm.L',-.4,0,.9);Bd('upperarm.R',-.4,0,-.9);}
  // a short blink of light while a blow cannot touch him again
  I.root.setEnabled(!(H.inv>0&&H.hurtT<.75&&H.hurtT>.1&&Math.floor(H.hurtT*18)%2&&H.down<=0));H.staff.setEnabled(I.root.isEnabled());
}
// the staff sits in his right hand: upright when he walks, along the arm when he strikes (called after the bones have moved)
const _up=new BABYLON.Vector3(0,1,0);
function staffFollow(){
  if(H.hair)hairFollow(H.rig);
  const I=H.rig,hand=rigBoneAt(I,'hand.R'),el=I.nodes['forearm.R'].getAbsolutePosition(),arm=hand.subtract(el).normalize(),[fx,fy]=fwdOf(I.yaw),k=H.swing||0,rn=H.run||0;
  const carry=V3(fx*(.2+.75*rn),1-.45*rn,-fy*(.2+.75*rn)).normalize(),dir=carry.scale(1-k).add(arm.scale(k)).normalize(),g=(H.gk||0)*(1-k);if(g>.01)dir.copyFrom(dir.scale(1-g).add(V3(fy,.34,fx).scale(g)).normalize());if(H.act==='dodge'||H.down>0)dir.copyFrom(V3(fy,.12,fx).normalize());
  const ax=BABYLON.Vector3.Cross(_up,dir),l=ax.length(),an=Math.atan2(l,BABYLON.Vector3.Dot(_up,dir));H.staff.rotationQuaternion.copyFrom(l<1e-4?BABYLON.Quaternion.Identity():BABYLON.Quaternion.RotationAxis(ax.scale(1/l),an));
  const off=(5+15*k)*(1-g)-9*g,ao=OW.real?0:2;H.staff.position.set(hand.x+arm.x*ao+dir.x*off,hand.y+arm.y*ao+dir.y*off,hand.z+arm.z*ao+dir.z*off);
  const T=H.trail,on=H.act==='atk'&&H.at>BLOWS[H.combo].hit*.5&&H.at<BLOWS[H.combo].hit*1.9||H.act==='falcon'&&H.at>.1&&H.at<.42||H.act==='wadi'&&H.at>.45&&H.at<.75;
  if(on){const p=H.staff.position;T.unshift([p.x+dir.x*25,p.y+dir.y*25,p.z+dir.z*25,p.x-dir.x*2,p.y-dir.y*2,p.z-dir.z*2]);if(T.length>H.trailN)T.pop();}else if(T.length)T.splice(-2,2);
  H.trailM.setEnabled(T.length>2);if(T.length>2){const a=new Float32Array(H.trailN*6);for(let i=0;i<H.trailN;i++)a.set(T[Math.min(i,T.length-1)],i*6);H.trailM.updateVerticesData(BABYLON.VertexBuffer.PositionKind,a);}
}
