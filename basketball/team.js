// Six players, six ways to win. The first name on the list is the one you control.
const starters=[0,1,4,5,18,19]
const styles={
 0:['القائد|Leader','توقيت أدق وتمرير هادئ. لاعب متوازن لكل المواقف.|Cleaner release and calm passing. Good at everything.','كل تسديدة أدق لثلاث ثوانٍ.|Every shot is truer for three seconds.'],
 1:['المراوغ|Ball handler','أسرع من في الملعب، ويسقط المدافع بتغيير الاتجاه.|The quickest on court. Crosses defenders off their feet.','كروس بأقصى سرعة يكسر توازن المدافع القريب.|A full-speed cross that floors a close defender.'],
 4:['القنّاص|Sharpshooter','أخطر لاعب خلف القوس. يحتاج مساحة قبل ما يسدد.|The best from deep. Give him a yard of space.','خطوة للخلف تفتح تسديدة عالية الدقة. سدّد بعدها فورًا.|A step back into a deadly shot. Fire right after it.'],
 5:['الطائر|High flyer','دانك من مسافة أبعد، ومتابعات وصد تحت السلة.|Dunks from further out, rebounds and protects the rim.','اركض نحو السلة ثم سدّد: دانك من بعيد ما ينصد.|Run at the rim and shoot: a long dunk nobody can block.'],
 18:['الخطّاف|Ball hawk','أقوى مدافع. يقطع الكرة ويعترض التمريرات.|The top defender. Picks pockets and passing lanes.','في الدفاع: خطفة من مسافة أبعد تكاد لا تخطئ.|On defense: a longer reach that rarely misses.'],
 19:['المحرّك|Engine','ما يتعب، وينهي بقوة تحت السلة.|Never tires and finishes strong inside.','يستعيد نشاطه ويرفع نشاط الفريق كله.|Recovers his legs and lifts the whole team.']
}
const ratingNames=['ثلاثيات|Threes','دانك|Dunks','مراوغة|Handle','دفاع|Defense','سرعة|Pace']
const teamPool=()=>quickOnly||mode==='home'?starters:[0,...squad()].filter(id=>styles[id])
// Saved order, limited to who is available now, then topped up so that five-a-side always has five.
function myLine(){
 if(!Array.isArray(opt.line))return null
 const pool=teamPool()
 return [...new Set([...opt.line.filter(id=>pool.includes(id)),...pool,0,1,5,4,12])].slice(0,5)
}
const ratingBars=id=>'<div class="ratings">'+ratingNames.map((n,i)=>'<span>'+T(n)+'</span><i style="--v:'+(TRAITS[id]?.[i]??3)+'"></i>').join('')+'</div>'
function teamPick(chosen=null,back=quick){
 const pool=teamPool(),line=[...new Set([...(Array.isArray(opt.line)?opt.line:[0,1,5,4]),...pool])].filter(id=>pool.includes(id)),id=chosen??line[0],s=styles[id],at=line.indexOf(id)
 const set=next=>{opt.line=next;write('opt',opt);teamPick(id,back)}
 show(L('اختر فريقك','Pick your team'),()=>'<small>'+L('الأول هو من تتحكم به. البقية يدخلون بالترتيب حسب حجم المباراة.','You control the first player. The others join in this order as the game grows.')+'</small>'+
 '<div class="line">'+line.map((k,i)=>B('<canvas id="pick'+k+'" width="128" height="160"></canvas><b>'+(i?i+1:L('أنت','YOU'))+'</b><span>'+athleteName(k)+'</span>',()=>teamPick(k,back),'pick'+(k===id?' on':''))).join('')+'</div>'+
 '<div class="scout"><div><h3>'+athleteName(id)+' · '+T(s[0])+'</h3><p>'+T(s[1])+'</p><p class="sig"><b>G · '+T(SIGNATURE[id])+'</b>'+T(s[2])+'</p></div>'+ratingBars(id)+'</div>'+
 menu(at?B(L('العب به','Play as him'),()=>set([id,...line.filter(k=>k!==id)]),'primary captain'):'<div class="youAre">✓ '+L('أنت تلعب به','You play as him')+'</div>',at>1?B(L('قدّمه في الترتيب','Move him up'),()=>{const q=[...line];[q[at-1],q[at]]=[q[at],q[at-1]];set(q)}):'',B(L('تم','Done'),back,'wide')),back)
 for(const k of line){const c=el('pick'+k).getContext('2d');c.translate(64,272);c.scale(2.35,2.35);drawPerson(c,{x:0,y:0,z:0,id:k,face:k===id?1.5:1.15,action:'idle',color:game.color,number:({0:7,18:6,19:21,1:11,4:8,5:23})[k],speed:0,phase:.4,hand:1,has:false},.6)}
}
