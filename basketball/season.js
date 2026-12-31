// Opponent games are reproducible from season and fixture, even after reload.
const clubs=['','صعراء|Sa’ara','حارة القاضي|Al Qadi','الخضراء|Al Khadra','السوق|Souq','الخندق|Khandaq']
const clubColors=['','#a958a8','#b36228','#357f42','#435cc1','#ac3545']
function seasonTable(g){
 const played=g.league,season=g.season,rounds=[],rows=clubs.map((_,id)=>({id,w:0,l:0,d:0,pts:0}))
 const legacy=g.step>=10&&played.length<5
 function score(a,b,k,target){
  const seed=Math.abs(Math.sin(season*137+k*31+a*79+b*53))
  const low=Math.floor((seed*761%1)*(target-2))+2
  return seed*31%1<.5?[target,low]:[low,target]
 }
 function fixture(a,b,k,index,ready,target=7){
  let s=!ready?null:a===0?played[index]:score(a,b,k,target)
  return {a,b,s,winner:s?(s[0]>s[1]?a:b):null}
 }
 if(legacy)return {legacy,opponent:3,champ:played[2]?(played[2][0]>played[2][1]?0:3):null,stage:g.step===11?'done':'final'}
 const ring=[1,2,3,4,5].map(i=>1+(i+season-2)%5)
 for(let r=0;r<5;r++){
  const games=[[0,ring[0]],[ring[1],ring[4]],[ring[2],ring[3]]].map(([a,b],j)=>fixture(a,b,r*3+j,r,played.length>r))
  rounds.push(games)
  for(const {a,b,s,winner} of games)if(s){
   rows[winner].w++;rows[winner===a?b:a].l++
   rows[a].pts+=s[0];rows[b].pts+=s[1];rows[a].d+=s[0]-s[1];rows[b].d+=s[1]-s[0]
  }
  ring.push(ring.shift())
 }
 rows.sort((a,b)=>b.w-a.w||b.d-a.d||b.pts-a.pts||a.id-b.id)
 const place=rows.findIndex(x=>!x.id)+1
 const state={rounds,rows,place,stage:'group',opponent:rounds[played.length]?.[0].b}
 if(played.length<5)return state
 const pair=(a,b,k,index,ready,target)=>b===0?fixture(b,a,k,index,ready,target):fixture(a,b,k,index,ready,target)
 state.semis=[0,1].map(i=>pair(rows[i].id,rows[3-i].id,16+i,5,place>4||played.length>=6,9))
 const ours=state.semis.find(f=>!f.a)
 if(ours&&!ours.s)return {...state,stage:'semi',opponent:ours.b}
 const final=state.final=pair(state.semis[0].winner,state.semis[1].winner,18,6,true,11)
 return {...state,stage:final.s?'done':'final',opponent:final.b,champ:final.winner}
}
function clubName(id){return id===0?esc(game.name)||L('فريق سالم','Salem'):T(clubs[id])}
function seasonQuest(){
 const n=game.league.length,a=seasonTable(game)
 if(a.legacy||a.stage==='done')return quests[game.step]
 let semi=a.stage==='semi',final=a.stage==='final'
 const title=final?'النهائي|Final':semi?'نصف النهائي|Semifinal':'الجولة '+(n+1)+' / 5|Round '+(n+1)+' / 5'
 const goal=title.split('|').map((v,i)=>v+' • '+clubs[a.opponent].split('|')[i]).join('|')
 const lines=[quests[8][3],quests[9][3],'كل ما استلمت الطابة يجتمعوا عليك. شوف الجهة الثانية، بتحصلني فاضي.|They double you on the catch. Find me on the weak side.','الجمهور اللي ورا السور؟ هذولا أول ناس تعلّموا معنا هنا.|That crowd by the fence? They learned the game with us.','آخر جولة. حتى فارق نقطة يغيّر ترتيبنا، خلّنا نلعب لين الصافرة.|Last round. One point could change our seed. Play to the whistle.','تذكر يوم كنا ندور حد يلعب معنا؟ الحين بيننا وبين النهائي مباراة.|Remember begging for a game? One win now puts us in the final.',quests[10][3]]
 return [final?7:6,[1,5,1,6,3,5,2][n],goal,lines[n]]
}
function leagueScreen(back=phone,tab=0,record=null){
 const source=record||game,a=seasonTable(source)
 const teamLabel=id=>id===0&&record?esc(record.name)||clubName(0):clubName(id)
 const reopen=()=>leagueScreen(back,tab,record)
 const bottom=()=>menu(B(L('أرقام الموسم','Season stats'),()=>statsPage(source,reopen),'wide'),!record&&game.step>=8&&game.step<11?B(L('تقرير الخصم','Scouting'),()=>scoutPanel(a.opponent,reopen)):'',!record?B(L('سجل المواسم','Archive'),()=>trophyRoom(reopen)):'',!record?B(L('سجل المواجهات','Head to head'),()=>rivals(reopen),'wide'):'',B(L('رجوع','Back'),back,'wide'))

 const fixture=f=>'<div class="fixture'+(!f.a?' own':'')+'"><span>'+teamLabel(f.a)+'</span><b dir=ltr>'+(f.s?(opt.en?f.s:[...f.s].reverse()).join(' – '):'vs')+'</b><span>'+teamLabel(f.b)+'</span></div>'
 const heading=a.champ!=null?L('بطل الموسم • ','Champion • ')+teamLabel(a.champ):game.step<8?L('ينطلق بعد فعالية مريم','After Maryam’s event'):T(quest()[2])
 show(L('دوري الحواير  /  ','League  /  ')+source.season,()=>{
 if(a.legacy)return '<b>'+heading+'</b>'+[1,2,3].map((b,i)=>fixture({a:0,b,s:game.league[i]})).join('')+'<small>'+L('موسم سابق • النظام الموسّع يبدأ الموسم القادم','Legacy season • Expanded format next season')+'</small>'+bottom()
 const tabs=menu(...['الترتيب|Table','الجولات|Rounds','الكأس|Cup'].map((v,i)=>B(T(v),()=>leagueScreen(back,i,record),tab===i?'primary':''))).replace('class="menu"','class="menu leagueTabs"')
 let content=''
 if(!tab)content='<div class="standing"><small>'+L('الفريق','Club')+'</small>'+['فاز|W','خسر|L','الفارق|Diff','سجّل|For'].map(v=>'<small>'+T(v)+'</small>').join('')+'</div>'+a.rows.map((r,i)=>'<div class="standing '+(!r.id?'own ':'')+(i===3?'cutoff':'')+'"><span>'+(i+1)+'　'+teamLabel(r.id)+'</span><b>'+r.w+'</b><span>'+r.l+'</span><span dir=ltr>'+(r.d>0?'+':'')+r.d+'</span><span>'+r.pts+'</span></div>').join('')+'<small>'+L('يتأهل أول أربعة. يُحسم الترتيب بعدد الانتصارات، ثم فارق النقاط، ثم النقاط المسجّلة، ثم رقم التسجيل.','Top four advance. Ranked by wins, point difference, points scored, then registration order.')+'</small>'
 else if(tab===1)content=a.rounds.map((r,i)=>'<div class="benchLabel">'+L('الجولة ','Round ')+(i+1)+'</div>'+r.map(fixture).join('')).join('')
 else content='<div class="benchLabel">'+L('نصف النهائي','Semifinals')+'</div>'+(a.semis?a.semis.map(fixture).join(''):L('الأول × الرابع  •  الثاني × الثالث','1st vs 4th • 2nd vs 3rd'))+'<div class="benchLabel">'+L('النهائي','Final')+'</div>'+(a.final?fixture(a.final):L('الفائزان في نصف النهائي','Semifinal winners'))
 return '<b>'+heading+'</b>'+tabs+content+bottom()
 },back)
}
function league(){leagueScreen(phone)}
const recruits={18:['سيف|Saif','ألعب دفاع من أيام المدرسة. سجّل عليّ نقطتين وبنزل معكم.|I played defense at school. Score two on me and I’m in.'],19:['بدر|Badr','تعوّدت أجري في المزرعة قبل الشروق. جرّب تفوز عليّ لين خمس نقاط.|I run at the farm before sunrise. Beat me in a race to five.']}
function athleteName(id){return T(recruits[id]?.[0]||names[id]||'ضيف|Guest')}
function scouting(){
 show(L('تجارب الانضمام','Tryouts'),()=>[18,19].map((id,i)=>{
 const have=game.team.includes(id),ready=game.step>=4&&(!i||game.culture>=50)
 return '<div class="benchLabel">'+T(specialties[id])+'</div>'+T(recruits[id][1])+menu(have?B(L('ضمن الفريق • التشكيلة','Signed • Rotation'),lineup):!ready?'<small>'+(game.step<4?L('كوّن فريقك أولًا','Form your team first'):'')+(i?L(' • انتشار ٥٠٪',' • 50% culture'):'')+'</small>':B(i?L('تحدّي بدر • الفوز','Beat Badr'):L('تحدّي سيف • نقطتان','Score two on Saif'),()=>{play(1,false,false,id);match.tryout=id;match.o.target=5;match.time=45},'primary'))
 }).join('')+menu(B(L('رجوع','Back'),phone)),phone)
}
function trialResult(m){
 const id=m.tryout,ok=id===18?m.score[0]>=2:m.score[0]>m.score[1]
 if(!ok)return 'جرّب مرة ثانية من تجارب الانضمام.|Try again from Tryouts.'
 if(!game.team.includes(id))game.team.push(id)
 squad()
 const msg=recruits[id][0].split('|').map((n,i)=>n+(i?' joined the squad!':' انضم للفريق!')).join('|')
 log(msg);return msg
}
