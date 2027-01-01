// وحوش النسخة الواقعية: ذئب عربي وضبّ وعقرب (tools/blender/monsters_real.py) على عظام كاملة.
// القدم تثبت على الأرض والساق تنثني لها، فلا تنزلق، ولكل وحش استعداد وهجمة وضربة وسقوط من حركته هو
'use strict';

const BEAST={
  wolf:{cyc:[46,96],duty:[.64,.36],lift:[3.2,7.5],legs:[['b1L','b2L','b3L',0,.02],['f2L','f3L','f4L',.25,.47],['b1R','b2R','b3R',.5,.12],['f2R','f3R','f4R',.75,.57]]},
  lizard:{cyc:[20,36],duty:[.62,.46],lift:[2.2,3.4],legs:[['b1L','b2L','b3L',0,0],['f1L','f2L','f3L',.42,.5],['b1R','b2R','b3R',.5,.5],['f1R','f2R','f3R',.92,0]]},
  scorpion:{cyc:[17,27],duty:[.6,.5],lift:[2.6,3.4],legs:[1,2,3,4].flatMap(i=>['L','R'].map((s,k)=>[`l${i}a${s}`,`l${i}b${s}`,null,(i*.5+k*.5+i*.07)%1,(i*.5+k*.5+i*.04)%1]))}};

const lerp=(a,b,k)=>a+(b-a)*k,QZ=a=>new BABYLON.Quaternion(0,0,Math.sin(a/2),Math.cos(a/2)),QY=a=>new BABYLON.Quaternion(0,Math.sin(a/2),0,Math.cos(a/2)),QX=a=>new BABYLON.Quaternion(Math.sin(a/2),0,0,Math.cos(a/2));
const qRot=(q,v)=>{const {x,y,z,w}=q,tx=2*(y*v[2]-z*v[1]),ty=2*(z*v[0]-x*v[2]),tz=2*(x*v[1]-y*v[0]);return [v[0]+w*tx+y*tz-z*ty,v[1]+w*ty+z*tx-x*tz,v[2]+w*tz+x*ty-y*tx];};
const vS=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vA=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],vD=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vL=a=>Math.hypot(...a);
const qArc=(a,b)=>{const la=vL(a)||1,lb=vL(b)||1,d=vD(a,b)/la/lb;if(d<-.9999)return QZ(Math.PI);const q=new BABYLON.Quaternion((a[1]*b[2]-a[2]*b[1])/la/lb,(a[2]*b[0]-a[0]*b[2])/la/lb,(a[0]*b[1]-a[1]*b[0])/la/lb,1+d);q.normalize();return q;};

/* the skeleton: how each bone stands at rest, in the model's own space (x ahead, y up), and how far it is turned from that now */
class Bones{
  constructor(root,nodes){
    this.b={};this.o=[];const S=new Set(nodes),W=new Map(),I=BABYLON.Quaternion.Identity();
    const world=n=>{if(W.has(n))return W.get(n);if(n===root){const r={p:[0,0,0],q:I,s:1};W.set(n,r);return r;}
      const a=world(n.parent),q=(n.rotationQuaternion||BABYLON.Quaternion.FromEulerVector(n.rotation)).clone(),l=[n.position.x*a.s,n.position.y*a.s,n.position.z*a.s],r={p:vA(a.p,qRot(a.q,l)),q:a.q.multiply(q),s:a.s*n.scaling.x};W.set(n,r);return r;};
    const walk=n=>{if(S.has(n)){const w=world(n),p=n.parent&&S.has(n.parent)?this.b[n.parent.__bn]:null,nm=n.name.replace(/^rf_/,'');n.__bn=nm;n.rotationQuaternion=n.rotationQuaternion||I.clone();const e=this.b[nm]={n,p,r:w.p,q:w.q,pq:p?null:world(n.parent).q,d:I.clone(),at:w.p.slice()};this.o.push(e);}for(const c of n.getChildren())walk(c);};walk(root);
  }
  // turns given this frame, each in the model's axes, on top of what the parent does
  fk(T,shift){for(const e of this.o){const t=T[e.n.__bn];if(e.p){e.d=t?e.p.d.multiply(t):e.p.d;e.at=vA(e.p.at,qRot(e.p.d,vS(e.r,e.p.r)));}else{e.d=t||BABYLON.Quaternion.Identity();e.at=vA(e.r,shift);}}}
  put(){for(const e of this.o){const q=e.d.multiply(e.q),p=e.p?e.p.d.multiply(e.p.q):e.pq;BABYLON.Quaternion.Inverse(p).multiplyToRef(q,e.n.rotationQuaternion);}}
  // two bones bent so that the end stands at T; the knee keeps to the side it is on at rest
  reach(a,b,end,T){const A=this.b[a],B=this.b[b],u=vS(B.r,A.r),v=vS(end,B.r),l1=vL(u),l2=vL(v),S=A.at;let w=vS(T,S),d=vL(w);const m=l1+l2;if(d>m*.995){w=w.map(k=>k*m*.995/d);d=m*.995;}const lo=Math.abs(l1-l2)*1.02;if(d<lo&&d>0){w=w.map(k=>k*lo/d);d=lo;}
    const dir=w.map(k=>k/d),rw=vS(end,A.r),rk=vA(u,rw,-vD(u,rw)/vD(rw,rw));let pole=qRot(A.p?A.p.d:A.d,rk);pole=vA(pole,dir,-vD(pole,dir));const pl=vL(pole)||1,ca=(l1*l1+d*d-l2*l2)/(2*l1*d),h=Math.sqrt(Math.max(0,1-ca*ca))*l1,M=vA(vA(S,dir,ca*l1),pole,h/pl);
    const pd=A.p?A.p.d:BABYLON.Quaternion.Identity();A.d=qArc(qRot(pd,u),vS(M,S)).multiply(pd);B.at=M;B.d=qArc(qRot(A.d,v),vS(vA(S,w),M)).multiply(A.d);return vA(S,w);}
}

// the sun's glint and the sky's sheen on armour, wet eyes and scales: the game's lights give no highlights of their own
function beastShine(mat,sun,pow,sky){
  const d=GL.sun.direction.scale(-1).normalize(),n=k=>k.toFixed(3);
  class Shine extends BABYLON.MaterialPluginBase{
    constructor(m){super(m,'BeastShine',196,{BSHINE:false});this._enable(true);}
    prepareDefines(q){q.BSHINE=true;}getClassName(){return 'BeastShine';}
    getCustomCode(type){return type!=='fragment'?null:{CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`#ifdef BSHINE
{vec3 L=vec3(${n(d.x)},${n(d.y)},${n(d.z)}),N=normalize(normalW),V=normalize(vEyePosition.xyz-vPositionW);float sp=pow(max(dot(N,normalize(L+V)),0.0),${n(pow)}),fr=pow(1.0-max(dot(N,V),0.0),3.0);
 color.rgb+=vec3(1.0,0.93,0.80)*sp*${n(sun)}+mix(vec3(0.30,0.24,0.17),vec3(0.66,0.76,0.88),smoothstep(-0.2,0.6,reflect(-V,N).y))*(0.16+0.84*fr)*${n(sky)};}
#endif
`};}
  }
  try{new Shine(mat);}catch(err){console.warn('beast shine off',err);}
}
OW.real.foe=function(type){
  // their colours are kept in the file as painted (dark ones would break up in eight bits otherwise); the loader brightens them, so that is undone once
  const key='real_'+type,CK=BABYLON.VertexBuffer.ColorKind;for(const m of RIG.cs[key].meshes){const d=!m.__asPainted&&m.getVerticesData&&m.getVerticesData(CK);if(!d)continue;for(let i=0;i<d.length;i++)if(i%4!==3)d[i]=Math.pow(d[i],2.2);m.setVerticesData(CK,d,false,4);m.__asPainted=true;}
  const sc=GL.scene,r=RIG.cs[key].instantiateModelsToScene(n=>'rf_'+n,false),root=new BABYLON.TransformNode('mon',sc),lift=new BABYLON.TransformNode('ml',sc),flip=new BABYLON.TransformNode('mflip',sc),g0=r.rootNodes[0];lift.parent=root;flip.parent=lift;flip.rotation.y=Math.PI;g0.parent=flip;
  for(const g of r.animationGroups)g.dispose();
  const C=(a,b,c)=>new BABYLON.Color3(a,b,c),LK={fur:[C(1.25,1.2,1.1),C(.25,.25,.26),C(.03,.03,.03),10],tufts:[C(1.5,1.42,1.28),C(.33,.33,.33),C(.05,.045,.04),14],scales:[C(1.12,1.07,1),C(.18,.18,.19),C(.10,.095,.085),22],chitin:[C(1.6,1.4,1.3),C(.42,.40,.40),C(.62,.60,.58),42],gloss:[C(1,1,1),C(.25,.25,.25),C(.75,.75,.75),110],glow:[C(1,1,1),C(.7,.7,.7),C(.8,.8,.8),120]};
  const meshes=g0.getChildMeshes(false).filter(m=>m.getTotalVertices());
  for(const m of meshes){const p=m.material,k=p.name.replace(/2$/,''),id='beast_'+type+p.name;let n=REAL.mats[id];
    if(!n){const q=LK[k];n=REAL.mats[id]=new BABYLON.StandardMaterial(id,sc);n.diffuseTexture=p.albedoTexture||null;if(p.bumpTexture){n.bumpTexture=p.bumpTexture;n.invertNormalMapX=p.invertNormalMapX;n.invertNormalMapY=p.invertNormalMapY;}n.diffuseColor=q[0];n.emissiveColor=q[1];n.specularColor=q[2];n.specularPower=q[3];n.maxSimultaneousLights=2;n.backFaceCulling=k!=='tufts';if(k!=='tufts'&&k!=='fur')beastShine(n,...({gloss:[1.1,160,.35],glow:[1.2,190,.25],chitin:[.55,34,.42],scales:[.10,16,.10]}[k]));
      for(const t of [n.diffuseTexture,n.bumpTexture])if(t)t.anisotropicFilteringLevel=4;
      if(k==='tufts'){n.diffuseTexture.hasAlpha=true;n.alphaCutOff=.42;}}
    m.material=n;m.hasVertexAlpha=false;m.useVertexColors=true;m.receiveShadows=false;m.alwaysSelectAsActiveMesh=true;m.isPickable=false;if(k!=='gloss'&&k!=='glow'&&(k!=='tufts'||type==='guardian'))glCast(m);if(k==='tufts'){m.__noAO=true;rigNoAO();}}
  const all=g0.getDescendants(false).filter(n=>n.getClassName()==='TransformNode'&&/^rf_(body|hips|head|abd|spine|chest|neck2?|jaw|sting|tail\d?|w\d[LR]|leg[LR]|[fb]\d[LR]|l\d[ab][LR]|arm\d[LR]|claw[LR]|thumb[LR])$/.test(n.name));
  return {root,lift,meshes,glb:r,flip,bones:new Bones(g0,all),ph:Math.random(),k:{},T:{},flashA:.3,pose:beastPose};
};

/* one frame of a beast. What it is doing is blended in and out (M.k) so that nothing jumps */
function beastPose(f,dt,t){
  {const C=GL.cam.position,near=Math.hypot(C.x-f.x,C.z+f.y)<(OPT.quality==='saver'?480:820);if(f.m.near!==near){f.m.near=near;for(const m of f.m.meshes)if(m.__noAO)m.setEnabled(near);}}     // the hair of the coat is only worth its faces close by
  const M=f.m,K=f.K,B=BEAST[f.type],R=M.bones,s=K.size,c=Math.cos(f.a),sn=Math.sin(f.a),[sx,sy]=slopeAt(f.x,f.y,20),k=M.k,st=f.st;
  const to=(n,v,sp)=>k[n]=(k[n]||0)+(v-(k[n]||0))*(1-Math.exp(-dt*sp)),run=clamp((f.sp-K.walk)/(K.run*.75-K.walk),0,1),turnS=Math.abs(angDiff(f.a,M.a0==null?f.a:M.a0))/Math.max(dt,.001);M.w=(M.w||0)+(clamp(angDiff(f.a,M.a0==null?f.a:M.a0)/Math.max(dt,.001),-5,5)-(M.w||0))*(1-Math.exp(-dt*9));M.a0=f.a;
  const go=to('run',run,8),dead=f.dead?ease(f.dieT/(f.type==='wolf'?.62:.45)):0,striking=st==='strike'&&K.kind!=='sting',mv=to('mv',f.dead||striking?0:clamp(Math.max(f.sp/16,turnS*.5),0,1),12);
  const cyc=lerp(B.cyc[0],B.cyc[1],go),duty=lerp(B.duty[0],B.duty[1],go);M.ph=(M.ph+Math.max(f.sp,Math.min(turnS,4)*9*mv)*dt/cyc)%1;
  const vx=f.vx*c+f.vy*sn,vy=-(f.vy*c-f.vx*sn),vl=Math.hypot(vx,vy)||1,dir=f.sp>4?[vx/vl,-vy/vl]:[0,0];   // the way it goes, in its own frame: ahead, and to its right (z)
  const W=to('wind',st==='wind'?ease(f.t/(K.wind*.8)):0,16),sk=st==='strike'?clamp(f.t/.26,0,1):0,S=st==='strike'?Math.sin(Math.min(1,f.t/.30)*Math.PI):0,hit=f.hitT<.38&&!f.dead?Math.sin(f.hitT/.38*Math.PI)*(1-f.hitT/.38):0,al=to('alert',/notice|chase|rest/.test(st)?1:0,5),br=Math.sin(t*2.1+f.hx),gp=M.ph*TAU,T={};
  let y=0,x=0,pit=0,rol=0,yaw=0,bodyY=f.h;const q=(n,...a)=>{let o=null;for(const e of a)o=o?o.multiply(e):e;T[n]=o;};
  // its eyes stay on Nasser
  const look=f.dead?0:clamp(angDiff(Math.atan2(H.y-f.y,H.x-f.x),f.a),-.8,.8)*al,hy=to('look',look,7)*-1;            // y south: a turn to the right is negative about the up axis
  if(f.type==='wolf'){
    const g=Math.sin(gp),b2=Math.sin(gp*2);y=mv*(go*(2.6*Math.sin(gp+.9)+.6)+(1-go)*.5*b2)-W*6.5-1.0*go;pit=mv*go*.085*Math.cos(gp+.9)-W*.10+.02*mv*(1-go)*b2;x=-W*4;
    if(st==='strike'){bodyY+=Math.sin(sk*Math.PI)*19;pit+=.34*(1-2*sk);}
    q('hips',QZ(pit-go*mv*.10*g),QY(mv*(1-go)*.05*g-M.w*.02));q('spine',QZ(go*mv*.13*g-.05*S),QY(M.w*.03));q('chest',QZ(go*mv*.07*g+.012*br+W*.06-.2*hit),QY(M.w*.03-mv*(1-go)*.05*g));
    const hd=-.10*go-.12*W+.10*S-.18*(1-al)*(1-mv)*(.5+.5*Math.sin(t*.35+f.hy));q('neck',QZ(hd-pit*.5+.3*hit),QY(hy*.35));q('neck2',QZ(hd*.6),QY(hy*.3));q('head',QZ(-hd*1.1-pit*.5-.10*al+.05*Math.sin(t*1.3)*(1-al)+.25*hit),QY(hy*.35+.4*hit),QX(.04*Math.sin(t*.9)));
    const jaw=Math.max(.05+.05*Math.sin(t*9)*go+.14*go,W*.30,st==='strike'?.62*Math.sin(Math.min(1,sk*1.25)*Math.PI):0,hit*.5,dead*.28);q('jaw',QZ(-jaw));
    const tl=.35*go*mv+.32*W+.30*S+.12*al;q('tail1',QZ(-tl*1.3),QY(.10*Math.sin(t*1.7)*(1-go)+.12*g*mv));q('tail2',QZ(-tl*.9+.05*br),QY(.14*Math.sin(t*1.7-.7)));q('tail3',QZ(-tl*.6),QY(.14*Math.sin(t*1.7-1.4)));
  }else if(f.type==='lizard'){
    const g=Math.sin(gp),am=mv*(.13+.05*go);y=-W*.8+.5*mv*Math.abs(g)+go*1.0+.25*br-dead*2.6;const wg=W*.62,sp=st==='strike'?1:0;
    if(sp)yaw=-.55+(TAU+.55)*ease(sk);else yaw=-.55*W;const cv=sp?-.20:wg*.62;M.cv=(M.cv||0)+((sp?-.24*Math.sin(sk*Math.PI):cv)-(M.cv||0))*(1-Math.exp(-dt*22));
    q('hips',QZ(.03*W-.02*go),QY(am*g));q('chest',QY(-am*1.5*g+M.cv*.15),QZ(.02*br+.10*al*(1-go)));q('neck',QY(hy*.4-am*.3*g),QZ(.10*al*(1-mv)+.06*Math.max(0,Math.sin(t*3.1))*(1-mv)*(Math.sin(t*.7)>.3?1:0)-.15*hit));q('head',QY(hy*.45+am*.9*g),QZ(.10*al*(1-mv)+.16*W+.3*hit));
    for(let i=1;i<5;i++)q('tail'+i,QY(-am*1.5*Math.sin(gp-i*.95)+M.cv*(.7+.2*i)+.05*Math.sin(t*1.1-i*.6)),QZ((i===1?-.10:.02)*(W+sp*.8)-.03*go));
  }else{
    const g=Math.sin(gp*2);y=.35*mv*g+.3*br+2.0*W-S*.8-dead*3;x=-3.5*W+6*S;q('body',QZ(.07*W-.10*S-.02*al),QY(.025*mv*Math.sin(gp)-M.w*.02));q('head',QZ(.03*al));q('abd',QZ(-.05*W+.03*br));
    // the tail sways over the back, draws itself up, then whips over the head
    const sw=.05*Math.sin(t*1.5+f.hy),cu=[.13*W-.42*S+.36*dead,.12*W-.40*S+.50*dead,.10*W-.26*S+.44*dead,.06*W-.06*S+.38*dead,.05*W+.16*S+.34*dead];for(let i=0;i<5;i++)q('tail'+(i+1),QZ(cu[i]+.022*Math.sin(t*1.7-i*.5)+.03*mv*Math.sin(gp*2-i)),QX(sw*(1-dead)+.1*hit*Math.sin(f.hitT*40)));q('sting',QZ(-.25*W+.62*S+1.15*dead+.05*Math.sin(t*2.3)));
    for(const [n,e] of [['L',1],['R',-1]]){const o=e*(.10*Math.sin(t*1.2+e)+.26*W+.10*al-.30*S);q('arm1'+n,QY(o-.3*e*dead),QZ(.16*al+.34*W-.10*S-.16*dead+.02*mv*g*e));q('arm2'+n,QY(-e*(.20*W-.05*S)),QZ(.10*al+.10*W-.1*dead));q('claw'+n,QY(-e*(.16*W)),QZ(-.10*al));q('thumb'+n,QY(-e*(.06+.28*W+.10*al*Math.max(0,Math.sin(t*2.6+e))-.10*S)*1.1));}
  }
  y-=hit*1.6;x-=hit*2.5;R.fk(T,[x,y,0]);
  // the legs: each foot stands where it was put while the body passes over it, then swings to its next place
  const air=f.type==='wolf'&&st==='strike'?Math.sin(sk*Math.PI):0,limp=f.type==='wolf'?dead:0;
  for(const [a,b,e,p0,p1] of B.legs){const E=e?R.b[e]:null,tip=E?E.r:R.b[b].tip||(R.b[b].tip=beastTip(R.b[a],R.b[b])),p=(M.ph+lerp(p0,p1,go))%1,stp=Math.min(cyc*duty/s,f.type==='wolf'?34:13)*mv*(f.sp>4?1:0);let u,h=0,fold=0;
    if(p<duty)u=.5-p/duty;else{const w=(p-duty)/(1-duty);u=-.5+ease(w);h=Math.sin(w*Math.PI)*lerp(B.lift[0],B.lift[1],go)*mv;fold=Math.sin(w*Math.PI)*mv;}
    let Q=[tip[0]+dir[0]*stp*u,tip[1]+h,tip[2]+dir[1]*stp*u];const front=a[0]==='f';
    if(f.type==='wolf'&&go>.01)Q[0]+=(front?2:-1)*go*mv;if(air)Q=vA(Q,[front?13*(1-sk*.6):-15*(1-sk),front?9:5,0],air);
    if(limp)Q=vA(Q,[front?3:-4,1.5,Q[2]>0?-1:1],limp);if(f.type==='scorpion'&&dead)Q=vA(Q,[(tip[0]-8)*.25,3.4,-tip[2]*.34],dead);if(f.type==='lizard'&&dead)Q=vA(Q,[-5,.6,tip[2]*.12],dead);
    const at=R.reach(a,b,tip,Q);if(E){E.at=at;const fl=front?-.9:-.75;E.d=f.type==='wolf'?QZ(fold*fl*(.35+.65*go)+(p<duty?-.35*clamp((p/duty-.7)/.3,0,1)*mv:0)+air*(front?.2:-.7)+limp*(front?-.5:-.4)):QZ(-fold*.5);
    }}
  R.put();
  // the ground's slope; wide, low beasts lie along it, the wolf keeps nearer to upright
  const sl=f.type==='wolf'?.55:1,pz=Math.atan(sx*c+sy*sn)*sl,px=Math.atan(-sx*sn+sy*c)*sl;let sink=0,rl=0;if(f.dead){rl=f.type==='wolf'?1.48*dead:f.type==='lizard'?.16*dead:.10*dead;if(f.type==='wolf')bodyY+=4.3*Math.sin(Math.min(1,dead)*1.57);sink=Math.max(0,f.dieT-2.6)*14;}
  M.root.position.set(f.x,bodyY-sink,-f.y);M.root.rotation.set(0,f.a+yaw,0);M.lift.rotation.set(rl+px,0,pz);M.root.scaling.setAll(s);
}
// where a leg of one piece ends: on beyond the knee and down to the ground, as it was built (L*.46 to the knee, L*1.16 to the point)
function beastTip(A,B){const u=vS(B.r,A.r);return [A.r[0]+u[0]*2.52,A.r[1]-7.2,A.r[2]+u[2]*2.52];}
