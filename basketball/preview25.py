from probe import *
import subprocess
p.set_viewport_size({'width':896,'height':560})
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','17','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/mnt/data/Above-The-Rim-v25-Preview.mp4'],stdin=subprocess.PIPE)
def hold(cmd,n):
 ev(cmd+';cycle(.001)')
 p.wait_for_timeout(340)
 still=p.screenshot(type='jpeg',quality=94)
 for _ in range(n):v.stdin.write(still)
def animate(n,keys='{}'):
 ev('keys='+keys)
 for _ in range(n):
  ev('cycle(1/24)')
  v.stdin.write(p.screenshot(type='jpeg',quality=93))
ev("window.manual=true;Math.random=()=>.5;game.hour=17;cam.ready=false;quick();document.querySelector('.relayBtn').click();acc=0")
animate(73)
ev("document.querySelector('.relayStart').click();acc=0")
animate(134)
ev('kickOff(match);acc=0;cam.ready=false')
animate(1,'{KeyE:true}')
animate(14)
animate(1,'{KeyE:true}')
animate(17)
animate(13,'{Space:true}')
animate(50)
v.stdin.close()
assert v.wait()==0
print(ev('[match.score,match.stats[0]]'))
assert ev('match.stats[0].assists===1')
browser.close()
