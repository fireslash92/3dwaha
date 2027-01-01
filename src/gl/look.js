// الصورة الاحترافية: معالجة سينمائية للألوان، توهّج، تنعيم الحواف، ظلّ الزوايا، قبة سماء حسب الوقت، ريح تحرّك الأشجار، وماء متحرك
'use strict';

/* =========================================================
   QUALITY TIERS
   saver: no post-processing, no wind on shadows · auto/high: full look (ambient occlusion only on strong desktops)
   ========================================================= */
const LOOK={pipe:null,ssao:null,sky:null,skyMat:null,wind:[],water:[],waterTex:null,tier:-1,t:0};
const lookTier=()=>OPT.quality==='saver'?0:(GL.coarse||OPT.quality==='auto'&&typeof AUTOQ!=='undefined'&&AUTOQ.lv>=2)?1:2;
function glLookInit(){
  if(!GL.ok)return;
  glWindPlugin(GL.mats.solid);
  glSkyInit();
  glLookTier(true);
  let last=performance.now();
  GL.scene.onBeforeRenderObservable.add(()=>{const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;glLookTick(dt);});
}
// draws the scene. When the tier changes, the screen effects are compiled anew, and a frame drawn before they are ready comes out empty:
// the picture already on the screen stays until they are (a second at the most)
function glDraw(){
  glLookTier(false);if(typeof glOutlineSync==='function')glOutlineSync();
  if(LOOK.hold){const ok=GL.cam._postProcesses.every(p=>!p||p.isReady());if(!ok&&performance.now()<LOOK.hold)return;LOOK.hold=0;}
  GL.scene.render();
}
function glLookTier(force){
  const t=lookTier();if(t===LOOK.tier&&!force)return;LOOK.tier=t;LOOK.hold=performance.now()+1000;
  const s=GL.scene,cam=GL.cam,ip=s.imageProcessingConfiguration;
  // built once; afterwards only switched on and off, so nothing is torn down mid-frame
  if(!LOOK.built){LOOK.built=true;
    ip.toneMappingEnabled=true;ip.toneMappingType=BABYLON.ImageProcessingConfiguration.TONEMAPPING_ACES;ip.exposure=1.12;ip.contrast=1.16;
    try{
      const hdr=!!(GL.engine.getCaps().textureHalfFloatRender);
      const p=new BABYLON.DefaultRenderingPipeline('look',hdr,s,[cam]);
      p.imageProcessingEnabled=true;const pi=p.imageProcessing;pi.toneMappingEnabled=true;pi.toneMappingType=BABYLON.ImageProcessingConfiguration.TONEMAPPING_ACES;pi.exposure=1.12;pi.contrast=1.16;
      pi.colorCurvesEnabled=true;const cc=new BABYLON.ColorCurves();cc.globalSaturation=20;cc.highlightsSaturation=6;cc.shadowsHue=30;cc.shadowsDensity=12;cc.shadowsSaturation=20;pi.colorCurves=cc;
      pi.vignetteEnabled=true;pi.vignetteWeight=1.4;pi.vignetteStretch=.4;pi.vignetteColor=new BABYLON.Color4(.16,.08,.02,0);
      p.bloomThreshold=.78;p.bloomScale=.5;p.bloomKernel=40;
      if(p.sharpen)p.sharpen.edgeAmount=.18;
      LOOK.pipe=p;
      if(!GL.coarse&&GL.engine.webGLVersion>1&&BABYLON.SSAO2RenderingPipeline.IsSupported){
        const ao=new BABYLON.SSAO2RenderingPipeline('ssao',s,{ssaoRatio:.5,blurRatio:.5},[cam],true);
        ao.radius=26;ao.totalStrength=1.05;ao.base=.12;ao.samples=12;ao.maxZ=2400;ao.minZAspect=.2;ao.expensiveBlur=false;
        LOOK.ssao=ao;LOOK.aoOn=true;
      }
    }catch(err){console.warn('look pipeline off',err);LOOK.pipe=null;}
  }
  const p=LOOK.pipe;
  if(p){p.fxaaEnabled=t>0;p.bloomEnabled=t>0;p.bloomWeight=t>1?.42:.32;p.sharpenEnabled=t>1;p.imageProcessing.vignetteEnabled=t>0;}
  if(LOOK.ssao){const want=t>1;if(want!==LOOK.aoOn){LOOK.aoOn=want;const m=s.postProcessRenderPipelineManager;try{want?m.attachCamerasToRenderPipeline('ssao',cam):m.detachCamerasFromRenderPipeline('ssao',cam);}catch(_){}}}
}

/* =========================================================
   WIND: crowns of trees, palm fronds and bushes sway. Geometry marks how much each vertex may move
   in the alpha of its colour (1 = still, 0 = free), so one material serves every scene.
   ========================================================= */
function glWindPlugin(mat){
  class WindPlugin extends BABYLON.MaterialPluginBase{
    constructor(m){super(m,'Wind',200,{WIND:false});this._enable(true);}
    prepareDefines(d){d.WIND=true;}
    getClassName(){return 'WindPlugin';}
    getUniforms(){return {ubo:[{name:'windT',size:1,type:'float'}],vertex:'#ifdef WIND\nuniform float windT;\n#endif\n'};}
    bindForSubMesh(ubo){ubo.updateFloat('windT',LOOK.t);}
    getCustomCode(type){
      if(type!=='vertex')return null;
      return {CUSTOM_VERTEX_UPDATE_POSITION:`
#if defined(WIND) && defined(VERTEXCOLOR)
  float ww=1.0-color.a;
  if(ww>0.002){
    float ph=positionUpdated.x*0.011+positionUpdated.z*0.013;
    float gust=0.65+0.35*sin(windT*0.37+ph*0.2);
    positionUpdated.x+=(sin(windT*1.55+ph)*2.4+sin(windT*3.9+ph*2.3)*0.6)*ww*gust;
    positionUpdated.z+=cos(windT*1.21+ph*1.3)*1.3*ww*gust;
    positionUpdated.y+=sin(windT*2.6+ph*1.7)*0.35*ww;
  }
#endif
`};
    }
  }
  try{new WindPlugin(mat);}catch(err){console.warn('wind off',err);}
}
// how freely a vertex may sway: 0 near the ground, up to 1 high in the crown
const swayOf=(y,top)=>Math.max(0,Math.min(1,(y-top*.28)/(top*.72)));

/* =========================================================
   SKY: a dome coloured by the hour, with a soft sun glow, and stars at night.
   The horizon matches the fog, so the far ground melts into the sky.
   ========================================================= */
function glSkyInit(){
  const s=GL.scene;
  BABYLON.Effect.ShadersStore.skyVertexShader=`precision highp float;attribute vec3 position;uniform mat4 worldViewProjection;varying vec3 vDir;
void main(){vDir=position;gl_Position=worldViewProjection*vec4(position,1.0);gl_Position.z=gl_Position.w*0.9999;}`;
  BABYLON.Effect.ShadersStore.skyFragmentShader=`precision highp float;varying vec3 vDir;uniform vec3 zenith;uniform vec3 horizon;uniform vec3 sunDir;uniform vec3 sunCol;uniform float night;uniform float t;uniform float dusk;uniform float gold;
float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
void main(){vec3 d=normalize(vDir);float up=clamp(d.y,0.0,1.0);
  vec3 c=mix(horizon,zenith,pow(up,0.55));
  // a band low over the horizon: rose and violet at sunset, gold in the morning
  float band=smoothstep(0.0,0.06,up)*(1.0-smoothstep(0.06,0.42,up));
  c=mix(c,vec3(0.88,0.44,0.56),band*dusk*0.55);c=mix(c,vec3(0.5,0.34,0.62),smoothstep(0.25,0.55,up)*(1.0-up)*dusk*0.35);
  c+=vec3(1.0,0.74,0.34)*band*gold*0.32;
  float sd=max(dot(d,normalize(-sunDir)),0.0);c+=sunCol*(smoothstep(0.9993,0.9996,sd)*1.6+pow(sd,180.0)*1.6+pow(sd,10.0)*0.3)*(1.0-night*0.85);
  if(night>0.05&&d.y>0.02){vec3 q=floor(d*420.0);float s=step(0.9975,h(q));float tw=0.6+0.4*sin(t*3.0+h(q+1.0)*40.0);c+=vec3(1.0,0.97,0.9)*s*tw*night*smoothstep(0.02,0.25,d.y);}
  // a faint band of thin cloud
  float cl=smoothstep(0.55,0.95,sin(d.x*5.0+t*0.02)*sin(d.z*6.0-t*0.015)*0.5+0.5)*smoothstep(0.05,0.35,up)*(1.0-up);
  c=mix(c,mix(horizon,vec3(1.0),0.6)*(1.0-night*0.7),cl*0.35);
  gl_FragColor=vec4(c,1.0);}`;
  const m=new BABYLON.ShaderMaterial('sky',s,{vertex:'sky',fragment:'sky'},{attributes:['position'],uniforms:['worldViewProjection','zenith','horizon','sunDir','sunCol','night','t','dusk','gold']});
  m.backFaceCulling=false;m.disableDepthWrite=true;m.fogEnabled=false;
  const dome=MB().CreateSphere('skydome',{diameter:9000,segments:24,sideOrientation:BABYLON.Mesh.BACKSIDE},s);dome.material=m;dome.infiniteDistance=true;dome.isPickable=false;dome.applyFog=false;dome.alwaysSelectAsActiveMesh=true;
  LOOK.sky=dome;LOOK.skyMat=m;
}
// called after each scene sets its light: colours follow the clear colour the scene chose
function glSkyTick(){
  if(!LOOK.skyMat)return;
  const s=GL.scene,cc=s.clearColor,inside=scene.interior&&!B&&!RACE&&!DIVE&&!BULL&&!TILA_G&&!FALC;
  LOOK.sky.setEnabled(!inside);
  const n=scene.dark?1:Math.min(1,nightAmount()),du=duskAmount(),hz=new BABYLON.Color3(cc.r,cc.g,cc.b);
  const zen=new BABYLON.Color3(mix(mix(.36,.62,du),.03,n),mix(mix(.6,.46,du),.05,n),mix(mix(.92,.56,du),.16,n));
  LOOK.skyMat.setColor3('horizon',hz);LOOK.skyMat.setColor3('zenith',scene.dark?hz.scale(.5):zen);
  LOOK.skyMat.setVector3('sunDir',GL.sun.direction);LOOK.skyMat.setColor3('sunCol',new BABYLON.Color3(1,mix(.92,.58,du),mix(.78,.34,du)));
  LOOK.skyMat.setFloat('night',n);LOOK.skyMat.setFloat('t',LOOK.t);
  const h=hourNow();LOOK.skyMat.setFloat('dusk',h>12?du:0);LOOK.skyMat.setFloat('gold',h>5.2&&h<8.6?Math.sin((h-5.2)/3.4*Math.PI):0);
}

/* =========================================================
   WATER: the falaj, the sea, ponds and the spring get a moving, glinting surface over the painted water
   ========================================================= */
function waterTexture(){
  if(LOOK.waterTex)return LOOK.waterTex;
  // a tiling normal map of soft ripples, drawn once
  const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),img=g.createImageData(N,N),R=mulberry(99),waves=[];
  for(let i=0;i<9;i++)waves.push([(1+((R()*4)|0))*(R()<.5?-1:1),(1+((R()*4)|0))*(R()<.5?-1:1),R()*TAU,.4+R()*.6]);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let dx=0,dy=0;for(const [a,b,p,w] of waves){const k=(a*x+b*y)/N*TAU+p,c=Math.cos(k)*w;dx+=c*a;dy+=c*b;}
    const nx=-dx*.06,ny=-dy*.06,l=Math.hypot(nx,ny,1),o=(y*N+x)*4;img.data[o]=(nx/l*.5+.5)*255;img.data[o+1]=(ny/l*.5+.5)*255;img.data[o+2]=(1/l*.5+.5)*255;img.data[o+3]=255;}
  g.putImageData(img,0,0);
  return LOOK.waterTex=cv;
}
// each water surface gets its own texture from the shared ripple picture (a copied dynamic texture never becomes ready)
function rippleTex(scale){const t=new BABYLON.DynamicTexture('ripples',waterTexture(),GL.scene,true);t.update(false);t.wrapU=t.wrapV=BABYLON.Texture.WRAP_ADDRESSMODE;t.uScale=t.vScale=scale;return t;}
function waterMat(col,alpha,scale){
  const s=GL.scene,m=new BABYLON.StandardMaterial('water',s),tx=rippleTex(scale);
  m.bumpTexture=tx;m.bumpTexture.level=.4;
  m.diffuseColor=col3(col);m.emissiveColor=col3(col).scale(.42);m.specularColor=new BABYLON.Color3(.75,.72,.66);m.specularPower=160;m.alpha=alpha;m.backFaceCulling=false;
  if(typeof skyReflect==='function')skyReflect(m,.55,[.12,1.8]);
  GL.ownMats.push(m);LOOK.water.push({m,tx,sp:.008+Math.random()*.006});return m;
}
function glWater(sc){
  const add=(mesh)=>{mesh.receiveShadows=true;W3.own.push(mesh);};
  if(sc.id==='village'){const F=MAP.falaj,m=waterMat('#4f9fb8',.62,.6);
    const q=MB().CreateGround('falaj',{width:F.w-8,height:F.h-4},GL.scene);q.position.set(F.x+F.w/2,1.2,-(F.y+F.h/2));q.material=m;add(q);
    q.setEnabled(!dryVillage());W3.dyn.push({m:q,vis:()=>!dryVillage()});}
  if(sc.area){const cfg=sc.area;
    if(cfg.sea){const m=waterMat('#1f6f8f',.55,3);const q=MB().CreateGround('sea',{width:sc.W+3000,height:cfg.sea+1400},GL.scene);q.position.set(sc.W/2,1,-(cfg.sea-(cfg.sea+1400)/2));q.material=m;add(q);}
    if(cfg.river)glRiver(sc,add);
    (cfg.ponds||[]).forEach(p=>{const B0=BIOMES[sc.biome],m=waterMat(B0.water?B0.water[0]:'#6fa8c0',.55,.4);const d=MB().CreateDisc('pond',{radius:1,tessellation:32},GL.scene);d.rotation.x=Math.PI/2;d.scaling.set(p.rx*.94,p.ry*.94,1);d.position.set(p.x,1.1,-p.y);d.material=m;add(d);});
  }
  if(sc.wadi){const s=WADI.spring,m=waterMat('#4f9fb8',.6,.5);
    const d=MB().CreateDisc('spring',{radius:1,tessellation:32},GL.scene);d.rotation.x=Math.PI/2;d.scaling.set(40,21,1);d.position.set(s.x,1.1,-(s.y-2));d.material=m;add(d);
    const c=MB().CreateGround('stream',{width:s.x-30,height:12},GL.scene);c.position.set((s.x-30)/2,1.1,-150);c.material=waterMat('#3d84a0',.6,.5);add(c);
    W3.dyn.push({m:d,vis:()=>!!P.flags.gates});W3.dyn.push({m:c,vis:()=>!!P.flags.gates});}
  if(typeof glWaterFx==='function')try{glWaterFx(sc);}catch(err){console.warn('water fx',err);}
}
function glWaterTick(dt){for(const w of LOOK.water){w.tx.uOffset+=w.sp*dt*6;w.tx.vOffset+=w.sp*dt*3.6;}}

/* ---------- each frame ---------- */
function glLookTick(dt){LOOK.t+=dt;glLookTier(false);glSkyTick();glWaterTick(dt);}
