// دفتر النشاطات: صفحة في القائمة تجمع الألعاب والنشاطات في القرية والمدن، أين ومتى، هل هي متاحة الآن، وكم أنجزت منها
'use strict';

TABS.splice(TABS.length-1,0,{id:'journal',name:'الدفتر',ic:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/><path d="M9 8h6"/>'});
const MENU_TABS_EXTRA={};
/* each activity: where, when, whether it is open right now, and how far you have come */
function journalItems(){
  const hr=hourNow(),fri=dayNow()%7===5,wins=o=>Object.values(o||{}).filter(r=>r&&(r.won||r===1||r.wins)).length;
  const L=[];
  const add=(o)=>L.push(o);
  const fishN=Object.values(P.fishLog||{}).reduce((s,f)=>s+f.n,0),fishK=FISH_ORDER.filter(id=>P.fishLog&&P.fishLog[id]).length;
  add({id:'fish',name:'صيد السمك',where:P.flags.gates?'الفلج في عين الوادي، والقناة في وادي الفلج':'الفلج في عين الوادي',when:'في أي وقت، والذهبية أكثر تحت المطر وعند الفجر والمغرب',
    open:!dryVillage()||!!P.flags.gates,lock:dryVillage()&&!P.flags.gates?'جفّ الفلج، أعد الماء إلى مجراه أولًا':'',prog:`${AR(fishN)} سمكة، و${AR(fishK)} من ${AR(FISH_ORDER.length)} أنواع`,done:fishK/FISH_ORDER.length});
  const md=marketDay();
  add({id:'souq',name:'سوق القرية',where:'ساحة النافورة في عين الوادي',when:'كل ثلاثة أيام، من الصباح حتى الظهر',open:marketOpen(),unlocked:chapterDone,lock:'بعد الفصل الأول',
    prog:md?(marketOpen()?'السوق مفتوح الآن':hr<7?'يفتح اليوم في الصباح':'انتهى سوق اليوم'):`يُنصب بعد ${AR((MARKET_EVERY+2-dayNow()%MARKET_EVERY)%MARKET_EVERY||MARKET_EVERY)} يوم`});
  if(typeof calendarLine==='function'&&TOWNS.some(T=>placeOpen({id:T.id})))add({id:'towns',name:'أسواق المدن والمهرجانات',where:'ساحات المدن التي زرتها',when:'سوق كل أربعة أيام في كل مدينة، ومهرجانات تدور على المدن',open:true,prog:calendarLine()});
  const rw=wins(P.race);
  add({id:'race',name:'سباق الهجن',where:'وادي الفلج، عند مبارك',when:'في أي وقت',open:true,unlocked:!!P.flags.ch3,lock:'يُفتح طريق الوادي في الفصل الثالث',
    prog:`فزت في ${AR(rw)} من ${AR(Object.keys(RACES).length)} سباقات${P.inv.racemedal?'، ومعك وسام الهجن':''}${typeof farmCamel==='function'&&farmCamel()?`، وتسابق بـ«${farmCamel().name}»`:''}`,done:rw/Object.keys(RACES).length});
  {const f=typeof myFalcon==='function'&&myFalcon(),C=P.falcon?P.falcon.cups:{},cw=['hawi','mahir','kas'].filter(id=>C[id]&&C[id].won).length,today=P.falcon&&P.falcon.trainDay===dayNow();
    add({id:'falcon',name:'الصقارة',where:'وادي الفلج، عند عامر الصقّار',when:'من السادسة صباحًا حتى الخامسة والنصف عصرًا',open:falconOpen(),unlocked:!!P.flags.ch3,lock:'يُفتح طريق الوادي في الفصل الثالث',hot:!!f&&!today&&falconOpen(),
      prog:f?`«${f.pet}» · الأُنس ${AR(f.bond||0)} من ١٠ · فزت في ${AR(cw)} من ٣ أشواط${today?' · درّبته اليوم':' · لم تدرّبه اليوم'}`:`ما عندك صقر. الشاهين بـ${baisa(FALCONS.shaheen.price)}`,done:cw/3});}
  {const today=eidOn(),R=P.eid&&P.eid.day===dayNow()?P.eid:null,got=R?EIDIYA.filter(e=>R.eidiya[e[0]]).length:0,k=today?0:eidNext();
    add({id:'eid',name:'العيد في عين الوادي',where:'ساحة النافورة وبيوت القرية',when:'كل أربعة عشر يومًا: العرضة صباحًا، والمريحانة حتى المغرب',open:today,unlocked:chapterDone,lock:'بعد الفصل الأول',hot:today,
      prog:today?`اليوم عيد! جمعت العيدية من ${AR(got)} من ${AR(EIDIYA.length)}${R&&R.halwa?'، وأكلت حلوى العيد':''}${R&&R.best?` · المريحانة ${AR(R.best)}°`:''}`:`العيد بعد ${AR(k)} ${k===1?'يوم':'أيام'}`,done:today?got/EIDIYA.length:null});}
  const lulu=placeOpen({id:'lulu'});
  add({id:'dive',name:'الغوص على اللؤلؤ',where:'مرسى اللؤلؤ، عند الغواص سعيّد',when:'في أي وقت',open:true,unlocked:lulu,lock:'زُر مرسى اللؤلؤ في الفصل السادس',
    prog:P.diveBest?`أفضل نتيجة لك ${AR(P.diveBest)}، ومعك ${AR(P.inv.pearl||0)} لؤلؤة و${AR(P.inv.dana||0)} دانة`:'لم تغص بعد'});
  const bw=wins(P.bulls);
  add({id:'bull',name:'مناطحة الثيران',where:'مرسى اللؤلؤ، عند شيخ الحلبة راشد بن سيف',when:'النزالات في أي وقت، وكأس الجمعة يوم الجمعة فقط',open:true,unlocked:lulu,lock:'زُر مرسى اللؤلؤ في الفصل السادس',
    prog:`فزت في ${AR(bw)} من ٣ نزالات${P.inv.bullmedal?'، ومعك وسام الحلبة':''} · اليوم ${fri?'جمعة، والكأس مفتوح':'ليس جمعة'}`,done:bw/3,hot:fri&&lulu&&!(P.bulls&&P.bulls.hard&&P.bulls.hard.won)});
  const ab=Object.keys(P.anbar||{}).length,an=typeof ANBAR_TOWNS!=='undefined'?ANBAR_TOWNS.length:11;
  add({id:'anbar',name:'لعبة عنبر',where:'حمد في ساحة عين الوادي، وقائد أولاد كل مدينة في ساحتها',when:'من العصر حتى المغرب (٣ إلى ٧)',open:typeof anbarOpen==='function'&&anbarOpen(),unlocked:chapterDone,lock:'بعد الفصل الأول',
    prog:`غلبت ${AR(ab)} من ${AR(an)} فرق${P.inv.anbarball?'، ومعك كرة عنبر الذهبية':''}`,done:ab/an,next:typeof anbarOpen==='function'&&!anbarOpen()?(hr<15?`تبدأ بعد ${AR(Math.ceil(15-hr))} ساعة`:'تبدأ غدًا العصر'):''});
  if(typeof TILA_TOWNS!=='undefined'){const tb=P.tila?Object.keys(P.tila.beat||{}).length:0,sig=P.tila?TILA_TOWNS.filter(T=>(P.tila.n['s_'+T.id]||0)>0).length:0;
    add({id:'tila',name:'لعبة التيلة',where:'سعود قرب بيت الجدة زوينة، ولاعب تيل في كل مدينة',when:'في أي وقت',open:true,
      prog:P.tila?`غلبت ${AR(tb)} من ${AR(TILA_TOWNS.length)} لاعبين، وجمعت ${AR(sig)} تيلات خاصة${P.tila.n.gold?'، ومعك تيلة الذهب':''}`:'كلّم سعود ليهديك أول كيس تيل',done:sig/TILA_TOWNS.length});}
  const F=P.farm;
  if(F&&F.owned){const d=dayNow(),todo=[];const hungry=F.herd.filter(a=>a.fed!==d).length,lazy=F.herd.filter(a=>a.sp!=='cow'&&a.trained!==d).length,milk=F.herd.filter(a=>a.sp==='cow'&&a.milked!==d).length;
    if(hungry)todo.push(`${AR(hungry)} بلا علف`);if(lazy)todo.push(`${AR(lazy)} بلا تدريب`);if(milk)todo.push(`${AR(milk)} بقرة لم تُحلب`);if((F.births||[]).length)todo.push('مولود قادم');
    add({id:'farm',name:'مزرعة الوادي',where:'جنوب عين الوادي، من خريطة القوافل',when:'كل يوم: إطعام وتدريب وحلب',open:true,hot:todo.length>0,
      prog:F.herd.length?`${AR(F.herd.length)} رأس من الحلال${todo.length?' · اليوم: '+todo.join('، '):' · أنجزت كل أعمال اليوم'}`:'الحظائر فاضية، اشترِ حلالًا من الراعي مسلّم'});}
  else add({id:'farm',name:'مزرعة الوادي',where:'الدلّال سيف في عين الوادي',when:'',open:true,unlocked:chapterDone,lock:'بعد الفصل الأول',prog:`للبيع بـ${baisa(FARM_PRICE)}: بيت وحظائر للهجن والثيران والبقر`});
  if(F&&F.owned&&F.palms){const d=dayNow(),st=F.palms.map(p=>palmStage(p,d)),ripe=st.filter(s=>s==='ripe').length,bloom=st.filter(s=>s==='bloom').length,thirsty=st.filter(s=>s==='thirsty').length,turn=turnOpen()&&F.lastTurn!==d,todo=[];
    if(turn)todo.push('دورك في الفلج الآن');if(ripe)todo.push(`${AR(ripe)} جاهزة للجداد`);if(bloom)todo.push(`${AR(bloom)} تحتاج تنبيت`);if(thirsty)todo.push(`${AR(thirsty)} عطشانة`);if(F.dry&&F.dry.ready<=d)todo.push('البسر نشف على المسطاح');
    add({id:'grove',name:'بستان النخيل',where:'مزرعة الوادي، غرب البيت',when:'دور الماء كل يومين من الفجر حتى العصر',open:true,hot:todo.length>0,
      prog:`${AR(F.palms.length)} من ٨ نخلات${todo.length?' · '+todo.join('، '):' · '+turnLine()}${F.jidad?` · جددت ${AR(F.jidad)} مرة`:''}`,done:F.palms.length/8});}
  if(typeof RANKS!=='undefined'){const aw=Object.keys(P.arena||{}).length,n=Object.keys(RANKS).length;
    add({id:'arena',name:'حلبة مدينة الأبراج',where:'مدينة الأبراج',when:'في أي وقت',open:true,unlocked:placeOpen({id:'abraj'}),lock:'زُر مدينة الأبراج في الفصل السابع',prog:`فزت في ${AR(aw)} من ${AR(n)} حلبات`,done:aw/n});}
  if(typeof LEGENDS!=='undefined')add({id:'legends',name:'الأساطير الأربع',where:LEGENDS.filter(L=>!P.flags[L.flag]).map(L=>L.where).join('، ')||'هزمتها كلها',when:'بعد نهاية القصة',open:true,unlocked:!!P.flags.legends,lock:'بعد هزيمة سلطان الكسوف',prog:`هزمت ${AR(legendsDone())} من ٤`,done:legendsDone()/4});
  return L;
}
function tabJournal(){
  const L=journalItems(),now=L.filter(o=>o.unlocked!==false&&(o.hot||o.open&&['anbar','souq'].includes(o.id)));
  const row=o=>{const locked=o.unlocked===false,st=locked?'<span class="chip">مقفل</span>':o.hot?'<span class="chip up">اليوم</span>':o.open?'<span class="chip up">متاح الآن</span>':'<span class="chip">ليس الآن</span>';
    const bar=o.done!=null&&!locked?`<i style="display:block;height:6px;border-radius:99px;background:rgba(0,0,0,.12);margin-top:5px;overflow:hidden"><b style="display:block;height:100%;width:${Math.round(Math.min(1,o.done)*100)}%;background:linear-gradient(90deg,#3f7f45,#7ec26a)"></b></i>`:'';
    return `<div class="row" style="align-items:flex-start;${locked?'opacity:.6':''}"><span class="grow"><span class="val">${o.name} ${st}</span>
      <span class="lbl">${locked?o.lock:`📍 ${o.where}${o.when?` · 🕒 ${o.when}`:''}`}</span>${locked?'':`<span class="lbl" style="color:var(--ink)">${o.prog}${o.next?` · ${o.next}`:''}</span>`}${bar}</span></div>`;};
  return `<h3>دفتر النشاطات</h3><p class="muted">الساعة ${typeof clockLabel==='function'?clockLabel():AR(Math.floor(hourNow()))} · ${phaseName()}${dayNow()%7===5?' · يوم الجمعة':''}</p>
    ${now.length?`<h4>الآن واليوم</h4><div class="list">${now.map(row).join('')}</div>`:''}
    <h4>كل النشاطات</h4><div class="list">${L.filter(o=>!now.includes(o)).map(row).join('')}</div>`;
}
MENU_TABS_EXTRA.journal=tabJournal;
