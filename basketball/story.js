const names=['سالم|Salem','مازن|Mazen','راشد|Rashid','حمد|Hamad','ناصر|Nasser','يوسف|Yusuf','مريم|Maryam','أبو سالم|Dad']
const areas=['حماسة|Hamasa','سوق البريمي|Al Buraimi Souq','الخضراء|Al Khadra','ساحة الخندق|Khandaq Square','صعراء|Sa’ara','حارة القاضي|Al Qadi']
const chapters=['الملعب المنسي|Forgotten court','محد يلعب سلة|Who plays hoops?','أول فريق|Our first team','تحدي الحارة|Block party','الحلم يتعثر|A setback','صوت البريمي|Voice of Buraimi','دوري الحواير|Local league','فوق السلة|Above the rim']
const quests=[
 [0,3,'رمّم السلة مع حمد|Repair the hoop with Hamad','من زمان ما سمعت طابة تضرب هالحديد. شوف، حتى الشبكة ما بقى منها إلا خيطين.|I miss that sound. Look, two threads left on that net.'],
 [0,3,'سجّل أول سلة|Make your first basket','قرّب من الحلقة. اضغط مطوّل على زر التسديد وفلته يوم يوصل للأخضر. لا تستعجل.|Hold shoot and release in the green. Take your time.'],
 [1,1,'تحدَّ مازن • ١ ضد ١|Challenge Mazen • 1v1','تو من صدقك؟ تريد تجمع شباب الحارة عشان نلعب سلة؟ زين، بس إذا فزت عليك لا تجلس تتحجج.|You want the whole block playing this? Fine. No excuses if I beat you.'],
 [2,5,'كوّن فريقك مع يوسف|Form a team with Yusuf','كل ما طاحت من يدي ضحكوا. إذا بتصورون المباراة، أنا بطلع.|They laugh when I drop it. If anyone films, I’m out.'],
 [2,4,'جرّب التمرير • ٢ ضد ٢|Test your passing • 2v2','قالوا لي ما أمرّر. زين خلّني أشوف حد يتحرّك عشان أمرّر له!|They say I never pass. Give me someone who moves!'],
 [3,2,'واجه راشد • ٣ ضد ٣|Face Rashid • 3v3','قبل سنتين طبعت جدول دوري من جيبي. تعرف كم فريق حضر؟ واحد. فريقي.|Two years ago I paid to print a fixture list. One team showed up. Mine.'],
 [4,7,'ارجع للبيت قبل العشاء|Talk to Dad before dinner','سالم، أمّك تسأل عنك. ودفتر الكلية من الخميس مكانه. من بيوقف مع ربعك إذا تعثّرت في دراستك؟|Your notebook hasn’t moved since Thursday. Who looks after your team if you fall behind?'],
 [5,6,'نظّم فعالية مع مريم|Organise an event with Maryam','صاحب المقهى يبا اسمه على الفنايل. والصغار يسألون إذا بنعلّمهم عقب المدرسة. معنا عصر واحد.|The café wants a shirt deal. The kids want lessons. We only have one afternoon.'],
 [6,1,'الدوري • أمام صعراء|League • Sa’ara','تذكر أول يوم؟ قلت لك بلعب عشر دقايق. الحين أمي تسألني وين تشتري فنيلة الفريق.|Remember when I said ten minutes? Now Mum wants a jersey.'],
 [6,5,'الدوري • أمام حارة القاضي|League • Al Qadi','اليوم أنا بطلب الطابة. حتى لو طاحت. خلّهم يضحكوا.|Today I’m calling for the ball. Let them laugh.'],
 [7,2,'نهائي الحواير • أمام الخضراء|Final • Al Khadra','شفت هالمدرّج؟ اللي حضروا اليوم أكثر من عدد الأوراق اللي طبعتها ذاك اليوم. جاهز؟|There are more people here than flyers I printed back then. Ready?'],
 [7,6,'ابدأ موسمًا جديدًا|Start another season','عندي طلبات من فرق يديدة. نفتح التسجيل؟|New teams are asking. Open registration?']]
const coords=[[0,0],[-4,5],[12,-5],[8,4],[-10,-4],[1,8],[3,-9],[-16,0]]
function courtResident(i){let [x,y]=coords[i],g=game;return {id:i,x:bound(x+Math.sin(g.hour*.36+i)*(i==7?1:2.7),-17,17),y:bound(y+Math.cos(g.hour*.38+i)*1.6,-9.5,9.5),z:0,face:i%2?.5:2.5,speed:0,action:near?.id===i?'talk':'idle',phase:t%1,color:[1,2,4,5].includes(i)?(g.team.includes(i)?g.color:['','#d49029','#bd4135','','#663563','#34639b'][i]):null,number:i+2}}
function npc(i){
 let p=courtResident(i),a=town()
 if(a.where==='room'){
 let k=[1,2,3,4,5,6,7].filter(j=>here(schedule(j))).indexOf(i)
 p.x=[-2.7,2.65,-3.3,3.4,1.45,-1.4,0][k]??-2.7;p.y=[-.8,.1,1.6,2,-2.4,-2.45,.3][k]??0
 }else if(a.where==='lane'){
 p.x=-12+i*3.1+Math.sin(t*.5+i)*.6;p.y=-1.9+Math.sin(i)*.8
 }
 return p
}
function quest(){return game.step>=8&&game.step<=10?seasonQuest():quests[game.step]}
function gain(id,c,xp=1,next=game.step+1){let g=game;g.bond[id]++;g.culture=Math.min(100,g.culture+c+g.skills[2]);g.xp+=xp;log(names[id].split('|')[0]+' • '+quest()[2].replace('|','|'+Tenglish(names[id])+' • '));g.step=next;advance();save()}
function Tenglish(s){return s.split('|')[1]}
function advance(){let g=game;g.hour+=2;if(g.hour>=22){g.hour=7;g.day++}g.weather=[0,1,0,2,0,3,1][(g.step+g.day)%7]}
function talk(i,line,...choices){show(T(names[i]),()=>streetQuote(i)+T(line)+menu(...choices.map(([s,f],n)=>B(T(s),f,n?'':'primary'))),resume,'talk');veil.className='dialog';page='talk'+i}
function interact(i=near?.id){
 let g=game,[ch,id,goal,line]=quest()
 if(!i){track();return}
 if(i!==id)return side(i)
 const finish=(n)=>{gain(i,n);explore();notice('المهمة التالية • '+T(quest()[2]),'Next • '+T(quest()[2]))}
 const act=(a,b)=>talk(i,line,a,b||['بعد شوي|Later',resume])
 switch(g.step){
 case 0:return act(['أنت ثبّت السلّم وأنا بربط الشبكة|Hold the ladder. I’ll tie it.',()=>{fx('rim');finish(6)}],['نادي مازن يساعدنا|Ask Mazen for help',()=>{g.bond[1]++;finish(5)}])
 case 1:case 2:case 4:case 5:case 8:case 9:case 10:
 if(g.step===9&&g.league.length===1&&g.flags.cameraOff)line='شكراً إنك ما صوّرت يومها. اليوم أنا بطلب الطابة.|Thanks for keeping that camera off. Today I’ll call for the ball.'
 if(g.step===8&&g.flags.cancelled&&g.deal&&!g.team.includes(4))line='المقهى وفّر لنا ماي. وناصر؟ للحين ينتظر اعتذارك.|The café brought water. Nasser? Still waiting for an apology.'
 return act([g.step===2?'أول شي تعلّم تمسك الطابة!|First learn to hold it!':goal,()=>openFixture(({1:0,2:1,4:2})[g.step]??3)])
 case 3:return act(['التلفون في الشنطة. وعد.|Phone’s in the bag. Promise.',()=>{g.flags.cameraOff=true;g.bond[5]++;teamForm()}],['بنصوّر السلة بس، إذا توافق|Just the hoop, if that’s okay',teamForm])
 case 6:return act(['بخلّي ناصر يدير التدريب|Let Nasser lead training',()=>{g.bond[4]+=2;finish(9)}],['بلغي التدريب اليوم|Cancel tonight’s practice',()=>{g.team=g.team.filter(x=>x!==4);g.flags.cancelled=true;log('ناصر غادر المجموعة|Nasser left the chat');finish(2)}])
 case 7:return act(['نفتح الملعب للصغار|Run the youth clinic',()=>{g.clinic=true;finish(16)}],['نتفق مع المقهى ونجهز الإضاءة|Take the deal and fund lights',()=>{g.deal=true;g.xp+=3;finish(9)}])
 case 11:return act(['افتح التسجيل|Open registration',()=>{archiveSeason(g);g.season++;g.boxes=[];g.league=[];g.ending=null;g.step=8;advance();explore()}])
 }}
function teamForm(){show(T(chapters[2]),()=>'<label>'+L('اسم الفريق ','Team name ')+'<input id="club" maxlength="18" value="'+esc(game.name||L('صقور حماسة','Hamasa Hawks'))+'"></label><p>'+L('اختر القميص','Pick your kit')+'</p>'+menu(...['#13878a','#673f92','#284f90','#b15820'].map((c,i)=>B('<span style="color:'+c+';background:ivory;border-radius:50%"> ● </span> '+T(['فيروزي|Teal','بنفسجي|Violet','أزرق|Blue','نحاسي|Copper'][i]),()=>{game.color=c;game.name=el('club').value.trim().replace(/[<>|]/g,'')||'Buraimi';game.team=[1,5];gain(5,8);explore()}))))}
const sideLines=['','خمس لفات حول الملعب؟ آخر واحد يجيب الكرك.|Five laps? Last one buys tea.','لقيت أوراق الدوري القديم. نوزّعها من جديد؟|Found those old flyers. Hand them out?','تعال نصلّح اللوح الثاني. هالمرّة أنا بطلع السلّم.|Let’s fix that backboard. My turn on the ladder.','إذا بتسمعني، برجع أتمرّن وياكم.|Hear me out and I’ll train with you.','نقدر نتدرّب قبل لا يوصلوا؟|Can we practise before they arrive?','تساعدني أعلّق إعلان عند الدكان؟|Help put up a poster?','مرّ على أمك وخذ التمر للفريق.|Take your mum’s dates to the team.']
function side(i){
 let g=game,done=g.events[i]===g.season
 if(done)return talk(i,g.culture>55?'اليوم حتى الدكّان يبيع طابات!|Even the grocer stocks basketballs now!':'بنشوف كم واحد بيجي باكر.|Let’s see who turns up tomorrow.',['نشوفك|See you',resume])
 talk(i,sideLines[i],['تم، معك|Count me in',()=>{g.bond[i]++;g.events[i]=g.season;g.xp++;g.culture=Math.min(100,g.culture+3);if(i===4&&g.step>6&&!g.team.includes(i))g.team.push(i);log(sideLines[i]);advance();explore();notice('صداقة +١  •  انتشار +٣','Bond +1 • Culture +3')}],['مرة ثانية|Another time',resume])
}
function result(){
 if(match?.nightRun)return finishNight(match)
 if(match?.duo)return endDuo(match)
 if(match?.youth)return endYouth(match)
 if(match?.clinic)return endClinic(match)
 let event=activeEvent,m=match,g=game,w=m.score[0]>m.score[1],s=g.step,train=!m.n,stats=m.stats[0]
 const growth=awardSquad(m);if(event>=0)payEvent(event,train?stats.made>=3:w);if(!train){g[w?'wins':'loss']++;log((w?'فوز|Win':'خسارة|Loss').split('|').map(a=>a+' • '+m.score.join(' – ')).join('|'))}
 if(storyGame){
 g.tired=false;g.lastWin=w;g.best=Math.max(g.best||0,...m.participants().map(p=>p.points));
 if(s===2)g.team=[1]
 if(s===4&&!g.team.includes(4))g.team.push(4)
 if(s>=8){
  delete g.nextPlan;const id=quest()[1],before=seasonTable(g)
  recordGame(m,g);g.league.push([...m.score])
  const after=seasonTable(g)
  g.bond[id]++;g.culture=Math.min(100,g.culture+(w?5:2)+g.skills[2]);g.xp+=w?3:2
  log(clubs[before.opponent].split('|').map(v=>v+' • '+m.score.join(' – ')).join('|'))
  g.step=before.legacy||after.stage==='done'?11:after.stage==='final'?10:9
  advance()
 }else gain(quest()[1],train?7:w?10:6,w?3:2)
 }else{g.xp+=train?+(stats.made>0):2;g.culture=Math.min(100,g.culture+(train?0:w?4:2))}
 const trial=m.tale?finishTale(m):m.tryout?trialResult(m):null
 const cup=storyGame&&s>=8?seasonTable(g):null
 let end=cup&&g.step===11
 if(end){g.ending=s!==10?(cup.place>4?'انتهى المشوار في المجموعات|Out in the group stage':'ودّعنا الكأس في نصف النهائي|Semifinal exit'):g.culture>=85&&g.team.length>=3?(w?'الكأس ومدرسة الحارة|Champions and a new academy':'خسرنا الكأس وكسبنا جيلًا|A lost cup, a new generation'):w?'كأس ينتظر فريقًا|A cup waiting for a team':'موعدنا الموسم الجاي|See you next season';log(g.ending);archiveSeason(g)}
 const opened=cup&&meetings(0,m.club).length===1&&!g.tales?.[m.club]
 if(opened)log(districtTales[m.club][0].split('|').map((v,i)=>(i?'New story • ':'حكاية جديدة • ')+v).join('|'))
 if(cup)postGame(m,s===10,end&&s!==10,panel)
 save()
 let reaction=event>=0?((train?stats.made>=3:w)?'نجح التحدي!|Challenge complete!':'شكراً لمشاركتك. نشوفك الموسم الجاي.|Thanks for joining us. See you next season.'):end?'بعد أسبوع، رجع سالم للملعب بدري. ولأول مرة، اضطر ينتظر دوره.|A week later Salem arrived early. For the first time, he had to wait his turn.':storyGame&&s===2?(w?'مازن • زين، باكر بجيب ربعي. بس لا تعيد هالحركة عليّ.|Mazen • I’ll bring my friends. Don’t pull that move again.':'مازن • قلت لك! باكر بنلعب مرّة ثانية. أنا وياك هالمرّة.|Mazen • Told you! Tomorrow we play on the same side.') : train?'حمد • سمعت صوت الشبكة؟ هذي أحلى من التصفيق.|Hamad • Hear it? Better than applause.':w?'مريم • الناس تسأل متى المباراة الجاية.|Maryam • They’re asking when we play next.':'حمد • باكر بنشوف وين ضاعت منّا الطابة.|Hamad • Tomorrow we’ll see where we lost possession.'
 if(trial)reaction=trial
 if(cup&&!end)reaction='الموعد القادم • '+quest()[2].replace('|','|Next • ')
 if(end&&s!==10)reaction='مريم • ما وصلنا للنهائي، بس شوف كم فريق سجل للموسم الجاي!|Maryam • We missed the final. Look at the teams signing up for next season!'
 function panel(){show(end?T(g.ending):train?L('التدريب','Practice'):L(w?'فوز':'خسارة',w?'Victory':'Defeat'),()=>'<h2 dir=ltr>'+m.score.join(' — ')+'</h2>'+starLine(m.box)+T(reaction)+(opened?'<p><b>'+L('حكاية جديدة في الهاتف • ','New phone story • ')+T(districtTales[m.club][0])+'</b></p>':'')+growth+'<p><b>'+L('تسديدات ناجحة','Makes')+' '+stats.made+'/'+stats.shots+' · '+L('تمريرات','Passes')+' '+stats.passes+' · '+L('متابعات','Rebounds')+' '+stats.rebounds+'</b></p>'+L('انتشار ثقافة السلة','Basketball culture')+' '+g.culture+'%'+(m.goalStars?'<p class="won">'+'★'.repeat(m.goalStars)+' '+L('من تحديات اليوم','from today’s goals')+'</p>':'')+menu(B(quickOnly?L('البداية','Title'):L('العودة للحارة','Back to the court'),quickOnly?home:explore,'primary'),m.clip?B(L('لقطة المباراة','Top play'),()=>cinemaStart(m,panel),'topPlay'):'',B(L('إعادة بطيئة','Slow replay'),()=>{reset();replay={at:0,back:panel}}),cup?B(L('المؤتمر الصحفي','Press room'),()=>interview(m.box,panel),'pressBtn'):'',cup?B(L('أرقام الموسم','Season stats'),()=>statsPage(g,panel)):'',B(L("تحليل المباراة","Box score"),()=>boxScore(m,panel),"wide"),cup&&!opt.still?B(L('مشهد الختام','Closing scene'),m.showScene):'',cup?B(L('جدول الدوري','League table'),()=>leagueScreen(panel,g.league.length>=5?2:0),'wide'):'' ),null)}
 mode='result'
 if(cup&&!opt.still)m.showScene()
 else{m.outro=null;panel()}
}
