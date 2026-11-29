// لعبة عنبر الشعبية: فريقان من الأولاد، علب فارغة (أو حجارة) مرصوصة، وكرة قماش ترمى من أربعة أمتار.
// إن سقطت العلب فنقطة، وإن أخطأت الكرة التقطها الفريق الآخر ليلمس بها الرامي فيتحوّل التصويب إليهم.
// تُلعب العصر في ساحة عين الوادي (مع حمد) وفي ساحات المدن العشر، والفوز لأول فريق يجمع خمس نقاط
'use strict';

/* =========================================================
   TEAMS IN EVERY TOWN
   ========================================================= */
const ANBAR_WIN=5,ANBAR_D=96,ANBAR_PLO=.33,ANBAR_PHI=.6;   // power window that lands the ball on the stack                       // points to win; the throw line is about four metres from the stack
const KID=(g,o)=>LK(g,Object.assign({child:true},g==='m'?{head:'kumma'}:{},o));
const ANBAR_TOWNS=[
  {id:'village',team:'أولاد عين الوادي',court:{x:576,y:628},stones:false,lv:0,kids:[['حمد','hamad'],['شمسة','shamsa'],['سلّوم',KID('m',{robe:'#e9e2d2',hw:['#ffffff','#2f6b4f']})]]},
  {id:'sidr',team:'أولاد حلّة السدر',stones:true,lv:1,kids:[['مهنّا',KID('m',{robe:'#8a5a3a',hw:['#f3ead8','#8a4a3a']})],['ريّا',KID('f',{dress:'#a8322a',dressSh:'#7a2018'})],['زهران',KID('m',{robe:'#cdb08a',hw:['#ffffff','#2f5f8f']})]]},
  {id:'ghaim',team:'أولاد رأس الغيم',stones:true,lv:2,kids:[['صقر',KID('m',{robe:'#6f8fa8',hw:['#f7f3ea','#1f3550']})],['غيوم',KID('f',{dress:'#4f6f8f',dressSh:'#3a5470'})],['هزّاع',KID('m',{robe:'#b8a07a',hw:['#ffffff','#7a2f2a']})]]},
  {id:'qurm',team:'أولاد قرية القرم',stones:false,lv:2,kids:[['سيف',KID('m',{robe:'#cfe0e6',hw:['#ffffff','#2f6b4f']})],['موزة',KID('f',{dress:'#2f6b4f',dressSh:'#235040'})],['جمعة',KID('m',{robe:'#e9e2d2',hw:['#ffffff','#a8322a']})]]},
  {id:'lulu',team:'أولاد مرسى اللؤلؤ',stones:false,lv:3,kids:[['نوخذة الصغير',KID('m',{robe:'#f3ead8',hw:['#ffffff','#2f5f8f']})],['لؤلؤة',KID('f',{dress:'#2f5f8f',dressSh:'#244a70'})],['بدر',KID('m',{robe:'#cdb08a',hw:['#f7f3ea','#c9a046']})]]},
  {id:'manjam',team:'أولاد بيت المنجم',stones:true,lv:4,kids:[['حديد',KID('m',{robe:'#8a6a4a',hw:['#e9dcc0','#5a3a1c']})],['نحاسة',KID('f',{dress:'#b87333',dressSh:'#8a5222'})],['صخر',KID('m',{robe:'#a8794a',hw:['#ffffff','#2a2018']})]]},
  {id:'abraj',team:'أولاد مدينة الأبراج',stones:true,lv:5,kids:[['برج',KID('m',{robe:'#d9c08e',hw:['#ffffff','#7a2f5a']})],['منار',KID('f',{dress:'#7a2f5a',dressSh:'#5a2042'})],['عامر',KID('m',{robe:'#e9e2d2',hw:['#f7f3ea','#c9a046']})]]},
  {id:'dabab',team:'أولاد عين الضباب',stones:false,lv:6,kids:[['خريف',KID('m',{robe:'#5f8a44',hw:['#ffffff','#2f6b4f']})],['ندى',KID('f',{dress:'#4f8a3a',dressSh:'#3a6a2a'})],['سهيل الصغير',KID('m',{robe:'#cdb08a',hw:['#ffffff','#a8322a']})]]},
  {id:'luban',team:'أولاد سوق اللبان',stones:false,lv:7,kids:[['لبان',KID('m',{robe:'#e6dcc6',hw:['#ffffff','#8a6a3a']})],['حوجرية',KID('f',{dress:'#c9a046',dressSh:'#a8822e'})],['ظفار',KID('m',{robe:'#b8a07a',hw:['#f7f3ea','#2f5f8f']})]]},
  {id:'rih',team:'أولاد حصن الريح',stones:false,lv:8,kids:[['ريح',KID('m',{robe:'#3a4652',hw:['#e9e2d2','#a8322a']})],['هبوب',KID('f',{dress:'#4a5a6a',dressSh:'#36424e'})],['شاهين',KID('m',{robe:'#8a8f96',hw:['#ffffff','#2a2018']})]]},
  {id:'bayda',team:'أولاد المدينة البيضاء',stones:false,lv:9,kids:[['أبيض',KID('m',{robe:'#ffffff',hw:['#efe7d6','#c9a046']})],['ثلجة',KID('f',{dress:'#efe7d6',dressSh:'#d6cbb3'})],['نور',KID('m',{robe:'#e6dccb',hw:['#ffffff','#2f5f8f']})]]},
];
const MY_TEAM=[['سالم الصغير',KID('m',{robe:'#f8f6f0',hw:['#ffffff','#c0392b']})],['عزّان',KID('m',{robe:'#e9d8b8',hw:['#ffffff','#2f5f8f']})]];
const anbarOpen=()=>{const h=hourNow();return h>=15&&h<19;};
SHOP.anbar={title:'لعبة عنبر',sub:'',tabs:[['anbar','عنبر']],stock:[]};
ITEMS.anbarball={name:'كرة عنبر الذهبية',slot:'acc',icon:'amulet',col:'#c9a046',stats:{agi:4,luk:4},price:0,desc:'كرة قماش مخيطة بنقش السدو، يهديها أولاد عُمان لبطل عنبر الذي غلب فرق المدن الإحدى عشرة.'};
ACH.push({id:'anbar1',name:'رمية موفقة',desc:'افز في أول مباراة عنبر.',test:()=>P.anbar&&Object.keys(P.anbar).length>0});
ACH.push({id:'anbar11',name:'بطل عنبر',desc:'اغلب أولاد عين الوادي والمدن العشر في لعبة عنبر.',test:()=>P.anbar&&Object.keys(P.anbar).length>=ANBAR_TOWNS.length});

// a captain stands at each town square in the afternoon; in Ayn al-Wadi it is Hamad himself
const ANBAR_CAPT={};
for(const T of ANBAR_TOWNS){
  if(T.id==='village'){const h=NPCS.find(n=>n.id==='hamad');h.anbar=T;ANBAR_CAPT.village=h;continue;}
  const sc=AREAS[T.id],pl=sc.area.plaza;T.court={x:pl.x,y:pl.y+Math.round(pl.ry*.15)};
  const [spot]=clearSpots(sc,1,[[T.court.x,T.court.y,120]],60);
  const [nm,look]=T.kids[0];
  const n=areaNpc('anbar_'+T.id,nm,'none',spot.x,spot.y,look,{dir:'down',shop:'anbar',lines:[`نلعب عنبر كل عصر في الساحة. نحن ${T.team}!`,'رصّة علب، وكرة قماش، ورمية من أربعة أمتار. تتحدّانا؟'],repeat:['جاهز لعنبر؟']});
  n.anbar=T;n.home.scene=T.id;ANBAR_CAPT[T.id]=n;
}
function anbarSync(){ // captains come out in the afternoon only
  for(const id in ANBAR_CAPT){const n=ANBAR_CAPT[id];if(id==='village'){n.shop=chapterDone?'anbar':null;continue;}const on=anbarOpen()&&!ANBAR;if(on&&n.scene!==id){n.scene=id;n.x=n.home.x;n.y=n.home.y;}else if(!on&&n.scene!=='none'&&!ANBAR)n.scene='none';}
}
let anbarTown=null;
{const prevOpen=openShop;openShop=function(id){if(id==='anbar'){const n=talkNpcLast||NPCS.find(q=>q.anbar&&q.scene===scene.id);anbarTown=n&&n.anbar;SHOP.anbar.sub=anbarTown?anbarTown.team:'';}prevOpen(id);};}
let talkNpcLast=null;
{const prevOD=openDialog;openDialog=function(n){talkNpcLast=n;return prevOD(n);};}
SHOP_TABS.anbar=function(){
  const T=anbarTown;if(!T)return '';
  const won=P.anbar&&P.anbar[T.id],all=ANBAR_TOWNS.filter(q=>P.anbar&&P.anbar[q.id]).length,prize=40+T.lv*45;
  const kids=T.kids.map(k=>k[0]).join('، ');
  if(!anbarOpen())return `<p class="muted">«نلعب عنبر كل يوم من العصر لين المغرب. تعال ذاك الوقت!»</p><p class="muted">الساعة الآن ${clockLabel()}.</p>`;
  return `<p class="muted">فريقهم: ${kids}. وفريقك: أنت و${MY_TEAM.map(k=>k[0]).join(' و')}.</p>
  <p class="muted">حرّك العصا لتصوّب يمينًا ويسارًا، واضغط «تفاعل» مطوّلًا لتختار قوة الرمية ثم اتركه. إن أسقطت العلب فنقطة لفريقك. وإن أخطأت فاهرب منهم حتى لا تلمسك الكرة. وفي دورهم إن أخطأ راميهم فالتقط الكرة واضغط «تفاعل» لترميها عليه. أول فريق يجمع ${AR(ANBAR_WIN)} نقاط يفوز.</p>
  <div class="list"><div class="row"><span class="grow"><span class="val">مباراة عنبر ضد ${T.team}</span><span class="lbl">${T.stones?'هنا ما عندهم علب، يرصّون حجارة صغيرة.':'رصّة من علب المشروبات الفارغة.'}</span><span class="chips">${won?`<span class="chip up">غلبتهم ${AR(won)}</span>`:`<span class="chip up">جائزة أول فوز ${baisa(prize)}</span>`}<span class="chip">فرق غلبتها ${AR(all)} من ${AR(ANBAR_TOWNS.length)}</span></span></span><button type="button" class="btn" data-anbar="${T.id}">العب</button></div></div>`;
};
const clockLabel=()=>{const h=hourNow(),hh=Math.floor(h),mm=Math.floor((h-hh)*60);return `${AR(hh)}:${AR(String(mm).padStart(2,'0'))}`;};
SHOP_CLICKS.push(d=>{if(!d.anbar)return false;const T=ANBAR_TOWNS.find(q=>q.id===d.anbar);if(T&&anbarOpen())startAnbar(T);else SFX.play('error');return true;});

/* =========================================================
   THE MATCH (town pixels: the stack north of the court, the throw line south)
   ========================================================= */
let ANBAR=null;
function anbarLook(k){return typeof k==='string'?LOOKS[k]:k;}
function startAnbar(T){
  shopEl.hidden=true;gameEl.classList.remove('talking');state='fade';fadeEl.classList.add('on');resetInput();
  setTimeout(()=>{
    const C=T.court,S={x:C.x,y:C.y-ANBAR_D/2},L={x:C.x,y:C.y+ANBAR_D/2},cap=ANBAR_CAPT[T.id];
    const kid=(nm,look,team,x,y)=>({nm,look:anbarLook(look),team,x,y,dir:'down',phase:0,moving:false,hold:false});
    const mine=MY_TEAM.map(([nm,lk],i)=>kid(nm,lk,0,C.x-110,C.y-30+i*44)),theirs=T.kids.map(([nm,lk],i)=>kid(nm,lk,1,C.x+110,C.y-50+i*44));
    ANBAR={T,C,S,L,cap,capScene:cap.scene,heroSave:{x:hero.x,y:hero.y,dir:hero.dir},score:[0,0],phase:'intro',t0:time,mine,theirs,
      ball:{x:L.x,y:L.y,h:0,vx:0,vy:0,vh:0,fly:false,held:null},cans:[],aim:0,power:0,charging:false,pdir:1,thrower:null,target:null,turn:0,msg:null,msgT:-9,dodgeT:0,
      skill:.55+T.lv*.05,throwIdx:0};
    cap.scene='none';   // the captain joins his team on the court
    ANBAR.hidden=T.kids.filter(k=>typeof k[1]==='string').map(k=>NPCS.find(n=>n.id===k[1])).filter(n=>n&&n!==cap).map(n=>[n,n.scene]);ANBAR.hidden.forEach(([n])=>n.scene='none');
    stackCans();hero.x=L.x;hero.y=L.y;hero.dir='up';hero.moving=false;
    state='anbar';gameEl.classList.add('racing');actBtn.classList.add('ready');fadeEl.classList.remove('on');SFX.play('crowd');
    anbarMsg(`عنبر ضد ${T.team}`,'أنتم ترمون أولًا');
  },420);
}
function stackCans(){const A=ANBAR,n=A.T.stones?4:3+(A.T.lv>4?1:0);A.cans=[];for(let i=0;i<n;i++)A.cans.push({x:A.S.x,y:A.S.y,h:i*(A.T.stones?8:11),vx:0,vy:0,vh:0,spin:0,rot:0,down:false,k:i});}
function anbarMsg(a,b){ANBAR.msg=[a,b||''];ANBAR.msgT=time;}
const stackH=()=>ANBAR.cans.length*(ANBAR.T.stones?8:11);
// a throw at the stack: dir is the angle off the straight line, pw is 0..1
function throwAtStack(fromX,fromY,ang,pw){
  const A=ANBAR,dx=A.S.x-fromX,dy=A.S.y-fromY,base=Math.atan2(dy,dx),a=base+ang,L=40+pw*190,T=.42+L/520;
  A.ball={x:fromX,y:fromY-8,h:14,fly:true,held:null,t0:time,dur:T,sx:fromX,sy:fromY-8,ex:fromX+Math.cos(a)*L,ey:fromY+Math.sin(a)*L,L,Hm:L*.3,target:'stack',hit:false};
  SFX.play('swing');
}
function throwAtKid(from,to,acc){
  const A=ANBAR,lead=.35,tx=to.x+(to.vx||0)*lead+(Math.random()-.5)*(1-acc)*80,ty=to.y+(to.vy||0)*lead+(Math.random()-.5)*(1-acc)*80,d=Math.hypot(tx-from.x,ty-from.y);
  const ex=from.x+(tx-from.x)/d*(d+60),ey=from.y+(ty-from.y)/d*(d+60);
  A.ball={x:from.x,y:from.y,h:20,fly:true,held:null,t0:time,dur:(d+60)/300,sx:from.x,sy:from.y,ex,ey,L:d+60,Hm:14,target:to,hit:false,flat:true};
  from.hold=false;SFX.play('swing');
}
function knockCans(power){
  const A=ANBAR;SFX.play('hit');shake(3,.2);buzz(30);
  A.cans.forEach((c,i)=>{c.down=true;const a=-Math.PI/2+(Math.random()-.5)*1.6;const sp=(60+Math.random()*70)*(.7+power*.5);c.vx=Math.cos(a)*sp;c.vy=Math.sin(a)*sp;c.vh=40+Math.random()*60+i*14;c.spin=(Math.random()-.5)*14;});
}
function anbarTick(dt){
  const A=ANBAR;if(!A)return;const k=time-A.t0,C=A.C;
  time;P.clock=(P.clock??540)+dt*DAY_RATE*.25;
  // cans in the air
  for(const c of A.cans)if(c.down&&(c.h>0||Math.hypot(c.vx,c.vy)>2)){c.vh-=320*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.h+=c.vh*dt;c.rot+=c.spin*dt;if(c.h<=0){c.h=0;c.vh=Math.abs(c.vh)>60?-c.vh*.35:0;c.vx*=.6;c.vy*=.6;c.spin*=.6;}}
  // the ball
  const b=A.ball;
  if(b.fly){const q=Math.min(1,(time-b.t0)/b.dur);b.x=b.sx+(b.ex-b.sx)*q;b.y=b.sy+(b.ey-b.sy)*q;b.h=b.flat?14+20*(1-q)*.5:b.Hm*4*q*(1-q)+4*(1-q);
    if(b.target==='stack'&&!b.hit&&!A.cans[0].down){const along=Math.hypot(b.x-b.sx,b.y-b.sy),need=Math.hypot(A.S.x-b.sx,A.S.y-b.sy);
      if(along>=need-4&&along<=need+10){const lat=Math.hypot(b.x-A.S.x,b.y-A.S.y);if(lat<15&&b.h<stackH()+10){b.hit=true;knockCans(Math.min(1,b.L/180));}}}
    if(b.target&&b.target!=='stack'&&!b.hit){const t=b.target;if(Math.hypot(b.x-t.x,b.y-t.y)<15&&b.h<30){b.hit=true;b.fly=false;b.vx=(b.ex-b.sx)/b.dur*.2;b.vy=(b.ey-b.sy)/b.dur*.2;onTagged(t);}}
    if(q>=1&&b.fly){b.fly=false;b.h=0;b.vx=(b.ex-b.sx)/b.dur*.25;b.vy=(b.ey-b.sy)/b.dur*.25;onLanded();}}
  else if(!b.held){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=Math.pow(.05,dt);b.vy*=Math.pow(.05,dt);b.x=clamp(b.x,C.x-170,C.x+170);b.y=clamp(b.y,C.y-150,C.y+140);}
  else{b.x=b.held.x+6;b.y=b.held.y-1;b.h=18;}
  const ph=A.phase;
  if(ph==='intro'){if(k>1.6)beginAim();}
  else if(ph==='aim')aimTick(dt);
  else if(ph==='point'){if(k>1.6){if(A.score[A.turn]>=ANBAR_WIN){finishAnbar();return;}stackCans();A.turn?beginTheirThrow():beginAim();}}
  else if(ph==='switch'){if(k>1.25&&A.next){const f=A.next;A.next=null;f();}}
  else if(ph==='dodge')dodgeTick(dt,k);
  else if(ph==='theirs')theirsTick(dt,k);
  else if(ph==='chase')chaseTick(dt,k);
  // the kids on the side line walk back to their places when idle
  for(const q of [...A.mine,...A.theirs])if(q.idle){const hx=q.team?C.x+110:C.x-110,hy=q.slot;walkTo(q,hx,hy,70,dt);}
}
function walkTo(q,x,y,sp,dt){const dx=x-q.x,dy=y-q.y,d=Math.hypot(dx,dy);if(d<3){q.moving=false;q.vx=q.vy=0;return true;}const s=Math.min(d,sp*dt);q.vx=dx/d*sp;q.vy=dy/d*sp;q.x+=dx/d*s;q.y+=dy/d*s;q.dir=chooseDir({x:dx/d,y:dy/d},q.dir);q.moving=true;q.phase+=dt*10;return false;}
function setIdle(){const A=ANBAR;A.mine.forEach((q,i)=>{q.idle=true;q.slot=A.C.y-30+i*44;q.hold=false;});A.theirs.forEach((q,i)=>{q.idle=true;q.slot=A.C.y-50+i*44;q.hold=false;});}
function beginAim(){const A=ANBAR;A.phase='aim';A.t0=time;A.turn=0;A.aim=(Math.random()-.5)*.3;A.power=0;A.charging=false;setIdle();hero.x=A.L.x;hero.y=A.L.y;hero.dir='up';A.ball={x:A.L.x+6,y:A.L.y-1,h:18,fly:false,held:hero};}
function aimTick(dt){
  const A=ANBAR,v=inputVector();
  if(v)A.aim=clamp(A.aim+v.x*.7*dt,-.6,.6);
  if(fishHold&&!A.charging&&!A.thrown){A.charging=true;A.power=0;A.pdir=1;}
  if(A.charging){A.power+=A.pdir*dt/1.05;if(A.power>=1){A.power=1;A.pdir=-1;}if(A.power<=0){A.power=0;A.pdir=1;}
    if(!fishHold){A.charging=false;A.thrown=true;throwAtStack(hero.x,hero.y,A.aim,A.power);hero.dir='up';}}
}
function onLanded(){
  const A=ANBAR,b=A.ball;
  if(b.target==='stack'){A.thrown=false;
    if(b.hit){A.score[A.turn]++;A.phase='point';A.t0=time;SFX.play(A.turn?'cancel':'quest');anbarMsg(A.turn?`نقطة لـ${A.T.team}`:'نقطة لفريقك!',`${AR(A.score[0])} مقابل ${AR(A.score[1])}`);return;}
    // missed: the other team goes for the ball
    if(A.turn===0){A.phase='dodge';A.t0=time;A.dodgeT=8;anbarMsg('أخطأت! اهرب منهم','لا تخلّ الكرة تلمسك ثماني ثوانٍ');A.theirs.forEach(q=>q.idle=false);A.mine.forEach(q=>q.idle=true);}
    else{A.phase='chase';A.t0=time;A.dodgeT=10;anbarMsg('أخطأ راميهم!','التقط الكرة وارمها عليه');A.mine.forEach(q=>q.idle=false);A.theirs.forEach(q=>q.idle=q!==A.thrower);}
    return;}
  // a throw at a kid that missed: the ball lies where it fell
}
function onTagged(t){
  const A=ANBAR;SFX.play('hit');buzz(40);
  if(A.phase==='dodge'&&t===hero){A.phase='switch';A.t0=time;anbarMsg('لمستك الكرة!',`الدور لـ${A.T.team}`);A.next=()=>{stackCans();beginTheirThrow();};}
  else if(A.phase==='chase'&&t===A.thrower){A.phase='switch';A.t0=time;anbarMsg(`لمستَ ${t.nm}!`,'الدور رجع لفريقك');SFX.play('quest');A.next=()=>{stackCans();beginAim();};}
}
// you dodge: their kids pick the ball up and throw it at you
function dodgeTick(dt,k){
  const A=ANBAR,b=A.ball,C=A.C,v=inputVector();
  if(v){const sp=130;hero.x=clamp(hero.x+v.x*sp*dt,C.x-160,C.x+160);hero.y=clamp(hero.y+v.y*sp*dt,C.y-140,C.y+130);hero.dir=chooseDir(v,hero.dir);hero.moving=true;hero.phase+=dt*11;hero.vx=v.x*sp;hero.vy=v.y*sp;}else{hero.moving=false;hero.vx=hero.vy=0;}
  A.dodgeT-=dt;if(A.dodgeT<=0){A.phase='switch';A.t0=time;anbarMsg('صمدت!','الدور باقٍ لفريقك');SFX.play('quest');A.next=()=>{stackCans();beginAim();};return;}
  kidsChase(A.theirs,hero,dt);
}
// their throw at the stack
function beginTheirThrow(){
  const A=ANBAR;A.phase='theirs';A.t0=time;A.turn=1;setIdle();hero.x=A.C.x-110;hero.y=A.C.y+70;hero.dir='right';
  const th=A.theirs[A.throwIdx++%A.theirs.length];th.idle=false;A.thrower=th;th.x=A.L.x;th.y=A.L.y;th.dir='up';A.ball={x:th.x+6,y:th.y-1,h:18,fly:false,held:th};A.tThrow=time+1.1+Math.random()*.6;
  anbarMsg(`دور ${A.T.team}`,`يرمي ${th.nm}`);
}
function theirsTick(dt,k){
  const A=ANBAR;
  if(A.ball.held&&time>A.tThrow){const s=A.skill,hitChance=.25+s*.45,ok=Math.random()<hitChance,ang=ok?(Math.random()-.5)*.18:(Math.random()<.5?-1:1)*(.18+Math.random()*.3),pw=ok?ANBAR_PLO+.04+Math.random()*(ANBAR_PHI-ANBAR_PLO-.08):Math.random()<.5?.08+Math.random()*.2:.72+Math.random()*.25;
    throwAtStack(A.thrower.x,A.thrower.y,ang,pw);}
}
// you chase: pick the ball up and tag their thrower, who runs away
function chaseTick(dt,k){
  const A=ANBAR,b=A.ball,C=A.C,v=inputVector(),th=A.thrower;
  if(v){const sp=135;hero.x=clamp(hero.x+v.x*sp*dt,C.x-165,C.x+165);hero.y=clamp(hero.y+v.y*sp*dt,C.y-145,C.y+135);hero.dir=chooseDir(v,hero.dir);hero.moving=true;hero.phase+=dt*11;}else hero.moving=false;
  A.dodgeT-=dt;if(A.dodgeT<=0){A.phase='switch';A.t0=time;anbarMsg('ما لحقتوه!',`الدور باقٍ لـ${A.T.team}`);SFX.play('cancel');A.next=()=>{stackCans();beginTheirThrow();};return;}
  if(!b.held&&!b.fly&&Math.hypot(hero.x-b.x,hero.y-b.y)<16){b.held=hero;SFX.play('tap');}
  if(b.held===hero&&A.wantThrow){A.wantThrow=false;const d=Math.hypot(th.x-hero.x,th.y-hero.y),acc=clamp(1.15-d/220,.25,.95);throwAtKid(hero,th,acc);b.held=null;}
  A.wantThrow=false;
  // the thrower runs from whoever has the ball
  const holder=b.held||{x:b.x,y:b.y},dx=th.x-holder.x,dy=th.y-holder.y,d=Math.hypot(dx,dy)||1,sp=95+A.skill*30;
  th.vx=dx/d*sp;th.vy=dy/d*sp;th.x=clamp(th.x+th.vx*dt,C.x-160,C.x+160);th.y=clamp(th.y+th.vy*dt,C.y-140,C.y+130);
  if(th.x<=C.x-159||th.x>=C.x+159){th.y+=Math.sign(C.y-th.y||1)*sp*dt;}th.dir=chooseDir({x:dx,y:dy},th.dir);th.moving=true;th.phase+=dt*10;
  kidsChase(A.mine,th,dt,true);
}
// the AI side: run for the loose ball, then throw it at the target after a short wind-up
function kidsChase(team,target,dt,friendly){
  const A=ANBAR,b=A.ball;
  if(b.held&&team.includes(b.held)){const h=b.held;h.wind=(h.wind||0)+dt;h.moving=false;h.dir=chooseDir({x:target.x-h.x,y:target.y-h.y},h.dir);
    if(h.wind>(friendly?.5:.7-A.skill*.25)){h.wind=0;const d=Math.hypot(target.x-h.x,target.y-h.y),acc=clamp((friendly?.95:.7+A.skill*.3)-d/(friendly?320:260),.15,.92);b.held=null;throwAtKid(h,target,acc);}
    team.forEach(q=>{if(q!==h&&!q.idle)walkTo(q,target.x+(q.x>target.x?60:-60),target.y,60,dt);});return;}
  if(b.fly||b.held)return;
  const free=team.filter(q=>!q.idle);let best=null,bd=1e9;for(const q of free){const d=Math.hypot(q.x-b.x,q.y-b.y);if(d<bd){bd=d;best=q;}}
  for(const q of free){if(q===best){if(walkTo(q,b.x,b.y,friendly?110:100+A.skill*25,dt)||bd<12){b.held=q;q.wind=0;}}else walkTo(q,target.x+(q.x>target.x?70:-70),target.y+(q.y>target.y?40:-40),55,dt);}
}
function anbarPress(){
  const A=ANBAR;if(!A)return;
  if(A.phase==='done'){if(time-A.doneT>.6)endAnbar();return;}
  if(A.phase==='chase')A.wantThrow=true;
}
function finishAnbar(){
  const A=ANBAR;A.phase='done';A.doneT=time;A.won=A.score[0]>A.score[1];A.prize=0;
  if(A.won){P.anbar=P.anbar||{};const first=!P.anbar[A.T.id];P.anbar[A.T.id]=(P.anbar[A.T.id]||0)+1;
    if(first){A.prize=40+A.T.lv*45;P.money+=A.prize;}
    achUnlock('anbar1');
    if(Object.keys(P.anbar).length>=ANBAR_TOWNS.length&&!P.inv.anbarball){P.inv.anbarball=1;A.champ=true;achUnlock('anbar11');}
    SFX.play('fanfare');}
  else SFX.play('cancel');
  saveGame();
}
function endAnbar(){
  const A=ANBAR;state='fade';fadeEl.classList.add('on');
  setTimeout(()=>{ANBAR=null;gameEl.classList.remove('racing');state='play';talkCooldown=.5;A.cap.scene=A.capScene;(A.hidden||[]).forEach(([n,s])=>n.scene=s);hero.x=A.heroSave.x;hero.y=A.heroSave.y;hero.dir=A.heroSave.dir;hero.moving=false;snapCamera();fadeEl.classList.remove('on');
    if(A.champ){notify('صرت بطل عنبر!<small>أهداك الأولاد كرة عنبر الذهبية. البسها من القائمة ← العتاد</small>',4);$('menuDot').hidden=false;}},420);
}

/* ---------- 2D drawing (when 3D is not available) and the score board over both ---------- */
function anbarDrawables(push){
  const A=ANBAR;if(!A||GL.ok)return;
  for(const q of [...A.mine,...A.theirs])push({y:q.y,x:q.x,draw:(g,t)=>drawPerson(g,q.x,q.y,q.dir,q.look,t,q.moving,q.phase)});
  for(const c of A.cans)push({y:c.y+.5,x:c.x,draw:g=>{g.save();g.translate(c.x,c.y-c.h);g.rotate(c.rot);if(A.T.stones){g.fillStyle='#8a8070';ell(g,0,-4,7,5);g.fill();}else{g.fillStyle=['#c0392b','#2f6fa8','#e9b33c','#3f8a4a'][c.k%4];g.fillRect(-4,-11,8,11);g.fillStyle='#d9d9d9';g.fillRect(-4,-11,8,2);}g.restore();}});
  const b=A.ball;push({y:b.y+.6,x:b.x,draw:g=>{g.fillStyle='rgba(0,0,0,.25)';ell(g,b.x,b.y,4,1.6);g.fill();g.fillStyle='#c9a046';circ(g,b.x,b.y-b.h,4.4);g.strokeStyle='#7a2f2a';g.lineWidth=1;g.beginPath();g.arc(b.x,b.y-b.h,4.4,0,Math.PI);g.stroke();}});
}
{const prevMD=marketDrawables;marketDrawables=push=>{prevMD(push);anbarDrawables(push);};}
function drawAnbarHud(g){
  const A=ANBAR,W=view.w,H=view.h,font=(w,s)=>`${w} ${s}px system-ui,-apple-system,"SF Arabic",sans-serif`;
  g.textAlign='center';g.textBaseline='middle';
  const bw=Math.min(360,W-40),x0=(W-bw)/2,y0=insets.t+10;
  g.fillStyle='rgba(30,18,8,.7)';rr(g,x0,y0,bw,40,12);g.fill();
  g.font=font(800,14);g.fillStyle='#fdf3dc';g.textAlign='right';g.fillText('فريقك',x0+bw-14,y0+20);g.textAlign='left';g.fillText(A.T.team,x0+14,y0+20);
  g.textAlign='center';g.font=font(900,20);g.fillStyle='#ffd36b';g.fillText(`${AR(A.score[0])} - ${AR(A.score[1])}`,W/2,y0+21);
  if((A.phase==='dodge'||A.phase==='chase')&&A.dodgeT>0){g.font=font(800,15);g.fillStyle='rgba(30,18,8,.7)';rr(g,W/2-40,y0+46,80,26,10);g.fill();g.fillStyle='#fdf3dc';g.fillText(`${AR(Math.ceil(A.dodgeT))} ث`,W/2,y0+59);}
  if(A.msg&&time-A.msgT<2.2){const q=time-A.msgT;g.globalAlpha=Math.min(1,(2.2-q)*2);g.font=font(800,19);g.lineWidth=4;g.strokeStyle='rgba(30,15,5,.85)';g.strokeText(A.msg[0],W/2,H*.3);g.fillStyle='#fff6d6';g.fillText(A.msg[0],W/2,H*.3);
    if(A.msg[1]){g.font=font(700,13);g.strokeText(A.msg[1],W/2,H*.3+24);g.fillStyle='#f3dfb4';g.fillText(A.msg[1],W/2,H*.3+24);}g.globalAlpha=1;}
  if(A.phase==='aim'){
    // the power meter beside the button, and the hint
    const ab=actBtn.getBoundingClientRect(),cr=canvas.getBoundingClientRect(),cx=ab.left-cr.left+ab.width/2,cy=ab.top-cr.top-24;
    g.fillStyle='rgba(30,18,8,.7)';rr(g,cx-60,cy-9,120,18,9);g.fill();
    g.fillStyle='rgba(126,224,138,.55)';g.fillRect(cx-54+108*ANBAR_PLO,cy-5,108*(ANBAR_PHI-ANBAR_PLO),10);
    g.fillStyle='#ffd36b';rr(g,cx-54,cy-5,Math.max(4,108*A.power),10,5);g.fill();
    if(time-A.t0<6){g.font=font(700,13);const m='العصا: يمين ويسار للتصويب · «تفاعل» مطوّلًا للقوة ثم اتركه';const tw=g.measureText(m).width+24;g.fillStyle='rgba(30,18,8,.7)';rr(g,W/2-tw/2,H-insets.b-36,tw,26,10);g.fill();g.fillStyle='#fdf3dc';g.fillText(m,W/2,H-insets.b-23);}
  }
  if(A.phase==='chase'&&A.ball.held===hero){g.font=font(700,13);const m='اضغط «تفاعل» لترمي الكرة عليه';const tw=g.measureText(m).width+24;g.fillStyle='rgba(30,18,8,.7)';rr(g,W/2-tw/2,H-insets.b-36,tw,26,10);g.fill();g.fillStyle='#fdf3dc';g.fillText(m,W/2,H-insets.b-23);}
  if(A.phase==='done'&&time-A.doneT>.4){const pw=Math.min(340,W-40),ph=160,px=(W-pw)/2,py=(H-ph)/2;
    g.fillStyle='rgba(30,18,8,.92)';rr(g,px,py,pw,ph,16);g.fill();g.strokeStyle='#d9a85c';g.lineWidth=2;g.stroke();
    g.fillStyle=A.won?'#ffd36b':'#fdf3dc';g.font=font(900,22);g.fillText(A.won?'فاز فريقك!':`فاز ${A.T.team}`,W/2,py+32);
    g.fillStyle='#fdf3dc';g.font=font(600,13);g.fillText(`النتيجة ${AR(A.score[0])} مقابل ${AR(A.score[1])}`,W/2,py+64);
    g.fillText(A.prize?`ربحت ${AR(A.prize)} بيسة`:A.won?'غلبتهم من قبل، وغلبتهم مرة ثانية!':'تعال بكرة العصر وجرّب مرة ثانية',W/2,py+90);
    g.font=font(700,12);g.fillStyle='#e9c98a';g.fillText('اضغط «تفاعل» للعودة',W/2,py+134);}
}
