"""Standalone V22 contact audit. Run python tests/contact22.py /path/to/Above-The-Rim-v22.html. Requires playwright and Chromium."""
import json, os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
game=Path(sys.argv[1]).resolve()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
 p=b.new_page();p.goto(game.as_uri());p.evaluate('window.manual=true;game=fresh();game.culture=70;explore();play(3);true')
 result=p.evaluate("""()=>{
 let dt=1/120
 function probe(x,v,z,vz){
  let m=new Match({n:1}),s=m.players[0],q=m.ball
  s.has=false;m.owner=null
  Object.assign(q,{shooter:s,last:s,age:.3,mode:'shot',x:12.4+x,y:0,z,vx:v,vy:0,vz,angle:0,value:2})
  let h;m.auditContact=a=>h=a;m.loose(dt);let made=m.score[0]>0
  if(made)m.loose(dt)
  const sec=h?-h.z/h.vz:Infinity;return {bank:!!(h&&h.vz<0&&sec>=0&&sec<=h.remain&&Math.hypot(h.x+h.vx*sec,h.y+h.vy*sec)<.208),made,points:m.score[0],rim:!!q.hit}
 }
 const r={centre:probe(0,0,3.07,-5),up:probe(0,0,3.03,5),side:probe(.34,0,3.20,-5)}
 let n=0,extra=0,miss=0,overlap=0,deflect=0
 for(let i=-30;i<=30;i++)for(const v of [2,4,6,8])for(const f of [.1,.3,.5,.7,.9]){
  const x=i/100,z=3.05+5*dt*f,expect=Math.abs(x+v*dt*f)<.208
  if(Math.hypot(.34-Math.abs(x),z-3.05)<.132){overlap++;continue}
  const {made,bank}=probe(x,v,z,-5+4.905*dt)
  if(bank&&!expect){deflect++;n++;continue}
  n++;if(made&&!expect)extra++;if(!made&&expect)miss++
 }
 r.edges={n,startsInsideMetal:overlap,deflect,extra,miss}
 r.meter=[]
 for(const assist of [false,true]){
  let mismatch=[]
  for(let tick=1;tick<=89;tick++){
   const m=new Match({n:0,assist}),q=m.user
   for(let j=0;j<tick;j++)m.step(dt,{Space:true})
   const value=m.meter,inside=Math.abs(2+106*value-78)<(assist?16:9)
   m.step(dt,{});for(let j=0;j<50;j++)m.step(dt)
   if(m.shotFeedback.perfect!==inside)mismatch.push([tick,+value.toFixed(4),inside,m.shotFeedback.perfect])
  }
  r.meter.push({assist,mismatch})
 }
 let err=0,count=0
 for(let x=-14;x<=14;x++)for(let y=-7;y<=7;y++){
  const [a,d]=project(x,y);err=Math.max(err,Math.hypot((22*a+24*d)/1192-x,(40*d-13*a)/1192-y));count++
 }
 r.grid={count,err}
 let order=[],old=drawPerson;drawPerson=(c,q,t)=>{if(q===match.players[0]||q===match.players[1])order.push(q.slot)}
 Object.assign(match.players[0],{x:0,y:0,z:0});Object.assign(match.players[1],{x:0,y:1,z:1.12});paint(.01);drawPerson=old;r.depth=order.slice(-2)
 let state=42;Math.random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 r.flights={shots:0,crossings:0,verifiedBanks:0,extra:0,miss:0,late:0,examples:[]}
 for(const x of [4,6,8,10])for(const y of [-3,0,3])for(let j=0;j<100;j++){
  const m=new Match({n:0,assist:false}),p=m.user
  p.x=x;p.y=y;p.quality=.3+Math.random()*.7;m.shoot(p,p.quality)
  for(let k=0;k<60&&m.owner;k++)m.step(dt)
  r.flights.shots++
  for(let k=0;k<240&&m.ball.mode==='shot';k++){
   let q=m.ball,down=dt*(4.905*dt-q.vz),height=q.z-3.05
   if(height>0&&height<=down){
    let frac=height/down
    const check=Math.hypot(q.x+frac*dt*q.vx-12.4,q.y+frac*dt*q.vy)<.208
    let impact=null;m.auditContact=hit=>impact=hit;m.step(dt);r.flights.crossings++
    if(!check&&m.score[0]){
     const h=impact,sec=h?-h.z/h.vz:Infinity
     if(h&&h.vz<0&&sec>=0&&sec<=h.remain&&Math.hypot(h.x+h.vx*sec,h.y+h.vy*sec)<.208)r.flights.verifiedBanks++
     else r.flights.extra++
    }
    if(check&&!m.score[0]){
     r.flights.miss++
     const sample={x,y,quality:p.quality,fraction:frac}
     for(let t=0;t<480&&m.ball.mode==='shot';t++)m.step(dt)
     if(m.score[0])r.flights.late++
     sample.finalPoints=m.score[0];r.flights.examples.push(sample)
    }
    break
   }
   m.step(dt)
  }
 }
 state=42
 r.cpu=[]
 for(let n of [1,3,5]){
  const m=new Match({n,seconds:60,target:99});m.start(1)
  let lost=0,invalid=0
  for(let j=0;j<7200&&!m.done;j++){
   m.step(dt,{Space:j%132<64,KeyE:j%200===0})
   if(m.players.filter(q=>q.has).length!==Number(!!m.owner))lost++
   if(m.players.some(q=>!Number.isFinite(q.x+q.y+q.z+q.face)))invalid++
  }
  r.cpu.push({n,lost,invalid,shots:m.stats[1].shots,passes:m.stats[1].passes})
 }
 return r
}""")
 result['view']=[]
 for w,h in [(1366,768),(390,844)]:
  p.set_viewport_size({'width':w,'height':h})
  result['view'].append(p.evaluate("""()=>{
   resize();play(3);match.user.x=4;match.user.y=0;match.user.quality=.72;cam.ready=false;paint(1/60)
   match.release(match.user)
   let count=0,off=0,hoop=0
   for(let i=0;i<90&&match.ball.mode==='shot';i++){
    match.step(1/120);match.step(1/120);paint(1/60)
    const q=match.ball
    function outside(x,y,z){let [a,d]=project(x,y,z);return Math.abs((a-cam.x)*cam.k)>W/2||Math.abs((d-cam.y)*cam.k)>H/2}
    off+=+outside(q.x,q.y,q.z);hoop+=+outside(12.4,0,3.05);count++
   }
   return {W,H,count,off,hoop}
  }"""))
 b.close()
print(json.dumps(result,indent=2))
