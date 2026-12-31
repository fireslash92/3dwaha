// ملمس الأسطح: خشونة الطين والحجر والخشب، وبقع تجصيص وأثر مطر على الجدران، وظلّ خفيف حيث تلامس الأشياء الأرض، وحبيبات دقيقة على التراب
'use strict';

/* one small tiling picture of noise, projected on whatever faces up, sideways or toward us:
   red = broad mottling · green = fine grain · blue = slope of the grain, for a little relief */
function surfNoise(){
  if(LOOK.surf&&LOOK.surf.getScene()===GL.scene)return LOOK.surf;
  const N=256,R=mulberry(77),fbm=(f0,oct)=>{const h=new Float32Array(N*N);let tot=0;for(let o=0;o<oct;o++){const f=f0<<o,amp=1/(1<<o),G=new Float32Array(f*f).map(()=>R());tot+=amp;
      for(let y=0;y<N;y++)for(let x=0;x<N;x++){const gx=x/N*f,gy=y/N*f,ix=gx|0,iy=gy|0,sx=gx-ix,sy=gy-iy,u=sx*sx*(3-2*sx),v=sy*sy*(3-2*sy),a=G[iy*f+ix],b=G[iy*f+(ix+1)%f],c=G[(iy+1)%f*f+ix],d=G[(iy+1)%f*f+(ix+1)%f];h[y*N+x]+=((a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v)*amp;}}
    let lo=9,hi=-9;for(const v of h){if(v<lo)lo=v;if(v>hi)hi=v;}return h.map(v=>(v-lo)/(hi-lo));};
  const A=fbm(4,4),B1=fbm(24,3),cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),im=g.createImageData(N,N),px=im.data;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const o=(y*N+x)*4,dx=B1[y*N+(x+1)%N]-B1[y*N+(x+N-1)%N]+B1[((y+1)%N)*N+x]-B1[((y+N-1)%N)*N+x];px[o]=A[y*N+x]*255;px[o+1]=B1[y*N+x]*255;px[o+2]=Math.max(0,Math.min(255,128+dx*220));px[o+3]=255;}
  g.putImageData(im,0,0);const t=new BABYLON.DynamicTexture('surf',cv,GL.scene,true,BABYLON.Texture.TRILINEAR_SAMPLINGMODE);t.update(false);t.wrapU=t.wrapV=BABYLON.Texture.WRAP_ADDRESSMODE;t.anisotropicFilteringLevel=GL.coarse?1:4;
  return LOOK.surf=t;
}
function glSurface(mat,o){
  class SurfacePlugin extends BABYLON.MaterialPluginBase{
    constructor(m){super(m,'Surface',190,{SURF:false,SURFGROUND:false});this._enable(true);}
    prepareDefines(d){d.SURF=lookTier()>0;d.SURFGROUND=!!o.ground;}
    getClassName(){return 'SurfacePlugin';}
    getSamplers(s){s.push('surfTex');}
    getActiveTextures(a){a.push(surfNoise());}
    getUniforms(){return {ubo:[{name:'surfAmt',size:1,type:'float'},{name:'surfWarm',size:1,type:'float'}],fragment:'#ifdef SURF\nuniform float surfAmt;uniform float surfWarm;\n#endif\n'};}
    bindForSubMesh(ubo){ubo.updateFloat('surfAmt',o.amt);ubo.updateFloat('surfWarm',o.warm||0);if(lookTier()>0)ubo.setTexture('surfTex',surfNoise());}
    getCustomCode(type){
      if(type!=='fragment')return null;
      return {CUSTOM_FRAGMENT_DEFINITIONS:'#ifdef SURF\nuniform sampler2D surfTex;\n#endif\n',
        CUSTOM_FRAGMENT_UPDATE_DIFFUSE:`#ifdef SURF
{vec3 sP=vPositionW;
#ifdef SURFGROUND
 vec4 s1=texture2D(surfTex,sP.xz*0.0061),s2=texture2D(surfTex,sP.xz*0.041);
 float sv=(s1.r-0.5)*0.42+(s2.g-0.5)*0.5;baseColor.rgb*=1.0+sv*surfAmt;
 baseColor.rgb=mix(baseColor.rgb,baseColor.rgb*vec3(1.1,1.0,0.8),clamp((s1.g-0.45)*1.4,0.0,1.0)*surfAmt*0.6*surfWarm);
 normalW=normalize(normalW+vec3(s2.b-0.502,0.0,(s2.b-0.502)*0.8)*0.9*surfAmt);
#else
 vec3 sA=abs(normalW);float sUp=step(0.6,sA.y);vec2 sQ=sUp>0.5?sP.xz:(sA.x>sA.z?sP.zy:sP.xy);
 vec4 s1=texture2D(surfTex,sQ*0.0093),s2=texture2D(surfTex,sQ*0.047);
 float sv=(s1.r-0.5)*0.34+(s2.g-0.5)*0.3;
 // rain marks run down the walls
 float rn=texture2D(surfTex,vec2((sP.x+sP.z)*0.021,sP.y*0.0021)).r;sv-=(1.0-sUp)*smoothstep(0.52,0.85,rn)*0.17;
 baseColor.rgb*=1.0+sv*surfAmt;
 // a soft shade where things meet the earth
 baseColor.rgb*=1.0-(1.0-smoothstep(-1.0,15.0,sP.y))*(1.0-sA.y)*0.3*step(-6.0,sP.y);
 vec2 sg=vec2(s2.b-0.502)*vec2(0.6,0.75)*surfAmt;normalW=normalize(normalW+(sUp>0.5?vec3(sg.x,0.0,sg.y):(sA.x>sA.z?vec3(0.0,sg.y,sg.x):vec3(sg.x,sg.y,0.0))));
#endif
}
#endif
`};
    }
  }
  try{new SurfacePlugin(mat);}catch(err){console.warn('surface off',err);}
}
