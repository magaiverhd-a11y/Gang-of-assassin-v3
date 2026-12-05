// ===== v10 STAGE 6: BOSS FIGHT — the broken hole in the frozen lake. The colossal lake wyrm (she) rises partially out of the hole, grips the ice, attacks, sinks back =====
// world units: 1280x720 view (drawn at 1.5x to the 1920x1080 canvas). Hole + boss + lake share one parallax (par .5).
const BH={X:720,Y:520,RX:430,RY:66,T:24,par:.5,P:2400};
let BMODE=-1,BT=0,BPREV=0,BWET=0,BPART=[],BCRK=null,BHOLE=null,BUIK='',LAKEPULSE10=null,PUFF=null,BSTEAMT=0,BNOST=0;
const BWIN=[[0,4],[3.4,7.6],[7,12],[11.6,15.6]],BNAMES=['Submerged glow','Emerge','Attack','Retreat'],BCYC=16;
const sstep=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t);};
const eoBack=t=>{const c1=1.3,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2);};
function bPhase(t){return t<4||t>=15?0:t<7?1:t<12?2:3;}
function bState(t){
  const rise=t<4?0:t<6.6?eoBack(clamp((t-4)/2.6)):t<12.4?1:t<14.6?1-sstep(12.4,14.6,t):0;
  const rear=t<7?0:t<8.4?sstep(7,8.4,t):t<8.9?lerp(1,-1,sstep(8.4,8.9,t)):t<10.4?-1:t<12?-1+sstep(10.4,12,t):0;
  const jaw=clamp(.1+.38*(sstep(5,5.6,t)-sstep(6.3,6.9,t))+(rear>0?.42*rear:.85*(-rear)),0,1);
  const breath=sstep(8.75,9.05,t)*(1-sstep(10.1,10.5,t));
  const eyeO=clamp(.22+.78*sstep(4.4,5.3,t)-.7*sstep(12.3,13.3,t),.2,1);
  const gN=sstep(5.95,6.2,t)*(1-sstep(12.05,12.45,t)),gF=sstep(5.45,5.8,t)*(1-sstep(12.25,12.65,t));
  return {rise,rear,jaw,breath,eyeO,gN,gF};}
// ---------- tube with a CONSISTENT side (v9 tube flipped its lit side on vertical necks) ----------
function tube10(x,pts,wf,o){const Q=crPts(pts,o.n||12),N=Q.length,L=[],R=[],NX=[],fl=o.flip||1;
  for(let i=0;i<N;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const nx=-dy/d*fl,ny=dx/d*fl,w=wf(i/(N-1))/2;NX.push([nx,ny,w,Math.atan2(dy,dx)]);L.push([Q[i][0]+nx*w,Q[i][1]+ny*w]);R.push([Q[i][0]-nx*w,Q[i][1]-ny*w]);}
  const path=()=>{x.beginPath();x.moveTo(L[0][0],L[0][1]);for(const q of L)x.lineTo(q[0],q[1]);for(let i=N-1;i>=0;i--)x.lineTo(R[i][0],R[i][1]);x.closePath();};
  const off=f=>{x.beginPath();Q.forEach((q,i)=>{const[nx,ny,w]=NX[i],X=q[0]+nx*w*f,Y=q[1]+ny*w*f;i?x.lineTo(X,Y):x.moveTo(X,Y);});};
  // dorsal sail (membrane between long spines) behind the body
  if(o.sail){const T=[];for(let i=0;i<N;i+=o.sail.st){const[nx,ny,w]=NX[i],h=w*o.sail.h*(.55+.45*Math.sin(i/N*Math.PI));T.push([L[i],[L[i][0]+nx*h,L[i][1]+ny*h]]);}
    x.beginPath();x.moveTo(T[0][0][0],T[0][0][1]);for(let k=0;k<T.length;k++){const tp=T[k][1];if(k){const pv=T[k-1][1],mx=(pv[0]+tp[0])/2,my=(pv[1]+tp[1])/2,b=T[k][0],c=T[k-1][0];x.quadraticCurveTo(lerp(mx,(b[0]+c[0])/2,.35),lerp(my,(b[1]+c[1])/2,.35),tp[0],tp[1]);}else x.lineTo(tp[0],tp[1]);}
    x.lineTo(T[T.length-1][0][0],T[T.length-1][0][1]);x.closePath();x.fillStyle=o.sail.col;x.fill();
    for(const[b,tp]of T){x.beginPath();x.moveTo(b[0],b[1]);x.lineTo(tp[0],tp[1]);x.strokeStyle='#07060e';x.lineWidth=4;x.stroke();x.strokeStyle=o.sail.rim;x.lineWidth=1.2;x.stroke();
      x.beginPath();x.moveTo(lerp(b[0],tp[0],.15),lerp(b[1],tp[1],.15));x.lineTo(lerp(b[0],tp[0],.8)+6,lerp(b[1],tp[1],.8));x.strokeStyle=o.sail.vein;x.lineWidth=1;x.stroke();}}
  path();x.fillStyle=o.base||'#07060e';x.fill();x.save();path();x.clip();
  x.lineCap='round';off(-.62);x.strokeStyle=o.belly||'rgba(0,0,0,.6)';x.lineWidth=(o.bw||40);x.stroke();
  off(.5);x.strokeStyle=o.lit||'rgba(90,84,130,.3)';x.lineWidth=(o.lw||20);x.stroke();
  if(o.under){off(-.85);x.strokeStyle=o.under;x.lineWidth=o.uw||14;x.stroke();}
  const st=o.ss||3;for(let i=1;i<N-1;i+=st){const[nx,ny,w,ta]=NX[i];if(w<6)continue;const rows=Math.max(2,Math.round(w/14));for(let j=-rows;j<=rows;j++){const f=j/(rows+.5);if(o.vent&&f<-.35)continue;const cx=Q[i][0]+nx*w*f+((j&1)?Math.cos(ta)*st*2:0),cy=Q[i][1]+ny*w*f+((j&1)?Math.sin(ta)*st*2:0),rr=w/(rows+.5)*.9;
      x.beginPath();x.arc(cx,cy,rr,ta+Math.PI*.55,ta+Math.PI*1.45);x.strokeStyle=f>.2?(o.scaleL||'rgba(120,110,160,.42)'):(o.scale||'rgba(70,60,100,.38)');x.lineWidth=Math.max(1,rr*.16);x.stroke();}}
  // ventral scutes: transverse plates on the belly side
  if(o.vent)for(let i=1;i<N-1;i+=2){const[nx,ny,w]=NX[i],q=Q[i];x.beginPath();x.moveTo(q[0]-nx*w*.4,q[1]-ny*w*.4);x.quadraticCurveTo(q[0]-nx*w*.75+Math.cos(NX[i][3])*4,q[1]-ny*w*.75+Math.sin(NX[i][3])*4,q[0]-nx*w*1.02,q[1]-ny*w*1.02);x.strokeStyle=o.vent;x.lineWidth=2.2;x.stroke();}
  if(o.frost)for(let i=1;i<N-1;i++){const[nx,ny,w,ta]=NX[i];if(hsh(i,o.seed||3)%3)continue;const f=.62+(hsh(i,7)%30)/100,X=Q[i][0]+nx*w*f,Y=Q[i][1]+ny*w*f,l=4+hsh(i,9)%9;x.strokeStyle=o.frost;x.lineWidth=2;x.beginPath();x.moveTo(X-Math.cos(ta)*l,Y-Math.sin(ta)*l);x.lineTo(X+Math.cos(ta)*l,Y+Math.sin(ta)*l);x.stroke();}
  if(o.wet>0.02){off(.74);x.strokeStyle=`rgba(225,240,255,${o.wet*.3})`;x.lineWidth=2.5;x.stroke();}
  x.restore();path();x.strokeStyle=o.edge||'rgba(0,0,0,.85)';x.lineWidth=2;x.stroke();
  if(o.rim){x.beginPath();L.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.strokeStyle=o.rim;x.lineWidth=o.rimW||3;x.stroke();}
  if(o.rimR){x.beginPath();R.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.strokeStyle=o.rimR;x.lineWidth=o.rimRW||3;x.stroke();}
  if(o.spines)for(let i=3;i<N-3;i+=o.spines){const[nx,ny,w,ta]=NX[i],u=L[i],h=w*(o.spH||.5),b=w*.2,tx=Math.cos(ta),ty=Math.sin(ta);x.beginPath();x.moveTo(u[0]-tx*b,u[1]-ty*b);x.lineTo(u[0]+nx*h-tx*b*1.3,u[1]+ny*h-ty*b*1.3);x.lineTo(u[0]+tx*b,u[1]+ty*b);x.closePath();x.fillStyle=o.base||'#07060e';x.fill();if(o.rim){x.strokeStyle=o.rim;x.lineWidth=1.4;x.stroke();}}
  return {Q,NX,L,R};}
// ---------- the head (she): crowned, frilled, swept horns; local coords, snout at -348 facing left ----------
function bossHead10(x,s){const jaw=s.jaw,eyeO=s.eyeO,brt=s.breath;
  const P=(pts)=>{x.beginPath();pts.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();};
  // crown frill: long fanned spines with a translucent membrane and cold glowing veins (behind the skull)
  {const T=[];for(let k=0;k<8;k++){const t=k/7,b=[lerp(40,300,t),lerp(-120,-30,t)],a=lerp(-1.95,-.25,t),L=lerp(250,170,t)*(1+.12*Math.sin(k*2.1));T.push([b,[b[0]+Math.cos(a)*L,b[1]+Math.sin(a)*L]]);}
    x.beginPath();x.moveTo(T[0][0][0],T[0][0][1]);T.forEach(([b,tp],k)=>{if(!k){x.lineTo(tp[0],tp[1]);return;}const pv=T[k-1][1];x.quadraticCurveTo((pv[0]+tp[0])/2+(b[0]-tp[0])*.25,(pv[1]+tp[1])/2+(b[1]-tp[1])*.25,tp[0],tp[1]);});x.lineTo(T[7][0][0],T[7][0][1]);x.closePath();
    const g=x.createLinearGradient(0,-300,0,-40);g.addColorStop(0,'rgba(120,150,230,.32)');g.addColorStop(1,'rgba(40,50,110,.62)');x.fillStyle=g;x.fill();
    for(const[b,tp]of T){x.lineCap='round';x.beginPath();x.moveTo(b[0],b[1]);x.lineTo(tp[0],tp[1]);x.strokeStyle='#08070f';x.lineWidth=7;x.stroke();x.strokeStyle='rgba(200,220,255,.7)';x.lineWidth=1.6;x.stroke();
      x.beginPath();x.moveTo(lerp(b[0],tp[0],.1),lerp(b[1],tp[1],.1));x.quadraticCurveTo(lerp(b[0],tp[0],.5)+10,lerp(b[1],tp[1],.5)+6,lerp(b[0],tp[0],.85)+16,lerp(b[1],tp[1],.85)+10);x.strokeStyle='rgba(140,230,255,.45)';x.lineWidth=1.2;x.stroke();
      x.beginPath();x.arc(tp[0],tp[1],2.4,0,TAU);x.fillStyle='rgba(220,245,255,.9)';x.fill();}}
  // two great swept horns with frost crust
  const horn=(pts,w0)=>tube10(x,pts,t=>lerp(w0,3,Math.pow(t,.8)),{flip:-1,base:'#1c1a2e',lit:'rgba(200,205,235,.42)',lw:10,bw:10,ss:2,scale:'rgba(160,160,200,.4)',scaleL:'rgba(220,226,245,.55)',rim:'rgba(215,235,255,.85)',rimW:2.5,n:12,frost:'rgba(235,248,255,.8)',seed:5});
  horn([[150,-100],[300,-170],[470,-190],[640,-130]],70);horn([[200,-50],[360,-80],[500,-40],[570,30]],50);
  // lower jaw (rotates down around the hinge) + mouth interior
  const HG=[175,46],th=-jaw*.55,rot=(q)=>{const dx=q[0]-HG[0],dy=q[1]-HG[1],c=Math.cos(th),sn=Math.sin(th);return[HG[0]+dx*c-dy*sn,HG[1]+dx*sn+dy*c];};
  const up=[[-322,18],[-150,24],[60,30],[142,44],[175,46]],jt=[[-312,40],[-150,44],[142,44],[175,46]].map(rot);
  P(up.concat(jt.slice().reverse()));const mg=x.createRadialGradient(110,50,4,40,50,360);mg.addColorStop(0,'#ffb070');mg.addColorStop(.2,'#e0302c');mg.addColorStop(.6,'#5e0814');mg.addColorStop(1,'#1a0206');x.fillStyle=mg;x.fill();
  if(brt>0){x.save();x.globalCompositeOperation='lighter';const bg=x.createRadialGradient(-220,50,0,-220,50,220);bg.addColorStop(0,`rgba(220,245,255,${.75*brt})`);bg.addColorStop(1,'rgba(120,200,255,0)');x.fillStyle=bg;x.fill();x.restore();}
  x.save();x.translate(HG[0],HG[1]);x.rotate(th);x.translate(-HG[0],-HG[1]);
  const jw=[[-312,40],[-300,66],[-150,86],[40,90],[185,64],[175,46],[142,44],[-150,44]];P(jw);const jg=x.createLinearGradient(0,40,0,92);jg.addColorStop(0,'#1c1830');jg.addColorStop(1,'#3a0c1e');x.fillStyle=jg;x.fill();x.strokeStyle='rgba(0,0,0,.9)';x.lineWidth=2.5;x.stroke();
  for(let k=0;k<14;k++){const lx=-296+k*25,L=12+((k*7)%3)*5;P([[lx+4,45],[lx+14,45],[lx+9,45-L*.85]]);x.fillStyle='rgba(205,198,210,.85)';x.fill();}
  for(let k=0;k<6;k++){const lx=-120+k*50;P([[lx,86],[lx+16,88],[lx+3,122+(k%2)*14]]);x.fillStyle='#0c0a16';x.fill();}
  for(let k=0;k<9;k++){const lx=-280+k*36,L=10+(k*5)%14;P([[lx,70+k*1.6],[lx+5,71+k*1.6],[lx+2,70+k*1.6+L]]);x.fillStyle='rgba(200,235,255,.75)';x.fill();}
  x.beginPath();x.moveTo(-300,66);x.lineTo(-150,86);x.lineTo(40,90);x.strokeStyle='rgba(190,215,255,.4)';x.lineWidth=2;x.stroke();x.restore();
  // skull mass: cool moonlit top, red under-light from the hole below (fill only — no red lines across the face)
  const sk=[[290,-30],[240,-95],[120,-128],[0,-122],[-110,-98],[-230,-62],[-330,-26],[-348,0],[-322,18],[-150,24],[60,30],[200,50],[296,34]];
  const g=x.createLinearGradient(0,-128,0,48);g.addColorStop(0,'#2e3666');g.addColorStop(.45,'#1c1c3c');g.addColorStop(1,'#4a1228');P(sk);x.fillStyle=g;x.fill();x.strokeStyle='rgba(0,0,0,.9)';x.lineWidth=2.5;x.stroke();
  for(let k=0;k<15;k++){const lx=-300+k*24,L=12+((k*7)%3)*5;P([[lx-6,22+k*.4],[lx+6,23+k*.4],[lx+1,22+L]]);x.fillStyle='rgba(215,205,212,.85)';x.fill();}
  for(const lx of[-280,-110,60]){P([[lx-8,22],[lx+8,24],[lx,64]]);x.fillStyle='rgba(240,232,232,.9)';x.fill();}
  // brow spikes (silver rims), head plates, frost on the crown, moonlit top ridge
  for(let k=0;k<9;k++){const lx=-100+k*42,ly=-100-Math.sin(k/8*Math.PI)*24;P([[lx-14,ly+8],[lx+30,ly-48-((k*13)%20)],[lx+18,ly+10]]);x.fillStyle='#0c0a16';x.fill();x.strokeStyle='rgba(190,210,255,.6)';x.lineWidth=1.5;x.stroke();}
  x.strokeStyle='rgba(150,150,205,.55)';x.lineWidth=2.5;for(const seg of[[[-230,-62],[-180,-20],[-60,-10],[60,-30],[150,10],[290,-30]],[[-110,-98],[-120,-40]],[[0,-122],[20,-50]],[[120,-128],[150,-60],[220,-40]],[[-300,-10],[-200,0]],[[60,30],[90,-5]]]){x.beginPath();seg.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();}
  x.beginPath();sk.slice(0,8).forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.strokeStyle='rgba(200,222,255,.85)';x.lineWidth=3.5;x.stroke();
  for(let k=0;k<12;k++){const lx=-300+k*48,ly=k<3?-30-k*20:-96-Math.sin(k/11*Math.PI)*28;x.strokeStyle='rgba(235,246,255,.7)';x.lineWidth=2;x.beginPath();x.moveTo(lx,ly+4);x.lineTo(lx+14+(k%3)*4,ly+2);x.stroke();}
  // the giant eye: open with the phase; heavy lid; glow added later in the light pass
  x.save();x.translate(-80,-66);x.rotate(.12);
  x.beginPath();x.ellipse(0,0,58,22,0,0,TAU);x.fillStyle='#14040a';x.fill();
  const ig=x.createRadialGradient(0,2,0,0,2,52);ig.addColorStop(0,'#fff0c0');ig.addColorStop(.22,'#ff5a40');ig.addColorStop(.7,'#b0101e');ig.addColorStop(1,'#40040c');
  x.beginPath();x.ellipse(0,2,50,16,0,0,TAU);x.fillStyle=ig;x.fill();x.beginPath();x.ellipse(0,2,lerp(7,3.5,eyeO),14,0,0,TAU);x.fillStyle='#0a0002';x.fill();
  x.beginPath();x.ellipse(-14,-4,6,3,0,0,TAU);x.fillStyle='rgba(255,255,255,.8)';x.fill();
  x.save();x.beginPath();x.ellipse(0,0,58,22,0,0,TAU);x.clip();const ly=lerp(16,-14,eyeO);x.beginPath();x.moveTo(-70,-30);x.lineTo(70,-30);x.lineTo(70,ly-2);x.quadraticCurveTo(0,ly+8,-70,ly);x.closePath();x.fillStyle='#1c1a36';x.fill();
  x.beginPath();x.moveTo(70,ly-2);x.quadraticCurveTo(0,ly+8,-70,ly);x.strokeStyle='rgba(205,215,250,.6)';x.lineWidth=2.5;x.stroke();x.restore();
  x.beginPath();x.moveTo(-64,-6);x.quadraticCurveTo(0,-34,64,-8);x.strokeStyle='rgba(205,215,250,.55)';x.lineWidth=3;x.stroke();x.restore();
  {x.beginPath();x.ellipse(-306,-14,12,4,-.3,0,TAU);x.fillStyle='#1a0206';x.fill();}}
// heavy hooked claws (thick, curved, silver-rimmed) + an elbow spur
function claw10(x,w,ang,len,k){for(let i=0;i<4;i++){const a=ang+(i-1.5)*.42,L=len*(1-Math.abs(i-1.5)*.13),bx=w[0]+Math.cos(a)*14,by=w[1]+Math.sin(a)*10,tx=w[0]+Math.cos(a)*L,ty=w[1]+Math.sin(a)*L,nx=-Math.sin(a),ny=Math.cos(a),hk=L*.26,bw=10*k;
  x.beginPath();x.moveTo(bx+nx*bw,by+ny*bw);x.quadraticCurveTo(lerp(bx,tx,.6)+nx*bw*.8,lerp(by,ty,.6)+ny*bw*.8,tx+Math.cos(a+1.6)*hk,ty+Math.sin(a+1.6)*hk);x.quadraticCurveTo(lerp(bx,tx,.55)-nx*bw*.2,lerp(by,ty,.55)-ny*bw*.2,bx-nx*bw,by-ny*bw);x.closePath();
  x.fillStyle='#120e1e';x.fill();x.strokeStyle='rgba(0,0,0,.85)';x.lineWidth=1.5;x.stroke();x.beginPath();x.moveTo(bx+nx*bw*.6,by+ny*bw*.6);x.quadraticCurveTo(lerp(bx,tx,.6)+nx*bw*.6,lerp(by,ty,.6)+ny*bw*.6,tx+Math.cos(a+1.6)*hk,ty+Math.sin(a+1.6)*hk);x.strokeStyle='rgba(215,232,255,.85)';x.lineWidth=1.8;x.stroke();}}
function elbowSpur(x,e,a,L){if(e[1]>6)return;x.beginPath();x.moveTo(e[0]-8,e[1]-6);x.lineTo(e[0]+Math.cos(a)*L,e[1]+Math.sin(a)*L);x.lineTo(e[0]+10,e[1]+2);x.closePath();x.fillStyle='#0b0a18';x.fill();x.strokeStyle='rgba(200,220,255,.7)';x.lineWidth=1.5;x.stroke();}
// ---------- hole geometry (jagged rim, precomputed once) ----------
function bHoleInit(){const r=rng(6061),N=120,S=[],W=[];for(let i=0;i<N;i++){const a=i/N*TAU;let k=1+(r()-.5)*.05;if(r()<.12)k+=r()*.06;if(r()<.08)k-=r()*.05;S.push([BH.RX*k*Math.cos(a),-BH.T+BH.RY*k*Math.sin(a)]);W.push([BH.RX*.985*Math.cos(a),BH.RY*.96*Math.sin(a)]);}
  const cuts=[];for(let i=0;i<46;i++){const a=Math.PI+.12+r()*(Math.PI-.24),c=Math.cos(a);cuts.push([BH.RX*c*(.98+r()*.02),r()]);}
  const shards=[];for(let i=0;i<34;i++){const a=r()*TAU,k=1.02+r()*.07,X=BH.RX*k*Math.cos(a),Y=-BH.T+BH.RY*k*Math.sin(a),front=Math.sin(a)>0;const h=front?5+r()*9:10+r()*26,w=12+r()*30,lean=(r()-.5)*.9;shards.push({X,Y,h,w,lean,front,c:r()});}
  const slush=[];for(let i=0;i<30;i++){const a=r()*TAU,d=Math.sqrt(r())*.9;slush.push({X:BH.RX*.95*d*Math.cos(a),Y:BH.RY*.9*d*Math.sin(a),s:4+r()*13,ph:r()*6,v:[0,1,2,3,4].map(k=>[Math.cos(k/5*TAU+r()*.5)*(.6+r()*.5),Math.sin(k/5*TAU+r()*.5)*(.35+r()*.3)])});}
  const crack=(x0,y0,a0,n,len,cond)=>{const out=[];for(let k=0;k<n;k++){let a=a0+(r()-.5)*2.2,u=x0,v=y0;const seg=[[u,v]];const L=len+(r()*len|0);for(let s=0;s<L;s++){a+=(r()-.5)*.7;u+=Math.cos(a)*(14+r()*20);v+=Math.sin(a)*(4+r()*7);if(!cond(u,v))break;seg.push([u,v]);if(r()<.18){const b=a+(r()<.5?1:-1),br=[[u,v],[u+Math.cos(b)*22,v+Math.sin(b)*7],[u+Math.cos(b)*40,v+Math.sin(b)*12]];out.push({seg:br,d0:s/L});}}out.push({seg,d0:0});}return out;};
  BCRK={near:crack(-352,46,Math.PI*.62,10,7,(u,v)=>v>36&&v<128),far:crack(-235,-96,-Math.PI*.55,5,2,(u,v)=>v<-90&&v>-130&&Math.abs(u+235)<120)};
  BHOLE={S,W,cuts,shards,slush};
  PUFF=cvs(64,64);const px=PUFF.getContext('2d'),pg=px.createRadialGradient(32,32,0,32,32,32);pg.addColorStop(0,'rgba(255,255,255,1)');pg.addColorStop(.5,'rgba(255,255,255,.45)');pg.addColorStop(1,'rgba(255,255,255,0)');px.fillStyle=pg;px.fillRect(0,0,64,64);}
const polyP=(x,P)=>{x.beginPath();P.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();};
// ---------- particles (hole-relative units) ----------
function bAdd(p){if(BPART.length<1600)BPART.push(p);}
const RND=Math.random;
function bDrop(x,y,vx,vy,col){bAdd({k:'d',x,y,vx,vy,l:0,L:2.5,fl:Math.abs(x)<BH.RX*.9?6+RND()*40:20+RND()*100,c:col||(RND()<.6?'#e8f4ff':'#9ccaf0'),s:RND()<.3?3:2});}
function bSpray(x,y,vx,vy,r){bAdd({k:'p',x,y,vx,vy,l:0,L:.9+RND()*.7,r:r||30,a:.32});}
function bPuff(x,y,vx,vy,r,a,L,tint){bAdd({k:'s',x,y,vx,vy,l:0,L:L||3,r,a:a||.15,g:1.8,t:tint||0});}
function bChunk(x,y,vx,vy,s){const v=[];for(let k=0;k<5;k++){const a=k/5*TAU+RND()*.6;v.push([Math.cos(a)*s*(.6+RND()*.5),Math.sin(a)*s*(.6+RND()*.5)]);}bAdd({k:'c',x,y,vx,vy,l:0,L:3.5,v,a:RND()*TAU,va:(RND()-.5)*10,fl:20+RND()*110,s});}
function bRipple(x,y,r){bAdd({k:'r',x,y,l:0,L:1.4,r:r||8});}
function bBurst(x0,w,n,pow){for(let i=0;i<n;i++){const x=x0+(RND()-.5)*w;bDrop(x,2,(x-x0)*1.4+(RND()-.5)*260,-(380+RND()*pow));}
  for(let i=0;i<n/5;i++)bSpray(x0+(RND()-.5)*w,0,(RND()-.5)*120,-(200+RND()*pow*.6),26+RND()*36);
  for(let i=0;i<n/9;i++)bChunk(x0+(RND()-.5)*w,-4,(RND()-.5)*520,-(250+RND()*pow*.55),5+RND()*12);
  for(let i=0;i<n/10;i++)bPuff(x0+(RND()-.5)*w,-10,(RND()-.5)*40,-30-RND()*40,30+RND()*30,.09,3);}
function inWater(x,y){return (x*x)/(BH.RX*BH.RX)+(y*y)/(BH.RY*BH.RY)<.92;}
function bStep(dt){const G=900;for(const p of BPART){p.l+=dt;
  if(p.k==='d'){p.vy+=G*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.vy>0&&p.y>p.fl){if(inWater(p.x,p.y))bRipple(p.x,p.y,4+RND()*6);p.l=p.L;}}
  else if(p.k==='p'){p.vy+=G*.55*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*40;}
  else if(p.k==='c'){if(!p.land){p.vy+=G*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;if(p.vy>0&&p.y>p.fl){if(inWater(p.x,p.y)){bRipple(p.x,p.y,p.s*1.4);p.sink=1;}p.land=1;p.vx*=.25;}}else{p.x+=p.vx*dt;p.vx*=Math.pow(.2,dt);if(p.sink)p.y+=dt*6;}}
  else if(p.k==='s'){p.x+=(p.vx-WIND*30)*dt;p.y+=p.vy*dt;p.r+=dt*p.r*.25;}
  else if(p.k==='b'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt;if(p.y>128){p.l=p.L;if(RND()<.4)bPuff(p.x,122,(RND()-.5)*90-30,-14-RND()*30,24+RND()*30,.26,1.8,1);if(RND()<.3)bDrop(p.x,124,(RND()-.5)*200,-(80+RND()*160),'#e8f6ff');}}}
  BPART=BPART.filter(p=>p.l<p.L);}
function bDrawParts(x){for(const p of BPART){const f=p.l/p.L;
  if(p.k==='d'){x.fillStyle=p.c;x.globalAlpha=1-f*.5;x.fillRect(Math.round(p.x/2)*2,Math.round(p.y/2)*2,p.s,p.s+(Math.abs(p.vy)>300?2:0));}
  else if(p.k==='p'){x.globalAlpha=p.a*(1-f);x.drawImage(PUFF,p.x-p.r,p.y-p.r,p.r*2,p.r*2);}
  else if(p.k==='s'){x.globalAlpha=p.a*Math.sin(Math.PI*Math.min(1,f*1.3+.08));x.drawImage(PUFF,p.x-p.r,p.y-p.r*.8,p.r*2,p.r*1.6);}
  else if(p.k==='c'){x.globalAlpha=p.land?clamp((p.L-p.l)/1.2):1;x.save();x.translate(p.x,p.y);x.rotate(p.a);polyP(x,p.v);x.fillStyle='#8cb8e8';x.fill();x.strokeStyle='#0a1430';x.lineWidth=1.5;x.stroke();x.beginPath();x.moveTo(p.v[0][0],p.v[0][1]);x.lineTo(p.v[1][0],p.v[1][1]);x.strokeStyle='#eef8ff';x.lineWidth=1.5;x.stroke();x.restore();}
  else if(p.k==='b'){x.globalAlpha=1-f;x.fillStyle=p.c;x.fillRect(Math.round(p.x/2)*2,Math.round(p.y/2)*2,p.s,p.s);}
  else if(p.k==='r'){x.globalAlpha=.55*(1-f);x.strokeStyle='#cfe4ff';x.lineWidth=1.2;x.beginPath();x.ellipse(p.x,p.y,p.r+f*24,(p.r+f*24)*.22,0,0,TAU);x.stroke();}}
  x.globalAlpha=1;}
// ---------- the boss layer: hole + wyrm + water + claws + cracks + particles + light ----------
function bossLayer10(){return {init(){bHoleInit();BPART=[];},draw(dt){drawBoss10(dt);}};}
function crossed(a,b,te){return b>=a?(a<te&&te<=b):(te>a||te<=b);}
function drawBoss10(dt){
  BPREV=BT;BT+=dt;if(BMODE<0){if(BT>=BCYC)BT-=BCYC;}else{const w=BWIN[BMODE];if(BT>=w[1]||BT<w[0])BT=w[0];}
  const t=BT,S=bState(t),dy=(1-S.rise)*600,ev=te=>crossed(BPREV,BT,te);
  updateBossUI();
  const x=ctx,ox=BH.X-cam*BH.par;x.setTransform(1.5,0,0,1.5,ox*1.5,BH.Y*1.5);
  const H=BHOLE,pulse=Math.pow(.5+.5*Math.sin(time*1.1),2),glow=(.25+.75*pulse)*(.35+.65*(1-S.rise))+.15;
  // head pose
  const hp=S.rear>=0?[lerp(-130,-40,S.rear),lerp(-300,-388,S.rear),lerp(0,.26,S.rear)]:[lerp(-130,-200,-S.rear),lerp(-300,-235,-S.rear),lerp(0,-.3,-S.rear)];
  const shake=S.rear<-.85?(RND()-.5)*3:0,HS=.62;
  const hx=hp[0]+Math.sin(time*.6)*10*S.rise+shake,hy=hp[1]+dy+Math.sin(time*1.3)*6*S.rise,ha=hp[2]+Math.sin(time*.8)*.025;
  const HT=(lx,ly)=>{const c=Math.cos(ha),s=Math.sin(ha),X=lx*HS,Y=ly*HS*.92;return[hx+X*c-Y*s,hy+X*s+Y*c];};
  // ---- 1. inside of the hole: far cut-face of the ice, then the black water ----
  x.save();polyP(x,H.S);x.clip();
  {const g=x.createLinearGradient(0,-BH.T-BH.RY,0,-BH.RY*.5);g.addColorStop(0,'#d8ecff');g.addColorStop(.18,'#8ab8e6');g.addColorStop(.6,'#2c4c8a');g.addColorStop(1,'#3a1430');x.fillStyle=g;x.fillRect(-BH.RX-40,-BH.T-BH.RY-20,BH.RX*2+80,BH.RY*2+60);
    for(const[c,v]of H.cuts){x.strokeStyle=`rgba(230,245,255,${.15+v*.3})`;x.lineWidth=1+v*1.5;x.beginPath();x.moveTo(c,-BH.T-BH.RY*Math.sqrt(Math.max(0,1-c*c/(BH.RX*BH.RX)))-4);x.lineTo(c+(v-.5)*8,-BH.RY*.96*Math.sqrt(Math.max(0,1-c*c/(BH.RX*BH.RX))));x.stroke();}
    // water
    polyP(x,H.W);const wg=x.createLinearGradient(0,-BH.RY,0,BH.RY);wg.addColorStop(0,'#16294e');wg.addColorStop(.5,'#0a1228');wg.addColorStop(1,'#05070f');x.fillStyle=wg;x.fill();
    x.save();polyP(x,H.W);x.clip();
    x.globalCompositeOperation='lighter';const rg=x.createRadialGradient(-40,10,0,-40,10,BH.RX*1.05);rg.addColorStop(0,`rgba(255,60,50,${.7*glow})`);rg.addColorStop(.45,`rgba(190,24,44,${.42*glow})`);rg.addColorStop(1,'rgba(80,0,30,0)');x.fillStyle=rg;x.fillRect(-BH.RX,-BH.RY,BH.RX*2,BH.RY*2);x.globalCompositeOperation='source-over';
    // her shape under the water while submerged: a dark mass, the head, and the eye burning through
    const sub=clamp(1-S.rise*1.6);if(sub>0){const sx=Math.sin(time*.35)*50,hx0=sx-170,hy0=10;
      const sil=(a,grow)=>{x.globalAlpha=a*sub;x.fillStyle='#010206';
        x.beginPath();x.moveTo(hx0+120,hy0-14-grow);x.bezierCurveTo(hx0+260,hy0-40-grow,hx0+380,hy0+30+grow,hx0+520,hy0+6);x.lineTo(hx0+520,hy0+40+grow);x.bezierCurveTo(hx0+380,hy0+56+grow,hx0+260,hy0+12+grow,hx0+120,hy0+16+grow);x.closePath();x.fill();
        x.beginPath();const k=.5;[[290,-30],[240,-95],[120,-128],[0,-122],[-110,-98],[-230,-62],[-330,-26],[-348,0],[-322,18],[-150,40],[60,40],[200,50],[296,34]].forEach((q,i)=>{const X=hx0+q[0]*k*(1+grow*.01),Y=hy0+q[1]*k*.5;i?x.lineTo(X,Y):x.moveTo(X,Y);});x.closePath();x.fill();
        for(const[u,v,rx,ry]of[[hx0+420,hy0+48,90,12],[hx0-60,hy0+30,60,8]]){x.beginPath();x.ellipse(u,v,rx+grow,ry+grow*.3,0,0,TAU);x.fill();}};
      sil(.35,12);sil(.75,0);x.globalAlpha=1;
      x.globalCompositeOperation='lighter';x.strokeStyle=`rgba(255,70,60,${.35*sub*(.5+.5*pulse)})`;x.lineWidth=2;x.beginPath();x.moveTo(hx0+120,hy0-14);x.bezierCurveTo(hx0+260,hy0-40,hx0+380,hy0+30,hx0+520,hy0+6);x.stroke();
      const ex=hx0-40,ey=hy0-10,eg=x.createRadialGradient(ex,ey,0,ex,ey,110);eg.addColorStop(0,`rgba(255,230,190,${sub*(.6+.4*pulse)})`);eg.addColorStop(.18,`rgba(255,90,60,${.85*sub})`);eg.addColorStop(.5,`rgba(220,30,40,${.3*sub})`);eg.addColorStop(1,'rgba(255,40,40,0)');x.save();x.translate(ex,ey);x.scale(1,.45);x.translate(-ex,-ey);x.fillStyle=eg;x.fillRect(ex-110,ey-110,220,220);x.restore();
      x.globalCompositeOperation='source-over';if(RND()<dt*6*sub)bRipple(hx0+(RND()-.2)*400,hy0+(RND()-.5)*40,3+RND()*6);}
    // ripples, reflected sky streak, floating slush
    for(let k=0;k<4;k++){const f=((time*.22+k/4)%1),R=60+f*BH.RX*.9;x.strokeStyle=`rgba(190,215,255,${.18*(1-f)})`;x.lineWidth=1.5;x.beginPath();x.ellipse(-40,8,R,R*BH.RY/BH.RX,0,0,TAU);x.stroke();}
    x.fillStyle='rgba(190,215,255,.12)';x.fillRect(-BH.RX,-BH.RY*.82,BH.RX*2,4);
    for(const s of H.slush){const by=Math.sin(time*1.4+s.ph)*1.5*(1+S.rise*2);x.save();x.translate(s.X+Math.sin(time*.3+s.ph)*4,s.Y+by);polyP(x,s.v.map(q=>[q[0]*s.s,q[1]*s.s]));x.fillStyle='rgba(150,185,230,.85)';x.fill();x.strokeStyle='rgba(230,245,255,.8)';x.lineWidth=1;x.stroke();x.restore();}
    x.restore();
    // overhang shadow under the front lip
    x.beginPath();H.S.slice(0,61).forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.strokeStyle='rgba(2,4,12,.55)';x.lineWidth=18;x.stroke();}
  x.restore();
  // back-rim pressure shards (behind her)
  const shard=s=>{const b0=[s.X-s.w/2,s.Y],b1=[s.X+s.w/2,s.Y],tp=[s.X+s.lean*s.h,s.Y-s.h];polyP(x,[b0,[tp[0]-s.w*.3,tp[1]+2],tp,b1]);x.fillStyle=s.c>.5?'#9ac2ec':'#6a94c8';x.fill();x.strokeStyle='#0a1430';x.lineWidth=1.5;x.stroke();x.beginPath();x.moveTo(tp[0]-s.w*.3,tp[1]+2);x.lineTo(tp[0],tp[1]);x.strokeStyle='#f2faff';x.lineWidth=2;x.stroke();};
  for(const s of H.shards)if(!s.front)shard(s);
  x.beginPath();H.S.slice(60).forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.lineTo(H.S[0][0],H.S[0][1]);x.strokeStyle='rgba(240,248,255,.85)';x.lineWidth=2.5;x.stroke();
  {const prF=sstep(5.75,6.2,t),fade=1-sstep(12.5,14.6,t);if(prF>0&&fade>0)for(const c of BCRK.far){const n=Math.floor((c.seg.length-1)*clamp((prF-c.d0)/(1-c.d0+.001)));if(n<1)continue;x.beginPath();c.seg.slice(0,n+1).forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.strokeStyle=`rgba(225,240,255,${.6*fade})`;x.lineWidth=1.1;x.stroke();}}
  // ---- 2. her body, clipped at the water line ----
  const crossings=[];const cross=T=>{for(let i=1;i<T.Q.length;i++){const a=T.Q[i-1],b=T.Q[i];if((a[1]-6)*(b[1]-6)<=0){crossings.push([lerp(a[0],b[0],.5),T.NX[i][2]]);break;}}};
  const scaleCool={base:'#0b0a18',lit:'rgba(120,130,190,.4)',lw:36,bw:60,scale:'rgba(80,80,125,.45)',scaleL:'rgba(150,160,210,.5)',rim:'rgba(190,215,255,.75)',rimW:3,rimR:'rgba(255,70,80,.5)',rimRW:3,ss:3,frost:'rgba(225,240,255,.6)',wet:BWET};
  x.save();x.beginPath();x.rect(-1400,-1400,2800,1406);x.clip();
  // big back coil arching out of the water behind the neck + tail tip curling on the left
  const cdy=dy*1.08+Math.max(0,(1-S.rise))*40,cw=Math.sin(time*.7)*8;
  cross(tube10(x,[[150,70+cdy],[175,-60+cdy],[265,-150+cdy+cw],[370,-128+cdy],[405,-10+cdy],[408,70+cdy]],t=>lerp(150,120,Math.sin(t*Math.PI)),Object.assign({},scaleCool,{flip:-1,spines:4,spH:.55,n:10,lit:'rgba(100,110,170,.35)',seed:11})));
  // far foreleg gripping the back rim
  {const gF=S.gF,sh=[-70,70+dy],el=[lerp(-110,-118,gF),lerp(-120,-96,gF)+dy*(1-gF)],wr=[lerp(-212,-232,gF),lerp(-150,-98,gF)+dy*(1-gF)];
    cross(tube10(x,[sh,el,wr],t=>lerp(70,38,t),Object.assign({},scaleCool,{flip:1,base:'#07061a',n:8,seed:17,rimR:'rgba(255,70,80,.3)',lit:'rgba(90,100,160,.3)'})));
    elbowSpur(x,el,-1.2,26);claw10(x,wr,Math.PI*lerp(.72,.5,gF),lerp(40,48,gF),.8);}
  // the neck: tall S-curve with a frilled dorsal sail and ventral plates
  const A=HT(250,-20),A2=HT(120,-10),B=[95,95+dy],m1=[B[0]+50,B[1]-150],m2=[(A[0]*.45+m1[0]*.55)+36,A[1]*.55+m1[1]*.45];
  cross(tube10(x,[B,m1,m2,A,A2],t=>lerp(215,125,Math.min(1,t*1.15)),Object.assign({},scaleCool,{flip:1,n:12,spines:3,spH:.42,vent:'rgba(170,160,190,.35)',under:'rgba(120,20,40,.35)',uw:16,seed:19,sail:{st:4,h:.9,col:'rgba(50,70,150,.38)',rim:'rgba(200,220,255,.7)',vein:'rgba(140,230,255,.35)'}})));
  // the head
  x.save();x.translate(hx,hy);x.rotate(ha);x.scale(HS,HS*.92);bossHead10(x,S);x.restore();
  // near foreleg arm (the claws are drawn over the front lip below)
  const gN=S.gN,shN=[-165,80+dy],elN=[lerp(-205,-212,gN),lerp(-175,-112,gN)+dy*(1-gN)],wrN=[lerp(-330,-342,gN),lerp(-158,-12,gN)+dy*(1-gN)];
  cross(tube10(x,[shN,elN,wrN],t=>t<.5?lerp(140,92,t*2):lerp(92,54,(t-.5)*2),Object.assign({},scaleCool,{flip:1,n:8,seed:23,lw:30,bw:50})));elbowSpur(x,elN,-1.3,34);
  x.restore();
  // ---- 3. water churn where she breaks the surface ----
  if(S.rise>.04){for(const[cx,w]of crossings){if(w<4)continue;const a=clamp(S.rise*1.5)*(.7+.3*Math.sin(time*7+cx));x.fillStyle=`rgba(200,225,255,${.32*a})`;x.beginPath();x.ellipse(cx,7,w*1.25,9,0,0,TAU);x.fill();
    x.strokeStyle=`rgba(240,250,255,${.7*a})`;x.lineWidth=2;for(let k=0;k<5;k++){const a0=k/5*TAU+time*1.7,a1=a0+.7;x.beginPath();x.ellipse(cx,7,w*(1.05+.1*Math.sin(time*3+k)),8,0,a0,a1);x.stroke();}
    if(RND()<dt*w*.2)bDrop(cx+(RND()-.5)*w*1.6,2,(RND()-.5)*80,-(60+RND()*160));}}
  // ---- 4. the front lip of the hole + low front shards (kept small: the foreground stays clear) ----
  x.beginPath();H.S.slice(0,61).forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.strokeStyle='rgba(245,250,255,.95)';x.lineWidth=3;x.stroke();
  x.beginPath();H.S.slice(2,59).forEach((q,i)=>i?x.lineTo(q[0],q[1]+4):x.moveTo(q[0],q[1]+4));x.strokeStyle='rgba(120,170,230,.5)';x.lineWidth=3;x.stroke();
  for(const s of H.shards)if(s.front)shard(s);
  // ---- 5. near claws hooked over the lip ----
  {const tipA=Math.PI*lerp(.74,.56,gN);
    if(wrN[1]<70)claw10(x,wrN,tipA,lerp(62,74,gN),1);}
  // ---- 6. cracks spreading from the claw strike (red-hot, cooling to white) ----
  {const pr=sstep(6.15,6.7,t),fade=1-sstep(12.5,14.6,t),hot=1-sstep(6.4,8.6,t),prF=sstep(5.75,6.2,t);
    const drawCr=(arr,p)=>{if(p<=0||fade<=0)return;for(const c of arr){const n=Math.floor((c.seg.length-1)*clamp((p-c.d0)/(1-c.d0+.001)));if(n<1)continue;x.beginPath();c.seg.slice(0,n+1).forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));
      x.strokeStyle=`rgba(4,8,20,${.6*fade})`;x.lineWidth=3;x.stroke();x.strokeStyle=`rgba(225,240,255,${.85*fade})`;x.lineWidth=1.3;x.stroke();
      if(hot>0){x.globalCompositeOperation='lighter';x.strokeStyle=`rgba(255,90,60,${.75*hot*fade})`;x.lineWidth=4;x.stroke();x.globalCompositeOperation='source-over';}}};
    drawCr(BCRK.near,pr);}
  // ---- 7. events + emitters ----
  if(ev(4.15))bBurst(-120,380,260,900);if(ev(4.6))bBurst(240,300,120,600);
  if(ev(6.2)){for(let i=0;i<40;i++)bDrop(-345+(RND()-.5)*40,40,(RND()-.5)*300,-(200+RND()*420),'#cfe6ff');for(let i=0;i<12;i++)bChunk(-345+(RND()-.5)*50,36,(RND()-.5)*360,-(160+RND()*300),4+RND()*9);for(let i=0;i<6;i++)bPuff(-345+(RND()-.5)*60,30,(RND()-.5)*40,-20,26+RND()*24,.22,2.2);}
  if(ev(5.8)){for(let i=0;i<14;i++)bChunk(-250+(RND()-.5)*40,-84,(RND()-.5)*240,-(120+RND()*200),3+RND()*6);}
  if(ev(13.7))bBurst(-60,520,220,760);if(ev(14.3))bBurst(250,320,90,500);
  if(ev(4.15))BWET=1;BWET*=Math.exp(-dt/5);
  BSTEAMT+=dt*(5+8*(1-S.rise));while(BSTEAMT>1){BSTEAMT-=1;const a=RND()*TAU,d=Math.sqrt(RND())*.85;bPuff(BH.RX*d*Math.cos(a),BH.RY*d*Math.sin(a)-6,(RND()-.5)*20,-12-RND()*22,24+RND()*30,.1+.08*(1-S.rise),3.5+RND()*2);}
  if(S.rise>.3&&BWET>.05&&RND()<dt*40*BWET){const k=RND(),[X,Y]=HT(lerp(-300,150,k),lerp(70,85,k));bDrop(X,Y,(RND()-.5)*30,40);}
  if(S.rise>.6){BNOST+=dt;if(BNOST>.32){BNOST=0;const[X,Y]=HT(-306,-14);bPuff(X,Y,-40-RND()*30,-20-RND()*20,10+RND()*8,.32,1.6);}}
  let M=null,dir=null;if(S.breath>0){M=HT(-335,58);const c=Math.cos(ha),s=Math.sin(ha),bx=-1,by=1.3,d=Math.hypot(bx,by);dir=[(bx*c-by*s)/d,(bx*s+by*c)/d];
    for(let i=0;i<Math.round(dt*700*S.breath);i++){const sp=(RND()-.5)*.36,cs=Math.cos(sp),sn=Math.sin(sp),vx=dir[0]*cs-dir[1]*sn,vy=dir[0]*sn+dir[1]*cs,v=480+RND()*520;bAdd({k:'b',x:M[0],y:M[1],vx:vx*v,vy:vy*v,l:0,L:.9+RND()*.4,s:RND()<.3?4:RND()<.6?3:2,c:RND()<.5?'#f4fbff':'#9fd4ff'});}
    for(let k=0;k<2;k++)if(RND()<dt*40)bPuff(M[0]+dir[0]*60,M[1]+dir[1]*60,dir[0]*(200+RND()*200),dir[1]*(200+RND()*200),20+RND()*24,.3,1.1);}
  bStep(dt);
  // ---- 8. frost breath cone, particles ----
  if(M){x.save();x.globalCompositeOperation='lighter';const L=520,spr=.24,a0=Math.atan2(dir[1],dir[0]);const g=x.createLinearGradient(M[0],M[1],M[0]+dir[0]*L,M[1]+dir[1]*L);g.addColorStop(0,`rgba(235,250,255,${.85*S.breath})`);g.addColorStop(.55,`rgba(150,210,255,${.45*S.breath})`);g.addColorStop(1,'rgba(100,170,255,0)');
    for(const[sp,al]of[[spr*1.35,.35],[spr,.6],[spr*.45,1]]){x.globalAlpha=al;const w=Math.sin(time*23)*.02;x.beginPath();x.moveTo(M[0],M[1]);x.lineTo(M[0]+Math.cos(a0-sp+w)*L,M[1]+Math.sin(a0-sp+w)*L);x.quadraticCurveTo(M[0]+Math.cos(a0)*L*1.1,M[1]+Math.sin(a0)*L*1.1,M[0]+Math.cos(a0+sp+w)*L,M[1]+Math.sin(a0+sp+w)*L);x.closePath();x.fillStyle=g;x.fill();}
    x.globalAlpha=1;const ig=x.createRadialGradient(M[0],M[1],0,M[0],M[1],70);ig.addColorStop(0,`rgba(255,255,255,${.8*S.breath})`);ig.addColorStop(1,'rgba(160,220,255,0)');x.fillStyle=ig;x.fillRect(M[0]-70,M[1]-70,140,140);x.restore();}
  bDrawParts(x);
  // ---- 9. light pass: eye bloom, throat glow, warm haze over the open water ----
  x.save();x.globalCompositeOperation='lighter';
  if(S.rise>.05){const[ex,ey]=HT(-80,-66),eg=x.createRadialGradient(ex,ey,0,ex,ey,110);eg.addColorStop(0,`rgba(255,120,90,${(.35+.25*pulse)*S.eyeO*clamp(S.rise)})`);eg.addColorStop(1,'rgba(255,40,40,0)');x.fillStyle=eg;x.fillRect(ex-110,ey-110,220,220);
    if(S.jaw>.3){const[mx,my]=HT(40,48),mg=x.createRadialGradient(mx,my,0,mx,my,150);mg.addColorStop(0,`rgba(255,90,50,${.35*(S.jaw-.3)})`);mg.addColorStop(1,'rgba(255,40,40,0)');x.fillStyle=mg;x.fillRect(mx-150,my-150,300,300);}}
  const hg=x.createRadialGradient(0,-10,0,0,-10,BH.RX*.9);hg.addColorStop(0,`rgba(200,40,60,${.09*glow})`);hg.addColorStop(1,'rgba(120,10,40,0)');x.fillStyle=hg;x.save();x.scale(1,.35);x.fillRect(-BH.RX,-BH.RX,BH.RX*2,BH.RX*2);x.restore();
  x.restore();x.setTransform(1,0,0,1,0,0);}
// ---------- static lake around the hole: visible deep coils (backlit), cracks, snow heaps ----------
function paintLake10(){const P=BH.P,c=cvs(P*K,PH),x=c.getContext('2d'),r=rng(6211),H0=LH0,HX=BH.X,HY=BH.Y;
  const g=x.createLinearGradient(0,H0*K,0,PH);g.addColorStop(0,'#7a88b4');g.addColorStop(.06,'#4a5a90');g.addColorStop(.4,'#26346a');g.addColorStop(1,'#101838');x.fillStyle=g;x.fillRect(0,H0*K,P*K,PH);
  const W=(lx,fn)=>{for(const o of[-P,0,P]){lx.save();lx.translate(o,0);fn();lx.restore();}};
  // deep coils: curling loops that dive away from the hole and taper into the dark (no flat ends)
  const coils=[{p:[[HX-405,548],[HX-500,592],[HX-610,604],[HX-690,578],[HX-700,538],[HX-640,508],[HX-560,506],[HX-530,524]],w0:92,w1:4,tp:'end'},{p:[[HX-760,470],[HX-880,500],[HX-1000,520],[HX-1150,512],[HX-1260,486]],w0:64,w1:3,tp:'both'},
    {p:[[HX+405,528],[HX+480,566],[HX+560,598],[HX+680,606],[HX+800,580],[HX+880,532],[HX+1000,500],[HX+1140,500],[HX+1240,530],[HX+1270,566],[HX+1220,590],[HX+1160,576]],w0:112,w1:5,tp:'end',sp:1},
    {p:[[HX+1240,486],[HX+1380,456],[HX+1540,450],[HX+1680,468],[HX+1780,500]],w0:70,w1:3,tp:'both',sp:1},
    {p:[[HX-1000,456],[HX-1120,440],[HX-1250,452],[HX-1330,478]],w0:50,w1:3,tp:'both'},
    {p:[[HX-560,452],[HX-650,436],[HX-740,444],[HX-770,464],[HX-745,476]],w0:24,w1:2,tp:'end'},{p:[[HX+620,436],[HX+700,424],[HX+780,432],[HX+800,448]],w0:20,w1:2,tp:'end'}];
  // red backlight under each coil so the dark body reads as a silhouette (v9: coils were too faint)
  x.save();x.beginPath();x.rect(0,(H0+3)*K,P*K,PH);x.clip();x.globalCompositeOperation='lighter';
  W(x,()=>{for(const cl of coils){const Q=crPts(cl.p,6);Q.forEach((q,i)=>{if(i%2)return;const R=cl.w0*1.2*(1-i/(Q.length-1)*.7);const rg=x.createRadialGradient(q[0]*K,(q[1]+10)*K,0,q[0]*K,(q[1]+10)*K,R*K);rg.addColorStop(0,'rgba(200,36,56,.1)');rg.addColorStop(1,'rgba(120,10,40,0)');x.fillStyle=rg;x.fillRect((q[0]-R)*K,(q[1]+10-R)*K,R*2*K,R*2*K);});}
    const rg=x.createRadialGradient(HX*K,HY*K,0,HX*K,HY*K,520*K);rg.addColorStop(0,'rgba(170,24,44,.12)');rg.addColorStop(1,'rgba(90,10,40,0)');x.fillStyle=rg;x.fillRect((HX-700)*K,H0*K,1400*K,PH);});
  x.restore();
  const lc=cvs(P*K,PH),lx=lc.getContext('2d');lx.scale(K,K);
  W(lx,()=>{for(const cl of coils)tube10(lx,cl.p,t=>cl.tp==='both'?cl.w1+(cl.w0-cl.w1)*Math.pow(Math.sin(Math.PI*t),.7):cl.w1+(cl.w0-cl.w1)*Math.pow(1-t,.75),{flip:-1,n:12,base:'#05040c',lit:'rgba(100,112,175,.32)',lw:cl.w0*.22,bw:cl.w0*.4,scale:'rgba(80,86,140,.3)',scaleL:'rgba(130,142,200,.36)',rim:'rgba(180,205,255,.8)',rimW:3,rimR:'rgba(255,70,80,.6)',rimRW:3,ss:2,spines:cl.sp?5:0,spH:.4});});
  lx.setTransform(1,0,0,1,0,0);lx.globalCompositeOperation='source-atop';lx.fillStyle='rgba(30,46,100,.3)';lx.fillRect(0,0,P*K,PH);
  x.save();x.beginPath();x.rect(0,(H0+3)*K,P*K,PH);x.clip();x.filter=`blur(${1.4*K}px)`;x.globalAlpha=.95;x.drawImage(lc,0,0);x.restore();
  // ice tint over the coils (they sit under the ice), suspended debris, bubble columns
  x.fillStyle='rgba(90,110,170,.1)';x.fillRect(0,(H0+3)*K,P*K,PH);
  const dk='rgba(10,14,30,.75)',li='rgba(170,200,240,.5)',away=(u,v)=>Math.hypot((u-HX)/(BH.RX+60),(v-HY)/(BH.RY+50))>1&&!(v>590&&Math.abs(u-HX)<500);
  for(let i=0;i<36;i++){const u=r()*P,v=H0+30+r()*260,s=3+r()*9;if(!away(u,v))continue;x.fillStyle=dk;x.beginPath();x.moveTo(u*K,v*K);x.lineTo((u+s)*K,(v-s*.4)*K);x.lineTo((u+s*1.4)*K,(v+s*.3)*K);x.lineTo((u+s*.3)*K,(v+s*.6)*K);x.closePath();x.fill();x.strokeStyle=li;x.lineWidth=K;x.beginPath();x.moveTo(u*K,v*K);x.lineTo((u+s)*K,(v-s*.4)*K);x.stroke();}
  for(let col=0;col<14;col++){let u=r()*P,v=H0+60+r()*200;if(!away(u,v))continue;const n=4+(r()*8|0);for(let k=0;k<n;k++){const rr=(1.2+r()*3.5)*(1-k/n*.5);x.strokeStyle='rgba(210,235,255,.45)';x.lineWidth=K;x.beginPath();x.arc(u*K,v*K,rr*K,0,TAU);x.stroke();u+=(r()-.5)*8;v-=4+r()*10;if(v<H0+6)break;}}
  // surface: sky reflection, polished streaks, snow patches (none right in front of the hole)
  const sg=x.createLinearGradient(0,H0*K,0,(H0+90)*K);sg.addColorStop(0,'rgba(170,190,240,.35)');sg.addColorStop(1,'rgba(170,190,240,0)');x.fillStyle=sg;x.fillRect(0,H0*K,P*K,90*K);
  soft(x,2*K,x=>{for(let i=0;i<300;i++){const u=r()*P,v=H0+6+Math.pow(r(),.8)*300,l=(16+r()*130)*(v-H0+20)/300+8;brush(x,(u-l)*K,v*K,(u+l)*K,v*K,(1+r()*2.5)*K,`rgba(200,215,255,${.04+r()*.06})`);}});
  soft(x,4*K,x=>{for(let i=0;i<30;i++){const u=r()*P,v=H0+20+r()*260,w=50+r()*200;if(!away(u,v))continue;x.fillStyle=`rgba(170,186,230,${.07+r()*.1})`;x.beginPath();x.ellipse(u*K,v*K,w*K,(3+r()*7)*K,0,0,TAU);x.fill();}});
  // heaped broken ice + snow around the rim, darker shadow ring
  soft(x,3*K,x=>{for(let i=0;i<90;i++){const a=r()*TAU,k=1.06+r()*.22,u=HX+BH.RX*k*Math.cos(a),v=HY-BH.T+BH.RY*k*Math.sin(a);x.fillStyle=`rgba(${Math.sin(a)>0?'200,220,250':'220,235,255'},${.14+r()*.18})`;x.beginPath();x.ellipse(u*K,v*K,(10+r()*30)*K,(3+r()*5)*K,0,0,TAU);x.fill();}});
  // radial fractures from the hole (cold white; only a short warm glow right at the rim, never near her face)
  for(let k=0;k<26;k++){let a=k/26*TAU+r()*.2,u=HX+BH.RX*1.02*Math.cos(a),v=HY-BH.T+BH.RY*1.02*Math.sin(a);const L=4+(r()*7|0);x.beginPath();x.moveTo(u*K,v*K);for(let s=0;s<L;s++){a+=(r()-.5)*.5;u+=Math.cos(a)*(22+r()*30);v+=Math.sin(a)*(4+r()*7);if(v<H0+6)break;x.lineTo(u*K,v*K);}x.strokeStyle='rgba(225,238,255,.32)';x.lineWidth=1.3*K;x.stroke();}
  x.fillStyle='rgba(220,232,255,.55)';x.fillRect(0,(H0+1)*K,P*K,2*K);
  // pulse canvas: glow along the coils + around the hole
  const pc=cvs(P*K,PH),px=pc.getContext('2d');px.globalCompositeOperation='lighter';px.save();px.beginPath();px.rect(0,(H0+3)*K,P*K,PH);px.clip();
  const spot=(u,v,R,col)=>{const rg=px.createRadialGradient(u*K,v*K,0,u*K,v*K,R*K);rg.addColorStop(0,col);rg.addColorStop(1,'rgba(120,10,40,0)');px.fillStyle=rg;px.fillRect((u-R)*K,(v-R)*K,R*2*K,R*2*K);};
  spot(HX,HY,440,'rgba(255,50,60,.14)');for(const cl of coils){const Q=crPts(cl.p,3);Q.forEach((q,i)=>spot(q[0],q[1]+14,cl.w0*(1-i/(Q.length-1)*.7)*1.1,'rgba(255,40,60,.1)'));}
  px.restore();LAKEPULSE10=pc;return c;}
function drawLake10(l){tileImg(l.img,l.par,l.scale,1);if(LAKEPULSE10){const S=bState(BT),a=(.3+.7*Math.pow(.5+.5*Math.sin(time*1.1),3))*(.4+.6*(1-S.rise));ctx.globalCompositeOperation='lighter';tileImg(LAKEPULSE10,l.par,l.scale,a);ctx.globalCompositeOperation='source-over';}}
// ---------- playfield: shore rock at both ends, a wide lake-ice arena, an open-water crack, floes + seal-stones to reach her head ----------
function bakeTiles10(){const cols=80,H=[];for(let i=0;i<cols;i++)H.push(0);const S=(a,b,v)=>{for(let i=a;i<=b;i++)H[i]=v;};
  S(0,4,1);S(74,79,1);S(34,35,null);
  const lake=c=>c>=6&&c<=72;
  const plats=[[8,10,276,'seal1'],[13,15,298,'floe'],[18,20,244,'floe'],[23,25,192,'seal2'],[31,33,262,'floe'],[39,41,296,'floe'],[47,49,276,'seal1'],[55,57,236,'floe'],[62,64,296,'floe'],[68,70,250,'seal2']];
  const L=buildLevel({cols,y0:324,h:H,pal:'s6',seed:71,slopes:[[5,'sd'],[73,'su']],plats,
    kindf:(c,k,d)=>{if(!lake(c))return k;if(/^t/.test(k))return 'lk'+k.slice(1);const m=k.match(/^(f|l?r?)(\d)$/);return m?'lf'+(m[1]==='f'?'':m[1])+m[2]:k;}}),x=L.x,P=TILEPAL.s6,Lk=P.LK;
  // open water crack: dark water, slow ripples (no red dots)
  {const X0=34*TS,Wd=2*TS,g=x.createLinearGradient(0,330,0,360);g.addColorStop(0,'#0a1430');g.addColorStop(1,'#020308');x.fillStyle=g;x.fillRect(X0,330,Wd,30);pxR(x,Lk[3],X0,330,Wd,1);for(let i=0;i<Wd;i+=3)if(hsh(34,i)%3===0)pxR(x,Lk[2],X0+i,334+hsh(35,i)%18,2+hsh(i,34)%4,1);}
  const link=(X,Y0,Y1)=>{for(let Y=Y0;Y<Y1;Y+=4){if((Y>>2)&1){pxR(x,P.OUT,X-1,Y,3,4);pxR(x,'#5a6276',X,Y,1,4);}else{pxR(x,P.OUT,X-2,Y,5,4);pxR(x,'#7a8296',X-1,Y+1,1,2);pxR(x,'#3a4050',X+1,Y+1,1,2);}}};
  for(const[c0,c1,y,st]of plats){if(!st.startsWith('seal'))continue;const rows=st==='seal1'?3:2,yb=y+rows*TS-4;link(c0*TS+3,yb,326);link((c1+1)*TS-4,yb,326);for(const X of[c0*TS+3,(c1+1)*TS-4]){pxR(x,P.OUT,X-3,324,7,3);pxR(x,'#6a7286',X-2,325,5,1);}}
  for(const[c0,c1,y,st]of plats)if(st==='floe')for(let X=c0*TS+2;X<(c1+1)*TS-2;X+=2)if(hsh(X,y)%3)pxR(x,Lk[2],X,y+13+hsh(X,1)%3,1,1);
  for(const[c,o]of[[1,4],[3,9],[76,6]]){const X=c*TS+o,Y=324-H[c]*TS;for(let dy=-7;dy<=0;dy++)for(let dx=-6;dx<=6;dx++){const d=dx*dx/36+dy*dy/49;if(d>1)continue;pxR(x,d>.75?P.OUT:dy<-4?P.SN[2]:dx>2?P.M[2]:P.M[3],X+dx,Y+dy,1,1);}}
  return L.c;}
// ---------- test panel: boss phase buttons (outside the game view) ----------
function setBossMode(m){BMODE=m;BT=m<0?0:BWIN[m][0];BPREV=BT;BUIK='';}
function buildBossUI(){const el=q('bphase');if(!el)return;el.innerHTML=`<button id="BPA">Auto loop (all phases)</button>`+BNAMES.map((n,i)=>`<button id="BP${i}">${i+1}. ${n}</button>`).join('')+`<button id="BPN">Next phase ▸</button>`;
  q('BPA').onclick=()=>setBossMode(-1);BNAMES.forEach((n,i)=>q('BP'+i).onclick=()=>setBossMode(i));q('BPN').onclick=nextBossPhase;BUIK='';}
function nextBossPhase(){setBossMode(BMODE<0?(bPhase(BT)+1)%4:(BMODE+1)%4);}
function updateBossUI(){const ph=bPhase(BT),k=BMODE+'|'+ph;if(k===BUIK)return;BUIK=k;const a=q('BPA');if(!a)return;a.className=BMODE<0?'on':'';BNAMES.forEach((n,i)=>q('BP'+i).className=(BMODE===i||(BMODE<0&&ph===i))?'on':'');q('bpinfo').textContent='now: '+BNAMES[BMODE<0?ph:BMODE]+(BMODE<0?' (auto loop, 16 s)':' (looping this phase)');}
addEventListener('keydown',e=>{if(STAGE===5&&e.key.toLowerCase()==='b'&&!e.shiftKey)nextBossPhase();});
STAGES[5]={name:'Boss fight: the lake hole',wind:1.0,snow:520,bossUI:1,camMin:-420,camMax:820,
  onLoad(){buildBossUI();const qs=new URLSearchParams(location.search);const ph=qs.get('phase');setBossMode(ph?(+ph-1):-1);if(qs.get('bt'))BT=BPREV=+qs.get('bt');if(qs.get('auto')!=='1'){auto=false;q('auto').checked=false;}if(!qs.get('cam'))cam=0;},
  desc:'v10 (new stage 6): the boss arena on the frozen lake. A broken hole in the thick ice; she is HUGE — the lake wyrm rises partially out of the hole: crowned head with a frilled crest and swept horns, a tall frilled neck, a spined coil arching out behind, and two clawed forelegs that hook onto the ice edge. Loop: red glow and her shadow under the water → she bursts out (splash, flung ice) → claws slam the rim (red-hot cracks) → rears back, lunges and breathes frost at the arena → sinks back. Deep coils under the ice are backlit so they read. Playfield: shore rock, lake-ice arena, an open-water crack, floes and seal-stones to reach her head.',
  layers(){
  addLayer('Storm sky, veiled moon, red under-glow',{mode:'paint',bake:paintSky9s5});
  addLayer('Frozen mountains on a low horizon',{mode:'paint',bake:paintMountains9s5,par:.03});
  addLayer('Far shore: guardians, gate, columns (hazy)',{mode:'ink',bake:bakeFarShore9s5,par:.08});
  addLayer('Horizon mist',{mode:'paint',bake:()=>{const a=paintHorizon9s5(),b=paintMist(LH0-10,40,.25);a.getContext('2d').drawImage(b,0,0);return a;}});
  addLayer('Lake ice + deep coils under it (backlit, pulsing)',{mode:'paint',bake:paintLake10,par:BH.par,draw(){drawLake10(this);}});
  addLayer('THE BOSS: the hole, her rise, claws, splash, cracks, frost breath',Object.assign({mode:'paint',par:BH.par},bossLayer10()));
  addLayer('Low drift mist',{mode:'pixel',bake:()=>pxFog(640,44,.22,[50,50,100],1)});
  addLayer('Blizzard gusts + whiteouts',{mode:'paint',bake:()=>{const s=paintGusts2(),c=cvs(s.width,s.height),x=c.getContext('2d');x.globalAlpha=.45;x.drawImage(s,0,0);return c;},draw(){drawGusts(this);}});
  addLayer('Depth veil',{mode:'paint',bake:paintVeil9});
  addLayer('PLAYFIELD TILES: shore rock, lake-ice arena, open-water crack, floes, seal-stones',{mode:'pixel',bake:()=>bakeTiles10(),par:1});
  addLayer('Storm: snow, pixel ice shards + player-size marker',{mode:'pixel',init:initStorm9,draw:drawLair9});}};
