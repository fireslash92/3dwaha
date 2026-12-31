import sys,pathlib,tempfile,shutil,os
sys.path.insert(0,'.')
from probe import *
old=pathlib.Path(os.getenv('RIM_08','restored/Above-The-Rim.html'))
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
with tempfile.TemporaryDirectory() as d:
 file=pathlib.Path(d)/'index.html'
 if old.is_file():
  shutil.copyfile(old,file)
  p.goto(file.as_uri())
  ev("game=fresh();game.step=8;game.culture=73;game.team=[1,5,4];game.name='الحارة';save(2)")
  shutil.copyfile('index.html',file)
  p.reload()
  ev('slots();document.querySelector(".menu button").click()')
  assert ev("game.culture===73&&game.name==='الحارة'&&game.step===8&&game.team.join()==='1,5,4'")
  print('Prior save opened in 0.25 from same path')
ev('window.manual=true;home();quick();document.querySelectorAll(".menu button")[8].click()')
snap('custom')
ev('document.querySelectorAll(".menu button")[9].click();document.querySelectorAll(".menu button")[5].click();document.querySelectorAll(".menu button")[14].click();cycle(.04)')
assert ev('match.n===5&&venue&&match.time>599&&match.o.target===Infinity')
snap('five')
ev('keys={KeyG:true,KeyV:true};cycle(.03);keys={};cycle(.02)')
assert ev('match.user.power>0&&match.zone')
ev('match.foulShot(match.user);cam.ready=false;cycle(.04)')
snap('stripe')
ev("keys={Space:true};for(let i=0;i<64;i++)update(1/120);keys={};for(let i=0;i<400;i++)update(1/120);cycle(.02)")
assert ev("match.score[0]===1")
ev("boxScore(match,resume)")
snap('stats')
ev("HTMLCanvasElement.prototype.getContext=new Proxy(HTMLCanvasElement.prototype.getContext,{apply:(f,o,a)=>a[0]==='webgl2'?null:Reflect.apply(f,o,a)});hallPlate=null;Stage3D.S.on=false;play(3,false,true);cycle(.04)")
assert ev("!venue&&mode==='play'&&match.n===3")
print('10 minutes 5v5, skills, free throw, stats and WebGL fallback',errors)
assert not errors
browser.close()
