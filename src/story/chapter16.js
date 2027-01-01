// الفصل السادس عشر: نهر النسيان — السباحة في ماء يُنسي، وثلاث جزر تتذكر فيها اليدان، والقارب في المنحدر، ومغارة الجِرار، وحيّة النسيان
'use strict';

Object.assign(BIOMES,{
  ghriver:{base:['#2a4a50','#254248','#325a5c'],speck:['#7ac0b0','#c8e8d0','#1a3036'],path:'#8a9a86',pathEdge:'rgba(10,24,30,.5)',grass:'rgba(140,220,190,.4)',tree:'mangrove',rock:'mossrock',bare:'reeds',step:'dirt',music:'night',townMusic:'night',water:['#26366e','#0c1230'],
    bt:{s0:'#0c1a30',s1:'#4a8a9a',r0:'#14303c',r1:'#2a5a60',g0:'#3a6a66',g1:'#1a3438',grass:'rgba(150,230,200,.35)'}},
  ghjars:{base:['#2a1c22','#24181e','#34242a'],speck:['#e0a070','#6ab0c8','#f6d8b0'],floor:['#6a4638','#5e3e32'],wall:['#1a1018','#4a2e28','#d88a5a'],step:'stone',music:'fort',dark:true,crystal:'mushroom',
    bt:{s0:'#120a14',s1:'#8a5040',r0:'#2a1a1e',r1:'#5a3a32',g0:'#7a5242',g1:'#32201e',grass:'rgba(240,180,130,.25)'}}});
const F16=k=>!!P.flags['m16_'+k],hands16=()=>[1,2,3].filter(k=>F16('h'+k)).length;

/* =========================================================
   SWIMMING: the current pulls west, and the water takes what it touches
   ========================================================= */
const LETHE={v:0,t:0,el:null,dry:null,sc:null};
const wetAt=(x,y)=>!!(scene.area&&scene.area.river&&riverWet(scene.area,x,y)),wet=()=>isMon()&&wetAt(hero.x,hero.y);
const swimTime=()=>(OPT.timing==='off'?11:6.5)*(1+townLv('dock')*.12)*(hasNode('p7')?1.25:1),swimK=()=>!scene.area||!scene.area.river||!wet()?1:hasNode('w8')?.78:.64;
function letheHud(show,name,v,note,hot,cool){
  if(!LETHE.el){const el=LETHE.el=document.createElement('div');el.id='lethe';el.className='heat';el.hidden=true;el.innerHTML='<b></b><i><u></u></i><small></small>';gameEl.appendChild(el);}
  const el=LETHE.el;if(el.hidden===show)el.hidden=!show;if(!show)return;el.firstChild.textContent=name;el.lastChild.textContent=note;el.querySelector('u').style.width=(v*100).toFixed(0)+'%';el.classList.toggle('hot',!!hot);el.classList.toggle('cool',!!cool);
}
function riverTick(){
  const dt=Math.min(.1,Math.max(0,time-LETHE.t));LETHE.t=time;
  if(scene.id==='m_rapids'&&isMon()){letheHud(state==='play','القارب',RAFT.hull/raftMax(),RAFT.hull<2?'لوح واحد بقي!':'',RAFT.hull<2);return;}
  const on=isMon()&&scene.id==='m_river';if(!on){if(LETHE.el&&!LETHE.el.hidden)letheHud(false);LETHE.v=0;LETHE.sc=null;return;}
  if(LETHE.sc!==scene){LETHE.sc=scene;LETHE.v=0;LETHE.dry={x:2150,y:1150};}
  const w=wet();letheHud(state==='play'&&(w||LETHE.v>.01),'النسيان',LETHE.v,w?(LETHE.v>.6?'اخرج من الماء!':'اسبح إلى أقرب يابسة'):'تتذكّر من جديد',w&&LETHE.v>.6,!w);
  if(state!=='play')return;
  if(!w){LETHE.v=Math.max(0,LETHE.v-dt/1.6);LETHE.dry={x:hero.x,y:hero.y};return;}
  if(!F16('swim')){hero.x=LETHE.dry.x;hero.y=LETHE.dry.y;resetTrail();if(toastKey!=='gate'){showToast('gate','ماء أسود لا يعكس وجهك<small>مخالبك لا تعرف كيف تسبح. كلّم من على الضفة</small>',2.4);SFX.play('blocked');}return;}
  const nx=hero.x-34*(OPT.timing==='off'?.5:1)*dt;if(nx>40&&!overlapDepth2(nx,hero.y))hero.x=nx;
  LETHE.v=Math.min(1,LETHE.v+dt/swimTime());
  if(LETHE.v>=1){LETHE.v=0;P.mon.ink=1;SFX.play('water');hero.x=LETHE.dry.x;hero.y=LETHE.dry.y;hero.moving=false;snapCamera();resetTrail();showToast('note','لفظك النهر على الضفة<small>نسيت قدراتك في أول معركة قادمة. اعبر من جزيرة إلى ورقة إلى جزيرة</small>',3.4);}
}
const overlapDepth2=(x,y)=>overlapDepth(x,y,HERO_R,collidersFor(hero))>.2;

/* =========================================================
   THE BOAT: down the rapids, between the teeth of the river
   ========================================================= */
const RAFT={hull:3,hurt:0,got:{},v:0},raftMax=()=>3+Math.ceil(townLv('dock')/2)+(OPT.timing==='off'?3:0);
const RROCKS=[],RJARS=[];
{const R=mulberry(6161);for(let y=3180,i=0;y>420;y-=i>9?185:215,i++){const gap=250+R()*400;for(const x of [215+R()*40,340+R()*50,450+R()*40,560+R()*50,680-R()*40])if(Math.abs(x-gap)>98&&R()<(i<3?.5:.72))RROCKS.push([Math.round(x),Math.round(y+R()*50-25),18+R()*9|0]);RJARS.push([Math.round(gap),Math.round(y)]);}}
function raftReset(){RAFT.hull=raftMax();RAFT.hurt=time+1.2;RAFT.got={};RAFT.v=0;hero.x=450;hero.y=3440;hero.dir='up';resetTrail();snapCamera();}
function raftMove(dt,v){   // the river does the walking: he only leans left and right
  if(scene.id!=='m_rapids'||!isMon())return v;
  if(RAFT.sc!==scene){RAFT.sc=scene;raftReset();showToast('note','مِل يمينًا ويسارًا<small>ابتعد عن الصخور، واجمع الجِرار الطافية</small>',2.8);}
  const easy=OPT.timing==='off',sp=(easy?95:135+Math.min(45,(3440-hero.y)*.02))*(time<RAFT.slow?.45:1);RAFT.v+=((v?v.x:0)*215-RAFT.v)*Math.min(1,dt*6);
  hero.y-=sp*dt;hero.x=clamp(hero.x+RAFT.v*dt,212,688);hero.dir='up';hero.moving=false;
  const hit=RROCKS.find(([x,y,r])=>Math.hypot(hero.x-x,(hero.y-y)*1.15)<r+17);
  if(hit&&time>RAFT.hurt){RAFT.hurt=time+1.1;RAFT.slow=time+.5;RAFT.v=(hero.x<hit[0]?-1:1)*190;SFX.play('hit');shake(8,.4);buzz(30);
    if(--RAFT.hull<=0){SFX.play('cancel');showToast('note','تفكّك القارب<small>ربطتَ ألواحه بيديك، فعاد كما كان. من البداية!</small>',2.8);raftReset();return null;}}
  RJARS.forEach(([x,y],k)=>{if(!RAFT.got[k]&&Math.hypot(hero.x-x,hero.y-y)<36){RAFT.got[k]=1;SFX.play('pop');}});
  if(hero.y<190&&state==='play')raftDone();
  return null;
}
function raftDone(){
  const n=Object.keys(RAFT.got).length,first=!F16('ride');P.flags.m16_ride=1;RAFT.sc=null;P.inv.clay=(P.inv.clay||0)+n;if(first)monSpark(n+8);SFX.play('fanfare');resetMeter();
  enterArea('m_jar1',null,'down');setTimeout(()=>notify(`وصل القارب إلى مغارة الجِرار<small>${AR(n)} من ${AR(RJARS.length)} جرّة: طين${first?` و${AR(n+8)} شرارة`:''}</small>`,4),900);saveGame();
}

/* =========================================================
   WHAT HANDS KNOW: a rope, a name, a jar, each followed with one finger
   ========================================================= */
const TRACES={
  1:{name:'عقدة البحّار',flag:'m16_h1',hint:['مرّر الحبل حول الوتد.','أدخله في عينه.','والآن شدّ!'],strokes:[[[40,200],[90,196],[140,170],[170,120],[160,76],[125,66],[104,96],[120,134],[170,160]],[[170,160],[220,172],[252,140],[240,100],[204,96],[176,122],[150,150],[122,178]],[[122,178],[100,206],[128,226],[190,222],[280,206]]]},
  2:{name:'اسمك',flag:'m16_h2',hint:['ابدأ من اليمين: نون، ثم ألف.','صاد، ثم راء.','والنقطة. لا تنسَ النقطة.'],strokes:[[[286,118],[286,146],[276,160],[250,162],[232,158],[226,142],[226,100],[226,58]],[[168,160],[172,140],[188,126],[206,126],[214,138],[206,154],[186,161],[166,160],[152,156],[148,140],[146,158],[128,163],[112,164],[106,176],[94,194],[72,206]],[[281,82],[286,79],[291,82]]]},
  3:{name:'جحلة الماء',flag:'m16_h3',hint:['العجلة تدور. ارفع الطين ببطء.','والآن العنق والحافة.','وخطّ أزرق، كما كانت تفعل هي.'],strokes:[[[194,226],[214,210],[232,184],[236,156],[222,130]],[[222,130],[200,112],[186,92],[184,72],[200,58]],[[236,160],[216,172],[196,158],[178,172],[160,158],[142,172],[124,158],[104,172],[84,160]]]}};
const TRC={el:null,on:false,k:0,s:0,p:0,pts:[],done:[],cur:null,down:false,slips:0};
function smooth16(P0){const o=[];for(let i=0;i<P0.length-1;i++){const a=P0[i-1]||P0[i],b=P0[i],c=P0[i+1],d=P0[i+2]||c,n=Math.max(2,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/3));for(let j=0;j<n;j++){const t=j/n,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);o.push([f(0),f(1)]);}}o.push(P0[P0.length-1]);return o;}
function traceOpen(k){
  if(state!=='play')return;state='auction';resetInput();gameEl.classList.add('talking');
  if(!TRC.el){const el=TRC.el=document.createElement('div');el.id='trace16';el.setAttribute('role','dialog');
    el.innerHTML='<div class="aucbox"><h3></h3><p class="dtxt" role="status"></p><canvas width="640" height="520" tabindex="0" aria-label="اتبع الخط بإصبعك أو بالأسهم"></canvas><div class="actions"><button type="button" class="btn ghost" data-a="out">لاحقًا</button></div></div>';gameEl.appendChild(el);
    const cv=el.querySelector('canvas'),at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*320,(e.clientY-r.top)/r.height*260];};
    cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.focus({preventScroll:true});try{cv.setPointerCapture(e.pointerId);}catch(_){}TRC.down=true;TRC.cur=at(e);traceStep(true);});
    cv.addEventListener('pointermove',e=>{if(!TRC.down)return;e.preventDefault();const L=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const q of L.length?L:[e]){TRC.cur=at(q);traceStep();}});
    for(const n of ['pointerup','pointercancel'])cv.addEventListener(n,()=>{TRC.down=false;});
    el.addEventListener('click',e=>{if(e.target.closest('[data-a]'))traceClose();});}
  Object.assign(TRC,{on:true,k,s:0,p:0,done:[],down:false,slips:0,cur:null,t0:performance.now()});TRC.el.setAttribute('aria-label',TRACES[k].name);TRC.el.querySelector('h3').textContent=TRACES[k].name;TRC.el.hidden=false;traceStroke();TRC.el.querySelector('canvas').focus({preventScroll:true});requestAnimationFrame(traceFrame);
}
function traceStroke(){TRC.pts=smooth16(TRACES[TRC.k].strokes[TRC.s]);TRC.p=0;TRC.cur=TRC.pts[0].slice();TRC.el.querySelector('.dtxt').textContent=TRACES[TRC.k].hint[TRC.s];}
function traceStep(first){
  if(!TRC.on||!TRC.cur)return;const P0=TRC.pts,[x,y]=TRC.cur,tol=OPT.timing==='off'?46:30,d=i=>Math.hypot(P0[i][0]-x,P0[i][1]-y);
  if(first&&d(TRC.p)>tol){showTraceMsg('ابدأ من النقطة المضيئة.');TRC.down=false;return;}
  let n=0;while(TRC.p<P0.length-1&&n<14&&d(TRC.p+1)<tol*.62){TRC.p++;n++;}
  if(n&&TRC.p%14<n)SFX.play('tap');
  if(!n&&d(TRC.p)>tol*1.25){TRC.slips++;TRC.p=Math.max(0,TRC.p-10);TRC.down=false;TRC.cur=P0[TRC.p].slice();SFX.play('cancel');showTraceMsg('ارتجفت مخالبك. خذ نفَسًا، وأكمل من حيث وقفت.');return;}
  if(TRC.p>=P0.length-1){TRC.done.push(P0);TRC.down=false;SFX.play('quest');buzz(20);if(++TRC.s<TRACES[TRC.k].strokes.length)traceStroke();else traceDone();}
}
const showTraceMsg=m=>{TRC.el.querySelector('.dtxt').textContent=m;};
function traceFrame(){
  if(!TRC.on)return;const t=(performance.now()-TRC.t0)/1000,g=TRC.el.querySelector('canvas').getContext('2d'),dt=Math.min(.05,t-(TRC.lt||0));TRC.lt=t;
  const kx=(keys.right?1:0)-(keys.left?1:0),ky=(keys.down?1:0)-(keys.up?1:0);if((kx||ky)&&!TRC.down){const m=Math.hypot(kx,ky);TRC.cur=[clamp(TRC.cur[0]+kx/m*95*Math.max(0,dt),0,320),clamp(TRC.cur[1]+ky/m*95*Math.max(0,dt),0,260)];traceStep();if(!TRC.on)return;}
  drawTrace(g,t);requestAnimationFrame(traceFrame);
}
function drawTrace(g,t){
  const k=TRC.k,line=(pts,c,w,n=pts.length,dash)=>{n=Math.min(n,pts.length);g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash||[]);g.beginPath();for(let i=0;i<n;i++)i?g.lineTo(pts[i][0],pts[i][1]):g.moveTo(pts[i][0],pts[i][1]);g.stroke();g.setLineDash([]);};
  g.setTransform(2,0,0,2,0,0);g.lineCap=g.lineJoin='round';
  if(k===1){g.fillStyle='#5a3a2a';g.fillRect(0,0,320,260);g.fillStyle='rgba(0,0,0,.14)';for(let i=0;i<7;i++)g.fillRect(0,i*40,320,2);g.fillStyle='#8a6040';circ(g,138,104,17);g.fillStyle='#b88a5a';circ(g,138,101,14);}
  else if(k===2){g.fillStyle='#f0e0bc';g.fillRect(0,0,320,260);g.strokeStyle='rgba(120,80,40,.25)';g.lineWidth=1;for(const y of [60,112,164,212]){g.beginPath();g.moveTo(14,y);g.lineTo(306,y);g.stroke();}}
  else{g.fillStyle='#2a3a48';g.fillRect(0,0,320,260);g.fillStyle='#4a2e24';ell(g,160,236,98,14);g.fill();g.fillStyle='#7a4a36';ell(g,160,231,92,12);g.fill();g.strokeStyle='rgba(255,220,180,.35)';g.lineWidth=2;for(let i=0;i<4;i++){const a=t*6+i*1.57;g.beginPath();g.moveTo(160,231);g.lineTo(160+Math.cos(a)*88,231+Math.sin(a)*11);g.stroke();}
    const R=TRC.done.slice(0,2).flat().concat(TRC.s<2?TRC.pts.slice(0,TRC.p+1):[]);if(R.length>1){const gr=g.createLinearGradient(80,0,240,0);gr.addColorStop(0,'#8a4430');gr.addColorStop(.6,'#e89a68');gr.addColorStop(1,'#a85a3c');g.fillStyle=gr;g.beginPath();R.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));R.slice().reverse().forEach(q=>g.lineTo(320-q[0],q[1]));g.fill();const e=R[R.length-1];g.fillStyle='#5a2c20';ell(g,160,e[1],Math.abs(e[0]-160),5);g.fill();}}
  const ink=[null,['#f0d08a',11,'#8a6030'],['#1c2450',10,null],['#3a66b8',7,null]][k],draw=(pts,n)=>{if(k===3&&TRC.pts!==pts&&TRC.done.indexOf(pts)<2&&TRC.done.includes(pts))return;if(ink[2])line(pts,ink[2],ink[1]+4,n);line(pts,k===3&&TRC.s<2&&pts===TRC.pts?'#ffd8b0':ink[0],ink[1],n);if(k===1)line(pts,'rgba(120,80,30,.55)',ink[1]-3,n,[2,8]);};
  if(TRC.pts.length)line(TRC.pts,k===2?'rgba(40,40,90,.28)':'rgba(255,255,255,.4)',5,TRC.pts.length,[3,10]);
  for(const d of TRC.done)draw(d,d.length);draw(TRC.pts,TRC.p+1);
  const q=TRC.pts[TRC.p],tr=2.2;g.fillStyle='rgba(255,210,110,.4)';circ(g,q[0],q[1],15+Math.sin(t*5)*3);g.fillStyle='#ffcf5a';circ(g,q[0]+Math.sin(t*31)*tr*.5,q[1]+Math.cos(t*27)*tr*.5,8);
  g.strokeStyle='#3a2a4a';g.lineWidth=3;for(let i=-1;i<2;i++){g.beginPath();g.moveTo(q[0]+i*5+6,q[1]+15+Math.sin(t*29)*1.4);g.lineTo(q[0]+i*4+2,q[1]+5+Math.sin(t*33+i)*1.4);g.stroke();}
}
function traceClose(){TRC.on=false;TRC.el.hidden=true;gameEl.classList.remove('talking');state='play';talkCooldown=.5;}
function traceDone(){
  const T=TRACES[TRC.k],k=TRC.k;traceClose();if(P.flags[T.flag])return;P.flags[T.flag]=1;monSpark(14);SFX.play('fanfare');if(k===1)P.inv.clay=(P.inv.clay||0)+10;saveGame();
  const n=hands16();openCard('تذكّرت اليدان',T.name,['','العقدة لا تُفلت. شددتَها مرة، ومرتين، وضحكتَ وحدك على الجزيرة.','«ناصر». مكتوبة بمخلب، ومائلة قليلًا. لكنها خطّك أنت، كما في دفتر المدرسة.','جحلة صغيرة، عوجاء من جهة. وعلى طينها، حين جفّ، أثر خمس أصابع. لا أربعة مخالب.'][k]+`<br>${n<3?`بقي ${AR(3-n)} مما تعرفه اليدان.`:'صار القارب جاهزًا عند المرسى، في أقصى الغرب.'}<br>+١٤ شرر.`,()=>{
    notify([null,'مبنى جديد: مرسى النهر<small>في غرب القرية. ومعك عشر قبضات طين</small>','تكتب اسمك الآن<small>والنهر يعرف أنك لست له</small>','قدرة جديدة: قبضة<small>تمسك العدو فلا يتحرك. وتطبق كل فم مفتوح</small>'][k],4.4);if(n>2)notify('مهمة: قارب جدّاف<small>عند المرسى في غرب الضفة الجنوبية</small>',4);});
}
const HTXT=[null,['طاولة بحّار','حبل مبلول، ووتد، وكرسي فارغ.<br>من جلس هنا كان يربط قواربه وهو مغمض العينين.<br><b>اتبع الخط المنقّط بإصبعك.</b>'],['طاولة كاتب','ورقة واحدة لم يبللها النهر. والحبر… هو النهر نفسه.<br>اكتب ما لا تريد أن تنساه.<br><b>اتبع الخط المنقّط بإصبعك.</b>'],['عجلة خزّاف','العجلة تدور وحدها منذ سنين، تنتظر يدين.<br>الطين بارد، ويتذكّر.<br><b>اتبع الخط المنقّط بإصبعك.</b>']];
function handTouch(k){
  if(!isMon())return;if(F16('h'+k)){showToast('note',TRACES[k].name+'<small>يداك تذكرانها الآن</small>',1.8);return;}
  const go=()=>openCard('جزيرة تتذكّر',HTXT[k][0],HTXT[k][1],()=>setTimeout(()=>traceOpen(k),60));
  if(k===2&&!F16('pen')){openCard('جزيرة الحبر','«هذا كرسيّي»','مالكان طويلان يقفان على الطاولة، منقاراهما كقلمين.<br>«ماذا يكتب وحش؟ اخرج من صفحتنا!»',()=>{MON_RUN={kind:'cage',flag:'m16_pen',after:()=>{notify('طار المالكان وتركا لك الكرسي<small>المس الطاولة من جديد</small>',3.4);saveGame();}};startEncounter({types:['ghinkheron','ghinkheron'],arena:'mon'});});return;}
  go();
}

/* =========================================================
   THE PLACES
   ========================================================= */
const htable=(k,x,y)=>({mon:true,kind:'htable',x,y,v:k,col:24,r:66,onAct:()=>handTouch(k)}),jarsp=(x,y,v=0)=>({mon:true,kind:'jarpile',x,y,v,col:22}),boat16=(x,y,o)=>Object.assign({mon:true,kind:'rboat',x,y,col:0,r:70},o);
defineArea({id:'m_river',name:'النهر الأسود',kind:'field',biome:'ghriver',W:2300,H:1320,seed:701,twilight:.5,
  river:{a:320,b:1000,isles:[[1760,700,150,96],[1130,610,166,102],[480,700,168,104],[1440,760,44,30],[810,590,44,30],[1130,850,46,30],[960,400,40,26]]},
  paths:[{pts:[[2300,1160],[2000,1140],[1500,1180],[900,1130],[300,1120]],w:58},{pts:[[2000,1140],[1900,1040]],w:46},{pts:[[300,1120],[290,1030]],w:46},{pts:[[300,190],[1100,160],[2000,200]],w:48}],
  features:[htable(1,1760,672),htable(2,1130,582),htable(3,480,672),
    boat16(290,1012,{dock:true,onAct:()=>dockTouch()}),boat16(1890,1012,{home:true,on:()=>isMon()&&townLv('dock')>0,onAct:()=>{SFX.play('water');resetMeter();enterArea('m_village',{x:185,y:420},'right');}}),
    jarsp(1640,740,1),jarsp(1030,660,2),jarsp(590,760,0),jarsp(360,660,1),jarsp(2090,1060,2),jarsp(700,1200,0),jarsp(1400,120,1),
    lumi(1860,760,0,1.2),lumi(1240,660,2,1.3),lumi(380,770,1,1.2),lumi(1700,1240,0,1.4),lumi(600,1240,2,1.3),lumi(1000,100,1,1.5),lumi(1820,90,0,1.3),
    ember('n1',1680,640,10),ember('n2',1210,560,10),ember('n3',560,640,10),ember('n4',300,130,12),ember('n5',1100,230,12),ember('n6',2060,120,12),ember('n7',1200,1250,8),
    heap('na',1850,660,'clay',5),heap('nb',1012,585,'clay',5),heap('nc',400,730,'clay',5),heap('nd',1700,220,'reed',4),heap('ne',500,220,'bone',14),heap('nf',1900,1230,'moss',12),
    {kind:'chest',id:'m_river',x:1500,y:90,loot:[['clay',12],['starmilk',2]],col:12}],
  exits:[{edge:'e',x:2300,y:1160,r:52,to:'m_woods',at:{x:70,y:480},dir:'right'}],
  keep:[[1990,1100,130],[290,1050,130],[2180,1160,90],[1500,90,60]],density:54,rockShare:.3,bareShare:.45,inn:{x:2150,y:1150},innName:'النهر الأسود',mist:()=>.3,
  enc:{groups:[['ghjar'],['ghinkcrab'],['ghinkheron'],['ghinkdrop'],['ghotter'],['ghinkeel'],['ghjar','ghinkdrop'],['ghinkeel','ghinkdrop'],['ghinkcrab','ghjar'],['ghinkgator'],['ghotter','ghotter']]}});
defineArea({id:'m_rapids',name:'منحدر النهر',kind:'field',biome:'ghriver',W:900,H:3560,seed:709,twilight:.46,river:{v:true,a:180,b:720,isles:[]},paths:[],
  features:RROCKS.map(([x,y,r])=>({mon:true,kind:'rrock',x,y,v:r,col:0})).concat(RJARS.map(([x,y],k)=>({mon:true,kind:'rjar',x,y,v:k,col:0}))),exits:[],keep:[],density:60,rockShare:.35,bareShare:.3,inn:{x:450,y:3440},spawn:{x:450,y:3440},innName:'النهر الأسود',mist:()=>.3});
['m_jar1','m_jar2'].forEach((id,i)=>defineArea({id,name:['مغارة الجِرار','مغارة الجِرار، الحوض الأخير'][i],kind:'dungeon',biome:'ghjars',W:1300,H:920,seed:[719,733][i],rooms:7,
  enc:{groups:[['ghjar','ghjar'],['ghinkcrab'],['ghinkdrop','ghinkdrop'],['ghinkeel','ghjar'],['ghinkgator'],['ghinkcrab','ghinkdrop'],['ghjar','ghinkdrop']]},features:[],
  place(sc){const F=sc.area.features;
    F.push({kind:'stairsUp',x:sc.start.x,y:sc.start.y-20,to:i?'m_jar1':'m_river',at:i?null:{x:290,y:1070},dir:'down'});
    if(!i)F.push({mon:true,kind:'jardoor',x:sc.end.x,y:sc.end.y-24,col:30,r:84,onAct:()=>jarDoor()});
    else F.push({kind:'heart',spr:'idol',x:sc.end.x,y:sc.end.y-10,col:26,onAct:()=>{if(P.flags.c16boss){showToast('note','حوض ساكن، وعلى حافته جحلة عوجاء<small>فيها ماء، وفي الماء وجه لا يبتعد</small>',3);return;}startEncounter({types:['ghlethe'],boss:true});}});
    sc.mid.slice(0,4).forEach((m,k)=>{F.push(k===1?heap('j'+i+k,m.x+26,m.y,'clay',6):ember('j'+i+k,m.x+26,m.y,12));F.push(jarsp(m.x-48,m.y-22,k%3));});
    if(sc.mid[4])F.push({kind:'chest',id,x:sc.mid[4].x-26,y:sc.mid[4].y,loot:i?[['starmilk',3],['clay',10]]:[['dewcup',5],['clay',8]],col:12});
    sc.spawn={x:sc.start.x,y:sc.start.y+36};}}));
AREAS.m_jar2.area.features[0].at={x:AREAS.m_jar1.end.x,y:AREAS.m_jar1.end.y+40};
function dockTouch(){
  if(!isMon())return;if(hands16()<3){SFX.play('blocked');showToast('note',`ألواح قارب لا يمسكها شيء<small>${F16('camp')?`تذكّرت يداك ${AR(hands16())} من ٣. الباقي على الجزر`:'كلّم القضاعة على الضفة الشرقية'}</small>`,3);return;}
  if(F16('ride')){SFX.play('water');resetMeter();enterArea('m_jar1',null,'down');return;}
  SFX.play('water');resetMeter();openCard('منحدر النهر','القارب الذي ربطته بيديك','جدّاف يدفع القارب ويقفز إلى الخلف: «أنا؟ لا لا، أنا أعوم!»<br>الماء يسرع، وفي آخره باب من فخّار.<br><b>مِل يمينًا ويسارًا بين الصخور.</b>',()=>enterArea('m_rapids',{x:450,y:3440},'up'));
}
function jarDoor(){if(!isMon())return;if(!F16('guard')){openDialog(JARLORD);return;}SFX.play('doorOpen');resetMeter();enterArea('m_jar2',null,'down');}

/* =========================================================
   THE PEOPLE OF THE BANK
   ========================================================= */
const JAD_1=['أوه! زائر! أمسك هذا المجداف لحظة… لا، ليس هكذا. ولا هكذا. صحيح. ولا أنا أعرف.','أنا جدّاف. كنت أعبر بالناس من ضفة إلى ضفة. الآن عندي مجداف، وعندي نهر، وبينهما… شيء ناقص.','هذا الماء يأخذ ما تعرفه الأيدي. يبدأ بالعقد، ثم الخط، ثم كيف تُمسك يد من تحب.','ثلاث جزر في الوسط. لا يصلها النسيان، لأن من جلس عليها كان يعمل حتى آخر لحظة. اذهب واجلس مكانهم.','السباحة؟ ارمِ نفسك، وحرّك كل شيء. لكن لا تبقَ طويلًا! من جزيرة إلى ورقة إلى جزيرة. والتيار يسحبك غربًا.'];
const JADDAF=areaNpc('m_jaddaf','جدّاف','m_river',1990,1096,MO('ghotter',.72),{dir:'left',shown:()=>isMon()&&!F16('end')&&hands16()<3,linesFn:()=>!F16('camp')?JAD_1:['الجزيرة الشرقية للحبل، والوسطى للحبر، والغربية للطين.','إن ملأك النسيان يلفظك النهر على الضفة. مهذّب، صح؟ لا يأخذ إلا ما تعرفه.'],mark:()=>!F16('camp')?'!':null,
  onSaid(l){if(l!==JAD_1||F16('camp'))return;P.flags.m16_camp=1;P.flags.m16_swim=1;SFX.play('quest');notify('تستطيع السباحة الآن<small>راقب النسيان، واسترح على الجزر والأوراق</small>',4.4);notify('مهمة: ثلاث جزر تتذكّر<small>الحبل، والحبر، والطين</small>',4);}});
const JADDAF2=areaNpc('m_jaddaf2','جدّاف','m_river',370,1062,MO('ghotter',.72),{dir:'left',shown:()=>isMon()&&!F16('end')&&hands16()>2,linesFn:()=>P.flags.c16boss?['أمسكتُ المجداف! انظر! بيدي الاثنتين! …كيف أتركه الآن؟']:['ربطتَ ألواحه بنفسك؟ هذه عقدة أبي! من علّمك إياها؟','اركب. الصخور في المنحدر تشبه الأسنان، والنهر يشبه… لا يهم. اركب!']});
const JUH=areaNpc('m_juhayla','جحيلة','m_river',1900,1150,MO('ghjar',.5),{dir:'right',shown:()=>isMon()&&!F16('end'),linesFn:()=>P.flags.c16boss?['صنعتَني أنت؟ لا؟ حسنًا. لكن لو صنعتَ واحدة أخرى… تكون أختي!']:['أنا جرّة صغيرة. كل الجِرار ذهبت إلى المغارة لتبحث عن التي صنعتها.','كانت تغني وهي تدوّرنا. لا أذكر الأغنية. أذكر أن يدها كانت دافئة.']});
const JL_1=['خمسون جرّة تتراصّ أمام الباب، ثم تنهض كأنها واحدة.','«قف! وراء هذا الباب أُمّنا. من دخل عليها بيدين فارغتين نسيَ، ومن دخل بمخالب… كسر. أيّهما أنت؟»'];
const JARLORD=areaNpc('m_jarlord','حارس الجِرار','m_jar1',AREAS.m_jar1.end.x,AREAS.m_jar1.end.y+34,MO('ghjarlord',.95),{dir:'down',shown:()=>isMon()&&!F16('guard'),lines:JL_1,mark:()=>'!',
  onSaid(){if(F16('guard'))return;setTimeout(()=>{if(state!=='play')return;MON_RUN={kind:'cage',flag:'m16_guard',after:()=>{monSpark(16);SFX.play('fanfare');notify('انفتح باب الفخّار<small>«أمسكتني… ولم تكسرني. ادخل.» +١٦ شرر</small>',4.4);saveGame();}};startEncounter({types:['ghjarlord'],arena:'mon'});},250);}});
REPLIES[JL_1[1]]=[['hero','يدان. لكنهما ما زالتا تتنكّران.']];
REPLIES[JAD_1[2]]=[['hero','كانت تمسك يدي هكذا… لا. كيف كانت؟']];
const RIVER_V=[JADDAF,JADDAF2,JUH,JARLORD,
  areaNpc('m_jaddafv','جدّاف','m_village',200,372,MO('ghotter',.64),{dir:'left',shown:()=>isMon()&&F16('end'),linesFn:()=>townLv('dock')?['القارب جاهز عند المرسى. المس حافته وتصير على النهر.','أنام ممسكًا يد أختي الآن. التيار لا يقدر علينا.']:['هنا مكان رائع لمرسى! طين وقصب وعظم، ويصير عندكم نهر.']}),
  areaNpc('m_umjihal','أم الجحال','m_village',925,392,MO('ghlethe',.4),{dir:'left',shown:()=>isMon()&&F16('end')&&F16('clay'),lines:['ارفع إصبعك قليلًا. لا، أقل. هكذا. الآن دع الطين يأتي إليك.','ست جِرار هذا الأسبوع. ثلاث عوجاء. العوجاء هي التي يحبها الناس.','حين أنسى شيئًا، تقوله لي الصغيرة. وحين تنسى هي، أقوله لها. هكذا يكفي.']})];
LAZY_M.push(...RIVER_V);
Object.assign(TOPICS,{m_jaddaf:[['من في آخر النهر؟',['كانت خزّافة. كل بيت على الضفة فيه جحلة منها. ماؤها أبرد ماء.','ثم كبرت، وارتجفت يداها. قالوا لها ارتاحي. لا تقل هذه الكلمة لأحد يحب عمله، أبدًا.'],()=>F16('camp')],['لماذا يشربون منه؟',['لأن اليد التي تعرف ولا تقدر توجع أكثر من اليد التي لا تعرف.'],()=>F16('camp')]]});
// the boat at the village wharf
AREAS.m_village.area.features.push(boat16(84,372,{home:true,wharf:true,r:72,on:()=>isMon()&&townLv('dock')>0,onAct:()=>{if(!F16('camp')){showToast('note','النهر بعيد، ولا أحد ينتظر هناك بعد',1.8);return;}SFX.play('water');resetMeter();enterArea('m_river',{x:1900,y:1070},'down');}}));

const HASA_16=['نمتَ أخيرًا. سمعتك تتكلم في نومك. كنت تقول لأحد: «لا تتركي يدي».','انظر إلى مخالبك الآن. ماذا تقدر أن تصنع بها؟ تضرب، نعم. تحفر، نعم. لكن أن تربط خيطًا؟ أن تمسك قلمًا؟','في الغرب، خلف الغابة، نهر أسود. يسمونه نهر النسيان. يأخذ من اليد ما تعرفه، ويترك لها القوة وحدها.','كثيرون شربوا منه بإرادتهم. حين لا تقدر اليد على ما كانت تقدر عليه، يبدو النسيان رحمة.','أما أنت فلم تشرب. سقطتَ، فمررتَ من فوقه. يداك هناك، في مكان ما بين الجِرار.'];
const HASA_END16=['أرني. …نعم. ما زالت مخالب. لكنك تحمل الكوب من عروته. لم تكن تفعل هذا أمس.','صغار القرية كلهم بأيدٍ من طين. أكبر ضجة منذ أشعلنا النار. لا توقفهم.','بقي القليل يا بني. اسم، وصوت، وظل، وطفولة، وشجاعة، ونوم، ويدان.','ضع يدك هنا، على صدرك. …ماذا تسمع؟','لا شيء؟ كنت أخشى هذا. هناك مدينة قديمة، وعرش ينبض ولا أحد يجلس عليه. لكن ليس اليوم. اليوم اصنع كوبًا.'];
{const L0=ELDER.linesFn,M0=ELDER.mark,S0=ELDER.onSaid,E=()=>!!P.flags.m15_end;
  ELDER.linesFn=()=>!E()?L0():!F16('told')?HASA_16:P.flags.c16boss?(F16('end')?['كوبك الأول! أعوج، ويسرّب الماء من أسفله. سأحتفظ به.','المدينة القديمة تحت الجبل. حين تستعد، نتكلم عنها.']:HASA_END16):['غرب غابة الغبش، خلف بركة المرآة الأولى. ستسمع الماء قبل أن تراه. بعدها تنسى أنك سمعته.'];
  ELDER.mark=()=>!E()?M0():isMon()&&(!F16('told')||P.flags.c16boss&&!F16('end'))?'!':null;
  ELDER.onSaid=l=>{
    if(l===HASA_16&&!F16('told')){P.flags.m16_told=1;SFX.play('quest');openCard('الفصل السادس عشر','نهر النسيان','ماء أسود يمشي بلا صوت، يحمل كل ما كانت الأيدي تعرفه:<br>العقد، والخطوط، والعجين، ويد أمسكت يدًا.',()=>notify('مهمة: النهر الأسود<small>غرب غابة الغبش</small>',4.4));}
    else if(l===HASA_END16&&!F16('end')){P.flags.m16_end=1;monSpark(36);SFX.play('fanfare');notify('+٣٦ شرر<small>يتبع: الفصل السابع عشر، عرش بلا ملك</small>',4.6);}
    else S0(l);};}
REPLIES[HASA_16[0]]=[['hero','…ولم تتركها.']];
REPLIES[HASA_END16[3]]=[['hero','أسمع… الماء. والنار. والصغار. ولا أسمع نفسي.']];
const MIR_HAND=['الماء ساكن. تضع مخلبك على سطحه، فيظهر تحته كفّ صغير. خمس أصابع.','عائشة: «هذه يدك. فيها الندبة، من يوم سقطنا من النخلة!»','تنظر. مخلب فوق الماء، ويد تحته. وكلاهما يتحرك حين تريد.','عائشة: «أمسك.» فتدخل يدها في الماء. ولأول مرة منذ سقطتَ، تعرف كيف تمسك من غير أن تجرح.','لا يقول أحد شيئًا. ويبقى الماء دافئًا طويلًا.'];
const riverMirror=()=>P.flags.c16boss&&!F16('mir')?MIR_HAND:null;
function riverMirrorSaid(l){if(l!==MIR_HAND)return false;P.flags.m16_mir=1;monSpark(14);SFX.play('levelUp');notify('يد في يد<small>+١٤ شرر</small>',3.4);return true;}

/* =========================================================
   THE END OF THE CHAPTER
   ========================================================= */
function riverWon(){P.flags.c16boss=1;P.inv.myhands=1;return F16('clay')?' وتدفع إليك بأنفها كومة طين. على الطين أثر يدين صغيرتين، فتضع مخالبك فوقهما… فتدخلان.':' تنكسر الجرّة على رأسها، ومن شقوقها يسيل الماء صافيًا. وفي آخره، على الطين، أثر يدين تعرفهما.';}
function riverEnd(){monSkin();P.hp=null;P.mp=null;healPets();updateHud(false);
  openCard('الفصل السادس عشر','«هكذا كانوا ينادونني»',(F16('clay')?'جلستما عند العجلة حتى الفجر. هي تقول، وأنت تصنع. خرجت الجرّة عوجاء، فضحكت لأول مرة منذ ستين سنة.':'هدأ النهر. من يشرب منه الآن يعطش فقط.')+'<br>وعادت إليك يداك. ما زالتا مخالب لمن ينظر، لكنهما تعرفان.<br>يتبع: الفصل السابع عشر، عرش بلا ملك',
    ()=>{notify('يدا ناصر<small>كل ما تصنعه في «الزاد» يخرج ضعفين</small>',4.8);notify('عد إلى الشيخ حصى<small>وإلى بركة المرآة</small>',4);});}
const riverQuest=()=>[[F16('told'),'كلّم الشيخ حصى'],[F16('camp'),'كلّم جدّاف على ضفة النهر الأسود (غرب الغابة)'],[F16('h1'),'جزيرة الشرق: عقدة البحّار'],[F16('h2'),'الجزيرة الوسطى: اكتب اسمك'],[F16('h3'),'جزيرة الغرب: جحلة الماء'],[F16('ride'),'انزل المنحدر بالقارب'],[F16('guard'),'واجه حارس الجِرار'],[P.flags.c16boss,'واجه حيّة النسيان'],[F16('end'),'عد إلى الشيخ حصى']];
