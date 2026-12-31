// Build a head-to-head ledger without storing a second copy of any season.
function meetings(a,b){
 const seasons=new Map((game.history||[]).map(h=>[h.season,h]))
 seasons.set(game.season,game)
 const games=[]
 for(const g of seasons.values()){
  const table=seasonTable(g)
  const add=(f,label)=>{
   if(!f?.s||!((f.a===a&&f.b===b)||(f.a===b&&f.b===a)))return
   const [left,right]=f.a===a?f.s:[...f.s].reverse()
   games.push({season:g.season,label,left,right,played:!f.a||!f.b})
  }
  if(table.legacy)g.league.forEach((s,i)=>add({a:0,b:i+1,s},i===2?'النهائي|Final':'المجموعة|Group'))
  else{
   table.rounds.forEach((r,i)=>r.forEach(f=>add(f,'الجولة '+(i+1)+'|Round '+(i+1))))
   table.semis?.forEach(f=>add(f,'نصف النهائي|Semifinal'))
   add(table.final,'النهائي|Final')
  }
 }
 return games.sort((x,y)=>x.season-y.season).reverse()
}
function rivals(back,a=0,b=seasonTable(game).opponent||1){
 const list=meetings(a,b),wins=list.filter(f=>f.left>f.right).length
 function choose(first){
  show(L('اختر الفريق','Choose club'),()=>menu(...clubs.map((_,i)=>i===(first?b:a)?'':B(clubName(i),()=>rivals(back,first?i:a,first?b:i)))),()=>rivals(back,a,b))
 }
 show(L('سجل المواجهات','Head to head'),()=>menu(B(clubName(a)+' ▾',()=>choose(true)),B(clubName(b)+' ▾',()=>choose(false)))+
 '<div class="h2h"><strong>'+wins+'</strong><small>'+L('الانتصارات','Wins')+'</small><strong>'+(list.length-wins)+'</strong></div>'+
 (list.length?'<small>'+L(list[0].played?'مباريات فريقك في الدوري والكأس':'نتائج تحسبها اللعبة للفرق الأخرى',list[0].played?'Your league and cup games':'Simulated results for other clubs')+'</small>'+
 list.map(f=>'<div class="h2h"><b class="'+(f.left>f.right?'goldWin':'')+'">'+f.left+'</b><small>'+L('الموسم ','Season ')+f.season+' · '+T(f.label)+'</small><b class="'+(f.left<f.right?'goldWin':'')+'">'+f.right+'</b></div>').join(''):L('ما تقابل الفريقان بعد.','No meetings yet.'))+menu(B(L('رجوع','Back'),back)),back)
}
function closingLine(m,final,exit){
 const won=m.score[0]>m.score[1],close=Math.abs(m.score[0]-m.score[1])<=2
 const decisive=m.scoring?.find(e=>e.team===+!won&&e.total>m.score[+won])
 if(final)return won?'سالم • تذكرون يوم كنا ندور لاعب ثالث؟ اليوم ما بقى مكان حول الملعب.|Salem • Remember looking for a third player? Now there’s no room on the sidelines.':'سالم • باكر بفتح الملعب بدري. اللي يبا يتمرّن، يجي معي.|Salem • I’ll unlock the court early tomorrow. Come train with me.'
 if(exit)return 'مريم • شوف الصغار عند السور. يسألون متى يبدأ الموسم الجاي.|Maryam • The kids by the fence are asking when the new season starts.'
 if(decisive?.time<=5)return won?'حمد • خذيت وقتك رغم إن الساعة تخلص. هذي أعصاب لاعب!|Hamad • You stayed patient with seconds left. That took nerve.':'حمد • خلّنا نراجع آخر خمس ثواني مع بعض.|Hamad • Let’s watch those last five seconds together.'
 if(decisive?.value===3&&won)return 'مريم • يوم دخلت الثلاثية، حتى اللي برع الملعب صفقوا!|Maryam • Even the people outside cheered that three!'
 if(close)return won?'سالم • فرق بسيط، وكل متابعة فرقت معنا.|Salem • That was tight. Every rebound counted.':'حمد • بهالفارق، تمريرة وحدة تغيّر المباراة. نجرّبها باكر؟|Hamad • One pass can swing a game that close. Practice tomorrow?'
 return won?'مريم • الحارة الثانية تسأل وين نتدرّب. نعزمهم؟|Maryam • The next block wants to know where we train. Invite them?':'حمد • شفت وين كانوا يقطعون التمريرة؟ باكر بنشتغل عليها.|Hamad • See where they cut the passing lane? We’ll work on that tomorrow.'
}
function postGame(m,final,exit,panel){
 const won=m.score[0]>m.score[1]
 const text=closingLine(m,final,exit)
 log(text)
 const scene={age:0,final,won,text,panel,duration:final?6.8:3.6}
 m.outro=scene
 m.showScene=()=>{reset();m.outro=scene;scene.age=0;scene.cheered=false;fx('whistle')}
}
function leaveScene(m){
 const scene=m.outro
 m.outro=null;cam.ready=false;scene.panel()
}
function closingHUD(m){
 if(m.outro.graduation)return graduationHUD(m)
 const s=m.outro,lift=s.final&&s.age>=2
 const label=lift?L('بطل دوري الحواير','League champions')+'  •  '+clubName(s.won?0:m.club):L('صافرة النهاية','Full time')
 return '<div class="walkIn closing"><div class="fixtureTop">'+label+'</div><button class="jumpIn" onclick="window.command(\'Space\')">'+L('متابعة','Continue')+' »</button><div class="walkCaption"><small>'+clubName(0)+'　<bdi>'+(opt.en?m.score:[...m.score].reverse()).join(' – ')+'</bdi>　'+clubName(m.club)+'</small>'+T(s.text)+'</div></div>'
}
// The handles and both wrists share the same local attachment coordinates.
function goldCup(c,y){
 c.save();c.translate(0,y)
 const gold=c.createLinearGradient(-11,0,11,0)
 ;['#93451a','#ffbc30','#fff8bc','#e99c16','#fff290'].forEach((s,i)=>gold.addColorStop(i/4,s))
 c.lineJoin='round';c.strokeStyle='#6a3518';c.lineWidth=1
 for(const j of [-1,1]){
  c.beginPath();c.moveTo(j*6,-6);c.bezierCurveTo(j*16,-10,j*13,1,j*4,1);c.lineWidth=2.7;c.stroke();c.strokeStyle='#ffd868';c.lineWidth=1.6;c.stroke();c.strokeStyle='#6a3518'
 }
 c.fillStyle=gold;c.lineWidth=.85;c.beginPath();c.moveTo(-8,-9);c.quadraticCurveTo(-8,0,-1,2);c.lineTo(-1,6);c.lineTo(-5,8);c.lineTo(5,8);c.lineTo(1,6);c.lineTo(1,2);c.quadraticCurveTo(8,0,8,-9);c.closePath();c.fill();c.stroke()
 c.fillStyle='#fff2a4';c.fillRect(-8.5,-10,17,1.5);c.fillStyle='#193349';c.fillRect(-6,8,12,3);c.fillStyle='#faca57';c.fillRect(-3.6,8.5,7.2,1.7)
 c.fillStyle='#995515';c.beginPath();for(let i=0;i<10;i++){let r=i%2?1:2.5;c.lineTo(r*Math.sin(i*Math.PI/5),-4-r*Math.cos(i*Math.PI/5))}c.fill()
 c.restore()
}
function drawClosure(c,m){
 if(m.outro.graduation)return graduationScene(c,m.outro.age)
 const s=m.outro,u=s.age,rise=smooth((u-2.1)/1.05),team=s.final?+!s.won:0
 const scaleScene=Math.min(W/236,H/198)*(1+.06*smooth(u/3))
 c.save();c.translate(W*.5,H*.68);c.scale(scaleScene,scaleScene)
 gameCourt(c,t,game,true)
 const lineup=m.players.filter(p=>p.team===team)
 const celebratory=s.final||s.won
 const draw=(p,x,y)=>{c.save();c.translate(x,y);drawPerson(c,p,t);c.restore()}
 for(let i=-5;i<=5;i++){
  draw({id:24+i,face:1.57,phase:0,speed:0,z:0,color:i%3?lineup[0].color:null,action:celebratory?'cheer':'idle'},i*31,-42+Math.abs(i)*2)
 }
 const light=c.createRadialGradient(0,-30,20,0,-30,142);light.addColorStop(0,'#081b3433');light.addColorStop(1,'#071425c9');c.fillStyle=light;c.fillRect(-600,-700,1200,1400)
 for(const j of [1,2,0]){
  const p=lineup[j],sign=j===1?-1:j===2?1:0
  const bounce=celebratory&&j&&u>2.5?Math.max(0,Math.sin((u-2.5)*7+j))*.11:0
  draw({...p,face:Math.PI/2+sign*.35,speed:0,phase:0,has:false,z:bounce,power:0,
    cupLift:s.final&&j===0?rise:null,action:s.final&&!j?'lift':celebratory?'cheer':'sad'},sign*(48-9*smooth(u/1.8)),j?-3:6)
 }
 c.restore()
 drawConfetti(c,m)
}
function drawConfetti(c,m){
 const s=m.outro,u=s.age,lineup=m.players.filter(p=>p.team===(s.final?+!s.won:0))
 if(s.final&&u>2.8){
  c.save()
  for(let i=0;i<132;i++){
   const age=u-2.55-(i%17)*.055
   if(age<0)continue
   c.save();c.translate(W*((i*.618033)%1)+Math.sin(age*4+i)*25,H*(-.08+age*(.27+i%7*.046)));c.rotate(i+age*5)
   c.fillStyle=['#ffca56','#fff2a8',lineup[0].color,'#fff'][i%4];c.fillRect(-2,-4,4,8*Math.cos(age*6+i));c.restore()
  }
  c.restore()
 }
}
