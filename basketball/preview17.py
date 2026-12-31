from probe import *
import subprocess
p.set_viewport_size({'width':450,'height':844})
ev("""window.manual=true;game=fresh();game.name='صقور حماسة';game.step=8;game.team=[1,4,5];game.culture=78;explore();window.roundTest=()=>{play(3,true);match.step(.01);for(const r of match.players)r.seconds=37;match.players[0].points=5;match.players[0].completed=2;match.players[1].points=match.o.target-5;match.players[2].boards=2;match.players[3].points=3;match.players[4].points=2;match.score=[match.o.target,5];result();leaveScene(match);cycle(.02)};for(let j=0;j<6;j++){roundTest();explore()}roundTest();document.querySelector(".pressBtn").click()""")
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','20','-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','17','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/mnt/data/Above-The-Rim-v17-Preview.mp4'],stdin=subprocess.PIPE)
for action in ['',"document.querySelectorAll('.menu button')[1].click()","statsPage(game,league,0)","statsPage(game,league,1)","statsPage(game,league,2)"]:
 if action:ev(action)
 p.wait_for_timeout(400)
 still=p.screenshot(type='jpeg',quality=96)
 for j in range(55):v.stdin.write(still)
v.stdin.close()
assert v.wait()==0
browser.close()
