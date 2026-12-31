from probe import *
import subprocess
p.set_viewport_size({'width':896,'height':560})
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','17','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/mnt/data/Above-The-Rim-v21-Preview.mp4'],stdin=subprocess.PIPE)
def hold(cmd,n):
 ev(cmd+';cycle(.001)')
 p.wait_for_timeout(340)
 still=p.screenshot(type='jpeg',quality=94)
 for _ in range(n):v.stdin.write(still)
ev("window.manual=true;game=fresh();game.hour=19;game.team=[1,4,5];game.weather=0;game.culture=72;game.academy={cup:true,levels:[2,2,2],kept:1,graduated:true,youth:[]};explore();cam.ready=false;cycle(.01)")
hold('nightBoard()',40)
ev('nightRoute(0)')
def animate(n):
 for _ in range(n):
  ev('cycle(1/24)')
  v.stdin.write(p.screenshot(type='jpeg',quality=92))
animate(65)
hold('true',30)
ev("document.querySelector('.nightPlay').click();keys={KeyE:true}")
animate(1)
ev("keys={}")
animate(20)
ev("keys={Space:true}")
animate(13)
ev("keys={}")
animate(35)
ev("for(let j=0;j<13000&&mode==='play';j++)update(1/120)")
assert ev("game.nights[0]&&!!document.querySelector('.extraNight')")
hold('true',55)
v.stdin.close()
assert v.wait()==0
browser.close()
