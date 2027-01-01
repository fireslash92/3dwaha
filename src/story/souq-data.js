// الفصل الثالث عشر، البيانات: وحوش سوق الأحلام وغرفة اللعب، والأحلام عملةً، وبضائع القوافل، ودكّان الأحلام
'use strict';

/* =========================================================
   WHO SWIMS IN THE MIST, AND WHAT WAS LEFT IN THE TOY BOX
   ========================================================= */
Object.assign(PG,{moth:{body:'#d8b8f0',belly:'#fff0ff',wing:'#ff9ad0',dark:'#5a3a8a',eye:'#3a2a6a',beak:'#ffe08a'},thief:{body:'#4a4a6a',dark:'#1e1e34',belly:'#c8c0e0',eye:'#8fffd0'},
  sleepw:{core:'255,190,230',glow:'255,140,210',eye:'#4a1a4a'},marble:{body:'#6ab0e0',light:'#e0f6ff',dark:'#2a4a8a',crystal:'#ff8ac0',eyeGlow:'255,160,210'},tin:{body:'#c8443c',light:'#ffd86a',dark:'#4a1a20',belly:'#f0dcc0',eye:'#8ff0ff',cloth:'#2f6f8a',metal:'#d8dce8'}});
{const keep=BEAST_ORDER.slice(),W=(id,o)=>{makeMonster(id,Object.assign({extra:{gold:0}},o));ENEMIES[id].sparks=o.sparks||1+Math.floor(o.lv/4);MON_WILD.push(id);};
  W('ghmoth',{name:'فراشة النعاس',art:'flyer',pal:PG.moth,opt:{scale:.9},lv:18,role:'swift',fly:true,hpK:1.4,weak:'fire',ai:'sleep',move:['غبار الوسن',.35,1],drop:['dream',.7]});
  W('ghlant',{name:'سمكة الفانوس',art:'lantfish',pal:{body:'#24406e',dark:'#141a3e',light:'#7ae0e0',belly:'#f0d8c8',eye:'#ffc24a'},opt:{},lv:19,role:'brute',hpK:1.4,weak:'phys',move:['عضّة في الضباب',.35,1.5],drop:['dream',.8]});
  W('ghthief',{name:'نشّال الأحلام',art:'beast',pal:PG.thief,opt:{scale:.92},lv:19,role:'swift',hpK:1.35,weak:'sand',ai:'drain',move:['نشلة خفيفة',.35,1.1],drop:['dream',1],sfx:'hiss'});
  W('ghdrowse',{name:'روح نعسانة',art:'spirit',pal:PG.sleepw,opt:{},lv:19,role:'caster',fly:true,hpK:1.4,weak:'fire',resist:'phys',ai:'magic',move:['همس قبل النوم',.45,1],drop:['dewcup',.4]});
  W('ghtoy',{name:'الحصان الخشبي',art:'toyhorse',pal:{body:'#d8a068',dark:'#8a4a24',light:'#6ad0c8',belly:'#f0c080',eye:'#2a1c18'},opt:{},lv:20,role:'brute',hpK:1.45,weak:'fire',move:['عجلات طائشة',.35,1.55],drop:['dream',.7],sfx:'growl'});
  W('ghtin',{name:'جندي الصفيح',art:'warrior',pal:PG.tin,opt:{},lv:20,role:'tank',hpK:1.4,weak:'sand',resist:'phys',move:['خطوة موزونة',.3,1.5],drop:['bstone',.8]});
  W('ghmarble',{name:'عملاق التيلة',art:'elemental',pal:PG.marble,opt:{crystals:true},lv:21,role:'tank',hpK:1.45,weak:'phys',resist:'sand',move:['دحرجة ملوّنة',.3,1.5],drop:['nglass',.8],sfx:'growl',sparks:9});
  W('ghtoyking',{name:'حارس صندوق اللعب',art:'toyhorse',pal:{body:'#d8a068',dark:'#8a4a24',light:'#6ad0c8',belly:'#f0c080',eye:'#2a1c18'},opt:{scale:1.35},lv:22,role:'brute',hpK:5.2,weak:'fire',move:['صهيل المفتاح',.35,1.35],drop:['dream',1],sfx:'growl',sparks:16});
  W('ghhoard',{name:'تاجر الذكريات',art:'hoarder',pal:{body:'#5a2a5e',dark:'#3a1c4a',light:'#ffd86a',belly:'#d88ab0',core:'90,42,94',glow:'255,170,220',eye:'#8ff0ff'},opt:{scale:.86},lv:24,boss:true,hpK:2.15,weak:'fire',sparks:95,extra:{gold:0},
    intro:['بين رفوف لا آخر لها يجلس على كيسه. القناع يبتسم. ما تحت القناع لا يبتسم.','«زبون! تفضّل، تفضّل. كل شيء هنا للبيع… إلا ما جئت من أجله.»'],
    moves:{hit:{name:'كفّة الميزان',k:1.2},big:{name:'نفضة الكيس',k:1.1,fx:'frost',sfx:'eMagic',status:'sleep',say:'يقلب كيسه، فتنهمر ذكريات ألف غريب دفعة واحدة!'},every:3,buy:true,rage:'يسقط القناع. تحته وجه بلا ملامح، يرتجف. «لا تنظر… بعتُه أول شيء.» لعله يسمعك الآن.'},
    peace:{flag:'m13_gave',yes:'تنزل كفّة الميزان الفارغة قليلًا، ويمسح مكان عينيه بكمّه.',no:'يشدّ كيسه إلى صدره: «كلهم يقولون هذا قبل أن يطلبوا الثمن!»',end:'يفتح الكيس بيديه، ويطيل النظر فيه… ثم يقلبه كله على الأرض. وتطير الجرار مثل أسراب حمام.'},
    talk:[{line:'«هل تعرف كم تساوي أول ضحكة؟ أنا أعرف. اشتريت ألفًا منها.»',o:['وهل أضحكتك واحدة منها؟','كلها مسروقة.','بكم تبيعها؟']},
      {line:'«بعتُ اسمي، ثم بيتي، ثم وجه أمي. كان السعر ممتازًا.»',o:['لا بد أنك كنت جائعًا جدًا يومها.','أنت غبي إذًا.','صفقة رابحة.']},
      {line:'«إن أعطيتك ذكراك… ماذا يبقى في الكيس؟»',o:['يبقى مكان لذكرى تخصّك أنت. ابدأ بهذه الليلة.','لا يهمني.','تبقى البقية، بِعها.']}],
    onWin:()=>souqWon(),after:()=>souqEnd()});
  BEAST_ORDER.length=0;BEAST_ORDER.push(...keep);}

Object.assign(ITEMS,{
  dream:{name:'حلم صغير',mat:true,icon:'honey',col:'#ff9ad0',desc:'فقاعة فيها نصف حلم. عملة السوق العائم، والقوافل تعود به.'},
  dreamtea:{name:'شاي الأحلام',use:'hp',amount:160,icon:'cup',col:'#ff9ad0',desc:'يعيد ١٦٠ من الصحة. تنساه بعد أول رشفة، فتستمتع به من جديد.'},
  cream1:{name:'خرزة الشجاعة',key:true,icon:'amulet',col:'#ff7a5a',desc:'من دكّان الأحلام. الهجوم +٥.'},
  cream2:{name:'خرزة الطمأنينة',key:true,icon:'amulet',col:'#7fc4ff',desc:'من دكّان الأحلام. الصحة +٣٥.'},
  cream3:{name:'خرزة العناد',key:true,icon:'amulet',col:'#ffb05a',desc:'من دكّان الأحلام. الدفاع +٥.'},
  mychild:{name:'ذاكرة ناصر',key:true,icon:'dates',col:'#e9b06a',desc:'رائحة قهوة، وتهويدة، وحصان خشبي. رابع ما استردّ مما ضاع. إن سقط في معركة تذكّرها، فقام مرة واحدة.'}});
MON_RES.push(['dream','حلم']);
const BEADS={cream1:{atk:5},cream2:{hp:35},cream3:{def:5}},beadBonus=k=>Object.keys(BEADS).reduce((a,id)=>a+(P.inv[id]?BEADS[id][k]||0:0),0);

/* ---------- a sixth storey for the last three branches ---------- */
TREE.push(
  {id:'f6',br:'fang',ch:13,x:0,y:5,cost:100,req:['f5'],name:'لا يتراجع',icon:'sword',desc:'أول ضربة لك في كل معركة قاضية دائمًا.'},
  {id:'r5',br:'rock',ch:13,x:2,y:5,cost:100,req:['r4'],name:'جذر الجبل',icon:'shield',desc:'الصحة +٤٠ والدفاع +٧.',bonus:{hp:40,def:7}},
  {id:'w6',br:'wing',ch:13,x:6,y:5,cost:100,req:['w5'],name:'ريح القوافل',icon:'wind',desc:'الرشاقة +٥ والحظ +٥، وقوافلك تعود أسرع بالثلث.',bonus:{agi:5,luk:5}});
TOWN.push({id:'port',flag:'m13_port',name:'مرفأ القوافل',icon:'map',col:'#ff9ad0',x:205,y:668,c:{bone:5,shroom:6},eff:l=>l?`${AR(Math.min(3,Math.ceil(l/2)))} قوافل في وقت واحد، حمولة كل منها ${AR(caravanLoad(l))}`:'ترسل القطيع ليتاجر بين القرى'});
TREATY.push({id:'souq',name:'أهل السوق العائم',lv:5,n:8,types:['ghmoth','ghlant','ghthief','ghdrowse','ghtoy','ghtin','ghmarble'],give:'الحظ +٦ والهجوم +٦',b:{luk:6,atk:6},gift:'ghlant'});
Object.assign(MON_SAY,{
  ghmoth:[['curious','هل نمت جيدًا؟ لا؟ أستطيع أن أساعد.'],['sad','كل من أحببتهم ناموا وأنا أحدثهم.']],
  ghlant:[['proud','فانوسي يُرى من آخر الضباب. وأسناني تُرى متأخرة قليلًا.'],['fear','لا تطفئه! أخاف من الظلام. نعم، أنا.']],
  ghthief:[['curious','جيبك فارغ. من أنت؟ لماذا يمشي أحد بجيب فارغ؟'],['fear','لم آخذ شيئًا! وإن أخذت فقد أعدته!']],
  ghdrowse:[['sad','كان أحد يحكي لي حكاية… وانطفأ الضوء قبل آخرها.'],['anger','هشش! أيقظتني!']],
  ghtoy:[['sad','قال: سأعود بعد الغداء. أي غداء كان يقصد؟'],['proud','مفتاحي ذهب! كم وحشًا تعرف له مفتاح ذهب؟']],
  ghtin:[['proud','وقفت على رفّ عشر سنوات ولم أمل. هل تقف أنت؟'],['anger','ممنوع اللمس! اقرأ اللافتة!']],
  ghmarble:[['curious','هل أنت طفل؟ تبدو طفلًا. تريد أن تلعب؟'],['anger','ضربوني بأصغر تيلة في الحارة. وفازت!']],
  ghtoyking:[['sad','نحن هنا لأن أحدًا كبر.'],['proud','لا يمرّ إلا من ما زال يعرف كيف يلعب.']]});

/* =========================================================
   CARAVANS: a beast of the pack walks to another village with a load, and comes home with dreams
   ========================================================= */
const TRADE_TO=[
  {id:'frogs',name:'قرية النقيق',flag:'m11_chief',hours:5,risk:.08,love:['bone','nglass'],back:'reed',pic:'ghfrog'},
  {id:'shade',name:'مخيّم الظُّلّة',flag:'m12_camp',hours:8,risk:.14,love:['moss','shroom','reed'],back:'nglass',pic:'ghcamel'},
  {id:'souq',name:'السوق العائم',flag:'m13_souq',hours:11,risk:.2,love:['bstone','nglass','bone'],back:'shroom',pic:'ghlant'}];
const GOODS=['moss','bone','bstone','shroom','reed','nglass'],GOOD_W={moss:.36,bone:.4,bstone:.42,shroom:.26,reed:.42,nglass:.62};
const caravanLoad=l=>4+l*4,caravanMax=()=>Math.min(3,Math.ceil(townLv('port')/2)),caravans=()=>(P.pets||[]).filter(p=>p.trip);
const countN=(n,one,two,few,many)=>n===1?one:n===2?two:n>2&&n<11?AR(n)+' '+few:AR(n)+' '+many,dreamsN=n=>countN(n,'حلم واحد','حلمان','أحلام','حلمًا'),hoursN=n=>countN(n,'ساعة','ساعتين','ساعات','ساعة');
const minuteNow=()=>P.clock==null?540:P.clock;
// every day each village wants one thing more than anything else
const wantNow=v=>{const i=TRADE_TO.indexOf(v);return v.love[(dayNow()*7+i*3)%v.love.length];};
const tradePay=(v,g,n)=>Math.max(1,Math.round(n*GOOD_W[g]*(v.love.includes(g)?1.35:.8)*(wantNow(v)===g?1.5:1)*(1+v.hours*.03)));
const tripHours=v=>v.hours*(hasNode('w6')?.67:1),tripRisk=(v,p)=>Math.max(.02,v.risk-(p.lv-10)*.012);
function sendCaravan(vid,g,i){
  const v=TRADE_TO.find(q=>q.id===vid),p=P.pets&&P.pets[i],n=caravanLoad(townLv('port'));
  if(!v||!p||petBusy(p)||p===activePet()||p===activePet2()||!townLv('port')||!P.flags[v.flag]||caravans().length>=caravanMax()||(P.inv[g]||0)<n)return false;
  P.inv[g]-=n;p.trip={v:vid,g,n,pay:tradePay(v,g,n),at:minuteNow()+tripHours(v)*60,bad:Math.random()<tripRisk(v,p)?1:0};if(!P.flags.m13_sent)P.flags.m13_sent=1;saveGame();return true;
}
function caravanTick(){
  if(state!=='play'||!isMon()||!P.pets)return;
  for(const p of P.pets){const t=p.trip;if(!t||minuteNow()<t.at)continue;const v=TRADE_TO.find(q=>q.id===t.v)||TRADE_TO[0];delete p.trip;
    const pay=t.bad?Math.ceil(t.pay*.5):t.pay,extra=2+Math.floor(t.n/6);P.inv.dream=(P.inv.dream||0)+pay;if(!t.bad)P.inv[v.back]=(P.inv[v.back]||0)+extra;
    P.mon.trades=(P.mon.trades||0)+1;P.flags.m13_trade=1;SFX.play('coin');notify(`عادت قافلة ${p.name||ENEMIES[p.type].name} من ${v.name}<small>${t.bad?`اعترضها نشّالون، فعادت بنصف الثمن: ${dreamsN(pay)}`:`${dreamsN(pay)}، و${AR(extra)} ${resName(v.back)} هدية`}</small>`,4.4);$('menuDot').hidden=false;saveGame();return;}
}
/* ---------- what dreams can buy ---------- */
const DREAM_SHOP=[
  {id:'dreamtea',n:2,cost:4},{id:'dewcup',n:2,cost:3},{id:'sparks',n:12,cost:10},
  {id:'cream1',n:1,cost:26,once:1},{id:'cream2',n:1,cost:26,once:1},{id:'cream3',n:1,cost:26,once:1}];
function buyDream(id){
  const s=DREAM_SHOP.find(q=>q.id===id);if(!s||s.once&&P.inv[id]||(P.inv.dream||0)<s.cost)return false;
  P.inv.dream-=s.cost;if(id==='sparks')monSpark(s.n);else P.inv[id]=(P.inv[id]||0)+s.n;saveGame();return true;
}
