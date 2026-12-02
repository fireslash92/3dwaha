// the game engine as a studio: only Nasser, grey backdrop, neutral light, held still (head straight, eyes ahead), camera turned round him
(()=>{const G=__game;G.setChapter(true);state='play';P.clock=2*1440+12*60;P.eq.body='tunic';P.eq.head=null;hero.dir='down';hero.moving=false;
 const grey=[.56,.59,.65];
 document.querySelectorAll('body *').forEach(e=>{if(e!==GL.engine.getRenderingCanvas()&&!e.contains(GL.engine.getRenderingCanvas()))e.style.visibility='hidden'});
 const orig=glCamera;glCamera=function(dt){orig(dt);const v=window.__vw;if(!v||!RIG.inst)return;const cam=GL.cam,I=RIG.inst;
   for(const m of I.root.getChildMeshes(false))m.layerMask=0x10000000;cam.layerMask=0x10000000;
   const a=v.a*Math.PI/180,D=1400,cx=hero.x,cz=-hero.y,cy=33*1.06;cam.mode=BABYLON.Camera.PERSPECTIVE_CAMERA;cam.fov=2*Math.atan(19/D);cam.maxZ=6000;
   cam.position.set(cx+Math.sin(a)*D,cy,cz-Math.cos(a)*D);cam.setTarget(V3(cx,cy,cz));
   // where the top of the hair and the chin land on screen, to scale the shots to the reference's head
   const w=GL.engine.getRenderWidth(),h=GL.engine.getRenderHeight(),vp=cam.viewport.toGlobal(w,h),M=BABYLON.Matrix.Identity(),T=cam.getTransformationMatrix();
   const pr=y=>BABYLON.Vector3.Project(V3(cx,y*1.06,cz),M,T,vp).y;window.__headPx=[pr(43.54),pr(24.9),w,h];};
 GL.scene.onBeforeRenderObservable.add(()=>{if(!window.__vw)return;const s=GL.scene;if(LOOK.ssao&&!window.__aoOff){window.__aoOff=1;try{s.postProcessRenderPipelineManager.detachCamerasFromRenderPipeline("ssao",GL.cam);}catch(_){}LOOK.aoOn=false;LOOK.ssao=null;}   // neutral light: no screen-space shading
  
   s.fogMode=0;s.clearColor.set(grey[0],grey[1],grey[2],1);
   GL.sun.intensity=.75;GL.sun.diffuse.set(1,1,1);GL.sun.specular.set(.6,.6,.6);
   GL.hemi.intensity=.75;GL.hemi.diffuse.set(1,1,1);GL.hemi.groundColor.set(.62,.62,.64);
   if(W3.lantern)W3.lantern.setEnabled(false);
   // held at the first frame of the idle (breath at rest, head level), no walk, no head turn
   const I=RIG.inst;if(I){for(const g of Object.values(I.anim)){g.pause();g.goToFrame(0);}I.anim.walk&&I.anim.walk.setWeightForAllAnimatables(0);I.anim.idle&&I.anim.idle.setWeightForAllAnimatables(1);
     I.look=0;I.blinkAt=1e9;if(I.faceTex){I.faceTex.uOffset=0;I.faceTex.vOffset=0;}}
   RIG.tilt=0;hero.dir='down';hero.moving=false;});
 return 1;})()
