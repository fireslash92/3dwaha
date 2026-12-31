// The challenger sets the spot. Both players shoot through the same fixed-step court.
const duelSpots=[...arcSpots,[9,-2.8],[8,0],[9,2.8]]
const duelTitle=()=>L('تحدّي راشد • HORSE','HORSE • Rashid')
function duelIntro(){
 show(duelTitle(),()=>'<div class="duelPoster"><span>07　/　11</span><strong>HORSE</strong></div><p>'+L('اختر مكانك بالسهمين أو A و D. اضغط مطوّلًا على التسديد وأفلت عند الأخضر. إذا سجّلت، لازم راشد يردّها من نفس المكان.','Pick a spot with the arrows or A and D. Hold Shoot or Space and release in green. Make it and Rashid must match your shot.')+'</p><p>'+L('إذا أخفق صاحب التحدّي، ينتقل الاختيار للخصم. إذا أخفق اللي يردّ، يأخذ حرفًا. أول من يجمع HORSE يخسر.','Miss as setter and the other player chooses. Miss a reply and take a letter. First to spell HORSE loses.')+'</p>'+menu(B(L('ابدأ التحدّي','Play HORSE'),()=>duelStart(mode==='home'),'primary duelStart'),B(L('رجوع','Back'),quick)),quick)
}
function duelStart(solo){
 quickOnly=solo;play(0);const m=match
 m.o.skill=0;m.o.assist=false
 m.duel={turn:0,reply:false,spot:2,letters:[0,0],shots:[0,0],makes:[0,0],blocked:false}
 duelSet(m);cam.ready=false
}
function duelSet(m){
 const h=m.duel,p=m.user
 if(h.turn&&!h.reply)h.spot=(h.spot+1+Math.floor(Math.random()*(duelSpots.length-1)))%duelSpots.length
 const [x,y]=duelSpots[h.spot]
 Object.assign(p,{id:h.turn?2:0,color:h.turn?'#bb4933':game.color,number:h.turn?11:7,x,y,face:Match.angle(12.4-x,-y),z:0,energy:1,lock:0,phase:0,speed:0,action:'idle'})
 h.age=0;h.flight=false;h.ticks=Math.round(64+(Math.random()-.5)*[70,47,32][m.o.difficulty])
 m.meter=-1;m.attach()
}
function duelMove(d){
 const m=match,h=m?.duel
 if(!h||mode!=='play'||h.turn||h.reply||h.flight||m.meter>=0||m.user.lock||veil.innerHTML)return
 h.spot=(h.spot+d+duelSpots.length)%duelSpots.length
 duelSet(m)
}
function duelResolve(h,hit){
 const who=h.turn
 h.shots[who]++
 if(hit)h.makes[who]++
 if(h.reply){
  if(!hit)h.letters[who]++
  h.turn=1-who;h.reply=false
 }else{h.turn=1-who;h.reply=hit}
 return h.letters[who]===5
}
function duelStep(m,dt,K){
 const h=m.duel
 h.age++
 const direction=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)
 if(direction&&!h.prev)duelMove(direction)
 h.prev=direction
 if(!K.Space)h.blocked=false
 const down=h.turn?h.age>104&&h.age<=104+h.ticks:!h.blocked&&K.Space
 m.step(dt,{Space:!!down})
 if(m.stats[0].shots>h.shots[0]+h.shots[1])h.flight=true
 if(!h.flight||!m.owner||m.delay>0)return
 const hit=m.stats[0].made>h.makes[0]+h.makes[1],who=h.turn,reply=h.reply
 const finished=duelResolve(h,hit)
 if(finished)return duelEnd(m)
 notice((who?'راشد':'سالم')+(hit?' • سجّل':reply?' • أخذ حرفًا':' • ضاعت'),(who?'Rashid':'Salem')+(hit?' • In':reply?' • Letter':' • Miss'))
 h.blocked=!!K.Space;duelSet(m)
}
function duelLetters(n){
 return '<bdi class="letters" dir="ltr">'+[...'HORSE'].map((x,i)=>'<i class="'+(i<n?'lit':'')+'">'+x+'</i>').join('')+'</bdi>'
}
function duelHUD(m){
 const h=m.duel
 return '<div class="duelHud"><div class="duelNames">'+[0,1].map(i=>'<div class="'+(h.turn===i?'current':'')+'">'+T(names[i?2:0])+duelLetters(h.letters[i])+'</div>').join('')+'</div><div class="turn">'+T(names[h.turn?2:0])+' · '+(h.reply?L('ردّ التسديدة','Match it'):L('اختيار الموقع','Set the shot'))+'　#'+(h.spot+1)+'</div></div>'+
 (!h.turn&&!h.reply&&!h.flight?'<div class="duelSelect" dir="ltr"><button onclick="duelMove(-1)">◀</button><b>'+L('الموقع','Spot')+' '+(h.spot+1)+'</b><button onclick="duelMove(1)">▶</button></div>':'')
}
function duelFloor(c,m){
 const h=m.duel
 c.save()
 duelSpots.forEach(([x,y],i)=>{
 const [u,v]=project(x,y),active=i===h.spot
 if(!active&&(h.reply||h.turn))return
 c.beginPath();c.ellipse(u,v,active?34:19,active?17:10,0,0,7)
 c.fillStyle=active?'#fcac50':'#092641be';c.fill();c.strokeStyle='#fff0c2';c.lineWidth=active?3:1;c.stroke()
 c.fillStyle='white';c.font='bold 13px Arial';c.textAlign='center';c.fillText(i+1,u,v+4)
 })
 c.restore()
}
function duelEnd(m){
 const h=m.duel,won=h.letters[1]===5
 mode='result'
 const record=read('horseRecord')||{wins:0,played:0}
 record.played++;if(won)record.wins++;write('horseRecord',record)
 function panel(){
 show(won?L('فزت على راشد','You beat Rashid'):L('راشد فاز','Rashid wins'),()=>[0,1].map(i=>'<div class="row"><b>'+T(names[i?2:0])+'</b>'+duelLetters(h.letters[i])+'<bdi dir="ltr">'+h.makes[i]+' / '+h.shots[i]+'</bdi></div>').join('')+'<p>'+L('انتصاراتك على هذا الجهاز ','Device wins ')+record.wins+' / '+record.played+'</p>'+menu(B(L('تحدٍّ جديد','Rematch'),()=>duelStart(quickOnly),'primary'),B(L('خروج','Exit'),quickOnly?home:explore),m.clip?B(L('إعادة','Replay'),()=>cinemaStart(m,panel),'wide'):''),null)
 }
 panel()
}
