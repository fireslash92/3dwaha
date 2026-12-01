// صنعة التمر بالـ 3D: مرجل نحاس على أثافي، ونار سعف تكبر وتصغر، وبخار يتصاعد إذا غلى الماء، ومسطاح من الحصر عليه البسر
'use strict';

function dates3D(){
  const geo=new Geo(),x=MIRJAL.x,z=-MIRJAL.y;
  // three hearth stones, a stack of fronds, and the mats
  for(let i=0;i<3;i++){const a=i/3*TAU+.3;geo.add(rockProto('wadi',i),x+Math.cos(a)*13,0,z+Math.sin(a)*13,a,.22,.3,.22);}
  for(let i=0;i<5;i++)geo.box(x+30,1+i*2.2,z+8+i*.6,30,2,4,'#b89a5e','#d9c08e');
  const m=MASTAH;
  geo.quad([m.x-m.w/2,.5,-(m.y-m.h/2)],[m.x+m.w/2,.5,-(m.y-m.h/2)],[m.x+m.w/2,.5,-(m.y+m.h/2)],[m.x-m.w/2,.5,-(m.y+m.h/2)],'#cdb27a');
  for(let i=0;i<7;i++){const yy=m.y-m.h/2+3+i*(m.h-6)/6;geo.quad([m.x-m.w/2+2,.7,-yy+.6],[m.x+m.w/2-2,.7,-yy+.6],[m.x+m.w/2-2,.7,-yy-.6],[m.x-m.w/2+2,.7,-yy-.6],'#b0945c');}
  W3.own.push(...geo.finish(true));
  const pot=protoMesh(protoOf('mirjal',()=>[shp(sph(1,16),'#b87333',0,14,0,{s:[26,16,26]}),shp(tor(25,2.4,20),'#d9925a',0,20,0),shp(cyl(1.6,23,23,20),'#2a3a40',0,20.4,0),
    shp(tor(6,1.2,8),'#8a5a2e',13,22,0,{r:[0,0,Math.PI/2]}),shp(tor(6,1.2,8),'#8a5a2e',-13,22,0,{r:[0,0,Math.PI/2]})],false),'mirjal',typeof glMetal==='function'?glMetal():GL.mats.people);
  pot.position.set(x,4,z);glCast(pot);W3.own.push(pot);
  // the fire: two flame cones whose size follows the fire; steam puffs when it boils
  const fmat=new BABYLON.StandardMaterial('potfire',GL.scene);fmat.emissiveColor=new BABYLON.Color3(1,.55,.15);fmat.disableLighting=true;fmat.alpha=.9;GL.ownMats.push(fmat);
  const flames=[0,1,2].map(i=>{const f=MB().CreateCylinder('fl',{height:14,diameterTop:0,diameterBottom:9,tessellation:6},GL.scene);f.material=fmat;f.position.set(x+(i-1)*6,7,z+(i%2?3:-3));W3.own.push(f);return f;});
  const smat=new BABYLON.StandardMaterial('steam',GL.scene);smat.diffuseColor=new BABYLON.Color3(1,1,1);smat.emissiveColor=new BABYLON.Color3(.7,.7,.7);smat.alpha=.4;GL.ownMats.push(smat);
  const steam=glPuff(V3(x,30,z),{box:8,c1:[1,1,1,.42],size:[10,22],life:[1,2],dir:[0,1,0],spread:.25,power:[10,18],grav:3,rate:0});W3.own.push(steam);
  const dmat=GL.mats.people,dried=dynMesh((()=>{const a=[],R=mulberry(31);for(let i=0;i<60;i++)a.push(shp(sph(3,5),R()<.5?'#8a5a2a':'#a8793a',m.x-m.w/2+6+R()*(m.w-12),1.8,-(m.y-m.h/2+5+R()*(m.h-10)),{s:[1,.6,1.3]}));return a;})(),'dryingdates',()=>!!(farm()&&farm().dry));
  const sparks=glPuff(V3(x,6,z),{tex:'flare',add:true,box:5,c1:[1,.62,.22,.9],c2:[1,.4,.12,.7],size:[5,11],life:[.25,.6],dir:[0,1,0],spread:.2,power:[8,16],grav:4,rate:0});W3.own.push(sparks);
  W3.dyn.push({m:pot,anim:t=>{
    const B2=typeof BOIL!=='undefined'?BOIL:null,fire=B2?B2.fire:.12,heat=B2?B2.heat:0;
    flames.forEach((f,i)=>{const s=.25+fire*1.1+Math.sin(t*13+i*2)*.12*fire;f.scaling.set(.7+fire*.6,Math.max(.1,s),.7+fire*.6);f.position.y=4+7*s;f.setEnabled(fire>.04);});
    fmat.emissiveColor.set(1,.4+fire*.3,.12);
    steam.emitRate=heat>.45?(heat-.4)*90:0;sparks.emitRate=fire>.06?fire*70:0;
    smat.alpha=.25+Math.max(0,heat-.5)*.6;
  }});
}
