// الفصل الرابع عشر، البيانات: قطعان سهول الأنياب، والرجفة والشجاعة، والرايات الأربع ومن يحرسها، وطبل الحرب
'use strict';

/* =========================================================
   THE HERDS OF THE PLAINS
   ========================================================= */
Object.assign(PG,{hyena:{body:'#b8845a',dark:'#4a2c22',belly:'#f0d0a0',eye:'#ffb02a'},lynx:{body:'#c86a4a',dark:'#5a2420',belly:'#ffe0c0',eye:'#a8ff6a',spot:'#4a1a1a'},marrow:{body:'#4a2c34',belly:'#e8c8a8',wing:'#6a3038',dark:'#24141c',eye:'#ffcc33',beak:'#f0c86a'},
  ram:{body:'#a8705a',dark:'#4a2a26',belly:'#f0d8c0',eye:'#ff8a3a',horn:'#e8d0a0'},bannerman:{body:'#8a2a2e',light:'#ffcf7a',dark:'#2e141a',belly:'#f0dcc0',eye:'#ffcf5a',cloth:'#b8262e',metal:'#d8b070',trim:'#ffcf5a',skin:'#c8906a',head:'#5a2a2a',weapon:'#f0e0c0',shield:'#b8443c'},dustw:{core:'255,200,140',glow:'255,120,70',eye:'#4a1410'}});
{const keep=BEAST_ORDER.slice(),W=(id,o)=>{makeMonster(id,Object.assign({extra:{gold:0}},o));ENEMIES[id].sparks=o.sparks||1+Math.floor(o.lv/4);ENEMIES[id].clan='fang';MON_WILD.push(id);};
  W('ghhyena',{name:'ضبع السهول',art:'beast',pal:PG.hyena,opt:{},lv:23,role:'swift',hpK:1.5,weak:'fire',move:['ضحكة ونهشة',.35,1.5],drop:['bone',.8],sfx:'growl'});
  W('ghmarrow',{name:'نسر العظام',art:'flyer',pal:PG.marrow,opt:{},lv:23,role:'swift',fly:true,hpK:1.45,weak:'sand',ai:'drain',move:['نقرة النخاع',.35,1.1],drop:['bone',.7]});
  W('ghlynx',{name:'وشق الصخور',art:'beast',pal:PG.lynx,opt:{spots:true},lv:24,role:'swift',hpK:1.45,weak:'sand',move:['وثبة من فوق',.35,1.55],drop:['moss',.7],sfx:'growl'});
  W('ghram',{name:'كبش الصدام',art:'beast',pal:PG.ram,opt:{horns:'curl'},lv:25,role:'brute',hpK:1.55,weak:'fire',move:['نطحة',.35,1.6],drop:['bstone',.8]});
  W('ghdust',{name:'عرّافة الغبار',art:'spirit',pal:PG.dustw,opt:{},lv:25,role:'caster',fly:true,hpK:1.45,weak:'sand',resist:'fire',ai:'magic',move:['رؤيا الهزيمة',.45,1],drop:['dewcup',.5]});
  W('ghbanner',{name:'حامل الراية',art:'warrior',pal:PG.bannerman,opt:{},lv:26,role:'tank',hpK:1.5,weak:'fire',resist:'phys',move:['ضربة السارية',.3,1.5],drop:['bstone',.8]});
  W('ghtusk',{name:'خنزير الحرب',art:'tusker',pal:{body:'#7a5a4e',dark:'#2c1c22',light:'#f0c070',belly:'#c8a088',eye:'#ff5a3a'},opt:{},lv:26,role:'tank',hpK:1.6,weak:'sand',move:['هجمة الأنياب',.35,1.6],drop:['bone',1],sfx:'growl',sparks:9});
  W('ghdakkak',{name:'دكّاك قائد الخنازير',art:'tusker',pal:{body:'#7a5a4e',dark:'#2c1c22',light:'#f0c070',belly:'#c8a088',eye:'#ff5a3a'},opt:{scale:1.3},lv:27,role:'brute',hpK:5,weak:'sand',move:['دكّ الأرض',.35,1.45],drop:['bone',1],sfx:'growl',sparks:20});
  W('ghqueen',{name:'ملكة الأنياب',art:'fangqueen',pal:{body:'#c8864a',dark:'#5a3224',light:'#ffcf5a',belly:'#f6dcae',eye:'#ffb02a'},opt:{scale:1.02},lv:29,boss:true,hpK:2.3,weak:'fire',sparks:110,extra:{gold:0},
    intro:['على كومة من الرايات الممزقة تجلس ناهضة الرأس. بين أنياب تاجها جمرة صغيرة تعرفها أنت قبل أن تعرفك.','«إذًا أنت الضبّ الذي جمع القرى. كل الطريق إلى هنا، ومخالبك ترتجف. أسمعها من هنا.»'],
    moves:{hit:{name:'ناب السيف',k:1.22},big:{name:'زئير العرش',k:.95,fx:'sand',sfx:'bossRoar',say:'ترفع رأسها وتزأر، فترتجف الأرض… وترتجف ركبتاك معها!'},every:3,fear:true,rage:'«لا أحد… يرى الملكة… تنزف!» لكن عينيها تنظران إلى الباب، كأنها تنتظر أحدًا. لعلها تسمعك الآن.'},
    peace:{flag:'m14_gave',yes:'ينخفض عرفها قليلًا، وتنظر إلى الجمرة في تاجها.',no:'تضرب الأرض بكفّها: «كلام! القطعان لا تأكل الكلام!»',end:'تخلع التاج بنفسها وتضعه على الأرض. ومن الباب يركض صغير بأذن واحدة مطوية: «أمي!»'},
    talk:[{line:'«من لا يُخيف يُؤكل. هذا أول ما علّمتني إياه أمي.»',o:['وماذا علّمتِ نويب؟ لقد هرب من الخوف نفسه.','أنا لا أخاف منك.','أمك كانت على حق.']},
      {line:'«وجدت شجاعتك في الطين، دافئة. لم أشعر بالدفء منذ سنين.»',o:['كنتِ خائفة إذًا. وأنا أيضًا، طوال الطريق إلى هنا.','سارقة! أعيديها!','احتفظي بها، لا أحتاجها.']},
      {line:'«إن نزعتُ التاج… من يحمي القطعان حين يأتي الغبش؟»',o:['كلنا. رايتك ورايتنا في صف واحد.','لا أحد. هذه مشكلتك.','أعطني التاج، وسأحكمهم أنا.']}],
    onWin:()=>fangWon(),after:()=>fangEnd()});
  BEAST_ORDER.length=0;BEAST_ORDER.push(...keep);}

Object.assign(ITEMS,{courage:{name:'شجاعة ناصر',key:true,icon:'flame',col:'#ffb43a',desc:'جمرة لا تحرق. خامس ما استردّ مما ضاع. كلما قلّت صحته عن النصف اشتدت ضرباته.'},
  warsoup:{name:'حساء الحلف',use:'hp',amount:230,icon:'cup',col:'#ff9a4a',desc:'يعيد ٢٣٠ من الصحة. فيه شيء من كل قرية، ولا أحد يعترف بما وضعه.'}});
MON_CRAFT.push(['warsoup',1,{shroom:8,reed:1,bone:2},'m14_oath']);

TREE.push(
  {id:'f7',br:'fang',ch:14,x:0,y:6,cost:130,req:['f6'],name:'عاصفة الأنياب',icon:'spike',desc:'قدرة: تنهش كل الأعداء ضربة كاملة ونصفًا.',ab:{mp:22,target:'all',gen:{strikeAll:1.5}}},
  {id:'r6',br:'rock',ch:14,x:2,y:6,cost:130,req:['r5'],name:'لا ينكسر',icon:'shield',desc:'الصحة +٦٠ والدفاع +١٠.',bonus:{hp:60,def:10}},
  {id:'p6',br:'pack',ch:14,x:4,y:6,cost:130,req:['p5'],name:'راية القطيع',icon:'flame',desc:'رفاقك يضربون أقوى ١٥٪، ومن يحرس راية يصمد أكثر.'},
  {id:'c7',br:'core',ch:14,need:'c14boss',x:3,y:6,cost:150,req:['c6'],name:'قلب شجاع',icon:'heart',desc:'كل خصائصك +٧٪. ولا ترتجف أبدًا.'});
TOWN.push({id:'drum',flag:'m14_drum',name:'طبل الحرب',icon:'sword',col:'#ff6a4a',x:745,y:775,c:{bone:7,moss:6},eff:l=>l?`حرّاس الرايات أصمد ${AR(l*8)}٪، ورفاقك يضربون أقوى ${AR(l*3)}٪`:'يسمعه كل من يحرس راية، ويشدّ قلب القطيع'});
TREATY.push({id:'fang',name:'قطعان السهول',lv:5,n:8,types:['ghhyena','ghmarrow','ghlynx','ghram','ghdust','ghbanner','ghtusk'],give:'الهجوم +١٠ والصحة +٣٠',b:{atk:10,hp:30},gift:'ghtusk'});
Object.assign(MON_SAY,{
  ghhyena:[['proud','نحن نضحك قبل القتال! …وبعده، إن بقي أحد.'],['fear','إن عدت بلا غنيمة ستنظر إليّ. فقط تنظر. هذا يكفي.']],
  ghmarrow:[['curious','أنت حيّ بعد؟ سأعود لاحقًا. متى يناسبك؟'],['sad','الكل يسكت حين أنزل. أنا فقط أريد أن أجلس.']],
  ghlynx:[['proud','سمعت خطوتك قبل أن تقرر أن تخطوها.'],['anger','هذه الصخرة لي! وتلك! وظلّها أيضًا!']],
  ghram:[['anger','رأسي أو رأسك! لا يوجد خيار ثالث!'],['curious','هل يؤلمك رأسك أيضًا؟ أم أنا فقط؟']],
  ghdust:[['fear','رأيت النهاية في الغبار… وكنتُ فيها وحدي.'],['curious','في الغبار وجهك يتغيّر كل مرة. أي واحد أنت؟']],
  ghbanner:[['proud','الراية لا تلمس الأرض ما دمت واقفًا. وأنا واقف منذ ثلاث سنين.'],['sad','نسيت لماذا نقاتل. لكن الراية ثقيلة، فلا بد أن السبب مهم.']],
  ghtusk:[['anger','ابتعد عن الطريق! أنا لا أعرف كيف أتوقف!'],['sad','كنت أحفر عن الفطر. كنت جيدًا جدًا في ذلك.']],
  ghdakkak:[['proud','دُمّ! دُمّ! أتسمع؟ هذا ليس طبلًا، هذه أنا أمشي.'],['anger','من لمس رايتي؟!']]});

/* =========================================================
   FEAR AND COURAGE: without his courage he trembles when the herds stare at him
   ========================================================= */
const fearful=()=>isMon()&&P.flags.m14_told&&!P.flags.c14boss&&!!B&&B.enemies.some(e=>e.d.clan==='fang');
function fearRound(){   // the start of each round: the trembling wears off by itself
  if(!isMon()||!B)return;if(B.fear==null){B.fear=fearful()?2:0;if(B.fear&&!P.flags.m14_fear){P.flags.m14_fear=1;showToast('note','مخالبك ترتجف<small>بلا شجاعتك تضعف ضرباتك أول المعركة. «تكوّر» يهدّئك فورًا</small>',4.2);}}
  else if(B.fear>0)B.fear--;
}
const fearCalm=()=>{if(B&&B.mask>0){B.mask=0;SFX.play('poof');popup(B.hx,B.hy-104,'سقط القناع','#ffe08a');}if(B&&B.fear>0){B.fear=0;popup(B.hx,B.hy-86,'هدأ','#8fe0d0');}};
function braveK(id){   // what he feels goes into the blow
  if(id!=='hero'||!isMon()||!B)return 1;if(B.crown>0)return 1.5;if(B.mask>0){popup(B.hx,B.hy-86,'قناع','#ff9ad0');return .5;}
  if(B.fear>0){popup(B.hx,B.hy-86,'رجفة','#c9b8ff');return 1-.15*B.fear;}
  return P.flags.c14boss&&curHP()<stat('hp')*.5?1.2:1;
}
const roarFear=e=>{if(isMon()&&B&&e.d.moves.fear&&!hasNode('c7')){B.fear=3;popup(B.hx,B.hy-86,'رجفة','#c9b8ff');}};
const packK=()=>isMon()?(hasNode('p6')?1.15:1)*(hasNode('p8')?1.2:1)*(1+townLv('drum')*.03):1;

/* =========================================================
   FOUR BANNERS: take them, then keep them. Every six hours the queen tries the weakest one
   ========================================================= */
const FLAGS14=[
  {id:'thorn',name:'راية الشوك',x:560,y:300,g:['ghhyena','ghhyena']},
  {id:'rock',name:'راية الصخرة',x:1120,y:250,g:['ghlynx','ghram']},
  {id:'marrow',name:'راية النخاع',x:760,y:1010,g:['ghmarrow','ghbanner','ghmarrow']},
  {id:'wind',name:'راية الريح',x:1440,y:940,g:['ghtusk','ghdust']}];
const ALLY14=[{id:'frog',name:'حرس النقيق',pic:'ghfrog',f:'m14_frog',p:9},{id:'shade',name:'حرس الظُّلّة',pic:'ghcamel',f:'m14_shade',p:10},{id:'souq',name:'حرس السوق',pic:'ghlant',f:'m14_souq',p:10}];
const warOf=()=>P.mon.war=P.mon.war||{},heldFlag=id=>!!P.flags['m14_f_'+id],petBusy=p=>!!(p&&(p.trip||p.post));
const guardOf=id=>{const w=warOf()[id];if(!w)return null;if(w.pet){const p=(P.pets||[]).find(q=>q.post===id);return p?{name:p.name||ENEMIES[p.type].name,pic:p.type,p:3+p.lv*.3+(p.rank||0)*2,pet:p}:null;}if(w.vol)return {name:'متطوّعو القرية',pic:'ghgnat',p:6};return ALLY14.find(a=>a.id===w.ally)||null;};
const holdK=id=>{const g=guardOf(id);return g?clamp(.34+g.p*.045+townLv('drum')*.08+(hasNode('p6')?.1:0),.3,.97):.2;};
const allyFree=a=>P.flags[a.f]&&!Object.values(warOf()).some(w=>w&&w.ally===a.id);
function guardLeave(id){const p=(P.pets||[]).find(q=>q.post===id);if(p)delete p.post;delete warOf()[id];}
function setGuard(id,who){
  if(!heldFlag(id))return false;const [k,v]=who.split('_');
  if(k==='pet'){const p=P.pets&&P.pets[+v];if(!p||petBusy(p)||p===activePet()||p===activePet2())return false;guardLeave(id);p.post=id;warOf()[id]={pet:1};}
  else if(k==='ally'){const a=ALLY14.find(q=>q.id===v);if(!a||!allyFree(a))return false;guardLeave(id);warOf()[id]={ally:v};}
  else{if((P.inv.shroom||0)<12)return false;guardLeave(id);P.inv.shroom-=12;warOf()[id]={vol:1};}
  warCheck();saveGame();return true;
}
function warCheck(){
  if(P.flags.m14_four||!FLAGS14.every(f=>heldFlag(f.id)&&guardOf(f.id)))return;P.flags.m14_four=1;P.flags.m14_homeward=1;monSpark(24);SFX.play('fanfare');
  for(const f of FLAGS14)guardLeave(f.id);   // the plain is theirs: every guard may come home
  notify('السهول كلها تحت رايتكم<small>انسحبت قطعان الملكة إلى عرينها. +٢٤ شرر</small>',4.6);notify('مهمة: بوابة العرين<small>أقصى شرق سهول الأنياب</small>',4.4);
}
function warTick(){
  if(state!=='play'||!isMon()||!P.flags.m14_raid||P.flags.m14_four)return;const W=warOf(),held=FLAGS14.filter(f=>heldFlag(f.id));
  if(held.length<2){W.next=null;return;}if(W.next==null){W.next=minuteNow()+360;return;}if(minuteNow()<W.next)return;W.next=minuteNow()+360;
  const t=held.sort((a,b)=>holdK(a.id)-holdK(b.id))[0],g=guardOf(t.id);
  if(Math.random()<holdK(t.id)){monSpark(4);SFX.play('shield');notify(`صمدت ${t.name}<small>${g?g.name+' ردّ':'الريح ردّت'} هجوم الملكة. +٤ شرر</small>`,4);}
  else{guardLeave(t.id);delete P.flags['m14_f_'+t.id];SFX.play('error');notify(`سقطت ${t.name}<small>${g?g.name+' عاد سالمًا إلى القرية':'لم يكن عندها حارس'}. استردّها من السهول</small>`,4.6);}
  $('menuDot').hidden=false;saveGame();
}
