from probe import *
import subprocess
p.set_viewport_size({'width':960,'height':660})
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','17','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/mnt/data/Above-The-Rim-v20-Preview.mp4'],stdin=subprocess.PIPE)
def hold(cmd,n):
 ev(cmd+';cycle(.001)')
 p.wait_for_timeout(340)
 still=p.screenshot(type='jpeg',quality=94)
 for _ in range(n):v.stdin.write(still)
ev("""window.manual=true;game=fresh();game.academy={levels:[3,2,3],cup:true,kept:2,youth:[{score:[7,3],points:[3,2,2]},{score:[9,7],points:[3,4,2]}]};game.culture=90;game.hour=17;game.weather=0;game.team=[1,5,4];explore();cam.ready=false;cycle(.03)""")
hold('youthPage()',43)
ev('startYouth();match.entry=0;match.score=[8,9];match.time=6;match.players.filter(p=>p.team).forEach((q,i)=>{q.x=10+i;q.y=-3+i});match.user.x=5.5;match.user.y=0;match.user.lock=0;cam.ready=false;match.players[0].points=2;match.players[1].points=4;match.players[2].points=2;acc=0')
for i in range(220):
 ev(('keys={Space:true};' if i<13 else 'keys={};')+'cycle(1/24)')
 if ev("mode==='result'&&!match.outro"):break
 if ev("match.outro?.age>5.7"):break
 v.stdin.write(p.screenshot(type='jpeg',quality=94))
assert ev('game.academy.graduated')
hold('command("Space");explore();youthPage()',45)
v.stdin.close()
assert v.wait()==0
browser.close()
