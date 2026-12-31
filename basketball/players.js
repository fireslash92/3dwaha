// Above the Rim | procedural paper-cut characters, 40 projected pixels per metre.
const CastArt=(()=>{
 const ink='#202032',deep='#151723',white='#fff4db',gold='#ffc35c',mint='#5fe3ca',
 S=Math.sin,C=Math.cos,T=Math.PI*2,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),
 tone=['#b86038','#d78a52','#995035','#d58a58','#884730','#b76443','#d98855','#bc6843'],
 shade=['#7c3830','#9d533a','#6b3128','#94503b','#572927','#813933','#a74f38','#863b2f'],
 light=['#ed9a58','#fabc75','#d47b47','#ffbc82','#c06b47','#e99966','#ffc68f','#f69c68'],
 height=[1,.965,1.035,.99,.94,1.13,.98,1],
 colors=['#f8ead3','#ebb144','#864552','#f8ead3','#219b94','#374876','#2d3147','#f3edde'];
 const ease=(a,b,v)=>{const x=clamp((v-a)/(b-a));return x*x*(3-2*x)};
 function rig(p,t){
 const id=+p.id||0, a=p.action||'',v=clamp(p.phase||0),pulse=S(v*Math.PI), q=(p.face??1.5)+(a==='spin'?T*ease(0,1,v):0),
 f=C(q),d=S(q),h=p.hand<0?-1:1,u=p.junior?.90:id===18?1.07:id===19?1.01:height[id]||.96,
 s=clamp((p.speed||0)/6),run= ease(0,.36,s)*(1-.85*ease(.02,.38,p.z||0)),g=p.gait??(t*(p.speed||0)*3.18+id),step=(.93*S(g)+.07*S(g*2))*run,breath=S(t*3.6+id),z=(p.z||0)*40,
 shot=/shoot|layup|dunk|shot|charge/.test(a),block=/block|jump|rebound/.test(a),guard=/defen|guard|shuffle/.test(a),low=/stepback|cross|steal|spin|behind/.test(a),sit=a==='sit', sad=/sad|tired|exhaust|disappoint/.test(a),
 // Load, extend and keep the wrist high through release at 55%.
 gather=ease(0,.18,v),load=gather*(1-ease(.18,.41,v)),settle=ease(.7,1,v),
 lift=shot?ease(.17,.54,v)*(1-settle):block?ease(.01,.34,v)*(1-ease(.6,.98,v)):0,
 crouch=a==='catch'?4*pulse:a==='pass'?2*pulse:sit?13:low?6*pulse:guard?5:shot?7*load+4*ease(.73,.92,v)*(1-ease(.92,1,v)):sad?3:0,
 hip=-31*u-z+crouch-run*(1.3+1.4*s)*C(g)**2,
 lean=s*5+(a==='pass'?4*pulse:a==='catch'?-2*pulse:a==='stepback'?-5*pulse:a==='hesitate'?4*S(2*Math.PI*v):low?7*pulse:sad?4:guard?2:shot?4*load-1.8*lift:0),shoulder=hip-20*u+lean*.33+breath*.72+.45*step,
 // coordinates are lateral, longitudinal and projected height.
 at=(x,y,b)=>[x*d+f*y,b+(d*y-f*x)*.52],
 sway=a==='behind'?h*4*S(v*T):a==='cross'?-h*4*S(v*T):step*.95+.32*run*S(2*g),
 neck=at(sway,lean,shoulder),head=at(sway*.8,lean+1,shoulder-12+(sad?4:0)-lift),
 transfer=/^(cross|behind|spin)$/.test(a),reach=16+lean+run*2*C(g)+(a==='hesitate'?7*pulse:0),side=h*(transfer?-13*C(v*Math.PI):13),
 // A rear wrap follows a wide arc around the hip before exchanging hands.
 wrap=a==='behind'?pulse:0,
 dribble=at(side*(1+1.65*wrap),reach-36*wrap,-40*(p.bounce??.95)-z),
 raised=at(h*(6-3*lift),lean+11+(a==='layup'?6:a==='dunk'?10+5*ease(.52,.66,v):1)*lift,shoulder+4-35*lift+(a==='dunk'?10*ease(.56,.72,v)*(1-settle):0)),
 ball=shot?dribble.map((x,j)=>x+(raised[j]-x)*gather):
 a==='pass'?at(0,lean+9+14*ease(0,.36,v)*(1-ease(.48,1,v)),shoulder+5+7*ease(.6,1,v)):
 a==='catch'?at(0,lean+18-11*ease(0,.69,v),shoulder+4+6*ease(.18,1,v)).map((b,j)=>b+(dribble[j]-b)*ease(.65,1,v)):dribble;
 return {id,a,v,pulse,f,d,h,u,s,run,g,step,breath,z,shot,block,guard,low,sit,sad,lift,crouch,hip,lean,shoulder,at,neck,head,ball};
 }
 function ball(c,x,y,r,angle=0){
 c.save();c.translate(x,y);c.scale(r/7,r/7);
 c.beginPath();c.arc(0,0,7,0,T);c.fillStyle='#ff772c';c.fill();c.strokeStyle=deep;c.lineWidth=1.66;c.stroke();c.clip();
 c.fillStyle='#ad3926';c.beginPath();c.moveTo(-7,1);c.quadraticCurveTo(2,10,6,-6);c.lineTo(9,8);c.lineTo(-7,8);c.fill();
 c.rotate(angle);c.beginPath();c.moveTo(-7,0);c.lineTo(7,0);c.moveTo(-1,-7);c.quadraticCurveTo(2,0,-1,7);
 c.moveTo(-6,-5);c.bezierCurveTo(-2,-3,-2,3,-6,5);c.moveTo(5,-6);c.bezierCurveTo(2,-3,2,3,5,6);c.lineWidth=.98;c.stroke();c.rotate(-angle);
 c.fillStyle='#ffdb84';c.beginPath();c.ellipse(-2.4,-4,2.6,1.1,-.45,0,T);c.fill();c.restore();
 }
 function draw(c,p,t=0){
 const {id,a,v,pulse,f,d,h,u,s,run,g,step,breath,z,shot,block,guard,low,sit,sad,lift,crouch,hip,lean,shoulder,at,neck,head,ball:B}=rig(p,t);
 const i=id%8,skin=tone[i],mid=shade[i],lit=light[i],kit=p.color||colors[i],civil=!p.color,
 robe=civil&&[0,3,6,7].includes(i),veil=robe&&i===6,cap=robe&&!veil,
 hair=i===3||i===7?'#454152':i===1?'#4e2b2a':deep,
 near=f>=0?-1:1, joy=/celebr|cheer|happy|lift/.test(a),back=d<-.45;
 c.save();c.lineJoin=c.lineCap='round';
 function paint(fill,stroke,w){if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
 function oval(x,y,w,h,col,outline=null,k=1.6){c.beginPath();c.ellipse(x,y,w,h,0,0,T);paint(col,outline,k)}
 function poly(fill,...pts){c.beginPath();c.moveTo(...pts[0]);for(let j=1;j<pts.length;j++)c.lineTo(...pts[j]);c.closePath();paint(fill,ink,1.55)}
 function line(col,w,...pts){c.beginPath();c.moveTo(...pts[0]);for(let j=1;j<pts.length;j++)c.lineTo(...pts[j]);paint(null,col,w)}
 function stroke(col,w,...pts){line(ink,w+2.6,...pts);line(col,w,...pts)}
 oval(5,1,17+z*.09,5+z*.025,'rgba(35,23,42,.21)');oval(0,.5,10,3,'rgba(35,23,42,.21)');
 // Use travel velocity rather than gaze for defenders who shuffle backwards.
 // Cancel floor motion during stance. A smooth swing brings the shoe forward.
 const hasVelocity=Number.isFinite(p.vx)&&Number.isFinite(p.vy)&&p.speed>.1,
 invLength=Math.hypot(22*f+24*d,40*d-13*f)||1,
 gaitRatio=hasVelocity?3.18:2.7,
 tx=(hasVelocity?(40*p.vx-24*p.vy)/p.speed:1192*f/invLength)/gaitRatio,
 ty=(hasVelocity?(13*p.vx+22*p.vy)/p.speed:1192*d/invLength)/gaitRatio;
 function leg(j){
 const theta=Math.atan2(-S(g)*j,-C(g)*j),span=1.42-.51*s,
 inAir=clamp((Math.abs(theta)-span)/(Math.PI-span)),arc=S(inAir*Math.PI*.5)**2,
 stride=run*(-theta+Math.sign(theta)*Math.PI*ease(0,1,inAir)),
 raise=arc*run*(4+8*s)*(1+.17*S(g)*j)+3*ease(0,.5,p.z||0),
 foot=at(j*(guard?11:5),sit?14:-z*.19,-3-raise-z*(j===h?.67:1));
 foot[0]+=tx*stride;foot[1]+=ty*stride;
 const knee=at(j*(guard?8:4),sit?15:2+crouch*.8+z*(j===h?.36:.1)+4*arc*run,hip+13*u-raise*.52);
 knee[0]+=tx*stride*.52;knee[1]+=ty*stride*.52;
 if(z<1&&raise<1.5)oval(foot[0],foot[1]+3,6,1.95,'rgba(28,15,37,.19)');
 const top=at(j*4,0,hip),sock=[foot[0]*.64+knee[0]*.36,foot[1]*.64+knee[1]*.36];
 stroke(mid,5.8,knee,foot);line(skin,3,knee,sock);stroke(white,5.8,sock,foot);
 line(kit,1.5,[sock[0]-2.6,sock[1]],[sock[0]+2.6,sock[1]]);
 stroke(ink,9,top,knee);line('#363849',6,[top[0]-1,top[1]],[knee[0]-1,knee[1]-1]);line(kit,2,[top[0]+j*3,top[1]],[knee[0]+j*3,knee[1]-1]);
 c.save();c.translate(...foot);c.scale((f+j*.18)<0?-1:1,1);c.rotate(d*.32+raise*.043);
 poly(i===4?gold:white,[-4,1],[-3,-3],[1,-3],[4,-1],[5+Math.abs(f)*3,0],[5+Math.abs(f)*3,2],[-4,2]);line(robe?mid:kit,2,[-2,-1],[.4,.25],[3,-.5]);
 line('#131e3880',1.4,[-3,1],[3,1]);line('#ffcd81',.95,[1,-2],[3,-.4])
 line(kit,1.28,[-3,0],[-1,.6],[3,-1]);line('#465268',.85,[-3,1.45],[4+Math.abs(f)*3,1.45]);
 line(white,.72,[-1.5,-1.8],[-.6,-.45]);c.restore();
 }
 function arm(j){
 const transfer=/^(cross|spin|behind)$/.test(a),hold=p.has&&j===(transfer&&v<.5?-h:h),start=at(j*7,lean,shoulder+1);let target;
 start[1]+=j*step*1.3;start[0]+=neck[0]-f*lean;start[1]+=neck[1]-shoulder-d*lean*.52;
 if(a==='lift'){start[1]-=6*p.cupLift;target=[j*13,shoulder+10-38*p.cupLift]}
 else if(shot){
 const track=a==='dunk'?1-ease(.62,.86,v):j===h?1-ease(.81,.99,v):1-ease(.34,.58,v),
 wrist=at(j*9,lean+5,shoulder+15),flick=ease(.5,.64,v);
 target=[wrist[0]*(1-track)+(B[0]+(j===h?f*(5*flick-3):j*5))*track,
 wrist[1]*(1-track)+(B[1]+5+flick*2)*track];
 }
 else if(a==='celebrate'&&id%2){const punch=ease(.1,.33,v)*(1-ease(.62,.94,v));target=at(j*(9+5*punch),lean+7,shoulder+(j===h?10-25*punch:13-7*pulse))}
 else if(a==='celebrate'&&id%2===0){const pump=ease(0,.24,v)-.55*ease(.28,.53,v)+.55*ease(.56,.78,v);target=at(j*11,lean+5,shoulder+(j===h?10-31*pump:9-9*pulse))}
 else if(joy||block){const wave=joy?S(t*8+j+id):0;target=at(j*(13+3*wave),lean+3,shoulder-(joy?16+3*wave:lift*21-4))}
 else if(/pass|catch/.test(a)){
 const spread=a==='pass'?4+5*ease(.42,1,v):5-2*pulse;
 target=[B[0]+j*spread*d,B[1]+2-j*spread*f*.52]
 if(a==='catch'&&j!==h){const end=at(j*10,lean+2,shoulder+14);target=target.map((b,k)=>b+(end[k]-b)*ease(.55,1,v))}
 }
 else if(hold)target=[B[0],Math.min(shoulder+16,B[1]-5)];
 else if(transfer)target=at(j*(11+7*pulse),lean+(a==='behind'?-6:6)*pulse,shoulder+14-7*pulse);
 else if(guard||a==='steal')target=at(j*(guard?22:10),lean+(guard?6:18),shoulder+4+j*4);
 else if(a==='talk'&&j===1)target=at(13,11,shoulder+3+S(t*6)*4);
 else if(sad||sit)target=at(j*6,12,hip+5);
 else target=at(j*10,lean-j*step*(9+5*s),shoulder+17-run*5+j*step*5+breath);
 let dx=target[0]-start[0],dy=target[1]-start[1],r=Math.hypot(dx,dy)||.01;
 const reachLimit=a==='lift'?24:23;if(r>reachLimit){dx*=reachLimit/r;dy*=reachLimit/r;r=reachLimit;target=[start[0]+dx,start[1]+dy]}
 // Maintain the same pole across sudden changes in dribble height and lateral direction.
 const elbowPole=j+(clamp(j*.44-f*1.47,-1,1)-j)*clamp((dy+4)/10);
 let bend=Math.sqrt(Math.max(0,11.5**2-r*r))*elbowPole;
 let elbow=[start[0]+dx/2+dy/r*bend,start[1]+dy/2-dx/r*bend];
 if(p.medal&&(joy||a==="lift"))elbow=[start[0]+j*9,start[1]+dy*.36+1];
 if(shot)elbow=[start[0]+dx*.55+f*(6-5*lift),start[1]+dy*.5+4-3*lift];
 stroke(robe?kit:mid,robe?7:5,start,elbow,target);
 if(!robe){line(skin,3.6,start,elbow,target);line(lit,1.2,[start[0]-1,start[1]-1],[elbow[0]-1,elbow[1]-1])}
 if(civil&&!robe)line(kit,7,start,[(elbow[0]+start[0])*.5,(elbow[1]+start[1])*.5]);
 if(!civil&&j!==h&&(i===1||i===5)){
 const sleeve=i===1?'#203049':'#f7ebcd'
 line(sleeve,5.5,start,elbow,[elbow[0]*.56+target[0]*.44,elbow[1]*.56+target[1]*.44])
 line(gold,1.7,[elbow[0]-2,elbow[1]],[elbow[0]+2,elbow[1]])
 }
 if(j===h&&!robe)line(i===2?ink:white,6,[target[0]*.68+elbow[0]*.32,target[1]*.68+elbow[1]*.32],[target[0]*.77+elbow[0]*.23,target[1]*.77+elbow[1]*.23]);
 oval(...target,3.15,3.6,skin,ink,1.3);
 if(hold||shot||block){
 const tip=shot?lift*(ease(.48,.67,v)*6-3):block?-4:1;
 line(skin,2.6,[target[0],target[1]-1],[target[0]+3*f,target[1]+tip]);
 line(lit,.95,[target[0]-1,target[1]-1.5],[target[0]+2*f,target[1]+tip-.75])
 }
 }
 const behind=a==='behind'&&pulse>.6,occluded=behind?d>.45:back;
 if(p.has&&occluded)ball(c,...B,6.6,t*5);
 const frontArm=shot&&!back?h:near;
 if(a!=="lift")arm(-frontArm);leg(-near);leg(near);
 const [x,y]=neck,w=9-Math.abs(f)*2+(i===3?2:0), flutter=run*(1.25*S(g*2-.8)+.48*S(3*g+id)),drift=-f*s*2.5,
 hem=robe?hip+22+flutter:hip+1+flutter*.54;
 const seam=drift+flutter*.44;
 poly(kit,[x-w,y],[x-3,y-3],[x+4,y-3],[x+w,y],[8,hip-6],[(robe?15:10)+seam,hem+flutter*.48],[seam,hem+1],[(robe?-14:-10)+seam,hem-flutter*.48],[-8,hip-7]);
 c.beginPath();c.moveTo(x+w,y+1);c.lineTo(7,hip-6);c.lineTo(robe?14:9,hem);c.lineTo(-7,hem);c.lineTo(4,hem-4);c.lineTo(1,hip-8);c.fillStyle='rgba(28,18,49,.28)';c.fill();
 line('rgba(255,239,168,.74)',1.5,[x-w+1,y],[x-w+1,y+5]);
 if(!robe){
 if(!civil){
 const shade=c.createLinearGradient(x-w,y,x+w,y+6)
 shade.addColorStop(0,'#ffe9b331');shade.addColorStop(.42,'#ffffff08');shade.addColorStop(1,'#10193540')
 {c.beginPath();c.moveTo(x-w+1,y);c.lineTo(x+w-1,y);c.lineTo(7,hip-6);c.lineTo(8+seam,hem-1);c.lineTo(-8+seam,hem-1);c.lineTo(-7,hip-7);c.closePath();c.fillStyle=shade;c.fill()}
 line('#10132b55',1.2,[-6,hip-4],[seam-3,hip-5-flutter],[3,hip-4])
 line('#fff5d968',.9,[x-w+2,y+1],[-6,hip-7],[seam-8,hem-1])
 line('#ffdf9a',1.25,[x+w-1,y+1],[x+w-1,y+5])
 }
 line(white,1.8,[x-4,y-1],[x,y+3],[x+4,y-1]);
 line('rgba(255,255,255,.67)',1.2,[-8+seam,hem-2-flutter*.4],[seam,hem-1.2],[7+seam,hem-2+flutter*.4]);
 if(!civil){
 const stripe=f>0?-1:1;
 line(ink,2.4,[x+stripe*(w-1.5),y+4],[stripe*5.9,hip-6],[stripe*8+seam,hem-2]);
 line(white,.9,[x+stripe*(w-2.5),y+4],[stripe*4.9,hip-6],[stripe*7+seam,hem-2]);
 if(d>.4){poly(gold,[x+2,y+3],[x+6,y+3],[x+5.5,y+5.5],[x+4,y+6.5],[x+2.5,y+5.5]);line(white,.75,[x+3,y+4],[x+5,y+4])}
 line('#fff8ddaa',.8,[x-6,y+4],[x-3,y+5]);
 }
 if(!civil){
 for(let j of [-1,1]){
 line('#ffefbb99',.88,[x+j*(w-1),y+1],[x+j*(w-2),y+5],[j*6,hip-6])
 line('#18233960',1.05,[seam+j*6,hem-4],[seam+j*2,hem-6])
 }
 if(!back)for(const j of [-1,1]){line('#ffefbbcc',1.3,[x+j*7,y+1],[x+j*6,y+4]);line('#14243777',1,[x+j*6,y+5],[x+j*6,y+7])}
 if(Math.abs(d)>.36)for(const j of [-1,1])line('#ffcf76',.94,[seam+j*7,hem-2],[seam+j*4,hem-3],[seam+j*3,hem-2])
 if(p.junior)line('#ffce65',1.25,[seam-7,hem-4],[seam,hem-3],[seam+7,hem-4])
 }
 if(p.medal){line('#fef6cc',3,[x-5,y],[x,y+11],[x+5,y]);line('#a4233a',1.7,[x-5,y],[x,y+11],[x+5,y]);oval(x,y+12,3,3,gold,'#95531c',1);oval(x-.6,y+11,1.35,1,white)}
 if(!civil&&!p.medal&&Math.abs(d)>.33){c.save();c.translate(x*.6+(back?-1:1)*f*4,y+13);c.scale(.65+.35*Math.abs(d),1);c.font='900 10px Arial,sans-serif';c.textAlign='center';c.fillStyle=white;c.strokeStyle=ink;c.lineWidth=1.5;const n=String(p.number??id+1);c.strokeText(n,0,0);c.fillText(n,0,0);c.restore()}
 }else if(!back&&!veil)line('#bc9766',1.25,[x,y],[x+f*4,y+9],[x+f*4,y+12]);
 stroke(mid,6,[x,y],[head[0],head[1]+7]);
 if(a==='lift'&&p.cupLift>.87)goldCup(c,shoulder+12-38*p.cupLift)
 // Portrait layer, mirrored around the local sagittal axis.
 c.save();c.translate(...head);c.scale(f<0?-1:1,1);c.rotate(sad?.21:joy?-.14:s*.09);
 const yaw=Math.abs(f),nose=yaw*7;
 if(veil)poly(ink,[-11,-1],[10,0],[11,11],[8,19],[-11,13],[-13,10]);
 oval(0,0,10.4,11.6,hair,ink);
 if(!back){
 c.beginPath();c.moveTo(-9,-4);c.quadraticCurveTo(-1,-14,9,-6);c.lineTo(10,1);c.lineTo(10+yaw*1.8,3);c.lineTo(10,4);c.quadraticCurveTo(10,11,nose*.65,11);c.quadraticCurveTo(-10,10,-9,-4);paint(skin,ink,1.45);
 c.beginPath();c.moveTo(-8,-4);c.quadraticCurveTo(-8,8,nose+2,9);c.quadraticCurveTo(-9,13,-9,0);paint(mid);
 if(i===3||i===7||i===2||i===4){c.beginPath();c.moveTo(-9,1);c.quadraticCurveTo(-4,8,nose,6);c.lineTo(10,4);
 c.quadraticCurveTo(9,i===3?15:12,nose*.7,12);c.quadraticCurveTo(-10,10,-9,1);paint(hair)}
 if(!veil){oval(-8,.9,2.8,3.4,skin,mid,1);line(mid,.96,[-9,1],[-8.4,.1],[-7.5,.95]);}
 const focus=shot||block||guard||low||s>.68;
 if(!sad)oval(nose-4,4.3,1.75,.62,lit);
 if(i===3||i===7){line('#bfb5a6',.8,[-6,6],[-5.5,7.6]);line('#bfb5a6',.8,[-4,7.6],[-3.5,9]);}
 if((p.energy??1)<.3||a==='tired')oval(-5.75,-.3,1,1.6,'#ade9e7');

 for(const j of [-1,1]){
 const ex=nose+j*4.05;if(ex>9)continue;
 if(joy||((t+id*.9)%4.3<.12))line(ink,1.6,[ex-1.6,2],[ex,1],[ex+1.3,2]);
 else{
 const eye=focus?1.5:1.94;
 oval(ex,1.66,1.76,eye,white);
 oval(ex+.35*yaw,1.48-.3*lift,1.32,eye,deep);oval(ex+.48,.86,.5,.54,white);if(!focus)oval(ex-.18,2.45,.34,.25,lit);
 line(ink,.77,[ex-1.55,.26],[ex+1.34,.19]);
 }
 const tilt=sad?-.96:joy?-.3:focus?.94:a==='talk'?.38+.5*S(t*3):.42;
 line(ink,1.55,[ex-1.8,-1.9-j*tilt],[ex+1.7,-1.9+j*tilt]);
 }
 for(let cheek of [-1,1])oval(nose+cheek*5.2,4.48,1.8,.88,'#b03b343a')
 if(focus&&s>.5){oval(-7,1.8,1,1.65,'#d5f5ffb0');oval(-7,.94,.5,.5,white)}
 line(lit,1.3,[nose-1,3],[nose,4],[nose+1,4]);
 if(joy||a==='talk'){
 let opening=joy?1.92:.38+Math.abs(S(t*11))*1.42;
 oval(nose,7,joy?3:2.3,opening,'#6e2932',ink,.76);
 if(opening>.82)line(white,.96,[nose-1.5,6.52],[nose+1.5,6.52]);
 }else if(focus)line(ink,1.2,[nose-1.8,6.7],[nose+1.4,6.6]);
 else line(i===3||i===7||i===2||i===4?skin:ink,1.2,[nose-1.9,6.7],[nose,6.9],[nose+1.6,sad?7.8:6.3]);
 }
 if(cap){
 if(i===7){
 oval(0,-7,12,7,'#884341',ink);
 line(gold,2,[-10,-6],[-4,-6],[8,-11]);line('#dc8561',2.5,[-7,-12],[0,-7],[10,-5]);
 }else{
 poly(white,[-11,-4],[-10,-12],[-6,-14],[7,-14],[10,-12],[11,-4],[0,-5]);
 for(let j=-8;j<10;j+=4)line('#b47a54',1.4,[j-1,-8],[j,-10],[j+1,-8],[j,-6.5],[j-1,-8]);
 line('#b47a54',1,[-9,-12],[9,-12]);
 }
 }else if(veil){
 c.beginPath();c.moveTo(-10,6);c.bezierCurveTo(-15,-19,9,-18,10,-5);c.lineTo(3,-7);c.quadraticCurveTo(-9,-4,-7,11);paint('#343148',ink,1.7);
 line(mint,1.2,[-10,7],[-10,0],[-7,-6],[-2,-9]);
 }else{
 const locks=[
 [[-10,1],[-11,-6],[-14,-7],[-8,-9],[-10,-13],[-4,-12],[-2,-16],[2,-13],[9,-14],[7,-11],[12,-9],[9,-5],[2,-6],[-2,-3],[-3,-6],[-7,-3],[-7,1]],
 [[-10,-2],[-11,-10],[-6,-13],[4,-12],[11,-10],[10,-6],[0,-5],[-7,-6],[-7,-2]],
 [[-10,2],[-10,-10],[-2,-13],[8,-13],[12,-10],[7,-5],[3,-4],[5,-7],[-6,-5],[-8,2]]
 ];poly(hair,...locks[i%3]);
 if(i===4||i===5||i===1){for(let k=0;k<6;k++)oval(-9+k*3.7,-8-4*S(k*Math.PI/5),3.7,3.6,hair)}
 line(i===1?'#ab6243':'#514453',1.7,[-9,-8],[-6,-10],[-2,-11]);
 if(i===0||i===4)line(i===4?gold:mint,2.55,[-10,-3],[-2,-4],[9,-4]);
 if(!civil&&id===0){line('#f2d48b',1.25,[-9,-6],[-6,-7],[-4,-8]);line('#82f1cf',1,[-7,-3],[-3,-3.5])}
 if(!civil&&i===2){
 line('#202238',3.6,[-10,-4],[0,-5],[10,-5])
 line('#ffcd73',1.4,[-10,-5],[0,-6],[10,-6])
 line(white,1,[5,-4],[7,-4])
 }
 if(!civil&&i===0){
 const flap=run*2*S(g*2)+.6*S(t*4);
 poly(mint,[-9,-5],[-16,-3+flap],[-13,1+flap],[-9,-2])
 line('#ffe3a1',1.1,[-10,-4],[-14,-2+flap])
 }
 if(id===18||id===19)line(id===18?'#ff7243':'#e2f6ff',3,[-10,-4],[0,-5],[10,-4]);
 if(i===2)line('#8f6053',1.5,[-9,-3],[-6,-5]);
 }
 c.restore();
 if(a==='lift'){if(p.cupLift<=.87)goldCup(c,shoulder+12-38*p.cupLift);arm(-frontArm)}
 arm(frontArm);
 if(p.has&&!occluded)ball(c,...B,6.6,t*5);
 if(p.has&&occluded&&Math.abs(B[0])<14){c.globalAlpha*=.48*clamp((14-Math.abs(B[0]))/6);ball(c,...B,6.6,t*5)}
 c.restore();
 }
 return {draw,ball,rig};
})();
function drawPerson(c,p,t){if(stage3D()&&!lens&&Stage3D.sprite(c,p,t))return;CastArt.draw(c,p,t)}
function drawBall(c,x,y,r,angle){CastArt.ball(c,x,y,r,angle)}
function personBall(p,t=0){return CastArt.rig(p,t).ball}
