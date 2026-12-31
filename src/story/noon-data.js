// الفصل الثاني عشر، البيانات: وحوش هضبة الظهيرة السوداء، وزجاج الشمس، وخيمة الأخوين، ومعاهدة أهل الظهيرة
'use strict';

/* =========================================================
   THE MONSTERS UNDER THE BLACK SUN
   ========================================================= */
Object.assign(PG,{
  sunliz:{body:'#e08a4a',dark:'#8a3a1c',belly:'#ffe2a8'},vult:{body:'#4a3448',belly:'#e8c8a0',wing:'#2e2034',dark:'#1a1020',eye:'#ffb02c',beak:'#e2a04a'},noonsc:{body:'#c8a060',dark:'#6a4424',light:'#f0d8a0',sting:'#ff5a3c'},
  lostsh:{core:'70,50,120',glow:'150,100,230',eye:'#f4ecff'},dial:{body:'#c8a878',light:'#f0dcb0',dark:'#6a5038',crystal:'#ffc24a',eyeGlow:'255,200,90'},shwolf:{body:'#1e1830',dark:'#0e0a18',belly:'#3e3460',eye:'#f4ecff'}});
{const keep=BEAST_ORDER.slice(),W=(id,o)=>{makeMonster(id,Object.assign({extra:{gold:0}},o));ENEMIES[id].sparks=o.sparks||1+Math.floor(o.lv/4);MON_WILD.push(id);};
  W('ghsunliz',{name:'سحلية الوهج',art:'lizard',pal:PG.sunliz,opt:{},lv:15,role:'swift',hpK:1.25,weak:'phys',resist:'fire',move:['لسعة حرّ',.3,1.45],drop:['shroom',.6],extra:{gold:0,look:'lizard'}});
  W('ghscarab',{name:'جُعَل الشمس',art:'scarab',pal:{body:'#33262a',dark:'#1a1216',light:'#e8c060',belly:'#5a3a30',claw:'#d8c090',eye:'#ff8a2c'},opt:{},lv:16,role:'tank',hpK:1.25,weak:'sand',resist:'phys',move:['دحرجة الجمرة',.3,1.5],drop:['nglass',.6]});
  W('ghvult',{name:'نسر العطش',art:'flyer',pal:PG.vult,opt:{scale:1.05},lv:16,role:'swift',fly:true,hpK:1.25,weak:'sand',ai:'drain',move:['نهب الظل',.35,1],drop:['bone',.6]});
  W('ghnoonsc',{name:'عقرب الظهيرة',art:'scorp',pal:PG.noonsc,opt:{},lv:17,role:'brute',hpK:1.25,weak:'phys',resist:'fire',ai:'poison',move:['لدغة الهاجرة',.35,1.25],drop:['nglass',.45],sfx:'hiss'});
  W('ghcamel',{name:'جمل السراب',art:'camel',pal:{body:'#e2b070',dark:'#8a5a34',light:'#f4dcb0',belly:'#f4dcb0',eye:'#3a86c8'},opt:{scale:.92},lv:17,role:'caster',hpK:1.45,weak:'fire',ai:'sleep',move:['نظرة السراب',.35,1],drop:['reedtea',.25],sparks:6});
  W('ghlost',{name:'ظلّ تائه',art:'spirit',pal:PG.lostsh,opt:{},lv:17,role:'caster',fly:true,hpK:1.3,weak:'fire',resist:'phys',ai:'magic',move:['لمسة بلا جسد',.45,1],drop:['dewcup',.4]});
  W('ghshwolf',{name:'ظلّ ذيب',art:'beast',pal:PG.shwolf,opt:{},lv:18,role:'swift',hpK:1.3,weak:'fire',move:['عضّة من الأرض',.32,1.5],drop:['bone',.6],sfx:'growl'});
  W('ghdial',{name:'حارس المزولة',art:'elemental',pal:PG.dial,opt:{crystals:true},lv:19,role:'tank',hpK:1.3,weak:'sand',resist:'fire',move:['ثقل الساعة',.28,1.5],drop:['nglass',.9],sfx:'growl',sparks:8});
  W('ghself',{name:'ظلّ ناصر',art:'shade',pal:{body:'#1a1430',dark:'#0e0a1c',light:'#6a4aa0',belly:'#2a2048',core:'40,28,80',glow:'150,100,230',eye:'#f4ecff'},opt:{scale:.78},lv:21,boss:true,hpK:1.5,weak:'fire',sparks:80,extra:{gold:0},
    intro:['في وسط القاعة يقف رجل بمصر وعصا. لا وجه له. تعرف وقفته… لأنها وقفتك.','«تأخرت. مشيت خلفك أربعين فصل صيف، ولم تلتفت مرة واحدة.»'],
    moves:{hit:{name:'ضربة عصاك أنت',k:1.2},big:{name:'ظهيرة بلا رحمة',k:1.15,fx:'fire',sfx:'eMagic',say:'يرفع عصاه نحو الشمس السوداء، فيقصر كل ظلّ في القاعة إلا هو!'},every:3,copy:true,rage:'يتشقق سواده، ويخرج من الشقوق ضوء عصر دافئ. «لماذا لا تلتفت؟» لعله يسمعك الآن.'},
    peace:{flag:'m12_one',yes:'تنزل عصاه قليلًا. وتميل رأسه كما تميل رأسك حين تفكر.',no:'يشتدّ سواده: «هذا ما كنت تقوله دائمًا.»',end:'يضع عصاه على الأرض، ويمشي نحوك خطوة خطوة… حتى تلتقي قدماه بقدميك.'},
    talk:[{line:'«كنت أحمل عنك الشمس كلها. هل رأيتني يومًا؟»',o:['لم أرك. وأنا آسف. الآن أراك.','أنت مجرد ظلّ.','لم أطلب منك شيئًا.']},
      {line:'«حين سقطتَ في الماء تركتَني على الحافة. مشيت وحدي لأول مرة.»',o:['وكيف كان المشي وحدك؟ احكِ لي.','كان عليك أن تلحقني.','وجدتُ غيرك.']},
      {line:'«وإن عدتُ… سأمشي خلفك مرة أخرى، ولا أحد يلتفت.»',o:['لا تمشِ خلفي. امشِ معي.','هذا مكان الظلال.','سألتفت أحيانًا.']}],
    onWin:()=>noonWon(),after:()=>noonEnd()});
  BEAST_ORDER.length=0;BEAST_ORDER.push(...keep);}
Object.assign(ITEMS,{
  nglass:{name:'زجاج الشمس',mat:true,icon:'gem',col:'#e8a04a',desc:'رمل ذاب تحت الشمس السوداء. دافئ حتى في الليل.'},
  parasol:{name:'مظلّة أم ظليل',key:true,icon:'scarf',col:'#d8604a',desc:'نسجتها من ظلال من مرّوا بها. تبطئ لفح الظهيرة إلى النصف.'},
  myshade:{name:'ظلّ ناصر',key:true,icon:'boot',col:'#8a6ac8',desc:'يمشي معك لا خلفك. ثالث ما استردّ مما ضاع.'}});
MON_RES.push(['nglass','زجاج']);
MON_CRAFT.push(['reedtea',3,{nglass:1,shroom:6},'m12_camp']);

/* ---------- a sixth storey for the tree ---------- */
TREE.push(
  {id:'c6',br:'core',ch:12,need:'c12boss',x:3,y:5,cost:110,req:['c5'],name:'ظلّ طويل',icon:'boot',desc:'ظلّك يضرب بعدك أكثر من قبل بكثير (+٢٠٪).'},
  {id:'p5',br:'pack',ch:12,x:4,y:5,cost:90,req:['p4'],name:'كتف بكتف',icon:'heart',desc:'إن ضرب رفيقاك العدو نفسه في جولة واحدة زادت الضربة الثانية ٦٠٪ بدل ٢٥٪.'},
  {id:'t6',br:'tongue',ch:12,x:7,y:5,cost:90,req:['t5'],name:'كلمة واحدة تكفي',icon:'honey',desc:'كل وحش يحتاج في الحديث إلى قلب أقل.'});
TOWN.push({id:'tower',flag:'m12_duo',name:'خيمة الأخوين',icon:'scarf',col:'#d8604a',x:900,y:180,c:{nglass:3,bone:6},eff:l=>l?`يضرب رفيقك الثاني بـ${AR(75+l*7)}٪ من قوته`:'يقوى فيها رفيقك الثاني'});
TREATY.push({id:'noon',name:'أهل الظهيرة',lv:4,n:8,types:['ghsunliz','ghscarab','ghvult','ghnoonsc','ghcamel','ghlost','ghshwolf','ghdial'],give:'الصحة +٣٠ والدفاع +٥',b:{hp:30,def:5},gift:'ghcamel'});
Object.assign(MON_SAY,{
  ghsunliz:[['fear','قدماي تحترقان! لا تأخذ هذه البقعة مني!'],['proud','أقف تحت الشمس السوداء ساعة كاملة. وأنت؟']],
  ghscarab:[['proud','دحرجت هذه الجمرة من طرف الدنيا. وحدي.'],['anger','ابتعد عن جمرتي! ليست كرة!']],
  ghvult:[['curious','هل أنت ميت أم قريب من ذلك؟ أسأل فقط.'],['sad','كلما نزلت إلى أحد هرب. أردت أن أسأل عن الماء.']],
  ghnoonsc:[['anger','رفعت الحجر عني! كان آخر ظلّ في المكان!'],['fear','لا تقترب! إن لدغتك متنا كلانا من الخوف!']],
  ghcamel:[['sad','صاحبي قال: ارتوِ ثم نمشي. وحين رفعت رأسي لم أجده.'],['curious','هل رأيت الواحة؟ كانت هنا قبل قليل.']],
  ghlost:[['sad','لا أتذكر من كان يمشي فوقي.'],['fear','لا تطفئ النور! إن أُطفئ ذهبت!']],
  ghshwolf:[['anger','صاحبي باعني بقطعة لحم!'],['sad','أعوي ولا يخرج شيء. من كان يعوي هو.']],
  ghdial:[['proud','أنا أقول متى تنتهي الظهيرة. ولم أقلها بعد.'],['curious','كم الساعة في بلادكم؟ هل ما زالت تمشي؟']]});
