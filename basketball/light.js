// Project a linked silhouette onto the ground before painting any actors.
function floorLight(c,people,hour,weather,indoor){
 if(!opt.quality)return
 const night=indoor||hour>=19||hour<5
 const sun=-Math.sin((hour-12)*Math.PI/14)
 c.save()
 for(const p of people){
  const [x,y]=project(p.x,p.y)
  if(Math.abs(x-cam.x)*cam.k>W/2+120||Math.abs(y-cam.y)*cam.k>H/2+120)continue
  const h=CastArt.rig(p,t),step=h.step*9,dx=night?bound(x/740,-.38,.38):sun*.88,dy=night?.27:.22+.34*Math.abs(sun)
  c.save();c.translate(x,y)
  if(opt.quality>1&&p.color){
 const spot=c.createRadialGradient(0,0,1,0,0,19);spot.addColorStop(0,'#100d2c63');spot.addColorStop(1,'#1f153600')
 c.save();c.globalAlpha=1/(1+2*(p.z||0));c.scale(1,.46);c.fillStyle=spot;c.fillRect(-20,-20,40,40);c.restore()
 }
 if(weather===3&&!indoor&&(p.id<=19||p.junior)&&opt.quality>1){
   c.save();c.transform(.98,0,.04,-.55,0,2);c.globalAlpha=night?.21:.145;drawPerson(c,p,replay?.view?.time??t);c.restore()
  }
  c.transform(1,0,-dx,-dy,0,0)
  c.globalAlpha=weather===3?.10:night?.21:weather?.14:.235
  c.fillStyle='#211e3b';c.beginPath()
  const limb=(a,b,w)=>{let u=b[0]-a[0],v=b[1]-a[1],r=w/(Math.hypot(u,v)||1);c.moveTo(a[0]-v*r,a[1]+u*r);c.lineTo(b[0]-v*r,b[1]+u*r);c.lineTo(b[0]+v*r,b[1]-u*r);c.lineTo(a[0]+v*r,a[1]-u*r);c.closePath()}
  for(const j of [-1,1]){
   limb([j*3,h.hip],[j*5+step*j*h.f,-h.z-2],3.7)
   limb([h.neck[0]+j*5,h.shoulder],[h.neck[0]+j*(h.guard?19:10),h.shoulder+17-h.lift*32-j*step],3)
  }
  limb([0,h.hip+2],h.neck,8)
  c.moveTo(h.head[0]+10,h.head[1]);c.ellipse(...h.head,10,12,0,0,Math.PI*2,true);c.fill()
  c.restore()
 }
 c.restore()
}
function courtAir(c,hour,weather){
 if(opt.quality<2||weather===3)return
 const night=hour>=19||hour<5
 if(!night&&hour>8&&hour<16)return
 const clock=opt.still?0:t
 c.save()
 const haze=c.createLinearGradient(0,0,0,H*.57)
 haze.addColorStop(0,night?'#142b5954':'#ffb06622');haze.addColorStop(1,'#fbd39100')
 c.fillStyle=haze;c.fillRect(0,0,W,H)
 const edge=c.createRadialGradient(W*.5,H*.48,0,W*.5,H*.48,Math.hypot(W,H)*.54)
 edge.addColorStop(.54,'#07192c00');edge.addColorStop(1,night?'#06142864':'#25143239')
 c.fillStyle=edge;c.fillRect(0,0,W,H);c.restore()
 c.save();c.globalCompositeOperation='screen'
 const x=hour<9?0:W
 const sun=c.createRadialGradient(x,0,0,x,0,W*.8)
 sun.addColorStop(0,night?'#68baff19':'#ffad5740');sun.addColorStop(1,'#ef732100');c.fillStyle=sun;c.fillRect(0,0,W,H)
 for(let i=0;i<40;i++){
  const u=(i*.618+clock*.008)%1,v=(i*.347+Math.sin(clock*.52+i)*.024+1)%1
  c.globalAlpha=.22+.17*Math.sin(i*3+clock*1.4);c.fillStyle=night?'#c6f6ff':'#ffeb9d'
  c.beginPath();c.arc(u*W,v*H,(i%4+1)*.45,0,7);c.fill()
 }
 c.restore()
}
