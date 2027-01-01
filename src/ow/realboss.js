// حارس النور في النسخة الواقعية (tools/blender/guardian_real.py): بومة عظيمة بجناحين من ثلاثة مفاصل، لكل حال في المعركة وقفته
'use strict';

/* up: how high the wings are held, fo: folded back, am and hz: how far and how fast they beat, pi: the body tipped back, tw: turned, le: legs ahead, hd: the head raised */
const OWL={rise:{up:.5,fo:.1,am:.12,hz:3,pi:.12,le:-.1,hd:.1},idle:{up:.18,fo:.16,am:.42,hz:5.2,pi:.10,le:-.45,hd:0},sweep:{up:.35,fo:-.1,am:.08,hz:5,pi:.05,le:.25,hd:-.1},swoopA:{up:.85,fo:.05,am:.10,hz:8,pi:.42,le:.35,hd:-.1},swoopB:{up:.20,fo:.42,am:.05,hz:6,pi:-.12,le:1.15,hd:.1},feather:{up:.55,fo:0,am:.50,hz:9,pi:.25,le:-.3,hd:.2},glare:{up:.42,fo:-.16,am:.05,hz:10,pi:-.05,le:-.1,hd:.05},
  tired:{up:-.38,fo:.50,am:.05,hz:3.4,pi:-.16,le:0,hd:-.22},stun:{up:-.62,fo:.34,am:.05,hz:7,pi:-.24,le:.1,hd:-.45},call:{up:.95,fo:-.08,am:.14,hz:6,pi:.30,le:-.3,hd:.35},calm:{up:-.10,fo:.80,am:.03,hz:2,pi:-.38,le:.1,hd:-.45}};
function guardianPose(f,dt,t,k){
  const M=this,R=M.bones,T=M.T={},Q=(n,...q)=>{T[n]=q.reduce((a,b)=>a.multiply(b));},st=f.st,wind=.95*(f.ph===3?.74:f.ph===2?.86:1),P=OWL[st==='swoop'?(f.t<wind?'swoopA':'swoopB'):st]||OWL.idle,c=M.c||(M.c={...OWL.rise,wb:0,yaw:0}),e=1-Math.exp(-dt*(st==='swoop'||st==='sweep'||st==='stun'?13:6));
  for(const n in OWL.idle)c[n]+=(P[n]-c[n])*e;M.ph+=dt*c.hz;
  const b=Math.sin(M.ph),b2=Math.sin(M.ph-.75),b3=Math.sin(M.ph-1.35),hit=f.hitT<.3?Math.sin(f.hitT/.3*Math.PI):0,T0=.72*(f.ph===3?.74:f.ph===2?.86:1);
  // the sweep: he winds himself up, then goes once round with both wings out
  let yaw=0;if(st==='sweep'){const w=ease(Math.min(1,f.t/T0)),s=ease(clamp((f.t-T0+.06)/.42,0,1));yaw=-.8*w*(1-s)+TAU*s*(s<1?1:0);}
  for(const [q,z] of [['L',1],['R',-1]]){const u=c.up+c.am*b,fo=c.fo;
    Q('w1'+q,QY(z*fo*1.1),QX(z*u),QZ(-.10*c.am*b2));Q('w2'+q,QY(-z*fo*1.5),QX(z*(c.am*.55*b2-c.up*.15)),QZ(.16*c.am*b2));Q('w3'+q,QY(z*fo*2.1),QX(z*(c.am*.75*b3+c.up*.10)));
    Q('leg'+q,QZ(c.le+.05*Math.sin(t*1.7+z)),QX(z*.04));}
  const aim=clamp(angDiff(Math.atan2(H.y-f.y,H.x-f.x),f.a),-1.1,1.1),still=st==='stun'||st==='calm';M.hy=(M.hy||0)+((still||yaw?0:aim)-(M.hy||0))*Math.min(1,dt*7);const tilt=Math.sin(t*.55)>.55&&!still?.32:0;M.tl=(M.tl||0)+(tilt-(M.tl||0))*Math.min(1,dt*5);
  Q('body',QZ(.025*b*(c.am>.2?1:.4)+.16*hit));Q('head',QY(-M.hy),QZ(-c.pi*.75+c.hd+.02*Math.sin(t*2)+.15*hit),QX(M.tl+(st==='stun'?.22*Math.sin(t*6):0)));Q('tail',QZ(-.15-c.pi*.5+.10*b2*c.am*2),QY(.06*Math.sin(t*1.1)));
  R.fk(T,[0,0,0]);R.put();
  const s=(M.scale||1)*(.25+.75*k),y=f.h+f.lift+(c.am>.2?-2.6*b2:.5*b)-(1-k)*60+(st==='tired'||st==='calm'?-f.lift*.6:0);
  M.root.position.set(f.x,y,-f.y);M.root.rotation.set(0,f.a+yaw,0);M.lift.rotation.set(st==='stun'?.08*Math.sin(t*7):st==='swoop'&&f.t>wind?0:.03*Math.sin(t*1.3),0,c.pi);M.root.scaling.setAll(s);
  const g=REAL.mats.beast_guardianglow;if(g)g.emissiveColor.setAll(still?.35:f.ph===3?1.25+.3*Math.sin(t*9):f.ph===2?1:.7);
}
OW.real.guardian=function(){const m=this.foe('guardian');m.pose=guardianPose;m.scale=1.02;const q=REAL.mats.beast_guardiantufts;q.diffuseColor.set(.98,.92,.82);q.emissiveColor.setAll(.17);return m;};
