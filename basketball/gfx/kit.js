// Static geometry batching: everything with one material becomes one draw call. Units are metres.
import * as T from 'three'
import {canvasTex} from './cast.js'
export {canvasTex}
const C=new T.Color,V=new T.Vector3,N=new T.Vector3,M3=new T.Matrix3
export const rng=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
export class Kit{
 constructor(){this.b=new Map}
 bag(m){let b=this.b.get(m);if(!b)this.b.set(m,b={p:[],n:[],u:[],c:[],i:[]});return b}
 vert(b,x,y,z,nx,ny,nz,u,v,c){b.p.push(x,y,z);b.n.push(nx,ny,nz);b.u.push(u,v);b.c.push(c.r,c.g,c.b);return b.p.length/3-1}
 // four corners, counter-clockwise from the visible side
 quad(m,a,b,c,d,col='#fff',uv){
  const g=this.bag(m);C.set(col);V.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);N.set(d[0]-a[0],d[1]-a[1],d[2]-a[2]);const w=V.length(),h=N.length();V.cross(N).normalize()
  const U=uv?[[uv[0],uv[1]],[uv[2],uv[1]],[uv[2],uv[3]],[uv[0],uv[3]]]:[[0,0],[w,0],[w,h],[0,h]],i=g.p.length/3
  ;[a,b,c,d].forEach((q,k)=>this.vert(g,q[0],q[1],q[2],V.x,V.y,V.z,U[k][0]+(uv?0:a[0]*.37),U[k][1]+(uv?0:a[1]),C));g.i.push(i,i+1,i+2,i,i+2,i+3)
 }
 // x,z centre; y base; ry turns about the centre
 box(m,x,y,z,w,h,d,col='#fff',ry=0,top){
  const c=Math.cos(ry),s=Math.sin(ry),X=w/2,Z=d/2,p=(a,b,e)=>[x+a*c+e*s,y+b,z-a*s+e*c]
  this.quad(m,p(-X,0,Z),p(X,0,Z),p(X,h,Z),p(-X,h,Z),col);this.quad(m,p(X,0,-Z),p(-X,0,-Z),p(-X,h,-Z),p(X,h,-Z),col)
  this.quad(m,p(X,0,Z),p(X,0,-Z),p(X,h,-Z),p(X,h,Z),col);this.quad(m,p(-X,0,-Z),p(-X,0,Z),p(-X,h,Z),p(-X,h,-Z),col)
  this.quad(m,p(-X,h,Z),p(X,h,Z),p(X,h,-Z),p(-X,h,-Z),top||col);if(y>.3)this.quad(m,p(-X,0,-Z),p(X,0,-Z),p(X,0,Z),p(-X,0,Z),col)
 }
 geo(m,g,x=0,y=0,z=0,o={}){
  const b=this.bag(m),mt=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0,'YXZ')),new T.Vector3(...(o.s||[1,1,1]))),i=b.p.length/3,P=g.attributes.position,Q=g.attributes.normal,U=g.attributes.uv
  M3.getNormalMatrix(mt);C.set(o.col||'#fff');const r=o.uv||[1,1]
  for(let k=0;k<P.count;k++){V.fromBufferAttribute(P,k).applyMatrix4(mt);N.fromBufferAttribute(Q,k).applyMatrix3(M3).normalize();this.vert(b,V.x,V.y,V.z,N.x,N.y,N.z,U?U.getX(k)*r[0]:0,U?U.getY(k)*r[1]:0,C)}
  if(g.index)for(let k=0;k<g.index.count;k++)b.i.push(i+g.index.getX(k));else for(let k=0;k<P.count;k++)b.i.push(i+k)
 }
 cyl(m,x,y,z,r0,r1,h,col,o={}){this.geo(m,new T.CylinderGeometry(r1,r0,h,o.seg||14,1,!!o.open),x,y+h/2,z,{col,uv:[r0*6.28,h],...o})}
 // a bar between two points
 rod(m,a,b,r,col,seg=8){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),h=d.length(),g=new T.CylinderGeometry(r,r,h,seg);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));A.add(B).multiplyScalar(.5);this.geo(m,g,A.x,A.y,A.z,{col})
 }
 finish(root){
  for(const [m,b] of this.b){
   const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));g.setIndex(b.i)
   const o=new T.Mesh(g,m),f=m.userData;o.castShadow=f.cast!==false;o.receiveShadow=f.receive!==false;o.renderOrder=f.order||0;o.matrixAutoUpdate=false;root.add(o)
  }this.b.clear()
 }
}
