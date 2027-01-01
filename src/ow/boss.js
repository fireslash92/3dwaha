// أول زعيم: حارس النور. ينهض من حجر النور في قلب الغابة، ويقاتل في الفسحة على ثلاث مراحل، ولكل هجوم إنذار يُقرأ
'use strict';

const BOSS={on:false,f:null,wisps:[],R:192,wall:null,last:'',waves:[],feathers:[]};
const GUARD={name:'حارس النور',hp:1300,atk:18,mag:15,def:7,agi:10,xp:300},WISP={name:'يراعة الوهج',hp:30,atk:6,mag:13,def:4,agi:9,xp:10};ENEMIES.guardian=GUARD;
const bossModels=()=>[OW.real&&rigHas('real_guardian')?'real_guardian':'mon_guardian'];
// the staff he was given shines at its head
function staffLook(){if(P.eq.weapon!=='lightstaff'||H.glow)return;const m=MB().CreatePlane('staffglow',{size:30},GL.scene),q=new BABYLON.StandardMaterial('staffglow',GL.scene);q.disableLighting=true;q.emissiveColor=col3('#ffe08a');q.opacityTexture=GL.glowTex;q.alphaMode=BABYLON.Engine.ALPHA_ADD;q.disableDepthWrite=true;q.backFaceCulling=false;q.fogEnabled=false;m.material=q;m.billboardMode=7;m.isPickable=false;m.parent=H.staff;m.position.y=25;H.glow=m;}
function bossInit(){
  const m=OW.real&&OW.real.guardian&&rigHas('real_guardian')?OW.real.guardian():makeMonster3D({type:'guardian',d:GUARD}),C=OW.clearing;
  BOSS.f={type:'guardian',boss:true,d:GUARD,K:{hy:118,kind:'boss'},m,r:30,x:C.x,y:C.y-6,h:0,a:Math.PI/2,hp:GUARD.hp,st:'sleep',t:0,vx:0,vy:0,hitT:9,lift:0,poise:0,ph:1,sp:0,hurt:bossHurt,parried:()=>bossStun(2.6)};for(const e of m.meshes)if(e.material&&e.material.forceCompilation)e.material.forceCompilation(e);m.root.setEnabled(false);
  const w=MB().CreateCylinder('arena',{height:1,diameter:2,tessellation:56,cap:0},GL.scene),q=new BABYLON.StandardMaterial('arena',GL.scene);q.disableLighting=true;q.emissiveColor=col3('#ffd878');q.opacityTexture=fadeTex();q.alphaMode=BABYLON.Engine.ALPHA_ADD;q.disableDepthWrite=true;q.backFaceCulling=false;q.fogEnabled=false;w.material=q;w.isPickable=false;w.setEnabled(false);BOSS.wall=w;}
function bossWake(){
  if(BOSS.on)return;const f=BOSS.f,C=OW.clearing;BOSS.on=true;BOSS.wisps=[];$('toast').classList.remove('show');Object.assign(f,{x:C.x,y:C.y-10,a:Math.PI/2,hp:GUARD.hp,dead:false,calm:false,ph:1,poise:0,tough:230,hitT:9,vx:0,vy:0,veil:0,enr:false});f.d=GUARD;f.h=heightAt(f.x,f.y);bossSet('rise');BOSS.last='';
  // he stands back from the stone, and she beside him
  const d=Math.hypot(H.x-f.x,H.y-f.y)||1;H.kx=0;H.ky=300;H.act='hurt';H.at=0;H.yaw=yawTo(f.x-H.x,f.y-H.y);if(A.in&&(A.down>0||Math.hypot(A.x-C.x,A.y-C.y)>150)){A.down=0;A.st='follow';A.x=C.x+60;A.y=C.y+110;A.h=heightAt(A.x,A.y);}P.hp=Math.max(curHP(),Math.round(stat('hp')*.7));P.ally.hp=allyMax();A.cd.life=0;
  $('boss').classList.add('on');$('bossName').textContent=GUARD.name;bossBar(true);ringFx(f.x,f.y,f.h,'#ffe08a',190);snd('roar',.8);shakeCam(8);say('حارس النور','من يلمس النور… عليه أن يحمله.',3);H.lock=f;CAMR.touch=9;
  for(const q of FOES)if(!q.dead&&/notice|chase|wind|strike|rest|stun/.test(q.st))foeSet(q,'back');}
function bossEnd(won){
  BOSS.on=false;H.lock=null;for(const m of MARKS)markOff(m);for(const s of SHOTS)if(s.on)shotOff(s);for(const w of BOSS.waves)w.m.setEnabled(false);BOSS.waves=[];for(const q of BOSS.feathers)if(q.on){q.on=false;q.m.setEnabled(false);}for(const w of BOSS.wisps)wispOff(w);BOSS.wisps=[];BOSS.wall.setEnabled(false);$('boss').classList.remove('on');if(!won){BOSS.f.m.root.setEnabled(false);BOSS.f.st='sleep';}}
function bossSet(s){const f=BOSS.f;for(const k of ['mk'])if(f[k]){markOff(f[k]);f[k]=null;}f.st=s;f.t=0;f.did=false;f.got=null;}
function bossBar(now){const f=BOSS.f,w=Math.max(0,f.hp/GUARD.hp*100);if(BOSS.bw!==w||now){BOSS.bw=w;$('bossFill').style.width=w+'%';}const v=!!(f.veil>0);if(BOSS.bv!==v){BOSS.bv=v;$('boss').classList.toggle('veil',v);}}
function bossStun(s){const f=BOSS.f;if(/rise|call|calm/.test(f.st))return;bossSet('stun');f.stunT=s;f.poise=0;popNum(f.x,f.y,f.h+100,'ترنّح!','crit');snd('smash',.6);}
function bossHurt(f,dmg,dx,dy,b,crit){
  if(/rise|call|calm|sleep/.test(f.st)){if(!b.ally&&time-(f.said||-9)>1){f.said=time;popNum(f.x,f.y,f.h+90,'محصّن','dim');snd('guard',.3);}return;}
  if(f.veil>0){dmg=Math.max(1,Math.round(dmg*.2));}else if(f.st==='stun')dmg=Math.round(dmg*1.35);
  f.hp-=dmg;f.hitT=0;popNum(f.x+(Math.random()-.5)*20,f.y,f.h+70+Math.random()*20,AR(dmg),crit||f.st==='stun'?'crit':f.veil>0?'dim':'');puffHit(f.x-dx*16,f.y-dy*16,f.h+34,b.big);f.poise+=dmg*(b.big?1.4:b.ally?.3:.8);
  // at two thirds and one third he calls the fireflies and hides behind their light
  const next=f.ph===1?.66:f.ph===2?.33:0;if(f.hp<=GUARD.hp*next&&f.ph<3){f.hp=Math.max(f.hp,GUARD.hp*next-1);f.ph++;bossSet('call');snd('roar',.8);shakeCam(7);say('حارس النور',f.ph===2?'النور يمتحن القلب قبل اليد.':'آخر امتحان… لا تغمض عينيك.',2.8);return;}
  if(f.hp<=0){bossWin();return;}
  if(f.st==='stun')f.poise=0;else if(f.poise>f.tough){f.tough+=70;bossStun(2);}}
function bossWin(){
  const f=BOSS.f,first=!P.flags.boss;f.hp=0;f.calm=true;bossSet('calm');bossBar(true);for(const w of BOSS.wisps){w.dead=true;w.dieT=0;}for(const m of MARKS)markOff(m);for(const s of SHOTS)if(s.on)shotOff(s);for(const w of BOSS.waves)w.m.setEnabled(false);BOSS.waves=[];H.lock=null;OWT.stop=.25;shakeCam(8);snd('win',.8);P.kills.guardian=(P.kills.guardian||0)+1;if(H.down>0){H.down=0;P.hp=Math.round(stat('hp')*.4);}H.inv=9;
  P.flags.boss=1;gainXP(first?GUARD.xp:120,f.x,f.y,f.h+120);if(first){P.inv.lightstaff=1;P.eq.weapon='lightstaff';}
  say('حارس النور','يكفي… النور اختاركما.',3);if(first){say('حارس النور','خذ عصاي، وخذ شظية النجمة. الوادي يحتاجها أكثر مني.',4);say('عائشة','ناصر! شفت كيف انحنى لك؟',3);}saveOW();}
function bossPick(f,d){
  const W=[['sweep',d<105?4:.3],['swoop',d>80?3:1],['feather',2.4],['glare',f.ph>1?2:1.1]];let s=0;for(const q of W){if(q[0]===BOSS.last)q[1]*=.25;s+=q[1];}let r=Math.random()*s;for(const q of W)if((r-=q[1])<=0)return q[0];return 'swoop';}
const bossWho=()=>{const M=members().filter(q=>q!==H||H.down<=0);if(M.length>1&&Math.random()<.26)return A;return H;};
function bossStep(dt){
  const f=BOSS.f,C=OW.clearing;if(!BOSS.on){return;}
  f.t+=dt;f.hitT+=dt;f.poise=Math.max(0,f.poise-dt*6);const q=f.who&&!(f.who===A&&A.down>0)?f.who:H,dx=q.x-f.x,dy=q.y-f.y,d=Math.hypot(dx,dy)||1,face=Math.atan2(dy,dx),fast=f.ph===3?.74:f.ph===2?.86:1,pw=f.ph===3?1.2:1;let turn=4,gx=0,gy=0,lift=10;
  const dmg=(k,id)=>rollDmg(Math.max(3,(f.d.atk*1.75-(id===A?4+.8*(levelOf(P.xp)-1):stat('def')))*k*pw));
  if(f.st==='rise'){lift=10;turn=3;if(f.t>2.3){f.who=H;bossSet('idle');}}
  else if(f.st==='idle'){const want=f.ph===1?.8:.5;if(d>120){gx=dx/d*78;gy=dy/d*78;}else if(d<62){gx=-dx/d*40;gy=-dy/d*40;}if(H.down>0&&!(A.in&&A.down<=0)){gx=gy=0;}
    else if(f.t>want){f.who=bossWho();const s=bossPick(f,Math.hypot(f.who.x-f.x,f.who.y-f.y));BOSS.last=s;bossSet(s);if(s==='feather'){f.n=0;f.cnt=f.ph===1?5:f.ph===2?7:9;f.nx=.25;if(f.m.atk)monAttack(f.m);}if(s==='glare'){f.n=0;f.cnt=f.ph;snd('charge',.55);}if(s==='swoop'||s==='sweep')snd('growl',.45);}}
  else if(f.st==='sweep'){const T=.72*fast;lift=4;turn=f.t<T*.7?6:0;if(f.t<T){if(!f.mk)f.mk=markFree('ring');markRing(f.mk,f.x,f.y,92,f.t/T);}
    else{if(!f.did){f.did=true;markOff(f.mk);f.mk=null;if(f.m.atk)monAttack(f.m);snd('heavy',.7);ringFx(f.x,f.y,f.h,'#ffcf6a',96);shakeCam(3);for(const k of members())if(Math.hypot(k.x-f.x,k.y-f.y)<97&&(k!==H||H.h-f.h<34))hurtMember(k,dmg(.95,k),f.x,f.y,f);}turn=0;if(BOSS.f.st==='sweep'&&f.t>T+.55)bossSet('tired');}}
  else if(f.st==='swoop'){const T=.95*fast,D=.40;if(f.t<T){turn=f.t<T*.72?7:0;lift=10+22*ease(f.t/T);if(f.t<T*.72)f.aim=face;const L=f.len=Math.min(300,reachIn(f,f.aim));if(!f.mk)f.mk=markFree('line');markLine(f.mk,f.x,f.y,f.aim,L,30,f.t/T);f.a+=angDiff(f.aim,f.a)*Math.min(1,dt*9);}
    else if(f.t<T+D){turn=0;lift=6;if(!f.got){f.got=[];snd('dodge',.8);if(f.m.atk)monAttack(f.m);}f.x+=Math.cos(f.aim)*f.len/D*dt;f.y+=Math.sin(f.aim)*f.len/D*dt;
      for(const k of members())if(!f.got.includes(k)&&Math.hypot(k.x-f.x,k.y-f.y)<46&&k.h-f.h<42){const r=hurtMember(k,dmg(1.15,k),f.x-Math.cos(f.aim)*30,f.y-Math.sin(f.aim)*30,f);if(f.st!=='swoop')break;if(r)f.got.push(k);}if(Math.random()<.7)puffDust(f.x,f.y,f.h,2);}
    else{if(f.mk){markOff(f.mk);f.mk=null;}if(f.ph===3&&!f.twice&&d<300){f.twice=true;f.t=T*.25;f.got=null;f.aim=face;}else{f.twice=false;bossSet('tired');}}}
  else if(f.st==='feather'){lift=34;f.nx-=dt;if(f.nx<=0&&f.n<f.cnt){f.nx=.27*fast;const k=f.n%3===2&&A.in&&A.down<=0?A:H,led=f.n%2?.55:0,sx=k===H?H.vx:A.vx,sy=k===H?H.vy:A.vy;let x=k.x+sx*led+(Math.random()-.5)*36,y=k.y+sy*led+(Math.random()-.5)*36;const r=Math.hypot(x-C.x,y-C.y);if(r>BOSS.R-10){x=C.x+(x-C.x)/r*(BOSS.R-10);y=C.y+(y-C.y)/r*(BOSS.R-10);}featherAt(x,y,.98*fast,()=>dmg(.8,H));f.n++;snd('swing',.25);}
    if(f.n>=f.cnt&&f.t>f.cnt*.27*fast+1.25)bossSet('tired');}
  else if(f.st==='glare'){const T=1.15*fast;lift=16;turn=2;if(f.n<f.cnt&&f.t>T+f.n*.72){f.n++;waveAt(f.x,f.y,()=>dmg(.9,H));snd('smash',.6);shakeCam(4);}if(f.n>=f.cnt&&f.t>T+f.cnt*.72+.5)bossSet('tired');}
  else if(f.st==='tired'){lift=1;turn=1.2;if(f.t>1.55*(f.ph===3?.8:1))bossSet('idle');}
  else if(f.st==='stun'){lift=-2;turn=0;if(f.t>f.stunT){f.poise=0;bossSet('idle');}}
  else if(f.st==='call'){lift=40;turn=2;const c=[C.x-f.x,C.y-f.y],l=Math.hypot(...c);if(l>8){gx=c[0]/l*120;gy=c[1]/l*120;}if(!f.did&&f.t>1.1){f.did=true;f.veil=1;const n=f.ph===2?2:3;for(let i=0;i<n;i++)BOSS.wisps.push(wispNew(f,i/n*TAU));ringFx(f.x,f.y,f.h,'#fff0b0',190);say('عائشة','اضرب اليراعات أول! نوره منها.',2.8);}if(f.t>2.1)bossSet('idle');}
  else if(f.st==='calm'){lift=12*(1-ease(f.t/1.2));turn=3;f.a+=0;if(f.t>6.5&&f.t-dt<=6.5){ringFx(f.x,f.y,f.h,'#ffe9a8',150);emitAt(FXP.glow,f.x,f.y,f.h+40,60);snd('level',.5);}if(f.t>7.2){bossEnd(true);f.m.root.setEnabled(false);f.st='sleep';H.inv=0;staffLook();toast('هدأ حارس النور','عصا النور وشظية النجمة معك');saveOW();return;}H.inv=Math.max(H.inv,.2);}
  if(f.veil>0&&f.st!=='call'&&!BOSS.wisps.some(w=>!w.dead)){f.veil=0;bossStun(2.8);}
  const e=1-Math.exp(-dt*6);f.vx+=(gx-f.vx)*e;f.vy+=(gy-f.vy)*e;f.x+=f.vx*dt;f.y+=f.vy*dt;const rc=Math.hypot(f.x-C.x,f.y-C.y),mx=BOSS.R-28;if(rc>mx){f.x=C.x+(f.x-C.x)/rc*mx;f.y=C.y+(f.y-C.y)/rc*mx;}
  f.h+=(heightAt(f.x,f.y)-f.h)*Math.min(1,dt*12);f.lift+=(lift-f.lift)*Math.min(1,dt*(f.st==='stun'?9:5));if(turn)f.a+=angDiff(face,f.a)*Math.min(1,dt*turn);f.sp=Math.hypot(f.vx,f.vy);
  for(const w of BOSS.wisps)wispStep(w,dt);BOSS.wisps=BOSS.wisps.filter(w=>{if(w.dead&&w.dieT>.5){wispOff(w);return false;}return true;});wavesStep(dt);feathersStep(dt);
  // the ring of light keeps both of them in the clearing
  for(const k of [H,A]){if(k===A&&!A.in)continue;const r=Math.hypot(k.x-C.x,k.y-C.y);if(r>BOSS.R-9){k.x=C.x+(k.x-C.x)/r*(BOSS.R-9);k.y=C.y+(k.y-C.y)/r*(BOSS.R-9);}}
  if(H.down>3.1&&f.st!=='calm'){bossEnd(false);}bossBar();}
// how far along an angle before the ring
function reachIn(f,a){const C=OW.clearing,px=f.x-C.x,py=f.y-C.y,c=Math.cos(a),s=Math.sin(a),b=px*c+py*s,R=BOSS.R-28,k=b*b-(px*px+py*py-R*R);return Math.max(40,-b+Math.sqrt(Math.max(0,k)));}
/* ---------- feathers of light from above ---------- */
function featherAt(x,y,T,dmg){let q=BOSS.feathers.find(k=>!k.on);if(!q){const m=MB().CreateCylinder('feather',{height:46,diameterTop:5,diameterBottom:0,tessellation:5},GL.scene),s=new BABYLON.StandardMaterial('feather',GL.scene);s.disableLighting=true;s.emissiveColor=col3('#ffe9a0');s.fogEnabled=false;m.material=s;m.isPickable=false;m.scaling.z=.35;q={m};BOSS.feathers.push(q);}
  Object.assign(q,{on:true,t:0,T,x,y,h:heightAt(x,y),dmg,hit:false,mk:markFree('ring')});q.m.rotation.y=Math.random()*3;q.m.setEnabled(true);}
function feathersStep(dt){for(const q of BOSS.feathers){if(!q.on)continue;q.t+=dt;if(q.t<q.T)markRing(q.mk,q.x,q.y,30,q.t/q.T);else if(!q.hit){q.hit=true;markOff(q.mk);puffHit(q.x,q.y,q.h+6,false);puffDust(q.x,q.y,q.h,3);snd('hit',.25);for(const k of members())if(Math.hypot(k.x-q.x,k.y-q.y)<34&&k.h-q.h<40)hurtMember(k,q.dmg(),q.x,q.y,null,true);}if(q.t>q.T+.5){q.on=false;q.m.setEnabled(false);}}}
/* ---------- the great glare: a wave along the ground, to be jumped or rolled through ---------- */
function waveAt(x,y,dmg){let w=BOSS.pool&&BOSS.pool.pop();if(!w){const m=MB().CreateCylinder('wave',{height:1,diameter:2,tessellation:48,cap:0},GL.scene),s=new BABYLON.StandardMaterial('wave',GL.scene);s.disableLighting=true;s.emissiveColor=col3('#ffe08a');s.opacityTexture=fadeTex();s.alphaMode=BABYLON.Engine.ALPHA_ADD;s.disableDepthWrite=true;s.backFaceCulling=false;s.fogEnabled=false;m.material=s;m.isPickable=false;w={m};}
  Object.assign(w,{x,y,h:heightAt(x,y),r:24,dmg,got:[]});w.m.setEnabled(true);BOSS.waves.push(w);}
function wavesStep(dt){BOSS.waves=BOSS.waves.filter(w=>{w.r+=165*dt;for(const k of members()){if(w.got.includes(k))continue;const d=Math.hypot(k.x-w.x,k.y-w.y);if(Math.abs(d-w.r)<9){const g=heightAt(k.x,k.y);if(k===H?H.h-g<13:Math.random()<.35){if(hurtMember(k,w.dmg(),w.x,w.y,null,true))w.got.push(k);}else if(k===A){w.got.push(k);}}}if(w.r>BOSS.R+10){w.m.setEnabled(false);(BOSS.pool=BOSS.pool||[]).push(w);return false;}return true;});}
/* ---------- fireflies ---------- */
function wispNew(b,a){let w=(BOSS.wp=BOSS.wp||[]).find(q=>!q.use);if(!w){const m=MB().CreatePlane('wisp',{size:1},GL.scene),q=new BABYLON.StandardMaterial('wisp',GL.scene);q.disableLighting=true;q.emissiveColor=col3('#ffc24a');q.opacityTexture=GL.glowTex;q.alphaMode=BABYLON.Engine.ALPHA_ADD;q.disableDepthWrite=true;q.backFaceCulling=false;q.fogEnabled=false;m.material=q;m.billboardMode=7;m.isPickable=false;
    const c=protoMesh(makeProto([shp(sph(4.2,12),'#fff3c4',0,0,0),shp(sph(2.6,8),'#5a3a1c',4.6,.8,0),shp(sph(1,8),'#ffb02e',-6.4,-.6,0,{s:[6,4,4]})],true),'wispc',GL.mats.people),wings=[1,-1].map(s=>{const g=MB().CreateDisc('wing',{radius:1,tessellation:14},GL.scene),k=new BABYLON.StandardMaterial('wing',GL.scene);k.disableLighting=true;k.emissiveColor=col3('#fff0c0');k.alpha=.45;k.backFaceCulling=false;g.material=k;g.parent=c;g.scaling.set(4,9,1);g.isPickable=false;return [g,s];});
    w={type:'wisp',d:WISP,K:{hy:44,kind:'wisp'},r:13,m,c,wings,el:document.createElement('div')};w.el.className='foe';w.el.innerHTML='<b></b><i><u></u></i><em>!</em>';w.el.firstChild.textContent=WISP.name;w.bar=w.el.querySelector('u');$('marks').appendChild(w.el);w.hurt=wispHurt;BOSS.wp.push(w);}
  Object.assign(w,{use:true,dead:false,dieT:0,hp:WISP.hp,a,o:a,x:b.x+Math.cos(a)*40,y:b.y+Math.sin(a)*40,h:b.h,t:0,cd:1.6+Math.random()*1.6,hitT:9,kx:0,ky:0,seen:true,st:'fly',w:null});w.m.setEnabled(true);w.c.setEnabled(true);return w;}
function wispOff(w){w.use=false;w.m.setEnabled(false);w.c.setEnabled(false);w.el.style.display='none';w.vis=false;}
function wispHurt(w,dmg,dx,dy,b,crit){w.hp-=dmg;w.hitT=0;w.kx=dx*90;w.ky=dy*90;popNum(w.x,w.y,w.h+60,AR(dmg),crit?'crit':'');puffHit(w.x,w.y,w.h+30,b.big);if(w.hp<=0&&!w.dead){w.dead=true;w.dieT=0;ringFx(w.x,w.y,w.h,'#ffd27a',50);emitAt(FXP.glow,w.x,w.y,w.h+26,24);snd('down',.4);gainMP(3);}}
function wispStep(w,dt){w.hitT+=dt;w.t+=dt;if(w.dead){w.dieT+=dt;return;}const C=OW.clearing;w.o+=dt*.55;const r=108+18*Math.sin(w.t*.9+w.a),tx=C.x+Math.cos(w.o)*r,ty=C.y+Math.sin(w.o)*r,k=Math.min(1,dt*1.8);w.kx*=1-Math.min(1,dt*4);w.ky*=1-Math.min(1,dt*4);w.x+=(tx-w.x)*k+w.kx*dt;w.y+=(ty-w.y)*k+w.ky*dt;w.h+=(heightAt(w.x,w.y)-w.h)*Math.min(1,dt*9);
  w.cd-=dt;if(w.cd<=0&&H.down<=0){w.cd=2.9+Math.random()*1.3;const q=Math.random()<.3&&A.in&&A.down<=0?A:H;shoot({x:w.x,y:w.y,h:w.h+30,tx:q.x,ty:q.y,target:q,home:.9,side:'foe',from:w,sp:150,col:'#ffc83a',size:20,life:3.2,dmg:rollDmg(Math.max(3,WISP.mag*1.0-stat('wis')*.5))});snd('thread',.3);}}
/* ---------- drawn ---------- */
function bossPose(dt,t){
  const C=OW.clearing,f=BOSS.f,m=f.m,on=BOSS.on;if(BOSS.wall.isEnabled()!==on)BOSS.wall.setEnabled(on);if(!on)return;BOSS.wall.position.set(C.x,heightAt(C.x,C.y)+10,-C.y);BOSS.wall.scaling.set(BOSS.R,46+4*Math.sin(t*2),BOSS.R);BOSS.wall.rotation.y=t*.05;BOSS.wall.material.alpha=.42*ease(f.t/1.5+(f.st==='rise'?0:1))*(f.st==='calm'?1-ease(f.t/2):1);
  m.root.setEnabled(true);const k=f.st==='rise'?ease(f.t/1.5):f.st==='calm'?1-ease((f.t-6.2)/.9):1;if(m.pose)m.pose(f,dt,t,k);else bossPose0(f,m,t,k);
  const fl=f.hitT<.09;if(m.flash!==fl){m.flash=fl;for(const e of m.meshes){e.renderOverlay=fl;e.overlayColor=BABYLON.Color3.White();e.overlayAlpha=.35;}}
  if(f.veil>0&&Math.random()<.6){const a=Math.random()*TAU;emitAt(FXP.glow,f.x+Math.cos(a)*36,f.y+Math.sin(a)*36,f.h+20+Math.random()*80,1);}if(f.st==='glare'&&f.n<f.cnt){const a=Math.random()*TAU;emitAt(FXP.glow,f.x+Math.cos(a)*60,f.y+Math.sin(a)*60,f.h+20,2);}
  for(const w of BOSS.wisps){const s=w.dead?Math.max(0,1-w.dieT/.3):1,y=w.h+30+4*Math.sin(t*3+w.a);w.m.position.set(w.x,y,-w.y);w.m.scaling.setAll((62+8*Math.sin(t*11+w.a))*s*(w.hitT<.12?1.5:1));w.c.position.set(w.x,y,-w.y);w.c.scaling.setAll(s*1.25);w.c.rotation.y=Math.atan2(H.y-w.y,H.x-w.x);for(const [g,q] of w.wings){g.position.set(-1,6,q*5);g.rotation.set(q*(1.0+.5*Math.sin(t*60)),0,.3);}}
  for(const w of BOSS.waves){w.m.position.set(w.x,w.h+9,-w.y);w.m.scaling.set(w.r,24,w.r);w.m.material.alpha=.95*(1-.5*w.r/BOSS.R);}
  for(const q of BOSS.feathers){if(!q.on)continue;const u=clamp((q.t-q.T+.3)/.3,0,1);q.m.position.set(q.x,q.h+20+(1-u)*260,-q.y);q.m.visibility=q.t<q.T-.3?0:q.t>q.T?1-(q.t-q.T)/.5:1;}
}
function bossPose0(f,m,t,k){
  const wind=f.st==='swoop'||f.st==='sweep'?ease(f.t/.6):0,st=f.st==='stun'?1:0,y=f.h+f.lift+3*Math.sin(t*1.9)*(1-st)-(1-k)*70,pit=f.st==='swoop'?(f.t<.95?.28*wind:-.32):st?-.22:f.st==='calm'?-.3*ease(f.t/1.2):0;
  m.root.position.set(f.x,y,-f.y);m.root.rotation.set(0,f.a,0);m.lift.rotation.set(st*.12*Math.sin(t*7),0,pit);m.root.scaling.setAll((m.scale||1)*1.15*Math.max(.02,k));if(m.anim)m.anim(m,t);if(typeof bossTick==='function')bossTick(m,{enraged:f.ph===3},t);
  for(const n of f.nodes||(f.nodes=[m.root,...m.root.getDescendants(false).filter(n=>n.computeWorldMatrix)]))n.computeWorldMatrix(true);}
