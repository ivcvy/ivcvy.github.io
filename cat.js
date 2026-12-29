// a plush cat that follows the cursor and looks up when it rests
const cv=document.querySelector('canvas'),g=cv.getContext('2d'),TAU=Math.PI*2;
let W,H;function size(){const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}size();addEventListener('resize',size);
const cat={x:W*.83,y:H*.86,a:Math.PI/2,v:0,step:0},toy={x:W*.83,y:H*.86+60};
let state='look',t=0,left=2.5,clock=0,still=9,turnNo=0,look=1,shut=0,lick=0,cute=0,neck=0,hearts=[];
const NECK=Math.PI/3; // the head never turns more than 60° from the body
const lerp=(a,b,k)=>a+(b-a)*k,turn=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
function set(s,d){state=s;t=0;left=d??{look:2.6,groom:3.8,cute:3,sit:1.2,chase:99}[s]}
function point(e){still=0;toy.x=e.clientX;toy.y=e.clientY}
addEventListener('pointermove',point);addEventListener('pointerdown',point);
/* plush shape: wobbly, crisp outline */
function fluff(x,y,rx,ry,c,rot=0,fuzz=1){g.save();g.translate(x,y);g.rotate(rot);g.beginPath();
 const n=Math.max(24,Math.round((rx+ry)*1.1));
 for(let i=0;i<=n;i++){const q=i/n*TAU,j=(i%n%2?fuzz:-fuzz*.4)+Math.sin(i*12.9)*fuzz*.5;g.lineTo(Math.cos(q)*(rx+j),Math.sin(q)*(ry+j))}
 g.fillStyle=c;g.fill();g.restore()}
function line(pts,w,c){g.beginPath();g.moveTo(pts[0],pts[1]);g.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);g.lineWidth=w;g.lineCap='round';g.strokeStyle=c;g.stroke()}
const INK='#100e12',WHITE='#fff6f8';
function draw(){
 g.clearRect(0,0,W,H);
 const moving=Math.min(cat.v/120,1),s=Math.sin(cat.step);
 g.save();g.translate(cat.x,cat.y);const size=W<640?.55:.95;g.scale(size,size);
 g.save();g.scale(1.7,1.23);g.rotate(cat.a);
 g.save();g.translate(-38,8);g.scale(1,.6);const sh=g.createRadialGradient(0,0,20,0,0,98);
 sh.addColorStop(0,'rgba(128,128,128,.42)');sh.addColorStop(.6,'rgba(128,128,128,.24)');sh.addColorStop(1,'rgba(128,128,128,0)');
 g.fillStyle=sh;g.beginPath();for(let i=0;i<=120;i++){const q=i/120*TAU,r=98+(i%2?3:-3);g.lineTo(Math.cos(q)*r,Math.sin(q)*r)}g.fill();g.restore();
 /* tail */
 for(let i=0;i<22;i++){const k=i/21,w=Math.sin(clock*(state==='chase'?7:2.5)-k*3.5)*(6+20*k);
  fluff(-82-k*62*(1-cute*.4),w*k*1.4+cute*k*k*45,11-k*2,11-k*2,INK,0,1)}
 /* legs: diagonal pairs step together, tucked in when still */
 const m=moving,bob=Math.cos(cat.step*2)*1.5*m;
 for(const [front,side,p] of [[1,-1,1],[1,1,-1],[0,-1,-1],[0,1,1]]){
  if(state==='groom'&&front&&side>0)continue;
  const stride=Math.sin(cat.step)*p,lift=Math.max(0,Math.cos(cat.step)*p)*m;
  const sx=front?-24:-76,sy=side*18;
  const knead=state==='cute'&&front?Math.sin(clock*8+p)*4:0;
  const px=(front?lerp(38,31,m):lerp(-70,-84,m))+stride*19*m+knead;
  const py=side*(front?lerp(29,31,m):lerp(33,35,m));
  line([sx,sy,(sx+px)/2,(sy+py)/2+side*5,px,py],front?17:20,INK);
  fluff(px,py,11+lift*2,9+lift*1.5,WHITE,0,.6)}
 fluff(-70,0,33-bob,32-m*3,INK,0,1.2);
 fluff(-45,0,38+bob,27,INK,0,1.2);
 fluff(-24,0,27,29-m*2,INK,0,1.2);
 g.restore();
 /* head, drawn in face coordinates: ears up, nose down */
 let fa=cat.a-Math.PI/2+neck;
 if(state==='cute')fa=Math.sin(clock*2.5)*.28*cute;
 if(state==='groom')fa=turn(fa,cat.a-Math.PI/2+.5,.8);
 const hx=Math.cos(cat.a)*4,hy=Math.sin(cat.a)*4+(state==='groom'?lick*4:0);
 g.translate(hx,hy*.72-14);g.rotate(fa);const hs=lerp(.86,1,look);g.scale(hs*1.3,hs*1.3);
 for(const d of [-1,1]){
  g.save();g.translate(d*27,-28);g.rotate(d*.55);
  for(const [sc,c] of [[1,INK],[.5,'#8d566c']]){g.beginPath();g.moveTo(-16*sc,8);g.quadraticCurveTo(-7*sc,-24*sc,0,-24*sc);g.quadraticCurveTo(7*sc,-24*sc,16*sc,8);g.fillStyle=c;g.fill()}
  g.restore()}
 fluff(0,0,42,37,INK,0,1.2);
 const ey=lerp(23,1,look),er=lerp(6,13,look),blink=shut>.5||(clock%4.3<.13);
 for(const d of look>.3?[-1,1]:[]){g.globalAlpha=Math.min(1,(look-.3)*3);const ex=d*lerp(17,19,look);
  if(blink){line([ex-er,ey,ex,ey-er*.8,ex+er,ey],3,'#b5d455');continue}
  g.fillStyle='#bcdc50';g.beginPath();g.arc(ex,ey,er,0,TAU);g.fill();
  g.fillStyle='#09080a';g.beginPath();g.arc(ex,ey,er*.82,0,TAU);g.fill();
  g.fillStyle='#ffffffd9';g.beginPath();g.arc(ex+er*.3,ey-er*.35,er*.16,0,TAU);g.fill()}
 g.globalAlpha=1;
 const ny=lerp(33,17,look);
 for(const d of [-1,1]){line([d*25,ny,d*36,ny-2,d*48,ny-lerp(12,1,look)],1,'#fff');line([d*24,ny+5,d*34,ny+5,d*45,ny-lerp(4,-9,look)],1,'#fff')}
 fluff(0,ny,4.5,3,'#ff9db5',0,0);
 if(look>.4){line([-8,ny+8.5,-4,ny+9.5,0,ny+5],2,'#c7909f');line([0,ny+5,4,ny+9.5,8,ny+8.5],2,'#c7909f')}
 if(state==='groom'){if(lick>.4)fluff(3,ny+12,4,6,'#ff7f9f',0,0);
  fluff(16,ny+19-lick*9,13,11,WHITE)}
 g.restore();
 for(const h of hearts){g.globalAlpha=Math.max(0,h.l);g.fillStyle='#ff7f9f';g.font='22px system-ui';g.fillText('♥',h.x,h.y)}
 g.globalAlpha=1}
let last=performance.now();
function frame(now){
 const dt=Math.min((now-last)/1000,.05);last=now;clock+=dt;t+=dt;left-=dt;
 const dx=toy.x-cat.x,dy=toy.y-cat.y,dist=Math.hypot(dx,dy),far=dist>95;
 still+=dt;
 let speed=0;
 if(state==='chase'){
  cat.a=turn(cat.a,Math.atan2(dy,dx),Math.min(1,dt*7));
  speed=Math.min(230,(dist-55)*2.2);
  if(dist<82)set('sit',.6);
 }else if(far&&(still<.3||state==='sit'&&left<=0)){turnNo=0;set('chase')}
 else if(still>.6&&left<=0){
  /* cursor resting: take turns, with a short sit in between */
  if(state!=='look')set('look',99)}
 cat.v=lerp(cat.v,Math.max(0,speed),Math.min(1,dt*6));
 cat.x=Math.max(50,Math.min(W-50,cat.x+Math.cos(cat.a)*cat.v*dt));
 cat.y=Math.max(60,Math.min(H-60,cat.y+Math.sin(cat.a)*cat.v*dt));
 cat.step+=cat.v*dt*.075;
 /* head stays with the body and turns at most 60° towards where the cursor last rested */
 const off=dist>10?turn(0,Math.atan2(dy,dx)-cat.a,1):0;
 neck=lerp(neck,state==='chase'?0:Math.max(-NECK,Math.min(NECK,off)),Math.min(1,dt*6));
 const want={chase:0,sit:.2,look:1,groom:.75,cute:1}[state];
 look=lerp(look,want,Math.min(1,dt*7));
 cute=lerp(cute,state==='cute'?1:0,Math.min(1,dt*4));
 shut=state==='groom'||state==='cute'&&t%1.6>1.1?1:0;
 lick=state==='groom'?Math.abs(Math.sin(clock*7)):0;
 if(state==='cute'&&Math.random()<dt*3)hearts.push({x:cat.x+Math.random()*90-55,y:cat.y-40,l:1});
 hearts.forEach(h=>{h.y-=35*dt;h.l-=dt*.7});hearts=hearts.filter(h=>h.l>0);
 draw();requestAnimationFrame(frame)}
requestAnimationFrame(frame);
