// صنعة التمر في المزرعة: التبسيل (تجدّ بسر المبسلي أخضر، وتطبخه في المرجل على نار السعف، ثم تنشّفه على المسطاح فيصير بسورًا غالي الثمن)،
// وكنز التمر (ست حفنات تمر وخوص من سعف النخل تكنزها في جراب، فيرتفع سعرها)
'use strict';

/* =========================================================
   ITEMS
   ========================================================= */
Object.assign(ITEMS,{
  basr:{name:'بسر مبسلي',use:'hp',amount:20,icon:'dates',col:'#a8a040',price:10,desc:'بسر أخضر أصفر من نخلة المبسلي. يُطبخ في المرجل ويُنشّف ليصير بسورًا.'},
  busur:{name:'بسور مبسّلة',use:'hp',amount:45,icon:'dates',col:'#8a5a2a',price:72,desc:'بسر مطبوخ منشّف في الشمس. كان يُحمل في السفن من الباطنة إلى الهند.'},
  khoos:{name:'خوص',icon:'leaf',col:'#c9b070',price:4,desc:'سعف نخل مشقوق، يُسفّ منه الجراب والسرود والحصر.'},
});
const JIRAB_N=6;
for(const [k,D] of Object.entries(DATES))ITEMS['j_'+k]={name:'جراب '+D.name,icon:'dates',col:D.col,price:Math.round(D.price*JIRAB_N*1.6),desc:`ست حفنات من تمر ${D.name} مكنوزة في جراب من الخوص. تُباع بأعلى من سعرها.`};
ACH.push({id:'tabsil',name:'أهل التبسيل',desc:'بسّل البسر في المرجل بلا ما يحترق منه شي.',test:()=>!!(P.farm&&P.farm.perfectBoil)});
ACH.push({id:'jirab',name:'التمر المكنوز',desc:'اكنز أول جراب تمر.',test:()=>!!(P.farm&&P.farm.jirab)});

// the boiling pot beside the grove, and the drying mats in front of it
const MIRJAL={x:430,y:358},MASTAH={x:300,y:372,w:110,h:40};
const DRY_DAYS=2;
{const prevC=marketColliders;marketColliders=list=>{prevC(list);if(scene.id==='mazraa'&&farm()&&farm().owned)list.push({t:'c',x:MIRJAL.x,y:MIRJAL.y-2,r:16,tag:'mirjal'});};}
const potPortrait=(px,s)=>{px.fillStyle='#5a4a3a';px.fillRect(s*.2,s*.72,s*.6,s*.12);px.fillStyle='#ff9a2a';px.beginPath();px.moveTo(s*.32,s*.74);px.lineTo(s*.4,s*.52);px.lineTo(s*.5,s*.74);px.lineTo(s*.6,s*.5);px.lineTo(s*.68,s*.74);px.fill();px.fillStyle='#b87333';px.beginPath();px.ellipse(s*.5,s*.46,s*.3,s*.18,0,0,TAU);px.fill();px.fillStyle='#e0a060';px.fillRect(s*.2,s*.3,s*.6,s*.05);};
const matPortrait=(px,s)=>{px.fillStyle='#d9c08e';px.fillRect(s*.1,s*.45,s*.8,s*.35);px.strokeStyle='#b89a5e';for(let i=0;i<6;i++){px.beginPath();px.moveTo(s*.1,s*(.48+i*.055));px.lineTo(s*.9,s*(.48+i*.055));px.stroke();}px.fillStyle='#8a5a2a';for(let i=0;i<14;i++){px.beginPath();px.arc(s*(.18+(i*37%60)/100),s*(.52+(i*13%22)/100),s*.03,0,TAU);px.fill();}};
const POT_OBJ={id:'mirjal',name:'المرجل',noMeet:true,portrait:potPortrait,x:MIRJAL.x,y:MIRJAL.y,talked:0,
  linesFn:()=>{const n=P.inv.basr||0,F=farm();
    if(F&&F.dry)return ['المرجل فاضي، والبسر اللي طبخته ينشف على المسطاح.','اجمعه من المسطاح أول قبل تطبخ غيره.'];
    if(!n)return ['مرجل نحاس كبير على أثافي من حجر.','التبسيل للبسر: إذا اخضرّت عذوق نخلة المبسلي جدّها بسرًا، وتعال اطبخه هنا.'];
    return [`عندك ${AR(n)} بسر مبسلي.`,'تشعل النار بالسعف تحت المرجل، والماء لازم يغلي من غير ما يفور ويحرق البسر.','اضغط «تفاعل» مطوّلًا لتزيد السعف تحت المرجل، واتركه لتهدأ النار.'];},
  onSaid:()=>{const F=farm();if((P.inv.basr||0)>0&&F&&!F.dry)setTimeout(startBoil,140);}};
const MAT_OBJ={id:'mastah',name:'المسطاح',noMeet:true,portrait:matPortrait,x:MASTAH.x,y:MASTAH.y,talked:0,
  linesFn:()=>{const F=farm(),b=F&&F.dry;if(!b)return ['مسطاح من حصر الخوص، تنشّف عليه البسر بعد التبسيل.'];
    const k=b.ready-dayNow();return k>0?[`${AR(b.n)} بسر منشور في الشمس.`,`ينشف بعد ${AR(k)} ${k===1?'يوم':'أيام'}.`]:[`نشف البسر! ${AR(b.n)} بسور مبسّلة جاهزة.`,'تجمعها في الجواني وتبيعها لتجار السفن في الأسواق.'];},
  onSaid:()=>{const F=farm(),b=F&&F.dry;if(b&&b.ready<=dayNow()){P.inv.busur=(P.inv.busur||0)+b.n;F.dry=null;SFX.play('itemGet');$('menuDot').hidden=false;notify(`جمعت ${AR(b.n)} بسور مبسّلة<small>سعر الواحدة ${baisa(ITEMS.busur.price)} في الأسواق</small>`,3.2);saveGame();}}};
{const prevT=areaTarget;areaTarget=function(){
  if(scene.id==='mazraa'&&farm()&&farm().owned){
    if(Math.hypot(hero.x-MIRJAL.x,hero.y-MIRJAL.y)<40)return {kind:'npc',npc:POT_OBJ,x:MIRJAL.x,y:MIRJAL.y-30};
    if(Math.abs(hero.x-MASTAH.x)<MASTAH.w/2+12&&Math.abs(hero.y-MASTAH.y)<MASTAH.h/2+16)return {kind:'npc',npc:MAT_OBJ,x:MASTAH.x,y:MASTAH.y-14};}
  return prevT();};}

/* ---------- harvesting a mabsli palm green, for boiling; and the fronds every harvest leaves ---------- */
{const prevL=palmLines;palmLines=function(i){const p=palmAt(i);
  if(p&&p.v==='mabsli'&&palmStage(p)==='green')return ['عذوق نخلة المبسلي بسر أخضر أصفر.','هذا وقت التبسيل! تجدّه الآن وتطبخه في المرجل، أو تتركه يصير رطبًا.','(«تفاعل» مرة ثانية: تجدّه بسرًا)'];
  return prevL(i);};
  const prevA=palmAct;palmAct=function(i){const p=palmAt(i),st=p&&palmStage(p);
  if(p&&p.v==='mabsli'&&st==='green'){const n=clamp(Math.round(3+p.q*1.6+(p.late?0:1)),2,9),d=dayNow();P.inv.basr=(P.inv.basr||0)+n;P.inv.khoos=(P.inv.khoos||0)+2;
    p.pol=null;p.bloom=d+2;p.wet=0;p.q=0;p.late=false;SFX.play('itemGet');notify(`جددت ${AR(n)} بسر مبسلي وخوصتين<small>اطبخه في المرجل بجانب البستان</small>`,3.2);saveGame();return;}
  const ripe=st==='ripe';prevA(i);if(ripe){P.inv.khoos=(P.inv.khoos||0)+2;}};}

/* ---------- packing dates into palm-leaf sacks: on the farmhand's board ---------- */
SHOP.farm.tabs.splice(2,0,['dates','التمور']);
SHOP_TABS.dates=function(){
  const kh=P.inv.khoos||0,F=farm();
  const rows=Object.entries(DATES).map(([k,D])=>{const n=P.inv['t_'+k]||0,j=P.inv['j_'+k]||0,ok=n>=JIRAB_N&&kh>=1;
    return `<div class="row"><span class="grow"><span class="val">تمر ${D.name}</span><span class="chips"><span class="chip">عندك ${AR(n)}</span>${j?`<span class="chip up">${AR(j)} جراب</span>`:''}<span class="chip">الجراب يُباع بـ${baisa(ITEMS['j_'+k].price)}</span></span></span><button type="button" class="btn" data-jirab="${k}"${ok?'':' disabled'}>اكنز جرابًا</button></div>`;}).join('');
  return `<p class="muted">الكنز: تحط ست حفنات تمر في جراب من الخوص وتدوسها حتى تتراصّ، فيحفظ التمر سنة كاملة ويرتفع سعره. كل جداد يعطيك خوصتين من السعف.</p>
    <div class="list"><div class="row"><span class="grow"><span class="val">خوص</span><span class="lbl">عندك ${AR(kh)}</span></span><button type="button" class="btn ghost" data-buykhoos="1"${P.money>=ITEMS.khoos.price*5?'':' disabled'}>٥ بـ${baisa(ITEMS.khoos.price*5)}</button></div>${rows}</div>
    <h4>التبسيل</h4><p class="muted">بسر عندك ${AR(P.inv.basr||0)} · بسور ${AR(P.inv.busur||0)}${F&&F.dry?` · على المسطاح ${AR(F.dry.n)}${F.dry.ready<=dayNow()?'، نشف وجاهز':''}`:''}. جدّ نخلة المبسلي وهي خلال أخضر، واطبخ البسر في المرجل، ثم انشره على المسطاح يومين.</p>`;
};
SHOP_CLICKS.push(d=>{
  if(d.buykhoos){const c=ITEMS.khoos.price*5;if(P.money<c){SFX.play('error');return true;}P.money-=c;P.inv.khoos=(P.inv.khoos||0)+5;SFX.play('coin');shopMsg='اشتريت خمس خوصات من مسلّم.';renderShop();saveGame();return true;}
  if(!d.jirab)return false;const k=d.jirab;
  if((P.inv['t_'+k]||0)<JIRAB_N||(P.inv.khoos||0)<1){SFX.play('error');return true;}
  P.inv['t_'+k]-=JIRAB_N;P.inv.khoos--;P.inv['j_'+k]=(P.inv['j_'+k]||0)+1;const F=farm();if(F){F.jirab=(F.jirab||0)+1;}achUnlock('jirab');
  SFX.play('itemGet');shopMsg=`كنزت جراب تمر ${DATES[k].name}. يُباع بـ${baisa(ITEMS['j_'+k].price)}.`;renderShop();saveGame();return true;
});

/* =========================================================
   THE BOILING (tabsil): keep the pot at a rolling boil long enough, without scorching the dates
   ========================================================= */
let BOIL=null;
const BOIL_NEED=12,BOIL_MAX=32,BOIL_BAND=[.55,.82],BOIL_BURN=.92;
function startBoil(){
  if(state!=='play')return;const n=Math.min(12,P.inv.basr||0);if(!n)return;
  P.inv.basr-=n;
  BOIL={n,t0:time,phase:'count',fire:.25,heat:.12,cooked:0,burn:0,cx:MIRJAL.x-40,cy:MIRJAL.y-10,msgT:-9};
  state='boil';resetInput();actBtn.classList.add('ready');gameEl.classList.add('racing');SFX.play('tap');
}
function boilTick(dt){
  const B2=BOIL;if(!B2)return;
  if(B2.phase==='count'){if(time-B2.t0>1.6){B2.phase='cook';B2.t0=time;SFX.play('go');}return;}
  if(B2.phase==='done')return;
  // the fire grows while you feed it fronds and dies down by itself; the water follows slowly
  B2.fire=clamp(B2.fire+(fishHold?.5:-.16)*dt,0,1.1);B2.heat+=(B2.fire-B2.heat)*Math.min(1,dt*.75);
  if(B2.heat>=BOIL_BAND[0]&&B2.heat<=BOIL_BAND[1])B2.cooked+=dt;
  if(B2.heat>.45&&Math.random()<dt*(B2.heat-.4)*14)SFX.play('bubble',{pan:(Math.random()-.5)*.5});
  if(B2.heat>BOIL_BURN){B2.burn+=dt;if(time-B2.msgT>1.4){B2.msgT=time;SFX.play('error');}}
  if(B2.cooked>=BOIL_NEED||time-B2.t0>BOIL_MAX)boilFinish();
}
function boilPress(){const B2=BOIL;if(B2&&B2.phase==='done'&&time-B2.doneT>.6)endBoil();}
function boilFinish(){
  const B2=BOIL,F=farm();B2.phase='done';B2.doneT=time;
  const q=clamp(B2.cooked/BOIL_NEED-B2.burn/5,0,1);B2.good=Math.round(B2.n*q);B2.lost=B2.n-B2.good;
  if(B2.good>0)F.dry={n:B2.good,ready:dayNow()+DRY_DAYS};
  if(B2.lost===0&&B2.burn<.01){F.perfectBoil=1;achUnlock('tabsil');}
  SFX.play(B2.lost?'confirm':'fanfare');saveGame();
}
function endBoil(){BOIL=null;gameEl.classList.remove('racing');state='play';talkCooldown=.5;}
function drawBoilHud(g,proj){
  const B2=BOIL,W=view.w,H=view.h,font=(w,s)=>`${w} ${s}px system-ui,-apple-system,"SF Arabic",sans-serif`;
  g.textAlign='center';g.textBaseline='middle';
  // thermometer beside the pot
  const [px,py]=proj(MIRJAL.x,MIRJAL.y,40),tx=Math.min(W-insets.r-40,px+90),ty=py-70,th=140;
  g.fillStyle='rgba(30,18,8,.72)';rr(g,tx-12,ty-10,24,th+20,10);g.fill();
  g.fillStyle='rgba(126,194,106,.4)';g.fillRect(tx-7,ty+th*(1-BOIL_BAND[1]/1.1),14,th*(BOIL_BAND[1]-BOIL_BAND[0])/1.1);
  g.fillStyle='rgba(192,69,58,.45)';g.fillRect(tx-7,ty,14,th*(1-BOIL_BURN/1.1));
  const hy=ty+th*(1-Math.min(1.1,B2.heat)/1.1);g.fillStyle=B2.heat>BOIL_BURN?'#ff5a3a':B2.heat>=BOIL_BAND[0]?'#7ec26a':'#4a9ab8';rr(g,tx-5,hy,10,ty+th-hy,5);g.fill();
  g.font=font(700,12);g.fillStyle='#fdf3dc';g.fillText('يغلي',tx-34,ty+th*(1-(BOIL_BAND[0]+BOIL_BAND[1])/2/1.1));g.fillText('يحترق',tx-34,ty+8);
  const bw=Math.min(340,W-40),x0=(W-bw)/2,y0=insets.t+10;
  g.fillStyle='rgba(30,18,8,.7)';rr(g,x0,y0,bw,40,12);g.fill();
  g.font=font(800,14);g.fillStyle='#ffd36b';g.textAlign='right';g.fillText(`التبسيل · ${AR(B2.n)} بسر`,x0+bw-14,y0+20);
  const wx=x0+16,ww=bw*.42;g.fillStyle='rgba(255,255,255,.15)';rr(g,wx,y0+14,ww,12,6);g.fill();g.fillStyle='#e9c86a';rr(g,wx+2,y0+16,Math.max(2,(ww-4)*Math.min(1,B2.cooked/BOIL_NEED)),8,4);g.fill();
  g.textAlign='center';
  if(B2.phase==='cook'&&B2.heat>BOIL_BURN){g.font=font(800,19);g.lineWidth=4;g.strokeStyle='rgba(30,15,5,.85)';g.strokeText('النار قوية! البسر يحترق',W/2,H*.26);g.fillStyle='#ffb0a0';g.fillText('النار قوية! البسر يحترق',W/2,H*.26);}
  if(B2.phase==='cook'&&time-B2.t0<7){g.font=font(700,13);const m='«تفاعل» مطوّلًا: زِد السعف · اتركه: تهدأ النار · خلّ الماء في الأخضر';const tw=g.measureText(m).width+24;g.fillStyle='rgba(30,18,8,.7)';rr(g,W/2-tw/2,H-insets.b-36,tw,26,10);g.fill();g.fillStyle='#fdf3dc';g.fillText(m,W/2,H-insets.b-23);}
  if(B2.phase==='done'&&time-B2.doneT>.4){const pw=Math.min(340,W-40),ph=140,qx=(W-pw)/2,qy=(H-ph)/2;
    g.fillStyle='rgba(30,18,8,.92)';rr(g,qx,qy,pw,ph,16);g.fill();g.strokeStyle='#d9a85c';g.lineWidth=2;g.stroke();
    g.fillStyle='#ffd36b';g.font=font(900,20);g.fillText(B2.lost?'انتهى التبسيل':'تبسيل تام!',W/2,qy+30);
    g.fillStyle='#fdf3dc';g.font=font(600,13);g.fillText(B2.good?`${AR(B2.good)} بسر طاب، انشره على المسطاح`:'ما طاب شي من البسر',W/2,qy+62);
    if(B2.lost)g.fillText(B2.burn>1?`احترق أو خرب ${AR(B2.lost)}`:`ما استوى ${AR(B2.lost)}`,W/2,qy+86);
    g.font=font(700,12);g.fillStyle='#e9c98a';g.fillText('اضغط «تفاعل» للعودة',W/2,qy+114);}
}
