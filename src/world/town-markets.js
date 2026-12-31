// أسواق المدن العشر ومهرجاناتها: لكل مدينة يوم سوق كل أربعة أيام ببسطتين من خيراتها، وخمسة مهرجانات تدور على المدن كل عشرة أيام
'use strict';

/* =========================================================
   LOCAL GOODS: one food and one craft from every town
   ========================================================= */
const TOWNS=[
  {id:'sidr',food:['rosewater','ماء ورد الجبل','mp',60,95,'flask','#e98aa8','مقطّر من ورد الجبل الأخضر. يعيد ٦٠ من الطاقة.'],
    craft:['woolshawl','شال صوف الجبل','acc','scarf','#8a4a3a',{def:6,hp:50},950,'منسوج من صوف ماعز الجبل، دافئ في أشد البرد.'],stock:['rumman','kahwajebel'],goods:['fruit','craft'],awn:[['#a8322a','#f3ead8'],['#5a3a6e','#e9c86a']],
    vendors:[['hamda','حمدة','f',{mdl:'woman_mom',pat:['bands','#f3ead8'],size:1.02,dress:'#a8322a',dressSh:'#7a2018',scarf:'#2a2230'}],['rashid2','رشيد النسّاج','m',{robe:'#e9dcc0',hw:['#8a4a3a','#e9c86a','#f3ead8']}]]},
  {id:'ghaim',food:['sidrhoney','عسل السدر','hp',150,120,'honey','#c98a2a','عسل جبلي ثقيل من زهر السدر. يعيد ١٥٠ من الصحة.'],
    craft:['shepherdbell','جرس الراعي','acc','amulet','#c9a046',{luk:5,agi:3},900,'جرس نحاسي صغير. يقولون إنه يجلب الحظ ويبعد الذئاب.'],stock:['rumman','kahwajebel'],goods:['sweets','craft'],awn:[['#2f5f8f','#f3ead8'],['#c9a046','#6b4a2b']],
    vendors:[['shamsa2','شمسة','f',{mdl:'woman_tripo',pat:['stripes','#e9c86a'],size:1.03,dress:'#2f5f8f',dressSh:'#244a70',scarf:'#1f1a1e'}],['mubarak2','مبارك','m',{robe:'#d6cbb3',head:'kumma',hw:['#f7f3ea','#2f5f8f']}]]},
  {id:'qurm',food:['awal','سمك العوال','hp',240,170,'dates','#8a6a4a','سمك مجفف بالملح على طريقة أهل الساحل. يعيد ٢٤٠ من الصحة.'],
    craft:['shellring','خاتم الصدف','acc','ring','#e9dcc0',{wis:7,mp:24},1800,'صدفة لامعة في إطار من فضة.'],stock:['samak','harees'],goods:['fish','craft'],awn:[['#2f6b4f','#f3ead8'],['#3fa3a0','#f3ead8']],
    vendors:[['moza','موزة','f',{mdl:'woman_mom',pat:['dots','#e9c86a'],size:.97,dress:'#2f6b4f',dressSh:'#20503a',scarf:'#2a2230'}],['khamis','خميس','m',{robe:'#cfe0e6',head:'kumma',hw:['#f7f3ea','#2f6b4f']}]]},
  {id:'lulu',food:['kahwahail','قهوة بالهيل','mp',100,190,'cup','#6b3f22','قهوة شقراء بالهيل في دلة نحاس. تعيد ١٠٠ من الطاقة.'],
    craft:['pearlstring','عقد لؤلؤ صغير','acc','amulet','#f6f1e4',{luk:8,wis:5},2200,'لآلئ صغيرة من مغاصات المرسى.'],stock:['samak','harees','zaatar'],goods:['sweets','craft'],awn:[['#2f5f8f','#efe7d6'],['#efe7d6','#c9a046']],
    vendors:[['latifa','لطيفة','f',{mdl:'woman_tripo',pat:['diamonds','#2f5f8f'],emb:'#2f5f8f',size:1.01,dress:'#efe7d6',dressSh:'#d6cbb3',scarf:'#2f5f8f'}],['obaid','عبيد','m',{robe:'#f7f3ea',head:'kumma',hw:['#f7f3ea','#2f5f8f']}]]},
  {id:'manjam',food:['tannour','خبز التنّور','hp',330,240,'sweets','#c99a5e','خبز سميك من التنّور، يُؤكل حارًا. يعيد ٣٣٠ من الصحة.'],
    craft:['copperband','سوار نحاس','acc','ring','#b87333',{atk:9,def:5},3200,'طرقه حدّاد المنجم من نحاس الجبل.'],stock:['harees','zaatar'],goods:['sweets','craft'],awn:[['#b87333','#f3ead8'],['#6a6d70','#e9c86a']],
    vendors:[['ghaliya','غالية','f',{mdl:'woman_mom',pat:['bands','#e9a860'],size:1.03,dress:'#8a4a2a',dressSh:'#6b3a20',scarf:'#1f1a1e'}],['said2','سعيد النحّاس','m',{robe:'#9a8a7a',head:'kumma',hw:['#f7f3ea','#b87333']}]]},
  {id:'abraj',food:['karak','شاي بالحليب','mp',140,260,'cup','#c9a87a','شاي ثقيل بالحليب والهيل. يعيد ١٤٠ من الطاقة.'],
    craft:['towerseal','خاتم الأبراج','acc','ring','#d9a23a',{wis:10,luk:6},3800,'عليه نقش الأبراج القديمة.'],stock:['shuwa','qahwa2'],goods:['sweets','craft'],awn:[['#d9a23a','#3a2a1c'],['#7a2f5a','#f3ead8']],
    vendors:[['asma','أسماء','f',{mdl:'woman_tripo',pat:['stripes','#e8b9cf'],size:.97,dress:'#7a2f5a',dressSh:'#5e2245',scarf:'#1f1a1e'}],['nasser2','ناصر الصائغ','m',{robe:'#efe7d6',hw:['#d9a23a','#7a2f5a','#f3ead8']}]]},
  {id:'dabab',food:['narjeel','جوز الهند','hp',500,330,'dates','#8a6a3a','من نخيل الساحل، ماؤه بارد ولبّه مشبع. يعيد ٥٠٠ من الصحة.'],
    craft:['mistcloak','وشاح الضباب','acc','scarf','#9fb4a8',{def:10,agi:6,hp:80},5200,'خفيف كالضباب، ويقي من المطر.'],stock:['shuwa','madhbi','luban2'],goods:['fruit','craft'],awn:[['#2f6b4f','#e9dcc0'],['#5f8a44','#f3ead8']],
    vendors:[['hind','هند','f',{mdl:'woman_tripo',pat:['flowers','#f6e3a0'],size:.96,dress:'#5f8a44',dressSh:'#46703a',scarf:'#2a2230'}],['ahmed2','أحمد','m',{age:'young',beard:null,robe:'#e9e2d2',head:'kumma',hw:['#f7f3ea','#2f6b4f']}]]},
  {id:'luban',food:['frankmilk','حليب اللبان','mp',190,340,'cup','#efe7d6','ماء مُنقع فيه لبان أبيض، كما يشربه أهل ظفار. يعيد ١٩٠ من الطاقة.'],
    craft:['censer','مبخرة فضة','acc','amulet','#c9d1d6',{wis:12,mp:40},5600,'تتصاعد منها رائحة اللبان كلما تحرّكت.'],stock:['madhbi','luban2'],goods:['scent','craft'],awn:[['#efe7d6','#8a6a3a'],['#c9a046','#3a2a1c']],
    vendors:[['salha','صالحة','f',{mdl:'woman_mom',pat:['diamonds','#f3ead8'],size:.98,dress:'#8a6a3a',dressSh:'#6b4f2a',scarf:'#1f1a1e'}],['ali2','علي','m',{age:'young',beard:null,robe:'#efe7d6',head:'kumma',hw:['#f7f3ea','#8a6a3a']}]]},
  {id:'rih',food:['mishkak','مشاكيك','hp',700,480,'dates','#8a3a2a','لحم مشوي على الفحم في أسياخ. يعيد ٧٠٠ من الصحة.'],
    craft:['windband','عصابة الريح','acc','scarf','#9aa6ae',{atk:14,agi:8},7600,'يربطها جنود الحصن على جباههم قبل المعركة.'],stock:['kabsa','kahwa3'],goods:['sweets','craft'],awn:[['#4a5a6a','#c9d1d6'],['#a8322a','#f3ead8']],
    vendors:[['aliya','عالية','f',{mdl:'woman_tripo',pat:['bands','#e9e2d2'],emb:'#c9d1d6',size:1.04,dress:'#4a5a6a',dressSh:'#34404c',scarf:'#a8322a'}],['hamad2','حمد','m',{age:'young',beard:null,robe:'#5a5a5a',head:'kumma',hw:['#f7f3ea','#4a5a6a']}]]},
  {id:'bayda',food:['saffronhalwa','حلوى الزعفران','hp',950,640,'sweets','#e0a020','حلوى ملكية بالزعفران والهيل. تعيد ٩٥٠ من الصحة.'],
    craft:['silverbrooch','بروش فضي','acc','gem','#e6e0d4',{def:12,wis:10,luk:8},9200,'صاغه كبير الصاغة من فضة المدينة البيضاء.'],stock:['kabsa','kahwa3','ambergris'],goods:['sweets','craft'],awn:[['#efe7d6','#c9a046'],['#2f5f8f','#ffffff']],
    vendors:[['shamma','شمّة','f',{mdl:'woman_mom',pat:['flowers','#2f5f8f'],emb:'#2f5f8f',size:1.01,dress:'#efe7d6',dressSh:'#d6cbb3',scarf:'#2f5f8f'}],['yousef','يوسف','m',{robe:'#ffffff',hw:['#c9a046','#ffffff','#2f5f8f']}]]},
];
TOWNS.forEach(T=>{
  const [fid,fname,use,amount,fprice,ficon,fcol,fdesc]=T.food,[cid,cname,slot,cicon,ccol,stats,cprice,cdesc]=T.craft;
  ITEMS[fid]={name:fname,use,amount,icon:ficon,col:fcol,price:fprice,desc:fdesc};
  ITEMS[cid]={name:cname,slot,icon:cicon,col:ccol,stats,price:cprice,desc:cdesc};
});

/* =========================================================
   FESTIVALS: five of them, each in its own town every ten days
   ========================================================= */
const FESTS=[
  {id:'rose',town:'sidr',off:3,name:'مهرجان الورد',bunt:['#e98aa8','#f3ead8','#a8322a'],petals:'#f3a5c0',gift:'rosegarland',
    host:['umward','أم ورد','f',{mdl:'woman_tripo',pat:['flowers','#fff4ee'],emb:'#ffffff',size:.98,dress:'#e98aa8',dressSh:'#c96a88',scarf:'#5a3a6e'}],
    lines:['أهلًا بكم في مهرجان الورد! اليوم نقطف ورد الجبل ونقطّر ماءه.','خذوا هذا الإكليل، من أول ورد تفتّح هذا الصباح.']},
  {id:'boats',town:'qurm',off:5,name:'مهرجان القوارب',bunt:['#2f5f8f','#f3ead8','#e9c86a'],gift:'boatcharm',
    host:['nakhoda2','النوخذة راشد','m',{robe:'#f7f3ea',head:'kumma',hw:['#f7f3ea','#2f5f8f']}],
    lines:['اليوم نحتفل بالقوارب! كل صياد زيّن قاربه بالأعلام.','هذي تعويذة البحارة، علّقوها ولا تخافون الموج.']},
  {id:'lanterns',town:'abraj',off:7,name:'مهرجان الفوانيس',bunt:['#d9a23a','#7a2f5a','#f3ead8'],gift:'lanternring',
    host:['sitra','ستره','f',{mdl:'woman_mom',pat:['flowers','#7a2f5a'],emb:'#7a2f5a',size:1.0,dress:'#d9a23a',dressSh:'#b07a1a',scarf:'#3a2a1c'}],
    lines:['انتظروا الليل! حين تغيب الشمس تُضاء فوانيس الأبراج كلها.','هذا خاتم الفانوس. نوره صغير، لكنه لا ينطفئ.']},
  {id:'kharif',town:'dabab',off:9,name:'مهرجان الخريف',bunt:['#5f8a44','#e9dcc0','#2f6b4f'],petals:'#cfe6c0',gift:'kharifleaf',
    host:['salim3','سالم الشاعر','m',{robe:'#e9e2d2',hw:['#2f6b4f','#e9c86a','#f3ead8']}],
    lines:['جاء الخريف، واخضرّت الجبال، ونزل الرذاذ!','في الخريف نلقي الشعر تحت المطر. وهذي ورقة خضراء، تذكار منّا.']},
  {id:'peace',town:'bayda',off:1,name:'عيد الصلح',need:'c9boss',bunt:['#efe7d6','#c9a046','#2f5f8f'],petals:'#ffe9a8',gift:'peacebadge',
    host:['mubaraka','مباركة','f',{mdl:'woman_mom',pat:['diamonds','#c9a046'],size:1.03,dress:'#ffffff',dressSh:'#e6e0d4',scarf:'#c9a046'}],
    lines:['عيد الصلح! جاء أهل حصن الريح ضيوفًا علينا، كما يجيء الأخ إلى أخيه.','هذا وسام العيد. أنتما من صنع هذا الصلح.']},
];
Object.assign(ITEMS,{
  rosegarland:{name:'إكليل الورد',slot:'acc',icon:'leaf',col:'#e98aa8',stats:{luk:6,wis:4},price:0,desc:'تذكار من مهرجان الورد في حلّة السدر.'},
  boatcharm:{name:'تعويذة البحّارة',slot:'acc',icon:'amulet',col:'#2f5f8f',stats:{def:8,luk:6},price:0,desc:'تذكار من مهرجان القوارب في قرية القرم.'},
  lanternring:{name:'خاتم الفانوس',slot:'acc',icon:'ring',col:'#ffd36b',stats:{wis:12,mp:40},price:0,desc:'تذكار من مهرجان الفوانيس في مدينة الأبراج.'},
  kharifleaf:{name:'ورقة الخريف',slot:'acc',icon:'leaf',col:'#5f8a44',stats:{hp:140,agi:8},price:0,desc:'تذكار من مهرجان الخريف في عين الضباب.'},
  peacebadge:{name:'وسام الصلح',slot:'acc',icon:'gem',col:'#c9a046',stats:{atk:12,def:12,luk:10},price:0,desc:'تذكار من عيد الصلح في المدينة البيضاء.'},
});

/* =========================================================
   THE CALENDAR
   ========================================================= */
const TM_EVERY=4,FEST_EVERY=10;
const townIdx=id=>TOWNS.findIndex(T=>T.id===id);
const festOn=(F,d=dayNow())=>(d+F.off)%FEST_EVERY===0&&(!F.need||!!P.flags[F.need]);
const festOf=(town,d=dayNow())=>FESTS.find(F=>F.town===town&&festOn(F,d))||null;
const townMarketDay=(town,d=dayNow())=>{const i=townIdx(town);return i>=0&&((d+i)%TM_EVERY===0||!!festOf(town,d));};
const townMarketOpen=town=>{const h=hourNow();return townMarketDay(town)&&h>=7&&h<(festOf(town)?23:18);};
const townStallsUp=town=>{if(!TOWNS.some(T=>T.id===town))return false;const h=hourNow();return townMarketDay(town)&&h>=6.2&&h<(festOf(town)?23.5:18.5);};
function nextFest(){let best=null;for(const F of FESTS){if(F.need&&!P.flags[F.need])continue;const d=dayNow(),h=hourNow();let k=0;while(!festOn(F,d+k)||(k===0&&h>=23))k++;if(!best||k<best.k)best={F,k};}return best;}
function calendarLine(){
  const d=dayNow(),today=TOWNS.filter(T=>placeOpen({id:T.id})&&townMarketDay(T.id,d)).map(T=>AREAS[T.id].name);
  const fest=FESTS.filter(F=>festOn(F,d)&&placeOpen({id:F.town}));
  const nf=nextFest(),known=nf&&placeOpen({id:nf.F.town});
  return `${marketDay(d)?'سوق عين الوادي اليوم صباحًا. ':''}${today.length?`أسواق اليوم: ${today.join('، ')}.`:'لا أسواق في المدن اليوم.'}${fest.length?` واليوم ${fest.map(F=>`${F.name} في ${AREAS[F.town].name}`).join('، ')}!`:known&&nf.k>0?` المهرجان القادم: ${nf.F.name} ${nf.k===1?'غدًا':`بعد ${AR(nf.k)} أيام`}.`:''}`;
}
function placeBadge(id){
  if(id==='village')return marketDay()?' <em class="mk">سوق اليوم</em>':'';
  const f=festOf(id);if(f)return ` <em class="mk fest">${f.name}</em>`;
  return townMarketDay(id)?' <em class="mk">سوق اليوم</em>':'';
}

/* =========================================================
   WHERE THE STALLS GO: the clearest spots of each town square
   ========================================================= */
function clearSpots(sc,n,avoid,minGap){
  const pl=sc.area.plaza,out=[],obs=avoid.slice();
  for(const q of NPCS)if(q.home&&q.home.scene===sc.id)obs.push([q.home.x,q.home.y,44]);
  for(const f of sc.area.features||[])obs.push([f.x,f.y,(f.col||20)+34]);
  for(const l of sc.area.lamps||[])obs.push([l[0],l[1],30]);
  if(sc.area.arrive)obs.push([sc.area.arrive.x,sc.area.arrive.y,56]);
  if(sc.area.inn)obs.push([sc.area.inn.x,sc.area.inn.y,50]);
  const inHouse=(x,y)=>(sc.area.houses||[]).some(h=>x>h.x-36&&x<h.x+h.w+36&&y>h.base-h.wallH-50&&y<h.base+44);
  for(let k=0;k<n;k++){
    let best=null;
    for(let dy=-.75;dy<=.8;dy+=.08)for(let dx=-.85;dx<=.85;dx+=.06){
      if(dx*dx+dy*dy>.72)continue;const x=pl.x+dx*pl.rx,y=pl.y+dy*pl.ry;if(inHouse(x,y))continue;
      let s=Infinity;for(const [ox,oy,r] of obs)s=Math.min(s,Math.hypot(x-ox,y-oy)-r);
      for(const o of out)s=Math.min(s,Math.hypot(x-o.x,y-o.y)-minGap);
      s+=-Math.abs(dy)*6; // gently prefer the middle row of the square
      if(!best||s>best.s)best={x:Math.round(x),y:Math.round(y),s};
    }
    out.push(best);obs.push([best.x,best.y,40]);
  }
  return out;
}

/* =========================================================
   STALLS, SELLERS, HOSTS AND A FESTIVE CROWD
   ========================================================= */
const TSTALLS=[],TVEND=[];
const CROWD_LOOKS=[['f',{mdl:'woman_tripo',pat:['dots','#ffe3b0'],dress:'#c0392b',dressSh:'#922b20',scarf:'#1f1a1e'}],['m',{age:'young',beard:null,robe:'#e9e2d2',head:'kumma',hw:['#f7f3ea','#a9472a']}],['f',{dress:'#3fa3a0',dressSh:'#2c7a78',scarf:'#2a2230'},true],['m',{robe:'#d6cbb3',hw:['#2f5f8f','#e9c86a','#f3ead8']},true]];
const CROWD_LINES=[['يا سلام على هالزحمة! من زمان ما شفت المدينة كذا.'],['كل سنة وأنتم بخير!'],['أمي قالت لي ألعب هنا لين تخلص من السوق.'],['جيت من بعيد عشان المهرجان. يستاهل!']];
TOWNS.forEach(T=>{
  const sc=AREAS[T.id];if(!sc||!sc.area.plaza)return;
  const F=FESTS.find(f=>f.town===T.id);
  const spots=clearSpots(sc,F?2+1+3:2,[],110);
  ['food','craft'].forEach((kind,k)=>{
    const s={town:T.id,x:spots[k].x,y:spots[k].y+16,awn:T.awn[k],goods:T.goods[k],open:()=>townMarketOpen(T.id)};
    TSTALLS.push(s);
    const [vid,vname,g,o]=T.vendors[k],shopId=`tm_${T.id}_${kind}`;
    SHOP[shopId]=kind==='food'?{title:`بسطة ${vname}`,sub:`من خيرات ${sc.name}`,tabs:[['buy','شراء'],['sell','بيع']],stock:[T.food[0],...T.stock]}:{title:`بسطة ${vname}`,sub:`صنعة ${sc.name}`,tabs:[['buy','شراء'],['sell','بيع']],stock:[T.craft[0]]};
    const n=areaNpc(vid,vname,'none',s.x,s.y-16,LK(g,o),{shop:shopId,lines:kind==='food'?[`حيّاكم! هذا من خيرات ${sc.name}، ما تلقونه في مكان ثاني.`]:[`كل قطعة هنا صنعة يد من ${sc.name}.`]});
    n.home.scene='none';n.tm={town:T.id};TVEND.push(n);
  });
  if(F){
    const [hid,hname,g,o]=F.host,hs=spots[2];
    const h=areaNpc(hid,hname,'none',hs.x,hs.y,LK(g,o),{lines:F.lines,
      linesFn:()=>P.flags['fest_'+F.id]?[`${F.name} ما يكتمل إلا بكم. حيّاكم دائمًا.`]:F.lines,
      onSaid:()=>{if(P.flags['fest_'+F.id])return;P.flags['fest_'+F.id]=1;P.inv[F.gift]=(P.inv[F.gift]||0)+1;SFX.play('itemGet');$('menuDot').hidden=false;
        notify(`حصلتم على ${ITEMS[F.gift].name}<small>تذكار من ${F.name}</small>`,3.6);achUnlock('fest1');if(FESTS.every(f=>P.flags['fest_'+f.id]))achUnlock('fest5');saveGame();}});
    h.home.scene='none';h.tm={town:T.id,fest:F.id};TVEND.push(h);
    for(let c=0;c<3;c++){const p=spots[3+c],[cg,co,child]=CROWD_LOOKS[(c+F.off)%4];
      const q=areaNpc(`crowd_${F.id}${c}`,child?'طفل من المدينة':'من أهل المدينة','none',p.x,p.y,LK(cg,Object.assign({},co,child?{child:true}:{})),{lines:CROWD_LINES[(c+F.off)%4],dir:['left','right','down'][c%3]});
      q.home.scene='none';q.tm={town:T.id,fest:F.id};TVEND.push(q);}
  }
});
function tmSync(){
  for(const n of TVEND){
    const on=n.tm.fest?(festOf(n.tm.town)?.id===n.tm.fest&&townStallsUp(n.tm.town)):townMarketOpen(n.tm.town)&&WX.rain<.12;
    const sc=on?n.tm.town:'none';if(n.scene!==sc){n.scene=sc;n.home.scene=sc;n.x=n.home.x;n.y=n.home.y;}
  }
}

/* =========================================================
   HOOKS INTO THE WORLD: drawing, colliders, sounds, notices
   ========================================================= */
{const prevD=marketDrawables,prevC=marketColliders;
  marketDrawables=push=>{prevD(push);if(!scene.area)return;
    if(townStallsUp(scene.id))for(const s of TSTALLS)if(s.town===scene.id)push({y:s.y-2,x:s.x,draw:(g,t)=>drawStall(g,s,t)});
    const F=festOf(scene.id);if(F&&townStallsUp(scene.id))festDrawables(F,push);};
  marketColliders=list=>{prevC(list);if(!scene.area||!townStallsUp(scene.id))return;
    for(const s of TSTALLS)if(s.town===scene.id)list.push({t:'r',x:s.x-28,y:s.y-8,w:56,h:12,tag:'stall'});};}
function festPoles(sc){const pl=sc.area.plaza;return [[pl.x-pl.rx*.95,pl.y-pl.ry*.7],[pl.x+pl.rx*.95,pl.y-pl.ry*.7],[pl.x-pl.rx*.95,pl.y+pl.ry*.95],[pl.x+pl.rx*.95,pl.y+pl.ry*.95]].map(([x,y])=>[Math.round(x),Math.round(y)]);}
function festDrawables(F,push){
  const P4=festPoles(scene);
  P4.forEach(([x,y],i)=>push({y,x,draw:(g,t)=>{
    softShadow(g,x,y+2,6,2,.3);g.fillStyle='#6b4a2b';g.fillRect(x-1.5,y-70,3,70);g.fillStyle=F.bunt[0];circ(g,x,y-71,2.6);
    if(i%2)festString(g,P4[i-1][0],P4[i-1][1]-64,x,y-64,F,t);
  }}));
}
function festString(g,x0,y0,x1,y1,F,t){
  const n=Math.max(6,Math.round((x1-x0)/16)),sag=14;
  const pt=k=>{const u=k/n;return [x0+(x1-x0)*u,y0+(y1-y0)*u+Math.sin(u*Math.PI)*sag];};
  g.strokeStyle='rgba(60,40,24,.8)';g.lineWidth=.9;g.beginPath();for(let k=0;k<=n;k++){const [x,y]=pt(k);k?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();
  const night=nightAmount();
  for(let k=0;k<n;k++){const [ax,ay]=pt(k),[bx,by]=pt(k+1),mx=(ax+bx)/2,my=(ay+by)/2,sw=Math.sin(t*2.2+k)*1.2;
    g.fillStyle=F.bunt[k%F.bunt.length];g.beginPath();g.moveTo(ax+1,ay);g.lineTo(bx-1,by);g.lineTo(mx+sw,my+8);g.closePath();g.fill();
    if(night>.25&&k%2===0){const f=.8+.2*Math.sin(t*6+k);g.fillStyle='#ffd36b';circ(g,mx,my+1,1.8);glow(g,mx,my+1,14,'255,200,110',.5*night*f);}}
}
let tmChatT=1,tmWasScene='';
function townMarketTick(dt){
  tmSync();
  if(!scene.area||scene.area.kind!=='town'||state!=='play'){tmWasScene=scene.id;return;}
  const id=scene.id,F=festOf(id),open=townMarketOpen(id);
  if(id!==tmWasScene){tmWasScene=id;const key='tm'+id+dayNow();
    if(open&&!WX.told[key]){WX.told[key]=1;notify(F?`اليوم ${F.name}!<small>البسطات والاحتفال في ساحة ${scene.name}${F.need?'':''}</small>`:`اليوم يوم السوق في ${scene.name}<small>البسطات في الساحة حتى السادسة مساءً</small>`,3.6);}}
  if(!open||WX.rain>.12)return;
  const pl=scene.area.plaza,d=Math.hypot(hero.x-pl.x,(hero.y-pl.y)*1.2),vol=clamp(1-d/420,0,1)*(F?1:.7);
  if((tmChatT-=dt)<=0){tmChatT=(F?.35:.6)+Math.random()*1.2;if(vol>0)SFX.play('chatter',{pan:clamp((pl.x-hero.x)/240,-1,1),vol});}
}
/* rose petals and soft confetti drift over the square on festival days */
function drawFestAir(g){
  if(!scene.area||!fxOn())return;const F=festOf(scene.id);if(!F||!F.petals||!townStallsUp(scene.id))return;
  const pl=scene.area.plaza,t=time;g.fillStyle=F.petals;
  for(let i=0;i<26;i++){const k=(t*.07+i*.618)%1,x=pl.x-pl.rx*1.3+((i*97)%(pl.rx*2.6))+Math.sin(t*.9+i)*14,y=pl.y-pl.ry*1.6+k*pl.ry*3.2;
    g.globalAlpha=.85*Math.sin(k*Math.PI);g.save();g.translate(x,y);g.rotate(t*1.5+i);ell(g,0,0,2.2,1.2);g.fill();g.restore();}
  g.globalAlpha=1;
}
{const prevAir=drawAirFeel;drawAirFeel=g=>{prevAir(g);drawFestAir(g);};}

/* ---------- achievements ---------- */
ACH.push(
  {id:'fest1',name:'ضيف المهرجان',desc:'احضر أول مهرجان في المدن العشر وخذ تذكاره.',flag:true},
  {id:'fest5',name:'رفيق المهرجانات',desc:'احضر المهرجانات الخمسة كلها.',flag:true,prog:()=>[FESTS.filter(f=>P.flags['fest_'+f.id]).length,FESTS.length]},
);
