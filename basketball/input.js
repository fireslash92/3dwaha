let previous={},padKeys={},acc=0,prior=0,record=0,clock=0
function command(k){
 if(match?.outro){if(['Space','KeyE','Escape'].includes(k))leaveScene(match);return}
 if(mode==='play'&&match?.entry&&!veil.innerHTML){if(['Space','KeyE','Escape'].includes(k))kickOff(match);return}
 if(replay?.auto&&!veil.innerHTML&&['Space','KeyE','Escape'].includes(k)){if(replay.age>.35)endAuto();return}
 if(k==='Escape'){if(veil.innerHTML)veil.back?.();else pause();return}
 if(veil.innerHTML)return
 if(k==='KeyB'&&mode==='play'&&match.n>1&&!match.duo){benchPanel(resume);return}
 if(k==='KeyH'&&mode==='play'){guide(resume);return}
 if(mode==='intro'&&(k==='Space'||k==='KeyE'))explore()
 else if(mode==='explore'){
 if(k==='KeyE')actHere()
 if(k==='KeyB')townMenu()
 if(k==='KeyM')mapView()
 if(k==='KeyP')phone()
 if(k==='KeyQ'){game.hero.hand*=-1;game.hero.action='cross';game.hero.phase=0}
 }
}
onkeydown=e=>{
 if(e.target.tagName==='INPUT')return
 unlock()
 if(bindKey){if(e.code!=='Escape'){for(let k in opt.bindings)if(opt.bindings[k]===bindKey)delete opt.bindings[k];opt.bindings[e.code]=bindKey;apply()}bindKey='';bindings();return}
 let k=opt.bindings[e.code]||e.code
 if(!veil.innerHTML||k==='Escape')e.preventDefault()
 if(mode==='play'&&match?.duo&&!veil.innerHTML&&P2[e.code]){if(!e.repeat){keys2[P2[e.code]]=true;if(replay)command(P2[e.code])}return}
 if(!e.repeat){keys[k]=true;command(k)}
}
onkeyup=e=>{if(P2[e.code])keys2[P2[e.code]]=false;keys[opt.bindings[e.code]||e.code]=false}
onblur=()=>{keys={};keys2={};if(!veil.innerHTML&&['play','explore'].includes(mode))pause()}
function pad(){if(el('drill'))return;
 const gps=[...(navigator.getGamepads?.()||[])].filter(Boolean);if(!gps.length){padKeys={};pad2={};return}
 const readPad=gp=>{let a=gp.axes,b=gp.buttons,down=i=>!!b[i]?.pressed
 return {KeyW:a[1]<-.35||down(12),KeyA:a[0]<-.35||down(14),KeyS:a[1]>.35||down(13),KeyD:a[0]>.35||down(15),Space:down(0),KeyE:down(2),KeyQ:down(3),KeyF:down(1),ShiftLeft:down(7),KeyR:down(5),Escape:down(9),KeyP:down(8),Tab:down(4),KeyV:down(10),KeyC:down(6),KeyG:down(11)}}
 padKeys=readPad(gps[0]);pad2=match?.duo?readPad(gps[1]||gps[0]):{}
 for(let k in padKeys)if(padKeys[k]&&!previous[k]){
 if(veil.innerHTML){let items=[...veil.querySelectorAll('button')],i=items.indexOf(document.activeElement);if(k==='Space')items[Math.max(0,i)]?.click();else if(k==='KeyF'||k==='Escape')veil.back?.();else if(items.length)items[(i+items.length+(['KeyW','KeyA'].includes(k)?-1:1))%items.length].focus()}
 else command(k)}
 previous=padKeys
}
canvas.onpointerdown=e=>{unlock();if(mode==='explore'){let label=markers.find(o=>Math.abs(o.x-e.clientX)<=o.w/2&&Math.abs(o.y-e.clientY)<=o.h/2);if(label){if(label.q.kind)guideTo(label.q);else findFriend(label.q.id);return}tourPin=null;let x=(e.clientX-W/2)/cam.k+cam.x,y=(e.clientY-H/2)/cam.k+cam.y;walk=stage3D()?Stage3D.ground(e.clientX,e.clientY):{x:(22*x+24*y)/1192,y:(40*y-13*x)/1192}}}
function overlay(){
 if(veil.innerHTML)return
 let g=game,m=match,txt='',button=(key,s)=>'<button onclick="window.command(\''+key+'\')">'+s+'</button>'
 if(m?.outro){
  const id='closing'+(m.outro.age>=2?1:0)
  if(lastHUD!==id){hud.innerHTML=closingHUD(m);lastHUD=id}
  return
 }
 if(mode==='play'&&m?.entry){
  const id='entry'+(m.entry<2.55?1:2)
  if(lastHUD!==id){hud.innerHTML=matchCard(m);lastHUD=id}
  return
 }
 if(mode==='intro')txt='<div class="tools">'+button('Escape',L('تخطَّ','Skip'))+'</div>'+(seq>8?'<div class="sub">'+L('«كل حارة فيها ناس تلعب كورة… بس ليش ما يكون للسلة مكان بيننا؟»','“Every neighbourhood plays football… Why can’t there be room for hoops too?”')+'</div>':'')
 else if(replay)txt='<div class="tools">'+button('Escape',L('تخطَّ','Skip'))+'</div><div class="tag">'+cinemaTitle(replay)+'</div>'
 else if(mode==='explore'){
 txt='<button class="tag" onclick="track()"><small>'+destination()+'  ·  '+g.hour+':00  /  '+T(chapters[quest()[0]])+'  ·  '+g.culture+'%</small>'+T(quest()[2])+'</button><div class="tools">'+button('KeyB',L('الحارة','City'))+button('KeyP',L('هاتف','Phone')+(offers().length?' •':''))+button('KeyM',L('خريطة','Map'))+button('Escape','Ⅱ')+'</div><div class="hint">'+(near?(near.kind?near.label:L('تحدّث مع ','Talk to ')+T(names[near.id]))+'  [ E ]':L('تحرّك WASD  •  اضغط الهدف لتتبّعه  •  تفاعل E','Move WASD • Click objective to follow • E to interact'))+'</div>'
 }else if(mode==='play'){
 if(m.coach)txt=coachHUD(m)+skillTag(m)+'<div class="tools">'+'<button onclick="coachSkip()">'+L('تخطَّ الدرس','Skip lesson')+'</button>'+button('Escape','Ⅱ')+'</div>'
 else if(m.arc||m.duel)txt=(m.duel?duelHUD(m):arcHUD(m))+'<div class="tools">'+button('Escape','Ⅱ')+'</div>'
 else txt=sportBoard(m)+skillTag(m)+'<div class="tools">'+(m.bench.length?button('KeyB',m.pending?'⇄ ✓':m.recommend()?'⇄ !':'⇄'):'')+button('Escape','Ⅱ')+'</div><div class="hint">'+(m.duo?L('لاعب 1: WASD و Space  •  لاعب 2: الأسهم و Enter','1: WASD, Space • 2: arrows, Enter'):m.team?L('اثبت F  •  انقر F لما تلمع الكرة  •  صدّ Space','Hold F to guard • Tap F when the ball glows • Space Block'):L('هاجم يمينًا ↘  •  اضغط Space وأفلت عند الأخضر  •  تمرير E','Attack right ↘ • Hold Space, release on green • E Pass'))+'</div>'
 }
 if(lastHUD!==txt){hud.innerHTML=txt;lastHUD=txt}
 if(touch.innerHTML&&mode==='explore'){let key=touch.querySelector('[data-key=KeyE]');let label=near?(near.kind?L('تفاعل','Use'):T(names[near.id])):L('تتبّع','Track');if(key&&key.textContent!==label)key.textContent=label}
 if(touch.innerHTML&&m&&!m.arc&&!m.duel){touch.querySelector('[data-key=Space]').textContent=m.team&&m.owner?L('صدّ','Block'):m.owner?L('سدّد','Shot'):L('اقفز','Jump');touch.querySelector('[data-key=KeyE]').textContent=m.team?L('بدّل','Switch'):L('مرّر','Pass')}
 if(!touch.innerHTML&&opt.touch&&['play','explore'].includes(mode)){
 let tile=(k,s)=>'<button data-key="'+k+'" class="'+(k==='Space'||k==='KeyE'?'primary':'')+'">'+s+'</button>'
 touch.innerHTML='<div class=pad>'+(m?tile('KeyJ',L('تراجع','Back')):'<i></i>')+tile('KeyW','▲')+tile('ShiftLeft','»')+tile('KeyA','◂')+tile('KeyS','▼')+tile('KeyD','▸')+(m?tile('KeyL',L('انطلق','Burst')):'')+'</div><div class=acts>'+(m?tile('KeyC',L('تمهّل','Hesi'))+tile('KeyV',L('منطقة','Zone'))+tile('KeyZ',L('أرضية','Bounce'))+tile('KeyX',L('علوية','Lob'))+tile('KeyR','↻')+tile('KeyQ','⇄')+tile('Tab','T')+tile('KeyF',L('دفاع','F'))+tile('KeyE',L('مرّر','E'))+tile('Space',L('سدّد','Shot')):'<i></i>'+tile('KeyQ','⇄')+tile('KeyE',L('تفاعل','Talk')))+'</div>'
 if(m?.arc||m?.duel)touch.innerHTML='<div class="acts">'+tile('Space',L('سدّد','Shoot'))+'</div>'
  bindTouchButtons();lastHUD=''
 }
 if(opt.touch&&touch.innerHTML)coachKeys(m)
}
function bindTouchButtons(){
 const held=new Map(),arrows=['KeyW','KeyA','KeyS','KeyD']
 const buttons=[...touch.querySelectorAll('button')]
 function sync(id,list){
  const prev=held.get(id)||[]
  if(list.length)held.set(id,list);else held.delete(id)
  for(const k of new Set([...prev,...list])){
   const on=[...held.values()].some(v=>v.includes(k))
   keys[k]=on
   buttons.find(b=>b.dataset.key===k)?.classList.toggle('pressed',on)
  }
 }
 for(const b of buttons){
  const k=b.dataset.key
  b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);sync(e.pointerId,[k]);command(k)}
  b.onpointermove=e=>{
   if(!held.has(e.pointerId)||!arrows.includes(k))return
   const target=document.elementFromPoint(e.clientX,e.clientY)?.dataset.key
   if(arrows.includes(target))sync(e.pointerId,[target])
  }
  b.onlostpointercapture=b.onpointerup=b.onpointercancel=e=>{if(held.has(e.pointerId))sync(e.pointerId,[])}
 }
}
function update(dt){
 if(veil.innerHTML)return
 if(match?.outro){
  const scene=match.outro;scene.age+=dt
  if(!scene.cheered&&scene.final&&scene.age>=2.8){fx('cheer');scene.cheered=true}
  if(scene.age>=scene.duration)leaveScene(match)
  return
 }
 if(mode==='play'&&match.entry){match.entry+=dt;if(match.entry>=5.7)kickOff(match);return}
 if(replay){cinemaTick(dt);return}
 let g=game,K={...keys};if(!match?.duo||padCount()>1)for(let k in padKeys)if(padKeys[k])K[k]=true
 if(mode==='intro'){
 let prev=seq;seq+=dt
 if(prev<7.82&&seq>=7.82)fx('rim')
 if(prev<8&&seq>=8)tracks[2].play().catch(()=>{})
 if(seq>14.8){g.hero.x=7;g.hero.y=0;explore()}
 }else if(mode==='explore'){
 let p=g.hero,u=+(K.KeyD||K.ArrowRight||0)-(K.KeyA||K.ArrowLeft||0),v=+(K.KeyS||K.ArrowDown||0)-(K.KeyW||K.ArrowUp||0)
 let x=22*u+24*v,y=40*v-13*u
 if(u||v){walk=null;tourPin=null}
 if(walk){x=walk.x-p.x;y=walk.y-p.y;if(Math.hypot(x,y)<(walk.id?.98:.14)){walk=null;x=y=0}}
 let a=town(),ride=a.where==='lane'&&a.bike===g.day;let len=Math.hypot(x,y),speed=len?ride?9.7:(K.ShiftLeft||K.ShiftRight||walk?6.8:4):0
 p.speed+=(speed-p.speed)*.16
 if(len){let lim=a.where==='room'?5.35:a.where==='lane'?16.95:17.5,limY=a.where==='room'?3.75:a.where==='lane'?6.95:10;p.x=bound(p.x+p.speed*x/len*dt,-lim,lim);p.y=bound(p.y+p.speed*y/len*dt,-limY,limY);let [px,py]=project(x,y),ang=Math.atan2(py,px)-p.face;p.face+=bound(Math.atan2(Math.sin(ang),Math.cos(ang)),-.091,.091)}
 p.gaitRatio=strideRate(p.speed);p.gait=(p.gait||0)+p.speed*dt*p.gaitRatio;p.phase+=dt*3;if(p.phase>=1)p.action='idle'
 let z=clock;clock+=dt*(4.8+p.speed*.45);p.bounce=.19+.87*Math.abs(Math.sin(clock));if(p.has&&Math.floor(z/Math.PI)!==Math.floor(clock/Math.PI))fx('bounce')
 townStep(dt,p)
 }else if(mode==='play'){
 let m=match
 if(m.arc||m.duel){if(m.duel)duelStep(m,dt,K);else arcStep(m,dt,K);if(mode==='play'){sportStep(m,dt);if(++record%4===0)filmMatch(m)}return}
 if(m.coach)coachStep(m,dt,K);else if(m.duo)m.step(dt,duoK1(K),duoK2());else m.step(dt,K);sportStep(m,dt);atmosStep(m,dt);goalsStep(m);if(commandPulse){keys.KeyG=false;commandPulse=false}
 if(++record%4===0)filmMatch(m)
 autoReplay(m)
 if(m.clinic&&m.clinic.id<3&&clinicCount(m)>=clinicGoal(m)&&(!m.delay||m.delay<.14)){result();return}
 if(m.done||activeEvent===0&&(m.stats[0].made>=3||m.stats[0].shots>=10&&m.owner)||storyGame&&!m.n&&m.stats[0].made&&m.delay<.35)result()
 }}
function cycle(dt){
 t+=dt;if(t>toastUntil&&el('toast').textContent)el('toast').textContent=''
 pad();mix(dt)
 if(Math.floor(t/8)!==Math.floor((t-dt)/8)&&game.hour<19)fx('bird')
 finalShot=mode==='play'&&game.step===10&&match.ball.mode==='shot'&&match.time<12&&!opt.still
 acc+=dt*(finalShot?.58:1);while(acc>=1/120){update(1/120);acc-=1/120}
 paint(dt);overlay();if(!opt.still)el("rivalCard")?.paintMeet?.()
}
function tick(now){let d=Math.min(.08,(now-prior)/1000);prior=now;if(!window.manual)cycle(d);requestAnimationFrame(tick)}
onresize=resize;apply();home();requestAnimationFrame(tick);bootStage()
