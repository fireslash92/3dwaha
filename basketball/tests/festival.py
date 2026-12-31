import sys
sys.path.insert(0,".")
from probe import *
ev("""window.manual=true;game=fresh();game.academy={levels:[2,2,2],kept:0,cup:false};game.team=[1,5,4];explore();startClinic(3);for(let j=0;j<18000&&mode==='play';j++){keys={Space:j%120<63,KeyE:j%210===0};update(1/120)}cycle(.01)""")
print(ev('[mode,match.score,game.academy]'))
assert ev('mode==="result"&&match.score[0]!==match.score[1]')
browser.close()
