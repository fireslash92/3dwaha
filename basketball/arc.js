// Five stations on the home arc. This mode never writes to a campaign slot.
const arcSpots=[[11,-6.85],[7.35,-4.95],[5.35,0],[7.35,4.95],[11,6.85]]
const arcTitle=()=>L('خمس زوايا • تحدّي الثلاثيات','Five angles • Three-point run')
function arcIntro(){
 show(arcTitle(),()=>'<div class="h2h"><strong>10</strong><small>'+L('محاولات خلال','shots in')+'</small><strong>45s</strong></div><p>'+L('لك محاولتان من كل علامة. اضغط مطوّلًا على التسديد وأفلت عند الأخضر. تنتقل تلقائيًا إلى الزاوية التالية.','Two shots per station. Hold Shoot or Space, release in the green. You move between stations automatically.')+'</p><b>'+L('أفضل نتيجة على الجهاز ','Device best ')+(read('arc')||0)+' / 30</b>'+menu(B(L('ابدأ','Start'),()=>arcStart(mode==='home'),'primary arcStart'),B(L('رجوع','Back'),quick)),quick)
}
function arcStart(standalone){
 quickOnly=standalone;play(0);match.arc={left:45,results:[],waiting:false}
 match.o.skill=0;match.o.weather=0;arcSet(match);cam.ready=false
}
function arcSet(m){
 const p=m.user,spot=arcSpots[Math.floor(m.arc.results.length/2)]
 Object.assign(p,{x:spot[0],y:spot[1],face:Match.angle(12.4-spot[0],-spot[1]),energy:1,speed:0,vx:0,vy:0,action:'idle',lock:0,z:0,phase:0})
 m.attach()
}
function arcStep(m,dt,K){
 const a=m.arc
 a.left=Math.max(0,a.left-dt)
 if(!a.left&&!a.waiting&&m.owner&&m.user.action!=='shoot'){arcEnd(m);return}
 m.step(dt,{Space:!!K.Space&&a.left>0})
 if(m.stats[0].shots>a.results.length)a.waiting=true
 if(a.waiting&&m.owner&&m.delay<=0){
  a.waiting=false;a.results.push(m.stats[0].made>a.results.filter(Boolean).length)
  if(a.results.length===10||!a.left){arcEnd(m);return}
  arcSet(m)
 }
}
function arcEnd(m){
 mode='result';const score=m.score[0],best=Math.max(score,read('arc')||0)
 write('arc',best)
 function panel(){show(arcTitle(),()=>'<h2 dir="ltr">'+score+' / 30</h2><p>'+L('أفضل نتيجة على الجهاز ','Device best ')+best+'</p>'+
 arcSpots.map((_,i)=>'<div class="row"><b>'+L('المحطة ','Station ')+(i+1)+'</b><bdi dir="ltr">'+[0,1].map(j=>['×','●'][+m.arc.results[2*i+j]]||'–').join('　')+'</bdi></div>').join('')+
 menu(B(L('جولة جديدة','Play again'),()=>arcStart(quickOnly),'primary'),B(L('خروج','Exit'),quickOnly?home:explore),m.clip?B(L('لقطة الجولة','Highlight'),()=>cinemaStart(m,panel),'wide'):''),null)}
 panel()
}
function arcHUD(m){
 const a=m.arc
 return '<div class="broadcast"><div class="strip" dir="ltr"><span class="squad">3PT</span><strong>'+m.score[0]+'</strong><div class="timer">'+Math.ceil(a.left)+'s</div><span class="away">'+(a.results.length+1)+' / 10</span></div><div class="ticker">'+L('المحطة ','Station ')+'<bdi dir="ltr">'+(1+Math.floor(a.results.length/2))+' / 5</bdi>　'+L('أفلت عند الأخضر','Release in green')+'</div></div>'
}
function arcFloor(c,m){
 const n=Math.floor(m.arc.results.length/2)
 c.save()
 arcSpots.forEach(([x,y],i)=>{
  const [u,v]=project(x,y)
  c.fillStyle=i===n?'#ffae47':i<n?'#39c499':'#163f53'
  c.strokeStyle='#fff2cf';c.lineWidth=2;c.beginPath();c.ellipse(u,v,32,15,0,0,7);c.fill();c.stroke()
  c.fillStyle='#fff';c.font='bold 14px Arial';c.textAlign='center';c.fillText(i+1,u,v+5)
 })
 c.restore()
}
