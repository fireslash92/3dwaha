# Plays the whole lesson course, the team screen and a match with the chosen captain.
import sys
sys.path.insert(0,'.')
from probe import *
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
ev('window.manual=true;cycle(.01)')
p.locator('.hero .coachBtn').click()
ev('''window.pupil=()=>{const m=match,h=m.coach,p=m.user,id=lessons[h.i].id,K={},a=h.age
 if(h.good>0)return K
 const go=(x,y)=>{const dx=x-p.x,dy=y-p.y;let best,bv=-9;for(const a of[-1,0,1])for(const b of[-1,0,1])if(a||b){const X=22*a+24*b,Y=40*b-13*a,v=(X*dx+Y*dy)/Math.hypot(X,Y);if(v>bv){bv=v;best=[a,b]}}if(best[0]>0)K.KeyD=1;if(best[0]<0)K.KeyA=1;if(best[1]>0)K.KeyS=1;if(best[1]<0)K.KeyW=1}
 const fire=()=>{window.hold=(window.hold||0)+1;if(hold<64)K.Space=1;else if(hold>70)hold=0}
 if(id==='run'){go(...h.rings[h.done]);K.ShiftLeft=1}
 if(id==='shoot'&&p.has&&!p.lock&&a>.4)fire()
 if(id==='rim'){go(12.4,0);K.ShiftLeft=1;if(p.x>7.5&&p.has&&!p.lock){if(++hold<45)K.Space=1}else hold=0}
 if(id==='fake'){if(a<.5)hold=0;else if(h.faked<0){if(a<.53)K.Space=1}else if(p.has&&!p.lock)fire()}
 if(id==='cross'&&h.now&&!p.lock)K.KeyQ=1
 if(id==='pass'&&a>.5)K.KeyE=1
 if(id==='oop'&&a>.5)K.KeyX=1
 if(id==='sig'){if(a>.4&&a<.43)K.KeyG=1;if(a<.5)hold=0;else if(p.has&&!p.lock)fire()}
 if(id==='block'){K.KeyF=1;if(h.now&&!p.lock)K.Space=1}
 if(id==='steal'&&a>.5&&m.exposed(m.players[2])&&p.cool<=0)K.KeyF=1
 if(id==='tip'&&m.tipSpot(p))K.Space=1
 return K};0''')
# A wrong answer is explained and never counts.
assert ev('coachSkip();keys={Space:true};for(let i=0;i<30;i++)update(1/120);keys={};for(let i=0;i<60;i++)update(1/120);match.coach.i===1&&match.coach.done===0&&!!match.coach.note')
took=ev('(()=>{const n=[];let i=0;for(const l of lessons){let t=0;while(mode==="play"&&match.coach.i===i&&t<120*40){keys=pupil();update(1/120);t++}n.push([l.id,+(t/120).toFixed(1)]);i++}keys={};cycle(.02);return n})()')
print(took,errors,flush=True)
assert all(t<30 for _,t in took)
assert ev('mode==="result"&&read("coached")===true&&document.querySelectorAll(".learned span").length===11')
snap('coach28')
# Every lesson again with each captain, since the signature move differs.
ev('''for(const id of starters){opt.line=[id];coachStart(7);match.user.id=id;for(let i=0;i<120*30&&mode==='play'&&match.coach.i===7;i++){keys=pupil();update(1/120)}if(match.coach.i!==8)throw Error('signature lesson stuck for '+id)}keys={};delete opt.line;home();0''')
ev('home();quick();cycle(.01)')
p.locator('.teamBtn').click()
p.locator('.line .pick').nth(3).click()
p.locator('.captain').click()
snap('team28')
assert ev('opt.line[0]===4&&read("opt").line[0]===4&&document.querySelectorAll(".line .pick").length===6')
ev('quick();quickOnly=true;play(3);cycle(.02)')
assert ev('match.user.id===4&&new Set(match.players.slice(0,3).map(p=>p.id)).size===3&&!match.coach')
# Story fixtures keep their own rotation.
ev('quickOnly=false;game=fresh();game.step=3;game.team=[1];explore();play(3,true);0')
assert ev('match.players[0].id===0')
assert ev('mode="explore";explore();teamPool().join()==="0,1"')
ev('opt.touch=true;opt.en=true;coachStart(6);cycle(.02);cycle(.02)')
assert p.locator('#touch [data-key=KeyX].teach').count()==1
assert not errors,errors
browser.close()
