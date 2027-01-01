"""The anime look and the manga overlay, in the real page."""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
page_file=Path(sys.argv[1] if len(sys.argv)>1 else 'index.html').resolve()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
 p=b.new_page(viewport={'width':900,'height':506});bad=[];p.on('pageerror',lambda e:bad.append(str(e)));p.on('console',lambda m:bad.append(m.text[:300]) if m.type=='error' else None)
 p.goto(page_file.as_uri());p.wait_for_function("!document.getElementById('boot')",timeout=60000);ev=p.evaluate
 assert ev('stage3D()');ev("window.manual=true;quickOnly=true;game.hour=11;play(3);match.entry=0;match.delay=0;cycle(.01);0")
 words=lambda:ev("manga.words.map(w=>w.s).join('|')")
 # Each event speaks once, with its own word
 ev("match.scoring=[{team:0,value:2}];match.lastMake={kind:'dunk'};cycle(.02);0");assert 'دانك' in words(),words()
 n=ev('manga.words.length');ev('cycle(.02);0');assert ev('manga.words.length')==n
 ev("manga.now+=2;match.stats[1].blocks++;cycle(.02);0");assert 'صدّة' in words(),words()
 ev("manga.now+=2;match.stats[0].steals++;cycle(.02);0");assert 'خطفها' in words(),words()
 ev("manga.now+=2;match.scoring.push({team:1,value:3});match.lastMake={kind:'shot'};cycle(.02);0");assert 'ثلاثية' in words(),words()
 # A signature move opens with a portrait that really holds a face
 ev("match.user.rest=0;match.user.energy=1;match.activate(match.user);cycle(.02);0");assert ev('!!manga.cut')
 assert ev("(()=>{const c=manga.cut.c,d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)n+=d[i]>200;return n/(c.width*c.height)})()")>.05,'empty portrait'
 # Nothing moves when the player asked for stillness, but the words stay
 ev("opt.still=true;quickOnly=true;play(3);match.entry=0;match.delay=0;cycle(.02);match.user.rest=0;match.activate(match.user);match.scoring=[{team:0,value:2}];match.lastMake={kind:'dunk'};cycle(.02);0")
 assert ev('!manga.cut&&mangaCam()===cam') and 'دانك' in words()
 # All qualities, venues and hours draw without an error
 ev("opt.still=false;0")
 for q,hall,hour in((0,0,11),(1,1,11),(2,0,20)):ev(f"opt.quality={q};game.hour={hour};play(2,false,!!{hall});match.entry=0;resize();cycle(.02);0")
 ev("game.hour=10;explore();cycle(.02);0")
 assert not bad,bad
 b.close()
print('anime look passed')
