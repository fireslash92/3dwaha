from probe import *
import subprocess
p.set_viewport_size({'width':960,'height':540})
ev("""window.manual=true;game=fresh();game.name='صقور حماسة';game.team=[1,5,4];game.step=10;game.culture=92;game.hour=17;game.weather=0;game.league=[[7,3],[7,4],[7,1],[7,2],[7,3],[9,4]];explore();play(3,true);match.step(.01);match.score=[11,9];result();cycle(.001)""")
p.wait_for_timeout(280)
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','20','-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','18','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/mnt/data/Above-The-Rim-v15-Preview.mp4'],stdin=subprocess.PIPE)
for i in range(134):
 ev('cycle(.05)')
 frame=p.screenshot(type='jpeg',quality=93)
 if i==80:open('/tmp/v15check.jpg','wb').write(frame)
 v.stdin.write(frame)
v.stdin.close()
assert not v.wait()
browser.close()
