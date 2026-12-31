from probe import *
import subprocess
p.set_viewport_size({'width':1088,'height':612})
p.wait_for_timeout(200)
ev('window.manual=true;game.culture=74;game.step=5;game.team=[1,5,4];game.hour=17;game.weather=0;transit("lane",0,0,-8,0);travelAt=-9;guideTo(cityNodes()[2]);cycle(.02)')
v=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','16','-vcodec','mjpeg','-i','-','-i','0.mp3','-af','afade=t=in:d=0.5,afade=t=out:st=13:d=1','-t','14','-c:v','libx264','-crf','18','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart','/mnt/data/Above-The-Rim-v10-Preview.mp4'],stdin=subprocess.PIPE)
for i in range(224):
 cmd={48:'guideTo(cityNodes()[0])',75:"mapView()",93:"transit('lane',2,0,-4,0);guideTo(cityNodes()[2])",131:'guideTo(cityNodes()[0])',150:"game.weather=3;game.hour=20;transit('lane',4,0,-6,0);town().bike=game.day;walk={x:15,y:0}",184:"game.weather=0;game.hour=16;play(3,true);cam.ready=false;keys={KeyG:true,KeyC:true}",193:'keys={Space:true}',202:'keys={}'}.get(i,'')
 ev(cmd+';cycle(1/16)')
 if i%16==0: print(i,ev('[mode,town().where,game.area,page]'),flush=True)
 data=p.screenshot(type='jpeg',quality=90)
 if i%20==0:open('/tmp/preview10-%d.jpg'%i,'wb').write(data)
 v.stdin.write(data)
v.stdin.close()
assert v.wait()==0
browser.close()
