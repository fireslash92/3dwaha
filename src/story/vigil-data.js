// الفصل الخامس عشر، البيانات: أهل السهر، وهدايا عائشة التي تصل من المرآة إلى المعركة، وعين الساهر المفتوحة
'use strict';

/* =========================================================
   THOSE WHO CANNOT SLEEP
   ========================================================= */
Object.assign(PG,{candle:{core:'255,214,130',glow:'255,150,60',eye:'#5a1a10'},lash:{core:'190,170,255',glow:'120,90,230',eye:'#1a1030'},vhound:{body:'#3a4070',dark:'#161a3a',belly:'#a8b4e8',eye:'#ffd23a'},vguard:{body:'#2a3470',light:'#ffd27a',dark:'#10163a',belly:'#dfe4ff',eye:'#ffd23a',cloth:'#3f56a8',metal:'#d8b070',trim:'#ffd27a',skin:'#9aa4d8',head:'#1a2050',weapon:'#ffe08a',shield:'#5a6ac8'},
  lampbug:{body:'#4a3a7a',light:'#ffe08a',dark:'#1e163e',belly:'#ffcf6a',eye:'#ffffff',wing:'#8a7ac8'}});
const P_OWL={body:'#8a78c0',dark:'#2c2450',light:'#f0e0f4',belly:'#f0e0f4',eye:'#ffcf3a'},P_MOTH={body:'#fbe8f4',dark:'#5a4ab0',light:'#ffe6b0',belly:'#e0a0e0',eye:'#6a3ab0'};
{const keep=BEAST_ORDER.slice(),W=(id,o)=>{makeMonster(id,Object.assign({extra:{gold:0}},o));ENEMIES[id].sparks=o.sparks||1+Math.floor(o.lv/4);MON_WILD.push(id);};
  W('ghowl',{name:'بومة الأرق',art:'vowl',pal:P_OWL,opt:{},lv:27,role:'tank',fly:true,hpK:1.5,weak:'fire',ai:'magic',move:['هو هو هو!',.4,1],drop:['moss',.9]});
  W('ghnoddy',{name:'فراشة النعاس',art:'vmoth',pal:P_MOTH,opt:{},lv:26,role:'caster',fly:true,hpK:1.35,weak:'fire',ai:'sleep',move:['غبار التثاؤب',.4,.8],drop:['dewcup',.5]});
  W('ghcandle',{name:'شمعة الليل الطويل',art:'elemental',pal:PG.candle,opt:{},lv:28,role:'caster',hpK:1.4,weak:'sand',resist:'fire',ai:'magic',move:['شمعة على وشك',.45,1.05],drop:['bstone',.8]});
  W('ghlash',{name:'هُدب تائه',art:'spirit',pal:PG.lash,opt:{},lv:27,role:'swift',fly:true,hpK:1.35,weak:'sand',ai:'drain',move:['رمشة خاطفة',.4,1.15],drop:['moss',.8]});
  W('ghvhound',{name:'كلب الحراسة',art:'beast',pal:PG.vhound,opt:{spikes:true},lv:29,role:'brute',hpK:1.5,weak:'fire',move:['نباح لا ينتهي',.35,1.55],drop:['bone',.9],sfx:'growl'});
  W('ghvguard',{name:'عسّاس البرج',art:'warrior',pal:PG.vguard,opt:{},lv:30,role:'tank',hpK:1.55,weak:'sand',resist:'phys',move:['ضربة النوبة',.3,1.5],drop:['bstone',.9]});
  W('ghlampbug',{name:'خنفساء القنديل',art:'scarab',pal:PG.lampbug,opt:{},lv:28,role:'tank',hpK:1.5,weak:'sand',resist:'fire',move:['وهج مفاجئ',.35,1.5],drop:['bstone',.8]});
  W('ghwarden',{name:'الحارسة حدقة',art:'vowl',pal:P_OWL,opt:{scale:1.5},lv:30,role:'brute',hpK:6.6,weak:'fire',move:['لا أحد ينام في نوبتي',.35,1.45],drop:['moss',1],sparks:22});
  W('ghwatcher',{name:'الساهر',art:'watcher',pal:{body:'#3f56a8',dark:'#10163a',light:'#ffd27a',belly:'#dfe4ff',eye:'#ffb43a'},opt:{scale:1.05},lv:32,boss:true,hpK:2.55,weak:'sand',sparks:120,extra:{gold:0},
    intro:['في أعلى البرج عين واحدة بحجم باب، وخطّافات من ذهب تمنعها من أن تنغلق. تدور نحوك ببطء.','«ناصر بن… لا يهم. رأيتك تسقط. رأيتك تزحف. رأيتك تبكي مرة، خلف الخيمة. أنا أرى كل شيء. لهذا لا يحدث شيء سيئ.»'],
    moves:{hit:{name:'عصا القنديل',k:1.3},big:{name:'نور بلا ليل',k:1,fx:'fire',sfx:'eMagic',say:'يرفع قنديله، فيصير الليل نهارًا أبيض بلا ظلال!'},every:4,stare:true,rage:'ترتجف الخطّافات، وتدمع العين. «أربعون سنة… لم أغمض… مرة واحدة!» لعله يسمعك الآن.'},
    peace:{flag:'m15_slept',yes:'يثقل الجفن، وينفتح أحد الخطّافات ويسقط.',no:'تشدّ الخطّافات العين أكثر: «لا! إن أغمضتُ يحدث!»',end:'تتساقط الخطّافات واحدًا بعد واحد. وينغلق الجفن الكبير، بهدوء، مثل باب بيت آخر الليل.'},
    talk:[{line:'«ليلة واحدة غلبني النوم. ليلة واحدة! وانطفأ الفنار، ولم ترجع القوارب.»',o:['كنتَ وحدك في النوبة. ما كان يجب أن تكون وحدك.','إذًا هو ذنبك.','كل الناس ينامون، ما المشكلة؟']},
      {line:'«أخذت نومهم كلهم حتى لا يخطئ أحد مثلي. أليس هذا… عدلًا؟»',o:['من لا ينام لا يرى جيدًا. انظر إلى عينك.','نعم، هذا عدل.','أنت وحش، لا أكثر.']},
      {line:'«وإن نمتُ الآن، من يمسك القنديل؟»',o:['أنا الليلة، وعائشة غدًا. ونوقظك حين يطلع الفجر.','لا أحد. أطفئه.','نم أولًا ثم نفكر.']}],
    onWin:()=>vigilWon(),after:()=>vigilEnd()});
  BEAST_ORDER.length=0;BEAST_ORDER.push(...keep);}

Object.assign(ITEMS,{mydream:{name:'نوم ناصر',key:true,icon:'heart',col:'#9ab8ff',desc:'خفيف كغيمة. سادس ما استردّ مما ضاع. حين يغلبه النعاس في المعركة يشفى وهو نائم.'},
  starmilk:{name:'حليب النجوم',use:'hp',amount:320,icon:'cup',col:'#cfe0ff',desc:'يعيد ٣٢٠ من الصحة. كانت أم عائشة تدفئه لها حين لا تنام.'}});
MON_CRAFT.push(['starmilk',1,{shroom:12,moss:5,reed:1},'m15_d1']);

TREE.push(
  {id:'w7',br:'wing',ch:15,x:6,y:6,cost:140,req:['w6'],name:'ريح الحلم',icon:'wind',desc:'قدرة: ريح بنفسجية تكنس الساحة كلها (رمل).',ab:{mp:24,target:'all',gen:{el:'sand',k:3.5,add:34,fx:'sand',sfx:'sand'}}},
  {id:'t7',br:'tongue',ch:15,x:7,y:6,cost:130,req:['t6'],name:'همس الوسادة',icon:'honey',desc:'الحكمة +١٤ والطاقة +٢٠.',bonus:{wis:14,mp:20}},
  {id:'r7',br:'rock',ch:15,x:2,y:7,cost:150,req:['r6'],name:'جمر لا ينام',icon:'flame',desc:'قدرة: كل ما في صدرك من جمر على عدو واحد (نار).',ab:{mp:24,target:'one',gen:{el:'fire',k:6,add:50,fx:'fire',sfx:'fire'}}},
  {id:'c8',br:'core',ch:15,need:'c15boss',x:3,y:7,cost:160,req:['c7'],name:'حلم مشترك',icon:'heart',desc:'يد عائشة تصل إليك كل جولتين، وهديتها أقوى ٢٥٪.'});
TOWN.push({id:'cradle',flag:'m15_link',name:'مهد النوم',icon:'heart',col:'#9ab8ff',x:475,y:810,c:{moss:8,shroom:10},eff:l=>l?`هدية عائشة أقوى ${AR(l*12)}٪، والطاقة +${AR(l*5)}`:'ينام فيه من نسي كيف ينام، ومنه تسمع عائشة أوضح'});
TREATY.push({id:'vigil',name:'أهل السهر',lv:5,n:8,types:['ghowl','ghnoddy','ghcandle','ghlash','ghvhound','ghvguard','ghlampbug'],give:'الحكمة +١٠ والدفاع +٦',b:{wis:10,def:6},gift:'ghowl'});
Object.assign(MON_SAY,{
  ghowl:[['curious','كم الساعة؟ لا تجب. كلما سمعت الجواب زاد أرقي.'],['sad','عددتُ كل النجوم. مرتين. والثانية كانت ناقصة واحدة.']],
  ghnoddy:[['sad','أنا فراشة نعاس… ولا أنام. تفهم المشكلة؟'],['curious','هل… آآآه… عفوًا. هل كنت تقول شيئًا؟']],
  ghcandle:[['fear','بقي مني إصبعان. لو أطفأني أحد… لارتحت.'],['proud','أنا آخر ضوء في الممر! لا تنفخ. أرجوك لا تنفخ.']],
  ghlash:[['fear','سقطتُ من عين كبيرة. تمنّوا عليّ أمنية، ولم يسألوني.'],['curious','أنت ترمش كثيرًا. أحب ذلك. افعلها مرة أخرى!']],
  ghvhound:[['anger','هاو! من هناك؟! هاو! من هنا؟! هاو!'],['sad','أنبح على كل شيء. لا أعرف أي شيء هو الخطر، فأنبح عليه كله.']],
  ghvguard:[['proud','نوبتي تنتهي عند الفجر. ولم يأتِ الفجر بعد. فلا بأس.'],['sad','وعدوني ببديل قبل أربعين سنة.']],
  ghlampbug:[['proud','ضوئي أجمل من ضوء البرج. الكل يقول ذلك. أنا قلته للكل.'],['fear','إن أطفأت ظهري لحظة… أين أذهب؟']],
  ghwarden:[['proud','أدير رأسي كله إلى الخلف. لا أحد يمر من ورائي!'],['anger','اخفض صوت خطواتك! …لا، ارفعه! أريد أن أسمعه!']]});

/* =========================================================
   AISHA'S HAND: from her side of the mirror she reaches into the fight
   ========================================================= */
const GIFT15=[{id:'warm',name:'دفء اليد',icon:'heart',col:'#ff9ab8',flag:'m15_link',desc:'تعيد إليك وإلى رفيقيك صحة.'},{id:'moon',name:'ضوء المرآة',icon:'gem',col:'#bfd4ff',flag:'m15_d1',desc:'ضوء يصيب كل الأعداء.'},{id:'lull',name:'تهويدة',icon:'honey',col:'#c8a0ff',flag:'m15_d2',desc:'ينعس الأعداء، وقد يفوّت بعضهم دوره.'}];
const giftNow=()=>GIFT15.find(g=>g.id===P.mon.gift&&P.flags[g.flag])||GIFT15[0];
const giftK=()=>(1+townLv('cradle')*.12)*(hasNode('c8')?1.25:1),giftEvery=()=>hasNode('c8')?2:P.flags.m15_d3?3:4;
function giftPick(id){const g=GIFT15.find(q=>q.id===id);if(!g||!P.flags[g.flag])return false;P.mon.gift=id;saveGame();return true;}
async function aishaHand(){   // true when her light ended the fight
  if(!isMon()||!P.flags.m15_link||!B||B.round%giftEvery()!==0||!alive('hero'))return false;
  const g=giftNow(),k=giftK();SFX.play('mystic');fx('flash',0,0);const by=!!P.flags.aisha;if(by&&!alive('aisha'))return false;popup(by?B.ax:B.hx,(by?B.ay:B.hy)-96,'عائشة','#ffb8d8');if(by)anim('aisha','cast');
  if(g.id==='warm'){const b=curHP();setHP('hero',b+stat('hp')*.16*k);healPop('hero',curHP()-b);for(const id of petsUp()){const q=mHP(id);setHP(id,q+mStat(id,'hp')*.16*k);healPop(id,mHP(id)-q);}renderParty();await say(by?'يد دافئة على كتفك. لا ماء بينكما الآن. «أنا هنا.»':'يد دافئة من خلف الماء تمسح جراحك. «أنا هنا.»',950);return false;}
  if(g.id==='moon'){for(const e of aliveEnemies())await magicHit(e,(stat('wis')*1.5+stat('atk')*.5)*k+12,'voice');await say('ترفع عائشة المرآة، فينزل ضوؤها على الأعداء كلهم!',950);for(const e of B.enemies)await killCheck(e);return checkEnd();}
  let n=0;for(const e of aliveEnemies())if(Math.random()<(e.d.boss?.3:.5)*Math.min(1.5,k)){e.stun=1;n++;popup(e.x,eTop(e)-10,'نعاس','#c9b8ff');}await say(n?(by?'تهمس عائشة بتهويدة أمها…':'تهويدة خافتة من بعيد…')+' وتثقل الجفون.':(by?'تهمس عائشة بتهويدة أمها.':'تهويدة خافتة من بعيد.')+' لم ينم أحد هذه المرة.',950);return false;
}

/* =========================================================
   THE OPEN EYE: when it opens, be still
   ========================================================= */
async function stareAct(e){
  if(e.turn%4!==2)return false;B.stare=e;SFX.play('bossIntro');fx('flash',0,0);popup(e.x,eTop(e)-12,'العين مفتوحة!','#ffd23a');
  await say('تنفتح العين كلها وتثبت عليك. لا تتحرك! «تكوّر» أو «حديث»',1700);return true;
}
async function stareHit(c){   // the round after: whoever moves is seen; whoever is still makes the eye water
  const e=B.stare;if(!e)return false;B.stare=null;if(!e.alive||!alive('hero'))return false;e.hitT=time;
  if(B.st.hero.sleep>0||c&&(c.kind==='defend'||c.kind==='talk')){const d=Math.min(e.hp-1,Math.round(e.max*.05));if(d>0){e.hp-=d;popup(e.x,eTop(e),AR(d),'#9ad8ff');}SFX.play('water');await say('لم تتحرك. لا تجد العين ما تراه، فتدمع من التعب.',1100);return false;}
  SFX.play('special');fx('fire',0,0);shake(10,.6);const d=Math.max(1,Math.round(stat('hp')*.24));hurt('hero',d);await say(`رأتك تتحرك! نظرتها تحرقك — ${AR(d)} ضررًا.`,1200);await fallenCheck('hero');return checkEnd();
}
const sleepHeal=id=>{if(id==='hero'&&isMon()&&P.flags.c15boss){const b=curHP();setHP('hero',b+stat('hp')*.18);healPop('hero',curHP()-b);}};
