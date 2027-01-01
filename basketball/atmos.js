// The caller, the crowd and the automatic slow motion. Everything here listens to the match; nothing changes it.
const callerMap=CALLERMAP,callerSrc='CALLERMP3'
let callerBuf=null,callerLoad=false,callNow=null,lastCalls=[],stand=null,crowdBuf=null
const streetFans=m=>!!(m?.n&&!m.duel&&!m.arc&&!m.coach&&(quickOnly||m.tale===6&&m.n===3))
const crowdSize=m=>!m?.n||m.duel||m.arc||m.coach?0:venue?1:Math.max(streetFans(m)?.6:0,bound((game.culture||0)/100,.12,.9))
function callerReady(){
 if(callerBuf||callerLoad||!ac)return;callerLoad=true
 const raw=atob(callerSrc),b=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)b[i]=raw.charCodeAt(i)
 ac.decodeAudioData(b.buffer,d=>callerBuf=d,()=>{})
}
// One voice at a time. A bigger moment may cut in; a smaller one is dropped, never queued late.
function call(list,rank=1){
 if(!opt.caller)return false
 const keys=Array.isArray(list)?list:[list],fresh=keys.filter(k=>!lastCalls.slice(-3).includes(k)),key=(fresh.length?fresh:keys)[Math.floor(Math.random()*(fresh.length||keys.length))],[from,long]=callerMap[key]
 if(callNow&&t<callNow.until&&rank<=callNow.rank||rank<2&&callNow&&t<callNow.until+1.6)return false
 lastCalls.push(key);if(lastCalls.length>24)lastCalls.shift()
 try{callNow?.node?.stop()}catch{}
 callNow={key,rank,until:t+long+.15,node:null}
 callerReady();if(!ac||!callerBuf||!opt.voice)return true
 const s=ac.createBufferSource(),g=ac.createGain(),hp=ac.createBiquadFilter(),e=ac.createDelay(.3),eg=ac.createGain()
 s.buffer=callerBuf;s.playbackRate.value=rank>2?1.05:1.01;hp.type='highpass';hp.frequency.value=170;g.gain.value=opt.voice/100;e.delayTime.value=.085;eg.gain.value=.17
 s.connect(hp);hp.connect(g);hp.connect(e);e.connect(eg);eg.connect(g);g.connect(ac.destination);s.start(0,Math.max(0,from-.03),long+.06);callNow.node=s
 return true
}
const calling=()=>!!callNow&&t<callNow.until&&opt.caller
// A few dozen made-up voices, rendered once. Filters shape them into a cheer or a groan.
function crowdVoices(){
 if(crowdBuf)return crowdBuf
 const r=ac.sampleRate,n=Math.floor(r*2.6);crowdBuf=ac.createBuffer(1,n,r);const d=crowdBuf.getChannelData(0)
 for(let v=0;v<22;v++){
  const f=(v%3?150:255)*(.8+Math.random()*.5),a=.02+Math.random()*.03,late=Math.random()*.22,w=4+Math.random()*3;let ph=Math.random()
  for(let i=Math.floor(late*r);i<n;i++){const u=i/r-late;ph+=f*(1+.11*Math.min(1,u*3)+.014*Math.sin(u*w*6.28))/r;ph-=Math.floor(ph);d[i]+=a*(ph*2-1)*Math.min(1,u*9)*Math.exp(-u*(.7+v*.05))}
 }
 for(let i=0;i<n;i++)d[i]+=(Math.random()*2-1)*.05*Math.exp(-i/r*1.5)
 return crowdBuf
}
function crowdShout(kind,power){
 if(!ac||!opt.effects||power<=0)return
 const at=ac.currentTime,s=ac.createBufferSource(),g=ac.createGain(),up=kind==='cheer';s.buffer=crowdVoices()
 s.playbackRate.setValueAtTime(up?.96:.74,at);s.playbackRate.linearRampToValueAtTime(up?1.12:.56,at+1.1)
 for(const [f,q,v] of up?[[760,1.3,1],[1250,1.6,.8],[2600,1,.35]]:[[360,1.4,1.3],[760,1.5,.45]]){const b=ac.createBiquadFilter(),k=ac.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=q;k.gain.value=v;s.connect(b);b.connect(k);k.connect(g)}
 const loud=bound(power,0,1.2)*opt.effects/100*1.5,long=up?2.2:1.4
 g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(loud,at+.13);g.gain.exponentialRampToValueAtTime(.0001,at+long);g.connect(ac.destination);s.start(at);s.stop(at+long)
}
function clapAt(at,power,drum){
 const d=drum?.16:.05,s=ac.createBufferSource(),b=ac.createBuffer(1,Math.ceil(ac.sampleRate*d),ac.sampleRate),x=b.getChannelData(0),f=ac.createBiquadFilter(),g=ac.createGain()
 for(let i=0;i<x.length;i++)x[i]=drum?Math.sin(i/ac.sampleRate*6.28*(92-240*i/ac.sampleRate)):Math.random()*2-1
 s.buffer=b;f.type=drum?'lowpass':'bandpass';f.frequency.value=drum?300:1500;f.Q.value=.8;g.gain.setValueAtTime(power*opt.effects/100,at);g.gain.exponentialRampToValueAtTime(.0001,at+d);s.connect(f);f.connect(g);g.connect(ac.destination);s.start(at)
}
// Steady murmur under the match. It rises with a close score, the clock and a shot in the air.
function murmur(m){
 const size=mode==='play'&&!veil.innerHTML?crowdSize(m):0
 if(!ac||!size&&!stand)return
 if(!stand){
  const r=ac.sampleRate,b=ac.createBuffer(1,r*4,r),d=b.getChannelData(0);let a=0;for(let i=0;i<d.length;i++){a+=.06*(Math.random()*2-1-a);d[i]=a*(1+.35*Math.sin(i/r*Math.PI*.5*3))}
  for(let i=0;i<r*.2;i++){const u=i/(r*.2);d[d.length-1-i]=d[d.length-1-i]*u+d[i]*(1-u)}
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=520;f.Q.value=.5;g.gain.value=0;s.connect(f);f.connect(g);g.connect(ac.destination);s.start();stand=g
 }
 const tense=m?.n?.25+.3*(Math.abs(m.score[0]-m.score[1])<3)+.35*(m.time<20)+.45*(m.ball.mode==='shot'):0
 stand.gain.setTargetAtTime(size*tense*opt.effects/100*(calling()?.35:.6),ac.currentTime,.25)
}
const callNames={0:'n0',1:'n1',4:'n4',5:'n5',18:'n18',19:'n19'}
function atmosStep(m,dt){
 if(!m.n||m.duel||m.arc||m.coach)return
 const a=m.air??={made:0,blocks:[...m.stats.map(s=>s.blocks)],steals:m.stats[0].steals,time:m.time,diff:m.score[0]-m.score[1],wall:-9,broke:m.broke?.at??-9,grab:-9,assists:m.stats[0].assists,beat:0,start:false}
 const size=crowdSize(m),chance=p=>Math.random()<p
 if(!a.start){a.start=true;if(m.time>12)call(['start','start2'],2)}
 const e=m.scoring?.[(m.scoring?.length||0)-1]
 if((m.scoring?.length||0)>a.made){
  a.made=m.scoring.length
  const diff=m.score[0]-m.score[1],kind=m.lastMake?.kind,p=m.ball.shooter,home=!e.team||m.duo==='vs',big=m.reaction?.big
  crowdShout(home?'cheer':'groan',size*(home?big?1:.68:.45))
  if(home){
   if(big&&!opt.still&&/dunk|oop|putback/.test(kind)){cam.y+=13;cam.k*=1.02}
   if(['putback','oop'].includes(kind))call(kind,4)
   else if(kind==='dunk')call(['dunk','dunk2'],4)
   else if(p?.heat===3)call('fire',4)
   else if(e.value===3)call(['three','three2'],3)
   else if(a.diff<0&&!diff)call('tie',3)
   else if(a.diff<=0&&diff>0&&a.made>2&&!m.duo)call('lead',3)
   else if(e.value>1){if(m.stats[0].assists>a.assists&&chance(.6))call('assist',2);else if(!m.youth&&callNames[p?.id]&&chance(.5))call(callNames[p.id],2);else call(['two','two2','two3'],2)}
  }else if(a.diff>0&&!diff)call('tie',3)
  else if(e.value===3)call('rival3',2)
  else if(e.value>1&&chance(.45))call(['rival','rival2'],1)
  a.diff=diff;a.assists=m.stats[0].assists
 }
 if(m.stats[0].blocks>a.blocks[0]){crowdShout('cheer',size*.9);if(m.grabbed>a.grab){a.grab=m.grabbed;call('grab',4)}else call(['block','block2'],3)}
 else if(m.stats[1].blocks>a.blocks[1]){if(m.duo==='vs'){crowdShout('cheer',size*.9);call(['block','block2'],3)}else crowdShout('groan',size*.7)}
 a.blocks=m.stats.map(s=>s.blocks)
 if(m.stats[0].steals>a.steals){crowdShout('cheer',size*.45);if(chance(.6))call(['steal','steal2'],2)}a.steals=m.stats[0].steals
 if(m.walled>a.wall){a.wall=m.walled;if(chance(.5))call('wall',2)}
 if(m.broke&&m.broke.at>a.broke){a.broke=m.broke.at;crowdShout(m.broke.by.team&&m.duo!=='vs'?'groan':'cheer',size*.8);if(!m.broke.by.team||m.duo==='vs')call('ankle',3)}
 if(a.time>10&&m.time<=10&&!m.done)call('last',3)
 if(m.time>a.time+5)call('over',4)
 a.time=m.time
 // Late in a close game the stands clap for a stop.
 m.chant=m.duo!=='vs'&&m.team===1&&!!m.owner&&m.time<32&&Math.abs(m.score[0]-m.score[1])<5&&!m.freeThrow
 a.beat-=dt
 if(m.chant&&a.beat<=0){a.beat=1.9;if(ac&&opt.effects&&size>.3){const at=ac.currentTime+.03;for(const [d,k] of[[0,1],[.32,1],[.64,0],[.8,0],[.96,0]])for(let i=0;i<(k?1:3);i++)clapAt(at+d+Math.random()*.02,size*(k?.3:.16),k)}}
 if(m.done&&!a.end&&m.score[0]!==m.score[1]){a.end=true;const w=m.duo==='vs'||m.score[0]>m.score[1];call(w?'win':'loss',5);crowdShout(w?'cheer':'groan',size*1.1)}
}
// Slow motion for the home side's dunks, shown in the dead ball and never twice in quick succession.
function autoReplay(m){
 if(!opt.replays){m.seen=m.scoring?.length;m.slow=null;return}
 if(opt.still||!m.n||m.coach||m.duel||m.arc||m.done||m.freeThrow)return
 const made=m.scoring?.length||0,e=m.scoring?.[made-1],kind=m.lastMake?.kind
 if(made&&made!==m.seen){
  m.seen=made
  const over=m.time<=0||Math.max(...m.score)>=m.o.target
  if((!e.team||m.duo==='vs')&&/dunk|oop|putback/.test(kind)&&!over&&m.t-(m.lastAuto??-99)>14&&highlight.length>24){const frames=highlight.slice(-46);m.slow={auto:true,kind,frames,hit:frames.length-1,side:e.team?-1:1,value:e.value,score:[...m.score],index:m.players.indexOf(m.ball.shooter)};m.lastAuto=m.t}
 }
 const s=m.slow;if(!s)return
 if(s.frames.length<s.hit+12&&record%4===0&&m.delay>0)s.frames.push(highlight[highlight.length-1])
 if(m.delay>0&&m.delay<.3){m.slow=null;cam.ready=false;replay={at:Math.max(0,s.hit-38),age:0,frames:s.frames,clip:s,hit0:s.hit,auto:true};lastHUD='';el('toast').textContent='';call('replay',1)}
}
function endAuto(){replay=null;cam.ready=false;lastHUD='';if(match)match.cut=match.t}
function filmBars(c){
 if(!replay?.auto)return
 const u=smooth(replay.age/.18)*H*.085;c.fillStyle='#07111f';c.fillRect(0,0,W,u);c.fillRect(0,H-u,W,u)
}
