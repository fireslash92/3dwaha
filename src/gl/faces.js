// تعابير الوجوه: كل وجه صورتان (كما هو، وجلد بلا عينين ولا فم ولا حاجبين) تمزجهما الخامة قطعة قطعة، فينزل الجفن بنعومة
// ويرتفع الحاجب ويميل، وتضيق العينان مع الابتسامة، ويفتح الفم ويتمدد ويتدوّر مع مقاطع الكلام. والمزاج يُقرأ من نص السطر نفسه.
'use strict';

/* where each face's parts are, in pixels of its 512 picture: e = the two eyes with their lashes, m = the mouth, b = the two eyebrows
   (none where the fringe covers them), l = the colour of a closed mouth's line. tools/face_sheet.py reads this table too, so it stays plain JSON */
const FACES=/*json*/{
"aisha":{"e":[[27,119,187,260],[320,119,490,260]],"m":[202,310,314,368],"b":null,"l":"#a8404a"},
"nasser":{"e":[[60,138,208,258],[333,138,486,258]],"m":[210,306,334,364],"b":null,"l":"#8a3a34"},
"nasser_tunic":{"e":[[42,214,192,337],[326,214,480,337]],"m":[200,386,324,432],"b":null,"l":"#7a2f2c"},
"man_kumma":{"e":[[80,156,216,250],[284,152,422,250]],"m":[194,304,318,350],"b":[[84,92,222,154],[288,92,428,154]],"l":"#5a2420"},
"man_massar":{"e":[[76,180,212,266],[284,176,436,266]],"m":[192,334,324,380],"b":[[80,120,217,182],[287,120,433,180]],"l":"#5a2420"},
"oldman":{"e":[[66,176,188,240],[246,172,392,240]],"m":[154,325,278,360],"b":[[38,102,190,172],[238,102,396,176]],"l":"#7a4038","w":1},
"woman_mom":{"e":[[110,153,218,238],[292,153,404,238]],"m":[188,268,322,328],"b":[[126,112,217,137],[292,112,380,137]],"l":"#a8404a","k":0.5},
"woman_tripo":{"e":[[62,150,202,262],[304,150,450,262]],"m":[210,302,302,356],"b":[[94,106,200,144],[304,106,426,146]],"l":"#a8404a","k":0.7},
"kid_boy":{"e":[[68,139,219,267],[293,139,444,267]],"m":[194,302,318,369],"b":[[75,88,227,148],[285,88,437,148]],"l":"#8a4034","k":0.7},
"young_man":{"e":[[75,146,221,260],[291,146,437,260]],"m":[183,307,329,358],"b":[[75,88,227,155],[285,88,437,155]],"l":"#7a3a30"},
"kid_girl":{"e":[[62,150,202,262],[304,150,450,262]],"m":[210,302,302,356],"b":[[94,106,200,144],[304,106,426,146]],"l":"#a8404a","k":0.7},
"old_woman":{"e":[[110,156,221,238],[291,156,402,238]],"m":[197,279,315,325],"b":[[123,113,215,143],[297,113,389,143]],"l":"#8a4040","k":0.5},
"boy":{"e":[[50,188,204,318],[308,188,464,318]],"m":[208,402,306,450],"b":[[56,84,204,128],[310,84,458,128]],"l":"#6b2a26"},
"girl":{"e":[[50,184,206,318],[308,184,466,318]],"m":[214,404,300,446],"b":[[60,56,199,96],[315,56,452,96]],"l":"#a8404a"},
"man":{"e":[[72,202,192,304],[322,202,442,304]],"m":[214,404,300,446],"b":[[53,92,207,138],[306,92,461,138]],"l":"#6b2a26"},
"woman":{"e":[[58,198,198,312],[318,198,456,312]],"m":[214,404,300,446],"b":[[60,62,199,97],[315,62,452,97]],"l":"#a8404a"}
}/*end*/;


/* ---------- the material: the plugin repaints the picture's colour before the light falls on it ---------- */
// U.a = lid (0 open .. 1 shut), lower lid (0 .. 1, a smiling squint), lid tilt (+ angry, - sad), eyebrow lift in pixels
// U.b = eyebrow tilt (+ angry, - worried) in pixels, mouth open (0 shut, 1 as painted, up to 1.4), mouth width, mouth corners (+ up, - down)
// U.c = 1 while the mouth is ours to draw, one-sided eyebrow lift, how much of the overlay shows
function faceMaterial(mat,key,o){
  const F=FACES[key],box=b=>[(b[0]+b[2])/2,(b[1]+b[3])/2,(b[2]-b[0])/2,(b[3]-b[1])/2],E=F.e.map(box),M=box(F.m),Bz=F.b?F.b.map(box):null,l=BABYLON.Color3.FromHexString(F.l);
  class FacePlugin extends BABYLON.MaterialPluginBase{
    constructor(m){super(m,'Face',205,{FACEFX:false,FACEBARE:false,FACEBROW:false,FACEGAM:false});this._enable(true);this.U=o.U;}
    prepareDefines(d){d.FACEFX=true;d.FACEBARE=!!o.sheet;d.FACEBROW=!!Bz;d.FACEGAM=!!o.sat;}
    getClassName(){return 'FacePlugin';}
    getUniforms(){const n=['fxEL','fxER','fxM','fxBL','fxBR','fxA','fxB','fxC','fxLip'];return {ubo:n.map(name=>({name,size:4,type:'vec4'})),fragment:'#ifdef FACEFX\n'+n.map(q=>'uniform vec4 '+q+';').join('')+'\n#endif\n'};}
    bindForSubMesh(ubo){const p=(n,v)=>ubo.updateFloat4(n,v[0],v[1],v[2],v[3]);p('fxEL',E[0]);p('fxER',E[1]);p('fxM',M);p('fxBL',Bz?Bz[0]:[0,0,1,1]);p('fxBR',Bz?Bz[1]:[0,0,1,1]);{const u=this.U,k=F.k||1;p('fxA',[u.a[0],u.a[1],u.a[2],u.a[3]*k]);p('fxB',[u.b[0]*k,u.b[1],u.b[2],u.b[3]]);p('fxC',[u.c[0],u.c[1]*k,u.c[2],0]);}p('fxLip',[...(o.sheet&&!o.sat?[l.r**2.2,l.g**2.2,l.b**2.2]:[l.r,l.g,l.b]),o.sat??1]);}
    getCustomCode(type){
      if(type!=='fragment')return null;
      return {CUSTOM_FRAGMENT_DEFINITIONS:`#ifdef FACEFX
vec2 fxCell;
// pictures arrive in linear light; the toned-down bodies are redrawn in painted (sRGB) light, so their faces must be read the same way
vec3 fxG(vec3 c){
#ifdef FACEGAM
 return pow(max(c,vec3(0.0)),vec3(0.4545));
#else
 return c;
#endif
}
// the face as painted, and the bare skin under its features (see-through for the faces painted on a clear sheet)
vec4 fxTex(vec2 p){p=clamp(p,vec2(1.0),vec2(511.0))/512.0;
#ifdef FACEBARE
 return vec4(fxG(texture2D(diffuseSampler,vec2(p.x*0.5,p.y)).rgb),1.0);
#else
 vec4 c=texture2D(diffuseSampler,(p+fxCell)*0.5);c.rgb*=c.a;return c;
#endif
}
vec4 fxSkin(vec2 p){
#ifdef FACEBARE
 p=clamp(p,vec2(1.0),vec2(511.0))/512.0;return vec4(fxG(texture2D(diffuseSampler,vec2(p.x*0.5+0.5,p.y)).rgb),1.0);
#else
 return vec4(0.0);
#endif
}
float fxIn(vec2 p,vec4 b,float g){vec2 q=abs((p-b.xy)/(b.zw+g));return 1.0-smoothstep(0.86,1.0,pow(pow(q.x,3.5)+pow(q.y,3.5),0.2857));}
vec4 fxOver(vec4 c,vec3 ink,float k){return vec4(mix(c.rgb,ink,k),mix(c.a,1.0,k));}
// one eye: sd is -1 for the eye on the picture's left
vec4 fxEye(vec4 c,vec2 p,vec4 e,float sd){
 float k=fxIn(p,e,5.0);if(k<=0.0)return c;vec4 bare=fxSkin(p),eye=fxTex(p);vec2 q=(p-e.xy)/e.zw;float x2=min(q.x*q.x,1.0);
 float inner=-sd*q.x,shut=fxA.x,low=fxA.y;
 // the upper lid slides down over the eye; its edge carries the lashes, and leans with the mood
 float up=mix(-1.35+0.45*x2,0.5-0.34*x2,shut)+fxA.z*inner*0.42*(1.0-shut)*step(0.02,shut);
 float lo=mix(1.35-0.35*x2,-0.28+0.75*x2,low);
 float w=1.0/e.w;                                         // one pixel
 float cover=max(smoothstep(-w,w,up-q.y)*smoothstep(0.02,0.07,shut),smoothstep(-w,w,q.y-lo)*smoothstep(0.02,0.08,low));
 cover=max(cover,max(smoothstep(0.82,0.97,shut),smoothstep(0.8,0.95,low)));   // fully shut or laughing: only the lash line is left
 vec4 r=mix(eye,bare,cover);r.rgb*=1.0-0.10*cover*step(q.y,up)*(1.0-shut)*r.a;
 vec3 ink=vec3(0.13,0.07,0.05);float ends=1.0-smoothstep(0.80,0.94,abs(q.x));
 float th=mix(0.085,0.075,shut)*(1.0-0.45*x2);
 float line=(1.0-smoothstep(th-w,th+w,abs(q.y-up)))*ends*smoothstep(0.05,0.14,shut);
 float l2=(1.0-smoothstep(0.045-w,0.045+w,abs(q.y-lo)))*ends*smoothstep(0.08,0.3,low)*mix(0.45,1.0,smoothstep(0.7,1.0,low));
 r=fxOver(r,ink,max(line*(1.0-smoothstep(0.75,1.0,low)),l2));
 return mix(c,r,k);}
vec4 fxBrow(vec4 c,vec2 p,vec4 b,float sd,float lift){
 float x=clamp((p.x-b.x)/b.z,-1.2,1.2)*-sd;vec2 s=p+vec2(0.0,lift-fxB.x*x);float k=fxIn(s,b,4.0);
 return c+(fxTex(s)-fxSkin(s))*k;}
vec4 fxFace(vec2 p){
 vec4 c=fxTex(p);
#ifdef FACEBROW
 {float k=max(fxIn(p,fxBL,5.0),fxIn(p,fxBR,5.0));c=mix(c,fxSkin(p),k);}
#endif
 c=fxEye(c,p,fxEL,-1.0);c=fxEye(c,p,fxER,1.0);
#ifdef FACEBROW
 c=fxBrow(c,p,fxBL,-1.0,fxA.w+fxC.y);c=fxBrow(c,p,fxBR,1.0,fxA.w);
#endif
 if(fxC.x>0.5){vec4 m=fxM;float k=fxIn(p,m,5.0);c=mix(c,fxSkin(p),k);
  float op=fxB.y,wd=fxB.z,x=(p.x-m.x)/(m.z*wd),bend=fxB.w*m.z*0.24*(x*x-0.45);
  float top=m.y-m.w*0.72,rest=mix(m.y-m.w*0.1,top,smoothstep(0.0,0.7,op));      // a closed mouth rests at mid height and opens downward from there
  float y=p.y+bend-rest;
  if(op>0.06){vec2 s=vec2(m.x+(p.x-m.x)/wd,top+y/max(op,0.08));float g=fxIn(s,m,5.0)*smoothstep(0.2,0.38,op);c+=(fxTex(s)-fxSkin(s))*g;}
  float th=2.6+m.w*0.05,ln=(1.0-smoothstep(th-1.0,th+1.0,abs(y-(1.0-x*x)*2.0)*(1.0+x*x*0.7)))*(1.0-smoothstep(0.72,0.86,abs(x)))*(1.0-smoothstep(0.22,0.4,op));
  c=fxOver(c,fxLip.rgb,ln);}
 return clamp(c,0.0,1.0);}
#endif
`,
      CUSTOM_FRAGMENT_UPDATE_DIFFUSE:`#ifdef FACEFX
#ifdef FACEBARE
 vec2 fxP=vDiffuseUV*512.0;fxCell=vec2(0.0);
#else
 fxCell=floor(fract(vDiffuseUV)*2.0);vec2 fxP=fract(fract(vDiffuseUV)*2.0)*512.0;
#endif
 vec4 fxCol=fxFace(fxP);
#ifdef FACEBARE
 {float hi=max(fxCol.r,max(fxCol.g,fxCol.b)),lw=min(fxCol.r,min(fxCol.g,fxCol.b));fxCol.rgb=mix(vec3((hi+lw)*0.5),fxCol.rgb,fxLip.w);
  // only the parts that move are laid over the head: the rest of the face stays the model's own
  float a=max(fxIn(fxP,fxEL,9.0),fxIn(fxP,fxER,9.0));
#ifdef FACEBROW
  a=max(a,max(fxIn(fxP,fxBL+vec4(0.0,-3.0,0.0,0.0),14.0),fxIn(fxP,fxBR+vec4(0.0,-3.0,0.0,0.0),14.0)));
#endif
  if(fxC.x>0.5)a=max(a,fxIn(fxP,fxM+vec4(0.0,fxM.w*0.2,0.0,fxM.w*0.3),9.0));
  baseColor.rgb=fxCol.rgb;alpha=a*fxC.z;if(alpha<0.004)discard;}
#else
 baseColor.rgb=fxCol.a>0.001?fxCol.rgb/fxCol.a:vec3(0.0);alpha=fxCol.a;
#endif
#endif
`,
      '!vec3 emissiveColor=vEmissiveColor;':`vec3 emissiveColor=vEmissiveColor;
#if defined(FACEFX) && defined(FACEBARE)
 emissiveColor+=fxCol.rgb;
#endif
`};
    }
  }
  try{new FacePlugin(mat);return true;}catch(err){console.warn('face off',key,err);return false;}
}

/* ---------- moods: what each does to the face ---------- */
const MOODS={
  calm:{},
  happy:{low:.42,brow:5,smile:.6,rest:.0},
  laugh:{low:1,brow:9,smile:.9,open:.25},
  curious:{brow:8,one:12,wide:.96,smile:.1},
  worried:{lid:.34,tilt:-.8,browT:-9,brow:4,smile:-.65},
  sad:{lid:.44,tilt:-1,browT:-11,brow:0,smile:-.8},
  angry:{lid:.38,tilt:1,browT:12,brow:-7,smile:-.5},
  surprised:{brow:15,smile:0,wide:.82,open:.2},
  proud:{lid:.2,low:.2,brow:6,smile:.55},
  pain:{lid:.75,low:.55,browT:10,brow:-8,smile:-.9,open:.45,wide:1.05},
  fierce:{lid:.27,tilt:.7,browT:7,brow:-4,smile:-.3},
  tired:{lid:.42,browT:-3,brow:-2,smile:-.2},
};
// how the one listening takes it
const LISTEN={happy:'happy',laugh:'happy',proud:'happy',curious:'calm',worried:'worried',sad:'sad',angry:'worried',surprised:'curious'};
// the mood of a line, read from its own words; the first that fits
const MOOD_WORDS=[
  ['laugh',/ها!|هاها|يضحك|ضحك|نكتة|إلا الديك|أحسن من السمك|عواقب|ستائري|يخوّف إلا الدرج/],
  ['sad',/رحمه|رحمها|يرحمها|مات|ماتت|حزين|أشتاق|يشتاق|بكي|دموع|فقد|يخجلني|وحدي|راح ولم/],
  ['angry',/غضب|عدو|الحرب|يسيل الدم|كفى|لن أسمح|خائن|سلطان الكسوف|نقتل/],
  ['worried',/خطر|احذر|انتبه|خاف|خوف|خائف|يخطف|وحوش|الوحوش|غريب|تهجم|تهاجم|الظلام|ضباب|محاصر|البرد|شتاء|عفريت|الجن|السم|لا تقترب|مسدود|يبتلع/],
  ['proud',/تعلّمت|أصوغ|صنعت|صنعته|أبطال|بطلان|بطل|شرف|أفضل|أحسن|أجود|جدي|أجدادنا/],
  ['happy',/أهلًا|أهلا|حيّا|مرحبا|يا هلا|شكر|بارك|الحمد|مبارك|جميل|أحلى|أطيب|فرح|عيد|الربيع|سلام|هدية|خذ|تفضّل|ماء الورد|حلوى|مساء|صباح|طيب|أحب|وعد|!/],
  ['curious',/؟/],
];
const moodCache=new Map();
function moodOf(text){let m=moodCache.get(text);if(m)return m;m='calm';const q=/[؟]\s*$/.test(text);for(const [k,re] of MOOD_WORDS)if(re.test(text)){m=k;break;}if(q&&(m==='calm'||m==='happy'))m='curious';moodCache.set(text,m);return m;}

/* ---------- who is speaking now, and the shapes their mouth goes through ---------- */
const SPEAK={n:null,text:'',t0:-9,dur:0,mood:'calm',syl:[],seed:0};
const SYL=.098;      // seconds a syllable takes, the same as the murmured voice's (src/audio/orchestra.js)
const sylCount=text=>Math.min(18,Math.max(3,Math.round(String(text).length/6)));
// open vowels part the lips, و rounds them, ي spreads them, م ب ف close them
function speakLine(n,text){
  SPEAK.n=n;SPEAK.text=text;SPEAK.t0=time;SPEAK.mood=moodOf(text);SPEAK.seed=[...text].reduce((a,c)=>(a*31+c.charCodeAt(0))|0,7)>>>0;
  const cnt=sylCount(text),L=[...text].filter(c=>/[\u0621-\u064A\s،.؟!…]/.test(c)),S=[];
  for(let i=0;i<cnt;i++){const seg=L.slice(Math.floor(i*L.length/cnt),Math.floor((i+1)*L.length/cnt)).join('');
    S.push(/[،.؟!…]/.test(seg)?[.05,1]:/[وؤ]/.test(seg)?[.85,.62]:/[يئى]/.test(seg)?[.5,1.1]:/[اآأإعحه]/.test(seg)?[1.15,.94]:/[مبف]/.test(seg)?[.12,.96]:[.62,1]);}
  SPEAK.syl=S;SPEAK.dur=cnt*SYL+.12;
}
const speaking=n=>state==='dialog'&&!!n&&SPEAK.n===n&&time-SPEAK.t0<SPEAK.dur;
const sameOne=(a,b)=>!!a&&!!b&&(a===b||a.id===b.id);
// the mouth at this moment: [open, width]
function mouthNow(){const t=(time-SPEAK.t0-.03)/SYL,i=Math.floor(t);if(i<0||i>=SPEAK.syl.length)return [0,1];const a=SPEAK.syl[i],b=SPEAK.syl[i+1]||[0,1],k=t-i,s=k<.55?1:1-(k-.55)/.45;return [a[0]*(.35+.65*Math.sin(Math.min(1,k/.55)*Math.PI/2))*s+b[0]*(1-s)*.35,a[1]*s+b[1]*(1-s)];}

/* ---------- one figure's face, eased from frame to frame ---------- */
function faceNew(){return {a:[0,0,0,0],b:[0,1,1,0],c:[0,0,1,0],v:{lid:0,low:0,tilt:0,brow:0,browT:0,one:0,smile:0,open:0,wide:1},on:0};}
// o: mood, blink (0..1 how far the lids are down), shut, talk (this one is speaking), listen
// 1 when the lens sees the face from the front or three quarters, 0 from the side
function faceSide(I){
  const c=GL.cam.position,r=I.root.position,x=c.x-r.x,z=c.z-r.z,d=-(x*Math.sin(I.yaw)+z*Math.cos(I.yaw))/(Math.hypot(x,z)||1),k=clamp((d-.3)/.3,0,1);return k*k*(3-2*k);
}
function faceStep(U,o,dt){
  const m=MOODS[o.mood]||MOODS.calm,v=U.v,e=1-Math.exp(-dt*9);
  for(const k in v)if(k!=='open'&&k!=='wide')v[k]+=((m[k]??0)-v[k])*e;
  const [mo,mw]=o.talk?mouthNow():[o.open??m.open??0,m.wide||1],em=1-Math.exp(-dt*(o.talk?26:10));v.open+=(mo-v.open)*em;v.wide+=(mw-v.wide)*em;
  // the painted smile is the resting face of a calm or happy figure: the mouth is redrawn only when it speaks or feels something else
  const mouth=o.talk||o.open!=null||Math.abs(v.smile)>.72||m.smile<0||m.open!=null||o.mood==='curious';U.hold=mouth?.35:Math.max(0,(U.hold||0)-dt);
  const lid=o.shut?1:Math.max(v.lid,o.blink||0);
  U.a[0]=lid;U.a[1]=o.shut?0:Math.min(v.low,1-.0*lid);U.a[2]=v.tilt;U.a[3]=v.brow*(1-.0*lid)-(o.blink||0)*2;
  U.b[0]=v.browT;U.b[1]=v.open;U.b[2]=v.wide;U.b[3]=v.smile;U.c[0]=U.hold>0?1:0;U.c[1]=v.one;
  // the expression is painted from the front, so its lines ease off as the face turns side-on to the lens
  const q=o.side??1;U.a[1]*=q;U.a[2]*=q;U.a[3]*=q;U.b[0]*=q;U.b[3]*=q;if(!o.shut&&!(o.blink>0))U.a[0]*=q;
  U.on=lid>.02||v.low>.02||Math.abs(v.brow)>.4||Math.abs(v.browT)>.4||v.one>.4||U.hold>0;
  return U;
}
// a blink is quick to fall and slower to lift; now and then it comes twice
function blinkStep(I,t,rate=1){
  if(I.blinkAt==null||t>I.blinkAt+.26){I.blinkAt=t+(Math.random()<.16?.12:(1.8+Math.random()*3.6)/rate);}
  const k=t-I.blinkAt;return k<0?0:k<.07?k/.07:k<.11?1:k<.26?1-(k-.11)/.15:0;
}

/* ---------- the hands and body while someone speaks: a gesture that suits the line, eased in and out ---------- */
// bends in the figure's own axes (see rigBattle): -x swings a hanging arm forward; z spreads it (left +, right -)
const GESTURES={
  open:(B,k,s)=>{B('upperarm.R',-.55*k,0,-.32*k);B('forearm.R',-.95*k-.12*s,0,.1*k);B('upperarm.L',-.5*k,0,.32*k);B('forearm.L',-.9*k+.12*s,0,-.1*k);},
  tell:(B,k,s)=>{B('upperarm.R',-.75*k-.12*s,0,-.16*k);B('forearm.R',-1.15*k+.3*s,0,.12*k);B('chest',.03*k,-.07*k,0);},
  heart:(B,k,s)=>{B('upperarm.R',-.62*k,0,.3*k);B('forearm.R',-1.55*k-.05*s,0,.75*k);B('chest',.09*k);},
  point:(B,k,s)=>{B('upperarm.R',-1.35*k-.05*s,0,-.42*k);B('forearm.R',-.28*k,0,0);B('chest',0,-.12*k,0);},
  shrug:(B,k,s)=>{B('upperarm.R',-.3*k,0,-.5*k);B('forearm.R',-1.25*k,0,-.35*k);B('upperarm.L',-.3*k,0,.5*k);B('forearm.L',-1.25*k,0,.35*k);B('chest',-.05*k);},
  chin:(B,k,s)=>{B('upperarm.R',-.8*k,0,.2*k);B('forearm.R',-2.0*k-.04*s,0,.45*k);B('upperarm.L',-.35*k,0,-.1*k);B('forearm.L',-1.1*k,0,-.5*k);},
  strong:(B,k,s)=>{B('upperarm.R',-1.0*k-.28*Math.max(0,s),0,-.12*k);B('forearm.R',-1.35*k+.35*Math.max(0,s),0,.1*k);B('chest',.1*k*Math.max(0,s));},
  droop:(B,k,s)=>{B('chest',.13*k);B('upperarm.R',.06*k,0,.03*k);B('upperarm.L',.06*k,0,-.03*k);},
};
const MOOD_GEST={calm:['tell','open','tell'],happy:['heart','open','tell'],laugh:['open','heart'],curious:['chin','open','shrug'],worried:['tell','point','heart'],sad:['droop','heart'],angry:['strong','point'],surprised:['open','shrug'],proud:['heart','strong','tell'],tired:['droop']};
const HEAD_MOOD={happy:[-.03,0],laugh:[-.1,0],curious:[-.02,.13],worried:[.03,-.05],sad:[.16,.05],angry:[.07,0],surprised:[-.09,0],proud:[-.08,0]};
function gestureFor(){const w=/هناك|شمال|جنوب|شرق|غرب|خلف|الطريق إلى|انظر/.test(SPEAK.text),L=w&&SPEAK.seed%3?['point']:MOOD_GEST[SPEAK.mood]||MOOD_GEST.calm;return L[SPEAK.seed%L.length];}
// adds the speaker's gesture or the listener's small nods to the frame's bends; returns the extra turn of the head [nod, lean]
function gestureStep(I,me,dt,t,quiet){
  const sp=state==='dialog'&&sameOne(SPEAK.n,me),talking=sp&&time-SPEAK.t0<SPEAK.dur,age=time-SPEAK.t0,G=I.gest||(I.gest={k:0,name:'tell',nod:0,lean:0,at:-9});
  // a new line: the arm comes down before it rises in another gesture
  const want=sp&&!quiet&&age<Math.max(1.5,SPEAK.dur+.7)&&age>.08;
  if(want&&G.at!==SPEAK.t0){if(G.k<.12){G.name=gestureFor();G.at=SPEAK.t0;}}
  G.k+=((want&&G.at===SPEAK.t0?1:0)-G.k)*(1-Math.exp(-dt*6.5));
  if(RIG.gest){G.name=RIG.gest;G.k=1;}   // a pose held for tests
  if(G.k>.01){const k=G.k*G.k*(3-2*G.k),s=talking?Math.sin(age*5.2+SPEAK.seed%6):0;
    GESTURES[G.name]((n,x,y=0,z=0)=>{const b=I.bend[n]||[0,0,0];rigBend(I,n,b[0]+x,b[1]+y,b[2]+z);},k,s*k);}
  const hm=sp?HEAD_MOOD[SPEAK.mood]||[0,0]:[0,0],lis=state==='dialog'&&!sp&&(me===TALKERS.hero||sameOne(talkNpc,me));
  const beat=talking?Math.sin(age*7.4)*.045+Math.sin(age*3.1)*.03:lis?Math.max(0,Math.sin((time-SPEAK.t0)*2.1-1.2))**6*.16:0,e=1-Math.exp(-dt*8);
  G.nod+=(hm[0]+beat-G.nod)*e;G.lean+=(hm[1]-G.lean)*e*.6;return G;
}
