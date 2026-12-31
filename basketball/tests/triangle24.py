import sys
sys.path.insert(0,'.')
from probe import *
errors=[]
p.on('pageerror',lambda err:errors.append(str(err)))
ev('window.manual=true;Math.random=()=>.5;game.hour=17;quickOnly=true;play(3);acc=0;cam.ready=false')
ev('window.frames24=(n,k={})=>{keys=k;for(let i=0;i<n;i++)update(1/120);cycle(.0001)};frames24(1,{KeyE:true});frames24(74)')
assert ev("match.cutRun().from===match.passTarget(match.owner,'lead')")
snap('cut24')
p.set_viewport_size({'width':390,'height':844})
p.wait_for_timeout(130)
ev('opt.touch=true;resize();cycle(.0001)')
snap('phone24')
ev('frames24(1,{KeyE:true});frames24(89);frames24(64,{Space:true});frames24(190)')
print(ev('[match.score,match.stats[0]]'),errors)
assert ev('match.stats[0].assists===1')
ev('boxScore(match,home)')
assert 'الحاسمة' in p.locator('body').inner_text()
assert not errors
browser.close()
