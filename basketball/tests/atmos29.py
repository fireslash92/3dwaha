# The caller, the stands, the defensive cues and the automatic slow motion.
import sys
sys.path.insert(0,'.')
from probe import *
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
ev('window.manual=true;unlock();quickOnly=true;play(3);for(let i=0;i<20;i++)update(1/120);0')
assert ev('["start","start2"].includes(lastCalls[0])&&crowdSize(match)>=.6&&supporters(game,match).length===18')
# A baseline run that ends in a dunk: called, cheered, replayed once, then the match goes on.
ev('''window.aim=(dx,dy)=>{let best,bv=-9;for(const a of[-1,0,1])for(const b of[-1,0,1])if(a||b){const X=22*a+24*b,Y=40*b-13*a,v=(X*dx+Y*dy)/Math.hypot(X,Y);if(v>bv){bv=v;best=[a,b]}}return {KeyD:best[0]>0,KeyA:best[0]<0,KeyS:best[1]>0,KeyW:best[1]<0,ShiftLeft:true}};window.slam=()=>{const m=match,u=m.players[0];m.delay=0;m.start(0);for(const q of m.players)if(q!==u){q.x=1+q.slot;q.y=q.team?5:-5}u.x=6.4;u.y=1.6;for(let i=0;i<500&&!m.slow&&!m.delay;i++){const d=Math.hypot(12.4-u.x,u.y);keys=u.has?aim(12.4-u.x,-u.y):{};if(u.has&&d<2.35)m.shoot(u,.72);update(1/120)}keys={}};slam()''')
assert ev('match.lastMake.kind==="dunk"&&match.score[0]===2&&lastCalls.at(-1).startsWith("dunk")&&match.reaction.big')
n=ev('(()=>{let n=0;while(!replay&&n++<200)update(1/120);return n})()')
assert n<200 and ev('replay.auto===true&&mode==="play"')
ev('cycle(.01)')
assert 'إعادة بطيئة' in ev('hud.textContent')
frozen=ev('match.t')
n=ev('(()=>{let n=0;while(replay&&n++<900)update(1/120);return n/120})()')
print('replay seconds',n,errors,flush=True)
assert 1<n<4.5 and ev('match.t')==frozen
ev('for(let i=0;i<60;i++)update(1/120);0')
assert ev('match.owner&&!veil.innerHTML&&match.t')>frozen
# A second dunk straight after is not replayed. The same button skips a running one without opening the pause menu.
ev('slam();for(let i=0;i<120;i++)update(1/120);0');assert ev('!replay&&match.score[0]===4')
ev('match.lastAuto=-99;slam();for(let i=0;i<200&&!replay;i++)update(1/120);0');assert ev('!!replay')
ev('for(let i=0;i<50;i++)update(1/120);command("Space")');assert ev('!replay&&!veil.innerHTML&&mode==="play"')
# Turned off means off.
ev('opt.replays=false;opt.caller=false;window.said=lastCalls.length;match.lastAuto=-99;match.score=[0,0];slam();for(let i=0;i<120;i++)update(1/120);0');assert ev('!replay&&lastCalls.length===said')
ev('opt.replays=opt.caller=true')
# Cues name the right key at the right moment.
ev('''window.face=()=>{const m=match,[u]=m.players,q=m.players[3];m.delay=0;m.start(1);m.players.forEach((a,i)=>{a.x=i;a.y=i%2?6:-6});Object.assign(q,{x:-7.2,y:.6,think:9,wait:1,guard:0});Object.assign(u,{x:-8.3,y:.4,cool:0});m.give(q,false);m.user=u;q.wait=1;q.think=9;return q};0''')
assert ev('(()=>{const q=face();match.shoot(q,.72);const a=defenseCue(match);return a.kind==="block"&&a.key==="Space"&&a.left>.3})()')
assert ev('(()=>{const q=face();q.bounce=.3;const a=defenseCue(match)?.kind;q.bounce=1;q.open=0;return a==="steal"&&!defenseCue(match)})()')
ev('opt.touch=true;window.q0=face();q0.open=match.t+3;q0.wait=1;cycle(.001);cycle(.001)')
assert p.locator('#touch [data-key=KeyF].teach').count()==1
ev('opt.touch=false;touch.innerHTML=""')
# Every line has a slice inside the recording.
p.wait_for_function('!!callerBuf',timeout=15000)
assert ev('Object.values(callerMap).every(([a,b])=>a>=0&&b>.5&&a+b<=callerBuf.duration+.1)')
ev('match.time=20;match.score=[6,5];face();update(1/120);0');assert ev('match.chant===true')
snap('atmos29')
# A story match keeps its own stands, and lessons stay quiet.
ev('coachStart();window.said=lastCalls.length;for(let i=0;i<60;i++)update(1/120);0');assert ev('lastCalls.length===said&&crowdSize(match)===0')
assert not errors,errors
browser.close()
