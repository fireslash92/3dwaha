// الفصل السادس عشر، البيانات: أهل النهر الأسود، وقبضة ناصر التي تعود إليه، وفم الحيّة المفتوح
'use strict';

/* =========================================================
   THE PEOPLE OF THE BLACK RIVER
   ========================================================= */
Object.assign(PG,{inkling:{body:'#26305e',dark:'#0a0c1e',light:'#8ff0ff',eye:'#8ff0ff'},inkcrab:{body:'#c8784a',dark:'#4a2016',light:'#f6d8b0',belly:'#f6d8b0',eye:'#101020'},inkeel:{body:'#26406e',dark:'#0a1024',belly:'#dfe8dc',eye:'#58e0e8'},
  inkheron:{body:'#c8d4e8',dark:'#1a2448',light:'#ffffff',belly:'#f4f0e4',eye:'#ffcf3a',beak:'#2a3a70'},inkgator:{body:'#2e5068',dark:'#0e1a2a',light:'#7ac0c8',belly:'#e0dcc0',eye:'#58e0e8'}});
const P_JAR={body:'#e08a5a',dark:'#6a2f22',light:'#f6d8b0',belly:'#f6d8b0',eye:'#58e0e8'},P_OTTER={body:'#a06a48',dark:'#3a241c',light:'#f4e0c0',belly:'#f4e0c0',eye:'#5a3018'};
{const keep=BEAST_ORDER.slice(),W=(id,o)=>{makeMonster(id,Object.assign({extra:{gold:0}},o));ENEMIES[id].sparks=o.sparks||1+Math.floor(o.lv/4);MON_WILD.push(id);};
  W('ghjar',{name:'جرّة ضائعة',art:'jarling',pal:P_JAR,opt:{},lv:30,role:'tank',hpK:1.5,weak:'phys',resist:'fire',move:['غطاء طائر',.35,1.5],drop:['clay',1]});
  W('ghotter',{name:'قضاعة النهر',art:'otter',pal:P_OTTER,opt:{},lv:30,role:'swift',hpK:1.4,weak:'sand',move:['ضربة المجداف',.35,1.5],drop:['reed',.9]});
  W('ghinkeel',{name:'حنش الحبر',art:'snake',pal:PG.inkeel,opt:{},lv:31,role:'swift',hpK:1.4,weak:'fire',ai:'poison',move:['عضّة الحبر',.4,1.05],drop:['clay',.7],extra:{gold:0,look:'snake'}});
  W('ghinkcrab',{name:'سلطعون الفخّار',art:'crab',pal:PG.inkcrab,opt:{},lv:31,role:'tank',hpK:1.5,weak:'sand',resist:'phys',move:['كمّاشة',.35,1.5],drop:['clay',.9],extra:{gold:0,look:'crab'}});
  W('ghinkheron',{name:'مالك الحبر',art:'heron',pal:PG.inkheron,opt:{},lv:31,role:'swift',hpK:1.4,weak:'phys',move:['منقار كالقلم',.35,1.6],drop:['reed',.8],extra:{gold:0,look:'heron'}});
  W('ghinkdrop',{name:'قطرة نسيان',art:'elemental',pal:{core:'140,235,255',glow:'40,70,180',eye:'#08102a'},opt:{},lv:30,role:'caster',hpK:1.35,weak:'fire',ai:'magic',move:['رشّة حبر',.45,1],drop:['clay',.6]});
  W('ghinkgator',{name:'تمساح القاع',art:'gator',pal:PG.inkgator,opt:{},lv:32,role:'brute',hpK:1.55,weak:'fire',move:['إطباق بطيء',.35,1.6],drop:['bone',1]});
  W('ghjarlord',{name:'حارس الجِرار',art:'jarling',pal:P_JAR,opt:{scale:1.9},lv:33,role:'brute',hpK:6.4,weak:'phys',resist:'fire',move:['لا أحد يكسر شيئًا هنا',.35,1.45],drop:['clay',1],sparks:24});
  W('ghlethe',{name:'حيّة النسيان',art:'lethe',pal:{body:'#37508a',dark:'#0a0c1e',light:'#8ff0ff',belly:'#f2ecdc',eye:'#58e0e8'},opt:{scale:1.05},lv:35,boss:true,hpK:2.6,weak:'fire',sparks:130,extra:{gold:0},
    intro:['آلاف الجِرار، كلها مشروخة في المكان نفسه. ثم تتحرك واحدة منها، وتحتها رأس.','«ضعه في الماء. ما كانت يداك تعرفه، ضعه في الماء. لا يؤلم بعدها. جرّبتُ.»'],
    moves:{hit:{name:'لفّة الذيل',k:1.25},big:{name:'موجة الحبر',k:1,fx:'frost',sfx:'water',say:'ترفع الجرّة عن رأسها، فينسكب منها نهر كامل!'},every:4,maw:true,rage:'تتشقّق الجرّة على رأسها. «لا تنظر إلى رقبتي! لا تنظر!» وعلى رقبتها آثار أصابع. لعلها تسمعك الآن.'},
    peace:{flag:'m16_clay',yes:'تنخفض رقبتها، ويلمع أثر إصبع قديم على جلدها.',no:'تلتفّ على نفسها أكثر: «انسَ! انسَ كل شيء!»',end:'تضع رأسها على ركبتيك، ثقيلًا وباردًا. وتقول، كأنها تتعلم الكلام: «…هكذا كانوا ينادونني. أم الجحال.»'},
    talk:[{line:'«كانت لي يدان. ستون سنة من الطين. ثم صارتا ترتجفان، فقالوا: ارتاحي يا خالة.»',o:['وما عرفوا أن الراحة منه هي التعب.','كان معهم حق، كبرتِ.','ما دخلي أنا؟']},
      {line:'«شربتُ من النهر حتى نسيت يداي. ثم نسيتُ أن لي يدين. أنت أيضًا… مخالبك لا تعرف شيئًا. أليس هذا أخف؟»',o:['أخف. لكنني أبحث عن يد أمسكها.','نعم، أخف.','مخالبي تعرف كيف تضرب.']},
      {line:'«وإن تذكّرتُ الآن؟ بماذا أصنع جرّة؟ بذيل؟»',o:['قولي أنتِ، وأصنع أنا. تكونين العين، وأكون اليد.','اشتري واحدة جاهزة.','لا تصنعي شيئًا، ارتاحي.']}],
    onWin:()=>riverWon(),after:()=>riverEnd()});
  BEAST_ORDER.length=0;BEAST_ORDER.push(...keep);}

Object.assign(ITEMS,{clay:{name:'طين النهر',icon:'honey',col:'#d88a5a',mat:true,desc:'أسود حين يبتلّ، ذهبي حين يجف. يتذكّر شكل اليد التي ضغطته.'},
  myhands:{name:'يدا ناصر',key:true,icon:'heart',col:'#ffcf9a',desc:'تحت المخالب، خمس أصابع تعرف ما تفعل. سابع ما استردّ مما ضاع. كل ما يصنعه يخرج ضعفين.'},
  jahla:{name:'جحلة ماء باردة',use:'hp',amount:420,icon:'cup',col:'#e0a070',desc:'تعيد ٤٢٠ من الصحة. الطين يبرّد الماء، والماء يبرّد القلب.'}});
MON_CRAFT.push(['jahla',1,{clay:5,moss:6,reed:1},'m16_h3']);

TREE.push(
  {id:'f8',br:'fang',ch:16,x:0,y:7,cost:160,req:['f7'],name:'عضّة التيار',icon:'spike',desc:'قدرة: أقوى عضّة على عدو واحد، ويعود إليك نصف ضررها صحة.',ab:{mp:22,target:'one',gen:{drain:2.9}}},
  {id:'p7',br:'pack',ch:16,x:4,y:7,cost:150,req:['p6'],name:'سباحة القطيع',icon:'heart',desc:'الصحة +٦٠ والدفاع +١٠، ورفاقك يحملونك في الماء: النسيان أبطأ الربع.',bonus:{hp:60,def:10}},
  {id:'w8',br:'wing',ch:16,x:6,y:7,cost:150,req:['w7'],name:'حدّ الماء',icon:'wind',desc:'الرشاقة +١٢ والحظ +١٠، وتسبح أسرع.',bonus:{agi:12,luk:10}},
  {id:'c9',br:'core',ch:16,need:'c16boss',x:3,y:8,cost:180,req:['c8'],name:'يد تعرف',icon:'heart',desc:'القبضة أقوى النصف ولا تكلّف طاقة، والهجوم +١٨.',bonus:{atk:18}});
// the tree keeps growing after the ability list was first written: every branch that is an ability enters it once
for(const n of TREE)if(n.ab&&!ABILITIES.some(a=>a.node===n.id))ABILITIES.push(Object.assign({id:'m_'+n.id,node:n.id,mon:true,type:'skill',lv:1,name:n.name,icon:n.icon,desc:n.desc},n.ab));
TOWN.push({id:'dock',flag:'m16_h1',name:'مرسى النهر',icon:'map',col:'#6ab0c8',x:110,y:330,c:{clay:5,reed:3,bone:6},eff:l=>l?`قارب من القرية إلى النهر، والنسيان أبطأ ${AR(l*12)}٪، وهيكل القارب +${AR(Math.ceil(l/2))}`:'قارب يوصلك إلى النهر الأسود في غمضة عين'});
TREATY.push({id:'river',name:'أهل النهر',lv:5,n:8,types:['ghjar','ghotter','ghinkeel','ghinkcrab','ghinkheron','ghinkdrop','ghinkgator'],give:'الهجوم +٨ والصحة +٤٠',b:{atk:8,hp:40},gift:'ghotter'});
Object.assign(MON_SAY,{
  ghjar:[['fear','لا تهزّني. فيّ شيء، ونسيت ما هو، لكنه ينكسر.'],['curious','هل أنت ماء؟ أم عسل؟ كنت أحمل أحدهما.']],
  ghotter:[['curious','أمسك هذا المجداف لحظة! …لا؟ لا أحد يعرف كيف يُمسك.'],['sad','كنا نمسك أيدي بعض حين ننام حتى لا يفرّقنا التيار. نسينا، فتفرّقنا.']],
  ghinkeel:[['anger','شششش. الذاكرة ثقيلة. أعطني إياها، أنا أحملها.'],['fear','لا تسألني كم طولي. نسيت أين ينتهي ذيلي.']],
  ghinkcrab:[['proud','قوقعتي من أجمل صحن في بيت قديم. انظر إلى الورد!'],['anger','كل من يمد يده يريد صحنه. هذا صحني!']],
  ghinkheron:[['proud','منقاري قلم. كتبت به كل شيء… على الماء.'],['sad','اقرأ لي ما كتبت. …لا يوجد؟ كنت أخاف من هذا.']],
  ghinkdrop:[['sad','أنا أغنية كانت تُغنّى عند غسل الصحون. آخر قطرة منها.'],['curious','ذُق قليلًا. ستنسى لماذا كنت حزينًا. وستنسى… شيئًا آخر.']],
  ghinkgator:[['anger','أنا أنتظر هنا منذ… منذ… لا يهم! أنا أنتظر!'],['sad','جئت لأعضّ أحدًا. من كان؟ هل كان أنت؟ أخبرني أنه أنت.']],
  ghjarlord:[['proud','كل جرّة هنا لها صاحب، وكل صاحب سيعود. اخفض ذيلك!'],['fear','لو انكسرت واحدة فلن يلصقها أحد. لم يبقَ من يعرف.']]});

/* =========================================================
   THE GRIP: his hands come back before he can see them
   ========================================================= */
const gripOpen=()=>isMon()&&!!P.flags.m16_h3,gripMp=()=>hasNode('c9')?0:8,gripK=()=>hasNode('c9')?1.5:1;
ABILITIES.push({id:'m_grip',node:'grip',mon:true,type:'skill',get mp(){return gripMp();},lv:1,name:'قبضة',icon:'shield',target:'one',gen:{grip:true},desc:'تمسك عدوًا فلا يتحرك هذه الجولة. وإن كان فمه مفتوحًا أطبقته.'});
async function gripAct(e){
  anim('hero','lunge');SFX.play('hit');shake(4,.25);
  if(B.maw===e){B.maw=null;const d=Math.min(e.hp-1,Math.round(e.max*.1*gripK()));e.hp-=Math.max(0,d);e.hitT=time;e.stun=1;SFX.play('crit');fx('slash',e.x,eMid(e),{big:true});popup(e.x,eTop(e),AR(d),'#ffd36b');await hitStop(90);await say(`تمسك الفكّين بيديك وتطبقهما! — ${AR(d)} ضررًا، و${e.name} لا تتحرك.`,1300);return;}
  const d=rollDmg(Math.max(6,(stat('atk')*2-eDef(e))*.8*gripK()));e.hp-=d;e.hitT=time;popup(e.x,eTop(e),AR(d),'#ffffff');
  const ok=e.d.boss?Math.random()<.2:!(e.held===B.round-1);if(ok){e.stun=1;e.held=B.round;}
  await say(ok?`تمسك ${e.name} — ${AR(d)} ضررًا، ولا يقدر أن يتحرك!`:`${e.name} ينزلق من بين أصابعك — ${AR(d)} ضررًا.`,950);await killCheck(e);
}

/* =========================================================
   THE OPEN MOUTH: hold it shut, or brace, or be swallowed by the dark for a moment
   ========================================================= */
async function mawAct(e){
  if(e.turn%4!==2)return false;B.maw=e;SFX.play('hiss');fx('flash',0,0);popup(e.x,eTop(e)-12,'تفتح فمها!','#8ff0ff');
  await say('ترجع برأسها إلى الخلف وتفتح فمها كباب. «قبضة» تطبقه، و«تكوّر» يخفف الضربة!',1700);return true;
}
async function mawStrike(e){   // her next turn, if nobody shut it
  if(B.maw!==e)return false;B.maw=null;e.actT=time;const g=B.m.hero.guard,d=Math.max(1,Math.round(stat('hp')*(g?.1:.27)));if(!alive('hero'))return true;
  SFX.play('crit');fx('frost',0,0);shake(10,.6);hurt('hero',d);
  if(!g){B.sold={k:'skills',n:3,ink:1};await say(`ابتلعك الحبر ثم لفظك — ${AR(d)} ضررًا. ونسيت قدراتك جولتين!`,1400);}else await say(`تنزلق أنيابها على قشرتك — ${AR(d)} ضررًا.`,1000);
  await fallenCheck('hero');return true;
}
function inkStart(){   // he came out of the river having lost something
  if(!isMon()||!B||!P.mon.ink||B.round!==1)return;P.mon.ink=0;if(!B.boss){B.sold={k:'skills',n:3,ink:1};}
}
