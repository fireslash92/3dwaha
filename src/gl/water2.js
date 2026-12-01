// الماء: الفلج والساقية يجريان فعلًا بخطوط رغوة تمشي مع التيار وزبد على الضفاف، والبحر تأتي أمواجه نحو الشاطئ
// وتنكسر رغوةً تصعد على الرمل المبلول ثم ترجع، وتحت الماء وقت الغوص يرتسم على القاع ضوء متموّج (الكاوستكس)
'use strict';

const WATER2={cv:{}};
// each surface gets its own texture made from a picture drawn once (a copied dynamic texture never becomes ready)
function w2Tex(key,draw,w,h){
  let cv=WATER2.cv[key];if(!cv){cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d'),w,h);WATER2.cv[key]=cv;}
  const t=new BABYLON.DynamicTexture(key,cv,GL.scene,true);t.update();t.hasAlpha=true;t.wrapU=t.wrapV=BABYLON.Texture.WRAP_ADDRESSMODE;return t;
}
// streaks of foam drawn along the u direction, tiling both ways
function flowTex(){return w2Tex('flow',(g,w,h)=>{const R=mulberry(41);g.clearRect(0,0,w,h);
  for(let i=0;i<60;i++){const x=R()*w,y=R()*h,l=10+R()*34,a=.25+R()*.5;for(const dx of [0,-w,w]){const gr=g.createLinearGradient(x+dx,0,x+dx+l,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,`rgba(255,255,255,${a})`);gr.addColorStop(1,'rgba(255,255,255,0)');
    g.strokeStyle=gr;g.lineWidth=.8+R()*1.6;g.beginPath();g.moveTo(x+dx,y);g.quadraticCurveTo(x+dx+l/2,y+(R()-.5)*3,x+dx+l,y);g.stroke();}}},128,64);}
// lacy foam for the banks and the shore
function foamTex(){return w2Tex('foam',(g,w,h)=>{const R=mulberry(77);g.clearRect(0,0,w,h);
  for(let i=0;i<260;i++){const x=R()*w,y=h*.5+(R()-.5)*h*(.2+R()*.7),r=1+R()*4.4,a=(1-Math.abs(y-h/2)/(h/2))*(.35+R()*.5);for(const dx of [0,-w,w]){g.fillStyle=`rgba(255,255,255,${a})`;g.beginPath();g.arc(x+dx,y,r,0,TAU);g.fill();}}
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.45,'rgba(255,255,255,.55)');gr.addColorStop(.55,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,h*.4,w,h*.2);},256,64);}
// a soft line for the swell that rolls in toward the shore
function swellTex(){return w2Tex('swell',(g,w,h)=>{g.clearRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.7,'rgba(255,255,255,.5)');gr.addColorStop(.85,'rgba(255,255,255,.85)');gr.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gr;g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-out';const R=mulberry(9);for(let i=0;i<40;i++){g.fillStyle=`rgba(0,0,0,${.3+R()*.5})`;g.beginPath();g.ellipse(R()*w,h*(.6+R()*.35),6+R()*18,2+R()*3,0,0,TAU);g.fill();}},256,32);}
// sunlight focused by the waves on the sea floor: the bright web of a cellular pattern, tiling
function causticTex(){return w2Tex('caustic',(g,w,h)=>{const R=mulberry(5),pts=[];for(let i=0;i<14;i++)pts.push([R()*w,R()*h]);const img=g.createImageData(w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let f1=1e9,f2=1e9;for(const [px,py] of pts)for(const ox of [-w,0,w])for(const oy of [-h,0,h]){const d=Math.hypot(x-px-ox,y-py-oy);if(d<f1){f2=f1;f1=d;}else if(d<f2)f2=d;}
    const e=Math.max(0,1-(f2-f1)/7),v=Math.pow(e,2.2)*255,o=(y*w+x)*4;img.data[o]=img.data[o+1]=img.data[o+2]=255;img.data[o+3]=v;}
  g.putImageData(img,0,0);},128,128);}
function w2Mat(name,tex,col,alpha,add=true){const m=new BABYLON.StandardMaterial(name,GL.scene);m.disableLighting=true;m.emissiveColor=col3(col);m.opacityTexture=tex;m.emissiveTexture=tex;
  m.alpha=alpha;m.alphaMode=add?BABYLON.Engine.ALPHA_ADD:BABYLON.Engine.ALPHA_COMBINE;m.disableDepthWrite=true;m.backFaceCulling=false;m.zOffset=-1;GL.ownMats.push(m);return m;}
// a strip of moving water over a channel: streaks run with the flow, foam gathers on both banks
function flowStrip(x0,y0,x1,y1,width,speed,on){
  const len=Math.hypot(x1-x0,y1-y0),ang=Math.atan2(-(y1-y0),x1-x0),cx=(x0+x1)/2,cy=(y0+y1)/2,parts=[];
  const ft=flowTex();ft.uScale=len/60;ft.vScale=width/14;const fm=w2Mat('flow',ft,'#e8f6ff',.55);
  const s=MB().CreateGround('flowstrip',{width:len,height:width*.8},GL.scene);s.position.set(cx,1.7,-cy);s.rotation.y=-ang;s.material=fm;W3.own.push(s);parts.push(s);
  const bt=foamTex();bt.uScale=len/70;const bm=w2Mat('bankfoam',bt,'#f4fbff',.5);
  for(const side of [-1,1]){const b=MB().CreateGround('bank',{width:len,height:Math.max(3,width*.32)},GL.scene);const nx=-Math.sin(ang)*side*width*.42,nz=-Math.cos(ang)*side*width*.42;
    b.position.set(cx+nx,1.8,-cy+nz);b.rotation.y=-ang;b.material=bm;W3.own.push(b);parts.push(b);}
  W3.dyn.push({m:s,vis:on,anim:t=>{ft.uOffset=-(t*speed/60)%1;bt.uOffset=-(t*speed*.35/70)%1;parts.forEach(p=>p.setEnabled(on?on():true));}});
}
/* the shore: swells roll in, break into foam that runs up the wet sand and slips back */
function seaShore(sc,shoreY){
  const W=sc.W+3000,cx=sc.W/2,band=[];
  for(let i=0;i<3;i++){const tx=swellTex();tx.uScale=W/260;const m=w2Mat('swell',tx,'#eaf8ff',0);const p=MB().CreateGround('swell',{width:W,height:26},GL.scene);p.position.set(cx,1.6,-(shoreY-60));p.material=m;W3.own.push(p);band.push({p,m,tx,ph:i/3});}
  const ft=foamTex();ft.uScale=W/240;const fm=w2Mat('shorefoam',ft,'#ffffff',.8);
  const fp=MB().CreateGround('shorefoam',{width:W,height:28},GL.scene);fp.position.set(cx,1.9,-shoreY);fp.material=fm;W3.own.push(fp);
  // the wet sand the wave leaves behind: a darker band that dries as it pulls back
  const wet=new BABYLON.StandardMaterial('wetsand',GL.scene);wet.diffuseColor=new BABYLON.Color3(.42,.34,.24);wet.specularColor=new BABYLON.Color3(.4,.4,.4);wet.specularPower=40;wet.alpha=.32;wet.disableDepthWrite=true;wet.zOffset=-1;GL.ownMats.push(wet);
  const wp=MB().CreateGround('wet',{width:W,height:26},GL.scene);wp.position.set(cx,.9,-(shoreY+10));wp.material=wet;W3.own.push(wp);
  W3.dyn.push({m:fp,anim:t=>{const P=5.2;
    band.forEach(b=>{const k=((t/P+b.ph)%1);b.p.position.z=-(shoreY-170+k*165);b.m.alpha=Math.sin(k*Math.PI)*.6*(1-k*.4);b.tx.uOffset=Math.sin(t*.2+b.ph*6)*.02;});
    // the foam rides up the beach as each swell arrives and slides back
    const run=Math.sin((t/P)*TAU-1.1);fp.position.z=-(shoreY+4+run*9);fm.alpha=.55+.3*Math.max(0,run);ft.uOffset=t*.004;
    wp.position.z=-(shoreY+12+Math.max(0,run)*8);wet.alpha=.18+.2*Math.max(0,run+.3);}});
}
function glWaterFx(sc){
  if(lookTier()===0)return;
  if(sc.id==='village'){const F=MAP.falaj;flowStrip(F.x+F.w/2,F.y,F.x+F.w/2,F.y+F.h,F.w-8,70,()=>!dryVillage());}
  if(sc.wadi){const s=WADI.spring;flowStrip(s.x-30,150,0,150,12,60,()=>!!P.flags.gates);}
  if(sc.id==='mazraa'&&typeof GROVE_CH!=='undefined'){const c=GROVE_CH;flowStrip(c.x1,c.y,c.x0,c.y,8,55,()=>!dryVillage());}
  if(sc.area&&sc.area.sea)seaShore(sc,sc.area.sea);
}
/* ---------- under the sea while diving: two layers of caustics drifting across the bed ---------- */
function diveCaustics(){
  const Z0=GLD.Z0,L=[];
  for(let i=0;i<2;i++){const tx=causticTex();tx.uScale=tx.vScale=i?11:8;const m=new BABYLON.StandardMaterial('caustic',GL.scene);m.disableLighting=true;m.emissiveColor=new BABYLON.Color3(.7,.92,1);m.opacityTexture=tx;m.emissiveTexture=tx;
    m.alpha=i?.3:.42;m.alphaMode=BABYLON.Engine.ALPHA_ADD;m.disableDepthWrite=true;m.fogEnabled=false;GLD.mats.push(m);
    const p=MB().CreateGround('caustic',{width:4200,height:1500},GL.scene);p.position.set(0,-DIVE_H-7+i*.3,Z0+450);p.material=m;GLD.own.push(p);L.push(tx);}
  GLD.caustics=L;
}
function diveCausticsTick(t){if(!GLD.caustics)return;const [a,b]=GLD.caustics;a.uOffset=t*.018;a.vOffset=Math.sin(t*.3)*.04+t*.006;b.uOffset=-t*.013;b.vOffset=t*.011;}
