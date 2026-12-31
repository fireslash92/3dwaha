// البستان بالـ 3D: ساقية بضفاف طين من صدر حجري، وجوابي حول النخل يملؤها الماء، ونخل بعذوق تتغير من الطلع إلى الخلال إلى الرطب
'use strict';

function grove3D(){
  const geo=new Geo(),c=GROVE_CH,z=-c.y;
  // the channel: two mud banks, and a stone sluice with a wooden gate at its head
  geo.box((c.x0+c.x1)/2,0,z-7,c.x1-c.x0,4,4,'#8a6a48');geo.box((c.x0+c.x1)/2,0,z+7,c.x1-c.x0,4,4,'#8a6a48');
  geo.quad([c.x0,.5,z+5],[c.x1,.5,z+5],[c.x1,.5,z-5],[c.x0,.5,z-5],'#5a4430');
  for(const [x,y] of GROVE_SLOTS){const zz=-y,dir=y<c.y?1:-1;geo.quad([x-4,.6,zz-dir*18],[x+4,.6,zz-dir*18],[x+4,.6,z+dir*5],[x-4,.6,z+dir*5],'#5a4430');}
  const sx=SLUICE.x,sz=-SLUICE.y;geo.box(sx,0,sz-11,16,16,6,'#9a8e7e','#b0a492');geo.box(sx,0,sz+11,16,16,6,'#9a8e7e','#b0a492');geo.box(sx+12,0,sz,10,10,26,'#8f8476','#a89c8c');
  geo.box(sx+22,0,sz,18,4,18,'#7a6e60');
  W3.own.push(...geo.finish(true));
  // basins: a mud ring each, with a water disc that rises while it is being filled
  const ring=protoOf('jabiya',()=>[shp(tor(46,5,18),'#8a6a48',0,1.4,0,{s:[1,.5,1]})],false);
  const wmat=new BABYLON.StandardMaterial('grovewater',GL.scene);wmat.diffuseColor=new BABYLON.Color3(.3,.55,.65);wmat.specularColor=new BABYLON.Color3(.5,.5,.5);wmat.alpha=.82;GL.ownMats.push(wmat);
  const damp=new BABYLON.StandardMaterial('grovedamp',GL.scene);damp.diffuseColor=new BABYLON.Color3(.36,.27,.18);damp.specularColor=BABYLON.Color3.Black();GL.ownMats.push(damp);
  const chW=MB().CreateGround('chwater',{width:c.x1-c.x0,height:8},GL.scene);chW.position.set((c.x0+c.x1)/2,1.2,z);chW.material=wmat;W3.own.push(chW);
  const gate=MB().CreateBox('sgate',{width:3,height:14,depth:18},GL.scene);gate.position.set(sx-2,7,sz);gate.material=GL.mats.solid;
  {const n=gate.getTotalVertices(),cl=new Float32Array(n*4);for(let i=0;i<n;i++){cl.set([.42,.29,.17,1],i*4);}gate.setVerticesData(BABYLON.VertexBuffer.ColorKind,cl);}glCast(gate);W3.own.push(gate);
  const S=GROVE_SLOTS.map(([x,y],i)=>{
    const r=protoMesh(ring,'jabiya',GL.mats.people);r.position.set(x,0,-y);r.receiveShadows=true;W3.own.push(r);
    const w=MB().CreateDisc('jw',{radius:20,tessellation:20},GL.scene);w.rotation.x=Math.PI/2;w.position.set(x,.9,-y);w.material=wmat;W3.own.push(w);
    const dm=MB().CreateDisc('jd',{radius:20,tessellation:20},GL.scene);dm.rotation.x=Math.PI/2;dm.position.set(x,.7,-y);dm.material=damp;W3.own.push(dm);
    return {x,y,i,r,w,dm,palm:null,v:null,young:null,fruit:{}};});
  // fruit clusters for each stage and variety, hung under the crown
  const bunch=(col,n,spread,len)=>protoOf('bunch'+col+n,()=>{const a=[];for(let k=0;k<n;k++){const an=k/n*TAU;a.push(shp(cyl(len,1,1,4),'#c9a046',Math.cos(an)*spread,-len/2,Math.sin(an)*spread,{r:[Math.sin(an)*.4,0,-Math.cos(an)*.4]}));
    for(let j=0;j<5;j++)a.push(shp(sph(3.4,5),col,Math.cos(an)*(spread+2+j*.6),-len*.45-j*2.6,Math.sin(an)*(spread+2+j*.6)));}return a;},false);
  const ctl={m:{isEnabled:()=>true,setEnabled(){}},anim:t=>{
    const F=farm(),d=dayNow(),I=typeof IRR!=='undefined'?IRR:null;
    gate.position.y=I&&I.phase==='flow'?18:7;chW.setEnabled(!dryVillage()||!!I);
    for(const s of S){const p=F&&F.palms?F.palms.find(q=>q.slot===s.i):null;
      // the palm itself, rebuilt if it was planted or grew up
      const key=p?p.v+(p.young>0?'y':''):null;
      if(s.key!==key){if(s.palm)s.palm.dispose();for(const k in s.fruit)s.fruit[k].dispose();s.fruit={};s.palm=null;s.key=key;
        if(p){const m=protoMesh(palmProto(s.i,true),'gpalm',GL.mats.solid);m.position.set(s.x,0,-s.y);m.rotation.y=s.i*1.7;m.scaling.setAll(p.young>0?.42:1.05);m.receiveShadows=true;glCast(m);W3.own.push(m);s.palm=m;}}
      if(!p){s.w.setEnabled(false);s.dm.setEnabled(false);continue;}
      const st=palmStage(p,d),D=DATES[p.v];
      const want=p.young>0?null:st==='bloom'?'bloom':st==='set'||st==='green'||st==='thirsty'?'green':st==='ripe'?'ripe':null;
      for(const k of ['bloom','green','ripe']){let m=s.fruit[k];
        if(k===want&&!m){const pr=k==='bloom'?bunch('#f1e6c8',4,5,10):k==='green'?bunch('#8aa040',5,6,14):bunch(D.ripe,6,6,18);
          m=protoMesh(pr,'bunch',GL.mats.people);m.parent=s.palm;m.position.set(0,76,0);glCast(m);s.fruit[k]=m;}
        if(m)m.setEnabled(k===want);}
      // water: rising while it is your basin's turn, a damp patch for a day after
      let lvl=0;if(I){const j=I.order.indexOf(p);if(j>=0)lvl=Math.min(1.3,I.fill[j]);}
      s.w.setEnabled(lvl>.02);s.w.scaling.setAll(.35+Math.min(1,lvl)*.65);s.w.position.y=.8+lvl*1.4;
      s.dm.setEnabled(!I&&d-p.last<=0);}
  }};
  W3.dyn.push(ctl);
}
