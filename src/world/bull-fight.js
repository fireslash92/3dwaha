// مناطحة الثيران في مرسى اللؤلؤ: حلبة شيخ الحلبة راشد بن سيف، ثلاثة نزالات وكأس الجمعة، ونزال صديقين على نفس الجوال
// قواعد الدفع والنطح والخروج من الحلبة مأخوذة من لعبة «مناطح الثيران التراثي» ثم كُيّفت للعبة
'use strict';

/* =========================================================
   THE RING MASTER AND THE BOUTS
   ========================================================= */
const BULL_LOOK=LK('m',{robe:'#e9e2d2',robeSh:'#cbbfa6',hw:['#7a2f2a','#e9c86a','#f3ead8'],beard:'#2a1e16',skin:'#9a6a42'});
const RINGMASTER=areaNpc('ringmaster','شيخ الحلبة راشد بن سيف','lulu',1012,548,BULL_LOOK,{dir:'left',shop:'bull',
  lines:['حيّاك في حلبة المرسى! المناطحة عندنا تراث من أيام الأجداد في الباطنة.','الثور اللي يدفع خصمه برّا الحلبة يفوز بالجولة، والفايز بجولتين ياخذ النزال.','وكل جمعة عندنا كأس الجمعة للأبطال.'],
  repeat:['تبي تناطح؟ عندي ثور «الأدهم» تقدر تستعيره، أو جيب ثورك من مزرعتك.']});
AREAS.lulu.area.features.push({kind:'bullring',x:1012,y:640});
SHOP.bull={title:'حلبة المناطحة',sub:'شيخ الحلبة راشد بن سيف',tabs:[['bull','النزالات']],stock:[]};
ITEMS.bullmedal={name:'وسام الحلبة',slot:'acc',icon:'amulet',col:'#a8322a',stats:{atk:3,def:2},price:0,desc:'قرن نحاسي على شريط أحمر، لمن فاز بكأس الجمعة في حلبة المرسى.'};
const isFriday=()=>dayNow()%7===5;
const BOUTS={
  easy:{name:'نزال المبتدئين',fee:30,prize:120,foe:{name:'الصخّاب',col:'#8a5a3a',collar:'#2f6b4f',pow:.82,sta:.9,slam:.02,iq:.55},desc:'ثور شاب متهوّر، يدفع كثيرًا ويتعب بسرعة.'},
  mid:{name:'نزال الباطنة',fee:60,prize:300,need:'easy',foe:{name:'الأشهب',col:'#c9c2b8',collar:'#2f5f8f',pow:1,sta:1,slam:.035,iq:.8},desc:'ثور مجرّب يعرف متى يرتاح ومتى ينطح.'},
  hard:{name:'كأس الجمعة',fee:150,prize:900,need:'mid',friday:true,foe:{name:'الجبار',col:'#2a201c',collar:'#c9a046',pow:1.16,sta:1.12,slam:.05,iq:1},desc:'بطل الحلبة. قوي وصبور، ونطحته تهزّ الأرض.'},
};
const DEFAULT_BULL={name:'الأدهم',col:'#2b2724',collar:'#a8322a',pow:1,sta:1};
// the player's bull: from the farm when one is chosen, otherwise the ring master's own
function myBull(){const f=typeof farmBull==='function'?farmBull():null;return f||DEFAULT_BULL;}
SHOP_TABS.bull=function(){
  const R=P.bulls||{},b=myBull(),fri=isFriday();
  const rows=Object.entries(BOUTS).map(([id,o])=>{
    const rec=R[id]||{},locked=o.need&&!(R[o.need]&&R[o.need].won),closed=o.friday&&!fri,ok=!locked&&!closed&&P.money>=o.fee;
    const chips=`<span class="chip">الدخول ${baisa(o.fee)}</span><span class="chip up">الجائزة ${baisa(o.prize)}${id==='hard'?' ووسام الحلبة':''}</span>${rec.wins?`<span class="chip up">فزت ${AR(rec.wins)}</span>`:''}`;
    return `<div class="row"><span class="grow"><span class="val">${o.name}: ${o.foe.name}</span><span class="lbl">${locked?`افز أولًا في «${BOUTS[o.need].name}».`:closed?'يُقام يوم الجمعة فقط.':o.desc}</span><span class="chips">${chips}</span></span>${locked||closed?'<span class="chip">مقفل</span>':`<button type="button" class="btn" data-bull="${id}"${ok?'':' disabled'}>ناطح</button>`}</div>`;}).join('');
  return `<p class="muted">ثورك: <b>${b.name}</b> · القوة ${AR(Math.round(b.pow*100))} · النَّفَس ${AR(Math.round(b.sta*100))}${b===DEFAULT_BULL?' (مستعار من الحلبة)':''}. اليوم ${fri?'جمعة، وكأس الجمعة مفتوح':'ليس جمعة'}.</p>
  <p class="muted">حرّك العصا ليتجه ثورك ويدفع، واضغط «تفاعل» للنطحة. الدفع والنطح يُتعبان الثور، فاتركه يرتاح لحظة. من يُخرج خصمه من الحلبة يفوز بالجولة، والنزال لمن يفوز بجولتين.</p>
  <div class="list">${rows}<div class="row"><span class="grow"><span class="val">نزال صديقين</span><span class="lbl">لاعبان على نفس الجوال: الأول بالعصا وزر «تفاعل»، والثاني بالأزرار في أعلى الشاشة.</span><span class="chips"><span class="chip">مجاني</span></span></span><button type="button" class="btn" data-bull="friend">ابدأ</button></div></div>`;
};
SHOP_CLICKS.push(d=>{if(!d.bull)return false;startBull(d.bull);return true;});

/* =========================================================
   THE FIGHT (units: the ring has a radius of 7.85, a bull is about 2 long)
   ========================================================= */
let BULL=null;
const RING_R=7.85,BULL_MIN=2.05;
function newBullBody(o,x,a){return {x,z:0,vx:0,vz:0,a,sta:100,slamT:0,slamCd:0,clash:false,push:false,pow:o.pow,stm:o.sta,name:o.name,col:o.col,collar:o.collar,gait:0,hitT:-9,ai:o.ai};}
function startBull(id){
  const o=BOUTS[id],friend=id==='friend';
  if(!friend){if(P.money<o.fee){SFX.play('error');return;}P.money-=o.fee;SFX.play('coin');}
  shopEl.hidden=true;gameEl.classList.remove('talking');state='fade';fadeEl.classList.add('on');resetInput();
  setTimeout(()=>{
    const me=myBull(),foe=friend?{name:'ثور الصديق',col:'#7a3a22',collar:'#2f5f8f',pow:1,sta:1}:o.foe;
    BULL={id,o,friend,t0:time,phase:'count',round:1,wins:[0,0],a:newBullBody(me,-3.2,0),b:newBullBody(foe,3.2,Math.PI),foe,msg:null,msgT:-9,shake:0,p2:{l:false,r:false,push:false,slam:false},dust:[]};
    BULL.b.ai=friend?null:foe;
    state='bull';gameEl.classList.add('racing');actBtn.classList.add('ready');fadeEl.classList.remove('on');SFX.play('crowd');
    bullP2Panel(friend);
  },450);
}
function bullReset(){const B2=BULL;Object.assign(B2.a,{x:-3.2,z:0,vx:0,vz:0,a:0,sta:100,slamT:0,slamCd:0,clash:false});Object.assign(B2.b,{x:3.2,z:0,vx:0,vz:0,a:Math.PI,sta:100,slamT:0,slamCd:0,clash:false});B2.t0=time;B2.phase='count';}
function bullSlam(b){if(b.slamCd>0||b.sta<18)return;b.slamT=.28;b.slamCd=1.6;b.sta-=18;b.vx+=Math.cos(b.a)*7.5;b.vz+=Math.sin(b.a)*7.5;SFX.play('perfect');}
function bullPress(){
  const B2=BULL;if(!B2)return;
  if(B2.phase==='done'){if(time-B2.doneT>.6)endBull();return;}
  if(B2.phase==='run')bullSlam(B2.a);
}
function bullTick(dt){
  const B2=BULL;if(!B2)return;const k=time-B2.t0;
  if(B2.phase==='count'){if(k>=2.4){B2.phase='run';SFX.play('go');}return;}
  if(B2.phase==='done')return;
  if(B2.phase==='point'){if(k>1.8){if(B2.wins[0]>=2||B2.wins[1]>=2)finishBull();else{B2.round++;bullReset();}}return;}
  const A=B2.a,Bb=B2.b;
  // player one: the stick points where the bull should go, and pushing it drives him forward
  const v=inputVector();A.push=false;
  if(v){const ta=Math.atan2(-v.y,v.x),d=Math.atan2(Math.sin(ta-A.a),Math.cos(ta-A.a));A.a+=clamp(d,-3*dt,3*dt);A.push=true;}
  // player two (same phone) or the ring's bull
  Bb.push=false;
  if(B2.friend){const p=B2.p2;if(p.l)Bb.a+=2.4*dt;if(p.r)Bb.a-=2.4*dt;Bb.push=p.push;if(p.slam){bullSlam(Bb);p.slam=false;}}
  else{const o=Bb.ai,dx=A.x-Bb.x,dz=A.z-Bb.z,ta=Math.atan2(dz,dx)+Math.sin(time*.9)*(1-o.iq)*.6,d=Math.atan2(Math.sin(ta-Bb.a),Math.cos(ta-Bb.a));
    Bb.a+=clamp(d,-2.2*dt*(.7+o.iq*.4),2.2*dt*(.7+o.iq*.4));
    const tired=Bb.sta<(o.iq>.7?22:8);Bb.rest=(Bb.rest||0)-dt;if(tired&&Bb.rest<=0)Bb.rest=.8+o.iq;Bb.push=Bb.rest<=0;
    if(Math.hypot(dx,dz)<2.9&&Math.random()<o.slam*(60*dt))bullSlam(Bb);}
  for(const b of [A,Bb]){
    if(b.push&&b.sta>2){const acc=(b.clash?11.5:14)*(.85+.15*b.pow);b.vx+=Math.cos(b.a)*acc*dt;b.vz+=Math.sin(b.a)*acc*dt;b.sta=Math.max(0,b.sta-4.5*dt/b.stm);}
    else b.sta=Math.min(100,b.sta+9*dt*b.stm);
    if(b.slamT>0)b.slamT-=dt;if(b.slamCd>0)b.slamCd-=dt;
    b.vx*=Math.pow(.08,dt);b.vz*=Math.pow(.08,dt);b.x+=b.vx*dt;b.z+=b.vz*dt;
    b.gait+=Math.hypot(b.vx,b.vz)*dt*.45;
  }
  // locked horns: whoever pushes harder (and faces the other) moves both
  const dx=Bb.x-A.x,dz=Bb.z-A.z,dist=Math.hypot(dx,dz);
  if(dist<BULL_MIN&&dist>.001){
    if(!A.clash){SFX.play('hit');shake(4,.25);buzz(25);}
    A.clash=Bb.clash=true;const nx=dx/dist,nz=dz/dist,ov=BULL_MIN-dist;
    A.x-=nx*ov*.5;A.z-=nz*ov*.5;Bb.x+=nx*ov*.5;Bb.z+=nz*ov*.5;
    const face=(b,sx,sz)=>Math.max(.3,Math.cos(Math.atan2(sz,sx)-b.a));
    const f1=((A.push&&A.sta>2?5.2:1.5)+(A.slamT>0?11:0))*A.pow*face(A,nx,nz),f2=((Bb.push&&Bb.sta>2?5.2:1.5)+(Bb.slamT>0?11:0))*Bb.pow*face(Bb,-nx,-nz);
    const net=(f1-f2)*dt*2.4;A.x+=nx*net;A.z+=nz*net;Bb.x+=nx*net;Bb.z+=nz*net;
    if((A.slamT>0||Bb.slamT>0)&&time-(B2.boomT||0)>.3){B2.boomT=time;shake(7,.3);buzz(50);SFX.play('stumble');(A.slamT>0?Bb:A).hitT=time;}
    if(fxOn()&&Math.random()<dt*12)B2.dust.push({x:(A.x+Bb.x)/2,z:(A.z+Bb.z)/2,t0:time});
  }else A.clash=Bb.clash=false;
  B2.dust=B2.dust.filter(p=>time-p.t0<.9);
  const r1=Math.hypot(A.x,A.z),r2=Math.hypot(Bb.x,Bb.z);
  if(r1>RING_R||r2>RING_R){const w=r1>RING_R?1:0;B2.wins[w]++;B2.phase='point';B2.t0=time;B2.pointWin=w;
    B2.msg=w===0?`${A.name} يفوز بالجولة!`:`${Bb.name} يفوز بالجولة!`;B2.msgT=time;SFX.play(w===0?'quest':'cancel');SFX.play('crowd');}
}
function finishBull(){
  const B2=BULL;B2.phase='done';B2.doneT=time;const won=B2.wins[0]>B2.wins[1];B2.won=won;B2.prize=0;B2.medal=false;
  if(!B2.friend){P.bulls=P.bulls||{};const rec=P.bulls[B2.id]=P.bulls[B2.id]||{wins:0,won:false};
    if(won){B2.prize=B2.o.prize;P.money+=B2.prize;rec.wins++;if(B2.id==='hard'&&!rec.won){P.inv.bullmedal=(P.inv.bullmedal||0)+1;B2.medal=true;}rec.won=true;SFX.play('fanfare');}
    else SFX.play('cancel');
    if(typeof farmBullResult==='function')farmBullResult(won);
    saveGame();}
  else SFX.play('fanfare');
}
function endBull(){
  state='fade';fadeEl.classList.add('on');bullP2Panel(false);
  setTimeout(()=>{BULL=null;gameEl.classList.remove('racing');state='play';talkCooldown=.5;hero.x=RINGMASTER.x-34;hero.y=RINGMASTER.y+16;hero.dir='right';fadeEl.classList.remove('on');
    if(P.inv.bullmedal&&!P.flags.bullMedalNote){P.flags.bullMedalNote=1;notify('حصلت على وسام الحلبة<small>البسه من القائمة ← العتاد</small>',3.4);$('menuDot').hidden=false;}},450);
}

/* ---------- second player's buttons (same phone), along the top of the screen ---------- */
let p2El=null;
function bullP2Panel(on){
  if(!p2El){p2El=document.createElement('div');p2El.id='bullP2';p2El.hidden=true;
    p2El.innerHTML='<div class="p2g"><button type="button" data-k="r" aria-label="يمين">→</button><button type="button" data-k="l" aria-label="يسار">←</button></div><div class="p2g"><button type="button" data-k="slam" class="hot">نطحة</button><button type="button" data-k="push">دفع</button></div>';
    gameEl.appendChild(p2El);
    const set=(e,v)=>{const b=e.target.closest('button');if(!b||!BULL)return;e.preventDefault();const k=b.dataset.k;if(k==='slam'){if(v)BULL.p2.slam=true;}else BULL.p2[k]=v;b.classList.toggle('down',v);};
    p2El.addEventListener('pointerdown',e=>set(e,true));['pointerup','pointercancel','pointerleave'].forEach(n=>p2El.addEventListener(n,e=>set(e,false)));
    window.addEventListener('keydown',e=>{if(!BULL||!BULL.friend)return;const m={KeyJ:'l',KeyL:'r',KeyI:'push',KeyK:'slam'}[e.code];if(m){if(m==='slam')BULL.p2.slam=true;else BULL.p2[m]=true;}});
    window.addEventListener('keyup',e=>{if(!BULL||!BULL.friend)return;const m={KeyJ:'l',KeyL:'r',KeyI:'push'}[e.code];if(m)BULL.p2[m]=false;});}
  p2El.hidden=!on;
}

/* ---------- drawing: a top-down ring when 3D is not available, and the HUD over both ---------- */
function renderBull(){
  if(typeof glBull==='function'&&glBull())return;
  const B2=BULL,g=ctx,d=view.dpr,W=view.w,H=view.h,cx=W/2,cy=H*.56,s=Math.min(W,H)*.042;
  g.setTransform(d,0,0,d,0,0);g.fillStyle='#3a2a1c';g.fillRect(0,0,W,H);
  g.fillStyle='#d9b27a';ell(g,cx,cy,RING_R*s,RING_R*s*.62);g.fill();g.strokeStyle='#7a4a26';g.lineWidth=5;ell(g,cx,cy,RING_R*s+3,RING_R*s*.62+3);g.stroke();
  for(const b of [B2.a,B2.b]){const x=cx+b.x*s,y=cy-b.z*s*.62;g.save();g.translate(x,y);g.rotate(-b.a);g.fillStyle=b.col;ell(g,0,0,s*1.1,s*.55);g.fill();g.fillStyle=b.collar;g.fillRect(s*.4,-s*.5,s*.18,s);
    g.fillStyle=b.col;ell(g,s*1.05,0,s*.42,s*.36);g.fill();g.strokeStyle='#efe2c4';g.lineWidth=3;g.beginPath();g.moveTo(s*1.2,-s*.3);g.lineTo(s*1.4,-s*.6);g.moveTo(s*1.2,s*.3);g.lineTo(s*1.4,s*.6);g.stroke();g.restore();}
  drawBullHud(g,W,H);
}
function drawBullHud(g,W,H){
  const B2=BULL,font=(w,s)=>`${w} ${s}px system-ui,-apple-system,"SF Arabic",sans-serif`,k=time-B2.t0;
  g.textAlign='center';g.textBaseline='middle';
  const plate=(x,b,wins,right)=>{const w=Math.min(170,W*.36),x0=right?W-insets.r-12-w:insets.l+12,y0=insets.t+(B2.friend?66:12);
    g.fillStyle='rgba(30,18,8,.65)';rr(g,x0,y0,w,46,12);g.fill();g.fillStyle='#fdf3dc';g.font=font(800,13);g.textAlign=right?'left':'right';g.fillText(b.name,right?x0+10:x0+w-10,y0+14);
    g.textAlign='center';g.fillStyle='rgba(255,255,255,.18)';rr(g,x0+10,y0+28,w-20,8,4);g.fill();g.fillStyle=b.sta>40?'#7ee08a':b.sta>15?'#f2c44e':'#e0694f';rr(g,x0+10,y0+28,Math.max(6,(w-20)*b.sta/100),8,4);g.fill();
    for(let i=0;i<2;i++){g.fillStyle=i<wins?'#ffd36b':'rgba(255,255,255,.25)';circ(g,right?x0+w-14-i*12:x0+14+i*12,y0+14,4);}};
  plate(0,B2.a,B2.wins[0],false);plate(0,B2.b,B2.wins[1],true);
  g.fillStyle='rgba(30,18,8,.65)';rr(g,W/2-56,insets.t+(B2.friend?66:12),112,26,10);g.fill();g.fillStyle='#fdf3dc';g.font=font(700,12);g.fillText(`${B2.o?B2.o.name:'نزال صديقين'} · الجولة ${AR(B2.round)}`,W/2,insets.t+(B2.friend?79:25));
  if(B2.phase==='count'){const n=3-Math.floor(k*1.25),txt=n>0?AR(n):'ناطح!';g.font=font(900,n>0?60:46);g.lineWidth=6;g.strokeStyle='rgba(30,15,5,.8)';g.strokeText(txt,W/2,H*.4);g.fillStyle='#ffd36b';g.fillText(txt,W/2,H*.4);
    if(B2.round===1){g.font=font(700,13);const m='العصا: اتجه وادفع · «تفاعل»: نطحة';const tw=g.measureText(m).width+24;g.fillStyle='rgba(30,18,8,.7)';rr(g,W/2-tw/2,H-insets.b-36,tw,26,10);g.fill();g.fillStyle='#fdf3dc';g.fillText(m,W/2,H-insets.b-23);}}
  if(B2.msg&&time-B2.msgT<1.8){g.font=font(800,20);g.lineWidth=4;g.strokeStyle='rgba(30,15,5,.85)';g.strokeText(B2.msg,W/2,H*.36);g.fillStyle='#fff6d6';g.fillText(B2.msg,W/2,H*.36);}
  if(B2.phase==='done'&&time-B2.doneT>.4){const pw=Math.min(340,W-40),ph=170,x0=(W-pw)/2,y0=(H-ph)/2;
    g.fillStyle='rgba(30,18,8,.92)';rr(g,x0,y0,pw,ph,16);g.fill();g.strokeStyle='#d9a85c';g.lineWidth=2;g.stroke();
    g.fillStyle=B2.won?'#ffd36b':'#fdf3dc';g.font=font(900,22);g.fillText(B2.friend?(B2.won?`فاز ${B2.a.name}!`:`فاز ${B2.b.name}!`):B2.won?'فزت بالنزال!':'خسرت النزال',W/2,y0+32);
    g.fillStyle='#fdf3dc';g.font=font(600,13);g.fillText(`الجولات ${AR(B2.wins[0])} مقابل ${AR(B2.wins[1])}`,W/2,y0+66);
    if(!B2.friend)g.fillText(B2.prize?`ربحت ${AR(B2.prize)} بيسة${B2.medal?' ووسام الحلبة':''}`:'جرّب مرة ثانية، أو قوِّ ثورك في المزرعة',W/2,y0+92);
    g.font=font(700,12);g.fillStyle='#e9c98a';g.fillText('اضغط «تفاعل» للعودة',W/2,y0+140);}
}
