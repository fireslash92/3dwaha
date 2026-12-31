// الفصل الثاني عشر: ظلّ يمشي وحده — هضبة الظهيرة السوداء، ومخيّم الظُّلّة، والأخ الثاني، وليلة الظلال، والمزولة، وظلّ ناصر
'use strict';

Object.assign(BIOMES,{
  ghnoon:{base:['#c89a62','#b8884f','#d6ac74'],speck:['#e8c890','#8a5a34','#3a2440'],path:'#e6c896',pathEdge:'rgba(70,30,30,.4)',grass:'rgba(120,70,60,.4)',tree:'gdead',rock:'mesa',bare:'shrub',step:'sand',music:'desert',townMusic:'night',water:['#4a3a6a','#2a2040'],
    bt:{s0:'#2a1a34',s1:'#e08a4a',r0:'#5a3040',r1:'#8a4a40',g0:'#d0a068',g1:'#8a5a3a',grass:'rgba(110,60,60,.4)'}},
  ghumbra:{base:['#1c1628','#181222','#241c34'],speck:['#6a4a3a','#e8a04a','#0e0a16'],floor:['#4a3a48','#403242'],wall:['#120e1a','#3a2a3c','#e8a04a'],step:'stone',music:'fort',dark:true,crystal:'mushroom',
    bt:{s0:'#0c0812',s1:'#5a3040',r0:'#1a1222',r1:'#3a2434',g0:'#5a4450',g1:'#241a2c',grass:'rgba(230,160,90,.25)'}}});
const F12=k=>!!P.flags['m12_'+k];

/* =========================================================
   THE HEAT: out in the open it climbs, in any shade it falls
   ========================================================= */
const HEAT={v:0,t:0,el:null};
const shadeAt=(x,y)=>(scene.area.features||[]).some(f=>f.sh&&Math.hypot(x-f.x,(y-f.y)*1.25)<f.sh);
function heatTick(){
  const on=!!(isMon()&&scene.area&&scene.area.heat&&!P.flags.c12boss),dt=Math.min(.1,Math.max(0,time-HEAT.t));HEAT.t=time;
  if(!HEAT.el){HEAT.el=document.createElement('div');HEAT.el.id='heat';HEAT.el.hidden=true;HEAT.el.innerHTML='<b>اللفح</b><i><u></u></i><small></small>';gameEl.appendChild(HEAT.el);}
  const show=on&&state==='play';if(HEAT.el.hidden===show)HEAT.el.hidden=!show;if(!on){HEAT.v=0;return;}if(state!=='play')return;
  const cool=shadeAt(hero.x,hero.y);HEAT.v=clamp(HEAT.v+(cool?-dt/1.4:dt/(P.inv.parasol?17:9.5)),0,1);
  HEAT.el.classList.toggle('cool',cool);HEAT.el.classList.toggle('hot',HEAT.v>.7);HEAT.el.querySelector('u').style.width=(HEAT.v*100).toFixed(0)+'%';HEAT.el.lastChild.textContent=cool?'أنت في الظلّ':HEAT.v>.7?'اقترب من ظلّ!':'';
  if(HEAT.v>=1){HEAT.v=.5;setHP('hero',Math.max(1,curHP()-Math.round(stat('hp')*.12)));SFX.play('hurt');updateHud(false);showToast('note','لفحتك الظهيرة السوداء<small>نقصت صحتك. قف تحت أي مظلّة حتى يبرد جلدك</small>',2.6);}
}
const awning=(x,y,v=0,s=1)=>({mon:true,kind:'awning',x,y,v,s,sh:88*s}),spire=(x,y,s=1)=>({mon:true,kind:'spire',x,y,s,col:15*s});

/* =========================================================
   THE THREE SHADOWS OF THE GREAT DIAL
   each turns an eighth; the first drags the second along, the second drags the third
   ========================================================= */
const DIAL_C=[900,470],DIAL_R=170,DIAL_P=[[-1,0],[.71,-.71],[.71,.71]].map(([a,b])=>({x:DIAL_C[0]+a*DIAL_R,y:DIAL_C[1]+b*DIAL_R})),DIAL_T=[0,3,5];
const DIAL={a:[6,6,0]};
const dialOk=k=>P.flags.m12_dial||DIAL.a[k]===DIAL_T[k];
function dialTurn(k){
  if(P.flags.m12_dial){showToast('note','التقت الظلال الثلاثة. الباب مفتوح',2);return;}
  resetMeter();SFX.play('push');for(const j of k<2?[k,k+1]:[2])DIAL.a[j]=(DIAL.a[j]+1)%8;
  DIAL_T.forEach((t,j)=>{if(DIAL.a[j]===t&&(j===k||j===k+1))SFX.play('note',{f:[392,494,587][j],d:.15});});
  if(DIAL_T.every((t,j)=>DIAL.a[j]===t)){P.flags.m12_dial=1;monSpark(14);SFX.play('fanfare');notify('التقت الظلال على القرص<small>انفتح باب جوف الظهيرة في الشمال. +١٤ شرر</small>',4.6);saveGame();}
  else if(!DIAL.told){DIAL.told=1;showToast('note','دار الظلّ… ودار معه جاره<small>اجعل الظلال الثلاثة تلتقي على القرص الأسود في الوسط</small>',3.4);}
}
const bigEnough=()=>Object.keys(P.mon.forms).some(id=>FORMS[id].tier>2);

/* =========================================================
   THE PLACES
   ========================================================= */
defineArea({id:'m_noon',name:'هضبة الظهيرة السوداء',kind:'field',biome:'ghnoon',W:1900,H:1100,seed:311,twilight:.12,heat:true,
  paths:[{pts:[[0,560],[240,560],[430,420],[720,440],[900,640],[1180,680],[1420,540],[1900,540]],w:60},{pts:[[720,440],[800,240],[1060,180]],w:42},{pts:[[900,640],[760,860]],w:42},{pts:[[1420,540],[1500,800]],w:42}],
  features:[awning(240,540,0,1.1),awning(470,400,1),awning(720,420,2,1.1),awning(900,620,0),awning(1170,660,1,1.1),awning(1420,520,2),awning(1660,530,0,1.1),awning(800,240,1,.95),awning(1050,170,2,1.05),awning(760,870,0,1.1),awning(1510,810,1,1.1),awning(1240,380,0),awning(330,820,2),
    spire(360,250,1.3),spire(600,640,1.1),spire(1010,420,1.4),spire(1330,860,1.2),spire(1640,300,1.4),spire(140,300,1),spire(1130,930,1.1),spire(1560,170,1),
    ember('n1',800,190,6),ember('n2',1090,130,6),ember('n3',700,920,6),ember('n4',1560,860,6),ember('n5',300,880,5),ember('n6',1280,350,5),
    heap('na',520,470,'nglass',4),heap('nb',1010,740,'nglass',4),heap('nc',1540,460,'nglass',4),heap('nd',1240,900,'bone',7),heap('ne',420,700,'bstone',7),heap('nf',930,300,'shroom',8),
    {kind:'chest',id:'m_noon',x:1700,y:900,loot:[['reedtea',3],['nglass',4]],col:12}],
  exits:[{edge:'w',x:0,y:560,r:50,to:'m_bones',at:{x:1640,y:500},dir:'left'},{edge:'e',x:1900,y:540,r:50,to:'m_shade',at:{x:60,y:440},dir:'right'}],
  keep:[[1700,900,60],[640,360,70],[1120,560,80]],density:40,rockShare:.7,inn:{x:120,y:560},innName:'هضبة الظهيرة السوداء',mist:()=>.08,
  enc:{groups:[['ghsunliz'],['ghscarab'],['ghvult'],['ghnoonsc'],['ghcamel'],['ghsunliz','ghsunliz'],['ghscarab','ghvult'],['ghnoonsc','ghsunliz'],['ghcamel','ghscarab']]}});
defineArea({id:'m_shade',name:'مخيّم الظُّلّة',kind:'town',biome:'ghnoon',W:1100,H:840,seed:323,twilight:.34,plaza:{x:550,y:440,rx:150,ry:90},
  paths:[{pts:[[0,440],[400,440]],w:52},{pts:[[700,440],[1100,440]],w:52},{pts:[[550,350],[550,230]],w:42},{pts:[[550,530],[550,650]],w:42}],ponds:[{x:240,y:680,rx:120,ry:56,solid:true}],
  features:[{mon:true,kind:'bigshade',x:550,y:440,s:1},{mon:true,kind:'btent',x:360,y:250,col:48,v:0},{mon:true,kind:'btent',x:760,y:240,col:48,v:1},{mon:true,kind:'btent',x:800,y:660,col:48,v:2},{mon:true,kind:'btent',x:420,y:690,col:44,v:1},
    {mon:true,kind:'mirror',x:550,y:170,col:34,r:74,onAct:()=>openDialog(MIRROR)},spire(150,200,1.3),spire(960,170,1.4),spire(990,740,1.2),
    heap('sa',930,540,'nglass',5),heap('sb',140,560,'shroom',6),ember('s1',960,300,4),ember('s2',300,560,4)],
  exits:[{edge:'w',x:0,y:440,r:46,to:'m_noon',at:{x:1830,y:540},dir:'left'},{edge:'e',x:1100,y:440,r:46,to:'m_dial',at:{x:60,y:470},dir:'right',need:'m12_raid',block:'أم ظليل: المزولة لا تفتح لمن ترك أهله بلا حراسة. اتبعني أولًا'}],
  keep:[[360,250,90],[760,240,90],[800,660,90],[420,690,90],[550,170,90],[550,440,200]],density:12,rockShare:.8,inn:{x:550,y:560},innName:'مخيّم الظُّلّة',arrive:{x:550,y:560,dir:'up'},mist:()=>0});
defineArea({id:'m_dial',name:'ساحة المزولة',kind:'field',biome:'ghnoon',W:1500,H:960,seed:337,twilight:.16,heat:true,plaza:{x:900,y:470,rx:270,ry:220},
  paths:[{pts:[[0,470],[640,470]],w:58},{pts:[[900,250],[900,170]],w:60},{pts:[[1160,470],[1340,620]],w:42}],
  features:DIAL_P.map((p,k)=>({mon:true,kind:'gnomon',x:p.x,y:p.y,v:k,col:20,r:56,on:()=>isMon(),onAct:()=>dialTurn(k)})).concat([
    {mon:true,kind:'dialdisc',x:DIAL_C[0],y:DIAL_C[1],sh:62},
    {mon:true,kind:'sungate',x:900,y:160,col:0,r:92,onAct:()=>{if(!P.flags.m12_dial){SFX.play('blocked');showToast('note','باب بلا قفل، وعليه ثلاثة ظلال محفورة تلتقي في نقطة<small>المس الأعمدة الثلاثة في الساحة</small>',3.2);return;}
      if(!bigEnough()){SFX.play('blocked');showToast('note','الباب يقيس ظلّك… فيجده صغيرًا<small>تطوّر إلى هيئة من الدرجة الثالثة: المستوى ١٦ و٨٠ شرارة، من صفحة «الهيئة»</small>',4.4);return;}
      SFX.play('doorOpen');resetMeter();enterArea('m_umbra1',null,'down');}},
    awning(180,455,0,1.1),awning(430,460,1,1.05),awning(1340,640,2,1.1),awning(700,760,0,1.05),awning(1130,200,1),awning(640,250,2),
    spire(300,240,1.4),spire(520,720,1.2),spire(1300,300,1.5),spire(1150,820,1.2),ember('i1',1380,680,7),ember('i2',690,820,6),ember('i3',1300,200,6),
    heap('ia',560,380,'nglass',6),heap('ib',1240,560,'nglass',6),heap('ic',900,820,'bone',8)]),
  exits:[{edge:'w',x:0,y:470,r:50,to:'m_shade',at:{x:1040,y:440},dir:'left'}],quiet:[[900,470,270],[900,200,130]],
  keep:[[900,470,270],[900,180,190]],density:34,rockShare:.7,inn:{x:120,y:470},innName:'ساحة المزولة',mist:()=>.05,
  enc:{groups:[['ghlost'],['ghshwolf'],['ghdial'],['ghcamel','ghlost'],['ghnoonsc','ghvult'],['ghscarab','ghscarab'],['ghshwolf','ghlost']]}});
['m_umbra1','m_umbra2'].forEach((id,i)=>defineArea({id,name:['جوف الظهيرة','جوف الظهيرة، قاعة العصا'][i],kind:'dungeon',biome:'ghumbra',W:1280,H:900,seed:[353,367][i],rooms:7,
  enc:{groups:[['ghlost'],['ghshwolf'],['ghlost','ghlost'],['ghdial'],['ghshwolf','ghlost'],['ghdial','ghlost'],['ghshwolf','ghshwolf']]},features:[],
  place(sc){const F=sc.area.features;
    F.push({kind:'stairsUp',x:sc.start.x,y:sc.start.y-20,to:i?'m_umbra1':'m_dial',at:i?null:{x:900,y:260},dir:'down'});
    if(!i)F.push({kind:'stairs',x:sc.end.x,y:sc.end.y-20,to:'m_umbra2',at:null,dir:'down'});
    else F.push({kind:'heart',spr:'idol',x:sc.end.x,y:sc.end.y-10,col:26,onAct:()=>{if(P.flags.c12boss){showToast('note','القاعة فارغة<small>على الجدار أثر رجل كان واقفًا هنا طويلًا</small>',2.6);return;}startEncounter({types:['ghself'],boss:true});}});
    sc.mid.slice(0,3).forEach((m,k)=>F.push(k===1?heap('u'+i+k,m.x+26,m.y,'nglass',6):ember('u'+i+k,m.x+26,m.y,8)));
    if(sc.mid[3])F.push({kind:'chest',id,x:sc.mid[3].x-26,y:sc.mid[3].y,loot:i?[['reedtea',4],['dewcup',4]]:[['reedtea',3],['nglass',5]],col:12});
    sc.spawn={x:sc.start.x,y:sc.start.y+36};}}));
AREAS.m_umbra2.area.features[0].at={x:AREAS.m_umbra1.end.x,y:AREAS.m_umbra1.end.y+30};

/* =========================================================
   A MAN MADE OF SHADE, ALWAYS A LITTLE AHEAD
   ========================================================= */
const SEEN_1=['في آخر الدرب رجل بمصر وعصا، أسود من رأسه إلى قدميه. لا يلقي ظلًّا… لأنه ظلّ.','يلتفت نحوك. لا وجه له. لكنك تعرف هذه الالتفاتة.','ثم يمشي، ولا يترك على الرمل أثرًا.'];
const SEEN_2=['ظلّك جالس على حجر، يرسم بعصاه في الرمل: نافورة، وبنتًا، وبابًا مفتوحًا.','«لا تقترب. من يقترب مني يمشي فوقي.»','يضرب الأرض بعصاه، فينهض من الرمل ظلّان لا صاحب لهما!'];
const SEEN_3=['يقف عند باب المزولة ويده على الحجر.','«هنا كنت أطول ما أكون. قبل المغيب، حين لا يستعجل أحد.»','«إن كنت تريدني فادخل كبيرًا. لن أعود ظلًّا لضبّ.» ويمرّ من الباب المغلق كأنه دخان.'];
const shadeNpc=(id,sc,x,y,dir,l,shown,after)=>areaNpc(id,'ظلّ ناصر',sc,x,y,MO('ghself',.52),{dir,lines:l,shown,mark:()=>isMon()?'!':null,onSaid:after});
const SHADES=[
  shadeNpc('m_sh1','m_noon',640,390,'left',SEEN_1,()=>F12('told')&&!F12('c1'),()=>{if(F12('c1'))return;P.flags.m12_c1=1;SFX.play('mystic');notify('ظلّك يهرب شرقًا<small>امشِ من مظلّة إلى مظلّة، فالشمس السوداء تلفح من يقف تحتها طويلًا</small>',5);}),
  shadeNpc('m_sh2','m_noon',1120,560,'right',SEEN_2,()=>F12('camp')&&!F12('c2'),()=>{if(F12('c2'))return;setTimeout(()=>{MON_RUN={kind:'cage',flag:'m12_c2',after:()=>{monSpark(8);SFX.play('fanfare');notify('هرب مرة أخرى<small>عد إلى أم ظليل في مخيّم الظُّلّة. +٨ شرر</small>',4);}};startEncounter({types:['ghlost','ghlost'],arena:'mon'});},250);}),
  shadeNpc('m_sh3','m_dial',900,235,'down',SEEN_3,()=>F12('raid')&&!F12('c3'),()=>{if(F12('c3'))return;P.flags.m12_c3=1;SFX.play('mystic');notify('مهمة: افتح باب المزولة<small>أدر الأعمدة حتى تلتقي ظلالها، وتطوّر إلى الدرجة الثالثة</small>',5);})];

/* =========================================================
   THE CAMP OF SHADE
   ========================================================= */
const UMM_1=['ادخل الظُّلّة أولًا، ثم تكلّم. هنا لا يتكلم أحد وجلده يحترق.','أنا أم ظليل. حملت قوافل لم تعد تتذكر أنها مشت.','رأيت ظلًّا بمصر يمرّ من هنا كل ليلة. يسأل عن الطريق، ولا ينتظر الجواب.','خذ هذه المظلّة. نسجتها من ظلال من ناموا عندنا. إن رأيته فلا تركض خلفه. من يركض خلف ظلّه يتعب، ومن يمشي نحو النور يتبعه ظلّه.'];
const UMM_2=['أرسل عليك ظلالًا بلا أصحاب؟ إذًا هو خائف. الخائف وحده يحتاج إلى جيش.','اسمعني: وحش واحد أمام الشمس له ظلّ واحد. ووحشان متقاربان يصنع كل منهما للآخر ظلًّا.','لهذا نمشي هنا اثنين اثنين. خذ أخًا ثانيًا من قطيعك، وليمشِ على يسارك.','وهذا دحروج. يدحرج جمرته من الصباح ولم يصل إلى أي مكان. قال إنه يريد أن يصل معك.'];
const UMM_3=['بقي امتحان صغير. الجُعَلان التوأم عند المدخل لا يهزمهما من يقاتل وحده.','اتركوا رفيقيك يضربان الهدف نفسه، وانظر ماذا يحدث. مستعد؟'];
const UMM_4=['أحسنتم. والآن اسمع الريح… هذا جرس قريتكم.','الظلال التي سُرقت من أهلك لا تنام في الهضبة. تعود إلى بيوتها غاضبة. ارجع إليهم قبل أن تصل!'];
const DAHROOJ=()=>(P.pets||[]).some(p=>p.name==='دحروج');
const UMM=areaNpc('m_ummz','أم ظليل','m_shade',604,462,MO('ghcamel',1.04),{dir:'left',
  linesFn:()=>!F12('camp')?UMM_1:!F12('c2')?['ظلّك لم يبتعد. رأيته في وسط الهضبة، غرب هذا المكان، جالسًا على حجر.','امشِ إليه. لا تركض.']:!F12('duo')?UMM_2:!F12('trial')?UMM_3:!F12('raid')?UMM_4:P.flags.c12boss?(F12('one')?['مشيتما من هنا أمس جنبًا إلى جنب. لم أعرف أيكما يتبع الآخر.','هكذا يجب أن يكون.']:['صار لك ظلّ. والشمس السوداء صارت أهدأ قليلًا، هل لاحظت؟']):['المزولة شرقًا. ثلاثة أعمدة، ولكل عمود ظلّ عنيد.','الأول يجرّ الثاني، والثاني يجرّ الثالث. فابدأ بالأول، واترك الثالث للأخير.'],
  mark:()=>!isMon()?null:!F12('camp')||F12('c2')&&!F12('trial')||F12('trial')&&!F12('uhr')?'!':null,
  onSaid(l){
    if(l===UMM_1&&!F12('camp')){P.flags.m12_camp=1;P.inv.parasol=1;SFX.play('itemGet');notify('مظلّة أم ظليل<small>اللفح صار أبطأ بمرتين تقريبًا</small>',3.6);notify('مهمة: ابحث عن ظلّك<small>في وسط الهضبة، غرب المخيّم</small>',4);}
    else if(l===UMM_2&&!F12('duo')){P.flags.m12_duo=1;monSpark(8);if(!DAHROOJ())packAdd('ghscarab',Math.max(13,levelOf(P.xp)-2),'دحروج');SFX.play('fanfare');
      openCard('أخ ثانٍ','كتف بكتف','من الآن يقاتل معك وحشان من القطيع.<br>إن ضربا العدو نفسه في جولة واحدة اشتدت الضربة الثانية.',()=>{notify('انضم دحروج إلى القطيع<small>اختر رفيقيك من صفحة «القطيع»</small>',4);notify('مبنى جديد: خيمة الأخوين<small>في شمال شرق قريتك. زجاج الشمس وعظم</small>',4.4);});}
    else if(l===UMM_3&&!F12('trial'))setTimeout(()=>{MON_RUN={kind:'cage',flag:'m12_trial',after:()=>{monSpark(12);SFX.play('fanfare');notify('اجتزتم امتحان التوأم<small>+١٢ شرر. كلّم أم ظليل</small>',4);}};startEncounter({types:['ghscarab','ghscarab'],arena:'mon'});},250);
    else if(l===UMM_4&&!F12('uhr')){P.flags.m12_uhr=1;SFX.play('bossIntro');notify('مهمة: احمِ قريتك من الظلال<small>عد إلى الشيخ حصى في قرية المنسيّين</small>',4.8);}}});
const MRG=['عشر حبّات فطر؟ جافّة ومملّحة! خذ مكانها ثلاث قطع من زجاج الشمس.','لا تنظر من خلالها إلى الشمس. فعلتها مرة، وما زلت أرى نقطة.'];
const VILLAGERS_12=[
  areaNpc('m_ramda','رمضاء','m_shade',440,500,MO('ghsunliz',.86),{dir:'right',linesFn:()=>P.mon.glass===dayNow()?['بعتك كل ما عندي اليوم. الرمل يحتاج إلى ليلة ليذوب من جديد.']:(P.inv.shroom||0)>=10?MRG:['أبيع زجاج الشمس. ثلاث قطع بعشر حبّات فطر. لا أبيع بالدَّين، فالزبائن هنا يصيرون سرابًا.'],
    mark:()=>isMon()&&P.mon.glass!==dayNow()&&(P.inv.shroom||0)>=10?'?':null,onSaid(l){if(l!==MRG||P.mon.glass===dayNow()||(P.inv.shroom||0)<10)return;P.mon.glass=dayNow();P.inv.shroom-=10;P.inv.nglass=(P.inv.nglass||0)+3;SFX.play('itemGet');showToast('note','زجاج الشمس ×٣',2);}}),
  areaNpc('m_nuqta','نقطة','m_shade',690,500,MO('ghbat',.6),{dir:'left',linesFn:()=>P.flags.c12boss?['انظر! انظر تحتي! هذه النقطة الصغيرة ظلّي!','أسميته نُقيطة.']:['أطير فوق الرمل ولا يطير معي أحد. ظلّي ذهب مع رجل بمصر.','قال له: «تعال، عندنا لا يدوس أحد على أحد.» فذهب.']}),
  areaNpc('m_aqrab','عقرب الساعة','m_shade',860,520,MO('ghnoonsc',.78),{dir:'left',linesFn:()=>F12('dial')?['التقت الظلال! أخيرًا دقّت الظهيرة. كنت واقفًا على الثانية عشرة منذ… الثانية عشرة.']:['أنا عقرب الساعة. لا تضحك. كل من يمرّ يضحك.','ساعتنا في الشرق متوقفة. ثلاثة ظلال يجب أن تلتقي على قرص واحد.','العمود الغربي يجرّ جاره الشمالي، والشمالي يجرّ الجنوبي. والجنوبي لا يجرّ أحدًا، كسول مثلي.']}),
  areaNpc('m_sahran','سهران','m_shade',300,400,MO('ghvult',.72),{dir:'right',linesFn:()=>P.flags.c12boss?['نمت ليلة كاملة! حلمت بسوق. كل شيء فيه يُباع، حتى الأحلام.','استيقظت وجيبي فارغ. ولم يكن لي جيب من قبل.']:['لا ليل هنا. الشمس السوداء لا تغيب.','أنام واقفًا وعين واحدة مفتوحة، والأخرى تحسدها.']}),
  areaNpc('m_guest_noon','مبعوثة الظهيرة','m_village',1010,240,MO('ghcamel',.72),{dir:'left',shown:()=>isMon()&&!!monTreaty().noon,lines:['ماؤكم بارد. وظلّ ناركم يرقص. سأبقى حتى أملّ، ولن أملّ.']})];
LAZY_M.push(...SHADES,UMM,...VILLAGERS_12);
Object.assign(TOPICS,{
  m_ummz:[['لماذا الشمس سوداء؟',['لأن أحدًا نسي الغروب. حين لا يتذكر أحد كيف ينتهي النهار، لا ينتهي.'],()=>F12('camp')],['هل الظلال شريرة؟',['لا. حزينة. تحمل عن أصحابها الشمس عمرًا كاملًا، ثم يُقال: هذا مجرد ظلّ.'],()=>F12('c2')]],
  m_nuqta:[['ألا تخاف من الطيران هنا؟',['أخاف. لكن إن نزلت احترقت قدماي. فالخوف أبرد.']]]});

/* =========================================================
   THE NIGHT OF SHADOWS, AND WHAT THE ELDER SAYS BEFORE AND AFTER
   ========================================================= */
const HASA_12=['ناصر، قف بين النار والجدار. نعم، هكذا. انظر.','أنا حجر ولي ظلّ. ولمعة شرارة ولها ظلّ. وأنت… الضوء يمرّ منك كأنك باب مفتوح.','من لا ظلّ له يخفّ يومًا بعد يوم، حتى تحمله ريح صغيرة ولا يعود.','صيّاد من القرية رآه خلف سهل العظام، على هضبة الظهيرة السوداء. اذهب إليه قبل أن ينسى لمن هو.'];
const HASA_RAID=['وصلت في وقتك! انظر إلى الجدران…','ظلّ نقنوق، وظلّ شوكة، وظلّي أنا. نزلت كلها عن الجدران، ووقفت، وتنظر إلينا!','لا نريد أن نؤذيها. لكنها لا تسمع. أوقفها يا بني، وسيعود كل ظلّ إلى قدمي صاحبه!'];
const HASA_END12=['قف بين النار والجدار مرة أخرى.','…ها هو. طويل، وأعوج عند الكتف قليلًا، ويمسك عصا ليست في يدك.','يا بني، هذا ليس ظلّ وحش. هذا ظلّ رجل. الجدار لا يكذب: أنت ما زلت أنت.','والنار الكبرى صارت مستعدة لتبلغ أقصاها. أطعمها فقط.','وسهران النسر يحكي منذ أمس عن سوق يعوم في الضباب، يشتري الأحلام ويبيع الذكريات. رأى فيه لعبة خشب عليها اسمك.'];
{const L0=ELDER.linesFn,M0=ELDER.mark,S0=ELDER.onSaid,E=()=>!!P.flags.m11_end;
  const due=()=>E()&&(!F12('told')||F12('uhr')&&!F12('raid')||P.flags.c12boss&&!F12('end'));
  ELDER.linesFn=()=>!E()?L0():!F12('told')?HASA_12:P.flags.c12boss?(F12('end')?['كل من يمرّ يقف قليلًا وينظر إلى ظلّك على الجدار. صار أشهر منك.','حين تستعد، نتكلم عن السوق العائم.']:HASA_END12):F12('uhr')&&!F12('raid')?HASA_RAID:F12('raid')?['عادت الظلال إلى أقدام أصحابها. إلا ظلّك.','المزولة خلف مخيّم الظُّلّة. وادخلها كبيرًا، فالأبواب القديمة تقيس الناس.']:['شرق سهل العظام، ثم الهضبة. امشِ من ظلّ إلى ظلّ.'];
  ELDER.mark=()=>!E()?M0():isMon()&&due()?'!':null;
  ELDER.onSaid=l=>{
    if(l===HASA_12&&!F12('told')){P.flags.m12_told=1;SFX.play('quest');
      openCard('الفصل الثاني عشر','ظلّ يمشي وحده','خلف سهل العظام هضبة لا تغيب شمسها.<br>وعليها رجل بلا وجه، يمشي مشيتك.',()=>{notify('الهيئة الثالثة متاحة الآن<small>المستوى ١٦ و٨٠ شرارة، من صفحة «الهيئة»</small>',4.6);notify('مهمة: هضبة الظهيرة السوداء<small>من الطرف الشرقي لسهل العظام</small>',4);});}
    else if(l===HASA_RAID&&!F12('raid'))setTimeout(()=>startShadeNight(),250);
    else if(l===HASA_END12&&!F12('end')){P.flags.m12_end=1;monSpark(26);SFX.play('fanfare');notify('النار الكبرى تقدر أن تبلغ الدرجة الخامسة<small>+٢٦ شرر. رقِّها من صفحة «القرية»</small>',4.6);notify('يتبع: الفصل الثالث عشر، سوق الأحلام',4);}
    else S0(l);};
  const tw=VILLAGERS_M.find(n=>n.id==='m_twig'),T0=tw.linesFn;tw.linesFn=()=>P.flags.c12boss?['ظلّك وظلّي لعبا «من يصل أولًا» على الجدار. ظلّي غشّ.']:F12('told')&&!F12('raid')?['هل ترى شيئًا خلفي على الجدار؟ لا؟ …ولا أنا.']:T0();}
function startShadeNight(){if(state!=='play')return;P.hp=null;P.mp=null;healPets();MON_RUN={kind:'raid',i:0,w:[['ghlost','ghlost'],['ghshwolf','ghlost','ghlost'],['ghshwolf','ghdial','ghshwolf']],end(){P.flags.m12_raid=1;monSpark(16);SFX.play('fanfare');
    openCard('ليلة الظلال','عاد كل ظلّ إلى صاحبه','نامت الظلال عند أقدام أصحابها.<br>وعلى الجدار مكان فارغ واحد: مكانك.<br>+١٦ شرر.',()=>notify('مهمة: ساحة المزولة<small>شرق مخيّم الظُّلّة</small>',4));}};
  SFX.play('bossIntro');openCard('ليلة الظلال','الجدران تنهض','ثلاث موجات متتالية، ولا فرار.<br>بين كل موجة وأخرى ترد عليك النار نصف صحتك.',()=>raidWave());}

REPLIES[SEEN_1[1]]=[['hero','…أنا أعرفك.']];
REPLIES[SEEN_2[1]]=[['hero','لن أدوس عليك. أريد أن أتكلم فقط!']];
REPLIES[SEEN_3[2]]=[['hero','انتظر!']];
REPLIES[UMM_1[2]]=[['hero','هذا ظلّي. سقطتُ في الماء، وبقي هو على الحافة.']];
REPLIES[HASA_12[1]]=[['hero','لم أنتبه… كنت مشغولًا بصوتي.']];
REPLIES[HASA_END12[2]]=[['hero','كنت أخاف أن أنسى كيف كنت.']];
const MIR_SHADE=['الشمس تنزل خلف نافورة عين الوادي. وعلى حجرها يمتدّ ظلّ طويل… ولا أحد واقف هناك.','عائشة تنظر إلى الظلّ، ثم إلى الماء: «ناصر… هذا أنت؟»','ناصر: «ارفعي يدك.» ترفع يدها. وعلى الحجر يرفع الظلّ يده، ويضعها على ظلّ يدها.','عائشة: «دافئة.» وتبقى واقفة حتى تغيب الشمس كلها.'];
const noonMirror=()=>P.flags.c12boss&&!F12('mir')?MIR_SHADE:null;
function noonMirrorSaid(l){if(l===MIR_SHADE){P.flags.m12_mir=1;monSpark(12);SFX.play('levelUp');notify('لمستْ ظلّك<small>+١٢ شرر</small>',3.4);return true;}return false;}

/* =========================================================
   THE END OF THE CHAPTER
   ========================================================= */
function noonWon(){P.flags.c12boss=1;P.inv.myshade=1;P.inv.nglass=(P.inv.nglass||0)+10;P.inv.bone=(P.inv.bone||0)+8;
  return F12('one')?' لا يبقى في القاعة إلا أنت. وتحتك، لأول مرة منذ زمن، ظلّ.':' ينهار السواد على الأرض، ويزحف حتى يصل إلى قدميك، ويتمسك بهما.';}
function noonEnd(){monSkin();P.hp=null;P.mp=null;healPets();updateHud(false);
  openCard('الفصل الثاني عشر','«امشِ معي»',(F12('one')?'لم تمسك ظلّك. دعوته، فجاء.':'أمسكتَ ظلّك أخيرًا. ما زال يمشي خلفك صامتًا، لكنه يمشي.')+'<br>وغابت الشمس السوداء ساعةً، فنام أهل الهضبة.<br>يتبع: الفصل الثالث عشر، سوق الأحلام',
    ()=>{notify(`عاد ظلّك<small>يضرب بعدك أحيانًا من نفسه${F12('one')?'، وأكثر لأنه جاء راضيًا':''}</small>`,4.8);notify('عد إلى الشيخ حصى<small>وإلى بركة المرآة قبل المغيب</small>',4);});}
const noonQuest=()=>[[F12('told'),'كلّم الشيخ حصى'],[F12('c1'),'اعبر سهل العظام شرقًا إلى هضبة الظهيرة السوداء'],[F12('camp'),'اعثر على مخيّم الظُّلّة'],[F12('c2'),'ابحث عن ظلّك في وسط الهضبة'],[F12('duo'),'عد إلى أم ظليل'],[F12('trial'),'اجتز امتحان التوأم مع رفيقيك'],[F12('raid'),'احمِ القرية في ليلة الظلال'],[F12('dial'),'اجمع ظلال المزولة الثلاثة'],[P.mon&&bigEnough(),'تطوّر إلى هيئة من الدرجة الثالثة (المستوى ١٦ و٨٠ شرارة)'],[P.flags.c12boss,'واجه ظلّك في جوف الظهيرة'],[F12('end'),'عد إلى الشيخ حصى']];
