from probe import *
import subprocess
p.set_viewport_size({'width':960,'height':540})
ev("""window.manual=true;game=fresh();game.culture=92;game.hour=17;game.weather=0;game.team=[1,4,5];explore();play(3,false);match.entry=0;match.score=[8,9];match.time=6;match.players.filter(p=>p.team).forEach((q,i)=>{q.x=10+i;q.y=-3+i});match.user.x=5.5;match.user.y=0;match.user.lock=0;cam.ready=false;keys={Space:true};for(let j=0;j<64;j++)update(1/120);keys={};for(let i=0;i<420&&mode==='play';i++)update(1/120);cycle(.02)""")
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','17','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/mnt/data/Above-The-Rim-v18-Preview.mp4'],stdin=subprocess.PIPE)
assert ev('match.clip?.clinch')
ev('document.querySelector(".topPlay").click();cycle(.001)')
for i in range(220):
 if not ev('!!replay'):break
 v.stdin.write(p.screenshot(type='jpeg',quality=93))
 ev('cycle(1/24)')
p.wait_for_timeout(300)
still=p.screenshot(type='jpeg',quality=94)
for i in range(42):v.stdin.write(still)
v.stdin.close()
assert v.wait()==0
browser.close()
