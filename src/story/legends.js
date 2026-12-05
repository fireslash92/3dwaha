// بعد النهاية: أختام الأساطير الأربع في أعماق المغارات، وظلّ النجمة فوق عرش الكسوف — تحديات لمن بلغ المستوى ٩٠
'use strict';

/* ---------- legendary gear ---------- */
Object.assign(ITEMS,{
  frostcrown:{name:'تاج الصقيع',slot:'head',icon:'cap',col:'#bfe8ff',stats:{def:30,wis:16,hp:60},req:90,price:0,desc:'سقط من رأس ملك الصقيع. لا يذوب ثلجه أبدًا.'},
  deepscale:{name:'درع الأعماق',slot:'body',icon:'jacket',col:'#2f8a7a',stats:{def:48,hp:220},req:90,price:0,desc:'من حراشف أمّ الأعماق. ثقيل كالبحر، صلب كالمرجان.'},
  maridblade:{name:'سيف المارد',slot:'weapon',icon:'sword',col:'#ff9a4a',stats:{atk:66,agi:8},req:90,price:0,desc:'نصل من نار لا تحرق حامله.'},
  firsthorn:{name:'قرن الوعل الأول',slot:'acc',icon:'amulet',col:'#e9dcc0',stats:{atk:18,agi:10,luk:10,hp:80},req:90,price:0,desc:'أقدم من الغابة نفسها.'},
  starheart:{name:'قلب النجمة',slot:'acc',icon:'gem',col:'#ffe36a',stats:{atk:12,wis:20,luk:20,hp:150,mp:40},req:90,price:0,desc:'ضوء صغير دافئ، أخذتماه من ظلّ النجمة. أثمن ما في المدن العشر.'},
  legendscroll:{name:'سجلّ الأساطير',key:true,icon:'map',col:'#c9a046',desc:'أعطته الراوية نجمة. فيه أربعة أختام قديمة في أعماق المغارات.'},
});

/* ---------- the four legends and the star's shadow ---------- */
const PL={
  frostking:{body:'#a9c8e0',light:'#e8f6ff',dark:'#4f6f8f',face:'#3f5a76',horn:'#1f3550',eye:'#9ff0ff'},
  deepmother:{body:'#1f4a5a',belly:'#6ac4b4',frill:'#ffcc33',eye:'#ff5a8a'},
  marid:{body:'#2a3a8a',light:'#4a6ad9',dark:'#0e1440',horn:'#ffe36a',eye:'#ffffff',glow:'90,160,255'},
  firststag:{body:'#e9dcc0',dark:'#8a7a5a',belly:'#fff8e6',eye:'#3fa35a',horn:'#5a8a3a'},
  starshadow:{body:'#141a3a',cape:'#0a0e22',trim:'#3a4a8a',dark:'#05070f',helm:'#2a3266',eye:'#ffe36a'},
};
const LEGENDS=[
  {id:'frostking',area:'ice3',flag:'leg_frost',item:'frostcrown',where:'مغارة الجليد، الطابق الثالث'},
  {id:'deepmother',area:'sunk3',flag:'leg_deep',item:'deepscale',where:'المعبد الغارق، الطابق الثالث'},
  {id:'marid',area:'jinn4',flag:'leg_marid',item:'maridblade',where:'دهاليز الجن، الطابق الرابع'},
  {id:'firststag',area:'grotto3',flag:'leg_stag',item:'firsthorn',where:'كهف الشلال، الطابق الثالث'},
];
const legendsDone=()=>LEGENDS.filter(L=>P.flags[L.flag]).length;
function legendWin(L){
  P.flags[L.flag]=1;P.inv[L.item]=(P.inv[L.item]||0)+1;P.inv.kabsa=(P.inv.kabsa||0)+3;
  achUnlock('legend1');if(legendsDone()>=4)achUnlock('legend4');
  return ` سقط ${ITEMS[L.item].name}، وانطفأ نقش الختم.`;
}
function legendAfter(){
  const n=legendsDone();
  if(n>=4)notify('انطفأت الأختام الأربعة<small>عودا إلى الراوية نجمة في المدينة البيضاء</small>',4.4);
  else notify(`ختم ${AR(n)} من ٤<small>بقيت ${AR(4-n)} أساطير في أعماق المغارات</small>`,3.6);
}
makeMonster('frostking',{name:'ملك الصقيع',art:'yeti',pal:PL.frostking,opt:{breath:true,scale:1.15},lv:92,boss:true,weak:'fire',resist:'sand',hpK:1.35,
  intro:['يتشقق الجليد تحت أقدامكم، ويقوم من تحته غول أزرق أكبر من الغول الأبيض.','«أنا أول الشتاء. ابني الأبيض كان صغيرًا… أما أنا فلا.»'],
  moves:{hit:{name:'مخلب الصقيع',k:1.12},big:{name:'الشتاء الأبدي',k:.9,fx:'frost',sfx:'eMagic',status:'sleep',say:'ملك الصقيع يجمّد الهواء نفسه!'},every:3,rage:'يزأر ملك الصقيع، وتتساقط أعمدة الجليد من السقف!'},
  onWin:()=>legendWin(LEGENDS[0]),after:legendAfter});
makeMonster('deepmother',{name:'أمّ الأعماق',art:'hydra',pal:PL.deepmother,opt:{scale:1.15},lv:93,boss:true,weak:'sand',resist:'fire',hpK:1.4,
  intro:['يرتفع الماء في المعبد حتى الركب، ويخرج منه رأس… ثم رأسان… ثم ثلاثة بلون المرجان.','هذه أمّ كل ما يسكن الأعماق.'],
  moves:{hit:{name:'عضّة المرجان',k:1.12},big:{name:'موج الأعماق',k:.85,fx:'sand',sfx:'hiss',status:'poison',say:'أمّ الأعماق تُغرق الفريق بموج مسموم!'},every:3,rage:'تغوص الرؤوس ثم تخرج معًا، والماء يغلي!'},
  onWin:()=>legendWin(LEGENDS[1]),after:legendAfter});
makeMonster('marid',{name:'المارد الأكبر',art:'ifrit',pal:PL.marid,opt:{scale:1.1},lv:94,boss:true,weak:'sand',resist:'fire',hpK:1.45,
  intro:['تتوهج النقوش على الجدران بالأزرق، ويخرج من الختم مارد طوله طول الدهليز.','«ختمني سليمان الحكيم قبل ألف عام. وأنتم من فكّ الختم؟ يا لحظّكم السيئ.»'],
  moves:{hit:{name:'قبضة المارد',k:1.15},big:{name:'نار زرقاء',k:.9,fx:'sand',sfx:'eMagic',say:'المارد ينفث نارًا زرقاء على الفريق!'},every:3,rage:'يضحك المارد، ويتضاعف حجمه!'},
  onWin:()=>legendWin(LEGENDS[2]),after:legendAfter});
makeMonster('firststag',{name:'الوعل الأول',art:'beast',pal:PL.firststag,opt:{horns:'oryx',scale:2.2},lv:95,boss:true,weak:'fire',resist:'phys',hpK:.75,ai:'drain',
  intro:['يهدأ صوت الشلال فجأة. يخرج من خلف الماء وعل أبيض قرناه كأغصان شجرة.','لا شر في عينيه… لكنه لن يعطي قرنه إلا لمن يستحقه.'],
  moves:{hit:{name:'نطحة القرنين',k:1},big:{name:'غضب الغابة',k:.88,fx:'sand',sfx:'growl',status:'poison',say:'الأغصان تنبت من الأرض وتلتف حول الفريق!'},every:3,rage:'يرفع الوعل رأسه، وتتفتح الأزهار على قرنيه!'},
  onWin:()=>legendWin(LEGENDS[3]),after:legendAfter});
makeMonster('starshadow',{name:'ظلّ النجمة',art:'sultan',pal:PL.starshadow,opt:{scale:1.1},lv:99,boss:true,weak:'phys',resist:'fire',hpK:1.7,
  intro:['يجلس على العرش الفارغ ظلٌّ على هيئتكما، لكن عينيه نجمتان.','«كل نجمة لها ظل. أنا ما تركته نجمة الوادي حين أضاءت.»','«إن غلبتماني، صار الضوء كله لكما.»'],
  moves:{hit:{name:'سيف الظل',k:1.2},big:{name:'ليل بلا نجوم',k:1.02,fx:'sand',sfx:'eMagic',status:'sleep',say:'ظلّ النجمة يطفئ كل ضوء حول الفريق!'},every:3,rage:'«أنتما أقوى مما ظننت!» يلمع الظل كسماء كاملة!'},
  onWin:()=>{P.flags.leg_star=1;P.inv.starheart=(P.inv.starheart||0)+1;achUnlock('starshadow');return ' تفتّت الظل نجومًا صغيرة، وبقي في يدكما ضوء دافئ: قلب النجمة.';},
  after:()=>openCard('الأساطير','ظلّ النجمة','لم يبقَ في المدن العشر شيء لم تواجهاه.<br>عادت النجمة فوق عين الوادي أكثر ضوءًا، ولم يعد لها ظل.<br><br>أنتما الآن أسطورة يرويها الناس، كما تروي نجمة حكاياتها.',
    ()=>notify('أكملتما كل الأساطير<small>شكرًا لأنك لعبت حتى النهاية</small>',4.4))});

/* ---------- the seals, hidden deep in the old dungeons ---------- */
LEGENDS.forEach(L=>{
  const sc=AREAS[L.area],m=sc.mid[2]||sc.mid[sc.mid.length-1]||sc.start,x=m.x-40,y=m.y+10;
  sc.area.features.push({kind:'tomb',x,y,onAct:()=>{
    if(P.flags[L.flag]){showToast('note','ختم مطفأ<small>انتهت هذه الأسطورة</small>',2.4);return;}
    if(!P.flags.legends){showToast('note','حجر قديم عليه نقش غريب<small>لا تفهمان منه شيئًا. ربما يعرف أحد الرواة معناه</small>',3);SFX.play('blocked');return;}
    if(levelOf(P.xp)<85){showToast('note','الختم يحرق أيديكما<small>هذه أسطورة لمن بلغ المستوى ٨٥ على الأقل</small>',3);SFX.play('blocked');return;}
    startEncounter({types:[L.id],boss:true});
  }});
  sc.colliders.push({t:'c',x,y:y-3,r:20,tag:'feature'});
});
{const f=AREAS.eclipse4.area.features.find(q=>q.kind==='heart'),prev=f.onAct;
  f.onAct=()=>{
    if(!P.flags.c9boss)return prev();
    if(P.flags.leg_star){showToast('note','العرش فارغ، والضوء يملأ القلعة',2.6);return;}
    if(legendsDone()<4){showToast('note','العرش فارغ… لكن ظلّه أطول مما يجب',2.6);return;}
    startEncounter({types:['starshadow'],boss:true});
  };}

/* ---------- the storyteller who knows the old seals ---------- */
areaNpc('rawiya','الراوية نجمة','bayda',770,600,LK('f',{mdl:'woman_mom',dress:'#2a3266',dressSh:'#1f2550',emb:'#ffe36a',emb2:'#ffffff',scarf:'#141a3a',scarfSh:'#0a0e22',scarfTrim:'#ffe36a',sirwal:'#ffe36a',skin:'#b98a62'}),{
  linesFn:()=>{
    if(!P.flags.c9boss)return ['أنا نجمة، أروي الحكايات للأطفال في الساحة.','حكايتكما لم تكتمل بعد. عودا إليّ حين ينتهي الكسوف.'];
    if(P.flags.leg_star)return ['صارت حكايتكما أطول حكاية أرويها.','الأطفال يطلبونها كل ليلة: الغول، والتنين، والمارد، والوعل، والظل… وأنتما.'];
    const n=legendsDone();
    if(n>=4)return ['انطفأت الأختام الأربعة! لم أظن أنني سأعيش لأرى هذا.','بقيت حكاية أخيرة لم أروها لأحد: لكل نجمة ظل.','حين أضاءت نجمة الوادي، بقي ظلها في أعلى مكان مظلم في المدن العشر… عرش الكسوف.','اصعدا إليه مرة أخيرة.'];
    if(P.flags.legends)return [`انطفأ من الأختام ${AR(n)} من أربعة.`,...LEGENDS.filter(L=>!P.flags[L.flag]).map(L=>`ما زال ختم في ${L.where}.`)];
    return ['هزمتما سلطان الكسوف؟ إذن أنتما من تستحقان الحكاية القديمة.','قبل المدن العشر كانت هنا أربع أساطير: ملك الصقيع، وأمّ الأعماق، والمارد الأكبر، والوعل الأول.','خُتمت كلها بأختام حجرية في أعمق المغارات: الجليد، والمعبد الغارق، ودهاليز الجن، وكهف الشلال.','الأختام تضعف الآن. لا يقدر عليها إلا من بلغ أعلى المستويات. خذا هذا السجل.'];
  },
  onSaid:()=>{if(P.flags.c9boss&&!P.flags.legends){P.flags.legends=1;P.inv.legendscroll=1;SFX.play('quest');$('menuDot').hidden=false;
    openCard('بعد النهاية','الأساطير الأربع','أربعة أختام قديمة في أعمق المغارات، وراء كل ختم أسطورة نامت ألف عام.<br>هذه تحديات لمن بلغ المستوى التسعين.',()=>notify('أختام الأساطير في الطوابق الأخيرة<small>الجليد، المعبد الغارق، دهاليز الجن، كهف الشلال</small>',4.4));saveGame();}}});

/* ---------- achievements ---------- */
ACH.push(
  {id:'legend1',name:'كاسر الختم',desc:'اهزم أول أسطورة من الأساطير الأربع.',flag:true},
  {id:'legend4',name:'راوي الأساطير',desc:'اهزم الأساطير الأربع كلها.',flag:true,prog:()=>[legendsDone(),4]},
  {id:'starshadow',name:'بلا ظل',desc:'اهزم ظلّ النجمة فوق عرش الكسوف.',flag:true},
);
