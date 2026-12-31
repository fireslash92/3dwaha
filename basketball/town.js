// V0.10. The city is a graph of courts, lanes and rooms. Each node uses metres.
const gates=[0,16,36,56,26,46],route=[0,1,4,2,5,3]
const places=['بيت سالم|Salem’s home','كرك الحارة|Karak café','متجر الفريق|Kit store','ركن الشاي|Tea stall','مخزن التمر|Date shed','تدريب التمرير|Passing school','معرض الحارة|Town exhibit','مكتب الفعاليات|Event office','صالة صعراء|Sa’ara gym','ورشة الدراجات|Cycle shop','صف النشاط|Activity room','المكتبة|Library']
const jobs=['رتّب يومك|Plan the day','استراحة الفريق|Team break','اختر القميص|Browse kits','ساعد في الطلبات|Serve tea','جهّز سلال التمر|Pack dates','اختبر التمرير|Pass drill','اقرأ سجل الحارة|View archive','نظّم المهرجان|Host a festival','اختبر المراوغة|Dribble drill','استأجر دراجة|Rent a bike','ورشة للناشئين|Youth clinic','حلّ سؤال المدرب|Coach’s quiz']
let travelAt=-10,markers=[],tourPin=null
function town(){
 return game.town??={where:'court',room:0,baisa:1500,visits:[],paid:{},tasks:[],kits:[],bike:0,boost:0,minutes:0,quest:0}
}
const money=v=>(v/1000).toFixed(3)+L(' ر.ع.',' OMR')
function destination(){let a=town();return a.where==='room'?T(places[a.room]):T(areas[game.area])+' · '+(a.where==='lane'?L('الحارة','Lane'):L('الملعب','Court'))}
function transit(where,area=game.area,room=0,x=0,y=0){
 if(game.culture<gates[area])return notice('يتطلب انتشار '+gates[area]+'٪','Requires '+gates[area]+'% culture')
 let a=town();game.area=area;a.where=where;a.room=room
 if(where==='room'&&!a.visits.includes(room))a.visits.push(room)
 let p=game.hero;Object.assign(p,{x,y,has:where==='court',speed:0,action:'idle',face:1.1})
 tourPin=null;markers=[];travelAt=t;cam.ready=false;explore()
}
function point(x,y,label,kind,index){return {x,y,label:T(label),kind,index}}
function cityNodes(){
 let a=town(),i=game.area
 if(a.where==='room')return [point(0,-1.85,jobs[a.room],'action'),point(0,3.65,'الخروج|Exit','exit')]
 if(a.where==='court')return [point(15.8,-4,'استكشف الحارة|Explore lane','lane')]
 return [point(-16,0,'الملعب|Court','court'),point(-8,-5.8,places[i*2],'door',i*2),point(7,-5.8,places[i*2+1],'door',i*2+1),point(16,0,'السفر|Travel','map'),nightSpot(i)]
}
function useNode(q){
 let a=town(),i=game.area
 switch(q.kind){
 case 'lantern':nightMeet(i);break
 case 'door':transit('room',i,q.index,0,2.4);break
 case 'action':visit(a.room);break
 case 'exit':transit('lane',i,0,a.room%2?7:-8,-3.9);break
 case 'lane':transit('lane',i,0,-13,0);break
 case 'court':transit('court',i,0,13.5,-4);break
 case 'map':mapView()
 }
}
function guideTo(q){resume();walk={...q,arrive:true};tourPin=q}
function missionSpot(){
 // Mission-critical actors meet the player on the local court, except the family scene.
 return game.step===6?{area:0,where:'room',room:0}:{area:game.area,where:'court'}
}
function schedule(id){
 let g=game,h=g.hour
 if(id===quest()[1])return missionSpot()
 let routine=[[],[10,0,1],[8,5,1],[4,5,0],[9,2,3],[11,10,0],[7,7,1],[4,0,0]][id]
 let room=routine[h<12?0:h<17?1:2],area=Math.floor(room/2)
 if(g.culture<gates[area])return {area:0,where:id%2?'court':'lane'}
 if(h>=20&&id!==7)return {area,where:'lane'}
 if((h+id)%3===0&&id!==7)return {area,where:'court'}
 return {area,where:'room',room}
}
function here(q){let a=town();return q.area===game.area&&a.where===q.where&&(a.where!=='room'||a.room===q.room)}
function findFriend(id){
 let q=schedule(id)
 if(!here(q))transit(q.where,q.area,q.room||0,0,q.where==='room'?2.4:0)
 resume();walk=npc(id)
}
function residents(){
 let a=town(),list=names.slice(1).map((_,i)=>i+1).filter(i=>here(schedule(i))).map(npc)
 if(a.where==='lane'){
 for(let i=0;i<(game.hour>=20?2:4)+Math.floor(game.culture/38);i++){
 let dir=i%2?-1:1,v=1.05+.17*(i%3),u=(t*v+i*10.13)%34
 list.push({id:8+i,x:dir*(u-17),y:1.85+(i%3)*1.25+.26*Math.sin(u*.42+i)+(dir<0?.52:0),face:dir>0?.31:-2.83,speed:v,gait:t*v*2.7+i,z:0,phase:0,action:'idle',color:i%3===1?'#9a4e39':null,number:12+i})
 }list.push(nightGuest(game.area))}
 return list
}
function townStep(dt,p){
 let a=town()
 if(a.where!=='court'){
 a.minutes+=dt
 if(a.minutes>=60&&!walk){a.minutes=0;game.hour++;if(game.hour>=22){game.hour=7;game.day++}save()}
 }
 let candidates=cityNodes().concat(names.slice(1).map((_,i)=>i+1).filter(i=>here(schedule(i))).map(npc))
 near=candidates.filter(o=>dist(o,p)<(o.kind?1.62:2.35)).sort((l,r)=>dist(l,p)-dist(r,p))[0]
 if(tourPin&&!walk){let q=tourPin;tourPin=null;if(dist(q,p)<1.25)useNode(q)}
}
function actHere(){
 if(near?.kind)return useNode(near)
 if(near?.id)return interact(near.id)
 if(town().where==='court')return track()
 guideTo(cityNodes().sort((a,b)=>dist(a,game.hero)-dist(b,game.hero))[0])
}
function cityLabels(c,pos){
 let a=town();markers=[]
 function label(q,s,accent,shift,edge=false){
 let [x,y]=pos(q),size=bound(W/96,12,17)
 if(stage3D())[x,y]=Stage3D.at(q.x,q.y,shift>90?2.45:shift/46);else y-=shift*cam.k
 c.font='bold '+size+'px rim,Arial';c.textAlign='center';c.textBaseline='middle'
 let w=c.measureText(s).width+26,h=size+16
 if(!edge&&(x<0||x>W||y<62||y>H))return
 x=bound(x,w/2+6,W-w/2-6);y=bound(y,H<500?68:94,H-(opt.touch?80:43))
 if(markers.some(r=>Math.abs(r.x-x)<(w+r.w)/2+4&&Math.abs(r.y-y)<h))y+=h+4
 c.fillStyle=accent?'#ffcf67':'#0b233bee';c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,7);c.fill()
 c.fillStyle=accent?'#12233b':'#fff1d3';c.fillText(s,x,y+1)
 markers.push({q,x,y,w,h})
 }
 c.save()
 let id=quest()[1]
 if(here(schedule(id)))label(npc(id),(near?.id===id?'E  ':'◆  ')+T(names[id]),true,107,true)
 for(let q of cityNodes())label(q,(near?.kind===q.kind&&near.index===q.index?'E  ':'◇  ')+q.label,q.kind==='lantern',q.kind==='lantern'?99:q.kind==='door'?65:28,a.where!=='lane'||q.kind==='door')
 if(a.where!=='court')for(let n of residents())if(n.id<=7&&n.id!==id)label(n,T(names[n.id]),true,96)
 c.restore()
}
function mapView(){
 let a=town()
 show(L('حواير البريمي','Buraimi districts'),()=>'<canvas id=map width=740 height=250 style="position:static;width:100%;height:auto;border-radius:8px"></canvas><small>'+L('خريطة خيالية • اختر حيًا للدخول إلى شارعه','Fictional map • pick a district to enter its street')+'</small>'+menu(...route.map(i=>game.culture>=gates[i]?B(T(areas[i])+'<small>'+T(places[2*i])+' · '+T(places[2*i+1])+'</small>',()=>{if(i!==game.area)advance();transit('lane',i,0,0,0)},i===game.area?'primary':''):'<small>'+T(areas[i])+'　◆ '+gates[i]+'%</small>'),B(L('ملعب الحي','Local court'),()=>transit('court',game.area,0,0,0)),B(L('انتظر ساعتين','Wait 2 hours'),()=>{advance();explore()}),B(L('وين الشباب؟','Find friends'),addressBook),B(L('المهمة','Quest'),track)))
 let c=el('map').getContext('2d')
 c.fillStyle='#efdbb2';c.fillRect(0,0,740,250)
 for(let i=0;i<160;i++){c.fillStyle=['#e3c99f','#ebd0a8','#dfbd90'][i%3];c.fillRect(i*111%735,i*61%249,30+i%21,13+i%8)}
 let pts=[[72,163],[182,70],[311,147],[431,77],[554,160],[670,77]]
 c.lineJoin='round';c.beginPath();for(let [x,y] of pts)c.lineTo(x,y);c.lineWidth=30;c.strokeStyle='#fff1d3';c.stroke();c.strokeStyle='#b88559';c.lineWidth=3;c.setLineDash([7,9]);c.stroke();c.setLineDash([])
 route.forEach((i,j)=>{let [x,y]=pts[j];c.beginPath();c.arc(x,y,19,0,7);c.fillStyle=i===game.area?'#db5c28':game.culture>=gates[i]?'#12736c':'#887762';c.fill();c.fillStyle='white';c.font='bold 19px Arial';c.textAlign='center';c.fillText(j+1,x,y+7);c.fillStyle='#172941';c.font='bold 20px rim,Arial';c.fillText(T(areas[i]),x,y+(j%2?-31:47),130)})
}
function addressBook(){
 show(L('وين الشباب؟','Find friends'),()=>'<small>'+L('اليوم ','Day ')+game.day+'　'+game.hour+':00</small>'+menu(...names.slice(1).map((name,i)=>{let q=schedule(i+1);return B(T(name)+'<small>'+T(areas[q.area])+' · '+(q.where==='room'?T(places[q.room]):q.where==='lane'?L('الحارة','Street'):L('الملعب','Court'))+'</small>',()=>findFriend(i+1))})),phone)
}
function townMenu(){
 let a=town(),g=game
 show(destination(),()=>'<b>'+money(a.baisa)+'</b>　'+L('اليوم ','Day ')+g.day+'　'+g.hour+':00<small>'+L('أماكن زرتها ','Places visited ')+a.visits.length+'/12　'+L('أختام الحواير ','Stamps ')+a.tasks.length+'/6</small>'+menu(...cityNodes().map(q=>B(q.label,()=>guideTo(q),'primary')),B(L('خريطة الحواير','Map'),mapView),B(L('الأصدقاء','Friends'),addressBook),B(L('دفتر الحارة','Journal'),journal),B(L('العودة للملعب','Court'),()=>transit('court',g.area))))
}
function bikeArt(c,p){
 let dir=Math.cos(p.face)<0?-1:1
 c.save();c.scale(dir,1);c.lineCap='round'
 function stroke(line,col,w){c.strokeStyle=col;c.lineWidth=w;c.beginPath();line.forEach(([x,y])=>c.lineTo(x,y));c.stroke()}
 for(let x of [-20,20]){
 c.fillStyle='#24304242';c.beginPath();c.ellipse(x,1,14,3,0,0,7);c.fill()
 c.save();c.translate(x,-13);c.rotate(p.gait*.36*dir)
 c.beginPath();c.arc(0,0,12,0,7);c.lineWidth=3;c.strokeStyle='#25263b';c.stroke()
 for(let i=0;i<4;i++){c.rotate(Math.PI/4);stroke([[0,-11],[0,11]],'#ede8cf',.8)}
 c.restore()}
 stroke([[-20,-13],[-8,-28],[13,-27],[0,-11],[-20,-13]],'#ffbe4f',3)
 stroke([[0,-11],[-10,-33]],'#fab344',3);stroke([[20,-13],[10,-37],[6,-38]],'#213944',2.8)
 stroke([[-15,-33],[-6,-33]],'#212335',4)
 c.restore()
}
function travelFade(c){
 if(opt.still||t-travelAt>.34)return
 c.fillStyle='rgba(12,30,47,'+(1-(t-travelAt)/.34)*.84+')';c.fillRect(0,0,W,H)
}
