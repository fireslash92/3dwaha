// الصقارة في وادي الفلج: الصقّار عامر يبيعك صقرًا، تدرّبه كل يوم على الحمام فيزيد أُنسه بك، وتدخل به أشواط صيد الحبارى
'use strict';

/* =========================================================
   SALIM THE FALCONER, THE FALCONS, AND THE THREE ROUNDS
   ========================================================= */
const FALCONER={id:'falconer',name:'عامر الصقّار',scene:'wadi',x:212,y:392,dir:'right',noMeet:true,shop:'falcon',talked:0,
  look:{g:'m',robe:'#e6dcc6',robeSh:'#cfc2a6',tassel:'#6b4a2b',head:'massar',hw:['#6b4a2b','#efe2c4','#a8322a'],hair:'#2a1d14',beard:'#7a7066',age:'old',skin:'#a86f48'},
  repeat:['السلام عليكم يا ولدي. أنا عامر، أربّي الصقور من أيام أبوي.','الصقر ما ينشرى بالفلوس بس، ينشرى بالصبر. تدرّبه كل يوم ويصير يعرفك.']};
FALCONER.lines=FALCONER.repeat;
Object.assign(FALCONER,{phase:0,moving:false,lookAt:2,pause:1,target:null,stuck:0});
FALCONER.home={x:FALCONER.x,y:FALCONER.y,dir:'right',scene:'wadi'};
// his perch (wakr) with a hooded falcon, beside him
const FALC_PERCH={x:184,y:398};WADI.colliders.push({t:'c',x:FALC_PERCH.x,y:FALC_PERCH.y-2,r:8,tag:'perch'});
NPCS.push(FALCONER);
// cruise and stoop speeds in m/s, turn in rad/s, sta stretches how long the stoop lasts
const FALCONS={
  shaheen:{name:'شاهين',pet:'برق',price:600,cruise:20,stoop:35,turn:1.75,sta:1,col:['#4a5560','#efe6d4','#24282e'],desc:'أسرع الصقور في الانقضاض، لكنه يتعب بسرعة.'},
  hurr:{name:'حُرّ',pet:'سهم',price:900,cruise:21,stoop:31,turn:2.05,sta:1.35,col:['#8a6440','#ecdfc4','#a07850'],desc:'صبور وقوي الجناح، يلاحق طويلًا ويلفّ بسرعة.'},
  jeer:{name:'جير أبيض',pet:'ثلج',price:0,cruise:23,stoop:36,turn:2.15,sta:1.4,col:['#f2efe8','#ffffff','#e4e0d8'],desc:'صقر نادر أبيض، جائزة كأس الصقّارين.',prize:true},
};
// prey: v in m/s, dodge is the chance it jinks when the falcon closes in
const FCUPS={
  train:{name:'تدريب على الحمام',prey:'pigeon',v:12,dodge:.18,fee:0,prize:0,riv:null},
  hawi:{name:'شوط الهواة',prey:'houbara',v:13.5,dodge:.3,fee:30,prize:140,riv:[['حمد و«الغيم»',10.4],['خلفان و«المزنة»',12]],need:null},
  mahir:{name:'شوط المحترفين',prey:'houbara',v:15.5,dodge:.48,fee:60,prize:300,riv:[['مطر و«الشهاب»',9.2],['راشد و«العاصفة»',10.2]],need:'hawi'},
  kas:{name:'كأس الصقّارين',prey:'houbara',v:17.5,dodge:.62,fee:120,prize:650,riv:[['بطل البادية و«الطوفان»',8.3],['سيف الصغير و«النجم»',9]],need:'mahir'},
};
const FALC_HOURS=[6,17.5];
const falconOpen=()=>{const h=hourNow();return h>=FALC_HOURS[0]&&h<FALC_HOURS[1];};
ITEMS.falconmedal={name:'وسام الصقّارين',slot:'acc',icon:'amulet',col:'#c9a046',stats:{agi:4,luk:3},price:0,desc:'وسام من فضة عليه صقر ناشر جناحيه، لمن فاز بكأس الصقّارين.'};
ACH.push({id:'falcon1',name:'أول صيدة',desc:'افز في شوط من أشواط الصقور.',test:()=>P.falcon&&Object.values(P.falcon.cups||{}).some(c=>c.won)});
ACH.push({id:'falconcup',name:'صقّار الوادي',desc:'افز بكأس الصقّارين.',test:()=>P.falcon&&P.falcon.cups.kas&&P.falcon.cups.kas.won});
SHOP.falcon={title:'الصقارة',sub:'عامر الصقّار',tabs:[['falcon','صقري'],['falconcup','الأشواط'],['falconbuy','الصقور']],stock:[]};
const myFalcon=()=>P.falcon&&P.falcon.cur&&P.falcon.own[P.falcon.cur]?Object.assign({id:P.falcon.cur},FALCONS[P.falcon.cur],P.falcon.own[P.falcon.cur]):null;
// the bond grows a little with every day of training and makes the bird quicker to turn and slower to tire
function falconStats(f){const b=f.bond||0;return {cruise:f.cruise+b*.2,stoop:f.stoop+b*.15,turn:f.turn*(1+b*.045),sta:f.sta*(1+b*.04)};}
const fsec=s=>`${AR(s.toFixed(1)).replace('.','٫')} ث`;
const bondBar=b=>`<i style="display:inline-block;width:110px;height:7px;border-radius:99px;background:rgba(0,0,0,.14);vertical-align:middle;overflow:hidden"><b style="display:block;height:100%;width:${b*10}%;background:linear-gradient(90deg,#a8322a,#e9c86a)"></b></i>`;
SHOP_TABS.falcon=function(){
  const f=myFalcon();
  if(!f)return `<p class="muted">ما عندك صقر بعد. شوف الصقور اللي عند عامر واختر واحدًا يناسبك.</p><p class="muted">بعدها درّبه كل يوم على الحمام: كل يوم تدريب يزيد أُنسه بك، ويصير أسرع في اللفّ وأصبر في الانقضاض.</p>`;
  const s=falconStats(f),today=P.falcon.trainDay===dayNow(),open=falconOpen();
  return `<div class="list"><div class="row" style="align-items:flex-start"><span class="grow"><span class="val">«${f.pet}» · ${f.name}</span><span class="lbl">${f.desc}</span>
    <span class="lbl">الأُنس ${bondBar(f.bond||0)} ${AR(f.bond||0)} من ١٠</span>
    <span class="chips"><span class="chip">الطيران ${AR(Math.round(s.cruise*3.6))} كم/س</span><span class="chip">الانقضاض ${AR(Math.round(s.stoop*3.6))} كم/س</span><span class="chip">اللفّ ${AR(Math.round(s.turn*10))}</span><span class="chip">الصبر ${AR(Math.round(s.sta*10))}</span></span></span></div>
  <div class="row"><span class="grow"><span class="val">${FCUPS.train.name}</span><span class="lbl">${!open?'الصقور ما تطير في الليل. تعال من الصبح حتى العصر.':today?'درّبته اليوم. تعال بكرة ويزيد أُنسه.':(f.bond||0)>=10?'صقرك يعرفك تمامًا. التدريب الآن للمتعة فقط.':'اصطد الحمامة ويزيد أُنس صقرك بك.'}</span></span><button type="button" class="btn" data-fly="train"${open?'':' disabled'}>${today?'تدرّب':'درّبه'}</button></div></div>
  <p class="muted">الصقر يطير وحده على الحبارى. وجّهه بالعصا يمينًا ويسارًا، واضغط «تفاعل» مطوّلًا لينقضّ. الانقضاض سريع لكنه يتعب الصقر، والحبارى تراوغ إذا اقترب منها.</p>`;
};
SHOP_TABS.falconcup=function(){
  const f=myFalcon(),C=P.falcon?P.falcon.cups:{},open=falconOpen();
  return `<p class="muted">في كل شوط تطير حبارى من بين الشجيرات. أطلق صقرك لحظة تطير، لا قبلها. الفائز من يصيد بأقل وقت. الجائزة كاملة مرة في اليوم لكل منافسة.</p><div class="list">${['hawi','mahir','kas'].map(id=>{const c=FCUPS[id],r=C[id]||{},locked=c.need&&!(C[c.need]&&C[c.need].won),ok=f&&open&&!locked&&P.money>=c.fee;
    return `<div class="row"><span class="grow"><span class="val">${c.name}</span><span class="lbl">${locked?`افز أولًا في «${FCUPS[c.need].name}».`:`المنافسون: ${c.riv.map(q=>q[0]).join('، ')}`}</span>
      <span class="chips"><span class="chip">الدخول ${baisa(c.fee)}</span><span class="chip up">الجائزة ${baisa(c.prize)}${id==='kas'?' والجير الأبيض':''}</span>${r.best?`<span class="chip">أفضل وقت لك ${fsec(r.best)}</span>`:''}${r.won?'<span class="chip up">فزت به</span>':''}</span></span>
      <button type="button" class="btn" data-fly="${id}"${ok?'':' disabled'}>${!f?'تحتاج صقرًا':!open?'في النهار':'طيّر'}</button></div>`;}).join('')}</div>`;
};
SHOP_TABS.falconbuy=function(){
  const own=P.falcon?P.falcon.own:{};
  return `<div class="list">${Object.entries(FALCONS).map(([id,f])=>{const has=own[id],ok=P.money>=f.price;
    const btn=has?(P.falcon.cur===id?'<span class="tag-eq">يطير معك</span>':`<button type="button" class="btn ghost" data-falconcur="${id}">طيّر به</button>`):f.prize?'<span class="chip">جائزة الكأس</span>':`<button type="button" class="btn" data-falconbuy="${id}"${ok?'':' disabled'}>${baisa(f.price)}</button>`;
    return `<div class="row" style="${!has&&f.prize?'opacity:.6':''}"><span class="grow"><span class="val">${f.name}${has?` «${f.pet}»`:''}</span><span class="lbl">${f.desc}</span>${has?`<span class="lbl">الأُنس ${bondBar(has.bond||0)}</span>`:''}</span>${btn}</div>`;}).join('')}</div>`;
};
function falconGive(id){P.falcon=P.falcon||{own:{},cur:null,trainDay:-1,cups:{}};P.falcon.own[id]=P.falcon.own[id]||{bond:0};if(!P.falcon.cur)P.falcon.cur=id;}
SHOP_CLICKS.push(d=>{
  if(d.falconbuy){const f=FALCONS[d.falconbuy];if(!f||P.money<f.price){SFX.play('error');return true;}P.money-=f.price;falconGive(d.falconbuy);P.falcon.cur=d.falconbuy;SFX.play('coin');
    shopMsg=`اشتريت ${f.name}. سمّاه عامر «${f.pet}». درّبه كل يوم ليعرفك.`;renderShop();saveGame();return true;}
  if(d.falconcur){if(P.falcon&&P.falcon.own[d.falconcur]){P.falcon.cur=d.falconcur;SFX.play('confirm');shopMsg=`«${FALCONS[d.falconcur].pet}» على يدك الآن.`;renderShop();saveGame();}return true;}
  if(d.fly){const c=FCUPS[d.fly],f=myFalcon();if(!c||!f||!falconOpen()||P.money<c.fee){SFX.play('error');return true;}startFalcon(d.fly);return true;}
  return false;
});

/* =========================================================
   THE FLIGHT (metres; x east, z ahead of the perch, y up)
   ========================================================= */
let FALC=null;
const CATCH_R=2.3;
function startFalcon(id){
  const c=FCUPS[id],f=myFalcon();P.money-=c.fee;if(c.fee)SFX.play('coin');
  shopEl.hidden=true;gameEl.classList.remove('talking');state='fade';fadeEl.classList.add('on');resetInput();
  setTimeout(()=>{
    const st=falconStats(f),a0=(Math.random()-.5)*.5,d0=38+Math.random()*8;
    FALC={id,c,f,st,t0:time,phase:'ready',flushAt:1.6+Math.random()*2.6,early:false,rel:null,
      bird:{x:0,y:1.7,z:0,yaw:0,pitch:0,v:0,sta:100,tired:false,stoop:false,flap:0},
      prey:{x:Math.sin(a0)*d0,y:0,z:Math.cos(a0)*d0,yaw:a0,v:0,flap:0,turnT:1,jinkCool:0,up:false},
      t:0,res:null,msg:null,msgT:-9,
      riv:c.riv?c.riv.map(([n,b])=>({name:n,t:b+Math.random()*.9})):null};
    state='falcon';gameEl.classList.add('racing');actBtn.classList.add('ready');fadeEl.classList.remove('on');SFX.play('tap');
    falcMsg(c.name,'انتظر حتى تطير الحبارى ثم أطلق صقرك');
  },420);
}
function falcMsg(a,b){FALC.msg=[a,b||''];FALC.msgT=time;}
function falconPress(){
  const F=FALC;if(!F)return;
  if(F.phase==='done'){if(time-F.doneT>.6)endFalcon();return;}
  if(F.phase==='ready'){F.early=true;falcMsg('استعجلت!','الصقر طار قبل الحبارى، وخسرت ثانية ونصف');falconRelease();return;}
  if(F.phase==='flush')falconRelease();
}
function falconRelease(){
  const F=FALC;F.phase='chase';F.rel=time;const b=F.bird;b.v=9;b.yaw=Math.atan2(F.prey.x,F.prey.z)*.6;
  if(F.early){F.t=1.5;F.prey.up=true;F.prey.v=F.c.v*.7;}
  SFX.play('falconCry');SFX.play('wings');buzz(15);
}
function falconTick(dt){
  const F=FALC;if(!F)return;const k=time-F.t0,b=F.bird,p=F.prey;
  b.flap+=dt*(b.stoop?2:b.v<12?7:4.5);p.flap+=dt*(p.up?6:0);
  if(F.phase==='ready'){if(k>F.flushAt){F.phase='flush';F.flushT=time;p.up=true;p.v=F.c.v*.55;SFX.play('flush');falcMsg(F.c.prey==='pigeon'?'طارت الحمامة!':'طارت الحبارى!','أطلق الصقر الآن');}}
  else if(F.phase==='flush'){F.t+=dt;if(time-F.flushT>2.4){falcMsg('تأخرت','أطلقه عامر بدالك');falconRelease();}}
  if(F.phase==='flush'||F.phase==='chase')preyFly(dt);
  if(F.phase==='chase'){
    F.t+=dt;const st=F.st,v=inputVector(),dx=p.x-b.x,dz=p.z-b.z,dist=Math.hypot(dx,dz),want=Math.atan2(dx,dz);
    let turn=0;if(v)turn=v.x*st.turn;
    // a light pull toward the prey, so a thumb on a phone is enough
    turn+=clamp(angDiff(want,b.yaw)*1.2,-.45,.45);
    b.yaw+=clamp(turn,-st.turn*1.2,st.turn*1.2)*dt;
    {const was=b.stoop;b.stoop=fishHold&&!b.tired;if(b.stoop&&!was)SFX.play('wings',{v:.5});}
    if(b.stoop){b.sta-=30*dt/st.sta;if(b.sta<=0){b.sta=0;b.tired=true;falcMsg('تعب الصقر','دعه يطير حتى يرتاح');SFX.play('grunt');}}
    else{b.sta=Math.min(100,b.sta+(b.tired?16:11)*dt);if(b.tired&&b.sta>35)b.tired=false;}
    const tv=b.stoop?st.stoop:b.tired?st.cruise*.8:st.cruise;b.v+=clamp(tv-b.v,-10*dt,(b.stoop?16:7)*dt);
    b.x+=Math.sin(b.yaw)*b.v*dt;b.z+=Math.cos(b.yaw)*b.v*dt;
    // climbs to its waiting height, drops toward the prey while stooping or once it is close
    const ty=b.stoop||dist<9?p.y+.3:Math.min(14,4+dist*.25);b.y+=(ty-b.y)*Math.min(1,dt*(b.stoop?2.6:1.2));b.pitch=clamp((ty-b.y)*.08,-.7,.5);
    const d3=Math.hypot(dx,dz,p.y-b.y);
    if(d3<CATCH_R){falconCatch();return;}
    if(dist>150||F.t>30){falconLose(dist>150?'هربت الحبارى بعيدًا':'دخلت الحبارى بين الشجر');return;}
  }
  else if(F.phase==='caught'){b.y=Math.max(.4,b.y-dt*3);p.y=Math.max(.3,p.y-dt*3);if(time-F.caughtT>1.6)falconFinish();}
  else if(F.phase==='lost'){b.y+=(12-b.y)*dt;b.x+=Math.sin(b.yaw)*8*dt;b.z+=Math.cos(b.yaw)*8*dt;preyFly(dt);if(time-F.lostT>1.8)falconFinish();}
}
function angDiff(a,b){let d=a-b;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;return d;}
function preyFly(dt){
  const F=FALC,p=F.prey,b=F.bird,c=F.c;
  p.v+=(c.v*(1-Math.min(.25,F.t*.008))-p.v)*Math.min(1,dt*1.5);
  p.y+=((c.prey==='pigeon'?6:3.2)+Math.sin(time*1.7)*.8-p.y)*Math.min(1,dt*1.8);
  const away=Math.atan2(p.x-b.x,p.z-b.z),dist=Math.hypot(p.x-b.x,p.z-b.z);
  p.turnT-=dt;p.jinkCool-=dt;
  if(p.turnT<=0){p.goal=(F.phase==='chase'?away:p.yaw)+(Math.random()-.5)*1.3;p.turnT=1.2+Math.random()*1.3;}
  if(p.goal!=null)p.yaw+=clamp(angDiff(p.goal,p.yaw),-1.6*dt,1.6*dt);
  // the jink: a sudden swerve as the falcon reaches it, which a fast stoop overshoots
  if(F.phase==='chase'&&dist<7&&p.jinkCool<=0){p.jinkCool=1.5;if(Math.random()<c.dodge){const s=Math.random()<.5?-1:1;p.yaw+=s*(1.3+Math.random()*.5);p.goal=p.yaw;p.v+=4;falcMsg('راوغت!','');SFX.play('swing');}}
  p.x+=Math.sin(p.yaw)*p.v*dt;p.z+=Math.cos(p.yaw)*p.v*dt;
}
function falconCatch(){const F=FALC;F.phase='caught';F.caughtT=time;F.res=F.t;SFX.play('catchThud');SFX.play('falconCry',{d:.25});buzz(30);falcMsg('صادها!',fsec(F.t));}
function falconLose(why){const F=FALC;F.phase='lost';F.lostT=time;F.res=null;SFX.play('cancel');falcMsg(why,'رجع الصقر بدون صيد');}
function falconFinish(){
  const F=FALC,id=F.id,f=myFalcon();F.phase='done';F.doneT=time;
  if(id==='train'){
    if(F.res!=null&&P.falcon.trainDay!==dayNow()){P.falcon.trainDay=dayNow();if((P.falcon.own[f.id].bond||0)<10){P.falcon.own[f.id].bond=(P.falcon.own[f.id].bond||0)+1;F.bondUp=true;}}
    F.won=F.res!=null;SFX.play(F.won?'confirm':'cancel');saveGame();return;}
  const rec=P.falcon.cups[id]=P.falcon.cups[id]||{};
  if(F.res!=null&&(!rec.best||F.res<rec.best))rec.best=F.res;
  const all=[{name:'أنت و«'+f.pet+'»',t:F.res,me:true},...F.riv].sort((a,b)=>(a.t==null?99:a.t)-(b.t==null?99:b.t));
  F.board=all;F.place=all.findIndex(q=>q.me)+1;F.won=F.place===1&&F.res!=null;
  if(F.won){const first=!rec.won;rec.won=true;F.prize=dailyPrize('falcon_'+id,F.c.prize,F.c.fee);P.money+=F.prize;SFX.play('fanfare');achUnlock('falcon1');
    if(id==='kas'&&first){P.inv.falconmedal=(P.inv.falconmedal||0)+1;falconGive('jeer');F.jeer=true;achUnlock('falconcup');}}
  else SFX.play('cancel');
  saveGame();
}
function endFalcon(){
  const F=FALC;state='fade';fadeEl.classList.add('on');
  setTimeout(()=>{FALC=null;gameEl.classList.remove('racing');state='play';talkCooldown=.5;fadeEl.classList.remove('on');
    if(F.jeer){notify('صرت صقّار الوادي!<small>فزت بكأس الصقّارين، وأهداك عامر الجير الأبيض «ثلج»</small>',4);$('menuDot').hidden=false;}},420);
}

/* ---------- drawing: top-down when 3D is not available, and the HUD over both ---------- */
function renderFalcon(){
  if(typeof glFalcon==='function'&&glFalcon())return;
  const F=FALC,g=ctx,d=view.dpr,W=view.w,H=view.h,b=F.bird,p=F.prey,s=3;
  g.setTransform(d,0,0,d,0,0);g.fillStyle='#d8b682';g.fillRect(0,0,W,H);
  const px=x=>W/2+(x-b.x)*s,py=z=>H*.62-(z-b.z)*s;
  g.fillStyle='#8a6a44';g.beginPath();g.arc(px(p.x),py(p.z),6,0,TAU);g.fill();
  g.fillStyle='#3a4048';g.beginPath();g.moveTo(px(b.x)+Math.sin(b.yaw)*9,py(b.z)-Math.cos(b.yaw)*9);g.lineTo(px(b.x)+Math.cos(b.yaw)*8,py(b.z)+Math.sin(b.yaw)*8);g.lineTo(px(b.x)-Math.cos(b.yaw)*8,py(b.z)-Math.sin(b.yaw)*8);g.fill();
  drawFalconHud(g,W,H);
}
// where is the prey on screen? (filled in by the 3D view; null in the 2D view)
let falcPreyScr=null;
function drawFalconHud(g,W,H){
  const F=FALC,b=F.bird,p=F.prey,font=(w,s)=>`${w} ${s}px system-ui,-apple-system,"SF Arabic",sans-serif`;
  g.textAlign='center';g.textBaseline='middle';
  const bw=Math.min(380,W-40),x0=(W-bw)/2,y0=insets.t+10;
  g.fillStyle='rgba(30,18,8,.7)';rr(g,x0,y0,bw,44,12);g.fill();
  g.font=font(800,15);g.fillStyle='#ffd36b';g.textAlign='right';g.fillText(fsec(F.t),x0+bw-14,y0+22);
  g.textAlign='left';g.fillStyle='#fdf3dc';g.font=font(700,12);g.fillText(F.c.name,x0+14,y0+14);
  const dist=Math.hypot(p.x-b.x,p.z-b.z);g.fillText(F.phase==='ready'?'الحبارى بين الشجيرات':`المسافة ${AR(Math.round(dist))} م`,x0+14,y0+31);
  // stamina
  const sx=x0+bw/2-60;g.fillStyle='rgba(255,255,255,.15)';rr(g,sx,y0+16,120,12,6);g.fill();g.fillStyle=b.tired?'#c0453a':b.stoop?'#ffb84a':'#7ec26a';rr(g,sx+2,y0+18,Math.max(3,116*b.sta/100),8,4);g.fill();
  g.font=font(700,12);g.fillStyle='#f3dfb4';g.textAlign='center';g.fillText('نَفَس الصقر',x0+bw/2,y0+7);
  // an arrow toward the prey when it is off screen
  if((F.phase==='chase'||F.phase==='flush')&&falcPreyScr){const [qx,qy,on]=falcPreyScr;
    if(!on){const a=Math.atan2(qy-H/2,qx-W/2),r=Math.min(W,H)*.38,ax=W/2+Math.cos(a)*r,ay=H/2+Math.sin(a)*r;g.save();g.translate(ax,ay);g.rotate(a);g.fillStyle='#ffd36b';g.strokeStyle='rgba(40,20,5,.8)';g.lineWidth=2;g.beginPath();g.moveTo(16,0);g.lineTo(-8,-10);g.lineTo(-3,0);g.lineTo(-8,10);g.closePath();g.fill();g.stroke();g.restore();}
    else{g.strokeStyle='rgba(255,211,107,.85)';g.lineWidth=2;g.beginPath();g.arc(qx,qy,14+Math.sin(time*6)*2,0,TAU);g.stroke();}}
  if(F.msg&&time-F.msgT<1.8){const q=time-F.msgT;g.globalAlpha=Math.min(1,(1.8-q)*2);g.font=font(800,19);g.lineWidth=4;g.strokeStyle='rgba(30,15,5,.85)';g.strokeText(F.msg[0],W/2,H*.27);g.fillStyle='#fff6d6';g.fillText(F.msg[0],W/2,H*.27);
    if(F.msg[1]){g.font=font(700,13);g.strokeText(F.msg[1],W/2,H*.27+24);g.fillStyle='#f3dfb4';g.fillText(F.msg[1],W/2,H*.27+24);}g.globalAlpha=1;}
  if((F.phase==='chase'&&time-F.rel<5)||F.phase==='ready'){g.font=font(700,13);const m=F.phase==='ready'?'لا تطلق قبل أن تطير · «تفاعل» لإطلاق الصقر':'العصا: يمين ويسار للتوجيه · «تفاعل» مطوّلًا للانقضاض';const tw=g.measureText(m).width+24;g.fillStyle='rgba(30,18,8,.7)';rr(g,W/2-tw/2,H-insets.b-36,tw,26,10);g.fill();g.fillStyle='#fdf3dc';g.fillText(m,W/2,H-insets.b-23);}
  if(F.phase==='done'&&time-F.doneT>.4){const pw=Math.min(360,W-40),ph=F.board?214:160,px=(W-pw)/2,py=(H-ph)/2;
    g.fillStyle='rgba(30,18,8,.92)';rr(g,px,py,pw,ph,16);g.fill();g.strokeStyle='#d9a85c';g.lineWidth=2;g.stroke();
    g.fillStyle=F.won?'#ffd36b':'#fdf3dc';g.font=font(900,21);
    g.fillText(F.id==='train'?(F.won?'صاد الحمامة':'فلتت الحمامة'):F.won?'فزت بالشوط!':F.res==null?'ما صاد صقرك':`المركز ${AR(F.place)}`,W/2,py+30);
    g.font=font(600,13);g.fillStyle='#fdf3dc';
    if(F.board){F.board.forEach((q,i)=>{g.fillStyle=q.me?'#ffd36b':'#fdf3dc';g.textAlign='right';g.fillText(`${AR(i+1)}. ${q.name}`,px+pw-22,py+66+i*24);g.textAlign='left';g.fillText(q.t==null?'بدون صيد':fsec(q.t),px+22,py+66+i*24);});g.textAlign='center';
      g.fillStyle='#e9cf9c';g.fillText(F.won?`الجائزة ${baisa(F.prize)}${F.jeer?' والجير الأبيض «ثلج»':''}`:'جرّب مرة ثانية',W/2,py+150);}
    else{g.fillText(F.res!=null?`صادها في ${fsec(F.res)}`:'ما صادها هذي المرة',W/2,py+64);
      g.fillStyle='#e9cf9c';g.fillText(F.bondUp?`زاد أُنس «${F.f.pet}» بك`:P.falcon.trainDay===dayNow()?'درّبته اليوم. تعال بكرة ويزيد أُنسه':'',W/2,py+94);}
    g.font=font(700,12);g.fillStyle='#e9c98a';g.fillText('اضغط «تفاعل» للعودة',W/2,py+ph-24);}
}
