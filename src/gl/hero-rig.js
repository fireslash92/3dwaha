// ناصر المصنوع في Blender: جسم واحد ناعم بهيكل عظمي، ودشداشة يحرّكها التطبيق بنوابض على ثماني عظام في الذيل،
// وفراخة تتأرجح، ورمشة وفم يتحرك وقت الكلام. حركتا الوقوف والمشي من Blender، يُمزج بينهما حسب السرعة.
// بلباسين: الدشداشة والكمة، وثوب السفر الأزرق مع اللثمة الحمراء والشنطة؛ يتبدّل النموذج تلقائيًا مع ما يلبسه.
// في المعارك له نسخة في الساحة بوضعيات لكل حركة؛ وفي المريحانة وإذا اختير «القديم» في الإعدادات يبقى الشكل القديم.
'use strict';

// two models: the dishdasha and kumma, and the travelling tunic with scarf and pack; the one he wears is chosen from his clothes
const RIG={st:{},cs:{},inst:null,key:null,slots:{}};
const rigKey=()=>heroLookKey().startsWith('robe')?'nasser':'nasser_tunic';
const rigHas=key=>OPT.heroModel!=='old'&&typeof MODEL_DATA!=='undefined'&&!!MODEL_DATA[key]&&!!(BABYLON.SceneLoader&&BABYLON.SceneLoader.IsPluginForExtensionAvailable&&BABYLON.SceneLoader.IsPluginForExtensionAvailable('.glb'));
const rigWanted=()=>rigHas(rigKey());
// true once that model is loaded (and starts loading it the first time it is asked for)
function rigReady(key){if(!GL.ok||!rigHas(key))return false;if(!RIG.st[key])rigLoad(key);return RIG.st[key]==='ready';}
async function rigLoad(key){
  if(RIG.st[key]||!GL.ok)return;RIG.st[key]='loading';
  try{
    const c=await BABYLON.SceneLoader.LoadAssetContainerAsync('',MODEL_DATA[key],GL.scene,null,'.glb');
    // Blender writes vertex colours in linear light; the game's materials expect them as painted (sRGB)
    for(const m of c.meshes){if(/Face/.test(m.name))continue;const k=BABYLON.VertexBuffer.ColorKind,d=m.getVerticesData&&m.getVerticesData(k);if(!d)continue;
      for(let i=0;i<d.length;i++)if(i%4!==3)d[i]=Math.pow(Math.max(0,d[i]),1/2.2);m.setVerticesData(k,d,false,4);}
    RIG.cs[key]=c;RIG.st[key]='ready';
  }catch(err){console.warn('Nasser model unavailable, keeping the built one',key,err);RIG.st[key]='failed';}
}
// one instance in the current scene: the meshes take the game's own lit, painted material
function rigMake(key){
  const r=RIG.cs[key].instantiateModelsToScene(n=>'nasser_'+n,false);
  const root=r.rootNodes[0],meshes=root.getChildMeshes(false),nodes={};
  for(const t of root.getDescendants(false))if(t.name)nodes[t.name.replace(/^nasser_/,'')]=t;
  // opaque: the colours carry an alpha channel, which would otherwise make Babylon sort him as see-through
  // his own, softer version of the painted material: gentle light bands on a round face, a stronger rim of light
  if(!RIG.mat||RIG.mat.getScene()!==GL.scene){const m=new BABYLON.StandardMaterial('nasserbody',GL.scene);m.specularColor=new BABYLON.Color3(.05,.045,.04);m.specularPower=14;m.maxSimultaneousLights=6;
    if(typeof glToonPlugin==='function')glToonPlugin(m,{toon:.38,rim:.6});RIG.mat=m;}
  let face=null,faceTex=null;
  for(const m of meshes){
    if(/Face/.test(m.name)){
      // the painted face: its own material over the head, with the picture's transparency; four frames in a 2x2 sheet
      const src=m.material,tx=src&&(src.albedoTexture||src.diffuseTexture);faceTex=tx;
      const fm=new BABYLON.StandardMaterial('nasserface',GL.scene);fm.diffuseTexture=tx;if(tx){tx.hasAlpha=true;}fm.useAlphaFromDiffuseTexture=true;fm.specularColor=BABYLON.Color3.Black();
      fm.transparencyMode=BABYLON.Material.MATERIAL_ALPHABLEND;fm.zOffset=-2;fm.emissiveColor=new BABYLON.Color3(.22,.2,.18);if(typeof glToonPlugin==='function')glToonPlugin(fm,{toon:.25,rim:.3});
      m.material=fm;m.useVertexColors=false;m.hasVertexAlpha=false;face=m;continue;}
    m.material=RIG.mat;m.hasVertexAlpha=false;m.receiveShadows=false;glCast(m);m.alwaysSelectAsActiveMesh=true;}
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
  const I={root,meshes,nodes,anim,face,faceTex,rest,animated,bend:{},cl:{f:{hem:{rotation:{x:0,y:0,z:0}},hem2:{rotation:{x:0,y:0,z:0}},tassel:{rotation:{x:0,y:0,z:0}},yaw:0}},walkW:0,blinkAt:2,talk:0,yaw:0,scene:GL.scene,key};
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
}
function rigFree(I){if(!I)return;if(I.obs&&I.scene)I.scene.onAfterAnimationsObservable.remove(I.obs);for(const g of Object.values(I.anim))g.dispose();if(!I.root.isDisposed())I.root.dispose(false,false);}
function rigDispose(){if(RIG.inst){rigFree(RIG.inst);RIG.inst=null;}}
function rigBend(I,n,x,y,z){I.bend[n]=[x,y,z];}
// the shared part of a frame: placement, walk blend, the cloth springs and the face
function rigDrive(I,o){
  let d=o.yaw-I.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));I.yaw+=d*Math.min(1,o.dt*12);if(o.snap)I.yaw=o.yaw;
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
  if(I.faceTex){if(t>I.blinkAt+.14)I.blinkAt=t+2+Math.random()*3.5;const blink=o.shut||t>I.blinkAt,open=o.mouth||(o.talking&&Math.sin(t*15)*Math.sin(t*6.1)>.2);
    I.faceTex.uOffset=blink?.5:0;I.faceTex.vOffset=open?(RIG.talkV??-.5):0;
    if(RIG.frame)[I.faceTex.uOffset,I.faceTex.vOffset]=RIG.frame;}
}
// called by glPeople each frame: true when the rig is standing in for the built hero
function rigHero(dt,t,talking,lookAt){
  if(!rigWanted()){rigDispose();return false;}
  const key=rigKey();if(!RIG.st[key])rigLoad(key);
  if(RIG.st[key]!=='ready')return false;
  if(RIG.inst&&RIG.inst.key!==key){const y=RIG.inst.yaw;rigDispose();RIG.inst=rigMake(key);RIG.inst.yaw=y;}
  const special=(typeof SWG!=='undefined'&&SWG)||state==='title';
  if(special){if(RIG.inst)RIG.inst.root.setEnabled(false);return false;}
  if(!RIG.inst||RIG.inst.root.isDisposed())RIG.inst=rigMake(key);
  const I=RIG.inst;I.root.setEnabled(true);
  // place and face him like the built figure (it faces -z; the model faces the same way after the glTF root's flip)
  rigDrive(I,{x:hero.x,z:-hero.y,wx:hero.x,wy:hero.y,yaw:DIR_YAW[hero.dir],moving:hero.moving,phase:hero.phase,speed:Math.max(.6,heroSpeed()/95),dt,t,talking});
  // the head turns toward whoever he talks to
  let ly=0;if(lookAt){const wa=Math.atan2(-(lookAt.x-hero.x),(lookAt.y-hero.y));ly=clamp(Math.atan2(Math.sin(wa-I.yaw),Math.cos(wa-I.yaw)),-.8,.8);}
  I.look=(I.look||0)+(ly-(I.look||0))*Math.min(1,dt*6);rigBend(I,'head',0,I.look,0);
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
    shut:ko,mouth:!ko&&(o.cast>=0&&o.cast<.6||o.win>=0&&o.win<2.5||o.lunge>=0&&o.lunge<.5)});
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
function rigSlot(slot,key){
  let I=RIG.slots[slot];
  if(I&&(I.key!==key||I.root.isDisposed()||I.scene!==GL.scene)){rigFree(I);I=null;}
  if(!I){if(!rigReady(key))return null;I=RIG.slots[slot]=rigMake(key);}
  I.root.setEnabled(true);return I;
}
function rigSlotOff(slot){const I=RIG.slots[slot];if(I&&!I.root.isDisposed())I.root.setEnabled(false);}
function rigSlotsReset(){for(const k in RIG.slots)rigFree(RIG.slots[k]);RIG.slots={};}
// a figure standing in the world: placed, walking with its own pace, looking at someone, talking
function rigPerson(I,x,y,dir,moving,phase,dt,t,o={}){
  rigDrive(I,{x,z:-y,wx:x,wy:y,yaw:DIR_YAW[dir]||0,moving,phase,speed:o.speed||1,dt,t,talking:!!o.talk});
  let ly=0;if(o.look){const wa=Math.atan2(-(o.look.x-x),(o.look.y-y));ly=clamp(Math.atan2(Math.sin(wa-I.yaw),Math.cos(wa-I.yaw)),-.8,.8);}
  I.look=(I.look||0)+(ly-(I.look||0))*Math.min(1,dt*6);rigBend(I,'head',0,I.look,0);
}
// villagers who stand in a Blender model, by their id: the model's name in MODEL_DATA
const RIG_PEOPLE={aisha:'aisha'};
