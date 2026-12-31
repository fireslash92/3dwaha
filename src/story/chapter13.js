// الفصل الثالث عشر: سوق الأحلام — القارب، والسوق العائم، والقوافل، والمزاد، وغرفة اللعب، وخزنة الذكريات، وتاجر الذكريات
'use strict';

Object.assign(BIOMES,{
  ghsouq:{base:['#3a3a6e','#323262','#44447c'],speck:['#8a8ad0','#ff9ad0','#ffe08a'],path:'#a8784a',pathEdge:'rgba(40,20,50,.55)',grass:'rgba(140,140,220,.35)',plank:true,plaza:'deck',board:'#b0804e',clean:true,tree:'gdead',rock:'pillar',bare:'shrub',step:'wood',music:'night',townMusic:'night',water:['#6a7ad0','#3a3a8a'],
    bt:{s0:'#1a1848',s1:'#c87ac0',r0:'#2a2660',r1:'#4a3a80',g0:'#6a5a9a',g1:'#3a3468',grass:'rgba(180,160,240,.35)'}},
  ghtoys:{base:['#7a4a5e','#6e4254','#865468'],speck:['#ffd86a','#6ad0c8','#ff8ac0'],path:'#e8c890',pathEdge:'rgba(70,30,50,.4)',grass:'rgba(230,150,170,.4)',tree:'pencil',rock:'coral',clean:true,step:'wood',music:'forest',townMusic:'night',water:['#6ab0e0','#3a6ab0'],
    bt:{s0:'#2a1840',s1:'#ff9a8a',r0:'#5a3060',r1:'#8a4a70',g0:'#b8788a',g1:'#6e4254',grass:'rgba(240,170,190,.35)'}},
  ghvault:{base:['#201a3a','#1b1632','#292248'],speck:['#8fe0ff','#ff9ad0','#ffe08a'],floor:['#4a4070','#403862'],wall:['#161228','#3a3060','#ff9ad0'],step:'stone',music:'fort',dark:true,crystal:'mushroom',
    bt:{s0:'#0e0a20',s1:'#5a3a80',r0:'#1a1434',r1:'#3a2a5a',g0:'#5a4a80',g1:'#241c40',grass:'rgba(255,170,220,.25)'}}});
const F13=k=>!!P.flags['m13_'+k],dreams=()=>P.inv.dream||0;
const payDream=n=>{if(dreams()<n)return false;P.inv.dream-=n;return true;};

/* =========================================================
   THE TOY BOXES: eight lids, four pairs
   ========================================================= */
const TOYS=['heart','flame','leaf','gem'],TOY_COL={heart:'#ff7aa8',flame:'#ffa040',leaf:'#6ad08a',gem:'#7ac0ff'},PAIR={order:null,open:[],done:{},t:0,miss:0};
function pairDeal(){const a=[...TOYS,...TOYS];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}PAIR.order=a;PAIR.open=[];PAIR.done={};PAIR.miss=0;}
const toyShown=k=>F13('pairs')||PAIR.done[k]||PAIR.open.includes(k),toyOf=k=>(PAIR.order||[...TOYS,...TOYS])[k];
function toyTouch(k){
  if(F13('pairs')){showToast('note','كل لعبة وجدت أختها',1.8);return;}if(!PAIR.order)pairDeal();resetMeter();
  if(PAIR.open.length>1)PAIR.open=[];if(toyShown(k)){SFX.play('blocked');return;}
  SFX.play('doorOpen');PAIR.open.push(k);PAIR.t=time;if(PAIR.open.length<2)return;
  const [a,b]=PAIR.open;if(toyOf(a)===toyOf(b)){PAIR.done[a]=PAIR.done[b]=1;PAIR.open=[];SFX.play('note',{f:392+110*Object.keys(PAIR.done).length/2,d:.15});
    if(Object.keys(PAIR.done).length>7){P.flags.m13_pairs=1;monSpark(16);SFX.play('fanfare');notify('تذكّرت مكان كل لعبة<small>استيقظ حارس صندوق اللعب. +١٦ شرر</small>',4.4);saveGame();}}
  else{PAIR.miss++;if(PAIR.miss===1)showToast('note','ليستا أختين. ستنغلقان بعد قليل<small>احفظ مكان كل لعبة، وافتح كل لعبة مع أختها</small>',3.2);}
}
const pairTick=()=>{if(PAIR.open.length>1&&time-PAIR.t>1.6){PAIR.open=[];SFX.play('tap');}};

/* =========================================================
   THE AUCTION: one jar, one rival with a full purse and a face that says too much
   ========================================================= */
const AUC={el:null,bid:0,mine:false,lim:0,calm:0,msg:''};
function aucOpen(){
  if(state!=='play')return;state='auction';resetInput();gameEl.classList.add('talking');
  AUC.lim=11+(Math.random()*8|0);AUC.bid=4;AUC.mine=false;AUC.calm=0;AUC.msg='الدلّال: «جرّة فيها تهويدة. لا يعرف أحد من غنّاها. نبدأ بأربعة أحلام!»';
  if(!AUC.el){AUC.el=document.createElement('div');AUC.el.id='auction';AUC.el.setAttribute('role','dialog');AUC.el.setAttribute('aria-label','المزاد');gameEl.appendChild(AUC.el);AUC.el.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled)aucPlay(b.dataset.a);});}
  SFX.play('crowd');aucDraw();AUC.el.hidden=false;
}
function aucDraw(over){
  const f=(AUC.lim-AUC.bid)/8,face=f>.9?'يعدّ أحلامه ويبتسم':f>.45?'يحكّ أذنه':f>.12?'يتصبّب عرقًا':'ينظر إلى الباب';
  AUC.el.innerHTML=`<div class="aucbox"><div class="auctop"><canvas width="150" height="150" data-af="ghthief"></canvas><div class="aucjar"><i></i><b>${AR(AUC.bid)}</b><small>${AUC.mine?'السعر لك':'السعر لأبي جيوب'}</small></div><canvas width="150" height="150" data-af="${P.mon.form}"></canvas></div>
    <p>${AUC.msg}</p><p class="muted">أبو جيوب ${face}. معك ${AR(dreams())} من الأحلام.</p>
    <div class="actions">${over?'<button type="button" class="btn" data-a="end">تمام</button>':`<button type="button" class="btn" data-a="1"${dreams()<AUC.bid+1?' disabled':''}>زِد ١</button><button type="button" class="btn" data-a="3"${dreams()<AUC.bid+3?' disabled':''}>زِد ٣</button><button type="button" class="btn ghost" data-a="yawn"${AUC.calm?' disabled':''}>تثاءب</button><button type="button" class="btn ghost" data-a="out">انسحب</button>`}</div></div>`;
  AUC.el.querySelectorAll('canvas').forEach(c=>monPortrait(c.getContext('2d'),150,c.dataset.af));const q=AUC.el.querySelector('button:not([disabled])');q&&q.focus({preventScroll:true});
}
function aucPlay(a){
  if(a==='end'){AUC.el.hidden=true;gameEl.classList.remove('talking');state='play';talkCooldown=.5;if(F13('song')&&!F13('mem2'))setTimeout(()=>memPlay(2),250);return;}
  if(a==='out'){SFX.play('cancel');AUC.msg='الدلّال: «بيعت لأبي جيوب!» …ثم يكتشف أبو جيوب أن محفظته مثقوبة، فتعود الجرّة إلى الطاولة. جرّب مرة أخرى.';return aucDraw(true);}
  if(a==='yawn'){AUC.calm=1;SFX.play('mystic');if(Math.random()<.65){AUC.lim=Math.max(AUC.bid,AUC.lim-3);AUC.msg='تتثاءب كأن الجرّة لا تهمك. أبو جيوب يشكّ: «هل هي مغشوشة؟»';}else{AUC.lim+=2;AUC.msg='تتثاءب… فيتثاءب بعدك، ويقول: «آه، إذًا هي تهويدة حقيقية!»';}return aucDraw();}
  AUC.bid+=+a;AUC.mine=true;SFX.play('coin');
  const jump=+a>1?1:0;if(AUC.bid+1>AUC.lim-jump){payDream(AUC.bid);P.flags.m13_song=1;SFX.play('fanfare');AUC.msg=`الدلّال: «واحد… اثنان… بيعت للضيف ذي المخالب مقابل ${dreamsN(AUC.bid)}!»`;saveGame();return aucDraw(true);}
  AUC.bid+=1+(AUC.lim-AUC.bid>5&&Math.random()<.4?1:0);AUC.mine=false;AUC.msg=['أبو جيوب: «وأزيد!»','أبو جيوب يرفع ذيله: «عليّ!»','أبو جيوب: «لن تأخذها مني أنت ومخالبك.»'][Math.random()*3|0];aucDraw();
}

/* =========================================================
   THE THREE MEMORIES
   ========================================================= */
const MEM={
  1:['ترفع الغطاء… رائحة قهوة. والدنيا لم تطلع شمسها بعد.','يدان تطحنان البنّ على مهل، كي لا يستيقظ أحد. لكنك مستيقظ. أنت دائمًا مستيقظ.','«ناصر؟ تعال يا صغير. اجلس هنا، وانفخ على النار معي.»','كنت تظن أن النار تشتعل لأنك نفخت. ولم تخبرك أمك يومًا أنها كانت مشتعلة.'],
  2:['من الجرّة صوت خافت، يعلو قليلًا قليلًا.','«نم يا ناصر، والوادي ينام… والعين تسقي، والنخل قيام.»','كانت تغنّيها حتى تنام هي قبلك، ثم تكمل أنت البيت الأخير وحدك.','كنت تغطيها بطرف اللحاف. نسيت هذا. كيف نسيت هذا؟'],
  3:['حصان بحجم كفّك. رجله الأمامية ملصقة مرتين.','نحتّه لك أمك من سعفة نخلة سقطت في العاصفة. قلت لها: «هذا ليس حصانًا، هذا ضبّ!» وضحكتما حتى آخر الليل.','وفي بطنه، بخط صغير: «لناصر. إذا ضعتَ، ارجع إلى العين.»']};
const MEMN={id:'m_memory',name:'ذكرى',x:0,y:0,portrait:'pool',noMeet:true,talked:0,lines:[],repeat:[],k:1,get linesFn(){return ()=>MEM[MEMN.k];},onSaid(){
  const k=MEMN.k;if(F13('mem'+k))return;P.flags['m13_mem'+k]=1;monSpark(8);SFX.play('levelUp');
  notify(`عادت إليك ذكرى<small>${['','قهوة الفجر','تهويدة أمك','الحصان الخشبي'][k]} · ${AR([1,2,3].filter(i=>F13('mem'+i)).length)} من ٣. +٨ شرر</small>`,4.4);saveGame();
  if(k===2)notify('مهمة: غرفة اللعب المنسية<small>شرق أرصفة الضباب</small>',4);if(k===3)notify('انفتحت خزنة الذكريات<small>خلف الخزانة الكبيرة في غرفة اللعب</small>',4.4);}};
function memPlay(k){if(state!=='play')return;MEMN.k=k;MEMN.x=hero.x;MEMN.y=hero.y-10;openDialog(MEMN);}

/* =========================================================
   THE PLACES
   ========================================================= */
AREAS.m_village.area.features.push({mon:true,kind:'dreamboat',x:250,y:800,col:0,r:86,on:()=>isMon()&&F13('told'),onAct:()=>{if(state!=='play')return;SFX.play('mystic');resetMeter();enterArea('m_souq',null,'up');}});
const stall=(x,y,v)=>({mon:true,kind:'dstall',x,y,v,col:34}),lantern=(x,y,v=0)=>({mon:true,kind:'lantpole',x,y,v,col:8}),bubble=(x,y,v=0,s=1)=>({mon:true,kind:'dbubble',x,y,v,s});
defineArea({id:'m_souq',name:'السوق العائم',kind:'town',biome:'ghsouq',W:1300,H:920,seed:401,twilight:.62,plaza:{x:650,y:470,rx:190,ry:112},
  paths:[{pts:[[650,920],[650,580]],w:64,boards:true},{pts:[[840,470],[1300,470]],w:60,boards:true},{pts:[[460,470],[180,470]],w:54,boards:true},{pts:[[650,360],[650,220]],w:54,boards:true},{pts:[[250,470],[250,250]],w:44,boards:true},{pts:[[1040,470],[1040,270]],w:44,boards:true},{pts:[[380,470],[380,690]],w:44,boards:true}],
  ponds:[{x:890,y:720,rx:150,ry:70,solid:true},{x:130,y:760,rx:110,ry:60,solid:true}],
  features:[stall(250,215,0),stall(430,290,1),stall(1040,232,2),stall(860,290,3),stall(380,740,4),stall(180,560,1),stall(1160,620,0),
    {mon:true,kind:'aucstage',x:650,y:180,col:0,r:104,onAct:()=>souqStage()},lantern(540,600),lantern(760,600,1),lantern(520,360,2),lantern(780,360),lantern(1150,400,1),lantern(330,400,2),lantern(560,820),lantern(740,820,2),
    bubble(480,200,0,1.3),bubble(960,610,1,1.6),bubble(1180,240,2,1.2),bubble(110,330,3,1.4),bubble(300,850,1,1.1),bubble(1010,840,0,1.8),
    {mon:true,kind:'dreamboat',x:650,y:872,col:0,r:0},heap('qa',1220,780,'bstone',6),heap('qb',90,250,'shroom',6),ember('q1',1230,150,5),ember('q2',470,860,5)],
  exits:[{edge:'s',x:650,y:920,r:46,to:'m_village',at:{x:330,y:800},dir:'right'},{edge:'e',x:1300,y:470,r:48,to:'m_quay',at:{x:60,y:520},dir:'right'}],
  keep:[[650,180,130],[650,470,215],[250,215,80],[430,290,80],[1040,232,80],[860,290,80],[380,740,80],[180,560,80],[1160,620,80]],density:6,rockShare:1,inn:{x:650,y:620},innName:'السوق العائم',arrive:{x:650,y:790,dir:'up'},mist:()=>.35});
defineArea({id:'m_quay',name:'أرصفة الضباب',kind:'field',biome:'ghsouq',W:1900,H:1080,seed:409,twilight:.7,
  paths:[{pts:[[0,520],[300,520],[520,340],[860,360],[1080,560],[1420,600],[1620,480],[1900,480]],w:62,boards:true},{pts:[[860,360],[900,170]],w:44,boards:true},{pts:[[1080,560],[980,800],[640,860]],w:46,boards:true},{pts:[[1420,600],[1500,860]],w:46,boards:true}],
  ponds:[{x:560,y:620,rx:200,ry:90,solid:true},{x:1300,y:300,rx:210,ry:90,solid:true},{x:1250,y:860,rx:140,ry:64,solid:true}],
  features:[lantern(300,450),lantern(640,280,1),lantern(960,440,2),lantern(1240,520),lantern(1520,470,1),lantern(1760,410,2),lantern(840,790,1),bubble(420,240,0,1.5),bubble(760,560,2,1.8),bubble(1130,250,1,1.6),bubble(1600,700,3,1.7),bubble(1760,900,0,1.4),bubble(260,820,2,1.6),
    {mon:true,kind:'wreck',x:560,y:610,col:0,s:1},{mon:true,kind:'wreck',x:1300,y:295,col:0,s:1.15},
    ember('y1',900,130,8),ember('y2',600,900,8),ember('y3',1530,900,8),ember('y4',330,300,7),ember('y5',1660,300,7),
    heap('ya',460,440,'dream',3),heap('yb',1010,860,'dream',3),heap('yc',1700,620,'dream',3),heap('yd',720,180,'bstone',8),heap('ye',1380,720,'bone',8),heap('yf',180,680,'reed',8),
    {kind:'chest',id:'m_quay',x:1800,y:240,loot:[['dreamtea',3],['dream',8]],col:12}],
  exits:[{edge:'w',x:0,y:520,r:50,to:'m_souq',at:{x:1240,y:470},dir:'left'},{edge:'e',x:1900,y:480,r:50,to:'m_toys',at:{x:70,y:520},dir:'right',need:'m13_mem2',block:'باب خشبي عالٍ كباب بيت كبير، وأنت صغير جدًا. من خلفه تهويدة لا تتذكر آخرها'}],
  keep:[[1800,240,60]],density:26,rockShare:.7,inn:{x:120,y:520},innName:'أرصفة الضباب',mist:()=>.4,
  enc:{groups:[['ghmoth'],['ghlant'],['ghthief'],['ghdrowse'],['ghmoth','ghmoth'],['ghlant','ghmoth'],['ghthief','ghthief'],['ghdrowse','ghlant'],['ghthief','ghmoth','ghmoth']]}});
const TOY_XY=[[640,360],[790,330],[940,330],[1090,360],[640,640],[790,680],[940,680],[1090,640]];
defineArea({id:'m_toys',name:'غرفة اللعب المنسية',kind:'field',biome:'ghtoys',W:1700,H:1020,seed:419,twilight:.36,plaza:{x:865,y:505,rx:330,ry:215},
  paths:[{pts:[[0,520],[540,510]],w:62},{pts:[[1190,505],[1480,430],[1480,330]],w:60},{pts:[[340,520],[330,780]],w:44},{pts:[[330,520],[380,250]],w:44}],
  features:TOY_XY.map(([x,y],k)=>({mon:true,kind:'toybox',x,y,v:k,col:20,r:52,on:()=>isMon(),onAct:()=>toyTouch(k)})).concat([
    {mon:true,kind:'wardrobe',x:1480,y:270,col:0,r:104,onAct:()=>{if(!F13('mem3')){SFX.play('blocked');showToast('note','خزانة أكبر من بيت، ومقبضها أعلى منك بكثير<small>صناديق اللعب في الوسط. وكل لعبة لها أخت</small>',3);return;}SFX.play('doorOpen');resetMeter();enterArea('m_vault1',null,'down');}},
    {mon:true,kind:'blocks',x:380,y:210,v:0,col:46},{mon:true,kind:'blocks',x:1290,y:820,v:1,col:46},{mon:true,kind:'topspin',x:520,y:820,v:0,col:26},{mon:true,kind:'topspin',x:1180,y:200,v:1,col:26},{mon:true,kind:'toyball',x:250,y:330,v:0,col:36},{mon:true,kind:'toyball',x:1500,y:720,v:1,col:36},{mon:true,kind:'toyball',x:760,y:890,v:2,col:36},
    {mon:true,kind:'ringtower',x:180,y:800,v:0,col:34},{mon:true,kind:'ringtower',x:1340,y:560,v:1,col:34},{mon:true,kind:'crayon',x:600,y:180,v:0,col:10},{mon:true,kind:'crayon',x:980,y:880,v:1,col:10},{mon:true,kind:'crayon',x:1600,y:560,v:2,col:10},{mon:true,kind:'drum',x:880,y:170,v:0,col:38},
    ember('o1',330,850,9),ember('o2',470,180,8),ember('o3',1590,850,9),ember('o4',1060,120,8),heap('oa',420,640,'nglass',8),heap('ob',1400,700,'dream',4),heap('oc',720,140,'moss',8),heap('od',1130,900,'shroom',10),
    {kind:'chest',id:'m_toys',x:110,y:250,loot:[['dreamtea',3],['nglass',8]],col:12}]),
  exits:[{edge:'w',x:0,y:520,r:50,to:'m_quay',at:{x:1840,y:480},dir:'left'}],quiet:[[865,505,300],[1480,300,130]],
  keep:[[865,505,360],[1480,280,190],[110,250,50]],density:0,rockShare:0,inn:{x:120,y:520},innName:'غرفة اللعب المنسية',mist:()=>0,
  enc:{groups:[['ghtoy'],['ghtin'],['ghmarble'],['ghtin','ghtin'],['ghtoy','ghmoth'],['ghtin','ghdrowse'],['ghtoy','ghtoy']]}});
['m_vault1','m_vault2'].forEach((id,i)=>defineArea({id,name:['خزنة الذكريات','خزنة الذكريات، الرفّ الأخير'][i],kind:'dungeon',biome:'ghvault',W:1300,H:920,seed:[431,443][i],rooms:7,
  enc:{groups:[['ghdrowse'],['ghthief','ghthief'],['ghtin','ghtin'],['ghmarble'],['ghdrowse','ghtin'],['ghmarble','ghdrowse'],['ghlant','ghlant']]},features:[],
  place(sc){const F=sc.area.features;
    F.push({kind:'stairsUp',x:sc.start.x,y:sc.start.y-20,to:i?'m_vault1':'m_toys',at:i?null:{x:1480,y:390},dir:'down'});
    if(!i)F.push({kind:'stairs',x:sc.end.x,y:sc.end.y-20,to:'m_vault2',at:null,dir:'down'});
    else F.push({kind:'heart',spr:'idol',x:sc.end.x,y:sc.end.y-10,col:26,onAct:()=>{if(P.flags.c13boss){showToast('note','الرفوف فارغة<small>وعلى الأرض قناع نحاسي ما زال يبتسم</small>',2.6);return;}startEncounter({types:['ghhoard'],boss:true});}});
    sc.mid.slice(0,3).forEach((m,k)=>{F.push(k===1?heap('w'+i+k,m.x+26,m.y,'dream',5):ember('w'+i+k,m.x+26,m.y,9));F.push(bubble(m.x-40,m.y-20,k,1));});
    if(sc.mid[3])F.push({kind:'chest',id,x:sc.mid[3].x-26,y:sc.mid[3].y,loot:i?[['dreamtea',5],['dewcup',4]]:[['dreamtea',3],['dream',8]],col:12});
    sc.spawn={x:sc.start.x,y:sc.start.y+36};}}));
for(const id of ['m_souq','m_quay'])for(const f of AREAS[id].area.features)if(f.kind==='lantpole')AREAS[id].lights.push([f.x+20,f.y-30,96,1]);
AREAS.m_vault2.area.features[0].at={x:AREAS.m_vault1.end.x,y:AREAS.m_vault1.end.y+30};

/* =========================================================
   THE PEOPLE OF THE MARKET
   ========================================================= */
const GHAF_1=['أهلًا، أهلًا! امشِ على الخشب، لا على الضباب. الضباب لا يحمل أحدًا إلا من كان خفيف الضمير.','أنا غفوة، دليل السوق. هنا لا نقبل الذهب. الذهب ثقيل، والسوق عائم.','نبيع ونشتري بالأحلام. نصف حلم، ربع حلم، حلم بأوله بلا آخر… كله يمشي.','تبحث عن طفولتك؟ آه. رأيتها. ثلاث جرار على دكّان درّاجة. بضاعة نادرة، يا صديقي. لا تتأخر.'];
const DARRA_1=['ثلاث جرار من صاحب واحد! قهوة فجر، وتهويدة، وحصان خشبي.','الأولى بعشرة أحلام. الثانية ذهبت إلى المزاد. والثالثة… هربت. نعم، هربت. عادت إلى غرفة اللعب.','ليس معك أحلام؟ أحد ما في قريتك يعرف كيف يمشي في الضباب. ابنوا مرفأ، وأرسلوا القوافل. القرى كلها جائعة لشيء عند غيرها.'];
const DARRA_2=['عشرة أحلام؟ معدودة، طازجة، واحد منها فيه بحر. ممتاز.','خذ جرّتك. وافتحها وأنت جالس. الذين يفتحونها واقفين… يجلسون.'];
const DARRA=areaNpc('m_darra','درّاجة','m_souq',430,352,MO('ghlant',.72),{dir:'down',
  linesFn:()=>!F13('souq')?['أهلًا يا زبون. كلّم غفوة أولًا، هي تعرّف الوجوه الجديدة.']:!F13('shop')?DARRA_1:!F13('mem1')?(dreams()>=10?DARRA_2:[`الجرّة الأولى بعشرة أحلام، ومعك ${AR(dreams())}. الأسعار لا تنام، حتى في سوق الأحلام.`,'ابنِ مرفأ القوافل في قريتك، وأرسل وحشًا بحمولة. أو اقطف الأحلام من أرصفة الضباب شرقًا.']):P.flags.c13boss?['الجرار كلها رجعت إلى أصحابها. أبيع الآن جرارًا فارغة. الإقبال كبير!','يقولون: نملؤها نحن.']:!F13('mem2')?['الجرّة الثانية على منصّة المزاد، شمال الساحة. احذر أبا جيوب. جيوبه كثيرة، لكن وجهه لا يعرف الكذب.']:['الثالثة في غرفة اللعب، بعد أرصفة الضباب. لا تشترِها. العب معها.'],
  mark:()=>!isMon()||!F13('souq')?null:!F13('shop')||!F13('mem1')&&dreams()>=10?'!':null,
  onSaid(l){if(l===DARRA_1&&!F13('shop')){P.flags.m13_shop=1;P.flags.m13_port=1;P.inv.dream=dreams()+2;SFX.play('quest');openCard('التجارة','قوافل بين القرى','ابنِ مرفأ القوافل في قريتك، وأرسل وحوشًا من القطيع بالمواد.<br>كل قرية تشتهي شيئًا مختلفًا كل يوم، وتدفع بالأحلام.',()=>{notify('مبنى جديد: مرفأ القوافل<small>في جنوب غرب قريتك، قرب القارب</small>',4.4);notify('صفحة جديدة في «الغريزة»: التجارة<small>ومنها دكّان الأحلام أيضًا</small>',4);});}
    else if(l===DARRA_2&&!F13('paid')&&payDream(10)){P.flags.m13_paid=1;SFX.play('coin');setTimeout(()=>memPlay(1),300);}
    else if(F13('paid')&&!F13('mem1'))setTimeout(()=>memPlay(1),300);}});
const GHAFWA=areaNpc('m_ghafwa','غفوة','m_souq',590,660,MO('ghmoth',.7),{dir:'right',
  linesFn:()=>!F13('souq')?GHAF_1:P.flags.c13boss?(F13('gave')?['التاجر يكنس الساحة منذ الفجر. سألته لماذا. قال: «هذه أول ذكرى لي، أريدها نظيفة.»']:['هدأ السوق. لا أحد يشتري الذكريات الآن. صرنا نبيع الشاي.']):['دكّان درّاجة في الشمال الغربي، والمزاد في الشمال، والأرصفة شرقًا.','إن احترت، فاتبع الفوانيس الوردية. وإن ضعت، فأنت في المكان الصحيح.'],
  mark:()=>isMon()&&F13('told')&&!F13('souq')?'!':null,onSaid(l){if(l!==GHAF_1||F13('souq'))return;P.flags.m13_souq=1;SFX.play('quest');notify('مهمة: ثلاث جرار من طفولتك<small>كلّم درّاجة في الدكّان الشمالي الغربي</small>',4.4);}});
const JOYOB_1=['أبو جيوب؟ هذا أنا. لا تنظر إلى جيوبي. عددها سبعة عشر، وكلها فارغة… أقصد، ممتلئة!'];
const VILLAGERS_13=[
  areaNpc('m_dallal','الدلّال','m_souq',770,250,MO('ghcrow',.8),{dir:'left',linesFn:()=>F13('mem2')?['بيعت، بيعت، بيعت! آه، انتهى المزاد؟ عادة قديمة.']:['من يزيد؟ من يزيد؟ المزاد على المنصّة. قف أمامها وارفع مخلبك.','نصيحة مجانية، وهي آخر شيء مجاني هنا: راقب وجه خصمك، لا الجرّة.']}),
  areaNpc('m_joyob','أبو جيوب','m_souq',560,262,MO('ghthief',.72),{dir:'right',linesFn:()=>F13('mem2')?['أخذتَ التهويدة. كنت أريدها لأني لا أنام.','هل… هل تغنّيها لي مرة؟ بصوت منخفض، عندي سمعة.']:JOYOB_1}),
  areaNpc('m_wasan','وسن','m_souq',980,420,MO('ghdrowse',.78),{dir:'down',linesFn:()=>['أبيع شاي الأحلام وخرزًا لا يباع في مكان آخر.','افتح صفحة «التجارة» وستجد دكّاني كله.'],onSaid(){if(F13('shop'))setTimeout(()=>{if(state==='play')openMenu('trade');},200);}}),
  areaNpc('m_safeeh','عريف صفيح','m_souq',1190,520,MO('ghtin',.62),{dir:'left',linesFn:()=>P.flags.c13boss?['انتهت نوبتي! …ماذا يفعل الناس بعد النوبة؟']:['الأرصفة شرقًا، وفيها نشّالون. وبعدها باب غرفة اللعب.','أنا من هناك. كنت على الرفّ الثالث. المنظر كان جميلًا.','تاجر الذكريات يسكن خلف الخزانة. يشتري منك ما تحتاجه في لحظة تحتاجه. لا تبعه شيئًا، ولن يسألك.']}),
  areaNpc('m_mimsaha','ليلى الصغيرة','m_souq',800,560,MO('ghwisp',.7),{dir:'left',linesFn:()=>P.flags.c13boss?['رجع حلمي! كان عن قطة. الآن أتذكر لماذا كنت أضحك وأنا نائمة!']:['بعت حلمي بقطعة حلوى. الحلوى خلصت.','هل يمكن أن أشتريه؟ كم قطعة حلوى يساوي الآن؟']}),
  areaNpc('m_hoard','التاجر بلا قناع','m_souq',330,560,MO('ghhoard',.5),{dir:'right',shown:()=>isMon()&&F13('gave')&&F13('end'),lines:['طلبت من ليلى أن تحكي لي حلمها. لم أشتره. سمعته فقط.','هل تعرف أن الضحك بلا ثمن؟ أربعون سنة في السوق ولم يخبرني أحد.']}),
  areaNpc('m_guest_souq','مبعوثة السوق','m_village',330,690,MO('ghlant',.6),{dir:'left',shown:()=>isMon()&&!!monTreaty().souq,lines:['قريتكم لا تعوم. شعور غريب، لكنه مريح.','فتحت دكّانًا صغيرًا. أبيع الصباح الباكر.']})];
const TKING_1=['مفتاح ذهبي يدور ببطء. الحارس أعلى من نخلة، وفي عينيه خشب قديم.','«جمعت كل لعبة مع أختها. لا أحد فعل ذلك منذ كبرتم.»','«بقي سؤال واحد. هل ما زلت تعرف كيف تلعب؟ …أمسكني إن استطعت!»'];
const TOYKING=areaNpc('m_toyking','حارس صندوق اللعب','m_toys',865,500,MO('ghtoyking',1.5),{dir:'down',lines:TKING_1,shown:()=>isMon()&&F13('pairs')&&!F13('mem3'),mark:()=>'!',onSaid(){if(F13('mem3')||!F13('pairs'))return;if(F13('king')){setTimeout(()=>memPlay(3),300);return;}setTimeout(()=>{MON_RUN={kind:'cage',flag:'m13_king',after:()=>{monSpark(12);SFX.play('fanfare');memPlay(3);}};startEncounter({types:['ghtoyking'],arena:'mon'});},250);}});
function souqStage(){
  if(!F13('mem1')){SFX.play('blocked');showToast('note','المزاد يبدأ بعد قليل<small>الدلّال يعدّ الجرار. عُد حين تكون قد اشتريت جرّتك الأولى</small>',2.8);return;}
  if(F13('song')){if(!F13('mem2'))memPlay(2);else showToast('note','المنصّة فارغة، والدلّال ما زال يصيح',2);return;}
  if(dreams()<8){SFX.play('blocked');showToast('note',`معك ${AR(dreams())} من الأحلام<small>لا يدخل المزاد من معه أقل من ثمانية. أرسل قافلة، أو اجمع من الأرصفة</small>`,3.4);return;}aucOpen();}
LAZY_M.push(TOYKING,GHAFWA,DARRA,...VILLAGERS_13);
Object.assign(TOPICS,{
  m_ghafwa:[['من يصنع الأحلام؟',['لا أحد. تسقط من النائمين حين يتقلّبون. نحن نكنسها فقط.'],()=>F13('souq')],['من هو تاجر الذكريات؟',['كان أول من نزل إلى السوق. باع اسمه ليشتري رغيفًا، ثم لم يعرف كيف يتوقف.'],()=>F13('shop')]],
  m_darra:[['كيف حصلت على ذكرياتي؟',['من التاجر الكبير. يلمّ ما يسقط من الساقطين في الماء. وأنت سقطت سقوطًا ممتازًا.'],()=>F13('shop')]]});

/* ---------- what the Elder says before and after ---------- */
const HASA_13=['في الليل سمعتك تتكلم وأنت نائم. قلت: «انفخي معي.» من كنت تكلّم؟','…لا تتذكر. هذا ما خشيته. اسمك معك، وصوتك، وظلّك. لكن الذي قبل ذلك كله فارغ.','سهران رأى سوقًا يعوم في الضباب، يبيع ذكريات الأطفال في جرار. وعلى إحداها اسمك.','ورسا هذا الصباح قارب بلا ملّاح جنوب غرب القرية، وفيه فانوس مشتعل. أظنه ينتظرك.'];
const HASA_END13=['ما هذا في يدك؟ حصان؟ لا… ضبّ؟','ها ها! هذه أول مرة أراك تضحك وعيناك تضحكان معك.','اسمع يا بني. قوافلنا وصلت إلى ثلاث قرى. والقرى التي تتاجر لا تتحارب… إلا إذا جاع أحد.','وصل اليوم رسول من سهول الأنياب. ملكتهم جمعت القطعان كلها تحت راية واحدة.','نم الليلة جيدًا، ما دمت تتذكر التهويدة. الأيام القادمة تحتاج إلى قلب شجاع.'];
{const L0=ELDER.linesFn,M0=ELDER.mark,S0=ELDER.onSaid,E=()=>!!P.flags.m12_end;
  ELDER.linesFn=()=>!E()?L0():!F13('told')?HASA_13:P.flags.c13boss?(F13('end')?['أهل القرية يطلبون مني أن أغنّي التهويدة كل ليلة. صوتي حجر، لكنهم ينامون.','حين تستعد، نتكلم عن ملكة الأنياب.']:HASA_END13):['القارب جنوب غرب القرية. اركب، وسيعرف الطريق.',F13('port')?'ومرفأ القوافل قربه. وحش واحد بحمولة يعود بما لا تعود به عشر معارك.':'لا تشترِ أول ما تراه. السوق يعرف المستعجل من مشيته.'];
  ELDER.mark=()=>!E()?M0():isMon()&&(!F13('told')||P.flags.c13boss&&!F13('end'))?'!':null;
  ELDER.onSaid=l=>{
    if(l===HASA_13&&!F13('told')){P.flags.m13_told=1;SFX.play('quest');openCard('الفصل الثالث عشر','سوق الأحلام','فوق الضباب سوق لا يرسو في مكان مرتين.<br>وفيه من يبيع قهوة أمك في جرّة.',()=>notify('مهمة: اركب القارب<small>جنوب غرب قرية المنسيّين</small>',4.4));}
    else if(l===HASA_END13&&!F13('end')){P.flags.m13_end=1;monSpark(28);SFX.play('fanfare');notify('+٢٨ شرر<small>يتبع: الفصل الرابع عشر، حرب القطعان</small>',4.6);}
    else S0(l);};
  const tw=VILLAGERS_M.find(n=>n.id==='m_twig'),T0=tw.linesFn;tw.linesFn=()=>P.flags.c13boss?['هل كنتَ صغيرًا مثلي؟ حقًا؟ ومن كان يحملك؟','…أريد أن أنحت حصانًا أنا أيضًا. من غصني الثاني، هو لا يمانع.']:T0();}

REPLIES[HASA_13[0]]=[['hero','لا أعرف. كان هناك دخان… وشيء دافئ.']];
REPLIES[GHAF_1[2]]=[['hero','أبحث عن شيء ضاع مني. لا أعرف حتى ما هو.']];
REPLIES[MEM[1][2]]=[['hero','أمي…']];
REPLIES[MEM[3][2]]=[['hero','إلى العين. سأرجع يا أمي. أعدك.']];
REPLIES[HASA_END13[0]]=[['hero','حصان. أمي قالت إنه حصان.']];
const MIR_SOUQ=['الماء يهتزّ، ثم تظهر عائشة. بيدها دلّة، والبخار يصعد.','عائشة: «لا أعرف لماذا، صحوت اليوم قبل الفجر وصنعت قهوة. كأن أحدًا طلبها مني.»','ناصر: «انفخي على النار. بهدوء. تشتعل أحسن.»','عائشة تنفخ، وتضحك: «من علّمك هذا؟» — «أمي.» وتسكت، ثم تقول: «أول مرة تحكي لي عنها.»'];
const souqMirror=()=>P.flags.c13boss&&!F13('mir')?MIR_SOUQ:null;
function souqMirrorSaid(l){if(l!==MIR_SOUQ)return false;P.flags.m13_mir=1;monSpark(12);SFX.play('levelUp');notify('قهوة قبل الفجر<small>+١٢ شرر</small>',3.4);return true;}

/* =========================================================
   THE END OF THE CHAPTER
   ========================================================= */
function souqWon(){P.flags.c13boss=1;P.inv.mychild=1;P.inv.dream=dreams()+15;return F13('gave')?' من بين الجرار الطائرة تنزل واحدة ببطء، وتستقر في كفّك.':' ينشقّ الكيس من أسفله، وتتدحرج الجرار في كل اتجاه. واحدة منها تصطدم بقدمك وتقف.';}
function souqEnd(){monSkin();P.hp=null;P.mp=null;healPets();updateHud(false);
  openCard('الفصل الثالث عشر','«إذا ضعتَ، ارجع إلى العين»',(F13('gave')?'أعاد التاجر كل ما اشتراه، وبقي كيسه خفيفًا أول مرة.':'عادت الجرار إلى أصحابها، واختفى التاجر بين رفوفه الفارغة.')+'<br>وعادت إليك قهوة الفجر، والتهويدة، وضحكة أمك.<br>يتبع: الفصل الرابع عشر، حرب القطعان',
    ()=>{notify('ذاكرة ناصر<small>إن سقطت في معركة تذكّرتَ، فقمت مرة واحدة</small>',4.8);notify('عد إلى الشيخ حصى<small>وإلى بركة المرآة</small>',4);});}
const souqQuest=()=>[[F13('told'),'كلّم الشيخ حصى'],[F13('souq'),'اركب القارب إلى السوق العائم'],[F13('shop'),'كلّم درّاجة صاحبة الجرار'],[townLv('port'),'ابنِ مرفأ القوافل في قريتك'],[F13('trade'),'أرسل قافلة وانتظر عودتها'],[F13('mem1'),'اشترِ جرّة القهوة بعشرة أحلام'],[F13('mem2'),'اربح التهويدة في المزاد'],[F13('pairs'),'اجمع كل لعبة مع أختها في غرفة اللعب'],[F13('mem3'),'العب مع حارس الصندوق'],[P.flags.c13boss,'واجه تاجر الذكريات في خزنته'],[F13('end'),'عد إلى الشيخ حصى']];

/* ---------- in battle: what he buys, and what a memory is worth ---------- */
const SELL={skills:'قدراتك',defend:'تكوّرك',items:'زادك'};
async function souqBuy(e){
  if(e.turn%4!==2)return false;const k=Object.keys(SELL)[Math.random()*3|0];B.sold={k,n:3};SFX.play('coin');fx('flash',0,0);popup(B.hx,B.hy-80,'بيع!','#ffd86a');
  await say(`«اشتريتُ ${SELL[k]}! جولتان فقط، لا تقلق، السعر عادل.» ويرمي لك حلمًا واحدًا.`,1500);P.inv.dream=dreams()+1;return true;
}
const soldNow=k=>!!(B&&B.sold&&B.sold.n>0&&B.sold.k===k);
async function monRemember(id){
  if(id!=='hero'||!isMon()||!P.flags.c13boss||!B||B.recalled)return false;B.recalled=1;await say('كل شيء يظلم… ثم رائحة قهوة. «ناصر؟ قم يا صغير.»',1500);if(!B)return true;
  setHP('hero',Math.round(stat('hp')*.4));SFX.play('levelUp');fx('heal',B.hx,B.hy);healPop('hero',curHP());renderParty();await say('يتذكّر، فيقوم من جديد!',1000);return true;
}
