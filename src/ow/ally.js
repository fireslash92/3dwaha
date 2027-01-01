// عائشة: تنتظر عند مدخل الغابة، ثم ترافق ناصر وتقاتل بنفسها بخيوط الضوء، وتعالجه وتنهضه إذا وقع، وتبتعد عن موضع الضربة
'use strict';

const A={in:false,x:545,y:-150,hx:545,hy:-150,h:0,vx:0,vy:0,yaw:0,st:'wait',t:0,down:0,hitT:9,inv:0,castT:9,cast:'',sp:0,ph:0,run:0,cd:{bolt:1,dew:4,weave:6,life:0},side:1,ward:0,rig:null,stuck:0,air:false};
const allyModel=()=>OW.real&&rigHas('aisha_real')?'aisha_real':'aisha';
const allyMax=()=>56+10*(levelOf(P.xp)-1),allyHP=()=>Math.min(P.ally.hp==null?allyMax():P.ally.hp,allyMax()),allyWis=()=>8+1.6*(levelOf(P.xp)-1);
function allyInit(){A.rig=rigMake(allyModel(),null);A.h=heightAt(A.x,A.y);if(OW.real&&allyModel()==='aisha_real')OW.real.person(A.rig);
  const e=A.el=document.createElement('div');e.className='foe wait';e.innerHTML='<b>عائشة</b><em>!</em>';$('marks').appendChild(e);if(P.flags.aisha)allyJoin(true);}
function allyJoin(quiet){A.in=true;A.st='follow';P.flags.aisha=1;$('ally').hidden=false;A.cd.life=0;if(quiet){allyTo();return;}
  toast('انضمت عائشة إلى ناصر','تقاتل معك وتعالجك إذا تعبت');snd('level',.5);say('عائشة','تأخرت يا ناصر! خيوطي جاهزة، والغابة اليوم ما هي هادية.',3.8);say('عائشة','حجر النور في آخر الدرب. جدتي تقول إن له حارس ما ينام.',4);say('ناصر','نمشي مع بعض. إذا أنذر الوحش، صدّي أو ابتعدي.',3.4);saveOW();}
// put beside him, a little behind
function allyTo(){const [fx,fy]=fwdOf(H.yaw);for(const [b,s] of [[46,26],[46,-26],[30,40],[60,0],[0,40]]){const x=H.x-fx*b-fy*s,y=H.y-fy*b+fx*s,[px,py]=pushOut(x,y,8,heightAt(x,y));if(Math.hypot(...slopeAt(px,py,12))<.8){A.x=px;A.y=py;break;}}A.h=heightAt(A.x,A.y);A.vx=A.vy=0;A.stuck=0;A.yaw=H.yaw;}
function allyHurt(dmg,x,y){
  if(!A.in||A.down>0||A.inv>0)return false;if(A.ward>0)dmg=Math.ceil(dmg*.6);P.ally.hp=Math.max(0,allyHP()-dmg);A.hitT=0;A.inv=1;const d=Math.hypot(A.x-x,A.y-y)||1;A.vx=(A.x-x)/d*190;A.vy=(A.y-y)/d*190;popNum(A.x,A.y,A.h+54,AR(dmg),'bad');snd('hurt',.35);
  if(P.ally.hp<=0){A.down=.001;A.up=0;A.st='down';snd('down',.5);say('عائشة','ناصر… أحتاج لحظة.',2.4);}return true;}
function allyStep(dt){
  A.t+=dt;A.hitT+=dt;A.castT+=dt;A.inv=Math.max(0,A.inv-dt);A.ward=Math.max(0,A.ward-dt);for(const k in A.cd)A.cd[k]=Math.max(0,A.cd[k]-dt);
  const dx=H.x-A.x,dy=H.y-A.y,d=Math.hypot(dx,dy);let gx=0,gy=0,sp=0,face=null;
  if(!A.in){A.yaw+=angDiff(d<260?yawTo(dx,dy):Math.PI*.9,A.yaw)*Math.min(1,dt*4);if(d<74&&H.down<=0)allyJoin();A.sp=0;return;}
  if(A.down>0){A.down+=dt;A.vx*=1-Math.min(1,dt*6);A.vy*=1-Math.min(1,dt*6);if(d<46&&H.down<=0)A.up+=dt;      // he kneels by her, or she gathers herself in the end
    if(A.up>1.6||A.down>16){A.down=0;A.st='follow';A.inv=1.5;P.ally.hp=Math.round(allyMax()*.5);popNum(A.x,A.y,A.h+58,'قامت','heal');snd('heal',.5);}
    moveBody(A,A.vx*dt,A.vy*dt,8,A.h,false);A.h+=(heightAt(A.x,A.y)-A.h)*Math.min(1,dt*16);A.sp=0;return;}
  const busy=A.castT<.55,T=allyTarget(),C=BOSS.on?OW.clearing:null;
  // he has fallen: the breath of life, once in a while
  if(H.down>.9&&A.cd.life<=0&&!busy){allyCast('life');A.cd.life=BOSS.on?75:60;H.down=0;H.inv=2.2;H.calm=0;P.hp=Math.round(stat('hp')*.45);popNum(H.x,H.y,H.h+60,'نفَس الحياة','heal');ringFx(H.x,H.y,H.h,'#a6f0b0',70);emitAt(FXP.glow,H.x,H.y,H.h+8,40);snd('heal',.7);say('عائشة','قم يا ناصر! أنا معك.',2.2);}
  const bad=dangerAt(A.x,A.y);
  if(bad){const l=Math.hypot(...bad)||1;gx=bad[0]/l;gy=bad[1]/l;sp=205;if(busy)sp=90;}
  else if(T){
    const tx=T.x-A.x,ty=T.y-A.y,td=Math.hypot(tx,ty)||1;face=[tx,ty];if(A.t>4){A.t=0;if(Math.random()<.5)A.side*=-1;}
    if(!busy){
      if(A.cd.dew<=0&&H.down<=0&&curHP()<stat('hp')*.45){allyCast('dew');A.cd.dew=13;healOne(H,Math.round(allyWis()*2+10));}
      else if(A.cd.dew<=0&&allyHP()<allyMax()*.35){allyCast('dew');A.cd.dew=13;healOne(A,Math.round(allyWis()*2+8));}
      else if(A.cd.weave<=0&&(T.boss||T.hp>40)){allyCast('weave');A.cd.weave=26;A.ward=10;for(const q of [H,A]){ringFx(q.x,q.y,q.h,'#ff9a7a',44);popNum(q.x,q.y,q.h+58,'خيوط السدو','heal');}snd('cast',.45);}
      else if(A.cd.bolt<=0&&td<330){allyCast('bolt');A.cd.bolt=1.9;const l=td,w=allyWis();shoot({x:A.x+tx/l*12,y:A.y+ty/l*12,h:A.h+34,tx:T.x,ty:T.y,target:T,home:6,col:'#ff6a8a',size:17,sp:300,hit:(q,s)=>foeHurt(q,rollDmg(Math.max(3,w*1.25-q.d.def*.5)),Math.cos(s.a),Math.sin(s.a),{push:28,big:false,light:true,ally:true})});snd('thread',.4);}}
    // keeps her distance and goes round, always within his sight
    if(td<115){gx=-tx/td;gy=-ty/td;sp=130;}else if(td>215||d>300){const q=d>300?[dx/d,dy/d]:[tx/td,ty/td];gx=q[0];gy=q[1];sp=150;}else{gx=-ty/td*A.side;gy=tx/td*A.side;sp=46;}
    if(busy)sp*=.25;
  }else if(d>70||H.speed>100&&d>52){gx=dx/d;gy=dy/d;sp=d>120?RUN*(heroSpeed()/SPEED)*(d>230?1.25:1):Math.max(70,Math.min(H.speed||70,190));}
  // between fights she mends them both
  if(!T&&A.cd.dew<=0&&d<200&&H.down<=0&&curHP()<stat('hp')*.6&&!busy){allyCast('dew');A.cd.dew=13;healOne(H,Math.round(allyWis()*2+10));}
  if(!T&&H.calm>6&&allyHP()<allyMax()){A.re=(A.re||0)+dt*allyMax()*.05;if(A.re>=1){P.ally.hp=Math.min(allyMax(),allyHP()+Math.floor(A.re));A.re%=1;}}
  if(C&&!bad){const q=Math.hypot(A.x-C.x,A.y-C.y);if(q>BOSS.R-26){gx=mix(gx,(C.x-A.x)/q,.7);gy=mix(gy,(C.y-A.y)/q,.7);}}
  const e=1-Math.exp(-dt*(A.hitT<.3?3:10));A.vx+=(gx*sp-A.vx)*e;A.vy+=(gy*sp-A.vy)*e;const ox=A.x,oy=A.y;moveBody(A,A.vx*dt,A.vy*dt,8,A.h,false);
  A.sp=Math.hypot(A.x-ox,A.y-oy)/Math.max(dt,.001);if(sp>60&&A.sp<sp*.3){A.stuck+=dt;const s=Math.floor(A.stuck/.9)%2?1:-1;moveBody(A,-gy*s*sp*dt,gx*s*sp*dt,8,A.h,false);}else A.stuck=Math.max(0,A.stuck-dt*2);
  {const q=Math.hypot(A.x-H.x,A.y-H.y)||.1;if(q<17&&H.act!=='dodge')moveBody(A,(A.x-H.x)/q*(17-q),(A.y-H.y)/q*(17-q),8,A.h,false);}
  A.h+=(heightAt(A.x,A.y)-A.h)*Math.min(1,dt*16);
  // left far behind, she catches up out of his sight
  if((d>760||A.stuck>3.2&&d>120)&&H.down<=0&&!H.air)allyTo();
  const w=face&&(busy||sp<60)?yawTo(...face):A.sp>20?yawTo(A.vx,A.vy):d<150?yawTo(dx,dy):A.yaw;A.yaw+=angDiff(w,A.yaw)*Math.min(1,dt*10);
  A.ph+=A.sp*dt/(A.sp>125?78:46)*TAU;}
function allyCast(k){A.cast=k;A.castT=0;emitAt(FXP.glow,A.x,A.y,A.h+38,8);}
function allyTarget(){let b=null,bs=420;for(const f of targets()){if(f.dead||f.calm||f.boss&&/rise|call|calm/.test(f.st)||!f.boss&&f.type!=='wisp'&&!/notice|chase|wind|strike|rest|stun/.test(f.st))continue;const d=Math.hypot(f.x-A.x,f.y-A.y)-(f.type==='wisp'?400:f===H.lock?80:0);if(d<bs){bs=d;b=f;}}return b;}
function allyPose(dt,t){
  const I=A.rig;if(!I)return;const far=Math.hypot(A.x-H.x,A.y-H.y)>1500;if(I.root.isEnabled()===far)I.root.setEnabled(!far);if(far){A.el.style.display='none';return;}
  const S=1.02,sp=A.sp,run=A.down>0?0:smooth(95,150,sp);A.run+=(run-A.run)*Math.min(1,dt*9);const sit=A.down>0?ease(A.down/.5):0,walk=A.down<=0&&sp>10&&A.run<.6;
  rigDrive(I,{x:A.x,z:-A.y,h:A.h-sit*12,wx:A.x,wy:A.y,yaw:A.yaw,moving:walk,phase:A.ph,speed:clamp(sp/62,.6,1.8),dt,t,scale:S*1.06,shut:sit>.6,mood:A.down>0||A.hitT<.5?'pain':H.fight?'fierce':'calm'});if(OW.real&&I.lids)OW.real.heroFace(I,t+1.3,sit>.6);
  const Bd=(n,a,b=0,c=0)=>{const q=I.bend[n]||[0,0,0];rigBend(I,n,q[0]+a,q[1]+b,q[2]+c);},r=A.run,s=Math.sin(A.ph),c=Math.cos(A.ph);
  if(r>.01){I.root.position.y+=r*1.8*Math.abs(c);Bd('thigh.L',(-.62*s-.14)*r);Bd('thigh.R',(.62*s-.14)*r);Bd('shin.L',(.2+.85*Math.max(0,c))*r);Bd('shin.R',(.2+.85*Math.max(0,-c))*r);Bd('upperarm.L',.6*s*r,0,.16*r);Bd('upperarm.R',-.6*s*r,0,-.16*r);Bd('forearm.L',-1.2*r);Bd('forearm.R',-1.2*r);Bd('chest',.18*r,-.1*s*r);Bd('head',-.12*r);}
  if(A.castT<.62){const k=A.castT/.62,u=ease(k/.3)*(1-ease((k-.7)/.3));if(A.cast==='bolt'){Bd('upperarm.R',-1.55*u,0,-.1*u);Bd('forearm.R',-.25*u);Bd('chest',.1*u,-.3*u);Bd('upperarm.L',-.5*u,0,.2*u);Bd('forearm.L',-1.2*u);}else{Bd('upperarm.L',-2.2*u,0,.35*u);Bd('upperarm.R',-2.1*u,0,-.35*u);Bd('forearm.L',-.35*u);Bd('forearm.R',-.35*u);Bd('chest',-.14*u);Bd('head',-.2*u);}}
  if(A.hitT<.36){const k=Math.sin(A.hitT/.36*Math.PI);Bd('chest',-.4*k);Bd('head',-.25*k);}
  if(sit>0){Bd('thigh.L',-1.5*sit);Bd('thigh.R',-.9*sit);Bd('shin.L',1.9*sit);Bd('shin.R',2.0*sit);Bd('chest',.5*sit);Bd('head',.4*sit);Bd('upperarm.L',-.5*sit);Bd('upperarm.R',-.4*sit);}
  else if(!r&&sp<10&&Math.hypot(H.x-A.x,H.y-A.y)<240&&!H.fight){const q=clamp(angDiff(A.yaw,yawTo(H.x-A.x,H.y-A.y)),-.8,.8);Bd('head',0,-q*.8);}
  // her name and a mark until she joins; while she is down, where she lies
  const show=!A.in||A.down>0,p=show&&project(A.x,A.y,A.h+(A.down>0?40:66)),on=!!(show&&p[2]&&Math.hypot(A.x-H.x,A.y-H.y)<700);A.el.style.display=on?'block':'none';if(on){A.el.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,-100%)`;A.el.classList.toggle('alert',!A.in);const tx=A.down>0?A.up>0?'لحظة…':'اقترب منها':'عائشة';if(A.tx!==tx){A.tx=tx;A.el.firstChild.textContent=tx;}}
}
