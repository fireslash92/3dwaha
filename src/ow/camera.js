// الكاميرا خلف ناصر: تدور باللمس والفأرة، وتقترب إذا اعترضها جبل أو جدار، ومعها الشمس والظل والضباب
'use strict';

const CAMR={yaw:0,pitch:.27,dist:150,d:150,x:576,y:640,h:0,touch:9,shake:0,snap:true,zoom:1,ph:0};
function shakeCam(v){if(OPT.shake!=='off')CAMR.shake=Math.max(CAMR.shake,v);}
function camTurn(dx,dy){CAMR.yaw+=dx*OPT.sens;CAMR.pitch=clamp(CAMR.pitch+dy*OPT.sens,-.22,1.15);CAMR.touch=0;}
// the camera's own forward and right on the map (x east, y south)
const camF=()=>[Math.sin(CAMR.yaw),-Math.cos(CAMR.yaw)],camR=()=>[Math.cos(CAMR.yaw),Math.sin(CAMR.yaw)];
// leaves and trunks right in front of the lens melt away, so a branch never fills the screen
function nearFade(mat){
  class NearPlugin extends BABYLON.MaterialPluginBase{
    constructor(m){super(m,'Near',240,{NEARF:false});this._enable(true);}
    prepareDefines(d){d.NEARF=true;}
    getClassName(){return 'NearPlugin';}
    getCustomCode(type){return type!=='fragment'?null:{CUSTOM_FRAGMENT_MAIN_BEGIN:`#ifdef NEARF
{float nd=length(vPositionW-vEyePosition.xyz);if(nd<92.0){float nn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(0.06711056,0.00583715))));if(nn>smoothstep(38.0,92.0,nd))discard;}}
#endif
`};}
  }
  try{new NearPlugin(mat);}catch(err){console.warn('near fade off',err);}
}
function lightInit(){
  const s=GL.scene;s.clearColor=new BABYLON.Color4(.72,.86,.95,1);s.fogMode=BABYLON.Scene.FOGMODE_LINEAR;s.fogColor=new BABYLON.Color3(.72,.86,.95);s.fogStart=700;s.fogEnd=4300;
  GL.sun.direction.set(.46,-1,.42).normalize();GL.sun.intensity=1.12;GL.sun.diffuse=new BABYLON.Color3(1,.95,.84);
  GL.hemi.intensity=.56;GL.hemi.diffuse=new BABYLON.Color3(.93,.96,1);GL.hemi.groundColor=new BABYLON.Color3(.62,.56,.46);GL.sg.darkness=.2;
  if(LOOK.ssao){try{s.postProcessRenderPipelineManager.detachCamerasFromRenderPipeline('ssao',GL.cam);s.postProcessRenderPipelineManager.removePipeline('ssao');LOOK.ssao.dispose(true);}catch(_){}LOOK.ssao=null;LOOK.aoOn=false;}
  if(LOOK.pipe){const q=LOOK.pipe.imageProcessing;q.exposure=1.3;q.contrast=1.06;q.vignetteWeight=.7;}const iq=s.imageProcessingConfiguration;iq.exposure=1.3;iq.contrast=1.06;
  nearFade(GL.mats.solid);nearFade(leafMat());
  GL.cam.minZ=5;GL.cam.maxZ=9000;GL.cam.rotationQuaternion=null;
}
function shadowBox(){
  const R=GL.coarse?500:680,u=GL.sun,d=u.direction,st=16,x=Math.round(H.x/st)*st,y=Math.round(H.y/st)*st,h=Math.round(H.h/st)*st;
  u.orthoLeft=-R;u.orthoRight=R;u.orthoTop=R;u.orthoBottom=-R;u.position.set(x-d.x*1500,h-d.y*1500,-y-d.z*1500);u.shadowMinZ=400;u.shadowMaxZ=2600;
}
// how far back the camera may stand before something is in its way
function camClear(px,py,ph,dx,dy,dh,want){
  for(let s=16;s<=want;s+=9){const x=px+dx*s,y=py+dy*s,h=ph+dh*s;if(h<heightAt(x,y)+9)return Math.max(26,s-12);
    for(const o of solidsAt(x,y))if(o.wall&&h<o.base+o.top+4&&(o.w?x>o.x-7&&x<o.x+o.w+7&&y>o.y-7&&y<o.y+o.h+7:Math.hypot(x-o.x,y-o.y)<o.r+7))return Math.max(26,s-12);}
  return want;
}
// in the clearing it stays this side of the trees, so no branch hides the guardian
function rimIn(x,y,bx,by){const c=OW.clearing,l=Math.hypot(bx,by)||1,px=x-c.x,py=y-c.y,b=(px*bx+py*by)/l,R=BOSS.R+22;return (-b+Math.sqrt(Math.max(0,b*b-(px*px+py*py-R*R))))/l;}
function camStep(dt){
  const C=CAMR,port=view.h>view.w,cam=GL.cam;C.touch+=dt;
  cam.fov=port?1.02:.88;let want=(port?186:158)*C.zoom*(BOSS.on?port?1.55:1.5:H.fight?1.1:1);C.bs=(C.bs||0)+((BOSS.on?1:0)-(C.bs||0))*Math.min(1,dt*2);
  // left alone, it drifts round behind him as he runs
  if(C.touch>1.6&&!MOUSE.lock&&H.speed>60&&!H.act&&H.down<=0){const [fx,fy]=fwdOf(H.yaw),a=angDiff(Math.atan2(fx,-fy),C.yaw);if(Math.abs(a)<2.5)C.yaw+=a*Math.min(1,dt*.95)*Math.min(1,(C.touch-1.6)*1.5);C.pitch+=(.27-C.pitch)*Math.min(1,dt*.5);}
  const k=C.snap?1:1-Math.exp(-dt*13),kh=C.snap?1:1-Math.exp(-dt*(H.air?6:10));C.x+=(H.x-C.x)*k;C.y+=(H.y-C.y)*k;C.h+=(H.h-C.h)*kh;
  const [fx,fy]=camF(),cp=Math.cos(C.pitch),sp=Math.sin(C.pitch),th=C.h+40,bx=-fx*cp,by=-fy*cp,q0=BOSS.on?(want=Math.min(want,Math.max(120,rimIn(C.x,C.y,bx,by)))):0,free=camClear(C.x,C.y,th,bx,by,sp,want);
  C.d+=(free-C.d)*(C.snap||free<C.d?Math.min(1,C.snap?1:dt*22):Math.min(1,dt*3));C.snap=false;
  let x=C.x+bx*C.d,y=C.y+by*C.d,h=Math.max(th+sp*C.d,heightAt(C.x+bx*C.d,C.y+by*C.d)+8),sx=0,sy=0;
  if(C.shake>.05){C.ph+=dt*60;sx=Math.sin(C.ph*1.7)*C.shake*.5;sy=Math.cos(C.ph*2.3)*C.shake*.5;C.shake*=Math.exp(-dt*9);}
  cam.position.set(x+sx,h+sy,-y);
  const lh=C.h+36+(port?6:9)+C.bs*16;cam.setTarget(V3(C.x+fx*24+sx,lh+(h+sy-(th+sp*C.d))*.4,-(C.y+fy*24)));
  CINE.see.set(H.x,H.h+26,-H.y,30);GL.tgt.x=H.x;GL.tgt.y=H.y;shadowBox();
}
