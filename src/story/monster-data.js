// قوس الوحش (الفصول ١٠ إلى ١٩): الهيئات، ووحوش أرض الغبش، والأغراض، وشجرة المهارات، ومباني القرية
// المخطط الكامل للفصول العشرة في docs/monster-arc.md
'use strict';

/* =========================================================
   FORMS: five tiers, three paths. The first is the weakest monster in the whole game
   ========================================================= */
const PATHS={fang:{name:'الناب',col:'#ff7a5a',note:'القوة والضربات القاضية'},wing:{name:'الجناح',col:'#7fc4ff',note:'السرعة والتفادي وامتصاص الصحة'},rock:{name:'الصخر',col:'#e0b45a',note:'الصمود والدرع والجمر'}};
const G0={weak:null,resist:null};
const FORM_DEF=[
  // id, name, path, tier, art, palette, options, multipliers, line
  ['dabling','الضُّبيب',null,1,'lizard',{body:'#c9a46a',dark:'#8a6a3e',belly:'#efdcb4'},{scale:.72},{hp:.78,mp:.9,atk:.8,def:.75,agi:1,wis:.9,luk:1.3},'ضبّ رضيع بحجم الكف. لا أحد يخافه، ولا حتى الجراد.'],
  ['gwolf','ذيب الغبش','fang',2,'beast',{body:'#8a6fa8',dark:'#574270',belly:'#cbb9de',eye:'#ffd04a'},{},{hp:1.05,mp:.9,atk:1.25,def:.95,agi:1.1,wis:.8,luk:1.1},'عضّته تسبق صوته. أول هيئة يهابها أهل الغبش.'],
  ['gbat','خفّاش الغبش','wing',2,'flyer',{body:'#4a5a8a',wing:'#6a86c4',belly:'#8fa6d8',eye:'#bfe9ff',beak:'#ffffff',dark:'#2a3560'},{bat:true},{hp:.92,mp:1.2,atk:1,def:.85,agi:1.45,wis:1.15,luk:1.2},'يسمع الشرر قبل أن يلمع، ويمرّ بين الضربات.'],
  ['gscorp','عقرب الجمر','rock',2,'scorp',{body:'#7a5a4a',dark:'#4a342a',light:'#c98a5a',sting:'#ff8a3c'},{},{hp:1.25,mp:1,atk:1.05,def:1.35,agi:.8,wis:1.05,luk:1},'درعه من حصى، وفي ذيله جمرة لا تنطفئ.'],
  ['gleopard','نمر الشفق','fang',3,'beast',{body:'#d98a6a',dark:'#8a4a3a',belly:'#f6d8c4',eye:'#a8e05a',spot:'#5a2a22'},{spots:true,longTail:true},{hp:1.2,mp:1,atk:1.5,def:1.1,agi:1.35,wis:.95,luk:1.3},'يمشي على أطراف الضوء. من رآه مرة لا يراه ثانية.'],
  ['ghawk','صقر الغبش','wing',3,'flyer',{body:'#5a6a8a',belly:'#d8e4f4',wing:'#3f4f70',dark:'#2a3650',eye:'#ffcc33',beak:'#e9c86a'},{},{hp:1.05,mp:1.35,atk:1.25,def:1,agi:1.75,wis:1.4,luk:1.3},'يحمل الريح تحت جناحيه.'],
  ['ggolem','عملاق الحصى','rock',3,'elemental',{body:'#8a7a6a',light:'#b8a890',dark:'#5a4c40',crystal:'#ffb05a',eyeGlow:'255,170,80'},{crystals:true},{hp:1.55,mp:1.1,atk:1.25,def:1.75,agi:.75,wis:1.2,luk:1},'كل حجر فيه أعطاه إياه أحد أهل القرية.'],
  ['gstar','ذيب النجوم','fang',4,'starwolf',{body:'#3a4a7a',dark:'#22305a',light:'#8fb0f0',belly:'#8fa6e0',eye:'#ffe58a',mane:'#c8d8ff',spot:'#ffffff'},{},{hp:1.45,mp:1.2,atk:1.85,def:1.3,agi:1.55,wis:1.2,luk:1.5},'السماء التي نسيها الناس ما زالت على ظهره.'],
  ['ggriffin','عنقاء الغبش','wing',4,'griffin',{body:'#8a6ad0',belly:'#fff1d0',wing:'#8a5ac4',dark:'#5a3a8a',eye:'#ffcc33',beak:'#e9c86a'},{},{hp:1.3,mp:1.6,atk:1.55,def:1.2,agi:2,wis:1.8,luk:1.5},'لا يعلوها إلا ما هو أقدم منها.'],
  ['gobsid','عملاق السَّبَج','rock',4,'elemental',{body:'#2a2434',light:'#5a4a72',dark:'#16121e',crystal:'#ff6a3c',eyeGlow:'255,110,60'},{crystals:true,scale:1.25},{hp:2,mp:1.3,atk:1.6,def:2.2,agi:.8,wis:1.5,luk:1.1},'زجاج أسود وُلد في قلب بركان.'],
  ['gdrake','تنّين الغبش','fang',5,'kdrake',{body:'#5a2a6a',belly:'#c47ad8',wing:'#7a3a9a',dark:'#2a1236',eye:'#ffe04a',beak:'#e9c86a'},{scale:1.2},{hp:1.9,mp:1.5,atk:2.35,def:1.7,agi:1.7,wis:1.6,luk:1.6},'آخر ما يراه من ظلم الضعفاء.'],
  ['gdawn','عنقاء الفجر','wing',5,'dawnbird',{body:'#ff8a4a',belly:'#fffbe8',wing:'#ff8a5a',dark:'#c44a2a',eye:'#ffffff',beak:'#fff1c0'},{scale:1.25},{hp:1.7,mp:2,atk:2,def:1.55,agi:2.4,wis:2.3,luk:1.8},'حيث تطير ينتهي الغبش ويبدأ الصبح.'],
  ['gmount','الجبل الماشي','rock',5,'mountking',{body:'#5a5a62',light:'#8a8a92',dark:'#34343c',crystal:'#6fae5a',eyeGlow:'#c8ff78'},{crystals:true,scale:1.25},{hp:2.6,mp:1.5,atk:2,def:2.8,agi:.85,wis:1.9,luk:1.2},'على ظهره قرية كاملة، ونوافذها مضاءة.'],
];
const TIER_NEED={1:{lv:1,sp:0,ch:10},2:{lv:5,sp:12,ch:10},3:{lv:16,sp:80,ch:12},4:{lv:24,sp:150,ch:14},5:{lv:33,sp:240,ch:17}};
const FORMS={},FORM_ORDER=[];
{const keep=BEAST_ORDER.slice();   // the human encyclopedia keeps to the human world
  for(const [id,name,path,tier,art,pal,opt,k,desc] of FORM_DEF){makeMonster(id,{name,art,pal,opt,lv:1,role:'brute',fly:art==='flyer'||art==='griffin'||art==='dawnbird'});if(id==='dabling')ENEMIES[id].look='lizard';FORMS[id]={id,name,path,tier,k,desc};FORM_ORDER.push(id);}
  BEAST_ORDER.length=0;BEAST_ORDER.push(...keep);}

/* =========================================================
   THE MONSTERS OF GHABASH
   ========================================================= */
const MON_WILD=[];   // the encyclopedia of this world
const PG={
  gnat:{body:'#8a7ac4',dark:'#2a2240'},mud:{body:'#6a58b8',light:'#b8a8d8',dark:'#4a3e66'},wisp:{core:'220,240,255',glow:'140,170,255',eye:'#2a2a5a'},
  spider:{body:'#5a3a6a',dark:'#33203e',light:'#9a7ab0',eye:'#ffcf5a'},dbat:{body:'#6a3a5a',wing:'#8a4a70',belly:'#a86a8a',eye:'#ffd04a',beak:'#ffffff',dark:'#3a1e32'},
  bone:{body:'#d8d0bc',dark:'#8a8270',belly:'#f3eee0',eye:'#ff6a5a'},ash:{body:'#6a6a74',dark:'#3a3a44',light:'#a0a0ac'},crow:{body:'#2e2a3e',belly:'#5a5272',wing:'#3e3856',dark:'#17142a',eye:'#ff9a4a',beak:'#8a8294'},
  mask:{body:'#e8e0d0',dark:'#4a3a5a',trim:'#a8323f',skin:'#efe8da',head:'#5a3a6a',weapon:'#c9b8e0',shield:'#8a5ac4'},maskwisp:{core:'255,230,220',glow:'220,110,140',eye:'#4a0e22'},
  echo:{body:'#5a5a7a',light:'#8a8ab0',dark:'#34344e',crystal:'#b8a0ff',eyeGlow:'190,160,255'},black:{body:'#2a2630',dark:'#141218',belly:'#5a5262',eye:'#ff4a3a'},
  collector:{body:'#6a4a8a',light:'#a88ad0',dark:'#2a1a3a',trim:'#e9d8a0',horn:'#e9d8a0',eye:'#ffe58a',robe:'#3a2452',glow:'190,140,255',blade:'#d8c0ff',crown:'#e9d8a0'}};
{const keep=BEAST_ORDER.slice(),W=(id,o)=>{makeMonster(id,Object.assign({extra:{gold:0}},o));ENEMIES[id].sparks=o.sparks||1+Math.floor(o.lv/4);MON_WILD.push(id);};
  W('ghgnat',{name:'بعوضة الغبش',art:'flyer',pal:PG.gnat,opt:{scale:.8},lv:1,role:'swift',fly:true,hpK:.62,weak:'fire',move:['وخزة',.2,1.2],drop:['moss',.35],extra:{gold:0,look:'insect',evade:.03}});
  W('ghmud',{name:'طينون',art:'blob',pal:PG.mud,opt:{scale:.85},lv:1,role:'brute',hpK:.75,weak:'sand',move:['لطمة طين',.2,1.2],drop:['moss',.45]});
  W('ghwisp',{name:'قبس تائه',art:'spirit',pal:PG.wisp,opt:{scale:.85},lv:2,role:'caster',hpK:.8,fly:true,weak:'phys',resist:'fire',ai:'magic',move:['وميض بارد',.4,1],drop:['dewcup',.2]});
  W('ghspider',{name:'شوّاكة',art:'spider',pal:PG.spider,opt:{scale:.9},lv:3,role:'brute',hpK:.85,weak:'fire',ai:'poison',move:['عضّة سامة',.25,1.1],drop:['moss',.4],extra:{gold:0,look:'spider'}});
  W('ghbat',{name:'خفّاش الشفق',art:'flyer',pal:PG.dbat,opt:{bat:true,scale:.9},lv:3,role:'swift',hpK:.85,fly:true,weak:'sand',ai:'drain',move:['امتصاص',.3,.9],drop:['gberry',.25]});
  W('ghbone',{name:'كلب العظام',art:'beast',pal:PG.bone,opt:{},lv:5,role:'brute',hpK:1.25,weak:'fire',move:['نهشة',.28,1.4],drop:['bone',.6],sfx:'growl'});
  W('ghcrab',{name:'سرطان الرماد',art:'crab',pal:PG.ash,opt:{},lv:5,role:'tank',hpK:1.25,weak:'sand',resist:'phys',move:['كلّابة',.25,1.35],drop:['bstone',.6]});
  W('ghcrow',{name:'غراب الغبش',art:'flyer',pal:PG.crow,opt:{},lv:6,role:'swift',fly:true,hpK:1.25,weak:'sand',move:['نقرة',.3,1.4],drop:['bone',.45]});
  W('ghmask',{name:'لابس القناع',art:'warrior',pal:PG.mask,opt:{},lv:7,role:'brute',hpK:1.25,weak:'fire',move:['طعنة بلا اسم',.28,1.45],drop:['bone',.4]});
  W('ghmaskw',{name:'قناع هائم',art:'spirit',pal:PG.maskwisp,opt:{},lv:8,role:'caster',fly:true,hpK:1.25,weak:'phys',ai:'sleep',move:['همسة النسيان',.35,1],drop:['dewcup',.3]});
  W('ghecho',{name:'حارس الصدى',art:'elemental',pal:PG.echo,opt:{crystals:true},lv:9,role:'tank',hpK:1.25,weak:'sand',resist:'phys',move:['ارتداد',.25,1.4],drop:['bstone',.8],sparks:5});
  W('ghfang',{name:'ناب أسود',art:'beast',pal:PG.black,opt:{horns:'spike'},lv:6,role:'swift',hpK:1.25,weak:'fire',move:['وثبة',.3,1.45],drop:['bone',.7],sfx:'growl',sparks:3});
  W('ghalpha',{name:'قائد الأنياب',art:'beast',pal:PG.black,opt:{horns:'spike',mane:true,scale:1.3},lv:8,role:'brute',hpK:3,weak:'fire',move:['عواء ونهشة',.35,1.5],drop:['bone',1],sfx:'growl',sparks:12});
  W('namekeeper',{name:'جامع الأسماء',art:'sultan',pal:PG.collector,opt:{scale:.74},lv:10,boss:true,hpK:1,weak:'phys',sparks:40,extra:{gold:0},
    intro:['آلاف الأسماء تهمس من الجدران… ثم تسكت كلها مرة واحدة.','«أهلًا أيها الضبّ الصغير. جئت تبحث عن اسم؟ عندي اسمك هنا، في جيبي.»'],
    moves:{hit:{name:'خطّ على الورق',k:1.05},big:{name:'نداء بأسماء منسية',k:1.1,fx:'sand',sfx:'eMagic',say:'جامع الأسماء يفتح كتابه، فتندفع منه أسماء تصرخ!'},every:3,rage:'«هذه الأسماء لي! أصحابها نسوها!» وتتمزق صفحات كتابه في الهواء.'},
    onWin:()=>monNameWon(),after:()=>monChapterEnd()});
  BEAST_ORDER.length=0;BEAST_ORDER.push(...keep);}

/* =========================================================
   ITEMS
   ========================================================= */
Object.assign(ITEMS,{
  moss:{name:'طحلب مضيء',mat:true,icon:'leaf',col:'#5fae7a',desc:'ينمو على جذوع الغبش. وقود النار ومهد الجحور.'},
  bone:{name:'عظم قديم',mat:true,icon:'spike',col:'#c9bfa4',desc:'من سهل العظام. صلب كالخشب وأخفّ منه.'},
  bstone:{name:'حصى أسود',mat:true,icon:'stone',col:'#5a5570',desc:'أساس الأسوار والمباني.'},
  shroom:{name:'فطر الغبش',mat:true,icon:'sweets',col:'#b07ad8',desc:'طعام أهل القرية كلهم، وأجر التدريب.'},
  gberry:{name:'توت مضيء',use:'hp',amount:45,icon:'dates',col:'#7a5ad8',desc:'يعيد ٤٥ من الصحة. طعمه مثل حلم حلو.'},
  dewcup:{name:'ندى الغبش',use:'mp',amount:18,icon:'flask',col:'#5fa8d8',desc:'يعيد ١٨ من الطاقة.'},
  mossbalm:{name:'مرهم الطحلب',use:'cure',amount:35,icon:'honey',col:'#5fae7a',desc:'يشفي من السمّ والنعاس، ويعيد ٣٥ من الصحة.'},
  myname:{name:'اسم ناصر',key:true,icon:'gem',col:'#e9c86a',desc:'كلمة صغيرة دافئة، كُتبت بخط أمه. أول ما استردّ مما ضاع.'},
});
const MON_RES=[['moss','طحلب'],['bone','عظم'],['bstone','حصى'],['shroom','فطر']];

/* =========================================================
   THE SKILL TREE: sparks open its nodes
   x, y: place in the drawing (columns 0-6, rows 0-4)
   ========================================================= */
const TREE=[
  {id:'c1',br:'core',x:3,y:0,cost:3,name:'جلد أقسى',icon:'shield',desc:'الصحة +١٢ والدفاع +٢.',bonus:{hp:12,def:2}},
  {id:'c2',br:'core',x:3,y:1,cost:6,req:['c1'],name:'لعق الجراح',icon:'heart',desc:'قدرة: تعيد جزءًا كبيرًا من صحتك.',ab:{mp:4,target:'party',gen:{selfHeal:1}}},
  {id:'c3',br:'core',x:3,y:2,cost:14,req:['c2'],name:'غريزة البقاء',icon:'eye',desc:'حين تقلّ صحتك عن الثلث يزيد دفاعك ٤٠٪.'},
  {id:'c4',br:'core',x:3,y:3,cost:30,req:['c3'],name:'نَفَس الغبش',icon:'wind',desc:'الطاقة +١٦ والحكمة +٤.',bonus:{mp:16,wis:4}},
  {id:'c5',br:'core',x:3,y:4,cost:70,req:['c4'],name:'قلب الوحش',icon:'gem',desc:'كل خصائصك +٨٪.'},
  {id:'f1',br:'fang',x:1,y:0,cost:4,name:'عضّة',icon:'spike',desc:'قدرة: ضربة قوية على عدو واحد.',ab:{mp:3,target:'one',gen:{strike:1.65}}},
  {id:'f2',br:'fang',x:1,y:1,cost:9,req:['f1'],name:'مخالب',icon:'sword',desc:'الهجوم +٤.',bonus:{atk:4}},
  {id:'f3',br:'fang',x:0,y:2,cost:20,req:['f2'],name:'هيجان',icon:'bolt',desc:'قدرة: تنهش كل الأعداء.',ab:{mp:8,target:'all',gen:{strikeAll:.9}}},
  {id:'f4',br:'fang',x:1,y:3,cost:32,req:['f2'],name:'رائحة الدم',icon:'eye',desc:'فرصة الضربة القاضية +١٢٪.'},
  {id:'f5',br:'fang',x:0,y:4,cost:60,req:['f3','f4'],name:'فكّ الوادي',icon:'spike',desc:'قدرة: عضّة هائلة على عدو واحد.',ab:{mp:14,target:'one',gen:{strike:2.8}}},
  {id:'w1',br:'wing',x:5,y:0,cost:4,name:'غبار العيون',icon:'dust',desc:'قدرة: غبار يصيب كل الأعداء (رمل).',ab:{mp:5,target:'all',gen:{el:'sand',k:1.35,add:5,fx:'sand',sfx:'sand'}}},
  {id:'w2',br:'wing',x:5,y:1,cost:9,req:['w1'],name:'خفّة',icon:'wind',desc:'الرشاقة +٤ والحظ +٣.',bonus:{agi:4,luk:3}},
  {id:'w3',br:'wing',x:6,y:2,cost:20,req:['w2'],name:'امتصاص',icon:'heart',desc:'قدرة: ضربة تعيد إليك نصف ضررها صحةً.',ab:{mp:7,target:'one',gen:{drain:1.45}}},
  {id:'w4',br:'wing',x:5,y:3,cost:32,req:['w2'],name:'ظلّ سريع',icon:'foot',desc:'فرصة تفادي الضربات +١٢٪.'},
  {id:'w5',br:'wing',x:6,y:4,cost:60,req:['w3','w4'],name:'زوبعة الغبش',icon:'wind',desc:'قدرة: زوبعة تلتهم الساحة (رمل).',ab:{mp:16,target:'all',gen:{el:'sand',k:2.8,add:20,fx:'sand',sfx:'sand'}}},
  {id:'r1',br:'rock',x:2,y:1,cost:7,req:['c1'],name:'نفخة الجمر',icon:'flame',desc:'قدرة: جمرة حارقة على عدو واحد (نار).',ab:{mp:5,target:'one',gen:{el:'fire',k:2.5,add:8,fx:'fire',sfx:'fire'}}},
  {id:'r2',br:'rock',x:2,y:2,cost:14,req:['r1'],name:'قشرة صلبة',icon:'shield',desc:'قدرة: ترفع دفاعك ثلاث جولات.',ab:{mp:5,target:'self',gen:{shell:1}}},
  {id:'r3',br:'rock',x:2,y:3,cost:34,req:['r2'],name:'ظهر الجبل',icon:'stone',desc:'كل ضرر يصيبك ينقص ١٥٪.'},
  {id:'r4',br:'rock',x:2,y:4,cost:62,req:['r3'],name:'زئير البركان',icon:'flame',desc:'قدرة: نار تلتهم كل الأعداء.',ab:{mp:16,target:'all',gen:{el:'fire',k:2.6,add:18,fx:'fire',sfx:'fire'}}},
  {id:'p1',br:'pack',x:4,y:1,cost:7,req:['c1'],name:'نداء القطيع',icon:'heart',desc:'رفيقك من القطيع يضرب أقوى ٢٠٪.'},
  {id:'p2',br:'pack',x:4,y:2,cost:14,req:['p1'],name:'صيد مشترك',icon:'gem',desc:'الشرر من المعارك +٣٠٪.'},
  {id:'p3',br:'pack',x:4,y:3,cost:34,req:['p2'],name:'دم واحد',icon:'leaf',desc:'كل ضربة من رفيقك تعيد إليك بعض صحتك.'},
  {id:'p4',br:'pack',x:4,y:4,cost:62,req:['p3'],name:'لا أحد يُنسى',icon:'cup',desc:'إن سقط رفيقك يقوم مرة واحدة في كل معركة.'},
];
const TREE_BR={core:['الأصل','#e9d8a0'],fang:['الناب','#ff7a5a'],wing:['الجناح','#7fc4ff'],rock:['الصخر','#ffb05a'],pack:['القطيع','#7be0a0']};
const nodeOf=id=>TREE.find(n=>n.id===id);
TREE.forEach(n=>{if(n.ab)ABILITIES.push(Object.assign({id:'m_'+n.id,node:n.id,mon:true,type:'skill',lv:1,name:n.name,icon:n.icon,desc:n.desc},n.ab));});

/* =========================================================
   THE VILLAGE OF THE FORGOTTEN: seven buildings, five levels each
   ========================================================= */
const TOWN=[
  {id:'fire',name:'النار الكبرى',icon:'flame',col:'#ff9a4a',x:620,y:452,c:{moss:5,bone:3},eff:l=>`تشفيك وتشفي القطيع. سقف بقية المباني: ${AR(Math.min(5,l+1))}`},
  {id:'den',name:'الجحور',icon:'heart',col:'#c98a5a',x:400,y:330,c:{moss:5,bstone:2},eff:l=>`تتسع لـ${AR(3+l*2)} وحوش في القطيع`},
  {id:'farm',name:'حقل الفطر',icon:'sweets',col:'#b07ad8',x:860,y:670,c:{moss:4,bone:2},eff:l=>l?`${AR(l*5)} حبّات فطر كل يوم`:'فطر كل يوم'},
  {id:'ring',name:'ساحة التدريب',icon:'sword',col:'#e0584a',x:380,y:680,c:{bone:5,bstone:3},eff:l=>`تدرّب القطيع حتى المستوى ${AR(townTrainCap(l))}${l>1?`، وتُرقّيه حتى الرتبة ${AR(l-1)}`:''}`},
  {id:'craft',name:'ورشة العظم',icon:'dagger',col:'#d8d0bc',x:850,y:320,c:{bone:5,bstone:3},eff:l=>l?`هجومك +${AR(l*2)} ودفاعك +${AR(l*2)}، ومؤن للرحلة`:'تقوّيك وتصنع المؤن'},
  {id:'wall',name:'السور',icon:'shield',col:'#8a8ab0',x:1130,y:360,c:{bstone:6,bone:2},eff:l=>l?`يُضعف غارات الأنياب ${AR(l*10)}٪`:'يحمي القرية من الغارات'},
  {id:'shrine',name:'حجر الشرر',icon:'gem',col:'#8fd0ff',x:620,y:240,c:{bstone:5,moss:4},eff:l=>l?`${AR(l*4)} شرر كل يوم`:'شرر كل يوم'},
];
const townOf=id=>TOWN.find(b=>b.id===id);
const TOWN_MAX=5,townTrainCap=l=>3+l*3;
// how far the great fire may grow in each chapter; the rest may stand one level above it
const fireCap=()=>P.flags.c12boss?5:P.flags.c11boss?4:P.flags.c10boss?3:2;
