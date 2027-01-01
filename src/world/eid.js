// العيد في عين الوادي: كل أربعة عشر يومًا. عيدية من الكبار، وثياب العيد من الجدة زوينة، وحلوى وقهوة، والعرضة في الساحة، والمريحانة للصغار
'use strict';

/* =========================================================
   THE CALENDAR
   ========================================================= */
const EID_EVERY=14,EID_OFF=6;
const eidOn=(d=dayNow())=>!!chapterDone&&d%EID_EVERY===EID_OFF;
const eidNext=()=>{const d=dayNow();let k=0;while((d+k)%EID_EVERY!==EID_OFF||(k===0&&hourNow()>=22))k++;return k;};
const ARDA_HOURS=[7,13],SWING_HOURS=[7,19.5];
const ardaOn=()=>{const h=hourNow();return eidOn()&&h>=ARDA_HOURS[0]&&h<ARDA_HOURS[1]&&WX.rain<.3;};
const swingOn=()=>{const h=hourNow();return eidOn()&&h>=SWING_HOURS[0]&&h<SWING_HOURS[1];};
// this Eid's record: who gave you Eid money, whether you had the sweets, the best swing
function eidRec(){const d=dayNow();if(!P.eid||P.eid.day!==d)P.eid={day:d,eidiya:{},halwa:false,best:0,seen:false,count:(P.eid&&P.eid.count)||0,everBest:(P.eid&&P.eid.everBest)||0};return P.eid;}

Object.assign(ITEMS,{
  eidrobe:{name:'دشداشة العيد',slot:'body',icon:'robe',col:'#f7f5ef',stats:{def:2,agi:3,luk:4},price:0,desc:'دشداشة جديدة بيضاء، فراختها من خيوط الذهب. خاطتها لك الجدة زوينة للعيد.'},
  eidkumma:{name:'كمة العيد',slot:'head',icon:'cap',col:'#c9a046',stats:{def:1,wis:3,luk:3},price:0,desc:'كمة بيضاء مطرّزة بالذهب، تلبسها صباح العيد.'},
  eidhalwa:{name:'حلوى العيد',use:'hp',amount:220,icon:'sweets',col:'#8a4a1c',price:0,desc:'حلوى عمانية بالزعفران والهيل من صحن العيد. تعيد ٢٢٠ من الصحة.'},
});
ACH.push({id:'eid1',name:'عيدكم مبارك',desc:'اجمع العيدية من كل كبار عين الوادي في عيد واحد.',test:()=>P.eid&&EIDIYA.every(e=>P.eid.eidiya[e[0]])});
ACH.push({id:'eidswing',name:'فوق النخل',desc:'ارتفع بالمريحانة حتى تلامس قدماك سعف النخل.',test:()=>P.eid&&P.eid.everBest>=70});

/* =========================================================
   EID MONEY AND GREETINGS FROM THE VILLAGERS (wrapping the usual dialog)
   ========================================================= */
// [npc, Eid money in baisa, what they say]
const EIDIYA=[
  ['salem',50,['عيدكم مبارك يا ناصر! ينعاد علينا وعليكم بالخير.','خذ عيديتك. العيد بالصغار يحلو.']],
  ['mariam',30,['عساكم من عوّاده! صلّينا العيد وجينا نعايد.','هذي عيديتك، ولا تنسى تذوق الحلوى عند الجدة زوينة.']],
  ['saeed',40,['عيد سعيد! في صور يطلقون المدافع صباح العيد، وهنا نسمع الطبول.','خذ، عيديتك من عمّك سعيد.']],
  ['ummsaeed',30,['أهلًا بالمعايدين! كل عام وأنتم بخير.','هذي عيديتك، وخذ معاها تمرة من صحن العيد.']],
  ['rashid',40,['عيدكم مبارك! اليوم ما في شغل، اليوم فرحة.','عيديتك يا ولدي. اشترِ فيها اللي تبيه.']],
  ['zuwaina',60,['يا هلا بحفيدي! عيدك مبارك يا ناصر.','هذي عيديتك من جدتك. الله يحفظك.']],
];
const EID_KIDS={hamad:['عيدك مبارك! جمعت عيدية؟ أنا جمعت من الكل إلا عمّي راشد.','بنروح المريحانة بعد الظهر!'],
  shamsa:['عيد مبارك! شوف حنّاتي، أمي حطتها لي البارحة.','العرضة في الساحة الصبح، والطبول تسمعها من بعيد.'],
  aisha:['عيد مبارك يا ناصر! أول عيد لي مع أحد يشاركني الطريق.','لا تنسى تاخذ عيديتك من الكل.']};
const eidiyaOf=id=>EIDIYA.find(e=>e[0]===id);
let eidPending=null;
{const prevLines=linesFor;linesFor=function(n){
  eidPending=null;
  if(eidOn()&&n){const R=eidRec(),e=eidiyaOf(n.id);
    if(e&&!R.eidiya[n.id]){eidPending=n.id;
      // the first Eid: the grandmother also has new clothes for you
      if(n.id==='zuwaina'&&!(P.inv.eidrobe||P.eq.body==='eidrobe'))return [...e[2],'وهذي ثياب العيد، دشداشة وكمة خطتها لك بيدي. البسها من الحقيبة، وخلّ أهل القرية يشوفونك.'];
      return e[2];}
    if(n.id==='zuwaina'&&!R.halwa){eidPending='halwa';return ['تعال يا ولدي، صحن الحلوى ما يكمل إلا بك.','خذ حلوى العيد، وهذي فنجان قهوة بالهيل.'];}
    if(EID_KIDS[n.id])return EID_KIDS[n.id];
    if(e)return ['عيدكم مبارك! أخذت عيديتك، روح العب مع الصغار.'];}
  return prevLines(n);};}
{const prevClose=closeDialog;closeDialog=function(){
  const n=talkNpc,id=eidPending;eidPending=null;prevClose();
  if(!n||!id||!eidOn())return;const R=eidRec();
  if(id==='halwa'){R.halwa=true;P.inv.eidhalwa=(P.inv.eidhalwa||0)+2;SFX.play('itemGet');notify('حصلت على حلوى العيد ×٢<small>من صحن الجدة زوينة</small>',3);saveGame();return;}
  const e=eidiyaOf(id);if(!e||R.eidiya[id])return;R.eidiya[id]=e[1];P.money+=e[1];SFX.play('coin');updateHud(false);
  const got=EIDIYA.filter(q=>R.eidiya[q[0]]).length;
  let extra='';
  if(id==='zuwaina'&&!(P.inv.eidrobe||P.eq.body==='eidrobe')){P.inv.eidrobe=1;P.inv.eidkumma=1;extra=' ودشداشة العيد وكمته';$('menuDot').hidden=false;}
  notify(`عيدية ${baisa(e[1])}${extra}<small>جمعت العيدية من ${AR(got)} من ${AR(EIDIYA.length)}</small>`,3);
  if(got===EIDIYA.length)achUnlock('eid1');saveGame();};}

/* =========================================================
   THE ʿARḌA IN THE SQUARE, AND THE SWING
   ========================================================= */
const ARDA_LOOKS=[['#f7f5ef','#a9472a'],['#efe7d6','#2f6b4f'],['#f7f5ef','#2f5f8f'],['#e9e2d2','#c9a046']];
const ARDA=[];
{const rows=[[556,'down'],[598,'up']],xs=[520,548,604,632];let i=0;
  for(const [y,dir] of rows)for(const x of xs){const c=ARDA_LOOKS[i%4],old=i%3===2;
    const n={id:'arda'+i,name:'من رجال العرضة',scene:'none',x,y,dir,noMeet:true,talked:0,dance:'stick',phase:0,moving:false,lookAt:2,pause:1,target:null,stuck:0,
      look:{g:'m',robe:c[0],robeSh:'#d9d4c8',tassel:'#8a6a3a',head:i%2?'massar':'kumma',hw:i%2?[c[1],'#e9c86a','#f3ead8']:['#f7f3ea',c[1]],hair:'#2a1e16',beard:old?'#d8d2c8':'#2a1e16',age:old?'old':'mid',skin:i%3?'#b97d52':'#a86f48'},
      lines:['ها يا ولد! العرضة ما تكمل إلا بالشباب.','نردد الشلّة مع الطبل، ونرفع العصي مع كل بيت.'],repeat:null};
    n.repeat=n.lines;n.home={x,y,dir,scene:'none'};NPCS.push(n);ARDA.push(n);i++;}
  const dr={id:'ardadrum',name:'ضارب الرحماني',scene:'none',x:470,y:578,dir:'right',noMeet:true,talked:0,dance:'drum',phase:0,moving:false,lookAt:2,pause:1,target:null,stuck:0,
    look:{g:'m',robe:'#efe7d6',robeSh:'#d6cbb3',tassel:'#8a6a3a',head:'massar',hw:['#a8322a','#e9c86a','#f3ead8'],hair:'#2a1e16',beard:'#2a1e16',skin:'#8f5a38'},
    lines:['الرحماني يضرب والكاسر يرد! اسمع: دم، دم-دم، دم.','العرضة من أيام أجدادنا، نسويها في الأعياد والأفراح.'],repeat:null};
  dr.repeat=dr.lines;dr.home={x:dr.x,y:dr.y,dir:'right',scene:'none'};NPCS.push(dr);ARDA.push(dr);}
const SWING_AT={x:688,y:470};
const SWING_GIRL={id:'swinggirl',name:'موزة الصغيرة',scene:'none',x:650,y:482,dir:'right',noMeet:true,talked:0,phase:0,moving:false,lookAt:2,pause:1,target:null,stuck:0,
  look:KID('f',{dress:'#e98aa8',dressSh:'#c96a88',scarf:'#5a3a6e',emb:'#e9c86a'}),lines:null,repeat:null,
  linesFn:()=>eidOn()&&swingOn()?[(P.eid&&P.eid.best)?`طرت لين ${AR(P.eid.best)} درجة! تبي تحاول مرة ثانية؟`:'عيدك مبارك! هذي المريحانة، أبوي علّقها للعيد.','اضغط مع كل ما ترجع المريحانة تحت، وبتطير لين السما!']:null,
  onSaid:()=>{if(swingOn())setTimeout(startSwing,120);}};
SWING_GIRL.lines=SWING_GIRL.repeat=['عيدك مبارك!'];SWING_GIRL.home={x:SWING_GIRL.x,y:SWING_GIRL.y,dir:'right',scene:'none'};NPCS.push(SWING_GIRL);
// the swing frame stands in the square only on Eid
{const prevC=marketColliders;marketColliders=list=>{prevC(list);if(scene.id==='village'&&swingOn()){list.push({t:'r',x:SWING_AT.x-30,y:SWING_AT.y-6,w:8,h:10,tag:'swing'},{t:'r',x:SWING_AT.x+22,y:SWING_AT.y-6,w:8,h:10,tag:'swing'});}};}
function eidSync(){
  const on=ardaOn(),sw=swingOn();
  for(const n of ARDA){const sc=on?'village':'none';if(n.scene!==sc){n.scene=sc;n.x=n.home.x;n.y=n.home.y;n.dir=n.home.dir;}}
  const gs=sw?'village':'none';if(SWING_GIRL.scene!==gs){SWING_GIRL.scene=gs;SWING_GIRL.x=SWING_GIRL.home.x;SWING_GIRL.y=SWING_GIRL.home.y;}
  if(eidOn()&&scene.id==='village'&&state==='play'&&hourNow()>=6){const R=eidRec();if(!R.seen){R.seen=true;R.count++;notify('عيدكم مبارك!<small>اليوم عيد في عين الوادي: العيدية والحلوى، والعرضة في الساحة، والمريحانة للصغار</small>',4.5);SFX.play('fanfare');saveGame();}}
}
{const prevTick=lifeTick;lifeTick=function(dt){prevTick(dt);eidSync();};}

/* =========================================================
   THE SWING (al-Mareehana): press as it sweeps through the bottom to swing higher
   ========================================================= */
let SWG=null;
const SWING_TIME=20,SWING_L=2.6;
function startSwing(){
  if(state!=='play')return;
  state='fade';fadeEl.classList.add('on');resetInput();
  setTimeout(()=>{SWG={t0:time,phase:'count',th:.12,w:0,best:0,fb:null,fbT:-9,lastP:-9,combo:0,end:null};
    state='swing';gameEl.classList.add('racing');actBtn.classList.add('ready');fadeEl.classList.remove('on');SFX.play('tap');},420);
}
function swingTick(dt){
  const S=SWG;if(!S)return;const k=time-S.t0;
  if(S.phase==='count'){if(k>2.2){S.phase='go';S.t0=time;SFX.play('go');}return;}
  if(S.phase==='done')return;
  // a pendulum with a little air drag
  const g=9.8/SWING_L;
  for(let i=0;i<4;i++){const h=dt/4;S.w+=(-g*Math.sin(S.th)-.12*S.w)*h;S.th+=S.w*h;}
  S.th=clamp(S.th,-1.55,1.55);
  if(Math.sign(S.th)!==Math.sign(S.lastTh||0)&&Math.abs(S.w)>1.2)SFX.play('whoosh',{v:Math.min(1,Math.abs(S.w)/4)});S.lastTh=S.th;
  const deg=Math.abs(S.th)*180/Math.PI;if(deg>S.best)S.best=deg;
  if(time-S.t0>SWING_TIME){S.phase='done';S.doneT=time;swingFinish();}
}
function swingPress(){
  const S=SWG;if(!S)return;
  if(S.phase==='done'){if(time-S.doneT>.6)endSwing();return;}
  if(S.phase!=='go'||time-S.lastP<.3)return;S.lastP=time;
  // pumping works best right at the bottom, in the direction of travel
  const a=Math.abs(S.th),dir=S.w>=0?1:-1,spd=Math.abs(S.w);
  if(a<.22){const q=1-a/.22,boost=(.55+q*.75)*(1-Math.min(.75,a*0+Math.abs(S.th)*.4))*Math.max(.45,1-spd*.06);S.w+=dir*(spd<.3?1.1:boost*.62);
    S.combo=q>.55?S.combo+1:0;S.fb=q>.55?(S.combo>=3?`ممتاز ×${AR(S.combo)}`:'ممتاز!'):'جيد';SFX.play(q>.55?'perfect':'swing');}
  else{S.combo=0;S.w*=.9;S.fb=S.th*S.w>0?'متأخر':'مبكر';SFX.play('tap');}
  S.fbT=time;
}
function swingFinish(){
  const S=SWG,R=eidRec(),b=Math.round(S.best);S.prize=[];
  const tiers=[[30,'eidhalwa',1,'حلوى العيد'],[50,null,40,'٤٠ بيسة'],[70,null,80,'٨٠ بيسة']];
  for(const [need,item,n,label] of tiers)if(b>=need&&R.best<need){if(item)P.inv[item]=(P.inv[item]||0)+n;else P.money+=n;S.prize.push(label);}
  R.best=Math.max(R.best,b);P.eid.everBest=Math.max(P.eid.everBest||0,b);if(b>=70)achUnlock('eidswing');
  SFX.play(b>=50?'fanfare':'confirm');saveGame();
}
function endSwing(){
  state='fade';fadeEl.classList.add('on');
  setTimeout(()=>{SWG=null;gameEl.classList.remove('racing');state='play';talkCooldown=.5;fadeEl.classList.remove('on');updateHud(false);},420);
}
function renderSwing(){
  const S=SWG,g=ctx,d=view.dpr,W=view.w,H=view.h,cx=W/2,cy=H*.2,L=H*.55;
  g.setTransform(d,0,0,d,0,0);g.fillStyle='#e6cfa0';g.fillRect(0,0,W,H);g.fillStyle='#bfa070';g.fillRect(0,H*.85,W,H);
  g.strokeStyle='#6b4a2b';g.lineWidth=6;g.beginPath();g.moveTo(cx-90,H*.85);g.lineTo(cx-60,cy);g.lineTo(cx+60,cy);g.lineTo(cx+90,H*.85);g.stroke();
  const x=cx+Math.sin(S.th)*L,y=cy+Math.cos(S.th)*L;g.strokeStyle='#8a6a44';g.lineWidth=2;g.beginPath();g.moveTo(cx,cy);g.lineTo(x,y);g.stroke();g.fillStyle='#3d6ea8';g.beginPath();g.arc(x,y-10,10,0,TAU);g.fill();
  drawSwingHud(g,W,H);
}
function drawSwingHud(g,W,H){
  const S=SWG,font=(w,s)=>`${w} ${s}px system-ui,-apple-system,"SF Arabic",sans-serif`;
  g.textAlign='center';g.textBaseline='middle';
  const bw=Math.min(340,W-40),x0=(W-bw)/2,y0=insets.t+10,left=S.phase==='go'?Math.max(0,SWING_TIME-(time-S.t0)):S.phase==='count'?SWING_TIME:0;
  g.fillStyle='rgba(30,18,8,.7)';rr(g,x0,y0,bw,40,12);g.fill();
  g.font=font(800,14);g.fillStyle='#ffd36b';g.textAlign='right';g.fillText(`أعلى ارتفاع ${AR(Math.round(S.best))}°`,x0+bw-14,y0+20);
  g.textAlign='left';g.fillStyle='#fdf3dc';g.fillText(`${AR(Math.ceil(left))} ث`,x0+14,y0+20);
  // height gauge with the three marks
  const gx=W-insets.r-34,gy=H*.24,gh=H*.5;g.fillStyle='rgba(30,18,8,.6)';rr(g,gx-8,gy-8,16,gh+16,8);g.fill();
  const cur=Math.abs(S.th)*180/Math.PI;g.fillStyle='#7ec26a';rr(g,gx-4,gy+gh*(1-Math.min(1,cur/85)),8,gh*Math.min(1,cur/85),4);g.fill();
  g.font=font(700,12);g.textAlign='right';for(const m of [30,50,70]){const yy=gy+gh*(1-m/85);g.fillStyle=S.best>=m?'#ffd36b':'#fdf3dc';g.fillRect(gx-10,yy,20,2);g.fillText(`${AR(m)}°`,gx-14,yy);}
  g.textAlign='center';
  if(S.phase==='count'){const n=3-Math.floor((time-S.t0)/.75);g.font=font(900,40);g.lineWidth=5;g.strokeStyle='rgba(30,15,5,.85)';const tx=n>0?AR(n):'يلا!';g.strokeText(tx,W/2,H*.4);g.fillStyle='#fff6d6';g.fillText(tx,W/2,H*.4);}
  if(S.fb&&time-S.fbT<.7){g.font=font(800,20);g.lineWidth=4;g.strokeStyle='rgba(30,15,5,.85)';g.strokeText(S.fb,W/2,H*.3);g.fillStyle=/ممتاز/.test(S.fb)?'#ffd36b':'#fff6d6';g.fillText(S.fb,W/2,H*.3);}
  if(S.phase==='go'&&time-S.t0<6){g.font=font(700,13);const m='اضغط «تفاعل» كلما مرّت المريحانة من تحت';const tw=g.measureText(m).width+24;g.fillStyle='rgba(30,18,8,.7)';rr(g,W/2-tw/2,H-insets.b-36,tw,26,10);g.fill();g.fillStyle='#fdf3dc';g.fillText(m,W/2,H-insets.b-23);}
  if(S.phase==='done'&&time-S.doneT>.4){const pw=Math.min(340,W-40),ph=150,px=(W-pw)/2,py=(H-ph)/2;
    g.fillStyle='rgba(30,18,8,.92)';rr(g,px,py,pw,ph,16);g.fill();g.strokeStyle='#d9a85c';g.lineWidth=2;g.stroke();
    const b=Math.round(S.best);g.fillStyle='#ffd36b';g.font=font(900,21);g.fillText(b>=70?'لامست سعف النخل!':b>=50?'طرت عاليًا!':b>=30?'مريحانة حلوة':'جرّب مرة ثانية',W/2,py+30);
    g.fillStyle='#fdf3dc';g.font=font(600,13);g.fillText(`وصلت إلى ${AR(b)} درجة`,W/2,py+62);
    g.fillText(S.prize.length?`أعطتك موزة: ${S.prize.join('، ')}`:'الجوائز عند ٣٠ و٥٠ و٧٠ درجة',W/2,py+90);
    g.font=font(700,12);g.fillStyle='#e9c98a';g.fillText('اضغط «تفاعل» للعودة',W/2,py+124);}
}
