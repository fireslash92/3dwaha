// الفصل الحادي عشر، البيانات: وحوش مستنقع الصدى، والقصب، وفرع «اللسان»، والسفارة ومعاهداتها، وما تقوله الوحوش حين تحدّثها
'use strict';

/* =========================================================
   THE MONSTERS OF THE ECHO MARSH
   ========================================================= */
Object.assign(PG,{
  mfrog:{body:'#3f7a8a',dark:'#1f4456',belly:'#d0e8d8',light:'#7ab8b0'},leech:{body:'#6a3a5a',dark:'#3a1c34',belly:'#c98aa0'},reedman:{body:'#7a7a4a',light:'#a8a86a',dark:'#4a4a2a',crystal:'#b8c860',eyeGlow:'#ffe08a'},
  mheron:{body:'#a8b0c8',dark:'#4a5272',wing:'#6a7498',belly:'#e8ecf6',eye:'#ffcc33',beak:'#f2a93a'},lampfly:{body:'#4ac0a0',dark:'#1c3a44'},
  mimic:{body:'#c8d4e0',dark:'#5a6a8a',trim:'#e2b54a',skin:'#e8eef4',head:'#3f6f9e',weapon:'#dfe8f2',shield:'#4a7aa8'},choir:{core:'230,250,255',glow:'120,220,210',eye:'#123a44'}});
{const keep=BEAST_ORDER.slice(),W=(id,o)=>{makeMonster(id,Object.assign({extra:{gold:0}},o));ENEMIES[id].sparks=o.sparks||1+Math.floor(o.lv/4);MON_WILD.push(id);};
  W('ghfrog',{name:'علجوم الصدى',art:'frog',pal:PG.mfrog,opt:{},lv:10,role:'brute',hpK:1.15,weak:'fire',move:['نقيق مدوٍّ',.28,1.4],drop:['reed',.5]});
  W('ghleech',{name:'علقة الوحل',art:'snake',pal:PG.leech,opt:{scale:.9},lv:10,role:'swift',hpK:1.1,weak:'fire',ai:'drain',move:['مصّ',.35,1],drop:['moss',.6],extra:{gold:0,look:'snake'}});
  W('ghfly',{name:'يعسوب القنديل',art:'flyer',pal:PG.lampfly,opt:{scale:.95},lv:11,role:'swift',fly:true,hpK:1.05,weak:'sand',move:['طعنة ضوء',.3,1.4],drop:['dewcup',.25],extra:{gold:0,look:'insect',evade:.05}});
  W('ghheron',{name:'مالك الغبش',art:'heron',pal:PG.mheron,opt:{},lv:11,role:'swift',hpK:1.2,weak:'phys',move:['نقرة الحربة',.3,1.5],drop:['reed',.5],extra:{gold:0,look:'heron'}});
  W('ghreed',{name:'قصبة هامسة',art:'treant',pal:PG.reedman,opt:{scale:.82},lv:12,role:'caster',hpK:1.25,weak:'fire',resist:'phys',ai:'sleep',move:['همس القصب',.35,1],drop:['reed',.85]});
  W('ghbell',{name:'ناقوس الماء',art:'bell',pal:{body:'#3f7fb8',eye:'#2e6fd0'},opt:{scale:.8},lv:13,role:'caster',fly:true,hpK:1.15,weak:'phys',resist:'fire',ai:'magic',move:['رنين',.45,1],drop:['dewcup',.4]});
  W('ghgator',{name:'تمساح الطين',art:'gator',pal:{body:'#6f7a48',dark:'#343c22',belly:'#e2d9a4',eye:'#ffc02e'},opt:{scale:.95},lv:13,role:'tank',hpK:1.2,weak:'sand',resist:'phys',move:['إطباق الفكّ',.3,1.55],drop:['bstone',.7],sfx:'growl',sparks:6});
  W('ghchoir',{name:'كورس بلا فم',art:'spirit',pal:PG.choir,opt:{},lv:14,role:'caster',fly:true,hpK:1.25,weak:'phys',ai:'sleep',move:['لحن النوم',.35,1],drop:['dewcup',.35],sparks:5});
  W('ghmimic',{name:'المقلّد',art:'warrior',pal:PG.mimic,opt:{},lv:14,role:'swift',hpK:2.3,weak:'fire',move:['وجه مستعار',.35,1.5],drop:['reed',1],sparks:16});
  W('ghdiva',{name:'المغنّية الخرساء',art:'diva',pal:{body:'#1f4a5c',eye:'#ffe27a'},opt:{scale:.74},lv:16,boss:true,hpK:1.02,weak:'phys',sparks:60,extra:{gold:0},
    intro:['ترتفع من البركة امرأة من ماء وقصب. تفتح ذراعيها… ولا يخرج صوت.','لكنك تسمع كل الأصوات المسروقة تغنّي حول عنقها دفعة واحدة. وفيها صوت تعرفه: صوتك.'],
    moves:{hit:{name:'كمّ من ماء',k:1.12},big:{name:'الأغنية المسروقة',k:1.2,fx:'wave',sfx:'mystic',say:'ترفع يدها، فتنطلق ألف حنجرة ليست لها!',status:'sleep'},every:3,mute:'تضع إصبعها على وجهها حيث لا فم… فيختفي صوتك!',rage:'تتشقق حبّات الضوء حول عنقها. القوقعة ترتجف في يدك: «إنها تسمعك الآن. حدّثها.»'},
    talk:[{line:'«كنت أغنّي للمسافرين. ثم نسوا أغنيتي، فصار حلقي فارغًا.»',o:['أنا أسمعك الآن. غنّي لي ما تذكرينه.','أعيدي ما سرقتِ!','كل الأغاني تُنسى.']},
      {line:'«أخذت أصواتهم لأملأ الفراغ. لكنها لا تغنّي إلا أغاني أصحابها.»',o:['لا يملأ فراغك إلا صوتك أنت. ما زال هنا.','إذًا احتفظي بها.','كنتِ لصّة، لا أكثر.']},
      {line:'«وإن أعدتها كلها… فمن يسمعني أنا؟»',o:['قرية الضفادع تغنّي كل ليلة. مكانك محفوظ بينهم.','لا أحد يعرف ذلك.','هذا ليس شأني.']}],
    peace:{flag:'m11_sang',yes:'تخفض ذراعيها قليلًا، وتنطفئ حبّة ضوء من حول عنقها.',no:'يشتدّ الضوء حول عنقها. لم تكن هذه الكلمة التي تنتظرها.',end:'تنفتح حبّات الضوء واحدة واحدة، وتطير الأصوات إلى أصحابها. وللمرة الأولى… يخرج منها لحن صغير هو لحنها.'},
    onWin:()=>monVoiceWon(),after:()=>marshEnd()});
  BEAST_ORDER.length=0;BEAST_ORDER.push(...keep);}

Object.assign(ITEMS,{
  reed:{name:'قصب هامس',mat:true,icon:'leaf',col:'#a8a85a',desc:'من مستنقع الصدى. إن نفخت فيه أعاد آخر كلمة سمعها.'},
  reedtea:{name:'شراب القصب',use:'hp',amount:130,icon:'flask',col:'#8ab85a',desc:'يعيد ١٣٠ من الصحة. تعلّمته من أم بقباق.'},
  conch:{name:'القوقعة',key:true,icon:'gem',col:'#f0c8b0',desc:'صوت مُعار. تنفخ فيها فيخرج ما في قلبك كلامًا يفهمه الوحوش.'},
  myvoice:{name:'صوت ناصر',key:true,icon:'gem',col:'#8fe0d0',desc:'أول ما قلته به: «أنا هنا». ثاني ما استردّ مما ضاع.'}});
MON_RES.push(['reed','قصب']);

/* =========================================================
   THE TONGUE: a sixth branch, grown in this chapter
   ========================================================= */
TREE_BR.tongue=['اللسان','#8fe0d0'];
TREE.push(
  {id:'t1',br:'tongue',ch:11,x:7,y:0,cost:5,name:'أذن صاغية',icon:'eye',desc:'في الحديث تعرف جوابًا خاطئًا فلا يُعرض عليك.'},
  {id:'t2',br:'tongue',ch:11,x:7,y:1,cost:12,req:['t1'],name:'لسان حلو',icon:'honey',desc:'يبدأ كل حديث وقد كسبت قلبًا.'},
  {id:'t3',br:'tongue',ch:11,x:7,y:2,cost:22,req:['t2'],name:'سمعة طيبة',icon:'heart',desc:'من يصالحك يعطيك هديتين، وشررًا أكثر بنصفه.'},
  {id:'t4',br:'tongue',ch:11,x:7,y:3,cost:36,req:['t3'],name:'كلمة تردّ سيفًا',icon:'shield',desc:'من سمع منك كلمة طيبة يتردد في ضربك ضعف ما كان.'},
  {id:'t5',br:'tongue',ch:11,need:'c11boss',x:7,y:4,cost:64,req:['t4'],name:'صرخة الوادي',icon:'wind',desc:'قدرة: صوتك يهزّ كل الأعداء وقد يُذهلهم جولة.',ab:{mp:15,target:'all',gen:{shout:2.7}}});
{const n=nodeOf('t5');ABILITIES.push(Object.assign({id:'m_t5',node:'t5',mon:true,type:'skill',lv:1,name:n.name,icon:n.icon,desc:n.desc},n.ab));}
const treeNow=()=>TREE.filter(n=>!n.ch||P.flags[`m${n.ch}_told`]);

/* =========================================================
   THE EMBASSY AND ITS TREATIES
   ========================================================= */
TOWN.push({id:'embassy',flag:'m11_amb',name:'السفارة',icon:'scarf',col:'#8fe0d0',x:1040,y:690,c:{reed:4,bstone:3},eff:l=>l?`تعقد معاهدات حتى الدرجة ${AR(l)}${l>1?`، وتزيد فرصة أن ينضم من يصالحك ${AR((l-1)*8)}٪`:''}`:'تعقد معاهدات مع قبائل الغبش'});
const townNow=()=>TOWN.filter(b=>!b.flag||P.flags[b.flag]);
const TREATY=[
  {id:'woods',name:'أهل الغابة',lv:1,n:6,types:['ghgnat','ghmud','ghwisp','ghspider','ghbat'],give:'الصحة +٢٥',b:{hp:25},gift:'ghwisp'},
  {id:'marsh',name:'أهل المستنقع',lv:2,n:8,types:['ghfrog','ghleech','ghfly','ghheron','ghreed','ghbell','ghgator','ghchoir'],give:'الرشاقة +٤ والحظ +٥',b:{agi:4,luk:5},gift:'ghheron'},
  {id:'bones',name:'أهل العظام',lv:3,n:5,types:['ghbone','ghcrab','ghcrow'],give:'الدفاع +٨',b:{def:8},gift:'ghcrab'},
  {id:'masks',name:'أصحاب الأقنعة',lv:4,n:5,types:['ghmask','ghmaskw','ghecho'],give:'الطاقة +١٤ والحكمة +٦',b:{mp:14,wis:6},gift:'ghmask'},
  {id:'fangs',name:'الأنياب',lv:5,n:5,types:['ghfang','ghalpha'],give:'الهجوم +١٠، ولا يعودون يحومون حول السور',b:{atk:10},gift:'ghfang'}];
const monPeace=()=>P.mon.peace||(P.mon.peace={}),monTreaty=()=>P.mon.treaty||(P.mon.treaty={});
const treatyN=t=>t.types.reduce((a,k)=>a+(monPeace()[k]||0),0);
function treatyState(t){return monTreaty()[t.id]?'own':townLv('embassy')<t.lv?'low':treatyN(t)<t.n?'few':'ok';}
function signTreaty(id){const t=TREATY.find(q=>q.id===id);if(!t||treatyState(t)!=='ok')return false;monTreaty()[id]=1;monSpark(8+t.lv*4);saveGame();return true;}
const treatyBonus=k=>TREATY.reduce((a,t)=>a+(P.mon.treaty&&P.mon.treaty[t.id]&&t.b[k]||0),0);

/* =========================================================
   WHAT THEY SAY: five moods, and for each one way to answer
   ========================================================= */
const MON_MOODS={fear:['خائف','طمئنه'],anger:['غاضب','اعتذر له'],sad:['حزين','اسمع له'],curious:['فضولي','احكِ له حكاية'],proud:['مغرور','امدحه']};
const MOOD_OK={fear:'يهدأ نَفَسه قليلًا.',anger:'ينخفض صوته.',sad:'يقترب خطوة.',curious:'تلمع عيناه.',proud:'يرفع رأسه راضيًا.'};
const TONE_NO={fear:'لا يحتاج إلى من يطمئنه!',anger:'علامَ تعتذر؟ لم يفهمك.',sad:'سكتّ تسمع، فظنّ أنك تستهين به.',curious:'لا وقت عنده للحكايات.',proud:'يرتاب من هذا المديح.'};
const MON_SAY={
  ghgnat:[['fear','لا تضربني! أنا صغيرة جدًا!'],['curious','زززز… هل عندكم مصابيح هناك؟']],
  ghmud:[['sad','كنت طين فخّار. لم يُكمل أحد صنعي.'],['fear','ابتعد… كل من اقترب داس عليّ.']],
  ghwisp:[['curious','من أين أتيت؟ هل في مكانك ضوء كثير؟'],['sad','كنت شمعة في عيد. ثم انتهى العيد.']],
  ghspider:[['anger','كسرتَ خيطي! ليلة كاملة وأنا أنسجه!'],['proud','انظر إلى شبكتي. هل رأيت مثلها؟']],
  ghbat:[['fear','من هناك؟ لا أرى! لا أرى!'],['curious','صوتك غريب. أعده، أريد أن أسمعه.']],
  ghbone:[['sad','أنتظر صاحبي منذ زمن. قال: لن أتأخر.'],['anger','دفنتُها هنا! من حفر أرضي؟']],
  ghcrab:[['proud','درعي هذا لم يكسره أحد، ولن تكسره.'],['fear','خلفي بيضي. خطوة أخرى وأقاتل!']],
  ghcrow:[['proud','أنا أذكى طير في الغبش، وأنت تعرف ذلك.'],['curious','ماذا في جيبك؟ هل يلمع؟']],
  ghmask:[['sad','نسيت من كنت تحت هذا.'],['anger','كلكم تحدّقون! ماذا تنظرون؟']],
  ghmaskw:[['curious','وجهك… هل هو قناع أيضًا؟'],['sad','كنت أُضحك الأطفال في الأعياد.']],
  ghecho:[['anger','من أيقظني؟… أيقظني… أيقظني…'],['proud','أنا أحفظ كل كلمة قيلت هنا منذ ألف سنة.']],
  ghfang:[['anger','أنتم أطفأتم نجومنا أولًا!'],['fear','إن عدتُ بلا صيد فسيعاقبني القائد.']],
  ghalpha:[['proud','خلفي عشرون نابًا. وخلفك من؟'],['anger','قطيعي جائع، وناركم تطرد الصيد!']],
  ghfrog:[['anger','سرقوا نقيقي! أنت واحد منهم!'],['sad','كنت أغنّي لأولادي قبل النوم.']],
  ghleech:[['fear','الملح! لا تقل إن معك ملحًا!'],['sad','كلهم يهربون حين يرونني.']],
  ghfly:[['proud','من يضيء هذا المستنقع كله؟ أنا!'],['curious','رأيت نارًا كبيرة في الشمال. أهي لكم؟']],
  ghheron:[['sad','أقف على ساق واحدة منذ مات صغيري. إن نزلت الثانية وصدّقت.'],['proud','لا تخطئ حربتي سمكة، ولا ضبًّا.']],
  ghreed:[['curious','سسس… قل كلمة… أحفظها لك…'],['fear','سسس… تأتي النار… تأتي دائمًا بعدكم…']],
  ghbell:[['sad','دنن… كانوا يجتمعون حين أرنّ. لم يعد أحد يجتمع.'],['curious','دنن؟ هل تسمعني حقًا؟']],
  ghgator:[['anger','نائم منذ مئة عام، فدستَ على ظهري!'],['proud','كم سنًّا ترى؟ عُدّها كلها.']],
  ghchoir:[['sad','(ثلاثة وجوه بلا أفواه، والدموع تكتب ما لا يُقال.)'],['fear','(تلتصق الوجوه بعضها ببعض وتنظر خلفها نحو المسرح.)']],
  ghmimic:[['proud','أستطيع أن أكون أي أحد! من تريد أن ترى؟'],['sad','إن خلعت كل الوجوه… لا يبقى أحد.'],['fear','لا تنظر إلى وجهي الآن. ليس لي وجه الآن!']]};
