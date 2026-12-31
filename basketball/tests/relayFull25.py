import sys
sys.path.insert(0,'.')
from probe import *
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
ev("""window.manual=true;Math.random=()=>.5;game=fresh();game.step=5;game.team=[1,5];explore();phone();document.querySelector('.relayBtn').click();document.querySelector('.relayStart').click();kickOff(match);
for(let i=0;i<16500&&!match.done;i++){
 keys=i===0||i===75?{KeyE:true}:i>=165&&i<229?{Space:true}:{}
 update(1/120)
}""")
print(ev('[mode,match.done,match.score,match.stats[0].assists,read(slot)?.tales]'),errors)
assert ev('match.done&&match.stats[0].assists>0&&read(slot)?.tales?.[6]===1')
assert not errors
browser.close()
