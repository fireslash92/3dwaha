// الفصل السابع عشر: عرش بلا ملك — المدينة القديمة، والتماثيل التي تمشي خلف ظهرك، وأحجار الملك، ومجلس المدينة، والعرش
'use strict';

Object.assign(BIOMES,{
  ghcity:{base:['#6a6488','#625c80','#746e94'],speck:['#a8a0c8','#ffd27a','#4a4466'],path:'#b8b0cc',pathEdge:'rgba(40,30,70,.4)',grass:'rgba(150,200,180,.4)',tree:'dead',rock:'cityrock',bare:'shrub',step:'stone',music:'fort',townMusic:'night',water:['#3a4a8a','#1a2050'],
    bt:{s0:'#1a1638',s1:'#a88ac8',r0:'#2e2850',r1:'#5a5288',g0:'#8a82a8',g1:'#3e385c',grass:'rgba(180,210,200,.3)'}},
  ghpal:{base:['#241a34','#1e162c','#2e2240'],speck:['#ffcf5a','#d8304a','#b8a0e0'],floor:['#7a3048','#6a283e'],wall:['#171026','#3e3262','#ffcf5a'],step:'stone',music:'fort',dark:true,crystal:'brazier',
    bt:{s0:'#120c20',s1:'#8a3a5a',r0:'#201832',r1:'#4a3a6a',g0:'#7a3a52',g1:'#2a1830',grass:'rgba(255,207,90,.2)'}}});
const F17=k=>!!P.flags['m17_'+k],seats17=()=>[1,2,3].filter(k=>F17('k'+k)).length;

/* =========================================================
   THE WING COURT: statues that walk only behind your back
   ========================================================= */
const ST17=[[215,870],[625,870],[215,1150],[625,1150]],LAMP17=[[420,845],[285,1030],[555,1030]];
const CITY={sc:null,lit:{},st:[],b:[],t:0,beat:0,bt:0};
const DIRV={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const awake17=()=>scene.id==='m_city'&&!F17('k2')&&Object.keys(CITY.lit).length>0;
function cityReset(){CITY.sc=scene;CITY.lit=F17('k2')?{0:1,1:1,2:1}:{};CITY.st=ST17.map(([x,y])=>({x,y}));CITY.b=BLK17.map(([x,y])=>({x,y}));if(F17('k3'))PLT17.forEach(([x,y,k])=>{CITY.b[k]={x,y,on:1};});CITY.beat=time+4;CITY.bt=0;CITY.t=time;}
const seen17=s=>{const dx=s.x-hero.x,dy=s.y-hero.y,d=Math.hypot(dx,dy)||1,v=DIRV[hero.dir]||[0,1];return (dx*v[0]+dy*v[1])/d>.38;};
function statues17(dt){
  const easy=OPT.timing==='off';
  CITY.st.forEach((s,i)=>{s.go=false;if(F17('st'+i)||s.hit>time)return;const dx=hero.x-s.x,dy=hero.y-s.y,d=Math.hypot(dx,dy);if(d>330||seen17(s))return;
    s.go=true;const sp=(easy?34:64)*dt;s.x+=dx/d*sp;s.y+=dy/d*sp;s.a=Math.atan2(dy,dx);if(time>(s.snd||0)){s.snd=time+.62;SFX.play('tap');}
    for(const q of CITY.st)if(q!==s){const a=s.x-q.x,b=s.y-q.y,e=Math.hypot(a,b);if(e<46&&e>0){s.x+=a/e*(46-e);s.y+=b/e*(46-e);}}
    if(d<30&&state==='play'){s.hit=time+2.5;resetMeter();SFX.play('bossIntro');MON_RUN={kind:'cage',flag:'m17_st'+i,after:()=>{CITY.st.forEach((q,j)=>Object.assign(q,{x:ST17[j][0],y:ST17[j][1],hit:time+3}));notify('تفتّت التمثال<small>وتحت الرخام كان هناك من ينتظر أن يلمسه أحد</small>',3.2);saveGame();}};startEncounter({types:['ghstat'],arena:'mon'});}});
}
function lampTouch(i){
  if(!isMon()||CITY.lit[i])return;CITY.lit[i]=1;SFX.play('fire');const n=Object.keys(CITY.lit).length;
  if(n<3)showToast('note',n<2?'اشتعل الموقد. وتحرّك شيء خلفك<small>التماثيل لا تمشي وأنت تنظر إليها. استدر!</small>':'موقد واحد بقي<small>لا تعطها ظهرك طويلًا</small>',3);
  else{SFX.play('fanfare');showToast('note','ثلاثة مواقد. والتماثيل وقفت حيث هي<small>المقعد في وسط الساحة صار دافئًا</small>',3);}
}

/* =========================================================
   THE ROCK COURT: three stones, each looking for its own sign
   ========================================================= */
const BLK17=[[1510,480],[1600,542],[1690,604]],PLT17=[[1510,385,2],[1600,365,0],[1690,385,1]],CT17={x0:1430,x1:1770,y0:335,y1:620};
const SIGN17=['ناب','جناح','صخرة'],blkR=34;
function blocks17(){
  if(F17('k3'))return;
  CITY.b.forEach((b,i)=>{
    const dx=hero.x-b.x,dy=hero.y-b.y,ox=blkR-Math.abs(dx),oy=blkR*.86-Math.abs(dy);if(ox<=0||oy<=0)return;const ax=ox<oy,o=ax?ox:oy,sg=Math.sign(ax?dx:dy)||1;
    if(!b.on){const nx=clamp(b.x-(ax?sg*o*.75:0),CT17.x0,CT17.x1),ny=clamp(b.y-(ax?0:sg*o*.75),CT17.y0,CT17.y1);
      if(!CITY.b.some((q,j)=>j!==i&&Math.abs(q.x-nx)<54&&Math.abs(q.y-ny)<46)){if(time>(b.snd||0)&&(nx!==b.x||ny!==b.y)){b.snd=time+.3;SFX.play('tap');}b.x=nx;b.y=ny;}
      const p=PLT17.find(q=>q[2]===i);if(Math.hypot(b.x-p[0],b.y-p[1])<15){b.x=p[0];b.y=p[1];b.on=1;SFX.play('quest');buzz(25);shake(4,.3);const n=CITY.b.filter(q=>q.on).length;showToast('note',n>2?'الأحجار الثلاثة في أماكنها<small>مقعد الملك الثالث ينتظرك فوقها</small>':`استقرّ حجر ال${SIGN17[i]}<small>${AR(n)} من ٣</small>`,2.6);}}
    if(ax)hero.x=b.x+sg*blkR;else hero.y=b.y+sg*blkR*.86;
  });
}

/* =========================================================
   EVERY FRAME
   ========================================================= */
function cityName(){const v=F17('city')?'مدينة المنسيّين':'قرية المنسيّين',s=SCENES.m_village;if(s&&s.name!==v){s.name=v;AREAS.m_village.area.name=v;AREAS.m_village.area.innName=v;}}
function cityTick(){
  cityName();if(!isMon())return;
  if(scene.id==='m_village'&&state==='play'&&townLv('hall')>0&&!F17('city')){P.flags.m17_city=1;monSpark(20);SFX.play('fanfare');saveGame();
    openCard('ليلة لا تُنسى','صارت القرية مدينة','دائرة من المقاعد، كلها بارتفاع واحد. جلس الشيخ حصى بجانب بعوضة، وبكى هدّاب لأن له كرسيًّا.<br>وأُضيئت المصابيح على الدرب، واحدًا بعد واحد، حتى السور.<br><b>من صفحة «القرية» يختار المجلس قرارًا كل يوم.</b>',()=>{notify('مدينة المنسيّين<small>+٢٠ شرر</small>',4);if(seats17()>2)notify('مهمة: بوابة القصر<small>في شمال المدينة القديمة</small>',4);});return;}
  if(scene.id!=='m_city'){CITY.sc=null;return;}
  if(CITY.sc!==scene)cityReset();const dt=Math.min(.1,Math.max(0,time-CITY.t));CITY.t=time;if(state!=='play')return;
  if(!P.flags.c17boss&&time>CITY.beat){CITY.beat=time+5;CITY.bt=time;shake(1.6,.25);if(Math.hypot(hero.x-1000,hero.y-260)<700)SFX.play('heartbeat');
    if(OPT.timing!=='off'&&!F17('k3'))CITY.b.forEach((b,i)=>{if(!b.on&&b.y<BLK17[i][1]&&!CITY.b.some((q,j)=>j!==i&&Math.abs(q.x-b.x)<54&&q.y>b.y&&q.y-b.y<58)&&!(Math.abs(hero.x-b.x)<blkR+4&&hero.y>b.y&&hero.y-b.y<blkR+14))b.y=Math.min(BLK17[i][1],b.y+7);});}
  blocks17();if(awake17()&&Object.keys(CITY.lit).length<3)statues17(dt);
}

/* =========================================================
   THREE SEATS, THREE KINGS
   ========================================================= */
const KINGS=[null,
  {name:'ملك الناب',t:'«كنت أخاف أن يروني أبكي. فأعطيتُ العرش قلبي، وقلت: خذه، واترك لي القوة.<br>في الصباح التالي مات أخي، ولم أشعر بشيء. ذلك كان أسوأ من البكاء.»'},
  {name:'ملكة الجناح',t:'«أحبّني الجميع، ولم أعرف من منهم صادق. تعبتُ من السؤال، فأعطيتُ قلبي.<br>ومنذ ذلك اليوم وأنا واقفة في الساحة. أنتظر أن ينظر إليّ أحد طويلًا بما يكفي.»'},
  {name:'ملك الصخر',t:'«كل حجر في هذه المدينة رفعته بظهري. فلما اكتملت، لم يبقَ أحد أدعوه إليها.<br>خذ بالك يا صغير. ابدأ بالناس، ثم ابنِ لهم بيوتًا. لا تعكسها كما فعلت.»'}];
function seatDone(k){
  if(F17('k'+k)&&k!==1)return;P.flags['m17_k'+k]=1;P.inv.marble=(P.inv.marble||0)+6;monSpark(18);SFX.play('fanfare');saveGame();const n=seats17();
  openCard('مقعد قديم',KINGS[k].name,`${KINGS[k].t}<br>+١٨ شرر و٦ من الرخام.`,()=>{
    if(!townLv('hall'))notify(k===1||n===1?'مبنى جديد: مجلس المدينة<small>في شمال شرق القرية. ومعك رخام</small>':'مهمة: ابنِ مجلس المدينة<small>في القرية</small>',4.4);
    notify(n<3?`بقي ${n>1?'مقعد واحد':'مقعدان'}<small>الناب شمال غرب، والجناح جنوب غرب، والصخر شمال شرق</small>`:F17('city')?'مهمة: بوابة القصر<small>في شمال المدينة القديمة</small>':'مهمة: ارجع إلى قريتك<small>بوابة القصر لا تنفتح إلا لمن خلفه مدينة</small>',4.4);});
}
function seatTouch(k){
  if(!isMon())return;if(F17('k'+k)){showToast('note',`مقعد ${KINGS[k].name}<small>الغبار عليه أقل الآن</small>`,1.8);return;}
  if(!F17('camp')){showToast('note','مقعد حجري بارد<small>كلّم الأسد عند مدخل المدينة أولًا</small>',2.4);SFX.play('blocked');return;}
  if(k===1){openCard('ساحة الناب','«من يقترب من مقعدي؟»','دخان يتجمّع فوق المقعد، ثم يصير له عُرف وتاج وعينان من ذهب.<br>«أنا أول من جلس. لن تجلس قبل أن تقف أمامي!»',()=>{MON_RUN={kind:'cage',flag:'m17_k1',after:()=>seatDone(1)};startEncounter({types:['ghkingf'],arena:'mon'});});return;}
  if(k===2&&Object.keys(CITY.lit).length<3){SFX.play('blocked');showToast('note','المقعد بارد كالثلج<small>أشعل المواقد الثلاثة حوله. ولا تُدِر ظهرك للتماثيل</small>',3);return;}
  if(k===3&&CITY.b.filter(b=>b.on).length<3){SFX.play('blocked');showToast('note','المقعد مائل، والأرض تحته فارغة<small>ادفع كل حجر إلى علامته: ناب، وجناح، وصخرة</small>',3);return;}
  seatDone(k);
}
// walking up the avenue, the camera steps back and looks up at the palace
const cityCam=()=>clamp((740-hero.y)/300,0,1)*clamp((400-Math.abs(hero.x-1000))/180,0,1);
function palGate(){
  if(!isMon())return;
  if(seats17()<3){SFX.play('blocked');showToast('note',`بوابة القصر<small>${F17('camp')?`ثلاثة أقفال على شكل مقاعد. فتحتَ ${AR(seats17())}`:'كلّم الأسد عند مدخل المدينة'}</small>`,3);return;}
  if(!F17('city')){SFX.play('blocked');openCard('بوابة القصر','«من خلفك؟»','صوت من الحجر: «فتحتَ الأقفال. لكن العرش لا يستقبل من جاء وحده… هكذا يأكل الملوك: واحدًا واحدًا.<br><b>من خلفك؟ أين مدينتك؟</b>»',()=>notify('ابنِ مجلس المدينة في قريتك<small>شمال شرق القرية: رخام وحصى وطحلب</small>',4.2));return;}
  SFX.play('doorOpen');resetMeter();enterArea('m_pal1',null,'down');
}

/* =========================================================
   THE PLACES
   ========================================================= */
const kseat=(k,x,y)=>({mon:true,kind:'kseat',x,y,v:k,col:24,r:72,onAct:()=>seatTouch(k)}),oldh=(x,y,v=0)=>({mon:true,kind:'oldhouse',x,y,v,col:50}),clamp17=(x,y)=>({mon:true,kind:'citylamp',x,y,col:8}),arch17=(x,y,o)=>Object.assign({mon:true,kind:'cityarch',x,y,col:0},o),solid17=(x,y,r)=>({mon:true,kind:'solid17',x,y,col:r});
defineArea({id:'m_city',name:'مدينة الوحوش القديمة',kind:'field',biome:'ghcity',W:2000,H:1500,seed:811,twilight:.42,
  plaza:{x:1000,y:700,rx:210,ry:130},
  paths:[{pts:[[1000,1500],[1000,830]],w:92},{pts:[[1000,580],[1000,300]],w:92},{pts:[[1000,700],[640,620],[420,440]],w:60},{pts:[[1000,700],[1360,620],[1560,560]],w:60},{pts:[[1000,1040],[760,1050],[560,1040]],w:60},{pts:[[1000,1180],[1340,1200],[1600,1140]],w:50}],
  ponds:[{x:1000,y:700,rx:74,ry:44,solid:true}],
  features:[{mon:true,kind:'palace17',x:1000,y:215,col:0,r:128,onAct:()=>palGate()},solid17(860,190,92),solid17(1140,190,92),solid17(1000,150,92),
    kseat(1,400,395),kseat(2,420,1000),kseat(3,1600,262),
    ...LAMP17.map(([x,y],i)=>({mon:true,kind:'kbraz',x,y,v:i,col:16,r:54,on:()=>isMon()&&!CITY.lit[i],onAct:()=>lampTouch(i)})),
    ...ST17.map((s,i)=>({mon:true,kind:'statue17',x:s[0],y:s[1],v:i,col:0})),...PLT17.map(([x,y,k])=>({mon:true,kind:'plate17',x,y,v:k,col:0})),...BLK17.map(([x,y],i)=>({mon:true,kind:'block17',x,y,v:i,col:0})),
    arch17(1000,1330),arch17(1000,930),oldh(780,1290,0),oldh(1230,1010,1),oldh(760,880,2),oldh(1260,420,0),oldh(730,400,1),oldh(1560,980,2),oldh(1760,1270,0),oldh(190,620,1),oldh(1800,700,1),oldh(180,1360,2),oldh(560,1330,1),
    clamp17(930,1180),clamp17(1070,1180),clamp17(930,500),clamp17(1070,500),clamp17(760,560),clamp17(1240,560),clamp17(700,1110),clamp17(1400,1110),
    ember('o1',620,250,12),ember('o2',1400,250,12),ember('o3',160,980,12),ember('o4',1860,1080,12),ember('o5',1300,1380,12),ember('o6',1180,760,10),ember('o7',300,220,12),ember('o8',1850,300,12),
    heap('oa',560,560,'marble',5),heap('ob',1440,760,'marble',5),heap('oc',860,1420,'marble',4),heap('od',1700,1380,'marble',5),heap('oe',1300,300,'bstone',16),heap('of',300,1300,'moss',16),
    {kind:'chest',id:'m_city',x:1840,y:480,loot:[['marble',12],['jahla',2]],col:12}],
  exits:[{edge:'s',x:1000,y:1500,r:56,to:'m_bones',at:{x:820,y:70},dir:'down'}],
  keep:[[1000,200,230],[400,400,170],[420,1000,290],[1600,430,250],[1130,1270,130],[1840,480,60],[1000,930,80],[1000,1330,80]],density:30,rockShare:.35,bareShare:.4,inn:{x:1000,y:1420},innName:'مدينة الوحوش القديمة',mist:()=>.18,
  enc:{groups:[['ghstat'],['ghpage'],['ghlamp','ghlamp'],['ghgutter'],['ghrope'],['ghcoin'],['ghpage','ghlamp'],['ghgutter','ghgutter'],['ghcoin','ghrope']]}});
AREAS.m_city.lights.push([1000,230,190,0]);
['m_pal1','m_pal2'].forEach((id,i)=>defineArea({id,name:['قصر الأربعين ملكًا','قصر الأربعين ملكًا، قاعة العرش'][i],kind:'dungeon',biome:'ghpal',W:1360,H:960,seed:[821,839][i],rooms:7,
  enc:{groups:[['ghpage','ghpage'],['ghstat'],['ghlamp','ghpage'],['ghrope','ghrope'],['ghcoin'],['ghgutter','ghlamp'],['ghstat','ghlamp']]},features:[],
  place(sc){const F=sc.area.features;
    F.push({kind:'stairsUp',x:sc.start.x,y:sc.start.y-20,to:i?'m_pal1':'m_city',at:i?null:{x:1000,y:380},dir:'down'});
    if(!i)F.push({mon:true,kind:'paldoor',x:sc.end.x,y:sc.end.y-24,col:30,r:84,onAct:()=>palDoor()});
    else F.push({mon:true,kind:'throne17',x:sc.end.x,y:sc.end.y-10,col:34,r:84,onAct:()=>{if(P.flags.c17boss){showToast('note','قاعة واسعة وهادئة<small>لم يعد فيها ما يدقّ. تسمع قلبك أنت</small>',3);return;}startEncounter({types:['ghthrone'],boss:true});}});
    sc.mid.slice(0,4).forEach((m,k)=>{F.push(k===1?heap('q'+i+k,m.x+26,m.y,'marble',6):ember('q'+i+k,m.x+26,m.y,14));F.push(clamp17(m.x-50,m.y-20));});
    if(sc.mid[4])F.push({kind:'chest',id,x:sc.mid[4].x-26,y:sc.mid[4].y,loot:i?[['jahla',3],['marble',10]]:[['starmilk',3],['marble',8]],col:12});
    sc.spawn={x:sc.start.x,y:sc.start.y+36};}}));
AREAS.m_pal2.lights.push([AREAS.m_pal2.end.x,AREAS.m_pal2.end.y-40,140,.8]);
AREAS.m_pal2.area.features[0].at={x:AREAS.m_pal1.end.x,y:AREAS.m_pal1.end.y+40};
function palDoor(){if(!isMon())return;if(!F17('guard')){openDialog(PALGUARD);return;}SFX.play('doorOpen');resetMeter();enterArea('m_pal2',null,'down');}

/* =========================================================
   WHO IS STILL HERE
   ========================================================= */
const SIM_1=['لا ترتعب. أنا التمثال الوحيد هنا الذي يقول مرحبًا. اسمي أبو مقعد.','كنتُ حاجب القصر. أربعين مرة قلت: «يحيا الملك». وأربعين مرة حملتُ الملك إلى الساحة، وقد صار حجرًا.','العرش يأخذ القلب، ويعطي بدله هدوءًا كبيرًا. يبدو لهم هذا عدلًا، في البداية.','منذ أيام جاءه قلب من غير ملك. سقط من السماء مباشرة في حضنه. يدقّ، ويدقّ. اسمع!','ثلاثة مقاعد تفتح القصر: الناب، والجناح، والصخر. واحذر ساحة الجناح. تماثيلها خجولة، تمشي فقط حين لا تنظر إليها.'];
const SIM=areaNpc('m_simsim','أبو مقعد','m_city',1130,1270,MO('ghstat',.8),{dir:'left',shown:()=>isMon()&&!F17('end'),linesFn:()=>!F17('camp')?SIM_1:P.flags.c17boss?['سكت القصر. تسمع؟ لا شيء. يا الله، ما أجمل اللاشيء!','أربعون سنة وأنا أقول «يحيا الملك». أريد أن أقول شيئًا آخر. «يحيا»… «يحيا الجميع»؟']:seats17()<3?['الناب في الشمال الغربي، والجناح في الجنوب الغربي، والصخر في الشمال الشرقي.','حجر الملك الثالث ثقيل. ادفعه من الخلف، لا من الأمام. جرّبتُ.']:F17('city')?['مدينة؟ عندك مدينة؟ بمجلس؟ ولا أحد يركع فيه؟ …أريد أن أراها.','ادخل. وحين يعرض عليك التاج، تذكّر أن رأسك لك.']:['البوابة لا تحب الوحيدين. ابنِ لأهلك مجلسًا، ثم ارجع.'],mark:()=>!F17('camp')?'!':null,
  onSaid(l){if(l!==SIM_1||F17('camp'))return;P.flags.m17_camp=1;SFX.play('quest');notify('مهمة: ثلاثة مقاعد<small>الناب، والجناح، والصخر</small>',4.4);}});
const DQ=areaNpc('m_daqqa','دقّة','m_city',1090,1345,MO('ghlamp',.5),{dir:'up',shown:()=>isMon()&&!F17('end'),linesFn:()=>P.flags.c17boss?['تسع مئة وتسع وتسعون… توقفت! …لا، انتظر. هي فيك الآن! ألف!']:['شششش. أنا أعدّ. سبع مئة واثنتان. سبع مئة وثلاث.','القلب الذي في القصر يسرع كلما اقتربتَ أنت. هل تعرفان بعضكما؟']});
const PG_1=['الأسد الكبير يسدّ الباب بظهره، لا بوجهه. كأنه يمنع شيئًا من الخروج.','«أربعون مرّوا. قلت لكل واحد: لا تدخل. فقالوا: ابتعد، أنا الملك. وأنت؟ ماذا تقول؟»'];
const PALGUARD=areaNpc('m_palguard','حارس القاعة','m_pal1',AREAS.m_pal1.end.x,AREAS.m_pal1.end.y+34,MO('ghlionk',1),{dir:'down',shown:()=>isMon()&&!F17('guard'),lines:PG_1,mark:()=>'!',
  onSaid(){if(F17('guard'))return;setTimeout(()=>{if(state!=='play')return;MON_RUN={kind:'cage',flag:'m17_guard',after:()=>{monSpark(18);SFX.play('fanfare');notify('تنحّى الحارس<small>«ادخل إذًا. واخرج. اسمعني جيدًا: اخرج.» +١٨ شرر</small>',4.4);saveGame();}};startEncounter({types:['ghlionk'],arena:'mon'});},250);}});
REPLIES[PG_1[1]]=[['hero','أقول إن قلبي في الداخل، وأهلي ينتظرونني في الخارج.']];
REPLIES[SIM_1[3]]=[['hero','…هذا ليس قلبًا بلا صاحب.']];
const CITY_V=[SIM,DQ,PALGUARD,
  areaNpc('m_simsimv','أبو مقعد','m_village',985,250,MO('ghstat',.72),{dir:'right',shown:()=>isMon()&&F17('end'),lines:['عيّنوني حاجبًا للمجلس. سألتهم: من أمنع؟ قالوا: لا أحد. عملي أن أفتح الباب!','بعوضة قاطعتني أمس وأنا أتكلم. لم يُعدمها أحد. ما أعجب هذا المكان!']}),
  areaNpc('m_daqqav','دقّة','m_village',560,640,MO('ghlamp',.5),{dir:'down',shown:()=>isMon()&&F17('end'),lines:['الآن أعدّ المصابيح. ثمانية! ثم أعدّها من جديد، لعلها زادت.','قلبك يسرع حين تقف عند البركة. لن أقول لأحد. …قلت للجميع.']}),
  areaNpc('m_citbread','خبّازة الفطر','m_village',240,505,MO('ghfrog',.66),{dir:'up',shown:()=>isMon()&&F17('city'),lines:['فتحت فرنًا! أول فرن في الغبش. الخبز يطلع أزرق. لا أعرف لماذا. لذيذ.','كان اسمها قرية، فكنت أبيع ثلاثة أرغفة. صار اسمها مدينة، فصرت أبيع أربعة!']}),
  areaNpc('m_citmason','معمار الحصى','m_village',985,560,MO('ghcrab',.7),{dir:'left',shown:()=>isMon()&&F17('city'),lines:['هذه البيوت بنيتها بكلّابتي! الباب ضيق؟ نعم، على مقاسي.','اترك شقًّا صغيرًا في كل جدار. منه يدخل الضوء، ومنه نعرف من يسكن.']})];
LAZY_M.push(...CITY_V);
Object.assign(TOPICS,{m_simsim:[['هل جلستَ عليه أنت؟',['مرة. في الليل. لثانية واحدة. نسيت اسم ابنتي.','قمت كالمحترق. وذهبت أوقظها لأسمع اسمها. «سدرة». لم أجلس على كرسي بعدها عشر سنين.'],()=>F17('camp')],['ومن صنع العرش؟',['يقولون إن ملكًا عظيمًا نحته من جبل. لكن في أسفله، تحت الذهب، رأيت مرة خشب نخل.','ومسمارًا معوجًّا. الملوك لا يدقّون مساميرهم بأنفسهم.'],()=>seats17()>0]]});
// the city that grew around the fire
const cd17=(v,x,y,col=0)=>({mon:true,kind:'citydeco',v,x,y,col:0,on:()=>F17('city')});
AREAS.m_village.area.features.push(cd17(0,180,440),cd17(0,320,512),cd17(0,890,440),cd17(0,1010,512),cd17(0,664,690),cd17(0,576,850),cd17(0,664,850),cd17(0,500,150),cd17(1,255,845),cd17(2,985,845),cd17(3,70,560),cd17(1,1170,600),cd17(2,760,110),cd17(4,1206,476),cd17(4,34,476),
  {mon:true,kind:'oldchair',x:700,y:556,col:0,r:56,on:()=>isMon()&&F17('seat')&&F17('end'),onAct:()=>chairSit()});
const CHAIR=['تجلس قليلًا. لا يأخذ منك شيئًا. يعطيك مكانًا فقط.','نقنوق نائم عليه. تتركه.','«هل أنت مرتاح؟ هل أرفع المسند؟ قل لي إن تعبت مني.» تقول له إنه كرسي ممتاز.','على ظهره حُفر بخط صغير: «لمن يتعب».'];
let chairN=0;
function chairSit(){const k=chairN++%CHAIR.length;SFX.play(k===1?'tap':'heal');if(k!==1){P.hp=null;P.mp=null;healPets();updateHud(false);}showToast('note',`كرسي النخل<small>${CHAIR[k]}</small>`,3);}

const HASA_17=['كوبك ما زال يسرّب. أحبه. اجلس، هذا كلام لا يقال وقوفًا.','حين وضعتَ يدك على صدرك ولم تسمع شيئًا… خفتُ أن أقول لك أين هو. الآن يداك معك، فأقول.','تحت الجبل، شمال سهل العظام، مدينة بناها الوحوش يوم كانوا كثيرين. فيها قصر، وفي القصر عرش يأكل القلوب.','كل من جلس عليه صار قويًّا، وباردًا، ثم حجرًا. وقلبك سقط في حضنه وحده يوم سقطتَ أنت.','وخذ هذه نصيحة من حصاة عجوز: سيعرض عليك أن تملك. لا تجبه بـ«لا». أجبه بمن ينتظرك.'];
const HASA_END17=['اقترب. …نعم. أسمعه من هنا. دقّة، ودقّة. يا لها من ضجة جميلة!','ولم تجلس. أربعون ملكًا جلسوا، وضبّ صغير من عين الوادي قال: شكرًا، أهلي ينتظرون.','اسم، وصوت، وظل، وطفولة، وشجاعة، ونوم، ويدان، وقلب. لم يبقَ يا بني إلا الطريق… والوجه.','البركة تغيّرت الليلة. كانت مرآة. الآن… فيها مقبض.','كأن أحدًا يحاول أن يفتحها من الجهة الأخرى. لكن ليس الآن. الليلة للمدينة، وأنت مدعوّ.'];
{const L0=ELDER.linesFn,M0=ELDER.mark,S0=ELDER.onSaid,E=()=>F16('end');
  ELDER.linesFn=()=>!E()?L0():!F17('told')?HASA_17:P.flags.c17boss?(F17('end')?['المجلس يسأل عنك كل صباح. لا لتحكم. لتأكل معنا.','مقبض البركة يلمع ليلًا. حين تستعد، نتكلم عنه.']:HASA_END17):['المدينة القديمة شمال سهل العظام. الدرب يبدأ بين الأضلاع الكبيرة.'];
  ELDER.mark=()=>!E()?M0():isMon()&&(!F17('told')||P.flags.c17boss&&!F17('end'))?'!':null;
  ELDER.onSaid=l=>{
    if(l===HASA_17&&!F17('told')){P.flags.m17_told=1;SFX.play('quest');openCard('الفصل السابع عشر','عرش بلا ملك','مدينة كاملة تمشي فيها الريح وحدها.<br>وفي قلبها كرسي ينتظر من يقول: أنا.',()=>{notify('مهمة: المدينة القديمة<small>شمال سهل العظام</small>',4.4);notify('الهيئة الخامسة صارت ممكنة<small>المستوى ٣٣ و٢٤٠ شرارة، من صفحة «الهيئة»</small>',4.6);});}
    else if(l===HASA_END17&&!F17('end')){P.flags.m17_end=1;monSpark(40);SFX.play('fanfare');notify('+٤٠ شرر<small>يتبع: الفصل الثامن عشر، باب المرآة</small>',4.6);}
    else S0(l);};}
REPLIES[HASA_17[4]]=[['hero','وإن عرض عليّ ألا أتألم؟']];
REPLIES[HASA_END17[1]]=[['hero','كان الكرسي مريحًا. لكن لم يكن بجانبه كرسي آخر.']];
const MIR_HEART=['تضع يدك على الماء. قبل أن تتكلم، ترفع عائشة إصبعها إلى شفتيها: «ششش».','عائشة: «أسمعه! ناصر، أسمعه من هنا! كان الماء ساكتًا طوال الوقت، والآن… دُم، دُم!»','عائشة: «قلت لأمي إنك بخير. كل يوم أقول لها. اليوم أول يوم لا أكذب فيه.»','تضحك، ثم تمسح وجهها بسرعة. ثم تسكت، وتنظر إلى شيء على حافة الماء من جهتها.','عائشة: «ناصر… هل كان لهذه البركة مقبض؟»'];
const cityMirror=()=>P.flags.c17boss&&!F17('mir')?MIR_HEART:null;
function cityMirrorSaid(l){if(l!==MIR_HEART)return false;P.flags.m17_mir=1;monSpark(16);SFX.play('levelUp');notify('دُم، دُم<small>+١٦ شرر</small>',3.4);return true;}

/* =========================================================
   THE END OF THE CHAPTER
   ========================================================= */
function throneWon(){P.flags.c17boss=1;P.inv.myheart=1;return F17('seat')?' وتنفتح أضلاع الذهب واحدة بعد واحدة. في آخرها، دافئًا كرغيف، يدقّ شيء يعرفك.':' يتصدّع الذهب من أعلاه إلى أسفله. ومن بين الأضلاع المكسورة يقفز إليك قلبك، كأنه كان يركض نحوك منذ البداية.';}
function throneEnd(){monSkin();P.hp=null;P.mp=null;healPets();updateHud(false);
  openCard('الفصل السابع عشر','«اجلس، لترتاح فقط»',(F17('seat')?'حملتَ الكرسي الصغير على ظهرك وخرجتَ به من القصر. قال في الطريق: «لم يحملني أحد من قبل. كنت أنا أحملهم.»':'بقي العرش في قاعته، ذهبًا مكسورًا لا يدقّ. وفي الساحة، سقط الحجر عن وجوه أربعين ملكًا، فناموا أخيرًا.')+'<br>وعاد إليك قلبك. أوجعك قليلًا في البداية. ثم كثيرًا. ثم ضحكتَ.<br>يتبع: الفصل الثامن عشر، باب المرآة',
    ()=>{notify('قلب ناصر<small>ما دام معك رفيق واقف، يعيد إليك النبض بعض صحتك كل جولة</small>',4.8);notify('عد إلى الشيخ حصى<small>وإلى بركة المرآة</small>',4);});}
const cityQuest=()=>[[F17('told'),'كلّم الشيخ حصى'],[F17('camp'),'كلّم الأسد عند مدخل المدينة القديمة (شمال سهل العظام)'],[F17('k1'),'مقعد الناب: قف أمام الملك الأول'],[F17('k2'),'مقعد الجناح: أشعل المواقد، ولا تُدِر ظهرك'],[F17('k3'),'مقعد الصخر: كل حجر إلى علامته'],[F17('city'),'ابنِ مجلس المدينة في قريتك'],[F17('guard'),'ادخل القصر وواجه حارس القاعة'],[P.flags.c17boss,'واجه العرش'],[F17('end'),'عد إلى الشيخ حصى']];
