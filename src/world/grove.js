// بستان النخيل في مزرعة الوادي: ثماني جوابي حول ساقية من الفلج. النخلة يطلع طلعها فتنبّتها بيدك، ثم يصير البسر خلالًا ثم رطبًا وتمرًا فتجدّه.
// والماء بالدور: كل يومين يجيء دور مزرعتك من الفلج، فتفتح الصدر وتسقي الجوابي واحدة بعد واحدة
'use strict';

/* =========================================================
   THE GROVE: eight basins in two rows on either side of the channel
   ========================================================= */
const GROVE_SLOTS=[[372,168],[292,168],[212,168],[132,168],[372,292],[292,292],[212,292],[132,292]];
const GROVE_CH={y:230,x0:96,x1:452},SLUICE={x:470,y:230};
AREAS.mazraa.area.keep.push([270,230,215],[470,230,40]);
const DATES={
  khalas:{name:'خلاص',col:'#c98a2a',ripe:'#d99a2b',desc:'أفخر تمور عُمان، ذهبي طري كالعسل.',hp:85,price:48},
  fard:{name:'فرض',col:'#5a2a18',ripe:'#6b3420',desc:'تمر داكن يابس يتحمّل السفر، يحبه البحّارة.',hp:60,price:30},
  khunaizi:{name:'خنيزي',col:'#8a2a1c',ripe:'#a8322a',desc:'تمر أحمر حلو، يُؤكل رطبًا في أول القيظ.',hp:70,price:38},
  mabsli:{name:'مبسلي',col:'#a8793a',ripe:'#c9a046',desc:'بسر يُطبخ ويُجفّف في الشمس، من أشهر تمور الباطنة.',hp:65,price:34},
};
for(const [k,D] of Object.entries(DATES))ITEMS['t_'+k]={name:'تمر '+D.name,use:'hp',amount:D.hp,icon:'dates',col:D.col,price:D.price,desc:D.desc};
ITEMS.ratb={name:'رطب',use:'hp',amount:55,icon:'dates',col:'#d99a2b',price:22,desc:'رطب طازج من نخيل مزرعتك. يعيد ٥٥ من الصحة.'};
const OFFSHOOT_PRICE=160;
ACH.push({id:'jidad',name:'أول جداد',desc:'اجدد أول عذق من نخيل مزرعتك.',test:()=>!!(P.farm&&P.farm.jidad)});
ACH.push({id:'saqi',name:'سقّاء الدور',desc:'اسقِ كل جوابي البستان سقيًا تامًّا في دور واحد.',test:()=>!!(P.farm&&P.farm.perfectTurn)});

// the four old palms the farm came with
function groveInit(){const F=farm();if(!F||F.palms)return;const d=dayNow();
  F.palms=[{slot:0,v:'khalas'},{slot:1,v:'khunaizi'},{slot:4,v:'fard'},{slot:5,v:'khalas'}].map((p,i)=>Object.assign(p,{young:0,bloom:d+[0,1,1,2][i],pol:null,late:false,wet:0,q:0,last:d}));F.lastTurn=-1;}
// rest → bloom (needs pollinating) → set → green (khalal) → ripe; a thirsty palm stops ripening
function palmStage(p,d=dayNow()){
  if(p.young>0)return 'young';
  if(p.pol==null)return d>=p.bloom?'bloom':'rest';
  if(d-p.last>=5)return 'thirsty';
  if(d>=p.pol+4&&p.wet>=1)return 'ripe';
  return d>=p.pol+2?'green':'set';
}
const STAGE_NAME={young:'فسيلة صغيرة',rest:'تستريح بعد الجداد',bloom:'انفتح طلعها',set:'عقدت ثمرها',green:'خلال أخضر',ripe:'رطبها جاهز',thirsty:'عطشانة'};
const turnToday=(d=dayNow())=>d%2===0;
const turnOpen=()=>{const h=hourNow();return turnToday()&&h>=5&&h<17&&!dryVillage();};
function turnLine(){const F=farm();if(dryVillage())return 'الفلج جاف. ما في دور حتى يرجع الماء.';if(F&&F.lastTurn===dayNow())return 'سقيت النخل في دور اليوم.';
  if(turnOpen())return 'دورك في الفلج الآن، حتى الخامسة عصرًا.';if(turnToday()&&hourNow()<5)return 'دورك اليوم من الفجر.';return 'دورك القادم بعد يوم، من الفجر حتى العصر.';}

/* ---------- palms and the sluice as things you can walk up to ---------- */
const palmPortrait=(px,s)=>{px.fillStyle='#7a5636';px.fillRect(s*.47,s*.38,s*.07,s*.6);px.strokeStyle='#3f7a3a';px.lineWidth=4;for(let i=0;i<7;i++){const a=-Math.PI+i/6*Math.PI;px.beginPath();px.moveTo(s*.5,s*.38);px.quadraticCurveTo(s*.5+Math.cos(a)*s*.25,s*.2,s*.5+Math.cos(a)*s*.42,s*.38+Math.abs(Math.sin(a))*-s*.05+s*.12);px.stroke();}px.fillStyle='#d99a2b';px.beginPath();px.arc(s*.44,s*.46,s*.06,0,TAU);px.arc(s*.58,s*.47,s*.06,0,TAU);px.fill();};
const sluicePortrait=(px,s)=>{px.fillStyle='#8f8476';px.fillRect(s*.2,s*.4,s*.6,s*.45);px.fillStyle='#6b4a2b';px.fillRect(s*.36,s*.25,s*.28,s*.5);px.fillStyle='#4a9ab8';px.fillRect(s*.1,s*.8,s*.8,s*.12);};
const SLUICE_OBJ={id:'sluice',name:'صدر الساقية',noMeet:true,portrait:sluicePortrait,x:SLUICE.x,y:SLUICE.y,talked:0,
  linesFn:()=>{const F=farm();if(!F||!F.palms)return ['ساقية من الفلج، يجيها الماء بالدور.'];
    if(turnOpen()&&F.lastTurn!==dayNow())return ['جاء دور مزرعتك من ماء الفلج!','افتح الصدر، والماء يمشي في الساقية إلى الجوابي واحدة بعد واحدة.','اضغط «تفاعل» لتسدّ الجابية إذا امتلأت وتفتح اللي بعدها. لا تغرقها ولا تخلّيها عطشانة.'];
    return [turnLine(),'الماء في الفلج بالدور: كل مزرعة لها وقتها، والقسمة يعرفها العريف.'];},
  onSaid:()=>{const F=farm();if(F&&F.palms&&turnOpen()&&F.lastTurn!==dayNow())setTimeout(startIrrigation,140);}};
const PALM_OBJ=GROVE_SLOTS.map(([x,y],i)=>({id:'palm'+i,name:'نخلة',noMeet:true,portrait:palmPortrait,x,y:y+14,talked:0,slot:i,
  linesFn:()=>palmLines(i),onSaid:()=>palmAct(i)}));
const palmAt=i=>{const F=farm();return F&&F.palms?F.palms.find(p=>p.slot===i):null;};
function palmLines(i){
  const p=palmAt(i);
  if(!p)return ['جابية فاضية. تقدر تغرس فيها فسيلة نخل، تشتريها من الراعي مسلّم.'];
  const D=DATES[p.v],st=palmStage(p),O=PALM_OBJ[i];O.name=`نخلة ${D.name}`;
  if(st==='young')return [`فسيلة ${D.name} صغيرة.`,`اسقها في دورين آخرين وتصير نخلة تحمل (${AR(p.young)} ${p.young===1?'سقية':'سقيات'} باقية).`];
  if(st==='rest')return [`نخلة ${D.name}، تستريح بعد الجداد.`,`يطلع طلعها بعد ${AR(p.bloom-dayNow())} ${p.bloom-dayNow()===1?'يوم':'أيام'}.`];
  if(st==='bloom')return [`انفتح طلع نخلة ${D.name}!`,'تصعد النخلة وتنبّتها بشماريخ من النخلة الفحل، عشان تعقد ثمرها.'];
  if(st==='thirsty')return [`نخلة ${D.name} عطشانة، وثمرها وقف عن النضج.`,'اسقها في دور الفلج الجاي.'];
  if(st==='set')return [`نخلة ${D.name} عقدت ثمرها، والبسر صغير أخضر.`,'اسقها في الدور، ويصير خلالًا بعد يومين.'];
  if(st==='green')return [`عذوق نخلة ${D.name} خلال أخضر.`,p.wet?'يطيب رطبها بعد يوم أو يومين.':'تحتاج سقية في الدور حتى يطيب.'];
  return [`رطب نخلة ${D.name} طاب، والعذوق مدلّية!`,'تصعد بالحبل وتجدّ العذوق.'];
}
function palmAct(i){
  const p=palmAt(i);if(!p)return;const st=palmStage(p),d=dayNow(),D=DATES[p.v];
  if(st==='bloom'){p.pol=d;p.late=d>p.bloom+1;p.wet=0;SFX.play('swing');notify(`نبّتّ نخلة ${D.name}<small>${p.late?'تأخر التنبيت قليلًا، فالثمر أقل':'اسقها في الدور ويطيب رطبها بعد أربعة أيام'}</small>`,3);saveGame();}
  else if(st==='ripe'){const n=clamp(Math.round(1+p.q*1.4+(p.late?0:1)),1,7),r=1+(p.q>1.5?1:0);
    P.inv['t_'+p.v]=(P.inv['t_'+p.v]||0)+n;P.inv.ratb=(P.inv.ratb||0)+r;p.pol=null;p.bloom=d+2;p.wet=0;p.q=0;p.late=false;
    const F=farm();F.jidad=(F.jidad||0)+1;achUnlock('jidad');SFX.play('itemGet');$('menuDot').hidden=false;
    notify(`جددت نخلة ${D.name}: ${AR(n)} تمر ${D.name} و${AR(r)} رطب<small>تبيع التمر في الأسواق، أو تأكله في الطريق</small>`,3.6);saveGame();}
}
{const prevT=areaTarget;areaTarget=function(){
  if(scene.id==='mazraa'&&farm()&&farm().palms){
    if(Math.hypot(hero.x-SLUICE.x,hero.y-SLUICE.y)<44)return {kind:'npc',npc:SLUICE_OBJ,x:SLUICE.x,y:SLUICE.y-8};
    let best=null,bd=40;for(const O of PALM_OBJ){const d=Math.hypot(hero.x-O.x,hero.y-O.y);if(d<bd){bd=d;best=O;}}
    if(best)return {kind:'npc',npc:best,x:best.x,y:best.y-30};}
  return prevT();};}
{const prevC=marketColliders;marketColliders=list=>{prevC(list);const F=farm();
  if(scene.id==='mazraa'&&F&&F.palms){for(const p of F.palms){const [x,y]=GROVE_SLOTS[p.slot];list.push({t:'c',x,y:y-2,r:p.young?6:9,tag:'palm'});}list.push({t:'r',x:SLUICE.x-12,y:SLUICE.y-10,w:24,h:14,tag:'sluice'});}};}
{const prevF=farmTick;farmTick=function(){prevF();groveInit();};}

/* ---------- the farmhand sells offshoots and keeps a board of the grove ---------- */
SHOP.farm.tabs.splice(1,0,['grove','النخيل']);
SHOP_TABS.grove=function(){
  const F=farm();groveInit();const d=dayNow();
  const rows=GROVE_SLOTS.map((s,i)=>{const p=palmAt(i);if(!p)return '';const st=palmStage(p,d),D=DATES[p.v];
    return `<div class="row"><span class="grow"><span class="val">نخلة ${D.name} <span class="chip${st==='ripe'||st==='bloom'?' up':st==='thirsty'?' down':''}">${STAGE_NAME[st]}</span></span><span class="lbl">آخر سقية ${d-p.last<=0?'اليوم':d-p.last===1?'أمس':`قبل ${AR(d-p.last)} أيام`}</span></span></div>`;}).join('');
  const free=GROVE_SLOTS.map((s,i)=>i).filter(i=>!palmAt(i)),ok=free.length&&P.money>=OFFSHOOT_PRICE;
  return `<p class="muted">${turnLine()} السقي من صدر الساقية غرب البيت.</p><p class="muted">إذا انفتح طلع النخلة نبّتها بيدك، واسقها في الدور، وبعد أربعة أيام يطيب الرطب فتجدّه. وجرّب تمشي جنب النخلة وتضغط «تفاعل».</p>
    <div class="list">${rows}</div>
    <h4>فسائل النخل</h4><p class="muted">${free.length?`في البستان ${AR(free.length)} جوابي فاضية. الفسيلة تحتاج سقيتين قبل أن تحمل.`:'البستان مكتمل: ثماني نخلات.'}</p>
    <div class="list">${Object.entries(DATES).map(([k,D])=>`<div class="row"><span class="grow"><span class="val">فسيلة ${D.name}</span><span class="lbl">${D.desc}</span></span><button type="button" class="btn" data-offshoot="${k}"${ok?'':' disabled'}>${baisa(OFFSHOOT_PRICE)}</button></div>`).join('')}</div>`;
};
SHOP_CLICKS.push(d=>{
  if(!d.offshoot)return false;const F=farm();groveInit();const free=GROVE_SLOTS.map((s,i)=>i).filter(i=>!palmAt(i));
  if(!F||!free.length||P.money<OFFSHOOT_PRICE){SFX.play('error');return true;}
  P.money-=OFFSHOOT_PRICE;F.palms.push({slot:free[0],v:d.offshoot,young:2,bloom:dayNow()+3,pol:null,late:false,wet:0,q:0,last:dayNow()});
  SFX.play('coin');shopMsg=`غرس مسلّم فسيلة ${DATES[d.offshoot].name} في البستان. اسقها في الدور.`;renderShop();saveGame();return true;
});

/* =========================================================
   THE WATER TURN: water runs down the channel; close each basin when it is full and open the next
   ========================================================= */
let IRR=null;
const IRR_RATE=.42,IRR_GOOD=[.8,1.25];
function startIrrigation(){
  const F=farm();if(state!=='play'||!F||!F.palms)return;
  const order=F.palms.slice().sort((a,b)=>GROVE_SLOTS[b.slot][0]-GROVE_SLOTS[a.slot][0]||GROVE_SLOTS[a.slot][1]-GROVE_SLOTS[b.slot][1]);
  IRR={order,fill:order.map(()=>0),cur:0,water:order.length*1.1,t0:time,phase:'count',fb:null,fbT:-9,lastP:-9,cx:290,cy:240};
  state='irrigate';resetInput();actBtn.classList.add('ready');gameEl.classList.add('racing');SFX.play('water');
}
function irrTick(dt){
  const I=IRR;if(!I)return;
  if(I.phase==='count'){if(time-I.t0>1.6){I.phase='flow';I.t0=time;SFX.play('go');}return;}
  if(I.phase==='done')return;
  if(time-(I.gT||0)>.45){I.gT=time;SFX.play('gurgle',{pan:-.3+Math.random()*.6});}
  const q=Math.min(I.water,IRR_RATE*dt);I.water-=q;if(I.cur<I.fill.length)I.fill[I.cur]+=q;
  if(I.water<=1e-4||I.cur>=I.fill.length)irrFinish();
}
function irrPress(){
  const I=IRR;if(!I)return;
  if(I.phase==='done'){if(time-I.doneT>.6)endIrrigation();return;}
  if(I.phase!=='flow'||time-I.lastP<.25)return;I.lastP=time;
  const f=I.fill[I.cur];I.fb=f<IRR_GOOD[0]?'قليل':f>IRR_GOOD[1]?'غرقت':'تمام!';I.fbT=time;SFX.play(f>=IRR_GOOD[0]&&f<=IRR_GOOD[1]?'perfect':'tap');
  I.cur++;if(I.cur>=I.fill.length)irrFinish();
}
const irrScore=f=>f>=IRR_GOOD[0]&&f<=IRR_GOOD[1]?1:f<IRR_GOOD[0]?Math.max(0,f/IRR_GOOD[0]*.7):Math.max(.4,1-(f-IRR_GOOD[1]));
function irrFinish(){
  const I=IRR,F=farm(),d=dayNow();I.phase='done';I.doneT=time;let good=0;
  I.order.forEach((p,i)=>{const s=irrScore(I.fill[i]);if(s>=1)good++;if(s>.15){p.last=d;p.wet++;p.q+=s;if(p.young>0&&s>=.7)p.young--;}});
  I.good=good;F.lastTurn=d;if(good===I.order.length){F.perfectTurn=1;achUnlock('saqi');}
  SFX.play(good===I.order.length?'fanfare':'confirm');saveGame();
}
function endIrrigation(){IRR=null;gameEl.classList.remove('racing');state='play';talkCooldown=.5;}
// bars over each basin (projected from the 3D view, or from the flat map)
function drawIrrHud(g,proj){
  const I=IRR,W=view.w,H=view.h,font=(w,s)=>`${w} ${s}px system-ui,-apple-system,"SF Arabic",sans-serif`;
  g.textAlign='center';g.textBaseline='middle';
  I.order.forEach((p,i)=>{const [x,y]=GROVE_SLOTS[p.slot],[sx,sy]=proj(x,y,70),f=I.fill[i],w=34,h=7;
    g.fillStyle='rgba(30,18,8,.7)';rr(g,sx-w/2-3,sy-h/2-3,w+6,h+6,5);g.fill();
    g.fillStyle='rgba(126,194,106,.35)';g.fillRect(sx-w/2+w*IRR_GOOD[0]/1.6,sy-h/2,w*(IRR_GOOD[1]-IRR_GOOD[0])/1.6,h);
    g.fillStyle=f>IRR_GOOD[1]?'#c0453a':f>=IRR_GOOD[0]?'#7ec26a':'#4a9ab8';g.fillRect(sx-w/2,sy-h/2,w*Math.min(1,f/1.6),h);
    if(i===I.cur&&I.phase==='flow'){g.strokeStyle='#ffd36b';g.lineWidth=2;rr(g,sx-w/2-5,sy-h/2-5,w+10,h+10,6);g.stroke();}});
  const bw=Math.min(340,W-40),x0=(W-bw)/2,y0=insets.t+10;
  g.fillStyle='rgba(30,18,8,.7)';rr(g,x0,y0,bw,40,12);g.fill();
  g.font=font(800,14);g.fillStyle='#ffd36b';g.textAlign='right';g.fillText('دور الماء',x0+bw-14,y0+20);
  g.textAlign='left';g.fillStyle='#fdf3dc';g.font=font(700,12);g.fillText('الماء الباقي',x0+14,y0+20);
  const wx=x0+90,ww=bw-200,full=I.order.length*1.1;g.fillStyle='rgba(255,255,255,.15)';rr(g,wx,y0+14,ww,12,6);g.fill();g.fillStyle='#4a9ab8';rr(g,wx+2,y0+16,Math.max(2,(ww-4)*I.water/full),8,4);g.fill();
  g.textAlign='center';
  if(I.fb&&time-I.fbT<.7){g.font=font(800,19);g.lineWidth=4;g.strokeStyle='rgba(30,15,5,.85)';g.strokeText(I.fb,W/2,H*.26);g.fillStyle=I.fb==='تمام!'?'#ffd36b':'#fff6d6';g.fillText(I.fb,W/2,H*.26);}
  if(I.phase!=='done'&&time-I.t0<7){g.font=font(700,13);const m='«تفاعل»: سدّ الجابية إذا امتلأت للخط الأخضر، وافتح اللي بعدها';const tw=g.measureText(m).width+24;g.fillStyle='rgba(30,18,8,.7)';rr(g,W/2-tw/2,H-insets.b-36,tw,26,10);g.fill();g.fillStyle='#fdf3dc';g.fillText(m,W/2,H-insets.b-23);}
  if(I.phase==='done'&&time-I.doneT>.4){const pw=Math.min(340,W-40),ph=128,px=(W-pw)/2,py=(H-ph)/2;
    g.fillStyle='rgba(30,18,8,.92)';rr(g,px,py,pw,ph,16);g.fill();g.strokeStyle='#d9a85c';g.lineWidth=2;g.stroke();
    const all=I.good===I.order.length;g.fillStyle='#ffd36b';g.font=font(900,20);g.fillText(all?'سقية تامّة!':'انتهى الدور',W/2,py+30);
    g.fillStyle='#fdf3dc';g.font=font(600,13);g.fillText(`سقيت ${AR(I.good)} من ${AR(I.order.length)} جوابي سقيًا تامًّا`,W/2,py+62);
    g.font=font(700,12);g.fillStyle='#e9c98a';g.fillText('اضغط «تفاعل» للعودة',W/2,py+100);}
}
