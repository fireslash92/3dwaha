// Al Khadra exhibition. The quick route never writes to a story slot.
const relayStory=['التمريرة اللي ما شافوها|The unseen pass','راشد|Rashid','يا سالم، أمس كلهم صفقوا للي سجّل. حد شاف مازن يوم سحب المدافع ومرّر؟ اليوم بنخلّي الصغار يتابعون اللي يصنع السلّة.|Salem, everyone cheered the scorer yesterday. Did anyone see Mazen draw the defender and pass? Today the kids will watch the playmaker.','اصنع سلّة لزميلك|Set up a basket','راشد • سمعت الصغار؟ أول ما طلعت الطابة من يدك صاحوا باسمك! علّقنا رايتكم على سور الملعب.|Rashid • Hear the kids? They called your name before the ball went in! Your pennant is on the fence.']
districtTales[6]=relayStory
function relayInvite(back){
 const demo=mode==='home',won=!demo&&game.tales?.[6]
 show(T(relayStory[0]),()=>'<canvas id="rivalCard" width="840" height="252"></canvas><b>'+L('راشد  •  الخضراء  /  ٣ ضد ٣','Rashid  •  Al Khadra  /  3v3')+'</b><p>'+T(relayStory[won?4:2])+'</p><small>'+L('مرّر بـ E أو زر مرّر. سدّد بزميلك خلال ثانيتين من الاستلام. يكفي تسجيل سلّة من تمريرة حاسمة وإكمال اللقاء، حتى لو خسرت.','Pass with E or Pass. Shoot with your teammate within two seconds. Make one assisted basket and finish the match, win or lose.')+'</small><small>'+L('٧٥ ثانية أو ٩ نقاط  •  ','75 seconds or 9 points  •  ')+(demo?L('تجربة بلا حفظ','Exhibition only'):won?L('تم رفع الراية ✓','Pennant earned ✓'):L('المكافأة • راية الملعب، خبرتان و٣ نقاط ثقافة','Reward • Pennant, 2 XP and 3 culture'))+'</small>'+menu(B(L('ابدأ اللقاء','Tip off'),()=>{
  quickOnly=demo;activeEvent=-1;play(3,false,false,0,3);match.tale=6;match.time=75;match.o.target=9;match.tactic=0
  if(!opt.still){match.entry=.001;cam.ready=false;fx('cheer')}
 },'primary relayStart'),B(L('رجوع','Back'),back)),back)
 const card=el('rivalCard'),c=card.getContext('2d')
 card.paintMeet=()=>{
  const time=opt.still?1:t,grad=c.createLinearGradient(0,0,0,252)
  grad.addColorStop(0,'#674a75');grad.addColorStop(.57,'#ffa36e');grad.addColorStop(1,'#ffdd95')
  c.fillStyle=grad;c.fillRect(0,0,840,252)
  c.fillStyle='#fff2b7';c.beginPath();c.arc(420,115,67,0,7);c.fill()
  for(let j=0;j<3;j++){
   c.fillStyle=['#ae6364','#744762','#263951'][j];c.beginPath();c.moveTo(0,252)
   for(let x=0;x<=850;x+=10)c.lineTo(x,124+j*38+29*Math.cos(x*.015+j)+7*Math.sin(x*.14))
   c.lineTo(850,252);c.fill()
  }
  for(let i=0;i<20;i++){c.fillStyle=i%3?'#183049':'#243958';c.fillRect(i*44,192+13*Math.cos(i*2),45,78);c.fillStyle='#ffd49c';c.fillRect(i*44+12,215,6,10)}
  for(const id of [0,2]){
   c.save();c.translate(id?645:193,438);c.scale(4.85,4.85)
   drawPerson(c,{id,face:id?2.47:.65,color:id?clubColors[3]:game.color,number:id?11:7,action:won?'happy':id?'talk':'idle',phase:time%1,speed:0,z:0},time);c.restore()
  }
  c.textAlign='center';c.font='900 24px Arial';c.fillStyle='#fff5d5';c.fillText('3  ×  3',420,226)
 }
 card.paintMeet()
}
function relayCourt(c,m,g){
 const live=m?.tale===6,won=g.tales?.[6]
 if(!live&&!won)return
 c.save()
 // Court-side stencil and alternating diamond pennants.
 c.transform(40,13,-24,22,0,0)
 c.fillStyle='#092d41db';c.fillRect(-5.1,-7.45,10.2,.95)
 c.fillStyle='#ffcf7e';c.fillRect(-5.1,-7.45,10.2,.065)
 c.scale(.025,.025);c.font='bold 25px Arial';c.textAlign='center';c.fillStyle='#fff4d2'
 c.fillText(L('◆   حواري البريمي   ◆','◆   BURAIMI   ◆'),0,-270);c.restore()
 const [x,y]=project(-11,-9.4)
 c.save();c.translate(x,y-104);c.transform(1,.325,0,1,0,0)
 for(const u of [0,880]){c.fillStyle='#182835';c.fillRect(u-2,0,4,104)}
 c.strokeStyle='#382944';c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(440,58,880,0);c.stroke()
 for(let i=0;i<25;i++){
  const f=(i+.5)/25,u=f*880,v=116*f*(1-f),s=opt.still?0:4*Math.sin(t*3+i*.71)
  c.fillStyle=[g.color,'#ffbc55','#fff3ce',clubColors[3]][i%4];c.beginPath();c.moveTo(u-12,v);c.lineTo(u+12,v);c.lineTo(u+s,v+20);c.fill()
 }
 if(won){c.fillStyle=g.color;c.fillRect(401,25,78,44);c.strokeStyle='#ffeaba';c.strokeRect(401,25,78,44);c.fillStyle='#ffeaba';c.font='bold 23px Arial';c.textAlign='center';c.fillText('★ 07',440,55)}
 c.restore()
}
