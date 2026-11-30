// شخصيات بهيكل عظمي وحركات حقيقية من حزمة KayKit Adventurers (رخصة CC0، Kay Lousberg)، بأزياء عُمانية:
// تُعاد صباغة الملابس من لوحة ألوانها، وتُضاف الدشداشة والمصرّ والشيلة وحقيبة ناصر على عظام الهيكل
'use strict';

/* =========================================================
   KAYKIT CHARACTERS (trial: Nasser, Salem and Aisha)
   ========================================================= */
const KK={base:'assets/kaykit/',files:{Mage:null,Barbarian:null,Rogue:null},ready:false,loading:false,px:{}};
// which base body and colours each character wears. Swatches are cells of the 8x4 colour sheet: [col,row]
const KK_DRESS={
  hero:{base:'Mage',cols:{'0,0':HP.skin,'7,2':HP.skin,'1,0':HP.hair,'0,1':HP.tunic,'4,0':HP.tunicSh,'3,0':HP.tunicSh,'7,1':HP.pants,'5,0':HP.belt,'2,2':HP.buckle,'3,2':HP.boot,'0,2':'#f3ead8'},extra:'pack'},
  heroRobe:{base:'Mage',cols:{'0,0':HP.skin,'7,2':HP.skin,'1,0':HP.hair,'0,1':'#f7f5ef','4,0':'#d9d4c8','3,0':'#e9e4d8','7,1':'#f0ece2','5,0':'#e6e0d2','2,2':'#b9a27c','3,2':'#6b4026','0,2':'#f7f5ef'},extra:'robe',robe:['#f7f5ef','#d9d4c8'],tassel:'#b9a27c'},
  salem:{base:'Barbarian',cols:{'0,0':LOOKS.salem.skin,'7,2':LOOKS.salem.skin,'1,0':'#f2eee6','6,0':'#efebe0','2,1':'#f5f2ea','7,0':'#e6e0d2','0,1':'#f5f2ea','3,0':'#d8d1c3','7,1':'#ece7dc','1,1':'#f5f2ea','3,2':'#7a5230'},extra:'robe',robe:[LOOKS.salem.robe,LOOKS.salem.robeSh],tassel:LOOKS.salem.tassel,massar:LOOKS.salem.hw,cane:true},
  aisha:{base:'Rogue',cols:{'0,0':LOOKS.aisha.skin,'7,2':LOOKS.aisha.skin,'0,1':LOOKS.aisha.dress,'1,1':LOOKS.aisha.dressSh,'6,0':LOOKS.aisha.emb,'3,0':LOOKS.aisha.dressSh,'5,0':LOOKS.aisha.emb2,'5,2':LOOKS.aisha.dress,'7,1':LOOKS.aisha.sirwal,'3,2':'#3a2418'},extra:'dress',dress:[LOOKS.aisha.dress,LOOKS.aisha.dressSh],emb:LOOKS.aisha.emb,scarf:[LOOKS.aisha.scarf,LOOKS.aisha.scarfSh,LOOKS.aisha.scarfDot]},
};
window.__KK=KK;
function kkPresetFor(L,hero){
  if(hero==='tunic')return 'hero';
  if(L===LOOKS.salem)return 'salem';
  if(L===LOOKS.aisha)return 'aisha';
  if(L&&L.__heroRobe)return 'heroRobe';
  return null;
}
async function kkLoad(){
  if(KK.loading||typeof BABYLON==='undefined'||!BABYLON.SceneLoader||!GL.ok)return;KK.loading=true;
  try{
    // the models come either as files beside the page, or packed as text in vendor/kaykit-data.js (hosts that do not serve .glb)
    for(let i=0;i<40&&!window.KK_GLB&&!KK.fileMode;i++){if(location.protocol!=='file:'&&i===0&&await fetch(KK.base+'Mage.glb',{method:'HEAD'}).then(r=>r.ok).catch(()=>false)){KK.fileMode=true;break;}await new Promise(r=>setTimeout(r,250));}
    for(const n of Object.keys(KK.files)){
      const packed=window.KK_GLB&&window.KK_GLB[n];
      const c=packed?await BABYLON.SceneLoader.LoadAssetContainerAsync('','data:;base64,'+packed,GL.scene,null,'.glb'):await BABYLON.SceneLoader.LoadAssetContainerAsync(KK.base,n+'.glb',GL.scene);
      const tex=c.textures.find(t=>t.getClassName&&t.getClassName()==='Texture')||c.textures[0];
      await new Promise(r=>tex.isReady()?r():tex.onLoadObservable.addOnce(r));
      const w=tex.getSize().width,h=tex.getSize().height,px=await tex.readPixels();
      KK.files[n]={c,w,h,px:new Uint8Array(px.buffer||px)};
    }
    GL.scene.animationPropertiesOverride=GL.scene.animationPropertiesOverride||new BABYLON.AnimationPropertiesOverride();
    GL.scene.animationPropertiesOverride.enableBlending=true;GL.scene.animationPropertiesOverride.blendingSpeed=.12;
    KK.ready=true;
    // swap the trial characters that are already standing in the scene
    W3.heroKey='';for(const id of ['salem','aisha'])if(W3.people.has(id)){disposeFigure(W3.people.get(id));W3.people.delete(id);}
    if(W3.fol){disposeFigure(W3.fol);W3.fol=null;}
  }catch(err){console.warn('KayKit characters unavailable, keeping the built ones',err);}
}
// a recoloured copy of the colour sheet, small enough for phones (256x256); the swatch gradients are kept
function kkTexture(preset){
  const D=KK_DRESS[preset],F=KK.files[D.base],key='kktex_'+preset;
  if(KK.px[key])return KK.px[key];
  const S=256,cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d'),img=g.createImageData(S,S),sx=F.w/S,sy=F.h/S;
  const tint={};for(const k in D.cols)tint[k]=hex3(D.cols[k]);
  // mean brightness of each swatch, to keep its gradient while changing its colour
  const mean={};for(const k in tint){const [c,r]=k.split(',').map(Number);let s=0,n=0;for(let y=r*F.h/4+8;y<(r+1)*F.h/4-8;y+=16)for(let x=c*F.w/8+8;x<(c+1)*F.w/8-8;x+=16){const o=((y|0)*F.w+(x|0))*4;s+=(F.px[o]+F.px[o+1]+F.px[o+2])/3;n++;}mean[k]=Math.max(20,s/n);}
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){
    const ox=x*sx|0,oy=y*sy|0,o=(oy*F.w+ox)*4,k=((x/S*8)|0)+','+((y/S*4)|0),d=(y*S+x)*4;
    let r=F.px[o],gg=F.px[o+1],b=F.px[o+2];
    if(tint[k]){const l=(r+gg+b)/3/mean[k],t=tint[k];r=Math.min(255,t[0]*255*l);gg=Math.min(255,t[1]*255*l);b=Math.min(255,t[2]*255*l);}
    img.data[d]=r;img.data[d+1]=gg;img.data[d+2]=b;img.data[d+3]=255;}
  g.putImageData(img,0,0);
  const t=new BABYLON.DynamicTexture(key,cv,GL.scene,true);t.update(false);
  const m=new BABYLON.StandardMaterial(key,GL.scene);m.diffuseTexture=t;m.specularColor=new BABYLON.Color3(.05,.05,.04);
  return KK.px[key]=m;
}
// a figure with the same handles as the built ones (root, lift, head, arms, legs), so battles and games keep working
function kkFigure(preset,name){
  const D=KK_DRESS[preset],F=KK.files[D.base],sc=GL.scene,N=(n,p)=>{const t=new BABYLON.TransformNode(n,sc);if(p)t.parent=p;return t;};
  const root=N('kk_'+name),lift=N('kkl',root),turn=N('kkturn',lift);turn.rotation.y=Math.PI;  // KayKit faces +z, the game faces -z
  const inst=F.c.instantiateModelsToScene(n=>n+'_'+name,false,{doNotInstantiate:true});
  const top=inst.rootNodes[0];top.parent=turn;
  const mat=kkTexture(preset),meshes=top.getChildMeshes(false);
  for(const m of meshes){m.material=mat;m.receiveShadows=false;glCast(m);m.alwaysSelectAsActiveMesh=true;}
  // size it to the village: about 44 units from feet to crown
  top.computeWorldMatrix(true);meshes.forEach(m=>m.computeWorldMatrix(true));
  let lo=1e9,hi=-1e9;for(const m of meshes){const b=m.getBoundingInfo().boundingBox;lo=Math.min(lo,b.minimumWorld.y);hi=Math.max(hi,b.maximumWorld.y);}
  const k=44/(hi-lo);turn.scaling.setAll(k);turn.position.y=-lo*k;
  const groups={};for(const g of inst.animationGroups){groups[g.name.replace('_'+name,'')]=g;g.stop();}
  const sk=inst.skeletons[0],bone=n=>{const b=sk.bones.find(q=>q.name===n||q.name===n+'_'+name);return b&&b.getTransformNode();};
  const f={root,lift,body:null,hem:null,head:N('kkhead'),lids:null,mouth:null,kk:true,groups,cur:null,inst,sk,yaw:0,hero:preset.startsWith('hero'),cane:!!D.cane,
    armL:N('a'),armR:N('a'),legL:N('l'),legR:N('l'),talkA:0};
  f.armL.elbow=N('e');f.armR.elbow=N('e');f.legL.knee=N('k');f.legR.knee=N('k');
  // Omani pieces, placed on the bind pose then tied to the bones
  sc.incrementRenderId&&0;root.computeWorldMatrix(true);top.getDescendants(false).forEach(n=>n.computeWorldMatrix&&n.computeWorldMatrix(true));
  const headM=meshes.find(m=>/_Head/.test(m.name)),bodyM=meshes.find(m=>/_Body/.test(m.name)),legM=meshes.filter(m=>/_Leg/.test(m.name));
  const hb=headM.getBoundingInfo().boundingBox,bb=bodyM.getBoundingInfo().boundingBox;
  const hw=hb.maximumWorld.x-hb.minimumWorld.x,hc=hb.centerWorld,hTop=hb.maximumWorld.y,waist=bb.minimumWorld.y+(bb.maximumWorld.y-bb.minimumWorld.y)*.35,bw=bb.maximumWorld.x-bb.minimumWorld.x;
  const ankle=Math.min(...legM.map(m=>m.getBoundingInfo().boundingBox.minimumWorld.y))+3.2;
  const tie=(items,boneName,key,shadow=true)=>{const p=protoOf(key,()=>items);const m=protoMesh(p,key,GL.mats.people);m.position.set(0,0,0);if(shadow)glCast(m);const b=bone(boneName);if(b)m.setParent(b);else m.parent=root;return m;};
  const s=hw/17;   // the game's headwear is drawn for a head 17 wide
  if(D.massar){const hwc=D.massar;tie([shp(sph(21,14),hwc[0],0,0,0,{s:[1,.56,1]}),shp(tor(17.6,3.6,16),hwc[1],0,-2,0),shp(tor(13,2.6,14),hwc[2]||hwc[1],0,2.6,0),shp(sph(5.4,8),hwc[1],6.4,1.4,-6.6),shp(tor(15.6,1.2,16),hwc[2]||hwc[1],0,-.4,0,{r:[.25,0,0]})].map(q=>{q.m.scaling.scaleInPlace(s);q.m.position.scaleInPlace(s);q.m.position.addInPlace(V3(hc.x,hTop-2*s,hc.z));return q;}),'head','kkmassar'+s.toFixed(2));}
  if(D.scarf){const [c0,c1,dot]=D.scarf;tie([shp(sph(hw*1.12,18),c0,hc.x,hc.y+hw*.09,hc.z+hw*.3,{s:[1.02,1.04,1]}),shp(tor(hw*.92,hw*.07,20),dot||c1,hc.x,hc.y+hw*.04,hc.z-hw*.1,{r:[Math.PI/2-.08,0,0]})],'head','kkscarf2'+hw.toFixed(1));
    tie([shp(cyl(hw*.6,hw*.82,hw*1.05,16),c1,hc.x,hb.minimumWorld.y-hw*.12,hc.z+hw*.1)],'chest','kkshawl'+hw.toFixed(1));}
  if(D.extra==='robe'||D.extra==='dress'){const [c0,c1]=D.robe||D.dress,top2=waist,len=top2-ankle,dt=bw*.92,db=bw*1.18;
    const items=[shp(cyl(len,dt,db,18),c0,0,top2-len/2,0),shp(cyl(len*.08,db*1.01,db*1.02,18),D.emb||c1,0,ankle+len*.04,0)];
    for(let i=0;i<8;i++){const a=i/8*TAU;items.push(shp(boxm(.9,len*.85,.4),shade3(c0,-.1),Math.sin(a)*(dt+db)/4.05,top2-len*.52,-Math.cos(a)*(dt+db)/4.05,{r:[0,-a,0]}));}
    f.hem=tie(items,'hips','kkhem'+preset+bw.toFixed(1));
    if(D.tassel)tie([shp(cyl(len*.28,.9,.9,6),D.tassel,0,top2+len*.2,-bw*.45),shp(sph(2.4,6),D.tassel,0,top2+len*.04,-bw*.47,{s:[1,1.6,1]})],'chest','kktassel'+bw.toFixed(1));}
  if(D.extra==='pack'){tie([shp(boxm(bw*.62,bw*.62,bw*.3),HP.pack,0,waist+bw*.5,bw*.42),shp(boxm(bw*.64,bw*.2,bw*.32),HP.packSh,0,waist+bw*.72,bw*.42),shp(tor(bw*.62,bw*.13,14),HP.scarf,0,hb.minimumWorld.y-1,0),shp(boxm(bw*.15,bw*.38,bw*.06),HP.scarfSh,bw*.22,hb.minimumWorld.y-bw*.24,-bw*.32,{r:[0,0,.14]})],'chest','kkpack'+bw.toFixed(1));}
  if(D.cane){const hand=bone('handslot.r')||bone('hand.r');const m=protoMesh(protoOf('kkcane',()=>[shp(cyl(31,1.5,1.5,6),'#7b5231',0,-12,0),shp(sph(3.2,6),'#7b5231',0,3.5,0)]),'cane',GL.mats.people);glCast(m);
    if(hand){m.parent=hand;m.scaling.setAll(1/k);m.rotation.set(0,0,0);}}
  kkPlay(f,'Unarmed_Idle',true);
  return f;
}
function kkPlay(f,name,loop=true,speed=1){
  if(f.cur===name&&loop)return;const g=f.groups[name];if(!g)return;
  if(f.curG&&f.curG!==g)f.curG.stop();
  g.start(loop,speed,g.from,g.to,false);f.cur=name;f.curG=g;
}
function kkPose(f,x,y,dir,moving,phase,dt,t,seed,o){
  f.root.position.set(x,0,-y);
  let d=DIR_YAW[dir]-f.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));f.yaw+=d*Math.min(1,dt*12);f.root.rotation.y=f.yaw;
  if(f.act)return;   // battles choose their own moves
  if(moving)kkPlay(f,f.hero?'Running_A':'Walking_A',true,f.hero?.95:1.05);
  else if(o&&o.talk)kkPlay(f,'Interact',true,.55);
  else kkPlay(f,'Unarmed_Idle',true);
}
// battle moves: idle, strike, spell, cheer, flinch, fall
function kkBattle(f,act){
  f.act=act;
  const map={idle:['Unarmed_Idle',true],lunge:[f.hero?'1H_Melee_Attack_Chop':'Unarmed_Melee_Attack_Punch_A',false,1.6],cast:['Spellcast_Shoot',false,1.4],win:['Cheer',true],hit:['Hit_A',false,1.4],ko:['Death_A',false],guard:['Block',true]};
  const [n,loop,sp]=map[act]||map.idle;
  if(f.cur===n)return;kkPlay(f,n,loop,sp||1);
}
function kkDispose(f){for(const g of Object.values(f.groups))g.dispose();f.root.dispose(false,false);if(f.sk)f.sk.dispose();}
