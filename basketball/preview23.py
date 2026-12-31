from probe import *
import subprocess
p.set_viewport_size({'width':896,'height':560})
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','17','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/mnt/data/Above-The-Rim-v23-Preview.mp4'],stdin=subprocess.PIPE)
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
ev("window.manual=true;game.hour=17;game.culture=60;cam.ready=false;cycle(.02)")
hold('true',36)
hold("document.querySelector('.hero .duelBtn').click()",44)
ev("document.querySelector('.duelStart').click();acc=0;cam.ready=false")
animate(8)
animate(1,'{KeyD:true}')
animate(12)
animate(13,'{Space:true}')
animate(155)
v.stdin.close()
assert v.wait()==0
browser.close()
