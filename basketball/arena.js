let hallPlate=null,venue=false,ribbon=[],feedbackTimer=0,lastRelease=null,bestRun=0,runMade=0,prevShots=0
function prepareHall(enabled){
 venue=!!enabled;ribbon=[];lastRelease=null;feedbackTimer=bestRun=runMade=prevShots=0
 if(venue&&!hallPlate&&!stage3D()){
 try{hallPlate=Hall.plate()}catch(e){venue=false;notice('تعذّر العرض ثلاثي الأبعاد، نلعب في الحارة','3D unavailable, playing outdoors')}
 }
}
function gameCourt(c,t,g,playing){
 if(!venue||!playing||!hallPlate)return scenery(c,t,g.hour,g.weather,g.culture,g.area,g.step>0||playing)
 c.save();c.fillStyle='#10233c';c.fillRect(-2400,-1500,4800,3000);c.drawImage(hallPlate,-1152,-780)
 for(let i=-1;i<=1;i++){let [x,y]=project(i*10+Math.sin(t*.46+i)*4,-9.83,1.05)
 let v=c.createRadialGradient(x,y,0,x,y,64);v.addColorStop(0,'#8fffff52');v.addColorStop(1,'#54faff00');c.fillStyle=v;c.fillRect(x-65,y-65,130,130)}
 c.restore()
}
function sportStep(m,dt){
 if(m.shotFeedback&&lastRelease!==m.shotFeedback){lastRelease=m.shotFeedback;feedbackTimer=lastRelease.team?0:2.25}
 feedbackTimer-=dt
 if(m.stats[0].made>prevShots){runMade++;bestRun=Math.max(bestRun,runMade);prevShots=m.stats[0].made}
 if(m.owner&&m.stats[0].shots>0&&m.stats[0].shots!==m.checked){if(m.stats[0].made===m.checkedMade)runMade=0;m.checkedMade=m.stats[0].made;m.checked=m.stats[0].shots}
 if(m.ball.mode==='shot'&&!opt.still){let b=m.ball;ribbon.push([b.x,b.y,b.z]);if(ribbon.length>24)ribbon.shift()}else ribbon.length=0
}
function paintFX(c,m){
 if(!m||replay)return
 c.save()
 for(let i=1;i<ribbon.length;i++){
 c.globalAlpha=.45*i/ribbon.length;c.strokeStyle=m.ball.heat>=3?'#ff7a2c':m.perfect>0?'#67ffdc':'#fff3c3';c.lineWidth=7*i/ribbon.length;c.beginPath();c.moveTo(...project(...ribbon[i-1]));c.lineTo(...project(...ribbon[i]));c.stroke()
 }
 if(m.perfect>0&&!opt.still){
 let u=1-m.perfect/1.25,[x,y]=project(m.user.x,m.user.y)
 c.globalAlpha=1-u;c.strokeStyle='#5affcf';c.lineWidth=2.5;c.beginPath();c.ellipse(x,y,21+u*50,11+u*24,0,0,7);c.stroke()
 for(let j=0;j<15;j++){let a=j*Math.PI*2/15;c.fillStyle=j%2?'#60ffcc':'#fff3b8';c.fillRect(x+Math.cos(a)*(24+u*32),y-25+Math.sin(a)*16-u*73,3,6)}
 }
 c.restore()
}
function sportBoard(m){
 let team=m.youth?L('الناشئون','Juniors'):game.name&&!quickOnly?esc(game.name).slice(0,14):L('فريقنا','HOME')
 let score=m.n?Math.floor(Math.ceil(m.time)/60)+':'+String(Math.ceil(m.time)%60).padStart(2,'0'):L('تدريب','DRILL')
 let feedback=lastRelease,info=''
 if(m.freeThrow)info=L('رمية حرة • نقطة واحدة','FREE THROW • 1 PT')
 else if(feedbackTimer>0&&feedback){
 let delta=feedback.timing-.72
 info=(feedback.perfect?L('توقيت مثالي','PERFECT'):Math.abs(delta)<.09?L('جيد','GOOD'):delta<0?L('مبكر','EARLY'):L('متأخر','LATE'))+'　'+feedback.d.toFixed(1)+L(' م',' m')+'　'+L('ضغط ','Pressure ')+Math.round(feedback.pressure*100)+'%'
 }
 if(m.lastMake&&m.t-m.lastMake.at<.82)info=m.lastMake.kind==='oop'?L('أليوب!','ALLEY-OOP'):m.lastMake.kind==='dunk'?L('دانك!','DUNK'):m.lastMake.kind==='rim'?L('ارتداد وسلّة','BOUNCE IN'):L('سلة نظيفة','SWISH')
 let atk=T(['توازن|Balance','انتشار|Space','اختراق|Cut','حاجز ودوران|Pick & roll'][m.tactic]||'')
 let def=m.zone?L('منطقة','Zone'):L('رجل لرجل','Man')
 return '<div class="broadcast"><div class="strip" dir="ltr"><span class="squad">'+(m.n?team:L('ناجحة','Made'))+'</span><strong>'+(m.n?m.score[0]:m.stats[0].made)+'</strong><div class="timer">'+score+'</div><strong>'+(m.n?m.score[1]:m.stats[0].shots)+'</strong><span class="away">'+(m.n?(m.club?clubName(m.club):m.tryout?athleteName(m.tryout):L('المنافس','AWAY')):L('محاولات','Attempts'))+'</span>'+(m.n?'<em>'+Math.ceil(m.clock)+'</em>':'')+'</div><div class="ticker">'+(m.nightRun?nightStatus(m):m.youth?youthTicker(m):m.clinic?clinicStatus(m):m.tale?taleStatus(m):m.n?(m.team?'◀ ':'')+def+'　/　'+atk+(m.team?'':' ▶'):L('أفضل سلسلة ','Best streak ')+bestRun)+'</div></div>'+(info?'<div class="feedback">'+info+'</div>':'')
}
const skillNames=['عين الصقر|Hawk eye','البرق|Lightning','القناص|Sharpshooter','ثبات|Balance','المراوغ|Handles','الجدار|Wall']
function skillTag(m){
 let p=m.user
 return '<button class="ace" onclick="keys.KeyG=true;commandPulse=true">'+T(skillNames[p.id]||skillNames[3])+'　'+(p.power>0?'◆':p.rest>0?Math.ceil(p.rest):'G')+'</button>'
}
let commandPulse=false
function boxScore(m,back){
 show(L('تحليل المباراة','Box score'),()=>'<h2 dir=ltr>'+m.score.join(' — ')+'</h2>'+['shots','made','passes','assists','rebounds','blocks','steals','fouls'].map((key,i)=>'<div class="row" dir=ltr><b>'+m.stats[0][key]+'</b>'+T(['المحاولات|Attempts','الإصابات الناجحة|Makes','التمريرات|Passes','الحاسمة|Assists','المتابعات|Rebounds','الصد|Blocks','قطع الكرة|Steals','الأخطاء|Fouls'][i])+'<b>'+m.stats[1][key]+'</b></div>').join('')+'<hr><small>'+L('نقاط فريقك','Your scorers')+'</small>'+m.participants().filter(p=>p.seconds||p.slot>=0).map(p=>'<div class=row>'+((names[p.id]||recruits[p.id])?athleteName(p.id):'#'+p.number)+' '+playTime(p.seconds)+' · '+p.completed+L(' تمرير',' passes')+' · '+p.assists+L(' حاسمة',' AST')+' · '+p.boards+L(' متابعة',' REB')+'<b>'+p.points+'</b></div>').join(''),back)
}
function customMatch(){
 let n=3,indoor=true,seconds=180,limit=0
 function panel(){
 let options=(xs,v,f)=>menu(...xs.map(([x,l])=>B(l,()=>{f(x);panel()},x===v?'primary':'')))
 show(L('مباراة مخصصة','Custom match'),()=>options([[false,L('الحارة','Street')],[true,L('الصالة','Indoor')]],indoor,x=>indoor=x)
 +options([1,2,3,5].map(v=>[v,v+' × '+v]),n,x=>n=x)
 +options([90,180,300,600].map(v=>[v,Math.floor(v/60)+':'+(v%60?'30':'00')]),seconds,x=>seconds=x)
 +options([0,7,11,21].map(v=>[v,v?L('حتى ','First to ')+v:L('بالوقت','Timed')]),limit,x=>limit=x)
 +menu(B(L('العب','Play'),()=>{quickOnly=mode==='home';play(n,false,indoor);match.time=seconds;match.o.target=limit||Infinity},'primary')),quick)
 }
 panel()
}
