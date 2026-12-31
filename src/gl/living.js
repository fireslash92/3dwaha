// عالم حيّ: أهل القرية يصبّون القهوة ويسقون الزرع ويحملون الجرار ويجلسون، وعاصفة رملية حقيقية في الوادي،
// وضباب الخريف يزحف على الأرض، وحشرات مضيئة في الليل، وآثار خطوات ناصر في الرمل والثلج
'use strict';

/* =========================================================
   WHAT EACH VILLAGER IS DOING
   ========================================================= */
const NPC_ACTS={salem:'coffee',ummsaeed:'coffee',mariam:'water',saeed:'jar',rashid:'sit',zuwaina:'sit',sulaiman:'coffee',ummhilal:'sit',musallam:'jar'};
function actProps(kind){
  if(kind==='coffee')return {dallah:protoOf('dallah',()=>[shp(cyl(7,3.4,5.4,12),'#c9a046',0,-1,0),shp(cyl(2.4,4.6,3.2,12),'#d9b45a',0,3.6,0),shp(cyl(2,.6,2.2,8),'#e0c070',0,5.6,0),shp(sph(1.2,6),'#e0c070',0,7,0),
      shp(cyl(7,.9,1.6,6),'#c9a046',0,1.4,-4.6,{r:[-1.05,0,0]}),shp(tor(5,.7,10),'#a8822e',0,1,3.4,{r:[0,Math.PI/2,0]})],false),
    cup:protoOf('finjan',()=>[shp(cyl(2.2,2.8,1.8,10),'#f6f2ea',0,0,0),shp(cyl(.4,2.6,2.6,10),'#6b3a1e',0,1.05,0)],false),
    stream:protoOf('pour',()=>[shp(cyl(6,.5,.5,5),'#a8682e',0,-3,0)],false)};
  if(kind==='water')return {jug:protoOf('jahla',()=>[shp(sph(1,10),'#b8784a',0,0,0,{s:[9,8.6,9]}),shp(cyl(2.6,2.4,3.4,10),'#a8683e',0,5.4,0),shp(tor(3,.6,10),'#8a5232',0,6.8,0)],false),
    stream:protoOf('waterpour',()=>[shp(cyl(10,.8,.5,5),'#8fd0e6',0,-5,0)],false)};
  if(kind==='jar')return {jar:protoOf('jarshoulder',()=>[shp(sph(1,10),'#c08a5a',0,0,0,{s:[12,13.4,12]}),shp(cyl(3,3,4.2,10),'#a8724a',0,7.4,0),shp(tor(3.4,.8,10),'#8a5a38',0,9,0),shp(cyl(1.2,5.4,6,10),'#8a5a38',0,-6.6,0)],false)};
  if(kind==='sit')return {stool:protoOf('stool',()=>[shp(boxm(14,5,12),'#8a5a2e',0,2.5,0),shp(boxm(15,1.6,13),'#a8322a',0,5.6,0),shp(boxm(15,.6,13.4),'#e9c86a',0,6.4,0)],false)};
  return {};
}
function npcAct(f,n,t,moving){
  const kind=NPC_ACTS[n.id];if(!kind)return;
  if(!f.act){f.act=kind;const pr=actProps(kind),mk=(p,parent,x,y,z,mat)=>{const m=protoMesh(p,'actprop',mat||GL.mats.people);m.parent=parent;m.position.set(x,y,z);glCast(m);return m;},metal=typeof glMetal==='function'?glMetal():null;
    if(kind==='coffee'){f.dallah=mk(pr.dallah,f.armL.elbow,0,-7.4,-1.4,metal);f.cup=mk(pr.cup,f.armR.elbow,0,-6.6,-.8);f.pour=mk(pr.stream,f.dallah,0,1.6,-9.4);f.pour.setEnabled(false);}
    if(kind==='water'){f.jug=mk(pr.jug,f.armR.elbow,0,-9,-2);f.pour=mk(pr.stream,f.jug,0,6,-3.6);f.pour.setEnabled(false);}
    if(kind==='jar'){f.jar=mk(pr.jar,f.lift,12.6,29.6,1.2);f.jar.scaling.setAll(.85);f.jar.rotation.z=-.25;}
    if(kind==='sit')f.stool=mk(pr.stool,f.root,0,0,3.6);}
  const seed=n.x*.013,cyc=(t*.24+seed)%1;
  if(kind==='coffee'&&!moving){
    // holding the dallah up and the cup low; every few seconds the dallah tips over the cup
    const pour=cyc>.72&&cyc<.92,k=pour?Math.sin((cyc-.72)/.2*Math.PI):0;
    f.armL.rotation.x=-1.25-k*.35;f.armL.rotation.z=-.18-k*.42;f.armL.elbow.rotation.x=.95-k*.3;
    f.armR.rotation.x=-.85;f.armR.rotation.z=.42;f.armR.elbow.rotation.x=1.25;
    f.dallah.rotation.z=k*1.1;f.pour.setEnabled(k>.55);
  }
  if(kind==='water'&&!moving){
    const pour=cyc>.5&&cyc<.85,k=pour?Math.sin((cyc-.5)/.35*Math.PI):0;
    f.armR.rotation.x=-1.05-k*.15;f.armR.rotation.z=.12;f.armR.elbow.rotation.x=.55;f.armL.rotation.x=-.9;f.armL.rotation.z=-.4;f.armL.elbow.rotation.x=1.1;
    f.jug.rotation.x=-k*1.25;f.pour.setEnabled(k>.6);f.lift.rotation.x=.06+k*.08;
  }
  if(kind==='jar'){f.armR.rotation.x=-2.55;f.armR.rotation.z=.32;f.armR.elbow.rotation.x=1.3;}
  if(kind==='sit'&&!moving){
    f.lift.position.y=-7.2+Math.sin(t*1.6+seed)*.2;f.legL.rotation.x=f.legR.rotation.x=-1.45;f.legL.knee.rotation.x=f.legR.knee.rotation.x=1.35;
    f.armL.rotation.x=f.armR.rotation.x=-.55;f.armL.elbow.rotation.x=f.armR.elbow.rotation.x=.75;f.armL.rotation.z=-.25;f.armR.rotation.z=.25;
    if(f.hem){f.hem.rotation.x=-.75;if(f.hem2)f.hem2.rotation.x=-.55;}
  }
  if(f.stool)f.stool.setEnabled(!moving);
}

/* =========================================================
   WEATHER YOU CAN SEE: blowing sand, creeping fog, fireflies
   ========================================================= */
const LIV={fx:{},prints:[],printMat:null,pi:0,lastStep:-1,lastPos:null};
function livFx(key,make){let o=LIV.fx[key];if(o&&!o.dead)return o;o=make();o.dead=false;LIV.fx[key]=o;W3.own.push({dispose:()=>{o.ps.dispose();o.e.dispose();o.dead=true;}});return o;}
const SANDY=['coast','ruins','canyon','steppe','luban'],GREEN=['lush','swamp','grotto'];
function livWeather(t){
  const inside=!!scene.interior,n=Math.min(1,nightAmount()),tier=lookTier();
  const tg=V3(GL.tgt.x,0,-GL.tgt.y);
  // a sandstorm: dust clouds racing sideways, thick when the sand is up
  const sand=inside?0:(WX.sand||0);
  if(sand>.04||LIV.fx.sand&&!LIV.fx.sand.dead){const o=livFx('sand',()=>{const e=new BABYLON.TransformNode('sandfx',GL.scene);
      return {e,ps:glPuff(e,{n:GL.coarse?90:180,box:260,c1:[.86,.68,.44,.34],c2:[.78,.6,.38,.26],size:[40,90],life:[1.4,2.6],dir:[1,.05,.2],spread:.15,power:[120,220],grav:0,rate:0})};});
    o.e.position.set(tg.x-260,20,tg.z);o.ps.emitRate=sand*(tier>1?140:80);}
  // khareef fog: big soft banks drifting along the ground
  const fog=inside?0:(WX.fog||0);
  if(fog>.05||LIV.fx.fog&&!LIV.fx.fog.dead){const o=livFx('fog',()=>{const e=new BABYLON.TransformNode('fogfx',GL.scene);
      return {e,ps:glPuff(e,{n:GL.coarse?30:60,box:300,c1:[.92,.94,.94,.16],size:[120,220],life:[6,10],dir:[1,0,.3],spread:.3,power:[6,14],grav:0,rate:0})};});
    o.e.position.set(tg.x,14,tg.z);o.ps.emitRate=fog*(tier>1?9:5);}
  // fireflies: warm night, no rain, green places and water
  const green=scene.id==='village'||scene.id==='wadi'||scene.forest||scene.id==='mazraa'||scene.area&&GREEN.includes(scene.biome);
  const ff=!inside&&green&&n>.55&&(WX.rain||0)<.1&&tier>0;
  if(ff||LIV.fx.ff&&!LIV.fx.ff.dead){const o=livFx('ff',()=>{const e=new BABYLON.TransformNode('fireflies',GL.scene);
      const ps=glPuff(e,{tex:'flare',add:true,n:GL.coarse?24:48,box:240,c1:[.85,1,.4,1],size:[6,10],life:[3,5],dir:[0,.2,0],spread:1,power:[2,6],grav:0,rate:0});
      ps.minEmitBox=V3(-240,6,-200);ps.maxEmitBox=V3(240,60,200);ps.addColorGradient(0,new BABYLON.Color4(.85,1,.4,0));ps.addColorGradient(.3,new BABYLON.Color4(.9,1,.45,1));ps.addColorGradient(.5,new BABYLON.Color4(.7,.9,.3,.15));ps.addColorGradient(.7,new BABYLON.Color4(.9,1,.45,1));ps.addColorGradient(1,new BABYLON.Color4(.85,1,.4,0));
      return {e,ps};});
    o.e.position.set(tg.x,0,tg.z);o.ps.emitRate=ff?(n-.5)*(GL.coarse?10:22):0;}
}

/* =========================================================
   FOOTPRINTS: Nasser leaves prints in sand and snow, fading after a while
   ========================================================= */
function printTex(){const cv=document.createElement('canvas');cv.width=32;cv.height=64;const g=cv.getContext('2d');
  const gr=g.createRadialGradient(16,22,2,16,26,18);gr.addColorStop(0,'rgba(60,40,20,.75)');gr.addColorStop(1,'rgba(60,40,20,0)');g.fillStyle=gr;g.beginPath();g.ellipse(16,24,9,16,0,0,TAU);g.fill();
  g.fillStyle='rgba(60,40,20,.6)';g.beginPath();g.ellipse(16,52,6,8,0,0,TAU);g.fill();
  const t=new BABYLON.DynamicTexture('print',cv,GL.scene,true);t.update();t.hasAlpha=true;return t;}
function livFootprints(t){
  const soft=!scene.interior&&(scene.wadi||scene.area&&(SANDY.includes(scene.biome)||scene.biome==='snow'));
  if(!soft)return;
  if(!LIV.printMat||LIV.printMat.getScene()!==GL.scene){const m=new BABYLON.StandardMaterial('prints',GL.scene);m.diffuseTexture=printTex();m.diffuseTexture.hasAlpha=true;m.useAlphaFromDiffuseTexture=true;
    m.specularColor=BABYLON.Color3.Black();m.disableDepthWrite=true;m.zOffset=-2;m.backFaceCulling=false;LIV.printMat=m;LIV.prints=[];}
  const snow=scene.biome==='snow';LIV.printMat.diffuseColor=snow?new BABYLON.Color3(.62,.7,.8):new BABYLON.Color3(.75,.6,.44);
  const stepNo=Math.floor(hero.phase/Math.PI);
  if(hero.moving&&stepNo!==LIV.lastStep){LIV.lastStep=stepNo;
    const lp=LIV.lastPos||{x:hero.x,y:hero.y},dx=hero.x-lp.x,dy=hero.y-lp.y,ang=Math.hypot(dx,dy)>.5?Math.atan2(dx,-dy):(LIV.ang||0);LIV.ang=ang;
    const side=stepNo%2?1:-1,ox=Math.cos(ang)*3.2*side,oy=Math.sin(ang)*3.2*side;
    let p=LIV.prints[LIV.pi%40];if(!p||p.m.isDisposed()){const m=MB().CreateGround('print',{width:5,height:9},GL.scene);m.material=LIV.printMat;m.isPickable=false;p=LIV.prints[LIV.pi%40]={m,t:0};W3.own.push(m);}
    p.m.position.set(hero.x+ox,.6,-(hero.y+oy));p.m.rotation.y=ang;p.t=t;p.m.setEnabled(true);LIV.pi++;}
  LIV.lastPos={x:hero.x,y:hero.y};
  for(const p of LIV.prints){if(!p||p.m.isDisposed())continue;const age=t-p.t;p.m.visibility=Math.max(0,1-age/12)*.85;if(age>12)p.m.setEnabled(false);}
}
function glLivingInit(){
  GL.scene.onBeforeRenderObservable.add(()=>{try{
    if(GL.scene.activeCamera!==GL.cam||B||RACE||DIVE||BULL||TILA_G||FALC){for(const k in LIV.fx){const o=LIV.fx[k];if(o&&!o.dead)o.ps.emitRate=0;}return;}
    livWeather(time);livFootprints(time);
  }catch(err){(window.__livErr=window.__livErr||[]).push(String(err));}});
}
