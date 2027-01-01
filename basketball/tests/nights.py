import sys
sys.path.insert(0,'.')
from probe import *
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
ev("""window.manual=true;game=fresh();game.hour=17;explore();phone();window.run21=n=>{for(let k=0;k<n;k++)update(1/120);cycle(.02)};document.querySelector('.nightBtn').click();true""")
assert ev("document.querySelectorAll('.goNight').length===1")
ev("document.querySelector('.goNight').click();run21(50)")
snap('walk21')
ev('run21(260)')
snap('meet21')
assert ev("!!document.querySelector('.nightPlay')")
ev("document.querySelector('.nightPlay').click();keys={KeyE:true};run21(1);keys={};run21(66)")
print(ev("[game.hour,nightProgress(match),match.user.id]"),errors,flush=True)
assert ev('game.hour===19&&nightProgress(match)>=1')
# A tie goes to overtime, so wait for the end and not for a fixed time.
ev('for(let i=0;i<40&&mode==="play";i++)run21(1300)')
assert ev('mode==="result"&&game.nights[0]&&game.xp===2')
ev("document.querySelector('.extraNight').click();run21(5);match.score=[5,3];result();explore();nightPlay(0,true);match.score=[5,1];result();explore()")
assert ev('game.xp===3&&game.culture===4&&!game.league.length')
p.set_viewport_size({'width':390,'height':844})
ev('game.culture=80;game.academy={graduated:true,levels:[1,2,3],cup:true};nightBoard();cycle(.02)')
snap('board21')
for i in [1,4,2,5,3]:
 ev(f'nightRoute({i});run21(350)')
 assert ev('!!document.querySelector(".nightPlay")'),i
 if i==4:snap('coach21')
 ev("document.querySelector('.nightPlay').click();run21(20)")
 assert ev("match.players[1].level>0")
 ev("match.score=[7,1];match.players[1].points=3;match.stats[0].made=2;match.stats[0].rebounds=1;match.scoring=[{team:0,value:3}];result();explore()")
assert ev('Object.keys(read(slot).nights).length===6&&game.xp===13&&game.step===0')
ev('opt.en=true;nightBoard();cycle(.01)')
print(errors)
assert not errors
browser.close()
