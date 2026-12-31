// مزرعة الوادي: تشتريها من الدلّال سيف في عين الوادي، وفيها بيتك وحظائر للهجن والثيران والأبقار.
// تُطعم الحلال وتدرّبه وتحلب البقر وتزاوج، وتشارك بناقتك في سباق الهجن وبثورك في حلبة المناطحة
'use strict';

/* =========================================================
   THE FARM AREA
   ========================================================= */
const FARM_PRICE=1500,FARM_MAX=4,FEED_ITEM='alaf';
const PENS={camel:{x0:110,x1:350,y0:500,y1:690,gate:'n',name:'حظيرة الهجن'},bull:{x0:760,x1:1000,y0:500,y1:690,gate:'n',name:'حظيرة الثيران'},cow:{x0:760,x1:1000,y0:150,y1:320,gate:'s',name:'حظيرة البقر'}};
defineArea({id:'mazraa',name:'مزرعة الوادي',kind:'town',biome:'lush',W:1100,H:760,seed:88,
  plaza:{x:560,y:430,rx:90,ry:60},
  paths:[{pts:[[560,370],[560,262]],w:40},{pts:[[470,430],[230,430],[230,500]],w:36},{pts:[[650,430],[880,430],[880,500]],w:36},{pts:[[880,430],[880,320]],w:30},{pts:[[560,490],[560,760]],w:44}],
  houses:[{x:460,base:262,w:200,wallH:96,roofH:58,door:.5,trim:'#2f6b4f',roof:['#c75e3a','#9c3f26']}],
  lamps:[[490,380],[630,380],[490,480],[630,480]],
  features:[{kind:'post',x:660,y:690,col:10},{kind:'farmyard',x:0,y:0}],
  keep:[[230,595,150],[880,595,150],[880,235,140],[560,560,60],[180,250,90]],density:12,rockShare:.12,
  exits:[{edge:'s',x:560,y:760,r:50,to:'village',at:{x:1040,y:470},dir:'left'}],
  inn:{x:560,y:330},innName:'بيتك في المزرعة',arrive:{x:560,y:640,dir:'up'}});
// fences round the pens, with a gate facing the yard
for(const k in PENS){const p=PENS[k],C=AREAS.mazraa.colliders,gx=(p.x0+p.x1)/2,gw=30;
  const wall=(x,y,w,h)=>C.push({t:'r',x,y,w,h,tag:'fence'});
  wall(p.x0,p.y0-4,p.x1-p.x0,8);wall(p.x0,p.y1-4,p.x1-p.x0,8);wall(p.x0-4,p.y0,8,p.y1-p.y0);wall(p.x1-4,p.y0,8,p.y1-p.y0);
  // open the gate: replace the gate side with two pieces
  const gy=p.gate==='n'?p.y0:p.y1;C.splice(C.findIndex(c=>c.tag==='fence'&&c.y===gy-4&&c.w===p.x1-p.x0),1);
  wall(p.x0,gy-4,gx-gw-p.x0,8);wall(gx+gw,gy-4,p.x1-gx-gw,8);}
PLACES.push({id:'mazraa',name:'مزرعة الوادي',ch:0,x:40,y:74,farm:true});

/* ---------- the land broker in the village, and the farmhand on the farm ---------- */
const BROKER=areaNpc('saif','الدلّال سيف','village',968,404,LK('m',{robe:'#e6dcc6',robeSh:'#c9bc9e',hw:['#2f5f8f','#e9c86a','#f3ead8'],beard:'#3a2a1c',skin:'#b07a50'}),{dir:'down',shop:'farmdeal',
  lines:['السلام عليكم! أنا سيف، دلّال الأراضي في عين الوادي.','عندي مزرعة جنوب الوادي: بيت وثلاث حظائر وماء من الفلج. تصلح للهجن والثيران والبقر.'],
  repeat:['المزرعة تنتظر صاحبها. تبي تشوفها؟']});
const MUSALLAM=areaNpc('musallam','الراعي مسلّم','mazraa',600,540,LK('m',{robe:'#cdb08a',robeSh:'#a98c66',head:'kumma',hw:['#f7f3ea','#2f6b4f'],beard:'#2a1e16',skin:'#9a6a42'}),{dir:'down',shop:'farm',
  lines:['هلا بصاحب المزرعة! أنا مسلّم، أرعى الحلال وأعلفه.','اشترِ الحلال من عندي، وأطعمه ودرّبه كل يوم. الناقة القوية تفوز بالسباق، والثور القوي يغلب في الحلبة.'],
  repeat:['الحلال بخير. تبي تشوفه؟']});
SHOP.farmdeal={title:'الدلّال سيف',sub:'أراضٍ ومزارع في الوادي',tabs:[['farmdeal','المزرعة']],stock:[]};
SHOP.farm={title:'مزرعة الوادي',sub:'الراعي مسلّم',tabs:[['herd','الحلال'],['farmbuy','سوق الحلال'],['home','البيت']],stock:[]};
ITEMS.alaf={name:'علف',icon:'leaf',col:'#a8913a',price:12,desc:'برسيم وشعير. وجبة يوم لرأس واحد من الحلال.'};
ITEMS.milk={name:'حليب طازج',use:'hp',amount:45,icon:'flask',col:'#f3efe4',price:20,desc:'حليب بقر من مزرعتك. يعيد ٤٥ من الصحة.'};
ITEMS.ghee={name:'سمن بلدي',use:'hp',amount:110,icon:'honey',col:'#e9c86a',price:70,desc:'سمن مخضوض من حليب مزرعتك. يعيد ١١٠ من الصحة.'};
ITEMS.farmdeed={name:'صك مزرعة الوادي',key:true,icon:'key',col:'#c9a046',price:0,desc:'صك ملكية المزرعة جنوب عين الوادي. تصلها من خريطة القوافل.'};

/* =========================================================
   THE HERD
   ========================================================= */
const SPECIES={
  camel:{name:'ناقة',plural:'الهجن',price:400,stats:[['spd','السرعة'],['sta','التحمّل']],cols:['#c49a62','#d8b98a','#a8794a','#e6d2b0','#8c6a44'],names:['المها','الشاهين','الوضحاء','مزنة','الغيمة','صفوى','الهيلة','شامة']},
  bull:{name:'ثور',plural:'الثيران',price:500,stats:[['pow','القوة'],['sta','النَّفَس']],cols:['#2b2724','#7a3a22','#a86a3a','#4a3a30','#c9c2b8'],names:['الهدّار','الطوفان','الرعد','بارق','صخر','الشهم','العنيد','الريّان']},
  cow:{name:'بقرة',plural:'البقر',price:250,stats:[['milk','الحليب']],cols:['#8a5a3a','#f1ece2','#5a4636','#c9a676','#3a2e28'],names:['حليمة','الدهماء','سعفة','بركة','نوّارة','زينة','غلا','سمحة']},
};
const COLLARS=['#a8322a','#2f6b4f','#2f5f8f','#c9a046','#7a2f5a'];
const farm=()=>P.farm||null;
const today=()=>dayNow();
const rnd2=(a,b)=>a+Math.random()*(b-a);
function newAnimal(sp,base){
  const S=SPECIES[sp],F=farm(),used=new Set(F.herd.map(a=>a.name)),nm=S.names.find(n=>!used.has(n))||S.names[(Math.random()*S.names.length)|0];
  const a={id:'a'+Date.now().toString(36)+((Math.random()*999)|0),sp,name:nm,col:S.cols[(Math.random()*S.cols.length)|0],collar:COLLARS[(Math.random()*COLLARS.length)|0],fed:-1,trained:-1,milked:-1,s:{}};
  for(const [k] of S.stats)a.s[k]=Math.min(1.45,base?base[k]:rnd2(.82,1));
  return a;
}
const herdOf=sp=>(farm()?farm().herd:[]).filter(a=>a.sp===sp);
const pct=v=>AR(Math.round(v*100));
// used by the race and the ring
function farmCamel(){const F=farm();if(!F||!F.ride)return null;const a=F.herd.find(q=>q.id===F.ride);return a?{name:a.name,col:a.col,spd:a.s.spd,sta:a.s.sta}:null;}
function farmBull(){const F=farm();if(!F||!F.champ)return null;const a=F.herd.find(q=>q.id===F.champ);return a?{name:a.name,col:a.col,collar:a.collar,pow:a.s.pow,sta:a.s.sta}:null;}
function farmBullResult(won){const F=farm(),a=F&&F.herd.find(q=>q.id===F.champ);if(a&&won)a.s.pow=Math.min(1.45,a.s.pow+.01);}
function farmCamelResult(place){const F=farm(),a=F&&F.herd.find(q=>q.id===F.ride);if(a&&place===1)a.s.spd=Math.min(1.45,a.s.spd+.01);}
// calves born overnight
function farmTick(){
  if(isMon())return;   // the calf waits until he is himself again
  const F=farm();if(!F||!F.births||!F.births.length)return;
  const now=(P.clock??540);for(let i=F.births.length-1;i>=0;i--){const b=F.births[i];if(now<b.ready)continue;F.births.splice(i,1);
    if(herdOf(b.sp).length>=FARM_MAX){notify(`وُلد ${SPECIES[b.sp].name} في المزرعة<small>لكن الحظيرة ممتلئة، فباعه مسلّم بـ${baisa(SPECIES[b.sp].price)}</small>`,3.6);P.money+=SPECIES[b.sp].price;continue;}
    const a=newAnimal(b.sp,b.base);F.herd.push(a);notify(`وُلد في المزرعة ${b.sp==='cow'?'عجلة':b.sp==='bull'?'عجل':'حُوار'}: «${a.name}»<small>تجده في ${PENS[b.sp].name}</small>`,3.6);$('menuDot').hidden=false;}
}

/* ---------- the broker's board ---------- */
SHOP_TABS.farmdeal=function(){
  const F=farm();
  if(F&&F.owned)return `<p class="muted">المزرعة ملكك. تصلها من خريطة القوافل عند أي عمود قوافل، أو أوصلك إليها الآن.</p><div class="list"><div class="row"><span class="grow"><span class="val">مزرعة الوادي</span><span class="lbl">بيت وثلاث حظائر: الهجن، والثيران، والبقر.</span></span><button type="button" class="btn" data-farmgo="1">اذهب إلى المزرعة</button></div></div>`;
  if(!chapterDone)return '<p class="muted">«تعرّف على أهل القرية أول، وبعدها نتكلم في الأراضي.»</p>';
  return `<p class="muted">مزرعة جنوب عين الوادي: بيت ترتاح فيه، وحظيرة للهجن، وحظيرة للثيران، وحظيرة للبقر. كل حظيرة تتسع لأربعة رؤوس.</p>
  <div class="list"><div class="row"><span class="grow"><span class="val">صك مزرعة الوادي</span><span class="lbl">تشتري الحلال بعدها من الراعي مسلّم في المزرعة.</span><span class="chips"><span class="chip">${baisa(FARM_PRICE)}</span></span></span><button type="button" class="btn" data-farmbuy="1"${P.money>=FARM_PRICE?'':' disabled'}>اشترِ المزرعة</button></div></div>`;
};
/* ---------- the farmhand's boards ---------- */
SHOP_TABS.farmbuy=function(){
  const rows=Object.entries(SPECIES).map(([sp,S])=>{const n=herdOf(sp).length,full=n>=FARM_MAX,ok=!full&&P.money>=S.price;
    return `<div class="row"><span class="grow"><span class="val">${S.name}</span><span class="lbl">${sp==='camel'?'تشارك بها في سباق الهجن في وادي الفلج.':sp==='bull'?'تناطح به في حلبة مرسى اللؤلؤ.':'تحلبها كل يوم، وحليبها يعيد الصحة ويُباع.'}</span><span class="chips"><span class="chip">${baisa(S.price)}</span><span class="chip">${AR(n)} من ${AR(FARM_MAX)} في الحظيرة</span></span></span><button type="button" class="btn" data-farmanimal="${sp}"${ok?'':' disabled'}>${full?'الحظيرة ممتلئة':'اشترِ'}</button></div>`;}).join('');
  const own=P.inv[FEED_ITEM]||0;
  return `<div class="list">${rows}<div class="row"><span class="grow"><span class="val">علف ×٥</span><span class="lbl">وجبة يوم لكل رأس. الحلال الشبعان يستفيد من التدريب أكثر.</span><span class="chips"><span class="chip">تملك ${AR(own)}</span></span></span><button type="button" class="btn" data-farmfeed="5"${P.money>=ITEMS.alaf.price*5?'':' disabled'}>${baisa(ITEMS.alaf.price*5)}</button></div></div>`;
};
SHOP_TABS.herd=function(){
  const F=farm(),d=today(),feed=P.inv[FEED_ITEM]||0;
  if(!F.herd.length)return '<p class="muted">الحظائر فاضية. اشترِ ناقة أو ثورًا أو بقرة من «سوق الحلال».</p>';
  const card=a=>{const S=SPECIES[a.sp],fedT=a.fed===d,trT=a.trained===d,mkT=a.milked===d;
    const stats=S.stats.map(([k,n])=>`<span class="chip">${n} ${pct(a.s[k])}</span>`).join('');
    const role=a.sp==='camel'?(F.ride===a.id?'<span class="chip up">ناقة السباق</span>':`<button type="button" class="btn ghost" data-farmride="${a.id}">للسباق</button>`)
      :a.sp==='bull'?(F.champ===a.id?'<span class="chip up">ثور الحلبة</span>':`<button type="button" class="btn ghost" data-farmchamp="${a.id}">للحلبة</button>`):'';
    const acts=[`<button type="button" class="btn" data-farmeat="${a.id}"${fedT||!feed?' disabled':''}>${fedT?'شبعان':'أطعم'}</button>`,
      a.sp==='cow'?`<button type="button" class="btn" data-farmmilk="${a.id}"${mkT?' disabled':''}>${mkT?'حُلبت اليوم':'احلب'}</button>`:`<button type="button" class="btn" data-farmtrain="${a.id}"${trT?' disabled':''}>${trT?'تدرّب اليوم':'درّب'}</button>`,role].join('');
    return `<div class="row"><span class="grow"><span class="val">${a.name} <span class="chip">${S.name}</span></span><span class="chips">${stats}</span></span><span class="actions">${acts}</span></div>`;};
  const sec=sp=>{const L=herdOf(sp);return L.length?`<h4>${SPECIES[sp].plural}</h4><div class="list">${L.map(card).join('')}</div>`:'';};
  const camels=herdOf('camel').length>=2,pair=herdOf('bull').length&&herdOf('cow').length,full=sp=>herdOf(sp).length>=FARM_MAX,busy=(F.births||[]).length;
  const breed=`<h4>التزاوج</h4><p class="muted">المولود يولد في اليوم التالي، ويأتي أقوى قليلًا من أبويه. الرسوم ${baisa(150)}.</p><div class="actions">
    <button type="button" class="btn" data-farmbreed="camel"${camels&&!full('camel')&&!busy&&P.money>=150?'':' disabled'}>زاوج ناقتين</button>
    <button type="button" class="btn" data-farmbreed="cattle"${pair&&!(full('bull')&&full('cow'))&&!busy&&P.money>=150?'':' disabled'}>زاوج ثورًا وبقرة</button></div>${busy?'<p class="muted">في الحظيرة مولود ينتظر، يأتي غدًا.</p>':''}`;
  return `<p class="muted">علف عندك: ${AR(feed)}. كل رأس يأكل مرة ويتدرّب مرة في اليوم.</p>${sec('camel')}${sec('bull')}${sec('cow')}${breed}`;
};
SHOP_TABS.home=function(){
  return `<div class="list"><div class="row"><span class="grow"><span class="val">ارتح في بيتك</span><span class="lbl">تنامون في بيتكم بلا مقابل، وتعود إليكم قوتكم كاملة. وإن خسرتم معركة قريبة تستيقظون هنا.</span></span><button type="button" class="btn" data-farmrest="1">ارتح</button></div></div>`;
};
SHOP_CLICKS.push(d=>{
  const F=farm(),done=(msg,snd='coin')=>{SFX.play(snd);shopMsg=msg;renderShop();saveGame();return true;};
  if(d.farmbuy){if(P.money<FARM_PRICE||!chapterDone){SFX.play('error');return true;}P.money-=FARM_PRICE;P.farm={owned:true,herd:[],births:[],ride:null,champ:null};P.inv.farmdeed=1;P.flags.town_mazraa=1;P.inv[FEED_ITEM]=(P.inv[FEED_ITEM]||0)+5;return done('صارت مزرعة الوادي ملكك! وأهداك سيف خمس حزم علف.','fanfare');}
  if(d.farmgo){closeShop();setTimeout(()=>enterArea('mazraa'),120);return true;}
  if(!F)return false;
  if(d.farmanimal){const S=SPECIES[d.farmanimal];if(P.money<S.price||herdOf(d.farmanimal).length>=FARM_MAX){SFX.play('error');return true;}P.money-=S.price;const a=newAnimal(d.farmanimal);F.herd.push(a);
    if(a.sp==='camel'&&!F.ride)F.ride=a.id;if(a.sp==='bull'&&!F.champ)F.champ=a.id;return done(`اشتريت ${S.name}: «${a.name}». تجدها في ${PENS[a.sp].name}.`);}
  if(d.farmfeed){const n=+d.farmfeed,c=ITEMS.alaf.price*n;if(P.money<c){SFX.play('error');return true;}P.money-=c;P.inv[FEED_ITEM]=(P.inv[FEED_ITEM]||0)+n;return done(`اشتريت ${AR(n)} حزم علف.`);}
  const a=F.herd.find(q=>q.id===(d.farmeat||d.farmtrain||d.farmmilk||d.farmride||d.farmchamp));
  if(d.farmeat&&a){if(a.fed===today()||!(P.inv[FEED_ITEM]>0)){SFX.play('error');return true;}P.inv[FEED_ITEM]--;a.fed=today();const k=SPECIES[a.sp].stats[SPECIES[a.sp].stats.length-1][0];a.s[k]=Math.min(1.45,a.s[k]+.012);return done(`أكلت «${a.name}» وشبعت.`,'itemGet');}
  if(d.farmtrain&&a){if(a.trained===today()){SFX.play('error');return true;}a.trained=today();const k=SPECIES[a.sp].stats[0][0],g=a.fed===today()?.03:.012;a.s[k]=Math.min(1.45,a.s[k]+g);
    return done(`درّبت «${a.name}»: ${SPECIES[a.sp].stats[0][1]} صارت ${pct(a.s[k])}${a.fed===today()?'':'. أطعمها قبل التدريب لتستفيد أكثر'}.`,'swing');}
  if(d.farmmilk&&a){if(a.milked===today()){SFX.play('error');return true;}a.milked=today();const n=1+(a.s.milk>1.15?1:0),ghee=a.fed===today()&&Math.random()<.35+.3*(a.s.milk-1);P.inv.milk=(P.inv.milk||0)+n;if(ghee)P.inv.ghee=(P.inv.ghee||0)+1;
    a.s.milk=Math.min(1.45,a.s.milk+.006);return done(`حلبت «${a.name}»: ${AR(n)} حليب${ghee?' وسمن بلدي':''}.`,'water');}
  if(d.farmride&&a){F.ride=a.id;return done(`«${a.name}» صارت ناقتك في سباق الهجن.`,'confirm');}
  if(d.farmchamp&&a){F.champ=a.id;return done(`«${a.name}» صار ثورك في حلبة المناطحة.`,'confirm');}
  if(d.farmbreed){if(P.money<150||(F.births||[]).length){SFX.play('error');return true;}
    const best=(sp,k)=>herdOf(sp).slice().sort((x,y)=>y.s[k]-x.s[k]);
    let sp,base;
    if(d.farmbreed==='camel'){const [x,y]=best('camel','spd');if(!y){SFX.play('error');return true;}sp='camel';base={spd:Math.max(x.s.spd,y.s.spd)+rnd2(.01,.06),sta:(x.s.sta+y.s.sta)/2+rnd2(.01,.06)};}
    else{const b=best('bull','pow')[0],c=best('cow','milk')[0];if(!b||!c){SFX.play('error');return true;}sp=herdOf('bull').length>=FARM_MAX?'cow':herdOf('cow').length>=FARM_MAX?'bull':Math.random()<.5?'bull':'cow';
      base=sp==='bull'?{pow:b.s.pow+rnd2(.01,.06),sta:b.s.sta+rnd2(0,.04)}:{milk:c.s.milk+rnd2(.01,.06)};}
    P.money-=150;(F.births=F.births||[]).push({sp,base,ready:(P.clock??540)+1440});return done('تزاوجت الحلال. المولود يأتي غدًا إن شاء الله.','quest');}
  if(d.farmrest){P.hp=null;P.mp=null;P.ally={hp:null,mp:null};healPets();P.lastTown='mazraa';return done('نمتم في بيتكم، وعادت إليكم قوتكم.','heal');}
  return false;
});
