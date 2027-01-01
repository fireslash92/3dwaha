// القتال الكامل: الصد في وقته، القفل على العدو، مهارات ناصر الأربع، الكرات المضيئة، ودوائر الإنذار، والكلام القصير على الشاشة
'use strict';

// everything that can be struck now: the beasts of the land, and the guardian with his fireflies while he is awake
const targets=()=>BOSS.on?[...FOES,BOSS.f,...BOSS.wisps]:FOES;
const members=()=>A.in&&A.down<=0?[H,A]:[H];
const curMPf=()=>Math.min(P.mp==null?stat('mp'):P.mp,stat('mp'));
function gainMP(n){P.mp=clamp(curMPf()+n,0,stat('mp'));}
function gainXP(n,x,y,h){const l0=levelOf(P.xp);P.xp+=n;popNum(x,y,h,'خبرة +'+AR(n),'xp');const l=levelOf(P.xp);if(l===l0)return false;P.hp=stat('hp');P.mp=stat('mp');P.ally.hp=allyMax();const s=SKL.filter(k=>k.lv>l0&&k.lv<=l).map(k=>k.name);toast('ارتفع مستواك إلى '+AR(l),s.length?'تعلّمت: '+s.join(' و'):'زادت صحتك وقوتك');snd('level',.6);return true;}

/* ---------- marks on the ground, kept and used again ---------- */
const MARKS=[];
function lineTex(){if(OW.wl)return OW.wl;const t=new BABYLON.DynamicTexture('wl',{width:64,height:256},GL.scene,true),g=t.getContext();g.clearRect(0,0,64,256);const r=g.createLinearGradient(0,0,0,256);r.addColorStop(0,'rgba(255,255,255,.75)');r.addColorStop(1,'rgba(255,255,255,.25)');g.fillStyle=r;g.fillRect(3,3,58,250);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(4,4,56,248);t.hasAlpha=true;t.update();return OW.wl=t;}
function markMesh(c,al,tex){const q=new BABYLON.StandardMaterial('warn',GL.scene);q.disableLighting=true;q.emissiveColor=col3(c);q.opacityTexture=tex;q.alpha=al;q.disableDepthWrite=true;q.zOffset=-4;q.backFaceCulling=false;q.fogEnabled=false;const g=MB().CreateGround('warn',{width:2,height:2,subdivisions:10,updatable:true},GL.scene);g.material=q;g.setEnabled(false);g.isPickable=false;return g;}
function markFree(kind){let m=MARKS.find(q=>!q.on&&q.kind===kind);if(!m){m={kind,a:markMesh(kind==='wave'?'#ffe08a':'#ff5a3a',.95,kind==='line'?lineTex():warnTex(true)),b:kind==='ring'?markMesh('#ff3a20',.5,warnTex(false)):null};MARKS.push(m);}m.on=true;return m;}
function markOff(m){if(!m||!m.on)return;m.on=false;m.a.setEnabled(false);if(m.b)m.b.setEnabled(false);}
function markRing(m,x,y,r,k){m.z=[x,y,r];drape(m.a,x,y,r);if(m.b)drape(m.b,x,y,r*clamp(k,.05,1));}
// a strip from a point along an angle
function markLine(m,x,y,a,len,w,k){m.l=[x,y,a,len,w];const g=m.a,p=g.getVerticesData('position'),u=g.__uv||(g.__uv=g.getVerticesData('uv').slice()),c=Math.cos(a),s=Math.sin(a);for(let i=0;i<p.length/3;i++){const q=(u[i*2+1])*len,o=(u[i*2]*2-1)*w,X=x+c*q-s*o,Y=y+s*q+c*o;p[i*3]=X;p[i*3+1]=heightAt(X,Y)+1.8;p[i*3+2]=-Y;}g.updateVerticesData('position',p);g.refreshBoundingInfo();g.material.alpha=.35+.5*k+.12*Math.sin(time*24);g.setEnabled(true);}
// is this spot about to be struck? Aisha asks, and steps aside
function dangerAt(x,y){
  for(const m of MARKS){if(!m.on)continue;if(m.kind==='ring'&&m.z&&Math.hypot(x-m.z[0],y-m.z[1])<m.z[2]+14)return [x-m.z[0],y-m.z[1]];
    if(m.kind==='line'&&m.l){const [a,b,q,len,w]=m.l,dx=x-a,dy=y-b,t=dx*Math.cos(q)+dy*Math.sin(q),o=-dx*Math.sin(q)+dy*Math.cos(q);if(t>-10&&t<len+14&&Math.abs(o)<w+16)return [-Math.sin(q)*(o<0?-1:1),Math.cos(q)*(o<0?-1:1)];}}
  for(const f of FOES)if(f.st==='wind'&&!f.dead){const [a,b,r]=foeAim(f);if(Math.hypot(x-a,y-b)<r+14)return [x-a,y-b];}
  return null;}

/* ---------- balls of light: Nasser's spark, Aisha's thread, the fireflies' glow ---------- */
const SHOTS=[];
function shoot(o){
  let s=SHOTS.find(q=>!q.on);if(!s){if(SHOTS.length>23)return null;const m=MB().CreatePlane('shot',{size:1},GL.scene),q=new BABYLON.StandardMaterial('shot',GL.scene);q.disableLighting=true;q.opacityTexture=GL.glowTex;q.alphaMode=BABYLON.Engine.ALPHA_ADD;q.disableDepthWrite=true;q.backFaceCulling=false;q.fogEnabled=false;m.material=q;m.billboardMode=7;m.isPickable=false;const c=m.clone('shotc');c.material=q.clone('shotc');c.material.emissiveColor=new BABYLON.Color3(1,1,.94);s={m,c};SHOTS.push(s);}
  const a=Math.atan2(o.ty-o.y,o.tx-o.x);Object.assign(s,{on:true,t:0,life:2.6,home:0,side:'us',from:null,target:null,r:9,size:24,sp:330,vh:0},o,{a});s.m.material.emissiveColor=col3(o.col||'#ffb04a');s.m.setEnabled(true);s.c.setEnabled(true);return s;}
function shotOff(s){s.on=false;s.m.setEnabled(false);s.c.setEnabled(false);}
function shotsStep(dt){for(const s of SHOTS){if(!s.on)continue;s.t+=dt;if(s.t>s.life){shotOff(s);continue;}
  const q=s.target;if(q&&!q.dead){const w=Math.atan2(q.y-s.y,q.x-s.x);s.a+=clamp(angDiff(w,s.a),-s.home*dt,s.home*dt);const d=Math.hypot(q.x-s.x,q.y-s.y),th=(q.h||0)+(q===H||q===A?26:Math.min(40,(q.K?q.K.hy:50)*.55));s.h+=(th-s.h)*Math.min(1,dt*s.sp/Math.max(30,d));}
  s.x+=Math.cos(s.a)*s.sp*dt;s.y+=Math.sin(s.a)*s.sp*dt;const g=heightAt(s.x,s.y);if(s.h<g+5)s.h=g+5;
  if(solidsAt(s.x,s.y).some(o=>!o.low&&s.h<o.base+o.top&&(o.w?s.x>o.x&&s.x<o.x+o.w&&s.y>o.y&&s.y<o.y+o.h:Math.hypot(s.x-o.x,s.y-o.y)<o.r))){puffHit(s.x,s.y,s.h,false);shotOff(s);continue;}
  if(s.side==='us'){for(const f of targets()){if(f.dead||Math.hypot(f.x-s.x,f.y-s.y)>f.r+s.r||Math.abs(s.h-f.h)>110)continue;s.hit(f,s);puffHit(s.x,s.y,s.h,true);snd('spark',.5);shotOff(s);break;}}
  else for(const q of members()){if(Math.hypot(q.x-s.x,q.y-s.y)>s.r+9||s.h-q.h>54)continue;const r=hurtMember(q,s.dmg,s.x-Math.cos(s.a)*20,s.y-Math.sin(s.a)*20,s.from,true);if(!r)continue;
    // parried: it goes back to whoever sent it
    if(r==='parry'&&s.from&&!s.from.dead){s.side='us';s.target=s.from;s.home=9;s.t=0;s.sp*=1.5;s.a+=Math.PI;s.hit=f=>foeHurt(f,s.dmg*2,Math.cos(s.a),Math.sin(s.a),{push:60,big:true},true);break;}puffHit(s.x,s.y,s.h,false);shotOff(s);break;}}}
function shotsPose(t){for(const s of SHOTS){if(!s.on)continue;const k=s.size*(1+.12*Math.sin(t*40+s.a*9));s.m.position.set(s.x,s.h,-s.y);s.m.scaling.setAll(k*1.7);s.c.position.copyFrom(s.m.position);s.c.scaling.setAll(k*.7);if(Math.random()<.5)emitAt(FXP.glow,s.x,s.y,s.h-3,1);}}

/* ---------- Nasser's guard: the staff held across. Raised just before the blow, it turns it aside and the striker reels ---------- */
const PARRY=.24;
const wantGuard=()=>!PAUSED&&(KEY.KeyL||KEY.KeyF||H.gBtn);
function guardStep(dt){
  const w=!!wantGuard(),can=H.down<=0&&!H.air&&(!H.act||H.act==='atk'&&H.hitDone);H.gOff=(H.gOff||0)+dt;
  if(w&&can){if(!H.guard){H.guard=true;H.guardT=H.gOff>.3?0:PARRY;if(H.act==='atk'){H.act=null;H.combo=0;H.queue=false;}snd('guard',.25);}H.guardT+=dt;const f=H.lock||nearestFoe(200);if(f)H.yaw+=angDiff(yawTo(f.x-H.x,f.y-H.y),H.yaw)*Math.min(1,dt*16);}
  else if(H.guard){H.guard=false;H.gOff=0;}
  H.gk=(H.gk||0)+((H.guard?1:0)-(H.gk||0))*Math.min(1,dt*22);H.parryT=(H.parryT==null?9:H.parryT)+dt;}
function nearestFoe(max){let b=null,bs=max;for(const f of targets()){if(f.dead||Math.abs(f.h-H.h)>70)continue;const d=Math.hypot(f.x-H.x,f.y-H.y);if(d<bs){bs=d;b=f;}}return b;}
function parried(f){OWT.stop=.1;H.parryT=0;gainMP(3);gauge(14);popNum(H.x,H.y,H.h+62,'صدّة!','crit');snd('parry',.8);shakeCam(3);buzz(20);const [fx,fy]=fwdOf(H.yaw);puffHit(H.x+fx*16,H.y+fy*16,H.h+28,true);H.inv=Math.max(H.inv,.35);if(f&&!f.dead){if(f.parried)f.parried();else{foeSet(f,'stun');f.stunT=1.7;f.vx=fx*120;f.vy=fy*120;}}}
// whoever is struck, and from where; the answer says whether it landed
function hurtMember(q,dmg,x,y,f,shot){return q===H?heroHurt(dmg,x,y,f,shot):allyHurt(dmg,x,y);}

/* ---------- holding one enemy in view ---------- */
function toggleLock(){
  if(H.lock){H.lock=null;return;}const [fx,fy]=camF();let b=null,bs=1e9;for(const f of targets()){if(f.dead)continue;const dx=f.x-H.x,dy=f.y-H.y,d=Math.hypot(dx,dy);if(d>520)continue;const s=d*(1.6-(dx*fx+dy*fy)/Math.max(d,1));if(s<bs){bs=s;b=f;}}
  H.lock=b;if(b)snd('alert',.2);}
function lockStep(dt){
  let f=H.lock;if(!f)return;if(f.dead||!targets().includes(f)){H.lock=f=nearestFoe(300);if(!f)return;}
  const dx=f.x-H.x,dy=f.y-H.y,d=Math.hypot(dx,dy);if(d>640||H.down>0){H.lock=null;return;}
  if(CAMR.touch>.35&&d>18){CAMR.yaw+=angDiff(Math.atan2(dx,-dy),CAMR.yaw)*Math.min(1,dt*4.5);CAMR.pitch+=((f.boss?.2:.3)-CAMR.pitch)*Math.min(1,dt*1.5);}}

/* ---------- the four skills: names and costs from the first game ---------- */
const SKL=[{id:'falcon',name:'ضربة الصقر',mp:3,lv:1,cd:3},{id:'spark',name:'شرارة',mp:4,lv:1,cd:1.4},{id:'breeze',name:'نسمة شافية',mp:6,lv:2,cd:9},{id:'wadi',name:'ضربة عين الوادي',mp:0,lv:1,cd:1,full:true}];
for(const s of SKL)s.t=0;
const SKACT={falcon:.56,spark:.5,breeze:.9,wadi:1.25};
function gauge(n){const a=P.gauge||0;P.gauge=clamp(a+n,0,100);if(a<100&&P.gauge>=100){toast('امتلأت العزيمة','ضربة عين الوادي جاهزة');snd('level',.35);}}
function useSkill(i){
  const s=SKL[i];if(!s||H.down>0||H.air||H.act==='dodge'||H.act==='hurt'||SKACT[H.act])return false;
  if(levelOf(P.xp)<s.lv){toast(s.name,'تتعلّمها في المستوى '+AR(s.lv));return false;}if(s.t>0)return false;
  if(s.full&&P.gauge<100){toast('العزيمة ما امتلأت','تمتلئ كلما ضربت وصدّيت');return false;}if(curMPf()<s.mp){toast('الطاقة ما تكفي','ترجع مع الضرب ومع الوقت');return false;}
  const f=H.lock||nearestFoe(i===1?420:260);H.act=s.id;H.at=0;H.hitDone=false;H.queue=false;H.combo=0;H.guard=false;H.aimF=f;s.t=s.cd;gainMP(-s.mp);if(s.full){P.gauge=0;H.inv=Math.max(H.inv,1.3);}
  if(f&&i!==2)H.yaw=yawTo(f.x-H.x,f.y-H.y);else{const m=moveInput();if(Math.hypot(m.x,m.y)>.3)H.yaw=yawTo(m.x,m.y);}
  if(s.id==='falcon'){const d=f?Math.hypot(f.x-H.x,f.y-H.y)-f.r-22:120;H.go=clamp(d/.2,0,820);H.inv=Math.max(H.inv,.3);H.trail.length=0;snd('dodge',.7);}else snd(s.id==='wadi'?'charge':'cast',.55);
  return true;}
function skillMove(){if(H.act!=='falcon')return [0,0,16];const [fx,fy]=fwdOf(H.yaw);return H.at>.1&&H.at<.3?[fx*H.go,fy*H.go,60]:[0,0,24];}
function skillStep(dt){
  const k=H.act,[fx,fy]=fwdOf(H.yaw);
  if(!H.hitDone){
    if(k==='falcon'&&H.at>.28){H.hitDone=true;strikeArc({reach:74,arc:1.5,k:2.1,push:230,big:true});}
    if(k==='spark'&&H.at>.2){H.hitDone=true;const f=H.aimF&&!H.aimF.dead?H.aimF:null,wis=stat('wis');shoot({x:H.x+fx*16,y:H.y+fy*16,h:H.h+36,tx:f?f.x:H.x+fx*200,ty:f?f.y:H.y+fy*200,target:f,home:5,col:'#ff8a2a',size:26,hit:(q,s)=>foeHurt(q,rollDmg(Math.max(6,wis*2.3+9-q.d.def*.5)),Math.cos(s.a),Math.sin(s.a),{push:110,big:true})});snd('spark',.5);}
    if(k==='breeze'&&H.at>.45){H.hitDone=true;const n=Math.round(stat('hp')*.32+stat('wis')*1.5);healOne(H,n);if(A.in&&A.down<=0&&Math.hypot(A.x-H.x,A.y-H.y)<200)healOne(A,Math.round(n*.7));}
    if(k==='wadi'&&H.at>.62){H.hitDone=true;const atk=stat('atk')+stat('wis');ringFx(H.x,H.y,H.h,'#8fe0ff');for(const f of targets()){if(f.dead)continue;const dx=f.x-H.x,dy=f.y-H.y,d=Math.hypot(dx,dy)||1;if(d<210+f.r)foeHurt(f,rollDmg(Math.max(20,atk*3.4-f.d.def)),dx/d,dy/d,{push:300,big:true},true);}shakeCam(9);buzz(60);snd('smash',.9);OWT.stop=.1;}}
  if(H.at>=SKACT[k])H.act=null;}
function healOne(q,n){if(q===H){P.hp=Math.min(stat('hp'),curHP()+n);}else P.ally.hp=Math.min(allyMax(),allyHP()+n);popNum(q.x,q.y,q.h+58,'+'+AR(n),'heal');emitAt(FXP.glow,q.x,q.y,q.h+10,26);snd('heal',.5);}
// how his body does it
function skillPose(Bd,I){
  const k=H.at,T=SKACT[H.act];if(!T)return 0;const on=ease(k/.07)*(1-ease((k-T+.16)/.16));
  if(H.act==='falcon'){const w=1-ease((k-.08)/.06),c=ease((k-.1)/.16);Bd('chest',(.1+.5*c)*on,(-.9*w+.6*c)*on);Bd('upperarm.R',(-.5*w-1.5*c)*on,0,(-.7*w)*on);Bd('forearm.R',-.9*w*on);Bd('upperarm.L',.8*c*on,0,.3*on);Bd('thigh.L',-1.0*c*on);Bd('shin.L',.6*c*on);Bd('thigh.R',.75*c*on);Bd('shin.R',.4*c*on);Bd('head',-.4*c*on);return on;}
  if(H.act==='spark'){const c=ease((k-.1)/.1);Bd('chest',(-.16+.3*c)*on,.35*c*on);Bd('upperarm.L',(-.6-1.0*c)*on,0,-.1*on);Bd('forearm.L',(-1.5*(1-c)-.1)*on);Bd('thigh.R',.3*c*on);Bd('thigh.L',-.35*c*on);return 0;}
  if(H.act==='breeze'){const c=Math.sin(clamp(k/T,0,1)*Math.PI);Bd('upperarm.L',-1.5*c,0,.5*c);Bd('upperarm.R',-.9*c,0,-.4*c);Bd('forearm.L',-.7*c);Bd('head',-.3*c);Bd('chest',-.14*c);return 0;}
  // the staff lifted high, a leap, and driven into the ground
  const u=ease(k/.34),d=ease((k-.5)/.12);Bd('upperarm.R',(-2.7*u*(1-d)-.9*d)*on,0,-.1*on);Bd('upperarm.L',(-2.5*u*(1-d)-.9*d)*on,0,.3*on);Bd('forearm.R',-.25*on);Bd('forearm.L',-.3*on);Bd('chest',(-.3*u*(1-d)+.6*d)*on);Bd('head',(-.3*u*(1-d)-.1*d)*on);Bd('thigh.L',-1.0*d*on);Bd('shin.L',.9*d*on);Bd('thigh.R',.4*d*on);Bd('shin.R',.5*d*on);I.root.position.y+=(24*Math.sin(clamp((k-.2)/.4,0,1)*Math.PI)-3*d)*on;return on*(1-.0*d);}
const RINGS=[];
function ringFx(x,y,h,c,max=210){let r=RINGS.find(q=>!q.on);if(!r){const m=MB().CreateCylinder('rfx',{height:1,diameter:2,tessellation:40,cap:0},GL.scene),q=new BABYLON.StandardMaterial('rfx',GL.scene);q.disableLighting=true;q.opacityTexture=fadeTex();q.alphaMode=BABYLON.Engine.ALPHA_ADD;q.disableDepthWrite=true;q.backFaceCulling=false;q.fogEnabled=false;m.material=q;m.isPickable=false;r={m};RINGS.push(r);}Object.assign(r,{on:true,t:0,x,y,h,max});r.m.material.emissiveColor=col3(c);r.m.setEnabled(true);}
function fadeTex(){if(OW.fd)return OW.fd;const t=new BABYLON.DynamicTexture('fade',{width:64,height:64},GL.scene,true),g=t.getContext();g.clearRect(0,0,64,64);for(let i=0;i<64;i++){const r=g.createLinearGradient(0,64,0,0),a=.55+.45*Math.sin(i*.9)*Math.sin(i*2.3);r.addColorStop(0,`rgba(255,255,255,${.9*a})`);r.addColorStop(.35,`rgba(255,255,255,${.35*a})`);r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(i,0,1,64);}t.hasAlpha=true;t.update();t.wrapU=1;return OW.fd=t;}
function ringsPose(dt){for(const r of RINGS){if(!r.on)continue;r.t+=dt;const k=r.t/.55;if(k>1){r.on=false;r.m.setEnabled(false);continue;}const q=r.max*(1-(1-k)**2);r.m.position.set(r.x,r.h+16*(1-k),-r.y);r.m.scaling.set(q,46*(1-k)+4,q);r.m.material.alpha=(1-k)*.95;}}

/* ---------- a line of speech at the foot of the screen, and what to do next ---------- */
const SAY={q:[],t:0};
function say(who,text,s=3.4){SAY.q.push([who,text,s]);}
function sayTick(dt){const e=$('say');if(SAY.t>0&&(SAY.t-=dt)<=0)e.classList.remove('show');if(SAY.t<=-.25&&SAY.q.length||SAY.t===0&&SAY.q.length){const [w,x,s]=SAY.q.shift();e.innerHTML='<b></b><span></span>';e.firstChild.textContent=w;e.lastChild.textContent=x;e.classList.add('show');SAY.t=s;}else if(SAY.t<=0&&SAY.q.length)SAY.t-=dt+.001;}
function goal(){return !P.flags.aisha?['عائشة تنتظرك عند مدخل الغابة',A.hx,A.hy]:BOSS.on?['اهزم حارس النور',BOSS.f.x,BOSS.f.y]:!P.flags.boss?[levelOf(P.xp)<2?'تقوّى للمستوى ٢، وبعدها حجر النور':'المس حجر النور في قلب الغابة',OW.clearing.x,OW.clearing.y-50]:['شظية النجمة معك. جرّب الحارس مرة ثانية إذا حبيت',OW.clearing.x,OW.clearing.y-50];}
// one button for what stands in front of him
function nearThing(){if(PAUSED||H.down>0||BOSS.on)return null;const C=OW.clearing;if(Math.hypot(H.x-C.x,H.y-(C.y-70))<92&&Math.abs(H.h-heightAt(C.x,C.y-70))<50)return P.flags.aisha?['المس حجر النور',bossWake]:['حجر النور',()=>say('ناصر','الحجر دافئ… أرجع لعائشة أول، هي تعرف حكايته.')];return null;}
function doThing(){const t=nearThing();if(t)t[1]();}

function combatStep(dt){for(const s of SKL)s.t=Math.max(0,s.t-dt);H.mpR=(H.mpR||0)+dt*(H.calm>4&&!H.fight?1.6:.45);if(H.mpR>=1){H.mpR-=1;if(H.down<=0)gainMP(1);}guardStep(dt);lockStep(dt);shotsStep(dt);}
function combatPose(dt,t){shotsPose(t);ringsPose(dt);sayTick(dt);}
