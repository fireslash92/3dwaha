from probe import *
import subprocess
p.set_viewport_size({'width':896,'height':560})
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','17','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/mnt/data/Above-The-Rim-v22-Preview.mp4'],stdin=subprocess.PIPE)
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
ev("window.manual=true;game=fresh();game.hour=17;game.culture=81;game.team=[1,4,5];explore();arcStart(false);acc=0;cam.ready=false")
animate(9)
animate(13,'{Space:true}')
animate(62)
ev('play(0);cam.ready=false;match.user.x=8;match.user.y=0;match.attach()')
animate(16,'{KeyJ:true}')
animate(8)
for j in range(36):
 x,y=ev('[match.user.x,match.user.y]')
 if x>11.54:break
 animate(1,'{KeyL:true,KeyD:true,KeyS:'+('true' if y<0 else 'false')+'}')
animate(13,'{Space:true}')
assert ev('Math.hypot(match.user.x-12.4,match.user.y)<1.05')
animate(42)
assert ev('match.stats[0].made===1')
ev('result();document.querySelector(".topPlay").click()')
for i in range(160):
 if not ev('!!replay'):break
 animate(1)
v.stdin.close()
assert v.wait()==0
browser.close()
