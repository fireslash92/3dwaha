// Keep the closing sequence and a separate, bounded highlight. Never re-run physics.
function filmMatch(m){
 const shot=m.scoring?.length||0
 const frame={p:m.players.map(p=>({...p})),b:m.owner?null:{...m.ball},i:m.players.indexOf(m.user),n:[...m.net],time:m.t,event:m.reaction}
 highlight.push(frame)
 if(highlight.length>126)highlight.shift()
 if(shot>(m.filmed||0)){
  m.filmed=shot
  const e=m.scoring[shot-1],diff=e.total-m.score[1-e.team]
  const clinch=diff>0&&(e.total>=m.o.target||e.time<=0)
  const rank=100*clinch+30*(e.time<=10&&diff>=0&&diff<=e.value)+5*e.value+(!e.team?2:0)
  if(rank>=(m.clip?.rank??-1)){
   const frames=highlight.slice(-76)
   m.clip={rank,frames,hit:frames.length-1,side:e.team?-1:1,clinch,value:e.value,score:[...m.score],index:m.players.indexOf(m.ball.shooter)}
  }
 }else if(m.clip&&m.clip.frames.length<m.clip.hit+25&&m.delay>0&&m.ball.mode==='scored')m.clip.frames.push(frame)
}
function cinemaStart(m,back){
 reset();cam.ready=false
 replay={at:0,back,clip:m.clip,frames:m.clip.frames}
}
function cinemaTick(dt){
 const r=replay
 if(r.auto){r.age+=dt;const d=r.at-r.hit0;r.at+=dt*(d< -19?30:d<4?12.5:20);if(r.at>=r.frames.length-1||d>=10)endAuto();return}
 const d=r.clip?r.at-r.clip.hit:0
 r.at+=dt*(!r.clip?13:d< -23?28:d<6?10:d<9?20:12)
 if(r.at>=(r.frames||highlight).length)pause()
}
function cinemaFrame(r){
 const frames=r.frames||highlight,i=Math.floor(r.at),a=frames[i],b=frames[i+1]
 if(!b||!r.clip)return a
 const w=r.at-i
 function tween(p,q){
  if(!p||!q||p.id!==q.id||dist(p,q)>1)return p
  const out={...p}
  for(const k of ['x','y','z','speed','bounce','phase','gait','angle','face']){
   let delta=q[k]-p[k]
   if(!Number.isFinite(delta)||k==='phase'&&delta<0)continue
   if(k==='face')delta=Math.atan2(Math.sin(delta),Math.cos(delta))
   out[k]+=w*delta
  }
  return out
 }
 return {...a,p:a.p.map((p,j)=>tween(p,b.p[j])),b:tween(a.b,b.b)}
}
function cinemaView(r,frame,wide){
 const h=r.clip,d=r.at-h.hit,p=frame.b||frame.p.find(q=>q.has)||frame.p[h.index]||frame.p[0]
 const [x,y]=project(p.x,p.y,frame.b?p.z:1.1),[a,b]=project(h.side*12.4,0,3.05)
 if(opt.still)return [h.side*260,h.side*90-70,1130]
 if(h.auto){
  // Keep the scorer's feet and the ring in the same frame, closing in slowly.
  const q=frame.p[h.index]||p,[sx,sy]=project(q.x,q.y),u=smooth((d+38)/42),s=Math.max(600-90*u,Math.abs(a-sx)*1.5+230,Math.abs(sy-b)*2.1+190)
  return [sx+(a-sx)*.55,(sy+b)/2-12,s]
 }
 if(d>=9&&frame.p[h.index]){
  if(!r.cut){cam.ready=false;r.cut=true}
  const hero=frame.p[h.index],[sx,sy]=project(hero.x,hero.y)
  return [sx,sy-37,335-48*smooth((d-9)/15)]
 }
 const shift=.09+.85*smooth((d+34)/35)
 return [x+(a-x)*shift,y+(b-y)*shift+14+24*smooth(d/16),Math.max(420,635-215*smooth((d+35)/36),Math.abs(a-x)*1.38+180)]
}
function cinemaTitle(r){
 if(match?.duel)return "◉ HORSE"
 const h=r.clip
 if(!h)return '◉ REPLAY'
 if(h.auto)return '◉ '+L('إعادة بطيئة','Slow motion')+'　'+(h.kind==='oop'?L('أليوب','Alley-oop'):h.kind==='putback'?L('متابعة ساحقة','Putback slam'):L('دانك','Dunk'))
 return '◉ '+(h.clinch?L('سلة الحسم','Game winner'):L('لقطة المباراة','Top play'))+'　'+(r.at<h.hit?'+'+h.value:'<bdi dir="ltr">'+h.score.join(' – ')+'</bdi>')
}
function streetQuote(i){
 const box=game.boxes?.slice().reverse().find(b=>b.answer!=null)
 if(!box)return ''
 const lines=[
 {3:'سمعتك تقول بنراجع لعبنا. تذكر التمريرة اللي راحت عند الخط؟ خلّنا نجرّبها من جديد.|You promised a review. Remember that sideline pass? Let’s try it again.',1:'عجبني إنك ذكرت الشباب. يوسف شاف المقطع مرتين!|Glad you mentioned the squad. Yusuf watched it twice!'},
 {6:'من عقب تصريحك وكل شوي يجيني سؤال. نجيب طابة ولا بتوفّرون لنا؟|Since your interview everyone keeps asking if they need their own ball.',7:'ولد الجيران دقّ الباب يسأل عن تدريبكم. خذ له طابتك الثانية.|The boy next door asked about practice. Take your spare ball for him.'},
 {2:'شفت كلامك عقب المباراة. يوم نتمرّن سوا، أنا بدافع عليك.|I saw your interview. At joint practice I’m guarding you.',4:'تدريب مع الخصم؟ زين، بخليهم يعلّموني ذيك اللفّة.|Joint practice? Good. They can teach me that spin.'}
 ]
 const line=lines[box.answer]?.[i]
 return line?'<p style="color:#77e7cf">'+T(line)+'</p>':''
}
