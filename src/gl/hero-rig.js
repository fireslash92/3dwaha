// ناصر المصنوع في Blender: جسم واحد ناعم بهيكل عظمي، ودشداشة يحرّكها التطبيق بنوابض على ثماني عظام في الذيل،
// وفراخة تتأرجح، ورمشة وفم يتحرك وقت الكلام. حركتا الوقوف والمشي من Blender، يُمزج بينهما حسب السرعة.
// بلباسين: الدشداشة والكمة، وثوب السفر الأزرق مع اللثمة الحمراء والشنطة؛ يتبدّل النموذج تلقائيًا مع ما يلبسه.
// في المعارك له نسخة في الساحة بوضعيات لكل حركة، وفي المريحانة يجلس على اللوح؛ وإذا اختير «القديم» في الإعدادات يبقى الشكل القديم.
'use strict';

// two models: the dishdasha and kumma, and the travelling tunic with scarf and pack; the one he wears is chosen from his clothes
const RIG={st:{},cs:{},inst:null,key:null,slots:{}};
const rigKey=()=>{const k=heroLookKey();return k.startsWith('robe')?(k.endsWith('E')?'nasser_eid':'nasser'):'nasser_tunic';};
// the Eid clothes are the dishdasha model loaded a second time, its kumma band, dots and furakha turned to gold
const rigSrc=key=>typeof MODEL_DATA==='undefined'?null:MODEL_DATA[key]||MODEL_DATA[key.replace(/_eid$/,'')];
const rigHas=key=>OPT.heroModel!=='old'&&!!rigSrc(key)&&!!(BABYLON.SceneLoader&&BABYLON.SceneLoader.IsPluginForExtensionAvailable&&BABYLON.SceneLoader.IsPluginForExtensionAvailable('.glb'));
const rigWanted=()=>rigHas(rigKey());
// true once that model is loaded (and starts loading it the first time it is asked for)
function rigReady(key){if(!GL.ok||!rigHas(key))return false;if(!RIG.st[key])rigLoad(key);return RIG.st[key]==='ready';}
// the models' meshes are meshopt-compressed: the decoder comes with the game (vendor/meshopt_decoder.js), not from Babylon's CDN
function rigMeshopt(){try{if(BABYLON.MeshoptCompression)BABYLON.MeshoptCompression.Configuration.decoder.url='vendor/meshopt_decoder.js';}catch(_){}}
// each model gets its own root, so Babylon's texture cache does not hand one model's embedded picture (image0, image1...) to another
async function rigLoad(key){rigMeshopt();
  if(RIG.st[key]||!GL.ok)return;RIG.st[key]='loading';
  try{
    const c=await BABYLON.SceneLoader.LoadAssetContainerAsync('mdl/'+key+'/',rigSrc(key),GL.scene,null,'.glb');
    // Blender writes vertex colours in linear light; the game's materials expect them as painted (sRGB)
    for(const m of c.meshes){if(/Face/.test(m.name))continue;const k=BABYLON.VertexBuffer.ColorKind,d=m.getVerticesData&&m.getVerticesData(k);if(!d)continue;
      for(let i=0;i<d.length;i++)if(i%4!==3)d[i]=Math.pow(Math.max(0,d[i]),1/2.2);
      if(/_eid$/.test(key)&&/Kumma|Furakha/.test(m.name))for(let i=0;i<d.length;i+=4){const red=d[i]>d[i+1]+.15,tas=/Furakha/.test(m.name);
        if(red||tas){const v=tas?.92+.08*d[i]:1;d[i]=.79*v;d[i+1]=.63*v;d[i+2]=.27*v;}}   // gold, #c9a046
      m.setVerticesData(k,d,false,4);}
    RIG.cs[key]=c;RIG.st[key]='ready';
  }catch(err){console.warn('Nasser model unavailable, keeping the built one',key,err);RIG.st[key]='failed';}
}
// one instance in the current scene: the meshes take the game's own lit, painted material
// how much the light's warm push a painted model takes: the old man's picture is warm already, and with it his skin turns orange
const RIG_WARM={kid_boy:0,young_man:0,kid_girl:0,old_woman:0,oldman:0,man_kumma:0,man_massar:0,woman_tripo:0,woman_mom:0};
// and how much of its picture's colour is kept: the game's grading adds colour, and the old man's painted skin is strong already
const RIG_SAT={kid_boy:.6,young_man:.6,kid_girl:.6,old_woman:.6,oldman:.6,man_kumma:.6,man_massar:.6,woman_tripo:.6,woman_mom:.6};
function rigDesat(mat,tx,k){
  if(!tx||!tx.readPixels||typeof rgb2hsl!=='function')return;
  const go=px=>{if(!px)return;const sz=tx.getSize(),W=sz.width,H=sz.height,out=new Uint8ClampedArray(px.length);
    for(let i=0;i<px.length;i+=4){const [h,s,l]=rgb2hsl(px[i]/255,px[i+1]/255,px[i+2]/255),o=hsl2rgb(h,s*k,l);out[i]=o[0]*255;out[i+1]=o[1]*255;out[i+2]=o[2]*255;out[i+3]=px[i+3];}
    const dt=new BABYLON.DynamicTexture('rigdesat',{width:W,height:H},GL.scene,true);const ctx=dt.getContext(),im=ctx.createImageData(W,H);im.data.set(out);ctx.putImageData(im,0,0);dt.update(tx.invertY);
    dt.hasAlpha=tx.hasAlpha;dt.wrapU=tx.wrapU;dt.wrapV=tx.wrapV;mat.diffuseTexture=dt;mat.emissiveTexture=dt;};
  try{const r=tx.readPixels();if(r&&r.then)r.then(go);else go(r);}catch(err){console.warn('desaturate',err);}
}
function rigMake(key,look){
  const r=RIG.cs[key].instantiateModelsToScene(n=>'nasser_'+n,false);
  const root=r.rootNodes[0],meshes=root.getChildMeshes(false),nodes={};
  for(const t of root.getDescendants(false))if(t.name)nodes[t.name.replace(/^nasser_/,'')]=t;
  // opaque: the colours carry an alpha channel, which would otherwise make Babylon sort him as see-through
  // his own, softer version of the painted material: gentle light bands on a round face, a stronger rim of light
  if(!RIG.mat||RIG.mat.getScene()!==GL.scene){const m=new BABYLON.StandardMaterial('nasserbody',GL.scene);m.specularColor=new BABYLON.Color3(.05,.045,.04);m.specularPower=14;m.maxSimultaneousLights=6;
    if(typeof glToonPlugin==='function')glToonPlugin(m,{toon:.6,rim:.55,floor:.5,warm:1});RIG.mat=m;
    // his hair has a soft sheen and the buckle shines; the cloth stays matt
    const h=new BABYLON.StandardMaterial('nasserhair',GL.scene);h.specularColor=new BABYLON.Color3(.32,.26,.2);h.specularPower=26;h.maxSimultaneousLights=6;
    if(typeof glToonPlugin==='function')glToonPlugin(h,{toon:.6,rim:.5,floor:.5,warm:1});RIG.hairMat=h;
    const b=new BABYLON.StandardMaterial('nasserbuckle',GL.scene);b.specularColor=new BABYLON.Color3(1,.85,.5);b.specularPower=60;b.maxSimultaneousLights=6;
    if(typeof glToonPlugin==='function')glToonPlugin(b,{toon:.5,rim:.4,floor:.55,warm:.5});RIG.buckleMat=b;
    // the round face takes only a soft step of shade, so no hard band crosses it
    const k=new BABYLON.StandardMaterial('nasserskin',GL.scene);k.specularColor=new BABYLON.Color3(.04,.035,.03);k.specularPower=10;k.maxSimultaneousLights=6;k.emissiveColor=new BABYLON.Color3(.16,.12,.1);   // light peach skin, as in the reference
    if(typeof glToonPlugin==='function')glToonPlugin(k,{toon:.15,rim:.4,floor:.76,warm:1});RIG.skinMat=k;}
  let face=null,faceTex=null;
  let fx=null,fxMesh=null;const fkey=key.replace(/_eid$/,'');
  for(const m of meshes){
    // a textured model's face: a second skin over the head that repaints the eyes, eyebrows and mouth (faces.js)
    if(/FaceFx$/.test(m.name)){const src=m.material,tx=src&&(src.albedoTexture||src.diffuseTexture),fm=new BABYLON.StandardMaterial('rigface',GL.scene);if(tx)tx.anisotropicFilteringLevel=4;
      // lit exactly as the body's own picture is, so no edge shows between the two
      fm.diffuseTexture=tx;fm.emissiveColor=new BABYLON.Color3(.42,.42,.42);fm.diffuseColor=new BABYLON.Color3(.72,.72,.72);fm.specularColor=new BABYLON.Color3(.06,.05,.04);fm.specularPower=16;fm.maxSimultaneousLights=6;
      fm.transparencyMode=BABYLON.Material.MATERIAL_ALPHABLEND;fm.zOffset=-2;if(typeof glToonPlugin==='function')glToonPlugin(fm,{toon:.3,rim:.35,floor:.55,warm:RIG_WARM[key]??1});
      fx=faceNew();if(!faceMaterial(fm,fkey,{U:fx,sheet:true,sat:RIG_SAT[key]}))fx=null;
      m.material=fm;m.hasVertexAlpha=false;m.receiveShadows=false;m.alwaysSelectAsActiveMesh=true;m.__noAO=true;rigNoAO();m.isVisible=false;fxMesh=m;continue;}
    if(/Face/.test(m.name)){
      // the painted face: its own material over the head, with the picture's transparency; four frames in a 2x2 sheet
      const src=m.material,tx=src&&(src.albedoTexture||src.diffuseTexture);faceTex=tx;
      const fm=new BABYLON.StandardMaterial('nasserface',GL.scene);fm.diffuseTexture=tx;if(tx){tx.hasAlpha=true;}fm.useAlphaFromDiffuseTexture=true;fm.specularColor=BABYLON.Color3.Black();
      fm.transparencyMode=BABYLON.Material.MATERIAL_ALPHABLEND;fm.zOffset=-2;fm.emissiveColor=key==='nasser_tunic'?new BABYLON.Color3(.16,.12,.1):new BABYLON.Color3(.22,.2,.18);   // the same lift as his skin, so what is painted on the face sits in itif(typeof glToonPlugin==='function')glToonPlugin(fm,{toon:.3,rim:.3,floor:.68,warm:1});
      if(FACES[fkey]){fx=faceNew();if(!faceMaterial(fm,fkey,{U:fx}))fx=null;}
      m.material=fm;m.useVertexColors=false;m.hasVertexAlpha=false;face=m;m.__noAO=true;rigNoAO();continue;}
    // the villagers' models come in parts named T_<part>, shaded in grey: each takes its colour from the look
    const tg=(m.name.match(/T_([a-z0-9_]+)/)||[])[1],tint=tg&&look?rigTint(look,tg):null;
    if(tg&&look&&!rigPartShown(look,tg)){m.setEnabled(false);continue;}
    if(/Skin$/.test(m.name)&&key==='nasser_tunic'){m.__noAO=true;rigNoAO();}   // the face sits on it
    const tex=m.material&&(m.material.albedoTexture||m.material.diffuseTexture);
    // the old man's cane, for the sheikhs who walk with one, and his turban redrawn in each sheikh's own colour
    if(/Cane$/.test(m.name)&&look&&!look.cane&&key!=='old_woman'){m.setEnabled(false);continue;}
    // a woman's dress and scarf: redrawn per pixel, her skin left as it is, the gold embroidery in her own embroidery colour and the scarf's gold trim kept
    if(/(Robe|Scarf)$/.test(m.name)&&tex&&look&&look.g==='f'){const sc=/Scarf$/.test(m.name);m.material=rigHatMat(key,tex,m,sc?look.scarf||'#231c26':look.dress||'#efe7d6',{skin:1,gold:sc?'keep':look.emb||'#e2b54a',pat:sc?look.spat:look.pat});m.hasVertexAlpha=false;m.receiveShadows=false;glCast(m);m.alwaysSelectAsActiveMesh=true;continue;}
    if(/(Hat|Robe)$/.test(m.name)&&tex&&look){m.material=rigHatMat(key,tex,m,/Robe$/.test(m.name)?look.robe||'#f3eee4':look.head==='kumma'||/^kid_|^young_/.test(key)?rigKummaCol(look):(look.hw||[])[0]||'#a8322a');m.hasVertexAlpha=false;m.receiveShadows=false;glCast(m);m.alwaysSelectAsActiveMesh=true;continue;}
    if(tex&&!tint){RIG.texMats=RIG.texMats||{};let tm=RIG.texMats[key];if(!tm||tm.getScene()!==GL.scene){tm=new BABYLON.StandardMaterial('rigtex',GL.scene);tm.diffuseTexture=tex;tm.emissiveTexture=tex;tm.emissiveColor=new BABYLON.Color3(.42,.42,.42);tm.diffuseColor=new BABYLON.Color3(.72,.72,.72);tm.specularColor=new BABYLON.Color3(.06,.05,.04);tm.specularPower=16;tm.maxSimultaneousLights=6;
      if(typeof glToonPlugin==='function')glToonPlugin(tm,{toon:.3,rim:.35,floor:.55,warm:RIG_WARM[key]??1});RIG.texMats[key]=tm;if(RIG_SAT[key])rigDesat(tm,tex,RIG_SAT[key]);}
      m.material=tm;m.hasVertexAlpha=false;m.receiveShadows=false;glCast(m);m.alwaysSelectAsActiveMesh=true;continue;}
    m.material=tint?rigTintMat(tint):key==='nasser_tunic'&&/Hair$/.test(m.name)?RIG.hairMat:key==='nasser_tunic'&&/Skin$/.test(m.name)?RIG.skinMat:/Buckle$/.test(m.name)?RIG.buckleMat:RIG.mat;m.hasVertexAlpha=false;m.receiveShadows=false;glCast(m);m.alwaysSelectAsActiveMesh=true;}
  const anim={};for(const g of r.animationGroups){const k=g.name.replace(/^nasser_/,'');anim[k]=g;g.start(true,1);g.setWeightForAllAnimatables(k==='idle'?1:0);}
  // the bones the game bends: the springy cloth, and the limbs posed on top of the animations (head looks, battle moves),
  // with their rest poses and the figure's own axes seen from each bone's parent
  const bendable=['skirtF1','skirtF2','skirtB1','skirtB2','skirtL1','skirtL2','skirtR1','skirtR2','furakha','head','neck','chest','hips',
    'upperarm.L','upperarm.R','forearm.L','forearm.R','thigh.L','thigh.R','shin.L','shin.R'].filter(n=>nodes[n]);
  root.computeWorldMatrix(true);for(const t of root.getDescendants(false))t.computeWorldMatrix&&t.computeWorldMatrix(true);
  const rootInv=BABYLON.Quaternion.Inverse(root.absoluteRotationQuaternion||BABYLON.Quaternion.Identity()),rest={};
  for(const n of bendable){const t=nodes[n],p=t.parent;const pq=p&&p.absoluteRotationQuaternion?rootInv.multiply(p.absoluteRotationQuaternion):BABYLON.Quaternion.Identity(),pinv=BABYLON.Quaternion.Inverse(pq);
    const ax=v=>{const o=BABYLON.Vector3.Zero();v.rotateByQuaternionToRef(pinv,o);return o.normalize();};
    rest[n]={q:(t.rotationQuaternion||BABYLON.Quaternion.FromEulerVector(t.rotation)).clone(),X:ax(V3(1,0,0)),Y:ax(V3(0,1,0)),Z:ax(V3(0,0,1))};}
  // which bones the clips move: those get the bend on top of this frame's animated pose, the rest on top of their rest pose
  const animated=new Set();for(const g of r.animationGroups)for(const ta of g.targetedAnimations)if(ta.target&&ta.target.name)animated.add(ta.target.name.replace(/^nasser_/,''));
  const I={root,meshes,nodes,anim,face,faceTex,fx,fxMesh,rest,animated,bend:{},cl:{f:{hem:{rotation:{x:0,y:0,z:0}},hem2:{rotation:{x:0,y:0,z:0}},tassel:{rotation:{x:0,y:0,z:0}},yaw:0}},walkW:0,blinkAt:2,talk:0,yaw:0,scene:GL.scene,key};
  I.obs=GL.scene.onAfterAnimationsObservable.add(()=>rigApply(I));
  return I;
}
// a rotation given in the figure's own axes, laid over the bone's animated (or rest) pose after the animations have run
function rigApply(I){
  if(!I.root.isEnabled())return;if(RIG.dbg)Object.assign(I.bend,RIG.dbg);
  for(const n in I.bend){const r=I.rest[n],b=I.bend[n];if(!r||!b)continue;const nd=I.nodes[n];
    const base=I.animated.has(n)&&nd.rotationQuaternion?nd.rotationQuaternion.clone():r.q;
    const q=BABYLON.Quaternion.RotationAxis(r.X,b[0]).multiply(BABYLON.Quaternion.RotationAxis(r.Z,b[2])).multiply(BABYLON.Quaternion.RotationAxis(r.Y,b[1]));
    nd.rotationQuaternion=q.multiply(base);}
  if(I.after)I.after();
}
// the painted face floats just in front of the head: kept out of the depth the ambient occlusion reads, or the head under it darkens the whole face
function rigNoAO(){const gb=GL.scene.geometryBufferRenderer;if(!gb||gb.__noAO)return;const rt=gb.getGBuffer();if(!rt)return;rt.renderListPredicate=m=>!m.__noAO;gb.__noAO=true;}
function rigFree(I){if(!I)return;if(I.propRoot)I.propRoot.dispose(false,true);if(I.obs&&I.scene)I.scene.onAfterAnimationsObservable.remove(I.obs);for(const g of Object.values(I.anim))g.dispose();if(!I.root.isDisposed())I.root.dispose(false,false);}
function rigDispose(){if(RIG.inst){rigFree(RIG.inst);RIG.inst=null;}}
// the sheikhs' right hand rests on the cane: it never leaves it
const rigHeld=(I,n)=>(I.key==='oldman'||I.key==='old_woman')&&(n==='upperarm.R'||n==='forearm.R');
function rigBend(I,n,x,y,z){if(rigHeld(I,n))return;I.bend[n]=[x,y,z];}
// the shared part of a frame: placement, walk blend, the cloth springs and the face
function rigDrive(I,o){
  // in a talk the body turns part of the way from its square heading to the other's true direction
  let to=o.yaw;I.turn=null;if(o.face&&o.me&&state==='dialog'&&!o.moving){const T=cineTurn(o.me,o.wx,o.wy,o.face);to=T[0];I.turn=T[1];}
  let d=to-I.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));I.yaw+=d*Math.min(1,o.dt*12);if(o.snap)I.yaw=o.yaw;
  const S=o.scale||1.06;I.root.position.set(o.x,o.h||0,o.z);I.root.rotationQuaternion=BABYLON.Quaternion.RotationYawPitchRoll(I.yaw,o.pitch||0,0);I.root.scaling.set(S,S,-S);
  const sp=o.moving?1:0;I.walkW+=(sp-I.walkW)*Math.min(1,o.dt*8);
  if(I.anim.walk){I.anim.walk.setWeightForAllAnimatables(I.walkW);I.anim.walk.speedRatio=o.speed||1;}
  if(I.anim.idle)I.anim.idle.setWeightForAllAnimatables(1-I.walkW);
  I.bend={};
  const f=I.cl.f;f.yaw=I.yaw;clothStep(f,o.wx,o.wy,o.moving,Math.sin(o.phase||0),Math.cos(o.phase||0),o.dt,o.t,0);
  const hx=f.hem.rotation.x,hz=f.hem.rotation.z,lx=f.hem2.rotation.x,lz=f.hem2.rotation.z,c=I.key==='nasser_tunic'?.5:1;
  for(const k of ['F','B','L','R']){rigBend(I,'skirt'+k+'1',hx*1.2*c,0,hz*1.2*c);rigBend(I,'skirt'+k+'2',(lx-hx)*1.3*c,0,(lz-hz)*1.3*c);}
  rigBend(I,'furakha',f.tassel.rotation.x*1.4,0,0);
  const t=o.t;
  if(I.fx){const F=RIG.face,me=o.me,talk=!!me&&sameOne(SPEAK.n,me)&&speaking(SPEAK.n),mine=!!me&&sameOne(SPEAK.n,me);   // RIG.face forces an expression, for tests
    const mood=o.mood||(state==='dialog'&&me&&SPEAK.n?mine?SPEAK.mood:LISTEN[SPEAK.mood]||'calm':'calm');
    faceStep(I.fx,Object.assign({mood,blink:blinkStep(I,t,mood==='worried'?1.6:1),shut:o.shut,talk,side:faceSide(I)},F||{}),o.dt);
    if(F&&F.set)for(const k of ['a','b','c'])if(F.set[k])for(let i=0;i<4;i++)I.fx[k][i]=F.set[k][i];
    if(I.fxMesh)I.fxMesh.isVisible=I.fx.on||!!(F&&F.set);}
}
// called by glPeople each frame: true when the rig is standing in for the built hero
function rigHero(dt,t,talking,lookAt){
  if(typeof monPreload==='function')monPreload();   // the monsters' models load in the background while he walks about
  if(!rigWanted()){rigDispose();return false;}
  const key=rigKey();if(!RIG.st[key])rigLoad(key);
  if(RIG.st[key]!=='ready')return false;
  if(RIG.inst&&RIG.inst.key!==key){const y=RIG.inst.yaw;rigDispose();RIG.inst=rigMake(key);RIG.inst.yaw=y;}
  if(state==='title'){if(RIG.inst)RIG.inst.root.setEnabled(false);return false;}
  if(!RIG.inst||RIG.inst.root.isDisposed())RIG.inst=rigMake(key);
  const I=RIG.inst;I.root.setEnabled(true);
  if(typeof SWG!=='undefined'&&SWG&&typeof W3!=='undefined'&&W3.swing){rigSwing(I,dt,t);return true;}
  // place and face him like the built figure (it faces -z; the model faces the same way after the glTF root's flip)
  rigDrive(I,{x:hero.x,z:-hero.y,wx:hero.x,wy:hero.y,yaw:DIR_YAW[hero.dir],moving:hero.moving,phase:hero.phase,speed:Math.max(.6,heroSpeed()/95),dt,t,talking,me:TALKERS.hero,mood:state==='dialog'?null:curHP()<=stat('hp')*.25?'tired':null,face:lookAt});
  // the head turns toward whoever he talks to
  let ly=0;if(lookAt){const wa=Math.atan2(-(lookAt.x-hero.x),(lookAt.y-hero.y));ly=clamp(Math.atan2(Math.sin(wa-I.yaw),Math.cos(wa-I.yaw)),-.8,.8);}
  if(I.turn!=null)ly=I.turn;I.look=(I.look||0)+(ly-(I.look||0))*Math.min(1,dt*6);// the game camera looks down from about 43 degrees: the hero holds his chin up a little and his chest back, so his eyes show under the fringe
  const tilt=I.key==='nasser_tunic'?(RIG.tilt??.2):0;if(tilt)rigBend(I,'chest',-tilt*.3,0,0);const G=gestureStep(I,TALKERS.hero,dt,t);rigBend(I,'head',G.nod-tilt,I.look,G.lean);
  return true;
}

/* ---------- in battle: his own copy in the arena, posed over the idle for each move ---------- */
// bends in his own axes: +x turns the top of a bone forward, so +x leans the chest forward, and a hanging arm or leg swings forward with -x
const RIG_BSCALE=1.82*1.06;
function rigBattleMake(key=rigKey()){
  if(!rigReady(key))return null;
  const I=rigMake(key);I.yaw=DIR_YAW.left;for(const m of I.meshes)m.alwaysSelectAsActiveMesh=true;return I;
}
// o: x and z in the arena, h lift, lunge/cast/win/hit: seconds since that move (or -1), ko
function rigBattle(I,o){
  const ko=o.ko;
  rigDrive(I,{x:o.x,z:o.z,h:ko?1:o.h,wx:o.x,wy:-o.z,yaw:DIR_YAW.left,snap:true,moving:false,dt:o.dt,t:o.t,pitch:ko?RIG.koPitch??-1.4:0,scale:RIG_BSCALE,
    shut:ko,mood:ko?'pain':o.hit>=0?'pain':o.win>=0&&o.win<2.5?'laugh':o.cast>=0&&o.cast<.6?'surprised':o.lunge>=0&&o.lunge<.5?'angry':o.low?'tired':'fierce'});
  const B=(n,x,y=0,z=0)=>rigBend(I,n,(I.bend[n]?I.bend[n][0]:0)+x,y,z);
  if(ko){B('head',-.3);B('upperarm.L',.25);B('upperarm.R',.25);return;}
  // ready stance: a little crouch, the striking arm held forward
  B('chest',.08);B('upperarm.R',-.35);B('forearm.R',-.4);
  if(o.lunge>=0&&o.lunge<.5){const k=o.lunge/.5,wind=Math.max(0,1-k/.3),sw=Math.sin(Math.min(1,k/.75)*Math.PI);
    // wind back, then swing through with a step and the body thrown into it
    B('upperarm.R',1.1*wind-2.0*sw+.35);B('forearm.R',-.3*sw);B('chest',.35*sw-.12*wind,.25*sw);B('head',-.15*sw);
    B('thigh.L',-.7*sw);B('shin.L',.4*sw);B('thigh.R',.45*sw);B('upperarm.L',.6*sw);}
  if(o.cast>=0&&o.cast<.6){const k=Math.sin(o.cast/.6*Math.PI);B('upperarm.L',-2.5*k);B('upperarm.R',-2.3*k);B('forearm.L',-.3*k);B('forearm.R',-.2*k);B('chest',-.2*k);B('head',-.25*k);}
  if(o.win>=0&&o.win<2.5){const k=Math.min(1,o.win*5)*Math.min(1,(2.5-o.win)*3),pump=Math.abs(Math.sin(o.win*6));
    B('upperarm.L',-(2.4+.35*pump)*k);B('upperarm.R',-(2.2+.4*pump)*k+.35*k);B('forearm.L',-.4*k);B('forearm.R',-.4*k);B('chest',-.15*k);B('head',-.3*k);}
  if(o.hit>=0&&o.hit<.35){const k=Math.sin(o.hit/.35*Math.PI);B('chest',-.4*k);B('head',-.35*k);B('upperarm.L',-.5*k);B('upperarm.R',-.3*k);}
}

/* ---------- Aisha and the others: one instance per place they stand (following him, or standing as a villager) ---------- */
function rigSlot(slot,key,look){
  let I=RIG.slots[slot];
  if(I&&(I.key!==key||I.root.isDisposed()||I.scene!==GL.scene)){rigFree(I);I=null;}
  if(!I){if(!rigReady(key))return null;I=RIG.slots[slot]=rigMake(key,look);I.look0=look;if(look&&look.child)I.scale=/^kid_/.test(key)?1.02:/boy|girl/.test(key)?.94:.84;else if(look&&look.size)I.scale=look.size;if(key==='oldman')I.scale=1.08;if(/^man_|^young_/.test(key))I.scale=1.12;}   // the old man's picture is bent over: a little taller, so he stands near the other men's height
  I.root.setEnabled(true);return I;
}
function rigSlotOff(slot){const I=RIG.slots[slot];if(I&&!I.root.isDisposed()){I.root.setEnabled(false);if(I.propRoot)I.propRoot.setEnabled(false);}}
function rigSlotsReset(){for(const k in RIG.slots)rigFree(RIG.slots[k]);RIG.slots={};}
// a figure standing in the world: placed, walking with its own pace, looking at someone, talking
function rigPerson(I,x,y,dir,moving,phase,dt,t,o={}){
  rigDrive(I,{x,z:-y,h:I.sitH||0,wx:x,wy:y,yaw:DIR_YAW[dir]||0,moving,phase,speed:o.speed||1,dt,t,me:o.me,mood:o.mood,face:o.look,scale:1.06*(I.scale||1)});
  let ly=0;if(o.look){const wa=Math.atan2(-(o.look.x-x),(o.look.y-y));ly=clamp(Math.atan2(Math.sin(wa-I.yaw),Math.cos(wa-I.yaw)),-.8,.8);}
  if(I.turn!=null)ly=I.turn;I.look=(I.look||0)+(ly-(I.look||0))*Math.min(1,dt*6);const G=o.me?gestureStep(I,o.me,dt,t,o.quiet):null;rigBend(I,'head',G?G.nod:0,I.look,G?G.lean:0);
}
// villagers who stand in a Blender model, by their id: the model's name in MODEL_DATA
// which model a look stands in: Aisha her own, other women the woman, men the man, and the children the boy and the girl (Nasser's short body)
function rigModelFor(L){if(!L)return null;
  // children, the grandmothers and the young men without a beard: drawn out of the grown-ups' models (tools/variants.py)
  if(L.child){const k=L.g==='f'?'kid_girl':'kid_boy';if(rigHas(k))return k;}if(L.g==='m'&&L.age==='young'&&rigHas('young_man'))return 'young_man';if(L.g==='f'&&L.age==='old'&&!L.mdl&&rigHas('old_woman'))return 'old_woman';
  if(L.mdl&&rigHas(L.mdl))return L.mdl;   // a look can name its own model
  if(typeof LOOKS!=='undefined'&&L===LOOKS.aisha)return 'aisha';if(L.g==='f'&&L.dress)return L.child&&rigHas('girl')?'girl':rigHas('woman_tripo')?'woman_tripo':'woman';if(L.g==='m'&&L.robe&&!L.child&&rigOld(L)&&rigHas('oldman'))return 'oldman';if(L.g==='m'&&L.robe&&!L.child&&L.head==='kumma'&&L.beard&&rigHas('man_kumma'))return 'man_kumma';if(L.g==='m'&&L.robe&&!L.child&&L.head!=='kumma'&&L.beard&&rigHas('man_massar'))return 'man_massar';if(L.g==='m'&&L.robe)return L.child&&rigHas('boy')?'boy':'man';return null;}
// a pattern on a woman's cloth, drawn by where each pixel lies on her figure, so it runs unbroken over the picture's islands:
// 'flowers', 'dots', 'diamonds', 'stripes' (upright) or 'bands' (woven rows above the hem). Returns how much of the pattern covers each pixel, 0..255
const RIG_PRINT={
  flowers:(u,v)=>{const j=Math.round(v/3),a=u-Math.round(u/3.6-(j&1)*.5)*3.6-(j&1)*1.8,b=v-j*3,r=Math.hypot(a,b);return r<.3?0:.95+.3*Math.cos(5*Math.atan2(a,b))-r;},
  dots:(u,v)=>{const j=Math.round(v/1.9),a=u-Math.round(u/2.2-(j&1)*.5)*2.2-(j&1)*1.1;return .42-Math.hypot(a,v-j*1.9);},
  diamonds:(u,v)=>{const w=Math.abs(((u/3.4+v/3.4)%1+1)%1-.5),z=Math.abs(((u/3.4-v/3.4)%1+1)%1-.5);return Math.max(.11-w,.11-z,w>.36&&z>.36?.1:-1)*2.4;},
  stripes:u=>Math.max(.3-Math.abs(((u/2.6)%1+1)%1-.5)*2.6,.14-Math.abs(((u/2.6)%1+1)%1-.1)*2.6),
  bands:(u,v)=>Math.max(...[6.4,11].map(y=>.38-Math.abs(v-y)),.36-Math.abs(v-8.7-(Math.abs(((u/2.2)%1+1)%1-.5)-.25)*4.4))};
function rigPrint(kind,m,ix,P,W,H){
  const f=RIG_PRINT[kind],ps=m.getVerticesData(BABYLON.VertexBuffer.PositionKind);if(!f||!ps)return null;
  let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9;for(let i=0;i<ps.length;i+=3){y0=Math.min(y0,ps[i+1]);y1=Math.max(y1,ps[i+1]);x0=Math.min(x0,ps[i]);x1=Math.max(x1,ps[i]);}
  const S=22/(x1-x0),xc=(x0+x1)/2,out=new Uint8Array(W*H);   // the clothes are 22 units wide in the arms' rest pose, whatever scale the file keeps
  for(let i=0;i<ix.length;i+=3){const t=[ix[i],ix[i+1],ix[i+2]],[a,b,c]=t.map(P),det=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(det)<1e-6)continue;
    const q=t.map(k=>[(ps[k*3]-xc)*S,(ps[k*3+1]-y0)*S,ps[k*3+2]*S]);
    const X0=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0])-1)),X1=Math.min(W-1,Math.ceil(Math.max(a[0],b[0],c[0])+1)),Y0=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1])-1)),Y1=Math.min(H-1,Math.ceil(Math.max(a[1],b[1],c[1])+1));
    if(X1-X0>W/2||Y1-Y0>H/2)continue;
    for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const l0=((b[1]-c[1])*(x+.5-c[0])+(c[0]-b[0])*(y+.5-c[1]))/det,l1=((c[1]-a[1])*(x+.5-c[0])+(a[0]-c[0])*(y+.5-c[1]))/det,l2=1-l0-l1;if(l0<-.12||l1<-.12||l2<-.12)continue;
      const wx=l0*q[0][0]+l1*q[1][0]+l2*q[2][0],wy=l0*q[0][1]+l1*q[1][1]+l2*q[2][1],wz=l0*q[0][2]+l1*q[1][2]+l2*q[2][2];
      const e=f(Math.atan2(wx,Math.abs(wz)+2.5)*7,wy);if(e>-.06)out[y*W+x]=Math.min(1,(e+.06)/.12)*235;}}
  return out;
}
// the turban's picture redrawn toward one colour: only the part of the texture the turban's UVs use, its own shading and pattern kept
// o.skin: skin-coloured pixels kept (only toned down like the body); o.gold: gold pixels kept ('keep') or redrawn in a second colour
function rigHatMat(key,tx,m,hex,o={}){
  RIG.hatMats=RIG.hatMats||{};const id=key+'/'+m.name.replace(/^.*?(Hat|Robe|Scarf)$/,'$1')+hex+(o.gold||'')+(o.skin?'s':'')+(o.pat||[]).join('');let hm=RIG.hatMats[id];if(hm&&hm.getScene()===GL.scene)return hm;
  hm=new BABYLON.StandardMaterial('righat',GL.scene);hm.diffuseTexture=tx;hm.emissiveTexture=tx;hm.emissiveColor=new BABYLON.Color3(.42,.42,.42);hm.diffuseColor=new BABYLON.Color3(.72,.72,.72);hm.specularColor=new BABYLON.Color3(.06,.05,.04);hm.specularPower=16;hm.maxSimultaneousLights=6;
  if(typeof glToonPlugin==='function')glToonPlugin(hm,{toon:.3,rim:.35,floor:.55,warm:RIG_WARM[key]??1});RIG.hatMats[id]=hm;
  const uv=m.getVerticesData&&m.getVerticesData(BABYLON.VertexBuffer.UVKind),ix=m.getIndices&&m.getIndices();if(!uv||!ix||!tx.readPixels||typeof rgb2hsl!=='function')return hm;
  const sz=tx.getSize(),W=sz.width,H=sz.height,c=BABYLON.Color3.FromHexString(hex),[ph,ps,pl]=rgb2hsl(c.r,c.g,c.b);
  // the part's own pixels: its UV triangles drawn on a mask (a little wider, for the texture's filtering at the seams)
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.fillStyle=g.strokeStyle='#fff';g.lineWidth=3;g.lineJoin='round';
  const P=i=>[uv[i*2]*W,(tx.invertY?1-uv[i*2+1]:uv[i*2+1])*H];
  for(let i=0;i<ix.length;i+=3){const a=P(ix[i]),b=P(ix[i+1]),d=P(ix[i+2]);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...d);g.closePath();g.fill();g.stroke();}
  const mask=g.getImageData(0,0,W,H).data;
  const print=o.pat?rigPrint(o.pat[0],m,ix,P,W,H):null,[qh,qs,ql]=o.pat?(c=>rgb2hsl(c.r,c.g,c.b))(BABYLON.Color3.FromHexString(o.pat[1])):[0,0,0];
  const go=px=>{if(!px)return;const out=new Uint8ClampedArray(px.length);out.set(px);
    // each pixel's kind: 0 the cloth, 1 skin, 2 gold (a woman's clothes only; the men's caps and dishdashas are all cloth)
    const kind=i=>{if(!o.skin&&!o.gold)return 0;const r=px[i]/255,g=px[i+1]/255,b=px[i+2]/255,mx=Math.max(r,g,b),c=mx-Math.min(r,g,b);if(c<.02)return 0;
      let h=mx===r?((g-b)/c+6)%6:mx===g?(b-r)/c+2:(r-g)/c+4;h*=60;const sv=c/mx;
      if(o.gold&&h>=34&&h<=62&&c>.3&&mx>.4)return 2;if(o.skin&&h>=5&&h<34&&sv>.18&&sv<.6&&mx>.5)return 1;return 0;};
    // each kind's typical lightness: a high percentile (the cloth's own white, not its folds, its shadows baked into the picture, or the few pixels
    // of the texture's other islands the mask's widened edges take in), so the cloth's lit parts come out in the chosen colour
    const K=new Uint8Array(px.length>>2),hist=[0,1,2].map(()=>new Uint32Array(256)),n=[0,0,0];
    for(let i=0;i<px.length;i+=4)if(mask[i]>127){const k=K[i>>2]=kind(i);hist[k][Math.round(rgb2hsl(px[i]/255,px[i+1]/255,px[i+2]/255)[2]*255)]++;n[k]++;}
    const bl=hist.map((hh,k)=>{let a=0;for(let j=0;j<256;j++){a+=hh[j];if(a>=n[k]*.7)return j/255;}return .5;}),ec=o.gold&&o.gold!=='keep'?BABYLON.Color3.FromHexString(o.gold):null,[eh,es,el]=ec?rgb2hsl(ec.r,ec.g,ec.b):[0,0,0],sat=RIG_SAT[key]||1;
    for(let i=0;i<px.length;i+=4){if(mask[i]<=127)continue;const k=K[i>>2],[h,s,l]=rgb2hsl(px[i]/255,px[i+1]/255,px[i+2]/255);let q;
      if(k===1||(k===2&&!ec))q=hsl2rgb(h,s*sat,l);   // skin and kept gold: as painted, toned down like the body
      else if(k===2)q=hsl2rgb(eh,Math.min(1,es*(.6+.5*s)),Math.max(0,Math.min(1,el+(l-bl[2])*.85)));
      else q=hsl2rgb(ph,Math.min(1,ps*(.45+.5*s)),Math.max(0,Math.min(1,pl+(l-bl[0])*.85)));   // the colour's own lightness, the picture's folds and pattern laid over it
      if(print&&k===0&&print[i>>2]){const a=print[i>>2]/255,r=hsl2rgb(qh,qs*(.6+.4*s),Math.max(0,Math.min(1,ql+(l-bl[0])*.85)));q=q.map((v,j)=>v*(1-a)+r[j]*a);}   // the printed or woven pattern, in the cloth's folds
      out[i]=q[0]*255;out[i+1]=q[1]*255;out[i+2]=q[2]*255;out[i+3]=255;}
    // kept at half size: every man in the village has his own, and a cloth's colour needs no fine detail
    const full=document.createElement('canvas');full.width=W;full.height=H;const fc=full.getContext('2d'),im=fc.createImageData(W,H);im.data.set(out);fc.putImageData(im,0,0);
    const dt=new BABYLON.DynamicTexture('righat',{width:W>>1,height:H>>1},GL.scene,true);const ctx=dt.getContext();ctx.imageSmoothingQuality='high';ctx.drawImage(full,0,0,W>>1,H>>1);dt.update(tx.invertY);
    dt.wrapU=tx.wrapU;dt.wrapV=tx.wrapV;hm.diffuseTexture=dt;hm.emissiveTexture=dt;};
  try{const r=tx.readPixels();if(r&&r.then)r.then(go);else go(r);}catch(err){console.warn('turban recolour',err);}
  return hm;
}
// a kumma is white: each man's own colour only tints it a little, so no two caps in the square are quite the same
function rigKummaCol(L){const w=BABYLON.Color3.FromHexString('#f4f0e8'),c=BABYLON.Color3.FromHexString((L.hw||[])[0]||'#f4f0e8');return BABYLON.Color3.Lerp(w,c,.14).toHexString();}
// the sheikhs: an old man, or a white or grey beard
function rigOld(L){if(L.age==='old')return true;if(!L.beard)return false;const c=BABYLON.Color3.FromHexString(L.beard);return .3*c.r+.59*c.g+.11*c.b>.4;}
function rigTint(L,g){
  const hw=L.hw||[],k={robe:L.robe,tassel:L.tassel,skin:L.skin,hair:L.hair||(L.age==='old'?'#cfc8bc':'#2a1c14'),beard:L.beard,dress:L.dress,emb:L.emb,emb2:L.emb2,scarf:L.scarf,dot:L.scarfDot||L.scarfTrim||L.emb,sirwal:L.sirwal}[g];
  if(k)return k;const m=g.match(/_hw(\d)$/);return m?hw[+m[1]]||hw[0]:null;
}
function rigPartShown(L,g){
  if(g.startsWith('kumma_'))return L.head==='kumma';if(g.startsWith('massar_'))return L.head==='massar';
  if(g==='beard')return !!L.beard&&!L.child;   // the boys' looks often carry a grown-up default beard
  if(g==='cane')return !!L.cane;if(g==='tassel')return !!L.tassel;return true;
}
function rigTintMat(hex){
  RIG.tints=RIG.tints||{};let m=RIG.tints[hex];if(m&&m.getScene()===GL.scene)return m;
  m=new BABYLON.StandardMaterial('rigtint',GL.scene);m.diffuseColor=BABYLON.Color3.FromHexString(hex);m.specularColor=new BABYLON.Color3(.05,.045,.04);m.specularPower=14;m.maxSimultaneousLights=6;
  if(typeof glToonPlugin==='function')glToonPlugin(m,{toon:.38,rim:.6});return RIG.tints[hex]=m;
}

/* ---------- what the villagers are busy with: the dallah and cup, the water jug, the jar on the shoulder, the stool ---------- */
// the props stand in the world each frame where the hands are (found after the animations and bends), turned with the figure
function rigBoneAt(I,n){const ch=[];for(let t=I.nodes[n];t;t=t.parent)ch.unshift(t);for(const t of ch)t.computeWorldMatrix(true);return I.nodes[n].getAbsolutePosition().clone();}
function rigAlong(I,x,y,z){const c=Math.cos(I.yaw),s=Math.sin(I.yaw),k=1.06*(I.scale||1);return V3((x*c+z*s)*k,y*k,(-x*s+z*c)*k);}
function rigActProps(I,kind){
  const pr=actProps(kind),metal=typeof glMetal==='function'&&!scene.interior?glMetal():null,P={};   // the shiny metal needs the sky, which rooms do not have
  I.propRoot=new BABYLON.TransformNode('rigprops',GL.scene);
  const mk=(p,mat)=>{const m=protoMesh(p,'actprop',mat||GL.mats.people);m.parent=I.propRoot;m.rotationQuaternion=null;glCast(m);return m;};
  if(kind==='coffee'){P.dallah=mk(pr.dallah,metal);P.cup=mk(pr.cup);P.pour=protoMesh(pr.stream,'actprop',GL.mats.people);P.pour.parent=P.dallah;P.pour.position.set(0,1.6,-9.4);}
  if(kind==='water'){P.jug=mk(pr.jug);P.pour=protoMesh(pr.stream,'actprop',GL.mats.people);P.pour.parent=P.jug;P.pour.position.set(0,6,-3.6);}
  if(kind==='jar'){P.jar=mk(pr.jar);P.jar.scaling.setAll(.85);}
  if(kind==='sit')P.stool=mk(pr.stool);
  if(P.pour)P.pour.setEnabled(false);
  I.props=P;I.act=kind;
}
// poses: -x swings a hanging arm or leg forward (see rigBattle)
function rigNpcAct(I,n,t,moving){
  const kind=typeof NPC_ACTS!=='undefined'&&NPC_ACTS[n.id];if(!kind)return;
  if(!I.props)rigActProps(I,kind);
  const P=I.props,B=(b,x,y=0,z=0)=>rigBend(I,b,(I.bend[b]?I.bend[b][0]:0)+x,y,z),seed=n.x*.013,cyc=(t*.24+seed)%1;
  I.propRoot.setEnabled(true);I.after=null;
  if(kind==='coffee'){
    const pour=!moving&&cyc>.72&&cyc<.92,k=pour?Math.sin((cyc-.72)/.2*Math.PI):0;
    if(!moving){B('upperarm.L',-1.15-k*.3,0,-k*.3);B('forearm.L',-.7);B('upperarm.R',-.75,0,.2);B('forearm.R',-1.0);}
    I.after=()=>{const hl=rigBoneAt(I,'hand.L'),hr=rigBoneAt(I,'hand.R');
      P.dallah.material=!scene.interior&&typeof glMetal==='function'?glMetal():GL.mats.people;P.dallah.position.copyFrom(hl.add(rigAlong(I,0,-1.5,-1)));P.dallah.rotation.set(0,I.yaw,k*1.1);
      P.cup.position.copyFrom(hr.add(rigAlong(I,0,-1.2,-1.4)));P.cup.rotation.set(0,I.yaw,0);P.cup.setEnabled(!/^old/.test(I.key));P.pour.setEnabled(k>.55);};
  }
  if(kind==='water'){
    const pour=!moving&&cyc>.5&&cyc<.85,k=pour?Math.sin((cyc-.5)/.35*Math.PI):0;
    if(!moving){B('upperarm.R',-1.0-k*.2);B('forearm.R',-.5);B('upperarm.L',-.85,0,-.3);B('forearm.L',-1.1);B('chest',.06+k*.08);}
    I.after=()=>{const hr=rigBoneAt(I,'hand.R');P.jug.position.copyFrom(hr.add(rigAlong(I,0,-4,-1.5)));P.jug.rotation.set(-k*1.25,I.yaw,0);P.pour.setEnabled(k>.6);};
  }
  if(kind==='jar'){
    // the right arm out to the side and the forearm up, steadying the jar on the shoulder (-z lifts his right arm sideways)
    B('upperarm.R',-.25,0,-1.7);B('forearm.R',-.2,0,-1.2);B('chest',0,0,.06);
    I.after=()=>{const hr=rigBoneAt(I,'hand.R'),k=1.06*(I.scale||1);const r=I.root.position,v=hr.subtract(r);v.y=0;v.normalize();P.jar.position.set(hr.x+v.x*1.5*k,hr.y+7.6*k,hr.z+v.z*1.5*k);P.jar.rotation.set(0,I.yaw,0);};
  }
  if(kind==='sit'){
    P.stool.setEnabled(!moving);
    if(!moving){I.sitH=-7.6*1.06*(I.scale||1);B('thigh.L',-1.45);B('thigh.R',-1.45);B('shin.L',1.4);B('shin.R',1.4);
      B('upperarm.L',-.5,0,-.2);B('upperarm.R',-.5,0,.2);B('forearm.L',-.8);B('forearm.R',-.8);
      for(const k of ['F','L','R'])B('skirt'+k+'1',k==='F'?-1.1:-.5);B('skirtF2',.4);}
    else I.sitH=0;
    I.after=()=>{P.stool.position.copyFrom(I.root.position.add(rigAlong(I,0,-I.root.position.y/1.06/(I.scale||1),3.6)));P.stool.rotation.set(0,I.yaw,0);};
  }
}

/* ---------- the Arda on Eid: the men's stick dance in rows, and the drummer of the rahmani ---------- */
function rigEidDance(I,n,t){
  const beat=t*EID_BPM/60,ph=beat*Math.PI,b=Math.abs(Math.sin(ph)),i=+(n.id.slice(4))||0,k=1.06*(I.scale||1);
  const B=(bn,x,y=0,z=0)=>rigBend(I,bn,(I.bend[bn]?I.bend[bn][0]:0)+x,y,z);
  if(!I.props){I.propRoot=new BABYLON.TransformNode('rigprops',GL.scene);const P={};
    const mk=pr=>{const m=protoMesh(pr,'actprop',GL.mats.people);m.parent=I.propRoot;glCast(m);return m;};
    if(n.dance==='stick')P.stick=mk(protoOf('ardastick',()=>[shp(cyl(30,1.3,1.5,6),'#6b4a2b',0,-12,0),shp(sph(2.6,6),'#4a2e18',0,3,0)],false));
    else P.drum=mk(protoOf('rahmani',()=>[shp(cyl(11,13,13,16),'#8a5a2e',0,0,0,{r:[0,0,Math.PI/2]}),shp(cyl(.6,13.4,13.4,16),'#efe2c4',5.8,0,0,{r:[0,0,Math.PI/2]}),shp(cyl(.6,13.4,13.4,16),'#efe2c4',-5.8,0,0,{r:[0,0,Math.PI/2]}),
      shp(tor(13.2,.6,16),'#3a2418',0,0,0,{r:[0,0,Math.PI/2]})],false));
    I.props=P;}
  const P=I.props;I.propRoot.setEnabled(true);
  if(n.dance==='stick'){
    // the stick held high and swung to the beat, the left hand at the chest, a bounce in the knees
    const up=Math.sin(ph*.5+(i>=4?Math.PI*.15:0));
    B('upperarm.R',-2.4-up*.4);B('forearm.R',-.2-Math.max(0,-up)*.5);B('upperarm.L',-.55,0,.3);B('forearm.L',-1.3);
    B('thigh.L',-b*.18);B('thigh.R',-b*.18);B('shin.L',b*.3);B('shin.R',b*.3);B('head',.08-b*.08);I.sitH=b*1.4*k;
    I.after=()=>{const hr=rigBoneAt(I,'hand.R');P.stick.position.copyFrom(hr);P.stick.rotation.set(Math.PI-.35-up*.35,I.yaw,0);};
  }else{
    const l=Math.max(0,Math.sin(ph)),r=Math.max(0,Math.sin(ph+Math.PI));
    B('upperarm.L',-.75-l*.45,0,-.12);B('upperarm.R',-.75-r*.45,0,.12);B('forearm.L',-.9,0,-.5);B('forearm.R',-.9,0,.5);B('head',.1);I.sitH=b*.6*k;
    I.after=()=>{const r0=I.root.position,o=rigAlong(I,0,18,-10);P.drum.position.set(r0.x+o.x,r0.y+o.y,r0.z+o.z);P.drum.rotation.set(0,I.yaw,0);};
  }
}

/* ---------- on the Eid swing: sitting on the seat, both hands up on the ropes, swinging with it ---------- */
function rigSwing(I,dt,t){
  const S=SWG,w=W3.swing,th=S.th,sy=w.H-Math.cos(th)*w.RL,sz=w.z+Math.sin(th)*w.RL;
  // his hips sit on the seat, which hangs at the end of the ropes; the whole figure leans with the swing
  rigDrive(I,{x:w.x,z:sz,h:sy-(RIG.seatH??9.6)*1.06,wx:w.x,wy:-sz,yaw:0,snap:true,moving:false,dt,t,pitch:-th,mood:Math.abs(th)>.35?'laugh':'happy'});
  const k=Math.sin(th*2);
  rigBend(I,'thigh.L',-1.5,0,0);rigBend(I,'thigh.R',-1.5,0,0);rigBend(I,'shin.L',1.25+k*.25,0,0);rigBend(I,'shin.R',1.25+k*.25,0,0);
  rigBend(I,'upperarm.L',-2.75,0,.35);rigBend(I,'upperarm.R',-2.75,0,-.35);rigBend(I,'forearm.L',-.25,0,0);rigBend(I,'forearm.R',-.25,0,0);
  rigBend(I,'head',-.1,0,0);
  for(const s of ['F','L','R'])rigBend(I,'skirt'+s+'1',s==='F'?-1.2:-.5,0,0);rigBend(I,'skirtF2',.5,0,0);
}
