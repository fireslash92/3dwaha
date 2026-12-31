from probe import *
import subprocess
p.set_viewport_size({'width':896,'height':560})
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','17','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/mnt/data/Above-The-Rim-v24-Preview.mp4'],stdin=subprocess.PIPE)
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
ev('window.manual=true;Math.random=()=>.5;game.hour=17;quickOnly=true;play(3);acc=0;cam.ready=false')
hold('true',22)
animate(1,'{KeyE:true}')
animate(14)
animate(1,'{KeyE:true}')
animate(17)
animate(13,'{Space:true}')
animate(47)
print(ev('[match.score,match.stats[0],match.t]'),flush=True)
ev('play(3);acc=0;cam.ready=false')
animate(7,'{KeyL:true}')
animate(1,'{KeyQ:true}')
animate(10,'{KeyD:true}')
animate(13,'{Space:true}')
animate(50)
v.stdin.close()
assert v.wait()==0
browser.close()
