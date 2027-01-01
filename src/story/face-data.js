// الفصل التاسع عشر، البيانات: من بلا وجوه، وصاحب الوجوه بأشكاله الثلاثة، ونداء الحلفاء، وهيئة الوحش التي تبقى لناصر بعد عودته
'use strict';

const F19=k=>!!P.flags['m19_'+k];
Object.assign(PG,{husk:{body:'#8a80b8',dark:'#3c3658',belly:'#f4ecf2',eye:'#ffffff'},tear:{body:'#bfe4ff',light:'#f4fbff',core:'90,160,230',glow:'190,230,255',eye:'#2a4a9a'},lostwall:{body:'#e6d8c0',dark:'#8a7460',light:'#fff6e0',core:'255,190,110',glow:'255,220,160',eye:'#ffb04a'},
  pale:{body:'#efe6f4',dark:'#8a78b0',belly:'#ffffff',mane:'#c8b8e8',eye:'#d83a6a'},whisp:{body:'#f2e4ee',dark:'#8a6aa0',wing:'#e0c8e8',belly:'#ffffff',eye:'#d83a6a'}});
{const keep=BEAST_ORDER.slice(),W=(id,o)=>{makeMonster(id,Object.assign({extra:{gold:0}},o));ENEMIES[id].sparks=o.sparks||1+Math.floor(o.lv/4);MON_WILD.push(id);};
  W('ghhusk',{name:'مَن بلا وجه',art:'husk',pal:PG.husk,opt:{scale:.95},lv:38,role:'tank',hpK:1.55,weak:'voice',move:['يدان تبحثان',.35,1.5],drop:['facedust',1]});
  W('ghpile',{name:'كومة أقنعة',art:'maskling',pal:{body:'#f0c060',eye:'#0c0a20'},opt:{scale:.95},lv:38,role:'swift',hpK:1.5,weak:'phys',move:['ثلاث ضحكات',.38,1.5],drop:['facedust',1]});
  W('ghtear',{name:'دمعة معلّقة',art:'spirit',pal:PG.tear,opt:{},lv:39,role:'caster',fly:true,hpK:1.45,weak:'sand',ai:'magic',move:['ملح',.45,1.05],drop:['facedust',.7]});
  W('ghwall',{name:'جدار تائه',art:'elemental',pal:PG.lostwall,opt:{},lv:39,role:'tank',hpK:1.6,weak:'fire',move:['باب يُغلق في وجهك',.35,1.6],drop:['facedust',.8]});
  W('ghpale',{name:'كلب بلا صاحب',art:'beast',pal:PG.pale,opt:{},lv:40,role:'brute',hpK:1.5,weak:'fire',move:['ينتظر ثم يعضّ',.35,1.55],drop:['bone',1],extra:{gold:0,look:'wolf'}});
  W('ghmoan',{name:'طائر النداء',art:'flyer',pal:PG.whisp,opt:{},lv:40,role:'swift',fly:true,hpK:1.45,weak:'phys',ai:'sleep',move:['ينادي باسم خطأ',.35,1.1],drop:['facedust',.7]});
  // the Lord of Faces: under a thousand masks the face he loved, and under that one his own
  const base={name:'صاحب الوجوه',art:'facelord',pal:{body:'#4a3a82',light:'#c8a0ff'},opt:{scale:.74},lv:42,boss:true,hpK:6.4,weak:'voice',sparks:260,extra:{gold:0},
    intro:['عباءة بطول برج، كلها وجوه. وجوه تضحك، ووجوه تبكي، وكل وجه كان لأحد.','«ناصر. ناصر. ناصر.» يقولها بأصوات كثيرة. «أجمل وجه عندي. ألبسه تحتها كلها، كي لا يراه غيري.»'],
    moves:{hit:{name:'صفعة من أربع أيدٍ',k:1.65},big:{name:'مطر الأقنعة',k:1.45,fx:'frost',sfx:'bossIntro',say:'ينفض عباءته، فتنهمر الأقنعة عليكم، وكل قناع يصرخ باسمه!'},every:4,shift:true,mask:true,
      rage:'يرتجف الوجه الذي يلبسه. وجهك أنت. «لماذا لا يثبت عليّ؟ أنا أحبّه أكثر منك!» صار يسمعك. كلّمه.'},
    peace:{flag:'m19_named',yes:'تسقط عشرون قناعًا دفعة واحدة، ولا ينحني ليجمعها.',no:'«كلهم يقولون هذا!» ويلبس قناعًا آخر بسرعة.',end:'«خاطر.» يقولها بعدك ببطء، كأنه يتذوقها. «خاطر… كانت تناديني هكذا من آخر الفلج.» تسقط العباءة وحدها. يقف أمامك رجل عجوز حافي القدمين، ويمدّ إليك وجهك بكلتا يديه.'},
    talk:[{line:'«لبستُ ألف وجه. ضحكوا لهذا، وخافوا من هذا. ولم يسألني أحد منهم السؤال الصغير.»',o:['من أنت؟ أنا أسألك الآن.','أنت لصّ. هذا أنت.','لا وقت للأسئلة. أعطني وجهي.']},
      {line:'«دققتُ على بابنا. فتحت امرأة لا أعرفها، وقالت: لا يوجد عندنا أحد بهذا الاسم. وأغلقت. كان ضوء المطبخ جميلًا.»',o:['كانت هناك طفلة بضفيرتين تعدّ الخطوات كل ليلة. لم تنسك.','كان عليك أن تكسر الباب.','الناس ينسون. هذا يحدث.']},
      {line:'«جمعتُ كل أسماء الدنيا لأجد اسمي بينها. جرّبتها واحدًا واحدًا أمام الماء. هل… تعرفه أنت؟»',o:['خاطر.','سالم.','ليس لك اسم.']}],
    fall:'تنفتح العباءة، وتطير الوجوه كلها في وقت واحد، مثل حمام أفزعه باب. ولا يبقى في الوسط أحد…',
    onWin:()=>lordWon(),after:()=>lordEnd()};
  W('ghlord',base);
  for(const [id,art,pal,opt,mv] of [
    ['ghlord2','faceless',ENEMIES.ghface.pal,{scale:1.06,face:1},{hit:{name:'يدك أنت',k:1.7},copy:true,says:'تنشقّ العباءة من فوق إلى تحت. تحتها ولد بقامتك ووشاحك، وعلى رأسه وجهك. «أليس أجمل عليّ؟»'}],
    ['ghlord3','khatir',{body:'#efe8dc',light:'#ffe0b0'},{scale:1.02},{hit:{name:'يد ترتجف',k:.95},every:99,mask:false,plead:true,says:'يسقط وجهك من وجهه. تحته رجل عجوز، حافي القدمين، يضمّ قناعًا مكسورًا إلى صدره. «لا تنظر. أرجوك. لا يوجد أحد هنا.»'}]]){
    makeMonster(id,Object.assign({},base,{art,pal,opt,moves:Object.assign({},base.moves,mv)}));ENEMIES[id].sparks=260;MON_SKINS.push(id);}
  BEAST_ORDER.length=0;BEAST_ORDER.push(...keep);}
const SHIFT19=[[.64,'ghlord2'],[.24,'ghlord3']];
// a mask pressed on him: until it comes off he is not quite himself
async function maskAct(e){
  if(e.turn%5!==2||!alive('hero'))return false;e.actT=time;SFX.play('mystic');
  if(hasNode('t10')){popup(B.hx,B.hy-86,'لا يثبت','#ffe08a');await say('يضغط قناعًا على وجهك… فينزلق ويسقط. «أعرف من أنا.»',1200);return true;}
  B.mask=3;fx('flash',0,0);popup(B.hx,B.hy-86,'قناع!','#ff9ad0');await say('يضغط على وجهك قناعًا ليس لك! ضربتك تضعف إلى النصف. «تكوّر» لتنزعه.',1500);return true;
}
async function pleadAct(e){
  if(e.turn%2)return false;e.actT=time;
  await say(['«كنت سأرجعها. كلها. في يوم ما.»','«هل بيتكم فيه ضوء الآن؟»','«اضرب إن أردت. لن يعرف أحد. لا أحد يعرف أنني هنا.»'][Math.floor(e.turn/2)%3],1300);return true;
}

MON_RES.push(['facedust','غبار وجوه']);
Object.assign(ITEMS,{facedust:{name:'غبار الوجوه',icon:'gem',col:'#ffd0e8',mat:true,desc:'ما يبقى من القناع حين يسقط. فيه لمعة ضحكات قديمة.'},
  myface:{name:'وجهي',key:true,icon:'heart',col:'#ffd98a',desc:'عاشر ما استردّ ناصر، وآخره. فيه خدش صغير من حجر عند الفلج، وعمره سبع سنين.'},
  lastweave:{name:'السجادة المكتملة',key:true,icon:'scarf',col:'#ff9ab8',desc:'نسجتها عائشة بألوان الوادي، وفي طرفها غرزة أخيرة من خيط فضّي لا يباع في أي سوق.'},
  mumbread:{name:'خبز أمي',use:'hp',amount:9999,icon:'sweets',col:'#e8b86a',desc:'يعيد الصحة كلها. ما زال دافئًا، ولا أحد يعرف كيف.'}});

TREE.push(
  {id:'f11',br:'fang',ch:19,x:0,y:10,cost:280,req:['f10'],name:'ناب يعرف صاحبه',icon:'sword',desc:'أقوى ضربة في الغبش على عدو واحد.',ab:{mp:34,target:'one',gen:{strike:3.4}}},
  {id:'r10',br:'rock',ch:19,x:1,y:11,cost:260,req:['r9'],name:'باب لا يُكسر',icon:'shield',desc:'الصحة +٩٠ والدفاع +٢٢.',bonus:{hp:90,def:22}},
  {id:'p10',br:'pack',ch:19,x:5,y:11,cost:260,req:['p9'],name:'كلنا هنا',icon:'heart',desc:'نداء الحلفاء يأتي كل جولتين بدل ثلاث، في معركة صاحب الوجوه.'},
  {id:'w11',br:'wing',ch:19,x:6,y:10,cost:270,req:['w10'],name:'ريح الأقنعة',icon:'wind',desc:'تضرب كل الأعداء ضربة ونصفًا.',ab:{mp:38,target:'all',gen:{strikeAll:1.5}}},
  {id:'t10',br:'tongue',ch:19,x:7,y:9,cost:240,req:['t9'],name:'أعرف من أنا',icon:'honey',desc:'لا يثبت على وجهك قناع. والحكمة +٢٠.',bonus:{wis:20}},
  {id:'c12',br:'core',ch:19,need:'c19boss',x:3,y:11,cost:320,req:['c11'],name:'الوجهان',icon:'gem',desc:'كل خصائصك +١٠٪. و«هيئة الوحش» في عالمك تدوم جولتين زيادة.'});
for(const n of TREE)if(n.ab&&!ABILITIES.some(a=>a.node===n.id))ABILITIES.push(Object.assign({id:'m_'+n.id,node:n.id,mon:true,type:'skill',lv:1,name:n.name,icon:n.icon,desc:n.desc},n.ab));
TOWN.push({id:'majlis',flag:'m19_w',name:'مجلس الحلفاء',icon:'honey',col:'#ffd98a',x:300,y:430,c:{facedust:6,bone:8,moss:8},eff:l=>l?`نداء الحلفاء أقوى +${AR(l*15)}٪${l>2?'، ويمشي معك أربعة':''}`:'بيت يجتمع فيه كل من صالحتَهم، ليأتوا حين تناديهم'});
TREATY.push({id:'nofaces',name:'مَن بلا وجوه',lv:5,n:8,types:['ghhusk','ghpile','ghtear','ghwall','ghpale','ghmoan'],give:'كل خصائصك +٦',b:{atk:6,def:6,agi:6,wis:6,luk:6},gift:'ghpile'});
Object.assign(MON_SAY,{
  ghhusk:[['sad','عفوًا… هل رأيتني في مكان ما؟ أي مكان؟'],['fear','لا تلمس وجهي! …آه. صحيح. لا يوجد.']],
  ghpile:[['proud','نحن ثلاثة! أنا الذي يضحك، وهذا الذي يبكي، وذاك لا نعرف ما به!'],['curious','أيّنا أنت؟ جرّب واحدًا! جرّب! مقاس واحد للجميع!']],
  ghtear:[['sad','كنت سأنزل. ثم مسحها بكُمّه بسرعة لأن أحدًا دخل.'],['proud','أنا دمعة فرح! …أظن. مضى وقت طويل.']],
  ghwall:[['sad','كان على ظهري صورة. وكان على وجهي خدوش تقيس طول طفل.'],['anger','لا أحد يمرّ! من مرّ آخر مرة لم يرجع!']],
  ghpale:[['fear','قال: انتظر هنا. …هل أنت هو؟ رائحتك ليست رائحته.'],['anger','ابتعد عن الباب! هو سيأتي من هذا الباب!']],
  ghmoan:[['curious','سالم؟ راشد؟ هلال؟ لا؟ انتظر، عندي أسماء أخرى!'],['sad','أنادي وأنادي. الصدى وحده يردّ، وهو مؤدّب فقط.']]});

/* =========================================================
   THE CALL: those he made peace with come back, one at a time, when he faces the last of them
   ========================================================= */
const allyHit=(k,el)=>async()=>{const e=aliveEnemies()[0];if(!e)return 0;const d=Math.round(await magicHit(e,(stat('atk')+stat('wis'))*k*callK()+20,el||'frost'));return d;};
const callK=()=>1+.15*townLv('majlis');
const ALLIES=[
  {id:'hasa',name:'الشيخ حصى',pic:'ghecho',what:'درع على الجميع',say:'«حارس الباب لا يترك الباب.» يقف حصى أمامكم كلكم، ولا يتحرك.',go(){B.palm=3;B.weave=3;fx('palm',B.hx,B.hy);}},
  {id:'lamaa',name:'لمعة',pic:'ghwisp',what:'طاقة ونور',say:'«أنا قبس صغير لا أقدر على شيء؟» تضيء لمعة حتى يغمض هو عينيه كلها.',go(){for(const id of members())if(alive(id))setMP(id,mMP(id)+mStat(id,'mp')*.45*callK());B.mask=0;}},
  {id:'naq',name:'نقنوق',pic:'frog',what:'شفاء للجميع',say:'«قرررر!» يرمي نقنوق فطرًا مطبوخًا في كل اتجاه. بعضه يصل إلى الأفواه.',go(){for(const id of [...members(),...petsUp()])if(alive(id)){const b=mHP(id);setHP(id,b+mStat(id,'hp')*.34*callK());healPop(id,mHP(id)-b);}}},
  {id:'diva',flag:'m11_sang',name:'المغنّية',pic:'ghdiva',what:'لحن يجرح ويحرّر',say:'تفتح المغنّية فمها. هذه المرة يخرج صوتها هي، وتهتزّ الأقنعة كلها.',hit:allyHit(1.5,'voice'),go(){B.mute=0;B.mask=0;}},
  {id:'self',flag:'m12_one',name:'ظلّ ناصر',pic:'ghself',what:'ضربة من الخلف',say:'«تأخرتَ في مناداتي.» ينزل ظلّك من الجدار خلفه.',hit:allyHit(2)},
  {id:'hoard',flag:'m13_gave',name:'تاجر الذكريات',pic:'ghhoard',what:'يأخذ غضبه',say:'«أشتري منك هذا الغضب. بكم؟ …مجانًا؟ يا لك من زبون.»',go(){for(const e of aliveEnemies())e.atkK=1;},hit:allyHit(.9)},
  {id:'queen',flag:'m14_gave',name:'ملكة الأنياب',pic:'ghqueen',what:'عضّة هائلة',say:'«القطيع لا يترك أحدًا وحده.» تقفز الملكة من فوق رأسك.',hit:allyHit(2.3)},
  {id:'watch',flag:'m15_slept',name:'الساهر',pic:'ghwatcher',what:'نومة قصيرة',say:'يتثاءب الساهر. تثاؤبه مُعدٍ… وينعس صاحب الوجوه بعينيه كلها.',go(){for(const e of aliveEnemies())e.stun=1;}},
  {id:'lethe',flag:'m16_clay',name:'حيّة النسيان',pic:'ghlethe',what:'تغسل وتشفي',say:'«انسَ الألم. الألم فقط.» تلتفّ الحيّة حولكم دائرة من ماء.',go(){for(const id of members())if(alive(id)){B.st[id].poison=B.st[id].sleep=0;const b=mHP(id);setHP(id,b+mStat(id,'hp')*.25*callK());healPop(id,mHP(id)-b);}},hit:allyHit(.9)},
  {id:'throne',flag:'m17_seat',name:'العرش الصغير',pic:'ghthrone',what:'غضبتك تمتلئ',say:'«اجلس لحظة. لحظة فقط.» تجلس، وتقوم وأنت ممتلئ.',go(){P.gauge=100;}},
  {id:'twin',flag:'m18_twin',name:'الخيال',pic:'ghface',what:'يضرب وجهه بوجهه',say:'يقف خيالك بجانبك، ويرفع يده كما ترفعها. ضربة واحدة من جهتين.',hit:async()=>{const e=aliveEnemies()[0];return allyHit(e&&e.d.art==='faceless'?3:1.8)();}}];
const callable19=()=>ALLIES.filter(a=>!a.flag||P.flags[a.flag]),allySlots=()=>townLv('majlis')>2?4:3;
const allyPicked=()=>{const L=(P.mon.allies||[]).filter(id=>callable19().some(a=>a.id===id)).slice(0,allySlots());return L.map(id=>ALLIES.find(a=>a.id===id));};
async function allyCall(){   // true when the call ended the fight
  if(!isMon()||!B||B.bossType!=='ghlord')return false;const ev=hasNode('p10')?2:3;if(B.round%ev!==1||B.round<2)return false;
  const L=allyPicked(),a=L[B.called||0];if(!a)return false;B.called=(B.called||0)+1;SFX.play('special');fx('summon',B.hx-60,B.hy-20);shake(5,.4);popup(B.hx-40,B.hy-104,a.name,'#ffe08a');await say(a.say,1500);if(!B)return false;
  if(a.go)a.go();renderParty();if(a.hit){const d=await a.hit();if(!B)return false;await say(`${a.name}: ${AR(d)} ضررًا.`,750);for(const e of B.enemies)await killCheck(e);return checkEnd();}return false;
}

/* =========================================================
   WHAT STAYS WITH HIM: a man who can put the beast on, in a fight or in the street
   ========================================================= */
ABILITIES.push({id:'beastform',type:'skill',flag:'m19_home',name:'هيئة الوحش',mp:16,lv:1,target:'self',icon:'flame',gen:{beast:1},desc:'تلبس هيئتك من الغبش بضع جولات: قوتك ودفاعك ورشاقتك وحكمتك تزيد ٦٠٪، وتعود إليك خُمس صحتك.'});
const beastRounds=()=>P.mon&&P.mon.nodes.c12?6:4;
const beastK=k=>B&&B.beast>0&&!isMon()&&k!=='hp'&&k!=='mp'?1.6:1;
// how he looks as he walks: a beast in Ghabash, himself again from the moment the face is his until he is home, and after that whatever he likes
const beastLook=()=>isMon()?!(P.flags.c19boss&&!P.flags.m19_home):!!(P.mon&&P.mon.wear&&P.flags.m19_home);
async function beastAct(){
  if(typeof monLoad==='function')monLoad([P.mon.form]);anim('hero','cast');SFX.play('growl');await wait(260);if(!B)return;fx('flash',0,0);shake(9,.6);SFX.play('special');B.beast=beastRounds()+1;
  const b=curHP();setHP('hero',b+stat('hp')*.2);healPop('hero',curHP()-b);renderParty();await say(`ينادي ناصر ما في داخله… ويقف مكانه «${FORMS[P.mon.form].name}»!`,1300);
}
function beastEnd(){if(!B||!(B.beast>0))return;if(--B.beast===0){fx('flash',0,0);SFX.play('mystic');popup(B.hx,B.hy-86,'عاد ناصر','#ffe08a');}}
function beastWear(on){P.mon.wear=on?1:0;SFX.play(on?'growl':'mystic');if(on&&typeof monLoad==='function')monLoad([P.mon.form]);saveGame();notify(on?`لبستَ هيئة «${FORMS[P.mon.form].name}»<small>تدخل كل معركة بهيئتك جولتين</small>`:'عدتَ إلى شكلك',3.2);}
