let W,H,cam={x:0,y:-125,k:1},scale=1
function resize(){if(W!==innerWidth||H!==innerHeight)cam.ready=false;W=innerWidth;H=innerHeight;scale=Math.min(devicePixelRatio,[.65,.85,1.4,2][gfxQ()],2560/Math.max(W,H));if(canvas.width!==Math.floor(W*scale)||canvas.height!==Math.floor(H*scale)){canvas.width=W*scale;canvas.height=H*scale}Stage3D.resize(W,H,scale,gfxQ())}
const smooth=u=>(u=bound(u,0,1),u*u*(3-2*u))
function opening(){
 let p={...game.hero,color:game.color,x:7-4*(1-smooth((seq-2)/2.9)),y:0,face:.31,has:seq>5&&seq<6.7,speed:seq>2&&seq<4.9?2:0,bounce:.22+.74*smooth((seq-5)/.6),action:seq>5.95&&seq<7.4?'shoot':seq>8?'talk':'idle',phase:bound((seq-5.95)/1.3,0,1),z:.4*Math.sin(Math.PI*bound((seq-6.25)/.85,0,1))}
 let u=bound((seq-6.7)/1.12,0,1),v=bound((seq-7.82)/1.35,0,1)
 let b=seq<5?{x:11-3.55*smooth((seq-1.75)/3.25),y:0,z:.19}:u<1?{x:7.3+4.88*u,y:0,z:2.32+.75*u+7.4*u*(1-u)}:{x:12.18-2.98*v,y:1.2*v,z:Math.max(.19,3.07+1.75*v-7*v*v,.19+.59*Math.sin(Math.max(0,v-.79)*15))}
 return [p,b]
}
function paint(dt){
 let zone=mode==='explore'?town().where:'court',room=zone==='room',lane=zone==='lane';let c=ctx,g=game,m=match,focus=g.hero,people=[],fans=[],talkSide=1,b,net=[0,0],x=0,y=-60,span=1070,wide=W/H,playing=!!m
 if(m?.outro){
  if(stage3D()&&!m.outro.graduation){closure3D(c,m,dt);drawConfetti(c,m);return}
  el('world').style.visibility='hidden'
  c.setTransform(scale,0,0,scale,0,0);c.fillStyle='#102239';c.fillRect(0,0,W,H)
  drawClosure(c,m);return
 }
 if(m){
 let frame=replay&&cinemaFrame(replay);if(replay)replay.view=frame
 people=frame?frame.p:m.players;focus=frame?people[frame.i]:m.user;b=frame?frame.b:m.owner?null:m.ball;net=frame?frame.n:m.net
 let target=b||people.find(p=>p.has)||focus,A=project(focus.x,focus.y),D=project(target.x,target.y)
 x=(A[0]*.35+D[0]*.65);y=(A[1]*.35+D[1]*.65)-56
 let rim=(m.team? -496:496)
 span=Math.max(m.n?990:650,Math.abs(A[0]-D[0])*1.32+250)
 x=bound(x,-300,300)*.84+rim*.16;y=bound(y,-128,42);if(m.n&&wide>=1.3){span=Math.max(span,1150);x=bound(x,-202,202)}
 if(!m.n){x=bound(A[0]*.68+rim*.32,-470,460);span=Math.max(630,Math.abs(A[0]-rim)+200)}
 if((m.arc||m.duel)&&!replay){
  x=(A[0]+496)/2;y=(A[1]+161)/2-88;span=Math.max(570,Math.abs(A[0]-496)+210,Math.abs(A[1]-161)*1.85+280)
 }
 if(m.freeThrow){x=400*(m.team?-1:1);y=126*(m.team?-1:1)-58;span=670}
 if(wide<1&&m.n&&!m.freeThrow&&!replay){
  // Frame the active wings as well as the ball, leaving room for the touch controls.
  const wing=people.filter(p=>!p.team).map(p=>project(p.x,p.y)[0])
  const left=Math.min(...wing,D[0],rim),right=Math.max(...wing,D[0],rim)
  const width=Math.max(740,right-left+165)
  x=bound(x,right-width/2+75,left+width/2-75)
  span=width/.9
  y=A[1]*.4+D[1]*.6+24
 }
 if(!opt.still&&!replay&&!m.entry&&m.n&&!m.freeThrow&&wide>=1.3){
 const flight=b?.mode==='shot'?smooth(b.age/.55):0
 const side=b?.shooter?.dir||1
 const chase=flight*.39
 x+=((side*448)-x)*chase;y+=((side*138-65)-y)*chase
 span-=flight*105
 }
 if(!opt.still&&!m.freeThrow&&!replay&&!m.entry&&m.n){
  const [vx,vy]=project(target.vx||0,target.vy||0)
  const lead=b?.mode==='pass'?.11:b?0:.19
  x+=wide<1?bound(vx*lead,-17,17):bound(vx*lead,-64,64);y+=bound(vy*lead,-22,22)
  if(wide>=1)span+=smooth((Math.abs(vx)-115)/210)*80
 }
 
 if(m.duo&&!replay&&!m.freeThrow){
  // Both people stay in the picture, wherever the ball is.
  const q=project(m.user2.x,m.user2.y)[0],lo=Math.min(A[0],q,D[0]),hi=Math.max(A[0],q,D[0])
  span=Math.max(span,((hi-lo)*1.2+300)/(wide<1?.9:1));x=bound(x,hi+110+(hi-lo)*.1-span/2,lo-110-(hi-lo)*.1+span/2)
 }
 if(m.entry){
  people=runIn(m);focus=people[0]
  const f=people[m.entry<2.55?0:m.n],a=project(f.x,f.y)
  const zoom=smooth((m.entry-4.25)/1.45)
  const close=wide<1?360:490
  x=a[0]+(x-a[0])*zoom;y=a[1]-16+(y-a[1]+16)*zoom
  span=close+(span-close)*zoom
 }
 if(replay?.clip){[x,y,span]=cinemaView(replay,frame,wide)}else if(replay){x=D[0]*.65+A[0]*.35;span=690}
 }else if(mode==='intro'){
 let [p,ball]=opening();people=[p];focus=p;b=p.has?null:ball
 let u=smooth((seq-.6)/4.2),v=smooth((seq-5.8)/1.65),w=smooth((seq-8)/2)
 x=65+230*u+108*v-116*w;y=-448+495*u+17*v-20*w;span=1500-955*u-160*w
 }else if(mode==='home'){
 x=(opt.en?-92:92)+Math.sin(t*.15)*22;y=-295;span=wide<1?1060:1690;people=[{...g.hero,color:g.color,x:1,y:-2,face:1.0,bounce:.2+Math.abs(Math.sin(t*5))*.88}]
 }else{
 people=[g.hero,...residents()]
 let A=project(g.hero.x,g.hero.y);x=A[0];y=A[1]-48;span=820;if(room){x=0;y=-77;span=1060}else if(lane){span=1120;y=A[1]-132;x+=62;if(tourPin?.kind==="lantern"&&!opt.still){const go=smooth(1-dist(g.hero,tourPin)/9);span-=go*390;y+=go*76;x-=go*48}}
 if(page.startsWith('talk')){let n=npc(+page.slice(4)),B=project(n.x,n.y);x=(A[0]+B[0])/2;y=(A[1]+B[1])/2+6;span=435
 let side=A[0]>B[0]?1:-1;talkSide=side
 function pose(p,d){return {...p,x:(22*(x+d)+24*(y-6))/1192,y:(40*(y-6)-13*(x+d))/1192,face:d>0?2.95:.22,action:p.id?'talk':'idle',speed:0,has:false}}
 people=[pose(g.hero,side*40),pose(n,-side*40)]}
 }
 if(m?.nightRun?.coach>=0){
 const i=m.nightRun.coach
 people=people.concat([{id:trainees[i][1],number:trainees[i][2],x:4,y:-7.88,z:0,speed:0,face:1.74,color:g.color,phase:0,action:m.delay>0&&m.ball.shooter?.team===0?'cheer':'talk'}])
 }
 if(zone==='court'&&!page.startsWith('talk')&&(g.culture>15||venue&&m||streetFans(m))){fans=supporters(g,m);if(!stage3D())people=people.concat(fans)}
 function pos(p){if(film)return Stage3D.at(p.x,p.y,0);let [a,d]=project(p.x,p.y);return [(a-cam.x)*cam.k+W/2,(d-cam.y)*cam.k+H/2]}
 let k=Math.min(W/span,H/(span*.575))
 if(wide<1)k=W/(span*(room?.90:playing?.9:.78))
 k=Math.max(k,W/2600,playing&&wide<1?0:H/1500)
 let rate=m?.entry&&m.entry>5.5?1:opt.still||!cam.ready?1:1-Math.exp(-dt*(playing?5:3.6))
 if(m&&!replay&&!m.entry&&!opt.still)rate=Math.max(rate,1-Math.exp(-dt*(5+6*smooth((Math.abs(x-cam.x)-90)/285))))
 cam.ready=true;cam.x+=(x-cam.x)*rate;cam.y+=(y-cam.y)*rate;cam.k+=(k-cam.k)*rate
 const film=stage3D();if(film)paint3D(dt,{c,g,m,zone,room,lane,focus,people,fans,b,net,playing,side:talkSide});else{
 c.setTransform(scale,0,0,scale,0,0);c.fillStyle='#e3b47b';c.fillRect(0,0,W,H)
 c.save();c.translate(W/2,H/2);c.scale(cam.k,cam.k);c.translate(-cam.x,-cam.y)
 if(room)drawRoom(c,t,g.hour,town().room);else if(lane)drawStreet(c,t,g.hour,g.weather,g.culture,g.area);else gameCourt(c,t,g,playing);
 if(zone==="court"&&!(venue&&m)&&g.academy)academyCourt(c,g.academy)
 if(!room&&!page.startsWith('talk'))floorLight(c,people,g.hour,g.weather,!!(venue&&m))
 cutMarker(c,m)
 if(zone==="court"&&!venue&&!page.startsWith("talk"))relayCourt(c,m,g)
 if(m?.coach&&!replay)coachFloor(c,m)
 if(m?.duo&&!replay)duoFloor(c,m)
 if(m?.duel&&!replay)duelFloor(c,m)
 if(m?.arc&&!replay)arcFloor(c,m)
 paintFX(c,m)
 let list=people.map(p=>{let [a,d]=project(p.x,p.y);return [d,()=>{
 c.save();c.translate(a,d)
 if(!replay?.clip&&p===focus&&!m?.entry&&mode!=='intro'&&mode!=='home'){
 c.beginPath();c.ellipse(0,0,23,11,0,0,7);c.lineWidth=3;c.strokeStyle='#72ffdc';c.stroke()
 c.fillStyle='#72ffdc';c.beginPath();c.moveTo(-6,-107);c.lineTo(6,-107);c.lineTo(0,-98);c.fill()
 }
 if(p.power>0){c.strokeStyle=p.team?'#ff9152':'#ffdc64';c.lineWidth=2.8;c.beginPath();c.ellipse(0,0,29,14,0,0,7);c.stroke()
 if(!opt.still)for(let i=0;i<9;i++){c.fillStyle=c.strokeStyle;c.fillRect(Math.cos(t*5+i*2.44)*25,-(i*12+t*68)%75,2,6)}}if(lane&&p===g.hero&&town().bike===g.day){drawPerson(c,{...p,action:'sit',z:.13},t);bikeArt(c,p)}else drawPerson(c,p,replay?.view?.time??t);c.restore()
 }]})
 const inRim=b&&b.z>2.3&&Math.hypot(Math.abs(b.x)-12.4,b.y)<.38
 if(zone==='court')for(let i of [-1,1])list.push([i*189,()=>hoop(c,i,net[i>0?1:0],inRim&&i*b.x>0?()=>drawBall(c,...project(b.x,b.y,b.z),7,b.angle||0):null)])
 if(b){let [a,d]=project(b.x,b.y);c.fillStyle='#1a193b55';c.beginPath();c.ellipse(a,d,8,4,0,0,7);c.fill();if(!inRim)list.push([d+21,()=>drawBall(c,a,d-b.z*40,7,b.angle||t*7)])}
 list.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]())
 c.restore()
 if(!room&&!(venue&&m))courtAir(c,g.hour,g.weather)
 }
 if(mode==='explore'&&!page){c.save();cityLabels(c,pos);c.restore()}
 if(!film&&m?.n&&mode==='play'&&!m.entry&&m.owner===focus&&!m.freeThrow){
  const r=Math.hypot(focus.x-12.4*focus.dir,focus.y),arc=r>=6.75||Math.abs(focus.y)>6.6
  const [sx,sy]=pos(focus)
  c.save();c.translate(sx,sy);c.scale(cam.k,cam.k)
  c.lineWidth=2;c.strokeStyle=arc?'#ffe193':'#7dfbe2'
  c.beginPath();c.ellipse(0,0,28,14,0,Math.PI*.1,Math.PI*.1+Math.PI*1.8*focus.energy);c.stroke()
  c.restore()
 }
 if(m&&mode==='play'){paintDefense(c,m);if(m.duo)paintDuo(c,m)}
 if(m&&opt.meter&&m.meter>=0){
 let [a,d]=pos(focus);a=bound(a-54,10,W-120);d=Math.max(78,d-118*cam.k)
 c.fillStyle='#0b172a';c.fillRect(a-3,d-3,114,16);c.fillStyle='#f5c269';c.fillRect(a,d,108,10);c.fillStyle='#088665';let width=match.o.assist?32:18;c.fillRect(a+78-width/2,d,width,10);c.fillStyle="#72ffce";c.fillRect(a+75,d,6,10);c.fillStyle='white';c.fillRect(a+106*m.meter,d-4,4,18)
 }
 if(m&&!replay&&!m.entry){
 let [a,d]=pos(focus)
 if(m.youth){
 const label=T(trainees[focus.slot][0])
 c.save();c.fillStyle='#0a233ae8';c.beginPath();c.roundRect(a-25,d+20,50,20,5);c.fill();c.fillStyle='#fff3cf';c.textAlign='center';c.font='bold 12px sans-serif';c.fillText(label,a,d+34);c.restore()
 }
 c.fillStyle='#13223b';c.fillRect(a-20,d+15,40,5);c.fillStyle=focus.energy>.3?'#6df2c7':'#ff8250';c.fillRect(a-19,d+16,38*focus.energy,3)
 }
 filmBars(c)
 if(mode==='explore')travelFade(c);if(mode==='intro'){c.fillStyle='#091626';c.fillRect(0,0,W,H*.075);c.fillRect(0,H*.925,W,H*.075)}
}

// The open cutter and the lane to the rim.
function cutMarker(c,m){
 if(m&&!replay&&!m.team&&!m.delay&&m.cutRun()){
  const h=m.link,[u,v]=project(h.from.x,h.from.y),[a,b]=project(11.42,h.side*1.14)
  const clear=m.lane(h.to,h.from)>1.07&&m.passTarget(h.to,'lead')===h.from
  c.save();c.globalAlpha=Math.min(1,(1.85-m.t+h.at)*4);c.strokeStyle=clear?'#71ffe1':'#ffbf69';c.lineWidth=3
  c.beginPath();c.ellipse(u,v,26,14,0,0,Math.PI*2);c.stroke()
  if(Math.hypot(a-u,b-v)>56){
   c.translate(u,v);c.rotate(Math.atan2(b-v,a-u));c.setLineDash([7,7]);c.lineDashOffset=opt.still?0:-m.t*32
   c.beginPath();c.moveTo(29,0);c.lineTo(Math.hypot(a-u,b-v),0);c.stroke()
  }
  c.restore()
 }
}
