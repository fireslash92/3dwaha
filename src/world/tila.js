// لعبة التيلة: في كل قرية ومدينة لاعب تيل يتحداك في «الكون»، ولكل واحد تيلته الخاصة تكسبها إذا غلبته.
// تُجمع التيل بأنواعها، وتختار تيلتك الكبيرة التي ترمي بها
'use strict';

/* =========================================================
   MARBLES
   ========================================================= */
// pattern: clear · milk · cat (an eye inside) · swirl · stars · pearl · metal · glow · eclipse
const TILA={
  clear:{name:'تيلة صافية',rare:0,col:'#bfe4ee',p:'clear',price:6},
  milk:{name:'تيلة حليبية',rare:0,col:'#f3efe4',p:'milk',price:6},
  catr:{name:'عين القط الحمراء',rare:0,col:'#d8eef2',col2:'#c0392b',p:'cat',price:10},
  catg:{name:'عين القط الخضراء',rare:0,col:'#d8eef2',col2:'#2f8a4a',p:'cat',price:10},
  catb:{name:'عين القط الزرقاء',rare:0,col:'#d8eef2',col2:'#2f5fbf',p:'cat',price:10},
  falaj:{name:'خضراء الفلج',rare:1,col:'#3f9a6a',col2:'#a8e0c0',p:'swirl',price:30},
  sea:{name:'زرقاء البحر',rare:1,col:'#2f7fa8',col2:'#bfe8f6',p:'swirl',price:30},
  amber:{name:'كهرمانية',rare:1,col:'#d99a2b',col2:'#fff0b8',p:'clear',price:35},
  rose:{name:'وردية الجبل',rare:1,col:'#e98aa8',col2:'#fff0f4',p:'swirl',price:35},
  sand:{name:'رملية',rare:1,col:'#d9b882',col2:'#8a5a2e',p:'swirl',price:30},
  // big shooters
  dahl:{name:'الدحل الكبير',rare:0,col:'#cfe8f0',p:'clear',shooter:true,size:1.35,mass:1.5,price:40,desc:'تيلة كبيرة ثقيلة تدفع بقوة.'},
  dahlred:{name:'دحل عين القط',rare:1,col:'#e0f0f4',col2:'#c0392b',p:'cat',shooter:true,size:1.3,mass:1.4,acc:.04,price:120,desc:'أخف قليلًا وأدق في التصويب.'},
  // signature marbles: one per challenger
  s_village:{name:'أم العيون',rare:2,col:'#e6f2f4',col2:'#2f6fa8',p:'cat',sig:true},
  s_sidr:{name:'تيلة الورد',rare:2,col:'#f3b0c4',col2:'#a8322a',p:'swirl',sig:true},
  s_ghaim:{name:'تيلة النجوم',rare:2,col:'#1f2a5a',col2:'#ffe9a0',p:'stars',sig:true},
  s_qurm:{name:'تيلة القرم',rare:2,col:'#2f6b4f',col2:'#c9e6a0',p:'swirl',sig:true},
  s_lulu:{name:'تيلة اللؤلؤ',rare:2,col:'#f6f2ea',col2:'#e0d4f0',p:'pearl',sig:true},
  s_manjam:{name:'تيلة النحاس',rare:2,col:'#b87333',col2:'#f0c090',p:'metal',sig:true},
  s_abraj:{name:'تيلة الأبراج',rare:2,col:'#e6d2a4',col2:'#7a2f5a',p:'swirl',sig:true},
  s_dabab:{name:'تيلة الضباب',rare:2,col:'#cfd6da',col2:'#8ae0c0',p:'glow',sig:true},
  s_luban:{name:'تيلة اللبان',rare:2,col:'#e9c86a',col2:'#f6efe0',p:'milk',sig:true},
  s_rih:{name:'تيلة الريح',rare:2,col:'#e6eef6',col2:'#4a6a9a',p:'swirl',sig:true},
  s_bayda:{name:'تيلة الكسوف',rare:2,col:'#140608',col2:'#ff5a5a',p:'eclipse',sig:true},
  gold:{name:'تيلة الذهب',rare:3,col:'#e9c040',col2:'#fff2b0',p:'metal',shooter:true,size:1.3,mass:1.6,acc:.05,desc:'لمن جمع تيلات الشخصيات الإحدى عشرة. ثقيلة ودقيقة.'},
};
const RARE_NAME=['عادية','مميزة','خاصة','نادرة جدًا'];
const TILA_TOWNS=[
  {id:'village',who:'سعود',spot:{x:330,y:600},lv:0,shop:['falaj'],look:KID('m',{robe:'#f3ead8',hw:['#ffffff','#2f6fa8']}),hi:'أنا سعود، ما أحد في عين الوادي يغلبني في الكون!'},
  {id:'sidr',who:'بدر',lv:1,shop:['rose'],look:KID('m',{robe:'#8a4a3a',hw:['#f3ead8','#a8322a']}),hi:'في الجبل نلعب التيل على التراب البارد. تجرّب؟'},
  {id:'ghaim',who:'نجم',lv:2,shop:['rose','sea'],look:KID('m',{robe:'#2f4f7a',hw:['#f7f3ea','#e9c86a']}),hi:'تيلتي فيها نجوم مثل سما رأس الغيم.'},
  {id:'qurm',who:'خليفة',lv:2,shop:['falaj'],look:KID('m',{robe:'#cfe0e6',hw:['#ffffff','#2f6b4f']}),hi:'التيل في القرم يتدحرج على الطين ويوقف بسرعة. انتبه!'},
  {id:'lulu',who:'مسعود الصغير',lv:3,shop:['sea'],look:KID('m',{robe:'#f3ead8',hw:['#ffffff','#2f5f8f']}),hi:'أبوي نوخذة، وأنا عندي تيلة مثل اللؤلؤ.'},
  {id:'manjam',who:'نحّاس',lv:4,shop:['sand','amber'],look:KID('m',{robe:'#8a6a4a',hw:['#e9dcc0','#5a3a1c']}),hi:'تيلتي من نحاس المنجم. ثقيلة وتكسر الكون!'},
  {id:'abraj',who:'عمران',lv:5,shop:['sand'],look:KID('m',{robe:'#d9c08e',hw:['#ffffff','#7a2f5a']}),hi:'أنا بطل الكون في مدينة الأبراج.'},
  {id:'dabab',who:'مطر',lv:6,shop:['falaj','sea'],look:KID('m',{robe:'#5f8a44',hw:['#ffffff','#2f6b4f']}),hi:'تيلتي تضوي مثل ضباب الخريف.'},
  {id:'luban',who:'حوجري',lv:7,shop:['amber'],look:KID('m',{robe:'#e6dcc6',hw:['#ffffff','#8a6a3a']}),hi:'تيلة اللبان عندي من جدّي. اغلبني وخذها.'},
  {id:'rih',who:'عاصف',lv:8,shop:['sea','sand'],look:KID('m',{robe:'#3a4652',hw:['#e9e2d2','#a8322a']}),hi:'رمياتي سريعة مثل الريح.'},
  {id:'bayda',who:'ناصع',lv:9,shop:['amber','rose'],look:KID('m',{robe:'#ffffff',hw:['#efe7d6','#c9a046']}),hi:'تيلة الكسوف ما أحد غلبني عليها.'},
];
const TILA_CAPT={};
for(const T of TILA_TOWNS){
  let x,y;if(T.spot){x=T.spot.x;y=T.spot.y;}else{const sc=AREAS[T.id],pl=sc.area.plaza,av=[[pl.x,pl.y,90]];const ac=ANBAR_CAPT[T.id];if(ac)av.push([ac.home.x,ac.home.y,60]);[{x,y}]=clearSpots(sc,1,av,60);}
  const n=areaNpc('tila_'+T.id,T.who,T.id,x,y,T.look,{dir:'down',shop:'tila',lines:[T.hi,'نلعب «الكون»: نرسم دائرة، كل واحد يحط ثلاث تيلات، واللي يطلّع تيلة من الدائرة ياخذها.'],repeat:['نلعب كون؟']});
  n.tila=T;TILA_CAPT[T.id]=n;
}
SHOP.tila={title:'لعبة التيل',sub:'',tabs:[['tila','الكون'],['tilabag','تيلاتي'],['tilabuy','شراء تيل']],stock:[]};
ACH.push({id:'tila1',name:'أول تيلة',desc:'اغلب لاعب تيل في الكون.',test:()=>P.tila&&Object.keys(P.tila.beat||{}).length>0});
ACH.push({id:'tila11',name:'ملك التيل',desc:'اجمع تيلات الشخصيات الإحدى عشرة.',test:()=>P.tila&&TILA_TOWNS.every(T=>(P.tila.n['s_'+T.id]||0)>0)});
let tilaTown=null;
{const prevOpen=openShop;openShop=function(id){if(id==='tila'){const n=talkNpcLast||NPCS.find(q=>q.tila&&q.scene===scene.id);tilaTown=n&&n.tila;SHOP.tila.sub=tilaTown?`${tilaTown.who} · لاعب التيل`:'';tilaStart();}prevOpen(id);};}
// a first bag of marbles from the first challenger you meet
function tilaStart(){if(P.tila)return;P.tila={n:{clear:4,milk:2,catr:1,catg:1,dahl:1},shooter:'dahl',beat:{}};shopMsg='أهداك اللاعب كيسًا صغيرًا: ثماني تيلات ودحلًا كبيرًا ترمي به.';}
const tilaCount=()=>Object.entries(P.tila.n).reduce((s,[k,v])=>s+(TILA[k]&&!TILA[k].shooter?v:0),0);
// the stake: your three plainest marbles (never signature ones)
function tilaStake(){const L=[];const ids=Object.keys(P.tila.n).filter(k=>TILA[k]&&!TILA[k].shooter&&!TILA[k].sig&&P.tila.n[k]>0).sort((a,b)=>TILA[a].rare-TILA[b].rare||(TILA[a].price||0)-(TILA[b].price||0));
  for(const k of ids)for(let i=0;i<P.tila.n[k]&&L.length<3;i++)L.push(k);return L.length===3?L:null;}
function tilaChip(k,n){const t=TILA[k];return `<span class="chip" style="display:inline-flex;align-items:center;gap:4px"><i style="width:12px;height:12px;border-radius:50%;display:inline-block;background:radial-gradient(circle at 35% 30%,#fff 0 12%,${t.col} 13% 60%,${t.col2||t.col})"></i>${t.name}${n>1?' ×'+AR(n):''}</span>`;}
SHOP_TABS.tila=function(){
  const T=tilaTown;if(!T)return '';const beat=P.tila.beat[T.id]||0,sig='s_'+T.id,st=tilaStake();
  return `<p class="muted">«الكون»: دائرة في التراب، فيها ثلاث تيلات منك وثلاث من ${T.who}. ترمون بالتناوب بالتيلة الكبيرة، وكل تيلة تطلع من الدائرة تصير لصاحب الرمية، وإذا طلّعت تيلة ترمي مرة ثانية. الفائز من يكسب أكثر.</p>
  <p class="muted">العصا يمين ويسار للتصويب، وفوق وتحت لتمشي حول الدائرة. «تفاعل» مطوّلًا للقوة ثم اتركه.</p>
  <div class="list"><div class="row"><span class="grow"><span class="val">كون ضد ${T.who}</span><span class="lbl">${beat?`غلبته ${AR(beat)} مرة. الرهان الآن تيل عادي ومميز.`:`اغلبه أول مرة وتكسب تيلته الخاصة: ${TILA[sig].name}.`}</span><span class="chips">${st?'رهانك: '+st.map(k=>tilaChip(k,1)).join(''):'<span class="chip down">تحتاج ثلاث تيلات على الأقل</span>'}</span></span><button type="button" class="btn" data-tila="${T.id}"${st?'':' disabled'}>العب</button></div></div>`;
};
SHOP_TABS.tilabag=function(){
  const own=P.tila.n,keys=Object.keys(TILA);
  const cell=k=>{const t=TILA[k],n=own[k]||0;return n?`<div class="row" style="min-height:44px">${tilaChip(k,n)}<span class="grow"><span class="lbl">${RARE_NAME[t.rare]}${t.shooter?' · تيلة رمي':''}${t.desc?' · '+t.desc:''}</span></span>${t.shooter?(P.tila.shooter===k?'<span class="tag-eq">ترمي بها</span>':`<button type="button" class="btn ghost" data-tilashoot="${k}">ارمِ بها</button>`):''}</div>`
    :`<div class="row" style="min-height:44px;opacity:.55"><span class="chip">؟</span><span class="grow"><span class="lbl">${t.sig?'تيلة خاصة عند أحد لاعبي التيل':t.rare>=3?'تيلة أسطورية':'لم تجدها بعد'}</span></span></div>`;};
  const got=keys.filter(k=>own[k]).length;
  return `<p class="muted">جمعت ${AR(got)} من ${AR(keys.length)} نوعًا · مجموع تيلاتك ${AR(tilaCount())}.</p><div class="list">${keys.map(cell).join('')}</div>`;
};
SHOP_TABS.tilabuy=function(){
  const T=tilaTown;if(!T)return '';const ids=['clear','milk','catr','catg','catb',...T.shop,...(T.id==='lulu'||T.id==='luban'?['dahlred']:[]),'dahl'];
  return `<div class="list">${[...new Set(ids)].map(k=>{const t=TILA[k],ok=P.money>=t.price;return `<div class="row">${tilaChip(k,1)}<span class="grow"><span class="lbl">${RARE_NAME[t.rare]}${t.shooter?' · تيلة رمي':''}</span><span class="chips"><span class="chip">تملك ${AR(P.tila.n[k]||0)}</span></span></span><button type="button" class="btn" data-tilabuy="${k}"${ok?'':' disabled'}>${baisa(t.price)}</button></div>`;}).join('')}</div>`;
};
SHOP_CLICKS.push(d=>{
  if(d.tila){const T=TILA_TOWNS.find(q=>q.id===d.tila);if(T&&tilaStake())startTila(T);else SFX.play('error');return true;}
  if(d.tilashoot){if(P.tila.n[d.tilashoot]){P.tila.shooter=d.tilashoot;SFX.play('confirm');shopMsg=`صرت ترمي بـ${TILA[d.tilashoot].name}.`;renderShop();saveGame();}return true;}
  if(d.tilabuy){const t=TILA[d.tilabuy];if(P.money<t.price){SFX.play('error');return true;}P.money-=t.price;P.tila.n[d.tilabuy]=(P.tila.n[d.tilabuy]||0)+1;SFX.play('coin');shopMsg=`اشتريت ${t.name}.`;renderShop();saveGame();return true;}
  return false;
});

/* =========================================================
   THE GAME OF «AL-KOON» (units: the circle has a radius of 1)
   ========================================================= */
let TILA_G=null;
const KOON_R=1,MR=.068;
function startTila(T){
  shopEl.hidden=true;gameEl.classList.remove('talking');state='fade';fadeEl.classList.add('on');resetInput();
  setTimeout(()=>{
    const mine=tilaStake(),beat=P.tila.beat[T.id]||0;
    mine.forEach(k=>P.tila.n[k]--);          // the stake goes into the circle
    const theirs=beat?[T.shop[0],'clear',Math.random()<.5?'milk':'catb']:['s_'+T.id,'clear','milk'];
    const marbles=[],spots=[[0,0],[.28,.12],[-.26,.16],[.1,-.3],[-.18,-.24],[.3,-.16]];
    [...mine.map(k=>[k,0]),...theirs.map(k=>[k,1])].forEach(([k,o],i)=>{const s=spots[i];marbles.push({k,owner:o,x:s[0]+(Math.random()-.5)*.06,z:s[1]+(Math.random()-.5)*.06,vx:0,vz:0,out:false,won:null,r:MR,m:1,spin:0});});
    const sh=TILA[P.tila.shooter]||TILA.dahl;
    TILA_G={T,marbles,turn:0,phase:'aim',t0:time,pos:-Math.PI/2,aim:0,power:0,charging:false,pdir:1,shot:null,got:[0,0],msg:null,msgT:-9,
      shooterK:P.tila.shooter,mySh:{r:MR*(sh.size||1.3),m:sh.mass||1.4,acc:sh.acc||0},skill:.5+T.lv*.05,first:!beat};
    state='tila';gameEl.classList.add('racing');actBtn.classList.add('ready');fadeEl.classList.remove('on');SFX.play('tap');
    tilaMsg(`كون ضد ${T.who}`,'أنت ترمي أولًا');
  },420);
}
function tilaMsg(a,b){TILA_G.msg=[a,b||''];TILA_G.msgT=time;}
const inRing=m=>m.won==null;
// a shot: the shooter starts just outside the circle at angle pos, heading dir, with speed sp
function tilaShoot(who,pos,dir,sp,acc){
  const G=TILA_G,sh=who===0?G.mySh:{r:MR*1.3,m:1.4,acc:0},e=(Math.random()-.5)*(who===0?.04-sh.acc:.18*(1-G.skill));
  G.shot={who,x:Math.cos(pos)*(KOON_R+.12),z:Math.sin(pos)*(KOON_R+.12),vx:Math.cos(dir+e)*sp,vz:Math.sin(dir+e)*sp,r:sh.r,m:sh.m,k:who===0?G.shooterK:'dahl',spin:0,out:false};
  G.phase='roll';G.t0=time;G.gotThis=0;SFX.play('swing');
}
function tilaTick(dt){
  const G=TILA_G;if(!G)return;const k=time-G.t0;
  if(G.phase==='aim'){
    const v=inputVector();
    if(v){G.aim=clamp(G.aim+v.x*.9*dt,-.9,.9);G.pos+=-v.y*1.1*dt;}
    if(fishHold&&!G.charging){G.charging=true;G.power=0;G.pdir=1;}
    if(G.charging){G.power+=G.pdir*dt/1.1;if(G.power>=1){G.power=1;G.pdir=-1;}if(G.power<=0){G.power=0;G.pdir=1;}
      if(!fishHold){G.charging=false;tilaShoot(0,G.pos,G.pos+Math.PI+G.aim,.6+G.power*3.4);}}
  }
  else if(G.phase==='theirs'){if(k>1.2)tilaAI();}
  else if(G.phase==='roll'){for(let s=0;s<4;s++)tilaPhys(dt/4);
    const all=[G.shot,...G.marbles.filter(m=>m.won==null||Math.hypot(m.x,m.z)<KOON_R+.6)],still=all.every(m=>Math.hypot(m.vx,m.vz)<.02);
    if(still||k>6){tilaSettle();}}
  else if(G.phase==='next'){if(k>1)tilaNext();}
}
function tilaPhys(dt){
  const G=TILA_G,L=[G.shot,...G.marbles.filter(m=>m.won==null||Math.hypot(m.x,m.z)<KOON_R+.6)];
  for(const m of L){m.x+=m.vx*dt;m.z+=m.vz*dt;const s=Math.hypot(m.vx,m.vz);if(s>0){const f=Math.max(0,s-1.15*dt)/s;m.vx*=f;m.vz*=f;}m.spin+=s*dt/m.r;}
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz),mn=a.r+b.r;
    if(d<mn&&d>1e-6){const nx=dx/d,nz=dz/d,rv=(b.vx-a.vx)*nx+(b.vz-a.vz)*nz;
      if(rv<0){const j2=-(1.9)*rv/(1/a.m+1/b.m);a.vx-=j2*nx/a.m;a.vz-=j2*nz/a.m;b.vx+=j2*nx/b.m;b.vz+=j2*nz/b.m;if(Math.abs(rv)>.25){SFX.play('tap');buzz(10);}}
      const ov=(mn-d)/2;a.x-=nx*ov;a.z-=nz*ov;b.x+=nx*ov;b.z+=nz*ov;}}
  // a marble that leaves the circle belongs to whoever is shooting
  for(const m of G.marbles)if(m.won==null&&Math.hypot(m.x,m.z)>KOON_R+m.r){m.won=G.shot.who;G.got[G.shot.who]++;G.gotThis++;SFX.play('coin');}
}
function tilaSettle(){
  const G=TILA_G,who=G.shot.who;
  if(G.gotThis)tilaMsg(who?`${G.T.who} طلّع ${AR(G.gotThis)}`:`طلّعت ${AR(G.gotThis)}!`,'يرمي مرة ثانية');
  else tilaMsg(who?`${G.T.who} ما طلّع شي`:'ما طلّعت شي','الدور للثاني');
  if(!G.gotThis)G.turn=1-G.turn;
  G.phase='next';G.t0=time;
}
function tilaNext(){
  const G=TILA_G;G.shot=null;
  if(!G.marbles.some(inRing)){tilaFinish();return;}
  if(G.turn===0){G.phase='aim';G.t0=time;G.aim=0;G.power=0;}else{G.phase='theirs';G.t0=time;}
}
// the challenger picks the marble closest to the edge and shoots it outward from the far side
function tilaAI(){
  const G=TILA_G,L=G.marbles.filter(inRing);let best=null,bs=-9;
  for(const m of L){const r=Math.hypot(m.x,m.z),s=r+(m.owner===0?.15:0)+Math.random()*.2;if(s>bs){bs=s;best=m;}}
  const ang=Math.atan2(best.z,best.x),pos=ang+Math.PI+(Math.random()-.5)*.5,sx=Math.cos(pos)*(KOON_R+.12),sz=Math.sin(pos)*(KOON_R+.12),dir=Math.atan2(best.z-sz,best.x-sx);
  const dist=Math.hypot(best.x-sx,best.z-sz),sp=Math.sqrt(2*1.15*(dist+KOON_R-Math.hypot(best.x,best.z)+.35))*(1.05+(Math.random()-.5)*.4*(1-G.skill));
  G.pos=pos;tilaShoot(1,pos,dir,sp);
}
function tilaPress(){const G=TILA_G;if(G&&G.phase==='done'&&time-G.doneT>.6)endTila();}
function tilaFinish(){
  const G=TILA_G,T=G.T;G.phase='done';G.doneT=time;G.won=G.got[0]>G.got[1];G.gained=[];
  for(const m of G.marbles)if(m.won===0){P.tila.n[m.k]=(P.tila.n[m.k]||0)+1;if(m.owner===1)G.gained.push(m.k);}
  G.lost=G.marbles.filter(m=>m.won===1&&m.owner===0).map(m=>m.k);
  if(G.won){P.tila.beat[T.id]=(P.tila.beat[T.id]||0)+1;achUnlock('tila1');SFX.play('fanfare');
    // a first win always brings the signature marble, even if it did not leave the circle
    if(G.first&&!G.gained.includes('s_'+T.id)){P.tila.n['s_'+T.id]=(P.tila.n['s_'+T.id]||0)+1;G.gained.push('s_'+T.id);}
    if(TILA_TOWNS.every(q=>(P.tila.n['s_'+q.id]||0)>0)&&!P.tila.n.gold){P.tila.n.gold=1;G.gold=true;achUnlock('tila11');}}
  else SFX.play('cancel');
  saveGame();
}
function endTila(){
  const G=TILA_G;state='fade';fadeEl.classList.add('on');
  setTimeout(()=>{TILA_G=null;gameEl.classList.remove('racing');state='play';talkCooldown=.5;fadeEl.classList.remove('on');
    if(G.gold){notify('صرت ملك التيل!<small>جمعت تيلات الشخصيات كلها، وحصلت على تيلة الذهب</small>',4);$('menuDot').hidden=false;}},420);
}

/* ---------- drawing: top-down when 3D is not available, and the HUD over both ---------- */
function renderTila(){
  if(typeof glTila==='function'&&glTila())return;
  const G=TILA_G,g=ctx,d=view.dpr,W=view.w,H=view.h,cx=W/2,cy=H*.55,s=Math.min(W,H)*.36;
  g.setTransform(d,0,0,d,0,0);g.fillStyle='#b8945e';g.fillRect(0,0,W,H);g.strokeStyle='#6b4a2b';g.lineWidth=3;g.beginPath();g.arc(cx,cy,s,0,TAU);g.stroke();
  const dot=m=>{const t=TILA[m.k];g.fillStyle=t.col;g.beginPath();g.arc(cx+m.x*s,cy-m.z*s,m.r*s,0,TAU);g.fill();if(t.col2){g.fillStyle=t.col2;g.beginPath();g.arc(cx+m.x*s,cy-m.z*s,m.r*s*.4,0,TAU);g.fill();}};
  G.marbles.filter(m=>m.won==null).forEach(dot);if(G.shot)dot(G.shot);
  if(G.phase==='aim'){const p={x:Math.cos(G.pos)*(KOON_R+.12),z:Math.sin(G.pos)*(KOON_R+.12),r:G.mySh.r,k:G.shooterK};dot(p);const a=G.pos+Math.PI+G.aim;g.fillStyle='#ffe08a';for(let i=1;i<7;i++){g.beginPath();g.arc(cx+(p.x+Math.cos(a)*i*.12)*s,cy-(p.z+Math.sin(a)*i*.12)*s,3,0,TAU);g.fill();}}
  drawTilaHud(g,W,H);
}
function drawTilaHud(g,W,H){
  const G=TILA_G,font=(w,s)=>`${w} ${s}px system-ui,-apple-system,"SF Arabic",sans-serif`;
  g.textAlign='center';g.textBaseline='middle';
  const bw=Math.min(380,W-40),x0=(W-bw)/2,y0=insets.t+10,left=G.marbles.filter(inRing).length;
  g.fillStyle='rgba(30,18,8,.7)';rr(g,x0,y0,bw,40,12);g.fill();
  g.font=font(800,14);g.fillStyle=G.turn===0?'#ffd36b':'#fdf3dc';g.textAlign='right';g.fillText(`أنت ${AR(G.got[0])}`,x0+bw-14,y0+20);
  g.fillStyle=G.turn===1?'#ffd36b':'#fdf3dc';g.textAlign='left';g.fillText(`${G.T.who} ${AR(G.got[1])}`,x0+14,y0+20);
  g.textAlign='center';g.fillStyle='#e9cf9c';g.font=font(700,12);g.fillText(`في الكون ${AR(left)}`,W/2,y0+20);
  if(G.msg&&time-G.msgT<1.8){const q=time-G.msgT;g.globalAlpha=Math.min(1,(1.8-q)*2);g.font=font(800,19);g.lineWidth=4;g.strokeStyle='rgba(30,15,5,.85)';g.strokeText(G.msg[0],W/2,H*.26);g.fillStyle='#fff6d6';g.fillText(G.msg[0],W/2,H*.26);
    if(G.msg[1]){g.font=font(700,13);g.strokeText(G.msg[1],W/2,H*.26+24);g.fillStyle='#f3dfb4';g.fillText(G.msg[1],W/2,H*.26+24);}g.globalAlpha=1;}
  if(G.phase==='aim'){
    const ab=actBtn.getBoundingClientRect(),cr=canvas.getBoundingClientRect(),cx=ab.left-cr.left+ab.width/2,cy=ab.top-cr.top-24;
    g.fillStyle='rgba(30,18,8,.7)';rr(g,cx-60,cy-9,120,18,9);g.fill();g.fillStyle='#ffd36b';rr(g,cx-54,cy-5,Math.max(4,108*G.power),10,5);g.fill();
    if(time-G.t0<6){g.font=font(700,13);const m='العصا: يمين ويسار للتصويب، فوق وتحت للدوران حول الكون · «تفاعل» مطوّلًا للقوة';const tw=g.measureText(m).width+24;g.fillStyle='rgba(30,18,8,.7)';rr(g,W/2-tw/2,H-insets.b-36,tw,26,10);g.fill();g.fillStyle='#fdf3dc';g.fillText(m,W/2,H-insets.b-23);}
  }
  if(G.phase==='done'&&time-G.doneT>.4){const pw=Math.min(360,W-40),ph=190,px=(W-pw)/2,py=(H-ph)/2;
    g.fillStyle='rgba(30,18,8,.92)';rr(g,px,py,pw,ph,16);g.fill();g.strokeStyle='#d9a85c';g.lineWidth=2;g.stroke();
    g.fillStyle=G.won?'#ffd36b':'#fdf3dc';g.font=font(900,22);g.fillText(G.won?`غلبت ${G.T.who}!`:G.got[0]===G.got[1]?'تعادلتم':`غلبك ${G.T.who}`,W/2,py+30);
    g.fillStyle='#fdf3dc';g.font=font(600,13);g.fillText(`طلّعت ${AR(G.got[0])} وطلّع ${AR(G.got[1])}`,W/2,py+62);
    const nm=a=>[...new Set(a)].map(k=>TILA[k].name).join('، ');
    g.fillText(G.gained.length?`كسبت: ${nm(G.gained)}`:'ما كسبت تيلًا جديدًا',W/2,py+90);
    g.fillText(G.lost.length?`خسرت: ${nm(G.lost)}`:'ما خسرت شي من تيلاتك',W/2,py+114);
    if(G.gold){g.fillStyle='#ffd36b';g.fillText('وحصلت على تيلة الذهب!',W/2,py+138);}
    g.font=font(700,12);g.fillStyle='#e9c98a';g.fillText('اضغط «تفاعل» للعودة',W/2,py+168);}
}
