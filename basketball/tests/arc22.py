import sys
sys.path.insert(0,'.')
from probe import *
err=[]
p.on('pageerror',lambda e:err.append(str(e)))
ev("""window.manual=true;game=fresh();game.culture=64;explore();window.priorSave=JSON.stringify(read(slot));quick();document.querySelector('.arcBtn').click();document.querySelector('.arcStart').click();cycle(.02);window.tick22=(n,k={})=>{keys=k;for(let i=0;i<n;i++)update(1/120);cycle(.001)};true""")
snap('startarc')
for i in range(10):
 ev("tick22(64,{Space:true});tick22(380)")
 print(i,ev('[mode,match.score,match.arc.results.length,match.time]'),flush=True)
 assert ev('match.arc.results.length')==i+1
assert ev('mode==="result"&&match.score[0]===30&&read("arc")===30&&JSON.stringify(read(slot))===priorSave')
ev('arcStart(false);tick22(5410)')
assert ev('mode==="result"&&read("arc")===30')
ev('explore();play(0);window.startX=match.user.x;tick22(55,{KeyJ:true})')
assert ev('match.user.x<startX-1&&match.user.has')
ev('tick22(70);tick22(56,{KeyD:true,KeyL:true})')
assert ev('match.user.speed>6')
assert not err,err
browser.close()
