(()=>{__game.setChapter(true);state='play';P.clock=2*1440+12*60;
 document.querySelectorAll('body *').forEach(e=>{if(e!==GL.engine.getRenderingCanvas()&&!e.contains(GL.engine.getRenderingCanvas()))e.style.visibility='hidden'});
 const X=hero.x,Y=hero.y;P.eq.body=window.__outfit||'tunic';P.eq.head=window.__outfit?'kumma':null;
 GL.scene.onBeforeRenderObservable.add(()=>{const I=RIG.inst;if(!I)return;RIG.tilt=0;hero.dir='down';hero.moving=false;if(I.anim.idle){I.anim.idle.pause();I.anim.idle.goToFrame(0);}if(I.anim.walk&&I.anim.walk.isPlaying)I.anim.walk.stop();I.blinkAt=1e9;if(I.faceTex){I.faceTex.uOffset=0;I.faceTex.vOffset=0;}
   for(const m of I.root.getChildMeshes(false))m.layerMask=0x10000000;window.__I=I;
   const s=GL.scene;s.fogMode=0;s.clearColor.set(.56,.59,.65,1);GL.sun.intensity=.75;GL.sun.diffuse.set(1,1,1);GL.hemi.intensity=.75;GL.hemi.diffuse.set(1,1,1);GL.hemi.groundColor.set(.62,.62,.64);
   if(LOOK.ssao&&!window.__ao){window.__ao=1;try{s.postProcessRenderPipelineManager.detachCamerasFromRenderPipeline('ssao',GL.cam);}catch(_){}LOOK.aoOn=false;LOOK.ssao=null;}});
 const orig=glCamera;glCamera=function(dt){orig(dt);const v=window.__vw;if(!v)return;const cam=GL.cam;cam.layerMask=0x10000000;const a=v.a*Math.PI/180,D=1400,cx=X,cz=-Y,cy=(window.__cy||23);cam.fov=2*Math.atan((window.__fz||30)/D);cam.maxZ=6000;cam.position.set(cx+Math.sin(a)*D,cy,cz-Math.cos(a)*D);cam.setTarget(V3(cx,cy,cz));};
 return 1;})()
