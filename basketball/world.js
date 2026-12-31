// Painted environment in orthographic metres. Retain the static plate, animate only foreground accents.
var scenery,hoop;
(()=>{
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
function base(){
 c.fillStyle=night?"#665365":"#f3b777";c.fillRect(-1800,-640,3600,490);
 c.save();c.beginPath();c.rect(-2000,-323,4000,1550);c.clip();
 c.fillStyle=grad(0,-330,0,460,night?'#735269':'#faBD78',night?'#615065':'#ce7b52');c.fillRect(-2000,-324,4000,1800)
 for(let i=0;i<3800;i++){let x=random()*3300-1650,y=random()*1250-330;oval(x,y,random()*4,.7,random()<.45?'#fcd19a77':'#71454d44')}
 for(let a of [-24,18.7]){
 pad(a,-44,5,90,'#5e5660');pad(a+.15,-44,.08,90,light);pad(a+4.77,-44,.08,90,light)
 for(let i=-38;i<43;i+=3)pad(a+2.5,i,.1,1.4,'#ecd7b1')
 }
 pad(-52,12,104,5,'#595267');pad(-52,12.2,104,.07,light);pad(-52,16.8,104,.07,light)
 for(let i=-42;i<45;i+=3)pad(i,14.5,1.5,.1,'#ebd7ad');
 c.restore();
 // Paving and herringbone edge tiles
 pad(-18,-11.6,36,23,'#e7aa72');
 for(let i=-18;i<=18;i++)line([[i,-11.6],[i,11.4]],'#813f3626',1)
 for(let i=-11;i<=11;i++)line([[-18,i],[18,i]],'#813f3626',1)
 for(let i=-18;i<18;i++)box(i,11.45,1,.38,0,.11,i%2?'#c38842':'#534451',shade,i%2?'#ffc44c':'#746260')
 for(let i=-11;i<=11;i++)box(17.98,i,.35,1,0,.11,'#8c4f42',shade,i%2?'#ffc44c':'#746260')
}
function court(){
 let f=['#287679','#b35643','#38775c','#435682','#33699a','#744970'][district],paint=['#de6840','#34767c','#f0a94c','#ee7347','#efb24c','#4b9990'][district],e='#fff0cb';
 if(!restored){f='#738980';paint='#af6952'}
 pad(-15.05,-8.55,30.1,17.1,'#f9d199');pad(-14.9,-8.4,29.8,16.8,'#203e49');
 pad(-14,-7.5,28,15,grad(-430,-210,300,360,f,restored?'#275565':'#546966'));
 for(let a of [-1,1]){
 let edge=14*a,keyX=8.2*a;
 poly([[edge,-2.45],[keyX,-2.45],[keyX,2.45],[edge,2.45]],paint,e,3);
 disc(keyX,0,1.8,null,e,2.6)
 disc(12.4*a,0,1.25,null,e,2,a===1?pi/2:-pi/2,a===1?pi*1.5:pi/2)
 let theta=Math.asin(6.59/6.75),start=a===1?pi-theta:-theta;
 disc(12.4*a,0,6.75,null,e,3,start,start+2*theta)
 for(let b of [-1,1]){
 line([[edge,b*6.59],[10.94*a,b*6.59]],e,3);
 for(let i=0;i<4;i++)line([[a*(9.25+i*.94),b*2.45],[a*(9.25+i*.94),b*2.72]],e,3)
 }
 }
 line([[-14,-7.5],[14,-7.5],[14,7.5],[-14,7.5],[-14,-7.5]],e,3);
 line([[0,-7.5],[0,7.5]],e,3);
 disc(0,0,1.9,'#193f4a',e,3);disc(0,0,1.68,null,'#f3af63',1.6);
 let star=[];for(let i=0;i<16;i++){let r=i%2?1:1.55;star.push([r*k(i*pi/8),r*s(i*pi/8)])}poly(star,'#f6c478');disc(0,0,.91,paint,ink,2);
 for(let i of [-1,1])line([[i*.48,-.75],[i*.28,-.35],[i*.26,0],[i*.28,.35],[i*.48,.75]],ink,2);
 line([[-.9,0],[.9,0]],ink,2)
 // Interlocking outdoor sports tiles and screened sidelines.
 for(let i=0;i<56;i++){
 let x=-14+i*.5;
 pad(x,-7.5,.5,15,i%2?'#081f3603':'#e6ffe604')
 line([[x,-7.5],[x,7.5]],'#19284019',.65)
 }
 for(let i=1;i<30;i++)line([[-14,i*.5-7.5],[14,i*.5-7.5]],'#2e20201a',.58)
 if(restored){
 for(let y of [-7.94,7.94]){
 c.save();c.translate(...P(0,y));c.transform(1,.325,-.45,.55,0,0)
 c.fillStyle='#ffdc93';c.textAlign='center';c.textBaseline='middle';
 c.font='bold 23px rim,Arial,sans-serif';c.fillText(['حماسة','سوق البريمي','الخضراء','ساحة الخندق','صعراء','حارة القاضي'][district],0,-2,162)
 for(let side of [-1,1]){
 for(let i=0;i<4;i++){
 let x=(101+16*i)*side;
 path([[x,-10],[x+side*8,0],[x,10],[x+side*7,10],[x+side*15,0],[x+side*7,-10]],i===0?'#ffbc66':'#68c9b5')
 }
 path([[side*180,0],[side*531,0]],null,'#d8e6c991',1.8)
 }
 c.restore()
 }
 }
 // Scuffed clear coat and shoe marks concentrated around the lanes.
 for(let j=0;j<116;j++){
 let x=(j%2?10:-10)+s(j*47)*3,y=s(j*67)*3.2
 c.save();c.translate(...P(x,y));c.scale(1,.58);c.rotate(j*.517)
 c.beginPath();c.arc(0,0,4+j%14,j,j+.72);style(null,j%2?'#48172e21':'#fcfac421',.7+j%3*.59);c.restore()
 }
 pad(-14,-7.5,28,15,grad(0,-320,0,250,'#fff7a62b','#ffebaa04','#1016372e'))
 // Aggregate grain
 for(let i=0;i<6500;i++){let [x,y]=P(random()*29.7-14.85,random()*16.7-8.35);c.fillStyle=random()<.5?'#200d2718':'#fff2c422';c.fillRect(x,y,2+random()*2,1)}
 if(!restored)for(let j=0;j<20;j++){
 let x=random()*27-13.5,y=random()*14-7,v=[[x,y]];
 for(let i=0;i<7;i++){x+=random()*.6-.26;y+=random()*.4-.27;v.push([x,y])}line(v,'#2d343d9a',1.6)
 }
 if(wet)for(let i=0;i<125;i++){let [x,y]=P(random()*26-13,random()*13-6.5);oval(x,y,random()*46,random()*4,'#a9e1fa23')}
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
function house(x,y,w,h,shop,side=false){
 let d=4.2,front=pick(['#f9bb79','#ffcf8c','#ef9968','#eeb378']),r=pick(['#b3614c','#995454','#995752']);
 let a=side?0:1,b=side?-1:0;
 let X=i=>x+(side?w:i),Y=i=>y+(side?-i:0);
 // A softer ochre edge in the light, cool plaster in shadow.
 let [fx,fy]=P(x+w*.5,y)
 let facePaint=grad(fx,fy,fx,fy-h*40,r,front,front,'#efa271')
 box(x,y-d,w,d,0,h,facePaint,r,'#ffde9f');
 for(let i=0;i<135;i++){
 let u=s(873*i+24.1)*.49+.5,z=k(i*78.5)*.47+.5;
 c.fillStyle=i%2?'#ffde991f':'#6d30421b';
 c.fillRect(...P(x+w*u,y,z*h),1+i%4,1+i%2)
 }
 for(let i=0;i<2;i++){
 let u=i?w-.14:0;
 flat(x+u,y,.13,.14,0,h-.32,'#ffdda1')
 for(let z=.3;z<h-.3;z+=.43)flat(x+u,y,z,.14,0,.026,'#b56451')
 }
 flat(x,y,h-.56,w,0,.28,'#71244233')
 pad(x-.2,y,w+.25,.23,'#52203a38')
 
 for(let z of [0,h-.31,h])box(x-.08,y-d-.04,w+.16,d+.12,z,.15,z?'#a9614d':'#b56049','#7d4647','#ffe7aa');
 box(x+.35,y-d+.4,w-.7,d-.84,h+.16,.01,'','','#d98b62');
 for(let i=0;i<5;i++)line([[x+.37,y-.55-i*.63,h+.18],[x+w-.39,y-.55-i*.63,h+.18]],'#8647485c',.7)
 if(random()<.7)tank(x+1.4,y-1.6,h+.2);
 if(random()<.5){
 line([[x+w-.5,y-1,h],[x+w-.5,y-1,h+1.7]],ink,2)
 for(let t=0;t<4;t++)line([[x+w-1,y-1,h+1.7-t*.15],[x+w,y-1,h+1.7-t*.15]],ink,1)
 }
 let span=side?d:w;
 for(let i=.2;i<span-.29;i+=.52)flat(X(i),Y(i),h-.68,a*.26,b*.26,.17,'#924542')
 if(shop){
 flat(x+.25,y,0,w-.5,0,2.46,ink)
 for(let i=.4;i<w-.75;i+=1.08){
 flat(x+i,y,.2,.96,0,2.06,night?'#ed9345':'#325563')
 flat(x+i,y,.2,.07,0,2.06,'#fbd286');
 for(let j=0;j<2;j++)flat(x+i+.12,y,.4+j*.42,.8,0,.07,'#e99552')
 poly([[x+i+.12,y,1.15],[x+i+.48,y,2.18],[x+i+.94,y,2.18],[x+i+.5,y,1.15]],'#ffebbb44')
 }
 box(x,y,w,.14,2.68,.92,shop===1?'#234557':'#197575',ink,light)
 lettering(x+w/2,y+.17,2.98,shop===1?'كرك الحارة':shop===2?'بقالة الواحة':'سوق البريمي',.95)
 for(let i=0;i<16;i++){
 let q=x+i*w/16,v=q+w/16,l=i%2?'#f4ce8b':shop===2?'#308f85':'#dc543d';
 poly([[q,y,2.62],[v,y,2.62],[v,y+.9,2.29],[q,y+.9,2.29]],l)
 flat(q,y+.9,2.04,w/16,0,.25,i%2?'#cf8858':'#9d433c')
 }
 // Painted canopy penumbra, timber brackets and lanterns
 flat(x+.25,y,1.72,w-.5,0,.58,'#331c3455')
 for(let u of [x+.18,x+w-.17]){
 line([[u,y,1.58],[u,y+.86,2.1]],ink,2)
 let [a,b]=P(u,y+.9,1.86)
 path([[a,b-12],[a,b-4]],null,ink,2)
 oval(a,b+2,4.5,7,night?'#ffefb4':'#ffae4a',ink,1.4)
 }
 if(shop===1)for(let i of [1.1,w-1.1]){
 box(x+i-.04,y+.87,.09,.09,0,.67,ink);discAt(x+i,y+.9,.67,.44,'#f6b455');
 for(let j of [-.18,.16]){
 let [a,b]=P(x+i+j,y+.9,.67);
 c.fillStyle='#ffedbb';c.fillRect(a-2.7,b-8,5.4,8);oval(a,b-8,3,1.55,'#83402f')
 }
 for(let j of [-1,1])box(x+i+.66*j-.17,y+.72,.34,.34,0,.43,'#89433a','#673638','#f09555')
 }
 if(shop===2)for(let i=0;i<4;i++){let u=x+i*.96+.41;box(u,y+.13,.87,.63,0,.46,'#8b4234','#6b3932','#de9951');for(let j=0;j<14;j++)oval(...P(u+.78*random(),y+.21+random()*.53,.54),4,4,['#fd693d','#ffbf4f','#8ba043','#ced843'][i])}
 }else{
 for(let z=0;z+2.63<h;z+=3.2)for(let i=.45;i<span-1.25;i+=1.8){
 let door=z===0&&i<1;
 flat(X(i-.09),Y(i-.09),z+(door?0:.8),1.49*a,1.49*b,door?2.58:1.78,'#ffdc96');
 flat(X(i),Y(i),z+(door?0:.9),1.3*a,1.3*b,door?2.44:1.55,ink)
 if(door){
 const arch=(r,z)=>Array.from({length:17},(_,n)=>[X(i+.65+r*k(n*pi/16)),Y(i+.65+r*k(n*pi/16)),z+r*.72*s(n*pi/16)])
 poly(arch(.78,2.42),'#ffdf99','#85443b',1.5)
 poly(arch(.64,2.42),'#1e4b55','#b27947',1.2)
 for(let j=1;j<8;j++)line([[X(i+.65),Y(i+.65),2.42],arch(.61,2.42)[j*2]],'#ffc77f',1.15)
 for(let j=0;j<8;j++){flat(X(i+.04+j*.157),Y(i+.04+j*.157),0,.147*a,.147*b,2.31,j%2?'#773731':'#974530')
 for(let k of [.32,1.71,2.05])oval(...P(X(i+.11+j*.157),Y(i+.11+j*.157),k),1,1,'#ffbb55')}
 for(const center of [.325,.975])for(const z of [.66,1.48]){
 const pt=(u,v)=>[X(i+center+u),Y(i+center+u),z+v]
 poly([pt(0,.22),pt(.20,0),pt(0,-.22),pt(-.2,0)],'#432835','#efad5c',1.25)
 oval(...P(...pt(0,0)),2.4,2.4,'#edb561')
 }
 for(let j of [.48,.82])oval(...P(X(i+j),Y(i+j),1.17),3,4,null,'#ffc465',2)
 }else{
 flat(X(i+.11),Y(i+.11),z+1,1.07*a,1.07*b,1.32,random()<.68&&night?'#ffb244':'#476275');
 for(let j=1;j<=5;j++)flat(X(i+.215*j),Y(i+.215*j),z+.9,.045*a,.045*b,1.55,ink);
 flat(X(i),Y(i),z+1.6,a*1.3,b*1.3,.09,ink)
 }
 }
 if(!side)ac(x+1,y,h-.99)
 }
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
 path([[a,b],[a-35,b+35]],null,'#45293660',4)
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
function buildings(){
 for(let i=-7;i<=7;i++)i>=2&&house(i*5.4, -18.5,5.4,3.5+random()*4,false)
 for(let i=1;i<6;i++)house(-30,5*i,5,random()>.4?3.8:6.9,false,true)
 for(let i=0;i<5;i++)house(-23,4.2*i,4.2,i<1?3.65:7,false,true)
 if(district===3)fort(-3,-13.7);
 else if(district!==2)house(-5,-12.9,4.95,4,district===1?3:0);
 else for(let i=0;i<4;i++)palm(-4+i,-13,1+random()*.65)
 house(0,-12.7,6.2,3.9,1);house(6.4,-12.7,6.85,4.1,2);
 house(13.25,-12.7,5.4,7.1,district===1?3:0);
 for(let i=0;i<4;i++)house(19+i*5.6,-12.7,5.6,random()>.5?7:4,district===1?3:0);
 box(-17.8,-12.5,12,.42,0,1.39,'#ea9964',shade,'#ffe3a4');
 for(let i=-18;i<=-6;i+=2)box(i,-12.6,.48,.63,0,1.65,'#ffca8e',shade,light)
 // Painted timber gate and the neighbourhood workshop
 flat(-9.5,-12,0,2.64,0,1.63,ink);
 for(let i=0;i<14;i++){
 let x=-9.44+i*.18;
 flat(x,-11.96,.06,.17,0,1.53,i%2?'#75382d':'#995135');
 for(let z of [.32,1.27])oval(...P(x+.08,-11.94,z),1.2,1.2,'#efb65e')
 }
 for(let x of [-9.79,-6.9])box(x,-12.33,.34,.49,0,2.74,'#efaf69',shade,light)
 box(-9.9,-12.44,3.5,.7,2.19,.67,'#2c5054',ink,light)
 lettering(-8.16,-11.7,2.38,'ورشة الحارة',.68)
 for(let i=-8;i<9;i+=4)bench(i,10.48);
 for(let i of [-9.25,-1.23,6.69,11.38])bed(i,10.67,.97,district===2||culture>55);
 if(district===1){
 for(let i=0;i<4;i++){
 let x=-17.55,y=-7+i*2.55;
 box(x-.75,y-.6,1.45,1.34,0,.76,'#954c3c','#874437','#cc8649')
 for(let j=0;j<27;j++)oval(...P(x+s(j)*.59,y+.52*k(j*.52),.84),5,4,['#cb4e39','#df9131','#749839','#f9c248'][i]);
 line([[x,y],[x,y,2.6]],ink,4)
 for(let j=0;j<12;j++){
 let a=j*T/12,b=a+T/12;
 poly([[x,y,2.87],[x+1.35*k(a),y+1.35*s(a),2.3],[x+1.35*k(b),y+1.35*s(b),2.3]],j%2?'#ffcb8a':'#d55332')
 }
 }
 }
 if(district===2)for(let i=-14;i<=14;i+=3)bed(i,-10.45,1.4,true)
 
 for(let [x,y] of [[-16.75,-5],[-11,-11],[-4.1,-11],[-.48,-11.5],[6.55,-11.3],[14,-11.4],[17,-6.8],[-17,5],[-16,10],[-13,11],[18.2,11.3]]){
 box(x-.73,y-.73,1.46,1.46,0,.27,'#bb6650','#8c4342','#fdcb87')
 for(let i=0;i<30;i++){let u=x+random()-.5,v=y+random()-.5;poly([[u-.08,v,.3],[u+.08,v,.3],[u+random()-.5,v,.41+random()*.52]],pick(['#678344','#37604e','#aaa339']))}
 palm(x,y,(y>9?.58:x===6.55?1.60:.72)+random()*.38)
 }
 for(let i=0;i<9;i++)palm(-10+i*4.6,18.6,.7+random()*.19)
 for(let i=-12;i<15;i+=5)palm(24,i,.85)
 for(let i=-4;i<=4;i++){
 let x=i*3.7;
 if(i===0||i===2)continue;
 line([[x,-8.85],[x,-8.85,1.24]],ink,4);
 if(i<4&&i!==-1&&i!==1)for(let j=0;j<3;j++)line([[x,-8.85,.38*(1+j)],[x+3.7,-8.85,.38*(1+j)]],ink,2)
 if(i===1){for(let j=0;j<3;j++)line([[x,-8.85,.38*(1+j)],[x+3.2,-8.85,.38*(1+j)]],ink,2);line([[x+3.2,-8.85],[x+3.2,-8.85,1.24]],ink,4)}if(culture>=36){
 box(x,-8.87,3.2,.08,.09,1.03,i%2?'#cf5037':'#1b5364',ink,light)
 lettering(x+1.6,-8.76,.46,i%2?culture>75?'دوري الحواير':'فوق السلة':i===-4?'البريمي':'كرك الحارة',.64)
 }
 }
 for(let [x,y] of [[-15,-7.8],[-15,7.84],[15.45,-8],[15.37,7.82]])lamp(x,y)
 for(let i=0;i<11;i++)house(i*5-26,25,5,3.9,i%3===1?3:0)
}
let fronds,shadowLeaves;
// Build shadow masks once from the same silhouettes used for the crowns.
function shadowMask(src){
 let tile=document.createElement('canvas');tile.width=280;tile.height=250;
 let q=tile.getContext('2d');q.filter='blur(1.65px)';q.drawImage(src,8,11,264,228)
 q.filter='none';q.globalCompositeOperation='source-in';
 q.fillStyle='#241c36';q.fillRect(0,0,280,250);return tile
}
function daylight(t,hour,speed,weather){
 const a=(hour-12)*pi/14,dir=-s(a),tilt=Math.abs(dir),dx=dir*163,dy=43+tilt*65;
 c.save();c.globalAlpha=weather===3?.105:weather===1?.16:night?.11:.285;
 // Endpoint translation tracks both the height and the angle of each crown
 for(let [x,y,z] of trees){
 let u=x+4,v=y+194*z;
 if(v>324||u>800||u< -950||v< -426)continue;
 c.globalAlpha=(weather===3?.105:weather===1?.16:night?.11:.265)*(district===2?.78:1);
 let travel=s(t*1.2+x)*speed,tx=u+dx*z+travel*1.1,ty=v+dy*z;
 path([[u-8,v],[tx-5,ty],[tx+6,ty],[u+8,v]],'#271e33');
 c.save();c.translate(tx,ty);c.transform(z,-.08*z*dir,.26*z*dir,.45*z,0,0);
 c.rotate(travel*.045);c.drawImage(shadowLeaves[Math.abs(Math.floor(x))%3],-140,-125);c.restore()
 }
 for(let [a,b] of lamps){
 let u=a-34,v=b+171,f=u+dx*.88,g=v+dy*.88;
 path([[u,v],[f,g],[f+13,g+1]],null,'#191633',5);path([[f+17,g],[f+43,g]],null,'#241735',7)
 }
 for(let d of [-1,1]){
 let [x,y]=P(d*15.13,0),[u,v]=P(d*12.86,0);
 path([[x,y],[x+dx*.68,y+dy*.68],[u+dx*.74,v+dy*.74]],null,'#191734',9)
 let corners=[];
 for(let [w,h] of [[-1,.61],[1,.61],[1,.87],[-1,.87]])corners.push([u+dx*h-w*24,v+dy*h+w*22]);
 path(corners,'#30283a94','#221538',2.7)
 }
 c.restore()
}

function plate(hour,weather){
 const cv=document.createElement('canvas');cv.width=3560;cv.height=2300;let old=c;c=cv.getContext('2d');c.translate(1780,1070);
 c.lineJoin='round';seed(42);trees=[];lamps=[];night=hour>=19||hour<5;dusk=hour>=16||hour<8;wet=weather===3;
 base();
 c.save();c.beginPath();c.rect(-1780,-1070,3560,581);c.clip();c.translate(0,-201);sky();c.restore()
 for(let i=0;i<93;i++){
 let x=i*39-1790,y=-486+random()*17;
 c.fillStyle=night?'#343954':'#c47d58';c.fillRect(x,y-17,41,45)
 c.fillStyle=night?'#404465':'#e6a16c';c.fillRect(x+7,y-17,34,45)
 c.fillStyle=night?'#ffdf9d':'#925049';c.fillRect(x+10,y-14,5,9);c.fillRect(x+20,y-14,5,9)
 }
 let haze=grad(0,-520,0,-369,'#f4a15b00',night?'#44415b':'#f3b777');c.fillStyle=haze;c.fillRect(-1780,-520,3560,151)
 seed(565);court();seed(99);buildings();
 if(!fronds){
 seed(772);fronds=[crown(),crown(),crown()];shadowLeaves=fronds.map(shadowMask)
 }
 if(dusk&&!night){
 let glow=c.createRadialGradient(165,-591,8,165,-591,490);
 glow.addColorStop(0,'#ffdf8d8c');glow.addColorStop(1,'#ffbd6200')
 oval(165,-591,490,490,glow)
 }
 c=old;cache=cv
}
scenery=function(ctx,t,hour,weather,index,id,fixed){
 c=ctx;culture=index;district=id;restored=fixed;
 let h=hour>=19||hour<5?2:hour>=16||hour<8?1:0;
 let next=[h,weather,index>=36,index>=56,index>75,id,fixed].join();
 if(next!==key){key=next;plate(hour,weather)}
 c.save();c.drawImage(cache,-1780,-1070);
 let speed=weather===2?2.4:1;
 daylight(t,night?14:hour,speed,weather);
 if(dusk&&!night&&weather!==3){
 let shift=s(t*.095)*120
 let sheen=grad(-540+shift,-231,446+shift,327,'#ffd07800','#ffbf6112','#fa7b4b03','#ffeb9c18','#f7be4200');
 c.fillStyle=sheen;c.fillRect(-1780,-1070,3560,2300)
 }
 for(let i=0;i<12;i++){
 let u=(t*7*speed+237*i)%2770-1400,v=-695-85*s(i*37);
 oval(u,v,95,4,'#fff2be36');oval(u+50,v-7,35,4,'#fff2be36')
 }
 for(let i=0;i<8;i++){
 let u=(t*27+41*i)%2060-1030,v=-627-26*s(i*37)+s(t+i)*5;
 let flap=6*s(t*6+i);path([[u-7,v+flap],[u,v],[u+7,v+flap]],null,'#4c4147',1.6)
 }
 for(let i=0;i<3;i++)van((t*(i===1?3.75:4.5)+22*i+1.6*s(t*.82+i))%72-38,12.6+i%2*2.1,['#db6140','#f6ce99','#336370'][i]);
 for(let [x,y,z] of trees){
 c.save();c.translate(x,y);c.rotate(s(t*1.2+x)*.028*speed);c.scale(z/1.65,z/1.65);c.drawImage(fronds[Math.abs(Math.floor(x))%3],-220,-190);c.restore()
 }
 if(index>=56){
 for(let pair of [[-14.8,-3.7],[3.7,14.8]]){
 let pts=[];
 for(let i=0;i<=20;i++){
 let f=i/20,x=pair[0]+f*(pair[1]-pair[0]),h=3.23-.67*s(f*pi);
 if(i===0||i===20)line([[x,-9],[x,-9,h]],ink,3);
 pts.push([x,-9,h]);
 if(i>0)poly([pts[i-1],pts[i],[x-.19+.14*s(i+t*5),-9,h-.34-.08*s(i+t*5)]],[light,'#f07740','#25a89e'][i%3])
 }
 line(pts,ink,1.35)
 }
 }
 if(night){
 c.fillStyle='#091a427a';c.fillRect(-1780,-1070,3560,2300);
 for(let [x,y] of lamps){
 let g=c.createRadialGradient(x,y,4,x,y,69);g.addColorStop(0,'#fff6b5');g.addColorStop(1,'#ffb34200');
 oval(x,y,69,69,g)
 let b=c.createRadialGradient(x,y+170,1,x,y+170,271);b.addColorStop(0,'#ffcf6b66');b.addColorStop(1,'#ffa14100')
 oval(x,y+170,271,196,b)
 }
 c.globalCompositeOperation='screen';
 for(let i of [-1,1]){let x=i*346,y=i*112,g=c.createRadialGradient(x,y,0,x,y,429);g.addColorStop(0,'#77d0f63a');g.addColorStop(1,'#225eee00');oval(x,y,429,429,g)}
 for(let i of [2,4,8,10,12]){let [x,y]=P(i,-12.6,1.5),g=c.createRadialGradient(x,y,5,x,y,116);g.addColorStop(0,'#ffad3d99');g.addColorStop(1,'#ff851a00');oval(x,y,116,116,g)}
 c.globalCompositeOperation='source-over'
 }
 if(weather){c.fillStyle=['','#6b769825','#fdb26842','#1f41612e'][weather];c.fillRect(-1780,-1070,3560,2300)}
 if(weather===3){
 if(night){
 for(let [x,y] of lamps){
 for(let i=0;i<28;i++){
 let r=.5+.48*k(6*t+i*1.7),v=y+196+3*i
 oval(x+6*s(1.6*i),v,r*18,.96,'rgba(255,222,165,'+r*.37+')')
 }
 }
 }
 for(let i=0;i<45;i++){
 let u=(i*.652+t*.97)%1,[x,y]=P(s(i*468.52)*13,k(i*73.34)*7);
 oval(x,y,u*8,u*3,null,'rgba(214,238,253,'+(.52*(1-u))+')',.86)
 }
 c.beginPath();
 for(let i=0;i<1200;i++){let u=1780-(i*769+t*265)%3560,v=-920+(i*1169+t*864)%1900;c.moveTo(u,v);c.lineTo(u-5,v+19)}
 style(null,'#d6edff6e',1.3)
 }else{
 for(let i=0;i<(weather===2?245:60);i++)oval((i*307+t*21*speed)%2100-1050,s(i*123+t*.4)*540,weather===2?4:1.5,1,'#ffda936b')
 }
 c.restore()
}
hoop=function(ctx,d,n=0,ballLayer=null){
 c=ctx;c.save();c.lineJoin='round';c.lineCap='round';
 let x=d*15.13,q=d*12.86,j=d*12.4;
 oval(...P(x,0),29,10,'#1c122442');
 
 box(x-.28,-.38,.56,.76,0,1.14,'#253847','#152334','#475d65');
 for(let z of [.2,.89]){
 flat(x-.28,.38,z,.56,0,.065,'#ffae52');flat(x+.28,-.38,z,0,.76,.065,'#bc4e37')
 }
 let v=[[x,0,.9],[x,0,2.86],[x-.31*d,0,3.47],[q,0,3.47]];
 line(v,'#212b3a',12);line(v,'#586573',6);line([[x,0,2.27],[q,0,3.4]],ink,5)
 for(let a of [-1,1])line([[x-.4*d,0,3.4],[q,a*.76,3.65]],ink,3);
 let rect=(width,low,high)=>[[q,-width,low],[q,width,low],[q,width,high],[q,-width,high],[q,-width,low]];
 poly(rect(1,2.92,4.15),restored?'#c4edf4af':'#ecd6ac',ink,5);
 line(rect(.94,2.99,4.08),'#fff4dc',2);
 for(let a of [-1,1])for(let b of [3.06,4.02])oval(...P(q,.86*a,b),1.5,1.8,ink);
 if(restored)for(let w of [-.78,-.57])poly([[q,w,3.03],[q,w+.11,3.03],[q,w+.72,4.05],[q,w+.61,4.05]],'#fffdeb4a')
 line(rect(.39,3.07,3.61),'#b7462b',3)
 line([[q,0,3.05],[j,0,3.05]],'#9e3522',5);
 let ring=(a,z=0)=>[j+.34*k(a)*(1-.39*z)+d*n*.09*z,.34*s(a)*(1-.39*z),3.05-z*(.44+.27*n)];
 for(let i=0;i<10;i++){let a=i*T/10;line([ring(a),ring(a+.54,1)],'#fff3d8',1.15);line([ring(a),ring(a-.54,1)],'#fff3d8',1.15)}
 let r=Array.from({length:33},(_,i)=>ring(T*i/32));line(r,'#6b221d',5.3);line(r,'#ff642a',3.4);
 if(ballLayer){
  ballLayer()
  const front=r.slice(0,15)
  line(front,'#6b221d',5.3);line(front,'#ff642a',3.4)
  for(let i=0;i<5;i++){let a=i*T/10;line([ring(a),ring(a+.54,1)],'#fff3d8',1.1);line([ring(a),ring(a-.54,1)],'#fff3d8',1.1)}
 }
 c.restore()
}
})();
