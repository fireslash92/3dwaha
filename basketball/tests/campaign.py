import sys
sys.path.insert(0,'.')
from probe import *
errors=[]
p.on("pageerror",lambda e: errors.append(str(e)))
ev('window.manual=true; window.run=(n)=>{for(let j=0;j<n;j++)update(1/120);cam.ready=false;cycle(.001)};window.clickMain=()=>document.querySelector("#veil .primary").click();0')
p.locator('.primary').first.click()
ev('run(1800)')
assert ev('mode')=='explore'
for turn in range(15):
 j=ev("game.step")
 if j==11:break
 ev('run(2);document.querySelector(".tag").click();run(850)')
 assert ev('near?.id===quest()[1]'),(j,ev('[game.hero,near,quest()]'))
 p.keyboard.press('e')
 ev('run(1)')
 if j==0:snap('talk')
 ev('clickMain()')
 if j==3:ev('document.querySelector(".menu button").click()')
 if ev('mode')=='play':
  if j==1:
   p.keyboard.down('Space')
   ev('run(64)')
   snap('timing')
   p.keyboard.up('Space')
   ev('run(55)')
   snap('flight')
   ev('run(250)')
  else:
   ev('''()=>{let charge=0;for(let i=0;i<18000&&mode==="play";i++){
    let q=match.user;keys={}
    if(q.has){if(q.x<8){keys.KeyD=true;keys.ShiftLeft=true;keys.KeyS=q.y<0}
     else if(!q.lock&&charge++<64)keys.Space=true;else charge=0}
    else {keys.KeyE=i%160===0;keys.KeyF=i%140===0;keys.Space=i%160===0}
    update(1/120)
   }run(1)}''')
  assert ev('mode')=='result',ev('[mode,match.time,match.score]')
  ev('if(match.outro)run(840)')
  if j==2:snap('results')
  if j==10:snap('end')
  ev('clickMain();run(1)')
 assert ev("game.step")==j+1 if j<8 else ev("[9,10,11].includes(game.step)")
 print(ev('[game.step,game.culture,game.team,game.wins,game.loss,mode]'),flush=True)
ev('phone();league()')
snap('league')
ev('resume();home()')
p.reload()
p.locator('.primary').first.click()
p.locator('.menu button').first.click()
assert ev('game.step===11&&!!game.ending')
ev('settings();document.querySelector(".menu button").click();document.querySelectorAll(".menu button")[2].click()')
assert ev('opt.en&&opt.quality===3')
ev('resume();game.hour=21;game.weather=3;game.area=3;cam.ready=false;cycle(.04)')
snap('rain')
p.set_viewport_size({'width':844,'height':390})
ev('opt.touch=true;apply();play(3);cam.ready=false;cycle(.04)')
snap('mobile')
assert not errors,errors
browser.close()
