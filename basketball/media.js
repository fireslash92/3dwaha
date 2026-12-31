// Season ledger. The club and jersey number together identify a rival.
const awayNames=[null,['خالد|Khalid','سعد|Saad','مالك|Malik'],['سعود|Saud','سالمين|Salmeen','عمر|Omar'],['راشد|Rashid','أيوب|Ayoub','حارث|Harith'],['وليد|Waleed','ماجد|Majid','طارق|Tariq'],['هيثم|Haitham','حازم|Hazim','سيفان|Saifan']]
const statName=r=>r.club?T(awayNames[r.club][r.slot]):athleteName(r.id)
const valueOfPlay=r=>r.points+r.boards+r.completed+2*(r.takeaways+r.blocks)
const byImpact=(a,b)=>valueOfPlay(b)-valueOfPlay(a)||b.points-a.points||b.boards-a.boards||a.number-b.number
const measures=['points','boards','completed','takeaways','blocks','seconds']
function recordGame(m,g){
 const results=g.boxes??=[]
 const rows=[...m.participants(),...m.players.filter(p=>p.team)].filter(p=>p.seconds>0||p.points).map(p=>({
  club:p.team?m.club:0,id:p.id,number:p.number,slot:p.slot,...Object.fromEntries(measures.map(k=>[k,p[k]||0]))
 }))
 const box={rows,club:m.club,score:m.score.slice(),index:g.league.length,season:g.season,stage:g.step===10?'final':g.league.length===5?'semi':'group'}
 results.push(box);m.box=box
}
function seasonNumbers(g){
 const entries=new Map()
 function add(row,sim=false){
  const k=row.club+'-'+row.number
  if(!entries.has(k))entries.set(k,{...row,...Object.fromEntries(measures.map(f=>[f,0])),games:0,sim:0})
  const v=entries.get(k);v.games++
  if(sim)v.sim++
  for(const f of measures)v[f]+=row[f]||0
 }
 for(const box of g.boxes||[])for(const row of box.rows)add(row)
 const a=seasonTable(g)
 if(!a.legacy&&g.boxes?.length===g.league.length&&g.boxes.length){
  const games=[...a.rounds.flat(),...a.semis||[],a.final]
  games.forEach((f,i)=>{
   if(!f?.s||!f.a||!f.b)return
   for(const [j,club] of [f.a,f.b].entries()){
    const points=[0,0,0]
    let total=f.s[j],seed=(g.season*37+i*137+club*73)>>>0
    while(total>0){
     seed=(Math.imul(seed,1664525)+1013904223)>>>0
     const basket=total===3?3:Math.min(2,total)
     points[seed%5<2?0:1+seed%2]+=basket;total-=basket
    }
    points.forEach((n,slot)=>add({club,slot,number:[7,11,23][slot],points:n},true))
   }
  })
 }
 return [...entries.values()]
}
function statLine(r){
 return '<div class="numbers">'+measures.map((k,i)=>'<div><b>'+(k==='seconds'?playTime(r[k]):r[k])+'</b><small>'+T(['نقطة|PTS','متابعة|REB','تمرير|Passes','قطع|STL','صدّ|BLK','وقت|Time'][i])+'</small></div>').join('')+'</div>'
}
function statsPage(g,back,tab=0){
 const all=seasonNumbers(g),team=all.filter(r=>!r.club).sort(byImpact),lead=team[0],partial=(g.boxes?.length||0)<g.league.length
 const rank=all.slice().sort((a,b)=>b.points-a.points||a.games-b.games||a.club-b.club||a.number-b.number)
 const label=id=>id?clubName(id):esc(g.name)||L('فريق سالم','Salem')
 const title=L('أرقام الموسم ','Season stats ')+g.season
 show(title,()=>{
 if(!lead)return L('تبدأ الإحصائيات من أول مباراة دوري تلعبها في V17.','Player stats start with your first V17 league match.')+menu(B(L('رجوع','Back'),back))
 const nav=menu(...['فريقي|Squad','الهدافون|Scoring','الجوائز|Awards'].map((x,i)=>B(T(x),()=>statsPage(g,back,i),i===tab?'primary':''))).replace('class="menu"','class="menu leagueTabs"')
 const info=partial?'<small>'+L('سجل جزئي • مبارياتك منذ التحديث فقط.','Partial record • Your games since the update only.')+'</small>':''
 let view=''
 if(tab===0)view=team.map(r=>'<div class="record"><div class="row"><b>'+statName(r)+'</b><small>'+r.games+L(' مباراة',' games')+'</small></div>'+statLine(r)+'</div>').join('')
 if(tab===1)view='<small>'+L('الترتيب بمجموع النقاط. النجمة تعني أن الرصيد يشمل مباريات محاكاة.','Total points. A star indicates simulated games are included.')+'</small>'+rank.map((r,i)=>'<div class="scorer '+(!r.club?'own':'')+'"><small>'+(i+1)+'</small><span>'+statName(r)+(r.sim?' *':'')+'</span><small>'+label(r.club)+'</small><b>'+r.points+'</b></div>').join('')
 if(tab===2){
  const best=(f)=>team.slice().sort((a,b)=>b[f]-a[f]||byImpact(a,b))[0]
  const titles=[[lead,'أفضل لاعب في فريقك|Squad MVP',valueOfPlay(lead)],[rank[0],'صدارة الهدافين|Scoring leader',rank[0].points],[best('boards'),'متابعات الفريق|Team rebounds',best('boards').boards],[best('completed'),'تمريرات الفريق|Team passes',best('completed').completed]]
  view='<small>'+L(g.step===11?'حصيلة الموسم':'ترتيب مؤقت حتى نهاية الموسم',g.step===11?'Season results':'Provisional until season end')+'</small>'+titles.filter(x=>x[2]>0).map(([r,k,n])=>'<div class="silverware"><small>'+T(k)+'</small><div class="row"><b>★ '+statName(r)+(r.sim?' *':'')+'</b><strong>'+n+'</strong></div></div>').join('')+'<small>'+L('تقييم اللاعب يجمع النقاط والمتابعات والتمريرات المكتملة، مع نقطتين لكل قطع أو صدّ. * يشمل نتائج محاكاة.','Rating adds points, rebounds and completed passes, plus two per steal or block. * Includes simulations.')+'</small>'
 }
 return nav+info+view+menu(B(L('رجوع','Back'),back))
 },back)
}
function starLine(box){
 const star=box?.rows.slice().sort(byImpact)[0]
 return star&&valueOfPlay(star)>0?'<div class="starLine">★ '+L('لاعب المباراة · ','Player of the game · ')+statName(star)+'　'+valueOfPlay(star)+'</div>':''
}
function interview(box,back){
 const win=box.score[0]>box.score[1],close=Math.abs(box.score[0]-box.score[1])<=2
 const q=box.stage==='final'?(win?'الكأس معكم. شو بتسوون عشان ما يفضى الملعب باكر؟|You have the cup. How do you keep the court full tomorrow?':'وصلتوا للنهائي. شو أول شي بتسوونه بعد الخسارة؟|You reached the final. What comes after this defeat?'):close?(win?'حسمتوها بفارق بسيط. من يستاهل الشكر؟|A narrow win. Who deserves credit?':'فرق بسيط حسم المباراة. شو بتغيّر؟|A close loss. What will you change?'):win?'الجمهور يسأل عن سر الفوز. شو تقول لهم؟|The crowd wants to know how you won.':'شو بتقول للي شجّعوكم اليوم؟|What will you tell your supporters?'
 const answers=[
  [win?'الفوز من تعب الشباب. بنرجع نتمرّن سوا.|The squad earned this. We train together again.':'بنجلس كلنا ونراجع وين ضاعت منا الطابة.|We’ll review every lost possession together.','حمد • حجزت لكم الملعب باكر. بنبدأ بالتمرير.|Hamad • Court booked tomorrow. Passing first.','+1 XP'],
  [win?'نبي الصغار يشاركونا. التدريب الجاي مفتوح.|Our next session is open to the kids.':'بنرجع للحارة ونلعب مع اللي وقفوا معنا.|We’ll play with everyone who stood by us.','مريم • حطّيت الإعلان في القروب. الصغار يسألون عن الموعد!|Maryam • Posted it. The kids are asking when!','+2%'],
  ['الفريق الثاني علّمنا وايد. نتدرّب معهم؟|They taught us plenty. Why not train together?','مريم • كابتنهم وافق. قال بيجيب الطابة!|Maryam • Their captain agreed. He’ll bring the ball!','+1 XP']]
 function respond(i){
  if(box.answer!=null)return
  pendingClinic();box.answer=i;queueClinic(box)
  if(i===1)game.culture=Math.min(100,game.culture+2);else game.xp++
  log(answers[i][0]);log(answers[i][1]);save();interview(box,back)
 }
 show(L('المؤتمر الصحفي','Press room'),()=>'<canvas id="pressArt" width="840" height="278"></canvas><div class="row"><b>'+clubName(box.club)+'</b><small>'+L('نتيجتنا ','Our score ')+'<bdi dir=ltr>'+box.score.join(' – ')+'</bdi></small></div><p>'+T(q)+'</p>'+
 (box.answer==null?menu(...answers.map(([s,,reward],i)=>B(T(s)+' <bdi dir=ltr>'+reward+'</bdi>',()=>respond(i),'wide'))):'<b>'+T(answers[box.answer][0])+'</b><p>'+T(answers[box.answer][1])+'</p>')+menu(B(L('رجوع','Back'),back)),back)
 const c=el('pressArt').getContext('2d'),g=c.createLinearGradient(0,0,840,278)
 g.addColorStop(0,'#11675f');g.addColorStop(1,'#13243e');c.fillStyle=g;c.fillRect(0,0,840,278)
 for(let j=0;j<4;j++)for(let i=0;i<8;i++){const x=24+110*i+(j%2)*44,y=26+j*69;c.fillStyle='#ffffff20';c.fillRect(x,y,86,42);c.fillStyle='#fff4de';c.font='bold 16px rim';c.textAlign='center';c.fillText('البريمي',x+43,y+27)}
 c.save();c.translate(422,402);c.scale(4.8,4.8);drawPerson(c,{id:0,face:1.54,phase:.3,action:'talk',speed:0,z:0,color:game.color,number:7},.15);c.restore()
 c.fillStyle='#0c1b31';c.fillRect(0,235,840,43)
 for(const sign of [-1,1]){c.save();c.translate(420+sign*115,247);c.rotate(-sign*.58);c.fillStyle='#354659';c.fillRect(-6,-76,12,84);c.fillStyle='#152032';c.beginPath();c.arc(0,-78,16,0,7);c.fill();c.fillStyle=sign===1?'#f28547':'#67d7c4';c.fillRect(-16,-66,32,23);c.restore()}
}
