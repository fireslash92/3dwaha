import sys
sys.path.insert(0,'.')
from probe import *
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
ev('window.manual=true;window.run=(n)=>{for(let j=0;j<n;j++)update(1/120);cam.ready=false;cycle(.025)};window.warp=()=>{travelAt=-10;run(3)};game.culture=88;game.step=7;game.hour=16;explore();warp()')
snap('court10')
for i in range(6):
 ev(f"transit('lane',{i},0,0,0);warp()")
 snap('lane'+str(i))
 for j in range(2):
  ev(f"guideTo(cityNodes()[{1+j}]);run(810);warp()")
  assert ev("town().where==='room'&&town().room==="+str(2*i+j)),ev("[town(),game.hero,near]")
  snap('room'+str(2*i+j))
  ev("guideTo(cityNodes()[0]);run(140)")
  assert ev("!!veil.innerHTML"),ev('[game.hero,near,town()]')
  ev('resume();guideTo(cityNodes()[1]);run(200);warp()')
  assert ev("town().where==='lane'")
 print(i,ev('town().visits'),flush=True)
ev('mapView()')
snap('townmap')
ev('addressBook()')
snap('contacts')
ev("transit('lane',0);warp()")
p.set_viewport_size({'width':390,'height':844});p.wait_for_timeout(250)
ev('opt.touch=true;resize();warp()')
snap('citymobile')
ev("transit('room',0,1);warp()")
snap('homemobile')
assert not errors,errors
browser.close()
