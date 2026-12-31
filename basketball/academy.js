// The academy owns its roster, progression and promise queue across league seasons.
const trainees=[
 ['سيف|Saif',25,14,'خذ وهات|Give and go','أكمل تمريرتين|Complete two passes','كل ما توصلني الطابة أوقف. سالم، مرّر لي واركض، وبرجعها لك!|I freeze when I get the ball. Pass and cut, Salem. I’ll find you!','أول مرة أعرف وين بتكون قبل لا أستلم الطابة.|For once I knew where you’d be before I caught it.'],
 ['بدر|Badr',26,16,'الباب مفتوح|Open court','سجّل ببدر|Score with Badr','كنت أتابع من ورا الشبك. اليوم أبغي أسجّل وأخوي يشوفني.|I used to watch through the fence. Today I want my brother to see me score.','شفت أخوي يركض صوب الباب؟ باكر بيجيب حذاءه!|See my brother at the gate? He’s bringing his shoes tomorrow!'],
 ['عزّان|Azzan',28,22,'خصم اليوم زميل باكر|Rivals together','مرّر وسجّل سلة|Complete a pass and score','عندهم مدافع ما يخلّيني أمرّ. خلّنا نسحب الدفاع بالتمريرة الأولى.|Their defender always stops me. Let’s move him with the first pass.','عقب الصافرة سألته كيف عرف وين بروح. قال لي إنّي أطالع الطابة!|After the whistle I asked how he read my move. He said I keep looking at the ball!']
]
const facilities=['ساحة التدريب|Practice court','حامل الكرات|Ball rack','مسار الأقماع|Cone lane','مظلّة الفريق|Team canopy','راية الأكاديمية|Academy pennant']
const academyTitle=()=>L('أكاديمية البريمي','Buraimi Academy')
function academyLevel(a){return a.levels.filter(n=>n>0).length+Number(!!a.cup)}
function queueClinic(b){
 const jobs=game.clinicJobs??=[]
 const key=b.season+'-'+b.index
 if(!jobs.some(j=>j.key===key))jobs.push({key,id:b.answer,club:b.club})
}
function pendingClinic(){
 if(!game.clinicJobs)for(const b of game.boxes||[])if(b.answer!=null)queueClinic(b)
 return game.clinicJobs?.[0]
}
function academy(){
 const a=game.academy,job=pendingClinic()
 show(academyTitle(),()=>academyHero()+(!a?
 '<p>'+L('مريم • كل يوم نشوف نفس الثلاثة يتابعون من ورا الشبك. شو رايك نخلي لهم وقت في الملعب؟','Maryam • The same three kids watch through the fence every day. Why don’t we give them court time?')+'</p>'+menu(B(L('أسّس الأكاديمية','Open academy'),()=>{game.academy={levels:[0,0,0],cup:false,kept:0};log('مريم • فتحنا التسجيل في أكاديمية البريمي!|Maryam • Academy registration is open!');save();academy()},'primary foundBtn'),B(L('لاحقًا','Later'),phone)):
 '<div class="row"><b>'+T(facilities[academyLevel(a)])+'</b><small>'+L('وعود تحققت ','Promises kept ')+a.kept+'</small></div><progress max="4" value="'+academyLevel(a)+'"></progress>'+
 (job?'<p style="color:#85efd5">◆ '+L('وعد المؤتمر • ','Press promise • ')+T(trainees[job.id][3])+' · '+clubName(job.club)+'</p>':'')+
 trainees.map(([name,id,num,title],i)=>'<div class="row"><div><b>'+T(name)+'　#'+num+'</b><small>'+T(title)+'</small></div>'+B((job?.id===i?'◆ ':'')+(a.levels[i]?L('تدريب · مستوى ','Train · Level ')+a.levels[i]:L('استقطاب','Recruit')),()=>clinicPage(i),'recruit')+'</div>').join('')+
 (a.levels.every(Boolean)?B(L('مهرجان الحارة ٤ ضد ٤','4v4 Block Festival')+(a.cup?' ✓':''),()=>clinicPage(3),'primary festival'):'<small>'+L('أكمل التمارين الثلاثة لفتح مهرجان الحارة.','Complete all three drills to open the Block Festival.')+'</small>')+
 (a.cup?B(youthTitle()+'　'+(a.graduated?'★':(a.youth?.length||0)+' / 3'),youthPage,'wide youthBtn'):'')+
 menu(B(L('الهاتف','Phone'),phone),B(L('العودة للحارة','Return to town'),resume))),phone)
 paintAcademy()
}
function academyHero(){return '<canvas id="rivalCard" width="840" height="245"></canvas>'}
function paintAcademy(focus=-1){
 const c=el('rivalCard').getContext('2d'),g=c.createLinearGradient(0,0,840,160)
 g.addColorStop(0,'#103245');g.addColorStop(.65,'#147d80');g.addColorStop(1,'#ffc47f')
 c.fillStyle=g;c.fillRect(0,0,840,245);c.fillStyle='#ffde93';c.beginPath();c.arc(710,75,53,0,7);c.fill()
 for(let j=0;j<3;j++){c.fillStyle=['#17365460','#18395790','#10283f'][j];c.beginPath();c.moveTo(0,245);for(let k=0;k<=42;k++)c.lineTo(k*20,114+j*39+23*Math.cos(k*.6+j)+8*Math.sin(k*1.7));c.lineTo(840,245);c.fill()}
 c.strokeStyle='#ffbc72';c.lineWidth=5;c.beginPath();c.moveTo(0,214);c.lineTo(840,214);c.stroke()
 for(const [i,[name,id,num]] of trainees.entries()){
 c.save();c.translate(205+i*215,290);const big=focus===i||focus===3;c.scale(big?3.9:3.5,big?3.9:3.5)
 drawPerson(c,{id,junior:true,color:game.color,number:num,face:1.45,speed:0,z:0,action:big?'cheer':'idle',phase:.3},1.3);c.restore()
 }
}
function clinicPage(i){
 const r=trainees[i],a=game.academy,job=pendingClinic(),final=i===3
 show(final?L('مهرجان الحارة','Block Festival'):T(r[3]),()=>academyHero()+'<b>'+(final?L('سالم والناشئون • ٤ ضد ٤','Salem and the juniors • 4v4'):T(r[0])+'　#'+r[2])+'</b><p>'+(final?L('مريم • أول مرة أشوف عيال الحارة يجهّزون الملعب قبل ما نوصل. اليوم دورهم يلعبون قدّام أهلهم!','Maryam • They set up before we got here! Today they play in front of their families.'):T(r[5]))+'</p><b>'+(final?L('افز بالمباراة','Win the game'):T(r[4]))+'</b><small>'+(final?L('٩٠ ثانية أو ٩ نقاط','90 seconds or 9 points'):L('٢ ضد ٢ • ٦٠ ثانية أو ٧ نقاط. مرّر بالزر E لتتحكّم بالمستلم.','2v2 • 60 seconds or 7 points. Press E to pass and control the receiver.'))+'</small>'+
 (job?.id===i?'<p>◆ '+L('وعد المؤتمر • ','Press promise • ')+clubName(job.club)+'</p>':'')+
 (!final?'<small>'+L('كل مستوى يحسّن دقّة الناشئ وتحمّله حتى المستوى ٣.','Each level improves accuracy and stamina up to level 3.')+'</small>':'')+
 menu(B(!final&&!a.levels[i]?L('ضمّ ودرّب','Recruit and train'):L('نبدأ','Start'),()=>startClinic(i),'primary trainBtn'),B(L('رجوع','Back'),academy)),academy)
 paintAcademy(i)
}
function startClinic(id){
 const a=game.academy,j=pendingClinic(),job=j?.id===id?j:null
 if(!a||id===3&&!a.levels.every(Boolean))return
 play(id===3?4:2,false,false,0,job?.club||[1,2,3,5][id],true)
 const m=match
 if(id===0){m.players[0].x=1;m.players[1].x=2;m.players[1].y=-3;m.players[2].x=11;m.players[3].x=10;m.attach()}
 m.clinic={id,key:job?.key};m.bench=[];m.time=id===3?90:60;m.o.target=id===3?9:7
 for(let k=1;k<m.n;k++){
  const i=id===3?k-1:id
  Object.assign(m.players[k],{id:trainees[i][1],number:trainees[i][2],junior:true,level:a.levels[i]})
 }
 cam.ready=false
}
function clinicGoal(m){return [2,1,2,1][m.clinic.id]}
function clinicCount(m){
 const id=m.clinic.id,passes=m.participants().reduce((n,p)=>n+p.completed,0)
 return [passes,+(m.players[1].points>0),+(passes>0)+ +(m.score[0]>0),+(m.score[0]>m.score[1])][id]
}
function clinicStatus(m){
 const i=m.clinic.id
 if(i===3)return L('مهرجان الحارة • فُز بالمباراة','Block Festival • Win the game')
 const label=i===2?(m.participants().some(p=>p.completed)?L('سجّل سلة','Score'):m.score[0]?L('أكمل تمريرة','Complete a pass'):T(trainees[i][4])):T(trainees[i][4])
 return label+'　<bdi dir="ltr">'+Math.min(clinicGoal(m),clinicCount(m))+' / '+clinicGoal(m)+'</bdi>'
}
function endClinic(m){
 if(m.clinic.finished)return
 m.clinic.finished=true;mode='result'
 const a=game.academy,i=m.clinic.id,ok=clinicCount(m)>=clinicGoal(m),before=academyLevel(a),win=i===3
 let text=L('حمد • خذ وقتك. خلّ عينك على زميلك قبل التمريرة.','Hamad • Take your time. Look up before passing.'),reward=''
 if(ok){
  if(win){a.cup=true;text=L('أبو سالم • كنت أوصلك الملعب وأقعد أنتظرك وحدي. اليوم ما حصلت كرسي فاضي!','Dad • I used to wait for you here alone. Today every seat was taken!')}
  else{a.levels[i]=Math.min(3,a.levels[i]+1);text=T(trainees[i][0])+' • '+T(trainees[i][6]);reward=L('المستوى ','Level ')+a.levels[i]}
  if(academyLevel(a)>before){
   game.culture=Math.min(100,game.culture+(win?5:2));game.xp+=win?3:1
   reward+='　◆ '+T(facilities[academyLevel(a)]);log(facilities[academyLevel(a)])
  }
  if(m.clinic.key&&pendingClinic()?.key===m.clinic.key){
   game.clinicJobs.shift();a.kept++;game.xp++
   reward+=L('　✓ وفيت بالوعد +1 XP','　✓ Promise kept +1 XP')
   log('مريم • وفيت بوعدك قدّام الحارة!|Maryam • You kept your word to the neighbourhood!')
  }
  save()
 }
 function panel(){show(ok?L('تمّ التحدي','Challenge complete'):L('جرّب مرة ثانية','Try again'),()=>academyHero()+'<b>'+(win?'<bdi dir="ltr">'+m.score.join(' – ')+'</bdi>':clinicStatus(m))+'</b><p>'+text+'</p><b>'+reward+'</b>'+menu(B(L('الأكاديمية','Academy'),()=>{explore();academy()},'primary'),B(L('إعادة التدريب','Retry'),()=>startClinic(i)),m.clip?B(L('لقطة المباراة','Top play'),()=>cinemaStart(m,panel)):'',B(L('الحارة','Town'),explore)),null);paintAcademy(i)}
 panel()
}
function academyCourt(c,a){
 const n=academyLevel(a)
 c.save();c.translate(...project(4,-9.65))
 c.fillStyle='#11294044';c.beginPath();c.ellipse(0,4,80,10,.31,0,7);c.fill()
 c.transform(1,.325,0,1,0,0)
 c.fillStyle='#153548';c.fillRect(-50,-44,100,33);c.fillStyle='#ffb469';c.fillRect(-50,-45,100,3)
 c.fillStyle='#fff3d1';c.font='bold 12px sans-serif';c.textAlign='center';c.fillText(academyTitle(),0,-23,96)
 for(const x of [-46,44])c.fillRect(x,-12,3,14)
 if(n>=1){
 c.fillStyle='#263848';c.fillRect(60,-11,62,5);for(let i=0;i<4;i++)drawBall(c,68+i*15,-18,7,i)
 for(let x of [63,115])c.fillRect(x,-8,4,11)
 }
 if(n>=2)for(let x=-150;x<-60;x+=24){
 c.fillStyle='#f27839';c.beginPath();c.moveTo(x-7,1);c.lineTo(x,-17);c.lineTo(x+7,1);c.fill();c.fillStyle='#fff5dd';c.fillRect(x-3,-8,6,3)
 }
 if(n>=3){
 c.fillStyle='#173243';for(let x of [-61,57])c.fillRect(x,-77,4,80)
 for(let j=0;j<8;j++){c.fillStyle=j%2?'#fcdb96':'#258985';c.fillRect(j*18-72,-85,18,22)}
 }
 if(n>=4){
 c.fillStyle='#173243';c.fillRect(-2,-136,4,51);c.fillStyle='#fda646'
 c.beginPath();c.moveTo(2,-135);c.lineTo(46,-122);c.lineTo(2,-107);c.fill()
 drawBall(c,13,-122,6)
 }
 c.restore()
}
