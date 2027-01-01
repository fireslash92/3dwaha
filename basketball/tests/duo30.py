"""Two players on one machine, daily goals and unlocks, driven through the real page."""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
page_file=Path(sys.argv[1] if len(sys.argv)>1 else 'index.html').resolve();out=os.getenv('SHOTS')
ARGS=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=ARGS)
 p=b.new_page(viewport={'width':1100,'height':620});errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(page_file.as_uri());p.wait_for_function("!document.getElementById('boot')",timeout=60000);ev=p.evaluate
 def snap(n):
  if out:ev('cam.ready=false;cycle(.001);cycle(.001)');p.wait_for_timeout(450);p.screenshot(path=f'{out}/{n}.png')
 run=lambda n:ev(f'for(let i=0;i<{n};i++)update(1/120);0')
 ev("window.manual=true;window.goalDay=null;goalDay=()=>20300101;0")
 snap('home')
 # --- two players
 ev('home();quick()');snap('quick');p.locator('.duoBtn').click()
 assert p.locator('.duoWho').count()==2;snap('duo')
 p.locator('.duoRow button').nth(1).click();assert ev('duoPick.n')==2,'same team needs two'
 p.locator('.duoRow button').nth(0).click();p.locator('.duoRow button').nth(2).click()
 a=ev('[duoPick.a,duoPick.b,duoPick.n]');assert a[0]!=a[1] and a[2]==1,a
 p.locator('.duoGo').click()
 assert ev("mode==='play'&&match.duo==='vs'&&match.user.id===duoPick.a&&match.user2.id===duoPick.b&&!duoNow")
 ev('match.entry=0;match.delay=0;match.give(match.user,false);0');run(30)
 x=ev('[match.user.x,match.user.y,match.user2.x,match.user2.y]')
 p.keyboard.down('ArrowLeft');p.keyboard.down('KeyW');run(50);p.keyboard.up('ArrowLeft');p.keyboard.up('KeyW')
 y=ev('[match.user.x,match.user.y,match.user2.x,match.user2.y]')
 assert abs(y[0]-x[0])+abs(y[1]-x[1])>.3 and abs(y[2]-x[2])+abs(y[3]-x[3])>.3,(x,y)
 assert ev("!keys2.KeyA&&!keys.ArrowLeft")
 snap('vs')
 # the second player shoots with Enter, toward the other rim
 ev("{const m=match,q=m.user2;m.players.forEach(p=>{p.lock=0;p.vx=p.vy=0});Object.assign(q,{x:-7,y:1});Object.assign(m.user,{x:2,y:-3});m.give(q,false);m.delay=0};0")
 p.keyboard.down('Enter');run(66);p.keyboard.up('Enter');run(20)
 assert ev('match.stats[1].shots===1||match.user2.action==="shoot"'),ev('[match.stats[1],match.user2.action]')
 # both stay in frame when they are far apart
 ev("{const m=match;Object.assign(m.user,{x:-11,y:5});Object.assign(m.user2,{x:11,y:-5});m.give(m.user,false);cam.ready=false;cycle(.001);cycle(.001)};0")
 q=ev('[onScreen(match.user.x,match.user.y,1)[0],onScreen(match.user2.x,match.user2.y,1)[0],W]');assert 0<q[0]<q[2] and 0<q[1]<q[2],q
 snap('apart')
 before=ev('JSON.stringify([game.xp,game.wins,read("goals")])')
 ev('match.time=0;match.score=[3,7];match.done=true;0');run(400)
 if ev("mode!=='result'"):ev('endDuo(match)')
 assert ev("!!document.querySelector('.duoEnd')&&read('duoWins').join()==='0,1'"),ev('[mode,veil.textContent]')
 assert before==ev('JSON.stringify([game.xp,game.wins,read("goals")])'),'a friendly must not move the save'
 snap('end');p.locator('.menu .primary').click();assert ev("match.duo==='vs'&&match.score.join()==='0,0'")
 # same team
 ev("duoPick.kind='co';duoPick.n=2;duoStart();match.entry=0;match.delay=0;0");assert ev('match.user2===match.players[1]&&match.players[2].team===1')
 run(600);assert ev('match.user!==match.user2&&!match.user.team&&!match.user2.team');snap('co')
 # an ordinary match afterwards has one human
 ev('home();quickOnly=true;play(3);0');assert ev('!match.duo&&!match.user2')
 # --- goals
 ev("localStorage.removeItem('rim-goals');write('goals',null);0");g=ev('goals()');assert g==ev('goals()') and len(g['pick'])==3
 ev("{const g=goals();g.pick=[0,0,0];write('goals',g);match.entry=0;match.delay=0;const m=match;m.scoring=[];goalsStep(m);for(let i=0;i<2;i++){m.scoring.push({team:0,value:3});m.lastMake={kind:'shot'};goalsStep(m)}};0")
 assert ev('goals().stars')==1,ev('goals()')
 assert p.locator('#goalChip.on').count()==1
 ev("{const m=match;for(let i=0;i<3;i++){m.scoring.push({team:1,value:2});m.lastMake={kind:'dunk'};goalsStep(m)}};0");assert ev('goals().got[1]')==0,'the other side does not count'
 ev("{const m=match;for(let i=0;i<3;i++){m.scoring.push({team:0,value:2});m.lastMake={kind:i?'dunk':'putback'};goalsStep(m)}};0")
 assert ev('goals().stars')==6 and ev('goals().days')==1,ev('goals()')
 snap('chip')
 ev('home();goalsPage(home)');snap('goals')
 p.locator('.shelf').nth(0).locator('button').nth(1).click();assert ev('opt.ball')==1
 p.locator('.shelf').nth(0).locator('button').nth(4).click();assert ev('opt.ball')==1,'locked'
 p.locator('.shelf').nth(1).locator('button').nth(1).click();assert ev('kitColor()')=='#c9a468'
 ev('quickOnly=true;play(1);match.entry=0;match.delay=0;match.give(match.user,false);0');assert ev('match.players[0].color===kitColor()||match.o.color===kitColor()');run(40);snap('ball')
 ev('goalDay=()=>20300102;0');assert ev('goals().stars')==6 and ev('goals().got.join()')=='0,0,0'
 picks=set(ev("Array.from({length:60},(_,i)=>{goalDay=()=>20300201+i;return goals().pick.join()})"));assert len(picks)>25,len(picks)
 ev("opt.en=true;apply();home();goalsPage(home)");snap('goalsEN')
 assert not errors,errors
 b.close()
 # --- a phone: every control of the set-up fits and can be reached
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=ARGS)
 p=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True).new_page();p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(page_file.as_uri());p.wait_for_function("!document.getElementById('boot')",timeout=60000);ev=p.evaluate;ev('window.manual=true;0')
 snap('mhome');ev('duoScreen()');assert ev('document.documentElement.scrollWidth<=innerWidth');snap('mduo');p.locator('.duoGo').tap();assert ev('match.duo==="vs"')
 ev('match.entry=0;match.delay=0;0');run(20);snap('mvs');ev('home();goalsPage(home)');snap('mgoals')
 assert not errors,errors
 b.close()
print('duo and goals passed')
