// الفصل العاشر: الضُّبيب — أرض الغبش، وقرية المنسيّين، وغارة الأنياب، وكهف الأسماء، وجامع الأسماء
'use strict';

/* =========================================================
   A LAND BETWEEN SLEEP AND WAKING: always the same violet dusk
   ========================================================= */
Object.assign(BIOMES,{
  ghabash:{base:['#5a5478','#504a6c','#666086'],speck:['#7a72a0','#443e5e','#8fd0c0'],path:'#8a7f9c',pathEdge:'rgba(40,30,60,.35)',grass:'rgba(120,110,170,.5)',tree:'gdead',rock:'mudrock',bare:'shrub',step:'dirt',music:'forest',townMusic:'night',water:['#6a7ac4','#4a5aa0'],
    bt:{s0:'#3a3258',s1:'#a58ac0',r0:'#2e2848',r1:'#4a4270',g0:'#665f8a',g1:'#4a4468',grass:'rgba(150,140,200,.45)'}},
  ghcave:{base:['#2a2440','#241e38','#342c4e'],speck:['#5a4a82','#8a78c0','#1a1428'],floor:['#4a4268','#423a5e'],wall:['#1a1428','#3a305a','#8a78c0'],step:'stone',music:'fort',dark:true,crystal:'mushroom',
    bt:{s0:'#120e1e',s1:'#3a2e5a',r0:'#1c1630',r1:'#30264e',g0:'#4a4268',g1:'#2a2440',grass:'rgba(170,150,240,.3)'}}});
let MON_LAMP=null;   // the light of the great fire, wider with every level
const inGhabash=()=>!!(scene.area&&/^m_/.test(scene.id));

/* ---------- embers of light and heaps of stuff: there again every day ---------- */
const orbFree=id=>P.mon&&P.mon.orbs[id]!==dayNow();
const ember=(id,x,y,n=2)=>({mon:true,kind:'ember',id,x,y,n,r:30,on:()=>isMon()&&orbFree(id),onAct:()=>takeOrb({id,n})});
const heap=(id,x,y,res,n=3)=>({mon:true,kind:'heap',id,x,y,res,n,r:38,on:()=>isMon()&&orbFree(id),onAct:()=>takeOrb({id,n,res})});
function takeOrb(o){
  if(!orbFree(o.id))return;P.mon.orbs[o.id]=dayNow();
  if(o.res){P.inv[o.res]=(P.inv[o.res]||0)+o.n;SFX.play('rustle');SFX.play('itemGet',{d:.1});showToast('note',`${ITEMS[o.res].name} ×${AR(o.n)}`,1.6);}
  else{monSpark(o.n);SFX.play('mystic');showToast('note',`جمرة شرر<small>+${AR(o.n)} شرارة لشجرة المهارات</small>`,1.6);}
  saveGame();
}
const lumi=(x,y,v=0,s=1)=>({mon:true,kind:'glow',x,y,v,s});

/* =========================================================
   PLACES
   ========================================================= */
const bldFeature=b=>({mon:true,kind:'bld',b:b.id,x:b.x,y:b.y,col:b.id==='wall'?14:b.id==='ring'||b.id==='farm'?0:34,r:b.id==='ring'||b.id==='farm'?64:78,on:()=>isMon()&&!!P.flags.m_elder&&(!b.flag||!!P.flags[b.flag]),onAct:()=>openMenu('town')});
defineArea({id:'m_woods',name:'غابة الغبش',kind:'field',biome:'ghabash',W:1560,H:900,seed:101,twilight:.5,
  paths:[{pts:[[0,480],[170,480],[420,500],[640,400],[860,420],[1080,560],[1300,520],[1560,470]],w:58},{pts:[[640,400],[620,220]],w:44},{pts:[[860,420],[900,700]],w:44}],
  features:[{mon:true,kind:'mirror',x:180,y:360,col:34,r:74,onAct:()=>openDialog(MIRROR)},
    ember('w1',420,640),ember('w2',620,190,3),ember('w3',1010,300),ember('w4',1240,720,3),ember('w5',900,760),
    heap('wa',330,390,'moss',4),heap('wb',760,620,'moss',4),heap('wc',1130,680,'bone',3),heap('wd',560,560,'bone',3),heap('we',1380,360,'shroom',5),heap('wf',980,540,'bstone',3),
    {mon:true,kind:'cage',id:'raf',x:900,y:640,col:22,r:70,on:()=>isMon()&&!P.flags.m_raf,onAct:()=>openDialog(RAF_CAGE)},
    lumi(250,620,0,1.4),lumi(500,330,1,1.1),lumi(720,300,2,1.5),lumi(1170,430,0,1.2),lumi(1010,760,1,1.6),lumi(1420,620,2,1.3),lumi(110,560,2,1)],
  exits:[{edge:'w',x:0,y:480,r:46,to:'m_river',at:{x:2230,y:1160},dir:'left',need:'m16_told',block:'من الغرب رائحة ماء قديم. تنسى لماذا جئت، فتعود'},{edge:'e',x:1560,y:470,r:50,to:'m_village',at:{x:60,y:470},dir:'right',need:'m_raf',block:'صوت استغاثة خافت يأتي من الجنوب. لا تتركه'}],
  keep:[[180,360,120],[170,480,90],[900,650,90],[620,200,50]],density:78,rockShare:.22,spawn:{x:240,y:500},
  inn:{x:240,y:500},innName:'غابة الغبش',mist:()=>.55,
  enc:{groups:[['ghgnat'],['ghmud'],['ghwisp'],['ghgnat','ghgnat'],['ghspider'],['ghbat'],['ghmud','ghgnat'],['ghspider','ghwisp']]}});
defineArea({id:'m_village',name:'قرية المنسيّين',kind:'town',biome:'ghabash',W:1240,H:900,seed:102,twilight:.42,
  plaza:{x:620,y:476,rx:150,ry:92},
  paths:[{pts:[[480,476],[0,476]],w:52},{pts:[[760,476],[1240,476]],w:52},{pts:[[620,390],[620,280]],w:44},{pts:[[540,540],[430,650]],w:42},{pts:[[700,540],[800,640]],w:42},{pts:[[530,420],[430,360]],w:42},{pts:[[710,420],[830,345]],w:42},{pts:[[620,560],[620,900]],w:48},{pts:[[720,520],[900,575],[1030,640]],w:38},{pts:[[560,395],[490,270],[480,0]],w:40}],
  features:TOWN.map(bldFeature).concat([{mon:true,kind:'mirror',x:330,y:200,col:34,r:74,onAct:()=>openDialog(MIRROR)},
    heap('va',120,545,'moss',3),heap('vb',1080,560,'shroom',4),ember('v1',150,220,2),ember('v2',1100,800,2),
    lumi(500,640,0,1.1),lumi(716,250,2,1),lumi(180,420,1,1.2),lumi(1180,620,2,1.3),lumi(250,320,0,.9)]),
  exits:[{edge:'s',x:620,y:900,r:46,to:'m_reeds',at:{x:800,y:60},dir:'down',need:'m11_told',block:'الدرب الجنوبي غارق في الضباب. ولا صوت يأتي منه أبدًا'},{edge:'w',x:0,y:476,r:46,to:'m_woods',at:{x:1510,y:470},dir:'left'},{edge:'n',x:480,y:0,r:46,to:'m_vigil',at:{x:1000,y:1250},dir:'up',need:'m15_link',block:'ليل الشمال مضاء أكثر مما يجب. ليس الآن'},{edge:'e',x:1240,y:476,r:46,to:'m_bones',at:{x:60,y:500},dir:'right',need:'m_raid',block:'الشيخ حصى: لا تخرج إلى سهل العظام والأنياب حول القرية'}],
  keep:TOWN.map(b=>[b.x,b.y,110]).concat([[330,200,90],[620,620,80]]),density:12,rockShare:.4,
  inn:{x:620,y:560},innName:'قرية المنسيّين',arrive:{x:620,y:560,dir:'up'},mist:()=>.3});
AREAS.m_village.lights.push(MON_LAMP=[620,420,0,1]);
defineArea({id:'m_bones',name:'سهل العظام',kind:'field',biome:'ghabash',W:1700,H:940,seed:103,twilight:.58,
  paths:[{pts:[[0,500],[260,500],[520,360],[820,420],[1080,620],[1360,520],[1520,300]],w:62},{pts:[[1360,520],[1700,500]],w:54},{pts:[[820,420],[760,740],[900,940]],w:48},{pts:[[820,420],[800,200],[820,0]],w:48}],
  features:[{mon:true,kind:'cage',id:'hud',x:560,y:250,col:22,r:70,on:()=>isMon()&&!P.flags.m_hud,onAct:()=>openDialog(HUD_CAGE)},{mon:true,kind:'cage',id:'kat',x:760,y:790,col:22,r:70,on:()=>isMon()&&!P.flags.m_kat,onAct:()=>openDialog(KAT_CAGE)},
    {mon:true,kind:'ribs',x:300,y:330,col:0,s:1.5},{mon:true,kind:'ribs',x:980,y:300,col:0,s:1.9},{mon:true,kind:'ribs',x:1200,y:760,col:0,s:1.6},
    {mon:true,kind:'maw',x:1540,y:230,col:50,r:100,onAct:()=>{if(!P.flags.m_hud||!P.flags.m_kat){SFX.play('blocked');showToast('note','كهف الأسماء<small>تسمع همس آلاف الأسماء. فك الأسيرين في السهل أولًا، فعندهما ما ينفعك</small>',3.4);return;}SFX.play('doorOpen');resetMeter();enterArea('m_cave1',null,'down');}},
    ember('b1',200,740,3),ember('b2',1000,180,3),ember('b3',1120,860,4),ember('b4',1480,680,4),ember('b5',430,560,3),
    heap('ba',420,240,'bone',5),heap('bb',900,600,'bone',5),heap('bc',1280,360,'bstone',4),heap('bd',640,640,'bstone',4),heap('be',1400,820,'shroom',6),
    lumi(160,300,1,1.1),lumi(1100,430,0,1.3),lumi(1620,560,2,1.4)],
  exits:[{edge:'w',x:0,y:500,r:50,to:'m_village',at:{x:1190,y:476},dir:'left'},{edge:'e',x:1700,y:500,r:50,to:'m_noon',at:{x:70,y:560},dir:'right',need:'m12_told',block:'هواء حارق يهبّ من الشرق. لا أحد من القرية يعرف ما خلفه'},{edge:'n',x:820,y:0,r:50,to:'m_city',at:{x:1000,y:1420},dir:'up',need:'m17_told',block:'من الشمال نبض بعيد تحت الأرض. ليس الآن'},{edge:'s',x:900,y:940,r:50,to:'m_fangs',at:{x:300,y:70},dir:'down',need:'m14_raid',block:'من الجنوب دقّ بعيد كقلب كبير. ليس الآن'}],
  keep:[[560,260,90],[760,780,90],[300,330,90],[980,300,110],[1200,760,100],[1540,240,130]],density:46,rockShare:.6,
  inn:{x:100,y:500},innName:'سهل العظام',mist:()=>.4,
  enc:{groups:[['ghbone'],['ghcrab'],['ghcrow'],['ghbat','ghspider'],['ghcrow','ghcrow'],['ghbone','ghcrow'],['ghcrab','ghwisp'],['ghfang'],['ghmask']]}});
['m_cave1','m_cave2'].forEach((id,i)=>defineArea({id,name:['كهف الأسماء','كهف الأسماء، المكتبة'][i],kind:'dungeon',biome:'ghcave',W:1200,H:840,seed:[131,157][i],rooms:6,
  enc:{groups:[['ghmask'],['ghmaskw'],['ghbat','ghbat'],['ghmask','ghwisp'],['ghecho'],['ghmaskw','ghcrow']]},
  features:[],place(sc){const F=sc.area.features;
    F.push({kind:'stairsUp',x:sc.start.x,y:sc.start.y-20,to:i?'m_cave1':'m_bones',at:i?null:{x:1520,y:330},dir:'down'});
    if(!i)F.push({kind:'stairs',x:sc.end.x,y:sc.end.y-20,to:'m_cave2',at:null,dir:'down'});
    else F.push({kind:'heart',spr:'idol',x:sc.end.x,y:sc.end.y-10,col:26,onAct:()=>{if(P.flags.c10boss){showToast('note','الرفوف فارغة. عادت الأسماء إلى أصحابها',2.6);return;}startEncounter({types:['namekeeper'],boss:true});}});
    sc.mid.slice(0,3).forEach((m,k)=>F.push(k===1?heap('c'+i+k,m.x+26,m.y,'bstone',5):ember('c'+i+k,m.x+26,m.y,5)));
    if(sc.mid[3])F.push({kind:'chest',id:id,x:sc.mid[3].x-26,y:sc.mid[3].y,loot:i?[['gberry',3],['dewcup',2]]:[['gberry',2],['mossbalm',2]],col:12});
    sc.spawn={x:sc.start.x,y:sc.start.y+36};}}));
AREAS.m_cave2.area.features[0].at={x:AREAS.m_cave1.end.x,y:AREAS.m_cave1.end.y+30};

/* =========================================================
   THE FORGOTTEN: whoever sank here and never got out
   ========================================================= */
const MO=(type,s=1,o={})=>Object.assign({mon:type,s},o);
const mAlone=()=>isMon();
const LAMAA=areaNpc('m_lamaa','لمعة','m_woods',330,470,MO('ghwisp',.8),{dir:'left',
  linesFn:()=>!P.flags.m_lamaa?LAMAA_1:!P.flags.m_raf?['الصوت من جنوب الغابة، عند آخر الدرب النازل.','التقط الجمر المضيء في طريقك. هو الشرر، وبه تفتح شجرة مهاراتك.']:P.flags.c10boss?['كنتُ أمنية طفل! تذكرت! تمنّى أن يطير.','اسمه مكتوب على ورقة عادت من الكهف. سأحرسها له حتى يكبر.']:['قريتنا شرق الغابة. قل للشيخ حصى إن لمعة أرسلتك.','وإن اشتقت إلى أحد فانظر في بركة المرآة.'],
  mark:()=>mAlone()&&!P.flags.m_lamaa?'!':null,
  onSaid(l){if(l!==LAMAA_1||P.flags.m_lamaa)return;P.flags.m_lamaa=1;SFX.play('quest');monSpark(4);notify('أربع شرارات من لمعة<small>افتح «الغريزة» ثم «الشجرة» واختر أول مهارة لك</small>',4.6);$('menuDot').hidden=false;}});
const LAMAA_1=['أوه! ضُبيب جديد! لا تبكِ. كل من يصل إلى هنا يبكي أولًا.','هذه أرض الغبش. ينزل إليها كل ما نُسي: لعب مكسورة، وأمنيات قديمة… وأنت.','انظر إلى يديك. عندك مخالب الآن! صغيرة قليلًا، لكنها مخالب.','ما اسمك؟','خذ هذا الشرر. كلما جمعت منه أكثر تذكّر جسمك كيف يكون قويًا.','واسمع… هناك من يستغيث في جنوب الغابة. أنا قبس صغير لا أقدر على شيء. أما أنت فلك أسنان!'];
const MIRROR={id:'m_mirror',name:'بركة المرآة',x:180,y:360,portrait:'pool',noMeet:true,talked:0,lines:[],repeat:[],get linesFn(){return mirrorLines;},onSaid(l){if(l===MIR_1){P.flags.m_mir1=1;}else if(l===MIR_WAKE)monDream(false);else if(l===MIR_NAME)P.flags.m_mir2=1;else if(!faceMirrorSaid(l)&&!mirMirrorSaid(l)&&!noonMirrorSaid(l)&&!souqMirrorSaid(l)&&!fangMirrorSaid(l)&&!vigilMirrorSaid(l)&&!riverMirrorSaid(l)&&!cityMirrorSaid(l))marshMirrorSaid(l);}};
const MIR_1=['وجه ضبّ صغير ينظر إليك من الماء. ثم يهتز الماء، ويظهر خلفه وجه عائشة.','عائشة: «ناصر؟ أسمع خطوات… هل أنت هناك؟»','تحاول أن تناديها، فلا يخرج منك إلا صفير.','عائشة: «سالم يقول إن الذي يسقط في الغبش ينسى اسمه أولًا. ابحث عن اسمك، وسأبقى عند النافورة. لن أنساك.»'],
  MIR_WAIT=['الماء ساكن. خيال عائشة جالس عند النافورة في الجهة الأخرى، تنسج وتنتظر.'],
  MIR_NAME=['تنظر في الماء وتقول اسمك بصوت عالٍ: «ناصر!»','عائشة: «ناصر!! سمعتك! سمعت اسمك!»','عائشة: «سالم يقول إن من يعرف اسمه يقدر أن يعود في الحلم. ليس لك صوتك بعد ولا ظلك، لكن تعال، ولو قليلًا.»','انظر في الماء مرة أخرى لتعود إلى عين الوادي في الحلم.'],
  MIR_WAKE=['تغمض عينيك وتقول اسمك… فيرتفع بك الماء نحو الضوء.'];
const mirrorLines=()=>faceMirror()||mirMirror()||marshMirror()||noonMirror()||souqMirror()||fangMirror()||vigilMirror()||riverMirror()||cityMirror()||(P.flags.c10boss?(P.flags.m_mir2?MIR_WAKE:MIR_NAME):P.flags.m_mir1?MIR_WAIT:MIR_1);

/* ---------- cages: a fight, and then a friend ---------- */
const cage=(id,name,flag,lines,types,after)=>({id:'m_'+id,name,portrait:(px,s)=>monPortrait(px,s,id==='raf'?'ghbat':id==='hud'?'ghcrow':'ghmask'),noMeet:true,talked:0,lines,repeat:lines,x:id==='raf'?900:id==='hud'?560:760,y:id==='raf'?640:id==='hud'?250:790,
  onSaid(){setTimeout(()=>{MON_RUN={kind:'cage',flag,after};startEncounter({types,arena:'mon'});},250);}});
const RAF_CAGE=cage('raf','رفّوف','m_raf',['النجدة! أنا رفّوف! خرجت أبحث عن توت، فحبسني هؤلاء اللزجون!','انتبه، إنهم خلفك!'],['ghmud','ghgnat'],()=>{packAdd('ghbat',2,'رفّوف');SFX.play('itemGet');
  notify('انضم رفّوف إلى القطيع!<small>يقاتل معك في كل معركة. وفي المعارك اختر «نداء» لتضم وحوشًا أضعفتها</small>',5);notify('القرية شرق الغابة<small>رفّوف يعرف الطريق</small>',3);});
const HUD_CAGE=cage('hud','هدّاب','m_hud',['قاق! أخيرًا! الأنياب حبسوني لأني رأيت طريق الكهف.','أخرجني وأدلّك عليه. لكن حارسهم لا ينام!'],['ghfang','ghcrab'],()=>monFreed('هدّاب','انتقل إلى القرية، ودلّك على مدخل كهف الأسماء في شمال شرق السهل'));
const KAT_CAGE=cage('kat','كتّوم','m_kat',['… كنت ألبس قناعه. ثم سألت نفسي: من كان تحته؟','نزعته، فحبسوني. إن أردت جامع الأسماء فلا تصدّق ما يناديك به.'],['ghmask','ghmaskw'],()=>monFreed('كتّوم','انتقل إلى القرية. قال: جامع الأسماء يخاف الضرب بالمخالب أكثر من أي نار'));
function monFreed(n,t){monSpark(6);SFX.play('fanfare');notify(`فككت أسر ${n}<small>${t}. +٦ شرر</small>`,5);}

const ELDER_1=['قف! من هناك… آه. ضبّ. ورفّوف معه، والحمد لله.','أنا حصى. كنت تمثالًا على باب بيت، ثم مات أهل البيت ونسيني الناس.','هذه قرية المنسيّين. كانت لها نار كبيرة، ومن حولها بيوت وحقول. ثم جاء «جامع الأسماء» وأخذ أسماءنا، فانطفأت النار.','وبلا نار يأتي ذيابه في الليل: الأنياب.','ما اسمك أنت؟','…لا تذكر. إذًا أنت واحد منا. ساعدنا نشعل النار، وأساعدك تستعيد اسمك.'];
const ELDER_FIRE=['النار! انظر إلى وجوههم… لم أرهم يضحكون منذ سنين.','الآن نبني. الجحور للقطيع، والساحة للتدريب، والورشة، والحقل… ابنِ ما تراه أنفع.','ابنِ مبنيين آخرين، وارفع نفسك أيضًا. لن تبقى ضبًّا طول عمرك.'];
const ELDER_EVO=['في داخلك شيء يتحرك. أراه من خلف جلدك.','حين تبلغ المستوى الخامس ومعك اثنتا عشرة شرارة، افتح «الهيئة» واختر طريقك: الناب، أو الجناح، أو الصخر.','لا تخف أن تخطئ. كل هيئة تتعلمها تبقى لك.'];
const ELDER_RAID=['هدوء… هل تسمع؟','عواء من كل الجهات. الأنياب قادمون ليطفئوا النار!','ثلاث موجات يا بني. القرية كلها خلفك. هل أنت مستعد؟'];
const ELDER_BONES=['نجونا! أول ليلة ننجو فيها منذ سمعنا بالأنياب.','لكن جامع الأسماء سيرسل غيرهم. كهفه بعد سهل العظام، شرق القرية.','عنده أسيران من أهلنا في السهل. فكّهما، ثم اذهب واسترد اسمك… وأسماءنا.'];
const ELDER_END=['اسمي… اسمي كان «حارس». حارس البيت. تذكرت أهله، وتذكرت ضحكة أصغرهم.','وأنت ناصر. اسم يليق بمن أشعل نارنا.','لكن صوتك ما زال صفيرًا، وليس لك ظل. هذه عند غير جامع الأسماء. عند من هو فوقه.','إذا أردت أن تنام في بيتك ليلة، فانظر في بركة المرآة. وحين تعود ستجد النار مشتعلة.'];
const builtN=()=>TOWN.filter(b=>b.id!=='fire'&&townLv(b.id)).length;
const ELDER=areaNpc('m_elder','الشيخ حصى','m_village',730,486,MO('ghecho',.86),{dir:'left',
  linesFn:()=>!P.flags.m_elder?ELDER_1:!P.flags.m_fire?['المس موقد النار في وسط الساحة وابنِه. يحتاج خمسة طحالب وثلاث عظام.','أكوام الطحلب والعظم كثيرة في الغابة، وتعود كل يوم.']:!P.flags.m_firet?ELDER_FIRE:builtN()<2?['ابنِ مبنيين غير النار، ثم تعال إليّ.','تقدر أن تبني من أي مبنى، أو من صفحة «القرية».']:P.mon.form==='dabling'&&Object.keys(P.mon.forms).length<2?ELDER_EVO:!P.flags.m_raid?ELDER_RAID:P.flags.c10boss?(P.flags.m_elder2?['أهلًا بناصر. النار مشتعلة، والقدر على النار.','حول القرية أنياب ضالة. اسأل كتّوم إن أردت أن تصطادهم.']:ELDER_END):!P.flags.m_bones?ELDER_BONES:['الأسيران في سهل العظام، ثم الكهف. خذ من الورشة زادًا يكفيك.'],
  mark:()=>!isMon()?null:!P.flags.m_elder||P.flags.m_fire&&!P.flags.m_firet||P.flags.m_firet&&!P.flags.m_raid&&builtN()>=2&&Object.keys(P.mon.forms).length>1||P.flags.m_raid&&!P.flags.m_bones||P.flags.c10boss&&!P.flags.m_elder2?'!':null,
  onSaid(l){const F=P.flags;
    if(l===ELDER_1&&!F.m_elder){F.m_elder=1;SFX.play('quest');notify('مهمة: أشعل النار الكبرى<small>خمسة طحالب وثلاث عظام، ثم المس الموقد في وسط الساحة</small>',4.4);}
    else if(l===ELDER_FIRE&&!F.m_firet){F.m_firet=1;SFX.play('quest');notify('مهمة: ابنِ مبنيين آخرين<small>من أي مبنى أو من صفحة «القرية»</small>',4);}
    else if(l===ELDER_RAID&&!F.m_raid)startRaid(false);
    else if(l===ELDER_BONES&&!F.m_bones){F.m_bones=1;SFX.play('quest');notify('مهمة: سهل العظام<small>فك الأسيرين، ثم ادخل كهف الأسماء</small>',4);}
    else if(l===ELDER_END&&!F.m_elder2){F.m_elder2=1;SFX.play('itemGet');monSpark(15);notify('هدية حارس البيت<small>+١٥ شرر</small>',3.4);}}});
const has=f=>()=>!!P.flags[f];
// they come back one after another as the village grows
const VILLAGERS_M=[
  areaNpc('m_khyoot','أم خيوط','m_village',764,376,MO('ghspider',.8),{dir:'left',shown:has('m_town'),linesFn:()=>P.flags.c10boss?['اسمي «صبيحة»! كنت أنسج البراقع، حتى نسي الناس شكلها.','سأنسج لك واحدًا حين يعود لك وجه تضعه عليه.']:townLv('craft')?['الورشة تعمل! هات عظمًا وحصى أصنع لك مخالب لا تنكسر.','ومن صفحة «الزاد» تصنع التوت والمراهم.']:['أنا أنسج من لا شيء. لكن لو كانت عندي ورشة لصنعت لك مخالب من عظم.','المس مكان الورشة هناك، في الشمال الشرقي.']}),
  areaNpc('m_naqnooq','نقنوق','m_village',752,632,MO('frog',.72),{dir:'right',shown:has('m_fire'),linesFn:()=>P.flags.c10boss?['قرررر… اسمي ما زال «نقنوق». طلع أنه اسمي الحقيقي!']:townLv('farm')?['الفطر يكبر وحده في الغبش. أنا فقط أغني له.','كل يوم تجد الغلة عندك. ثلاثة أيام على الأكثر، ثم يأكلها هدّاب.']:['قرررر… عندي بذور فطر من أيام جدتي. أعطني حقلًا، وأطعم القطيع كله!']}),
  areaNpc('m_twig','شوكة','m_village',520,600,MO('ghgnat',.7),{dir:'right',shown:has('m_fire'),linesFn:()=>P.flags.c10boss?['أنا كنت خوف طفلة من البعوض! كبرت هي ونسيتني.','هذا جيد، صح؟ يعني أنها لم تعد تخاف!']:P.mon.form==='dabling'?['أنت أصغر مني! وأنا بعوضة!','حين أكبر سأصير تنّينًا. أو بعوضة أكبر.']:[`واااو! صرت «${FORMS[P.mon.form].name}»! أرني أسنانك! أرني!`]}),
  areaNpc('m_hud','هدّاب','m_village',1040,440,MO('ghcrow',.8),{dir:'left',shown:has('m_hud'),linesFn:()=>P.flags.c10boss?['قاق! تذكرت أين خبأت كل شيء! كل شيء!']:['الكهف في شمال شرق السهل، بابه مثل فم مفتوح.','طابقان. الجامع في آخر المكتبة. خذ معك توتًا كثيرًا، قاق!']}),
  areaNpc('m_kat','كتّوم','m_village',400,560,MO('ghmask',.82),{dir:'right',shown:has('m_kat'),linesFn:()=>P.flags.c10boss?(P.mon.hunt===dayNow()?['ابتعدوا الليلة. عُد غدًا.']:KAT_HUNT):['وجوههم تحت الأقنعة ليست شريرة. فارغة فقط.','جامع الأسماء يغضب حين يخسر نصف قوته. وفّر غضبتك لتلك اللحظة.'],mark:()=>isMon()&&P.flags.c10boss&&P.mon.hunt!==dayNow()?'?':null,onSaid(l){if(l===KAT_HUNT)startRaid(true);}}),
];
const KAT_HUNT=['رأيت أثر أنياب حول السور. ثلاث مجموعات.','إن كنت مستعدًا، نخرج إليهم الآن.'];
const LAZY_M=VILLAGERS_M.concat(ELDER,LAMAA);

/* ---------- the raid: three waves, and between them the fire gives strength back ---------- */
let MON_RUN=null;
const RAID_W=[['ghfang'],['ghfang','ghcrow'],['ghalpha']],HUNT_W=[['ghfang','ghfang'],['ghcrow','ghbone','ghfang'],['ghalpha','ghfang']];
function startRaid(hunt){if(state!=='play')return;P.hp=null;P.mp=null;healPets();MON_RUN={kind:'raid',hunt,i:0,w:hunt?HUNT_W:RAID_W};SFX.play('bossIntro');
  openCard(hunt?'صيد':'الغارة',hunt?'أنياب ضالة':'ليلة الأنياب','ثلاث موجات متتالية، ولا فرار.<br>بين كل موجة وأخرى ترد عليك النار نصف صحتك.'+(townLv('wall')?`<br>السور يُضعف المهاجمين ${AR(townLv('wall')*10)}٪.`:''),()=>raidWave());}
function raidWave(){const R=MON_RUN;showToast('note',`الموجة ${AR(R.i+1)} من ${AR(R.w.length)}`,1.4);setTimeout(()=>startEncounter({types:R.w[R.i].slice(),arena:'mon'}),700);}
const raidWeak=()=>MON_RUN&&MON_RUN.kind==='raid'?1-.1*townLv('wall'):1;
function monBoutAfter(result){
  state='play';talkCooldown=.5;fadeEl.classList.remove('on');const R=MON_RUN;if(!R)return;
  if(result!=='win'){MON_RUN=null;areaLose(false);return;}
  if(R.kind==='cage'){MON_RUN=null;P.flags[R.flag]=1;R.after();return;}
  R.i++;if(R.i<R.w.length){P.hp=Math.min(stat('hp'),curHP()+Math.round(stat('hp')/2));P.mp=Math.min(stat('mp'),curMP()+Math.round(stat('mp')/3));for(const p of P.pets||[])if(p.hp!=null)p.hp=null;raidWave();return;}
  MON_RUN=null;P.hp=null;P.mp=null;if(R.end){R.end();return;}
  if(R.hunt){P.mon.hunt=dayNow();for(const r of ['moss','bone','bstone','shroom'])P.inv[r]=(P.inv[r]||0)+6;monSpark(10);SFX.play('fanfare');notify('انتهى الصيد<small>ستة من كل مادة، و١٠ شرر</small>',4);return;}
  P.flags.m_raid=1;monSpark(12);SFX.play('fanfare');openCard('الغارة','بقيت النار مشتعلة','هرب الأنياب إلى سهل العظام، ونام أهل القرية بلا خوف.<br>+١٢ شرر.',()=>notify('تحدّث إلى الشيخ حصى',3));
}
/* ---------- the end of the chapter ---------- */
function monNameWon(){P.flags.c10boss=1;P.inv.myname=1;for(const r of ['bone','bstone'])P.inv[r]=(P.inv[r]||0)+6;return ' تتساقط الأسماء من كتابه كالمطر. واحد منها دافئ، بخط تعرفه.';}
function monChapterEnd(){monSkin();P.hp=null;P.mp=null;healPets();updateHud(false);
  openCard('الفصل العاشر','«ناصر»','عاد إليك اسمك، وعادت الأسماء إلى أهل القرية.<br>لكن صوتك وظلك ووجهك ما زالت عند غيره.<br>يتبع: الفصل الحادي عشر، صوت بلا فم',
    ()=>{notify('النار الكبرى والمباني تكبر الآن درجة أخرى<small>عد إلى الشيخ حصى</small>',4);notify('بركة المرآة تعيدك إلى عين الوادي في الحلم<small>في القرية أو في الغابة، وترجع من النافورة متى شئت</small>',5);});}

/* =========================================================
   CROSSING OVER
   ========================================================= */
let poolAsk=-99;
function monCross(on,id,pos,dir,label,after){
  state='fade';resetInput();toastQ.length=0;hideToast();fadeEl.classList.add('white','on');SFX.play('special');
  setTimeout(()=>{monSwap(on);scene=SCENES[id];ensureScene(scene);hero.x=pos.x;hero.y=pos.y;hero.dir=dir;hero.moving=false;inForest=false;target=null;snapCamera();resetTrail();resetMeter();
    fadeEl.classList.remove('on');setTimeout(()=>fadeEl.classList.remove('white'),500);state='play';talkCooldown=.4;saveGame();if(after)after();else if(label)showToast('place',label,2.4);},900);
}
// back and forth in the dream, once his name is his again
function monDream(toMon){
  if(toMon){const at=SCENES.m_village.area.inn;monCross(true,'m_village',at,'up','قرية المنسيّين');}
  else monCross(false,'village',{x:576,y:530},'down',null,()=>notify(F19('home')?'عين الوادي<small>المس ماء النافورة مرتين لتعود إلى قريتك في الغبش</small>':'عين الوادي… في الحلم<small>أنت بشكلك وعتادك. المس ماء النافورة مرتين لتعود إلى الغبش</small>',5));
}
const CRACK_L=['ماء النافورة يدور ببطء، وفي قاعه شقّ أسود مثل الذي كان تحت عرش الكسوف.','من الشقّ تخرج يد من ضباب، وتمتد نحو عائشة!','يغلق الماء فوق رأسك. لا تسمع شيئًا. تحاول أن تقول اسمك… فلا تجده.'];
REPLIES[CRACK_L[0]]=[['aisha','ناصر… هذا الماء لا يعكس وجهي.']];
REPLIES[CRACK_L[1]]=[['hero','عائشة، ابتعدي!'],['aisha','ناصر!! لا تترك يدي!']];
REPLIES[LAMAA_1[3]]=[['hero','اسمي… اسمي… كان على طرف لساني.']];
REPLIES[ELDER_1[4]]=[['hero','…']];
const CRACK={id:'m_crack',name:'النافورة',x:576,y:430,face(px,s){drawPortrait({portrait:'pool'});},look:null,noMeet:true,talked:0,lines:CRACK_L,repeat:CRACK_L,
  onSaid(){monCross(true,'m_woods',{x:240,y:500},'down',null,()=>{P.lastTown='m_woods';openCard('الفصل العاشر','الضُّبيب','استيقظت في أرض لا شمس فيها. الأشجار صارت عالية جدًا.<br>لا… أنت الذي صرت صغيرًا.',()=>{notify('أنت الآن ضُبيب، أضعف وحش في اللعبة<small>قوائمك كلها تغيّرت. جرّب زر «الغريزة»</small>',4.6);});});}};
function monPool(){
  if(isMon()||scene.id!=='village')return false;
  const first=!P.mon;if(first?!P.flags.c10_told:!P.flags.c10boss)return false;
  if(time-poolAsk>7){poolAsk=time;SFX.play('water');P.hp=null;P.mp=null;P.ally={hp:null,mp:null};
    showToast('note',first?'الماء يدور ويسحب يدك<small>المسه مرة أخرى ليبدأ الفصل العاشر. عتادك ومستواك وكل ما معك يبقى محفوظًا حتى تعود</small>':'شربت، وفي القاع يلمع ضباب بنفسجي<small>المسه مرة أخرى لتعود إلى الغبش</small>',6);return true;}
  poolAsk=-99;if(first)openDialog(CRACK);else monDream(true);return true;
}
const SALEM_10=['تعالا بسرعة! منذ انكسر عرش الكسوف وماء النافورة يتغيّر.','الليلة رأيت فيه غابة ليست غابتنا، وسمعت من ينادي بلا اسم.','في الحكايات القديمة شقّ يفتح على «أرض الغبش». من يسقط فيها ينسى نفسه، حتى يصير وحشًا.','انظرا في الماء إن أردتما، لكن استعدّا: الطريق هناك طويل، ولا يعود منه أحد كما كان.'];
function salemArc(){
  if(isMon()||!P.flags.c9boss)return null;
  if(!P.flags.c10_told)return SALEM_10;{const h=homeSalem();if(h)return h;}
  if(!P.mon)return ['الماء ما زال يدور. المس النافورة حين تكون مستعدًا.','وإن كان عندك في المدن شغل فأنهِه أولًا.'];
  return ['ناصر! عدت… لكن ظلك ليس معك. أنت هنا في الحلم فقط.','ارتح، ثم عد من النافورة. ما زال لك هناك '+AR(MON_ARC.filter((_,i)=>!P.flags[`c${10+i}boss`]).length)+' أبواب.'];
}
SALEM.onSaid=l=>{homeSalemSaid(l);if(l===SALEM_10&&!P.flags.c10_told){P.flags.c10_told=1;SFX.play('quest');notify('الفصل العاشر ينتظرك<small>المس ماء النافورة حين تكون مستعدًا</small>',4.6);}};
SALEM.mark=()=>!isMon()&&(P.flags.c9boss&&!P.flags.c10_told||F19('home')&&!F19('fin')&&epiN()>2)?'!':null;

/* ---------- the road in the menu ---------- */
const MON_ARC=[['١٠','الضُّبيب','اسمك'],['١١','صوت بلا فم','صوتك'],['١٢','ظلّ يمشي وحده','ظلّك'],['١٣','سوق الأحلام','ذاكرة طفولتك'],['١٤','حرب القطعان','شجاعتك'],['١٥','العين التي لا تنام','أحلامك'],['١٦','نهر النسيان','يديك'],['١٧','عرش بلا ملك','قلبك'],['١٨','باب المرآة','طريق البيت'],['١٩','الوجه الأخير','وجهك']];
const monPart=()=>P.flags.m18_end?19:P.flags.m17_end?18:P.flags.m16_end?17:P.flags.m15_end?16:P.flags.m14_end?15:P.flags.m13_end?14:P.flags.m12_end?13:P.flags.m11_end?12:P.flags.m_elder2?11:10;
const monQuest=()=>{const F=P.flags;return monPart()>18?heartQuest():monPart()>17?mirQuest():monPart()>16?cityQuest():monPart()>15?riverQuest():monPart()>14?vigilQuest():monPart()>13?fangQuest():monPart()>12?souqQuest():monPart()>11?noonQuest():monPart()>10?marshQuest():[[F.m_lamaa,'تكلّم مع لمعة في غابة الغبش'],[F.m_raf,'أنقذ المستغيث في جنوب الغابة'],[F.m_elder,'اعثر على قرية المنسيّين وكلّم الشيخ حصى'],[F.m_fire,'أشعل النار الكبرى'],[builtN()>=2,'ابنِ مبنيين آخرين'],[Object.keys(P.mon.forms).length>1,'تطوّر إلى هيئة جديدة (المستوى ٥ و١٢ شرارة)'],[F.m_raid,'صدّ غارة الأنياب'],[F.m_hud&&F.m_kat,'فك الأسيرين في سهل العظام'],[F.c10boss,'استرد اسمك من جامع الأسماء']];};
function monSettings(){
  if(!P.flags.c10boss||!P.mon)return '';
  return `<div class="set"><div class="grow"><b>${isMon()?F19('home')?'باب النافورة':'العودة في الحلم':'أرض الغبش'}</b><div class="muted">${isMon()?'ترجع إلى عين الوادي بشكلك وعتادك. وحشك وقريتك ينتظرانك':'ترجع إلى هيئة الوحش وقرية المنسيّين'}</div></div><div class="actions"><button type="button" class="btn" data-arc="${isMon()?'home':'mon'}">${isMon()?'عد إلى عين الوادي':'عد إلى الغبش'}</button></div></div>`+(!isMon()&&F19('home')?`<div class="set"><div class="grow"><b>هيئة الوحش</b><div class="muted">${P.mon.wear?'تمشي الآن بهيئة':'امشِ في عالمك بهيئة'} «${FORMS[P.mon.form].name}». ومن يدخل المعركة بهيئته يبدأها وحشًا جولتين</div></div><div class="actions"><button type="button" class="btn" data-wear="${P.mon.wear?0:1}">${P.mon.wear?'اخلعها':'البسها'}</button></div></div>`:'');
}
function monArcButton(k){SFX.play('confirm');menuEl.hidden=true;gameEl.classList.remove('talking');state='play';monDream(k==='mon');}

/* ---------- every frame ---------- */
let monToldDay=-1;
function monTick(){
  heatTick();pairTick();caravanTick();warTick();vigilTick();riverTick();cityTick();mirTick();heartTick();
  if(MON_LAMP)MON_LAMP[2]=[0,130,170,210,240,270][townLv('fire')];
  for(const n of LAZY_M)if(n.shown)n.scene=n.shown()?n.home.scene:'away';
  if(state!=='play')return;
  if(!isMon()){if(P.flags.c9boss&&!P.flags.c10_told&&scene.id==='village'&&monToldDay!==dayNow()){monToldDay=dayNow();notify('الشيخ سالم يناديكما عند النافورة<small>ماؤها تغيّر</small>',4);}return;}
  if(!inGhabash())return;
  if(scene.id==='m_village'){P.lastTown='m_village';if(!P.flags.m_town)P.flags.m_town=1;}
  townDaily();marshTick();
  for(const f of scene.area.features)if(f.kind==='ember'&&Math.hypot(hero.x-f.x,hero.y-f.y)<24&&f.on())f.onAct();
}
