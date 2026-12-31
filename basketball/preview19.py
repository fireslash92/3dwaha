from probe import *
import subprocess
p.set_viewport_size({'width':960,'height':660})
ev('window.manual=true;game=fresh();game.culture=60;game.step=8;game.team=[1,4,5];game.hour=17;game.weather=0;game.boxes=[{answer:0,index:0,season:1,club:1}];explore();cam.ready=false;cycle(.01);academy()')
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','17','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/mnt/data/Above-The-Rim-v19-Preview.mp4'],stdin=subprocess.PIPE)
def hold(cmd,n):
 ev(cmd+';cycle(.001)')
 p.wait_for_timeout(340)
 still=p.screenshot(type='jpeg',quality=94)
 for _ in range(n):v.stdin.write(still)
hold('document.querySelector(".foundBtn").click()',51)
hold('clinicPage(0)',56)
ev('startClinic(0);acc=0')
for i in range(40):
 ev(('keys={KeyE:true};' if i in [0,18] else 'keys={};')+'cycle(1/40)')
 if ev('mode==="result"'):break
 still=p.screenshot(type='jpeg',quality=92)
 for _ in range(2):v.stdin.write(still)
assert ev('game.academy.kept===1')
hold('keys={}',51)
hold('explore();game.academy.levels=[1,1,1];academy()',40)
ev('startClinic(3)')
for i in range(38):
 ev("keys={KeyD:true};cycle(1/24)")
 v.stdin.write(p.screenshot(type='jpeg',quality=92))
v.stdin.close()
assert v.wait()==0
browser.close()
