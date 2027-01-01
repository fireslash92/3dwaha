// Manga on top of the match: speed lines, impact words, the eyes before a signature move, a ribbon behind the ball.
let manga={m:null,words:[],cut:null,trail:[],shake:0,now:0,rush:0}
const MANGA={dunk:['دانك!!','SLAM!!'],oop:['أليوب!!','ALLEY-OOP!!'],putback:['متابعة!!','PUTBACK!!'],three:['ثلاثية!','THREE!'],block:['صدّة!!','DENIED!!'],grab:['مسكها!!','SNATCHED!!'],steal:['خطفها!','STEAL!'],ankle:['كسره!!','ANKLES!!'],wall:['جدار!','WALL!']}
function mangaWord(kind,x,y,z,col,big){const w=MANGA[kind];if(!w||manga.words.some(q=>manga.now-q.at<.25&&!big))return;manga.words=manga.words.filter(q=>manga.now-q.at<.3).slice(-1);manga.words.push({s:w[opt.en?1:0],x,y,z,col,big,at:manga.now,tilt:-.13+.06*Math.sin(manga.now*9)});if(big)manga.shake=manga.now}
// Reads the same public numbers as the box score; the simulation does not know it is being drawn.
function mangaWatch(m,dt){
 const g=manga;g.now+=dt
 if(g.m!==m){Object.assign(g,{m,words:[],cut:null,trail:[],shake:-9,rush:0});g.was=m&&{made:m.scoring?.length||0,blocks:m.stats.map(s=>s.blocks),steals:m.stats.map(s=>s.steals),broke:m.broke?.at??-9,grab:m.grabbed??-9,wall:m.walled??-9,power:m.players.map(p=>p.power>0)}}
 if(!m||replay||!m.n)return
 const a=g.was,b=m.ball,col=t=>t?'#ff5a4d':'#ffd23e',made=m.scoring?.length||0
 if(made>a.made){const e=m.scoring[made-1],k=m.lastMake?.kind,x=e.team?-12.4:12.4;a.made=made;if(MANGA[k])mangaWord(k,x*.93,0,3.3,col(e.team),true);else if(e.value===3)mangaWord('three',x*.93,0,3.3,col(e.team))}
 m.stats.forEach((s,t)=>{if(s.blocks>a.blocks[t]){a.blocks[t]=s.blocks;mangaWord(m.grabbed>a.grab?'grab':'block',b.x,b.y,b.z+.5,col(t),true)}if(s.steals>a.steals[t]){a.steals[t]=s.steals;mangaWord('steal',b.x,b.y,b.z+1.2,col(t))}})
 if(m.grabbed>a.grab)a.grab=m.grabbed
 if(m.broke&&m.broke.at>a.broke){a.broke=m.broke.at;const p=m.broke.by;mangaWord('ankle',p.x,p.y,2.3,col(p.team),true)}
 if(m.walled>a.wall){a.wall=m.walled;mangaWord('wall',b.x,b.y,2.2,col(0))}
 m.players.forEach((p,i)=>{const on=p.power>0;if(on&&!a.power[i]&&(m.human?.(p)||p===m.user)&&!opt.still)mangaCut(p);a.power[i]=on})
}
// The portrait has to be taken before the frame is filmed: both use the same picture buffer.
function mangaCut(p){
 toastUntil=t // the strip already carries the name
 const c=document.createElement('canvas');c.width=900;c.height=300;const q=c.getContext('2d');q.translate(450,150+((stage3D()?Stage3D.headOf(p)-(p.z||0):1.95)/1.1-.15)*468);q.scale(8.6,8.6)
 drawPerson(q,{...p,x:0,y:0,z:0,vx:0,vy:0,speed:0,has:false,power:0,face:1.25,action:'focus',phase:.3,id:p.id},.4)
 manga.cut={c,at:manga.now,name:(SIGNATURE[p.id]||SIGNATURE[3]),col:p.team?'#c22f4a':'#0f8f8b'}
}
function speedLines(c,x,y,k,seed){
 if(k<=.02)return
 const R=Math.hypot(W,H),n=46;c.save();c.fillStyle='rgba(255,255,255,'+(.62*k).toFixed(3)+')';c.beginPath()
 for(let i=0;i<n;i++){const r=Math.abs(Math.sin(i*127.1+seed*311.7)*43758.5)%1,s=Math.abs(Math.sin(i*269.5+seed*183.3)*43758.5)%1,a=(i+r)/n*6.283,w=.006+.016*s,o=Math.min(W,H)*(.42+.34*r)+R*.25*(1-k);c.moveTo(x+Math.cos(a)*o,y+Math.sin(a)*o);c.lineTo(x+Math.cos(a-w)*R*1.3,y+Math.sin(a-w)*R*1.3);c.lineTo(x+Math.cos(a+w)*R*1.3,y+Math.sin(a+w)*R*1.3)}
 c.fill();c.restore()
}
function mangaTrail(c,b){
 const g=manga,T=g.trail,live=b&&['shot','pass'].includes(b.mode)
 if(live){const l=T[T.length-1];if(l&&Math.hypot(l[0]-b.x,l[1]-b.y,l[2]-b.z)>2.5)T.length=0;T.push([b.x,b.y,b.z,g.now])}
 while(T.length&&(g.now-T[0][3]>.34||!live&&T.length))T.shift()
 if(T.length<3||opt.still)return
 const P=T.map(q=>Stage3D.at(q[0],q[1],q[2])),hot=b.mode==='shot'&&(b.shooter?.power>0||match?.shotFeedback?.perfect&&match.shotFeedback.team===b.shooter?.team),base=bound(cam.k*6.4,3,11)
 const band=(f,k)=>{c.beginPath();const S=[];for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],e=P[Math.min(P.length-1,i+1)],l=Math.hypot(e[0]-a[0],e[1]-a[1])||1,w=base*k*(i/(P.length-1));S.push([P[i][0]-(e[1]-a[1])/l*w,P[i][1]+(e[0]-a[0])/l*w,P[i][0]+(e[1]-a[1])/l*w,P[i][1]-(e[0]-a[0])/l*w])}S.forEach(s=>c.lineTo(s[0],s[1]));S.reverse().forEach(s=>c.lineTo(s[2],s[3]));c.closePath();c.fillStyle=f;c.fill()}
 c.save();c.globalAlpha=.85;band(hot?'#ff7a2e':'#ffffffb0',1);band(hot?'#ffe15c':'#ffffff',.5);c.restore()
}
function mangaOver(c,m,people){
 const g=manga,time=opt.still?0:Math.floor(g.now*15)
 if(!opt.still&&m?.n){
  const r=replay?.auto||replay&&!replay.clip,p=r?null:m.owner,drive=p&&(p===m.user||p===m.user2)&&!m.delay&&!m.freeThrow&&!m.entry?/dunk/.test(p.action)?1:Math.hypot(12.4*p.dir-p.x,p.y)<7.5&&p.speed>5.3?.45:0:0
  g.rush+=((r?.55:drive)-g.rush)*.14;const at=r?[W/2,H*.5]:p?Stage3D.at(p.x,p.y,1.2+(p.z||0)):g.eye||[W/2,H/2];if(p||r)g.eye=at;speedLines(c,at[0],at[1],g.rush,time)
 }
 if(replay||!m)return
 const f=g.now-g.shake;if(!opt.still&&f<.10){c.fillStyle='rgba(255,255,255,'+(.42*(1-f/.10)).toFixed(3)+')';c.fillRect(0,0,W,H)}
 for(const w of g.words){
  const u=g.now-w.at,len=w.big?1.05:.8;if(u>len)continue
  let [x,y]=Stage3D.at(w.x,w.y,w.z);const size=Math.min(W*.085,H*.14)*(w.big?1:.72),pop=opt.still?1:u<.09?1.7-.7*(u/.09):1+.05*Math.sin(u*9),out=smooth((u-len+.2)/.2);c.font='700 '+Math.round(size)+'px rim,Arial Black,sans-serif';const tw=c.measureText(w.s).width
  x=bound(x,tw*.62+16,W-tw*.62-16);y=bound(y-size*.5,size*1.5+52,H*.62)
  c.save();c.globalAlpha=1-out;c.translate(x,y);c.rotate(w.tilt);c.scale(pop,pop)
  c.beginPath();for(let i=0;i<30;i++){const a=i/30*6.283,r=i%2?.74:1.02+.16*Math.sin(i*5.3);c.lineTo(Math.cos(a)*(tw*.62+size*.2)*r,Math.sin(a)*size*1.02*r)}c.closePath();c.fillStyle='#1a1226';c.fill();c.scale(.93,.91);c.fillStyle=w.col;c.fill()
  c.save();c.clip();c.fillStyle='#ffffff40';for(let i=-9;i<=9;i++)for(let j=-5;j<=5;j++){const r=size*.055*bound((j+5)/8,0,1);c.beginPath();c.arc((i+(j&1)*.5)*size*.2*1.15,j*size*.2,r,0,7);c.fill()}c.restore()
  c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=size*.24;c.strokeStyle='#1a1226';c.strokeText(w.s,0,0);c.fillStyle='#fff';c.fillText(w.s,0,0);c.restore()
 }
 const q=g.cut,u=q?g.now-q.at:9;if(q&&u<1){
  const into=smooth(u/.12),out=smooth((u-.82)/.18),h=H*.22*into*(1-out),y=H*.245,slant=h*.16,dir=opt.en?1:-1;c.save();c.beginPath();c.moveTo(0,y-h/2+slant);c.lineTo(W,y-h/2-slant);c.lineTo(W,y+h/2-slant);c.lineTo(0,y+h/2+slant);c.closePath();c.save();c.clip();c.fillStyle=q.col;c.fillRect(0,0,W,H)
  c.fillStyle='#ffffff38';for(let i=0;i<22;i++){const r=Math.abs(Math.sin(i*91.7+time)*437.5)%1,yy=y+(r-.5)*H*.3;c.fillRect(((i*.137+u*2.6*(1+r))%1.4-.2)*W*(dir>0?1:1),yy,W*(.15+.3*r),1+3*r)}
  const k=Math.max(W/1100,H*.30/300),ww=900*k,hh=300*k;c.drawImage(q.c,W*(dir>0?.64:.36)-ww/2-dir*(1-into)*W*.3+dir*u*14,y-hh/2,ww,hh)
  const t=T(q.name),fs=Math.min(H*.085,W*.052);c.font='700 '+Math.round(fs)+'px rim,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=fs*.22;c.strokeStyle='#1a1226';const tx=W*(dir>0?.25:.75);c.translate(tx,y);c.rotate(-.06);c.strokeText(t,0,0);c.fillStyle='#fff';c.fillText(t,0,0);c.restore();c.strokeStyle='#1a1226';c.lineWidth=7;c.stroke();c.strokeStyle='#fff';c.lineWidth=2.5;c.stroke();c.restore()
 }
}
const mangaCam=()=>{const f=manga.now-manga.shake;if(opt.still||replay||f>.34)return cam;const k=(1-f/.34)**2*9/cam.k;return {...cam,x:cam.x+Math.sin(f*95)*k,y:cam.y+Math.cos(f*117)*k}}
