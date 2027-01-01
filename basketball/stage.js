// Bridges the 2D game to the 3D stage. The simulation, menus and saves know nothing about it.
let lens=null
const stage3D=()=>Stage3D.S.on
async function bootStage(){
 const done=()=>{const b=el('boot');if(b){b.classList.add('gone');setTimeout(()=>b.remove(),700)}}
 try{
  const D=JSON.parse(el('assets3d').textContent),raw=atob(D.cast),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
  const bin=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const url=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,'data:image/webp;base64,'+v]))
  await document.fonts?.load('bold 40px rim','فوق السلة').catch(()=>{})
  await Stage3D.boot(el('world'),{man:D.man,bin,tex:url(D.tex),env:url(D.env)})
  useBall();el('assets3d').remove();cam.ready=false;resize()
 }catch(e){console.warn('3D stage unavailable, using the painted view',e);el('world').style.display='none'}
 done()
}
// Slow devices drop a quality step by themselves. The saved setting is not touched, and changing it starts over.
let relief=0,chosen=-1,lastFrame=0,slow=0
const gfxQ=()=>{if(chosen!==opt.quality){chosen=opt.quality;relief=0;slow=0}return Math.max(0,opt.quality-relief)}
function watchPace(){
 const now=performance.now(),d=now-lastFrame;lastFrame=now
 if(window.manual||document.hidden||d>400||!gfxQ())return
 slow=Math.max(0,slow+(d>30?1:-1.5));if(slow>75){relief++;slow=0;resize()}
}
// Point project() at the film camera so that every existing 2D marker lands on the right pixel.
function withLens(f){lens=(x,y,z)=>{const [a,b]=Stage3D.at(x,y,z);return [(a-W/2)/cam.k+cam.x,(b-H/2)/cam.k+cam.y]};try{return f()}finally{lens=null}}
const asCam=c=>{c.translate(W/2,H/2);c.scale(cam.k,cam.k);c.translate(-cam.x,-cam.y)}
function paint3D(dt,v){
 const {c,g,m,zone,room,lane,focus,b,net,playing}=v,hall=!!(venue&&m),time=replay?.view?.time??t,talk=page.startsWith('talk')
 el('world').style.visibility='visible'
 let people=v.people,fans=v.fans||[],shot=null,ring=null
 if(!replay?.clip&&!m?.entry&&mode!=='intro'&&mode!=='home'&&!talk&&!m?.outro)ring=focus
 if(mode==='home'){const wide=W/H,s=opt.en?-1:1;shot={x:wide<1?(opt.en?.1:1.9):1.4,y:wide<1?3.2:1.55,z:wide<1?-2:-3,pitch:wide<1?5:7,yaw:.50+(opt.still?0:.05*Math.sin(t*.13)),width:wide<1?3.6:9.8,fov:wide<1?40:30,dx:wide<1?0:s*.17}}
 if(mode==='intro'){const u=smooth((seq-.4)/5);shot={x:-3+7.6*u,y:4.4-3.0*u,z:-3+2.6*u,pitch:9+3*u,yaw:.95-.30*u,width:(W/H<1?.55:1)*(34-25.5*u),fov:28};if(seq>5.8){const q=smooth((seq-5.8)/1.7);shot.x+=2.4*q;shot.width+=3.2*q*(1-smooth((seq-8)/2));shot.x-=2.6*smooth((seq-8)/2);shot.y+=.55*q*(1-smooth((seq-8)/2))}}
 if(talk&&people.length>1){const [p,q]=people,near=W/H<1?3.6:4.6;const n=npc(+page.slice(4)),x=(g.hero.x+n.x)/2,y=(g.hero.y+n.y)/2,s=v.side,r=.541;const put=(o,d)=>({...o,x:x+Math.cos(r)*d,y:y-Math.sin(r)*d,face:0,vx:0,vy:0});people=[put(p,s*.52),put(q,-s*.52)];v.heads=new Map([[people[0],r-s*1.02],[people[1],r+s*1.02]]);shot={x,y:1.08,z:y,pitch:6,yaw:r,width:near,fov:W/H<1?38:26,near:.42};if(room){shot.pitch=10}}
 const under=m&&!replay&&(m.duel||m.arc||m.coach||m.duo||(!m.team&&!m.delay&&m.cutRun()))?q=>withLens(()=>{q.save();asCam(q);cutMarker(q,m);if(m.duel)duelFloor(q,m);if(m.arc)arcFloor(q,m);if(m.coach)coachFloor(q,m);if(m.duo)duoFloor(q,m);q.restore()}):null
 watchPace();Stage3D.frame({zone,venue:hall,room:room?town().room:0,area:g.area,hour:g.hour,weather:g.weather,culture:g.culture,restored:g.step>0||playing,still:opt.still,t:time,dt,cam,people,heads:v.heads,ball:b,net,focus:ring,
  energy:m?.n&&mode==='play'&&!m.entry?focus.energy:null,fans,under,shot:v.shot||shot,event:replay?replay.view?.event:m?.reaction,clock:replay?.view?.time??m?.t??0,hype:m?.entry?.85:m&&m.ball.mode==='shot'?.35:0})
 c.setTransform(scale,0,0,scale,0,0);c.clearRect(0,0,W,H);if(m?.outro)return
 withLens(()=>{
  c.save();asCam(c)
  paintFX(c,m)
  for(const p of people)if(p.power>0&&!opt.still){const [x,y]=project(p.x,p.y);c.fillStyle=p.team?'#ff9152':'#ffdc64';for(let i=0;i<9;i++)c.fillRect(x+Math.cos(t*5+i*2.44)*25,y-(i*12+t*68)%75,2,6)}
  if(lane&&town().bike===g.day){const [x,y]=project(g.hero.x,g.hero.y);c.save();c.translate(x,y);bikeArt(c,g.hero);c.restore()}
  c.restore()
  if(ring&&!m?.duo){const [x,y]=Stage3D.at(ring.x,ring.y,Stage3D.headOf(ring)+.26),s=bound(cam.k*7,5,11);c.fillStyle='#0b1c30a0';c.beginPath();c.moveTo(x-s*1.35,y-s*1.75);c.lineTo(x+s*1.35,y-s*1.75);c.lineTo(x,y+s*.35);c.fill();c.fillStyle='#62ffdb';c.beginPath();c.moveTo(x-s,y-s*1.5);c.lineTo(x+s,y-s*1.5);c.lineTo(x,y);c.fill()}
 })
 grade(c,hall,room)
 // A quick dip hides the walk back to the next possession, like a broadcast cut.
 if(m?.n&&!replay&&!m.entry&&!m.freeThrow){const since=m.t-(m.cut??-9),dip=Math.max(m.delay>0&&m.delay<.16&&!m.done?1-m.delay/.16:0,since<.24?1-since/.24:0);if(dip>0){c.fillStyle='rgba(8,18,32,'+(.9*dip).toFixed(3)+')';c.fillRect(0,0,W,H)}}
}
// Lens falloff only; colour comes from the lights.
function grade(c,hall,room){
 if(opt.quality<1)return
 const e=c.createRadialGradient(W*.5,H*.47,Math.min(W,H)*.42,W*.5,H*.5,Math.hypot(W,H)*.60);e.addColorStop(0,'#07142400');e.addColorStop(1,hall||room?'#050d1a96':'#0a142a66');c.fillStyle=e;c.fillRect(0,0,W,H)
}
function closure3D(c,m,dt){
 const s=m.outro,u=s.age,rise=smooth((u-2.1)/1.05),team=s.final?+!s.won:0,line=m.players.filter(p=>p.team===team),joy=s.final||s.won,people=[],heads=new Map,cx=0,cz=1.4,r=.35
 const put=(p,a,d,h=0)=>{const q={...p,x:cx+Math.cos(r)*a+Math.sin(r)*d,y:cz-Math.sin(r)*a+Math.cos(r)*d,vx:0,vy:0,speed:0,gait:0,has:false,power:0};people.push(q);heads.set(q,r+h);return q}
 line.slice(0,5).forEach((p,j)=>{const g=j===0?0:(j%2?-1:1)*Math.ceil(j/2),hop=joy&&j&&u>2.5?Math.max(0,Math.sin((u-2.5)*7+j))*.13:0;put({...p,phase:.5,z:hop,cupLift:s.final&&j===0?rise:null,action:s.final&&!j?'lift':joy?'cheer':'sad'},g*.92,j?-.35*Math.abs(g):.3,-g*.16)})
 for(let i=-3;i<=3;i++)if(i)put({id:24+i,number:20+i,phase:.4,z:0,color:i%2?line[0].color:null,action:joy?'cheer':'idle'},i*.98,-2.1+Math.abs(i)*.12)
 const g=game;paint3D(dt,{c,g,m,zone:'court',people,heads,focus:people[0],b:null,net:[0,0],playing:true,shot:{x:cx,y:1.28+.12*rise,z:cz,pitch:4,yaw:r+.10*Math.sin(u*.5),width:(W/H<1?3.6:7.4)-.9*smooth(u/3.2),fov:30}})
}
