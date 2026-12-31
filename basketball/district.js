// Optional rematches, separate from the league schedule.
const districtTales=[null,
 ['الصفارة الأولى|First whistle','خالد|Khalid','أخوي الصغير كل ما ضغط عليه حد رمى الطابة وطلع. تبون نراويه كيف نفك الضغط؟|My little brother walks away whenever someone presses him. Can we show him how to break the press?','أكمل ٣ تمريرات|Complete 3 passes','أخوي شارك في التدريب اليوم. وأول تمريرة عطاني إياها كانت من بين اثنين!|He came to practice today. His first pass split two defenders!'],
 ['مكان في الصورة|In the picture','سعود|Saud','كل صورنا فيها اللي يسجّل. واللي يتحرّك من غير طابة؟ خلّنا نصوّر هجمة يسجّل فيها زميل سالم.|Our photos always show the scorer. What about the runner? Let’s film a teammate finishing a play.','سجّل بأحد زملاء سالم|Score with a teammate','أرسلنا المقطع للقروب. هالمرّة الكل يسأل من اللي فتح له الطريق.|We sent it to the group. Everyone wants to know who cleared the lane.'],
 ['علامة بالطبشور|The chalk mark','راشد|Rashid','كنت أرسم خط الثلاثيات بالطبشور قبل ما يصبغون الملعب. تعال نشوف إذا يدك توصل من وراه.|I used to draw the arc in chalk before they painted the court. Can you still hit one from behind it?','سجّل ثلاثية|Hit a three','خلّيت قطعة طبشور عند السور. باكر نرسم ملعب ثاني للصغار.|I left chalk by the fence. Tomorrow we mark out another court for the kids.'],
 ['قبل إغلاق السوق|Before closing','وليد|Waleed','أبوي يسكّر الدكان بعد شوي ويبي يشوفني ألعب. جرّب تقطع تمريراتنا قبل ما يوصل.|Dad’s closing the shop to come watch me. Try picking off a pass before he gets here.','اقطع الكرة مرة|Make one steal','أبوي سألني ليش ما شفتك تقطع الطابة. طلع يتابعنا من واجهة الدكان!|Dad asked how I missed that steal. He was watching through the shop window!'],
 ['آخر كرة|One more board','هيثم|Haitham','المراسل يبي يعرف ليش نوقف تحت السلة حتى لو الرمية حلوة. تعال نراويه وين تروح الكرات الضايعة.|The reporter wonders why we stay under the rim on a good shot. Show him where the misses go.','اجمع متابعتين|Grab two rebounds','عنوان التقرير اليوم «الهجمة ما تخلص عند التسديدة». صورتنا على الغلاف يا سالم!|The headline says “A shot doesn’t end the play.” We made the cover, Salem!']]
function taleCount(m){
 switch(m.tale){
 case 1:return m.participants().reduce((n,p)=>n+p.completed,0)
 case 2:return +m.participants().some(p=>p.id&&p.points)
 case 3:return +(m.scoring||[]).some(e=>!e.team&&e.value===3)
 case 4:return m.stats[0].steals
 case 5:return m.stats[0].rebounds
 case 6:return m.stats[0].assists
 }
}
function taleTarget(id){return [0,3,1,1,1,2,1][id]}
function taleStatus(m){return T(districtTales[m.tale][3])+'　<bdi dir=ltr>'+Math.min(taleTarget(m.tale),taleCount(m))+' / '+taleTarget(m.tale)+'</bdi>'}
function tales(){
 const done=game.tales||{}
 show(L('حكايات الحواير','District stories')+'　<bdi dir=ltr>'+Object.keys(done).length+' / 6</bdi>',()=>'<small>'+L('واجه الفريق في الدوري أو الكأس لفتح حكايته. مباريات الحكايات لا تغيّر جدول الدوري.','Meet a club in the league or cup to unlock its story. Rematches do not affect standings.')+'</small>'+menu(...districtTales.slice(1).map((v,k)=>{
 if(k===5)return B(T(v[0])+(done[6]?' ✓':' ›'),()=>relayInvite(tales),'wide relayBtn')
 const id=k+1,open=done[id]||meetings(0,id).length
 const title='<b>'+clubName(id)+'</b>　'+T(v[0])
 return open?B(title+(done[id]?'　✓':'　›'),()=>talePage(id),'wide'):'<div class="wide sealed">'+title+'<small>'+L('بعد أول لقاء','After first meeting')+'</small></div>'
 }))+menu(B(L('العودة للهاتف','Back to phone'),phone)),phone)
}
function talePage(id){
 const [title,name,request,goal,end]=districtTales[id],clear=game.tales?.[id]
 show(T(title),()=>'<canvas id="rivalCard" width="840" height="280"></canvas><b>'+T(name)+'　·　'+clubName(id)+'</b><p>'+T(clear?end:request)+'</p>'+
 (clear?'<small>✓ '+T(goal)+'</small>':'<b>'+T(goal)+'</b><small>'+L('ثلاثي • ٧٥ ثانية أو ٩ نقاط. أكمل المباراة ولو خسرت.','3v3 • 75 seconds or 9 points. Finish the game, win or lose.')+'</small>')+
 menu(clear?'':B(L('نلعب','Play'),()=>{play(3,false,false,0,id);match.tale=id;match.time=75;match.o.target=9;if(!opt.still){match.entry=.001;cam.ready=false;fx('cheer')}},'primary'),B(L('رجوع','Back'),tales)),tales)
 const c=el('rivalCard').getContext('2d'),color=clubColors[id]
 const g=c.createLinearGradient(0,0,840,170);g.addColorStop(0,'#102239');g.addColorStop(.6,color);g.addColorStop(1,'#ffbd76');c.fillStyle=g;c.fillRect(0,0,840,280)
 c.fillStyle='#fff7cd';c.beginPath();c.arc(695,96,58,0,7);c.fill()
 for(let j=0;j<3;j++){c.fillStyle=['#633e5770','#32294299','#172538'][j];c.beginPath();c.moveTo(0,280);for(let i=0;i<=35;i++)c.lineTo(i*24,155+j*37+Math.sin(i*.52+id+j)*24+Math.sin(i*2.7)*11);c.lineTo(840,280);c.fill()}
 c.fillStyle='#ffffff15';for(let i=0;i<4;i++)c.fillRect(34+i*24,20,11,240)
 c.translate(380,477);c.scale(6,6);drawPerson(c,{id:[0,12,13,2,14,15][id],color,number:7,face:1.25,speed:0,z:0,action:clear?'happy':'idle',phase:0},1.2)
}
function finishTale(m){
 const id=m.tale
 if(id===6&&quickOnly)return m.stats[0].assists?'نجحت التجربة! العبها من هاتف سالم لرفع الراية.|Exhibition complete! Earn the pennant from Salem’s phone.':'جرّب تمريرة ثم تسديدة سريعة من المستلم.|Try a quick catch and shoot.'
 if(id===6&&game.tales?.[6]&&m.stats[0].assists)return relayStory[4]
 if(taleCount(m)<taleTarget(id))return 'التحدي باقي مفتوح. جرّب مرة ثانية من حكايات الحواير.|The challenge stays open. Retry it in District stories.'
 game.tales??={}
 if(!game.tales[id]){
 game.tales[id]=game.season;game.xp+=2;game.culture=Math.min(100,game.culture+3)
 log(districtTales[id][4])
 }
 return districtTales[id][4].split('|').map(s=>s+'  •  +2 XP').join('|')
}
