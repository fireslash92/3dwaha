// Three goals a day, the same for everybody on that date. Stars open balls and kits.
const goalPool=[
 [['three',2,'سجّل فريقك ثلاثيتين|Hit 2 threes'],['steal',3,'اقطعوا الكرة ٣ مرات|Make 3 steals'],['block',2,'صدّوا تسديدتين|Block 2 shots'],['board',5,'خذوا ٥ متابعات|Grab 5 rebounds'],['green',4,'سدّد ٤ مرات بتوقيت مثالي|Release 4 perfect shots'],['assist',3,'قدّموا ٣ تمريرات حاسمة|Hand out 3 assists']],
 [['dunk',3,'سجّلوا ٣ دانكات|Throw down 3 dunks'],['oop',1,'سجّل أليوب|Finish an alley-oop'],['ankle',1,'اكسر توازن مدافع|Break somebody’s ankles'],['wall',3,'أوقف ٣ اندفاعات بوقفتك|Stonewall 3 drives'],['three',5,'سجّلوا ٥ ثلاثيات|Hit 5 threes'],['win',2,'فز في مباراتين|Win 2 games']],
 [['putback',1,'سجّل متابعة ساحقة|Slam a putback'],['grab',1,'اخطف تسديدة من الهواء|Take a shot out of the air'],['win5',1,'فز بفارق ٥ نقاط أو أكثر|Win by 5 or more'],['hard',1,'فز على «متوسط» أو أعلى|Win on Normal or above'],['captain',1,'فز مباراة سريعة وأنت تلعب بـ |Win a quick game playing as ']]]
const balls=[[0,'كلاسيكي|Classic','#d9682b','#1c1512'],[3,'ليلي|Midnight','#20242f','#e0b04a'],[8,'الواحة|Oasis','#1c8f86','#fff3d8'],[15,'الحارة|Streetball','#c8402f','#f7f2e4'],[26,'ذهبي|Gold','#d9a520','#3b2606']]
const kits=[[0,'الأصلي|Original','#13878a'],[5,'رملي|Sand','#c9a468'],[11,'ليلي|Night','#222b3d'],[19,'بنفسجي|Violet','#5f3f96'],[32,'ذهبي|Gold','#c58a12']]
let goalDay=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()},goalSeen=null
function goals(){
 const day=goalDay();let g=read('goals')||{stars:0,days:0}
 if(g.day!==day){
  let s=Math.imul(day,2654435761)>>>0;const roll=n=>{s=(Math.imul(s^s>>>15,2246822519)+1013904223)>>>0;return (s>>>8)%n},pick=goalPool.map(t=>roll(t.length))
  g={stars:g.stars||0,days:g.days||0,day,pick,who:starters[roll(6)],got:[0,0,0]};write('goals',g)
 }
 return g
}
const goalOf=(g,i)=>goalPool[i][g.pick[i]],goalText=(g,i)=>T(goalOf(g,i)[2])+(goalOf(g,i)[0]==='captain'?athleteName(g.who):'')
const kitColor=()=>{const k=kits[opt.kit||0];return opt.kit&&k&&goals().stars>=k[0]?k[2]:game.color}
function useBall(){const b=balls[opt.ball||0];Stage3D.ballSkin?.(opt.ball&&b&&goals().stars>=b[0]?opt.ball:0,balls)}
function goalAdd(kind,n,m){
 const g=goals();let hit=false
 for(let i=0;i<3;i++){const [k,need]=goalOf(g,i);if(k!==kind||g.got[i]>=need)continue
  g.got[i]=Math.min(need,g.got[i]+n);hit=true
  if(g.got[i]>=need){const before=g.stars;g.stars+=i+1;m.goalStars=(m.goalStars||0)+i+1;if([0,1,2].every(j=>g.got[j]>=goalOf(g,j)[1]))g.days++
   const open=[...balls,...kits].find(x=>x[0]>before&&x[0]<=g.stars);goalChip('★'.repeat(i+1)+' '+goalText(g,i)+(open?'<small>'+L('فتحت الآن: ','Unlocked: ')+T(open[1])+'</small>':''));fx('whistle')}}
 if(hit)write('goals',g)
}
function goalChip(html){
 let e=el('goalChip');if(!e){e=document.createElement('div');e.id='goalChip';document.body.appendChild(e)}
 e.innerHTML=html;e.className='on';clearTimeout(e.timer);e.timer=setTimeout(()=>e.className='',3600)
}
// Counts what the home side does, by watching the same numbers the box score uses.
function goalsStep(m){
 if(!m.n||m.duo||m.coach||m.duel||m.arc||m.youth)return
 const s=m.stats[0],now={steal:s.steals,block:s.blocks,board:s.rebounds,assist:s.assists},a=m.goalBase??={now:{...now},made:0,green:m.shotFeedback,grab:-9,wall:-9,broke:-9}
 for(const k in now)if(now[k]>a.now[k]){goalAdd(k,now[k]-a.now[k],m);a.now[k]=now[k]}
 const made=m.scoring?.length||0
 if(made>a.made){a.made=made;const e=m.scoring[made-1],k=m.lastMake?.kind;if(!e.team){if(e.value===3)goalAdd('three',1,m);if(/dunk|oop|putback/.test(k))goalAdd('dunk',1,m);if(k==='oop'||k==='putback')goalAdd(k,1,m)}}
 if(m.shotFeedback!==a.green){a.green=m.shotFeedback;if(a.green&&!a.green.team&&a.green.perfect)goalAdd('green',1,m)}
 if(m.grabbed>a.grab){a.grab=m.grabbed;goalAdd('grab',1,m)}
 if(m.walled>a.wall){a.wall=m.walled;goalAdd('wall',1,m)}
 if(m.broke&&m.broke.at>a.broke){a.broke=m.broke.at;if(!m.broke.by.team)goalAdd('ankle',1,m)}
 if(m.done&&!a.end){a.end=true;const d=m.score[0]-m.score[1];if(d>0){goalAdd('win',1,m);if(d>=5)goalAdd('win5',1,m);if(m.o.difficulty>0)goalAdd('hard',1,m);if(quickOnly&&m.players[0].id===goals().who)goalAdd('captain',1,m)}}
}
const goalTitle=()=>{const g=goals(),n=[0,1,2].filter(i=>g.got[i]>=goalOf(g,i)[1]).length;return L('تحديات اليوم','Today’s goals')+'  <bdi dir="ltr">'+n+'/3</bdi>'}
const goalRows=()=>{const g=goals();return '<div class="goals">'+[0,1,2].map(i=>{const need=goalOf(g,i)[1],got=g.got[i];return '<div class="'+(got>=need?'ok':'')+'"><b>'+'★'.repeat(i+1)+'</b><span>'+goalText(g,i)+'<i style="--v:'+(got/need)+'"></i></span><bdi dir="ltr">'+(got>=need?'✓':got+' / '+need)+'</bdi></div>'}).join('')+'</div>'}
function goalsPage(back=mode==='home'?home:quick){
 const g=goals(),shelf=(list,key,draw)=>'<div class="shelf">'+list.map((x,i)=>{const open=g.stars>=x[0];return B(draw(x)+'<span>'+T(x[1])+'</span><small>'+(open?(opt[key]||0)===i?'✓':'':'★ '+x[0])+'</small>',()=>{if(!open)return notice('تحتاج '+x[0]+' نجمة','You need '+x[0]+' stars');opt[key]=i;write('opt',opt);useBall();goalsPage(back)},(open?'':'shut ')+((opt[key]||0)===i?'on':''))}).join('')+'</div>'
 show(L('تحديات اليوم','Today’s goals'),()=>'<div class="silverware"><strong>★ '+g.stars+'</strong> '+L('تتجدد التحديات كل يوم، ونجومك تبقى.','New goals every day. Your stars stay.')+'</div>'+goalRows()+
 '<h3>'+L('الكرة','Ball')+'</h3>'+shelf(balls,'ball',b=>'<i class="bl" style="--a:'+b[2]+';--b:'+b[3]+'"></i>')+'<h3>'+L('طقم المباريات السريعة','Quick-match kit')+'</h3>'+shelf(kits,'kit',k=>'<i class="kt" style="--a:'+k[2]+'"></i>')+
 menu(B(L('العب ٣ ضد ٣','Play 3v3'),()=>{quickOnly=mode!=='explore';play(3)},'primary'),B(L('رجوع','Back'),back)),back)
}
