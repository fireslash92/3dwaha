import sys
sys.path.insert(0,'.')
from probe import *
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
ev("""window.manual=true;game=fresh();game.culture=92;game.hour=17;game.weather=0;game.team=[1,4,5];explore();play(3,false);match.entry=0;match.score=[8,9];match.time=6;match.players.filter(p=>p.team).forEach((q,i)=>{q.x=10+i;q.y=-3+i});match.user.x=5.5;match.user.y=0;match.user.lock=0;cam.ready=false;keys={Space:true};for(let j=0;j<64;j++)update(1/120);keys={};for(let i=0;i<420&&mode==='play';i++)update(1/120);cycle(.02)""")
print(ev('[mode,match.score,match.clip?.hit,match.clip?.frames.length,match.clip?.clinch,page]'),errors)
assert ev("match.clip?.clinch&&match.score[0]===11")
ev('window.before=JSON.stringify(game);document.querySelector(".topPlay").click();cycle(.01)')
for i in range(3):
 ev(f'replay.at=replay.clip.hit+({[-28,0,17][i]});cam.ready=false;cycle(.01)')
 snap('clip18'+str(i))
ev('for(let j=0;j<200;j++)update(1/120)')
assert ev('!replay&&before===JSON.stringify(game)&&!!document.querySelector(".topPlay")')
ev('document.querySelector(".topPlay").click();cycle(.01);command("Escape")')
assert ev('!replay&&before===JSON.stringify(game)')
p.set_viewport_size({'width':390,'height':844})
ev('explore();game.boxes=[{answer:1}];interact(6);cycle(.01)')
snap('reaction18')
assert ev('veil.innerText.includes("تصريحك")')
assert not errors,errors
browser.close()
