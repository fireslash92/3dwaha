// Walk-in cutaways. All furniture lives outside the walking rectangle.
// Cache one room at a time, independently of camera zoom and moving props.
const drawRoom=(()=>{
 const navy='#162d40',ink='#1c2236',gold='#efad52',cream='#fff0cc',red='#af453e',wood='#905239',walnut='#542e2d',aqua='#338b85',blue='#236176',mint='#81c5ae',sienna='#b67248',
 palette=[red,gold,blue,aqua,cream,'#c06749',mint],P=(...args)=>project(...args),sin=Math.sin,cos=Math.cos,TAU=Math.PI*2;
 const themes=[
 ['مجلس البيت','#f4ce96','#d89668','#922f39',gold],
 ['كرك الحارة','#75ab9c','#377673','#19505a','#ffb94d'],
 ['فنايل الفريق','#c9dbd1','#7192a0','#193956','#ff6c3d'],
 ['شاي على الجمر','#ecc093','#b76d48','#863c35','#f6bc51'],
 ['تمور الواحة','#dfbd77','#b98553','#355f48','#b8cc68'],
 ['مركز التدريب','#9fb9c0','#52768a','#1b4d69','#f4ac40'],
 ['حصن الخندق','#fac483','#c28251','#72393a','#feb550'],
 ['دوري الحواير','#b6d6ca','#61948a','#1d524e','#e6af49'],
 ['صالة اللياقة','#9cabbf','#566583','#282d4a','#fa7750'],
 ['دراجات البريمي','#d6c09c','#966e58','#3d4651','#fba746'],
 ['فصل الرياضة','#e7ddbd','#96b29e','#275d53','#cd8d37'],
 ['مكتبة الحارة','#aacaba','#467276','#5a3134','#ffbf64']
 ];
 let c,plate,key,room,night,label,plaster,shade,accent,trim,seed;
 function rnd(){return (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
 function shape(v,f,e,w=1){c.beginPath();c.moveTo(...v[0]);for(let i=1;i<v.length;i++)c.lineTo(...v[i]);if(f){c.closePath();c.fillStyle=f;c.fill()}if(e){c.lineWidth=w;c.strokeStyle=e;c.stroke()}}
 const poly=(v,...p)=>shape(v.map(a=>P(...a)),...p),line=(f,w,...v)=>poly(v,null,f,w),
 tile=(x,y,w,d,f,z=0)=>poly([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],f),
 panel=(x,y,z,w,h,f)=>poly([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],f),
 side=(x,y,z,d,h,f)=>poly([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],f);
 function box(x,y,z,w,d,h,f=wood,r=walnut,u=sienna){
 panel(x,y+d,z,w,h,f);side(x+w,y,z,d,h,r);tile(x,y,w,d,u,z+h)}
 function oval(x,y,rx,ry,f,e,w=1,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);if(f){c.fillStyle=f;c.fill()}if(e){c.strokeStyle=e;c.lineWidth=w;c.stroke()}}
 function glyph(x,y,z,s,size,f,max){
 c.save();c.translate(...P(x,y,z));c.transform(1,.325,0,1,0,0);c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='bold '+size+'px rim,Arial,sans-serif';c.fillStyle=f;c.fillText(s,0,0,max);c.restore()}
 function star(x,y,z,r,f){
 let v=[];for(let j=0;j<16;j++){let a=TAU*j/16,l=j%2?r*.56:r;v.push([x+l*cos(a),y+l*sin(a),z])}poly(v,f)}
 function glow(x,y,size,color){
 const g=c.createRadialGradient(x,y,0,x,y,size);g.addColorStop(0,color);g.addColorStop(1,'#ffad3700');oval(x,y,size,size,g)}
 function plant(x,y){
 const [a,b]=P(x,y);oval(a,b,21,8,'#36253742');oval(a,b-2,12,5,walnut);
 shape([[a-15,b-20],[a+15,b-20],[a+10,b],[a-10,b]],'#cd6840');
 shape([[a,b-20],[a+15,b-20],[a+10,b],[a+3,b]],'#903d32');
 oval(a,b-20,15,6,walnut,gold,3);shape([[a-11,b-9],[a,b-6],[a+11,b-9]],null,cream,2);
 for(let j=0;j<18;j++){
 let dir=j%2?1:-1,h=20+rnd()*39,u=dir*(13+rnd()*22);
 c.beginPath();c.moveTo(a,b-17);c.quadraticCurveTo(a+u*.4,b-h-28,a+u,b-h);c.quadraticCurveTo(a+u*.54,b-h-4,a,b-17);
 c.fillStyle=['#18544a','#2c7970','#479860','#9fb845'][j%4];c.fill()
 }}
 function rug(x,y,w,d,f){
 tile(x-.05,y+.08,w+.13,d,'#592c2e47');tile(x,y,w,d,ink);tile(x+.04,y+.04,w-.08,d-.08,f);
 for(const j of [0,1]){
 tile(x+.12,y+.13+j*(d-.3),w-.24,.035,trim);
 tile(x+.13+j*(w-.3),y+.12,.035,d-.24,trim);
 for(let i=.33;i<w-.23;i+=.39)star(x+i,y+.34+j*(d-.68),0,.12,cream);
 for(let i=.33;i<d-.23;i+=.39)star(x+.34+j*(w-.68),y+i,0,.12,trim);
 for(let q=0;q<w;q+=.094)tile(x+q,y+(j?d:-.08),.04,.08,cream)
 }
 tile(x+.5,y+.5,w-1,d-1,'#28183936');
 for(let i=.75;i<w-.6;i+=.66)for(let j=.75;j<d-.6;j+=.66)star(x+i,y+j,0,.135,'#f7d3994a');
 }
 function windowBay(y){
 // Mullioned opening onto the palms.
 const x=-6.56;
 side(x,y,.92,2.2,2.42,walnut);side(x+.01,y+.1,1.06,2,2.17,night?'#1e3764':'#6bc6d3');
 side(x+.01,y+.1,1.06,2,.95,night?'#405788':'#ffd491');
 for(let j=0;j<8;j++){
 let u=y+.1+j*.24;
 side(x+.02,u,1.06,.25,.47+rnd()*.44,night?'#16203a':'#bb7c57')
 }
 let a=y+.66;
 line(walnut,3,[x,a,1.06],[x,a+.1,2.46]);
 for(let i=0;i<11;i++){let u=i*.62;
 line('#295d54',3,[x,a+.1,2.46],[x,a+.1+cos(u)*.29,2.56+sin(u)*.34],[x,a+.1+cos(u)*.59,2.4+sin(u)*.4])}
 for(let j=0;j<3;j++)side(x+.03,y+.04+j*1.06,.99,.065,2.33,walnut);
 for(let j=0;j<3;j++)side(x+.04,y,1+j*1.08,2.2,.05,walnut);
 box(x,y-.12,.88,.24,2.46,.11,wood,walnut,cream);
 box(x,y-.07,3.28,.22,2.36,.12,wood,walnut,gold);
 if(!night){
 const a=y+.13;
 poly([[-5.63,a],[-5.63,a+2],[-1.14,a+3.3],[-1.14,a+1.3]],'#ffd78443');
 for(let i=0;i<3;i++)line('#49243120',2,[-5.63,a+i],[-1.14,a+1.3+i])
 }}
 function books(x,y,z,w){
 for(let u=0;u<w-.16;){
 let h=.27+rnd()*.24,b=.065+rnd()*.13,clr=palette[Math.floor(rnd()*7)];
 box(x+u,y,z,b,.28,h,clr,walnut,cream);
 panel(x+u,y+.281,z+.09,b,.024,gold);u+=b+.016}}
 function bike(x,y,z){
 c.save();c.translate(...P(x,y,z));c.transform(1,.325,0,1,0,0);
 for(let a of [-23,23]){
 for(let j=0;j<8;j++)shape([[a,0],[a+15*cos(j*.785),15*sin(j*.785)]],null,'#b5bec2',.75)
 oval(a,0,15,15,null,ink,3.7);oval(a,0,12.5,12.5,null,cream,.95)}
 shape([[-23,0],[-8,-18],[0,0],[-23,0],[-8,-18],[15,-18],[0,0]],null,gold,2.8);
 shape([[23,0],[13,-28],[21,-28]],null,ink,2.6);shape([[-8,-18],[-10,-24],[-16,-24],[-5,-24]],null,ink,2.8);
 oval(0,0,4,4,ink,cream,.8);c.restore()}
 function shirt(x,y,z,i){
 c.save();c.translate(...P(x,y,z));c.transform(1,.325,0,1,0,0);
 shape([[-3,-4],[0,-10],[3,-5]],null,cream,1.2);
 shape([[-6,-4],[-14,0],[-18,8],[-12,11],[-9,9],[-9,31],[9,31],[9,9],[12,11],[18,8],[14,0],[6,-4]],palette[i%7],ink,1.45);
 shape([[-5,-4],[0,1],[5,-4]],null,cream,1.8);
 shape([[-8,27],[8,27]],null,cream,1.3);
 c.font='bold 12px Arial';c.fillStyle=whiteInk(i);c.textAlign='center';c.fillText([7,4,23,3,11,8][i%6],0,19);c.restore()}
 function whiteInk(i){return i===4||i===1?navy:cream}
 function coffee(x,y,z){
 let [a,b]=P(x,y,z);oval(a,b,26,10,walnut,gold,1.6);oval(a,b-1,23,8,sienna);
 for(let j=-1;j<=1;j++){
 let e=a+j*11;oval(e,b+3,4.7,2,cream);c.fillStyle=cream;c.fillRect(e-4.5,b-3,9,6);oval(e,b-3,4.7,2,walnut,cream,1)}
 oval(a-13,b-16,10,7,null,walnut,3);
 shape([[a-7,b-3],[a-12,b-10],[a-6,b-19],[a-10,b-24],[a-1,b-32],[a+6,b-24],[a+1,b-17],[a+17,b-23],[a+6,b-11],[a+7,b-5]],gold,walnut,1.3);
 oval(a-2,b-31,2,2,cream);shape([[a-9,b-23],[a+5,b-23]],null,walnut,1.2);
 shape([[a-4,b-18],[a-7,b-10],[a-5,b-7]],null,cream,2)}
 function bench(y,n){
 for(let j=0;j<n;j++){
 let a=y+j*1.19;
 box(-6.52,a,0,.92,1.16,.42,accent,walnut,trim);
 box(-6.52,a,.42,.22,1.16,.66,accent,accent,cream);
 side(-6.29,a+.12,.55,.91,.34,trim);
 side(-6.28,a+.16,.61,.82,.22,accent);
 }}
 function weights(x,y,z){
 for(let j=0;j<2;j++){
 let a=x+j*1.2;
 line('#cad3d4',3,[a,y,z],[a+1,y,z]);
 for(let u of [.09,.19,.81,.91])oval(...P(a+u,y,z),4,8,ink,'#637484',1,-.3)
 }}
 function display(){
 // Fixtures on the north wall: the playing area remains unobstructed.
 const y=-4.94;
 for(let k=0;k<3;k++){
 let x=-5.91+k*4.04;
 panel(x,y,.25,3.92,2.61,'#401e252a');
 panel(x+.05,y,.3,3.82,2.55,'#f8c78029');
 if(room===0||room===1||room===3){
 if(room===0){
 box(x+.19,y,.99,3.52,.1,1.77,walnut,ink,gold);
 panel(x+.31,y+.1,1.11,3.28,1.53,'#73a4ad');
 oval(...P(x+2.62,y+.11,2.19),11,11,'#ffe08e');
 for(let j=0;j<2;j++)poly([[x+.31,y+.12,1.11],[x+.31,y+.12,1.73],[x+1.35+j*.6,y+.12,2.44-j*.17],[x+2.44,y+.12,1.75-j*.2],[x+3.59,y+.12,1.89],[x+3.59,y+.12,1.11]],j?'#934744':'#d6784f');
 for(let i=0;i<8;i++)panel(x+.31+.4*i,y+.13,1.11,.4,.2+.27*rnd(),i%2?'#c18650':gold)
 }else if(k===1){
 box(x+.15,y,1.15,3.6,.14,1.63,'#163e41',walnut,trim);
 glyph(x+1.95,y+.15,2.31,room===1?'كرك   •   قهوة':'شاي   •   حليب',15,cream,120);
 glyph(x+1.95,y+.15,1.69,'تمر   •   خبز عُماني',13,trim,120)
 }else for(let j=0;j<2;j++){
 let z=1.19+j*.77;
 box(x+.12,y,z,3.64,.4,.09);
 for(let i=0;i<9;i++){
 let u=x+.36+i*.38;
 box(u,y+.05,z+.09,.23,.22,.33,palette[(i+j)%7],walnut,cream);
 panel(u+.03,y+.28,z+.21,.17,.08,cream)
 }}
 }else if(room===2){
 line(ink,4,[x+.09,y+.24,2.58],[x+3.84,y+.24,2.58]);
 for(let j=0;j<4;j++)shirt(x+.57+j*.95,y+.26,2.35,(j+k*2)%7);
 }else if(room===4||room===11){
 box(x+.1,y,.02,3.72,.29,2.71,walnut,ink,sienna);
 for(let j=0;j<4;j++){
 let z=.13+j*.64;box(x+.1,y,z,3.72,.64,.08);
 if(room===11)books(x+.23,y+.33,z+.08,3.52);
 else for(let i=0;i<4;i++){
 let u=x+.6+i*.89;oval(...P(u,y+.46,z+.23),15,9,sienna,walnut,1.2);
 oval(...P(u,y+.46,z+.35),15,5,walnut,gold,1.6);
 for(let q=0;q<12;q++)oval(...P(u+(rnd()-.5)*.55,y+.46,z+.34+rnd()*.11),2.3,1.9,[walnut,'#d68929','#ac4e27'][k])
 }}
 }else if(room===5||room===8){
 if(room===5&&k===1){
 box(x+.54,y,1.36,2.8,.18,1.49,cream,navy,cream);panel(x+.65,y+.19,1.45,2.58,1.29,'#67939d');
 panel(x+1.4,y+.19,1.5,1.1,.71,cream);panel(x+1.48,y+.19,1.59,.94,.54,blue);
 for(let j=0;j<8;j++)line(cream,1.3,[x+1.6+j*.1,y+.48,1.6],[x+1.76+j*.055,y+.48,1]);
 oval(...P(x+1.96,y+.48,1.6),16,7,null,'#ed5229',3)
 }else if(room===8){
 panel(x+.23,y,.44,3.49,2.2,navy);panel(x+.29,y,.5,3.37,2.08,'#849fab');
 for(let i=0;i<2;i++)poly([[x+1+i*1.3,y,.5],[x+1.45+i*1.3,y,.5],[x+2.26+i*1.3,y,2.58],[x+1.81+i*1.3,y,2.58]],'#cedcda55')
 }else{
 for(let j=0;j<3;j++){
 let a=x+.58+j*1.3;
 poly([[a-.43,y,2.7],[a+.43,y,2.7],[a+.43,y,1.63],[a,y,1.19],[a-.43,y,1.63]],palette[(k+j)%4],cream,1.5);
 glyph(a,y,2,'0'+(1+j+k),14,cream,24)
 }}
 }else if(room===9)bike(x+2,y+.1,1.76);
 else if(room===6){
 box(x+.51,y,.84,2.92,.15,1.96,accent,wood,trim);
 panel(x+.64,y+.15,.96,2.66,1.72,cream);
 for(let j=0;j<4;j++)panel(x+.93,y+.17,1.21+j*.105,2.05-rnd()*.89,.039,wood);
 glyph(x+1.98,y+.18,2.08,['البريمي','الخندق','الحلّة'][k],17,accent,95)
 }else{
 panel(x+.06,y,1.12,3.77,1.62,wood);
 panel(x+.13,y,1.19,3.63,1.48,room===7?'#b17c47':'#234f47');
 if(room===7){
 for(let j=0;j<5;j++){let a=x+.29+j*.65,z=1.51+rnd()*.38;
 panel(a,y,z,.54,.65,j%2?'#f2db85':cream);oval(...P(a+.27,y,z+.58),2,2,red);
 for(let i=0;i<3;i++)panel(a+.06,y,z+.13+i*.1,.37,.026,blue)}
 }else{
 glyph(x+1.97,y,2.28,['الدفاع','خطة اللعب','الهجوم'][k],15,cream,125);
 for(let j=0;j<4;j++){
 let a=x+.6+j*.91;
 oval(...P(a,y,1.55+j%2*.26),4,4,null,cream,1.5);
 line(gold,1,[a+.1,y,1.55+j%2*.26],[a+.39,y,1.71])
 }}
 }
 }
 }
 function counter(){
 const y=-4.92;
 for(let k=0;k<3;k++){
 let x=-5.9+k*4.04;
 tile(x-.16,y,3.95,1.27,'#28233634');
 if(room===0){
 box(x,y,.05,3.78,.89,.4,red,walnut,accent);
 box(x,y,.45,3.78,.25,.41,accent,walnut,gold);
 for(let i=0;i<5;i++){
 let a=x+.05+i*.74;
 box(a,y+.23,.42,.69,.56,.09,trim,walnut,'#e79d5f');
 panel(a,y+.26,.53,.69,.27,i%2?cream:'#e7a068');panel(a+.1,y+.27,.6,.49,.14,accent)
 }
 }else if(room===5||room===8){
 for(let i of [0,3.24])box(x+.17+i,y,.02,.14,.57,1.06,navy,ink,'#bac4ce');
 for(let z of [.14,.67]){
 box(x+.06,y,z,3.66,.62,.085,navy,ink,'#466175');
 if(room===5)for(let j=0;j<7;j++){
 let [a,b]=P(x+.34+j*.51,y+.31,z+.3);
 oval(a,b,9,9,'#f17b34',ink,1.4);oval(a,b,4,9,null,ink,1);shape([[a-9,b],[a+9,b]],null,ink,1.1)
 }else weights(x+.67,y+.34,z+.28)
 }
 }else if(room!==11&&room!==4){
 box(x,y,0,3.83,.79,.77,accent,walnut,wood);
 for(let j=0;j<3;j++){
 let a=x+.08+j*1.24;
 panel(a,y+.81,.09,1.15,.59,wood);panel(a+.05,y+.82,.14,1.05,.49,accent);
 panel(a+.39,y+.83,.53,.35,.045,trim)}
 box(x-.06,y,.77,3.95,.91,.12,wood,walnut,'#ecc28b');
 if(room===3||room===1){
 coffee(x+.79,y+.54,.9);
 for(let j=0;j<4;j++){
 let a=x+1.9+j*.46;
 oval(...P(a,y+.49,.98),7,6,cream);oval(...P(a,y+.49,1.06),7,3,walnut,cream,1)}
 }else if(room===2){
 for(let j=0;j<3;j++)for(let i=0;i<=j;i++)box(x+.3+j*1.17,y+.16,.9+i*.11,.83,.56,.105,palette[(j+i+k)%7],walnut,palette[(j+i+k)%7])
 }else if(room===6){
 box(x+.59,y+.12,.9,2.51,.56,.3,sienna,walnut,gold);
 for(let j=0;j<2;j++){let a=x+.66+j*1.98;
 box(a,y+.11,.9,.47,.52,.65,sienna,wood,cream);
 for(let i=0;i<3;i++)box(a+i*.19,y+.51,1.55,.09,.12,.12,sienna,wood,cream)}
 for(let j=0;j<7;j++)box(x+1.1+j*.22,y+.52,1.2,.1,.11,.14,sienna,wood,cream)
 panel(x+1.67,y+.7,.9,.39,.27,walnut)
 }else if(room===9){
 for(let j=0;j<3;j++)oval(...P(x+1.08,y+.4,1+j*.13),23,10,null,ink,5);
 box(x+2.12,y+.24,.89,1,.45,.42,red,walnut,'#d8502f');panel(x+2.51,y+.7,1.05,.19,.2,cream)
 }else{
 books(x+.12,y+.18,.89,1.14);tile(x+1.62,y+.18,.89,.61,cream,.91);
 if(room===7){box(x+2.37,y+.46,.9,.98,.38,.045,navy,ink,aqua);panel(x+2.37,y+.46,.95,.98,.56,ink);panel(x+2.42,y+.46,1,.88,.46,'#75b3bb')}
 }
 }
 }
 }
 function build(){
 const cv=document.createElement('canvas');cv.width=1740;cv.height=1210;c=cv.getContext('2d');
 c.scale(2,2);c.translate(435,365);c.lineCap=c.lineJoin='round';seed=124+room;
 [label,plaster,shade,accent,trim]=themes[room];
 box(-6.92,-5.26,-.62,13.84,10,.51,'#482f38','#282735',wood);
 box(-6.92,-5.26,-.16,13.84,10,.14,sienna,wood,trim);
 const gym=room===5||room===8;
 for(let i=0;i<13;i++)for(let j=0;j<19;j++){
 let x=-6.5+i,y=-4.9+j*.5;
 tile(x,y,1,.5,gym||room===4||room===11?'#dca26c':'#f7cf99');
 tile(x,y,.985,.49,'rgba(113,48,34,'+(.02+rnd()*.16)+')');
 }
 box(-6.92,-5.26,0,13.84,.3,3.88,plaster,accent,cream);
 box(-6.92,-5,0,.36,9.74,3.88,plaster,shade,cream);
 for(let z of [0,3.62]){
 box(-6.6,-5,z,13.52,.16,.2,accent,walnut,trim);
 box(-6.62,-5,z,.18,9.74,.2,accent,walnut,trim)
 }
 for(let j=0;j<3;j++)windowBay(-4.42+j*3.05);
 for(let i=0;i<39;i++)panel(-6.44+i*.34,-4.92,3.13,.15,.17,shade);
 box(-1.85,-5,2.91,3.7,.24,.77,accent,walnut,trim);
 glyph(0,-4.74,3.3,label,21,cream,136);
 if(gym){
 tile(-4,-3,8,6,accent);
 for(let j of [-1,1]){line(cream,1.65,[-4,j*3],[4,j*3]);line(cream,1.65,[j*4,-3],[j*4,3])}
 line(cream,1.65,[0,-3],[0,3]);
 for(let r of [1.4,1.28]){let a=[];for(let j=0;j<50;j++)a.push([r*cos(j*TAU/50),r*sin(j*TAU/50)]);poly(a,r===1.4?cream:accent)}
 star(0,0,0,1,trim)
 }else if([0,6,11].includes(room)){
 rug(-4.59,-3,9.18,6,accent);
 for(let j=0;j<3;j++){let x=(j-1)*2.61;star(x,0,0,1.47,trim);star(x,0,0,1.32,navy);star(x,0,0,.95,cream);star(x,0,0,.73,red);star(x,0,0,.4,trim)}
 }else{
 tile(-4,-3,8,6,'#c57c4d4a');
 for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)star(i,j,0,.12,'#9a512f71')
 }
 display();counter();bench(-3.12,5);plant(-6.06,-3.81);plant(-6.04,3.7);plant(6.06,-3.81);
 for(let x of [-4.13,4.13]){
 line(walnut,2,[x,-4.35,4],[x,-4.35,3.4]);
 oval(...P(x,-4.35,3.09),10,9,cream);
 poly([[x-.39,-4.35,3.08],[x-.13,-4.35,3.45],[x+.11,-4.35,3.45],[x+.39,-4.35,3.08]],accent);
 glow(...P(x,-4.35,2.98),62,night?'#ffdc86bb':'#ffdc8655')
 }
 for(let j of [-1,1]){tile(j<0?-6.61:1.12,4.19,j<0?5.5:5.53,.34,accent)}
 tile(6.56,-4.96,.31,9.48,accent);
 box(-1.06,4.55,-.43,2.12,.68,.23,wood,walnut,plaster);tile(-1,3.55,2,.96,navy);
 for(let i=0;i<9;i++)tile(-.95+i*.23,3.63,.05,.8,'#518288');
 if(night){c.globalCompositeOperation='source-atop';c.fillStyle='#10184b37';c.fillRect(-435,-365,870,605)}
 plate=cv
 }
 return function drawRoom(ctx,t,hour,id){
 room=themes[id]?Number(id):0;night=hour<6||hour>=19;
 let current=room*2+Number(night);
 if(key!==current){build();key=current}
 c=ctx;c.save();
 const g=c.createRadialGradient(0,-60,0,0,-60,610);
 g.addColorStop(0,'#43646b');g.addColorStop(1,'#0b142b');
 c.fillStyle=g;c.fillRect(-2200,-1700,4400,3400);
 for(let i=-11;i<=11;i++){
 line('#f3d8aa0a',1,[i,-20],[i,20]);line('#f3d8aa0a',1,[-20,i],[20,i]);
 }
 oval(0,33,335,165,'#0712296b');
 c.drawImage(plate,-435,-365,870,605);
 for(let j=0;j<33;j++)oval(-251+j*15,104*sin(j*541)-65+11*cos(t*.41+j),1,1,'#ffe8a866');
 const y=3.96+.08*sin(t*3);
 for(let j=0;j<2;j++)line(j?trim:cream,2.9,[-.37,y+j*.23],[0,y+.18+j*.23],[.37,y+j*.23]);
 c.restore()
 }
})();
