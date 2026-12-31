// District street plates. Shared art primitives mirror the court, with independent cache and seed.
var drawStreet;(()=>{
let c,random,night,dusk,wet,district,restored,culture,cache,key,trees,lamps;
const P=(...a)=>project(...a),pi=Math.PI,T=pi*2,s=Math.sin,k=Math.cos;
function seed(n){random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
const pick=a=>a[Math.floor(random()*a.length)];
function style(fill,edge,w=1){if(fill){c.fillStyle=fill;c.fill()} if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}}
function path(v,fill,edge,w){c.beginPath();for(let [x,y] of v)c.lineTo(x,y);if(fill)c.closePath();style(fill,edge,w)}
const poly=(v,...a)=>path(v.map(b=>P(...b)),...a),line=(v,e,w)=>poly(v,null,e,w);
function oval(x,y,rx,ry,f,e,w,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,T);style(f,e,w)}
function grad(x,y,b,z,...colors){let g=c.createLinearGradient(x,y,b,z);colors.forEach((e,i)=>g.addColorStop(i/(colors.length-1),e));return g}
function pad(x,y,w,d,f,z=0){poly([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],f)}
function box(x,y,w,d,z,h,f,r=f,u=f){
 poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],f);
 poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],r);
 pad(x,y,w,d,u,z+h)
}
function flat(x,y,z,w,d,h,f){poly([[x,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y,z+h]],f)}
function disc(x,y,r,f,e,w,start=0,end=T){let v=[];for(let i=0;i<=96;i++){let a=start+(end-start)*i/96;v.push(P(x+k(a)*r,y+s(a)*r))}path(v,f,e,w)}
const ink='#273446',light='#ffebbe',sand='#f1b47a',shade='#ab6150';
function sky(){
 c.fillStyle=night?grad(0,-840,0,-350,'#0e1b38','#354268','#d87466'):dusk?grad(0,-800,0,-356,'#568ab4','#ef9f78','#ffdc91'):grad(0,-700,0,-395,'#5eafc4','#ffe6b4');
 c.fillRect(-2200,-1500,4400,1600);
 const sun=[170,-453],g=c.createRadialGradient(...sun,20,...sun,330);g.addColorStop(0,night?'#a5dbff55':'#fff6ab');g.addColorStop(1,'#ffc78100');
 oval(...sun,330,330,g);oval(...sun,night?21:38,night?'21':38,'#fff9d6');
 if(!night){
 for(let i=0;i<31;i++){
 let x=1450*s(i*17),y=-470-185*Math.abs(k(i*1.37))
 let color=dusk?'#ffe1ae55':'#fff9db66'
 for(let j=0;j<20;j++){
 let w=j/19
 oval(x+j*8,y-4*s(w*pi)-2*s(j*.5),20,1+6*s(w*pi)**2,color)
 }
 }
 }
 if(night)for(let i=0;i<400;i++)oval(random()*3400-1700,-420-random()*500,random()+.2,.7,'#ffefe3aa');
 for(let j=0;j<3;j++){
 let v=[[-2100,-245]],y=0;
 for(let x=-2100;x<=2100;x+=8){
 y=.75*y+(random()-.5)*22;
 v.push([x,-435+39*j+40*s(x*.009+.9+j)+20*s(x*.024+j)+14*s(x*.044)+y+5*s(x*.2)])
 }
 path(v.concat([[2100,-245]]),(night?['#615372','#494463','#2e384c']:dusk?['#e4956e','#c17765','#995d59']:['#c3a597','#ac897e','#837478'])[j]);
 for(let i=2;i<v.length;i+=2){let [x,h]=v[i];path([v[i-1],v[i],[x-45,h+43],[x-15,h+9]],'#ffce821c')}
 }
 c.fillStyle=night?'#39384d':dusk?'#df9264':'#dfb07c';c.fillRect(-2100,-335,4200,1600)
 for(let j=0;j<145;j++){
 let x=-1860+j*26,y=-338+random()*30,w=20+random()*66,h=random()*41;
 c.fillStyle=night?'#36364b':pick(['#d4906d','#e9a975','#c78061']);c.fillRect(x,y-h,w,h);
 c.fillStyle='#713e4966';c.fillRect(x,y-h,w*.27,h);
 for(let i=5;i<w-5;i+=10){c.fillStyle=night&&random()<.5?light:'#693d4e88';c.fillRect(x+i,y-h+6,5,7)}
 if(random()<.6){c.fillStyle=night?'#36364b':'#bd745e';c.fillRect(x+3,y-h-8,12,8)}
 }
}
function lettering(x,y,z,txt,scale=1,color=light){
 c.save();c.translate(...P(x,y,z));c.transform(scale,.325*scale,0,scale,0,0);
 c.fillStyle=color;c.textAlign='center';c.font='bold 22px rim,Arial, sans-serif';c.fillText(txt,0,0,193);c.restore()
}
function tank(x,y,z){
 let [a,b]=P(x,y,z);
 c.fillStyle='#b29276';c.fillRect(a-19,b-32,38,32);oval(a,b,19,6,'#b29276');
 c.fillStyle='#ffe9bb';c.fillRect(a-12,b-32,31,32);
 for(let i=0;i<5;i++)oval(a,b-i*8,19,6,null,'#d9b18f',2)
 oval(a,b-32,19,6,'#fff3ce');oval(a,b-38,8,3,ink);
}
function ac(x,y,z){
 box(x,y,.93,.34,z,.69,'#f7ce9d','#936159',light);
 let [a,b]=P(x+.31,y+.35,z+.34);oval(a,b,9,10,ink)
 for(let i=0;i<5;i++)line([[x+.07,y+.36,z+.1+i*.12],[x+.81,y+.36,z+.1+i*.12]],'#ddaa7a',1)
}
function discAt(x,y,z,r,f){let v=[];for(let i=0;i<24;i++)v.push(P(x+k(i*T/24)*r,y+s(i*T/24)*r,z));path(v,f)}
function palm(x,y,scale=1){
 let [a,b]=P(x,y),h=scale*194;
 path([[a-10,b],[a-9,b-h*.39],[a-16,b-h*.75],[a-5,b-h],[a+6,b-h],[a-3,b-h*.77],[a+7,b-h*.41],[a+11,b]],'#744039');
 for(let i=0;i<h;i+=8){let u=a+4*s(i*.025)-7*i/h;path([[u-9,b-i],[u-10,b-i-9],[u-1,b-i-5],[u+7,b-i-12],[u+8,b-i-6],[u,b-i]],i%3?'#ac5f3d':'#d58c49',null)}
 oval(a,b,15,6,'#5a353866');
 trees.push([a-4,b-h,scale]);
}
function crown(){
 let cv=document.createElement('canvas');cv.width=440;cv.height=380;let old=c;c=cv.getContext('2d');c.translate(220,190);c.scale(1.65,1.65);
 for(let i=0;i<22;i++){
 let d=i%2?1:-1,u=d*(33+random()*80),v=-(11+i*4+random()*45),bend=random()*65+50;
 let l=i<7?'#173f3b':i<15?'#246551':'#69943f',r=i<8?'#245548':i<15?'#4d8244':'#aab94e';
 for(let j=0;j<18;j++){
 let a=j/18,t=a+.072,x=u*a,y=v*a+a*a*bend,xx=u*t,yy=v*t+t*t*bend;
 let len=s(a*pi)*26+5;
 path([[x,y],[xx,yy],[xx+d*(5+len*.22),yy+len],[x+d*4,y+len*.52]],l);
 path([[x,y],[xx,yy],[xx+d*(6+len*.38),yy+len*.54],[x+d*4,y+len*.22]],r)
 }
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(u*.5,v*.5,u,v+bend);style(null,i<13?'#527845':'#cad268',1.6)
 }
 for(let j=0;j<40;j++)oval(random()*26-13,random()*24,2,4,pick(['#b55425','#ee9437','#833324']))
 c=old;return cv
}
function lamp(x,y){
 let [a,b]=P(x,y);
 path([[a,b],[a-35,b+35]],null,'#45293615',4)
 box(x-.14,y-.14,.28,.28,0,.55,'#6f5f56',ink,'#dbac6d');
 path([[a,b],[a,b-167],[a+8,b-177],[a+36,b-177]],null,ink,5)
 path([[a-1,b-20],[a-1,b-167],[a+8,b-178],[a+36,b-178]],null,'#d49460',1.5)
 c.fillStyle=ink;c.fillRect(a+18,b-180,31,8);c.fillStyle=night?'#fff6ba':'#b9a089';c.fillRect(a+22,b-172,24,3)
 lamps.push([a+34,b-171])
}
function fort(x,y){
 box(x,y-3,11,3,0,3.5,'#cf7747','#9f4c3d','#f7bf68')
 for(let i=0;i<11;i++)box(x+i,y-.4,.67,.4,3.5,.45,'#cf7747','#9f4c3d','#f7bf68')
 for(let X of [x,x+10]){
 discAt(X,y,5,1.65,shade)
 for(let i=0;i<32;i++){
 let a=i*T/32,b=a+T/32;if(s(a)+k(a)*.6<0)continue;
 let color=k(a)>.3?'#a95640':'#e49653';
 poly([[X+1.94*k(a),y+1.94*s(a)],[X+1.94*k(b),y+1.94*s(b)],[X+1.65*k(b),y+1.65*s(b),5],[X+1.65*k(a),y+1.65*s(a),5]],color);
 if(i%2===0)poly([[X+1.65*k(a),y+1.65*s(a),5],[X+1.65*k(b),y+1.65*s(b),5],[X+1.65*k(b),y+1.65*s(b),5.5],[X+1.65*k(a),y+1.65*s(a),5.5]],color);
 if(i%4===0)oval(...P(X+1.77*k(a),y+1.77*s(a),3.95),2,7,ink)
 }
 }
}
function bench(x,y){
 let [a,b]=P(x+.59,y+.43);
 oval(a,b+6,64,13,'#431f3b30',null,1,.29);
 oval(a,b+6,51,8,'#431f3b22',null,1,.29);
 
 for(let i of [0,1.65])box(x+i,y,.14,.59,0,.5,ink);
 for(let i=0;i<3;i++)box(x-.19,y+i*.21,2.17,.18,.5,.1,'#723637',ink,'#da8446');
 for(let i=0;i<2;i++)box(x-.19,y+.57,2.17,.07,.71+i*.23,.17,'#9b5039',ink,'#efa35b')
}
function van(x,y,f){
 if(night){
 let [a,b]=P(x+4,y+.74);
 let g=grad(a,b,a+126,b+36,'#fff3a797','#ffcc7d00')
 path([[a-15,b+12],[a+130,b+87],[a+181,b+21],[a+14,b-15]],g)
 }
 
 oval(...P(x+1.95,y+.84),110,35,'#30223555',null,1,.3);
 box(x,y,4,1.65,.33,.67,f,'#895050',light);box(x+.53,y+.06,2.72,1.53,1,.71,f,'#93908b',light);
 for(let i=0;i<2;i++)flat(x+.65+i*1.24,y+1.61,1.06,1.13,0,.53,ink)
 flat(x+3.26,y+.14,1.07,0,1.37,.56,'#30465e');flat(x+4,y+.37,.48,0,.9,.34,ink)
 for(let i=0;i<2;i++){
 flat(x+4,y+.07+i*1.24,.64,0,.27,.24,'#ffefa8')
 let [a,b]=P(x+.76+2.57*i,y+1.67,.34);oval(a,b,14,16,ink);oval(a,b,8,10,'#988678');oval(a,b,5,6,'#605060')
 for(let j=0;j<4;j++){const theta=x*2.8+j*pi/2;path([[a,b],[a+7*k(theta),b+9*s(theta)]],null,'#d8bda7',1.65)}
 if(!i){let [lx,ly]=P(x+.12,y+1.66,.75);oval(lx,ly,4,3,'#ff5648');if(night)oval(lx,ly,10,7,'#ff512e45')}
 }
}
function bed(x,y,spread,flowers){
 let [a,b]=P(x,y);
 oval(a,b,49*spread,15*spread,'#40273740',null,1,.315)
 box(x-.97*spread,y-.34*spread,1.94*spread,.68*spread,0,.37,'#ab5136','#773a3b','#ead19c')
 pad(x-.87*spread,y-.27*spread,1.74*spread,.54*spread,'#6b3831',.384)
 for(let i=0;i<85;i++){
 let u=x+.84*spread*s(i*15.74),v=y+.21*k(i),h=.46+.39*Math.abs(s(i*1.78)),w=u+s(i*6.22)*.3;
 poly([[u-.08,v,.37],[u+.05,v,.37],[w,v+.06,h+.09],[w-.13,v+.06,h-.07]],['#335e44','#4b823e','#879b35','#c6b752'][i%4]);
 if(flowers&&i%3===0)oval(...P(w,v,h),2.8,2.4,i%2?'#ec446d':'#ffa58b')
 }
}
let fronds,shadowLeaves;
// Build shadow masks once from the same silhouettes used for the crowns.
function shadowMask(src){
 let tile=document.createElement('canvas');tile.width=280;tile.height=250;
 let q=tile.getContext('2d');q.filter='blur(1.65px)';q.drawImage(src,8,11,264,228)
 q.filter='none';q.globalCompositeOperation='source-in';
 q.fillStyle='#241c36';q.fillRect(0,0,280,250);return tile
}
const districts=['حماسة','سوق البريمي','الخضراء','ساحة الخندق','صعراء','حارة القاضي'];
const shops=[
 ['بيت سالم','كرك الحارة'],
 ['متجر الفريق','ركن الشاي'],
 ['مخزن التمر','تدريب التمرير'],
 ['معرض الحارة','مكتب الفعاليات'],
 ['صالة صعراء','ورشة الدراجات'],
 ['صف النشاط','المكتبة']
];
const accents=['#137973','#bd4937','#408661','#ad6236','#126687','#754556'];
let accent,lights,flutters;
function groundText(x,y,text,size,color){
 c.save();c.translate(...P(x,y));c.transform(1,.325,-.53,.59,0,0);
 c.font='bold '+size+'px rim,Arial';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(text,0,0,180);c.restore()
}
function paving(){
 // Narrow pedestrian lane with a decorative central spine and coloured district threshold stones
 let oasis=district===2,brick=district===1,grey=district===4;
 let tint=oasis?'#b8a663':grey?'#b3a59b':brick?'#cd845c':'#eba86f';
 pad(-55,-14,110,37,tint);
 let stone=grey?'#cac0a9':brick?'#d99062':oasis?'#e5ba75':'#f4bf84';
 pad(-39,-7.67,78,15.34,stone);
 for(let j=-12;j<12;j++){
 let y=j*.644;
 for(let i=-26;i<27;i++){
 let x=i*1.08+(j%2)*.54;
 pad(x,y,1.07,.625,pick(['#2014420a','#58253c14','#ffefbe1a','#fffacf25','#fff7d10d']));
 line([[x,y],[x+1.08,y],[x+1.08,y+.64]],'#712d3c23',.7)
 }
 }
 for(let sign of [-1,1]){
 let y=sign*2.15;
 pad(-30,y-.17,60,.34,accent);
 for(let i=-46;i<46;i++){
 let x=.65*i;
 poly([[x,y],[x+.29,y-.15],[x+.58,y],[x+.29,y+.15]],'#ffd394')
 }
 pad(-31,sign*2.52,62,.05,'#7b484793');
 pad(-30,sign*6.89,60,.095,'#a8583c95')
 }
 for(let x of [-8,7]){
 for(let i of [-1,1]){
 let u=x+1.18*i;
 pad(u,-7,.09,4.45,accent);pad(u+.15*i,-7,.04,4.45,'#fff4c2')
 }
 for(let j=0;j<4;j++)pad(x-1.12,-7.06+j*.3,2.24,.25,j%2?'#aa6046':'#d88a57');
 disc(x,-4.52,1.05,'#e29b69',accent,3)
 disc(x,-4.52,.84,'#ffe3ac','#a96149',1)
 for(let j=0;j<8;j++){
 let a=j*pi*.25;
 poly([[x,-4.52],[x+.76*s(a),-4.52+.76*k(a)],[x+.25*s(a+.39),-4.52+.25*k(a+.39)]],accent)
 }
 }
 for(let i=0;i<9400;i++){
 let [x,y]=P(random()*47-23.5,random()*16-8);c.fillStyle=i%2?'#773f3f25':'#ffffb425';c.fillRect(x,y,.7+random()*2.6,.83)
 }
 // District seal and route directions are set into the inlaid stone
 disc(0,0,2.42,accent,'#fbd292',5);disc(0,0,2.25,null,'#ffa859',2)
 for(let i=0;i<32;i++){
 let a=i*T/32;
 line([[2*s(a),2*k(a)],[2.14*s(a),2.14*k(a)]],'#ffd284',2)
 }
 groundText(0,-.62,'البريمي',18,light);groundText(0,.56,districts[district],28,'#fff3cb')
 for(let d of [-1,1]){
 for(let i=0;i<3;i++){
 let x=d*(15.35+i*.56)
 poly([[x,-1.02],[x+d*.45,0],[x,1.02],[x+d*.25,1.02],[x+d*.7,0],[x+d*.25,-1.02]],i===2?accent:'#a36142')
 }
 groundText(d*13.56,0,d===-1?'الملعب':'السفر',22,'#653c32')
 }
 for(let i=0;i<160;i++){
 let x=-20+random()*40,y=(i%2?1:-1)*(5+2.4*random());
 oval(...P(x,y),random()*4+1,1.4,pick(['#bb643d','#db8733','#959439']),null,0,i*.87)
 }
}
function rosette(x,y,z,r,color){
 let v=[];for(let i=0;i<16;i++){let a=i*pi/8,d=i%2?r*.53:r;v.push([x+s(a)*d,y,z+k(a)*d])}poly(v,color)
}
function portal(x,y,w,h,base,fill,trim){
 let v=[[x-w,y,base]];
 for(let i=0;i<=24;i++)v.push([x-w*k(i*pi/24),y,base+h+s(i*pi/24)*w*.72])
 v.push([x+w,y,base]);poly(v,fill,trim,2.8)
}
function doorway(x,y,type){
 let wood=[0,4,6,10,11].includes(type);
 pad(x-1.26,y,2.52,.58,'#6133395a')
 box(x-1.19,y,2.38,.37,0,.08,'#954c38','#a35a3e','#ffda99');
 portal(x,y,1.18,1.84,.1,ink,'#ffe7af')
 portal(x,y,1.04,1.83,.1,wood?'#782d22':'#2c5b69','#dca35e');
 if(wood){
 for(let j=0;j<12;j++){
 let u=x-.99+j*.166;
 flat(u,y,.11,.154,0,1.83,j%2?'#853729':'#9f462e');
 for(let z of [.24,.62,1.22,1.76])oval(...P(u+.073,y,z),1.2,1.3,'#ffbc71')
 }
 for(let j of [-.16,.16])oval(...P(x+j,y,1.02),4,5,null,'#f8ad50',2)
 for(let j=0;j<=8;j++)line([[x,y,1.92],[x+.97*k(j*pi/8),y,1.92+.65*s(j*pi/8)]],'#dea158',1.6);
 rosette(x,y,1.96,.25,'#ffcb68')
 }else{
 for(let i of [-.99,.03]){
 flat(x+i,y,.24,.95,0,1.66,night?'#e88533':'#42687a')
 poly([[x+i,y,.42],[x+i+.8,y,1.88],[x+i+.95,y,1.88],[x+i+.23,y,.42]],'#ffe8b340')
 }
 line([[x,y,.1],[x,y,2.49]],ink,3);line([[x-1,y,1.93],[x+1,y,1.93]],ink,4)
 for(let j of [-.13,.13])line([[x+j,y,.7],[x+j,y,1.22]],'#ffd180',3)
 }
 for(let d of [-1,1]){
 let u=x+1.27*d;
 box(u-.085,y,.17,.18,0,2.74,'#ffdd98','#a2543a','#fff3c1')
 box(u-.17,y,.34,.31,0,.34,'#b96643','#8a4635','#fac781')
 }
 lights.push(P(x,y,2.34))
}
function signboard(x,y,z,title,f){
 box(x-2.59,y,5.18,.19,z,.86,f,'#543742','#ffdd8c')
 flat(x-2.59,y+.19,z,5.18,0,.045,'#fcb950')
 for(let d of [-1,1])rosette(x+2.19*d,y+.2,z+.43,.24,'#f5b758')
 lettering(x,y+.21,z+.29,title,.86)
}
function canopy(x,y,w,z,color){
 let n=Math.ceil(w/.46);
 for(let i=0;i<n;i++){
 let u=x+i*w/n,v=u+w/n;
 poly([[u,y,z],[v,y,z],[v,y+.76,z-.41],[u,y+.76,z-.41]],i%2?'#ffe3aa':color);
 flat(u,y+.76,z-.59,w/n,0,.18,i%2?'#dba167':color)
 }
}
function bicycle(x,y,z,color){
 c.save();c.translate(...P(x,y,z));c.transform(.91,.296,0,1,0,0);
 for(let d of [-24,24]){
 oval(d,-15,14.7,14.7,null,'#282b40',3.3);oval(d,-15,12.5,12.5,null,'#f8c682',1)
 for(let i=0;i<6;i++)path([[d,-15],[d+13*k(i*pi/3),-15+13*s(i*pi/3)]],null,'#bd9d89',.85)
 }
 for(let seg of [[[-24,-15],[-7,-34],[0,-15],[-24,-15]],[[-7,-34],[16,-33],[0,-15]],[[24,-15],[13,-40],[18,-42]]])path(seg,null,color,3)
 path([[-16,-36],[-5,-36]],null,ink,4);oval(0,-15,3,3,ink)
 c.restore()
}
function windowScene(u,y,type,side){
 flat(u-1.27,y,.38,2.54,0,1.99,'#ffdc91');flat(u-1.2,y,.47,2.4,0,1.82,ink);
 flat(u-1.12,y,.54,2.24,0,1.66,night?'#cb6b3d':'#315767')
 if(type===2||type===8){
 for(let j=0;j<2;j++){
 let x=u-.52+j*1.05;
 poly([[x-.35,y,1.95],[x-.14,y,2.04],[x,y,1.9],[x+.14,y,2.04],[x+.35,y,1.95],[x+.25,y,1.54],[x+.32,y,.98],[x-.32,y,.98],[x-.25,y,1.54]],['#f2b944','#c84334','#e1dfc9','#1ea988'][j+(side>0?2:0)])
 lettering(x,y,1.29,String(4+j+(side>0?6:0)),.64,j?'#fff3c1':'#173550')
 }
 }else if(type===9){
 bicycle(u,y,.73,side===1?'#ffca54':'#ff7744')
 }else if(type===11||type===10){
 for(let row=0;row<3;row++){
 let z=.58+.53*row;
 for(let i=0;i<15;i++)flat(u-1.08+i*.144,y,z,.122,0,.29+.17*random(),pick(['#bf6436','#d8a441','#3e9386','#d5d5ab','#a3414a']))
 flat(u-1.12,y,z,2.24,0,.06,'#efbc64')
 }
 }else if([1,3,4,5,7].includes(type)){
 for(let z of [.64,1.14,1.64]){
 for(let i=0;i<7;i++){
 let x=u-.9+.295*i;
 flat(x,y,z,.21,0,.15+.15*random(),type===5?'#ff7e3b':pick(['#f4af48','#ec6745','#ffe094']));
 flat(x,y,z+.1,.21,0,.042,'#fff6d5')
 }
 flat(u-1.12,y,z,2.24,0,.054,'#f5b967')
 }
 }else{
 for(let i=-4;i<=4;i++)flat(u+i*.25,y,.54,.053,0,1.66,ink);
 for(let z of [.88,1.73])flat(u-1.12,y,z,2.24,0,.06,ink)
 }
 poly([[u-1.12,y,.54],[u+.16,y,2.2],[u+.64,y,2.2],[u-.81,y,.54]],'#ffe6bb27')
 box(u-1.34,y,2.68,.21,.32,.14,'#94553f','#984b3a','#ffd581')
}
function premises(x,side){
 let type=district*2+side,y=-7.74;
 let color=['#e7a764','#f4ba7c','#d9824d','#ea9d59','#cf8e4e','#d8b979','#c0793b','#efb05d','#f7d097','#9eafb5','#eebb75','#ecba9b'][type];
 let h=[6.43,4.61,4.32,4.31,4.2,4.74,4.2,4.14,6.11,4.61,6.8,5.07][type];
 if(type===6){
 fort(x-5,y-.34);
 doorway(x,y-.33,type);signboard(x,y-.28,2.72,shops[district][side],'#734531')
 for(let d of [-1,1]){
 for(let q=0;q<3;q++)flat(x+d*2.52-.56+q*.45,y-.33,1.98,.099,0,.45,'#562e2c')
 }
 return
 }
 let [a,b]=P(x,y);
 box(x-5.08,y-4,10.16,4,0,h,grad(a,b+45,a,b-190,'#a8644c',color,color,'#ffda9d'),'#9b5342','#fbd08d')
 pad(x-4.74,y-3.65,9.48,3.22,'#c87f54',h+.01)
 for(let i=0;i<5;i++)line([[x-4.7,y-.54-.65*i,h+.02],[x+4.7,y-.54-.65*i,h+.02]],'#863d3c52',1)
 for(let z of [.06,h-.26,h])box(x-5.17,y-4.05,10.34,4.19,z,.14,'#bd6c46','#8c4b3b','#ffdd97')
 for(let i=0;i<540;i++){
 let u=x+10*random()-5,v=h*random();
 c.fillStyle=i%2?'#97473226':'#ffffdf31';c.fillRect(...P(u,y,v),.44+3.6*random(),1.26)
 }
 if(type===5||type===7||type===9){
 for(let j=0;j<46;j++)line([[x-5+j*.22,y-.04,h+.21],[x-5+j*.22,y-4,h+.21]],j%2?'#32566b':'#497383',7)
 }else{
 tank(x+3.85,y-2.45,h+.28)
 ac(x-4.75,y,h-1.27)
 }
 if(h>5.5){
 for(let i=-3;i<=3;i++){
 let u=x+i*1.13;
 portal(u,y,.45,1.05,4.07,night?'#ffc96a':ink,'#bb734d')
 for(let j=-1;j<=1;j++)flat(u+j*.22,y,4.08,.043,0,1.05,'#56838c')
 flat(u-.44,y,5.09,.88,0,.042,'#ec9759')
 }
 box(x-5,y,10,.29,3.94,.14,'#bc6642','#99522a','#ffe5a7')
 }
 for(let i=-8;i<=8;i++)rosette(x+i*.51,y,h-.53,.114,'#994a34')
 for(let d of [-1,1]){
 windowScene(x+d*3.19,y,type,d)
 if(type===7){
 let u=x+d*3.19
 flat(u-1.06,y,.56,2.12,0,1.49,accent)
 oval(...P(u,y,1.52),17,17,'#f8b846',ink,2)
 rosette(u,y,1.53,.37,'#b95331')
 lettering(u,y,.79,d===1?'البريمي':'دوري الحواير',.52)
 }
 if(type!==0&&type!==10)canopy(x+d*3.19-1.53,y,3.06,2.94,type===1?'#be4136':accent)
 for(let u of [x+d*4.85,x+d*1.68]){
 box(u-.11,y,.22,.23,0,3.73,'#fce2ac','#c08757','#fff0b7');
 for(let z of [.27,3.33])box(u-.16,y,.32,.34,z,.16,accent,shade,'#fff2c3')
 }
 }
 doorway(x,y,type);signboard(x,y+.05,2.84,shops[district][side],side===0?accent:ink)
 if(type===4){
 for(let d of [-1,1])for(let j=0;j<3;j++){
 let u=x+3.11*d+j*.91-.91;
 box(u-.41,y+.01,.82,.71,0,.47,'#9a4829',shade,'#e9a34f')
 for(let q=0;q<49;q++)oval(...P(u+.36*s(q),y+.38+.3*k(q*1.736),.49+.051*k(q)),3.7,2.82,pick(['#7f331a','#904322','#d28821','#61351c']))
 }
 }
 if(type===9)for(let d of [-1,1])bicycle(x+d*3.08,y+.53,.04,d===1?'#f24937':'#efa44c')
 if(type===0||type===11)for(let d of [-1,1])bed(x+d*3.32,y+.44,1.15,true)
 if(type===2||type===5||type===8)for(let d of [-1,1]){
 let u=x+3.36*d;
 for(let i=0;i<5;i++)oval(...P(u+i*.35-.66,y+.36,.32),8,8,'#de6031',ink,1.3)
 for(let z of [.16,.39])line([[u-1.03,y+.56,z],[u+1.03,y+.56,z]],ink,3.2)
 }
 if(type===1||type===3)for(let d of [-1,1]){
 let u=x+3.07*d;
 box(u-.04,y+.66,.08,.08,0,.8,ink);
 discAt(u,y+.66,.8,.51,'#ce7335')
 for(let j of [-.2,.2]){
 let [a,b]=P(u+j,y+.66,.83);c.fillStyle='#fff4ca';c.fillRect(a-4,b-10,8,11);oval(a,b-10,4,2,'#5c302c')
 }
 flutters.push(P(u,y+.66,1.12))
 }
}
function compound(){
 // Distant houses stagger up the foothills
 for(let j=-1;j<=6;j++){
 let x=j*6-3,y=-13.25,h=3.8+random()*4;
 box(x,y-4,5.98,4,0,h,pick(['#ce744e','#eda562','#e4ab7a']),'#a45349','#f9cf8d');
 box(x-.12,y-4.1,6.18,4.25,h,.15,shade,shade,light)
 for(let u=x+.42;u<x+5.5;u+=1.4)for(let z=1;z<h-1.87;z+=2.74){
 flat(u,y,z,.85,0,1.27,night&&random()>.4?'#ffb55f':'#384451');
 flat(u+.37,y,z,.04,0,1.26,shade);flat(u,y,z+.89,.85,0,.07,shade);
 }
 tank(x+1,y-2,h+.2)
 }
 for(let j=-6;j<7;j++){
 if(j>-4&&j<3)continue;
 let x=j*5.3-1.1,y=-8.08,h=4.12+s(j);
 box(x,y-3,5.3,3,0,h,j%2?'#f3b57b':'#d59065','#b56147','#ffdda6')
 flat(x,y,.04,5.3,0,.21,'#bd714a')
 box(x+.1,y,.26,.32,0,h+.12,'#ffdc98','#a04e36','#ffdc9f')
 for(let m=0;m<9;m++)rosette(x+.44+.57*m,y,h-.42,.098,'#843f2c')
 for(let u of [x+.98,x+4.28]){
 portal(u,y,.49,.79,1,ink,'#ffda95')
 for(let d of [-.19,.02,.23])flat(u+d,y,1,.034,0,.86,'#b46a3b')
 box(u-.53,y,1.06,.19,.88,.11,'#c07751',shade,light)
 }
 for(let i=0;i<3;i++)line([[x+1.86,y,.28+i*.66],[x+3.44,y,.28+i*.66]],shade,2)
 
 box(x,y-3,5.3,3,h,.18,shade,'#a8553b',light)
 ac(x+.16,y,h-1);portal(x+2.65,y,.77,1.91,.04,'#73392a','#ffdda1')
 for(let i=0;i<7;i++)flat(x+1.98+.2*i,y,.09,.17,0,1.76,'#a45b36')
 for(let z of [.25,1.55])for(let q=0;q<7;q++)oval(...P(x+2.06+.2*q,y,z),1.45,1.46,'#edb965')
 for(let d of [-1,1])oval(...P(x+2.66+d*.12,y,.88),3,4,null,light,1.5)
 
 }
 for(let [x,w] of [[-17.4,4.49],[-3.13,5.3],[12,5.77]]){
 box(x,-8.7,w,1.02,0,2.27,'#e8a563','#ab543b','#ffebb8')
 box(x,-8.74,w,1.13,2.19,.14,'#b66239',shade,'#ffe4b1')
 for(let u=.12;u<w;u+=1.22)box(x+u,-8.24,.26,.8,0,2.55,'#ffcd83','#bc6c42',light)
 }
 if(district===2){
 for(let u of [-17,-15,-2.5,.74,13.12,15.22])palm(u,-8.69,1.07+random()*.49)
 }
 premises(-8,0);premises(7,1)
 // Directional enamel district plaque
 box(-2.21,-7.55,3.18,.18,.97,.98,accent,ink,light)
 lettering(-.62,-7.34,1.29,districts[district],.63)
 for(let x of [-24.7,-20.5,-15.25,-2.55,1.5,13.65,19.68,24.61]){
 bed(x,-7.38,.93,true)
 palm(x,-7.38,1.08+.22*random())
 }
 for(let x of [-17.36,.9,16.66])lamp(x,-7.19)
 if(district===1||district===3){
 for(let x of [-19.52,18.5]){
 box(x-1.64,-7.89,3.3,1.01,0,.86,'#a25430','#7f332a','#d7823c')
 for(let j=0;j<6;j++){
 let u=x-1.4+j*.56
 for(let q=0;q<12;q++)oval(...P(u+.18*s(q),-7.39+.29*k(q*2.7),.9+.14*s(q*.24)),5,5,['#cf4229','#feb431','#889b40','#f9c952','#7c9944','#ef6326'][j])
 }
 for(let d of [-1,1])line([[x+d*1.53,-7.05],[x+d*1.53,-7.05,2.59]],ink,4)
 canopy(x-1.66,-7.9,3.32,2.84,district===1?'#c54c31':accent)
 }
 }
 
 if(culture>15)for(let x of [-16.77,14.98]){
 box(x-.68,-7.63,1.36,.15,.34,1.68,'#163647',ink,light);
 let [a,b]=P(x,-7.47,1.46);
 oval(a,b,15,15,'#ea6643',ink,1.8);path([[a-14,b-5],[a+14,b+5]],null,ink,1.5)
 path([[a,b+15],[a-6,b],[a,b-15]],null,ink,1.6)
 lettering(x,-7.47,.76,culture>55?'دوري الحواير':'فوق السلة',.38)
 }
}
function forecourt(){
 for(let x=-31;x<=34;x+=1.5){
 box(x,7.45,1.5,.27,0,.16,'#865040','#a46342','#ffcf8c')
 }
 // A narrow falaj flows through the oasis. Other districts have shaded seating and a service road.
 if(district===2){
 pad(-43,7.8,86,2.26,'#226a65')
 pad(-43,8.11,86,1.82,'#28998b')
 for(let u=-28;u<=32;u+=1.6)box(u,9.85,1.58,.36,0,.23,'#975838','#c78155','#ffcd77')
 for(let x of [-8,7])for(let i=0;i<8;i++)box(x-1.23+i*.32,7.72,.294,2.55,0,.18,'#663d30','#96543b',i%2?'#db8a52':'#bd6d40')
 }else{
 for(let i=-7;i<9;i++){
 let u=i*4.07;
 bench(u-1,7.97);bed(u+1.96,8.22,.86,district!==4)
 }
 }
 pad(-48,10.76,96,5.3,'#514650');
 for(let i=-40;i<40;i+=3.1)pad(i,13.31,1.75,.12,'#dec9a9')
 for(let y of [10.87,15.83])pad(-47,y,94,.12,light)
 for(let x=-32;x<44;x+=1.02)box(x,10.28,1.01,.41,0,.14,'#895237',ink,Math.round(x)%2?'#645556':'#ebac4f')
 for(let i=-6;i<=10;i++){
 let x=i*4.7,y=17;
 if(district===2||i%3!==1)palm(x,y,.81+random()*.31)
 else bed(x,y,1.48,true)
 }
 for(let j=-6;j<=8;j++){
 let x=6*j,h=3+random()*2;
 box(x,19.6,6,5,0,h,'#e3926a','#a75d45','#ffdca3')
 pad(x+.3,20,5.35,4.11,'#c27451',h+.01)
 if(random()<.6)tank(x+4,22.9,h)
 }
}
function buildStreet(hour,weather){
 let cv=document.createElement('canvas');cv.width=3696;cv.height=2470;
 let prev=c;c=cv.getContext('2d');c.translate(1848,1280)
 c.lineJoin='round';night=hour>=19||hour<5;dusk=hour>=16||hour<8;wet=weather===3;
 seed(473);trees=[];lamps=[];lights=[];flutters=[];
 c.fillStyle=night?'#182346':'#edbd88';c.fillRect(-1900,-1300,3800,2600);
 c.save();c.translate(0,-207);sky();c.restore();
 c.fillStyle=grad(0,-626,0,-536,'#f7aa5500',night?'#60445f':'#edb277');c.fillRect(-1860,-626,3720,1900)
 c.save();c.beginPath();c.moveTo(-1850,-563);c.lineTo(1850,-563);c.lineTo(1850,1290);c.lineTo(-1850,1290);c.clip();seed(921);paving();c.restore()
 seed(721);compound();seed(44);forecourt()
 seed(111)
 if(!fronds){fronds=[crown(),crown(),crown()];shadowLeaves=fronds.map(shadowMask)}
 if(wet)for(let j=0;j<140;j++)oval(...P(random()*37-18.5,random()*13-6.5),random()*32,random()*4,'#96deed43')
 if(dusk&&!night){
 let a=c.createRadialGradient(122,-662,2,122,-662,524);
 a.addColorStop(0,'#fff3b182');a.addColorStop(1,'#ffb35a00')
 oval(122,-662,524,524,a)
 }
 cache=cv;c=prev
}
function streetShadows(t,hour,wind,weather){
 let dir=night?-.3:s((12-hour)*pi/14),dx=dir*162,dy=56+Math.abs(dir)*59;
 c.save();c.globalAlpha=weather===3||night?.12:.24;
 for(let [x,y,z] of trees){
 let u=x+4,v=y+194*z;
 if(v>335||u>980||u< -1100||v< -420)continue;
 let move=s(t*1.2+x)*wind,tx=u+dx*z+move*1.1,ty=v+dy*z;
 path([[u-8,v],[tx-6,ty],[tx+6,ty],[u+8,v]],'#271e33');
 c.save();c.translate(tx,ty);c.transform(z,-.08*z*dir,.26*z*dir,.45*z,0,0);
 c.rotate(move*.045);c.drawImage(shadowLeaves[Math.abs(Math.floor(x))%3],-140,-125);c.restore()
 }
 for(let [a,b] of lamps){
 let u=a-34,v=b+171,f=u+dx*.88,g=v+dy*.88;
 path([[u,v],[f,g],[f+13,g+1]],null,'#191633',5);path([[f+17,g],[f+43,g]],null,'#241735',7)
 }
 c.restore()
}
function halo(x,y,r,a,b){
 let g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b)
 oval(x,y,r,r,g)
}
drawStreet=function(ctx,t,hour,weather,index,id){
 c=ctx;district=id;culture=index;accent=accents[id];
 let band=hour<5||hour>=19?2:hour<8||hour>=16?1:0;
 let next=[id,weather,band,index>15,index>55].join();
 if(next!==key){buildStreet(hour,weather);key=next}
 c.save();c.drawImage(cache,-1848,-1280)
 let wind=weather===2?2.4:1;
 streetShadows(t,hour,wind,weather)
 if(id===2)for(let i=0;i<140;i++){
 let x=(i*.538+t*.64)%44-22;
 if(Math.abs(x+8)<1.43||Math.abs(x-7)<1.43)continue;
 let y=9+.7*s(i*21+t*.33)
 line([[x,y],[x+.15+.1*s(i+t),y]],'#abe5ce9c',1.6)
 }
 for(let i=0;i<3;i++)van((t*(i===1?3.6:4.6)+i*19+1.9*s(t*.86+i))%58-31,11.42+2.1*(i%2),['#d96541','#f9cc93','#4c7180'][i])
 for(let [x,y,z] of trees){
 c.save();c.translate(x,y);c.rotate(s(1.2*t+x)*.029*wind);c.scale(z/1.65,z/1.65);
 c.drawImage(fronds[Math.abs(Math.floor(x))%3],-220,-190);c.restore()
 }
 for(let [u,v] of flutters)for(let i=0;i<3;i++){
 let q=(i*.33+t*.42)%1;oval(u+6*s(9*q),v-q*32,1+q*4,4+q*5,'rgba(255,251,205,'+(.56-q*.55)+')')
 }
 if(culture>=36||id===1||id===3){
 for(let x of [-14,-1.62]){
 let prev=null;
 for(let i=0;i<=24;i++){
 let u=x+i*.57,h=5.59-1.1*s(i*pi/24);
 let p=[u,-7.42,h];
 if(prev){line([prev,p],ink,1.3);
 poly([prev,p,[u-.26+.085*s(t*4+i)*wind,-7.42,h-.46]],['#d45239','#ffd38b','#2d947e'][i%3])
 }
 prev=p
 }
 }
 }
 for(let i=0;i<11;i++){
 let x=(t*32+41*i)%1800-900,y=-643-26*s(i*27)+s(t+i)*5,f=6*s(t*6+i);
 path([[x-7,y+f],[x,y],[x+7,y+f]],null,night?'#171b33':'#4c4147',1.6)
 }
 for(let x of [-8,7]){
 let v=.51+.047*s(t*3)
 disc(x,-5.8,v,null,'#fff7c8',2.2)
 disc(x,-5.8,v+.08,null,'#10665a',1)
 }
 if(night){
 c.fillStyle='#0a20476d';c.fillRect(-1850,-1280,3700,2470);
 for(let [x,y] of lamps){halo(x,y,67,'#fff9ba','#ffbe5100');halo(x,y+172,235,'#ffce557d','#ffab5800')}
 for(let [x,y] of lights){halo(x,y,124,'#ffb64b80','#ff7e4100');halo(x-18,y+119,93,'#ffbd7170','#ffbb5700')}
 }
 if(id===4&&culture>55){
 let [x,y]=P(-8,-7.71,5.56);
 for(let i=0;i<8;i++){
 let u=x-140+40*i;
 oval(u,y-46+13*i,3.1,3.1,i===Math.floor(t*4)%8?'#ffe981':'#fcba55')
 }
 }
 if(weather){c.fillStyle=['','#6b769825','#fdb26842','#20456a4a'][weather];c.fillRect(-1850,-1280,3700,2470)}
 if(weather===3){
 c.beginPath();for(let i=0;i<1450;i++){let u=1680-(i*769+t*265)%3360,v=-1030+(i*1169+t*864)%2100;c.moveTo(u,v);c.lineTo(u-5,v+19)}
 style(null,'#d6edff64',1.25)
 for(let j=0;j<52;j++){
 let r=(.72*t+j*.317)%1;oval(...P(17*s(j*12),7*k(j*26)),8*r,3*r,null,'rgba(233,250,255,'+(.69-r*.68)+')',1)
 }
 }else{
 for(let j=0;j<(weather===2?221:61);j++)oval((j*307+t*21*wind)%2100-1050,s(j*123+t*.42)*549,weather===2?4:1.4,1,'#ffedb47b')
 }
 c.restore()
}
})();
