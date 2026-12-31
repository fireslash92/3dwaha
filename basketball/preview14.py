from probe import *
import subprocess
p.set_viewport_size({'width':960,'height':540})
ev("""window.manual=true;game=fresh();game.name='صقور حماسة';game.team=[1,5,4];game.step=8;game.culture=92;game.hour=17;game.weather=0;explore();openFixture(3);cycle(.001)""")
p.wait_for_timeout(280)
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','20','-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','18','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/mnt/data/Above-The-Rim-v14-Preview.mp4'],stdin=subprocess.PIPE)
for i in range(180):
 ev('keys={Space:'+str(115<=i<126).lower()+'};cycle(.05)')
 v.stdin.write(p.screenshot(type='jpeg',quality=91))
 if i%30==0:print(i,ev('[match.time,match.score,match.entry]'),flush=True)
v.stdin.close()
assert not v.wait()
browser.close()
