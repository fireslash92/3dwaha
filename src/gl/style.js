// الأسلوب الفني: إضاءة على درجات ناعمة مثل اللوحة المرسومة، وحافة ضوء دافئة حول الشخصيات والأشياء، وخط محيطي رقيق
// (على الإعدادات العالية)، وسماء ذهبية في الصباح وبنفسجية وردية في المغرب
'use strict';

const STYLE={on:true,rimCol:new BABYLON.Color3(1,.86,.62),outline:null,outlineOn:false,sunDir:new BABYLON.Vector3(0,-1,0)};
/* ---------- the banded light and the rim, as one plugin on the shared materials ---------- */
function glToonPlugin(mat,o){
  class ToonPlugin extends BABYLON.MaterialPluginBase{
    constructor(m){super(m,'Toon',210,{TOON:false});this._enable(true);this.o=o;}
    prepareDefines(d){d.TOON=STYLE.on;}
    getClassName(){return 'ToonPlugin';}
    getUniforms(){return {ubo:[{name:'toonAmt',size:1,type:'float'},{name:'rimAmt',size:1,type:'float'},{name:'toonFloor',size:1,type:'float'},{name:'toonWarm',size:1,type:'float'},{name:'rimCol',size:3,type:'vec3'},{name:'toonSun',size:3,type:'vec3'}],
      fragment:'#ifdef TOON\nuniform float toonAmt;uniform float rimAmt;uniform float toonFloor;uniform float toonWarm;uniform vec3 rimCol;uniform vec3 toonSun;\n#endif\n'};}
    bindForSubMesh(ubo){const k=STYLE.on?1:0;ubo.updateFloat('toonAmt',this.o.toon*k);ubo.updateFloat('toonFloor',(this.o.floor||0)*k);ubo.updateFloat('toonWarm',(this.o.warm||0)*k);ubo.updateFloat('rimAmt',this.o.rim*k*(STYLE.rimK??1));ubo.updateColor3('rimCol',STYLE.rimCol);ubo.updateVector3('toonSun',STYLE.sunDir);}
    getCustomCode(type){
      if(type!=='fragment')return null;
      return {
        // the light that reached this point, gathered into three soft bands (shadows included, so their edges read clearly)
        '!#ifdef DIFFUSEFRESNEL':`#ifdef TOON
{float tl=dot(diffuseBase,vec3(0.299,0.587,0.114));float k=tl*3.0;float q=(floor(k)+smoothstep(0.4,0.6,fract(k)))/3.0;
 diffuseBase*=mix(1.0,q/max(tl,0.0001),toonAmt);
 // painters' light: cool violet in the shade, a touch of warmth where the sun falls
 float sh=1.0-smoothstep(0.25,0.75,q);diffuseBase*=mix(vec3(1.04,1.0,0.94),mix(vec3(0.8,0.84,1.1),vec3(0.97,0.84,0.86),toonWarm),sh*toonAmt);
 // a lighter floor for the shade, as in anime colouring (only where asked: the hero)
 diffuseBase=max(diffuseBase,vec3(toonFloor)*mix(vec3(1.0),vec3(0.97,0.84,0.86),toonWarm));}
#endif
#ifdef DIFFUSEFRESNEL`,
        // a warm line of light along the edges facing away from the camera, strongest on the sunny side
        CUSTOM_FRAGMENT_BEFORE_FOG:`#ifdef TOON
{float r=1.0-max(dot(normalW,viewDirectionW),0.0);float lit=0.45+0.55*max(dot(normalW,-toonSun),0.0);
 color.rgb+=rimCol*smoothstep(0.48,0.9,r)*rimAmt*lit;}
#endif
`};
    }
  }
  try{new ToonPlugin(mat);}catch(err){console.warn('toon off',err);}
}

/* ---------- outlines from the depth and normals the ambient-occlusion pass already draws ---------- */
function glOutlineInit(){
  BABYLON.Effect.ShadersStore.inkFragmentShader=`precision highp float;varying vec2 vUV;uniform sampler2D textureSampler;uniform sampler2D depthS;uniform sampler2D normS;uniform vec2 px;uniform float amt;
void main(){vec4 c=texture2D(textureSampler,vUV);float d=texture2D(depthS,vUV).r;vec3 n=texture2D(normS,vUV).rgb;float e=0.0,en=0.0;
  vec2 o[4];o[0]=vec2(px.x,0.0)*1.5;o[1]=vec2(-px.x,0.0)*1.5;o[2]=vec2(0.0,px.y)*1.5;o[3]=vec2(0.0,-px.y)*1.5;
  for(int i=0;i<4;i++){float dn=texture2D(depthS,vUV+o[i]).r;e=max(e,(dn-d)/max(d,0.0001));en=max(en,length(texture2D(normS,vUV+o[i]).rgb-n));}
  float edge=max(smoothstep(0.04,0.12,e),smoothstep(0.4,0.8,en)*0.6)*(1.0-smoothstep(0.25,0.7,d));
  c.rgb=mix(c.rgb,c.rgb*vec3(0.26,0.18,0.14),clamp(edge,0.0,1.0)*amt);gl_FragColor=c;}`;
}
function glOutlineSync(){
  const want=STYLE.on&&lookTier()>1&&!!(LOOK.ssao&&LOOK.aoOn&&GL.scene.geometryBufferRenderer);
  if(want===STYLE.outlineOn)return;STYLE.outlineOn=want;const cam=GL.cam;
  if(want){
    if(!STYLE.outline){const gb=GL.scene.geometryBufferRenderer,pp=new BABYLON.PostProcess('ink','ink',['px','amt'],['depthS','normS'],1,null,BABYLON.Texture.BILINEAR_SAMPLINGMODE,GL.engine,false);
      pp.onApply=fx=>{const t=gb.getGBuffer().textures;fx.setTexture('depthS',t[0]);fx.setTexture('normS',t[1]);fx.setFloat2('px',1/pp.width,1/pp.height);fx.setFloat('amt',1.0);};STYLE.outline=pp;}
    cam.attachPostProcess(STYLE.outline);
  }else if(STYLE.outline)cam.detachPostProcess(STYLE.outline);
}

/* ---------- per frame: the rim takes the colour of the hour ---------- */
function glStyleTick(){
  const n=Math.min(1,nightAmount()),du=duskAmount();
  STYLE.rimCol.set(mix(mix(1,1,du),.55,n),mix(mix(.86,.62,du),.66,n),mix(mix(.62,.42,du),.95,n));
  STYLE.rimK=scene.interior?.5:1;
  if(GL.sun)STYLE.sunDir.copyFrom(GL.sun.direction);
  glOutlineSync();
}
// switching the art style recompiles the shared materials once
function glStyleSet(){const on=OPT.art!=='plain';if(on===STYLE.on)return;STYLE.on=on;for(const m of GL.scene.materials)if(m.markAsDirty)m.markAsDirty(BABYLON.Material.AllDirtyFlag);}
function glStyleInit(){
  STYLE.on=OPT.art!=='plain';
  glSurface(GL.mats.solid,{amt:1});
  glSeeThrough(GL.mats.solid);
  glToonPlugin(GL.mats.solid,{toon:.82,rim:.3});
  glToonPlugin(GL.mats.people,{toon:.85,rim:.85});
  glOutlineInit();
  GL.scene.onBeforeRenderObservable.add(()=>{try{glStyleTick();}catch(_){}});
}
// the ground of each scene is a new material: it gets the bands too, gently, so shadows on it read crisply
function glToonGround(m,out,pale){if(out)glSurface(m,{amt:pale?.3:.8,warm:pale?0:1,ground:true});glToonPlugin(m,{toon:.6,rim:0});}
