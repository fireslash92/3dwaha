// الفصل السابع عشر، البيانات: سكان المدينة القديمة، والهيئات الخامسة، ومجلس المدينة وقراراته، وتاج العرش، وقلب ناصر
'use strict';

Object.assign(PG,{gutter:{body:'#7a7488',wing:'#5a5470',belly:'#b8b0c0',eye:'#ffd27a',beak:'#d8cfc8',dark:'#3a3448'},rope:{body:'#a8283a',dark:'#4a0e1e',belly:'#ffd27a',eye:'#fff0c0'},page:{body:'#6a5a98',dark:'#2a2148',trim:'#ffcf5a',skin:'#d8cfe8',head:'#1e1838',weapon:'#ffd27a',shield:'#a8283a'},
  kingf:{body:'#4a3a6a',dark:'#1e1838',belly:'#c8b8e8',eye:'#ffcf5a'},coin:{body:'#ffb83a',dark:'#7a4a16',light:'#fff0a8',belly:'#ffe08a',eye:'#d8304a'}});
{const keep=BEAST_ORDER.slice(),W=(id,o)=>{makeMonster(id,Object.assign({extra:{gold:0}},o));ENEMIES[id].sparks=o.sparks||1+Math.floor(o.lv/4);MON_WILD.push(id);},P_LION={body:'#d8cfc8',dark:'#5a5470',eye:'#ffd27a'};
  W('ghstat',{name:'تمثال متيقّظ',art:'slion',pal:P_LION,opt:{scale:.9},lv:33,role:'tank',hpK:1.6,weak:'sand',resist:'phys',move:['ضربة الرخام',.35,1.5],drop:['marble',1]});
  W('ghpage',{name:'وصيف بلا سيّد',art:'warrior',pal:PG.page,opt:{},lv:33,role:'brute',hpK:1.45,weak:'fire',move:['انحناءة وطعنة',.35,1.55],drop:['marble',.7]});
  W('ghlamp',{name:'سراج الردهة',art:'spirit',pal:{core:'255,224,150',glow:'230,120,60',eye:'#4a1a0e'},opt:{},lv:33,role:'caster',fly:true,hpK:1.4,weak:'sand',resist:'fire',ai:'magic',move:['لهب المراسم',.45,1],drop:['moss',1]});
  W('ghgutter',{name:'غرغول الميزاب',art:'flyer',pal:PG.gutter,opt:{bat:true},lv:34,role:'swift',fly:true,hpK:1.4,weak:'sand',move:['انقضاض من السطح',.35,1.6],drop:['bstone',1]});
  W('ghrope',{name:'حبل الستارة',art:'snake',pal:PG.rope,opt:{},lv:34,role:'swift',hpK:1.4,weak:'fire',ai:'poison',move:['عقدة حرير',.4,1.05],drop:['marble',.6],extra:{gold:0,look:'snake'}});
  W('ghcoin',{name:'خنفس الخزانة',art:'scarab',pal:PG.coin,opt:{},lv:34,role:'tank',hpK:1.5,weak:'fire',resist:'phys',move:['تدحرج الذهب',.35,1.5],drop:['marble',1]});
  W('ghkingf',{name:'طيف ملك الناب',art:'beast',pal:PG.kingf,opt:{horns:'spike',mane:true,scale:1.45},lv:35,role:'brute',hpK:6,weak:'fire',move:['عواء التتويج',.35,1.5],drop:['marble',1],sfx:'growl',sparks:22,extra:{gold:0,tough:2}});
  W('ghlionk',{name:'حارس القاعة',art:'slion',pal:P_LION,opt:{scale:1.35},lv:36,role:'tank',hpK:6.2,weak:'sand',resist:'phys',move:['لا يمرّ أحد بلا تاج',.35,1.45],drop:['marble',1],sparks:26,extra:{gold:0,tough:2}});
  W('ghthrone',{name:'العرش',art:'throne',pal:{body:'#6a5a98',dark:'#1e1838',light:'#ffd27a',belly:'#ffd27a',eye:'#ff5a6a'},opt:{scale:1},lv:38,boss:true,hpK:3.3,weak:'phys',sparks:150,extra:{gold:0},
    intro:['قاعة تتّسع لألف ضيف، وكرسي واحد. تسمع قلبك يدقّ… لكن الصوت يأتي من هناك.','«تعبتَ. مشيتَ كثيرًا، وفقدتَ كثيرًا. اجلس. من يجلس عليّ لا يوجعه شيء بعدها أبدًا.»'],
    moves:{hit:{name:'قبضة المسند',k:1.25},big:{name:'مرسوم ملكي',k:1,fx:'fire',sfx:'bossIntro',say:'يدقّ العرش الأرض بقوائمه، فتركع القاعة كلها!'},every:4,crown:true,rage:'ينشقّ الذهب عن مسنده، وتحته خشب نخل قديم. «لا تنظر إلى هذا! أنا عرش! أنا دائمًا كنت عرشًا!» لعله يسمعك الآن.'},
    peace:{flag:'m17_seat',yes:'تسقط قطعة ذهب عن قوائمه، فتفوح رائحة سعف.',no:'تنبت له شوكة جديدة: «الملك لا يستأذن!»',end:'يتقشّر الذهب كله مرة واحدة. ويبقى في وسط القاعة كرسي صغير من خشب النخل، يصلح لأي أحد تعب. «هل… تجلس قليلًا؟ فقط لترتاح؟»'},
    talk:[{line:'«أربعون ملكًا جلسوا عليّ. كلهم أعطوني قلوبهم كي لا تؤلمهم. وكلهم صاروا حجرًا في الساحة. لماذا؟»',o:['لأن القلب لا يُعطى لكرسي. يُعطى لأحد.','لأنهم كانوا ضعفاء.','لا أعرف، أعطني قلبي فقط.']},
      {line:'«أنا أعرف كل أسماء الملوك. لكن هناك اسمًا قبلهم… رجل بيده منشار، يقول لي شيئًا. ماذا يقول؟»',o:['«هذا الكرسي لمن يتعب.» أظنه نجّارًا.','يقول: كن عرشًا عظيمًا.','لا يهم ما قاله نجّار.']},
      {line:'«إن لم يجلس عليّ ملك… فما أنا؟»',o:['كرسيّ. يجلس عليك طفل، ثم جدّة، ثم متعب. كلهم في يوم واحد.','لا شيء.','سأجلس أنا إذًا، وأصير ملكًا.']}],
    onWin:()=>throneWon(),after:()=>throneEnd()});
  BEAST_ORDER.length=0;BEAST_ORDER.push(...keep);}

Object.assign(ITEMS,{marble:{name:'رخام المدينة',icon:'stone',col:'#d8cfe8',mat:true,desc:'فيه عروق ذهب. رُمّم به ما انكسر، ولم يُخفَ الكسر.'},
  myheart:{name:'قلب ناصر',key:true,icon:'heart',col:'#ff6a7a',desc:'دقّة، ثم دقّة. ثامن ما استردّ مما ضاع. ما دام معه رفيق واقف، يعيد إليه النبض بعض صحته كل جولة.'}});

TREE.push(
  {id:'t8',br:'tongue',ch:17,x:7,y:7,cost:160,req:['t7'],name:'كلمة المجلس',icon:'honey',desc:'الحكمة +١٦ والحظ +١٠.',bonus:{wis:16,luk:10}},
  {id:'f9',br:'fang',ch:17,x:0,y:8,cost:200,req:['f8'],name:'نَفَس التنين',icon:'flame',desc:'قدرة: نار تغطي الساحة كلها (نار).',ab:{mp:30,target:'all',gen:{el:'fire',k:4,add:44,fx:'fire',sfx:'fire'}}},
  {id:'r8',br:'rock',ch:17,x:2,y:8,cost:180,req:['r7'],name:'صدر الجبل',icon:'shield',desc:'الصحة +٩٠ والدفاع +١٤.',bonus:{hp:90,def:14}},
  {id:'p8',br:'pack',ch:17,x:4,y:8,cost:180,req:['p7'],name:'مدينة خلفك',icon:'heart',desc:'رفاقك يضربون أقوى ٢٠٪.'},
  {id:'w9',br:'wing',ch:17,x:6,y:8,cost:200,req:['w8'],name:'مطر الريش',icon:'wind',desc:'قدرة: ريش من نار يصيب كل عدو بضربة كاملة.',ab:{mp:28,target:'all',gen:{strikeAll:1.75}}},
  {id:'c10',br:'core',ch:17,need:'c17boss',x:3,y:9,cost:230,req:['c9'],name:'قلب الملك',icon:'gem',desc:'كل خصائصك +٨٪، ونبض قلبك يعيد صحة أكثر.'});
for(const n of TREE)if(n.ab&&!ABILITIES.some(a=>a.node===n.id))ABILITIES.push(Object.assign({id:'m_'+n.id,node:n.id,mon:true,type:'skill',lv:1,name:n.name,icon:n.icon,desc:n.desc},n.ab));
TOWN.push({id:'hall',flag:'m17_k1',name:'مجلس المدينة',icon:'cup',col:'#ffd27a',x:1085,y:185,c:{marble:6,bstone:5,moss:5},eff:l=>l?`قرار جديد كل يوم، وأثره ${AR(Math.round(hallK(l)*100))}٪ من قوته`:'يجلس فيه الجميع ويقرّرون. لا ملك فيه'});
TREATY.push({id:'court',name:'أهل المدينة القديمة',lv:5,n:8,types:['ghstat','ghpage','ghlamp','ghgutter','ghrope','ghcoin'],give:'الدفاع +١٠ والصحة +٥٠',b:{def:10,hp:50},gift:'ghstat'});
Object.assign(MON_SAY,{
  ghstat:[['proud','أنا لا أتحرك. أنت الذي رمشت.'],['sad','كنت ملكًا. أظن. على رأسي شيء يثقل، فلا بد أنني كنت.']],
  ghpage:[['proud','المعذرة، هل لديك موعد مع جلالته؟ لا أحد لديه موعد. منذ قرون.'],['sad','أفرش السجادة كل صباح. لم يمشِ عليها أحد. أفرشها مع ذلك.']],
  ghlamp:[['curious','من أنت؟ قف تحت ضوئي. أوه! لك ظلّ! هذا نادر هنا.'],['fear','إن انطفأتُ فلن يعرف أحد أن في الردهة ردهة.']],
  ghgutter:[['anger','كان ماء المطر يخرج من فمي! كرامة؟ أي كرامة؟ انزل عن سطحي!'],['curious','أنت تمشي على الأرض؟ باختيارك؟']],
  ghrope:[['fear','أنا أمسك الستارة. إن تركتها سيرى الجميع أن القاعة فارغة.'],['anger','لا تشدّني! كلهم يشدّونني!']],
  ghcoin:[['proud','عندي ألف قطعة ذهب على ظهري! اشتريت بها… اشتريت بها…'],['sad','الذهب بارد في الليل. لا أحد يخبرك بهذا.']],
  ghkingf:[['proud','أنا أول من وضع التاج. وأول من لم يقدر أن ينزعه.'],['anger','اركع! أو لا تركع! لكن لا تتركني وحدي!']],
  ghlionk:[['proud','أربعون ملكًا مرّوا من هنا. لم يخرج أحد.'],['fear','لا تدخل يا بني. الداخل يخرج تمثالًا.']]});

/* =========================================================
   THE CROWN: the throne offers it in the middle of the fight. It makes him stronger, and alone
   ========================================================= */
async function crownAct(e){
  if(e.turn%5!==2||B.crown||!alive('hero'))return false;e.actT=time;B.crown=3;B.crownR=B.round;SFX.play('levelUp');fx('buff',B.hx,B.hy);popup(B.hx,B.hy-96,'تاج!','#ffcf5a');
  await say('ينزل التاج على رأسك. ضربتك أقوى النصف… لكن الملك يقاتل وحده، والتاج يشرب من صحتك. «تكوّر» ينزعه!',2000);return true;
}
async function crownRound(){   // the end of each round
  if(!B||!(B.crown>0)||B.crownR===B.round)return;
  if(!alive('hero')){B.crown=0;return;}
  if(B.m.hero.guard){B.crown=0;SFX.play('shield');popup(B.hx,B.hy-96,'نزعتَه','#8fe0d0');await say('تنفض رأسك، فيتدحرج التاج على الأرض. ويقترب منك رفاقك من جديد.',1100);return;}
  const last=--B.crown<1,d=Math.max(1,Math.round(stat('hp')*(last?.22:.08)));SFX.play(last?'crit':'hit');if(last)shake(8,.5);hurt('hero',d);
  await say(last?`يعضّ التاج رأسك ويسقط — ${AR(d)} ضررًا!`:`التاج ثقيل — ${AR(d)} ضررًا.`,last?1200:800);await fallenCheck('hero');
}
async function heartRound(){   // and his own heart, once it is back
  if(!B||!isMon()||!P.flags.c17boss||!alive('hero')||!petsUp().length||B.crown>0)return;const b=curHP(),m=stat('hp');if(b>=m)return;
  setHP('hero',Math.min(m,b+Math.round(m*(P.mon.nodes.c10?.07:.04))));healPop('hero',curHP()-b);renderParty();
}

/* =========================================================
   THE CITY DECIDES: one decree a day, and everyone had a seat when it was made
   ========================================================= */
const hallK=(l=townLv('hall'))=>.6+.2*l;
const DECREES=[
  {id:'harvest',name:'يوم الحصاد',icon:'sweets',col:'#b07ad8',eff:()=>`الآن: +${AR(Math.round(14*hallK()))} من كل مادة في القرية`},
  {id:'guard',name:'يوم الحراسة',icon:'shield',col:'#8a8ab0',eff:()=>`حتى الغد: الدفاع +${AR(Math.round(12*hallK()))}٪`},
  {id:'forge',name:'يوم الورشة',icon:'sword',col:'#ff8a5a',eff:()=>`حتى الغد: الهجوم +${AR(Math.round(10*hallK()))}٪`},
  {id:'sparks',name:'ليلة الشرر',icon:'gem',col:'#8fd0ff',eff:()=>`حتى الغد: شرر المعارك +${AR(Math.round(30*hallK()))}٪`}];
const decreeNow=()=>P.mon&&P.mon.decree&&P.mon.decree.day===dayNow()?P.mon.decree.id:null,decreeK=(id,v)=>P.mon&&townLv('hall')&&decreeNow()===id?1+v*hallK():1;
function setDecree(id){
  if(!P.flags.m17_city||!townLv('hall')||decreeNow()||!DECREES.some(d=>d.id===id))return false;P.mon.decree={id,day:dayNow()};
  if(id==='harvest')for(const r of ['moss','bone','bstone','shroom','marble'])P.inv[r]=(P.inv[r]||0)+Math.round(14*hallK());
  saveGame();return true;
}
function tabDecree(){
  if(!P.flags.m17_city)return '';const now=decreeNow();
  return `<h3 style="margin-top:14px">قرار اليوم</h3><p class="muted">${now?'اتفق المجلس. غدًا قرار جديد.':'يجلس الجميع في دائرة، ولا رأس لها. اختاروا قرارًا واحدًا كل يوم.'}</p><div class="skills tgrid">${DECREES.map(d=>`<div class="skill bld" style="--c:${d.col}">${icon(d.icon,d.col)}<div class="grow"><b>${d.name}</b><p class="muted">${d.eff()}</p>${now===d.id?'<span class="chip up">قرار اليوم</span>':now?'':`<button type="button" class="btn" data-decree="${d.id}">اتفقنا</button>`}</div></div>`).join('')}</div>`;
}
