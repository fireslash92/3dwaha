// الفصل التاسع عشر والأخير: الوجه الأخير — ليلة بلا وجوه، وقناديل الطريق التسعة، وأبواب خاطر الأربعة، وباب الاسم، وصاحب الوجوه، ثم البيت
'use strict';

Object.assign(BIOMES,{
  ghheart:{base:['#b8a4d0','#ae98c8','#c4b0da'],speck:['#fff2dc','#ffd0e4','#ffffff'],path:'#fff0e0',pathEdge:'rgba(120,80,150,.4)',grass:'rgba(255,230,245,.5)',tree:'gdead',rock:'mossrock',bare:'shrub',step:'grass',music:'night',townMusic:'night',water:['#ffe6f0','#a888c8'],
    bt:{s0:'#5a4488',s1:'#ffc8d8',r0:'#7a5aa4',r1:'#c89ac8',g0:'#dcc4e4',g1:'#8068a4',grass:'rgba(255,240,250,.4)'}},
  ghdeep:{base:['#2c2040','#261a38','#34264a'],speck:['#ffd98a','#ff9ad0','#ffffff'],rock:'cityrock',floor:['#8a7498','#7c678c'],wall:['#241634','#5a3f74','#ffd98a'],step:'stone',music:'fort',dark:true,crystal:'crystal',
    bt:{s0:'#160c26',s1:'#a85a8a',r0:'#2a1a3e',r1:'#6a4080',g0:'#a88aa8',g1:'#3e2a50',grass:'rgba(255,220,240,.2)'}}});

/* =========================================================
   A BOX WITH A QUESTION IN IT: who is this, which letter, who will come
   ========================================================= */
const ASK={el:null,pick:null,done:null};
function askOpen(title,text,opts,pick,done){
  if(!ASK.el){const el=ASK.el=document.createElement('div');el.id='ask19';el.setAttribute('role','dialog');gameEl.appendChild(el);
    el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.k!=null)ASK.pick(+b.dataset.k);else if(b.dataset.a==='ok'&&ASK.done)ASK.done();else if(b.dataset.a==='x')askClose();});}
  ASK.pick=pick;ASK.done=done||null;ASK.el.setAttribute('aria-label',title);
  ASK.el.innerHTML=`<div class="aucbox"><h3>${title}</h3><div class="dtxt" role="status">${text}</div><div class="asks${opts.some(o=>o.pic)?' pics':''}${opts.some(o=>o.big)?' letters':''}">${opts.map((o,i)=>`<button type="button" class="btn${o.on?' on':' ghost'}" data-k="${i}"${o.off?' disabled':''}${o.pic?` aria-pressed="${!!o.on}"`:''}>${o.pic?`<img alt="" src="${monPic(o.pic)}">`:''}<b>${o.t}</b>${o.sub?`<small>${o.sub}</small>`:''}</button>`).join('')}</div><div class="actions">${done?'<button type="button" class="btn" data-a="ok">جاهزون</button>':''}<button type="button" class="btn ghost" data-a="x">ليس الآن</button></div></div>`;
  ASK.el.hidden=false;state='auction';resetInput();gameEl.classList.add('talking');const f=ASK.el.querySelector('button:not(:disabled)');if(f&&lastInputKeyboard)f.focus({preventScroll:true});
}
function askClose(){ASK.el.hidden=true;gameEl.classList.remove('talking');state='play';talkCooldown=.5;resetInput();}
window.addEventListener('keydown',e=>{if(ASK.el&&!ASK.el.hidden&&e.code==='Escape'){e.preventDefault();askClose();}});

/* =========================================================
   THE NIGHT WITHOUT FACES: five neighbours, each standing where another should
   ========================================================= */
const WHO19=[
  {id:'m_naqnooq',name:'نقنوق',l:['«قر… قررر… كان في حلقي شيء يغنّي.»','«هل أكل الجميع اليوم؟ لا أعرف من أنا، لكن يدي ما زالت تتذكر شكل حبّة فطر.»'],ok:'«قررررر! نعم! نقنوق! وأنت لم تتعشَّ، صح؟ عرفتُ. عرفتُ من مشيتك.»'},
  {id:'m_khyoot',name:'أم خيوط',l:['«عددتُ أصابعي مرتين. ثمانٍ. أليس هذا كثيرًا على أحد؟»','«وعدتُ أحدًا ببرقع، يوم يعود له وجه يضعه عليه. أذكر الوعد. لا أذكر من أنا لأفي به.»'],ok:'«صبيحة. وأم خيوط أيضًا. وعدي لك ما زال على النول، يا ولدي. لم يبرد.»'},
  {id:'m_twig',name:'شوكة',l:['«أنا كبيرة جدًا جدًا! …لستُ؟»','«كنتُ خوفَ أحد. ثم كبر ولم يعد يخاف. هذا خبر طيب، صح؟ لماذا إذن أبكي من مكان ليس فيه عين؟»'],ok:'«شوكة! أنا شوكة! وسأصير تنّينًا! قلها مرة ثانية! قل اسمي مرة ثانية!»'},
  {id:'m_hud',name:'هدّاب',l:['«خبّأتُ وجهي في مكان آمن. آمن جدًا! لن يجده أحد!»','«…ولا أنا. أين خبّأته؟ أنا لا أنسى مخابئي أبدًا! كنتُ أسرق اللمعة، أم كنتُ أنا اللمعة؟»'],ok:'«قاق! هدّاب! كان تحت جناحي طول الوقت! لا تقل لأحد.»'},
  {id:'m_kat',name:'كتّوم',l:['«…»','«كان لي قناع ونزعتُه بيدي. الآن لا أعرف أيهما ضاع: القناع أم الذي تحته. لا تكترث. لستُ كثير الكلام.»'],ok:'«…» ثم بعد وقت طويل: «شكرًا. لم يسأل عني أحد من قبل وأنا بلا قناع.»'}];
const HUSK_AT=[1,2,3,4,0];   // who waits at whose door
const back19=()=>WHO19.filter((_,i)=>F19('w'+i)).length,lost19=i=>F19('told')&&!F19('w'+i);
const HUSKS=WHO19.map((w,i)=>{const h=NPCS.find(n=>n.id===WHO19[HUSK_AT[i]].id).home;
  return areaNpc('m_husk'+i,'مَن بلا وجه','m_village',h.x,h.y,MO('ghhusk',.9),{dir:h.dir,shown:()=>isMon()&&lost19(i),linesFn:()=>w.l,mark:()=>'?',onSaid(l){if(l===w.l)setTimeout(()=>{if(state==='play')ask19(i);},80);}});});
for(const w of WHO19){const n=NPCS.find(q=>q.id===w.id),s0=n.shown,i=WHO19.indexOf(w);n.shown=()=>s0()&&!lost19(i);}
function ask19(i){
  const w=WHO19[i],o=WHO19.map((q,k)=>({t:q.name,k})).filter(q=>!F19('w'+q.k)||q.k===i);
  askOpen('من هذا؟',`${w.l[1]}<br><b>قل له اسمه.</b>`,o,k=>{const g=o[k];askClose();
    if(g.k!==i){SFX.play('error');showToast('note',`«${g.t}…» لا. هذا الاسم لا يدفئ<small>اسمع كلامه مرة أخرى. كيف كان يتكلم؟</small>`,3);return;}
    P.flags['m19_w'+i]=1;P.flags.m19_w=1;SFX.play('heal');fx19(HUSKS[i]);monSpark(8);saveGame();const n=back19();
    openCard('عاد الوجه',w.name,`${w.ok}<br>+٨ شرر.`,()=>{if(n>4)wake19();else notify(`بقي ${n===1?'أربعة':n===2?'ثلاثة':n===3?'اثنان':'واحد'} بلا وجوه`,3);});});
}
function fx19(n){if(typeof burst==='function')try{burst(n.x,n.y-20,'#ffe08a');}catch(e){/* only sparkle */}}
function wake19(){
  P.flags.m19_open=1;monSpark(20);SFX.play('fanfare');shake(5,.5);saveGame();
  openCard('ليلة بلا وجوه','النار البيضاء','نادوا بعضهم بعضًا بالأسماء، مرة بعد مرة، كأنهم يجرّبون جرسًا جديدًا.<br>وكلما قيل اسم ابيضّت النار الكبرى. ثم انشقّت من وسطها، مثل باب يُفتح على مهل.<br>قال حصى: «هذا هو. قلب الغبش. لا يُفتح إلا لمن يُعرف باسمه.»<br>+٢٠ شرر.',()=>{notify('مهمة: قلب الغبش<small>ادخل من الباب الأبيض خلف النار الكبرى</small>',4.6);notify('مبنى جديد في القرية: مجلس الحلفاء<small>من غبار الوجوه</small>',4);});
}

/* =========================================================
   NINE LAMPS: everything that came back to him, in the order it came
   ========================================================= */
const LAMP19=[[430,950,'يناديك به من يحبّك، فتلتفت في الزحام.'],[1360,330,'بلاه تفتح فمك، ولا يلتفت أحد.'],[1310,1000,'مشى معك كل نهار، ولم تشكره مرة.'],[500,360,'رائحة أول مطر، وطعم أول عيد.'],[1560,690,'ترتجف… ثم تقف مع ذلك.'],[270,640,'بلد تزوره وعيناك مغمضتان.'],[1120,520,'بهما صنعتَ، وبهما مسكتَ يدًا.'],[690,690,'يدقّ حتى حين لا تسمعه.'],[900,980,'أوله عند قدمك، وآخره باب تعرفه.']];
const LAMPC=['#ffcf5a','#8fe8d0','#b89aff','#ffb0d0','#ff8a5a','#9ab8ff','#ffd8a0','#ff6a7a','#ffffff'];
const LP={sc:null,n:0,ask:-1,t:-9};
function lamp19(i){
  if(!isMon())return;if(F19('lamps')){showToast('note',`قنديل ${MON_ARC[i][2]}<small>${LAMP19[i][2]}</small>`,2.4);return;}
  if(!F19('camp')){SFX.play('blocked');showToast('note','قنديل مطفأ، عليه سطر محفور<small>كلّم لمعة أولًا</small>',2.2);return;}
  if(i<LP.n){showToast('note',`مضيء. «${LAMP19[i][2]}»`,2);return;}
  if(LP.ask!==i||time-LP.t>9){LP.ask=i;LP.t=time;SFX.play('tap');showToast('note',`«${LAMP19[i][2]}»<small>المسه مرة أخرى لتضيئه</small>`,4.2);return;}
  LP.ask=-1;
  if(i===LP.n){LP.n++;SFX.play('quest');buzz(20);if(LP.n>8){lampsDone();return;}showToast('note',`أضاء قنديل ${MON_ARC[i][2]} (${AR(LP.n)} من ٩)${LP.n%3===0?'<small>هذه الثلاثة لن تنطفئ</small>':''}`,2.2);return;}
  const k=Math.floor(LP.n/3)*3,lost=LP.n-k;LP.n=k;SFX.play('error');shake(3,.25);showToast('note',lost?'انطفأت القناديل الأخيرة<small>أضئها كما عادت إليك، واحدًا بعد واحد. ترتيبها في صفحة «الرحلة»</small>':'لم يضئ<small>ليس دوره بعد. أضئها بترتيب ما استرددتَ</small>',3.2);
}
function lampsDone(){
  P.flags.m19_lamps=1;monSpark(30);SFX.play('fanfare');shake(5,.5);saveGame();
  openCard('تسعة قناديل','كل ما عاد إليك','اسم، وصوت، وظلّ. ذاكرة، وشجاعة، ونوم. يدان، وقلب، وطريق.<br>وقفتَ في وسط الضوء، فصار لك تسعة ظلال، كلها تشبهك.<br>وفي الشمال انفتح باب كبير له تسعة ثقوب، وكان فيه ثقب عاشر. فارغ.<br>+٣٠ شرر.',()=>notify('مهمة: أبواب بلا بيت<small>ادخل من البوابة في الشمال</small>',4.4));
}
function gate19(){
  if(!isMon())return;if(!F19('lamps')){SFX.play('blocked');showToast('note',`بوابة لها تسعة ثقوب معتمة<small>${F19('camp')?'تسعة قناديل في هذه الأرض. كل واحد شيء استرددتَه':'كلّم لمعة أولًا'}</small>`,3);return;}
  SFX.play('doorOpen');resetMeter();enterArea('m_hdeep',null,'down');
}

/* =========================================================
   FOUR DOORS: what he remembers, though he says he does not; each keeps one letter of his name
   ========================================================= */
const MEM19=[
  {c:'خ',pos:'الأول',t:'باب الفلج',w:['ghpale','ghpale'],q:'باب أزرق، واقف وحده بلا بيت. من خلفه صوت ماء، وصوت طفلين يضحكان.',a:'ولد يبني سدًّا من الطين في الفلج. وخلفه أخته الصغيرة، بضفيرتين، ورائحة شعرها لبان.<br>«سدّك يهرب منه الماء!» «لا يهمّ. أنا أحبّ الماء وهو يهرب.»<br>وعلى الحجر حفر أول حرف من اسمه.'},
  {c:'ا',pos:'الثاني',t:'باب العيد',w:['ghmoan','ghtear','ghmoan'],q:'باب عليه حنّاء قديمة. من خلفه طبول بعيدة.',a:'ليلة عيد. ضاعت أخته في الزحام، فخرج يبحث عنها ونسي نعليه.<br>وجدها أبوهما بعد ساعة، نائمة تحت بسطة الحلوى. لكن الولد لم يرجع. كان ما زال يناديها، أبعد فأبعد، حتى وصل إلى ماء يدور.<br>وعلى الباب كان الحرف الثاني، طويلًا ومستقيمًا مثل شمعة.'},
  {c:'ط',pos:'الثالث',t:'باب الغبش',w:['ghhusk','ghpile'],q:'باب من ضباب. لا شيء خلفه. وهذا أسوأ.',a:'عاش هنا سنين. نسي وجهه أولًا، فلبس وجه غيره كي لا يخاف الناس منه.<br>أعجبهم الوجه. فلبس آخر. ثم آخر. وكلما أعجبهم واحد، نسي هو كيف كان الأول.<br>على إطار الباب خربشة رجل يحاول أن يتذكر: الحرف الثالث، مكتوب أربعين مرة.'},
  {c:'ر',pos:'الرابع',t:'باب البيت',w:['ghwall','ghwall'],q:'باب خشب عادي. من تحته ضوء مطبخ. تعرف هذا الضوء.',a:'وجد الطريق أخيرًا. رجل بلحية بيضاء، حافي القدمين، يدقّ باب بيتهم.<br>فتحت امرأة لا يعرفها. «من؟» فقال اسمه. قالت: «لا يوجد عندنا أحد بهذا الاسم،» وأغلقت بلطف. كانوا قد باعوا البيت.<br>مشى. وفي المدخل، تحت الطلاء، بقي خطّ طوله يوم كان في السابعة، وبجانبه آخر حرف.'}];
const mems19=()=>MEM19.filter((_,k)=>F19('k'+k)).length;
function mem19(k){
  if(!isMon())return;const m=MEM19[k];
  if(F19('k'+k)){openCard('أبواب بلا بيت',m.t,`${m.a}<br><b class="bigl">${m.c}</b>`);return;}
  openCard('أبواب بلا بيت',m.t,`${m.q}<br>وأمام الباب من يمنعك.`,()=>{MON_RUN={kind:'cage',flag:'m19_k'+k,after:()=>{monSpark(14);P.inv.facedust=(P.inv.facedust||0)+5;SFX.play('fanfare');saveGame();const n=mems19();
    openCard('ذاكرة ليست لك',m.t,`${m.a}<br>الحرف ${m.pos}: <b class="bigl">${m.c}</b><br>+١٤ شرر و٥ من غبار الوجوه.`,()=>notify(n>3?'أربعة أحرف<small>باب الاسم في آخر الممر</small>':`الأحرف: ${AR(n)} من ٤<small>كل باب يحفظ حرفًا</small>`,4));}};startEncounter({types:m.w,arena:'mon'});});
}
const NAME19='خاطر',TILES=['ر','س','خ','ل','ط','م','ا'];
function name19(){
  if(!isMon())return;
  if(F19('gate')){SFX.play('doorOpen');resetMeter();enterArea('m_hlast',null,'down');return;}
  if(F19('name')){raid19();return;}
  const n=mems19();if(n<4){SFX.play('blocked');showToast('note',`باب بلا مقبض، فيه أربع خانات فارغة<small>أربعة أبواب في الممرات، وفي كل باب حرف. معك ${AR(n)}</small>`,3.2);return;}
  let got='';const show=()=>askOpen('باب الاسم',`<div class="slots">${[0,1,2,3].map(i=>`<i>${got[i]||''}</i>`).join('')}</div>كل من دخل من هنا نسي اسمه. هذا الباب يريد واحدًا فقط: اسم صاحبه.`,TILES.map(c=>({t:c,big:1,off:got.includes(c)})),k=>{
    got+=TILES[k];SFX.play('tap');if(got.length<4){show();return;}
    if(got!==NAME19){SFX.play('error');const was=got;got='';show();ASK.el.querySelector('.dtxt').insertAdjacentHTML('beforeend',`<br><b>«${was}»؟</b> الباب لا يعرف هذا الاسم.`);return;}
    askClose();P.flags.m19_name=1;monSpark(20);SFX.play('special');shake(7,.6);saveGame();
    openCard('باب الاسم','«خاطر»','قلتَه بصوت خافت. كان آخر من قاله امرأةً ماتت قبل أن تولد أنت.<br>تنهّد الباب. ومن بعيد، من آخر الظلام، توقّفت ألف ضحكة في وقت واحد.<br>ثم تحرّكت الأقنعة على الجدران.<br>+٢٠ شرر.',()=>raid19());});
  show();
}
function raid19(){if(state!=='play')return;P.hp=null;P.mp=null;P.ally={hp:null,mp:null};healPets();SFX.play('bossIntro');MON_RUN={kind:'raid',i:0,w:[['ghpile','ghhusk'],['ghtear','ghpile','ghtear'],['ghwall','ghpile','ghmoan']],end(){P.flags.m19_gate=1;monSpark(24);SFX.play('fanfare');saveGame();
  openCard('باب الاسم','انفتح','سقط آخر قناع، ودار حول نفسه مثل قرش معدني، ثم سكت.<br>وخلف الباب خطوات كثيرة تأتي من ورائك أنت. تلتفت.<br>كلهم هنا. كل من قلتَ له يومًا كلمة طيبة.<br>+٢٤ شرر.',()=>notify('ادخل من باب الاسم<small>تختار هناك من يقف معك</small>',4.2));}};
  openCard('الأقنعة تمشي','ثلاث موجات','لا يريد أن يُقال اسمه.<br>بين كل موجة وأخرى تسترد نصف صحتك.',()=>raidWave());}

/* ---------- who will stand with him ---------- */
function council19(){
  if(!isMon())return;const A=callable19(),S=allySlots(),sel=(P.mon.allies||[]).filter(id=>A.some(a=>a.id===id)).slice(0,S);
  const show=()=>askOpen('نداء الحلفاء',`اختر ${S>3?'أربعة':'ثلاثة'} يأتون واحدًا بعد واحد أثناء المعركة. <b>${AR(sel.length)} من ${AR(S)}</b>${A.length<ALLIES.length?'<br><small>من صالحتَه من الزعماء يأتي أيضًا</small>':''}`,A.map(a=>({t:a.name,sub:a.what,pic:a.pic,on:sel.includes(a.id),off:!sel.includes(a.id)&&sel.length>=S})),k=>{const id=A[k].id,i=sel.indexOf(id);if(i>=0)sel.splice(i,1);else sel.push(id);SFX.play('tap');const box=ASK.el.querySelector('.aucbox'),y=box?box.scrollTop:0;show();ASK.el.querySelector('.aucbox').scrollTop=y;},
    ()=>{P.mon.allies=sel.slice();saveGame();askClose();SFX.play('bossIntro');startEncounter({types:['ghlord'],boss:true});});
  show();
}

/* =========================================================
   EVERY FRAME
   ========================================================= */
let HEART_AT=null;
function heartTick(){
  if(!isMon())return;
  if(HEART_AT!==scene){HEART_AT=scene;if(scene.id==='m_heart'){LP.n=F19('lamps')?9:0;LP.ask=-1;}if(scene.id==='m_hlast')monLoad(['ghlord',...MON_SKINS]);}
  if(scene.id==='m_heart'&&state==='play'&&!F19('lamps')&&F19('camp')&&LAMP19.some(l=>Math.hypot(hero.x-l[0],hero.y-l[1])<120))resetMeter();   // no one is ambushed while he reads
}

/* =========================================================
   THE PLACES
   ========================================================= */
const D19=(kind,x,y,v=0,col=10,o={})=>Object.assign({mon:true,kind,x,y,v,col},o);
defineArea({id:'m_heart',name:'قلب الغبش',kind:'field',biome:'ghheart',W:1800,H:1320,seed:1009,twilight:.06,
  plaza:{x:900,y:760,rx:150,ry:104},
  paths:[{pts:[[900,1320],[900,860]],w:84},{pts:[[900,660],[900,250]],w:84},{pts:[[780,760],[430,970],[270,660],[500,380],[860,420]],w:54},{pts:[[1020,760],[1310,1020],[1560,710],[1360,350],[940,420]],w:54},{pts:[[690,710],[800,750]],w:46},{pts:[[1120,540],[1000,690]],w:46}],
  features:[{mon:true,kind:'gate19',x:900,y:190,col:0,r:112,onAct:()=>gate19()},{mon:true,kind:'solid17',x:830,y:166,col:44},{mon:true,kind:'solid17',x:970,y:166,col:44},{mon:true,kind:'solid17',x:900,y:150,col:44},
    ...LAMP19.map(([x,y],i)=>({mon:true,kind:'lamp19',x,y,v:i,col:14,r:56,onAct:()=>lamp19(i)})),
    // a piece of every land he crossed, let go here and never picked up
    D19('mreed',330,1150),D19('mreed',380,1190,1),D19('lotus',300,1200),D19('spire',1180,1130,0,20),D19('crayon',640,500,0),D19('crayon',690,470,1),D19('toyball',600,560),D19('ringtower',1660,900,0,34),D19('tuskpole',1680,500,0,12),D19('tuskpole',1500,470,1,12),D19('vlamp',170,420,0,12),D19('vlamp',360,250,0,12),D19('rjar',1130,1210,0,14),D19('rjar',220,880,0,14),
    D19('oldhouse',1560,250,1,44),D19('citylamp',1230,230,0,12),D19('citylamp',640,240,0,12),mframe(740,930,0,.9),mframe(1060,930,1,.9),
    ...[[560,830],[1180,860],[330,500],[1470,1000],[1240,640],[620,1080],[1660,360],[420,1120],[1040,1150],[700,200]].map(([x,y],i)=>D19('isle19',x,y,i%5,0)),
    orb18(780,1160),orb18(1020,1160),orb18(760,330),orb18(1040,330),
    ember('h1',160,1020,15),ember('h2',1700,1180,15),ember('h3',1700,200,15),ember('h4',180,180,15),ember('h5',1450,860,13),ember('h6',560,1120,13),
    heap('ha',120,760,'facedust',6),heap('hb',1690,720,'facedust',6),heap('hc',700,1230,'facedust',5),heap('hd',1120,160,'facedust',5),
    {kind:'chest',id:'m_heart',x:1480,y:1200,loot:[['facedust',12],['starmilk',3]],col:12}],
  exits:[{edge:'s',x:900,y:1320,r:54,to:'m_village',at:{x:620,y:400},dir:'down'}],
  keep:[[900,190,210],[900,1120,120],...LAMP19.map(l=>[l[0],l[1],84]),[1480,1200,70]],density:34,rockShare:.3,bareShare:.45,inn:{x:900,y:1240},innName:'قلب الغبش',mist:()=>.16,
  enc:{groups:[['ghhusk'],['ghpile'],['ghtear','ghtear'],['ghwall'],['ghpale','ghpale'],['ghmoan','ghmoan'],['ghhusk','ghtear'],['ghpile','ghmoan'],['ghwall','ghtear']]}});
AREAS.m_heart.lights.push([900,210,180,0]);
ROADS.push(['m_heart','m19_camp']);
['m_hdeep','m_hlast'].forEach((id,i)=>defineArea({id,name:['أبواب بلا بيت','آخر الظلام'][i],kind:'dungeon',biome:'ghdeep',W:1400,H:980,seed:[1031,1049][i],rooms:[8,5][i],
  enc:{groups:i?[]:[['ghhusk','ghhusk'],['ghpile','ghpile'],['ghwall'],['ghpale','ghmoan'],['ghtear','ghhusk'],['ghpile','ghtear']]},features:[],
  place(sc){const F=sc.area.features;
    F.push({kind:'stairsUp',x:sc.start.x,y:sc.start.y-20,to:i?'m_hdeep':'m_heart',at:i?null:{x:900,y:320},dir:'down'});
    if(!i)F.push({mon:true,kind:'namedoor19',x:sc.end.x,y:sc.end.y-24,col:30,r:88,onAct:()=>name19()});
    else F.push({mon:true,kind:'lordseat19',id:'lord',pris:'ghlord',x:sc.end.x,y:sc.end.y-14,col:34,r:96,on:()=>!P.flags.c19boss,onAct:()=>council19()},{mon:true,kind:'homedoor18',x:sc.end.x,y:sc.end.y-34,col:0,r:96,on:()=>!!P.flags.c19boss,onAct:()=>homeDoor19()});
    sc.mid.slice(0,i?3:4).forEach((m,k)=>{if(!i)F.push({mon:true,kind:'mem19',v:k,x:m.x,y:m.y-24,col:18,r:74,onAct:()=>mem19(k)});F.push(ember('d'+i+k,m.x+54,m.y+30,16));if(i||k===2)F.push(heap('e'+i+k,m.x-46,m.y+38,'facedust',7));});
    const c=sc.mid[i?2:4]||sc.mid[sc.mid.length-1];if(c)F.push({kind:'chest',id,x:c.x-26,y:c.y+(i?34:0),loot:i?[['starmilk',4],['jahla',3]]:[['starmilk',3],['facedust',10]],col:12});
    sc.spawn={x:sc.start.x,y:sc.start.y+36};}}));
AREAS.m_hlast.area.features[0].at={x:AREAS.m_hdeep.end.x,y:AREAS.m_hdeep.end.y+40};
AREAS.m_hlast.lights.push([AREAS.m_hlast.end.x,AREAS.m_hlast.end.y-40,190,.8]);
AREAS.m_village.area.features.push({mon:true,kind:'heartgate',x:620,y:352,col:0,r:58,on:()=>isMon()&&F19('open'),onAct:()=>{SFX.play('mystic');resetMeter();enterArea('m_heart',{x:900,y:1236},'up');}});

/* =========================================================
   WHO SPEAKS
   ========================================================= */
const LAM_19=['ضُبيب جديد! لا تبكِ! كل من يصل إلى هنا يبكي أو… أوه. هذا أنت.','كنتُ أول من كلّمك. قلتُ: أكون أيضًا آخر من يمشي معك قبل الباب.','هذا قلب الغبش. كل أرض مشيتَ فيها تركت قطعة منها هنا. انظر! القصب. والأقلام. وذلك البيت المقلوب.','وهنا تسعة قناديل. كل واحد شيء ضاع منك ثم عاد. أضئها كما عادت، واحدًا بعد واحد.','لا أعرف الترتيب. أنت تعرفه. أنت الذي مشيته.'];
const LAMH=areaNpc('m_lamh','لمعة','m_heart',985,1120,MO('ghwisp',.8),{dir:'left',shown:()=>isMon()&&!F19('home'),linesFn:()=>!F19('camp')?LAM_19:P.flags.c19boss?['وجهك! إذن هكذا أنت! …عندك أنف صغير.','اذهب إلى الباب. لا تقف هنا تكلّمني. سأضيء لك من هذه الجهة.']:F19('lamps')?['كان له اسم. أنا متأكدة. لا أحد يجمع كل هذه الأشياء إلا ليجد بينها شيئًا واحدًا.','حين تراه… قل له إن لمعة لا تزعل منه. أخذ أمنية الطفل الذي تمنّاني، لكنه حفظها جيدًا.']:['أول ما عاد إليك كان اسمك، صح؟ في الكهف. كنتَ صغيرًا جدًا!','إن نسيت، فصفحة «الرحلة» مكتوب فيها كل شيء بالترتيب.'],mark:()=>!F19('camp')?'!':null,
  onSaid(l){if(l!==LAM_19||F19('camp'))return;P.flags.m19_camp=1;SFX.play('quest');notify('مهمة: تسعة قناديل<small>اقرأ السطر على كل قنديل، وأضئها بترتيب ما عاد إليك</small>',4.8);}});
REPLIES[LAM_19[0]]=[['hero','ما اسمي؟ اسألي. هذه المرة أعرف.']];
REPLIES[LAM_19[4]]=[['aisha','وأنا مشيتُ معه في الأحلام. أساعده إن نسي.']];
LAZY_M.push(...HUSKS,LAMH);

const HASA_19=['ناصر. تعال. لا… لا تنظر إليهم بعد. انظر إليّ أنا أولًا.','جاء الليلة. لم يكسر السور، ولم يطفئ النار. مشى بين البيوت ودقّ الأبواب. ومن سأله «من هناك؟» أجابه كل مرة بصوت شخص يحبّه.','ففتحوا. وفي الصباح كانوا واقفين في الساحة، لا وجوه لهم، ولا يعرف أحد منهم اسمه. وكل واحد يقف أمام بيت غيره.','أنا؟ وجهي من حجر. حاول، ثم تركه. قال لي: «هذا لا يعجب أحدًا.»','هم لا يذكرون أنفسهم. لكن أنت تذكرهم. اسمع كيف يتكلمون، وقل لكل واحد من هو.'];
const HASA_19B=['خمسة أسماء، وخمسة وجوه. لم تأخذ سيفًا ولا مخلبًا. فقط كنتَ منتبهًا لهم طول هذه المدة.','النار البيضاء باب. خذ معك زادًا. وخذ عائشة.','وإن وجدته، فتذكر: هو أيضًا وقف يومًا أمام باب، ولم يقل له أحد من هو.'];
const HASA_END19=['آه. جئتَ من الماء هذه المرة، على قدميك، لأنك أردت. لم يسحبك أحد.','كلهم يسألون عنك. شوكة تقول للجميع إنها هي التي هزمته.','اجلس. النار مشتعلة، والقدر على النار. لا مهمة عندي لك اليوم. …غريب، أليس كذلك؟'];
{const L0=ELDER.linesFn,M0=ELDER.mark,S0=ELDER.onSaid,E=()=>F18('end');
  ELDER.linesFn=()=>!E()?L0():!F19('told')?HASA_19:F19('home')?(F19('back')?['القرية بخير. ونقنوق ما زال يغنّيها خطأ.','الباب مفتوح من الجهتين. تعال متى شئت، واذهب متى شئت. هذا هو البيت يا بني.']:HASA_END19):P.flags.c19boss?['رأيتُ السماء تضحك. ألف ضحكة، ثم سكتت. اذهب يا بني. بابك ينتظر.']:F19('open')?HASA_19B:['اسمع كيف يتكلمون. الصوت تغيّر، لكن الكلام ما زال كلامهم.',`عادت ${AR(back19())} من خمسة وجوه.`];
  ELDER.mark=()=>!E()?M0():isMon()&&(!F19('told')||F19('home')&&!F19('back'))?'!':null;
  ELDER.onSaid=l=>{
    if(l===HASA_19&&!F19('told')){P.flags.m19_told=1;SFX.play('quest');openCard('الفصل التاسع عشر والأخير','الوجه الأخير','خمسة من أهل القرية في الساحة بلا وجوه.<br>لا يعرفون من هم.<br>أنت تعرف.',()=>notify('مهمة: من أنا؟<small>اسمع كل واحد منهم، وقل له اسمه</small>',4.4));}
    else if(l===HASA_END19&&!F19('back')){P.flags.m19_back=1;monSpark(60);SFX.play('fanfare');notify('+٦٠ شرر<small>كل شيء هنا ما زال لك</small>',4);}
    else S0(l);};}
REPLIES[HASA_19[2]]=[['aisha','حتى نقنوق؟'],['hero','حتى نقنوق.']];
REPLIES[HASA_19B[2]]=[['hero','سأسأله.']];
REPLIES[HASA_END19[2]]=[['hero','غريب جدًا. …ماذا في القدر؟']];

/* ---------- the pool, once he has a face to show it ---------- */
const MIR_FACE=['تنظر في الماء. وجه وحش. ترمش… وجه ناصر. ترمش… الوجهان معًا، أحدهما فوق الآخر، ولا يتشاجران.','ومن تحت الماء يقترب وجه ثالث، خيالك، لأول مرة بعينين وأنف وفم. يلمس خدّه بطرف إصبعه. «هكذا إذن،» يقول. «لسنا سيئين أبدًا.»'];
const faceMirror=()=>F19('home')&&!F19('pool')?MIR_FACE:null;
function faceMirrorSaid(l){if(l!==MIR_FACE)return false;P.flags.m19_pool=1;monSpark(20);SFX.play('levelUp');notify('ثلاثة وجوه في ماء واحد<small>+٢٠ شرر</small>',3.4);return true;}

/* =========================================================
   THE FACE, AND THE DOOR
   ========================================================= */
function lordWon(){P.flags.c19boss=1;P.inv.myface=1;return F19('named')?' ويقول العجوز: «خُذه. لم يكن مقاسي أبدًا. كان ينظر دائمًا نحو بيت ليس بيتي.»':' ومن بين كل الوجوه ينزل واحد على مهل، مثل ورقة شجر، ويقع بين يديك دافئًا.';}
function lordEnd(){monSkin();P.hp=null;P.mp=null;P.ally={hp:null,mp:null};healPets();updateHud(false);
  openCard('الفصل الأخير','«ناصر»',(F19('named')?'وضعتَ وجهك على وجهك. كان باردًا قليلًا، ثم لم يعد.<br>فتح خاطر العباءة القديمة على الأرض، وجعل يرتّب الوجوه فوقها: لكل وجه اسم، ولكل اسم باب. «سأرجعها. واحدًا واحدًا. عندي وقت الآن.»':'وضعتَ وجهك على وجهك. كان باردًا قليلًا، ثم لم يعد.<br>طارت الوجوه من الشقوق إلى أصحابها. وبقيت على الأرض كُمّة قديمة صغيرة، لطفل، أو لرجل نسي أن يكبر. أخذتَها معك.')+'<br>قالت عائشة: «أهلًا.» كأنها تراك لأول مرة. ثم: «كنتُ على حق. هو أنت.»<br>وفي آخر الظلام، ظهر الباب.',
    ()=>{if(!F19('named'))P.inv.oldkumma=1;notify('عاد إليك وجهك<small>عاشر ما استرددتَ، وآخره</small>',4.4);notify('المس الباب<small>أمامك</small>',4);});}
Object.assign(ITEMS,{oldkumma:{name:'كُمّة قديمة',key:true,icon:'scarf',col:'#d8d0e8',desc:'كُمّة طفل، في طرفها خيط لبان. لا بد أن أحدًا في عين الوادي يعرفها.'}});
const drawDoor19=(px,s)=>{const g=px.createLinearGradient(0,0,0,s);g.addColorStop(0,'#2a1a3a');g.addColorStop(1,'#6a4a5a');px.fillStyle=g;px.fillRect(0,0,s,s);px.fillStyle='#e8d8b8';px.fillRect(s*.1,s*.06,s*.8,s*.94);px.fillStyle='#8a5a38';px.fillRect(s*.24,s*.16,s*.52,s*.78);px.fillStyle='#c8925a';px.fillRect(s*.28,s*.2,s*.44,s*.7);px.fillStyle='#8a5a38';for(const y of [.36,.56,.76])px.fillRect(s*.28,s*y,s*.44,s*.025);px.fillStyle='#ffdf9a';px.fillRect(s*.24,s*.94,s*.52,s*.05);px.fillStyle='#ffcf5a';px.beginPath();px.arc(s*.64,s*.56,s*.04,0,7);px.fill();};
const HOME_L=['نفس الخدش في الخشب. نفس المقبض المائل. وفي النحاس، صغيرًا ومنحنيًا، وجه. وجهك.','ترفع يدك. ثلاث دقّات. نفس الدقّات التي كنت تدقّها وأنت صغير، لأنك لم تكن تصل إلى الجرس.','«من هناك؟»','يسكت كل شيء في الداخل. ثم يقع صحن. ثم خطوات، خطوات تركض ولم تركض منذ سنين.','ينفتح الباب. لا تقول أمك شيئًا. تنظر. تلمس خدّك بأطراف أصابعها، وتمرّ على الخدش الصغير الذي من حجر الفلج.','ثم تضربك على كتفك ضربة خفيفة جدًا، وتحضنك، ولا تترك.','«برد الأكل،» تقول في كتفك. «كل ليلة كان يبرد.»'];
const HOME19={id:'m_home19',name:'الباب',face(px,s){drawDoor19(px,s);},look:null,noMeet:true,talked:0,lines:HOME_L,repeat:HOME_L,x:0,y:0,
  onSaid(){monCross(false,'village',{x:576,y:536},'down',null,()=>{P.flags.m19_home=1;delete P.mon.wear;P.hp=null;P.mp=null;P.ally={hp:null,mp:null};P.inv.mumbread=(P.inv.mumbread||0)+3;saveGame();
    openCard('عين الوادي','بعد ثلاثة أيام','نمتَ يومًا كاملًا، وأكلتَ يومًا كاملًا. وفي اليوم الثالث قالت أمك: «خذني إلى هذه القرية. أريد أن أشكر من انتظرك معي.»<br><b>قدرة جديدة: «هيئة الوحش».</b> في المعركة تلبس هيئتك من الغبش بضع جولات.<br>ومن «الإعدادات» تلبسها وأنت تمشي، أو تعود من باب النافورة إلى قريتك هناك متى شئت.',
      ()=>{notify('الناس ينتظرونكما في القرية<small>كلّم أمك، وأم عائشة، والجدة زوينة، ثم الشيخ سالم</small>',5.4);});});}};
REPLIES[HOME_L[2]]=[['hero','أنا.'],['hero','…أنا ناصر.']];
REPLIES[HOME_L[6]]=[['hero','سخّنيه يا أمي. معي ضيفة.']];
function homeDoor19(){HOME19.x=hero.x;HOME19.y=hero.y-40;SFX.play('heal');openDialog(HOME19);}

/* =========================================================
   AIN AL-WADI, WITH EVERYONE IN IT
   ========================================================= */
const H19=()=>!isMon()&&F19('home');
const MUM_1=['إذن هذه هي النافورة. ظننتها أكبر. شيء يأخذ ولدًا كل هذه المدة كان يجب أن يكون أكبر.','كنتُ أضع لك صحنًا كل ليلة. أبوك قال لي: يكفي. ثم صار هو الذي يضعه.','لا أفهم نصف ما قلتَه لي. عقرب، وذيب، وجرّة تبكي. لكني فهمت شيئًا واحدًا: كنتَ تحاول أن ترجع.','خذ. خبز. لا تقل إنك لست جائعًا، أعرف وجهك هذا.'];
const MUM=areaNpc('umnasser','أم ناصر','village',664,560,LK('f',{dress:'#2f6f7a',dressSh:'#1f4f58',emb:'#ffcf5a',emb2:'#fff2cf',scarf:'#f0e2cc',scarfSh:'#cbb898',scarfTrim:'#2f6f7a',sirwal:'#ffcf5a',skin:'#cf9a70'}),{dir:'left',shown:H19,linesFn:()=>!F19('e1')?MUM_1:['كُل. ثم كُل مرة أخرى.','أم عائشة علّمتني غرزة. وأنا علّمتها الخبز. من الرابحة؟'],mark:()=>!F19('e1')?'!':null,
  onSaid(l){if(l!==MUM_1||F19('e1'))return;P.flags.m19_e1=1;P.inv.mumbread=(P.inv.mumbread||0)+2;SFX.play('itemGet');notify('خبز أمي<small>يعيد الصحة كلها</small>',3.4);epi19();}});
REPLIES[MUM_1[2]]=[['hero','وكانت عائشة ترجعني كلما تهت.'],['aisha','كان هو يمشي. أنا فقط كنت أتكلم كثيرًا.']];
const UMA_1=['تعالي. لا تعتذري. اجلسي.','كل ليلة كنتُ أفتح النسيج، وأنظر إلى المكان الفارغ في طرفه، وأقول: من ترك غرزة لم تكتمل لا بد أن يرجع ليكملها.','ها هي الإبرة. خيطها ما زال فيها.'];
const UMA=areaNpc('ummaisha','أم عائشة','village',500,520,LK('f',{dress:'#8a2f5a',dressSh:'#66203f',emb:'#ffb8d8',emb2:'#ffffff',scarf:'#3a2a5a',scarfSh:'#261a40',scarfTrim:'#ffb8d8',sirwal:'#ffb8d8',skin:'#d3a078'}),{dir:'right',shown:H19,linesFn:()=>!F19('e2')?UMA_1:['السجادة في بيت زوينة الآن. قالت: لا يمشي عليها أحد بنعليه، ولا حتى السلطان.','أراها تنظر إلى الماء أحيانًا، ثم تضحك. لا أسألها.'],mark:()=>!F19('e2')?'!':null,
  onSaid(l){if(l!==UMA_1||F19('e2'))return;P.flags.m19_e2=1;P.inv.lastweave=1;SFX.play('fanfare');
    openCard('الغرزة الأخيرة','اكتملت','أحمر الغروب، وأخضر النخيل. وفي الطرف خيط فضّي جاءت به عائشة من شظايا المرايا.<br>قالت أمها: «من أين هذا اللون؟»<br>قالت عائشة: «من الطريق.»',()=>epi19());}});
REPLIES[UMA_1[0]]=[['aisha','أمي، أنا… كان يجب أن أقول لك قبل أن أشدّ المقبض.']];
REPLIES[UMA_1[2]]=[['aisha','أعطيني. …يدي ترتجف.'],['hero','انتظري لحظة. تزول.']];
// the man who does not dare knock
const KH_1=['هنا. هذا الباب. كان أزرق.','لا، لا أستطيع. دققتُ مرة. تعرف ما حدث.','…هل شعرها ما زال فيه رائحة اللبان؟ اسألها أنت أولًا. إن قالت «لا أعرفه» فسأمشي، ولن أزعل.'];
const KHATIR=areaNpc('khatirv','خاطر','village',262,742,MO('ghlord3',.66),{dir:'left',shown:()=>H19()&&F19('named')&&!F19('e3'),linesFn:()=>F19('kh')?['ادخل أنت. أنا… أنا أنظر إلى الباب فقط.']:KH_1,mark:()=>!F19('kh')?'!':null,onSaid(l){if(l===KH_1){P.flags.m19_kh=1;notify('ادخل بيت الجدة زوينة<small>واسألها</small>',3.6);}}});
const KHATIR2=areaNpc('khatirc','خاطر','C',262,214,MO('ghlord3',.52),{dir:'left',shown:()=>!isMon()&&F19('named')&&F19('e3'),linesFn:()=>F19('fin')?['رددتُ سبعة وجوه هذا الأسبوع. واحد منهم أعطاني بطيخة.','تقول لي كل صباح: صباح الخير يا خاطر. تقولها ثلاث مرات. أظنها تعرف أنني أعدّ.']:['تقول إنني لم أتغيّر. لحيتي إلى صدري، وتقول لم أتغيّر.']});
const ZW_1=['اقترب يا ولدي. من معك؟ عيناي ما عادتا كما كانتا.','تسألني عن أخ؟ …من قال لك؟ لم أذكره منذ ستين سنة. كانوا يقولون: انسيه يا زوينة، هذا أرحم.','كان اسمه خاطر. ضعتُ أنا في زحمة العيد، فخرج يبحث عني حافيًا. وجدوني. وهو لم يجده أحد.','كنتُ أعدّ الخطوات كل ليلة بضفيرتيّ. ثم كبرتُ، وشابت الضفيرتان، وما زلت أعدّها. يا ولدي… لماذا تبكي الصغيرة عائشة؟'];
const ZUW=NPCS.find(n=>n.id==='zuwaina');
{const L0=ZUW.linesFn,M0=ZUW.mark,S0=ZUW.onSaid,on=()=>H19()&&!F19('e3');
  ZUW.linesFn=()=>on()?(F19('named')&&!F19('kh')?['رأيتَ الرجل الواقف عند بابي؟ يقف من الصبح ولا يدقّ. اذهب إليه يا ولدي.']:ZW_1):F19('fin')&&!isMon()&&F19('named')?['سبعون سنة وأنا أحكي للناس حكايات قديمة. الآن عندي من يصحّح لي.','يقول إن سدّ الطين كان متينًا. لم يكن متينًا.']:L0?L0.call(ZUW):null;
  ZUW.mark=()=>on()?'!':M0?M0.call(ZUW):null;
  ZUW.onSaid=l=>{if(l!==ZW_1||F19('e3')){if(S0)S0.call(ZUW,l);return;}P.flags.m19_e3=1;SFX.play('heal');saveGame();
    openCard('بيت زوينة',F19('named')?'«صباح الخير يا خاطر»':'كُمّة صغيرة',F19('named')?'خلفك، انفتح الباب على مهل. لم يدقّه أحد.<br>لم تلتفت زوينة. قالت فقط: «ثلاث عشرة خطوة من الفلج إلى هنا. أنت مشيتَها أربع عشرة. قدمك اليمنى ما زالت تعرج.»<br>وقف عند العتبة ولم يستطع أن يقول شيئًا. فقالت هي الكلمة التي انتظرها ستين سنة:<br>«خاطر.»':'وضعتَ الكُمّة القديمة في يديها. لم تسأل من أين. شمّتها، ثم وضعتها على ركبتها وربّتت عليها، كما يربّت أحد على رأس طفل.<br>«إذن كان يبحث عني طول هذا الوقت،» قالت. «قل لي فقط… هل كان خائفًا؟»<br>«كان متعبًا،» قلتَ. «وارتاح.»',()=>epi19());};}
REPLIES[ZW_1[0]]=[['hero','أنا ناصر يا جدتي. جئت أسألك عن شيء قديم.']];
REPLIES[ZW_1[3]]=[['aisha','لأن… لأنه كان يعدّها هو أيضًا يا جدتي.']];
const epiN=()=>['e1','e2','e3'].filter(F19).length;
function epi19(){saveGame();const n=epiN();notify(n>2?'الشيخ سالم ينتظر عند النافورة<small>كلّمه</small>':`بقي ${n===1?'اثنان':'واحد'} ممن ينتظرونك<small>${[['e1','أم ناصر'],['e2','أم عائشة'],['e3','الجدة زوينة']].filter(q=>!F19(q[0])).map(q=>q[1]).join('، ')}</small>`,4);}
const SAL_1=['ناصر. اجلس. لا، هنا، على حافة النافورة. الماء هادئ اليوم.','أول يوم جئتَ قلتُ لك: تبدو كأنك قطعت طريقًا طويلًا. يا لي من عجوز لا يعرف ما يقول.','كنتَ ضيفًا. ثم صرت واحدًا منا. ثم غبت، فعرفنا ماذا يعني أن ينقص المكان شخصًا واحدًا.','الشقّ ما زال في قاع الماء. لم يُغلق. لكن لا يخرج منه ظلام الآن. البارحة خرجت منه ضفدعة وسألتني أين يُزرع الفطر.','هذه المرة، اترك الباب مفتوحًا.'];
function homeSalem(){return !H19()?null:F19('fin')?['نقنوق هذا أكل تمري كله. لا بأس. قال إنه سيزرع لي بدله.','اشرب من النافورة. وإن اشتقت إليهم هناك، فالمس الماء مرتين.']:epiN()<3?['عدتَ! أمك وأم عائشة عند النافورة، وزوينة في بيتها. ابدأ بهن، ثم تعال نتكلم.']:SAL_1;}
function homeSalemSaid(l){if(l===SAL_1&&!F19('fin'))setTimeout(()=>{if(state==='play')finale19();},80);}
REPLIES[SAL_1[1]]=[['hero','كنتَ على حق. فقط لم يكن قد بدأ بعد.']];
REPLIES[SAL_1[4]]=[['hero','سأترك ضوء المطبخ أيضًا.']];
function finale19(){
  P.flags.m19_fin=1;SFX.play('fanfare');saveGame();const sum=o=>Object.values(o||{}).reduce((a,b)=>a+(+b||0),0),M=P.mon;
  openCard('أسرار عين الوادي','النهاية',`غربت الشمس على القرية. وضعت أمك صحنًا آخر على البساط، ثم نظرت إلى النافورة، فوضعت ثلاثة صحون زيادة.<br>ومن الماء خرج من خرج: ضفدع يحمل سلّة، وبعوضة تقول إنها تنّين، وتمثال عجوز يحيّي كل باب يمرّ به.<br>سأل سعيد: «من هؤلاء؟»<br>قلتَ: «أهلي.»`,
    ()=>openCard('تسعة عشر فصلًا','رحلة ناصر وعائشة',`<div class="fin19">${[['المستوى',levelOf(P.xp)],['مستوى الوحش',levelOf(M.self?M.self.xp:0)],['معارك انتصرتما فيها',sum(P.kills)],['وحوش صالحتَها',sum(M.peace)],['في القطيع',((M.self&&M.self.pets)||[]).length],['شرر جمعتَه',M.total],['مهارات الشجرة',Object.keys(M.nodes).length],['زعماء صاروا أصدقاء',ALLIES.filter(a=>a.flag&&P.flags[a.flag]).length+(F19('named')?1:0)]].map(([k,v])=>`<span><b>${AR(v)}</b>${k}</span>`).join('')}</div>شكرًا لأنك مشيت الطريق كله.`,
      ()=>{notify('القصة اكتملت، والعالم مفتوح<small>في الساحة ضيوف من الغبش. والأساطير والمهرجانات كلها في مكانها</small>',5.4);}));
}
// those who came up out of the water to see where he lives
const GUEST=(id,name,x,y,t,s,dir,lines)=>areaNpc(id,name,'village',x,y,MO(t,s),{dir,shown:()=>!isMon()&&F19('fin'),lines});
const GUESTS19=[
  GUEST('g_naq','نقنوق',700,612,'frog',.66,'left',['قررررر! عندكم شمس! حقيقية! لماذا لم تقل لي عن الشمس؟','زرعتُ فطرًا خلف بيت سعيد. لا تقل له. سيعرف وحده… حين يكبر الفطر ويرفع السقف.']),
  GUEST('g_twig','شوكة',520,640,'ghgnat',.62,'right',['الولد حمد قال إنه أسرع ولد في القرية! أنا أسرع! أنا عندي أجنحة! قال: هذا غشّ!','رأتني بنت صغيرة ولم تخف. سألتني إن كنتُ جنّية. قلت: نعم.']),
  GUEST('g_hasa','الشيخ حصى',772,470,'ghecho',.72,'left',['كنتُ تمثالًا على باب بيت. انظر. هنا أبواب كثيرة.','سالم وأنا نلعب الحواليس. يغلبني. أقول له: أنا من حجر، أفكّر ببطء. يقول: وأنا من تمر.']),
  GUEST('g_lam','لمعة',610,410,'ghwisp',.7,'down',['الطفل الذي تمنّاني… صار أبًا. رأيته من الشبّاك. كان يقول لابنته: تمنّي شيئًا.','…فدخلتُ.'])];
LAZY_M.push(MUM,UMA,KHATIR,KHATIR2,...GUESTS19);
// neighbours who meet a beast in a red scarf
const WEAR_SAY={salem:['بسم الله! …آه. هذا أنت. الوشاح يفضحك.'],hamad:['واااو! هل تعضّ؟ اعضض شجرة! اعضض شجرة!'],shamsa:['ناصر؟ ذيلك على قدمي.'],mariam:['أهلًا بالوحش. لا تدُس على الزهر، من فضلك.'],saeed:['في صور عندنا سمك أقبح منك. لا تزعل، هو لذيذ جدًا.'],rashid:['أستطيع أن أصوغ لك خاتمًا لهذا المخلب. يحتاج فضة كثيرة.'],umnasser:['اغسل مخالبك قبل الأكل.']};
const wearSaid={};
const wearLines=n=>!isMon()&&beastLook()&&WEAR_SAY[n.id]&&!wearSaid[n.id]&&!(n.mark&&n.mark())?(wearSaid[n.id]=1,WEAR_SAY[n.id]):null;

const heartQuest=()=>[[F19('told'),'كلّم الشيخ حصى'],[F19('open'),`قل لكل واحد من هو (${AR(back19())} من ٥)`],[F19('camp'),'ادخل من النار البيضاء وكلّم لمعة'],[F19('lamps'),'أضئ القناديل التسعة بترتيب ما عاد إليك'],[mems19()>3,`أبواب بلا بيت: اجمع أحرف الاسم (${AR(mems19())} من ٤)`],[F19('name'),'قل الاسم أمام الباب'],[F19('gate'),'اصمد أمام الأقنعة'],[P.flags.c19boss,'واجه صاحب الوجوه'],[F19('home'),'المس باب بيتكم'],[F19('back'),'زُر الشيخ حصى متى شئت']];
