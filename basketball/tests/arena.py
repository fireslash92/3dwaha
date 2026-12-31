import sys
sys.path.insert(0,'.')
from probe import *
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
p.locator('.hero button').nth(1).click()
p.locator('.wide').first.click()
p.wait_for_timeout(600)
print(ev('[venue,!!hallPlate,stage3D(),mode,match.n]'))
ev('window.manual=true;cam.ready=false;cycle(.02)')
snap('arena')
ev("keys={KeyV:true,Tab:true};cycle(.02);keys={};cycle(.02)")
ev("play(0,false,true);cam.ready=false;cycle(.01);keys.Space=true;for(let i=0;i<32;i++)cycle(1/60);keys.Space=false;for(let i=0;i<33;i++)cycle(1/60)")
snap('arenaShot')
print(ev('[match.shotFeedback,match.perfect,match.score]'),errors)
assert ev('venue&&(!!hallPlate||stage3D())') and not errors
browser.close()
