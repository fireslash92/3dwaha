// الفصل الخامس عشر: العين التي لا تنام — هضبة السهر وأشعتها الثلاثة، وأحلام عائشة التي يمشي فيها اللاعب بقدميها، وبرج السهر، والساهر
'use strict';

Object.assign(BIOMES,{
  ghnight:{base:['#2c3560','#262e56','#343f6e'],speck:['#8fa4e8','#ffe0a0','#5a6ab0'],path:'#7a86b8',pathEdge:'rgba(16,20,50,.55)',grass:'rgba(130,150,230,.45)',tree:'gdead',rock:'pillar',bare:'shrub',step:'stone',music:'night',townMusic:'night',water:['#5a78c8','#26346e'],
    bt:{s0:'#0a0e2a',s1:'#4a5ab0',r0:'#161c44',r1:'#2c3870',g0:'#4a5a98',g1:'#20284e',grass:'rgba(150,170,250,.35)'}},
  ghvigil:{base:['#1a2048','#161b3e','#222a58'],speck:['#ffd27a','#8fa4e8','#fff4de'],floor:['#3c4a88','#34407a'],wall:['#10163a','#2c3870','#ffd27a'],step:'stone',music:'fort',dark:true,crystal:'mushroom',
    bt:{s0:'#080b22',s1:'#5a5ab8',r0:'#121738',r1:'#2c3468',g0:'#4a5690',g1:'#1c2248',grass:'rgba(255,210,130,.25)'}},
  ghdream:{base:['#7a8ad8','#6e7ed0','#8a98e2'],speck:['#ffffff','#ffd0ec','#fff0b0'],path:'#f4e6ff',pathEdge:'rgba(120,90,190,.35)',grass:'rgba(255,220,245,.55)',tree:'puff',rock:'coral',clean:true,step:'grass',music:'night',townMusic:'night',water:['#ffd0ec','#a0b0ff']}});
const F15=k=>!!P.flags['m15_'+k],lamps15=()=>[1,2,3].filter(k=>F15('d'+k)).length;
// in her own dreams it is Aisha who walks
const asAisha=()=>isMon()&&!!(scene.area&&scene.area.aisha);

/* =========================================================
   THE THREE BEAMS: each dream that is dreamt puts one of them out
   ========================================================= */
const GAZE={v:0,t:0,el:null,free:0,was:false},BEAM_R=112,VIG=[1000,330];
const beamAt=(k,t)=>{const s=OPT.timing==='off'?.6:1;return [{x:520+Math.sin(t*.42*s)*400,y:690+Math.sin(t*.3*s+1)*330},{x:1480+Math.sin(t*.38*s+2)*410,y:690+Math.cos(t*.33*s)*330},{x:1000+Math.cos(t*.3*s)*560,y:860+Math.sin(t*.46*s+.5)*230}][k];};
const beamOn=k=>!F15('d'+(k+1)),hidden15=(x,y)=>(scene.area.features||[]).some(f=>f.hide&&Math.hypot(x-f.x,(y-f.y)*1.15)<f.hide);
function gazeTick(){
  const on=!!(isMon()&&scene.id==='m_vigil'&&lamps15()<3),dt=Math.min(.1,Math.max(0,time-GAZE.t));GAZE.t=time;
  if(!GAZE.el){GAZE.el=document.createElement('div');GAZE.el.id='gaze';GAZE.el.className='heat';GAZE.el.hidden=true;GAZE.el.innerHTML='<b>النظرة</b><i><u></u></i><small></small>';gameEl.appendChild(GAZE.el);}
  const lid=isMon()&&scene.id==='m_drm3'&&!F15('d3'),show=(on||lid)&&state==='play';if(GAZE.el.hidden===show)GAZE.el.hidden=!show;if(lid){const q=lidPhase(time);GAZE.el.classList.toggle('cool',q===0);GAZE.el.classList.toggle('hot',q>0);GAZE.el.firstChild.textContent='العين';GAZE.el.querySelector('u').style.width=(q*100).toFixed(0)+'%';GAZE.el.lastChild.textContent=q===0?'مغلقة، امشي':q<.9?'ترتجف، قفي!':'مفتوحة، لا تتحركي!';return;}
  if(!on){GAZE.v=0;return;}if(state!=='play')return;GAZE.el.firstChild.textContent='النظرة';
  if(GAZE.was){GAZE.was=false;GAZE.free=time+7;GAZE.v=0;}
  const hid=hidden15(hero.x,hero.y),lit=!hid&&time>GAZE.free&&[0,1,2].some(k=>{const b=beamAt(k,time);return beamOn(k)&&Math.hypot(hero.x-b.x,(hero.y-b.y)*1.2)<BEAM_R;});
  GAZE.v=clamp(GAZE.v+(lit?dt/1.5:-dt/2.2),0,1);
  GAZE.el.classList.toggle('cool',hid);GAZE.el.classList.toggle('hot',lit);GAZE.el.querySelector('u').style.width=(GAZE.v*100).toFixed(0)+'%';GAZE.el.lastChild.textContent=hid?'أنت مختبئ':lit?'اخرج من الضوء!':time<GAZE.free?'لا يراك الآن':'';
  if(lit&&!F15('lit')){P.flags.m15_lit=1;showToast('note','الضوء يراك<small>اخرج منه بسرعة، أو قف خلف جفن حجري حتى يمر</small>',3.4);}
  if(GAZE.v>=1){GAZE.was=true;GAZE.v=0;SFX.play('bossIntro');resetMeter();showToast('note','رآك الساهر!<small>أرسل عسسه إليك</small>',2.4);startEncounter({types:[['ghvhound','ghlash'],['ghvguard'],['ghowl','ghlash']][Math.random()*3|0]});}
}

/* =========================================================
   THE FIRST DREAM: a lullaby on five bells
   ========================================================= */
const BELLS=[[330,470],[440,350],[600,300],[760,350],[870,470]],BELL_F=[392,440,523,587,659],BELL_C=['#ff9ab8','#ffcf7a','#9ae0b0','#8fc8ff','#c8a0ff'];
const CHM={seq:[],n:0,got:0,t:0,show:-1,lit:-1,lt:0};
const bellLit=k=>F15('d1')&&state!=='fade'?false:CHM.lit===k&&time-CHM.lt<.5;
function bellRing(k){CHM.lit=k;CHM.lt=time;SFX.play('note',{f:BELL_F[k],d:0});}
function lullStart(){if(CHM.show>=0)return;CHM.n=CHM.n||3;const s=CHM.seq=[];while(s.length<CHM.n){const k=Math.random()*5|0;if(k!==s[s.length-1])s.push(k);}CHM.got=0;CHM.show=0;CHM.t=time+.7;showToast('note','استمعي…<small>ثم دقّي الأجراس بالترتيب نفسه</small>',2.2);}
function bellTouch(k){
  if(F15('d1')){bellRing(k);return;}if(CHM.show>=0)return;if(!CHM.seq.length){bellRing(k);showToast('note','جرس يعرف أغنية<small>المسي صندوق الموسيقى في الوسط لتسمعيها</small>',2.4);return;}
  bellRing(k);if(CHM.seq[CHM.got]!==k){CHM.got=0;CHM.miss=(CHM.miss||0)+1;SFX.play('cancel');showToast('note','ليست هذه النغمة<small>اسمعيها مرة أخرى من الصندوق</small>',2.2);CHM.seq=[];if(CHM.miss>3&&CHM.n>3)CHM.n--;return;}
  if(++CHM.got<CHM.seq.length)return;CHM.seq=[];
  if(CHM.n>=5){setTimeout(()=>dreamDone(1),900);return;}CHM.n++;SFX.play('quest');showToast('note','تذكّرت مقطعًا آخر<small>المسي الصندوق لتسمعي التالي</small>',2.4);
}
function lullTick(){if(CHM.show<0||scene.id!=='m_drm1'||state!=='play'||time<CHM.t)return;if(CHM.show>=CHM.seq.length){CHM.show=-1;return;}bellRing(CHM.seq[CHM.show++]);CHM.t=time+(OPT.timing==='off'?.95:.68);}

/* =========================================================
   THE SECOND DREAM: six fallen stars, and eyes that drift over the roofs
   ========================================================= */
const STAR15=[[200,250],[560,180],[960,240],[260,640],[700,520],[1040,700]],EYES15=[[330,420,170,60,.7],[640,330,190,90,-.6],[900,470,120,180,.55],[520,690,230,60,-.65],[980,560,90,150,.8]],SKY={got:{},hit:0};
const eye15=(k,t)=>{const [x,y,a,b,w]=EYES15[k],s=OPT.timing==='off'?.6:1;return {x:x+Math.cos(t*w*s+k*1.7)*a,y:y+Math.sin(t*w*s+k*1.7)*b};};
function skyTick(){
  if(scene.id!=='m_drm2'||state!=='play'||F15('d2'))return;
  STAR15.forEach(([x,y],k)=>{if(SKY.got[k]||Math.hypot(hero.x-x,hero.y-y)>30)return;SKY.got[k]=1;SFX.play('note',{f:523+k*70});const n=Object.keys(SKY.got).length;if(n<6)showToast('note',`نجمة في كفّك: ${AR(n)} من ٦`,1.4);else setTimeout(()=>dreamDone(2),600);});
  if(EYES15.some((_,k)=>{const e=eye15(k,time);return Math.hypot(hero.x-e.x,(hero.y-e.y)*1.15)<50;})&&time-SKY.hit>1.2){SKY.hit=time;SFX.play('cancel');hero.x=600;hero.y=800;hero.moving=false;snapCamera();resetTrail();showToast('note','رأتك عين، فاهتزّ الحلم<small>نجومك معك. حاولي من جديد</small>',2);}
}

/* =========================================================
   THE THIRD DREAM: walk while the great eye is shut
   ========================================================= */
const LID={back:0};
// 0 shut .. 1 open: shut for a while, a tremble as a warning, then wide open
const lidPhase=t=>{const sh=OPT.timing==='off'?3.6:2.3,q=t%(sh+2.1);return q<sh?0:q<sh+.7?(q-sh)/.7*.35:q<sh+1.9?1:Math.max(0,1-(q-sh-1.9)/.2);};
function lidTick(){
  if(scene.id!=='m_drm3'||state!=='play'||F15('d3')||hero.y<270||hero.y>860)return;
  if(lidPhase(time)>.9&&hero.moving&&time-LID.back>1){LID.back=time;SFX.play('cancel');shake(5,.3);hero.y=Math.min(900,hero.y+190);hero.moving=false;resetTrail();showToast('note','انفتحت وأنت تمشين<small>قفي تمامًا حين يرتجف الجفن</small>',1.8);}
}

/* ---------- falling in, and waking ---------- */
const DREAM15=[null,
  ['حلم الأغنية','تنام عائشة على حافة النافورة، وتفتح عينيها في مكان يشبه الوادي، لكنه مقلوب.<br>خمسة أجراس، وأغنية كانت أمها تغنيها. من ينام يجب أن يتذكرها.<br><b>الآن تمشي أنت بعائشة.</b>'],
  ['حلم السطوح','فوق سطوح لا بيوت تحتها، سقطت ست نجوم.<br>وعيون بلا وجوه تطوف بينها، تبحث عمّن ينام.'],
  ['حلم البيت','درب واحد، وفي آخره أحد تعرفه من وقفته.<br>وفوق الدرب عين كبيرة. حين ينغلق الجفن امشي، وحين يرتجف قفي.']];
function dreamIn(k){
  if(!isMon())return;if(F15('d'+k)){showToast('note','سرير من غيم، ما زال دافئًا<small>انطفأ الشعاع الذي كان يحرسه</small>',2.2);return;}
  if(!F15('camp')){SFX.play('blocked');showToast('note','سرير من غيم، ولا أحد ينام عليه<small>كلّم الساهرين عند المخيّم أولًا</small>',2.6);return;}
  CHM.seq=[];CHM.show=-1;CHM.n=3;CHM.miss=0;SKY.got={};LID.back=0;SFX.play('mystic');resetMeter();
  openCard('عائشة تحلم',DREAM15[k][0],DREAM15[k][1],()=>enterArea('m_drm'+k,{x:SCENES['m_drm'+k].area.inn.x,y:SCENES['m_drm'+k].area.inn.y},'up'));
}
function dreamOut(k){enterArea('m_vigil',{x:BED15[k][0],y:BED15[k][1]+60},'down');}
function dreamDone(k){
  if(F15('d'+k)||scene.id!=='m_drm'+k)return;P.flags['m15_d'+k]=1;SFX.play('fanfare');monSpark(14);saveGame();
  const g=[null,'هدية جديدة: ضوء المرآة<small>اختر ما ترسله عائشة في المعركة من صفحة «الأحلام»</small>','هدية جديدة: تهويدة<small>من صفحة «الأحلام»</small>','يد عائشة تصل أسرع<small>كل ثلاث جولات بدل أربع</small>'][k],n=lamps15();
  openCard('اكتمل الحلم',DREAM15[k][0],['','«نامي يا عيني، والعين تنام…» عادت الأغنية كلها، وانحنت الأجراس.','ست نجوم في كفّ واحدة. تنظر إليها عائشة، ثم تعلّقها حيث كانت.','«ناصر.» قالتها في الحلم، فسمعها في الغبش.'][k]+`<br>انطفأ شعاع من أشعة البرج. ${n<3?`بقي ${AR(3-n)}.`:'لم يبقَ ضوء يحرس الباب.'}<br>+١٤ شرر.`,
    ()=>{dreamOut(k);setTimeout(()=>{notify(g,4.4);if(n>2)notify('مهمة: باب البرج<small>انطفأت الأشعة الثلاثة</small>',4);},1300);});
}

/* =========================================================
   THE PLACES
   ========================================================= */
const BED15=[null,[330,420],[1660,420],[1000,1010]],hush=(x,y)=>({mon:true,kind:'hush',x,y,col:26,hide:70}),bed15=k=>({mon:true,kind:'cbed',x:BED15[k][0],y:BED15[k][1],v:k,col:30,r:78,hide:84,onAct:()=>dreamIn(k)}),vlamp=(x,y)=>({mon:true,kind:'vlamp',x,y,col:10});
defineArea({id:'m_vigil',name:'هضبة السهر',kind:'field',biome:'ghnight',W:2000,H:1320,seed:601,twilight:.66,
  paths:[{pts:[[1000,1320],[1000,1160],[760,1080],[640,820],[420,700],[330,500]],w:54},{pts:[[1000,1160],[1260,1080],[1380,820],[1580,680],[1660,500]],w:54},{pts:[[640,820],[1000,700],[1000,420]],w:58},{pts:[[1380,820],[1000,700]],w:50},{pts:[[1000,1160],[1000,1060]],w:44}],
  ponds:[{x:200,y:1000,rx:120,ry:64,solid:true},{x:1800,y:980,rx:130,ry:66,solid:true}],
  features:[{mon:true,kind:'vigil',x:VIG[0],y:VIG[1],col:88,r:138,onAct:()=>towerTouch()},bed15(1),bed15(2),bed15(3),
    hush(760,1060),hush(640,860),hush(480,740),hush(360,590),hush(860,740),hush(1160,740),hush(1260,1040),hush(1400,870),hush(1560,720),hush(1680,590),hush(1000,560),hush(1000,870),hush(560,360),hush(1420,380),
    vlamp(900,1180),vlamp(1100,1180),vlamp(860,470),vlamp(1140,470),vlamp(240,540),vlamp(1760,540),
    ember('k1',180,300,10),ember('k2',560,300,10),ember('k3',1440,320,10),ember('k4',1830,320,10),ember('k5',1780,800,10),ember('k6',240,820,10),
    heap('ka',520,1000,'moss',12),heap('kb',1500,1020,'bstone',12),heap('kc',820,300,'shroom',14),heap('kd',1200,300,'bone',12),heap('ke',1860,640,'moss',12),
    {kind:'chest',id:'m_vigil',x:150,y:640,loot:[['starmilk',2],['dream',8]],col:12}],
  exits:[{edge:'s',x:1000,y:1320,r:52,to:'m_village',at:{x:480,y:70},dir:'down'}],
  keep:[[1000,330,190],[330,420,110],[1660,420,110],[1000,1010,110],[150,640,60],[880,1100,90],[1140,1120,90]],density:26,rockShare:.7,inn:{x:1000,y:1210},innName:'هضبة السهر',mist:()=>.22,
  enc:{groups:[['ghlash'],['ghnoddy'],['ghowl'],['ghlampbug'],['ghcandle'],['ghlash','ghnoddy'],['ghvhound'],['ghowl','ghnoddy'],['ghcandle','ghlash'],['ghvguard']]}});
const wake15=(k,x,y)=>({mon:true,kind:'cbed',x,y,v:0,col:26,r:60,onAct:()=>{SFX.play('mystic');dreamOut(k);}});
defineArea({id:'m_drm1',name:'حلم عائشة: الأغنية',kind:'field',biome:'ghdream',W:1200,H:900,seed:607,twilight:.2,aisha:true,plaza:{x:600,y:480,rx:230,ry:140},paths:[{pts:[[600,800],[600,500]],w:60}],
  features:BELLS.map(([x,y],k)=>({mon:true,kind:'bell15',x,y,v:k,col:16,r:62,onAct:()=>bellTouch(k)})).concat([{mon:true,kind:'mbox',x:600,y:500,col:26,r:64,onAct:()=>{if(!F15('d1'))lullStart();}},wake15(1,600,820)]),exits:[],keep:BELLS.map(([x,y])=>[x,y,80]).concat([[600,500,120],[600,820,80]]),density:26,rockShare:.3,inn:{x:600,y:740},spawn:{x:600,y:740},innName:'حلم عائشة',mist:()=>.3});
defineArea({id:'m_drm2',name:'حلم عائشة: السطوح',kind:'field',biome:'ghdream',W:1200,H:920,seed:613,twilight:.34,aisha:true,paths:[{pts:[[600,860],[600,600],[300,520],[240,260]],w:46},{pts:[[600,600],[960,560],[960,260]],w:46}],
  features:STAR15.map(([x,y],k)=>({mon:true,kind:'star15',x,y,v:k,col:0})).concat(EYES15.map((_,k)=>({mon:true,kind:'eye15',x:0,y:0,v:k,col:0})),[wake15(2,600,870)]),exits:[],keep:STAR15.map(([x,y])=>[x,y,70]).concat([[600,800,110]]),density:0,inn:{x:600,y:800},spawn:{x:600,y:800},innName:'حلم عائشة',mist:()=>.3});
defineArea({id:'m_drm3',name:'حلم عائشة: البيت',kind:'field',biome:'ghdream',W:800,H:1080,seed:617,twilight:.28,aisha:true,paths:[{pts:[[400,980],[400,180]],w:120}],
  features:[{mon:true,kind:'biglid',x:400,y:70,col:0},...[0,1,2,3].flatMap(i=>[vlamp(290,300+i*170),vlamp(510,300+i*170)]),wake15(3,400,1000)],exits:[],keep:[[400,980,90],[400,220,120]],density:14,rockShare:.3,inn:{x:400,y:930},spawn:{x:400,y:930},innName:'حلم عائشة',mist:()=>.45});
['m_tow1','m_tow2'].forEach((id,i)=>defineArea({id,name:['برج السهر','برج السهر، غرفة القنديل'][i],kind:'dungeon',biome:'ghvigil',W:1300,H:920,seed:[619,631][i],rooms:7,
  enc:{groups:[['ghvguard'],['ghcandle','ghcandle'],['ghowl'],['ghvhound','ghlash'],['ghlampbug','ghcandle'],['ghvguard','ghnoddy'],['ghlampbug','ghlampbug']]},features:[],
  place(sc){const F=sc.area.features;
    F.push({kind:'stairsUp',x:sc.start.x,y:sc.start.y-20,to:i?'m_tow1':'m_vigil',at:i?null:{x:1000,y:470},dir:'down'});
    if(!i)F.push({kind:'stairs',x:sc.end.x,y:sc.end.y-20,to:'m_tow2',at:null,dir:'down'});
    else F.push({kind:'heart',spr:'idol',x:sc.end.x,y:sc.end.y-10,col:26,onAct:()=>{if(P.flags.c15boss){showToast('note','القنديل يضيء بهدوء<small>وعلى الكرسي ورقة: «نوبة ناصر الليلة، ونوبة عائشة غدًا»</small>',3);return;}startEncounter({types:['ghwatcher'],boss:true});}});
    sc.mid.slice(0,3).forEach((m,k)=>{F.push(k===1?heap('w'+i+k,m.x+26,m.y,'bstone',14):ember('w'+i+k,m.x+26,m.y,12));F.push(vlamp(m.x-44,m.y-20));});
    if(sc.mid[3])F.push({kind:'chest',id,x:sc.mid[3].x-26,y:sc.mid[3].y,loot:i?[['starmilk',3],['dreamtea',3]]:[['starmilk',2],['dewcup',5]],col:12});
    sc.spawn={x:sc.start.x,y:sc.start.y+36};}}));
AREAS.m_tow2.area.features[0].at={x:AREAS.m_tow1.end.x,y:AREAS.m_tow1.end.y+30};
function towerTouch(){
  if(!isMon())return;if(lamps15()<3){SFX.play('blocked');showToast('note',`باب البرج مضاء من كل جهة<small>بقيت ${AR(3-lamps15())} من أشعته. كل شعاع يحرس سرير غيم في الهضبة</small>`,3.2);return;}
  if(!F15('warden')){openDialog(WARDEN);return;}SFX.play('doorOpen');resetMeter();enterArea('m_tow1',null,'down');
}

/* =========================================================
   THE SLEEPLESS
   ========================================================= */
const TATH_1=['هو… هو… آه. زائر. اجلس خلف الجفن الحجري، الضوء لا يصل إلى هنا.','أنا تثاؤب. هذا اسمي، وهو أيضًا كل ما أفعله. لم ننم منذ أن أُضيء البرج.','ثلاثة أشعة تطوف في الهضبة. من يبقى فيها طويلًا يراه الساهر، فيرسل عسسه. اختبئ خلف الجفون الحجرية.','وكل شعاع يحرس سريرًا من غيم. كنا نحلم عليها. الآن من يستلقي عليها يبقى ينظر إلى السماء.','لكن إن حلم عليها أحد من الجهة الأخرى… أحد ما زال يعرف كيف ينام… فسينطفئ الشعاع. هل تعرف أحدًا كهذا؟'];
const TATH=areaNpc('m_tath','تثاؤب','m_vigil',880,1110,MO('ghowl',.62),{dir:'right',shown:()=>isMon()&&!F15('end'),linesFn:()=>!F15('camp')?TATH_1:P.flags.c15boss?['زززز… هو… زززز…']:lamps15()>2?['ثلاثتها انطفأت! انظر، صار الليل ليلًا.','الحارسة حدقة عند الباب. إنها أختي. لا تؤذها كثيرًا.']:['الأسرّة الثلاثة: واحد في الغرب، وواحد في الشرق، وواحد خلفي مباشرة.','امشِ من جفن إلى جفن. ولا تقف في الضوء حتى لو كان دافئًا.'],mark:()=>!F15('camp')?'!':null,
  onSaid(l){if(l!==TATH_1||F15('camp'))return;P.flags.m15_camp=1;SFX.play('quest');notify('مهمة: أسرّة الغيم الثلاثة<small>عائشة تحلم عليها من الجهة الأخرى</small>',4.4);}});
const NODDY=areaNpc('m_noddy','رمشة','m_vigil',1140,1130,MO('ghnoddy',.55),{dir:'left',shown:()=>isMon()&&!F15('end'),linesFn:()=>P.flags.c15boss?['نمت! نمت ساعة كاملة! حلمت أنني فراشة… ثم استيقظت وأنا فراشة!']:['كنت أوصل النعاس إلى البيوت، بابًا بابًا. الآن تُردّ كل الطرود إليّ.','الضوء يحبني، المشكلة أنني أحبه أيضًا. أمسكني إن اقتربت منه.']});
const WD_1=['شيء ضخم كان تمثالًا على الباب يدير رأسه. كله. إلى الخلف ثم إلى الأمام.','«من أطفأ أشعتي؟ أنا حدقة، حارسة الباب. أربعون سنة بلا رمشة، ولن أرمش الآن!»'];
const WARDEN=areaNpc('m_warden','الحارسة حدقة','m_vigil',1000,452,MO('ghwarden',.95),{dir:'down',shown:()=>isMon()&&lamps15()>2&&!F15('warden'),lines:WD_1,mark:()=>'!',
  onSaid(){if(F15('warden')||lamps15()<3)return;setTimeout(()=>{if(state!=='play')return;MON_RUN={kind:'cage',flag:'m15_warden',after:()=>{monSpark(16);SFX.play('fanfare');notify('رمشت حدقة<small>«آه… هكذا كان طعمها.» باب البرج مفتوح. +١٦ شرر</small>',4.4);saveGame();}};startEncounter({types:['ghwarden'],arena:'mon'});},250);}});
const DNAS_L=['ولد واقف في آخر الدرب، ظهره إليك ويداه خلفه. كتفاه ترتجفان قليلًا.','«عائشة؟ …لا تستديري حولي. لا أعرف كم بقي مني. أخاف أن يكون وجهي قد تغيّر.»','«كل ليلة أمشي إلى هذا البيت، ولا أصل. اليوم وصلتِ أنتِ.»','«هل ما زلتِ عند النافورة؟»'];
const DNAS=areaNpc('m_dnas','ناصر','m_drm3',400,212,Object.assign({hair:HP.hair,head:'kumma',hw:HERO_KUMMA.hw,mdl:'nasser_tunic'},HERO_ROBE),{dir:'up',noMeet:true,shown:()=>isMon()&&!F15('d3'),lines:DNAS_L,mark:()=>'!',onSaid(){if(!F15('d3'))setTimeout(()=>dreamDone(3),300);}});
DNAS.face=TALKERS.hero.face;
REPLIES[DNAS_L[1]]=[['aisha','سمعت خطوتك من آخر الدرب. لم تتغيّر.']];
REPLIES[DNAS_L[2]]=[['aisha','لأنك تمشي وحدك. أعطني يدك، نصل أسرع.']];
REPLIES[DNAS_L[3]]=[['aisha','كل ليلة. ومعي خبز. نصفه لك، ونصفه… أكلته أنا. تأخرتَ!']];
const VIG_V=[TATH,NODDY,WARDEN,DNAS,
  areaNpc('m_tathv','تثاؤب','m_village',300,560,MO('ghowl',.6),{dir:'right',shown:()=>isMon()&&F15('end'),lines:['أنام في النهار وأصحو في الليل. يقولون إن هذا طبيعي للبوم! لم يخبرني أحد.','حدقة تحرس المهد. ترمش الآن مرة في الساعة. تتدرّب.']}),
  areaNpc('m_sahirv','هاجع','m_village',560,760,MO('ghwatcher',.4),{dir:'up',shown:()=>isMon()&&F15('end')&&F15('slept'),lines:['هاجع. هذا اسمي. معناه «النائم». كنت أظنه سخرية.','نمت ثلاث ليالٍ متصلة. حلمت بالقوارب. كانت تعود، وعليها فوانيس.','علّقت جدول نوبات عند النار. اسمك يوم الثلاثاء.']})];
LAZY_M.push(...VIG_V);
Object.assign(TOPICS,{m_tath:[['من هو الساهر؟',['كان حارس فنار على شاطئ بعيد. الناس كانوا ينامون لأنه لا ينام.','ثم نام ليلة واحدة. لا أحد يعرف ما حدث بعدها. وهو لا يحكي.'],()=>F15('camp')],['وماذا عن أختك؟',['حدقة؟ كانت تنام وهي واقفة، وهي تأكل، وهي تتكلم. أجمل نوم رأيته.'],()=>F15('camp')]]});

const HASA_15=['سبع ليالٍ، ولا أحد في القرية أغمض عينه. الصغار يضحكون بلا سبب، والكبار يبكون بلا سبب.','في الشمال برج. كان مطفأً منذ جئتُ إلى هنا. الليلة التي عادت فيها شجاعتك، أُضيء.','فيه واحد يسمونه الساهر. لا يأكلك، ولا يضربك. فقط ينظر. ومن يُنظر إليه لا ينام.','وأنت يا بني، لم تنم منذ سقطت. ظننتُها قوة. إنها شيء ضاع منك مع الباقي.','اذهب إلى بركة المرآة قبل البرج. من يسهر وحده يخطئ. ولك هناك من يسهر معك.'];
const HASA_END15=['هس… اخفض صوتك. كلهم نائمون. حتى النار تشخر.','أنت أيضًا، عيناك تنغلقان. جميل. هذا وجه من ينام في بيته.','حلمتُ أمس، لأول مرة منذ زمن. حلمت أن لي يدين، وكنت أخبز.','يدان… انظر إلى مخالبك يا بني. هل تذكر ما كانت تصنع قبل أن تكون مخالب؟','هناك نهر لا يشرب منه أحد، لأن من يلمسه ينسى ما كان يعرف كيف يصنعه. لكن ليس الليلة. الليلة نم.'];
{const L0=ELDER.linesFn,M0=ELDER.mark,S0=ELDER.onSaid,E=()=>!!P.flags.m14_end;
  ELDER.linesFn=()=>!E()?L0():!F15('told')?HASA_15:P.flags.c15boss?(F15('end')?['صباح الخير! …أو مساؤه. من يهتم؟ نمنا!','نهر النسيان في الغرب، خلف الغابة. حين تستعد، نتكلم عنه.']:HASA_END15):!F15('link')?['بركة المرآة أولًا. شمال غرب القرية.']:['الطريق إلى هضبة السهر من شمال القرية. امشِ في الظلمة، فهي هناك صديقتك.'];
  ELDER.mark=()=>!E()?M0():isMon()&&(!F15('told')||P.flags.c15boss&&!F15('end'))?'!':null;
  ELDER.onSaid=l=>{
    if(l===HASA_15&&!F15('told')){P.flags.m15_told=1;SFX.play('quest');openCard('الفصل الخامس عشر','العين التي لا تنام','ضوء في الشمال لا ينطفئ، وقرية كاملة لا تنام.<br>وهناك من تحرس الماء في الجهة الأخرى، وعيناها متعبتان.',()=>notify('مهمة: انظر في بركة المرآة<small>شمال غرب القرية</small>',4.4));}
    else if(l===HASA_END15&&!F15('end')){P.flags.m15_end=1;monSpark(34);SFX.play('fanfare');notify('+٣٤ شرر<small>يتبع: الفصل السادس عشر، نهر النسيان</small>',4.6);}
    else S0(l);};}
REPLIES[HASA_15[3]]=[['hero','كنت أظن أن الوحوش لا تنام.']];
REPLIES[HASA_END15[3]]=[['hero','كانت… تمسك قلمًا. وعصا. ويدًا أخرى.']];
const MIR_LINK=['الماء ساكن، وفيه عائشة. تحت عينيها ظلّ أزرق، ورأسها يميل ثم ينتفض.','عائشة: «كلما أغمضت عيني رأيت ضوءًا ينظر إليّ. هل هو عندك أيضًا؟»','ناصر: «هناك برج. وأسرّة من غيم لا يقدر أحد أن يحلم عليها من هنا.»','تفكّر قليلًا، ثم تضع رأسها على حافة النافورة: «من هناك لا. لكن من هنا؟»','عائشة: «غنِّ أنت، وأنام أنا. وإن رأيتك في الحلم دفعتُ عنك ما أستطيع.» وتمدّ يدها في الماء، فتصل.'];
const MIR_VIG=['عائشة نائمة على حافة النافورة، وفمها مفتوح قليلًا. لا توقظها.','تجلس عند الماء. تسمع نفَسها، وتعدّه. وعند السابع والعشرين… تنام أنت أيضًا.','في الحلم درب، وعلى الدرب اثنان. واحدة تحمل خبزًا، وواحد يداه خلف ظهره.','عائشة: «أرني يديك.» فتنظر إليهما. في الحلم أيضًا، مخالب.','عائشة: «لا بأس. سنجدهما.»'];
const vigilMirror=()=>F15('told')&&!F15('link')?MIR_LINK:P.flags.c15boss&&!F15('mir')?MIR_VIG:null;
function vigilMirrorSaid(l){
  if(l===MIR_LINK){P.flags.m15_link=1;P.mon.gift='warm';monSpark(6);SFX.play('fanfare');notify('يد عائشة<small>كل أربع جولات في المعركة تصل إليك من المرآة</small>',4.6);notify('صفحة جديدة: الأحلام، ومبنى جديد: مهد النوم<small>جنوب القرية</small>',4.2);notify('مهمة: هضبة السهر<small>من شمال القرية</small>',4);return true;}
  if(l===MIR_VIG){P.flags.m15_mir=1;monSpark(12);SFX.play('levelUp');notify('سبعة وعشرون نفَسًا<small>+١٢ شرر</small>',3.4);return true;}
  return false;
}

/* =========================================================
   THE END OF THE CHAPTER
   ========================================================= */
function vigilWon(){P.flags.c15boss=1;P.inv.mydream=1;return F15('slept')?' يضع القنديل في يدك. «أيقظني… عند… الفجر.» ومن صدره تطير غيمة صغيرة وتستقر على كتفيك.':' ينطفئ القنديل، وينغلق الجفن وحده. ومن العتمة تخرج غيمة صغيرة، وتستقر على كتفيك.';}
function vigilEnd(){monSkin();P.hp=null;P.mp=null;healPets();updateHud(false);
  openCard('الفصل الخامس عشر','«أيقظني عند الفجر»',(F15('slept')?'نام الساهر لأول مرة منذ أربعين سنة، وأنت تمسك قنديله. ولم يحدث شيء سيئ.':'سقط البرج في عتمة ناعمة، وتحتها هضبة كاملة تتثاءب.')+'<br>وعاد إليك نومك، ومعه أحلامك كلها. كانت تنتظر في الصف.<br>يتبع: الفصل السادس عشر، نهر النسيان',
    ()=>{notify('نوم ناصر<small>حين يغلبك النعاس في المعركة تشفى وأنت نائم</small>',4.8);notify('عد إلى الشيخ حصى<small>وإلى بركة المرآة</small>',4);});}
const vigilQuest=()=>[[F15('told'),'كلّم الشيخ حصى'],[F15('link'),'انظر في بركة المرآة'],[F15('camp'),'كلّم الساهرين في هضبة السهر'],[F15('d1'),'الحلم الأول: الأغنية (سرير الغرب)'],[F15('d2'),'الحلم الثاني: السطوح (سرير الشرق)'],[F15('d3'),'الحلم الثالث: البيت (سرير الجنوب)'],[F15('warden'),'واجه الحارسة حدقة عند باب البرج'],[P.flags.c15boss,'اصعد إلى الساهر'],[F15('end'),'عد إلى الشيخ حصى']];
const vigilTick=()=>{gazeTick();if(asAisha()){lullTick();skyTick();lidTick();}};
