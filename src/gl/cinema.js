// الكاميرا السينمائية: تنزل وتقترب وقت الحوار لتجمع المتحدثين، وتحلّق فوق القرية في شاشة البداية،
// والأوراق والجدران التي تحجب ناصر تصير شبه شفافة، والشمس تدور مع ساعات اليوم فتطول الظلال وتقصر
'use strict';

const CINE={k:0,yaw:0,n:null,mid:null,t:0,see:new BABYLON.Vector4(0,0,0,0)};
const cineOn=()=>OPT.cine!=='off'&&GL.ok;

/* ---------- whatever stands between the camera and the hero is drawn as a fine see-through mesh ---------- */
function glSeeThrough(mat){
  class SeePlugin extends BABYLON.MaterialPluginBase{
    constructor(m){super(m,'See',220,{SEE:false});this._enable(true);}
    prepareDefines(d){d.SEE=true;}
    getClassName(){return 'SeePlugin';}
    getUniforms(){return {ubo:[{name:'seeAt',size:4,type:'vec4'}],fragment:'#ifdef SEE\nuniform vec4 seeAt;\n#endif\n'};}
    bindForSubMesh(ubo){ubo.updateVector4('seeAt',CINE.see);}
    getCustomCode(type){
      if(type!=='fragment')return null;
      return {CUSTOM_FRAGMENT_MAIN_BEGIN:`#ifdef SEE
if(seeAt.w>0.5&&vPositionW.y>7.0){vec3 sa=seeAt.xyz-vEyePosition.xyz;float sl=length(sa);sa/=sl;vec3 sb=vPositionW-vEyePosition.xyz;float sd=dot(sb,sa);
  float sw=seeAt.w>100.0?seeAt.w-100.0:seeAt.w;             // over 100: a close shot, cleared right up to the speaker
  if(sd<sl-(seeAt.w>100.0?7.0:16.0)){float sr=length(sb-sa*sd);float sk=(1.0-smoothstep(sw*0.72,sw,sr))*(seeAt.w>100.0?1.1:1.0);
    float sn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(0.06711056,0.00583715))));if(sn<sk*0.94)discard;}}
#endif
`};
    }
  }
  try{new SeePlugin(mat);}catch(err){console.warn('see-through off',err);}
}

/* ---------- the sun walks across the sky ---------- */
function cineSun(){
  if(!GL.sun||scene.interior)return;
  const h=hourNow(),n=scene.dark?1:nightAmount(),x=clamp((h-12)/6,-1,1)*.95,a=n*n;
  GL.sun.direction.set(x+(.42-x)*a,-1,.42+.1*a).normalize();
}

/* ---------- the lens: called last in glCamera with the everyday view already set ---------- */
function cineCamera(dt,tx,tz){
  const cam=GL.cam,asp=view.w/Math.max(1,view.h),n=state==='dialog'&&talkNpc&&talkNpc.look&&talkNpc.x!=null&&cineOn()&&talkNpc.scene===scene.id&&Math.hypot(talkNpc.x-hero.x,talkNpc.y-hero.y)<150?talkNpc:null;
  if(state==='title'){CINE.see.w=0;if(cineOn()&&scene.id==='village'){titleFlight(cam,asp);return;}}
  if(n&&CINE.n!==n){CINE.n=n;CINE.t=0;
    // stand where the two are side by side in the picture, never straight behind the hero's back
    const vx=n.x-hero.x,vz=-(n.y-hero.y),l=Math.hypot(vx,vz)||1,lim=scene.interior?.42:.8;let best=0,bs=-1;
    for(const y of [-1,-.7,-.4,.4,.7,1]){const w=y*lim,s=Math.abs(vx/l*Math.cos(w)-vz/l*Math.sin(w))-Math.abs(y)*.12;if(s>bs+.001){bs=s;best=w;}}
    CINE.yaw=best;CINE.mid=[(hero.x*.45+n.x*.55),-(hero.y*.45+n.y*.55)];CINE.h=n.look.child?20:27;}
  // whoever speaks is seen from over the other's shoulder, near enough to read the face; each new speaker is a cut, as in a film
  if(n&&CINE.say!==SPEAK.n){CINE.say=SPEAK.n;const sh=cineSpeaker(n,asp);if(sh)sh.t0=CINE.shot&&CINE.k>.5?CINE.t:-9;CINE.shot=sh;}
  if(!n&&CINE.k<.3)CINE.say=null;
  CINE.k+=((n?1:0)-CINE.k)*(1-Math.exp(-dt*(n?3.6:5)));if(!n&&CINE.k<.004){CINE.k=0;CINE.n=null;CINE.shot=null;}
  gameEl.classList.toggle('cine',!!n);
  const show=state==='play'||state==='dialog'||state==='fade';
  if(CINE.k>0&&CINE.mid){
    CINE.t+=dt;const e=CINE.k*CINE.k*(3-2*CINE.k),S=(asp<1?Math.max(150,132/asp):138)*(1-.07*Math.min(1,CINE.t/9)),D=S/(2*Math.tan(FOV/2)),P2=scene.interior?.5:.38,yaw=CINE.yaw+Math.sin(CINE.t*.16)*.05;
    const sh=CINE.shot;if(sh){cineClose(sh,cam,asp,e,tx,tz);return;}
    const y=CINE.h-S*(asp<1?.13:.15),px=CINE.mid[0]-Math.sin(yaw)*Math.cos(P2)*D,pz=CINE.mid[1]-Math.cos(yaw)*Math.cos(P2)*D,py=y+Math.sin(P2)*D,c=cam.position;
    c.set(c.x+(px-c.x)*e,c.y+(py-c.y)*e,c.z+(pz-c.z)*e);cam.setTarget(V3(tx+(CINE.mid[0]-tx)*e,18+(y-18)*e,tz+(CINE.mid[1]-tz)*e));
    CINE.see.set(hero.x+(CINE.mid[0]-hero.x)*e,26,-hero.y+(CINE.mid[1]+hero.y)*e,34+30*e);
  }else CINE.see.set(hero.x,26,-hero.y,show?34:0);
}
// where a speaker stands, and the side to film them from
function cineSpeaker(n,asp){
  const w=SPEAK.n;if(!w)return null;let me,at,other;
  if(sameOne(w,n)){me=n;at=n;other=hero;}else if(w===TALKERS.hero){me=w;at=hero;other=n;}
  else{const I=RIG.slots.follower;if(!I||I.root.isDisposed()||!I.root.isEnabled())return null;me=w;at={x:I.root.position.x,y:-I.root.position.z};other=n;}
  // yaw 0 looks north; the town is built to be seen from the south, so the lens never goes round behind it
  const vx=at.x-other.x,vz=-(at.y-other.y),lim=scene.interior?.62:1.3,line=Math.atan2(vx,vz);let best=0,bs=-9;
  for(let i=-8;i<=8;i++){const y=i/8*lim;let d=y-line;d=Math.atan2(Math.sin(d),Math.cos(d));const a=Math.abs(d),s=-Math.abs(a-.8)*(a<.8?1.6:1)-Math.abs(y)*.06;if(s>bs){bs=s;best=y;}}
  return {me,at,yaw:best,small:!!(me.look&&me.look.child)};
}
function cineClose(sh,cam,asp,e,tx,tz){
  const age=Math.max(0,CINE.t-Math.max(0,sh.t0)),S=(asp<1?64/asp:asp>1.75?92:86)*(sh.small?.88:1)*(1-.05*Math.min(1,age/7)),D=S/(2*Math.tan(FOV/2)),P2=scene.interior?.2:.13,yaw=sh.yaw+Math.sin(CINE.t*.2)*.025;
  const hy=(sh.small?28.5:cineHead(sh)),y=hy-S*(asp<1?.16:.235),x=sh.at.x+Math.cos(yaw)*(sh.side||0),z=-sh.at.y,c=cam.position,px=x-Math.sin(yaw)*Math.cos(P2)*D,pz=z-Math.cos(yaw)*Math.cos(P2)*D,py=Math.max(6,y+Math.sin(P2)*D);
  c.set(c.x+(px-c.x)*e,c.y+(py-c.y)*e,c.z+(pz-c.z)*e);cam.setTarget(V3(tx+(x-tx)*e,18+(y-18)*e,tz+(z-tz)*e));
  CINE.see.set(hero.x+(x-hero.x)*e,26+(hy-26)*e,-hero.y+(z+hero.y)*e,e>.6?130:34);
}
const cineHead=sh=>sh.me.look&&sh.me.look.g==='m'&&!sh.me.look.young?36:32;
// anyone who happens to stand between the lens and the speaker steps out of the picture
function cineBlocks(x,y){
  const sh=CINE.shot;if(!sh||!CINE.n||CINE.k<.35)return false;const dx=x-sh.at.x,dz=-(y-sh.at.y),s=Math.sin(sh.yaw),c=Math.cos(sh.yaw),near=-(dx*s+dz*c),side=Math.abs(dx*c-dz*s);
  return near>14&&side<18+near*.42;
}
// how far a speaker turns out toward the lens, as actors do on a stage: [body yaw, head yaw past the body], or null when they are not being filmed
function cineTurn(me,x,y,partner){
  const p=Math.atan2(-(partner.x-x),partner.y-y),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));let h=p;
  if(CINE.shot&&CINE.n&&sameOne(CINE.shot.me,me)){const c=CINE.shot.yaw,d=wrap(c-p),a=Math.abs(d);if(a>.42)h=p+Math.sign(d)*Math.min(1.25,a-.42);}
  return [p+wrap(h-p)*.62,wrap(h-p)*.38];
}
// the opening: a slow flight low over the roofs and palms toward the fountain
function titleFlight(cam,asp){
  const t=time,yaw=Math.sin(t*.06)*.42,p=.36+.05*Math.sin(t*.08),S=asp<1?330/Math.max(.5,asp):330,D=S/(2*Math.tan(FOV/2)),x=576+Math.sin(t*.045)*120,z=-(500+Math.cos(t*.05)*50),y=34;
  cam.position.set(x-Math.sin(yaw)*Math.cos(p)*D,y+Math.sin(p)*D,z-Math.cos(yaw)*Math.cos(p)*D);cam.setTarget(V3(x,y,z));GL.tgt.x=x;GL.tgt.y=-z;
}
// a low camera sees the horizon: the far land melts into pale, sunlit air instead of the dark edge colour
function cineHaze(fc,n,du){
  const k=(state==='title'?.8:CINE.k*.7)*(1-n)*(scene.interior||scene.dark?0:1);if(k<.01)return fc;
  const h=[mix(.72,.86,du),mix(.76,.62,du),mix(.7,.42,du)];return fc.map((v,i)=>v+(h[i]-v)*k);
}
