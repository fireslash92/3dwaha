// الفصل التاسع والأخير: حرب المدن — حصن الريح، سهل الرياح، المدينة البيضاء، معارك الحرب، تربية الوحوش، قلعة الكسوف، وسلطان الكسوف
'use strict';

/* ---------- items & shops ---------- */
Object.assign(ITEMS,{
  windkey:{name:'مفتاح الريح',key:true,icon:'key',col:'#9aa6ae',desc:'نصف مفتاح قلعة الكسوف، أعطاه القائد مسلّم.'},
  whitekey:{name:'مفتاح البياض',key:true,icon:'key',col:'#efe7d6',desc:'النصف الآخر، أعطته الحاكمة عُليا.'},
  eclipsecore:{name:'قلب الكسوف',key:true,icon:'gem',col:'#8a2a3a',desc:'ما بقي من سلطان الكسوف. صار حجرًا باردًا لا يضر.'},
  kabsa:{name:'مندي',use:'hp',amount:900,icon:'dates',col:'#c98a2a',price:600,desc:'لحم ورز مدفون في الجمر. يعيد ٩٠٠ من الصحة.'},
  kahwa3:{name:'قهوة الملوك',use:'mp',amount:240,icon:'cup',col:'#6b3f22',price:520,desc:'تعيد ٢٤٠ من الطاقة.'},
  ambergris:{name:'عنبر',use:'cure',amount:400,icon:'honey',col:'#c9a046',price:700,desc:'يزيل السم والنعاس ويعيد ٤٠٠ من الصحة.'},
  victorycrown:{name:'تاج العُقد العشر',slot:'head',icon:'cap',col:'#ffe9a8',stats:{def:30,wis:20,luk:10,hp:200},price:0,desc:'صنعه أهل المدن العشر معًا لمن أعاد إليهم السلام.'},
});
Object.assign(SHOP,{
  rih_inn:{title:'نُزُل حليمة',sub:'دافئ رغم الريح',tabs:[['inn','الراحة'],['buy','شراء'],['sell','بيع']],stock:['kabsa','kahwa3','ambergris','madhbi','luban2'],inn:{price:160,town:'rih'}},
  rih_smith:{title:'مخزن الحصن',sub:'سلاح الجنود وعتادهم',tabs:[['buy','شراء'],['sell','بيع']],stock:tierStock(15,16)},
  bayda_inn:{title:'دار رضيّة',sub:'بيت أبيض على البحر',tabs:[['inn','الراحة'],['buy','شراء'],['sell','بيع']],stock:['kabsa','kahwa3','ambergris','tamebait'],inn:{price:200,town:'bayda'}},
  bayda_smith:{title:'سوق الصاغة',sub:'أرفع عتاد في المدن العشر',tabs:[['buy','شراء'],['sell','بيع']],stock:tierStock(16,17,18)},
  breed:{title:'حظيرة جواهر',sub:'تربية الوحوش المروّضة',tabs:[['breed','التربية']],stock:[]},
});

/* ---------- monsters ---------- */
const P9={
  warhound:{body:'#5a4a3a',dark:'#2a2018',belly:'#8a7a6a',eye:'#ff5a3a',horn:'#1a1410'},
  rihsoldier:{body:'#4a5a6a',trim:'#c9d1d6',head:'#2f3f4f',dark:'#1f2a34',skin:'#a8714a',weapon:'#c9d1d6',shield:'#6a7a8a'},
  baydasoldier:{body:'#efe7d6',trim:'#c9a046',head:'#ffffff',dark:'#8a7a5a',skin:'#a8714a',weapon:'#e9c86a',shield:'#c9bfa8'},
  warhawk:{body:'#6b4a2b',belly:'#d9c9a6',wing:'#4a3420',dark:'#2a1e14',eye:'#ffcc33',beak:'#e9a23a'},
  siegegolem:{body:'#7a6a5a',light:'#a8968a',dark:'#3f3428',crystal:'#a8322a',eyeGlow:'255,90,60'},
  eclipsewisp:{core:'255,200,190',glow:'200,40,60',eye:'#1a0408'},
  warcaptain:{body:'#2a1a1a',trim:'#a8322a',head:'#4a1a1a',dark:'#111',skin:'#8a5a3a',weapon:'#ffe9a8',shield:'#4a1a1a'},
  eclipseknight:{body:'#2a1218',trim:'#8a2a3a',head:'#1a0e12',dark:'#0a0406',skin:'#4a2a2a',weapon:'#ff8a8a',shield:'#3a1a22'},
  voidbeast:{body:'#2a1a22',dark:'#0e0608',belly:'#4a2a34',eye:'#ff3a4a',horn:'#8a2a3a'},
  eclipsespirit:{core:'255,170,190',glow:'140,20,50',eye:'#0a0004'},
  obsidiangiant:{body:'#1a1014',light:'#4a2a34',dark:'#0a0406',crystal:'#ff5a6a',eyeGlow:'255,60,80'},
  shadowdrake:{body:'#3a1a22',belly:'#6a2a3a',wing:'#2a0e14',dark:'#140608',eye:'#ffcc33',beak:'#8a2a3a'},
  eclipseguard:{body:'#140608',trim:'#ff5a6a',head:'#2a0e14',dark:'#000',skin:'#3a1a1a',weapon:'#ffb0b0',shield:'#2a0e14'},
  sultan:{body:'#2a0e14',cape:'#140608',trim:'#c9a046',dark:'#0a0406',helm:'#3a1a22',eye:'#ff5a5a'},
  griffin:{body:'#d9a23a',belly:'#f6e7c8',wing:'#a8692e',dark:'#6b3f22',eye:'#3a8aff',beak:'#e9c86a'},
  starbeast:{body:'#2f4f7a',dark:'#1f3554',belly:'#8fb4e0',eye:'#ffe36a',spot:'#ffe9a8',mane:'#c9d6ee'},
  stargolem:{body:'#5a6a9a',light:'#c9d6ee',dark:'#2f3a5a',crystal:'#ffe9a8',eyeGlow:'255,240,160'},
};
makeMonster('warhound',{name:'كلب الحرب',art:'beast',pal:P9.warhound,opt:{horns:'spike'},lv:72,role:'brute',weak:'fire',move:['عضّة الحرب',.3,1.6],drop:['kabsa',.1],sfx:'growl'});
makeMonster('rihsoldier',{name:'جندي حصن الريح',art:'warrior',pal:P9.rihsoldier,lv:73,role:'tank',move:['طعنة الرمح',.3,1.5],drop:['kahwa3',.1]});
makeMonster('baydasoldier',{name:'جندي المدينة البيضاء',art:'warrior',pal:P9.baydasoldier,lv:74,role:'brute',move:['ضربة السيف',.3,1.55],drop:['kabsa',.1]});
makeMonster('warhawk',{name:'صقر الحرب',art:'flyer',pal:P9.warhawk,lv:75,role:'swift',fly:true,weak:'sand',move:['انقضاض',.3,1.7]});
makeMonster('siegegolem',{name:'آلة الحصار',art:'elemental',pal:P9.siegegolem,opt:{crystals:true,scale:1.35},lv:76,role:'tank',weak:'fire',resist:'phys',move:['ضربة الحصار',.3,1.6],hpK:1.2});
makeMonster('eclipsewisp',{name:'شرارة الكسوف',art:'spirit',pal:P9.eclipsewisp,lv:77,role:'caster',fly:true,weak:'phys',resist:'fire',ai:'magic',move:['شعاع أحمر',.55,1.05],drop:['kahwa3',.2]});
makeMonster('warcaptain',{name:'قائد الكتيبة',art:'warrior',pal:P9.warcaptain,opt:{scale:1.3},lv:80,role:'brute',move:['ضربة القائد',.35,1.7],hpK:1.8});
makeMonster('eclipseknight',{name:'فارس الكسوف',art:'warrior',pal:P9.eclipseknight,opt:{scale:1.2},lv:81,role:'tank',weak:'phys',move:['سيف الظلام',.3,1.6],drop:['ambergris',.15],hpK:1.1});
makeMonster('voidbeast',{name:'وحش العدم',art:'beast',pal:P9.voidbeast,opt:{horns:'curl',scale:1.15},lv:82,role:'brute',weak:'fire',ai:'drain',move:['عضّة العدم',.3,1],sfx:'growl'});
makeMonster('eclipsespirit',{name:'روح الكسوف',art:'spirit',pal:P9.eclipsespirit,lv:83,role:'caster',fly:true,weak:'phys',resist:'fire',ai:'sleep',move:['ظلام ينوّم',.35,1]});
makeMonster('obsidiangiant',{name:'عملاق السَّبَج',art:'elemental',pal:P9.obsidiangiant,opt:{crystals:true,scale:1.4},lv:84,role:'tank',weak:'sand',resist:'phys',move:['زلزال أحمر',.3,1.6],hpK:1.2});
makeMonster('shadowdrake',{name:'تنين الظل',art:'flyer',pal:P9.shadowdrake,opt:{scale:1.3},lv:85,role:'swift',fly:true,weak:'sand',ai:'drain',move:['نفَس الظل',.3,1]});
makeMonster('eclipseguard',{name:'حارس الكسوف',art:'warrior',pal:P9.eclipseguard,opt:{scale:1.35},lv:87,role:'brute',weak:'phys',move:['ضربة الحارس',.35,1.7],hpK:1.4});
makeMonster('griffin',{name:'عنقاء الصحراء',art:'flyer',pal:P9.griffin,opt:{scale:1.2},lv:75,role:'swift',fly:true,move:['ريح العنقاء',.35,1.7]});
makeMonster('starbeast',{name:'وحش النجوم',art:'beast',pal:P9.starbeast,opt:{spots:true,mane:true,scale:1.15},lv:75,role:'brute',move:['ضربة النجم',.35,1.7]});
makeMonster('stargolem',{name:'تمثال النجوم',art:'elemental',pal:P9.stargolem,opt:{crystals:true,scale:1.2},lv:75,role:'tank',ai:'magic',move:['شعاع النجوم',.5,1.1]});
makeMonster('sultan',{name:'سلطان الكسوف',art:'sultan',pal:P9.sultan,lv:88,boss:true,weak:'phys',resist:'fire',hpK:.75,
  intro:['يُطفأ ضوء المشاعل كلها، ويرتفع فوق العرش قرص أسود يحيط به لهب أحمر.','«زرعتُ البذور في الجبال والبحار والغابات… وجئتم وحدكم إليّ. حسنًا.»','«سأطفئ نجمتكم كما أطفأت كل شيء!»'],
  moves:{hit:{name:'سيف الكسوف',k:.98},big:{name:'ظلام الكسوف',k:.88,fx:'sand',sfx:'eMagic',status:'sleep',say:'السلطان يُطبق الظلام على الفريق!'},every:3,rage:'«مستحيل!» يصرخ السلطان، ويتوهج القرص الأسود بالأحمر!'},
  onWin:()=>{P.flags.c9boss=1;['eclipsecore','victorycrown'].forEach(id=>P.inv[id]=(P.inv[id]||0)+1);P.inv.kabsa=(P.inv.kabsa||0)+5;return ' تحطّم القرص الأسود، وعاد الضوء إلى القلعة. سقط قلب الكسوف حجرًا باردًا.';},
  after:()=>openCard('أسرار عين الوادي','النهاية الكبرى','انكسر الكسوف، وتفتّحت البذور السوداء في كل مكان زهورًا بيضاء.<br>تصالحت المدينتان، وعادت القوافل تجمع المدن العشر من الجبال إلى البحر.<br>وفي عين الوادي، كانت النجمة تلمع أكثر من أي ليلة مضت.<br><br>شكرًا لأنك لعبت. الحلبة والمعرض والغوص والسباق والتربية بانتظارك، والمستوى ٩٠ لمن يصبر.',
    ()=>{notify('عودا إلى الحاكمة عُليا في المدينة البيضاء<small>المدن العشر تحتفل بكما</small>',4.4);achUnlock('finale');}),
});

/* ---------- great battles of the war ---------- */
const WARS={
  plain:{name:'معركة سهل الرياح',waves:[['rihsoldier','baydasoldier'],['warhound','rihsoldier','baydasoldier'],['siegegolem','warhawk'],['warcaptain','rihsoldier']],flag:'c9_war1',prize:6000,
    win:'توقفت المعركة! تحطّمت البذور السوداء في صدور القادة، ونظر الجنود حولهم كمن يستيقظ من حلم.'},
  siege:{name:'حصار المدينة البيضاء',waves:[['baydasoldier','baydasoldier','warhound'],['siegegolem','siegegolem'],['warhawk','warhawk','eclipsewisp'],['warcaptain','siegegolem'],['eclipseguard','warcaptain']],flag:'c9_war2',prize:9000,
    win:'صمدت الأسوار! وانقلب جيش الظلال الذي أرسله السلطان على أعقابه.'},
};
function startWar(id){
  if(state!=='play')return;resetInput();
  P.hp=null;P.mp=null;P.ally={hp:null,mp:null};ARENA_RUN={war:true,id,i:0};SFX.play('bossIntro');
  openCard('الحرب',WARS[id].name,`${AR(WARS[id].waves.length)} موجات متتالية. بين كل موجة وأخرى يرجع إليكم نصف صحتكم وربع طاقتكم.<br>لا هروب في الحرب.`,()=>warBout());
}
function warBout(){const W=WARS[ARENA_RUN.id];showToast('note',`${W.name}<small>الموجة ${AR(ARENA_RUN.i+1)} من ${AR(W.waves.length)}</small>`,1.6);setTimeout(()=>startEncounter({types:W.waves[ARENA_RUN.i].slice(),arena:'war'}),700);}
function warAfter(result){
  const run=ARENA_RUN,W=WARS[run.id];
  if(result!=='win'){ARENA_RUN=null;areaLose(false);notify(`تراجعتم في ${W.name}<small>ارتاحوا وجهّزوا أنفسكم، ثم عودوا إلى المعسكر</small>`,4);return;}
  run.i++;
  if(run.i<W.waves.length){for(const m of members()){const mx=mStat(m,'hp');if(m==='hero')P.hp=Math.min(mx,(P.hp??mx)+Math.round(mx/2));else P.ally.hp=Math.min(mx,(P.ally.hp??mx)+Math.round(mx/2));const mm=mStat(m,'mp');if(m==='hero')P.mp=Math.min(mm,(P.mp??mm)+Math.round(mm/4));else P.ally.mp=Math.min(mm,(P.ally.mp??mm)+Math.round(mm/4));}
    SFX.play('crowd');warBout();return;}
  ARENA_RUN=null;P.flags[W.flag]=1;P.money+=W.prize;SFX.play('fanfare');
  openCard('الحرب',`انتصار: ${W.name}`,W.win+`<br>غنمتم ${baisa(W.prize)}.`,()=>notify(run.id==='plain'?'الطريق إلى المدينة البيضاء مفتوح<small>شرق سهل الرياح</small>':'تحدّثوا إلى الحاكمة عُليا<small>المدينتان صارتا يدًا واحدة</small>',4));
  saveGame();
}

/* ---------- breeding ---------- */
const HYBRIDS={'beast+flyer':'griffin','beast+spirit':'starbeast','elemental+spirit':'stargolem'};
const BREED_FEE=2000,BREED_TIME=720;
function breedBoard(){
  const ps=P.pets||[],B2=P.breed;
  if(!P.flags.tamer)return '<p class="muted">التربية لمن يعرف الترويض.</p>';
  if(B2){const left=B2.ready-(P.clock??540);
    return `<div class="quest"><b>بيضة في الحظيرة</b><p class="muted" style="margin:4px 0 8px">من ${ENEMIES[ps[B2.a]?.type]?.name||'؟'} و${ENEMIES[ps[B2.b]?.type]?.name||'؟'}. ${left>0?`تفقس بعد ${AR(Math.ceil(left/60))} ساعة من وقت اللعبة.`:'فقست! تعال واستلم وحشك.'}</p>${left>0?'':'<div class="actions"><button type="button" class="btn" data-hatch="1">استلم الوحش الجديد</button></div>'}</div>`;}
  const sel=P.breedSel||[];
  return `<p class="muted">اختر وحشين من وحوشك. لا يذهب الوالدان، لكن الصغير يأتي أقوى منهما بجيل. وبعض الأزواج المختلفة تنجب وحوشًا نادرة لا توجد في البرية. الرسوم ${baisa(BREED_FEE)}، والبيضة تفقس بعد اثنتي عشرة ساعة من وقت اللعبة.</p>
  ${ps.length<2?'<p class="muted">تحتاج وحشين مروّضين على الأقل.</p>':`<div class="list">${ps.map((p,i)=>`<button type="button" class="row${sel.includes(i)?' sel':''}" data-bsel="${i}"><img class="pic" style="width:56px;height:44px;border-radius:8px;background:#3c4a2c" src="${beastPic(p.type)}" alt=""><span class="grow"><span class="val">${ENEMIES[p.type].name}${p.gen?` <span class="chip up">الجيل ${AR(p.gen)}</span>`:''}</span><span class="lbl">المستوى ${AR(petLevel(p))}</span></span></button>`).join('')}</div>
  <div class="actions" style="margin-top:10px"><button type="button" class="btn" data-breed="1"${sel.length===2&&P.money>=BREED_FEE&&ps.length<PET_MAX?'':' disabled'}>ابدأ التربية</button></div>${ps.length>=PET_MAX?'<p class="muted">معك ثمانية وحوش. أطلق واحدًا ليتسع المكان.</p>':''}`}${P.breedLast?`<div class="quest" style="margin-top:10px">${P.breedLast}</div>`:''}`;
}
function breedClick(d){
  if(d.bsel!=null){const i=+d.bsel;P.breedSel=P.breedSel||[];const k=P.breedSel.indexOf(i);if(k>=0)P.breedSel.splice(k,1);else{P.breedSel.push(i);if(P.breedSel.length>2)P.breedSel.shift();}SFX.play('tap');renderShop();return true;}
  if(d.breed){const s=P.breedSel||[];if(s.length!==2||P.money<BREED_FEE)return true;P.money-=BREED_FEE;P.breed={a:s[0],b:s[1],ready:(P.clock??540)+BREED_TIME};P.breedSel=[];SFX.play('coin');renderShop();saveGame();return true;}
  if(d.hatch){const B2=P.breed,a=P.pets[B2.a],b=P.pets[B2.b];if(!a||!b){P.breed=null;renderShop();return true;}
    const key=[ENEMIES[a.type].art,ENEMIES[b.type].art].sort().join('+'),hy=HYBRIDS[key];
    const type=hy&&Math.random()<.45?hy:Math.random()<.5?a.type:b.type,gen=Math.min(5,Math.max(a.gen||0,b.gen||0)+1);
    P.pets.push({type,gen,hp:null});P.breed=null;SFX.play('fanfare');achUnlock('breed1');if(HYBRIDS[key]===type)achUnlock('hybrid');
    P.breedLast=`<b>فقست البيضة عن ${ENEMIES[type].name}!</b><p class="muted" style="margin:4px 0 0">من الجيل ${AR(gen)}${HYBRIDS[key]===type?'، وهو وحش نادر لا يوجد في البرية':''}. تجده في صفحة الوحوش.</p>`;
    $('menuDot').hidden=false;renderShop();saveGame();return true;}
  return false;
}

/* ---------- the areas ---------- */
const HW=(x,base,w,trim)=>({x,base,w,wallH:96,roofH:50,door:.5,trim,roof:['#8a8a8a','#5a5a5a'],wall:['#ffffff','#e6e0d4']});
defineArea({id:'rih',name:'حصن الريح',kind:'town',biome:'steppe',W:1040,H:780,seed:91,
  plaza:{x:520,y:440,rx:130,ry:84},
  paths:[{pts:[[650,440],[1040,440]],w:54},{pts:[[390,440],[120,440]],w:46},{pts:[[520,524],[520,720]],w:50},{pts:[[520,356],[520,200]],w:44}],
  houses:[{x:150,base:340,w:170,wallH:96,roofH:50,door:.5,trim:'#4a5a6a',roof:['#6a6a6a','#4a4a4a']},{x:720,base:340,w:170,wallH:96,roofH:50,door:.5,trim:'#4a5a6a',roof:['#6a6a6a','#4a4a4a']},{x:150,base:690,w:170,wallH:96,roofH:50,door:.5,trim:'#a8322a',roof:['#6a6a6a','#4a4a4a']},{x:730,base:690,w:170,wallH:96,roofH:50,door:.5,trim:'#2f6b4f',roof:['#6a6a6a','#4a4a4a']}],
  lamps:[[450,370],[590,370],[450,510],[590,510]],
  features:[{kind:'column',x:470,y:190,v:1,col:12},{kind:'column',x:570,y:190,v:1,col:12},{kind:'post',x:580,y:710,col:10},{kind:'chest',id:'rih1',x:960,y:720,loot:[['kabsa',2]],money:1500,col:12}],
  exits:[{edge:'e',x:1040,y:440,r:40,to:'sahl',at:{x:40,y:460},dir:'right',need:'c9_musallam',block:'القائد مسلّم يريد أن يكلمكما قبل الخروج'}],
  keep:[[520,190,80],[580,710,50],[960,720,40]],density:12,rockShare:.4,bareShare:.4,
  inn:{x:490,y:590},innName:'نُزُل حليمة',arrive:{x:520,y:660,dir:'up'}});
defineArea({id:'sahl',name:'سهل الرياح',kind:'field',biome:'steppe',W:1800,H:860,seed:92,
  paths:[{pts:[[0,460],[300,460],[520,360],[880,380],[1060,560],[1320,560],[1520,400],[1800,470]],w:64}],
  features:[{kind:'camp',x:880,y:300,col:60},{kind:'chest',id:'sahl1',x:300,y:760,loot:[[gearId('acc',16),1],['kabsa',2]],col:12},{kind:'chest',id:'sahl2',x:1520,y:760,loot:[[gearId('feet',16),1]],money:2500,col:12},
    {kind:'sign',x:80,y:410,col:10,text:'سهل الرياح<small>بين حصن الريح والمدينة البيضاء. هنا تلتقي الجيوش</small>'}],
  exits:[{edge:'w',x:0,y:460,r:50,to:'rih',at:{x:1000,y:440},dir:'left'},{edge:'e',x:1800,y:470,r:50,to:'bayda',at:{x:40,y:470},dir:'right',need:'c9_war1',block:'الجيشان يسدّان الطريق. أوقفا المعركة عند المعسكر أولًا'}],
  keep:[[880,300,120],[300,760,40],[1520,760,40],[80,410,30]],density:70,rockShare:.3,bareShare:.4,
  enc:{groups:[['warhound'],['rihsoldier','baydasoldier'],['warhawk','warhawk'],['siegegolem'],['warhound','warhound'],['baydasoldier','warhawk']],night:[['eclipsewisp'],['eclipsewisp','warhound'],['eclipsewisp','eclipsewisp']]}});
defineArea({id:'bayda',name:'المدينة البيضاء',kind:'town',biome:'city',W:1200,H:820,seed:93,
  plaza:{x:600,y:480,rx:160,ry:96},
  paths:[{pts:[[440,480],[0,480]],w:54},{pts:[[760,480],[1140,480]],w:54},{pts:[[600,576],[600,780]],w:54},{pts:[[600,384],[600,210]],w:50}],
  houses:[HW(130,350,180,'#2f5f8f'),HW(880,350,180,'#2f6b4f'),HW(140,740,180,'#a8322a'),HW(880,750,180,'#c9a046')],
  lamps:[[500,400],[700,400],[500,560],[700,560]],
  features:[{kind:'castle',x:600,y:200,col:80},{kind:'pen',x:330,y:540,col:40},{kind:'column',x:420,y:330,v:1,col:12},{kind:'column',x:780,y:330,v:1,col:12},{kind:'post',x:660,y:760,col:10}],
  exits:[{edge:'w',x:0,y:480,r:44,to:'sahl',at:{x:1760,y:470},dir:'left'}],
  keep:[[600,200,140],[330,540,90],[660,760,40]],density:10,rockShare:.3,bareShare:.3,
  inn:{x:560,y:640},innName:'دار رضيّة',arrive:{x:600,y:700,dir:'up'}});
const ECL_ENC=[
  {groups:[['eclipseknight'],['voidbeast'],['eclipsespirit','eclipseknight'],['voidbeast','eclipsespirit']]},
  {groups:[['obsidiangiant'],['eclipseknight','voidbeast'],['shadowdrake'],['eclipsespirit','eclipsespirit','voidbeast']]},
  {groups:[['obsidiangiant','eclipsespirit'],['shadowdrake','shadowdrake'],['eclipseknight','eclipseknight'],['voidbeast','shadowdrake']]},
  {groups:[['eclipseguard'],['eclipseguard','eclipsespirit'],['obsidiangiant','shadowdrake'],['eclipseguard','voidbeast']]},
];
const ECL_LOOT=[[[gearId('head',17),1],['kabsa',2]],[[gearId('body',17),1]],[[gearId('feet',17),1],['ambergris',2]],[[gearId('acc',17),1]],[[gearId('weapon',18),1],['kabsa',3]],[[gearId('head',18),1]],[[gearId('body',18),1],['kahwa3',3]],[[gearId('feet',18),1],[gearId('acc',18),1]]];
['eclipse1','eclipse2','eclipse3','eclipse4'].forEach((id,i)=>defineArea({id,name:`قلعة الكسوف، الطابق ${['الأول','الثاني','الثالث','الرابع'][i]}`,kind:'dungeon',biome:'eclipse',W:1400,H:1000,seed:211+i*29,rooms:i===3?7:9,enc:ECL_ENC[i],bossRoom:i===3,
  features:[],place(sc){
    const F=sc.area.features;
    F.push({kind:'stairsUp',x:sc.start.x,y:sc.start.y-20,to:i?['eclipse1','eclipse2','eclipse3'][i-1]:'bayda',at:null,dir:'down'});
    if(i<3)F.push({kind:'stairs',x:sc.end.x,y:sc.end.y-20,to:['eclipse2','eclipse3','eclipse4'][i],at:null,dir:'down'});
    else F.push({kind:'heart',spr:'idol',x:sc.end.x,y:sc.end.y-10,col:26,onAct:()=>{if(P.flags.c9boss){showToast('note','العرش فارغ، والضوء يملأ القلعة',2.6);return;}startEncounter({types:['sultan','eclipseguard'],boss:true});}});
    sc.mid.slice(0,2).forEach((m,k)=>F.push({kind:'chest',id:`${id}_${k}`,x:m.x+30,y:m.y,loot:ECL_LOOT[i*2+k],money:3000+i*800,col:12}));
    sc.spawn={x:sc.start.x,y:sc.start.y+36};
  }}));
{const f=id=>AREAS[id].area.features,st=id=>AREAS[id].start,en=id=>AREAS[id].end;
  f('eclipse1')[0].at={x:600,y:280};
  for(let i=1;i<=3;i++){f('eclipse'+i)[1].at={x:st('eclipse'+(i+1)).x,y:st('eclipse'+(i+1)).y+36};f('eclipse'+(i+1))[0].at={x:en('eclipse'+i).x,y:en('eclipse'+i).y+30};}
  AREAS.sahl.area.features.find(q=>q.kind==='camp').onAct=()=>{if(P.flags.c9_war1){showToast('note','المعسكر هادئ الآن. الجنود يتقاسمون الخبز',2.6);return;}if(!P.flags.c9_musallam){showToast('note','معسكر حرب. لا تقتربوا قبل أن تعرفوا ما يجري',2.6);return;}startWar('plain');};
  AREAS.bayda.area.features.find(q=>q.kind==='pen').onAct=()=>openShop('breed');
  AREAS.bayda.area.features.find(q=>q.kind==='castle').onAct=()=>{if(!P.flags.c9_keys){showToast('note','بوابة قلعة الكسوف<small>تُفتح بمفتاحين: مفتاح الريح ومفتاح البياض</small>',3);SFX.play('blocked');return;}SFX.play('doorOpen');enterArea('eclipse1',{x:st('eclipse1').x,y:st('eclipse1').y+36},'down');};}

/* ---------- people & story ---------- */
{const M=NPCS.find(n=>n.id==='marzouq'),prevL=M.linesFn,prevS=M.onSaid;
  M.linesFn=()=>P.flags.c8boss&&!P.flags.ch9?['الغابة تتنفس من جديد! والمها البيضاء رجعت ترعى عند الشلال.','خذوا هذا، فالضباب الطيب لا يأتي إلا مع الطيبين.','لكن الخبر السيئ وصل: حصن الريح والمدينة البيضاء، المدينتان الأختان، أعلنتا الحرب على بعض.','والبذور السوداء نفسها رآها الرعاة في قصورهما. اذهبا قبل أن يسيل الدم.']:prevL();
  M.onSaid=said=>{prevS(said);if(P.flags.c8boss&&P.flags.c8_reward&&!P.flags.ch9){P.flags.ch9=1;P.flags.town_rih=1;
    openCard('الفصل التاسع','حرب المدن','في الشمال مدينتان كانتا أختين: حصن الريح والمدينة البيضاء.<br>وصلت البذور السوداء إلى قصورهما، فصار الأخ يرفع السيف على أخيه.<br>ومن وراء الجبال، يراقب سلطان الكسوف.',()=>notify('سافرا بالقافلة إلى حصن الريح<small>من محطة القوافل في أي مدينة</small>',4));}};}
areaNpc('musallam','القائد مسلّم','rih',520,372,LK('m',{robe:'#4a5a6a',robeSh:'#34404c',hw:['#c9d1d6','#a8322a','#f3ead8'],beard:'#2a1e16',skin:'#8a5a3a'}),{
  linesFn:()=>P.flags.c9boss?['السلام عاد بين المدينتين، ولن ننسى أنكما من أعاده.','مفاتيح الحصن لكما متى أردتما.']:P.flags.c9_war1&&!P.flags.c9_keys?['ما الذي فعلناه؟ كدنا نقتل إخوتنا…','اذهبا إلى المدينة البيضاء. إن قبلت الحاكمة عُليا الصلح، أعطيتكما مفتاح الريح.']:P.flags.c9_musallam?['المعسكر في وسط سهل الرياح شرق الحصن. أوقفا الحرب إن استطعتما.']:
    ['أنا مسلّم، قائد حصن الريح. جيش المدينة البيضاء خرج إلى السهل، وجيشنا خرج لملاقاته.','لا أدري كيف بدأ كل هذا… كأن في صدري غضبًا ليس مني.','إن كنتما حقًّا من أعاد الربيع والبحر والغابة، فاذهبا إلى المعسكر في سهل الرياح، وأوقفا المعركة.'],
  onSaid:()=>{if(!P.flags.c9_musallam){P.flags.c9_musallam=1;SFX.play('quest');notify('فُتح طريق سهل الرياح شرق الحصن<small>المعسكر في وسط السهل</small>',3.6);}}});
areaNpc('halima','حليمة','rih',236,380,LK('f',{mdl:'woman_mom',dress:'#4a5a6a',dressSh:'#34404c',scarf:'#a8322a',scarfSh:'#7a2018'}),{shop:'rih_inn',lines:['ادخلوا عن الريح! هنا الدفء والطعام.']});
areaNpc('qassab','قصّاب الحصن','rih',805,380,LK('m',{robe:'#5a5a5a',robeSh:'#3f3f3f',head:'kumma',hw:['#f7f3ea','#4a5a6a']}),{shop:'rih_smith',lines:['هذا عتاد الجنود. خذوا منه ما يحميكم.']});
const ULYA=areaNpc('ulya','الحاكمة عُليا','bayda',600,412,LK('f',{mdl:'woman_mom',dress:'#efe7d6',dressSh:'#d6cbb3',emb:'#c9a046',emb2:'#ffffff',scarf:'#ffffff',scarfSh:'#e6e0d4',scarfTrim:'#c9a046',sirwal:'#c9a046'}),{
  linesFn:()=>P.flags.c9boss?['المدن العشر كلها تتحدث عنكما. هذا تاج صنعه أهلها معًا… هو لكما.','عين الوادي صغيرة، لكنها أنجبت أعظم من رأينا.']:P.flags.c9_keys?['المفتاحان معكما. بوابة القلعة شمال الساحة. ليكن الله معكما.']:P.flags.c9_war2?['مسلّم أرسل مفتاح الريح! وهذا مفتاح البياض.','قلعة الكسوف ظهرت شمال المدينة منذ الحصار. ادخلاها بالمفتاحين، وأنهيا هذا الظلام.']:P.flags.c9_ulya?['الأسوار شمال الساحة. ساعدونا في صد جيش الظلال!']:
    ['أنتما من أوقف المعركة في السهل؟ عيوننا رأتكم.','الحقيقة أن جيشنا لم يكن يريد الحرب. كان هناك من يهمس في آذاننا… سلطان الكسوف.','والآن أرسل جيشًا من الظلال ليحاصر المدينة. إن صمدنا معًا، ربما يصدّق مسلّم أننا لسنا أعداءه.'],
  onSaid:()=>{if(!P.flags.c9_ulya){P.flags.c9_ulya=1;SFX.play('bossIntro');setTimeout(()=>startWar('siege'),300);}
    else if(!P.flags.c9_war2){setTimeout(()=>startWar('siege'),300);}
    else if(!P.flags.c9_keys){P.flags.c9_keys=1;P.inv.windkey=1;P.inv.whitekey=1;SFX.play('itemGet');notify('حصلتم على مفتاح الريح ومفتاح البياض<small>بوابة قلعة الكسوف شمال الساحة</small>',4);$('menuDot').hidden=false;}
    else if(P.flags.c9boss&&!P.flags.c9_reward){P.flags.c9_reward=1;P.money+=20000;SFX.play('fanfare');notify('أهدتكم المدن العشر ٢٠٠٠٠ بيسة<small>والتاج في حقيبتكم</small>',4);}}});
areaNpc('radiya','رضيّة','bayda',220,390,LK('f',{mdl:'woman_mom',dress:'#2f5f8f',dressSh:'#244a70',scarf:'#ffffff',scarfSh:'#e6e0d4'}),{shop:'bayda_inn',lines:['حيّاكم في المدينة البيضاء. البيت بيتكم.']});
areaNpc('sagha','كبير الصاغة','bayda',970,390,LK('m',{robe:'#efe7d6',hw:['#c9a046','#ffffff','#2f5f8f']}),{shop:'bayda_smith',lines:['أرفع عتاد في المدن العشر. من النجوم والشمس والقمر.']});
areaNpc('jawaher','المربّية جواهر','bayda',440,610,LK('f',{mdl:'woman_mom',dress:'#5f8a44',dressSh:'#46703a',scarf:'#c9a046',scarfSh:'#a8862e'}),{
  linesFn:()=>['أربّي الوحوش من عشرين سنة. اختاروا اثنين من وحوشكم، وأعطيكم بيضة منهما.','الصغير يأتي أقوى من والديه. وبعض الأزواج المختلفة… تأتي بالعجائب.'],
  onSaid:()=>setTimeout(()=>{if(state==='play')openShop('breed');},150)});
