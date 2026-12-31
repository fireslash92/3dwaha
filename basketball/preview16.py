from probe import *
import subprocess
p.set_viewport_size({'width':960,'height':540})
ev("""window.manual=true;game=fresh();game.name='صقور حماسة';game.team=[1,5,4];game.step=9;game.league=[[7,5],[7,2],[4,7]];game.culture=82;game.hour=17;game.weather=0;explore();cycle(.01);talePage(3)""")
p.wait_for_timeout(350)
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','20','-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','17','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/mnt/data/Above-The-Rim-v16-Preview.mp4'],stdin=subprocess.PIPE)
for i in range(200):
 if i==0:still=p.screenshot(type='jpeg',quality=93)
 if i<48:v.stdin.write(still);continue
 cmd={48:'document.querySelector(".primary").click()',124:'game.hour=20;game.weather=3;cam.ready=false',164:'keys={KeyA:true}',174:'keys={Space:true}',185:'keys={}'}.get(i,'')
 ev(cmd+';cycle(.05)')
 v.stdin.write(p.screenshot(type='jpeg',quality=92))
v.stdin.close()
assert v.wait()==0
browser.close()
