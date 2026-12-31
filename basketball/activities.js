// One stamp per district, daily shifts and the missing team photo.
const stampTasks=['شارك في جلسة الفريق بالمقهى|Join a team break','ساعد بائع الشاي|Serve the tea stall','اجتز تدريب التمرير|Pass the moving drill','نظّم مهرجان الحارة|Organise a festival','اجتز تدريب التنطيط|Complete the rhythm drill','أجب عن سؤال المكتبة|Solve the library quiz']
const fragments=['في زاوية الصورة، شبكة مربوطة بحبل غسيل.|A clothesline holds the net together.','خلف الصورة فاتورة شاي عليها خمسة أسماء.|A tea receipt on the back lists five names.','خط حمد تحت الأسماء «الخميس عند المزرعة».|Hamad wrote “Thursday at the farm” below the list.','اللاعب السادس كان خلف الكاميرا.|The sixth player was behind the camera.','على طرف الدراجة قفاز يشبه قفاز الوالد.|A glove on the bike looks just like Dad’s.','في دفتر المدرسة توقيع المصوّر «أبو سالم».|The photographer signed the school register. Dad.']
function stamp(i){
 let a=town()
 if(!a.tasks.includes(i)){
 a.tasks.push(i);game.culture=Math.min(100,game.culture+3);game.xp+=2;log(fragments[i])
 if(a.tasks.length===6){a.kits.push('#8d6426');game.bond[7]+=2;game.color='#8d6426';log('أبو سالم • أنا صوّرتهم يا ولدي. هالمرة خلّني أكون في الصورة.|Dad • I took that picture. Let me be in this one.')}
 }
}
function journal(){
 let a=town()
 show(L('صورة الخميس','Thursday’s photo')+'　'+a.tasks.length+'/6',()=>'<canvas id=keepsake width=720 height=298 style="width:100%;height:auto;position:static;display:block;margin-bottom:12px"></canvas>'+L('حمد لقى صورة قديمة مقطوعة. اجمع الأختام الستة لتكتشف من صوّر الفريق وتفتح القميص الذهبي.','Rebuild an old team photo to identify the photographer and unlock the gold kit.')+menu(...route.map(i=>B((a.tasks.includes(i)?'◆ ':'◇ ')+T(areas[i])+'<small>'+T(a.tasks.includes(i)?fragments[i]:stampTasks[i])+'</small>',()=>{if(game.culture<gates[i])return notice('يتطلب انتشار '+gates[i]+'٪','Needs '+gates[i]+'% culture');transit('lane',i,0,0,0);guideTo(cityNodes()[[2,2,2,2,1,2][i]])})))+(a.tasks.length===6?'<p>'+L('أبو سالم • أنا صوّرتهم يا ولدي. هالمرّة خلّني أكون في الصورة.','Dad • That was me. This time let me be in the picture.')+'</p>':''),townMenu);albumArt()
}
function visit(i){
 let a=town(),g=game,day=g.day,done=a.paid[i]===day
 const earn=(b,points=0,stampId=-1)=>{
 let first=stampId>=0&&!a.tasks.includes(stampId)
 if(first)stamp(stampId)
 if(!done){a.baisa+=b;g.xp+=points;a.paid[i]=day}
 advance();explore()
 notice(first?'ختم جديد • صورة الخميس '+a.tasks.length+'/6':done?'تمرين إضافي':(b?money(b)+' • ':'')+'خبرة +'+points,first?'Photo stamp '+a.tasks.length+'/6':done?'Extra practice':(b?money(b)+' • ':'')+'XP +'+points)
 }
 function spend(n,action){if(a.baisa<n)return notice('الرصيد ما يكفي. جرّب العمل في السوق','Try a shift at the souq');a.baisa-=n;action()}
 const panel=(text,...choices)=>show(T(places[i]),()=>'<b>'+money(a.baisa)+'</b><p>'+T(text)+'</p>'+menu(...choices.map(([name,f],j)=>B(T(name),f,j?'':'primary'))))
 if(i===0)return panel('على الطاولة دفتر الكلية وصورة حمد القديمة. وش خطتك اليوم؟|Your notebook lies beside Hamad’s old photo. What’s the plan?', ['ذاكر ساعتين • خبرة يومية|Study two hours • daily XP',()=>earn(0,2)],['نم إلى الصباح|Sleep until morning',()=>{g.day++;g.hour=7;g.weather=g.day%3;a.minutes=0;g.tired=false;explore()}],['صورة الخميس|Thursday’s photo',journal])
 if(i===1)return panel('مازن • نسيت يوم كنت تقول ما نحتاج غير طابة؟ تو حتى الطاولة ما تكفينا!|Mazen • Remember when all we needed was a ball? Now we need a bigger table!', ['جلسة الفريق • ٠٫٢٠٠ ر.ع.|Team break • 0.200 OMR',()=>spend(200,()=>{a.boost=1;g.tired=false;stamp(0);advance();explore();notice('تركيز إضافي للمباراة القادمة','Extra focus next match')})],['شوف الصورة القديمة|See the old photo',journal])
 if(i===2){
 let colors=['#13878a','#e45f2c','#364592','#752454','#8d6426']
 return show(T(places[i]),()=>'<b>'+money(a.baisa)+'</b><p>'+L('القميص للفريق كامل. اللون الذهبي هدية الأختام الستة.','Team kits. Earn gold from six stamps.')+'</p>'+menu(...colors.map((c,j)=>{
 let owned=!j||a.kits.includes(c)||g.color===c
 if(!j&&!a.kits.includes(g.color))a.kits.push(g.color)
 return B('<span style="display:inline-block;width:24px;height:24px;vertical-align:middle;border-radius:50%;border:2px solid ivory;background:'+c+'"></span> '+(g.color===c?'✓':owned?L('ارتداء','Wear'):j===4?'◆ 6':money(750)),()=>{if(j===4&&!owned)return journal()
 spend(owned?0:750,()=>{if(!owned)a.kits.push(c);g.color=c;explore()})})
 })))
 }
 if(i===3||i===4){
 let list=i===3?['كرك|Karak','ماء|Water','شاي أحمر|Black tea']:['صندوق صغير|Small box','سلة|Basket','صندوق كبير|Large box']
 let order=Array.from({length:4},(_,j)=>(day+i+[0,2,1,2][j])%3),count=0
 function task(){show(T(jobs[i]),()=>'<b>'+count+' / 4　·　'+money(i===3?650:850)+'</b><p>'+L('جهّز بالترتيب','Prepare in order')+'</p><div>'+order.map((v,j)=>j<count?'✓':j===count?'<b>【'+T(list[v])+'】</b>':T(list[v])).join(' · ')+'</div>'+menu(...list.map((s,j)=>B(T(s),()=>{if(order[count]!==j){count=0;notice('نبدأ من جديد','Start again')}else count++
 if(count===4)return earn(i===3?650:850,1,i===3?1:-1)
 task()}))))}
 return done?panel('خلّصنا شغل اليوم. تعال باكر.|All done. Come back tomorrow.', ['إلى الحارة|Back outside',()=>useNode({kind:'exit'})]):task()
 }
 if(i===5||i===8)return panel(i===5?'حمد • مرّر يوم يدخل زميلك الشريط الأخضر. ثلاث من ست تكفي.|Hamad • Pass as he crosses green. Three out of six.':'ناصر • ركّز في الإيقاع. خمس لمسات من ثمان.|Nasser • Follow the beat. Five out of eight.',[done?'تدريب إضافي|Extra practice':'ابدأ التحدي|Start challenge',()=>startDrill(i===5?0:1,ok=>ok?earn(300,2,i===5?2:4):resume())])
 if(i===6)return panel('على الجدار صورة أقدم فريق في حكايتنا. ظل المصوّر داخل الملعب، بس وجهه ما يبان.|A photo of the team. The photographer’s shadow reaches onto the court.', ['افتح دفتر الصورة|Open the journal',journal],['اكتب ذكرى للمعرض|Add a memory',()=>earn(0,1)])
 if(i===7)return panel(done?'المهرجان خلص اليوم. نلتقي باكر.|Come back tomorrow.':'مريم • الشباب تكفّلوا بالتنظيم. باقي نجهّز الماي ونطبع الجدول.|Maryam • The volunteers are ready. Can we get water and print the fixtures?',done?['الدفتر|Journal',journal]:['موّل الفعالية • ٠٫٥٠٠ ر.ع.|Fund event • 0.500 OMR',()=>spend(500,()=>{g.culture=Math.min(100,g.culture+4);earn(0,2,3)})])
 if(i===9)return panel('استأجر دراجة لباقي اليوم. تتحرّك أسرع في الشوارع.|Travel faster in the streets for the rest of today.',a.bike===day?['الدراجة جاهزة|Already rented',resume]:['استئجار • ٠٫٣٠٠ ر.ع.|Rent • 0.300 OMR',()=>spend(300,()=>{a.bike=day;useNode({kind:'exit'})})])
 if(i===10)return panel('يوسف • بتساعدني أعلّم الصغار التمرير؟|Yusuf • Help me teach the kids to pass?', ['ابدأ الورشة|Run clinic',()=>startDrill(0,ok=>{if(!ok)return resume();if(!done){g.bond[5]++;g.culture=Math.min(100,g.culture+3)}earn(0,2)})])
 if(i===11){
 let questions=[['كم ثانية للهجمة في دوري الحواير هنا؟|How many seconds on this game’s shot clock?',18,[24,18,12]],['كم نقطة لرمية حرة ناجحة؟|Points for one successful free throw?',1,[3,2,1]],['كم ثانية للوقت الإضافي في لعبتنا؟|Overtime seconds in this game?',20,[20,60,30]]],q=questions[day%3]
 return panel(q[0],...q[2].map(n=>[String(n),()=>n===q[1]?earn(0,2,5):notice('جرّب مرة ثانية','Try again')]))
 }
}
function albumArt(){
 let pic=el('keepsake'),c=pic.getContext('2d'),a=town()
 c.fillStyle='#ffeace';c.fillRect(0,0,720,298);c.save();c.translate(12,12)
 c.beginPath();c.rect(0,0,696,248);c.clip()
 let sky=c.createLinearGradient(0,0,0,250);sky.addColorStop(0,'#94a8ac');sky.addColorStop(.6,'#f6bc85');sky.addColorStop(1,'#c07650');c.fillStyle=sky;c.fillRect(0,0,696,248)
 c.fillStyle='#fff0bb';c.beginPath();c.arc(580,38,31,0,7);c.fill()
 for(let j=0;j<3;j++){
 c.fillStyle=['#afa08c','#947e6e','#826354'][j];c.beginPath();c.moveTo(0,210)
 for(let i=0;i<41;i++)c.lineTo(i*18,67+24*j+18*Math.cos(i*.68+j*3)+10*Math.sin(i*7.7));c.lineTo(700,210);c.fill()}
 c.fillStyle='#394751';c.fillRect(0,129,696,135);c.fillStyle='#f4d296';c.fillRect(0,141,696,4)
 for(let x of [56,650]){
 c.fillStyle='#493731';c.fillRect(x,34,9,130)
 for(let j=0;j<7;j++){c.beginPath();c.moveTo(x,44);c.quadraticCurveTo(x+34*Math.cos(j),9+Math.sin(j*3)*33,x+87*Math.cos(j),49+Math.sin(j)*42);c.quadraticCurveTo(x+29*Math.cos(j),42+Math.sin(j*3)*33,x,44);c.fill()}}
 for(let [j,id] of [11,12,3,13,9].entries()){
 c.save();c.translate(135+j*103,202+10*Math.cos(j*3));c.scale(1.84,1.84)
 drawPerson(c,{id,action:'idle',speed:0,face:1.57+(j-2)*.12,has:false,z:0,color:'#893e30',number:j+4,phase:.5,hand:1},0);c.restore()}
 drawBall(c,353,189,23,.23)
 c.fillStyle='#f4aa5730';c.fillRect(0,0,696,248)
 for(let i=0;i<1800;i++){c.fillStyle=i%2?'#faf1c72d':'#4420072b';c.fillRect(i*37.79%696,i*48.53%248,1.6,1.6)}
 for(let i=0;i<6;i++)if(!a.tasks.includes(i)){
 let x=i%3*232,y=Math.floor(i/3)*124;c.fillStyle='#263645e0';c.fillRect(x+1,y+1,230,122);c.fillStyle='#ebdbbb';c.font='bold 23px rim';c.textAlign='center';c.fillText('◇ '+T(areas[i]),x+116,y+73)
 }
 c.restore();c.fillStyle='#653925';c.textAlign='center';c.font='bold 18px rim';c.fillText(L('البريمي   •   من ألبوم حمد','Buraimi  •  Hamad’s album'),360,286)
}
