// Career records follow player identity, independent of lineup slots.
const specialties={18:'سيف • قطع الكرة|Saif • Steals',19:'بدر • التحمّل|Badr • Endurance',1:'مازن • السرعة|Mazen • Pace',4:'ناصر • التصويب|Nasser • Shooting',5:'يوسف • المتابعات|Yusuf • Rebounding'}
const milestones={18:'اقطع الكرة|Steal the ball',19:'العب ٢٠ ثانية|Play 20 seconds',1:'أكمل تمريرة|Complete a pass',4:'سجّل سلة|Score a basket',5:'التقط متابعة|Grab a rebound'}
function squad(g=game){
 g.career??={}
 g.flags??={cameraOff:g.pick===1,cancelled:g.pick===2}
 for(const id of g.team)g.career[id]??={xp:0,games:0,points:0,passes:0,boards:0}
 const order=g.order??=([5,8,10].includes(g.step)?[4,5,1]:g.team)
 return [...new Set([...order,...g.team])].filter(id=>g.team.includes(id))
}
function rank(r){return Math.min(4,Math.floor(r.xp/3))}
function lineup(){
 const ids=squad(),g=game
 show(L('تشكيلة الفريق','Rotation'),()=>'<small>'+L('سالم أساسي دائمًا. أول زميل يلعب الثنائي، وأول اثنين يلعبان الثلاثي وأول أربعة يلعبون الخماسي.','Salem always starts. The first teammate plays 2v2, the first two play 3v3, first four play 5v5.')+'</small>'+
 (ids.length?ids.map((id,j)=>{
 const r=g.career[id],lv=rank(r)
 return '<div class="athlete"><canvas id="kit'+id+'" width="144" height="180"></canvas><div><small>'+L(['الخيار الأول','الخيار الثاني','الثالث','الرابع','احتياط'][j],['First pick','Second pick','Third pick','Fourth pick','Bench'][j])+'</small><b>'+T(specialties[id])+'</b>'+ratingBars(id)+'<small>'+L('مستوى ','Level ')+lv+'/4 · '+(lv===4?'★':r.xp%3+'/3 XP')+'</small><div class="ticks"><i style="width:'+Math.min(100,r.xp/12*100)+'%"></i></div><small>'+r.games+L(' مباراة · ',' games · ')+r.points+L(' نقطة',' pts')+' · '+playTime(r.seconds||0)+'</small></div>'+ (j?B(L('قدّم ↑','Up ↑'),()=>{[ids[j-1],ids[j]]=[ids[j],ids[j-1]];g.order=ids;save();lineup()}):'<b>01</b>')+'</div>'
 }).join('')+'<small>'+L('كل مشاركة تمنح نقطة خبرة، وإنجاز هدف اللاعب يمنحه نقطة إضافية.','Earn 1 XP per appearance and 1 more for the personal goal.')+'</small>'+ids.map(id=>'<small>'+athleteName(id)+' · '+T(milestones[id])+'  +1 XP</small>').join(''):'<p>'+L('واجه مازن في الحارة لينضم إليك.','Play Mazen to recruit your first teammate.')+'</p>')+
 menu(B(L('العودة للهاتف','Back to phone'),phone,'primary')),phone)
 for(const id of ids){
 const c=el('kit'+id).getContext('2d')
 c.translate(72,168);c.scale(1.4,1.4)
 drawPerson(c,{x:0,y:0,z:0,id,face:1.1,action:'idle',color:g.color,number:({18:6,19:21,1:11,4:8,5:23})[id],speed:0,phase:0,hand:1},0)
 }
}
function awardSquad(m){
 if(quickOnly||!m.n||m.awarded)return ''
 m.awarded=true
 const lines=[]
 for(const p of m.participants()){
 if(!p.seconds||!game.team.includes(p.id))continue
 const r=game.career[p.id],old=rank(r),goal=p.id===18?p.takeaways:p.id===19?p.seconds>=20:p.id===1?p.completed:p.id===4?p.points:p.boards
 r.seconds=(r.seconds||0)+p.seconds;r.games++;r.points+=p.points;r.passes+=p.completed;r.boards+=p.boards
 const xp=goal?2:1
 r.xp+=xp
 let msg=athleteName(p.id)+'  +'+xp+' XP'+(goal?' ✓':'')
 if(rank(r)>old){
 msg+='  ★ '+L('مستوى ','Level ')+rank(r)
 log(specialties[p.id].split('|').map(x=>x+' ★ '+rank(r)).join('|'))
 }
 lines.push(msg)
 }
 return lines.length?'<p><b>'+lines.join('　')+'</b></p>':''
}

function playTime(seconds){
 const whole=Math.floor(seconds+.00001)
 return '<bdi dir="ltr">'+Math.floor(whole/60)+':'+String(whole%60).padStart(2,'0')+'</bdi>'
}
function benchPanel(back=resume,chosen=null){
 const m=match,active=m.players.slice(0,m.n),tip=m.recommend()
 const out=active.find(p=>p.id===chosen)||active.find(p=>p.id===(tip?.out??m.pending?.out))||active[1]
 const label=p=>(names[p.id]||recruits[p.id])?athleteName(p.id):'#'+p.number
 const pair=c=>[c.out,c.in].map(id=>label(m.participants().find(p=>p.id===id))).join(L(' ← ',' → '))
 const refresh=()=>benchPanel(back,out.id)
 function row(p){
  const pct=Math.round(100*p.energy),hue=pct<35?'#ff8759':pct<60?'#ffca71':'#6de3ca'
  const action=!m.bench.length||p.slot===0?'':p.slot<0?B(L('إدخال','Bring on'),()=>{m.requestSub(out.id,p.id);refresh()},'primary'):B(p===out?L('✓ خروج','✓ Off'):L('اختر','Select'),()=>benchPanel(back,p.id),p===out?'chosen':'')
  return '<div class="playerLine"><div><bdi>'+label(p)+'</bdi><small>'+playTime(p.seconds)+' · '+p.points+L(' نقطة',' pts')+'</small></div><div><span style="color:'+hue+'">'+pct+'%</span><div class="ticks"><i style="width:'+pct+'%;background:'+hue+'"></i></div></div>'+action+'</div>'
 }
 show(L('إدارة الفريق','Manage team'),()=>{
 const info=m.pending?L('بانتظار التوقف','Queued')+' · '+pair(m.pending):tip?L('اقتراح المدرب','Coach suggests')+' · '+pair(tip):L('اختر من يخرج ثم أدخل بديله.','Select a player, then a reserve.')
 return '<small>'+L('وقت اللعب · النقاط · الطاقة','Time played · Points · Energy')+'</small>'+
 (m.bench.length?'<b>'+info+'</b>':'')+active.map(row).join('')+
 (m.bench.length?'<div class="benchLabel">'+L('الاحتياط','BENCH')+'</div>'+m.bench.map(row).join('')+
 '<small>'+L('التبديل عند الاستئناف بعد سلة أو توقف. التلقائي يريح زميلًا دون ٤٥٪ إذا توفر بديل أعلى بأكثر من ٢٤ نقطة مئوية.','Changes take effect on the next restart. Auto rests a teammate below 45% when a reserve has over 24 percentage points more energy.')+'</small>':'<small>'+L('لا يوجد بدلاء في هذه التشكيلة.','No reserves for this lineup.')+'</small>')+
 menu(B(L('متابعة اللعب','Resume'),resume,'primary'),m.bench.length?B(L('تلقائي ','Auto ')+(m.autoRelief?L('مفعّل','ON'):L('متوقف','OFF')),()=>{m.autoRelief=!m.autoRelief;refresh()}):'',m.pending?B(L('إلغاء الطلب','Cancel change'),()=>{m.pending=null;refresh()},'wide'):'')
 },back)
}
