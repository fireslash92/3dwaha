// What a defender needs to see: when to jump, when to reach, when to go up for the miss.
function defenseCue(m,p=m?.user){
 if(!p||!m.n||m.duel||m.arc||m.freeThrow||m.delay>0||replay)return null
 if(!m.owner){const s=m.tipSpot(p);return s?{kind:'tip',key:'Space',now:true,x:m.ball.x,y:m.ball.y,z:m.ball.z}:null}
 const q=m.owner,gap=dist(p,q);if(q.team===p.team||gap>3)return null
 const left=m.untilRelease(q)
 if(left>=0)return gap<2.3&&!p.z?{kind:'block',key:'Space',left,now:left>=.14&&left<=.52,q}:null
 return gap<1.5&&p.cool<=0&&!p.lock&&m.exposed(q)?{kind:'steal',key:'KeyF',now:true,x:m.ball.x,y:m.ball.y,z:m.ball.z}:null
}
function onScreen(x,y,z){if(stage3D())return Stage3D.at(x,y,z);const [a,d]=project(x,y,z);return [(a-cam.x)*cam.k+W/2,(d-cam.y)*cam.k+H/2]}
function paintDefense(c,m){
 if(!opt.meter||m.entry)return
 for(const p of m.user2?[m.user,m.user2]:[m.user])paintCue(c,defenseCue(m,p))
}
function paintCue(c,q){
 if(!q)return
 const [x,y]=q.q?onScreen(q.q.x,q.q.y,(stage3D()?Stage3D.headOf(q.q):1.95+q.q.z)+.3):onScreen(q.x,q.y,q.z),r=bound(cam.k*15,11,22)
 c.save();c.lineWidth=3;c.strokeStyle='#07182acc';c.beginPath();c.arc(x,y,r+2.5,0,7);c.stroke()
 c.strokeStyle=q.now?'#62ffb8':'#ffc45c'
 if(q.now){c.fillStyle='#62ffb83d';c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 c.beginPath();c.arc(x,y,r,0,7);c.stroke()
 // The outer ring shrinks onto the inner one at the best moment to leave the floor.
 if(q.kind==='block'){c.lineWidth=2.5;c.globalAlpha=.9;c.beginPath();c.arc(x,y,Math.max(3,r*(1+(q.left-.33)*3.4)),0,7);c.stroke()}
 if(q.kind!=='steal'){
  const s=q.kind==='tip'?L('اقفز!','Jump!'):q.now?L('صدّ!','Block!'):''
  if(s){c.globalAlpha=1;c.font='700 '+Math.round(r*.95)+'px rim,sans-serif';c.textAlign='center';c.lineWidth=5;c.strokeStyle='#07182ae0';c.strokeText(s,x,y-r-8);c.fillStyle='#c9ffe9';c.fillText(s,x,y-r-8)}
 }
 c.restore()
}
