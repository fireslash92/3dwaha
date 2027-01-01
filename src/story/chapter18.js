// الفصل الثامن عشر: باب المرآة — قاعة المرايا، وشعاع القمر، والمشي على جانبي الزجاج، وعبور عائشة، وصالة الوجوه، والوجه المستعار
'use strict';

Object.assign(BIOMES,{
  ghmir:{base:['#2c3a78','#27346e','#334286'],speck:['#9ac8ff','#e8f4ff','#5a5ab8'],path:'#a8bce8',pathEdge:'rgba(20,24,80,.45)',grass:'rgba(170,210,255,.35)',tree:'gdead',rock:'pillar',bare:'shrub',step:'stone',music:'night',townMusic:'night',water:['#8ab8f0','#3a4a9a'],
    bt:{s0:'#101446',s1:'#7a9ae0',r0:'#1e2668',r1:'#4a5ab0',g0:'#7488cc',g1:'#28326e',grass:'rgba(190,220,255,.3)'}},
  ghgal:{base:['#241c48','#1e173e','#2c2354'],speck:['#ffcf5a','#9ac8ff','#c8a0ff'],floor:['#3e4a96','#35408a'],wall:['#141036','#3a2e78','#ffcf5a'],step:'stone',music:'fort',dark:true,crystal:'crystal',
    bt:{s0:'#0e0c2c',s1:'#5a4ab0',r0:'#1a163e',r1:'#3e3880',g0:'#5260b0',g1:'#1e1c48',grass:'rgba(160,190,255,.2)'}}});
const F18=k=>!!P.flags['m18_'+k],faces18=()=>[0,1,2,3].filter(k=>F18('f'+k)).length;

/* =========================================================
   THE MOONBEAM: five mirrors that turn, some tied to another by a silver thread
   ========================================================= */
const GX18=c=>170+c*92,GY18=r=>500+r*84;
const LM18=[[0,2],[3,2],[3,5],[5,5],[5,0]],LT18=[[0],[1,3],[2],[3,4],[4]],LC18=[[1,2],[3,4],[5,3]],LS18=[0,5],LW18=[0,0];
const LIT={sc:null,m:[1,0,0,1,0],seg:[],on:[],win:false,t:0};
function beam18(){   // where the light goes, square by square
  const pts=[LS18.slice()],on=[];let [c,r]=LS18,dx=0,dy=-1,win=false;
  for(let i=0;i<60;i++){c+=dx;r+=dy;if(c<0||c>5||r<0||r>5){pts.push([c,r]);break;}
    const k=LC18.findIndex(q=>q[0]===c&&q[1]===r);if(k>=0)on.push(k);
    if(c===LW18[0]&&r===LW18[1]){pts.push([c,r]);win=dx<0;break;}
    const m=LM18.findIndex(q=>q[0]===c&&q[1]===r);if(m>=0){pts.push([c,r]);[dx,dy]=LIT.m[m]?[dy,dx]:[-dy,-dx];}}
  LIT.seg=pts.slice(1).map((p,i)=>[GX18(pts[i][0]),GY18(pts[i][1]),GX18(p[0]),GY18(p[1])]);LIT.on=on;LIT.win=win&&on.length===3;return LIT.win;
}
function turn18(i){
  if(!isMon())return;if(F18('light')){showToast('note','الشعاع يمرّ من هنا<small>لا تحرّكها. أخيرًا صار الضوء يعرف طريقه</small>',2);return;}
  if(!F18('camp')){SFX.play('blocked');showToast('note','مرآة تدور على ساق<small>كلّم صقيل عند المدخل أولًا</small>',2.2);return;}
  for(const k of LT18[i])LIT.m[k]^=1;const n0=LIT.on.length;SFX.play('tap');buzz(15);beam18();LIT.t=time;
  if(LIT.win){P.flags.m18_light=1;monSpark(20);SFX.play('fanfare');shake(4,.4);saveGame();openCard('شعاع القمر','على الجهة الأخرى أضاءت غرفة','مرّ الضوء بالمرايا الخمس والبلورات الثلاث، ودخل من النافذة الصغيرة.<br>وخلف الزجاج، شرقًا، رفعت فتاة رأسها وغطّت عينيها بيدها.<br>+٢٠ شرر.',()=>notify('مهمة: الزجاج الطويل<small>في شرق القاعة. من هناك؟</small>',4.4));return;}
  if(LIT.on.length>n0)SFX.play('quest');
  showToast('note',LT18[i].length>1?'دارت معها مرآة أخرى<small>يربطهما خيط من فضة</small>':LIT.on.length?`الشعاع يضيء ${AR(LIT.on.length)} من ٣ بلورات`:'انكسر الشعاع إلى العتمة<small>جرّب المرآة التي يقف عندها الضوء</small>',1.9);
}

/* =========================================================
   TWO SIDES OF THE GLASS: she walks as his reflection walks, until both stand where they should
   ========================================================= */
const GL18=1400,AR18={x0:1146,x1:1380,y0:482,y1:1000},PL18=[[1270,640,1530,640],[1200,790,1600,730],[1325,900,1525,900]],BK18=[[1600,850,34,20],[1488,770,18,40],[1560,560,30,18],[1640,960,26,20]];
const TWIN={sc:null,x:1540,y:960,lx:0,ly:0,on:[],in:false,k:-1};
const her18=(x,y)=>({x:clamp(x,GL18+22,GL18*2-AR18.x0),y:clamp(y,AR18.y0,AR18.y1)}),hit18=(x,y)=>BK18.some(b=>Math.abs(x-b[0])<b[2]+11&&Math.abs(y-b[1])<b[3]+9);
const in18=()=>hero.x>AR18.x0-16&&hero.x<GL18&&hero.y>AR18.y0-16&&hero.y<AR18.y1+16;
const glassOn=()=>isMon()&&F18('light')&&!F18('aisha');
function twin18(dt){
  const n=AISHA18;if(!glassOn())return;
  if(!in18()){   // he has walked away: she goes back to wait by the glass
    TWIN.in=false;const q=her18(GL18*2-clamp(hero.x,AR18.x0,AR18.x1),clamp(hero.y,AR18.y0,AR18.y1)),b={x:1440,y:clamp(q.y,620,900)},dx=b.x-TWIN.x,dy=b.y-TWIN.y,d=Math.hypot(dx,dy),s=Math.min(d,90*dt);
    if(d>2){TWIN.x+=dx/d*s;TWIN.y+=dy/d*s;n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');n.moving=true;n.phase+=dt*10;}else{n.moving=false;n.dir='left';}n.x=TWIN.x;n.y=TWIN.y;return;}
  if(!TWIN.in){TWIN.in=true;TWIN.lx=hero.x;TWIN.ly=hero.y;const q=her18(GL18*2-hero.x,hero.y);for(let k=0;k<12&&hit18(q.x,q.y);k++)q.y+=q.y>700?-10:10;TWIN.x=q.x;TWIN.y=q.y;if(!F18('twin0')){P.flags.m18_twin0=1;showToast('note','تمشي هي حين تمشي أنت<small>قف معها على الدائرتين المضيئتين في وقت واحد. الحجارة عندها توقفها، لا توقفك</small>',5);}}
  const dx=hero.x-TWIN.lx,dy=hero.y-TWIN.ly;TWIN.lx=hero.x;TWIN.ly=hero.y;
  if(Math.hypot(dx,dy)<40&&(dx||dy)){let q=her18(TWIN.x-dx,TWIN.y);if(!hit18(q.x,TWIN.y))TWIN.x=q.x;q=her18(TWIN.x,TWIN.y+dy);if(!hit18(TWIN.x,q.y))TWIN.y=q.y;n.dir=hero.dir==='left'?'right':hero.dir==='right'?'left':hero.dir;n.moving=true;n.phase+=dt*11;}else n.moving=false;
  n.x=TWIN.x;n.y=TWIN.y;const R=OPT.timing==='off'?26:19;
  PL18.forEach(([x,y,u,v],i)=>{if(TWIN.on[i]||Math.hypot(hero.x-x,hero.y-y)>R||Math.hypot(TWIN.x-u,TWIN.y-v)>R)return;
    TWIN.on[i]=1;SFX.play('quest');buzz(30);shake(3,.25);const c=TWIN.on.filter(Boolean).length;if(c<3)showToast('note',c<2?'دُم، دُم. قلبان في خطوة واحدة<small>الدائرتان الباقيتان ليستا متقابلتين تمامًا. استعمل الحجارة</small>':'تشقق الزجاج!<small>بقيت دائرة واحدة</small>',3.2);else cross18();});
}
function cross18(){
  P.flags.m18_glass=1;SFX.play('special');fadeEl.classList.add('white','on');state='fade';resetInput();
  setTimeout(()=>{fadeEl.classList.remove('on');setTimeout(()=>fadeEl.classList.remove('white'),500);state='play';talkCooldown=0;hero.x=1290;hero.y=900;hero.dir='right';hero.moving=false;Object.assign(AISHA18,{x:1340,y:900,dir:'left',moving:false});snapCamera();resetTrail();openDialog(AISHA18);},900);
}
function aishaJoins(){
  P.flags.m18_aisha=1;P.flags.aisha=1;P.ally={hp:null,mp:null};syncAisha();resetTrail();monSpark(24);SFX.play('fanfare');updateHud(false);saveGame();
  openCard('لم تعد وحدك','عائشة عبرت إليك','لم تسأل عن وجهك. نظرت إلى عينيك، وقالت: «هو أنت.»<br>من الآن تمشي معك في الغبش، وتقاتل بجانبك بسحرها.<br><b>صفحة جديدة في «الغريزة»: عائشة.</b> وفي الشجرة قدرات لا تعمل إلا معًا.<br>+٢٤ شرر.',()=>{notify('مهمة: باب المقبضين<small>في شمال القاعة. له مقبض لك، ومقبض لها</small>',4.6);notify('مبنى جديد في القرية: نول عائشة<small>من شظايا المرايا</small>',4);});
}

/* =========================================================
   EVERY FRAME
   ========================================================= */
let GAL_AT=null;
function mirTick(){
  if(!isMon())return;
  if(GAL_AT!==scene){GAL_AT=scene;if(scene.id==='m_gal1')monLoad(WALL18.map(w=>w.t));if(scene.id==='m_gal2')monLoad(['ghface',...MON_SKINS]);}
  if(scene.id==='m_village'&&state==='play'&&F18('aisha')&&!F18('home')){P.flags.m18_home=1;monSpark(12);SFX.play('fanfare');saveGame();
    openCard('ضيفة من فوق الماء','«هذه… بشر!»','سكتت القرية كلها. ثم ركض نقنوق واختبأ خلف بعوضة، وهي أصغر منه.<br>جلست عائشة على الأرض، ومدّت يدها مفتوحة، وانتظرت. جاءت لمعة أولًا. ثم جاؤوا كلهم دفعة واحدة.<br>+١٢ شرر.',()=>notify('نول عائشة<small>في غرب القرية، قرب البركة</small>',3.6));return;}
  if(scene.id!=='m_mir'){LIT.sc=null;TWIN.sc=null;return;}
  if(LIT.sc!==scene){LIT.sc=TWIN.sc=scene;LIT.m=F18('light')?[0,1,1,0,1]:[1,0,0,1,0];TWIN.on=[];TWIN.in=false;TWIN.x=1440;TWIN.y=760;TWIN.t=time;beam18();}
  const dt=Math.min(.1,Math.max(0,time-TWIN.t));TWIN.t=time;if(state!=='play')return;
  // the puzzles are not hunting grounds
  if(hero.x<700&&hero.y>440&&hero.y<980&&!F18('light')||glassOn()&&hero.x>1100&&hero.y>440&&hero.y<1040)resetMeter();
  twin18(dt);
}

/* =========================================================
   THE GALLERY: the ones he has beaten, each wearing his face
   ========================================================= */
const WALL18=[
  {t:'gmname',name:'جامع الأسماء',q:'«قف. عندي وجه بلا اسم، وعندك اسم بلا وجه. ألا نصلح أن نكون واحدًا؟»',e:'«كان اسمي… سالم؟ لا. راشد؟ يكفي. ما دام هناك من سيناديني يومًا.» وانطفأ وجهك عن وجهه.'},
  {t:'gmdiva',name:'المغنّية الخرساء',q:'تفتح فمها، فيخرج صوتك أنت: «لا أحد يسمعني. لا أحد يسمعني.»',e:'«سمعتَني؟» تقولها بصوتها هي هذه المرة. وتنحني، كما ينحني المغنّون، لجمهور من اثنين.'},
  {t:'gmhoard',name:'تاجر الذكريات',q:'«آه! الزبون المفضّل! انظر ماذا ألبس. وجهك! مقاسي تمامًا. هل تشتريه؟»',e:'يفرغ جيوبه على الأرض: أزرار، وضحكات، وعيد قديم. «خذها. كنت أعدّها كل ليلة ولا أشعر بشيء.»'},
  {t:'gmqueen',name:'ملكة الأنياب',q:'«أعرف هذا الوجه. رأيته مرة واحدة، من الخلف، وهو يركض.»',e:'تضع رأسها على الأرض أمام عائشة أولًا، ثم أمامك. «أنا أيضًا كنت خائفة. كل مرة.»'}];
function face18(k){
  if(!isMon())return;const w=WALL18[k];if(F18('f'+k)){showToast('note',`إطار ${w.name}<small>عاد إليه وجهه هو. يبدو أصغر مما كنت تتذكر</small>`,2.2);return;}
  openCard('صالة الوجوه',w.name,`الصورة تتحرك. الجسد جسد ${w.name}، لكن الوجه…<br>الوجه وجهك.<br>${w.q}`,()=>{MON_RUN={kind:'cage',flag:'m18_f'+k,after:()=>{monSpark(16);P.inv.mshard=(P.inv.mshard||0)+5;SFX.play('fanfare');saveGame();const n=faces18();
    openCard('سقط القناع',w.name,`${w.e}<br>+١٦ شرر و٥ من شظايا المرآة.`,()=>notify(n>3?'انفتح باب الصالة<small>في آخر الممر. أحد يتنفس خلفه</small>':`بقي ${n===1?'ثلاثة إطارات':n===2?'إطاران':'إطار واحد'}<small>كلها في هذه الصالة</small>`,4));}};startEncounter({types:[w.t],arena:'mon'});});
}
function gate18(){
  if(!isMon())return;
  if(!F18('aisha')){SFX.play('blocked');showToast('note',`باب بمقبضين<small>${!F18('camp')?'كلّم صقيل عند المدخل':!F18('light')?'لا يكفي واحد لفتحه. في الغرب مرايا وشعاع مكسور':'لا يكفي واحد لفتحه. في الشرق زجاج طويل، وخلفه أحد'}</small>`,3);return;}
  if(!F18('gate')){P.flags.m18_gate=1;SFX.play('doorOpen');saveGame();openCard('باب المقبضين','«واحد… اثنان… الآن!»','وضعتَ مخلبك على المقبض الأيمن، ووضعت عائشة يدها على الأيسر.<br>لم ينفتح الباب للقوة. انفتح حين ضحكتما في وقت واحد لأن العدّ كان خطأ.',()=>{resetMeter();enterArea('m_gal1',null,'down');});return;}
  SFX.play('doorOpen');resetMeter();enterArea('m_gal1',null,'down');
}
function galdoor18(){if(!isMon())return;const n=faces18();if(n<4){SFX.play('blocked');showToast('note',`باب من وجوه نائمة<small>أربعة إطارات في الصالة تحتفظ بوجهك. استرددتَ ${AR(n)}</small>`,3);return;}SFX.play('doorOpen');resetMeter();enterArea('m_gal2',null,'down');}
function homedoor18(){
  if(!isMon())return;if(F18('door')){showToast('note','باب بيتكم<small>ضوء المطبخ ما زال يخرج من تحته. ليس بعد</small>',3);return;}
  P.flags.m18_door=1;monSpark(20);SFX.play('heal');saveGame();
  openCard('آخر الطريق','باب بيتكم','نفس الخدش في الخشب. نفس المقبض المائل. ومن تحت الباب ضوء المطبخ، ورائحة خبز.<br>تضع يدك على الباب، فيقول صوت أمك من الداخل: «من هناك؟»<br>تفتح فمك… وترى في المقبض النحاسي وجهًا ليس وجهك.<br>تمسك عائشة يدك. «نرجع حين يكون معك. أعدك.»',()=>{notify('+٢٠ شرر<small>يبقى شيء واحد: وجهك</small>',3.6);notify('عد إلى الشيخ حصى<small>أو من صفحة «الرحلة»: طريق البيت</small>',4.4);});
}

/* =========================================================
   THE PLACES
   ========================================================= */
const mframe=(x,y,v=0,s=1)=>({mon:true,kind:'mframe',x,y,v,s,col:16*s}),orb18=(x,y)=>({mon:true,kind:'orb18',x,y,col:0});
defineArea({id:'m_mir',name:'قاعة المرايا',kind:'field',biome:'ghmir',W:1800,H:1320,seed:907,twilight:.34,
  plaza:{x:900,y:760,rx:170,ry:120},
  paths:[{pts:[[900,1320],[900,880]],w:84},{pts:[[900,640],[900,250]],w:84},{pts:[[740,760],[660,740]],w:60},{pts:[[1060,760],[1150,760]],w:60},{pts:[[170,460],[170,960],[640,960],[640,460],[170,460]],w:30}],
  ponds:[{x:900,y:760,rx:66,ry:40,solid:true}],
  features:[{mon:true,kind:'gate18',x:900,y:190,col:0,r:112,onAct:()=>gate18()},{mon:true,kind:'solid17',x:830,y:166,col:44},{mon:true,kind:'solid17',x:970,y:166,col:44},{mon:true,kind:'solid17',x:900,y:150,col:44},
    {mon:true,kind:'moon18',x:GX18(LS18[0]),y:GY18(LS18[1]),col:20},{mon:true,kind:'win18',x:GX18(LW18[0]),y:GY18(LW18[1]),col:20},
    ...LC18.map(([c,r],i)=>({mon:true,kind:'crys18',x:GX18(c),y:GY18(r),v:i,col:12})),...LM18.map(([c,r],i)=>({mon:true,kind:'turn18',x:GX18(c),y:GY18(r),v:i,col:15,r:50,onAct:()=>turn18(i)})),
    {mon:true,kind:'beam18',x:400,y:700,col:0},{mon:true,kind:'glass18',x:GL18,y:741,col:0},
    ...PL18.flatMap(([x,y,u,v],i)=>[{mon:true,kind:'plate18',x,y,v:i,col:0},{mon:true,kind:'plate18',x:u,y:v,v:i,her:1,col:0}]),...BK18.map(b=>({mon:true,kind:'rock18',x:b[0],y:b[1],hw:b[2],hh:b[3],col:0})),
    mframe(770,1180,0),mframe(1030,1180,1),mframe(760,1000,2,.9),mframe(1040,1000,0,.9),mframe(770,560,1),mframe(1030,560,2),mframe(770,360,2),mframe(1030,360,0),mframe(330,300,0,1.2),mframe(560,220,1,1.1),mframe(1260,260,2,1.2),mframe(1540,300,1,1.1),mframe(420,1160,2,1.1),mframe(1420,1190,0,1.2),mframe(1690,300,2),
    orb18(680,1100),orb18(1120,1100),orb18(640,380),orb18(1170,380),orb18(300,1120),orb18(1560,1160),
    ember('s1',460,300,14),ember('s2',1400,240,14),ember('s3',240,1220,14),ember('s4',1700,1230,14),ember('s5',1240,1130,12),ember('s6',640,160,12),
    heap('sa',200,180,'mshard',6),heap('sb',1640,160,'mshard',6),heap('sc',560,1220,'mshard',5),heap('sd',1300,1240,'mshard',5),heap('se',1180,160,'moss',16),
    {kind:'chest',id:'m_mir',x:110,y:330,loot:[['mshard',12],['starmilk',2]],col:12}],
  exits:[{edge:'s',x:900,y:1320,r:54,to:'m_village',at:{x:420,y:262},dir:'down'}],
  keep:[[900,190,210],[400,710,360],[1400,741,350],[1010,1120,120],[110,330,70]],density:12,rockShare:.55,bareShare:.2,inn:{x:900,y:1240},innName:'قاعة المرايا',mist:()=>.12,
  enc:{groups:[['ghmirr'],['ghshard'],['ghquick'],['ghframe'],['ghgleam','ghgleam'],['ghback'],['ghmirr','ghgleam'],['ghshard','ghquick'],['ghback','ghmirr']]}});
SCENES.m_mir.colliders.push({t:'r',x:GL18-8,y:452,w:GL18-AR18.x0+34,h:580,tag:'glass'});
AREAS.m_mir.lights.push([900,210,170,0],[GX18(0),GY18(5),90,0]);
['m_gal1','m_gal2'].forEach((id,i)=>defineArea({id,name:['صالة الوجوه','صالة الوجوه، آخر الممر'][i],kind:'dungeon',biome:'ghgal',W:1400,H:980,seed:[919,937][i],rooms:[8,6][i],
  enc:{groups:[['ghframe','ghframe'],['ghmirr','ghmirr'],['ghback'],['ghgleam','ghframe'],['ghshard','ghshard'],['ghquick','ghmirr'],['ghback','ghgleam']]},features:[],
  place(sc){const F=sc.area.features;
    F.push({kind:'stairsUp',x:sc.start.x,y:sc.start.y-20,to:i?'m_gal1':'m_mir',at:i?null:{x:900,y:320},dir:'down'});
    if(!i)F.push({mon:true,kind:'gdoor18',x:sc.end.x,y:sc.end.y-24,col:30,r:84,onAct:()=>galdoor18()});
    else F.push({mon:true,kind:'pool18',x:sc.end.x,y:sc.end.y-10,col:30,r:84,on:()=>!P.flags.c18boss,onAct:()=>startEncounter({types:['ghface'],boss:true})},{mon:true,kind:'homedoor18',x:sc.end.x,y:sc.end.y-34,col:0,r:92,on:()=>!!P.flags.c18boss,onAct:()=>homedoor18()});
    sc.mid.slice(0,i?3:4).forEach((m,k)=>{if(!i)F.push({mon:true,kind:'face18',v:k,x:m.x,y:m.y-26,col:20,r:74,onAct:()=>face18(k)});F.push(ember('r'+i+k,m.x+54,m.y+30,15),orb18(m.x-62,m.y+6));if(i||k===2)F.push(heap('u'+i+k,m.x-46,m.y+38,'mshard',7));});
    const c=sc.mid[i?3:4]||sc.mid[sc.mid.length-1];if(c)F.push({kind:'chest',id,x:c.x-26,y:c.y+(i?0:10),loot:i?[['jahla',3],['mshard',12]]:[['starmilk',3],['mshard',10]],col:12});
    sc.spawn={x:sc.start.x,y:sc.start.y+36};}}));
AREAS.m_gal2.area.features[0].at={x:AREAS.m_gal1.end.x,y:AREAS.m_gal1.end.y+40};
AREAS.m_gal2.lights.push([AREAS.m_gal2.end.x,AREAS.m_gal2.end.y-40,150,.8]);

/* =========================================================
   WHO IS THERE
   ========================================================= */
const SAQ_1=['آه! وجه جديد! …لا، انتظر. ذيل جديد. الوجه ناقص.','أنا صقيل. مرآة يد. كانت لعروس، ثم كبرت العروس وصارت تنظر في مرآة أكبر.','كل مرآة في عالمكم لها باب هنا. وكل من وقف أمام مرآة وكذب على نفسه، ترك لنا شيئًا. تخيّل الزحام!','من يوم سقطتَ أنت وهناك من يلبس وجهك ويمشي به في الصالة. ألبسه للملكة، وللتاجر… مقزّز.','باب الصالة له مقبضان. واحد لا يكفي. في الغرب شعاع قمر مكسور، وفي الشرق زجاج طويل تقف خلفه فتاة في العتمة كل ليلة. ابدأ بالضوء.'];
const SAQ=areaNpc('m_saqil','صقيل','m_mir',1010,1110,MO('ghmirr',.72),{dir:'left',shown:()=>isMon()&&!F18('end'),linesFn:()=>!F18('camp')?SAQ_1:P.flags.c18boss?['رأيته يمرّ! خيالك! قال لي: صباح الخير. الخيال لا يقول صباح الخير! إلا إذا صار أحدًا.','هل تأخذني معك؟ أريد أن أرى مكانًا ليس فيه انعكاس واحد. سأنظر إلى الجدران كلها.']:!F18('light')?['الشعاع يخرج من الأسفل، ويريد النافذة الصغيرة في أعلى الغرب. ولا بد أن يمرّ بالبلورات الثلاث.','بعض المرايا مربوط بغيره. إن أدرتَ الثانية دارت الرابعة، وإن أدرتَ الرابعة دارت الخامسة.']:!F18('aisha')?['هي تمشي كما تمشي أنت، لكن بالعكس. كل الخيالات هكذا. لا تسألني لماذا، أنا مجرد زجاج.','عندها حجارة. ادفعها نحو الحجر وأنت تمشي، فيتغيّر مكانها عن مكانك.']:faces18()<4?['صرتما اثنين! أنا أعكس اثنين الآن! لم أفعل هذا منذ العرس.','في الصالة أربعة إطارات. كلهم سيقولون لك كلامًا بصوتك. لا تصدّق كل ما يقوله صوتك.']:['بقي واحد. لا إطار له. إن سألك «من أنا؟» فلا تستعجل الجواب.'],mark:()=>!F18('camp')?'!':null,
  onSaid(l){if(l!==SAQ_1||F18('camp'))return;P.flags.m18_camp=1;SFX.play('quest');notify('مهمة: شعاع القمر<small>أدِر المرايا في غرب القاعة</small>',4.4);}});
REPLIES[SAQ_1[3]]=[['hero','الصالة… هل هي الطريق إلى البيت؟']];
// the girl behind the glass
const AIS_1=['ناصر؟','…ناصر. أنت… لك مخالب.','كنت أعرف الصوت. وأعرف الخطوات. لكن لم أكن أعرف أنك صرت تحتاج إلى كل هذا المكان على الأرض.','لا، لا تبتعد. تعال. أرني عينيك.','هو أنت. …لماذا تبكي؟ أنا التي يجب أن تبكي! كنت أنسج عند النافورة كل يوم، وأكلّم الماء، والناس ينظرون إليّ!','كان للبركة مقبض من جهتي أيضًا. شددتُه كل ليلة. الليلة… شدّ أحد من هناك.','لن أرجع. لا تقل لي شيئًا. جئتَ بي أو جئتُ بنفسي، لا يهم. من هنا نمشي معًا.'];
const AISHA18=areaNpc('m_aisha18','عائشة','m_mir',1440,760,LOOKS.aisha,{dir:'left',shown:()=>isMon()&&F18('light')&&!F18('aisha'),linesFn:()=>F18('glass')?AIS_1:['ترى شفتيها تتحركان خلف الزجاج. تضع كفها عليه، وتنتظر.'],mark:()=>null,
  onSaid(l){if(l===AIS_1&&!F18('aisha'))setTimeout(()=>{if(state==='play')aishaJoins();},60);}});
REPLIES[AIS_1[1]]=[['hero','…وذيل. لا تنسي الذيل.']];
REPLIES[AIS_1[3]]=[['hero','عائشة، الذي أمامك ليس… أنا لا أعرف إن كنتُ ما زلتُ…']];
REPLIES[AIS_1[6]]=[['hero','كنت سأقول: شكرًا.']];
const MIR_V=[SAQ,AISHA18,
  areaNpc('m_saqilv','صقيل','m_village',1120,705,MO('ghmirr',.66),{dir:'left',shown:()=>isMon()&&F18('end'),lines:['هذا الجدار رائع. بُنّي. لا يلمع. نظرتُ إليه ساعة كاملة ولم يرَني.','طلبت مني الملكة أن تنظر في وجهي. نظرت، ثم قالت: «لا بأس». هل هذا كلام طيب؟ قلبي يقول نعم.']}),
  areaNpc('m_twinv','الخيال','m_village',262,262,MO('ghface',.4),{dir:'right',shown:()=>isMon()&&F18('twin')&&F18('end'),lines:['أقف هنا لأن الماء قريب. ليس لأنني أريد أن أرجع إليه.','قالت لي المرأة الجرّة: «كُل». قلت: ليس لي فم. قالت: «كُل مع ذلك». …كان لذيذًا.','حين تسترد وجهنا، لا تنسَ أن تنظر في الماء مرة. فقط لأعرف كيف نبدو.']}),
  areaNpc('m_sewv','خيّاطة الأشنة','m_village',170,300,MO('ghspider',.62),{dir:'right',shown:()=>isMon()&&townLv('loom')>0,lines:['تنسج بيدين فقط! اثنتين! ومع ذلك غلبتني في العقدة السابعة.','قلت لها: خيطي أقوى. قالت: خيطي أدفأ. فخلطناهما. انظر إلى القماش! لا ينقطع، ولا يبرد.']})];
LAZY_M.push(...MIR_V);
Object.assign(TOPICS,{m_saqil:[['هل تعرف صاحب الوجوه؟',['وقف أمامي مرة. فقط مرة.','لم أعكس شيئًا. أنا مرآة، وهذا لم يحدث لي قط. كان هناك رجل… ولم يكن في الزجاج أحد.'],()=>F18('camp')],['ومن يقف في آخر الصالة؟',['أنت. لا، ليس أنت. الذي يبقى حين تذهب أنت.','كلنا نترك خيالًا في الماء ونمشي. أكثر الناس يرجعون كل صباح. أنت لم ترجع.'],()=>F18('light')]]});

// the village: the mirror that stood up beside the pool, and her loom
AREAS.m_village.area.features.push({mon:true,kind:'mirgate',x:420,y:214,col:0,r:60,on:()=>isMon()&&F18('open'),onAct:()=>{SFX.play('mystic');resetMeter();enterArea('m_mir',{x:900,y:1236},'up');}});

const HASA_18=['تأخرتَ الليلة. كنت أعرف أنك ستأتي. المقبض لا يترك أحدًا ينام.','اسمعني. ثمانية أشياء عادت إليك. لو أردتَ أن تبقى هنا بقية عمرك لما لامك أحد، وأنا أولهم.','لكن البيت لا يُترك مفتوح الباب هكذا. وخلف البركة قاعة، فيها كل مرآة وقف أمامها بشر.','من القاعة يبدأ طريق البيت. لكن هناك من يمشي فيها بوجهك، يا ناصر. ويلبسه لمن هزمتَهم واحدًا واحدًا.','انظر في البركة. وشدّ المقبض. …وإن شدّ معك أحد من الجهة الأخرى، فلا تترك.'];
const HASA_18B=['إذن هذه هي. التي كانت تكلّم الماء.','يا بنتي، كنا نسمعك. كل ليلة. كانت القرية تطفئ نارها قليلًا كي تسمع أوضح.','نقنوق حفظ أغنيتك. يغنّيها خطأ. لا تصلحيها له، أرجوك. صارت أغنيته.'];
const HASA_END18=['رأيتُ وجهك من بعيد وأنت تمشي نحوي، فقلت: وصل إلى الباب.','«من هناك؟» نعم. هذا أصعب سؤال في العالمين.','عرفتَ الطريق الآن. لن يضيع منك بعدها أبدًا. ولم يبقَ إلا ما تقوله حين ينفتح الباب.','وجهك عند صاحب الوجوه نفسه. لا في صالة ولا في إطار. يلبسه هو، تحت كل الوجوه، لأنه أول وجه أحبّه.','كان إنسانًا، هل تعلم؟ كان له باب أيضًا، ودقّ عليه… ولم يعرفه أحد. ارتح الليلة. الطريق القادم أوله هنا، وآخره بيتك.'];
{const L0=ELDER.linesFn,M0=ELDER.mark,S0=ELDER.onSaid,E=()=>F17('end');
  ELDER.linesFn=()=>!E()?L0():!F18('told')?HASA_18:P.flags.c18boss&&F18('door')?(F18('end')?['القرية هادئة الليلة. كلهم ينظرون إليك وأنت تمرّ، ثم ينظرون إلى السماء.','صاحب الوجوه يعرف أنك قادم. فلينتظر. كُل شيئًا أولًا.']:HASA_END18):F18('home')&&!F18('meet')?HASA_18B:F18('open')?['المرآة واقفة بجانب البركة. ادخل منها متى شئت.']:['انظر في بركة المرآة. وشدّ المقبض.'];
  ELDER.mark=()=>!E()?M0():isMon()&&(!F18('told')||F18('home')&&!F18('meet')&&!P.flags.c18boss||P.flags.c18boss&&F18('door')&&!F18('end'))?'!':null;
  ELDER.onSaid=l=>{
    if(l===HASA_18&&!F18('told')){P.flags.m18_told=1;SFX.play('quest');openCard('الفصل الثامن عشر','باب المرآة','كل من هزمتَه ينتظرك خلف الماء.<br>وكلهم يلبسون وجهك.',()=>notify('مهمة: بركة المرآة<small>شدّ المقبض</small>',4.4));}
    else if(l===HASA_18B&&!F18('meet')){P.flags.m18_meet=1;monSpark(8);SFX.play('heal');}
    else if(l===HASA_END18&&!F18('end')){P.flags.m18_end=1;monSpark(45);SFX.play('fanfare');notify('+٤٥ شرر<small>يتبع: الفصل التاسع عشر والأخير، الوجه الأخير</small>',4.8);}
    else S0(l);};}
REPLIES[HASA_18[1]]=[['hero','أمي تضع لي صحنًا كل ليلة. أعرف أنها تضعه.']];
REPLIES[HASA_18B[0]]=[['aisha','السلام عليكم يا عمّ… حصى؟']];
REPLIES[HASA_18B[1]]=[['aisha','كنت أظن أنني أكلّم الماء وحده.']];
REPLIES[HASA_END18[1]]=[['hero','أردت أن أقول: أنا. لكن الكلمة احتاجت إلى وجه.'],['aisha','كانت ستفتح لك. أنا متأكدة. لكنك تريد أن تعطيها ابنها كله.']];
REPLIES[HASA_END18[4]]=[['hero','إذن لن أذهب لأهزمه فقط.']];

/* ---------- the pool ---------- */
const MIR_DOOR=['في وسط الماء مقبض من نحاس، مثل مقبض باب قديم. تلمسه، فإذا هو دافئ.','تشدّ. لا شيء. تشدّ مرة أخرى… فيشدّ أحد من الجهة الأخرى!','عائشة: «…ناصر؟ هل هذا أنت؟ لا تترك!»','تشدّان معًا. يرتفع الماء كله واقفًا بجانب البركة، ويصير مرآة أطول منك.','وخيالها؟ اختفى. صوتها يأتي من داخل المرآة، من بعيد: «الدنيا مظلمة هنا… ناصر، أين الضوء؟»'];
const MIR_BOTH=['تنظران في البركة معًا. لأول مرة منذ زمن طويل، خيالان في ماء واحد: وحش وفتاة.','في القاع ترى عائشة ساحة عين الوادي. أمها جالسة عند النافورة، وفي حضنها النسيج الذي لم يكتمل.','ترفع أم عائشة رأسها، كأنها سمعت شيئًا. ثم تلمس الماء بطرف إصبعها.'];
REPLIES[MIR_BOTH[2]]=[['aisha','أنا بخير يا أمي. نحن بخير. اتركي الغرزة الأخيرة لي.']];
const mirMirror=()=>F18('told')&&!F18('open')&&!cityMirror()?MIR_DOOR:F18('aisha')&&!F18('both')?MIR_BOTH:null;
function mirMirrorSaid(l){
  if(l===MIR_DOOR){P.flags.m18_open=1;SFX.play('special');shake(6,.5);saveGame();notify('انفتح باب المرآة<small>ادخل من المرآة الواقفة بجانب البركة</small>',4.4);return true;}
  if(l===MIR_BOTH){P.flags.m18_both=1;monSpark(16);SFX.play('levelUp');notify('خيالان في ماء واحد<small>+١٦ شرر</small>',3.4);return true;}return false;}

/* =========================================================
   THE END OF THE CHAPTER
   ========================================================= */
function faceWon(){P.flags.c18boss=1;P.inv.homeway=1;return F18('twin')?' ومن كفّه يخرج خيط ضوء رفيع، ويلتفّ حول معصمك. طرفه الآخر مشدود إلى مكان بعيد.':' يتفتت الزئبق قطرات صغيرة، كل قطرة فيها بيتكم. ومن آخر قطرة يخرج خيط ضوء، ويلتفّ حول معصمك.';}
function faceEnd(){monSkin();P.hp=null;P.mp=null;P.ally={hp:null,mp:null};healPets();updateHud(false);
  openCard('الفصل الثامن عشر','«من أنا؟»',(F18('twin')?'مشى خيالك معك حتى آخر الصالة، خطوة بخطوة، لكنه هذه المرة لم يقلّدك. حين تعثرتَ أنت، أمسك هو بك.':'سكتت الصالة. مشيتَ فوق الزئبق الميت، ولم ينظر إليك منه أحد.')+'<br>وخلف البركة، حيث لم يكن هناك شيء، ظهر باب من خشب تعرفه.<br>يتبع: الفصل التاسع عشر، الوجه الأخير',
    ()=>{notify('طريق البيت<small>من صفحة «الرحلة» تنتقل إلى أي أرض زرتها</small>',4.8);notify('المس الباب<small>أمامك، في آخر الصالة</small>',4);});}
const mirQuest=()=>[[F18('told'),'كلّم الشيخ حصى'],[F18('open'),'شدّ المقبض في بركة المرآة'],[F18('camp'),'كلّم صقيل في قاعة المرايا'],[F18('light'),'شعاع القمر: من البلورات الثلاث إلى النافذة'],[F18('aisha'),'الزجاج الطويل: قفا على كل دائرتين معًا'],[F18('gate'),'افتحا باب المقبضين'],[faces18()>3,`استرد وجهك من الإطارات الأربعة (${AR(faces18())} من ٤)`],[P.flags.c18boss,'واجه الوجه المستعار'],[F18('door'),'المس الباب في آخر الصالة'],[F18('end'),'عد إلى الشيخ حصى']];
