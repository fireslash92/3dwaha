// الإضاءة: الماء يعكس السماء بلونها في كل ساعة، والنحاس يلمع، وأشعة شمس مائلة فيها غبار ذهبي وقت الفجر والمغرب،
// وفي الليل يضيء أقرب فانوسين ما حولهما فعلًا: الجدران والناس والأرض، ويرتعش ضوؤهما مع اللهب
'use strict';

const LIGHT={probe:null,probeT:-9,shafts:[],shaftMat:null,motes:null,lamps:[],metal:null};
/* ---------- the sky, caught in a small cube so water and metal can reflect it ---------- */
function glSkyProbe(){
  // its cube goes when a scene's materials are disposed with their textures (water reflects it): then catch the sky afresh
  if(LIGHT.probe&&!LIGHT.probe.cubeTexture.getInternalTexture()){try{LIGHT.probe.dispose();}catch(_){}LIGHT.probe=null;}
  if(LIGHT.probe||!LOOK.sky)return LIGHT.probe;
  try{const p=new BABYLON.ReflectionProbe('skyprobe',64,GL.scene,true);p.renderList.push(LOOK.sky);p.refreshRate=BABYLON.RenderTargetTexture.REFRESHRATE_RENDER_ONCE;
    // shared by the water and all the metal: a material thrown away with its textures must not take it along (the frame would fail on the water, and the game stop)
    p.cubeTexture.dispose=()=>{};LIGHT.probe=p;}catch(err){console.warn('sky probe off',err);}
  return LIGHT.probe;
}
function skyReflect(m,level,fres){
  const p=glSkyProbe();if(!p)return;m.reflectionTexture=p.cubeTexture;m.reflectionTexture.level=level;
  if(fres){const f=new BABYLON.FresnelParameters();f.bias=fres[0];f.power=fres[1];f.leftColor=BABYLON.Color3.White();f.rightColor=BABYLON.Color3.Black();m.reflectionFresnelParameters=f;}
}
// copper, brass and silver: a bright highlight and a little of the sky in it
function glMetal(){
  // rebuilt when the sky (and the cube it is caught in) has been rebuilt with a new scene
  if(LIGHT.metal&&LIGHT.metal.getScene()===GL.scene&&GL.scene.materials.includes(LIGHT.metal)&&(glSkyProbe(),!LIGHT.probe||LIGHT.metal.reflectionTexture===LIGHT.probe.cubeTexture))return LIGHT.metal;
  const m=new BABYLON.StandardMaterial('metal',GL.scene);m.specularColor=new BABYLON.Color3(.9,.78,.6);m.specularPower=48;skyReflect(m,.32,[.25,1.4]);
  if(typeof glToonPlugin==='function')glToonPlugin(m,{toon:.5,rim:.4});return LIGHT.metal=m;
}

/* ---------- shafts of light at dawn and sunset, standing where the trees are, slanting with the sun ---------- */
function shaftTexture(){
  const cv=document.createElement('canvas');cv.width=64;cv.height=256;const g=cv.getContext('2d');
  for(let y=0;y<256;y++){const k=y/255,a=Math.pow(1-k,1.4)*Math.min(1,k*6);const gr=g.createLinearGradient(0,0,64,0);
    gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,`rgba(255,255,255,${a})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,y,64,1);}
  const t=new BABYLON.DynamicTexture('shaft',cv,GL.scene,true);t.update();t.hasAlpha=true;return t;
}
const hash2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
function glShafts(t){
  const inside=!!scene.interior,n=nightAmount(),du=duskAmount(),h=hourNow(),gold=h>5.2&&h<8.6?Math.sin((h-5.2)/3.4*Math.PI):0;
  const k=inside||scene.dark||lookTier()===0?0:Math.max(gold,h>12?du:0)*(1-Math.min(1,(WX.rain||0)*2))*(1-n)*(scene.forest?1.3:1);
  if(k<.04){for(const s of LIGHT.shafts)s.setEnabled(false);if(LIGHT.motes)LIGHT.motes.emitRate=0;return;}
  if(!LIGHT.shaftMat||LIGHT.shaftMat.getScene()!==GL.scene){const m=new BABYLON.StandardMaterial('shaft',GL.scene);m.disableLighting=true;m.emissiveTexture=shaftTexture();m.opacityTexture=m.emissiveTexture;
    m.alphaMode=BABYLON.Engine.ALPHA_ADD;m.disableDepthWrite=true;m.backFaceCulling=false;m.fogEnabled=false;LIGHT.shaftMat=m;LIGHT.shafts=[];}
  const dir=GL.sun.direction.normalize(),toSun=dir.scale(-1);if(toSun.y<.12){toSun.y=.12;toSun.normalize();}
  const col=new BABYLON.Color3(1,mix(.86,.62,du),mix(.6,.38,du));LIGHT.shaftMat.emissiveColor=col;
  // a few shafts in fixed spots of the world near the camera, so they do not swim as you walk
  const C=150,cx=Math.floor(GL.tgt.x/C),cy=Math.floor(GL.tgt.y/C),spots=[];
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const a=cx+i,b=cy+j;if(hash2(a,b)<.42)spots.push([(a+.2+hash2(b,a)*.6)*C,(b+.2+hash2(a+7,b)*.6)*C,hash2(a+3,b+5)]);}
  const cam=GL.cam.position;
  spots.slice(0,9).forEach(([x,y,r],i)=>{
    let s=LIGHT.shafts[i];if(!s||s.isDisposed()){s=MB().CreatePlane('shaft',{width:1,height:1},GL.scene);s.material=LIGHT.shaftMat;s.isPickable=false;LIGHT.shafts[i]=s;W3.own.push(s);}
    const hgt=280+r*180,w=34+r*44,base=V3(x,0,-y),c=base.add(toSun.scale(hgt*.5));
    const ay=toSun,toCam=cam.subtract(c),az=toCam.subtract(ay.scale(BABYLON.Vector3.Dot(toCam,ay))).normalize(),ax=BABYLON.Vector3.Cross(ay,az);
    s.rotation=BABYLON.Vector3.RotationFromAxis(ax,ay,az);s.position.copyFrom(c);s.scaling.set(w,hgt,1);
    s.visibility=k*(.3+.12*Math.sin(t*.35+r*9))*(GL.coarse?.8:1);s.setEnabled(true);});
  for(let i=Math.min(9,spots.length);i<LIGHT.shafts.length;i++)LIGHT.shafts[i].setEnabled(false);
  // golden dust drifting in the light
  if(!LIGHT.motes){const e=new BABYLON.TransformNode('motes',GL.scene);LIGHT.motesAt=e;
    const ps=glPuff(e,{tex:'spark',add:true,n:GL.coarse?40:80,box:170,c1:[1,.86,.55,.75],size:[1.6,3.4],life:[3,6],dir:[0,.2,0],spread:.4,power:[1,3],grav:.6,rate:0});LIGHT.motes=ps;
    W3.own.push({dispose:()=>{ps.dispose();e.dispose();if(LIGHT.motes===ps)LIGHT.motes=null;}});}
  LIGHT.motesAt.position.set(GL.tgt.x,30,-GL.tgt.y);LIGHT.motes.emitRate=k*(GL.coarse?10:22);
}

/* ---------- at night, the two lamps nearest the hero really light what is around them ---------- */
function glLampLights(t){
  const inside=!!scene.interior,n=inside?0:scene.dark?.94:nightAmount(),on=n>.15&&lookTier()>0;
  while(LIGHT.lamps.length<2){const p=new BABYLON.PointLight('lamp',V3(0,40,0),GL.scene);p.diffuse=new BABYLON.Color3(1,.72,.4);p.specular=new BABYLON.Color3(.4,.28,.16);p.setEnabled(false);LIGHT.lamps.push(p);}
  if(!on){for(const p of LIGHT.lamps)p.setEnabled(false);return;}
  const L=sceneLights().slice(0,-1).filter(l=>l[3]>=.7).map(l=>[l,Math.hypot(l[0]-hero.x,l[1]-hero.y)]).sort((a,b)=>a[1]-b[1]);
  LIGHT.lamps.forEach((p,i)=>{const q=L[i];if(!q||q[1]>420){p.setEnabled(false);return;}const [x,y,r]=q[0],f=.86+.1*Math.sin(t*9.3+x)+.05*Math.sin(t*23+y);
    p.setEnabled(true);p.position.set(x,46,-(y+36));p.range=r*2.3;p.intensity=n*.8*f;});
}
function glLightingInit(){
  // room for the sun, the sky light, the hero's lantern, two lamps and a room light
  for(const m of [GL.mats.solid,GL.mats.people])m.maxSimultaneousLights=6;
  GL.scene.onBeforeRenderObservable.add(()=>{try{
    if(LOOK.sky&&LIGHT.probe&&time-LIGHT.probeT>3){LIGHT.probeT=time;LIGHT.probe.cubeTexture.resetRefreshCounter();}
    if(GL.scene.activeCamera===GL.cam&&!B&&!RACE&&!DIVE&&!BULL&&!TILA_G&&!FALC){glShafts(time);glLampLights(time);}
    else{for(const s of LIGHT.shafts)s.setEnabled(false);for(const p of LIGHT.lamps)p.setEnabled(false);if(LIGHT.motes)LIGHT.motes.emitRate=0;}
  }catch(err){(window.__lightErr=window.__lightErr||[]).push(String(err));}});
}
