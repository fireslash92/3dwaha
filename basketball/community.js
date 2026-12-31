// Event cards unlock as conditions change. Accepted invitations are remembered each season.
const invitations=[
 [g=>g.step>1,3,'ساحة التدريب|Open practice','حمد • قبل ما ندخل الدوري، خلنا نجرّب عشر رميات. تسجّل ثلاث؟|Hamad • How about three baskets in ten attempts?',0,4],
 [g=>g.culture>=16,1,'درس للصغار|Kids clinic','مازن • اثنين من الصغار ينتظرونا عند السور. عندك وقت؟|Mazen • Two kids by the fence. Got a minute?',-1,5],
 [g=>g.area===1,6,'محل الرياضة|Sports shop','مريم • صاحب المحل عطانا طابة للتمرين، نكتب اسمه على الإعلان؟|Maryam • Credit the shop for a donated ball?',-1,4],
 [g=>g.weather===3,3,'بعد المطر|After the rain','حمد • الماي متجمّع تحت السلة. نشيله قبل ما نوصل الصغار؟|Hamad • Help clear those puddles before the kids arrive?',-1,3],
 [g=>g.lastWin===false,2,'عقب الخسارة|After a loss','راشد • شفت وين صار عندك فراغ في الدفاع. نجرّبها وحدنا؟|Rashid • I spotted a gap. Want a private rematch?',1,6],
 [g=>g.culture>=36,4,'ضيوف صعراء|Sa’ara visitors','ناصر • اثنين من صعراء يقولوا ما نعرف نمرّر. نراويهم؟|Nasser • They say we can’t pass. Prove them wrong?',2,5],
 [g=>g.hour>=19&&g.bond[5],5,'تحت الكشافات|After dark','يوسف • الحارة هادية الحين. تعال نلعب وحدنا.|Yusuf • It’s quiet out. Let’s play.',1,4],
 [g=>g.area===2&&g.culture>=36,7,'عصر في المزرعة|At the farm','أبو سالم • تعال خذ التمر ووزّعه على الفرق.|Dad • Come by for dates for the teams.',-1,4],
 [g=>g.culture>=56,6,'عرض رعاية|Sponsor offer','مريم • المقهى يعرض قمصان للصغار لو لعبنا مباراة خيرية الليلة.|Maryam • Play a fundraiser for youth kits?',3,8],
 [g=>g.culture>=76,2,'مهرجان البريمي|City festival','راشد • هالمرة كل الفرق حضرت. نلعب خمسة ضد خمسة؟|Rashid • Every team turned up. Five on five?',5,9],
 [g=>g.culture>=91,5,'مدرسة السلة|Junior academy','يوسف • هالمرّة أنا بدرّبهم. تساعدني في التسجيل؟|Yusuf • I’ll coach. Can you do sign-ups?',-1,4]]
let activeEvent=-1
function offers(){return invitations.map((a,i)=>i).filter(i=>game.events['offer'+i]!==game.season&&invitations[i][0](game))}
function payEvent(i,ok){
 let [,id,title,,,reward]=invitations[i],g=game
 g.events['offer'+i]=g.season;g.bond[id]++;g.culture=Math.min(100,g.culture+(ok?reward:1));g.xp+=ok?2:1
 log(title);advance();save();activeEvent=-1
}
function inbox(){
 let a=offers()
 show(L('دعوات الحارة','Invitations'),()=>a.length?menu(...a.map(i=>B(T(invitations[i][2]),()=>{
 let [,id,,line,n,c]=invitations[i]
 talk(id,line,[L('أوافق','Accept')+'  +'+c+'%',()=>{if(n<0){payEvent(i,true);explore()}else{activeEvent=i;play(n)}}],['بعد شوي|Later',inbox])
 }))):L('زر حيًا آخر أو ارجع في وقت مختلف.','Try a different district or time.'),phone)
}
