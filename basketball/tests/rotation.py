import sys
sys.path.insert(0,'.')
from probe import *
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
p.set_viewport_size({'width':390,'height':844})
ev("window.manual=true; game=fresh();game.team=[1,5,4];game.step=9;explore();cycle(.02);phone()")
p.get_by_text('تشكيلة الفريق',exact=True).click()
p.locator('.athlete button').last.click()
snap('squad11')
assert ev("game.order.join()==='1,4,5' && read(1).order.join()==='1,4,5'")
ev('game.career[4].xp=1;play(3,true);match.step(1/120);match.players[2].points=2;match.score=[2,0];result()')
assert ev("game.career[4].xp===3&&game.career[5].games===0&&game.career[1].games===1")
ev("explore();play(3,true)")
assert ev("match.players[2].id===4&&match.players[2].level===1")
ev("game.team=[1,5];explore();play(3,true)")
assert ev("match.players.slice(0,3).map(p=>p.id).join()==='0,1,5'")
ev("game.team=[5,4];explore();play(5)")
assert ev("new Set(match.players.slice(0,5).map(p=>p.id)).size===5")
ev("explore();opt.en=true;apply();lineup()")
assert ev("document.querySelector('.sheet').scrollWidth<=document.querySelector('.sheet').clientWidth")
assert not errors,errors
print('Rotation, XP, bench, promotion, departures, unique roster, mobile, English passed')
browser.close()
