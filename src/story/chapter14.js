// الفصل الرابع عشر: حرب القطعان — حلف القرى، وليلة الطبول، وسهول الأنياب والرايات الأربع، وبوابة العرين، وملكة الأنياب
'use strict';

Object.assign(BIOMES,{
  ghfang:{base:['#a86a3e','#9c6038','#b67848'],speck:['#e0a050','#7a3a2a','#f0c878'],path:'#d8a468',pathEdge:'rgba(90,40,20,.4)',grass:'rgba(240,190,90,.6)',tree:'acacia',rock:'mesa',bare:'shrub',step:'dirt',music:'wadi',townMusic:'night',water:['#8a6a5a','#4a3430'],
    bt:{s0:'#4a1a30',s1:'#ff8a4a',r0:'#5a2a2a',r1:'#9a4a30',g0:'#d0904e',g1:'#7a4226',grass:'rgba(250,200,110,.45)'}},
  ghden:{base:['#2a1620','#24121c','#331c28'],speck:['#ffb05a','#e0584a','#f0e0c0'],floor:['#6a4438','#5e3a30'],wall:['#1e0e16','#4a2a2a','#ff8a4a'],step:'stone',music:'fort',dark:true,crystal:'mushroom',
    bt:{s0:'#140810',s1:'#8a2a2a',r0:'#241018',r1:'#4a2226',g0:'#7a4a3a',g1:'#2e181c',grass:'rgba(255,170,90,.25)'}}});
const F14=k=>!!P.flags['m14_'+k];

/* =========================================================
   THE WAR DRUM: beats walk toward the ring; strike as each one arrives
   ========================================================= */
const DRUM={el:null,on:false},VERSES=[[0,1,2,3,4,5],[0,1,1.5,2,3,3.5,4,5],[0,.5,1,2,2.5,3,4,4.5,5,5.5]];
function drumOpen(){
  if(state!=='play')return;state='auction';resetInput();gameEl.classList.add('talking');
  if(!DRUM.el){const el=DRUM.el=document.createElement('div');el.id='wardrum';el.setAttribute('role','dialog');el.setAttribute('aria-label','طبل الحرب');
    el.innerHTML='<div class="aucbox"><h3>طبل الحرب</h3><p class="dtxt" role="status"></p><div class="lane"><i class="ring"></i><div class="beats"></div></div><div class="gatebar"><i></i></div><div class="actions"><button type="button" class="btn drumhit">دُمّ</button><button type="button" class="btn ghost" data-a="out">انسحب</button></div></div>';gameEl.appendChild(el);
    el.addEventListener('pointerdown',e=>{if(e.target.closest('.drumhit,.lane')){e.preventDefault();drumHit();}});el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)drumClose();});
    el.addEventListener('keydown',e=>{if((e.code==='Space'||e.code==='Enter')&&e.target.classList.contains('drumhit')){e.preventDefault();if(!e.repeat)drumHit();}});}
  DRUM.el.querySelector('.drumhit').textContent='دُمّ';DRUM.el.hidden=false;DRUM.on=true;DRUM.v=0;DRUM.hit=0;DRUM.all=0;drumVerse();DRUM.el.querySelector('.drumhit').focus({preventScroll:true});requestAnimationFrame(drumFrame);
}
function drumVerse(){const easy=OPT.timing==='off',bt=easy?.95:.68-.05*DRUM.v;DRUM.win=easy?.34:.19;DRUM.lead=easy?2.4:1.9;DRUM.t0=performance.now()/1000+1.1;DRUM.b=VERSES[DRUM.v].map(k=>({t:k*bt+DRUM.lead,s:0}));
  DRUM.el.querySelector('.dtxt').textContent=['المقطع الأول: اضرب حين تصل الدقّة إلى الحلقة.','المقطع الثاني: القطيع كله يسمعك الآن!','المقطع الأخير: كل الرايات خلفك!'][DRUM.v];
  const box=DRUM.el.querySelector('.beats');box.innerHTML='';for(const b of DRUM.b){b.el=document.createElement('b');box.appendChild(b.el);}}
const drumNow=()=>performance.now()/1000-DRUM.t0;
function drumFrame(){
  if(!DRUM.on)return;const n=drumNow();let left=0;
  for(const b of DRUM.b){if(!b.s&&n>b.t+DRUM.win){b.s=-1;DRUM.all++;b.el.className='miss';}if(!b.s)left++;const k=(b.t-n)/DRUM.lead;b.el.style.opacity=k>1||b.s>0&&n>b.t+.25||b.s<0&&n>b.t+.5?0:1;b.el.style.left=`${12+Math.max(-.1,k)*80}%`;}
  if(!left&&n>DRUM.b[DRUM.b.length-1].t+.7){if(DRUM.v<2){DRUM.v++;drumVerse();}else return drumDone();}
  requestAnimationFrame(drumFrame);
}
function drumHit(){
  if(!DRUM.on)return;const n=drumNow(),b=DRUM.b.filter(q=>!q.s).sort((a,c)=>Math.abs(a.t-n)-Math.abs(c.t-n))[0],r=DRUM.el.querySelector('.ring');
  if(b&&Math.abs(b.t-n)<=DRUM.win){b.s=1;DRUM.hit++;DRUM.all++;b.el.className='good';SFX.play('hit');buzz(20);r.classList.remove('pop');void r.offsetWidth;r.classList.add('pop');}else SFX.play('tap');
  DRUM.el.querySelector('.gatebar i').style.width=Math.min(100,DRUM.hit/16*100)+'%';
}
function drumClose(){DRUM.on=false;DRUM.el.hidden=true;gameEl.classList.remove('talking');state='play';talkCooldown=.5;DRUM.el.querySelector('.gatebar i').style.width='0%';}
function drumDone(){const n=DRUM.hit;drumClose();
  if(n>=16){P.flags.m14_gate=1;monSpark(16);SFX.play('fanfare');shake(10,.8);notify('انكسرت البوابة<small>القطيع والقرى الثلاث على دقّة واحدة. +١٦ شرر</small>',4.4);notify('مهمة: واجه ملكة الأنياب<small>في آخر العرين</small>',4);saveGame();}
  else{SFX.play('cancel');showToast('note',`اهتزّت البوابة ولم تنكسر: ${AR(n)} من ١٦ دقّة<small>المسها لتبدأ من جديد. ومن الإعدادات يمكنك إيقاف التوقيت لتصير الدقّات أبطأ</small>`,4);}}

/* =========================================================
   THE PLACES
   ========================================================= */
const warflag=f=>({mon:true,kind:'warflag',x:f.x,y:f.y,fid:f.id,col:16,r:74,onAct:()=>flagTouch(f)}),htent=(x,y,v)=>({mon:true,kind:'htent',x,y,v,col:44}),tuskp=(x,y,s=1)=>({mon:true,kind:'tuskpole',x,y,s,col:12});
defineArea({id:'m_fangs',name:'سهول الأنياب',kind:'field',biome:'ghfang',W:2100,H:1240,seed:503,twilight:.3,
  paths:[{pts:[[300,0],[320,300],[420,600],[760,660],[1080,600],[1500,620],[1900,620]],w:64},{pts:[[420,600],[560,360]],w:46},{pts:[[1080,600],[1120,310]],w:46},{pts:[[760,660],[760,950]],w:46},{pts:[[1500,620],[1440,880]],w:46}],
  ponds:[{x:330,y:960,rx:140,ry:70,solid:true}],
  features:[...FLAGS14.map(warflag),{mon:true,kind:'fanggate',x:1930,y:560,col:0,r:118,onAct:()=>gateTouch()},
    htent(480,210,0),htent(660,230,1),htent(1240,190,1),htent(660,1080,0),htent(1560,1000,1),htent(1540,860,0),tuskp(250,420),tuskp(900,560,1.2),tuskp(1320,520),tuskp(1720,520,1.3),tuskp(1720,740,1.3),
    {mon:true,kind:'ribs',x:900,y:860,col:0,s:1.8},{mon:true,kind:'ribs',x:1380,y:330,col:0,s:1.5},
    ember('g1',200,780,9),ember('g2',860,180,9),ember('g3',1700,300,9),ember('g4',1160,1060,9),ember('g5',560,830,8),heap('ga',240,620,'bone',10),heap('gb',1000,420,'bstone',10),heap('gc',1260,800,'bone',10),heap('gd',1660,1100,'moss',10),heap('ge',1560,420,'shroom',12),heap('gf',460,1120,'reed',6),
    {kind:'chest',id:'m_fangs',x:1900,y:1060,loot:[['warsoup',3],['dream',10]],col:12}],
  exits:[{edge:'n',x:300,y:0,r:52,to:'m_bones',at:{x:900,y:870},dir:'up'}],
  keep:[...FLAGS14.map(f=>[f.x,f.y,150]),[1930,600,190],[1900,1060,60],[900,860,90],[1380,330,80]],density:34,rockShare:.5,inn:{x:310,y:90},innName:'سهول الأنياب',mist:()=>.08,
  enc:{groups:[['ghhyena'],['ghmarrow'],['ghlynx'],['ghram'],['ghhyena','ghhyena'],['ghlynx','ghmarrow'],['ghram','ghhyena'],['ghdust','ghhyena'],['ghtusk'],['ghbanner','ghhyena']]}});
['m_den1','m_den2'].forEach((id,i)=>defineArea({id,name:['عرين الأنياب','عرين الأنياب، قاعة الرايات'][i],kind:'dungeon',biome:'ghden',W:1300,H:920,seed:[509,521][i],rooms:7,
  enc:{groups:[['ghhyena','ghhyena'],['ghbanner'],['ghtusk'],['ghlynx','ghlynx'],['ghdust','ghbanner'],['ghram','ghram'],['ghtusk','ghdust']]},features:[],
  place(sc){const F=sc.area.features;
    F.push({kind:'stairsUp',x:sc.start.x,y:sc.start.y-20,to:i?'m_den1':'m_fangs',at:i?null:{x:1830,y:640},dir:'down'});
    if(!i)F.push({kind:'stairs',x:sc.end.x,y:sc.end.y-20,to:'m_den2',at:null,dir:'down'});
    else F.push({kind:'heart',spr:'idol',x:sc.end.x,y:sc.end.y-10,col:26,onAct:()=>{if(P.flags.c14boss){showToast('note','العرش فارغ<small>وعلى كومة الرايات تاج لا يريده أحد</small>',2.6);return;}startEncounter({types:['ghqueen'],boss:true});}});
    sc.mid.slice(0,3).forEach((m,k)=>{F.push(k===1?heap('v'+i+k,m.x+26,m.y,'bone',12):ember('v'+i+k,m.x+26,m.y,11));F.push(tuskp(m.x-44,m.y-20,.8));});
    if(sc.mid[3])F.push({kind:'chest',id,x:sc.mid[3].x-26,y:sc.mid[3].y,loot:i?[['warsoup',4],['dreamtea',3]]:[['warsoup',3],['dewcup',5]],col:12});
    sc.spawn={x:sc.start.x,y:sc.start.y+36};}}));
AREAS.m_den2.area.features[0].at={x:AREAS.m_den1.end.x,y:AREAS.m_den1.end.y+30};
function flagTouch(f){
  if(!isMon())return;if(F14('four')){showToast('note',f.name+'<small>ترفرف للقرى كلها</small>',2);return;}
  if(!F14('pup')){SFX.play('blocked');showToast('note','حول الراية قطيع كامل<small>هناك من يختبئ قرب مدخل السهول. كلّمه أولًا</small>',3);return;}
  if(heldFlag(f.id)){openMenu('war');return;}
  SFX.play('growl');resetMeter();MON_RUN={kind:'cage',flag:'m14_f_'+f.id,after:()=>{monSpark(8);SFX.play('fanfare');notify(`رفعتَ ${f.name}<small>ضع لها حارسًا قبل أن تعود الملكة. +٨ شرر</small>`,4);saveGame();setTimeout(()=>{if(state==='play')openMenu('war');},500);}};
  startEncounter({types:f.g.slice(),arena:'mon'});
}
function gateTouch(){
  if(!isMon())return;if(F14('gate')){SFX.play('doorOpen');resetMeter();enterArea('m_den1',null,'down');return;}
  if(!F14('four')){const n=FLAGS14.filter(f=>heldFlag(f.id)).length;SFX.play('blocked');showToast('note',`بوابة من أنياب أعلى من بيت<small>لن تنكسر وخلفك رايات الملكة. معك ${AR(n)} من ٤، ولكل راية حارس</small>`,3.4);return;}
  if(!F14('king')){openDialog(DAKKAK);return;}drumOpen();
}

/* =========================================================
   THE PEOPLE OF THE WAR
   ========================================================= */
const oath=(id,item,n,thanks)=>({f:'m14_'+id,item,n,thanks});
const envoy=(id,name,look,x,y,dir,o,ask,after)=>areaNpc('m_env_'+id,name,'m_village',x,y,look,{dir,shown:()=>isMon()&&F14('told')&&(!P.flags.c14boss||!F14('end')),
  linesFn:()=>F14(id)?after:(P.inv[o.item]||0)>=o.n?o.thanks:ask,mark:()=>!F14(id)&&(P.inv[o.item]||0)>=o.n?'!':F14(id)?null:'?',
  onSaid(l){if(l!==o.thanks||F14(id)||(P.inv[o.item]||0)<o.n)return;P.inv[o.item]-=o.n;P.flags[o.f]=1;SFX.play('quest');const k=['frog','shade','souq'].filter(F14).length;notify(`${name} مع الحلف<small>${AR(k)} من ٣ قرى. ولها حرس يقف عند راية واحدة</small>`,4);if(k===3)notify('اكتمل الحلف<small>عد إلى الشيخ حصى</small>',4);saveGame();}});
const ENVOYS=[
  envoy('frog','الزعيم جلجل',GILGIL.look,705,560,'left',oath('frog','reed',8,['ثمانية قصبات! ممتاز. سيكون لكل ضفدع رمح، ولكل رمح ضفدع.','النقيق معك. سمعنا صوتنا بفضلك، والآن نُسمعه لهم.']),
    ['الأنياب؟ شربوا نصف مستنقعنا في صيف واحد.','نقاتل معك، لكن بماذا؟ أحضر ثماني قصبات من مستنقعنا نصنع منها رماحًا. وقوافلك تعرف الطريق.'],['رماحنا جاهزة. ليست مستقيمة كلها، لكنها غاضبة كلها.']),
  envoy('shade','أم ظليل',UMM.look,535,530,'right',oath('shade','nglass',8,['زجاج الظهيرة… نعم. من يحمله لا يُرى حتى يريد أن يُرى.','الظُّلّة تقف معك. من أعاد إلينا ظلالنا لا يقف وحده.']),
    ['في الحرب يربح من يرى أولًا. ونحن نعرف كيف نختفي.','أحضر ثماني قطع من زجاج الشمس، نصنع منها مرايا للحرّاس. عندنا في الهضبة كثير، وتعود به القوافل.'],['المرايا في أماكنها. من بعيد سيبدو عشرة منا كأنهم مئة.']),
  envoy('souq','غفوة',GHAFWA.look,620,620,'up',oath('souq','dream',8,['ثمانية أحلام عن الأمان. سننام بها ليلة قبل المعركة، فنستيقظ بلا خوف.','السوق معك. أول حرب ندخلها بلا خصم على السعر!']),
    ['قوافلنا لا تمرّ من السهول إلا بضريبة: ضريبة أسنان.','أحضر ثمانية أحلام طيبة للحرّاس. من لم يحلم بالنصر لا يعرفه حين يراه.'],['الحرّاس ناموا جيدًا. واحد منهم ما زال نائمًا، لا توقظه.'])];
const PUP_1=['لا تأكلني! …أنت لست منهم. رائحتك رائحة نار وفطر.','أنا نويب. هربت من العرين. كلهم يضحكون حين يخافون، وأنا لا أعرف كيف أضحك هكذا.','أربع رايات تحيط بالسهول. ما دامت للملكة، لا تنفتح البوابة ولو دفعتها ألف سنة.','خذ الراية، ثم ضع عندها من يحرسها. الملكة ترسل إلى أضعفها كل بضع ساعات. أنا أعرف… أعرفها جيدًا.'];
const PUP_2=['أخذتم الأربع؟ كلها؟!','اسمع. يجب أن أقول لك شيئًا. الملكة… هي أمي.','لم تكن هكذا. كانت تغني وهي تمشّط أذني المطوية. ثم وجدت جمرة في الطين، ووضعتها في تاجها، ولم تعد تنام.','لا تكسرها. أرجوك. فقط… أيقظها.'];
const PUP=areaNpc('m_pup','نويب','m_fangs',250,200,MO('ghhyena',.5),{dir:'down',shown:()=>isMon()&&F14('raid')&&!P.flags.c14boss&&!(F14('four')),linesFn:()=>!F14('pup')?PUP_1:['ابدأ براية الشوك، هي الأقرب. والملكة تهجم دائمًا على الراية التي بلا حارس.','افتح صفحة «الحرب» لتضع الحرّاس. حرس القرى الثلاث أقوياء، وقطيعك أيضًا.'],mark:()=>!F14('pup')?'!':null,
  onSaid(l){if(l!==PUP_1||F14('pup'))return;P.flags.m14_pup=1;SFX.play('quest');openCard('حرب القطعان','أربع رايات','خذ كل راية في معركة، ثم ضع لها حارسًا من صفحة «الحرب».<br>الملكة تهاجم أضعف راية كل ست ساعات. حين تجتمع الأربع بحرّاسها تنكسر شوكتها.',()=>notify('مهمة: الرايات الأربع<small>حول سهول الأنياب</small>',4));}});
const PUP_G=areaNpc('m_pupg','نويب','m_fangs',1800,690,MO('ghhyena',.5),{dir:'up',shown:()=>isMon()&&F14('four')&&!P.flags.c14boss,linesFn:()=>!F14('secret')?PUP_2:F14('gate')?['هي في آخر القاعة. قل لها إن أذني ما زالت مطوية. ستفهم.']:['البوابة تنكسر بالصوت، لا بالدفع. دقّوا معًا، كلكم.'],mark:()=>!F14('secret')?'!':null,
  onSaid(l){if(l===PUP_2&&!F14('secret')){P.flags.m14_secret=1;monSpark(6);SFX.play('quest');notify('سرّ نويب<small>الملكة أمه. ربما تسمع من يعرف ذلك</small>',4);}}});
const DK_1=['الأرض تهتز. من أمام البوابة ينهض جبل له أنياب من ذهب.','«أنا دكّاك! لا أحد يدقّ على باب الملكة قبل أن يدقّني!»'];
const DAKKAK=areaNpc('m_dakkak','دكّاك قائد الخنازير','m_fangs',1850,600,MO('ghdakkak',1.25),{dir:'left',shown:()=>isMon()&&F14('four')&&!F14('king'),lines:DK_1,mark:()=>'!',
  onSaid(){if(F14('king')||!F14('four'))return;setTimeout(()=>{if(state!=='play')return;MON_RUN={kind:'cage',flag:'m14_king',after:()=>{monSpark(14);SFX.play('fanfare');notify('تنحّى دكّاك<small>«دقّوا إذًا. دقّوا جيدًا.» المس البوابة. +١٤ شرر</small>',4.4);saveGame();}};startEncounter({types:['ghdakkak'],arena:'mon'});},250);}});
const WAR_V=[PUP,PUP_G,DAKKAK,
  areaNpc('m_pupv','نويب','m_village',470,640,MO('ghhyena',.5),{dir:'left',shown:()=>isMon()&&F14('end'),linesFn:()=>F14('gave')?['أمي غنّت أمس. نسيت نصف الكلمات، فاخترعناها.','شوكة يعلّمني كيف ألعب. وأنا أعلّمه كيف يعضّ. بلطف!']:['أمي ذهبت إلى آخر السهول تفكر. قالت ستعود. وهي لا تكذب.','هل أبقى هنا حتى ذلك اليوم؟ الجحور دافئة.']}),
  areaNpc('m_queenv','ناهضة','m_village',1130,500,MO('ghqueen',.46),{dir:'left',shown:()=>isMon()&&F14('end')&&F14('gave'),lines:['ناهضة. هذا اسمي. لم ينادني به أحد منذ صار الكل يقول «مولاتي».','قطعاني تحرس الآن دروب القرى. اكتشفوا أنهم جيدون في ذلك. ويحصلون على الفطر أيضًا.','أنت ما زلت ترتجف قبل كل قتال. رأيتك. ثم تذهب. الآن أعرف ما هي الشجاعة.']})];
LAZY_M.push(...ENVOYS,...WAR_V);
Object.assign(TOPICS,{m_pup:[['هل أنت وحدك هنا؟',['كان معي أخي الكبير. قال «ابقَ هنا»، ثم ذهب يحمل راية. ما زلت أبقى هنا.'],()=>F14('pup')],['ماذا حدث لأذنك؟',['وُلدت هكذا. أمي تقول إنها مطوية لأحفظ فيها الأسرار.'],()=>F14('pup')]]});

const HASA_14=['اجلس. …سمعتَه؟ دُمّ. دُمّ. من جنوب سهل العظام. ثلاث ليالٍ وهو يقترب.','ملكة الأنياب جمعت القطعان كلها. تقول: من لا ينحني تُؤكل قريته.','يداك. …مخالبك ترتجف يا بني. لم أرها ترتجف أمام جامع الأسماء، ولا أمام ظلّك.','الذين يسقطون في الشقّ يفقدون أشياء لا يعرفون أسماءها. أظنك فقدت شجاعتك. وأظنني أعرف من يلبسها.','لن تقف وحدك. أرسلتُ إلى القرى الثلاث، ورسلها عند النار. اسمع ما يطلبونه.'];
const HASA_OATH=['ثلاث قرى حول نار واحدة. لم أرَ هذا منذ كنت حصاة صغيرة.','دُمّ… دُمّ… إنهم هنا. الليلة.','ترتجف؟ وأنا أيضًا. قف بجانبي، ونرتجف معًا وأسناننا ظاهرة!'];
const HASA_END14=['عدتَ. ومخالبك… ما زالت ترتجف؟','ها! إذًا هي شجاعة حقيقية. النوع الآخر لا يرتجف، لأنه لا يرى.','الليلة يتناول الأنياب عشاءهم في قريتنا. جلسوا على الأرض ولم يكسروا شيئًا. تقريبًا.','لكن… أحد الحرّاس لم ينم منذ سبع ليالٍ. ولا جاره. يقولون: كلما أغمضوا أعينهم رأوا عينًا تنظر إليهم.','وأنت يا بني، متى آخر مرة حلمتَ؟ لا في الماء. في النوم.'];
function startFangNight(){if(state!=='play')return;P.hp=null;P.mp=null;healPets();MON_RUN={kind:'raid',i:0,w:[['ghhyena','ghhyena'],['ghlynx','ghmarrow','ghhyena'],['ghtusk','ghhyena']],end(){P.flags.m14_raid=1;P.flags.m14_drum=1;monSpark(20);SFX.play('fanfare');
    openCard('ليلة الطبول','انكسرت الموجة عند السور','تركوا خلفهم طبلًا بحجم بيت، وآثارًا كثيرة تتجه جنوبًا.<br>قال جلجل: «طبل جيد. صار لنا.»<br>+٢٠ شرر.',()=>{notify('مهمة: سهول الأنياب<small>من جنوب سهل العظام</small>',4);notify('صفحة جديدة: الحرب، ومبنى جديد: طبل الحرب<small>في جنوب شرق القرية</small>',4.4);});}};
  SFX.play('bossIntro');openCard('ليلة الطبول','القطعان على السور','ثلاث موجات متتالية، ولا فرار.<br>بين كل موجة وأخرى ترد عليك النار نصف صحتك.'+(townLv('wall')?`<br>السور يُضعف المهاجمين ${AR(townLv('wall')*10)}٪.`:''),()=>raidWave());}
{const L0=ELDER.linesFn,M0=ELDER.mark,S0=ELDER.onSaid,E=()=>!!P.flags.m13_end,all=()=>F14('frog')&&F14('shade')&&F14('souq');
  ELDER.linesFn=()=>!E()?L0():!F14('told')?HASA_14:P.flags.c14boss?(F14('end')?['سبع ليالٍ بلا نوم. نغنّي لهم تهويدتك، فيهدؤون ولا ينامون.','هناك برج في الشمال، يقولون إن ضوءه لا ينطفئ. حين تستعد، نتكلم عنه.']:HASA_END14):F14('raid')?['سهول الأنياب جنوب سهل العظام. خذ الرايات الأربع، وضع عند كل واحدة من يحرسها.','والطبل الذي تركوه نصلحه نحن إن أحضرت العظم والطحلب.']:all()?HASA_OATH:['رسل القرى الثلاث حول النار. كل واحد يريد شيئًا بسيطًا، وكل واحد خائف.','ما ينقصك تجلبه القوافل: القصب من النقيق، والزجاج من الظُّلّة، والأحلام من الجميع.'];
  ELDER.mark=()=>!E()?M0():isMon()&&(!F14('told')||P.flags.c14boss&&!F14('end')||all()&&!F14('raid'))?'!':null;
  ELDER.onSaid=l=>{
    if(l===HASA_14&&!F14('told')){P.flags.m14_told=1;SFX.play('quest');openCard('الفصل الرابع عشر','حرب القطعان','طبل يقترب من الجنوب، وقلب لا يجد شجاعته.<br>ليست الحرب أن تكون بلا خوف. الحرب أن يكون بجانبك أحد.',()=>{notify('مهمة: اجمع حلف القرى<small>ثلاثة رسل حول النار الكبرى</small>',4.4);if(FORM_ORDER.some(q=>FORMS[q].tier===4))notify('الهيئة الرابعة صارت ممكنة<small>المستوى ٢٤ و١٥٠ شرارة</small>',4);});}
    else if(l===HASA_OATH&&!F14('raid')){P.flags.m14_oath=1;setTimeout(startFangNight,250);}
    else if(l===HASA_END14&&!F14('end')){P.flags.m14_end=1;monSpark(32);SFX.play('fanfare');notify('+٣٢ شرر<small>يتبع: الفصل الخامس عشر، العين التي لا تنام</small>',4.6);}
    else S0(l);};}
REPLIES[HASA_14[2]]=[['hero','لا أفهم. أنا لا أخاف. …أليس كذلك؟']];
REPLIES[PUP_1[1]]=[['hero','وأنا أيضًا خائف. نجلس قليلًا؟']];
REPLIES[PUP_2[3]]=[['hero','أعدك. سأطرق الباب، لا الأم.']];
REPLIES[HASA_END14[0]]=[['hero','ترتجف. لكنها تمشي.']];
const MIR_FANG=['في الماء عائشة، ووجهها شاحب، وخلفها سراج مضاء في عزّ الليل.','ناصر: «استرددت شجاعتي. كانت في تاج.»','عائشة: «كنت أعرف أنك خائف. في كل مرة. كنت أرى يدك خلف ظهرك.»','ناصر: «ولم تقولي شيئًا؟»','عائشة: «كنت خائفة أنا أيضًا. فمشيتُ خلفك.» وتفرك عينيها: «ناصر… أنا لا أنام. كلما أغمضت عيني، أحد ينظر إليّ.»'];
const fangMirror=()=>P.flags.c14boss&&!F14('mir')?MIR_FANG:null;
function fangMirrorSaid(l){if(l!==MIR_FANG)return false;P.flags.m14_mir=1;monSpark(12);SFX.play('levelUp');notify('يدك خلف ظهرك<small>+١٢ شرر</small>',3.4);return true;}

/* =========================================================
   THE END OF THE CHAPTER
   ========================================================= */
function fangWon(){P.flags.c14boss=1;P.inv.courage=1;return F14('gave')?' تلتقط الجمرة وتمدّها إليك: «هي لك. وكانت دائمًا خائفة، مثلي.»':' يتدحرج التاج حتى يقف عند مخالبك، وتخرج منه الجمرة وحدها وتستقر في صدرك.';}
function fangEnd(){monSkin();P.hp=null;P.mp=null;healPets();updateHud(false);
  openCard('الفصل الرابع عشر','«ترتجف، ثم تذهب»',(F14('gave')?'نزعت ناهضة تاجها، وعادت القطعان إلى السهول بلا رايات حرب.':'تفرّقت القطعان، ومشت الملكة وحدها إلى آخر السهول، ونويب يراقب الطريق.')+'<br>وعادت إليك شجاعتك. ما زالت ترتجف. هكذا تعرف أنها لك.<br>يتبع: الفصل الخامس عشر، العين التي لا تنام',
    ()=>{notify('شجاعة ناصر<small>تحت نصف صحتك تشتد ضرباتك. ولا رجفة بعد اليوم</small>',4.8);notify('عد إلى الشيخ حصى<small>وإلى بركة المرآة</small>',4);});}
const fangQuest=()=>[[F14('told'),'كلّم الشيخ حصى'],[F14('frog'),'ثماني قصبات لجلجل رسول النقيق'],[F14('shade'),'ثماني قطع زجاج لأم ظليل'],[F14('souq'),'ثمانية أحلام لغفوة رسول السوق'],[F14('raid'),'اصمد في ليلة الطبول مع الشيخ حصى'],[F14('pup'),'كلّم المختبئ عند مدخل سهول الأنياب'],[F14('four'),`خذ الرايات الأربع وضع لها حرّاسًا${F14('pup')&&!F14('four')?` (${AR(FLAGS14.filter(f=>heldFlag(f.id)).length)} من ٤)`:''}`],[F14('king'),'واجه دكّاك أمام البوابة'],[F14('gate'),'اكسر البوابة بطبل الحرب'],[P.flags.c14boss,'واجه ملكة الأنياب في عرينها'],[F14('end'),'عد إلى الشيخ حصى']];
