import {Scene,OrthographicCamera,WebGLRenderer,CanvasTexture,Mesh,BoxGeometry,MeshLambertMaterial,MeshBasicMaterial,DirectionalLight,HemisphereLight,SRGBColorSpace,PlaneGeometry,Color,DoubleSide,InstancedMesh,Matrix4} from "three"
// Geometry in metres: x along length, y up, z across. The rows match project().
export function plate(){
 const cv=document.createElement('canvas'),gl=cv.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true})
 if(!gl)throw Error('WebGL2')
 const r=new WebGLRenderer({canvas:cv,context:gl,antialias:true}),w=2304,h=1560
 r.setSize(w,h);const scene=new Scene(),cam=new OrthographicCamera(-1,1,1,-1,.01,200)
 scene.background=new Color(0x0b1930)
 cam.projectionMatrix.set(80/w,0,-48/w,0,-26/h,80/h,-44/h,0,-.008,-.011,-.013,0,0,0,0,1)
 cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
 scene.add(new HemisphereLight(0xfff4df,0x506183,1.8))
 const sun=new DirectionalLight(0xfff0d4,2.05);sun.position.set(10,16,-9);scene.add(sun)
 let batches={},cube=new BoxGeometry()
 function box(x,y,z,l,a,b,color){(batches[color]??=[]).push(new Matrix4().makeScale(l,a,b).setPosition(x,y,z))}
 function art(width,height,draw){
 let surface=document.createElement('canvas');surface.width=width;surface.height=height;let c=surface.getContext('2d');draw(c)
 let map=new CanvasTexture(surface);map.colorSpace=SRGBColorSpace;map.anisotropy=4
 return new MeshBasicMaterial({map,side:DoubleSide})
 }
 const floor=art(2048,1280,c=>{
 c.translate(1024,640);c.scale(64,64);c.fillStyle='#122d48';c.fillRect(-16,-10,32,20)
 let seed=23425;function random(){return (seed=Math.imul(seed,16807)>>>0)/4294967296}
 c.save();c.beginPath();c.rect(-14,-7.5,28,15);c.clip()
 for(let i=-36;i<36;i++)for(let j=-9+random();j<10;j++){
 c.fillStyle='hsl('+(31+random()*6)+' 65% '+(64+random()*12)+'%)';c.fillRect(j*1.86,i*.225,1.86,.225)
 c.fillStyle='#79402536';c.fillRect(j*1.86,i*.225,1.86,.012);c.fillRect(j*1.86,i*.225,.009,.225)
 for(let k=0;k<4;k++)c.fillRect(j*1.86+random(),i*.225+random()*.21,.2+random()*.7,.004)
 }
 c.restore()
 c.strokeStyle='#fff7da';c.lineWidth=.062;c.strokeRect(-14,-7.5,28,15)
 function arc(x,y,r,u=0,v=2*Math.PI,fill){c.beginPath();c.arc(x,y,r,u,v);if(fill){c.fillStyle=fill;c.fill()}c.stroke()}
 for(let side of [-1,1]){
 c.save();c.scale(side,1)
 c.fillStyle='#087875';c.fillRect(8.2,-2.45,5.8,4.9);c.strokeRect(8.2,-2.45,5.8,4.9)
 for(let i=0;i<4;i++){c.fillStyle='#fff5cc';c.fillRect(9+i*.93,-2.67,.1,5.34);c.fillStyle='#087875';c.fillRect(9+i*.93,-2.39,.1,4.78)}
 arc(8.2,0,1.8);arc(12.4,0,1.25,Math.PI/2,Math.PI*1.5)
 c.beginPath();c.moveTo(14,6.6);c.lineTo(10.985,6.6);c.arc(12.4,0,6.75,1.782,4.501);c.lineTo(14,-6.6);c.stroke()
 c.restore()
 }
 c.fillStyle='ivory';c.fillRect(-.032,-7.5,.064,15)
 arc(0,0,1.82,0,7,'#112a41');c.strokeStyle='#f9a344';arc(0,0,1.63)
 c.font='bold 1.25px rim';c.textAlign='center';c.fillStyle='#ffb251';c.fillText('٩',0,.42)
 c.save();c.font='bold .7px rim';c.fillStyle='#f2dfb9';c.fillText('دوري الحواير    ✦    البريمي',0,8.66)
 c.font='900 .6px Arial';c.fillText('B U R A I M I    /    H O O P S',0,-8.05);c.restore()
 for(let k=-4;k<=4;k++){c.save();c.translate(k*5,0);c.transform(1,0,-.32,1,0,0);let grad=c.createLinearGradient(-1,0,1,0);grad.addColorStop(0,'#fff6ba00');grad.addColorStop(.5,'#ffffd94d');grad.addColorStop(1,'#fff6ba00');c.fillStyle=grad;c.fillRect(-1,-7.5,2,15);c.restore()}
 })
 let mesh=new Mesh(new PlaneGeometry(32,20),floor);mesh.rotation.x=-Math.PI/2;scene.add(mesh)
 box(0,-.25,0,70,.4,65,'#183151')
 for(let i=0;i<10;i++){
 let z=-10.6-i*.94,y=i*.45
 box(0,y-.15,z,37,.39,1,'#35435d')
 box(-17.5-i*.94,y-.15,0,1,.39,21,'#344060')
 for(let j=-22;j<=22;j++)if(j%8){
 let color=['#157c83','#0e4f6c','#e27141','#255978'][Math.abs((i>>1)+Math.floor(j/8))%4]
 box(j*.8,y+.27,z,.69,.14,.56,color);box(j*.8,y+.55,z-.24,.69,.55,.12,color)
 if(Math.abs(j)<13){box(-17.5-i*.94,y+.27,j*.8,.56,.14,.69,color);box(-17.74-i*.94,y+.55,j*.8,.12,.55,.69,color)}
 }}
 let board=art(1536,160,c=>{c.fillStyle='#0f273f';c.fillRect(0,0,1536,160);c.fillStyle='#55edded';c.fillRect(0,0,1536,9);c.font='bold 77px rim';c.fillText('فوق السلة',90,101);c.font='900 italic 65px Arial';c.fillStyle='#ffad5b';c.fillText('BURAIMI    /    09',682,108)})
 for(let j=-1;j<=1;j++){let sign=new Mesh(new PlaneGeometry(10,1.04),board);sign.position.set(j*10.1,.57,-9.83);scene.add(sign)}
 for(let j=-5;j<=5;j++){box(j*3,.06,9.6,2.6,.05,.13,'#4ae8ce');box(j*3,.15,-9.88,2.6,.06,.09,'#6afff7')}
 for(let side of [-1,1])for(let j=0;j<3;j++)box(side*(6+j*3.5),.4,10.5,3,.28,.6,'#935d39')
 for(let [color,ms] of Object.entries(batches)){let group=new InstancedMesh(cube,new MeshLambertMaterial({color}),ms.length);ms.forEach((mat,i)=>group.setMatrixAt(i,mat));group.frustumCulled=false;scene.add(group)}
 r.render(scene,cam)
 const result=document.createElement('canvas');result.width=w;result.height=h;result.getContext('2d').drawImage(cv,0,0)
 scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose();o.isInstancedMesh&&o.dispose()})
 r.dispose();r.forceContextLoss()
 return result
}
