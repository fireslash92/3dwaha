/* ---------- the small picture in the talk box: a photograph of the speaker's own model ---------- */
// taken once for each speaker, clothes and mood, right after the frame in which they are posed, by a second lens
// that sees only them, in a steady studio light whatever the hour or the weather; then kept
'use strict';
const PORT={rt:null,cam:null,want:null,seen:new Map(),size:256,busy:false};
const portFig=n=>n===TALKERS.hero?RIG.inst:sameOne(n,TALKERS.aisha)&&RIG.slots.follower&&!RIG.slots.follower.root.isDisposed()&&RIG.slots.follower.root.isEnabled()?RIG.slots.follower:RIG.slots['npc_'+n.id];
const portKey=(n,I,mood)=>n.id+'/'+I.key+'/'+(I.look0?JSON.stringify(I.look0):'')+'/'+mood;
// asked by showSpeaker: true when the picture is here or on its way; false leaves the drawn one (old look, stones, springs)
function portraitAsk(n,text){
  PORT.want=null;if(n&&monFace(n))return false;if(!GL.ok||!n||n.portrait||!n.look&&n!==TALKERS.hero)return false;
  // someone whose model is still loading is waited for
  const I=portFig(n),here=I&&!I.root.isDisposed(),key=here?I.key:rigHas('nasser')&&n.look&&rigModelFor(n.look);if(here?!I.fx:!key||!rigHas(key)||!FACES[key])return false;
  const mood=moodOf(text),old=here&&PORT.seen.get(portKey(n,I,mood));if(old){portPut(old);return true;}
  // until this mood's picture is ready, another of the same person stands in for it
  const near=[...PORT.seen].reverse().find(([k])=>k.startsWith(n.id+'/'+key+'/'));if(near)portPut(near[1]);
  PORT.want={n,mood,at:performance.now(),drawn:!!near};return near?true:null;
}
function portPut(c){
  portraitGround();const pc=$('portrait'),px=pc.getContext('2d');px.imageSmoothingQuality='high';px.drawImage(c,0,0,66,66);
}
// the clothes' own colours are painted into the textures a moment after a figure is made: no picture before that
const portReady=I=>I.meshes.every(m=>!m.isEnabled()||!m.material||!/^rig(tex|hat)/.test(m.material.name)||!RIG_SAT[I.key]||/^rig(desat|hat)$/.test((m.material.diffuseTexture||{}).name||''));
// after each frame of the world
function portraitTick(){
  const w=PORT.want;if(!w||PORT.busy)return;if(state!=='dialog'){PORT.want=null;return;}
  const I=portFig(w.n),age=performance.now()-w.at;
  if(!I||I.root.isDisposed()||!I.root.isEnabled()||!portReady(I)){if(age>4000){PORT.want=null;if(!w.drawn)drawPortrait(w.n.face?{portrait:w.n.face}:w.n);}return;}
  const key=portKey(w.n,I,w.mood);let r;
  try{r=portShoot(I,w.mood,age>4000);}catch(err){console.warn('portrait',err);r=null;}
  if(r==='wait')return;   // its shaders are still being built: again next frame
  PORT.want=null;PORT.busy=true;
  Promise.resolve(r).then(b=>{
    if(!b)throw new Error('no pixels');const S=PORT.size,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),im=g.createImageData(S,S),d=im.data;
    for(let y=0;y<S;y++)d.set(b.subarray((S-1-y)*S*4,(S-y)*S*4),y*S*4);portTone(d,RIG_SAT[I.key]?1.2:1.75);g.putImageData(im,0,0);
    PORT.seen.set(key,c);if(PORT.seen.size>48)PORT.seen.delete(PORT.seen.keys().next().value);
    if(state==='dialog'&&speakerShown===w.n&&SPEAK.mood===w.mood)portPut(c);
  }).catch(err=>{console.warn('portrait',err);if(!w.drawn&&state==='dialog'&&speakerShown===w.n)drawPortrait(w.n.face?{portrait:w.n.face}:w.n);}).finally(()=>{PORT.busy=false;});
}
// with the finishing pass on, the figures are drawn in linear light and that pass turns it into the screen's; this lens has no such pass, so it is done here
// (the figures with a painted picture for a skin glow a little by themselves and need far less of it)
function portTone(d,k){
  if(!GL.scene.imageProcessingConfiguration.applyByPostProcess)return;
  const T=Uint8ClampedArray.from({length:256},(_,i)=>255*(i/255)**(1/k));for(let i=0;i<d.length;i+=4){d[i]=T[d[i]];d[i+1]=T[d[i+1]];d[i+2]=T[d[i+2]];}
}
function portShoot(I,mood,force){
  const s=GL.scene,S=PORT.size;
  if(!PORT.rt||PORT.rt.getScene()!==s){
    PORT.cam=new BABYLON.FreeCamera('portrait',V3(0,0,0),s,false);PORT.cam.minZ=20;PORT.cam.maxZ=200;PORT.cam.fov=.27;
    PORT.cam.freezeProjectionMatrix(BABYLON.Matrix.PerspectiveFovLH(.27,1,20,200));   // a square picture, whatever the screen's shape
    const rt=new BABYLON.RenderTargetTexture('portrait',S,s,{generateMipMaps:false,type:0});rt.clearColor=new BABYLON.Color4(0,0,0,0);rt.activeCamera=PORT.cam;rt.samples=4;PORT.rt=rt;}
  // which way the face really points: the head's own forward, through whatever the pose and the turn of the body have done to it
  const head=rigBoneAt(I,'head'),k=I.root.scaling.x,R=I.rest.head,f0=BABYLON.Vector3.Zero();R.Z.rotateByQuaternionToRef(BABYLON.Quaternion.Inverse(R.q),f0);
  const f=BABYLON.Vector3.TransformNormal(f0,I.nodes.head.getWorldMatrix()),fy=Math.atan2(-f.x,-f.z);
  const a=fy+.3,woman=/woman|girl|aisha/.test(I.key),up=(woman?5.2:6.2)*k,D=(woman?70:74)*k;
  const at=head.add(V3(0,up,0)),cam=PORT.cam;cam.position.copyFrom(at.add(V3(-Math.sin(a)*D,3*k,-Math.cos(a)*D)));cam.setTarget(at);
  // the expression in full, whatever this frame's blink or word is doing
  const U=I.fx,keep={a:[...U.a],b:[...U.b],c:[...U.c],v:Object.assign({},U.v),hold:U.hold,on:U.on},vis=I.fxMesh&&I.fxMesh.isVisible;
  U.hold=0;faceStep(U,{mood,side:1},9);U.on=mood!=='calm'&&U.on;if(I.fxMesh)I.fxMesh.isVisible=U.on;
  // studio light: only the values change, never the number of lights or the kind of fog, so no shader is built again
  const L=s.lights.map(l=>[l,l.intensity,l.diffuse.clone(),l.direction&&l.direction.clone(),l.groundColor&&l.groundColor.clone()]),fog=[s.fogStart,s.fogEnd],sd=STYLE.sunDir,rc=STYLE.rimCol;
  const sun=V3(Math.sin(a+.75),-.75,Math.cos(a+.75)).normalize();
  for(const [l] of L){if(l.name==='sun'){l.intensity=.5;l.diffuse.set(1,.96,.9);l.direction=sun;}else if(l.name==='hemi'){l.intensity=.8;l.diffuse.set(1,.98,.95);if(l.groundColor)l.groundColor.set(.62,.56,.52);}else l.intensity=0;}
  s.fogStart=9e4;s.fogEnd=1e5;STYLE.sunDir=sun;STYLE.rimCol=new BABYLON.Color3(.35,.3,.22);
  const rt=PORT.rt;rt.renderList=I.root.getChildMeshes(false).filter(m=>m.isEnabled()&&m.isVisible);
  let ready=true;
  try{s.resetCachedMaterial();ready=force||rt.isReadyForRendering();if(ready)rt.render();}
  finally{
    for(const [l,i,d,dr,gc] of L){l.intensity=i;l.diffuse.copyFrom(d);if(dr)l.direction=dr;if(gc)l.groundColor.copyFrom(gc);}
    s.fogStart=fog[0];s.fogEnd=fog[1];STYLE.sunDir=sd;STYLE.rimCol=rc;Object.assign(U,keep);if(I.fxMesh)I.fxMesh.isVisible=vis;s.resetCachedMaterial();}
  return ready?rt.readPixels():'wait';
}
