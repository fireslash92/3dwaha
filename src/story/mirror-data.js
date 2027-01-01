// الفصل الثامن عشر، البيانات: أهل الزجاج، وأصداء الزعماء بوجه ناصر، والوجه المستعار وأشكاله، وعائشة رفيقةً في الغبش، وطريق البيت
'use strict';

Object.assign(PG,{quick:{body:'#b8c8e8',dark:'#4a5a96',belly:'#f0f6ff',eye:'#3a62ff'},frameg:{body:'#8a9ad0',dark:'#2c3a72',trim:'#ffcf5a',skin:'#dfe8fa',head:'#ffcf5a',weapon:'#eaf8ff',shield:'#7fc4f2'},gleam:{body:'#bcd8ff',dark:'#3a4a92',wing:'#9ac0ff',belly:'#ffffff',eye:'#6a3ab0'},
  mback:{body:'#a8c4ec',dark:'#4a62a8',belly:'#eef6ff',eye:'#ffcf5a'},echo:{body:'#8fb0e6',dark:'#22306c',light:'#eaf6ff',belly:'#cfe0ff',core:'60,90,170',glow:'170,210,255',eye:'#ffffff'}});
const MON_SKINS=[];   // shapes that are not creatures of their own: photographed, but not in the encyclopedia
{const keep=BEAST_ORDER.slice(),W=(id,o)=>{makeMonster(id,Object.assign({extra:{gold:0}},o));ENEMIES[id].sparks=o.sparks||1+Math.floor(o.lv/4);MON_WILD.push(id);};
  W('ghmirr',{name:'مرآة عابسة',art:'mirrorling',pal:{body:'#aebcdc',eye:'#3a62c0'},opt:{scale:.78},lv:35,role:'caster',hpK:1.5,weak:'phys',resist:'fire',ai:'magic',move:['وهج في العين',.45,1],drop:['mshard',1]});
  W('ghshard',{name:'قنفذ الشظايا',art:'shardhog',pal:{body:'#a898cc',eye:'#4a7ad8'},opt:{scale:1.05},lv:35,role:'tank',hpK:1.55,weak:'sand',resist:'phys',move:['رشقة شظايا',.35,1.55],drop:['mshard',1]});
  W('ghquick',{name:'أفعى الزئبق',art:'snake',pal:PG.quick,opt:{},lv:36,role:'swift',hpK:1.4,weak:'sand',ai:'poison',move:['قطرة زئبق',.4,1.05],drop:['mshard',.6],extra:{gold:0,look:'snake'}});
  W('ghframe',{name:'حارس الإطار',art:'warrior',pal:PG.frameg,opt:{},lv:36,role:'brute',hpK:1.5,weak:'fire',move:['طعنة من داخل الصورة',.35,1.55],drop:['mshard',.7]});
  W('ghgleam',{name:'فراشة اللمعة',art:'vmoth',pal:PG.gleam,opt:{scale:.9},lv:36,role:'swift',fly:true,hpK:1.4,weak:'fire',ai:'sleep',move:['غبار يلمع',.35,1],drop:['moss',1]});
  W('ghback',{name:'ضُبيب مقلوب',art:'lizard',pal:PG.mback,opt:{scale:1.1},lv:37,role:'swift',hpK:1.5,weak:'phys',move:['يفعل مثلك بالعكس',.35,1.5],drop:['mshard',1],extra:{gold:0,look:'lizard'}});
  const E=(id,name,art,scale,echo,o)=>W(id,Object.assign({name,art,pal:PG.echo,opt:{scale,face:1},lv:36,role:'brute',hpK:8.2,drop:['mshard',1],sparks:24,sfx:'growl'},o,{extra:Object.assign({gold:0,tough:2,echo},o.extra)}));
  E('gmname','جامع الأسماء، بوجهك','sultan',.6,'name',{weak:'phys',move:['اسم يُرمى في وجهك',.35,1.45]});
  E('gmdiva','المغنّية، بوجهك','diva',.6,'sing',{weak:'phys',ai:'magic',role:'caster',move:['نغمة بصوتك',.45,1],extra:{moves:{mute:'تفتح فمك أنت، فلا يخرج صوت… لأن صوتك عندها. لا كلام ولا قدرات صوت لجولتين!'}}});
  E('gmhoard','التاجر، بوجهك','hoarder',.7,'buy',{weak:'fire',move:['صفقة مغشوشة',.35,1.45]});
  E('gmqueen','ملكة الأنياب، بوجهك','fangqueen',.74,'fear',{weak:'fire',role:'swift',move:['عضّة الذكرى',.35,1.45]});
  // the boss: one reflection, and the faces it has borrowed
  const base={name:'الوجه المستعار',art:'faceless',pal:{body:'#9ab0dc',light:'#9ad8ff'},opt:{scale:1},lv:40,boss:true,hpK:5,weak:'phys',sparks:170,extra:{gold:0},
    intro:['بركة من زئبق في آخر الصالة. يخرج منها ولد بقامتك، وشعرك، ووشاحك الأحمر. وليس له وجه.','«أخيرًا جئت. جرّبتُ كل الوجوه التي هزمتَها، وألبستُها وجهك. ولا واحد منها ثبت عليّ.»'],
    moves:{hit:{name:'يد من زئبق',k:1.7},big:{name:'ألف وجه',k:1.4,fx:'frost',sfx:'bossIntro',say:'تدور الأقنعة حول رأسه، وتصرخ كلها معًا بصوتك!'},every:4,shift:true,
      rage:'يتشقق الزئبق، ويبكي من مكان ليس فيه عينان. «أنا الذي بقيتُ في الماء يوم سقطتَ! لم يسأل عني أحد!» لعله يسمعك الآن. فلتنتظر عائشة وأنت تكلّمه.'},
    peace:{flag:'m18_twin',yes:'يسقط قناع من الأقنعة الثمانية، ويرنّ على الأرض. يقترب خطوة.',no:'يدور حوله قناع آخر: «كلهم قالوا لي هذا!»',end:'تسقط الأقنعة كلها. يقف أمامك خيالك، بلا وجه، ويمدّ يده كما تمدّها أنت. ثم يقول بصوت صغير: «أنا أعرف الطريق إلى البيت. كنت أراه كل يوم من تحت الماء.»'},
    talk:[{line:'«حين وقعتَ في النافورة وقعتُ أنا أيضًا. أنت مشيت. وأنا بقيت. هل لاحظتَ حتى؟»',o:['لا. لم ألاحظ. وأنا آسف.','كان عليك أن تلحق بي.','أنت مجرد خيال.']},
      {line:'«لبستُ وجه الملكة، فخافوا مني. ولبستُ وجه التاجر، فضحكوا لي. أيّ وجه أحبّه الناس أكثر؟»',o:['عائشة عرفتني بذيل ومخالب. لم تسأل عن وجهي.','وجه الملك. الكل يركع له.','لا أحد يحبّ خيالًا.']},
      {line:'«صاحب الوجوه أخذ وجهنا. من دونه… هل أنا أنت؟»',o:['أنت أنا في الماء، وأنا أنت على الطريق. نرجع معًا.','لا. يوجد ناصر واحد فقط.','سآخذ أي وجه وننتهي.']}],
    onWin:()=>faceWon(),after:()=>faceEnd()};
  W('ghface',base);
  // [art, palette, size, what it says as it changes, its moves]
  for(const [id,art,pal,scale,say,mv] of [
    ['ghface1','shade',ENEMIES.ghself.pal,.78,'يلبس ظلّك. «أنا أسبقك دائمًا، لأنني أعرف ما ستفعله.»',{hit:{name:'ضربة الظل',k:1.6},copy:true}],
    ['ghface2','watcher',ENEMIES.ghwatcher.pal,1.02,'يلبس وجه الساهر. «لا تنم يا ناصر. من ينام ينسَ. من ينسَ يُنسَ.»',{hit:{name:'ضوء القنديل',k:1.55},stare:true}],
    ['ghface3','lethe',ENEMIES.ghlethe.pal,.9,'يلبس وجه حيّة النسيان. «كم مرة نسيتَ أن تسأل عن أمك هذا الشهر؟»',{hit:{name:'ذيل الحبر',k:1.6},maw:true}],
    ['ghface4','throne',ENEMIES.ghthrone.pal,.88,'يلبس وجه العرش. «اجلس. لا تحتاج وجهًا إن كان على رأسك تاج.»',{hit:{name:'قبضة المسند',k:1.6},crown:true}]]){
    makeMonster(id,Object.assign({},base,{art,pal,opt:{scale,face:1},moves:Object.assign({},base.moves,mv,{says:say})}));ENEMIES[id].sparks=170;MON_SKINS.push(id);}
  BEAST_ORDER.length=0;BEAST_ORDER.push(...keep);}
const SHIFT18=[[.86,'ghface1'],[.68,'ghface2'],[.5,'ghface3'],[.32,'ghface4'],[.14,'ghface']];
// the next borrowed face, once enough of the last one has worn off
async function faceShift(e){
  const s=(e.type==='ghlord'?SHIFT19:SHIFT18)[e.step||0];if(!s||e.hp>e.max*s[0])return;
  e.step=(e.step||0)+1;e.d=ENEMIES[s[1]];B.stare=null;B.maw=null;SFX.play('special');fx('flash',0,0);shake(9,.5);popup(e.x,eTop(e)-10,'وجه آخر!','#bfe4ff');
  await say(e.d.moves.says||'تسقط الوجوه الأربعة واحدًا بعد واحد، ويعود بلا وجه. «انتهت الأقنعة… ماذا ألبس الآن؟»',1700);
}
// the four that hang on the wall: each keeps the trick it was known for
async function echoAct(e){
  e.turn=(e.turn||0)+1;const k=e.d.echo;
  if(k==='sing')return monMute(e);if(k==='buy')return souqBuy(e);if(e.turn%4!==2)return false;e.actT=time;
  if(k==='name'){if(!(P.gauge>9))return false;P.gauge=0;SFX.play('mystic');popup(B.hx,B.hy-86,'من أنت؟','#c9b8ff');renderParty();await say('«قل اسمك!» تتلعثم لحظة، فيأخذ غضبك كله ويضعه في جيبه.',1200);return true;}
  SFX.play('growl');shake(7,.5);if(hasNode('c7')){await say('تزأر في وجهك… ولا ترتجف. تنظر إليها حتى تخفض عينيها.',1100);return true;}
  B.fear=3;popup(B.hx,B.hy-86,'رجفة','#c9b8ff');await say('«اهرب كما هربتَ أول مرة!» تعود الرجفة إلى يديك. «تكوّر» يزيلها.',1300);return true;
}

MON_RES.push(['mshard','شظايا']);
Object.assign(ITEMS,{mshard:{name:'شظايا مرآة',icon:'gem',col:'#a8dcff',mat:true,desc:'في كل شظية قطعة سماء مختلفة. تنسج منها عائشة أشياء لا تصدَّق.'},
  homeway:{name:'طريق البيت',key:true,icon:'map',col:'#ffd98a',desc:'خيط ضوء يعرف أين تنتهي كل الدروب. تاسع ما استردّ ناصر مما ضاع. من صفحة «الرحلة» تنتقل إلى أي أرض زرتها.'}});

TREE.push(
  {id:'t9',br:'tongue',ch:18,need:'m18_aisha',x:7,y:8,cost:170,req:['t8'],name:'صوتان',icon:'honey',desc:'ما دامت عائشة واقفة، قد تكسب الكلمة الصحيحة قلبين (٤٠٪).'},
  {id:'f10',br:'fang',ch:18,need:'m18_aisha',x:0,y:9,cost:220,req:['f9'],name:'ناب ومغزل',icon:'sword',desc:'قدرة مشتركة: تضرب أنت، ثم تضرب عائشة من الجهة الأخرى.',ab:{mp:30,target:'one',gen:{duo:1}}},
  {id:'r9',br:'rock',ch:18,need:'m18_aisha',x:2,y:9,cost:200,req:['r8'],name:'درع لاثنين',icon:'shield',desc:'الصحة +٧٠ والدفاع +١٦. وحين تتكوّر ينزل ضرر عائشة إلى النصف.',bonus:{hp:70,def:16}},
  {id:'p9',br:'pack',ch:18,need:'m18_aisha',x:4,y:9,cost:210,req:['p8'],name:'يدًا بيد',icon:'heart',desc:'قدرة مشتركة: تعود إلى الجميع ٣٥٪ من صحتهم، وينهض من سقط.',ab:{mp:36,target:'party',gen:{hands:1}}},
  {id:'w10',br:'wing',ch:18,x:6,y:9,cost:210,req:['w9'],name:'خطوة المرآة',icon:'wind',desc:'الرشاقة +١٨ والحظ +١٢.',bonus:{agi:18,luk:12}},
  {id:'c11',br:'core',ch:18,need:'c18boss',x:3,y:10,cost:260,req:['c10'],name:'أعرف الطريق',icon:'gem',desc:'كل خصائصك +٨٪، وخصائص عائشة +١٠٪.'});
for(const n of TREE)if(n.ab&&!ABILITIES.some(a=>a.node===n.id))ABILITIES.push(Object.assign({id:'m_'+n.id,node:n.id,mon:true,type:'skill',lv:1,name:n.name,icon:n.icon,desc:n.desc},n.ab));
TOWN.push({id:'loom',flag:'m18_aisha',name:'نول عائشة',icon:'scarf',col:'#ff9ab8',x:215,y:222,c:{mshard:6,reed:4,moss:8},eff:l=>l?`قوة عائشة وصحتها +${AR(l*8)}٪`:'تنسج عليه عائشة من شظايا المرايا ما يحميها ويحميك'});
TREATY.push({id:'glass',name:'أهل الزجاج',lv:5,n:8,types:['ghmirr','ghshard','ghquick','ghframe','ghgleam','ghback'],give:'الحكمة +١٤ والطاقة +٣٠',b:{wis:14,mp:30},gift:'ghmirr'});
Object.assign(MON_SAY,{
  ghmirr:[['sad','كل من وقف أمامي نظر إلى نفسه. لم ينظر أحد إليّ أنا.'],['proud','أنا لا أكذب أبدًا! …إلا قليلًا، في الصباح.']],
  ghshard:[['fear','لا تقترب! لا أقصد أن أجرح أحدًا، لكن هذا يحدث دائمًا!'],['anger','كنت مرآة كاملة! من كسرني؟ أنت؟ كلكم متشابهون!']],
  ghquick:[['curious','أنت صلب من كل الجهات؟ كيف تدخل من تحت الأبواب؟'],['proud','أنا كل شكل. وأنت؟ شكل واحد؟ يا للملل.']],
  ghframe:[['proud','أحرس هذه الصورة منذ مئة عام. لا تسألني صورة من. لا أذكر.'],['sad','الصورة التي كنت أحرسها فارغة. أين ذهبوا كلهم؟']],
  ghgleam:[['curious','هل أنت الضوء؟ لا؟ هل تعرف أين الضوء؟'],['fear','لا تطفئ شيئًا! أرجوك! أنا لا أرى إلا ما يلمع!']],
  ghback:[['curious','؟تنأ نم …عفوًا. من أنت؟ أنا أنت، لكن يدي اليمنى هنا.'],['anger','توقف عن تقليدي! أنا رفعت يدي أولًا!']],
  gmname:[['proud','«ناصر»؟ عندي أربعون ناصرًا في الجرار. أيّهم أنت؟'],['sad','نسيتُ اسمي قبل أن أجمع أسماءكم. قلت: لعلّي أجده بينها.']],
  gmdiva:[['fear','غنّيتُ بصوتك ولم يلتفت أحد. هل صوتك… هكذا دائمًا؟'],['sad','لا أحد يسمعك حين تصير وحشًا. صحيح؟ أنا أعرف هذا جيدًا.']],
  gmhoard:[['curious','بكم تبيعني أول يوم لك في المدرسة؟ تبكي فيه كثيرًا. سعره ممتاز.'],['proud','كل ذكرياتك على رفّي! أما أنا فليس لي ولا واحدة… هذا يسهّل الجرد.']],
  gmqueen:[['anger','أنت هربتَ! رأيتك! تركتَ القرية وركضت!'],['fear','…وأنا أيضًا كنت سأهرب. لكن كانوا كلهم ينظرون إليّ.']]});

/* =========================================================
   AISHA IN GHABASH: she keeps her own spells here, and the two of them have things they can only do together
   ========================================================= */
const allyK=()=>isMon()?(1.35+.08*townLv('loom')+.03*townLv('cradle'))*(P.mon.nodes.c11?1.1:1):1;
async function duoAct(a,cmd){
  const g=a.gen,up=alive('aisha')&&P.flags.aisha&&!(B.st.aisha.sleep>0);
  if(g.duo){const e=retarget(cmd.target);await strike('hero',e,up?2.3:1.9,a.name,.1);if(!B||!up)return;const q=retarget(cmd.target);if(!q||!q.alive)return;await wait(120);
    anim('aisha','lunge');SFX.play('swing');await wait(200);if(!B)return;const d=rollDmg((mStat('hero','atk')*1.1+allyStat('wis')*1.6-eDef(q)*.6)*elemMult(q,'phys'));q.hp-=d;q.hitT=time;SFX.play('crit');fx('slash',q.x,eMid(q),{big:true});popup(q.x,eTop(q)-16,AR(d),'#ffb8d8');shake(6,.3);await say(`«الآن!» ومغزل عائشة يأتي من الجهة الأخرى — ${AR(d)} ضررًا.`,900);await killCheck(q);return;}
  anim('hero','cast');if(up)anim('aisha','cast');SFX.play('heal');fx('heal',B.hx,B.hy);
  for(const id of [...members(),...['pet','pet2'].filter(k=>B[k])]){const b=Math.max(0,mHP(id)),was=b<=0;setHP(id,Math.max(b,0)+mStat(id,'hp')*(was?.25:up?.35:.22));healPop(id,mHP(id)-b);if(B.st[id]){B.st[id].poison=0;B.st[id].sleep=0;}}
  renderParty();await say(up?'يدًا بيد. مخلب في كفّ، وضوء يمرّ بينهما إلى الجميع.':'تمدّ يدك إلى الفراغ. يكفيك أن تتذكرها.',1100);
}

/* =========================================================
   THE WAY HOME: once he knows where every road ends, he can be there
   ========================================================= */
const ROADS=[['m_village'],['m_woods'],['m_bones','m_raid'],['m_reeds','m11_told'],['m_noon','m12_told'],['m_souq','m13_souq'],['m_fangs','m14_raid'],['m_vigil','m15_link'],['m_river','m16_told'],['m_city','m17_told'],['m_mir','m18_open']];
const roadsNow=()=>P.inv.homeway?ROADS.filter(([id,f])=>SCENES[id]&&(!f||P.flags[f])):[];
function roadGo(id){
  if(!isMon()||!roadsNow().some(r=>r[0]===id)||scene.id===id||asAisha()||scene.id==='m_rapids')return false;const a=SCENES[id].area,at=a.inn||SCENES[id].spawn;
  resetMeter();SFX.play('mystic');enterArea(id,{x:at.x,y:at.y},'up');return true;
}
const tabRoads=()=>P.inv.homeway&&isMon()?`<h3>طريق البيت</h3><p class="muted">خيط الضوء يمتدّ إلى كل أرض مشيت فيها. المس واحدة لتكون هناك.</p><div class="roads">${roadsNow().map(([id])=>`<button type="button" class="btn${id===scene.id?' ghost':''}" data-road="${id}"${id===scene.id?' disabled':''}>${SCENES[id].name}${id===scene.id?'<small>أنت هنا</small>':''}</button>`).join('')}</div>`:'';

/* ---------- her own page in the menu ---------- */
const AISHA_SAYS=['«أمي ستسألني ماذا أكلتُ هنا. سأقول: فطرًا أزرق. لن تصدّق.»','«نقنوق علّمني كيف أنقّ. لا تضحك.»','«حين تنام يتحرك ذيلك. …لا شيء. فقط أقول.»','«أنسج لك شيئًا. لا تسأل عن المقاس، فأنت كل أسبوع بشكل.»','«إن تهنا، نتوه معًا. هذا أفضل بكثير من النافذة.»'];
function tabAisha(){
  const l=levelOf(P.xp),bar=k=>`<span><small>${STAT_NAMES[k]}</small><em>${AR(allyStat(k))}</em></span>`;
  return `<h3>عائشة <span class="chip">المستوى ${AR(l)}</span></h3><p class="muted">${AISHA_SAYS[dayNow()%AISHA_SAYS.length]}</p><div class="quest"><div class="meta apst">${['hp','mp','atk','def','agi','wis'].map(k=>`<span class="chip">${STAT_NAMES[k]} ${AR(allyStat(k))}</span>`).join('')}</div><p class="muted" style="margin:6px 0 0">${townLv('loom')?`نول عائشة من الدرجة ${AR(townLv('loom'))}: قوتها +${AR(townLv('loom')*8)}٪.`:'ابنِ «نول عائشة» في القرية لتقوى أكثر.'}</p></div>
  <h3>سحرها</h3><div class="skills">${ALLY_SPELLS.map(a=>`<div class="skill${l>=a.lv?'':' locked'}" style="--c:#ff9ab8">${icon(a.icon,'#ff9ab8')}<div class="grow"><b>${a.name}</b> <span class="chip">${l>=a.lv?AR(a.mp)+' طاقة':'المستوى '+AR(a.lv)}</span><p class="muted">${a.desc}</p></div></div>`).join('')}</div>
  <h3>معًا</h3><div class="skills">${['f10','p9','t9','r9'].map(nodeOf).map(n=>`<div class="skill${P.mon.nodes[n.id]?'':' none'}" style="--c:#ffd98a">${icon(n.icon,'#ffd98a')}<div class="grow"><b>${n.name}</b> ${P.mon.nodes[n.id]?'<span class="chip up">مفتوحة</span>':`<span class="chip">من الشجرة: ${AR(n.cost)} شرارة</span>`}<p class="muted">${n.desc}</p></div></div>`).join('')}</div>`;
}
