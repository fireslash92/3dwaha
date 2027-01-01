// Hands-on lessons. Every move is tried on the real court with the real rules; training partners only set the scene.
const keyNames={Space:'مسافة|Space',ShiftLeft:'Shift'}
function keyName(code){
 if(opt.touch){const b=touch.querySelector('[data-key='+code+']');if(b?.textContent)return '«'+b.textContent+'»'}
 const own=Object.keys(opt.bindings).find(k=>opt.bindings[k]===code)||code
 return '<kbd>'+(keyNames[own]?T(keyNames[own]):own.replace(/^Key|^Digit/,''))+'</kbd>'
}
const K_=(ar,en)=>()=>L(ar,en).replace(/\[(\w+)\]/g,(_,k)=>keyName(k))
const lessons=[
 {id:'run',need:2,keys:['ShiftLeft','KeyD'],name:'الحركة|Movement',how:()=>opt.touch?L('امشِ إلى الدائرة بأزرار الاتجاه، وزر » للركض.','Get to the ring with the direction buttons. » is run.'):K_('امشِ إلى الدائرة بالأسهم أو WASD. اضغط [ShiftLeft] للركض.','Get to the ring with the arrows or WASD. Hold [ShiftLeft] to run.')()},
 {id:'shoot',need:2,keys:['Space'],name:'التسديد|Shooting',how:K_('اضغط مطوّلًا على [Space] وأفلت داخل الأخضر.','Hold [Space] and let go inside the green.')},
 {id:'rim',need:1,keys:['ShiftLeft','Space'],name:'الاندفاع|Attack the rim',how:K_('اركض نحو السلة، ثم سدّد وأنت قريب: ليأب أو دانك.','Run at the rim and shoot when close: layup or dunk.')},
 {id:'fake',need:1,keys:['Space'],name:'التمويه|Pump fake',how:K_('اضغط [Space] ضغطة خفيفة. لما يقفز المدافع سدّد من مكانك.','Tap [Space]. When the defender jumps, take the real shot.')},
 {id:'cross',need:1,keys:['KeyQ'],name:'كسر الكاحل|Ankle breaker',how:K_('المدافع يميل يمين ويسار. اضغط [KeyQ] لما تضيء البطاقة.','The defender sways. Press [KeyQ] when this card lights up.')},
 {id:'pass',need:1,keys:['KeyE'],name:'التمرير|Passing',how:K_('مرّر لزميلك بزر [KeyE]. بعدها تتحكم أنت بالمستلم.','Pass with [KeyE]. You then control the receiver.')},
 {id:'oop',need:1,keys:['KeyX'],name:'أليوب|Alley-oop',how:K_('زميلك جنب السلة. ارفع له الكرة بزر [KeyX].','Your team-mate is by the rim. Throw it up with [KeyX].')},
 {id:'sig',need:1,keys:['KeyG','Space'],name:'الحركة المميزة|Signature move',how:()=>L('لكل لاعب حركة خاصة. اضغط ','Every player has one. Press ')+(opt.touch?'«'+T(SIGNATURE[match.user.id]||SIGNATURE[3])+'»':keyName('KeyG'))+L('، ثم سجّل.',', then score.')},
 {id:'block',need:1,keys:['KeyF','Space'],name:'الدفاع|Defense',how:K_('اثبت أمامه بزر [KeyF]. لما تنطبق الدائرتان فوق رأسه اقفز بزر [Space].','Stay in front with [KeyF]. Jump with [Space] when the two rings meet.')},
 {id:'steal',need:1,keys:['KeyF'],name:'الخطف|Stealing',how:K_('راقب التنطيط. انقر [KeyF] لما تلمع الكرة بالأخضر.','Watch the dribble. Tap [KeyF] when the ball glows green.')},
 {id:'tip',need:1,keys:['Space'],name:'المتابعة الساحقة|Putback slam',how:K_('زميلك بيضيّع التسديدة. اضغط [Space] لما تظهر «اقفز!».','Your team-mate will miss. Press [Space] when you see “Jump!”.')}
]
const coachTitle=()=>L('تدريب الحركات','Learn the moves')
function coachStart(i=0){
 quickOnly=mode==='home'||quickOnly&&mode!=='explore'
 const solo=quickOnly;activeEvent=-1;play(2,false,false,0,0,true);quickOnly=solo
 const m=match;m.bench=[];m.o.target=Infinity;m.o.skill=6;m.entry=0
 // The sweet spot for everyone: lessons are about the move, not about luck.
 m.coach={i,done:0,good:0,note:'',age:0,puppet:(p,dt)=>coachPuppet(m,p,dt)}
 m.start=()=>coachSet(m)
 coachSet(m);cam.ready=false
}
function coachSet(m){
 const h=m.coach,id=lessons[h.i].id,[me,mate,foe,other]=m.players
 el('toast').textContent=''
 const spot=(p,x,y)=>{Object.assign(p,{x,y,z:0,vx:0,vy:0,speed:0,lock:0,phase:0,guard:0,wait:0,cool:0,think:9,energy:1,rest:0,power:0,action:'idle',glide:null,style:null,home:[x,y]});p.face=Match.angle(p.dir,0)}
 m.freeThrow=false;m.delay=0;m.done=false;m.score=[0,0];m.cut=m.t;m.broke=null;m.link=null;m.zone=false;m.tactic=0
 Object.assign(h,{age:0,faked:-9,signed:false,now:false,shot:null,rings:[[3,-3.2],[8.2,3]]})
 spot(me,...({run:[-1,0],shoot:[7.4,0],rim:[3,1],fake:[6.6,0],cross:[5.6,0],pass:[4.5,1.5],oop:[5.2,-1.6],sig:[7,0],block:[-8.6,0],steal:[-9.5,0],tip:[9.9,1.3]})[id])
 spot(mate,...({pass:[8.4,-3.4],oop:[9.3,1.5],tip:[6.6,-3.4]}[id]||[.5,-6.3]))
 spot(foe,...({fake:[7.95,0],cross:[7,0],block:[-7.2,0],steal:[-8.35,0]}[id]||[-1.5,6.6]))
 spot(other,-3.2,6.6)
 if(id==='steal')me.face=Match.angle(1,0)
 if(id==='block'){me.face=Match.angle(1,0);foe.guard=99} // this one is about the jump, not the steal
 m.user=me;m.give(id==='block'||id==='steal'?foe:id==='tip'?mate:me,false);m.user=me;m.attach()
}
// Returns true when the lesson moves this player itself.
function coachPuppet(m,p,dt){
 const h=m.coach,id=lessons[h.i].id,[me,mate,foe]=m.players,b=m.ball
 if(p===mate&&!m.owner&&b.mode==='pass'&&b.target===p)return false
 if(m.special(p,dt))return true
 if(p===mate&&['shoot','dunk','layup'].includes(p.action)&&p.lock>0){m.drive(p,0,0,0,dt);return true}
 let [x,y]=p.home,look=m.owner||b,s=4
 if(p===foe&&m.owner===me&&(id==='fake'||id==='cross')){
  const d=Math.hypot(12.4-me.x,me.y)||1,ux=(12.4-me.x)/d,uy=-me.y/d
  x=me.x+ux*1.35;y=me.y+uy*1.35;s=5.2
  if(id==='cross'){const w=Math.sin(h.age*2.5)*1.05;x+=-uy*w;y+=ux*w;s=6.5}
  if(!p.lock)p.action='defend'
 }
 if(p===foe&&id==='block'&&m.owner===foe){
  x=-10.3;y=Math.sin(h.age*1.5)*1.1;s=2.3;look=null
  if(!p.lock&&h.age>2.6&&Math.hypot(me.x-p.x,me.y-p.y)<2.4||h.age>7&&!p.lock){m.shoot(p,.42);p.action='shoot';p.style=null;p.glide=null;p.length=p.lock=1.02}
 }
 if(p===foe&&id==='steal')look=me
 if(p===mate&&id==='tip'&&m.owner===mate&&h.age>1.3){m.launch(mate,'shot');Object.assign(m.ball,{x:12,y:.25,z:3.5,vx:-1.1,vy:.5,vz:3.2,mode:'loose',hit:true,age:.3,heat:-1});m.o.sfx('rim')}
 m.drive(p,x-p.x,y-p.y,Math.min(s,Math.hypot(x-p.x,y-p.y)*5),dt,look)
 return true
}
// Would a crossover right now catch the defender leaning the wrong way?
function coachLean(m){
 const p=m.user,q=m.players[2],d=Math.hypot(12.4-p.x,p.y)||1
 return Match.dist(p,q)<1.9&&!q.lock&&(q.vx*p.y/d+q.vy*(12.4-p.x)/d)*(p.hand<0?1:-1)<-.9
}
function coachStep(m,dt,K){
 const h=m.coach,l=lessons[h.i],[me,mate,foe]=m.players
 m.clock=18;m.time=60;h.age+=dt
 if(h.good>0){h.good-=dt;m.step(dt,{});if(h.good<=0)coachNext(m);return}
 h.now=l.id==='cross'?coachLean(m):l.id==='block'?m.untilRelease(foe)>=.14&&m.untilRelease(foe)<=.52:l.id==='steal'?m.exposed(foe):l.id==='tip'?!!m.tipSpot(me):l.id==='fake'?foe.action==='block'||m.t-h.faked<1.1:false
 const made=m.stats[0].made,shots=m.stats[0].shots,passes=me.completed,was=m.user.action
 m.step(dt,K)
 if(m.user.action==='fake'&&was!=='fake'){h.faked=m.t;if(!foe.lock){m.act(foe,'block',.66)}}
 if(me.power>0)h.signed=true
 const scored=m.stats[0].made>made,released=m.stats[0].shots>shots
 let ok=false
 if(l.id==='run'){const r=h.rings[h.done];if(Math.hypot(me.x-r[0],me.y-r[1])<.95)ok=true}
 if(released){
  const f=m.shotFeedback;h.kind=m.user.action
  if(l.id==='shoot'){if(f.perfect)ok=true;else h.note=f.timing<.72?L('بدري. انتظر الأخضر.','Too early. Wait for the green.'):L('متأخر. أفلت أبكر.','Too late. Let go sooner.')}
  if(l.id==='fake'){if(m.t-h.faked<2.2)ok=true;else h.note=L('موّه أولًا بضغطة خفيفة.','Fake first with a quick tap.')}
  if(l.id==='rim'&&h.kind==='shoot')h.note=L('اقترب أكثر قبل التسديد.','Get closer before you shoot.')
  if(l.id==='sig'&&!h.signed)h.note=L('فعّل الحركة المميزة قبل التسديد.','Use the signature move before you shoot.')
 }
 if(scored&&l.id==='rim'&&/dunk|layup/.test(h.kind))ok=true
 if(scored&&l.id==='oop'){if(m.lastMake.kind==='oop')ok=true;else h.note=L('استخدم التمريرة العلوية.','Use the lob pass.')}
 if(scored&&l.id==='sig'&&h.signed)ok=true
 if(l.id==='cross'){if(foe.action==='stumble')ok=true;else if(['cross','spin','behind'].includes(m.user.action)&&was!==m.user.action)h.note=L('قريب! انتظر ميله للجهة الثانية.','Close! Wait until he leans the other way.')}
 if(l.id==='pass'&&me.completed>passes)ok=true
 if(l.id==='block'&&foe.action==='shoot'&&foe.lock>0&&me.action==='block'&&Match.dist(me,foe)<2.1)ok=true
 else if((l.id==='block'||l.id==='steal')&&m.owner===me)ok=true
 if(l.id==='tip'&&scored&&m.lastMake.kind==='putback')ok=true
 if(l.id==='steal'&&me.reach&&!me.reach.open)h.note=L('بدري. انتظر لمعة الكرة.','Too soon. Wait for the glow.')
 if(ok){
  h.done++;h.note='';fx('swish')
  if(h.done>=l.need)h.good=l.id==='pass'?.8:1.25
  else if(l.id!=='run')h.good=.9
  return
 }
 // Loose balls, steals and pick-ups go back to the start of the lesson.
 const lost=m.owner&&m.owner!==m.user&&!['block','steal','tip'].includes(l.id)||l.id==='tip'&&(h.age>4.5||m.owner===me&&me.action!=='dunk')||l.id==='block'&&m.ball.mode!=='held'&&h.age>1&&(h.loose=(h.loose||0)+dt)>1.3||l.id!=='tip'&&m.ball.mode==='loose'&&m.ball.age>1.5||l.id==='oop'&&m.user===mate&&m.owner===mate&&!mate.lock
 if(lost&&!m.delay){h.loose=0;if(l.id==='block'&&!h.note)h.note=L('اقترب منه واقفز لما تضيء البطاقة.','Stay close and jump when the card lights up.');coachSet(m)}
}
function coachNext(m){
 const h=m.coach;h.good=0;h.note=''
 if(h.done>=lessons[h.i].need){if(h.i===lessons.length-1)return coachEnd();h.done=0;h.i++}
 coachSet(m);lastHUD=''
}
function coachSkip(){const m=match,h=m?.coach;if(!h)return;h.done=lessons[h.i].need;fx('ui');coachNext(m)}
function coachHUD(m){
 const h=m.coach,l=lessons[h.i],good=h.good>0
 return '<div class="coachCard'+(good?' good':h.now?' now':'')+'"><div class="dots">'+lessons.map((_,i)=>'<i class="'+(i<h.i||i===h.i&&good&&h.done>=l.need?'ok':i===h.i?'at':'')+'"></i>').join('')+'</div><b>'+(good?L('أحسنت!','Well done!'):T(l.name)+(l.need>1?'　<bdi dir="ltr">'+h.done+' / '+l.need+'</bdi>':''))+'</b><p>'+(good?T(l.name):h.now&&l.id!=='fake'?L('الآن!','Now!'):h.now?L('سدّد الآن!','Shoot now!'):l.how())+'</p>'+(h.note&&!good?'<small>'+h.note+'</small>':'')+'</div>'
}
function coachFloor(c,m){
 const h=m.coach,l=lessons[h.i],spots=l.id==='run'&&h.rings[h.done]?[h.rings[h.done]]:['pass','oop'].includes(l.id)&&!h.good?[[m.players[1].x,m.players[1].y]]:[]
 for(const [x,y] of spots){const [u,v]=project(x,y),k=opt.still?0:Math.sin(t*5)*.12;c.save();c.translate(u,v);c.strokeStyle='#ffc45c';c.fillStyle='#ffc45c44';c.lineWidth=5;c.beginPath();c.ellipse(0,0,38*(1+k),21*(1+k),0,0,7);c.fill();c.stroke();c.restore()}
}
function coachKeys(m){
 const cue=m&&mode==='play'&&!m.coach?defenseCue(m):null,want=match?.coach&&!match.coach.good?lessons[match.coach.i].keys:cue?.now?[cue.key]:[]
 for(const b of touch.querySelectorAll('button'))b.classList.toggle('teach',want.includes(b.dataset.key))
}
function coachEnd(){
 mode='result';write('coached',true)
 show(L('صرت جاهزًا','You are ready'),()=>'<p>'+L('جرّبت كل الحركات. في المباراة المدافع أذكى، فنوّع بينها.','You have tried every move. Defenders are smarter in a game, so mix them up.')+'</p><div class="learned">'+lessons.map(l=>'<span>✓ '+T(l.name)+'</span>').join('')+'</div>'+menu(B(L('مباراة ٣ ضد ٣','Play 3v3'),()=>play(3),'primary coachPlay'),B(L('اختر فريقك','Pick your team'),()=>{const b=()=>{mode='home';quickOnly?home():explore();quick()};teamPick(null,b)}),B(L('خروج','Exit'),()=>quickOnly?home():explore(),'wide')),()=>quickOnly?home():explore())
}
