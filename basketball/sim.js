// Court measurements in metres. All input edges, clocks and motion live at 120 Hz.
class Match {
 constructor(opts={}){
  this.o={n:3,seconds:90,difficulty:1,target:9,skill:0,assist:true,roster:[],color:'#167c84',weather:0,notify(){},sfx(){},...opts};
  const o=this.o;
  this.n=o.n; this.practice=!o.n;
  this.time=this.practice?Infinity:o.seconds||90;
  this.freeThrow=false;this.zone=false;this.perfect=0;this.shotFeedback=null;this.screen=null;
  this.score=[0,0]; this.net=[0,0]; this.clock=18; this.t=0;
  this.stats=[0,1].map(()=>({shots:0,made:0,passes:0,assists:0,steals:0,rebounds:0,blocks:0,fouls:0}));
  this.players=[]; this.keys={};this.tactic=0;this.meter=-1;this.done=false;this.delay=0;
  this.ball={x:0,y:0,z:1,vx:0,vy:0,vz:0,mode:'held',angle:0};
  for(let team=0;team<(this.practice?1:2);team++){
   for(let slot=0;slot<Math.max(1,this.n);slot++){
    const id=team?(o.rival??2)===1&&slot===0?1:[o.rival??2,8,9,10,11][slot]:[0,...(o.roster||[]).filter(i=>i!==0)][slot]??[0,1,5,4,12][slot];
    this.players.push({id,team,slot,dir:team?-1:1,x:0,y:0,z:0,vx:0,vy:0,speed:0,face:0,action:'idle',phase:0,energy:1,power:0,rest:0,hand:1,has:false,bounce:1,
     blocks:0,takeaways:0,seconds:0,completed:0,assists:0,boards:0,level:team?0:(o.levels?.[id]||0),number:team?[7,11,23,8,33][slot]:({0:7,18:6,19:21,1:11,5:23,4:8,12:33})[id],color:team?'#b43742':o.color,gait:0,beat:0,cool:0,lock:0,guard:0,think:0,wait:0,points:0});
   }
  }
  this.bench=[];this.pending=null;this.autoRelief=false;this.changes=[];
  if(this.n>=2)for(const id of new Set(o.eligible||[])){
   if(![1,4,5,18,19].includes(id)||this.players.some(p=>p.id===id))continue;
   this.bench.push({...this.players[0],id,slot:-1,number:({18:6,19:21,1:11,4:8,5:23})[id],level:o.levels?.[id]||0});
  }
  this.start(0,true);
 }
 static dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
 static clamp(x,m,M){return Math.max(m,Math.min(M,x))}
 static angle(x,y){return Math.atan2(13*x+22*y,40*x-24*y)}
 near(p,list){return list.reduce((a,b)=>!a||Match.dist(a,p)>Match.dist(b,p)?b:a,null)}
 participants(){return this.players.filter(p=>!p.team).concat(this.bench)}
 recommend(){
  if(!this.bench.length)return null;
  const tired=this.players.slice(1,this.n).sort((a,b)=>a.energy-b.energy)[0];
  const fresh=[...this.bench].sort((a,b)=>b.energy-a.energy)[0];
  return tired.energy<.45&&fresh.energy-tired.energy>.24?{out:tired.id,in:fresh.id}:null;
 }
 requestSub(out,id){
  if(this.done||!this.players.slice(1,this.n).some(p=>p.id===out)||!this.bench.some(p=>p.id===id))return false;
  this.pending={out,in:id};return true;
 }
 applySub(){
  const change=this.pending||(this.autoRelief&&this.recommend());
  this.pending=null;
  if(!change)return;
  const i=this.players.slice(0,this.n).findIndex(p=>p.id===change.out);
  const j=this.bench.findIndex(p=>p.id===change.in);
  if(i<1||j<0)return;
  const out=this.players[i],enter=this.bench[j];
  out.has=false;out.power=0;out.slot=-1;
  enter.slot=i;enter.phase=0;enter.tx=enter.ty=undefined;
  this.players[i]=enter;this.bench[j]=out;
  this.changes.push({...change,at:this.players[0].seconds});
  this.o.notify('تبديل  •  خروج '+out.number+'  دخول '+enter.number,'Sub  •  #'+out.number+' off, #'+enter.number+' on');
 }
 start(team,initial=false){
  if(!initial)this.applySub();
  this.freeThrow=false;
  for(let p of this.players){
   p.x=(team?-1:1)*(this.practice?8.2:(p.team===team?[initial?6:1,8,9,3,4]:[initial?9:6,9,10,6,7])[p.slot]);
   p.y=[0,-4,4,5.8,-5.8][p.slot];
   p.vx=p.vy=p.speed=p.z=p.wait=p.lock=p.cool=p.think=p.guard=0;
   p.face=Match.angle(p.dir,0);p.action='idle';p.energy=Math.min(1,p.energy+.025);
  }
  this.user=this.players[0]; this.clock=18;this.delay=0;
  this.give(this.players[team*this.n],false);this.attach();
 }
 act(p,name,time){p.action=name;p.length=p.lock=time;p.phase=0}
 give(p,animate=true){
  this.link=null;
  if(this.owner)this.owner.has=false;
  this.screen=null;this.owner=p;p.has=true;p.wait=0;p.think=0;
  if(!p.team)this.user=p;
  if(this.team!==p.team)this.clock=18;
  this.team=p.team;this.meter=-1;this.ball.mode='held';this.ball.target=null;
  if(animate&&!p.lock)this.act(p,'catch',.17);
 }
 attach(){
  const p=this.owner,b=this.ball;
  let [u,v]=typeof personBall==='function'?personBall(p):[0,0];
  b.z=p.z+(['shoot','layup','dunk'].includes(p.action)?1.3+Math.min(1,p.phase*2)*.83:p.bounce);
  if(typeof personBall!=='function')v=-40*b.z;
  b.x=p.x+(22*u+24*(v+40*b.z))/1192;
  b.y=p.y+(-13*u+40*(v+40*b.z))/1192;
  b.angle=this.t*6;
 }
 launch(p,mode){
  this.attach();p.has=false;this.owner=null;this.meter=-1;
  Object.assign(this.ball,{mode,age:0,last:p,shooter:p,hit:false,bank:false});
 }
 shoot(p,timing){
  if(p.lock>.01){this.meter=-1;return;}
  const d=Math.hypot(12.4*p.dir-p.x,p.y);
  p.quality=timing;
  this.act(p,d<1.05||d<1.65&&p.energy>.23&&(p.speed>3||p.id===5)?'dunk':d<2.25?'layup':'shoot',.67);
  this.meter=-1;
 }
 release(p){
  const b=this.ball,o=this.o,d=Math.hypot(12.4*p.dir-p.x,p.y);
  const feed=this.link;
  this.launch(p,'shot');
  this.ball.helper=feed&&feed.to===p&&this.t-feed.at<=2.4&&!this.freeThrow?feed.from:null;
  const green=Math.abs(p.quality-.72)<(!p.team&&o.assist?.155:.082);
  this.shotFeedback={timing:p.quality,d,perfect:green,pressure:0,team:p.team};
  this.perfect=!p.team&&green?1.25:0;
  let pressure=0;
  for(const q of this.players)if(q.team!==p.team){
   const gap=Match.dist(p,q);
   pressure=Math.max(pressure,Math.max(0,1-gap/2.25)*(q.action==='block'?1.6:1));
   this.shotFeedback.pressure=Math.min(pressure,1);
   if(q.action==='block'&&gap<1.22&&q.z>.3&&q.z>p.z-.04&&(q.x-p.x)*p.dir>0&&Math.abs(p.y-q.y)<.9){
    b.mode='loose';b.last=q;b.vx=-4*p.dir;b.vy=Match.clamp((p.y-q.y)*3+q.vy*.25,-3,3);b.vz=-.4;q.blocks++;this.stats[q.team].blocks++;
    o.sfx('block');o.notify('صدّ قوي!','Blocked!');return;
   }
  }
  this.stats[p.team].shots++;
  b.value=this.freeThrow?1:d>=6.75||Math.abs(p.y)>6.6?3:2;
  const error=Math.max(0,Math.abs(.72-p.quality)-(green?.1:0));
  let spread=.025+error*(.78+d*.076)+pressure*.33+Math.max(0,d-7)*.1+(1-p.energy)*.16;
  if(!p.team)spread*=Math.max(.6,1-(o.skill||0)*.028-(o.assist?.15:0));
  if(p.power>0&&(p.id===0||p.id===2&&d>=6.75))spread*=.76;
  if(p.junior)spread*=1-.08*p.level;
  if(p.id===4)spread*=1-.045*p.level;
  if(d<2.25)spread*=.62;
  if(p.action==='dunk')spread*=.35;
  const a=Math.random()*6.283,r=spread*(.64+Math.random()*.62);
  let x=12.4*p.dir+r*Math.cos(a),y=r*Math.sin(a);
  const flight=p.action==='dunk'?.21:.57+Math.min(d*.071,1.43);
  // Mirror the target off the board for angled layups.
  if(p.action==='layup'&&Math.abs(p.y)>.85&&p.x*p.dir<12.35){x=13.56*p.dir;b.bank=true}
  b.vx=(x-b.x)/flight;b.vy=(y-b.y)/flight;
  b.vz=(3.05-b.z)/flight+4.905*flight;
  if(!p.team&&green)o.notify('توقيت ممتاز!','Perfect release!');
  p.energy=Math.max(0,p.energy-.045);
 }
 // Distance to a defender's predicted position at the time the pass crosses the lane.
 lane(p,a){
  const dx=a.x-p.x,dy=a.y-p.y,l2=dx*dx+dy*dy||1;
  let clear=5;
  for(const q of this.players)if(q.team!==p.team){
   const f=((q.x-p.x)*dx+(q.y-p.y)*dy)/l2;
   if(f<.06||f>1)continue;
   const t=Math.min(.26,f*(.14+Math.sqrt(l2)/16));
   clear=Math.min(clear,Math.hypot(q.x+q.vx*t-p.x-f*dx,q.y+q.vy*t-p.y-f*dy));
  }
  return clear;
 }
 passTarget(p,kind,ix=0,iy=0){
  let best=-Infinity,q;
  for(let a of this.players)if(a.team===p.team&&a!==p){
   const d=Match.dist(a,p)||1;
   const clearance=this.lane(p,a);
   if(p.team&&clearance<.85)continue;
   const space=Match.dist(a,this.near(a,this.players.filter(w=>w.team!==p.team)));
   const cut=p.team?Math.min(3,space)*.74-Math.hypot(12.4*p.dir-a.x,a.y)*.16:0;
   const bonus=this.cutRun()?.from===a&&clearance>1.07&&!ix&&!iy&&space>1.1?4:0;
   const s=cut+bonus+Math.min(2,clearance)*(kind==="lob"?.7:1.6)+((a.x-p.x)*ix+(a.y-p.y)*iy)/d*6+a.x*p.dir*.32+Math.min(4,Match.dist(a,this.near(a,this.players.filter(w=>w.team!==p.team))))-.16*d;
   if(s>best){best=s;q=a}
  }
  return q;
 }
 pass(p,kind,ix=0,iy=0){
  if(p.lock>0)return;
  const q=this.passTarget(p,kind,ix,iy);
  if(!q)return;
  const leadCut=kind==='lead'&&this.cutRun()?.from===q;
  this.launch(p,'pass');this.act(p,'pass',.31);this.stats[p.team].passes++;this.o.sfx('pass');
  const b=this.ball,T=leadCut?.105+Match.dist(p,q)/20:.14+Match.dist(p,q)/16;
  b.target=q;b.kind=kind;
  b.vx=(q.x-b.x)/T+q.vx*.53;b.vy=(q.y-b.y)/T+q.vy*.53;
  b.vz=kind==='bounce'?(.12-b.z)/(.56*T)+4.905*.56*T:(1.24-b.z)/T+4.905*T+(kind==='lob'?2:leadCut?1.1:0);
 }
 steal(p,q){
  if(p.cool>0||p.lock>0||!q)return;
  p.cool=1.22;this.act(p,'steal',.35);p.energy=Math.max(0,p.energy-.075);
  if(Match.dist(p,q)>1.36||q.guard>0||q.wait<.38)return;
  if(Math.random()<(p.id===1?.68:p.id===18?.61+.04*p.level:.48)){
   this.give(p);p.takeaways++;this.stats[p.team].steals++;this.o.sfx('squeak');this.o.notify('قطع الكرة!','Steal!');
  }else if(Math.random()<.35){
   this.stats[p.team].fouls++;
   this.foulShot(q);
  }
 }
 // One dead-ball free throw, followed by a change of possession.
 foulShot(shooter){
  this.freeThrow=true;this.stripeTime=0;this.screen=null;
  this.o.sfx('whistle');
  this.o.notify(shooter.team?'خطأ • رمية حرة للخصم':'رمية حرة • اضغط ثم أفلت',shooter.team?'Foul • Rival free throw':'Free throw • Hold and release');
  let i=0;
  for(const a of this.players){
   a.action='idle';a.z=a.speed=a.vx=a.vy=a.phase=a.lock=a.guard=a.think=0;
   if(a===shooter){a.x=8.2*a.dir;a.y=0}
   else{a.x=(11.7-Math.floor(i/2)*1.28)*shooter.dir;a.y=i++%2?-2.85:2.85}
   a.face=Match.angle(12.4*shooter.dir-a.x,-a.y);
  }
  this.give(shooter,false);this.attach();
 }
 stripe(dt,K){
  this.stripeTime+=dt;
  const p=this.owner;
  for(const a of this.players)this.animate(a,dt);
  if(this.owner){
   if(!p.lock){
    if(p.team){
     if(this.stripeTime>.94)this.shoot(p,.72+(Math.random()-.5)*.46);
    }else if(this.stripeTime>4)this.shoot(p,this.meter<0?.48:this.meter);
    else if(K.Space)this.meter=Math.min(1,Math.max(0,this.meter)+dt*1.35);
    else if(this.meter>=0)this.shoot(p,this.meter);
   }
   this.attach();
  }else{
   this.loose(dt);
   if(this.delay>0)this.freeThrow=false;
  }
  this.keys={...K};
 }
 drive(p,x,y,pace,dt,look){
  if(this.freeThrow)return;
  const norm=Math.hypot(x,y)||1;
  let s=pace*(p.power>0?(p.id===1?1.18:p.id===4?1.1:p.id===0||p.id===5||p.id===2?1:1.07):1)*Math.min(1,norm)*(.81+.19*p.energy)*(p.id===1?1.045+.015*p.level:1);
  if(['shoot','dunk','layup'].includes(p.action))s=0;
  const k=Math.min(1,dt*(this.o.weather===3?10:16));
  p.vx+=(x/norm*s-p.vx)*k;p.vy+=(y/norm*s-p.vy)*k;
  p.speed=Math.hypot(p.vx,p.vy);
  p.gait+=dt*p.speed*3.18;
  p.energy=Match.clamp(p.energy+(p.junior?.004*p.level*dt:0)+(p.id===19&&p.speed>5.15?.009+.005*p.level:0)*dt+(p.speed>5.15?-(this.o.weather===2?.065:.048):p.speed>3?-.009:.024)*dt,0,1);
  p.x+=p.vx*dt;p.y+=p.vy*dt;
  let to=look?Match.angle(look.x-p.x,look.y-p.y):p.speed>.4?Match.angle(p.vx,p.vy):p.face;
  if(['shoot','layup','dunk'].includes(p.action))to=Match.angle(p.dir*12.4-p.x,-p.y);
  const delta=Math.atan2(Math.sin(to-p.face),Math.cos(to-p.face));
  if(Math.abs(delta)>.016)p.face+=Match.clamp(delta*(1-Math.exp(-dt*23)),-dt*11,dt*11);
 }
 activate(p){
  if(p.rest>0||p.energy<.18||this.freeThrow)return false
  p.rest=16;p.power=3.2;p.energy-=.1
  if(p.id===4)p.guard=1.12
  if(!p.team){this.o.sfx('squeak');this.o.notify(['عين الصقر','البرق','القناص','ثبات','المراوغ','الجدار'][p.id]||'ثبات',['Hawk eye','Lightning','Sharpshooter','Balance','Handles','Wall'][p.id]||'Balance')}
  return true
 }
 control(p,dt,K,hit){
  if(hit('KeyG'))this.activate(p)
  const sx=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),sy=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0);
  let x=22*sx+24*sy,y=40*sy-13*sx,l=Math.hypot(x,y)||1;x/=l;y/=l;
  const guard=this.team===1&&K.KeyF;
  if(hit('Tab')){this.screen=null;this.tactic=(this.tactic+1)%4;this.o.notify(['توازن','انتشار','اختراق','حاجز وانطلاق'][this.tactic],['Balanced','Spread','Cut','Pick & roll'][this.tactic])}
  if(hit('KeyV')){
   this.zone=!this.zone;
   this.o.notify(this.zone?'دفاع المنطقة':'رجل لرجل',this.zone?'Zone defense':'Man to man');
   for(const a of this.players)if(!a.team)a.think=0;
  }
  if(p.has){
   if(hit('KeyL')&&!p.lock&&p.guard<=0&&p.energy>.09&&this.meter<0){
    this.act(p,'hesitate',.52);p.guard=.78;p.energy-=.055;this.o.sfx('squeak')
   }
   if(hit('KeyJ')&&!p.lock&&p.guard<=0&&p.energy>.12&&this.meter<0){
    this.act(p,'stepback',.39);p.guard=.83;p.energy-=.085;this.o.sfx('squeak')
   }
   if(p.action==='hesitate'&&p.phase>.46&&p.lock&&hit('KeyQ')&&p.energy>.12){
    p.hand*=-1;p.energy-=.08;p.guard=.56;this.act(p,'cross',.33);
    p.burstUntil=this.t+.34;this.o.sfx('squeak')
   }
   if(!p.lock&&(hit('KeyQ')||hit('KeyR')||hit('KeyC'))&&p.guard<=0){
    p.hand*=-1;p.guard=p.id===4?(p.power>0?1.25:.92):.74;if(K.KeyC){p.beat=.5;this.act(p,'behind',.47)}else this.act(p,K.KeyQ?'cross':'spin',K.KeyQ?.31:.46);this.o.sfx('squeak');
   }
   if(hit('KeyE')||hit('KeyZ')||hit('KeyX'))this.pass(p,K.KeyZ?'bounce':K.KeyX?'lob':'lead',x,y);
   if(K.Space&&p.has&&!p.lock){
    if(this.meter<0)this.meter=0;
    this.meter=Math.min(1,this.meter+dt*1.35);
   }
   if(this.meter>=0&&!K.Space&&p.has)this.shoot(p,this.meter);
  }else{
   if(hit('KeyE')&&this.team===1)this.user=this.near(this.ball,this.players.filter(q=>q.team===0&&q!==p))||p;
   if(hit('Space')&&!p.lock)this.act(p,this.owner?'block':'rebound',.6);
   if(hit('KeyF')&&this.team===1)this.steal(p,this.owner);
   if(guard&&!p.lock)p.action='defend';
  }
  let s=guard?4.2:K.ShiftLeft||K.ShiftRight||p.action==='spin'?7.45:5.06;
  if(p.action==='hesitate')s=p.phase<.42?.6:8.4
  if(p.action==='cross'&&p.has&&p.burstUntil>this.t){
   const side=p.hand,forward=x||y?x:.78,lateral=x||y?y:side*.63;
   this.drive(p,forward,lateral,8.9,dt,{x:12.4*p.dir,y:0});return
  }
  if(p.action==='stepback'){
   const dx=p.x-12.4*p.dir,dy=p.y,d=Math.hypot(dx,dy)||1;
   this.drive(p,dx/d,dy/d,6.35*Math.sin(Math.PI*p.phase),dt,{x:12.4*p.dir,y:0});return
  }
  this.drive(p,x,y,s,dt,guard?this.ball:null);
 }
 cutRun(){
  const h=this.link;
  return this.n===3&&h&&this.owner===h.to&&this.t-h.at<1.85&&h.to.x*h.to.dir>1&&
   (h.to.team||this.tactic===0)&&h.from.energy>.18?h:null;
 }
 ai(p,dt){
  const dir=p.dir,q=this.owner,b=this.ball,level=p.team?this.o.difficulty:1;
  const d=Math.hypot(12.4*dir-p.x,p.y);
  const style=p.team?this.club:0
  let x=p.x,y=p.y,s=5.2,look=null;
  if(p.has){
   const defender=this.near(p,this.players.filter(a=>a.team!==p.team)),gap=Match.dist(p,defender);
   const wing=p.slot%2?1:-1;
   x=dir*10.72;y=d>4?wing*1.45:0;s=6;
   if(p.id===2&&d>6.75&&d<9&&p.wait>.5&&!p.rest){this.activate(p);if(gap>1.8&&!p.lock)this.shoot(p,.72+(Math.random()-.5)*.44)}
   if(!p.lock&&p.think<=0){
    p.think=.48-.12*level;
    const outlet=gap<1.65&&p.wait>.47&&d>2.3&&this.clock>2&&this.time>2&&this.players.some(a=>a!==p&&a.team===p.team&&this.lane(p,a)>1.1&&Match.dist(a,this.near(a,this.players.filter(w=>w.team!==p.team)))>2.1&&Math.hypot(a.x-12.4*dir,a.y)<d+1);
    if(outlet)this.pass(p,'lead');
    else if(this.clock<1.2||this.time<1||p.wait>.68&&((d<(style===3?8.2:p.id===8?7.45:4.7)&&gap>1.55)||d<1.9||p.wait>3.65)){
     this.shoot(p,.72+(Math.random()-.5)*.53);
    }else if(this.n>1&&p.wait>(style===4?.55:1.04)&&gap<(style===4?4:2.75)&&Math.random()<(style===4?.84:.43))this.pass(p,'lead');
    else if(gap<1.5&&p.guard<=0){p.hand*=-1;this.act(p,'cross',.27);p.guard=.85}
   }
   if(p.guard>0)y+=p.hand*2;
  }else if(!q){
   const target=b.mode==='pass'&&p===b.target;
   x=b.x+b.vx*.22;y=b.y+b.vy*.22;s=target?4:6.1;
   if(this.n===3&&b.mode==='pass'&&b.target&&!target){
    const mark=this.players[(1-p.team)*3+p.slot];
    if(p.team===b.target.team){
     x=p.x;y=p.y;s=0;look=b;
    }else if(mark!==b.target&&Math.hypot(x-p.x,y-p.y)>1.65){
     x=mark.x-dir*1.3;y=mark.y*.93;look=b;s=5.1;
    }
   }
   if(b.mode==='shot'&&!b.hit){x=(12.4-(p.slot+.6)*.58)*b.shooter.dir;y=p.slot%2?1.4:-1.4}
   if(!p.lock&&b.z<2.9&&b.z>1.8&&b.vz<0&&Match.dist(p,b)<1.6)this.act(p,'rebound',.51);
  }else if(q.team===p.team){
   let idx=(p.slot-q.slot+this.n)%this.n;
   const tactic=p.team?([0,2,3,1,1,0][style]||0):this.tactic;
   x=dir*Math.min(11.7,q.x*dir+([0,3,2,-4,-3][idx])+(tactic===2?2:0));
   y=[0,-4,4,-5,5][idx]*(tactic===1?1.24:1);
   if(tactic!==1&&Math.sin(this.t*1.45+p.slot*3)>.44&&q.x*dir>4){x=11.48*dir;y*=.38}
   // In balanced offense, give the ball carrier one cutter and keep the other wing clear.
   if(!tactic&&!p.team&&this.n>1&&q.x>3){
    const allies=this.players.slice(0,this.n).filter(a=>a!==q);
    const score=a=>a.energy*2+(a.id===5?.9:a.id===1?.4:0)-Math.abs(11-a.x)*.08;
    const cutter=allies.reduce((a,b)=>score(a)>=score(b)?a:b);
    if(p===cutter&&p.energy>.32&&this.lane(q,{x:11,y:1.6*Math.sign(p.y||1)})>1){
     x=11.2;y=1.6*Math.sign(p.y||1);
    }else{
     x=p.id===4?6.85:7.8;y=(idx%2?-1:1)*(idx>2?3.6:5.25);
    }
   }
   // Screen just off the on-ball defender's shoulder, then turn toward the basket.
   if(tactic===3&&idx===1){
    if(!this.screen||this.t-this.screen.began>4.1){
     const mark=this.near(q,this.players.filter(a=>a.team!==q.team));
     this.screen={began:this.t,side:mark.y>0?-1:1,x:mark.x,y:mark.y+(mark.y>0?-.78:.78)};
    }
    const h=this.screen;
    if(!h.set&&(Match.dist(p,h)<.45||this.t-h.began>1.65))h.set=this.t;
    if(h.set&&this.t-h.set>.68){x=11.33*dir;y=h.side*1.17}
    else{x=h.x;y=h.y}
   }else{
    if(this.lane(q,{x,y})<1.05)y+=y<0?-1.2:1.2;
    for(const ally of this.players)if(ally.team===p.team&&ally!==p){
     const distance=Math.hypot(x-ally.x,y-ally.y);
     if(distance<2.5)y+=(y>=ally.y?1:-1)*(2.5-distance);
    }
    y=Match.clamp(y,-6.76,6.76);
   }
   const run=this.cutRun();
   if(run){
    if(p===run.from){x=11.42*dir;y=run.side*1.14}
    else{x=6.55*dir;y=-run.side*5.65}
   }
   look=q;s=run&&p===run.from?7.2:6.4;
  }else{
   const mark=this.players[(1-p.team)*this.n+p.slot];
   if(p.think<=0){
    p.think=[.43,.23,.13][level];
    const close=mark===q?(style===1?.86:level===0?1.92:1.23):1.64;
    p.tx=mark.x-dir*close;p.ty=mark.y*.91;
    if(mark===q){const lead=.08+level*.035;p.tx+=q.vx*lead;p.ty+=q.vy*lead}
    if(mark!==q&&Math.abs(q.x+dir*12.4)<3&&Match.dist(q,p)<4&&p===this.near(q,this.players.filter(a=>a.team===p.team&&a.slot!==q.slot))){p.tx=q.x-dir*.78;p.ty=q.y}
    const zone=(p.team?style===5:this.zone)&&this.n>1;
    if(zone){
     const wing=this.n===2?[-2.75,2.75]:[0,-3.55,3.55,-2,2];
     const anchor=dir*(this.n===2?-9.4:[-10.9,-8.8,-8.8,-5.9,-5.9][p.slot]);
     p.tx=anchor+Match.clamp((q.x-anchor)*.48,-1.4,3.4);
     p.ty=wing[p.slot]+q.y*.31;
     if(Math.hypot(q.x-p.tx,q.y-p.ty)<2.35){p.tx=q.x-dir*.96;p.ty=q.y}
    }
    if((zone||mark===q)&&Match.dist(q,p)<1.75&&!p.lock){
     if(['shoot','layup','dunk'].includes(q.action)&&q.phase<.54&&Math.random()<[.15,.49,.82][level])this.act(p,'block',.58);
     else if(q.wait>1.12&&!q.lock&&q.guard<=0&&q.bounce<.77&&Math.random()<.11)this.steal(p,q);
    }
   }
   x=p.tx??p.x;y=p.ty??p.y;look=q;s=6.35;
   if(!p.lock)p.action='defend';
  }
  if(q&&q.team===p.team&&p!==q&&p.energy<.38&&this.clock>5&&this.time>5&&Math.hypot(x-p.x,y-p.y)<4)s=2.9;
  this.drive(p,x-p.x,y-p.y,s,dt,look);
 }
 stop(team,reason,en){
  this.delay=.72;this.next=team;this.o.sfx('whistle');this.o.notify(reason,en);
 }
 basket(){
  const b=this.ball,p=b.shooter;
  const helper=b.helper;
  if(helper){helper.assists++;this.stats[p.team].assists++;b.helper=null}
  this.lastMake={at:this.t,kind:b.hit?'rim':p.action==='dunk'?'dunk':'clean'}
  b.mode='scored';b.vx*=.12;b.vy*=.12;b.vz*=.56;this.net[p.team?0:1]=1;
  this.scoring??=[]
  this.scoring.push({team:p.team,time:this.time,value:b.value,total:this.score[p.team]+b.value})
  this.reaction={team:p.team,at:this.t,big:!!helper||b.value===3||this.time<10||this.score[p.team]+b.value>=this.o.target};
  this.score[p.team]+=b.value;p.points+=b.value;this.stats[p.team].made++;
  this.o.sfx('swish');this.o.sfx('cheer');
  if(helper)this.o.notify('+'+b.value+'  •  تمريرة حاسمة من رقم '+helper.number,'+'+b.value+'  •  Assist #'+helper.number);
  else this.o.notify((b.value===1?'رمية حرة ناجحة!':b.value===3?'ثلاثية!':'نقطتان!')+(p.team?' للخصم':''),(p.team?'Opponent +':'Bucket! +')+b.value);
  this.delay=.88;this.next=1-p.team;
  for(let a of this.players)this.act(a,a.team===p.team?'celebrate':'sad',.95);
 }
 loose(dt){
  const b=this.ball,o=this.o,old=b.z,ox=b.x,oy=b.y;
  b.age+=dt;b.x+=dt*b.vx;b.y+=dt*b.vy;b.z+=dt*(b.vz-4.905*dt);b.vz-=9.81*dt;
  b.angle+=dt*(3+b.vx);
  if(b.z<=.12){
   b.z=.12;
   if(b.vz<-.95)o.sfx('bounce');
   b.vz=b.vz<-.55?-b.vz*(o.weather===3?.63:.72):0;
   b.vx*=.88;b.vy*=.88;
   if(b.mode==='shot')b.mode='loose';
  }
  if(b.mode==='scored')return;
  const side=b.x<0?-1:1;
  // Order ring contact and the downward crossing inside the same physics tick.
  const end=b.z,dx=b.x-ox,dy=b.y-oy,dz=end-old;
  if(b.mode==='shot'&&Math.abs(b.x-side*12.4)<.95&&Math.abs(end-3.05)<.6){
   const rx=ox-side*12.4,rz=old-3.05;
   const cross=rz>0&&end<=3.05&&side===b.shooter.dir? -rz/dz:Infinity;
   const clear=cross<=1&&Math.hypot(rx+dx*cross,oy+dy*cross)<.208;
   const limit=clear?cross:1;
   // Distance to the ring centreline, 34 cm radius, effective contact radius 13.2 cm.
   const gap=u=>Math.hypot(Math.hypot(rx+dx*u,oy+dy*u)-.34,rz+dz*u)-.132;
   const travel=Math.hypot(dx,dy,dz);
   let u=0,hit=false;
   for(let i=0;i<24&&u<=limit;i++){
    let g=gap(u);
    if(g<.000001){hit=true;break}
    if(g>travel*(limit-u)||!travel)break;
    u+=g/travel;
   }
   if(hit){
    const x=rx+dx*u,y=oy+dy*u,r=Math.hypot(x,y)||.001,z=rz+dz*u;
    const h=Math.hypot(r-.34,z)||.001;
    const nx=x*(r-.34)/(r*h),ny=y*(r-.34)/(r*h),nz=z/h;
    const vn=b.vx*nx+b.vy*ny+b.vz*nz;
    if(vn<0){
     const pad=Math.max(0,.1321-h),remain=dt*(1-u);
     b.vx-=1.58*vn*nx;b.vy-=1.58*vn*ny;b.vz-=1.58*vn*nz;
     if(this.auditContact)this.auditContact({x:x+nx*pad,y:y+ny*pad,z:z+nz*pad,vx:b.vx,vy:b.vy,vz:b.vz,remain});
     b.x=ox+dx*u+nx*pad+b.vx*remain;b.y=oy+dy*u+ny*pad+b.vy*remain;
     b.z=old+dz*u+nz*pad+b.vz*remain;
     b.hit=true;if(vn<-.45)o.sfx('rim');
     // A deflection can still fall through before the next tick.
     if(side===b.shooter.dir&&z+nz*pad>0&&b.z<=3.05&&b.vz<0&&Math.hypot(b.x-side*12.4-b.vx*(b.z-3.05)/b.vz,b.y-b.vy*(b.z-3.05)/b.vz)<.208){this.basket();return}
     return;
    }
   }
   if(clear){this.basket();return}
  }
  if(Math.abs(b.x)>=12.87&&side*ox<12.87&&b.vx*side>0){
   const u=(side*12.87-ox)/dx;
   if(Math.abs(oy+dy*u)<1.12&&old+dz*u>2.88&&old+dz*u<4.32){
    b.x=12.87*side-(b.x-12.87*side)*.68;b.vx*=-.68;o.sfx('board');b.hit=true;
   }
  }
  if(Math.abs(b.x)>14||Math.abs(b.y)>7.5){
   if(this.practice){this.give(this.user);this.attach();return}
   this.stop(1-b.last.team,'خارج الملعب','Out of bounds');return;
  }
  if(b.mode==='shot'&&b.vz<0&&b.z<2.88)b.mode='loose';
  if(this.freeThrow){
   if(b.mode==='loose'||b.age>3.5)this.stop(1-b.shooter.team,'ضاعت الرمية الحرة','Free throw missed');
   return;
  }
  if(this.practice&&b.mode==='loose'&&b.age>1.86){
   const T=.52;b.mode='pass';b.target=this.user;b.age=0;
   b.vx=(this.user.x-b.x)/T;b.vy=(this.user.y-b.y)/T;b.vz=(1.24-b.z)/T+4.905*T;
  }
  if(b.mode==='pass'&&b.age>1.65)b.mode='loose';
  if(b.mode==='shot')return;
  const nearest=this.near(b,this.players.filter(a=>b.z<1.85+a.z+(a.action==='rebound'?.49:0)&&!(a===b.last&&b.age<.24)));
  if(nearest&&Match.dist(nearest,b)<(nearest===b.target?1.23:.91+(b.mode==='loose'&&nearest.id===5?.06*nearest.level:0))){
   if(b.mode==='pass'&&nearest.team===b.last.team&&nearest!==b.last)b.last.completed++;
   if(b.mode==='pass'&&nearest.team!==b.last.team){nearest.takeaways++;this.stats[nearest.team].steals++;o.notify('اعتراض التمريرة','Intercepted')}
   else if(b.mode==='loose'){nearest.boards++;this.stats[nearest.team].rebounds++;this.clock=14}
   const from=b.mode==='pass'&&nearest.team===b.last.team&&nearest!==b.last&&!this.practice?b.last:null;
   this.give(nearest);
   if(from){
    const side=nearest.y>0?1:-1;
    this.link={from,to:nearest,at:this.t,side};
   }
  }
 }
 animate(p,dt){
  p.power=Math.max(0,p.power-dt);p.rest=Math.max(0,p.rest-dt);p.cool-=dt;p.guard-=dt;p.wait+=dt;
  if(p.lock>0){
   const old=p.phase;
   p.lock=Math.max(0,p.lock-dt);p.phase=1-p.lock/p.length;
   if(['shoot','layup','dunk','jump','block','rebound'].includes(p.action)){
    p.z=(p.power>0&&p.id===5&&['block','rebound'].includes(p.action)?1.28:1)*({block:.72,layup:.74,dunk:1.12,rebound:.66}[p.action]||.47)*(1-Math.pow(2*Math.max(0,(p.phase-.12)/.88)-1,2));
    if(p.has&&old<.55&&p.phase>=.55&&['shoot','layup','dunk'].includes(p.action))this.release(p);
   }
  }
  if(!p.lock){p.phase=p.z=0;p.action=p.energy<.12?'tired':'idle'}
  const phase=p.beat;
  p.beat=(phase+dt*(p.action==='behind'?1/p.length:1.63+p.speed*.114))%1;
  p.bounce=.17+(.85-.14*Math.min(1,p.speed/6))*(1-4*Math.pow(p.beat-.5,2));
  if(p.beat<phase&&p.has&&!p.lock)this.o.sfx('bounce');
 }
 step(dt,K={}){
  if(this.done)return;
  this.t+=dt;this.perfect=Math.max(0,this.perfect-dt);
  this.net=this.net.map(a=>Math.max(0,a-dt*2.25));
  const hit=code=>K[code]&&!this.keys[code];
  if(this.delay>0){
   if(this.ball.mode==='scored')this.loose(dt);
   this.delay-=dt;
   for(let p of this.players){p.speed=0;p.z=Math.max(0,p.z-dt*4.8);p.phase=Math.min(1,p.phase+dt)}
   if(this.delay<=0){
    if(this.practice){this.give(this.user);this.user.lock=0;this.attach()}
    else if(Math.max(...this.score)>=this.o.target||(this.time<=0&&this.score[0]!==this.score[1]))this.done=true;
    else if(this.time<=0){this.time=20;this.start(this.next);this.o.notify('وقت إضافي','Overtime')}
    else this.start(this.next);
   }
   this.keys={...K};return;
  }
  if(this.freeThrow)return this.stripe(dt,K);
  if(!this.practice){
   const live=Math.min(this.time,dt);
   for(const p of this.players)p.seconds+=live;
   for(const p of this.bench){
    p.energy=Math.min(1,p.energy+live*.055);
    p.rest=Math.max(0,p.rest-live);
   }
   this.clock=Math.max(0,this.clock-dt);this.time=Math.max(0,this.time-dt);
   if(this.ball.mode!=='shot'){
    if(this.time<=0){
     if(this.score[0]!==this.score[1]){this.done=true;return}
     this.time=20;this.o.notify('وقت إضافي','Overtime');
    }
    if(this.clock<=0){this.stop(1-this.team,'انتهى وقت الهجمة','Shot clock');return}
   }
  }
  const human=this.user;
  for(const p of this.players){
   this.animate(p,dt);p.think-=dt;
   if(p===human)this.control(p,dt,K,hit);
   else this.ai(p,dt);
   if(this.freeThrow){this.keys={...K};return}
  }
  this.keys={...K};
  for(let i=0;i<this.players.length;i++){
   const a=this.players[i];
   for(let j=i+1;j<this.players.length;j++){
    const b=this.players[j],d=Match.dist(a,b);
    if(d<=.001){a.x-=.416;b.x+=.416}else if(d<.83){
     const f=(.83-d)*.5/d,u=(a.x-b.x)*f,v=(a.y-b.y)*f;
     a.x+=u;b.x-=u;a.y+=v;b.y-=v;
    }
   }
   if(!this.practice&&a.has&&a===human&&(Math.abs(a.x)>14||Math.abs(a.y)>7.5)){
    this.stop(1,'خارج الملعب','Out of bounds');return;
   }
   const margin=(a.has&&a===human&&!this.practice)?0:.27;
   a.x=Match.clamp(a.x,-14+margin,14-margin);a.y=Match.clamp(a.y,-7.5+margin,7.5-margin);
  }
  if(this.owner)this.attach();else this.loose(dt);
 }
}
