// ناصر المصنوع في Blender: جسم واحد ناعم بهيكل عظمي، ودشداشة يحرّكها التطبيق بنوابض على ثماني عظام في الذيل،
// وفراخة تتأرجح، ورمشة وفم يتحرك وقت الكلام. حركتا الوقوف والمشي من Blender، يُمزج بينهما حسب السرعة.
// بلباسين: الدشداشة والكمة، وثوب السفر الأزرق مع اللثمة الحمراء والشنطة؛ يتبدّل النموذج تلقائيًا مع ما يلبسه.
// في المريحانة والمعارك وإذا اختير «القديم» في الإعدادات يبقى الشكل القديم.
'use strict';

// two models: the dishdasha and kumma, and the travelling tunic with scarf and pack; the one he wears is chosen from his clothes
const RIG={st:{},cs:{},inst:null,key:null};
const rigKey=()=>heroLookKey().startsWith('robe')?'nasser':'nasser_tunic';
const rigWanted=()=>OPT.heroModel!=='old'&&typeof MODEL_DATA!=='undefined'&&!!MODEL_DATA[rigKey()]&&!!(BABYLON.SceneLoader&&BABYLON.SceneLoader.IsPluginForExtensionAvailable&&BABYLON.SceneLoader.IsPluginForExtensionAvailable('.glb'));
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
  // the springy bones, with their rest poses and the figure's own axes seen from each bone's parent
  const springy=['skirtF1','skirtF2','skirtB1','skirtB2','skirtL1','skirtL2','skirtR1','skirtR2','furakha','head'].filter(n=>nodes[n]);
  root.computeWorldMatrix(true);for(const t of root.getDescendants(false))t.computeWorldMatrix&&t.computeWorldMatrix(true);
  const rootInv=BABYLON.Quaternion.Inverse(root.absoluteRotationQuaternion||BABYLON.Quaternion.Identity()),rest={};
  for(const n of springy){const t=nodes[n],p=t.parent;const pq=p&&p.absoluteRotationQuaternion?rootInv.multiply(p.absoluteRotationQuaternion):BABYLON.Quaternion.Identity(),pinv=BABYLON.Quaternion.Inverse(pq);
    const ax=v=>{const o=BABYLON.Vector3.Zero();v.rotateByQuaternionToRef(pinv,o);return o.normalize();};
    rest[n]={q:(t.rotationQuaternion||BABYLON.Quaternion.FromEulerVector(t.rotation)).clone(),X:ax(V3(1,0,0)),Y:ax(V3(0,1,0)),Z:ax(V3(0,0,1))};}
  return {root,meshes,nodes,anim,face,faceTex,rest,cl:{f:{hem:{rotation:{x:0,y:0,z:0}},hem2:{rotation:{x:0,y:0,z:0}},tassel:{rotation:{x:0,y:0,z:0}},yaw:0}},walkW:0,blinkAt:2,talk:0,yaw:0,scene:GL.scene,key};
}
function rigDispose(){if(RIG.inst){for(const g of Object.values(RIG.inst.anim))g.dispose();RIG.inst.root.dispose(false,false);RIG.inst=null;}}
// a rotation given in the figure's own axes, applied on top of a bone's rest pose
function rigBend(I,n,x,y,z){const r=I.rest[n];if(!r)return;const q=BABYLON.Quaternion.RotationAxis(r.X,x).multiply(BABYLON.Quaternion.RotationAxis(r.Z,z)).multiply(BABYLON.Quaternion.RotationAxis(r.Y,y));
  I.nodes[n].rotationQuaternion=q.multiply(r.q);}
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
  let d=DIR_YAW[hero.dir]-I.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));I.yaw+=d*Math.min(1,dt*12);
  I.root.position.set(hero.x,0,-hero.y);I.root.rotationQuaternion=BABYLON.Quaternion.RotationYawPitchRoll(I.yaw,0,0);I.root.scaling.set(1.06,1.06,-1.06);
  // blend the walk in with speed, at the pace of his steps
  const sp=hero.moving?1:0;I.walkW+=(sp-I.walkW)*Math.min(1,dt*8);
  if(I.anim.walk){I.anim.walk.setWeightForAllAnimatables(I.walkW);I.anim.walk.speedRatio=Math.max(.6,heroSpeed()/95);}
  if(I.anim.idle)I.anim.idle.setWeightForAllAnimatables(1-I.walkW);
  // the cloth: the same springs as the built figures, turned into bends of the skirt bones and the furakha
  const f=I.cl.f;f.yaw=I.yaw;clothStep(f,hero.x,hero.y,hero.moving,Math.sin(hero.phase),Math.cos(hero.phase),dt,t,0);
  const hx=f.hem.rotation.x,hz=f.hem.rotation.z,lx=f.hem2.rotation.x,lz=f.hem2.rotation.z;
  for(const k of ['F','B','L','R']){rigBend(I,'skirt'+k+'1',hx*1.2,0,hz*1.2);rigBend(I,'skirt'+k+'2',(lx-hx)*1.3,0,(lz-hz)*1.3);}
  rigBend(I,'furakha',f.tassel.rotation.x*1.4,0,0);
  // the head turns toward whoever he talks to, and nods while they speak
  let ly=0;if(lookAt){const wa=Math.atan2(-(lookAt.x-hero.x),(lookAt.y-hero.y));ly=clamp(Math.atan2(Math.sin(wa-I.yaw),Math.cos(wa-I.yaw)),-.8,.8);}
  I.look=(I.look||0)+(ly-(I.look||0))*Math.min(1,dt*6);rigBend(I,'head',0,I.look,0);
  // blinking and talking on the face's shape keys
  // blinking and talking: move the face picture to another frame of its sheet
  if(I.faceTex){if(t>I.blinkAt+.14)I.blinkAt=t+2+Math.random()*3.5;const blink=t>I.blinkAt,open=talking&&Math.sin(t*15)*Math.sin(t*6.1)>.2;
    I.faceTex.uOffset=blink?.5:0;I.faceTex.vOffset=open?(RIG.talkV??-.5):0;
    if(RIG.frame)[I.faceTex.uOffset,I.faceTex.vOffset]=RIG.frame;}
  return true;
}
