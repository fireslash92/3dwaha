// قوائم الوحش: تحل محل قوائم ناصر كلها من الفصل العاشر — الهيئة، والشجرة، والقرية، والقطيع، والزاد، والرحلة، والموسوعة
'use strict';

const MON_TABS=[
  {id:'form',name:'الهيئة',ic:'<path d="M5 4c1 3 2 4 3 5M19 4c-1 3-2 4-3 5"/><path d="M12 7c-5 0-7 4-7 7 0 4 3 7 7 7s7-3 7-7c0-3-2-7-7-7z"/><path d="M9 13h.01M15 13h.01M10 17h4"/>'},
  {id:'tree',name:'الشجرة',ic:'<circle cx="12" cy="4" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="12" cy="20" r="2"/><path d="M11 6 7 10M13 6l4 4M7 14l4 4M17 14l-4 4"/>'},
  {id:'town',name:'القرية',ic:'<path d="M3 20c0-7 4-11 9-11s9 4 9 11z"/><path d="M9 20c0-3 1-5 3-5s3 2 3 5"/><path d="M12 3v3"/>'},
  {id:'pack',name:'القطيع',ic:'<circle cx="7" cy="9" r="1.8"/><circle cx="12" cy="7" r="1.8"/><circle cx="17" cy="9" r="1.8"/><path d="M12 12c-4 0-6 3-6 5s2 3 6 3 6-1 6-3-2-5-6-5z"/>'},
  {id:'aisha',flag:'m18_aisha',name:'عائشة',ic:'<circle cx="12" cy="9" r="4"/><path d="M5 21c0-5 3-7 7-7s7 2 7 7"/><path d="M7 11c-1-6 2-8 5-8s6 2 5 8"/>'},
  {id:'dreams',flag:'m15_link',name:'الأحلام',ic:'<path d="M19 14a8 8 0 1 1-8-11 6.5 6.5 0 0 0 8 11z"/><path d="M17 4h4l-4 4h4"/>'},
  {id:'war',flag:'m14_raid',name:'الحرب',ic:'<path d="M6 21V3M6 4h12l-3 4 3 4H6"/>'},
  {id:'trade',flag:'m13_shop',name:'التجارة',ic:'<path d="M12 4v16M6 20h12M5 7h14"/><path d="M5 7l-3 7h6zM19 7l-3 7h6z"/>'},
  {id:'mbag',name:'الزاد',ic:'<path d="M8 4h8l-2 4h-4z"/><path d="M10 8c-5 2-6 6-6 8 0 3 3 5 8 5s8-2 8-5c0-2-1-6-6-8"/>'},
  {id:'journey',name:'الرحلة',ic:'<path d="M5 20c4-2 1-6 5-8s4-6 9-8"/><circle cx="5" cy="20" r="1.6"/><path d="m16 3 4 1-1 4"/>'},
  {id:'wild',name:'وحوش الغبش',ic:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3"/><path d="M20 4v14h-6"/>'},
  {id:'settings',name:'الإعدادات',ic:TABS.find(t=>t.id==='settings').ic}];
let treeSel=null,monMsg='';
const resName=r=>(MON_RES.find(q=>q[0]===r)||['',ITEMS[r].name])[1];
const costChips=c=>Object.keys(c).map(r=>`<span class="chip ${(P.inv[r]||0)>=c[r]?'up':'down'}">${resName(r)} ${AR(P.inv[r]||0)} / ${AR(c[r])}</span>`).join('');
const sparkChip=n=>`<span class="chip ${P.mon.sparks>=n?'up':'down'}">${AR(n)} شرارة</span>`;
const note=()=>monMsg?`<p class="quest" role="status" style="padding:8px 12px">${monMsg}</p>`:'';
const resBar=()=>`<div class="resbar">${MON_RES.map(([r,n])=>`<span>${icon(ITEMS[r].icon,ITEMS[r].col)}<b>${AR(P.inv[r]||0)}</b><small>${n}</small></span>`).join('')}</div>`;
const monPicTag=(type,cls='')=>`<img class="mpic ${cls}" data-mpic="${type}" src="${monPic(type)}" alt="">`;

/* ---------- the shape he wears, and the shapes ahead ---------- */
function tabForm(){
  const f=FORMS[P.mon.form],ks=['hp','mp','atk','def','agi','wis','luk'],best={hp:60,mp:30,atk:20,def:16,agi:14,wis:14,luk:12},g=1+(levelOf(P.xp)-1)/10;
  const col=path=>[2,3,4,5].map(t=>FORM_ORDER.map(id=>FORMS[id]).find(q=>q.path===path&&q.tier===t)).map(q=>{
    const st=formState(q.id),hid=st.s==='later';
    return `<button type="button" class="fcard ${st.s}" data-form="${q.id}"${st.s==='ready'||st.s==='own'?'':' aria-disabled="true"'}>${monPicTag(q.id,hid?'dark':'')}<b>${hid?'؟؟؟':q.name}</b><small>${st.s==='now'?'هيئتك الآن':st.s==='own'?'البس هذه الهيئة':st.s==='ready'?`تطوّر بـ${AR(st.cost)} شرارة`:st.why}</small></button>`;}).join('');
  return `${note()}<div class="formtop">${monPicTag(f.id,'big')}<div class="grow"><h3>${f.name} <span class="chip">الدرجة ${AR(f.tier)} من ٥</span></h3><p>${f.desc}</p>
    <div class="mstats">${ks.map(k=>`<span><small>${STAT_NAMES[k]}</small><i><b style="width:${Math.min(100,monStat(k)/(best[k]*g)*100)}%"></b></i><em>${AR(monStat(k))}</em></span>`).join('')}</div></div></div>
  <h3>سلّم التطوّر</h3><p class="muted">ثلاثة مسارات تبدأ من الضُّبيب. كل هيئة تفتحها تبقى لك، وتبدّل بينها متى شئت.</p>
  <div class="paths">${Object.keys(PATHS).map(p=>`<section style="--pc:${PATHS[p].col}"><h4>${PATHS[p].name}</h4><p class="muted">${PATHS[p].note}</p>${col(p)}</section>`).join('')}</div>
  ${P.mon.form==='dabling'?'':`<div class="actions" style="margin-top:10px"><button type="button" class="btn ghost" data-form="dabling">العودة إلى هيئة الضُّبيب</button></div>`}`;
}

/* ---------- the tree: drawn as a real tree of light, one touch to read a node, one to open it ---------- */
function tabTree(){
  const T=treeNow(),wide=T.length<TREE.length?404:458,CX=x=>40+x*54,CY=y=>420-y*88,top=P.flags.m19_told?-600:P.flags.m18_told?-512:P.flags.m17_told?-428:P.flags.m16_told?-340:P.flags.m15_told?-248:P.flags.m14_told?-160:P.flags.m12_told?-72:0,s=treeSel&&nodeOf(treeSel)||T.find(n=>nodeState(n)==='open')||T[0],st=nodeState(s);treeSel=s.id;
  let lines='',dots='';
  for(const n of T)for(const r of n.req||[]){const q=nodeOf(r),on=P.mon.nodes[r],own=P.mon.nodes[n.id];
    lines+=`<path d="M${CX(q.x)} ${CY(q.y)}C${CX(q.x)} ${CY(q.y)-44} ${CX(n.x)} ${CY(n.y)+44} ${CX(n.x)} ${CY(n.y)}" stroke="${TREE_BR[n.br][1]}" class="${own?'own':on?'open':''}"/>`;}
  for(const n of T){const k=nodeState(n),c=TREE_BR[n.br][1],can=k==='open'&&P.mon.sparks>=n.cost;
    dots+=`<g class="node ${k}${can?' can':''}${n.id===s.id?' sel':''}" data-node="${n.id}" role="button" tabindex="0" aria-label="${n.name}، ${k==='own'?'مفتوحة':AR(n.cost)+' شرارة'}" style="--c:${c}" transform="translate(${CX(n.x)} ${CY(n.y)})"><circle r="26" class="hit"/><circle r="19" class="disc"/><svg x="-11" y="-11" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">${ICONS[n.icon]||ICONS.empty}</svg>${k==='own'?'':`<text y="32">${AR(n.cost)}</text>`}</g>`;}
  const names=[['fang',0.9],['rock',2],['core',3],['pack',4],['wing',5.4],...(wide>404?[['tongue',7]]:[])].map(([b,x])=>`<text x="${CX(x)}" y="474" class="br" fill="${TREE_BR[b][1]}">${TREE_BR[b][0]}</text>`).join('');
  const own=T.filter(n=>P.mon.nodes[n.id]).length;
  return `<div class="treebox"><svg class="tree" viewBox="0 ${top} ${wide} ${484-top}" role="group" aria-label="شجرة المهارات"><path class="trunk" d="M202 484C196 430 206 380 202 300S198 120 202 40"/>${lines}${dots}${names}</svg>
  <aside class="treeinfo"><p class="big"><b>${AR(P.mon.sparks)}</b> شرارة</p><p class="muted">فتحت ${AR(own)} من ${AR(T.length)}</p>
    <div class="quest"><h4 style="margin-top:0">${s.name} <span class="chip">${TREE_BR[s.br][0]}</span></h4><p>${s.desc}</p>${s.ab?`<p class="muted">تكلّف ${AR(s.ab.mp)} طاقة في المعركة.</p>`:''}
    ${st==='own'?'<span class="chip up">مفتوحة</span>':st==='shut'?`<p class="muted">${s.req.some(r=>!P.mon.nodes[r])?'افتح قبلها: '+s.req.filter(r=>!P.mon.nodes[r]).map(r=>nodeOf(r).name).join('، '):s.need==='c12boss'?'تُفتح حين يعود إليك ظلّك.':s.need==='c14boss'?'تُفتح حين تعود إليك شجاعتك.':s.need==='c15boss'?'تُفتح حين يعود إليك نومك.':s.need==='c16boss'?'تُفتح حين تعود إليك يداك.':s.need==='c19boss'?'تُفتح حين يعود إليك وجهك.':s.need==='c18boss'?'تُفتح حين تعرف طريق البيت.':s.need==='m18_aisha'?'تُفتح حين تصل إليك عائشة.':s.need==='c17boss'?'تُفتح حين يعود إليك قلبك.':'تُفتح حين يعود إليك صوتك.'}</p>`:`<button type="button" class="btn" data-buy="${s.id}"${P.mon.sparks<s.cost?' disabled':''}>افتح بـ${AR(s.cost)} شرارة</button>`}</div>
    <p class="muted">الشرر يأتي من كل وحش تهزمه، ومن الجمرات المضيئة في الطريق (تعود كل يوم)، وثلاث شرارات مع كل مستوى${townLv('shrine')?'، ومن حجر الشرر في القرية':''}.</p></aside></div>`;
}

/* ---------- the village ---------- */
function tabTown(){
  if(!P.flags.m_town)return '<h3>القرية</h3><p class="muted">تسمع أصواتًا خافتة من الشرق. لم تصل إلى أي قرية بعد.</p>';
  const sum=townNow().reduce((a,b)=>a+townLv(b.id),0);
  return `<h3>${P.flags.m17_city?'مدينة المنسيّين':'قرية المنسيّين'} <span class="chip">${sum<3?'أطلال':sum<8?'قرية صغيرة':sum<15?'قرية عامرة':sum<26?'بلدة':'مدينة الوحوش'}</span></h3>${note()}${resBar()}
  <div class="skills tgrid">${townNow().map(b=>{const l=townLv(b.id),st=townState(b.id),c=l<TOWN_MAX?townCost(b.id):{};
    return `<div class="skill bld${l?'':' none'}" style="--c:${b.col}">${icon(b.icon,b.col)}<div class="grow"><b>${b.name}</b> <span class="pips" aria-label="الدرجة ${AR(l)} من ٥">${[1,2,3,4,5].map(i=>`<i class="${i<=l?'on':''}"></i>`).join('')}</span>
      <p class="muted">${l?'الآن: '+b.eff(l):b.eff(0)}</p>${st.s==='max'?'<span class="chip up">اكتمل</span>':`${l?`<p class="muted">بعدها: ${b.eff(l+1)}</p>`:''}<div class="chips">${costChips(c)}</div>
      <button type="button" class="btn" data-build="${b.id}"${st.s==='ok'?'':' disabled'}>${st.s==='ok'?(l?'ارفع الدرجة':'ابنِ'):st.why}</button>`}</div></div>`;}).join('')}</div>
  ${tabDecree()}${tabTreaty()}<p class="muted" style="margin-top:10px">المواد من الوحوش التي تهزمها، ومن أكوام الطحلب والعظم والحصى في الطريق.</p>`;
}

function tabTreaty(){
  if(!townLv('embassy'))return '';
  return `<h3 style="margin-top:14px">المعاهدات</h3><p class="muted">كل وحش تصالحه بـ«حديث» يذكرك عند قومه.</p><div class="skills">${TREATY.map(t=>{const s=treatyState(t),n=Math.min(t.n,treatyN(t));
    return `<div class="skill treaty${s==='own'?' on':''}">${monPicTag(t.gift,s==='low'?'dark':'')}<div class="grow"><b>${t.name}</b> ${s==='own'?'<span class="chip up">حلفاء</span>':`<span class="chip">صالحت ${AR(n)} من ${AR(t.n)}</span>`}<p class="muted">${t.give}</p>${s==='own'?'':`<i class="tbar"><b style="width:${n/t.n*100}%"></b></i><button type="button" class="btn" data-treaty="${t.id}"${s==='ok'?'':' disabled'}>${s==='ok'?'اعقد المعاهدة':s==='low'?`تحتاج سفارة من الدرجة ${AR(t.lv)}`:'صالح المزيد منهم'}</button>`}</div></div>`;}).join('')}</div>`;
}

/* ---------- the pack ---------- */
function tabPack(){
  const ps=P.pets||[],ring=townLv('ring'),cap=townTrainCap(ring);
  return `<h3>القطيع <span class="chip">${AR(ps.length)} من ${AR(packCap())}</span></h3>${note()}<p class="muted">أضعف وحشًا في المعركة ثم اختر «نداء» لينضم إليك. ${duoOn()?'اثنان منهم يقاتلان معك. إن ضربا العدو نفسه في جولة واحدة اشتدت الضربة.':'واحد منهم يقاتل معك، والبقية يحرسون القرية.'}</p>${resBar()}
  ${ps.length?`<div class="skills">${ps.map((p,i)=>{const s=petStats(p),on=P.petActive===i||duoOn()&&P.petActive2===i,tc=trainCost(p),r=(p.rank||0)+1,rc=rankCost(p);
    return `<div class="skill pk${on?' on':''}">${monPicTag(p.type)}<div class="grow"><b>${p.name||ENEMIES[p.type].name}</b> ${p.rank?`<span class="chip up">${PACK_RANK[p.rank]}</span>`:''}
      <div class="meta"><span class="chip">المستوى ${AR(p.lv)}</span><span class="chip">الصحة ${AR(p.hp==null?s.hp:p.hp)} / ${AR(s.hp)}</span><span class="chip">الهجوم ${AR(s.atk)}</span><span class="chip">الدفاع ${AR(s.def)}</span></div>
      <div class="actions"><button type="button" class="btn${on?'':' ghost'}" data-pk="${i}"${petBusy(p)?' disabled':''}>${p.trip?'في قافلة':p.post?'يحرس راية':on?(P.petActive===i?'معك الآن':'الأخ الثاني'):duoOn()&&activePet2()?'خذه بدل الثاني':'خذه معك'}</button>
      ${ring?`<button type="button" class="btn" data-train="${i}"${p.lv<cap&&hasRes(tc)?'':' disabled'}>${p.lv>=cap?'بلغ سقف الساحة':`درّبه (${AR(tc.shroom)} فطر)`}</button>`:''}
      ${ring>1&&r<=4?`<button type="button" class="btn" data-rank="${i}"${ring>r&&hasRes(rc)&&P.mon.sparks>=5*r?'':' disabled'}>${ring>r?'رقِّه':'الرتبة التالية بساحة أكبر'}</button>`:''}
      ${p.name||petBusy(p)?'':`<button type="button" class="btn ghost" data-free="${i}">${packFree===i?'تأكيد: أطلقه':'أطلقه'}</button>`}</div>
      ${ring>r&&r<=4?`<div class="chips">الترقية: ${costChips(rc)}${sparkChip(5*r)}</div>`:''}</div></div>`;}).join('')}</div>`:'<p class="muted">لا أحد معك بعد.</p>'}
  ${ring?'':'<p class="muted" style="margin-top:8px">ابنِ ساحة التدريب في القرية لتقوّي القطيع.</p>'}`;
}
let packFree=null;

/* ---------- the dreams: what she sends through the mirror, and what the two of them have dreamt ---------- */
function tabDreams(){
  const g=giftNow(),k=Math.round((giftK()-1)*100),D=[['حلم الأغنية','خمسة أجراس، وتهويدة أمها.'],['حلم السطوح','ست نجوم سقطت، وكفّ واحدة تكفيها.'],['حلم البيت','«نصفه لك، ونصفه أكلته أنا. تأخرتَ!»']];
  return `<h3>يد عائشة</h3>${note()}<p class="muted">تصل إليك في المعركة كل ${giftEvery()===2?'جولتين':AR(giftEvery())+' جولات'}${k?`، وهديتها أقوى ${AR(k)}٪`:''}. اختر ما ترسله:</p>
  <div class="tpicks">${GIFT15.map(q=>{const on=P.flags[q.flag];return `<button type="button" class="tpick gift15${q===g?' on':''}" data-gift15="${q.id}"${on?'':' disabled'}>${icon(q.icon,q.col)}<b>${on?q.name:'؟؟؟'}</b><small>${on?q.desc:'تُفتح مع حلم آخر'}</small></button>`;}).join('')}</div>
  <h3 style="margin-top:14px">ما حلمتما به <span class="chip">${AR(lamps15())} من ٣</span></h3><ul class="check">${D.map(([n,t],i)=>{const on=F15('d'+(i+1));return `<li class="${on?'done':''}"><i>${on?'✓':''}</i><span class="grow"><b>${on?n:'حلم لم يأتِ بعد'}</b><br><span class="muted">${on?t:['سرير الغيم في غرب هضبة السهر','سرير الغيم في شرقها','سرير الغيم في جنوبها'][i]}</span></span></li>`;}).join('')}</ul>`;
}

/* ---------- the war: four banners, who guards each, and how likely it is to stand ---------- */
let warSel=null;
function tabWar(){
  if(F14('four'))return `<h3>الحرب</h3>${note()}<div class="quest done"><h4 style="margin-top:0">السهول تحت راية القرى</h4><p>${P.flags.c14boss?'انتهت الحرب. الرايات الأربع صارت علامات طريق.':'انسحبت قطعان الملكة إلى عرينها. اكسر البوابة في أقصى شرق السهول.'}</p></div>`;
  const W=warOf(),held=FLAGS14.filter(f=>heldFlag(f.id)),s=held.find(f=>f.id===warSel)||held.find(f=>!guardOf(f.id))||held[0],left=W.next!=null?Math.max(1,Math.ceil((W.next-minuteNow())/60)):0;
  const pc=k=>AR(Math.round(k*100))+'٪',free=(P.pets||[]).map((p,i)=>[p,i]).filter(([p])=>!petBusy(p)&&p!==activePet()&&p!==activePet2()),al=ALLY14.filter(allyFree);
  const cards=FLAGS14.map(f=>{const h=heldFlag(f.id),g=h&&guardOf(f.id);return `<button type="button" class="tpick wflag${h?' mine':''}${s===f?' on':''}" data-wf="${f.id}"${h?'':' disabled'}>${g?monPicTag(g.pic):`<i class="wf${h?' mine':''}"></i>`}<b>${f.name}</b><small>${h?g?g.name:'بلا حارس!':'عند الملكة'}</small>${h?`<small>تصمد ${pc(holdK(f.id))}</small>`:''}</button>`;}).join('');
  const pick=(who,pic,name,sub,dis)=>`<button type="button" class="tpick" data-guard="${s.id}:${who}"${dis?' disabled':''}>${monPicTag(pic)}<b>${name}</b><small>${sub}</small></button>`;
  return `<h3>الحرب <span class="chip">${AR(held.length)} من ٤</span></h3>${note()}<p class="muted">الملكة تهاجم أضعف راية كل ست ساعات${left?`. هجومها القادم بعد ${hoursN(left)}`:''}. حين تجتمع الرايات الأربع، ولكل واحدة حارس، تنسحب القطعان.</p><div class="tpicks">${cards}</div>
  ${s?`<h4>من يحرس ${s.name}؟</h4><div class="tpicks">${al.map(a=>pick('ally_'+a.id,a.pic,a.name,'من الحلف')).join('')}${free.map(([p,i])=>pick('pet_'+i,p.type,p.name||ENEMIES[p.type].name,`المستوى ${AR(p.lv)}`)).join('')}${pick('vol','ghgnat','متطوّعو القرية',`١٢ حبّة فطر، ومعك ${AR(P.inv.shroom||0)}`,(P.inv.shroom||0)<12)}</div>`:'<p class="muted">خذ أول راية من سهول الأنياب، جنوب سهل العظام.</p>'}`;
}

/* ---------- trade: which village, which load, which beast; then what dreams can buy ---------- */
const TRK={v:null,g:null,p:null};
function tabTrade(){
  const d=P.inv.dream||0,V=TRADE_TO.filter(v=>P.flags[v.flag]),lv=townLv('port'),n=caravanLoad(lv),out=caravans(),free=(P.pets||[]).map((p,i)=>[p,i]).filter(([p])=>!petBusy(p)&&p!==activePet()&&p!==activePet2());
  const v=V.find(q=>q.id===TRK.v)||V[V.length-1],g=GOODS.includes(TRK.g)?TRK.g:GOODS.slice().sort((a,b)=>(P.inv[b]>=n?tradePay(v,b,n):0)-(P.inv[a]>=n?tradePay(v,a,n):0))[0],c=free.find(q=>q[1]===TRK.p)||free[0];
  const pick=(k,val,on,html,dis)=>`<button type="button" class="tpick${on?' on':''}" data-tr="${k}:${val}" aria-pressed="${!!on}"${dis?' disabled':''}>${html}</button>`,h=t=>t<60?`${AR(Math.max(1,Math.ceil(t)))} دقيقة`:hoursN(Math.ceil(t/60));
  const trips=out.length?`<div class="list trl">${out.map(p=>`<div class="row">${monPicTag(p.type)}<span class="grow"><span class="val">${p.name||ENEMIES[p.type].name}</span><span class="lbl">إلى ${TRADE_TO.find(q=>q.id===p.trip.v).name} · يعود بعد ${h(p.trip.at-minuteNow())}</span></span><span class="chip up">${dreamsN(p.trip.pay)}</span></div>`).join('')}</div>`:'';
  let send;if(!lv)send='<p class="muted">ابنِ مرفأ القوافل في القرية أولًا، ثم أرسل وحشًا من القطيع بحمولة.</p>';
  else if(out.length>=caravanMax())send='<p class="muted">كل قوارب المرفأ في الطريق. ارفع درجة المرفأ لترسل أكثر.</p>';
  else if(!c)send='<p class="muted">لا يوجد وحش متفرغ. من يمشي معك لا يسافر بقافلة، فادعُ وحشًا آخر إلى القطيع أو أرح أحد رفيقيك.</p>';
  else send=`<h4>إلى أين؟</h4><div class="tpicks">${V.map(q=>pick('v',q.id,q===v,`<b>${q.name}</b><small>تشتهي اليوم: ${resName(wantNow(q))}</small><small>${h(tripHours(q)*60)}</small>`)).join('')}</div>
    <h4>الحمولة: ${AR(n)} من</h4><div class="tpicks">${GOODS.filter(r=>r!=='reed'&&r!=='nglass'||P.inv[r]).map(r=>pick('g',r,r===g,`${icon(ITEMS[r].icon,ITEMS[r].col)}<b>${resName(r)}</b><small>معك ${AR(P.inv[r]||0)}</small><small>${dreamsN(tradePay(v,r,n))}</small>`,(P.inv[r]||0)<n)).join('')}</div>
    <h4>من يحملها؟</h4><div class="tpicks">${free.map(([p,i])=>pick('p',i,c[1]===i,`${monPicTag(p.type)}<b>${p.name||ENEMIES[p.type].name}</b><small>المستوى ${AR(p.lv)}</small><small>خطر النشّالين ${AR(Math.round(tripRisk(v,p)*100))}٪</small>`)).join('')}</div>
    <button type="button" class="btn" data-send="${v.id}:${g}:${c[1]}"${(P.inv[g]||0)<n?' disabled':''}>${(P.inv[g]||0)<n?`تحتاج ${AR(n)} ${resName(g)}`:`أرسل القافلة: ${AR(n)} ${resName(g)} مقابل ${dreamsN(tradePay(v,g,n))}`}</button>`;
  return `<h3>التجارة <span class="chip">${dreamsN(d)}</span></h3>${note()}${trips}${send}
  <h3 style="margin-top:14px">دكّان الأحلام</h3><div class="list trl">${DREAM_SHOP.map(s=>{const it=s.id==='sparks'?{name:'شرر معبّأ',icon:'gem',col:'#bfa8ff',desc:'شرر خالص للشجرة والهيئات.'}:ITEMS[s.id],own=s.once&&P.inv[s.id];
    return `<div class="row">${icon(it.icon,it.col)}<span class="grow"><span class="val">${it.name}${s.n>1?' ×'+AR(s.n):''}</span><span class="lbl">${it.desc}</span></span><button type="button" class="btn" data-dream="${s.id}"${own||d<s.cost?' disabled':''}>${own?'عندك':dreamsN(s.cost)}</button></div>`;}).join('')}</div>`;
}

/* ---------- food, the road so far, and the book of this world ---------- */
function tabMbag(){
  const ids=Object.keys(P.inv).filter(id=>P.inv[id]>0&&ITEMS[id]),row=(id,x)=>`<div class="row">${icon(ITEMS[id].icon,ITEMS[id].col)}<span class="grow"><span class="val">${ITEMS[id].name}${P.inv[id]>1?' ×'+AR(P.inv[id]):''}</span><span class="lbl">${ITEMS[id].desc}</span></span>${x||''}</div>`;
  const use=ids.filter(id=>ITEMS[id].use),key=ids.filter(id=>ITEMS[id].key),mats=ids.filter(id=>ITEMS[id].mat),none='<p class="muted">لا شيء بعد.</p>';
  return `<h3>الزاد</h3>${bagMsg?`<p class="quest" role="status" style="padding:8px 12px">${bagMsg}</p>`:''}<div class="list">${use.map(id=>row(id,`<button type="button" class="btn" data-use="${id}">كُلْه</button>`)).join('')||none}</div>
  <h4>ورشة العظم</h4>${townLv('craft')?`<div class="list">${craftNow().map(([id,n,c])=>`<div class="row">${icon(ITEMS[id].icon,ITEMS[id].col)}<span class="grow"><span class="val">${ITEMS[id].name}</span><span class="chips">${costChips(c)}</span></span><button type="button" class="btn" data-craft="${id}"${hasRes(c)?'':' disabled'}>اصنع</button></div>`).join('')}</div>`:'<p class="muted">ابنِ الورشة في القرية لتصنع الزاد بنفسك.</p>'}
  <h4>المواد</h4><div class="list">${mats.map(id=>row(id)).join('')||none}</div>
  ${key.length?`<h4>ما استرددته</h4><div class="list">${key.map(id=>row(id)).join('')}</div>`:''}`;
}
function tabJourney(){
  const Q=monQuest(),back=MON_ARC.map(([n,t,got],i)=>{const done=!!P.flags[`c${10+i}boss`],now=!done&&i===(monPart()-10);return `<li class="${done?'done':''}"><i>${done?'✓':''}</i><span class="grow"><b>${done||now?t:'؟؟؟'}</b><br><span class="muted">الفصل ${n}${done||now?` · ${done?'عاد إليك':'تبحث عن'}: ${got}`:''}</span></span></li>`;}).join('');
  return `<h3>${['الفصل العاشر: الضُّبيب','الفصل الحادي عشر: صوت بلا فم','الفصل الثاني عشر: ظلّ يمشي وحده','الفصل الثالث عشر: سوق الأحلام','الفصل الرابع عشر: حرب القطعان','الفصل الخامس عشر: العين التي لا تنام','الفصل السادس عشر: نهر النسيان','الفصل السابع عشر: عرش بلا ملك','الفصل الثامن عشر: باب المرآة','الفصل التاسع عشر: الوجه الأخير'][monPart()-10]}</h3><div class="quest${Q.every(q=>q[0])?' done':''}"><ul class="check one">${Q.map(([ok,t])=>`<li class="${ok?'done':''}"><i>${ok?'✓':''}</i><span class="grow"><b>${t}</b></span></li>`).join('')}</ul></div>
  <h3>الطريق إلى وجهك</h3><p class="muted">عشرة فصول، وفي كل فصل يعود إليك شيء مما فقدته.</p><ul class="check">${back}</ul>${tabRoads()}`;
}
function tabWild(){
  const pc=P.mon.peace||{},seen=MON_WILD.filter(k=>P.kills[k]||pc[k]).length;
  return `<h3>وحوش الغبش <span class="chip">${AR(seen)} من ${AR(MON_WILD.length)}</span></h3><div class="skills">${MON_WILD.map(k=>{const d=ENEMIES[k],n=P.kills[k]||0,lore=(P.lore||{})[k]||{};
    if(!n&&!pc[k])return `<div class="skill locked">${monPicTag(k,'dark')}<div class="grow"><b>؟؟؟</b><p class="muted" style="margin:0">لم تلقه بعد.</p></div></div>`;
    const weak=d.weak&&lore[d.weak]?`<span class="chip up">ضعيف أمام ${EL_NAMES[d.weak]}</span>`:'',res=d.resist&&lore[d.resist]?`<span class="chip down">يقاوم ${EL_NAMES[d.resist]}</span>`:'';
    return `<div class="skill">${monPicTag(k)}<div class="grow"><b>${d.name}</b>${d.boss?' <span class="chip">زعيم</span>':''}<div class="meta"><span class="chip">المستوى ${AR(d.lv)}</span><span class="chip">الصحة ${AR(d.hp)}</span><span class="chip">الشرر ${AR(d.sparks)}</span>${n?`<span class="chip">هزمته ${AR(n)}</span>`:''}${pc[k]?`<span class="chip up">صالحته ${AR(pc[k])}</span>`:''}${Object.keys((P.mon.moods||{})[k]||{}).map(m=>`<span class="chip mood">إن كان ${MON_MOODS[m][0]}ًا: ${MON_MOODS[m][1]}</span>`).join('')}</div><div class="meta">${weak}${res}${d.drop?`<span class="chip">يترك ${ITEMS[d.drop[0]].name}</span>`:''}</div></div></div>`;}).join('')}</div>`;
}
const MON_TAB_FN={form:tabForm,tree:tabTree,town:tabTown,pack:tabPack,trade:tabTrade,war:tabWar,dreams:tabDreams,mbag:tabMbag,journey:tabJourney,wild:tabWild,aisha:tabAisha,settings:()=>tabSettings()+monSettings()};

/* ---------- the head of the menu ---------- */
function monHead(){
  const l=levelOf(P.xp),f=FORMS[P.mon.form];
  $('heroLvl').textContent=`المستوى ${AR(l)}`;$('heroTitle').textContent=P.flags.c10boss?f.name:'بلا اسم';
  $('heroMoney').innerHTML=`<span class="sparks">${icon('gem','#bfa8ff')}<b>${AR(P.mon.sparks)}</b> شرارة</span>`;
  const c=$('heroFace'),x=c.getContext('2d'),im=new Image();x.setTransform(1,0,0,1,0,0);
  const bg=x.createRadialGradient(40,34,4,54,54,70);bg.addColorStop(0,'#6a5a9a');bg.addColorStop(1,'#241c3e');x.fillStyle=bg;x.fillRect(0,0,108,108);
  im.onload=()=>{if(isMon())x.drawImage(im,2,8,104,104*im.height/im.width);};im.src=monPic(P.mon.form);
}
/* ---------- what the buttons do ---------- */
menuEl.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset&&e.target.dataset.node){e.preventDefault();treeSel=e.target.dataset.node;SFX.play('tap');renderMenu();}});
menuEl.addEventListener('click',e=>{
  if(state!=='menu')return;const nd=e.target.closest('[data-node]');if(nd){SFX.play('tap');treeSel=nd.dataset.node;renderMenu();return;}
  const b=e.target.closest('button');if(!b)return;const d=b.dataset,ok=(v,snd,msg)=>{SFX.play(v?snd:'error');monMsg=v&&msg||'';renderMenu();};
  if(d.arc){monArcButton(d.arc);return;}
  if(d.wear!=null){closeMenu();beastWear(+d.wear);return;}
  if(!isMon())return;if(d.tab)monMsg='';if(d.free==null)packFree=null;
  if(d.form){const st=formState(d.form);if(st.s==='ready'||st.s==='own')morph(d.form);else SFX.play(st.s==='now'?'tap':'error');return;}
  if(d.road){menuEl.hidden=true;gameEl.classList.remove('talking');state='play';if(!roadGo(d.road)){SFX.play('error');openMenu('journey');}return;}
  if(d.buy)return ok(buyNode(d.buy),'levelUp');
  if(d.build){const l=townLv(d.build);return ok(buildTown(d.build),'confirm',`${townOf(d.build).name}: ${l?'ارتفعت الدرجة إلى '+AR(l+1):'اكتمل البناء'}.`);}
  if(d.decree)return ok(setDecree(d.decree),'fanfare',`اتفق المجلس: ${(DECREES.find(q=>q.id===d.decree)||{}).name}.`);
  if(d.treaty)return ok(signTreaty(d.treaty),'fanfare',`صار ${(TREATY.find(t=>t.id===d.treaty)||{}).name} حلفاءك.`);
  if(d.pk!=null){packPick(+d.pk);return ok(true,'equip');}
  if(d.train!=null)return ok(trainPack(+d.train),'confirm');
  if(d.rank!=null)return ok(rankPack(+d.rank),'levelUp');
  if(d.free!=null){const i=+d.free;if(packFree!==i){packFree=i;return ok(true,'tap');}packFreeAt(i);packFree=null;return ok(true,'unequip','عاد إلى الغبش حرًّا.');}
  if(d.gift15)return ok(giftPick(d.gift15),'equip','وصلتها. ستمدّ يدها بها.');
  if(d.guard){const [id,...w]=d.guard.split(':');return ok(setGuard(id,w.join(':')),'shield','الحارس في مكانه.');}
  if(d.wf){warSel=d.wf;return ok(true,'tap');}
  if(d.tr){const [k,val]=d.tr.split(':');TRK[k]=k==='p'?+val:val;return ok(true,'tap');}
  if(d.send){const [a,q,i]=d.send.split(':'),v=sendCaravan(a,q,+i);TRK.p=null;return ok(v,'confirm','انطلقت القافلة في الضباب. ستعود وحدها.');}
  if(d.dream)return ok(buyDream(d.dream),'coin','طازج، ما زال فيه نصف حلم.');
  if(d.craft){const r=MON_CRAFT.find(q=>q[0]===d.craft);if(!hasRes(r[2]))return ok(false);payRes(r[2]);const n=r[1]*(P.flags.c16boss?2:1);P.inv[r[0]]=(P.inv[r[0]]||0)+n;bagMsg=`صنعت ${n>1?AR(n)+' × ':''}${ITEMS[r[0]].name}.`;saveGame();return ok(true,'confirm');}
});

/* ---------- battle buttons ---------- */
function monCmds(items){
  const full=(P.gauge||0)>=100,sk=!(B.mute>0)&&!soldNow('skills')&&ABILITIES.filter(a=>a.mon&&abilityOpen(a)).length,tk=talkOn();
  return `<button type="button" data-c="attack">انقضاض</button><button type="button" data-c="skills"${sk?'':' disabled'}>${soldNow('skills')?B.sold.ink?'منسيّة':'مبيعة':'قدرات'}</button><button type="button" data-c="tame"${B.boss||B.arena?' disabled':''}>نداء</button>${tk?`<button type="button" data-c="talk"${B.mute>0||!B.enemies.some(canTalk)?' disabled':''}>${B.mute>0?'صامت':'حديث'}</button>`:''}<button type="button" data-c="defend"${soldNow('defend')?' disabled':''}>${soldNow('defend')?'مبيع':'تكوّر'}</button>
    <button type="button" data-c="items"${items&&!soldNow('items')?'':' disabled'}>${soldNow('items')?'مبيع':'زاد'}</button><button type="button" data-c="flee"${B.boss||B.arena?' disabled':''}>فرار</button>
    <button type="button" class="special" data-c="special"${full?'':' disabled'} style="grid-column:span ${tk?1:2}">غضبة<small>${full?'غضبة الوحش':'الغضب '+AR(Math.floor(P.gauge||0))+'٪'}</small></button>`;
}
