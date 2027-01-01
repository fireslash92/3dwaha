// Matchday cinematics use temporary poses, never mutate the simulation.
const scoutNotes=[null,
 ['ضغط على حامل الكرة|Ball pressure','مرّر مبكرًا قبل أن يغلق المدافع المساحة.|Pass early before the defender closes in.'],
 ['حاجز وانطلاق|Pick and roll','راقب اللاعب المتجه إلى السلة بعد الحاجز.|Track the screener rolling to the rim.'],
 ['تصويب من بعيد|Long range','اخرج لمواجهة المصوّب عند القوس.|Close out at the arc.'],
 ['تمرير سريع|Quick passing','اقطع خط التمرير بدل مطاردة الكرة.|Cut off the passing lane instead of chasing the ball.'],
 ['دفاع منطقة|Zone defense','وسّع الملعب ومرّر من جناح إلى آخر.|Spread out and swing the ball between wings.']]
function openFixture(n){
 play(n,true)
 if(match.club&&!opt.still){match.entry=.001;cam.ready=false;fx('cheer')}
}
function kickOff(m){
 if(m.entry<5.7)cam.ready=false; m.entry=0;keys={};m.keys={};lastHUD='';hud.innerHTML='';fx('whistle')
}
function runIn(m){
 const u=m.entry
 return m.players.map(p=>{
  const side=p.team?1:-1,startX=side>0?13.8-p.slot*1.35:1.5+p.slot*1.45
  const startY=side*7.55,dx=p.x-startX,dy=p.y-startY
  const a=bound((u-.11*p.slot-.35*p.team)/3.85,0,1),s=smooth(a)
  const distance=Math.hypot(dx,dy),turn=smooth((a-.77)/.23)
  const angle=Match.angle(dx,dy),delta=p.face-angle
  return {...p,x:startX+s*dx,y:startY+s*dy,face:angle+Math.atan2(Math.sin(delta),Math.cos(delta))*turn,
   speed:distance*6*a*(1-a)/3.85,gait:distance*s*3.18,bounce:.16+.84*Math.abs(Math.cos(u*5.6))}
 })
}
function matchCard(m){
 const first=m.entry<2.55,notes=m.tale?[districtTales[m.tale][0],districtTales[m.tale][3]]:scoutNotes[m.club],title=m.tale?L("تحدّي","Challenge"):game.step===10?L('النهائي','Final'):game.league.length===5?L('نصف النهائي','Semifinal'):L('الجولة ','Round ')+(game.league.length+1)
 return '<div class="walkIn"><div class="fixtureTop">'+(m.tale?L('حكايات الحواير','DISTRICT STORIES'):L('دوري الحواير','BURAIMI LEAGUE'))+'　/　'+title+'</div><button class="jumpIn" onclick="window.command(\'Space\')">'+L('تخطَّ','Skip')+'  »</button><div class="walkCaption">'+(first?
 '<small>'+L('البريمي   •   الموسم ','BURAIMI   •   SEASON ')+game.season+'</small><div class="duel"><span>'+clubName(0)+'</span><i>VS</i><span>'+clubName(m.club)+'</span></div>':
 '<small>'+clubName(m.club)+'　/　'+T(notes[0])+'</small><strong>'+T(notes[1])+'</strong>')+'</div></div>'
}
function supporters(g,m){
 const fans=[],count=Math.max(streetFans(m)?18:0,Math.floor((venue&&m?88:g.culture)/4))
 const event=replay?replay.view?.event:m?.reaction
 for(let i=0;i<count;i++){
  const home=i%3!==1,side=i<13?1:-1
  const elapsed=event?(replay?.view?.time??m.t)-event.at-.035*(i%7):-1
  const happy=event&&event.team===(home?0:1)
  const reacts=elapsed>=0&&elapsed<(event?.big?2:1.24)
  const anticipation=m?.n===3&&!replay&&!opt.still&&m.ball.mode==='shot'&&m.ball.age>.17+.035*(i%6)&&home===!m.ball.shooter.team
  const cheering=reacts?happy:m?.chant&&!replay&&home||anticipation||(m?.entry>0||(!m&&i%4===0))
  const jump=reacts&&happy&&!opt.still?Math.max(0,Math.sin(elapsed*10))*(event.big?.23:.12):0
  fans.push({x:-12+i%13*1.9,y:side===1?-8.3:8.55,id:i+9,color:i%4===0?null:m?.club?(home?g.color:clubColors[m.club]):['#ce7332','#386a86','#944135','#28817a'][i%4],face:side*1.5,action:cheering?'cheer':reacts?'sad':'idle',phase:(t*1.7+i*.3)%1,z:jump,speed:0})
 }
 return fans
}
function archiveSeason(g){
 if(g.step!==11||g.league.length<3)return
 const records=g.history??=[]
 if(records.some(h=>h.season===g.season))return
 const a=seasonTable(g)
 if(a.champ==null)return
 records.unshift({boxes:g.boxes||[],step:11,season:g.season,name:g.name,league:g.league.map(s=>[...s]),champ:a.champ,place:a.place,ending:g.ending})
}
function trophyRoom(back=league){
 archiveSeason(game)
 const records=game.history||[]
 show(L('سجل المواسم','Season archive'),()=>{
  const wins=records.filter(h=>h.champ===0).length
  return '<div class="silverware"><strong>'+wins+'</strong>'+L(' ألقاب  •  ',' titles  •  ')+records.length+L(' مواسم مكتملة',' seasons completed')+'</div>'+
  (records.length?records.map(h=>{
    const count=h.league.filter(s=>s[0]>s[1]).length
    const name=h.champ===0?esc(h.name)||clubName(0):clubName(h.champ)
    return '<div class="record"><b>'+L('الموسم ','Season ')+h.season+'　/　'+(h.champ===0?'★ ':'')+name+'</b><small>'+L('انتصارات ','Wins ')+count+' · '+L('خسائر ','Losses ')+(h.league.length-count)+(h.place?L(' · ترتيب المجموعة ',' · Group rank ')+h.place:'')+'</small>'+(h.ending?T(h.ending):'')+menu(B(L('تفاصيل الموسم','Season details'),()=>leagueScreen(()=>trophyRoom(back),0,h)))+'</div>'
  }).join(''):L('أكمل موسمك الأول لتظهر نتائجه هنا.','Finish your first season to see the results here.'))+menu(B(L('رجوع','Back'),back))
 },back)
}
function scoutPanel(id,back){
 const notes=scoutNotes[id]
 show(clubName(id),()=>'<div class="silverware">'+T(notes[0])+'</div><p>'+T(notes[1])+'</p>'+L('اختر خطة البداية لمباراة الدوري القادمة. غيّرها أثناء اللعب بزر Tab.','Set your opening offense for the next league game. Use Tab to switch during play.')+
 menu(...['توازن|Balanced','انتشار|Spread','اختراق|Cut','حاجز وانطلاق|Pick and roll'].map((s,i)=>B(T(s),()=>{game.nextPlan=i;save();back()},(game.nextPlan??0)===i?'primary':''))),back)
}
