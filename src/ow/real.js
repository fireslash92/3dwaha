// النسخة الواقعية (الوادي والقرية والغابة): خامات وصخور ممسوحة من Poly Haven (CC0)، وسماء مصوّرة، وضوء شمس دافئ، ونخيل وسمر بألوان الطبيعة.
// تُحمَّل في بناء العيّنة وحده (node tools/build-ow.mjs real)، وتدخل من نقاط OW.real في ملفات الأرض
'use strict';

const REAL={tex:{},mats:{},pr:{},M:33};                                  // Nasser is a boy of about 1.4 m and 46 units: a metre is 33 units
const realAt=(x,y)=>dryAt(x,y)>.42||x>1250&&nearLine(OW.wadi,x,y).d<330;

OW.real={
  async load(say){
    await say('نحمّل صخور الوادي…',9);const S=GL.scene;
    await Promise.all(Object.keys(REAL_TEX).map(k=>new Promise(ok=>{const t=new BABYLON.Texture(REAL_TEX[k],S,false,true,BABYLON.Texture.TRILINEAR_SAMPLINGMODE,ok,()=>{console.warn('real texture unavailable',k);ok();});t.anisotropicFilteringLevel=k==='sky'?1:GL.coarse?4:8;
      t.wrapU=BABYLON.Texture.WRAP_ADDRESSMODE;t.wrapV=k==='sky'?BABYLON.Texture.CLAMP_ADDRESSMODE:BABYLON.Texture.WRAP_ADDRESSMODE;REAL.tex[k]=t;})));
    const raw=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer);};
    for(const k in REAL_MODELS){const m=REAL_MODELS[k],q=m.s/32767*REAL.M;REAL.pr[k]={p:Array.from(raw(m.p,Int16Array),v=>v*q),n:Array.from(raw(m.n,Int8Array),v=>v/127),uv:Array.from(raw(m.u,Uint16Array),v=>v/65535),i:Array.from(raw(m.i,Uint16Array))};if(m.l)REAL.pr[k].lite=Object.assign({},REAL.pr[k],{i:Array.from(raw(m.l,Uint16Array))});}
    this.sky();this.build();
    // his pictures are read as painted (sRGB), as this game's lights expect; every model of this version is asked for after this
    const ob=BABYLON.SceneLoader.OnPluginActivatedObservable;if(ob)ob.add(l=>{if('useSRGBBuffers' in l)l.useSRGBBuffers=false;});
  },
  /* the photographed sky, turned so that its sun stands where the light comes from */
  sky(){
    BABYLON.Effect.ShadersStore.realskyVertexShader='precision highp float;attribute vec3 position;uniform mat4 worldViewProjection;varying vec3 vDir;void main(){vDir=position;gl_Position=worldViewProjection*vec4(position,1.0);gl_Position.z=gl_Position.w*0.9999;}';
    BABYLON.Effect.ShadersStore.realskyFragmentShader=`precision highp float;varying vec3 vDir;uniform sampler2D sky;uniform float turn;uniform vec3 haze;uniform vec3 sun;
void main(){vec3 d=normalize(vDir);float el=asin(clamp(d.y,-1.0,1.0))/3.14159265;float u=atan(d.z,d.x)/6.2831853+turn;
 // one picture without a seam: the smaller of the two gradients picks the mip
 vec2 uv=vec2(fract(u),1.0-clamp((0.5-el)/0.516667,0.0,1.0));vec3 c=texture2D(sky,uv,-6.0).rgb;c=pow(c,vec3(1.3));c=mix(vec3(dot(c,vec3(0.3,0.59,0.11))),c,1.35)*1.05;
 float sd=max(dot(d,sun),0.0);c+=vec3(1.0,0.93,0.8)*(pow(sd,1800.0)*2.0+pow(sd,60.0)*0.28+pow(sd,7.0)*0.16);
 c=mix(haze,c,smoothstep(0.0,0.16,d.y));gl_FragColor=vec4(c,1.0);}`;
    const m=new BABYLON.ShaderMaterial('realsky',GL.scene,{vertex:'realsky',fragment:'realsky'},{attributes:['position'],uniforms:['worldViewProjection','turn','haze','sun'],samplers:['sky']});m.backFaceCulling=false;m.disableDepthWrite=true;m.fogEnabled=false;m.setTexture('sky',REAL.tex.sky);REAL.skyM=m;
    LOOK.sky.material=m;
  },
  light(){
    const s=GL.scene,hz=new BABYLON.Color3(.80,.815,.81),az=.83,el=43*Math.PI/180;                                 // 43 degrees up, as in the picture
    GL.sun.direction.set(Math.cos(az)*Math.cos(el),-Math.sin(el),Math.sin(az)*Math.cos(el));GL.sun.intensity=1.72;GL.sun.diffuse=new BABYLON.Color3(1,.91,.76);
    GL.hemi.intensity=.88;GL.hemi.diffuse=new BABYLON.Color3(.70,.80,1);GL.hemi.groundColor=new BABYLON.Color3(.62,.47,.33);GL.sg.darkness=0;
    s.fogColor=hz;s.clearColor=new BABYLON.Color4(hz.r,hz.g,hz.b,1);s.fogStart=350;s.fogEnd=5200;
    const u0=.6,a=Math.atan2(-GL.sun.direction.z,-GL.sun.direction.x)/TAU;REAL.skyM.setFloat('turn',u0-a);REAL.skyM.setColor3('haze',hz);REAL.skyM.setVector3('sun',GL.sun.direction.scale(-1).normalize());
    if(LOOK.pipe){const q=LOOK.pipe.imageProcessing;q.exposure=1.3;q.contrast=1.13;q.vignetteWeight=.9;if(q.colorCurves){q.colorCurves.globalSaturation=-6;q.colorCurves.highlightsSaturation=0;q.colorCurves.shadowsSaturation=0;q.colorCurves.shadowsDensity=0;}LOOK.pipe.bloomThreshold=.9;}
  },
  /* the ground: gravelly sand where it lies flat, layered cliff where it is steep, both with their own relief */
  land(m){
    m.maxSimultaneousLights=2;const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),im=g.createImageData(N,N);
    for(let j=0,k=0;j<N;j++)for(let i=0;i<N;i++,k+=4){const x=OW.x0+(i+.5)/N*OW.w,y=OW.y0+(j+.5)/N*OW.h,w=nearLine(OW.wadi,x,y);im.data[k]=255*smooth(.3,.62,Math.max(dryAt(x,y),x>1230?1-smooth(190,330,w.d):0,smooth(150,215,heightAt(x,y)))+fbm(x/90,y/90)*.12);im.data[k+1]=255*(x>1400?1-smooth(16,46,Math.abs(y-w.y-58-16*Math.sin(x/120))):0);im.data[k+2]=255*clamp(smooth(-180,-520,y+fbm(x/70,y/70+9)*160)*(1-smooth(1150,1560,x)),0,1);im.data[k+3]=255;}
    g.putImageData(im,0,0);const mk=new BABYLON.DynamicTexture('realmask',cv,GL.scene,false);mk.wrapU=mk.wrapV=BABYLON.Texture.CLAMP_ADDRESSMODE;mk.update(true);REAL.mask=mk;
    class RealLand extends BABYLON.MaterialPluginBase{
      constructor(q){super(q,'RealLand',190,{REALLAND:false});this._enable(true);}
      prepareDefines(d){d.REALLAND=true;}
      getClassName(){return 'RealLand';}
      getSamplers(s){s.push('rMask','rSand','rSandN','rRock','rRockN','rGrass','rFloor','rStone');}
      getActiveTextures(a){a.push(mk,REAL.tex.sand,REAL.tex.sandN,REAL.tex.rock,REAL.tex.rockN,REAL.tex.grass,REAL.tex.floor,REAL.tex.stone);}
      bindForSubMesh(u){u.setTexture('rMask',mk);u.setTexture('rSand',REAL.tex.sand);u.setTexture('rSandN',REAL.tex.sandN);u.setTexture('rRock',REAL.tex.rock);u.setTexture('rRockN',REAL.tex.rockN);u.setTexture('rGrass',REAL.tex.grass);u.setTexture('rFloor',REAL.tex.floor);u.setTexture('rStone',REAL.tex.stone);}
      getCustomCode(type){return type!=='fragment'?null:{CUSTOM_FRAGMENT_DEFINITIONS:'#ifdef REALLAND\nuniform sampler2D rMask;uniform sampler2D rSand;uniform sampler2D rSandN;uniform sampler2D rRock;uniform sampler2D rRockN;uniform sampler2D rGrass;uniform sampler2D rFloor;uniform sampler2D rStone;\n#endif\n',
        CUSTOM_FRAGMENT_UPDATE_DIFFUSE:`#ifdef REALLAND
{vec3 P=vPositionW,G=normalW;vec2 mu=vec2((P.x-(${OW.x0}.0))/${OW.w}.0,1.0-(-P.z-(${OW.y0}.0))/${OW.h}.0);vec4 mk=texture2D(rMask,mu);
 vec3 paint=baseColor.rgb;float far=length(vEyePosition.xyz-P);
 // sand, twice at different sizes so that the tiles do not show
 vec2 a=P.xz*0.0105,b=mat2(0.8,0.6,-0.6,0.8)*P.xz*0.0023;vec3 s1=texture2D(rSand,a).rgb,s2=texture2D(rSand,b).rgb;
 vec3 sand=mix(s1,s2,smoothstep(250.0,1300.0,far)*0.7)*(0.55+0.9*dot(s2,vec3(0.5)))*vec3(1.34,1.33,1.28);
 float patchy=texture2D(rSand,P.xz*0.00047).g;sand*=0.72+patchy*0.62;
 sand=mix(sand,sand*vec3(0.58,0.55,0.5),mk.g*0.75);
 vec2 sn=(texture2D(rSandN,a).xy-0.5)*1.5*(1.0-smoothstep(200.0,900.0,far));
 // the cliff, laid on from the two sides it can face; its layers bend a little along the wall
 float w=abs(G.x)/(abs(G.x)+abs(G.z)+0.0001);w=smoothstep(0.35,0.65,w);float by=P.y*0.0052+sin(P.x*0.0021+P.z*0.0017)*0.12;
 vec2 ca=vec2(P.z*0.0052,by),cb=vec2(P.x*0.0052,by);vec3 r1=mix(texture2D(rRock,cb).rgb,texture2D(rRock,ca).rgb,w),r2=mix(texture2D(rRock,cb*0.29+0.37).rgb,texture2D(rRock,ca*0.29+0.37).rgb,w);
 vec3 rock=mix(r1,r2,0.35+0.35*smoothstep(400.0,1800.0,far));rock=mix(vec3(dot(rock,vec3(0.36,0.5,0.14))),rock,0.62)*vec3(1.36,1.30,1.24);
 vec3 rn=mix(texture2D(rRockN,cb).xyz,texture2D(rRockN,ca).xyz,w)-0.5;
 float hgt=dot(r1,vec3(0.33)),st=smoothstep(0.40,0.62,(1.0-G.y)*1.55+(hgt-0.35)*0.35);
 vec3 c=mix(sand,rock,st);vec3 nn=G+vec3(sn.x,0.0,sn.y)*(1.0-st);
 vec3 sideN=w>0.5?vec3(0.0,rn.y,rn.x):vec3(rn.x,rn.y,0.0);nn+=sideN*1.9*st*(1.0-smoothstep(700.0,2600.0,far)*0.6);
 // the oasis and the forest: thin grass, fallen needles under the trees, trodden earth where the painting shows a path
 vec2 ga=P.xz*0.0125,gb=mat2(0.6,0.8,-0.8,0.6)*P.xz*0.0021;vec3 g1=texture2D(rGrass,ga).rgb,g2=texture2D(rGrass,gb).rgb;
 vec3 gr=mix(g1,g2,0.3+0.5*smoothstep(250.0,1300.0,far))*(0.5+1.05*dot(g2,vec3(0.4)))*vec3(0.92,0.90,0.76);
 vec3 fl=mix(texture2D(rFloor,ga).rgb,texture2D(rFloor,gb).rgb,0.35)*vec3(0.92,0.86,0.74);gr=mix(gr,fl,mk.b*smoothstep(0.30,0.62,patchy+(g1.r-g1.g)*1.6));
 gr*=0.74+patchy*0.6;
 float path=smoothstep(-0.03,0.09,paint.r-paint.g+(s1.r-0.55)*0.12);gr=mix(gr,mix(vec3(dot(sand,vec3(0.36,0.5,0.14))),sand,0.72),path);
 float pz=length(vec2(P.x-${Math.round(MAP.fountain.x)}.0,-P.z-${Math.round(MAP.fountain.y)}.0));gr=mix(gr,texture2D(rStone,P.xz*0.0125).rgb*vec3(1.22,1.13,0.98),path*(1.0-smoothstep(${MAP.fountain.pr||150}.0,${MAP.fountain.pr||150}.0+10.0,pz)));
 gr=mix(gr,rock,st*smoothstep(0.3,0.45,1.0-G.y));
 baseColor.rgb=mix(gr,c,mk.r);normalW=normalize(mix(G+vec3(sn.x,0.0,sn.y)*0.6,nn,mk.r));}
#endif
`};}
    }
    try{new RealLand(m);}catch(err){console.warn('real land off',err);}
  },
  /* Nasser himself: a boy's own skin, hair and cloth from photographs (assets/real/nasser.glb), lit by the sun alone, without the painted bands of light */
  hero(I){REAL.hero=this.person(I,'nas');H.staff.dispose();H.staff=this.staff();},
  person(I,tag='ais'){
    const C=(r,g,b)=>new BABYLON.Color3(r,g,b),src={};for(const m of RIG.cs[I.key].meshes)src[m.name]=m.material;
    const LK={skin:[C(1,.96,.92),C(.22,.17,.14),C(.10,.085,.075),22],hair:[C(1,1,1),C(.22,.22,.24),C(.13,.12,.11),28],eyes:[C(1,1,1),C(.14,.14,.14),C(.65,.65,.65),120],brass:[C(1,1,1),C(.1,.08,.05),C(.8,.65,.4),40],leather:[C(1.5,1.4,1.3),C(.22,.20,.18),C(.13,.11,.09),24],shoes:[C(1,1,1),C(.08,.08,.08),C(.14,.12,.1),24]},mats={};
    for(const m of I.meshes){if(!m.getTotalVertices||!m.getTotalVertices())continue;const p=src[m.name.replace(/^nasser_/,'')];if(!p)continue;const k=p.name;
      if(!mats[k]){const q=LK[k]||[C(1,1,1),C(.15,.16,.18),C(.02,.02,.02),8],n=mats[k]=new BABYLON.StandardMaterial(tag+k,GL.scene);n.diffuseTexture=p.albedoTexture;if(p.bumpTexture){n.bumpTexture=p.bumpTexture;n.invertNormalMapX=p.invertNormalMapX;n.invertNormalMapY=p.invertNormalMapY;}
        n.diffuseColor=q[0];n.emissiveColor=q[1];n.specularColor=q[2];n.specularPower=q[3];n.maxSimultaneousLights=2;n.backFaceCulling=false;n.twoSidedLighting=true;
        for(const t of [n.diffuseTexture,n.bumpTexture])if(t)t.anisotropicFilteringLevel=4;
        if(/hair|lash|brows|eyes/.test(k)){n.diffuseTexture.hasAlpha=true;n.transparencyMode=/lash|brows/.test(k)?BABYLON.Material.MATERIAL_ALPHATESTANDBLEND:BABYLON.Material.MATERIAL_ALPHATEST;n.alphaCutOff=k==='hair'?.35:.2;n.useAlphaFromDiffuseTexture=/lash|brows/.test(k);if(/lash|brows/.test(k))n.zOffset=-1;}}
      m.material=mats[k];m.hasVertexAlpha=false;m.useVertexColors=true;if(/lash|brows|eyes/.test(k)){GL.sg.removeShadowCaster(m,false);m.__noAO=true;rigNoAO();}
      if(m.morphTargetManager&&m.morphTargetManager.numTargets)(I.lids=I.lids||[]).push(m.morphTargetManager.getTarget(0));}
    return mats;
  },
  // a cut branch, not quite straight, worn smooth: a knob left at the head, a leather grip, an iron foot
  staff(){
    const P=[],C=[],U=[],ix=[],N=9,Y=[];for(let i=0;i<=26;i++)Y.push(-23+i/26*46);Y.push(23.6,24.4,25.4,26.3,26.9);const S=Y.length;
    Y.forEach((y,j)=>{const grip=y>-7.2&&y<-.2,foot=y<-20.8,top=y>23?Math.sqrt(Math.max(.02,1-((y-24.6)/2.4)**2))*1.75:0,rad=Math.max(top,y>26.8?.1:(.74+.010*y)*(1+.07*Math.sin(y*.9)+.05*Math.sin(y*2.3+1)))+(grip?.16+.05*Math.sin(y*6):foot?.1:0),bx=.28*Math.sin(y*.13+.6),bz=.22*Math.sin(y*.17+2);
      for(let i=0;i<=N;i++){const a=i/N*TAU;P.push(bx+Math.cos(a)*rad,y,bz+Math.sin(a)*rad);U.push(y*.05,i/N*.34);const c=grip?[.95,.50,.30]:foot?[.6,.62,.66]:[1.9,1.5,1.15],w=.88+.12*Math.sin(y*1.7+i);C.push(c[0]*w,c[1]*w,c[2]*w,1);
        if(i<N&&j<S-1){const q=j*(N+1)+i;ix.push(q,q+1,q+N+1,q+1,q+N+2,q+N+1);}}});
    const m=new BABYLON.Mesh('staff',GL.scene),vd=new BABYLON.VertexData(),n=[];BABYLON.VertexData.ComputeNormals(P,ix,n);let out=0;for(let i=0;i<P.length;i+=3)out+=P[i]*n[i]+P[i+2]*n[i+2];if(out<0)for(let i=0;i<n.length;i++)n[i]*=-1;
    vd.positions=P;vd.normals=n;vd.uvs=U;vd.colors=C;vd.indices=ix;vd.applyToMesh(m);const t=new BABYLON.StandardMaterial('realstaff',GL.scene);t.diffuseTexture=REAL.tex.wood;t.backFaceCulling=false;t.specularColor=new BABYLON.Color3(.07,.06,.05);t.specularPower=20;t.emissiveColor=new BABYLON.Color3(.07,.07,.07);t.maxSimultaneousLights=2;
    m.material=t;m.hasVertexAlpha=false;m.rotationQuaternion=new BABYLON.Quaternion();m.alwaysSelectAsActiveMesh=true;glCast(m);return m;
  },
  // he blinks, and shuts his eyes when he falls
  heroFace(I,t,shut){if(!I.lids)return;const c=t%3.7,k=shut?1:.14+.86*(c<.16?Math.sin(c/.16*Math.PI):t%11.3<.16?Math.sin(t%11.3/.16*Math.PI):0);if(k!==I.lid){I.lid=k;for(const l of I.lids)l.influence=k;}},
  /* everything built: plaster with stones showing through on the walls, rough timber where the paint is brown, masonry where it is grey */
  build(){
    const m=GL.mats.solid,T=REAL.tex;for(const q of m.pluginManager._plugins)if(q.name==='Toon'){q.o={toon:0,rim:0};}
    class RealBuild extends BABYLON.MaterialPluginBase{
      constructor(q){super(q,'RealBuild',195,{RBUILD:false});this._enable(true);}prepareDefines(d){d.RBUILD=true;}getClassName(){return 'RealBuild';}
      getSamplers(s){s.push('bWall','bWallN','bStone','bWood');}getActiveTextures(a){a.push(T.wall,T.wallN,T.stone,T.wood);}
      bindForSubMesh(u){u.setTexture('bWall',T.wall);u.setTexture('bWallN',T.wallN);u.setTexture('bStone',T.stone);u.setTexture('bWood',T.wood);}
      getCustomCode(type){return type!=='fragment'?null:{CUSTOM_FRAGMENT_DEFINITIONS:'#ifdef RBUILD\nuniform sampler2D bWall;uniform sampler2D bWallN;uniform sampler2D bStone;uniform sampler2D bWood;\n#endif\n',CUSTOM_FRAGMENT_UPDATE_DIFFUSE:`#ifdef RBUILD
{vec3 P=vPositionW,A=abs(normalize(cross(dFdx(P),dFdy(P))));float up=step(0.7,A.y),sd=step(A.z,A.x);vec2 q=up>0.5?P.xz:(sd>0.5?P.zy:P.xy);
 vec3 c=baseColor.rgb;float br=c.b/max(c.r,0.01),lu=dot(c,vec3(0.3,0.59,0.11));
 float gl=smoothstep(0.02,0.12,c.g-c.r)+smoothstep(0.02,0.12,c.b-c.r)+smoothstep(0.30,0.45,c.r-c.g),keep=clamp(gl,0.0,1.0);
 float wood=(1.0-smoothstep(0.47,0.56,br))*(1.0-keep),stone=smoothstep(0.71,0.77,br)*(1.0-keep);
 vec3 tw=texture2D(bWall,q*0.0088).rgb/vec3(0.60,0.52,0.41),ts=texture2D(bStone,q*0.022).rgb/vec3(0.58,0.54,0.49),td=texture2D(bWood,(A.y>0.7||sd>0.5?q.yx:q)*0.024).rgb/vec3(0.42,0.37,0.32);
 vec3 plain=mix(vec3(lu),c,0.8);vec3 o=plain*mix(vec3(1.0),tw,0.95)*vec3(0.97,0.95,0.92);o=mix(o,plain*ts*0.95,stone);o=mix(o,mix(vec3(lu),c,0.6)*td,wood);baseColor.rgb=mix(o,c,keep);
 vec2 n=(texture2D(bWallN,q*0.0088).xy-0.5)*1.5*(1.0-wood)*(1.0-stone)*(1.0-keep);normalW=normalize(normalW+(up>0.5?vec3(n.x,0.0,n.y):(sd>0.5?vec3(0.0,n.y,n.x):vec3(n.x,n.y,0.0))));}
#endif
`};}
    }
    try{new RealBuild(m);}catch(err){console.warn('real build off',err);}
  },
  // bark and stone get their grain from a photograph laid on by where the point stands
  grain(name,tex,scale,gain,wind,grey=0){
    if(REAL.mats[name])return REAL.mats[name];const m=new BABYLON.StandardMaterial('real'+name,GL.scene);m.specularColor=BABYLON.Color3.Black();m.maxSimultaneousLights=2;m.backFaceCulling=false;const t=REAL.tex[tex];
    class Grain extends BABYLON.MaterialPluginBase{
      constructor(q){super(q,'Grain',190,{GRAIN:false});this._enable(true);}
      prepareDefines(d){d.GRAIN=true;}getClassName(){return 'Grain'+name;}getSamplers(s){s.push('grT');}getActiveTextures(a){a.push(t);}bindForSubMesh(u){u.setTexture('grT',t);}
      getCustomCode(type){return type!=='fragment'?null:{CUSTOM_FRAGMENT_DEFINITIONS:'#ifdef GRAIN\nuniform sampler2D grT;\n#endif\n',CUSTOM_FRAGMENT_UPDATE_DIFFUSE:`#ifdef GRAIN
{vec3 q=vPositionW*${scale.toFixed(4)},a=abs(normalize(cross(dFdx(vPositionW),dFdy(vPositionW))));vec3 t=a.y>0.75?texture2D(grT,q.xz).rgb:(a.x>a.z?texture2D(grT,q.zy).rgb:texture2D(grT,q.xy).rgb);t=mix(t,vec3(dot(t,vec3(0.333))),${grey.toFixed(2)});baseColor.rgb*=t*${gain.toFixed(2)};}
#endif
`};}
    }
    try{new Grain(m);}catch(err){console.warn('grain off',err);}
    if(wind)glWindPlugin(m);nearFade(m);return REAL.mats[name]=m;
  },
  stone(){return this.grain('stone','sand',.021,2.1,false,.72);},
  // leaves in even daylight, some of the sun passing through them
  leafs(){
    if(REAL.mats.leafs)return REAL.mats.leafs;const src=leafMat(),m=new BABYLON.StandardMaterial('realleaf',GL.scene);m.diffuseTexture=src.diffuseTexture;m.alphaCutOff=.4;m.specularColor=new BABYLON.Color3(.05,.05,.04);m.specularPower=20;m.backFaceCulling=false;m.maxSimultaneousLights=2;m.emissiveColor=new BABYLON.Color3(.30,.29,.16);
    glWindPlugin(m);glSeeThrough(m);nearFade(m);return REAL.mats.leafs=m;
  },
  pineMat(){return {solid:this.grain('pbark','pbark',.034,3.0,true,.75),leaf:this.leafs()};},
  plantMat(){return {solid:this.grain('bark','bark',.03,3.1,true,.25),leaf:this.leafs()};},
  scan(k,o={}){
    if(REAL.mats[k])return REAL.mats[k];const m=new BABYLON.StandardMaterial('scan'+k,GL.scene),shrub=/shrub/.test(k);m.diffuseTexture=REAL.tex[shrub?'shrub':k];m.specularColor=BABYLON.Color3.Black();m.maxSimultaneousLights=2;m.backFaceCulling=false;
    if(shrub){m.diffuseTexture.hasAlpha=true;m.alphaCutOff=.35;m.diffuseColor=new BABYLON.Color3(1.9,1.9,1.5);m.emissiveColor=new BABYLON.Color3(.5,.5,.36);}else{m.bumpTexture=REAL.tex[k+'N'];m.invertNormalMapY=false;m.diffuseColor=k==='cliff'?new BABYLON.Color3(1.85,1.45,1.08):new BABYLON.Color3(1.45,1.32,1.12);}
    nearFade(m);return REAL.mats[k]=m;
  },
  stamp(pr,list,o={}){
    const m=new BABYLON.Mesh('scan',GL.scene),vd=new BABYLON.VertexData();vd.positions=pr.p;vd.normals=pr.n;vd.uvs=pr.uv;vd.indices=pr.i;vd.applyToMesh(m);m.material=o.mat;m.receiveShadows=true;
    const M=new Float32Array(list.length*16),q=new BABYLON.Quaternion(),mt=new BABYLON.Matrix();list.forEach((l,i)=>{BABYLON.Quaternion.RotationYawPitchRollToRef(l.a||0,l.p||0,l.r||0,q);BABYLON.Matrix.ComposeToRef(V3(l.s,l.s*(l.sy||1),l.s),q,V3(l.x,l.h,-l.y),mt);mt.copyToArray(M,i*16);});
    m.thinInstanceSetBuffer('matrix',M,16,true);m.thinInstanceRefreshBoundingInfo(false);m.freezeWorldMatrix();return [m];
  },
  // nothing grows in the channel, trees stand apart, and the green thins out as the valley dries
  trees:[],
  kind(k,x,y){
    if(!realAt(x,y))return this.name(k,x,y);const tree=k==='palm'||k==='acacia',S=OW.spring;
    if(x>1400&&x<S.x-S.rx+20&&Math.abs(y-nearLine(OW.wadi,x,420).y-58-16*Math.sin(x/120))<(tree||k==='rockw'?40:26))return null;
    if(/^(grass|flower)/.test(k)&&h2(x*7.3,y*3.1)<.5)return null;
    if(tree){if(this.trees.some(t=>Math.hypot(t[0]-x,t[1]-y)<92))return null;this.trees.push([x,y]);}
    return this.name(k,x,y);
  },
  sink:(k,x,y,s)=>/rock/.test(k)?Math.min(14,Math.hypot(...slopeAt(x,y,16))*17)*s:0,
  name:(k,x,y)=>realAt(x,y)?/^(grassb?|flower)$/.test(k)?'grassR':/^(palm|acacia|shrub|reeds|rockw|wheat)$/.test(k)?k+'R':k:/^grassb?$/.test(k)?'grassLR':k==='flower'?(h2(x*3.7,y*5.9)<.5?null:'flowerR'):/^(palm|acacia|shrub|reeds|oak|pine|bush|rockm)$/.test(k)?k+'R':k,
  defs(def){
    const PM=this.plantMat(),PN=this.pineMat();
    def.oakR=v=>[sidrReal(v),.6,PM];def.pineR=v=>[juniperReal(v),.45,PN];def.bushR=v=>[bushReal(v),.4,PM];def.grassLR=v=>[tuftReal('lawn',v),.8,PM];def.flowerR=v=>[tuftReal('bloom',v),.8,PM];
    def.palmR=v=>[palmReal(v),1,PM];def.acaciaR=v=>[samrReal(v),.6,PM];def.reedsR=v=>[tuftReal('reeds',v),.7,PM];def.grassR=v=>[tuftReal('green',v),.8,PM];def.wheatR=v=>[tuftReal('dry',v),.8,PM];
    def.shrubR=v=>[REAL.pr[v%2?'shrubA':'shrubB'],0,this.scan(v%2?'shrubA':'shrubB')];def.rockwR=v=>{const k=['b1','b2','b3'][v%3];return [REAL.pr[k],0,this.scan(k)];};def.rockmR=def.rockwR;
    // the scans are in metres; the first game's rocks and shrubs were not
    for(const k of ['b1','b2','b3','shrubA','shrubB']){const p=REAL.pr[k],w={b1:46,b2:48,b3:44,shrubA:30,shrubB:28}[k];if(p.fit)continue;p.fit=1;let mx=0;for(let i=0;i<p.p.length;i+=3)mx=Math.max(mx,Math.abs(p.p[i]),Math.abs(p.p[i+2]));for(let i=0;i<p.p.length;i++)p.p[i]*=w/2/mx;}
  },
  far(k,v){return k==='palmR'?[palmReal(v,true),0,this.plantMat()]:k==='acaciaR'?[samrReal(v,true),0,this.plantMat()]:k==='oakR'?[sidrReal(v,true),0,this.plantMat()]:k==='pineR'?[juniperReal(v,true),0,this.pineMat()]:null;},
  spring(S,base){const L=[];for(let i=0;i<30;i++){const a=i/30*TAU,j=h2(i,3);L.push([i%3,{x:S.x+Math.cos(a)*(S.rx+6+j*8),y:S.y+Math.sin(a)*(S.ry+6+j*8),h:base-4,s:.55+h2(i,9)*.65,a:i*1.7}]);}
    for(const k of [0,1,2]){const n=['b1','b2','b3'][k];OW.real.defs({});const ms=this.stamp(REAL.pr[n],L.filter(l=>l[0]===k).map(l=>l[1]),{mat:this.scan(n)});for(const m of ms)SCN.cast.push({m,x:S.x,y:S.y});}},
  /* water: clear looking down into it, a mirror of the photographed sky looking along it. It runs the way `flow` says (x, z in units a second); a fountain's spreads in rings from `ring` */
  water(name='pool',flow=[3,2],ring=null){
    const id='water'+name;if(REAL.mats[id])return REAL.mats[id];const m=new BABYLON.StandardMaterial(id,GL.scene),tx=rippleTex(1),sky=REAL.tex.sky,n=k=>k.toFixed(3),d=GL.sun.direction.scale(-1).normalize();
    m.diffuseColor=new BABYLON.Color3(.20,.27,.22);m.specularColor=BABYLON.Color3.Black();m.alpha=.7;m.backFaceCulling=false;m.maxSimultaneousLights=2;
    const turn=.6-Math.atan2(d.z,d.x)/TAU;
    class RealWater extends BABYLON.MaterialPluginBase{
      constructor(q){super(q,'RealWater',190,{RWATER:false});this._enable(true);}prepareDefines(q){q.RWATER=true;}getClassName(){return 'RealWater'+name;}
      getSamplers(s){s.push('rwN','rwSky');}getActiveTextures(a){a.push(tx,sky);}
      getUniforms(){return {ubo:[{name:'rwT',size:1,type:'float'}],fragment:'#ifdef RWATER\nuniform float rwT;\n#endif\n'};}
      bindForSubMesh(u){u.updateFloat('rwT',time%600);u.setTexture('rwN',tx);u.setTexture('rwSky',sky);}
      getCustomCode(type){return type!=='fragment'?null:{CUSTOM_FRAGMENT_DEFINITIONS:'#ifdef RWATER\nuniform sampler2D rwN;uniform sampler2D rwSky;\n#endif\n',CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`#ifdef RWATER
{vec3 V=normalize(vEyePosition.xyz-vPositionW);vec2 p=vPositionW.xz,f=vec2(${n(flow[0])},${n(flow[1])})*rwT;float far=length(vEyePosition.xyz-vPositionW);
 vec2 w=(texture2D(rwN,(p-f)*0.021).xy-0.5)+(texture2D(rwN,mat2(0.8,0.6,-0.6,0.8)*(p-f*0.62)*0.043+0.37).xy-0.5)*0.7;
 ${ring?`vec2 rc=p-vec2(${n(ring[0])},${n(-ring[1])});float rd=length(rc);w+=rc/max(rd,1.0)*sin(rd*0.62-rwT*5.2)*0.30*exp(-rd*0.022);`:''}
 w*=1.0-smoothstep(300.0,1400.0,far)*0.8;vec3 N=normalize(vec3(w.x*0.42,1.0,w.y*0.42)),R=reflect(-V,N);R.y=abs(R.y);
 float fr=0.04+0.96*pow(1.0-max(dot(N,V),0.0),4.0);vec2 uv=vec2(fract(atan(R.z,R.x)/6.2831853+${n(turn)}),clamp(1.0-(0.5-asin(clamp(R.y,0.0,1.0))/3.14159265)/0.516667,0.0,1.0));
 vec3 s=texture2D(rwSky,uv,-4.0).rgb;s=mix(vec3(0.50,0.47,0.40),s*s*1.1+0.08,smoothstep(0.06,0.30,R.y));
 // light caught by the ripples on the bed, and the sun itself
 float bed=pow(clamp(0.5+dot(w,vec2(1.1,0.8)),0.0,1.0),3.0);color.rgb=mix(color.rgb*(0.72+bed*1.3),s,clamp(fr*1.15,0.0,0.92));
 float sp=pow(max(dot(R,vec3(${n(d.x)},${n(d.y)},${n(d.z)})),0.0),260.0);color.rgb+=vec3(1.0,0.92,0.76)*sp*0.9;color.a=clamp(mix(0.52,0.97,fr*1.2)+sp,0.0,1.0);}
#endif
`};}
    }
    try{new RealWater(m);}catch(err){console.warn('real water off',err);}return REAL.mats[id]=m;
  },
  // the small map in the colours of this land, not of the painting
  map(cv){const g=cv.getContext('2d'),im=g.getImageData(0,0,cv.width,cv.height),d=im.data;for(let i=0;i<d.length;i+=4){const l=d[i]*.3+d[i+1]*.59+d[i+2]*.11,gr=clamp((d[i+1]-d[i])/40,0,1),k=.5+.2*gr;d[i]=(l+(d[i]-l)*(1-k))*(.96-.06*gr)+4;d[i+1]=(l+(d[i+1]-l)*(1-k))*(.90-.05*gr)+2;d[i+2]=(l+(d[i+2]-l)*(1-k))*(.80-.14*gr);}g.putImageData(im,0,0);},
  /* the scanned cliff set into the canyon walls, so that they break into real ledges and corners */
  cliffs(){
    const R=mulberry(808),near=[],W=OW.wadi,pr=REAL.pr.cliff;
    for(let x=1690;x<3560;x+=250+R()*120)for(const sd of [-1,1]){const c=nearLine(W,x,420).y;if(sd<0&&Math.abs(x-2350)<430)continue;
      const f=heightAt(x,c);let o=80;while(o<420&&heightAt(x,c+sd*o)<f+70)o+=8;if(o>=420)continue;const y=c+sd*o;if(Math.hypot(x-OW.spring.x,(y-OW.spring.y)*1.2)<150)continue;
      const e=(nearLine(W,x+60,420).y-nearLine(W,x-60,420).y)/120,s=.52+R()*.2;near.push({x,y:y+sd*30,h:heightAt(x,y)-88-R()*18,s,sy:1.05+R()*.35,a:(sd<0?0:Math.PI)+Math.atan(e)*.9+(R()-.5)*.35});
      const hw=s*300,n=5;for(let i=0;i<n;i++){const k=(i/(n-1)-.5)*1.5*hw*.5;addSolid({x:x+k,y:y+sd*34+e*k,r:52,top:170,base:f});}}
    // each in full when he is near it, a fifth of the faces from further off
    for(const l of near){const full=this.stamp(pr,[l],{mat:this.scan('cliff')})[0],lite=this.stamp(pr.lite||pr,[l],{mat:this.scan('cliff')})[0];SCN.lod.push({x:l.x,y:l.y,full,lite});for(const m of [full,lite])SCN.cast.push({m,x:l.x,y:l.y});}
    REAL.cliffN=near;
  }
};

/* ---------- plants of the wadi, in the colours of a dry land ---------- */
// the date palm: a rough trunk of old stumps, grey-green fronds above and dead ones hanging below
function palmReal(i,far){const v=((i%3)+3)%3;return plantOf('palmR'+v+(far?'f':''),401+v*13,(P,R)=>{
  const H=[96,112,84][v],lean=[10,-6,14][v],px=t=>lean*t*t,rows=17,sd=far?5:9;
  if(far)P.tube([[0,-3,0],[px(.5),H*.5,0],[px(1),H,0]],[7,5.4,5.2],sd,'#6d5c4a','#86745e');
  else{P.tube([[0,-4,0],[px(.3),H*.3,0],[px(.7),H*.7,0],[px(1),H,0]],[6.6,5,4.6,5],sd,'#5d4e3f','#7a6a56');
    // the cut bases of old fronds, set in a spiral, each leaning out
    for(let k=0;k<rows*5;k++){const t=.02+k/(rows*5)*.97,a=k*2.39996,r=5.2+t*.8,x=px(t),y=t*H,c=Math.cos(a),s=Math.sin(a);P.tube([[x+c*(r-2),y-2.6,s*(r-2)],[x+c*(r+1.5+t),y+2.8,s*(r+1.5+t)]],[2.2,1],3,k%3?'#6b5b48':'#594a3a','#94826a');}}
  const o=[px(1),H,0],G=[['#767a4c','#b0b07c'],['#686d46','#9c9f70'],['#5e623f','#8d9064'],['#7d6a45','#a8946a']];
  const ring=(n,rise,L,dr,c,off,wd=20)=>{if(far)n=Math.ceil(n*.6);for(let k=0;k<n;k++){const a=k/n*TAU+off+(R()-.5)*.35;P.frond([o[0]+Math.cos(a)*2.5,o[1]+2+Math.max(0,rise)*3,Math.sin(a)*2.5],a,rise+(R()-.5)*.24,L*(.86+R()*.26),far?wd*1.35:wd,dr*(.85+R()*.3),c,'frond',far?2:6);}};
  ring(7,1.28,58,.55,G[0],.2);ring(10,.9,66,.62,G[1],.5);ring(11,.48,68,.62,G[1],.1);ring(11,.06,62,.52,G[2],.8);ring(8,-.5,48,.4,G[3],.3,17);if(!far)ring(8,-1.05,40,.2,G[3],.6,14);
  if(!far)for(let k=0;k<4;k++){const a=k/4*TAU+.7,x=o[0]+Math.cos(a)*11,z=Math.sin(a)*11,y=H-9;P.tube([[o[0]+Math.cos(a)*3,H+2,Math.sin(a)*3],[o[0]+Math.cos(a)*9,H+2,Math.sin(a)*9],[x,y+5,z]],[.8,.7,.5],4,'#a8803c','#b89048');
    const d=protoOf('daterealbunch',()=>{const q=[];for(let j=0;j<26;j++){const b=j*2.4,r=3.4*Math.sin(Math.PI*(j+2)/29);q.push(shp(ico(.85,1),['#6b3a1c','#8a5226','#54290f'][j%3],Math.cos(b)*r,-j*.5,Math.sin(b)*r,{s:[1,1.4,1]}));}return q;},false);P.solid(d,x,y+5,z,1);}
});}
// the samr, the flat-topped acacia of Oman's wadis: many thin limbs opening upward to a wide, airy roof
function samrReal(i,far){const v=((i%3)+3)%3;return plantOf('samrR'+v+(far?'f':''),431+v*7,(P,R)=>{
  const b='#4e4438',bl='#7d6f5e',pal=[['#5f6040','#8a8a5c','#adab7c'],['#64623f','#918d60','#b4af82'],['#5a5b3c','#828257','#a5a375']][v],n=far?4:7,H=[78,88,70][v];
  P.tube([[0,-3,0],[1.5,8,0],[-1,18,1]],[6,4.6,4],far?4:8,b,bl,.16);
  for(let k=0;k<n;k++){const a=k/n*TAU+v+(R()-.5)*.4,r=(k%2?48:30)*(.85+R()*.3),y=H+(k%2?-5:5)+(R()-.5)*6,c=Math.cos(a),s=Math.sin(a),st=12+R()*8;
    P.tube([[-.5,st,0],[c*r*.3,st+(y-st)*.45,s*r*.3],[c*r*.66,y-10,s*r*.66],[c*r*.9,y-2,s*r*.9]],[2.6,2,1.3,.5],far?3:6,b,bl,.08);
    if(!far)for(const q of [-.5,.5])P.tube([[c*r*.4,st+(y-st)*.56,s*r*.4],[Math.cos(a+q)*r*.75,y-6,Math.sin(a+q)*r*.75],[Math.cos(a+q)*r*1.05,y,Math.sin(a+q)*r*1.05]],[1.2,.8,.3],4,b,bl);
    P.clump(c*r*.92,y+1,s*r*.92,25,5,23,far?7:20,far?30:17,['acacia'],pal,[0,H,0],[62,14,60],false);}
  P.clump(0,H+7,0,27,5,25,far?7:20,far?30:17,['acacia'],pal,[0,H,0],[62,14,60],false);});}
function tuftReal(kind,i){const v=((i%2)+2)%2;return plantOf('tuftR'+kind+v,461+v*3+kind.length,(P,R)=>{
  if(kind==='lawn'){for(let k=0;k<3;k++)P.cross((R()-.5)*20,(R()-.5)*20,15+R()*6,7+R()*7,2,k%2?'grassB':'grass','#77793f',v?'#b4b56e':'#c2ba76',.3);}
  else if(kind==='bloom'){P.cross(0,0,15,13,2,'flowers',['#a89a78','#9a86a0'][v],['#d8cfae','#c0a8c4'][v],.14);P.cross(5,3,14,9,2,'grass','#5f6638','#98a05e',.3);}
  else if(kind==='reeds'){for(let k=0;k<5;k++)P.cross((R()-.5)*22,(R()-.5)*22,26+R()*8,38+R()*22,3,'reeds','#7a7a48','#b9b578',.14);}
  else for(let k=0;k<3;k++)P.cross((R()-.5)*16,(R()-.5)*16,17+R()*6,12+R()*8,3,k%2?'grassB':'grass',kind==='green'?'#6b6a40':'#8d7a52',kind==='green'?'#a3a368':'#c9b684',.3);});}
// the sidr that gives the villages of Oman their shade: a short, leaning trunk and a full, uneven crown of small leaves
function sidrReal(i,far){const v=((i%3)+3)%3;return plantOf('sidrR'+v+(far?'f':''),491+v*17,(P,R)=>{
  const b='#5b4f41',bl='#8a7a66',pal=[['#434a2a','#6f7844','#9fa468'],['#4a4c2c','#7b7d48','#aeab6e'],['#3d4629','#66723f','#939b60']][v],ln=[3,-4,1][v];
  P.tube([[0,-3,0],[ln*.3,7,0],[ln,20,1],[ln*1.4,30,0]],[8,5.8,4.8,4],far?4:9,b,bl,.14);
  const B=[[-25,50,5],[24,53,-3],[-7,66,-20],[9,62,20],[-15,76,6],[15,78,-7],[0,90,1],[-32,64,-10],[33,66,9],[2,52,-28]];
  B.forEach(([x,y,z],k)=>{x+=(R()-.5)*12;y+=(R()-.5)*10;z+=(R()-.5)*10;const r=14+R()*6;if(!far)P.tube([[ln*1.2,24+k,0],[x*.45,y*.5+12,z*.45],[x*.85,y-3,z*.85]],[2.8,1.8,.6],5,b,bl,.08);
    if(far&&k>6)return;P.clump(x,y,z,far?r*1.35:r*1.1,far?r*1.1:r*.82,far?r*1.35:r*1.05,far?8:24,far?28:16,far?['broadB']:['small','broadA','small'],pal,[0,66,0],[40,30,40],!!far&&k===4);});});}
// the juniper of the high mountain: a ragged cone, grey-green, its boughs lifting at the tips, dead wood showing below
function juniperReal(i,far){const v=((i%3)+3)%3;return plantOf('juniR'+v+(far?'f':''),521+v*11,(P,R)=>{
  const H=[104,118,92][v],W=[25,23,28][v],pal=[['#4c4c2c','#7f8250','#b0b078'],['#48482e','#787c52','#a4a678'],['#504c2a','#88854f','#b8b274']][v].map(hex3),ln=[3,-2,5][v];
  P.tube([[0,-3,0],[ln*.4,H*.25,0],[ln,H*.6,1],[ln*1.2,H*.96,0]],[6.2,4.4,2.6,.5],far?4:8,'#5a4a3c','#87735e',.14);
  if(!far)for(let k=0;k<6;k++){const a=k*2.1+v,y=9+k*2.4,L=9+R()*9;P.tube([[ln*.2,y,0],[Math.cos(a)*L,y+2+R()*4,Math.sin(a)*L]],[.9,.2],3,'#6e6050','#9a8a76');}
  const n=far?34:150;for(let k=0;k<n;k++){const t=(k+.5)/n,q=Math.pow(t,.9),y=H*(.1+.9*q),a=k*2.39996+R()*.4,L=(W*Math.pow(1-q,.72)+4.5)*(.78+R()*.42)*(far?1.12:1),w=L*(far?1.4:1.05)+6,c=Math.cos(a),s=Math.sin(a),x0=ln*q,rise=L*(-.28+q*.75+R()*.2),sx=-s*w*.5,sz=c*w*.5,tw=(R()-.5)*w*.55;
    const nr=v3n([c*.8,.55,s*.8]),hk=.25+R()*.45+q*.2,lo=v3m(pal[0],pal[1],hk),hi=v3m(pal[1],pal[2],hk);
    P.card([x0+c*1.5-sx*.6,y-tw*.3,s*1.5-sz*.6],[x0+c*1.5+sx*.6,y+tw*.3,s*1.5+sz*.6],[x0+c*L+sx,y+rise+tw,s*L+sz],[x0+c*L-sx,y+rise-tw,s*L-sz],'pine',nr,lo,hi);}
  for(let j=0;j<3;j++){const a=j/3*Math.PI,c=Math.cos(a)*7,s=Math.sin(a)*7,x=ln*1.2;P.card([x+c*.15,H+9,s*.15],[x-c*.15,H+9,-s*.15],[x-c,H-14,-s],[x+c,H-14,s],'pine',[0,1,0],pal[2],pal[1]);}
});}
function bushReal(i){const v=((i%3)+3)%3;return plantOf('bushR'+v,551+v*5,(P,R)=>{const pal=[['#454c2c','#727b47','#a0a56a'],['#4d4e2f','#7e7d4b','#b0ab70'],['#3f4a2f','#68774b','#96a26c']][v];
  [[-9,8,3,11],[9,7,1,10],[1,14,-1,12],[1,7,-9,10]].forEach(([x,y,z,r])=>P.clump(x+(R()-.5)*5,y,z,r,r*.8,r,15,11,['small'],pal,[0,8,0],[18,12,16],false));});}
