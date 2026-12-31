const youthRounds=[
 [1,7,'ربع النهائي|Quarterfinal','سيف • سالم، خلك عند الخط. هالمرّة بنرتّب الهجمة بروحنا.|Saif • Stay on the sideline, Salem. We’ll call the play this time.'],
 [3,9,'نصف النهائي|Semifinal','بدر • أخوي يلوّح لي من المدرج. إذا سحبوا عليّ اثنين بمرّر لعزّان.|Badr • My brother is waving. If they double me I’ll find Azzan.'],
 [5,11,'النهائي|Final','عزّان • تذكر يوم كنا نطالع من برع الشبك؟ الحين شوف من واقف مكاننا.|Azzan • Remember watching through the fence? Look who’s standing there now.']
]
const youthTitle=()=>L('كأس ناشئي البريمي','Buraimi Junior Cup')
function youthTicker(m){
 const p=m.user,r=trainees.find(x=>x[1]===p.id)
 return T(youthRounds[m.youth.round][2])+'　•　'+T(r[0])+' <bdi>#'+p.number+'</bdi>　'+L('مستوى ','Lv ')+p.level
}
function youthPage(){
 const a=game.academy
 if(!a?.cup)return academy()
 const wins=a.youth||[],n=wins.length
 show(youthTitle(),()=>academyHero()+'<b>'+L('سالم على خط الملعب • تحكّم بالناشئين ٣ ضد ٣','Salem coaches • Control the juniors 3v3')+'</b>'+
 youthRounds.map(([club,target,stage],i)=>'<div class="row"><small>'+T(stage)+'</small><b>'+clubName(club)+'</b><bdi dir="ltr">'+(wins[i]?'✓ '+wins[i].score.join(' – '):i===n?'◆ '+target:'—')+'</bdi></div>').join('')+
 (n<3?'<p>'+T(youthRounds[n][3])+'</p><small>'+L('٩٠ ثانية أو ','90 seconds or ')+youthRounds[n][1]+L(' نقاط • الخسارة تعيد هذا الدور فقط.',' points • Retry this round after a loss.')+'</small>':
 '<p>'+L('أول دفعة تتخرّج من الأكاديمية','First academy graduates')+'</p>'+trainees.map(([name,,num],i)=>'<div class="row"><b>'+T(name)+'　#'+num+'</b><small>'+L('نقاط الانتصارات ','Points in wins ')+wins.reduce((s,w)=>s+w.points[i],0)+'</small></div>').join(''))+
 menu(n<3?B(L('ابدأ المباراة','Tip off'),startYouth,'primary tipOff'):B(L('حفل التخرّج','Graduation'),()=>graduation(()=>{explore();youthPage()}),'primary ceremony'),B(L('الأكاديمية','Academy'),academy)),academy)
 paintAcademy(n<3?n:3)
}
function startYouth(){
 const a=game.academy,round=a?.youth?.length||0
 if(!a?.cup||round>=3)return
 const [club,target]=youthRounds[round]
 play(3,false,false,0,club,true)
 const m=match
 m.youth={round};m.bench=[];m.o.target=target;m.time=90
 for(let i=0;i<3;i++){
  const [,id,number]=trainees[i]
  Object.assign(m.players[i],{id,number,junior:true,level:a.levels[i]})
  m.players[i+3].junior=true
 }
 m.attach();cam.ready=false
}
function endYouth(m){
 const a=game.academy,wins=a.youth??=[],i=m.youth.round
 if(m.youth.finished||wins.length!==i)return
 m.youth.finished=true;mode='result'
 const ok=m.score[0]>m.score[1],final=ok&&i===2
 if(ok){
  wins.push({score:m.score.slice(),points:m.players.slice(0,3).map(p=>p.points)})
  game.xp+=final?3:1;game.culture=Math.min(100,game.culture+(final?4:1))
  if(final)a.graduated=true
  log(final?'سالم • تخرّج سيف وبدر وعزّان أبطالًا للبريمي!|Salem • Saif, Badr and Azzan graduate as champions!':youthRounds[i][2].split('|').map((s,k)=>(k?'Juniors won • ':'فاز الناشئون • ')+s).join('|'))
  save()
 }
 function panel(){
  show(final?L('أبطال البريمي','Buraimi champions'):T(youthRounds[i][2]),()=>academyHero()+'<h2 dir="ltr">'+m.score.join(' – ')+'</h2><p>'+
 (final?L('سالم • من باكر كل واحد منكم يعلّم لاعب جديد.','Salem • Tomorrow, each of you gets to teach a new player.'):ok?T(youthRounds[i+1][3]):L('سالم • خذوا نفس. بنجرّب نفس الدور من جديد.','Salem • Take a breath. We’ll try this round again.'))+'</p>'+
 menu(B(ok?youthTitle():L('إعادة الدور','Retry round'),ok?()=>{explore();youthPage()}:startYouth,'primary'),B(L('الحارة','Town'),explore),m.clip?B(L('لقطة المباراة','Top play'),()=>cinemaStart(m,panel),'wide'):''),null)
  paintAcademy(3)
 }
 if(final&&!opt.still)graduation(panel);else panel()
}
function graduation(panel){
 if(!game.academy?.graduated)return
 reset();mode='result'
 if(!match)match={score:game.academy.youth[2].score}
 match.outro={graduation:true,age:0,duration:7,final:true,panel}
 if(opt.still)match.outro.cheered=true
}
function graduationHUD(m){
 return '<div class="walkIn closing"><div class="fixtureTop">'+youthTitle()+'</div><button class="jumpIn" onclick="window.command(\'Space\')">'+L('متابعة','Continue')+' »</button><div class="walkCaption"><small>'+L('دفعة الأكاديمية الأولى','FIRST GRADUATING CLASS')+'</small>'+L('سيف　•　بدر　•　عزّان','Saif　•　Badr　•　Azzan')+'</div></div>'
}
function graduationScene(c,age){
 const u=opt.still?5:age,zoom=smooth(u/3),rise=smooth((u-2.05)/.85)
 c.save()
 const sky=c.createLinearGradient(0,0,0,H)
 ;['#123952','#d97763','#ffd284','#143749'].forEach((v,i)=>sky.addColorStop([0,.36,.61,1][i],v))
 c.fillStyle=sky;c.fillRect(0,0,W,H)
 c.translate(W*.5,H*.675);c.scale(Math.min(W/224,H/224)*(1+.075*zoom),Math.min(W/224,H/224)*(1+.075*zoom))
 c.fillStyle='#ffe2a4';c.beginPath();c.arc(64,-75,23,0,7);c.fill()
 for(let j=0;j<3;j++){
 c.fillStyle=['#924d55','#5b4054','#21384b'][j];c.beginPath();c.moveTo(-800,80)
 for(let x=-800;x<=800;x+=5)c.lineTo(x,-47+j*15+11*Math.sin(x*.047+j)+4*Math.cos(x*.21+j))
 c.lineTo(800,80);c.fill()
 }
 for(let x=-176;x<=176;x+=11){
 c.fillStyle='#0d2739';c.fillRect(x,-20,10,27);c.fillRect(x,-24,3,5);c.fillRect(x+7,-24,3,5);c.fillStyle='#ffbe69';c.fillRect(x+4,-13,2,5)
 }
 c.fillStyle='#0a1f31';c.fillRect(-800,0,1600,600)
 for(let i=0;i<3;i++){
 const [name,id,number]=trainees[i],x=(i-1)*50,y=i===1?-6:1
 c.fillStyle='#1b535e';c.fillRect(x-24,y,48,18);c.fillStyle='#ffc574';c.fillRect(x-24,y,48,2);c.fillStyle="#ffdf97";c.font="bold 9px sans-serif";c.textAlign="center";c.fillText(T(name),x,y+13)
 c.save();c.translate(x,y)
 const jump=i===1?0:Math.max(0,Math.sin((u-2.8)*7+i))*rise*.12
 drawPerson(c,{id,number,junior:true,medal:true,color:game.color,face:1.57,speed:0,z:jump,action:i===1?'lift':u>1.4?'cheer':'idle',cupLift:rise,phase:.5},u)
 c.restore()
 }
 if(u>2.7)for(let k=0;k<100;k++){
 const y=(u-2.7)*(34+k%19)-95-(k*31%112)
 if(y>25)continue
 c.fillStyle=['#ffda77','#ff795d','#65e2cc'][k%3];c.fillRect((k*71)%260-130+5*Math.sin(k+u*3),y,1.8,2.8*Math.cos(k+u*5))
 }
 c.restore()
}
