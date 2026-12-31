// الفصل الحادي عشر: صوت بلا فم — مستنقع الصدى، وقرية النقيق، والمقلّد، وأحجار اللحن، ومسرح الصدى، والمغنّية الخرساء
'use strict';

/* =========================================================
   WHERE EVERY SOUND SINKS: teal water, whispering reeds, boardwalks
   ========================================================= */
Object.assign(BIOMES,{
  ghswamp:{base:['#3e5a5e','#36504f','#486a68'],board:'#77705f',speck:['#5a8a84','#2c4244','#8fd0c0'],path:'#8a7a64',pathEdge:'rgba(20,34,38,.45)',grass:'rgba(130,190,160,.45)',plank:true,tree:'mangrove',rock:'mudrock',bare:'reeds',step:'wood',music:'forest',townMusic:'night',water:['#3f8a94','#235866'],
    bt:{s0:'#1c3642',s1:'#6aa6a0',r0:'#183038',r1:'#2c5052',g0:'#4a6e66',g1:'#2c4848',grass:'rgba(140,200,170,.45)'}},
  ghhall:{base:['#1e3038','#1a2a32','#263c44'],speck:['#3f7078','#8fe0d0','#121e24'],floor:['#3a5a60','#335056'],wall:['#142228','#2c4a52','#8fe0d0'],step:'stone',music:'fort',dark:true,crystal:'coralp',
    bt:{s0:'#0c171c',s1:'#28505a',r0:'#12242a',r1:'#21424a',g0:'#3a5a60',g1:'#20363c',grass:'rgba(140,230,210,.3)'}}});

/* =========================================================
   JARS OF STOLEN VOICES, AND WHO SITS ON THEM
   ========================================================= */
const JARS=[
  {id:'j1',x:300,y:760,who:'ghleech',types:['ghleech','ghleech'],l:['جرّة صغيرة، وفي داخلها ضحكات أطفال ترتطم بالزجاج.','وفوقها علقتان ملتفّتان كالخيط على البكرة.']},
  {id:'j2',x:1290,y:190,who:'ghfly',types:['ghfly','ghheron'],l:['جرّة طويلة يخرج منها صوت امرأة تنادي أولادها إلى العشاء.','يعسوب يدور حولها، وتحته مالك واقف على ساق واحدة.']},
  {id:'j3',x:1240,y:860,who:'ghgator',types:['ghgator'],l:['أكبر الجرار. فيها نقيق قرية كاملة، مضغوط مثل الماء خلف سدّ.','الجذع الذي تقف عليه فتح عينًا صفراء. ليس جذعًا.']}];
const jarsN=()=>JARS.filter(j=>P.flags['m11_'+j.id]).length;
const jarBeast=j=>({id:'m_'+j.id,name:'جرّة أصوات',portrait:(px,s)=>monPortrait(px,s,j.who),noMeet:true,talked:0,lines:j.l,repeat:j.l,x:j.x,y:j.y,
  onSaid(){setTimeout(()=>{MON_RUN={kind:'cage',flag:'m11_'+j.id,after:()=>jarGot()};startEncounter({types:j.types,arena:'mon'});},250);}});
function jarGot(){const n=jarsN();monSpark(6);SFX.play('fanfare');[523,659,784].slice(0,n).forEach((f,i)=>SFX.play('note',{f,d:i*.2}));
  notify(n<3?`جرّة أصوات: ${AR(n)} من ٣<small>+٦ شرر. الأصوات تهمس لك: إلى الشرق… إلى الشرق</small>`:'الجرار الثلاث معك<small>خذها إلى الزعيم جلجل في قرية النقيق، شرق المستنقع</small>',4.6);}
const jar=j=>({mon:true,kind:'jar',id:j.id,x:j.x,y:j.y,col:14,r:62,on:()=>isMon()&&!P.flags['m11_'+j.id],onAct:()=>openDialog(jarBeast(j))});

/* =========================================================
   THE MELODY: four stones, one song, longer each time
   ========================================================= */
const SONG_ST=[{x:1330,y:430,f:392,c:'#ff9a7a',n:'الجمر'},{x:1450,y:350,f:494,c:'#ffe07a',n:'الشمس'},{x:1570,y:350,f:587,c:'#8fe07a',n:'القصب'},{x:1650,y:450,f:784,c:'#7ac8ff',n:'الماء'}];
const SONG={seq:[],i:0,show:false,lit:-1,litT:-9,len:3};
const songLit=k=>SONG.lit===k?Math.max(0,1-(time-SONG.litT)/.6):0;
function songRing(k){SONG.lit=k;SONG.litT=time;SFX.play('note',{f:SONG_ST[k].f});}
function songPlay(fresh){
  if(P.flags.m11_song){showToast('note','القيثارة ساكتة وراضية. باب المسرح مفتوح',2.4);return;}
  if(SONG.show)return;if(fresh||!SONG.seq.length){SONG.seq=[];while(SONG.seq.length<SONG.len){const k=(Math.random()*4)|0;if(SONG.seq.length<2||k!==SONG.seq.at(-1)||k!==SONG.seq.at(-2))SONG.seq.push(k);}}
  SONG.show=true;SONG.i=0;const id=scene.id;showToast('note',`اسمع اللحن<small>${AR(SONG.len)} نغمات. ثم المس الأحجار بالترتيب نفسه</small>`,2.4+SONG.len*.6);
  SONG.seq.forEach((k,i)=>setTimeout(()=>{if(scene.id===id&&state==='play')songRing(k);if(i===SONG.seq.length-1)setTimeout(()=>{SONG.show=false;},500);},900+i*720));
}
function songTouch(k){
  if(P.flags.m11_song){songRing(k);return;}
  if(SONG.show)return;if(!SONG.seq.length){songRing(k);showToast('note','نغمة واحدة لا تكفي<small>المس القيثارة في الوسط لتسمع اللحن أولًا</small>',2.8);return;}
  resetMeter();songRing(k);
  if(SONG.seq[SONG.i]!==k){SONG.i=0;setTimeout(()=>SFX.play('error'),260);showToast('note','ليس هذا الحجر<small>ابدأ اللحن من أوله، أو المس القيثارة لتسمعه مرة أخرى</small>',2.8);return;}
  if(++SONG.i<SONG.seq.length)return;
  if(SONG.len<5){SONG.len++;SONG.seq=[];SONG.i=0;showToast('note',`أحسنت!<small>اللحن التالي ${AR(SONG.len)} نغمات. المس القيثارة</small>`,3);SFX.play('quest');return;}
  P.flags.m11_song=1;monSpark(12);SFX.play('fanfare');notify('انفتح مسرح الصدى<small>الباب شمال القيثارة. +١٢ شرر</small>',4.4);saveGame();
}

/* =========================================================
   THE PLACES
   ========================================================= */
const lotus=(x,y,v=0,s=1)=>({mon:true,kind:'lotus',x,y,v,s}),tallReed=(x,y,s=1)=>({mon:true,kind:'mreed',x,y,s});
defineArea({id:'m_reeds',name:'مستنقع الصدى',kind:'field',biome:'ghswamp',W:1600,H:1020,seed:211,twilight:.46,
  paths:[{pts:[[800,0],[800,150],[690,330],[760,520],[1010,560],[1300,520],[1600,520]],w:54,boards:true},{pts:[[760,520],[540,640],[330,720]],w:42,boards:true},{pts:[[1010,560],[1080,380],[1240,240]],w:42,boards:true},{pts:[[1010,560],[1060,740],[1210,830]],w:42,boards:true}],
  ponds:[{x:360,y:380,rx:170,ry:84,solid:true},{x:1330,y:380,rx:110,ry:54,solid:true},{x:800,y:780,rx:150,ry:76,solid:true},{x:1440,y:700,rx:120,ry:70,solid:true},{x:1000,y:170,rx:100,ry:52,solid:true},{x:180,y:900,rx:110,ry:46,solid:true}],
  features:JARS.map(jar).concat([ember('r1',560,180,4),ember('r2',150,560,4),ember('r3',1080,900,5),ember('r4',1500,240,5),ember('r5',1180,640,4),
    heap('ra',640,560,'reed',5),heap('rb',1120,470,'reed',5),heap('rc',450,860,'reed',5),heap('rd',1420,860,'bstone',5),heap('re',860,330,'moss',5),heap('rf',1420,180,'shroom',6),
    lotus(300,370,0,1.1),lotus(430,400,1,.9),lotus(780,770,1,1.2),lotus(860,800,0,.9),lotus(1430,690,0,1.1),lotus(1330,372,1,1),lotus(990,165,0,.9),
    tallReed(210,330,1.2),tallReed(530,420,1),tallReed(660,820,1.2),tallReed(960,840,1),tallReed(1300,740,1.1),tallReed(1120,130,1.2),tallReed(1470,400,1),lumi(620,440,0,1.3),lumi(1150,700,2,1.2),lumi(920,460,1,1.1)]),
  exits:[{edge:'n',x:800,y:0,r:50,to:'m_village',at:{x:620,y:840},dir:'up'},{edge:'e',x:1600,y:520,r:50,to:'m_frogs',at:{x:60,y:420},dir:'right'}],
  keep:JARS.map(j=>[j.x,j.y,80]).concat([[610,300,70],[900,470,60]]),density:66,rockShare:.14,bareShare:.42,inn:{x:800,y:80},innName:'مستنقع الصدى',mist:()=>.62,
  enc:{groups:[['ghfrog'],['ghleech'],['ghfly'],['ghheron'],['ghreed'],['ghfrog','ghleech'],['ghfly','ghfly'],['ghleech','ghbat','ghleech'],['ghreed','ghfly']]}});
defineArea({id:'m_frogs',name:'قرية النقيق',kind:'town',biome:'ghswamp',W:1080,H:800,seed:223,twilight:.4,
  plaza:{x:540,y:420,rx:140,ry:84},paths:[{pts:[[0,420],[400,420]],w:50,boards:true},{pts:[[680,420],[1080,420]],w:50,boards:true},{pts:[[540,336],[540,230]],w:40,boards:true},{pts:[[540,500],[540,620]],w:40,boards:true}],
  ponds:[{x:250,y:230,rx:120,ry:60,solid:true},{x:840,y:630,rx:140,ry:70,solid:true},{x:860,y:210,rx:100,ry:50,solid:true},{x:230,y:640,rx:120,ry:60,solid:true}],
  features:[{mon:true,kind:'lilyhut',x:400,y:240,col:40,v:0,s:1},{mon:true,kind:'lilyhut',x:690,y:230,col:44,v:1,s:1.15},{mon:true,kind:'lilyhut',x:400,y:640,col:40,v:2,s:1},{mon:true,kind:'lilyhut',x:680,y:660,col:38,v:0,s:.92},{mon:true,kind:'lilyhut',x:900,y:420-86,col:36,v:2,s:.85},
    {mon:true,kind:'mirror',x:540,y:170,col:34,r:74,onAct:()=>openDialog(MIRROR)},{mon:true,kind:'choirstep',x:540,y:420,s:1},
    lotus(230,226,1,1.2),lotus(290,244,0,.9),lotus(820,628,0,1.2),lotus(890,650,1,1),lotus(850,206,1,1),lotus(236,640,0,1.1),tallReed(360,210,1),tallReed(970,590,1.1),tallReed(120,600,1.1),
    heap('fa',980,500,'reed',5),heap('fb',130,340,'shroom',5),ember('f1',980,240,3),ember('f2',560,720,3),lumi(300,470,0,1.1),lumi(780,480,2,1.1),lumi(470,560,1,1)],
  exits:[{edge:'w',x:0,y:420,r:46,to:'m_reeds',at:{x:1540,y:520},dir:'left'},{edge:'e',x:1080,y:420,r:46,to:'m_deep',at:{x:60,y:540},dir:'right',need:'m11_emb',block:'ضفدع كبير يسدّ الجسر ويشير إلى الزعيم جلجل'}],
  keep:[[400,240,90],[690,230,96],[400,640,90],[680,660,90],[900,334,80],[540,170,90],[540,420,190]],density:10,rockShare:.3,bareShare:.4,inn:{x:540,y:530},innName:'قرية النقيق',arrive:{x:540,y:530,dir:'up'},mist:()=>.3});
defineArea({id:'m_deep',name:'المستنقع العميق',kind:'field',biome:'ghswamp',W:1760,H:1040,seed:239,twilight:.6,
  paths:[{pts:[[0,540],[260,540],[470,700],[760,690],[900,500],[1160,480],[1490,470]],w:52,boards:true},{pts:[[470,700],[420,900]],w:40,boards:true},{pts:[[900,500],[860,260]],w:40,boards:true}],plaza:{x:1490,y:450,rx:190,ry:120},
  ponds:[{x:290,y:320,rx:170,ry:90,solid:true},{x:660,y:460,rx:110,ry:60,solid:true},{x:1080,y:760,rx:180,ry:90,solid:true},{x:1180,y:250,rx:120,ry:64,solid:true},{x:1540,y:820,rx:150,ry:76,solid:true},{x:190,y:820,rx:110,ry:60,solid:true}],
  features:SONG_ST.map((s,k)=>({mon:true,kind:'echost',x:s.x,y:s.y,v:k,col:18,r:52,on:()=>isMon(),onAct:()=>songTouch(k)})).concat([
    {mon:true,kind:'lyre',x:1490,y:470,col:20,r:58,on:()=>isMon(),onAct:()=>{if(!P.flags.m11_mock){showToast('note','قيثارة من قصب بلا أوتار<small>صوت عائشة ينادي من مكان قريب</small>',2.8);return;}songPlay(false);}},
    {mon:true,kind:'hallgate',x:1500,y:250,col:0,r:86,onAct:()=>{if(!P.flags.m11_song){SFX.play('blocked');showToast('note','باب المسرح بلا قفل ولا مقبض<small>لا يفتحه إلا اللحن الذي في الأحجار الأربعة</small>',3.2);return;}SFX.play('doorOpen');resetMeter();enterArea('m_hall1',null,'down');}},
    ember('d1',140,240,5),ember('d2',420,930,6),ember('d3',860,220,5),ember('d4',1320,900,6),ember('d5',1000,380,5),
    heap('da',340,620,'reed',6),heap('db',980,590,'reed',6),heap('dc',700,860,'bstone',6),heap('dd',1330,620,'bone',6),heap('de',560,250,'shroom',7),
    {kind:'chest',id:'m_deep',x:400,y:950,loot:[['reedtea',2],['dewcup',3]],col:12},
    lotus(270,310,1,1.3),lotus(360,340,0,1),lotus(650,460,1,1),lotus(1050,750,0,1.3),lotus(1160,780,1,1),lotus(1180,250,0,1.1),lotus(1520,820,1,1.2),tallReed(480,330,1.3),tallReed(800,580,1),tallReed(1280,820,1.2),tallReed(1030,220,1.1),tallReed(100,740,1.2),lumi(620,600,0,1.3),lumi(1250,560,2,1.3)]),
  exits:[{edge:'w',x:0,y:540,r:50,to:'m_frogs',at:{x:1020,y:420},dir:'left'}],quiet:[[1490,430,260]],
  keep:[[420,930,70],[860,260,70],[1500,300,190],[1490,450,210]],density:64,rockShare:.16,bareShare:.4,inn:{x:120,y:540},innName:'المستنقع العميق',mist:()=>.7,
  enc:{groups:[['ghreed'],['ghbell'],['ghgator'],['ghheron','ghfly'],['ghbell','ghfrog'],['ghreed','ghreed'],['ghfrog','ghleech','ghfly'],['ghheron','ghreed']]}});
['m_hall1','m_hall2'].forEach((id,i)=>defineArea({id,name:['مسرح الصدى','مسرح الصدى، الخشبة'][i],kind:'dungeon',biome:'ghhall',W:1240,H:880,seed:[263,281][i],rooms:6,
  enc:{groups:[['ghchoir'],['ghbell'],['ghchoir','ghbell'],['ghheron','ghheron'],['ghbell','ghbell'],['ghmaskw','ghchoir']]},features:[],
  place(sc){const F=sc.area.features;
    F.push({kind:'stairsUp',x:sc.start.x,y:sc.start.y-20,to:i?'m_hall1':'m_deep',at:i?null:{x:1500,y:350},dir:'down'});
    if(!i)F.push({kind:'stairs',x:sc.end.x,y:sc.end.y-20,to:'m_hall2',at:null,dir:'down'});
    else F.push({kind:'heart',spr:'idol',x:sc.end.x,y:sc.end.y-10,col:26,onAct:()=>{if(P.flags.c11boss){showToast('note','الخشبة خالية<small>من مقعد بعيد يصفّق أحدهم مرة واحدة</small>',2.6);return;}startEncounter({types:['ghdiva'],boss:true});}});
    sc.mid.slice(0,3).forEach((m,k)=>F.push(k===1?heap('h'+i+k,m.x+26,m.y,'reed',6):ember('h'+i+k,m.x+26,m.y,6)));
    if(sc.mid[3])F.push({kind:'chest',id,x:sc.mid[3].x-26,y:sc.mid[3].y,loot:i?[['reedtea',3],['dewcup',3]]:[['reedtea',2],['mossbalm',2]],col:12});
    sc.spawn={x:sc.start.x,y:sc.start.y+36};}}));
AREAS.m_hall2.area.features[0].at={x:AREAS.m_hall1.end.x,y:AREAS.m_hall1.end.y+30};

/* =========================================================
   THE ONES WHO LOST THEIR VOICES
   ========================================================= */
const F11=k=>!!P.flags['m11_'+k],sung=()=>F11('jars');
const ECHO_1=['مرحبًا؟… حبًا؟','أنا صدى! صدى! بقيت هنا حين رحل الصوت… صوت.','لا أقدر أن أبدأ كلامًا. أكمل كلام غيري فقط… فقط.','أنت معك القوقعة! إذًا تقدر أن تبدأ… تبدأ!','انظر هناك. مالك الحزين يبكي منذ أسبوع. كل من جاءه جاءه بالمخالب… بالمخالب.','جرّب أن تحدّثه. في المعركة اختر «حديث»، واسمع ما يقوله، ثم أجبه بما يحتاج… يحتاج.'];
const SAD_1=['مالك كبير يقف على ساق واحدة، ودمعه ينقّط في الماء.','يرفع حربته نحوك حين تقترب. لكن عينيه ليستا غاضبتين.'];
const GIL_1=['(ضفدع ضخم ينفخ صدره ليتكلم… فلا يخرج شيء.)','(يشير إلى حلقه، ثم يرسم في الطين: امرأة بلا فم. جرّة. جرّة. جرّة.)','(يرسم سهمًا نحو الغرب، حيث المستنقع، ثم ينظر إليك طويلًا.)'];
const GIL_JARS=['(ينكسر ختم الجرار الثلاث… وتمتلئ القرية بالنقيق والضحك والنداء!)','قررررر! آه! ما أجمل أن يسمع المرء نفسه!','أنا جلجل، وصوتي كان يوقظ المستنقع كله. هي أخذته: المغنّية الخرساء.','مسرحها في المستنقع العميق، وأهل العمق لا يثقون بالغرباء. لا يفتح لك الجسر إلا من له سفارة.','سأرسل معك سفيرتي. ابنوا لها بيتًا في قريتكم، ويصير جسري جسركم.'];
const GIL_EMB=['سفيرتي أرسلت لي نغمة: «فراشهم من طحلب، ونارهم دافئة». هذا يكفيني!','الجسر الشرقي مفتوح لك. وانتبه: في العمق من يلبس وجوه من تحبهم.'];
const GILGIL=areaNpc('m_gilgil','الزعيم جلجل','m_frogs',610,372,MO('ghfrog',1.12),{dir:'left',
  linesFn:()=>!F11('chief')?GIL_1:!sung()?(jarsN()>=3?GIL_JARS:[`(يعدّ على أصابعه: ${AR(jarsN())}… ثم يرفع ثلاثًا، ويشير إلى المستنقع في الغرب.)`]):!F11('emb')?['سفيرتي في قريتكم تنتظر بيتها. المس مكان السفارة هناك، في الجنوب الشرقي من الساحة.','القصب في كل مكان هنا. خذ ما تشاء.']:!F11('emb2')?GIL_EMB:P.flags.c11boss?(F11('sang')?['سمعتُها ليلة أمس. تغنّي معنا بصوت صغير، صوتها هي.','ما ظننت أني سأبكي لأغنية ليس فيها نقيق.']:['رجعت كل الأصوات! والمستنقع لا ينام من الضجيج. قرررر!']):F11('mock')?['سمعت أن المقلّد خرج لك. مسكين. لا يعرف وجهه.','أحجار اللحن قرب المسرح. كان جدّي يقول: القيثارة تسأل، والأحجار تجيب.']:['الجسر الشرقي مفتوح. في العمق صوت تعرفه… فلا تصدّقه بسرعة.'],
  mark:()=>!isMon()?null:!F11('chief')||!sung()&&jarsN()>=3||F11('emb')&&!F11('emb2')?'!':null,
  onSaid(l){
    if(l===GIL_1&&!F11('chief')){P.flags.m11_chief=1;SFX.play('quest');notify('مهمة: ثلاث جرار أصوات<small>في مستنقع الصدى غرب القرية، وعلى كل جرّة حارس</small>',4.6);}
    else if(l===GIL_JARS&&!sung()){P.flags.m11_jars=1;P.flags.m11_amb=1;monSpark(12);[523,659,784,659,1046].forEach((f,i)=>SFX.play('note',{f,d:i*.18}));
      openCard('قرية النقيق','عادت الأصوات','غنّت القرية حتى اهتزّ القصب. وخرجت معك السفيرة نقيقة إلى قرية المنسيّين.<br>+١٢ شرر.',()=>{notify('مبنى جديد: السفارة<small>في جنوب شرق قريتك. أربع حزم قصب وثلاث حصى</small>',4.8);notify('وصفة جديدة: شراب القصب<small>تصنعه من صفحة «الزاد»</small>',3.4);});}
    else if(l===GIL_EMB&&!F11('emb2')){P.flags.m11_emb2=1;monSpark(8);SFX.play('quest');notify('مهمة: مسرح الصدى<small>اعبر الجسر الشرقي إلى المستنقع العميق. +٨ شرر</small>',4.6);}}});
const mute=(a,b,c)=>()=>P.flags.c11boss&&c?c:sung()?b:a;
const VILLAGERS_11=[
  areaNpc('m_sada','صدى','m_reeds',610,300,MO('ghbell',.62),{dir:'down',shown:has('m11_told'),
    linesFn:()=>!F11('sada')?ECHO_1:!F11('talk')?['مالك الحزين هناك، شرقًا على الدرب… الدرب.','اسمع قبل أن تجيب… تجيب.']:P.flags.c11boss?['أنا صدى. لاحظتَ؟ بدأتُ الجملة بنفسي!','صوتك حين رجع مرّ بي أولًا. فأخذت منه قطعة صغيرة. قطعة… صغيرة.']:!sung()?['ثلاث جرار في هذا المستنقع: جنوب غرب، وشمال شرق، وجنوب شرق… شرق.','القرية في آخر الدرب الشرقي… الشرقي.']:['القرية تنقّ! أسمعهم من هنا… هنا!'],
    mark:()=>isMon()&&!F11('sada')?'!':null,onSaid(l){if(l!==ECHO_1||F11('sada'))return;P.flags.m11_sada=1;SFX.play('quest');notify('مهمة: كلّم مالك الحزين<small>شرقًا على الدرب الخشبي. اختر «حديث» بدل الضرب</small>',4.8);}}),
  areaNpc('m_malik','مالك الحزين','m_reeds',900,470,MO('ghheron',.94),{dir:'left',shown:()=>F11('sada'),
    linesFn:()=>!F11('talk')?SAD_1:P.flags.c11boss?['صغيري كان يصيح كل فجر. اليوم سمعت صيحته في الريح.','نزلت ساقي الثانية. نعم. صدّقت. ولم أمت.']:['قلتَ لي كلمة، ولم تطلب بها شيئًا. هذا نادر هنا.','الجرار يحرسها جياع لا أشرار. إن تعبت من الضرب فاسمعهم.'],
    mark:()=>isMon()&&!F11('talk')?'!':null,onSaid(l){if(l!==SAD_1||F11('talk'))return;setTimeout(()=>{MON_RUN={kind:'cage',flag:'m11_talk',after:()=>{monSpark(5);SFX.play('fanfare');notify('تعلّمت حديث الوحوش<small>في الشجرة فرع جديد اسمه «اللسان». +٥ شرر</small>',4.8);notify('ابحث عن قرية النقيق<small>في آخر الدرب الشرقي</small>',3);}};startEncounter({types:['ghheron'],arena:'mon',lesson:true});},250);}}),
  areaNpc('m_baqbaq','أم بقباق','m_frogs',470,486,MO('ghfrog',.8),{dir:'right',
    linesFn:()=>!sung()?['(تمدّ إليك كوبًا فارغًا، ثم تشير إلى قدرها البارد وتهزّ رأسها.)']:P.mon.tea===dayNow()?['القدر على النار للغد. من شرب كثيرًا نقّ كثيرًا.']:(P.inv.shroom||0)>=6?BAQ_T:['ستّ حبّات فطر، وأعطيك ثلاثة أكواب من شراب القصب. هذا سعر الأهل!'],
    mark:()=>isMon()&&sung()&&P.mon.tea!==dayNow()&&(P.inv.shroom||0)>=6?'?':null,onSaid(l){if(l!==BAQ_T||P.mon.tea===dayNow()||(P.inv.shroom||0)<6)return;P.mon.tea=dayNow();P.inv.shroom-=6;P.inv.reedtea=(P.inv.reedtea||0)+3;SFX.play('itemGet');showToast('note','شراب القصب ×٣<small>يعيد ١٣٠ من الصحة</small>',2.6);}}),
  areaNpc('m_nattat','نطّاط','m_frogs',650,480,MO('ghfrog',.56),{dir:'left',linesFn:mute(['(يقفز، ويقفز، ويفتح فمه… ثم ينظر إلى قدميه.)'],['أنا نطّاط نطّاط نطّاط! أقول اسمي كثيرًا حتى لا يهرب مرة ثانية!','هل عندك اسم تقوله كثيرًا؟'],['سمعت صوتك من المسرح! قلتَ: «أنا هنا!» فقلتُ: وأنا هنا!'])}),
  areaNpc('m_hakim','الجدّ طحلب','m_frogs',250,470,MO('ghgator',.62),{dir:'right',linesFn:mute(['(تمساح عجوز يبتسم لك بسنّ واحدة، ويربّت على الأرض بجانبه: اجلس.)'],['كنت أحرس الجرار لها، ثم سألت نفسي: ماذا أفعل بأصوات لا تخصّني؟','المغنّية ليست شريرة. جائعة. والجوع إلى السمع أشدّ من الجوع إلى السمك.'],['مئة عام وأنا أسكت مجاملةً. اليوم غنّيت! هربت الأسماك، لكني غنّيت.'])}),
  areaNpc('m_shabaka','شبّوكة','m_frogs',760,372,MO('ghfly',.72),{dir:'down',linesFn:mute(['(تومض مرتين. ثم مرة. لغة لا يعرفها غيرها.)'],['كنت أتكلم بالضوء قبل أن يصير ذلك ضرورة.','ومضتان تعني «أهلًا». ومضة تعني «انتبه خلفك».'])}),
  // his own village, grown by one house and many guests
  areaNpc('m_ambass','السفيرة نقيقة','m_village',972,706,MO('ghfrog',.82),{dir:'right',shown:has('m11_amb'),linesFn:()=>!townLv('embassy')?['قرررر! أنا نقيقة، سفيرة جلجل. أين بيتي؟','المس هذه الأرض وابنِ السفارة: أربع حزم قصب وثلاث حصى.']:['هذه السفارة تتذكر كل وحش صالحته.','حين تكثر الوجوه الطيبة من قوم واحد، نعقد معهم معاهدة. افتح صفحة «القرية» وانظر.'],mark:()=>isMon()&&!townLv('embassy')?'!':null}),
  areaNpc('m_guest_woods','مبعوث الغابة','m_village',1120,740,MO('ghspider',.66),{dir:'left',shown:()=>isMon()&&!!monTreaty().woods,lines:['الغابة لا تنسى من لم يدُس على خيوطها.']}),
  areaNpc('m_guest_marsh','مبعوث المستنقع','m_village',1150,680,MO('ghheron',.7),{dir:'left',shown:()=>isMon()&&!!monTreaty().marsh,lines:['جئت أقف هنا على ساق واحدة. عادة، لا حزنًا.']}),
  areaNpc('m_guest_bones','مبعوث العظام','m_village',1090,800,MO('ghcrab',.64),{dir:'left',shown:()=>isMon()&&!!monTreaty().bones,lines:['قالوا لي: احفر حيث تشاء إلا تحت النار. أهل كرم.']}),
  areaNpc('m_guest_masks','مبعوثة الأقنعة','m_village',990,800,MO('ghmaskw',.72),{dir:'right',shown:()=>isMon()&&!!monTreaty().masks,lines:['هنا أخلع قناعي في الليل. ولا أحد يحدّق.']}),
  areaNpc('m_guest_fangs','مبعوث الأنياب','m_village',900,770,MO('ghfang',.7),{dir:'right',shown:()=>isMon()&&!!monTreaty().fangs,lines:['كنت في الموجة الأولى تلك الليلة. آسف على السور.','ناركم… هل أقدر أن أنام قربها؟']}),
  areaNpc('m_mimic','المقلّد','m_village',470,770,MO('ghmimic',.8),{dir:'up',shown:()=>F11('friend')&&F11('mock'),linesFn:()=>MIMIC_SAY[P.mon.sparks%MIMIC_SAY.length]}),
  areaNpc('m_diva','المغنّية','m_village',270,590,MO('ghdiva',.56),{dir:'right',shown:()=>!!P.flags.c11boss&&F11('sang'),lines:['لحني… قصير. لكنه… لي.','تعال في الليل، حين تهدأ النار. أغنّي… وأهلك يسمعون.'],onSaid(){[523,587,659,784,659,587,523].forEach((f,i)=>SFX.play('note',{f,d:i*.3}));}})];
LAZY_M.push(GILGIL,...VILLAGERS_11);
const BAQ_T=['ستّ حبّات فطر؟ هات! القدر يغلي من الصباح.','خذ ثلاثة أكواب. اشربها حارّة، ولا تسأل عمّا فيها.'];
const MIMIC_SAY=[['«قف! من هناك… آه. ضبّ.» أليس هكذا يقولها الشيخ حصى؟ أتدرّب كل يوم.'],['«قررررر!» هذه لنقنوق. ضحك حتى وقع في الماء.'],['اليوم جلست ساعة كاملة بلا وجه أحد. كانت… هادئة.']];

/* ---------- the chief of his own village has a new worry ---------- */
const HASA_11=['ناصر. تعال، واسمع.','…هل سمعت شيئًا؟ هذا ما أقصده. نقنوق كان يغنّي للفطر كل ليلة. الليلة فتح فمه ولم يخرج صوت.','هناك من يمشي في الضباب ويجمع الأصوات. ومنها صوتك أنت. لهذا لا يخرج منك إلا صفير.','خذ هذه القوقعة. تركها البحر عندنا قبل أن ينسانا. انفخ فيها ما في قلبك، فيسمعه الوحوش كلامًا.','ليست صوتك. هي صوت مُعار حتى تجده. الدرب الجنوبي ينزل إلى مستنقع الصدى.'];
const HASA_END=['قل لي شيئًا. أي شيء. أريد أن أسمعه بأذني.','…هكذا إذًا صوتك. فيه وادٍ، وفيه تعب، وفيه ضحكة صغيرة لم تخرج بعد.','النار سمعتك أيضًا. انظر، كبرت وحدها! نقدر الآن أن نرفع كل شيء درجة أخرى.','لكن يا بني… قف هنا. انظر خلفك والنار أمامك. ماذا ينقص؟','ليس لك ظلّ. وصيّاد مرّ أمس قال إنه رأى ظلًّا يمشي وحده على هضبة الظهيرة السوداء… وله شكل إنسان.'];
{const L0=ELDER.linesFn,M0=ELDER.mark,S0=ELDER.onSaid,Fl=()=>P.flags;
  ELDER.linesFn=()=>!Fl().m_elder2?L0():!F11('told')?HASA_11:P.flags.c11boss?(F11('end')?['صوتك يصل إلى السور الآن. حتى هدّاب صار يردّ عليك من فوقه.','حين تستعد، نتكلم عن ذلك الظلّ.']:HASA_END):F11('amb')&&!townLv('embassy')?['ضفدعة بوشاح تقول إنها سفيرة، وتسأل عن سرير من طحلب.','ابنِ لها السفارة في جنوب شرق الساحة. لم يزرنا سفير منذ… لم يزرنا سفير قط.']:['الدرب الجنوبي، ثم المستنقع. والقوقعة معك.','إن رأيت وحشًا يبكي فلا تسبقه بمخالبك.'];
  ELDER.mark=()=>isMon()&&Fl().m_elder2&&(!F11('told')||P.flags.c11boss&&!F11('end'))?'!':M0();
  ELDER.onSaid=l=>{
    if(l===HASA_11&&!F11('told')){P.flags.m11_told=1;P.inv.conch=1;SFX.play('itemGet');
      openCard('الفصل الحادي عشر','صوت بلا فم','في قرية المنسيّين ليلة بلا غناء.<br>والدرب الجنوبي ينزل إلى مستنقع يبتلع الأصوات.',()=>{notify('معك القوقعة<small>صار في المعارك زر «حديث»: تُقنع الوحش بدل أن تقاتله</small>',5);notify('مهمة: مستنقع الصدى<small>من الدرب الجنوبي في القرية</small>',3.6);});}
    else if(l===HASA_END&&!F11('end')){P.flags.m11_end=1;monSpark(20);SFX.play('fanfare');notify('النار الكبرى تكبر درجة أخرى<small>+٢٠ شرر. والمباني معها</small>',4.4);notify('يتبع: الفصل الثاني عشر، ظلّ يمشي وحده',4);}
    else S0(l);};
  const nq=VILLAGERS_M.find(n=>n.id==='m_naqnooq'),N0=nq.linesFn;nq.linesFn=()=>P.flags.c11boss?['قرررررر! سمعتَ؟ سمعتَ؟ هذه لي!','الفطر نام أسبوعًا من غير غناء. الليلة أعوّضه.']:P.flags.m_elder2?['(يفتح فمه للأغنية… ثم يغلقه، ويشير إلى الجنوب.)']:N0();
  const tw=VILLAGERS_M.find(n=>n.id==='m_twig'),T0=tw.linesFn;tw.linesFn=()=>P.flags.c11boss?['قل «شوكة» بصوتك! قلها! قلها مرة ثانية!','اسمي صار أجمل. أقسم أنه صار أجمل.']:T0();}

/* =========================================================
   A FACE HE LOVES, IN THE WRONG PLACE
   ========================================================= */
const FAKE_1=['ناصر! أخيرًا وجدتك!','نزلت من النافورة وحدي. تعبت كثيرًا. تعال، أعطني يدك.','أعطني أيضًا تلك القوقعة. ثقيلة عليك… يا بطل.','يا بطل؟ عائشة لم تقلها قط. وعائشة وعدت أن تبقى عند النافورة، وهي لا تخلف وعدًا.','…أوه. حفظت الصوت والوشاح والخطوة. ونسيت الوعد.'];
const FAKE=areaNpc('m_fake','عائشة','m_deep',930,470,null,{dir:'left',shown:()=>F11('emb')&&!F11('mock'),lines:FAKE_1,mark:()=>isMon()?'!':null,
  onSaid(){if(F11('mock'))return;setTimeout(()=>{MON_RUN={kind:'cage',flag:'m11_mock',after:()=>{monSpark(10);SFX.play('fanfare');
    notify(F11('friend')?'المقلّد صديقك الآن<small>سبقك إلى قرية المنسيّين. +١٠ شرر</small>':'سقط القناع الأخير<small>+١٠ شرر</small>',4.4);notify('القيثارة شرقًا، أمام المسرح<small>المسها، ثم أعد اللحن على الأحجار</small>',4);}};startEncounter({types:['ghmimic'],arena:'mon'});},250);}});
FAKE.look=LOOKS.aisha;LAZY_M.push(FAKE);
REPLIES[FAKE_1[0]]=[['hero','(بالقوقعة) عائشة؟! كيف وصلتِ إلى هنا؟']];
REPLIES[HASA_11[0]]=[['hero','…']];
REPLIES[HASA_11[4]]=[['hero','(تنفخ في القوقعة، فيخرج منها) شـ… شكرًا.']];
REPLIES[ECHO_1[1]]=[['hero','(بالقوقعة) لماذا رحل الصوت؟']];
REPLIES[GIL_JARS[3]]=[['hero','(بالقوقعة) لا أطلب جسرًا. أطلب صوتي.']];
REPLIES[HASA_END[0]]=[['hero','أنا هنا يا شيخ حصى. أنا ناصر، من عين الوادي.']];
REPLIES[HASA_END[4]]=[['hero','…هذا ظلّي أنا.']];
Object.assign(TOPICS,{
  m_gilgil:[['من هي المغنّية؟',['كانت تغنّي للقوافل عند العين القديمة. كل ليلة أغنية، ولا تعيد واحدة.','ثم تغيّر الطريق، ولم تعد القوافل تمرّ. فغنّت للماء، ثم سكتت.'],()=>sung()],['هل كل أهل المستنقع معكم؟',['قررر، لا. لكن الجائع إن شبع صار جارًا.'],()=>sung()]],
  m_elder:[['من أين جاءت القوقعة؟',['طفلة وضعتها على باب بيتي وقالت: اسمع البحر يا تمثال. فسمعته أربعين سنة.'],()=>F11('told')]],
  m_sada:[['ألا تتعب من التكرار؟',['التكرار؟… التكرار ليس متعبًا. المتعب أن لا يتكلم أحد… أحد.'],()=>F11('talk')]],
  m_hakim:[['كيف تعرف ما يحتاجه الوحش؟',['الخائف طمئنه، والغاضب اعتذر له، والحزين اسمع له.','والفضولي احكِ له حكاية. أما المغرور فامدحه وامضِ. ثلاثة أرباع المستنقع مغرورون.'],()=>sung()]]});

/* ---------- the pool, when he has a voice to put into it ---------- */
const MIR_HUSH=['الماء يهتز قبل أن تصل. عائشة عند النافورة، تحرّك شفتيها… ولا تسمعها.','ترفع القوقعة وتنفخ. عائشة تلتفت فجأة: «ناصر؟ هل هذا بحر؟»'],
  MIR_VOICE=['تنحني فوق الماء، وتقول بصوتك أنت: «عائشة. أنا هنا.»','يقع المغزل من يدها في الجهة الأخرى.','عائشة: «قلها مرة ثانية.»','ناصر: «أنا هنا. وأسمعك.»','عائشة: «كنت أحكي للماء كل ليلة ولا يردّ. الليلة ردّ. ابقَ قليلًا… قل أي شيء. قل لي ماذا أكلت.»','ناصر: «فطرًا.» عائشة: «فطرًا فقط؟!» وتضحكان حتى تهدأ البركة.'];
const marshMirror=()=>P.flags.c11boss&&!F11('mirv')?MIR_VOICE:F11('told')&&!P.flags.c11boss&&!F11('mirh')&&P.flags.m_mir2?MIR_HUSH:null;
function marshMirrorSaid(l){if(l===MIR_HUSH)P.flags.m11_mirh=1;else if(l===MIR_VOICE){P.flags.m11_mirv=1;monSpark(10);SFX.play('levelUp');notify('سمعتك عائشة<small>+١٠ شرر. انظر في الماء مرة أخرى لتعود في الحلم</small>',4);}}

/* =========================================================
   THE END OF THE CHAPTER
   ========================================================= */
function monVoiceWon(){P.flags.c11boss=1;P.inv.myvoice=1;P.inv.reed=(P.inv.reed||0)+10;P.inv.bstone=(P.inv.bstone||0)+6;
  return F11('sang')?' آخر صوت يخرج من حول عنقها يدور حولك، ثم يدخل صدرك كنَفَس بارد.':' تنكسر حبّات الضوء كلها، وتطير الأصوات. واحد منها يعرف الطريق إليك.';}
function marshEnd(){monSkin();P.hp=null;P.mp=null;healPets();updateHud(false);
  openCard('الفصل الحادي عشر','«أنا هنا»',(F11('sang')?'لم تهزمها. سمعتها. ومشت خلفك إلى القرية تحمل لحنًا صغيرًا هو لها.':'عادت الأصوات إلى أصحابها، وبقي المسرح ساكتًا.')+'<br>وعاد إليك صوتك.<br>يتبع: الفصل الثاني عشر، ظلّ يمشي وحده',
    ()=>{notify('عاد صوتك<small>في فرع «اللسان» تُفتح الآن «صرخة الوادي»</small>',4.6);notify('عد إلى الشيخ حصى<small>وإلى بركة المرآة، فهناك من ينتظر أن يسمعك</small>',4.6);});}
const marshQuest=()=>{const F=P.flags;return [[F11('told'),'كلّم الشيخ حصى: سُرقت أصوات القرية'],[F11('sada'),'انزل من الدرب الجنوبي إلى مستنقع الصدى'],[F11('talk'),'حدّث مالك الحزين بدل أن تقاتله'],[F11('chief'),'اعثر على قرية النقيق شرق المستنقع'],[sung(),`أعد جرار الأصوات الثلاث إلى الزعيم جلجل (${AR(jarsN())} من ٣)`],[F11('emb'),'ابنِ السفارة في قريتك'],[F11('mock'),'من ينادي بصوت عائشة في المستنقع العميق؟'],[F11('song'),'أعد لحن القيثارة على الأحجار الأربعة'],[F.c11boss,'استرد صوتك من المغنّية الخرساء'],[F11('end'),'عد إلى الشيخ حصى']];};
function marshTick(){if(F11('amb')&&!F11('emb')&&townLv('embassy')){P.flags.m11_emb=1;SFX.play('fanfare');monSpark(8);notify('افتُتحت السفارة<small>+٨ شرر. عد إلى الزعيم جلجل، فالجسر الشرقي مفتوح لك</small>',4.8);saveGame();}}
