// لاعب آلي لمعركة الحارس، يُستعمل في الاختبار وفي موازنة المعركة. skill: نسبة ما يلحق عليه من الإنذارات (٠ يضرب ولا يتفادى)
window.BOT=function(skill,o={}){
  const W=__ow,H=W.H,B=W.BOSS,A=W.A,f=B.f,K=W.KEY;let s=o.seed||1;const rnd=Math.random,R=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};Math.random=R;
  if(B.on)W.BOSS_END(false);for(const q of W.FOES){q.dead=true;q.dieT=0;q.st='dead';}for(const k in K)K[k]=false;const P=W.P();P.xp=0;while(W.levelOf(P.xp)<(o.lv||1))P.xp++;P.flags.boss=0;P.gauge=0;P.ally.hp=null;const wp=P.eq.weapon;P.eq.weapon=o.weapon||wp;if(!A.in)W.allyJoin(true);W.go(576,-2000,0);W.allyTo();if(o.solo){A.in=false;A.x=A.y=-5000;}A.down=0;P.hp=W.stat('hp');P.mp=W.stat('mp');H.down=0;H.act=null;H.inv=0;H.dodgeCd=0;
  W.bossWake();let n=0,key='',see=false,hits=0,falls=0,last=P.hp,jumped=null,dn=false,guard=0;const st={};
  const go=(x,y)=>{const a=Math.atan2(x,-y)-W.CAMR.yaw,c=Math.cos(a),q=Math.sin(a);K.KeyW=c>.38;K.KeyS=c<-.38;K.KeyD=q>.38;K.KeyA=q<-.38;},stop=()=>{K.KeyW=K.KeyS=K.KeyA=K.KeyD=false;};
  while(B.on&&f.st!=='calm'&&n<60*240){
    n++;st[f.st]=(st[f.st]||0)+1;const dx=f.x-H.x,dy=f.y-H.y,d=Math.hypot(dx,dy)||1,now=f.ph+f.st+f.did;if(now!==key){key=now;see=R()<skill;}K.ShiftLeft=true;stop();
    const fast=f.ph===3?.74:f.ph===2?.86:1,wave=B.waves.find(w=>{const r=Math.hypot(H.x-w.x,H.y-w.y)-w.r;return r>0&&r<34;}),ring=B.feathers.find(q=>q.on&&!q.hit&&Math.hypot(H.x-q.x,H.y-q.y)<48),shot=W.SHOTS.find(q=>q.on&&q.side==='foe'&&Math.hypot(H.x-q.x,H.y-q.y)<46);let w=null,wd=1e9;for(const q of B.wisps)if(!q.dead){const e=Math.hypot(q.x-H.x,q.y-H.y);if(e<wd){wd=e;w=q;}}
    const t=w&&f.veil>0?w:f,tx=t.x-H.x,ty=t.y-H.y,td=Math.hypot(tx,ty)||1;
    if(wave){if(wave!==jumped){jumped=wave;if(R()<skill)W.heroJump();}}
    else if(shot&&R()<skill*.15){go(-ty,tx);W.heroDodge();}
    else if(see&&f.st==='sweep'&&!f.did){if(d<112)go(-dx,-dy);if(f.t>.72*fast-.12&&d<108)W.heroDodge();}
    else if(see&&f.st==='swoop'){go(-dy,dx);if(f.t>.95*fast-.05&&d<160)W.heroDodge();}
    else if(see&&ring)go(H.x-ring.x||1,H.y-ring.y);
    else if(H.down<=0){go(tx,ty);if(P.gauge>=100&&td<150)W.useSkill(3);else if((o.lv||1)>1&&P.hp<W.stat('hp')*.4)W.useSkill(2);else if(td<220&&td>90)W.useSkill(0);if(td<(t.r||12)+70)W.heroAttack();}
    W.step(1,1/60,false);if(P.hp<last)hits++;last=P.hp;if(H.down>0&&!dn)falls++;dn=H.down>0;}
  stop();K.ShiftLeft=false;const won=f.st==='calm';Math.random=rnd;const r={won,sec:Math.round(n/60),hits,falls,left:Math.round(f.hp),ph:f.ph,st};if(o.keep)return r;W.BOSS_END(false);H.down=0;P.hp=W.stat('hp');P.flags.boss=0;P.eq.weapon=wp;return r;};
