// Each street has a resident, a court objective, a visiting club and a graduate mentor.
const nightStops=[
 ['هلال|Hilal','أول تمريرة|First pass','كل ما طلبت الطابة قالوا لي تابع من برع. تمرّر لي أول هجمة؟|They always tell me to watch. Can I get the first pass?','أكمل تمريرة|Complete a pass','أول مرة ينادوني باسمي عشان أمرّر لهم.|For once they called my name asking for a pass.',1,0],
 ['منصور|Mansoor','بعد الإغلاق|After closing','أخلّص شغلي وآخر واحد يوصل الملعب أنا. نلحق نسجّل سلتين؟|I close the shop and arrive last. Time for two baskets?','سجّل سلتين|Make two baskets','باكر بسكّر بدري وبجيب ربعي من السوق.|Tomorrow I’ll close early and bring my friends.',4,1],
 ['خميس|Khamis','تحت النخيل|Under the palms','أبوي يقول الطابة اللي ترد من الحلقة فرصة ثانية. ورّني كيف.|Dad says a missed shot gives us a second chance. Show me.','التقط متابعة|Grab a rebound','الحين عرفت ليش أبوي ما يتحرك لين تلمس الطابة الحلقة.|Now I know why Dad waits until the ball hits the rim.',2,2],
 ['غالب|Ghalib','آخر ضوء|Last light','اليوم الكراسي كلها امتلت. نقدر نهديهم فوز؟|Every seat is taken. Can we give them a win?','افز بالمباراة|Win the match','شفت اللي صفّقوا؟ أول مرة يحضرون مباراة سلة.|The people clapping just watched their first game.',5,2],
 ['ذياب|Dhiab','من بعيد|From deep','حطّيت علامة عند القوس. جرّب تسدّد من وراها.|I marked the arc. Try shooting from behind it.','سجّل ثلاثية|Make a three','بخلي العلامة هني عشان أتدرّب عليها كل ليلة.|I’ll keep the mark here for practice every night.',3,1],
 ['مهند|Muhannad','دورنا|Our turn','أبغي أسجّل قدّام أهلي. لو فضيت، مرّر لي.|I want to score in front of my family. Find me when I’m open.','سجّل بمهند|Score with Muhannad','أمي صوّرت السلة من أول التمريرة. بتشوفها الحارة كلها!|Mum filmed it from the pass. The whole block will see it!',2,0]
]
const nightTitle=()=>L('ليالي البريمي','Buraimi Nights')
const nightSpot=i=>point(-2.1,-1.8,nightStops[i][0],'lantern',i)
const nightGuest=i=>({id:32+i,x:-1,y:-2.1,face:2.5,phase:.35,z:0,speed:0,action:'talk',number:41+i,color:['#148881','#9b473f','#2b5880','#673878','#af522a','#1a7472'][i]})
function nightBoard(){
 const done=game.nights||{}
 show(nightTitle()+'　'+Object.keys(done).length+' '+L('من','of')+' 6',()=>'<small>'+L('اختر حيًا ليمشي سالم إلى اللقاء. تبدأ المباريات بعد السابعة مساءً.','Pick a district to walk to a meetup. Games start at 7 PM.')+'</small>'+menu(...route.map(i=>game.culture>=gates[i]?B((done[i]?'✓ ':'')+T(areas[i])+'<small>'+T(nightStops[i][0])+' · '+T(nightStops[i][1])+'</small>',()=>nightRoute(i),'goNight'):'<small>'+T(areas[i])+'　◆ '+gates[i]+'%</small>'),B(L('رجوع','Back'),phone,'wide')),phone)
}
function nightRoute(i){
 if(game.culture<gates[i])return
 if(game.area!==i)advance()
 if(town().where!=='lane'||game.area!==i)transit('lane',i,0,-11,-1.8)
 guideTo(nightSpot(i))
}
function nightMeet(i){
 const r=nightStops[i],done=game.nights?.[i],coach=game.academy?.graduated?r[6]:-1
 const words=['خلّ الممرّ بينك وبين زميلك فاضي. اضغط E للتمرير.|Keep a clear lane. Press E to pass.','ثبّت رجلك وأفلت زر التسديد عند الأخضر.|Set your feet and release in the green.','قرّب من الحلقة واضغط المسافة لما ترتد الطابة.|Move under the rim and press Space on the rebound.']
 show(T(r[0])+'　·　'+T(areas[i]),()=>academyHero()+'<b>'+T(r[1])+'</b><p>'+T(r[done?4:2])+'</p><b>'+T(r[3])+'</b><small>'+L('٢ ضد ٢ • ٦٠ ثانية أو ٧ نقاط. أكمل المباراة ليُحتسب الهدف.','2v2 • 60 seconds or 7 points. Finish the match for credit.')+'</small>'+
 (coach<0?'':'<p style="color:#80ebcc">'+L('المدرب ','Coach ')+T(trainees[coach][0])+' • '+T(words[coach])+'</p>')+
 menu(B(game.hour<19?L('انتظر للساعة ٧ والعب','Wait until 7 PM and play'):L('نلعب','Play'),()=>nightPlay(i),'primary nightPlay'),B(L('دلّني على لقاء آخر','Another meetup'),nightBoard),B(L('أرجع بعدين','Later'),resume,'wide')),resume)
 const screen=el('rivalCard'),start=t
 screen.paintMeet=()=>{
 const c=screen.getContext('2d'),pan=opt.still?1:smooth((t-start)/1.2)
 c.save();c.translate(420,140);c.scale(.9+.1*pan,.9+.1*pan);c.translate(-420,-140)
 c.fillStyle='#0e2037';c.fillRect(-90,-60,1050,380)
 const sky=c.createLinearGradient(0,0,0,245);sky.addColorStop(0,'#101e40');sky.addColorStop(1,'#b35546');c.fillStyle=sky;c.fillRect(0,0,840,245)
 c.fillStyle='#ffe7ac';c.beginPath();c.arc(677,78,48,0,7);c.fill()
 for(let j=0;j<46;j++){c.fillStyle='#ffeeb8';c.fillRect((j*103+pan*14)%840,j*61%130,2,2)}
 for(let j=0;j<22;j++){let h=118+Math.sin(i+j*2.1)*31;c.fillStyle='#122a40';c.fillRect(j*41,h,42,210);c.fillStyle='#fdba61';c.fillRect(j*41+11,h+12,6,11)}
 for(let j=0;j<=+(coach>=0);j++){
 c.save();c.translate(coach>=0?295+250*j:420,375);c.scale(4.7,4.7)
 drawPerson(c,j?{id:trainees[coach][1],number:trainees[coach][2],face:1.9,speed:0,z:0,color:game.color,action:'talk',phase:.3}:{...nightGuest(i),face:1.28},opt.still?1:t);c.restore()
 }
 c.restore()
 }
 screen.paintMeet()
}
function nightPlay(i,bonus=false){
 if(game.hour<19){game.hour=19;town().minutes=0;save()}
 const r=nightStops[i],club=bonus?1+(r[5]+(i+game.day)%4)%5:r[5]
 play(2,false,false,0,club,true)
 const m=match,coach=game.academy?.graduated?r[6]:-1
 m.nightRun={i,bonus,coach};m.bench=[];m.time=bonus?35:60;m.o.target=bonus?5:7
 Object.assign(m.players[1],{id:32+i,number:41+i,junior:true,level:coach<0?0:game.academy.levels[coach]})
 if(coach>=0){m.o.skill+=2;notice('المدرب '+T(trainees[coach][0])+' • دقّة وتحمّل إضافيان','Coach '+T(trainees[coach][0])+' • Accuracy and stamina boost')}
 if(i===4){m.user.x=5.2;m.attach()}
 cam.ready=false
}
function nightProgress(m){
 const {i,bonus}=m.nightRun
 if(bonus)return +(m.score[0]>m.score[1])
 return [m.participants().reduce((n,p)=>n+p.completed,0),m.stats[0].made,m.stats[0].rebounds,+(m.score[0]>m.score[1]),+(m.scoring||[]).some(a=>!a.team&&a.value===3),+(m.players[1].points>0)][i]
}
function nightStatus(m){
 const {i,bonus}=m.nightRun,n=!bonus&&i===1?2:1
 return (bonus?L('تحدّي مفاجئ • فُز','Surprise • Win'):T(nightStops[i][3]))+'　<bdi dir="ltr">'+Math.min(n,nightProgress(m))+' / '+n+'</bdi>'
}
function finishNight(m){
 const run=m.nightRun
 if(run.ended)return
 run.ended=true;mode='result'
 const {i,bonus}=run,r=nightStops[i],ok=nightProgress(m)>=(!bonus&&i===1?2:1)
 const stamp=bonus?'nightBonus':'nights',done=game[stamp]??={},first=ok&&!done[i]
 if(first){
 done[i]={day:game.day,score:m.score.slice(),coach:run.coach}
 game.xp+=bonus?1:2;game.culture=Math.min(100,game.culture+(bonus?1:3))
 log(bonus?'فوز في تحدّي الليل|Night challenge won':r[4]);save()
 }
 const surprise=ok&&!bonus&&!game.nightBonus?.[i]&&(game.day+i)%2===1
 function panel(){show(ok?L('تمّ التحدي','Challenge complete'):L('محاولة أخرى','Try again'),()=>'<h2 dir="ltr">'+m.score.join(' – ')+'</h2>'+nightStatus(m)+'<p>'+T(r[0])+' • '+(ok?bonus?L('نرجع باكر؟','Same time tomorrow?'):T(r[4]):L('نعيدها؟ هالمرّة بنعرف خطتهم.','Again? Now we know their plan.'))+'</p>'+
 (first?'<bdi dir="ltr">'+(bonus?'+1 XP · +1%':'+2 XP · +3%')+'</bdi>':'')+
 (surprise?'<p>'+L('وصل فريق ثانٍ قبل ما نطفي الأنوار. مباراة سريعة؟ ٣٥ ثانية أو ٥ نقاط.','Another team just arrived. Quick game? 35 seconds or 5 points.')+'</p>':'')+
 menu(surprise?B(L('أقبل التحدي','Accept challenge'),()=>nightPlay(i,true),'primary extraNight'):'',B(L('الرجوع للحارة','Return to lane'),explore),ok?B(nightTitle(),()=>{explore();nightBoard()}):B(L('إعادة','Retry'),()=>nightPlay(i,bonus)),m.clip?B(L('لقطة المباراة','Top play'),()=>cinemaStart(m,panel)):''),null)}
 panel()
}
