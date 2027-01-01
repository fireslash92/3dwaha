// Two people on one machine. The first has the usual keys, the second the arrows or a gamepad.
const P2={ArrowUp:'KeyW',ArrowDown:'KeyS',ArrowLeft:'KeyA',ArrowRight:'KeyD',ShiftRight:'ShiftLeft',Enter:'Space',Slash:'KeyE',Period:'KeyQ',Comma:'KeyF',KeyL:'KeyX',KeyK:'KeyG',KeyJ:'KeyJ',Numpad0:'Space',Numpad1:'KeyE',Numpad2:'KeyQ',Numpad3:'KeyF',Numpad5:'KeyX',Numpad6:'KeyG',NumpadEnter:'Space'}
let duoNow=null,keys2={},pad2={}
const duoPick={kind:'vs',n:1,hall:false,a:0,b:5,...read('duo')}
const duoTitle=()=>L('لاعبان على نفس الجهاز','Two players, one screen')
const padCount=()=>[...(navigator.getGamepads?.()||[])].filter(Boolean).length
function duoScreen(){
 const d=duoPick,set=(k,v)=>{d[k]=v;if(d.kind==='co'&&d.n<2)d.n=2;if(d.a===d.b)d[k==='b'?'a':'b']=starters.find(i=>i!==v);write('duo',d);duoScreen()}
 const row=(k,xs)=>'<div class="duoRow">'+xs.map(([v,l])=>B(l,()=>set(k,v),d[k]===v?'primary':'')).join('')+'</div>'
 const who=(k,n)=>'<div class="duoWho p'+n+'"><b>'+L('اللاعب ','Player ')+n+'</b><canvas id="duo'+n+'" width="256" height="300"></canvas>'+B('‹',()=>set(k,starters[(starters.indexOf(d[k])+5)%6]),'step')+'<span>'+athleteName(d[k])+'<small>'+T(styles[d[k]][0])+'</small></span>'+B('›',()=>set(k,starters[(starters.indexOf(d[k])+1)%6]),'step')+'</div>'
 const k=x=>'<kbd>'+x+'</kbd>',pads=padCount()
 show(duoTitle(),()=>'<div class="duoTop">'+row('kind',[['vs',L('ضد بعض','Against each other')],['co',L('فريق واحد','Same team')]])+row('n',(d.kind==='vs'?[1,2,3]:[2,3]).map(n=>[n,n+' × '+n]))+row('hall',[[false,L('الحارة','Street')],[true,L('الصالة','Indoor')]])+'</div>'+
 '<div class="duoPair">'+who('a',1)+who('b',2)+'</div>'+menu(B(L('ابدأ','Start'),duoStart,'primary wide duoGo'))+'<div class="duoKeys"><p>'+k('WASD')+' '+L('حركة','move')+' · '+k('Space')+' '+L('تسديد وصد','shoot, block')+' · '+k('E')+' '+L('تمرير','pass')+' · '+k('Q')+' '+L('مراوغة','cross')+' · '+k('F')+' '+L('دفاع','guard')+' · '+k('Shift')+' '+L('ركض','run')+' · '+k('G')+' '+L('مميزة','signature')+'</p><p>'+(pads?L('يد التحكم جاهزة للاعب الثاني، أو: ','A gamepad is ready for player 2, or: '):'')+k('↑ ↓ ← →')+' · '+k('Enter')+' '+L('تسديد وصد','shoot, block')+' · '+k('/')+' '+L('تمرير','pass')+' · '+k('.')+' '+L('مراوغة','cross')+' · '+k(',')+' '+L('دفاع','guard')+' · '+k('Shift')+' '+L('اليمين: ركض','right: run')+' · '+k('K')+' '+L('مميزة','signature')+'</p>'+(opt.touch&&!pads?'<small>'+L('على الجوال: الأول يلعب باللمس، والثاني يحتاج يد تحكم بلوتوث أو لوحة مفاتيح.','On a phone: player 1 uses touch, player 2 needs a Bluetooth gamepad or keyboard.')+'</small>':'')+'</div>',quick)
 for(const [id,i,f] of[[d.a,1,1.15],[d.b,2,1.95]]){const c=el('duo'+i).getContext('2d');c.translate(128,524);c.scale(4.6,4.6);drawPerson(c,{x:0,y:0,z:0,id,face:f,action:'idle',color:i===2&&d.kind==='vs'?'#b43742':kitColor(),number:({0:7,18:6,19:21,1:11,4:8,5:23})[id],speed:0,phase:.4,hand:1,has:false},.6)}
}
function duoStart(){
 const d=duoPick,rest=starters.filter(i=>i!==d.a&&i!==d.b),vs=d.kind==='vs'
 const solo=mode==='home'||quickOnly&&mode!=='explore';quickOnly=solo;activeEvent=-1
 duoNow={duo:d.kind,eligible:[],line:vs?[d.a,rest[0],rest[1],rest[2],rest[3]]:[d.a,d.b,...rest],...(vs?{line2:[d.b,rest[2],rest[3],rest[0],rest[1]],difficulty:1,skill:0}:{})}
 try{play(d.n,false,d.hall)}finally{duoNow=null}
 match.bench=[];keys2={};cam.ready=false
}
const duoK1=K=>{for(const k of['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftRight'])delete K[k];return K}
const duoK2=()=>({...keys2,...Object.fromEntries(Object.entries(pad2).filter(([,v])=>v))})
function duoFloor(c,m){
 for(const [p,col] of[[m.user,'#62ffdb'],[m.user2,'#ffb04c']]){const [u,v]=project(p.x,p.y);c.save();c.translate(u,v);c.strokeStyle=col;c.fillStyle=col+'30';c.lineWidth=4;c.beginPath();c.ellipse(0,0,31,17,0,0,7);c.fill();c.stroke();c.restore()}
}
function paintDuo(c,m){
 if(replay||m.entry)return
 for(const [p,col,n] of[[m.user,'#62ffdb','1'],[m.user2,'#ffb04c','2']]){
  const [x,y]=onScreen(p.x,p.y,(stage3D()?Stage3D.headOf(p):1.95+p.z)+.34),r=bound(cam.k*11,9,15),[fx,fy]=onScreen(p.x,p.y,0)
  c.save();c.fillStyle='#07182ad0';c.beginPath();c.arc(x,y,r+2.5,0,7);c.fill();c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#07182a';c.textAlign='center';c.textBaseline='middle';c.font='700 '+Math.round(r*1.35)+'px Arial';c.fillText(n,x,y+.5)
  if(p!==m.user){c.fillStyle='#13223b';c.fillRect(fx-20,fy+15,40,5);c.fillStyle=p.energy>.3?col:'#ff8250';c.fillRect(fx-19,fy+16,38*p.energy,3)}
  c.restore()
 }
}
function endDuo(m){
 const vs=m.duo==='vs',w=m.score[0]>m.score[1],s=(p,a)=>'<div><b>'+a+'</b><span>'+athleteName(p.id)+'</span><i>'+p.points+'</i><small>'+L('نقطة','points')+'</small></div>'
 const P=vs?[m.players[0],m.players[m.n]]:[m.players[0],m.players[1]]
 mode='result';const wins=read('duoWins')||[0,0];if(vs){wins[w?0:1]++;write('duoWins',wins)}
 const panel=()=>show(vs?L('فاز اللاعب ','Player ')+(w?1:2)+L('','  wins'):w?L('فزتوا سوا','You won together'):L('خسارة، مرة ثانية؟','So close. Again?'),()=>'<h2 dir=ltr>'+m.score.join(' — ')+'</h2><div class="duoEnd">'+s(P[0],L('اللاعب 1','Player 1'))+s(P[1],L('اللاعب 2','Player 2'))+'</div>'+(vs?'<p>'+L('المواجهات كلها: ','All-time: ')+'<bdi dir="ltr">'+wins.join(' – ')+'</bdi></p>':'')+
 menu(B(L('إعادة المباراة','Rematch'),duoStart,'primary'),B(L('تغيير الإعدادات','Change setup'),duoScreen),m.clip?B(L('لقطة المباراة','Top play'),()=>cinemaStart(m,panel),'topPlay'):'',B(L('خروج','Exit'),()=>quickOnly?home():explore(),'wide')),()=>quickOnly?home():explore())
 panel()
}
