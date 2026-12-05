// ===== v9 STAGE 5: THE FROZEN LAKE — a vast frozen lake, the colossal boss dormant under translucent ice, failing seal-stones, the worst storm =====
let LAKEPULSE9=null;const LH0=360;
function paintSky9s5(){const c=paintSky5(),x=c.getContext('2d'),r=rng(5011);
  soft(x,3*K,x=>{for(let i=0;i<160;i++){const u=r()*1280,v=40+r()*300,l=80+r()*260;brush(x,(u-l)*K,v*K,(u+l)*K,(v+18)*K,(4+r()*14)*K,`rgba(${r()<.2?'120,70,110':'60,70,120'},${.04+r()*.06})`);}});
  return c;}
function paintMountains9s5(){const P=1600,c=cvs(P*K,PH),x=c.getContext('2d');
  paintRange(x,ridgeLine(1600,53,300,190,9),LH0+20,{top:'#141c40',base:'#1a2248',lit:'rgba(80,96,150,A)',sh:'rgba(22,26,56,A)',snowL:'rgba(150,164,210,A)',snowS:'rgba(70,80,130,A)',gully:'rgba(12,14,36,.4)',fog:'rgba(36,34,76,.92)'},250,53,9000);
  paintRange(x,ridgeLine(1600,57,350,90,7),LH0+20,{top:'#090d24',base:'#0b1028',lit:'rgba(56,66,116,A)',sh:'rgba(6,8,24,A)',snowL:'rgba(150,166,214,A)',snowS:'rgba(52,60,104,A)',gully:'rgba(4,6,18,.6)',fog:'rgba(30,26,64,.85)'},320,57,8000);
  return c;}
// far shore: a ring of varied colossal guardians facing the lake, a broken gate, columns (ink, hazy)
function bakeFarShore9s5(){const p=Painter(2400,.6,5111),B=LH0+2,r=p.r;
  robed9(p,180,B,170,.36,{staff:1});robed9(p,560,B,220,.35,{sword:1});robed9(p,1000,B,250,.34,{ring:1});
  robed9(p,1700,B,200,.36,{});p.erase(c=>{c.moveTo(1640,B-230);c.lineTo(1760,B-230);c.lineTo(1760,B-180);c.lineTo(1700,B-168);c.lineTo(1640,B-182);c.closePath();});snowTop(p,1668,B-172,64,.85,false);
  robed9(p,2150,B,230,.35,{staff:1});
  // kneeling guardian (wide, low)
  {const x=1380,h=120,w=h*.5;p.shape('stone',.36,c=>{c.moveTo(x-w,B);c.lineTo(x-w*.7,B-h*.5);c.quadraticCurveTo(x-w*.3,B-h*.9,x,B-h);c.quadraticCurveTo(x+w*.3,B-h*.9,x+w*.5,B-h*.6);c.lineTo(x+w*1.2,B-h*.3);c.lineTo(x+w*1.1,B);c.closePath();});p.circ('glow',.85,x-w*.1,B-h*.85,1.6);snowTop(p,x-w*.4,B-h*.98,w*.8,.85,false);}
  for(const ax of[1200,1290]){stone(p,ax-10,B-150,20,150,.36,{rh:8});}p.shape('stone',.36,c=>{c.moveTo(1186,B-150);c.quadraticCurveTo(1245,B-210,1304,B-150);c.lineTo(1290,B-146);c.quadraticCurveTo(1245,B-186,1200,B-146);c.closePath();});
  for(let i=0;i<12;i++){const x=300+i*170+((i*53)%60),h=24+((i*37)%50);stone(p,x,B-h,12,h,.36,{rh:5});snowTop(p,x,B-h,12,.8,false);}
  p.rect('stone',.2,0,B-3,2400,40);return p;}
function paintHorizon9s5(){const a=paintMist(LH0,22,.7),b=paintMist(LH0+30,30,.12);a.getContext('2d').drawImage(b,0,0);return a;}
// ---------- THE BOSS: a colossal serpent-wyrm drawn as layered depth planes under the ice ----------
function tube9(x,pts,wf,o){const Q=crPts(pts,o.n||16),N=Q.length,L=[],R=[],NX=[];
  for(let i=0;i<N;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;let nx=-dy/d,ny=dx/d;if(ny>0){nx=-nx;ny=-ny;}const w=wf(i/(N-1))/2;NX.push([nx,ny,w,Math.atan2(dy,dx)]);L.push([Q[i][0]+nx*w,Q[i][1]+ny*w]);R.push([Q[i][0]-nx*w,Q[i][1]-ny*w]);}
  const path=()=>{x.beginPath();x.moveTo(L[0][0],L[0][1]);for(const q of L)x.lineTo(q[0],q[1]);for(let i=N-1;i>=0;i--)x.lineTo(R[i][0],R[i][1]);x.closePath();};
  const off=(f)=>{x.beginPath();Q.forEach((q,i)=>{const[nx,ny,w]=NX[i],X=q[0]+nx*w*f,Y=q[1]+ny*w*f;i?x.lineTo(X,Y):x.moveTo(X,Y);});};
  path();x.fillStyle=o.base||'#07060e';x.fill();x.save();path();x.clip();
  x.lineCap='round';off(-.62);x.strokeStyle=o.belly||'rgba(0,0,0,.6)';x.lineWidth=(o.bw||40);x.stroke();
  off(.5);x.strokeStyle=o.lit||'rgba(90,84,130,.3)';x.lineWidth=(o.lw||20);x.stroke();
  // overlapping scale plates (C-shapes facing the tail), rows across the body
  const st=o.ss||3;for(let i=1;i<N-1;i+=st){const[nx,ny,w,ta]=NX[i];if(w<6)continue;const rows=Math.max(2,Math.round(w/14));for(let j=-rows;j<=rows;j++){const f=j/(rows+.5),cx=Q[i][0]+nx*w*f+((j&1)?Math.cos(ta)*st*2:0),cy=Q[i][1]+ny*w*f+((j&1)?Math.sin(ta)*st*2:0),rr=w/(rows+.5)*.9;
      x.beginPath();x.arc(cx,cy,rr,ta+Math.PI*.55,ta+Math.PI*1.45);x.strokeStyle=f>.2?(o.scaleL||'rgba(120,110,160,.42)'):(o.scale||'rgba(70,60,100,.38)');x.lineWidth=Math.max(1,rr*.16);x.stroke();}}
  x.restore();path();x.strokeStyle=o.edge||'rgba(0,0,0,.8)';x.lineWidth=2;x.stroke();
  if(o.rim){x.beginPath();L.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.strokeStyle=o.rim;x.lineWidth=o.rimW||3;x.stroke();}
  if(o.spines)for(let i=3;i<N-4;i+=o.spines){const[nx,ny,w,ta]=NX[i],u=L[i],h=w*.55,b=w*.22,tx=Math.cos(ta),ty=Math.sin(ta);x.beginPath();x.moveTo(u[0]-tx*b,u[1]-ty*b);x.lineTo(u[0]+nx*h+tx*b*1.2,u[1]+ny*h+ty*b*1.2);x.lineTo(u[0]+tx*b,u[1]+ty*b);x.closePath();x.fillStyle=o.base||'#07060e';x.fill();if(o.rim){x.strokeStyle=o.rim;x.lineWidth=1.5;x.stroke();}}
  return {Q,NX,L,R};}
function talons9(x,cx,cy,ang,len,n,col,rim){for(let k=0;k<n;k++){const a=ang+(k-(n-1)/2)*.32,L=len*(1-Math.abs(k-(n-1)/2)*.12),tx=cx+Math.cos(a)*L,ty=cy+Math.sin(a)*L*.85,mx=cx+Math.cos(a-.35)*L*.6,my=cy+Math.sin(a-.35)*L*.6*.85,w=len*.09;
  x.beginPath();x.moveTo(cx-Math.sin(a)*w,cy+Math.cos(a)*w);x.quadraticCurveTo(mx,my,tx,ty);x.quadraticCurveTo(mx+Math.sin(a)*w*.6,my-Math.cos(a)*w*.6,cx+Math.sin(a)*w,cy-Math.cos(a)*w);x.closePath();x.fillStyle=col;x.fill();x.strokeStyle=rim;x.lineWidth=1.5;x.stroke();}}
const BHX=780,BHY=520,BS=.92,BP=(lx,ly)=>[BHX+lx*BS,BHY+ly*BS*.85];
function polyB(x,pts){x.beginPath();pts.forEach((q,i)=>{const[X,Y]=BP(q[0],q[1]);i?x.lineTo(X,Y):x.moveTo(X,Y);});x.closePath();}
function bossHead9(x){
  // horns + crest behind the skull
  const horn=(pts,w0)=>tube9(x,pts.map(q=>BP(q[0],q[1])),t=>lerp(w0,4,Math.pow(t,.8)),{base:'#1e1a30',lit:'rgba(190,170,190,.45)',lw:10,bw:10,ss:2,scale:'rgba(170,150,170,.45)',scaleL:'rgba(210,190,200,.55)',rim:'rgba(255,100,100,.85)',rimW:3,n:12});
  horn([[150,-110],[300,-160],[470,-168],[620,-110]],66);horn([[210,-55],[370,-80],[510,-30],[570,30]],48);horn([[60,-118],[160,-160],[260,-178],[350,-168]],32);
  // skull mass with under-lighting
  const sk=[[290,-30],[240,-95],[120,-128],[0,-122],[-110,-98],[-230,-62],[-330,-26],[-348,0],[-322,18],[-150,24],[60,30],[200,50],[296,34]];
  const [gx0,gy0]=BP(0,-120),[gx1,gy1]=BP(0,40),g=x.createLinearGradient(gx0,gy0,gx1,gy1);g.addColorStop(0,'#141230');g.addColorStop(.5,'#26244a');g.addColorStop(1,'#4a1024');
  polyB(x,sk);x.fillStyle=g;x.fill();x.strokeStyle='rgba(0,0,0,.85)';x.lineWidth=2.5;x.stroke();
  // lower jaw, half-open mouth with teeth
  const jw=[[-312,40],[-300,64],[-150,82],[40,86],[185,62],[142,44],[-150,44]];polyB(x,jw);x.fillStyle='#110c1c';x.fill();x.stroke();
  polyB(x,[[-322,18],[-150,24],[60,30],[142,44],[-150,44],[-312,40]]);x.fillStyle='#1c0408';x.fill();
  for(let k=0;k<15;k++){const lx=-300+k*24,L=12+((k*7)%3)*5;polyB(x,[[lx-6,22+k*.4],[lx+6,23+k*.4],[lx+1,22+L]]);x.fillStyle='rgba(210,196,200,.78)';x.fill();
    polyB(x,[[lx+4,45],[lx+14,45],[lx+10,45-L*.8]]);x.fillStyle='rgba(180,170,180,.7)';x.fill();}
  for(const lx of[-280,-110,60])polyB(x,[[lx-8,22],[lx+8,24],[lx,62]]),x.fillStyle='rgba(235,226,226,.85)',x.fill();
  // brow ridge, crest spikes, head plates, jaw spikes
  for(let k=0;k<9;k++){const lx=-100+k*42,ly=-100-Math.sin(k/8*Math.PI)*24;polyB(x,[[lx-14,ly+8],[lx+30,ly-48-((k*13)%20)],[lx+18,ly+10]]);x.fillStyle='#0c0a16';x.fill();x.strokeStyle='rgba(255,80,90,.5)';x.lineWidth=1.5;x.stroke();}
  x.strokeStyle='rgba(160,154,210,.6)';x.lineWidth=2.5;for(const seg of[[[-230,-62],[-180,-20],[-60,-10],[60,-30],[150,10],[290,-30]],[[-110,-98],[-120,-40]],[[0,-122],[20,-50]],[[120,-128],[150,-60],[220,-40]],[[-300,-10],[-200,0]],[[-150,24],[-120,-10]],[[60,30],[90,-5]]]){x.beginPath();seg.forEach((q,i)=>{const[X,Y]=BP(q[0],q[1]);i?x.lineTo(X,Y):x.moveTo(X,Y);});x.stroke();}
  for(let k=0;k<6;k++){const lx=-120+k*50;polyB(x,[[lx,82],[lx+16,84],[lx+2,118+(k%2)*14]]);x.fillStyle='#0c0a16';x.fill();}
  x.beginPath();[[-200,-74],[-110,-104],[0,-124]].forEach((q,i)=>{const[X,Y]=BP(q[0],q[1]);i?x.lineTo(X,Y):x.moveTo(X,Y);});x.strokeStyle='rgba(160,150,200,.6)';x.lineWidth=7;x.stroke();
  x.beginPath();sk.slice(0,8).forEach((q,i)=>{const[X,Y]=BP(q[0],q[1]);i?x.lineTo(X,Y):x.moveTo(X,Y);});x.strokeStyle='rgba(255,80,90,.9)';x.lineWidth=4;x.stroke();
  // the giant eye, half open: red iris, slit pupil, heavy lid
  const[ex,ey]=BP(-80,-66);x.save();x.translate(ex,ey);x.rotate(.12);
  x.beginPath();x.ellipse(0,0,56,20,0,0,TAU);x.fillStyle='#16040a';x.fill();
  const ig=x.createRadialGradient(0,2,0,0,2,52);ig.addColorStop(0,'#ffd0a0');ig.addColorStop(.25,'#ff4a40');ig.addColorStop(.7,'#a0101e');ig.addColorStop(1,'#40040c');
  x.beginPath();x.ellipse(0,2,50,15,0,0,TAU);x.fillStyle=ig;x.fill();x.beginPath();x.ellipse(0,2,4,13,0,0,TAU);x.fillStyle='#0a0002';x.fill();
  x.beginPath();x.moveTo(-62,-2);x.quadraticCurveTo(0,-30,62,-4);x.quadraticCurveTo(0,-24,-62,-2);x.closePath();x.fillStyle='#1a1630';x.fill();x.beginPath();x.moveTo(-62,-2);x.quadraticCurveTo(0,-30,62,-4);x.strokeStyle='rgba(200,190,230,.5)';x.lineWidth=3;x.stroke();
  x.beginPath();x.moveTo(-58,-1);x.quadraticCurveTo(0,-14,58,-3);x.strokeStyle='#05030a';x.lineWidth=5;x.stroke();
  x.beginPath();x.moveTo(-56,6);x.quadraticCurveTo(0,24,56,4);x.strokeStyle='rgba(120,20,30,.8)';x.lineWidth=2;x.stroke();x.restore();
  // closed eyes along the skull + nostril
  for(const[lx,ly,w]of[[20,-88,28],[96,-80,20]]){x.beginPath();const[a,b]=BP(lx-w,ly),[c2,d]=BP(lx+w,ly+2);x.moveTo(a,b);x.quadraticCurveTo((a+c2)/2,b+8,c2,d);x.strokeStyle='rgba(255,70,80,.55)';x.lineWidth=2.5;x.stroke();}
  {const[nx,ny]=BP(-306,-14);x.beginPath();x.ellipse(nx,ny,12,4,-.3,0,TAU);x.fillStyle='#2a0408';x.fill();}}
function paintLake9s5(){const P=2400,c=cvs(P*K,PH),x=c.getContext('2d'),r=rng(5211),H0=LH0;
  const g=x.createLinearGradient(0,H0*K,0,PH);g.addColorStop(0,'#7a88b4');g.addColorStop(.06,'#4a5a90');g.addColorStop(.4,'#26346a');g.addColorStop(1,'#101838');x.fillStyle=g;x.fillRect(0,H0*K,P*K,PH);
  // deep red heat under the whole lake around the body
  x.save();x.globalCompositeOperation='lighter';for(const[u,v,R,a]of[[800,520,700,.22],[1700,500,600,.12],[300,470,500,.1]]){const rg=x.createRadialGradient(u*K,v*K,0,u*K,v*K,R*K);rg.addColorStop(0,`rgba(150,20,40,${a})`);rg.addColorStop(1,'rgba(90,10,40,0)');x.fillStyle=rg;x.fillRect(0,H0*K,P*K,PH);}x.restore();
  const layer=(blur,tint,fn)=>{const lc=cvs(P*K,PH),lx=lc.getContext('2d');lx.scale(K,K);fn(lx);lx.setTransform(1,0,0,1,0,0);lx.globalCompositeOperation='source-atop';lx.fillStyle=tint;lx.fillRect(0,0,P*K,PH);
    x.save();x.beginPath();x.rect(0,(H0+3)*K,P*K,PH);x.clip();x.filter=`blur(${blur*K}px)`;x.drawImage(lc,0,0);x.restore();};
  const W=(lx,fn)=>{for(const o of[-P,0,P]){lx.save();lx.translate(o,0);fn();lx.restore();}};
  const deep={base:'#0a0916',lit:'rgba(90,84,140,.38)',scale:'rgba(80,70,120,.5)',scaleL:'rgba(120,110,170,.55)',rim:'rgba(240,60,80,.7)',rimW:5,ss:3};
  // plane 1 (deepest): far coils, tail, tentacles
  layer(4,'rgba(26,40,90,.34)',lx=>W(lx,()=>{
    for(const tp of[[[1350,600],[1520,650],[1720,672],[1880,640],[1900,600],[1860,585]],[[1100,610],[930,668],[720,690],[560,664],[540,630],[575,615]],[[1600,560],[1800,600],[2000,640],[2150,610]],[[300,520],[200,560],[60,600],[-80,590]],[[1900,470],[2100,420],[2250,395],[2350,400]]])tube9(lx,tp,t=>lerp(70,6,t),Object.assign({},deep,{n:14,ss:2}));
    tube9(lx,[[1700,500],[1950,440],[2250,418],[2550,438],[2800,480]],t=>lerp(170,130,t),Object.assign({spines:5},deep));
    tube9(lx,[[-300,520],[0,460],[300,432],[560,452],[700,500],[600,560],[350,606],[100,628],[-200,620]],t=>t<.5?150:lerp(150,18,(t-.5)*2),Object.assign({spines:5},deep));}));
  // plane 2: the long back + far foreleg behind the head
  layer(2.4,'rgba(26,40,90,.3)',lx=>{
    tube9(lx,[[1150,520],[1030,470],[900,452]],t=>lerp(96,52,t),{base:'#0a0914',lit:'rgba(100,90,140,.32)',rim:'rgba(255,60,70,.55)',ss:3,n:10});talons9(lx,890,452,Math.PI*.95,70,4,'#14101e','rgba(255,90,90,.5)');
    W(lx,()=>tube9(lx,[[980,560],[1250,592],[1550,566],[1800,505],[2050,462],[2300,446],[2600,452]],t=>lerp(270,120,t),{base:'#0a0914',lit:'rgba(110,100,150,.35)',lw:40,bw:70,scale:'rgba(80,70,110,.42)',scaleL:'rgba(130,120,170,.48)',rim:'rgba(255,60,70,.7)',rimW:5,spines:4,ss:3}));});
  // plane 3 (shallowest): the head + near foreleg
  layer(.9,'rgba(26,40,90,.14)',lx=>{bossHead9(lx);
    tube9(lx,[[1060,600],[930,632],[760,628]],t=>lerp(110,62,t),{base:'#0b0a16',lit:'rgba(120,110,160,.35)',rim:'rgba(255,70,80,.65)',ss:3,n:10});talons9(lx,750,628,Math.PI*1.02,96,4,'#16121f','rgba(255,100,100,.6)');});
  // refraction streaks through the ice (cool) + red refraction near the glow
  x.save();x.beginPath();x.rect(0,(H0+3)*K,P*K,PH);x.clip();
  for(let i=0;i<46;i++){const u=r()*P,w=8+r()*40,a=.015+r()*.03;x.fillStyle=`rgba(190,215,255,${a})`;x.beginPath();x.moveTo(u*K,H0*K);x.lineTo((u+w)*K,H0*K);x.lineTo((u+w-160)*K,PH);x.lineTo((u-160)*K,PH);x.closePath();x.fill();}
  for(let i=0;i<10;i++){const u=480+r()*900,v=420+r()*200,l=20+r()*40;x.strokeStyle=`rgba(255,90,90,${.06+r()*.06})`;x.lineWidth=(1+r()*1.5)*K;x.beginPath();x.moveTo(u*K,v*K);x.lineTo((u-l*.5)*K,(v+l)*K);x.stroke();}
  // frozen debris suspended above the body: rocks, a broken spear, a shield, ice blocks, bones, a chain
  const dk='rgba(10,14,30,.78)',li='rgba(170,200,240,.5)';
  for(let i=0;i<30;i++){const u=r()*P,v=H0+30+r()*260,s=3+r()*9;x.fillStyle=dk;x.beginPath();x.moveTo(u*K,v*K);x.lineTo((u+s)*K,(v-s*.4)*K);x.lineTo((u+s*1.4)*K,(v+s*.3)*K);x.lineTo((u+s*.3)*K,(v+s*.6)*K);x.closePath();x.fill();x.strokeStyle=li;x.lineWidth=K;x.beginPath();x.moveTo(u*K,v*K);x.lineTo((u+s)*K,(v-s*.4)*K);x.stroke();}
  x.strokeStyle=dk;x.lineWidth=4*K;x.beginPath();x.moveTo(560*K,452*K);x.lineTo(700*K,428*K);x.stroke();x.fillStyle=dk;x.beginPath();x.moveTo(700*K,420*K);x.lineTo(736*K,424*K);x.lineTo(702*K,436*K);x.closePath();x.fill();
  x.beginPath();x.ellipse(1240*K,450*K,26*K,12*K,.3,0,TAU);x.fill();x.strokeStyle=li;x.lineWidth=1.5*K;x.stroke();
  for(const[u,v,w,h]of[[420,400,40,18],[1500,420,56,22],[1960,560,48,20],[300,600,60,24]]){x.strokeStyle='rgba(200,225,255,.35)';x.lineWidth=1.5*K;x.strokeRect(u*K,v*K,w*K,h*K);x.fillStyle='rgba(150,180,230,.06)';x.fillRect(u*K,v*K,w*K,h*K);}
  for(let k=0;k<5;k++){x.strokeStyle='rgba(200,190,170,.4)';x.lineWidth=2.5*K;x.beginPath();x.moveTo((1380+k*16)*K,(470+k*3)*K);x.quadraticCurveTo((1386+k*16)*K,(486+k*3)*K,(1378+k*16)*K,(500+k*3)*K);x.stroke();}
  for(let k=0;k<9;k++){x.strokeStyle='rgba(40,50,80,.7)';x.lineWidth=2*K;x.beginPath();x.ellipse((1100+k*12)*K,(400+k*6)*K,6*K,3.5*K,.4,0,TAU);x.stroke();}
  // air bubbles rising in columns above the body (crisp)
  for(let col=0;col<16;col++){let u=300+r()*1900,v=H0+60+r()*240;const n=4+(r()*9|0);for(let k=0;k<n;k++){const rr=(1.2+r()*4)*(1-k/n*.5);x.strokeStyle='rgba(210,235,255,.5)';x.lineWidth=K;x.beginPath();x.arc(u*K,v*K,rr*K,0,TAU);x.stroke();x.fillStyle='rgba(255,255,255,.65)';x.fillRect((u-rr*.4)*K,(v-rr*.4)*K,K,K);u+=(r()-.5)*8;v-=4+r()*10;if(v<H0+6)break;}}
  x.restore();
  // the ice surface: sky reflection near the horizon, wind-polished streaks, snow patches, frost
  const sg=x.createLinearGradient(0,H0*K,0,(H0+90)*K);sg.addColorStop(0,'rgba(170,190,240,.35)');sg.addColorStop(1,'rgba(170,190,240,0)');x.fillStyle=sg;x.fillRect(0,H0*K,P*K,90*K);
  x.fillStyle='rgba(90,110,170,.06)';x.fillRect(0,(H0+3)*K,P*K,PH);
  soft(x,2*K,x=>{for(let i=0;i<340;i++){const u=r()*P,v=H0+6+Math.pow(r(),.8)*300,l=(16+r()*130)*(v-H0+20)/300+8;const nb=Math.hypot((u-800)/420,(v-520)/110)<1?.35:1;brush(x,(u-l)*K,v*K,(u+l)*K,v*K,(1+r()*2.5)*K,`rgba(200,215,255,${(.04+r()*.07)*nb})`);}});
  soft(x,4*K,x=>{for(let i=0;i<34;i++){const u=r()*P,v=H0+20+r()*260,w=50+r()*200;if(Math.abs(u-800)<380&&v>400&&v<620)continue;x.fillStyle=`rgba(170,186,230,${.08+r()*.12})`;x.beginPath();x.ellipse(u*K,v*K,w*K,(3+r()*7)*K,0,0,TAU);x.fill();}});
  // cracks radiating from the boss (red-hot near the head)
  const E=BP(-80,-66),cracks=[];for(let k=0;k<14;k++){let a=r()*TAU,u=E[0]+Math.cos(a)*(60+r()*200),v=E[1]+Math.sin(a)*(20+r()*40);const seg=[[u,v]];const L=5+(r()*9|0);for(let s=0;s<L;s++){a+=(r()-.5)*.6;u+=Math.cos(a)*(26+r()*34);v+=Math.sin(a)*(6+r()*8);if(v<H0+6)break;seg.push([u,v]);if(r()<.15){const b=a+(r()<.5?.9:-.9);cracks.push([[u,v],[u+Math.cos(b)*40,v+Math.sin(b)*10],[u+Math.cos(b)*70,v+Math.sin(b)*16]]);}}cracks.push(seg);}
  for(const seg of cracks){for(let i=1;i<seg.length;i++){const d=Math.hypot(seg[i][0]-E[0],(seg[i][1]-E[1])*3);x.lineWidth=(d<200?1.8:1.2)*K;x.strokeStyle=d<200?`rgba(255,120,110,${.6-d/500})`:'rgba(215,230,255,.3)';x.beginPath();x.moveTo(seg[i-1][0]*K,seg[i-1][1]*K);x.lineTo(seg[i][0]*K,seg[i][1]*K);x.stroke();}}
  x.fillStyle='rgba(220,232,255,.55)';x.fillRect(0,(H0+1)*K,P*K,2*K);
  // pulse canvas: eye, mouth, nostril, spine glow + rims + hot cracks
  const pc=cvs(P*K,PH),px=pc.getContext('2d');px.globalCompositeOperation='lighter';px.save();px.beginPath();px.rect(0,(H0+3)*K,P*K,PH);px.clip();
  const spot=(u,v,R,col)=>{const rg=px.createRadialGradient(u*K,v*K,0,u*K,v*K,R*K);rg.addColorStop(0,col);rg.addColorStop(1,'rgba(120,10,40,0)');px.fillStyle=rg;px.fillRect((u-R)*K,(v-R)*K,R*2*K,R*2*K);};
  spot(E[0],E[1],220,'rgba(255,50,60,.45)');spot(E[0],E[1],70,'rgba(255,140,110,.5)');const M=BP(-150,34);spot(M[0],M[1],180,'rgba(255,40,50,.35)');const N=BP(-306,-14);spot(N[0],N[1],40,'rgba(255,60,60,.45)');
  for(let k=0;k<14;k++){const t=k/13,u=lerp(1000,2300,t),v=560-Math.sin(t*Math.PI*.9)*90-t*30;spot(u,v-90+t*40,60,'rgba(255,40,60,.22)');}
  for(let k=0;k<8;k++)spot(lerp(-200,700,k/7),470-Math.sin(k/7*Math.PI)*30,50,'rgba(230,40,60,.14)');
  for(const seg of cracks.slice(0,26)){px.lineWidth=3*K;px.strokeStyle='rgba(255,60,80,.18)';px.beginPath();seg.slice(0,5).forEach((q,i)=>i?px.lineTo(q[0]*K,q[1]*K):px.moveTo(q[0]*K,q[1]*K));px.stroke();}
  px.restore();LAKEPULSE9=pc;return c;}
function drawLake9s5(l){tileImg(l.img,l.par,l.scale,1);if(LAKEPULSE9){const a=.3+.7*Math.pow(.5+.5*Math.sin(time*1.1),3);ctx.globalCompositeOperation='lighter';tileImg(LAKEPULSE9,l.par,l.scale,a);ctx.globalCompositeOperation='source-over';}}
// ---------- seal-stones on the ice: five different designs (no target rings) ----------
function sealObelisk9(p,x,yb,h,t,fade){const w=h*.22;p.shape('stone',t,c=>{c.moveTo(x-w/2,yb);c.lineTo(x-w*.36,yb-h*.86);c.lineTo(x,yb-h);c.lineTo(x+w*.36,yb-h*.86);c.lineTo(x+w/2,yb);c.closePath();});
  p.shape('stone',t+.22,c=>{c.moveTo(x,yb-h);c.lineTo(x+w*.36,yb-h*.86);c.lineTo(x+w/2,yb);c.lineTo(x+w*.08,yb);c.closePath();});
  for(let k=0;k<6;k++){const y=yb-h*.78+k*h*.12;if((k+fade)%3===0)p.line('stone',.05,Math.max(1.4,h*.012),c=>{c.moveTo(x-w*.1,y);c.lineTo(x+w*.06,y);});else rune9(p,x-w*.02,y,h*.035,k+fade,Math.max(1.3,h*.01));}
  p.line('stone',.05,Math.max(1.5,h*.01),c=>{c.moveTo(x+w*.2,yb-h*.6);c.lineTo(x+w*.05,yb-h*.45);c.lineTo(x+w*.24,yb-h*.3);});snowTop(p,x-w*.3,yb-h*.9,w*.6,.88,false);}
function sealStele9(p,x,yb,h,t,fade){const w=h*.5;p.shape('stone',t,c=>{c.moveTo(x-w/2,yb);c.lineTo(x-w/2,yb-h*.75);c.quadraticCurveTo(x-w/2,yb-h,x,yb-h);c.quadraticCurveTo(x+w/2,yb-h,x+w/2,yb-h*.75);c.lineTo(x+w/2,yb);c.closePath();});
  p.shape('stone',t+.2,c=>{c.moveTo(x+w*.3,yb);c.lineTo(x+w*.3,yb-h*.9);c.quadraticCurveTo(x+w*.45,yb-h*.86,x+w/2,yb-h*.75);c.lineTo(x+w/2,yb);c.closePath();});
  p.shape('stone',t-.15,c=>{c.rect(x-w*.32,yb-h*.78,w*.56,h*.5);});
  p.line(fade===2?'stone':'glow',fade===0?.7:fade===1?.42:.1,Math.max(2,h*.02),c=>{c.moveTo(x-w*.22,yb-h*.36);c.bezierCurveTo(x+w*.3,yb-h*.42,x-w*.36,yb-h*.62,x+w*.14,yb-h*.72);});
  p.circ(fade===2?'stone':'glow',fade===2?.1:.8,x+w*.14,yb-h*.72,Math.max(1.5,h*.016));
  for(let k=0;k<4;k++)rune9(p,x-w*.24+k*w*.15,yb-h*.18,h*.03,k+fade,Math.max(1.2,h*.009));snowTop(p,x-w*.4,yb-h*.99,w*.8,.88,false);}
function sealDolmen9(p,x,yb,h,t,fade){const w=h*.9;for(const s of[-1,1]){const ux=x+s*w*.36;p.shape('stone',t+(s>0?.15:0),c=>{c.moveTo(ux-w*.1,yb);c.lineTo(ux-w*.08,yb-h*.78);c.lineTo(ux+w*.08,yb-h*.8);c.lineTo(ux+w*.1,yb);c.closePath();});}
  p.shape('stone',t+.06,c=>{c.moveTo(x-w*.56,yb-h*.76);c.lineTo(x-w*.5,yb-h);c.lineTo(x+w*.52,yb-h*.96);c.lineTo(x+w*.58,yb-h*.74);c.closePath();});
  for(let k=0;k<6;k++)if((k+fade)%3)rune9(p,x-w*.36+k*w*.14,yb-h*.87,h*.04,k,Math.max(1.3,h*.01));
  chain(p,x-w*.3,yb-h*.74,x+w*.3,yb-h*.74,h*.3,Math.max(4,h*.04),.32);p.circ(fade===0?'blood':'stone',fade===0?.5:.1,x,yb-h*.42,Math.max(2,h*.03));snowTop(p,x-w*.5,yb-h*.98,w,.88,false);}
function sealSplit9(p,x,yb,h,t){const w=h*.42;
  p.shape('stone',t,c=>{c.moveTo(x-w*.6,yb);c.lineTo(x-w*.55,yb-h*.95);c.lineTo(x-w*.06,yb-h);c.lineTo(x-w*.14,yb-h*.6);c.lineTo(x-w*.02,yb-h*.3);c.lineTo(x-w*.1,yb);c.closePath();});
  p.shape('stone',t+.2,c=>{c.moveTo(x+w*.1,yb);c.lineTo(x+w*.04,yb-h*.3);c.lineTo(x+w*.1,yb-h*.6);c.lineTo(x+w*.02,yb-h*.92);c.lineTo(x+w*.55,yb-h*.86);c.lineTo(x+w*.6,yb);c.closePath();});
  p.shape('blood',.5,c=>{c.moveTo(x-w*.1,yb);c.lineTo(x-w*.02,yb-h*.3);c.lineTo(x-w*.14,yb-h*.6);c.lineTo(x-w*.06,yb-h);c.lineTo(x+w*.02,yb-h*.92);c.lineTo(x+w*.1,yb-h*.6);c.lineTo(x+w*.04,yb-h*.3);c.lineTo(x+w*.1,yb);c.closePath();});
  for(let k=0;k<4;k++)p.line('stone',.05,Math.max(1.4,h*.01),c=>{c.moveTo(x-w*.42,yb-h*.8+k*h*.15);c.lineTo(x-w*.25,yb-h*.8+k*h*.15);});snowTop(p,x-w*.55,yb-h*.97,w*.48,.88,false);snowTop(p,x+w*.04,yb-h*.9,w*.5,.88,false);}
function sealDrum9(p,x,yb,h,t,fade){const w=h*.42;p.rect('stone',t,x-w/2,yb-h,w,h);p.rect('stone',t+.22,x+w*.18,yb-h,w*.32,h);p.shape('stone',t+.1,c=>c.ellipse(x,yb-h,w/2,w*.12,0,0,TAU));
  for(let k=0;k<3;k++){const y=yb-h*(.25+k*.28);p.rect('metal',.35,x-w/2-2,y,w+4,Math.max(3,h*.03));p.rect('metal',.6,x-w/2-2,y,w+4,1.5);}
  for(let k=0;k<3;k++)if((k+fade)%2===0)rune9(p,x-w*.1,yb-h*(.38+k*.28),h*.04,k,Math.max(1.3,h*.01));snowTop(p,x-w/2,yb-h-2,w,.88,false);}
function sealAnchor9(p,x,yb,h,dir){const s=Math.max(5,h*.035);chain(p,x,yb-h*.6,x+dir*h*.9,yb+h*.04,h*.12,s,.3);p.rect('metal',.3,x+dir*h*.9-s*1.5,yb+h*.04-s*.5,s*3,s);}
function bakeSeals9s5(){const p=Painter(2000,.3,5311),r=p.r;
  const S=[[sealObelisk9,150,420,90,1],[sealStele9,470,450,110,0],[sealSplit9,1430,480,130,2],[sealDolmen9,1760,505,140,1],[sealDrum9,1120,430,80,2]];
  for(const[fn,x,yb,h,fade]of S){alphaDo(p,.35,()=>p.rect('dice',.2,x-h*.15,yb,h*.3,h*.5));p.shape('dice',.12,c=>c.ellipse(x,yb+2,h*.45,h*.05,0,0,TAU));fn(p,x,yb,h,.36,fade);sealAnchor9(p,x-h*.12,yb,h,-1);sealAnchor9(p,x+h*.12,yb,h,1);p.shape('snow',.62,c=>c.ellipse(x,yb,h*.35,h*.03+2,0,0,TAU));}
  for(let i=0;i<10;i++){const x=r()*2000,yb=400+r()*160,s=6+r()*14;p.shape('ice',.5,c=>{c.moveTo(x,yb);c.lineTo(x+s*.4,yb-s);c.lineTo(x+s,yb-s*.3);c.lineTo(x+s*1.2,yb);c.closePath();});}
  return p;}
// ---------- near shore: guardian with a thick spear, detailed fluted pillars, the great seal stele, darker snow mounds ----------
function spear9(p,x,y0,y1,w){p.rect('metal',.3,x-w/2,y0,w,y1-y0);p.rect('metal',.55,x-w/2,y0,w*.3,y1-y0);
  for(let y=y0+40;y<y1-20;y+=70){p.rect('metal',.6,x-w*.7,y,w*1.4,w*.5);p.rect('metal',.2,x-w*.7,y+w*.4,w*1.4,w*.15);}
  for(let k=0;k<8;k++)p.line('metal',.15,1.5,c=>{c.moveTo(x-w/2,y1-140+k*12);c.lineTo(x+w/2,y1-134+k*12);});
  p.shape('metal',.32,c=>{c.moveTo(x,y0-w*9);c.quadraticCurveTo(x+w*1.5,y0-w*4,x+w*.7,y0);c.lineTo(x-w*.7,y0);c.quadraticCurveTo(x-w*1.5,y0-w*4,x,y0-w*9);c.closePath();});
  p.shape('metal',.62,c=>{c.moveTo(x,y0-w*9);c.quadraticCurveTo(x+w*1.5,y0-w*4,x+w*.7,y0);c.lineTo(x,y0);c.closePath();});
  p.line('metal',.85,Math.max(1.5,w*.1),c=>{c.moveTo(x,y0-w*8.6);c.lineTo(x,y0-w*.5);});p.rect('metal',.45,x-w*1.3,y0,w*2.6,w*.7);rune9(p,x-w*.4,y0-w*2.4,w*.5,2,1.6);}
function pillar9(p,x,F,h,w,t,seed){const r=rng(seed),top=F-h;
  for(let k=0;k<3;k++)p.rect('stone',t+.04*k,x-w/2-12+k*5,F-12-k*10,w+24-k*10,10);
  p.rect('stone',t,x-w/2,top,w,h-30);const fl=7;for(let k=0;k<fl;k++){const fx=x-w/2+w*(k+.5)/fl,lit=k>=fl-3;p.rect('stone',lit?t+.26:t-.12,fx-w*.04,top+20,w*.06,h-60);p.rect('stone',lit?t+.4:t+.1,fx+w*.03,top+20,Math.max(1,w*.015),h-60);}
  p.rect('stone',t+.3,x+w*.3,top,w*.2,h-30);
  for(let k=0;k<5;k++){const y=top+50+r()*(h-120);p.line('stone',.04,2,c=>{c.moveTo(x-w/2,y);c.lineTo(x-w*.2+r()*20,y+10);c.lineTo(x+r()*w*.3,y+4);});}
  p.rect('glow',.32,x-w/2,top+h*.42,w,4);for(let k=0;k<5;k++)if(k%2)rune9(p,x-w*.36+k*w*.18,top+h*.42+2,6,k,1.5);
  p.erase(c=>{c.moveTo(x-w/2-20,top-60);c.lineTo(x-w/2-20,top+18);c.lineTo(x-w*.1,top+4);c.lineTo(x+w*.15,top+30);c.lineTo(x+w/2+20,top+8);c.lineTo(x+w/2+20,top-60);c.closePath();});
  snowTop(p,x-w/2,top+16,w,.88,true);
  for(let i=0;i<9;i++){const ix=x-w/2+r()*w,L=14+r()*50;p.shape('ice',.7,c=>{c.moveTo(ix-3,top+30);c.lineTo(ix+3,top+30);c.lineTo(ix,top+30+L);c.closePath();});}
  for(let k=0;k<3;k++)chain(p,x-w/2-4,top+h*.55+k*16,x+w/2+4,top+h*.6+k*16,10,6,.3);}
function bakeNear9s5(){const p=Painter(2600,.12,5411),r=p.r,F=660;
  // the guardian: robed colossus gripping a thick banded spear
  {const x=330,h=600,w=h*.26;robed9(p,x,F+10,h,.3,{});p.shape('stone',.42,c=>{c.moveTo(x+w*.5,F-h*.74);c.lineTo(x+w*.98,F-h*.9);c.lineTo(x+w*1.12,F-h*.84);c.lineTo(x+w*.58,F-h*.6);c.closePath();});
    spear9(p,x+w*1.05,F-h*1.1,F+10,26);p.shape('stone',.48,c=>c.ellipse(x+w*1.05,F-h*.88,22,30,0,0,TAU));for(let k=0;k<3;k++)p.line('stone',.2,2,c=>{c.moveTo(x+w*1.05-18,F-h*.9+k*12);c.lineTo(x+w*1.05+18,F-h*.9+k*12);});}
  pillar9(p,1250,F,330,96,.3,5421);pillar9(p,1960,F,210,80,.3,5422);
  sealStele9(p,1500,F+6,420,.3,1);sealAnchor9(p,1440,F+6,420,-1);sealAnchor9(p,1560,F+6,420,1);
  {const x=2380,h=500;robed9(p,x,F+10,h,.3,{staff:1});}
  fallenColumn(p,2140,F-6,200,30,.08,.32);
  // darker snow mounds along the shore
  for(const[mx,mw,mh]of[[120,320,60],[700,360,46],[1260,300,52],[1760,280,40],[2250,340,58]])p.shape('snow',.34,c=>{c.moveTo(mx-mw/2,F+12);c.quadraticCurveTo(mx-mw*.15,F-mh*1.4,mx+mw*.1,F-mh);c.quadraticCurveTo(mx+mw*.35,F-mh*.8,mx+mw/2,F+12);c.closePath();});
  p.line('glow',.28,3,c=>c.ellipse(1500,F+14,360,22,0,0,TAU));for(let k=0;k<12;k++){const a=k/12*TAU;if(k%3)rune(p,1500+Math.cos(a)*330,F+14+Math.sin(a)*18,7,k,2);}
  p.rect('dice',.2,0,F,2600,80);p.rect('dice',.55,0,F,2600,3);return p;}
function bakeBackbank9s5(){const p=Painter(1600,.25,5511),r=p.r;
  p.shape('rock',.12,c=>{c.moveTo(0,720);for(let x=0;x<=1600;x+=12)c.lineTo(x,628-Math.sin(x/1600*TAU*3)*16-Math.sin(x*.03)*6);c.lineTo(1600,720);c.closePath();});
  for(let i=0;i<14;i++){const x=r()*1600,w=60+r()*120;p.shape('snow',.26,c=>{c.moveTo(x-w/2,664);c.quadraticCurveTo(x,640-r()*16,x+w/2,664);c.closePath();});}
  for(let i=0;i<16;i++){const x=r()*1600,s=8+r()*20;p.shape('ice',.36,c=>{c.moveTo(x,668);c.lineTo(x+s*.3,668-s);c.lineTo(x+s*.8,668-s*.4);c.lineTo(x+s,668);c.closePath();});}
  return p;}
// ---------- the playfield: shore -> ice slabs + floes over open water -> seal-stones rising ----------
function bakeTiles9s5(){const cols=80,H=[];for(let i=0;i<cols;i++)H.push(0);const S=(a,b,v)=>{for(let i=a;i<=b;i++)H[i]=v;};
  S(0,3,1);S(4,8,2);S(9,12,1);S(75,79,1);S(21,23,null);S(28,33,null);S(40,46,null);S(61,65,null);
  const lake=c=>(c>=15&&c<=20)||(c>=24&&c<=27)||(c>=34&&c<=39)||(c>=47&&c<=60)||(c>=66&&c<=73);
  const plats=[[21,23,326,'floe'],[28,29,326,'floe'],[31,33,316,'floe'],[36,39,278,'seal1'],[42,43,326,'floe'],[44,47,240,'seal2'],[50,53,204,'seal3'],[56,58,260,'seal2'],[62,64,324,'floe'],[68,71,272,'seal1']];
  const L=buildLevel({cols,y0:324,h:H,pal:'s5',seed:61,slopes:[[3,'su'],[9,'sd'],[13,'sd'],[74,'su']],plats,
    kindf:(c,k,d)=>{if(!lake(c))return k;if(/^t/.test(k))return 'lk'+k.slice(1);const m=k.match(/^(f|l?r?)(\d)$/);return m?'lf'+(m[1]==='f'?'':m[1])+m[2]:k;}}),x=L.x,P=TILEPAL.s5,Lk=P.LK,Rd=P.RD;
  // open dark water in the gaps: surface line, ripples, red glimmer from below, floe reflections
  for(const[a,b]of[[21,23],[28,33],[40,46],[61,65]]){const X0=a*TS,W=(b-a+1)*TS;const g=x.createLinearGradient(0,330,0,360);g.addColorStop(0,'#0a1430');g.addColorStop(1,'#020308');x.fillStyle=g;x.fillRect(X0,330,W,30);
    pxR(x,Lk[3],X0,330,W,1);for(let i=0;i<W;i+=3)if(hsh(a,i)%3===0)pxR(x,Lk[2],X0+i,333+hsh(b,i)%20,2+hsh(i,a)%5,1);
    for(let i=0;i<W;i+=7)if(hsh(i,b)%4===0)pxR(x,Rd[1],X0+i,340+hsh(i,a)%16,2,1);}
  for(const[c0,c1,y,st]of plats)if(st==='floe')for(let X=c0*TS+2;X<(c1+1)*TS-2;X+=2)if(hsh(X,y)%3)pxR(x,Lk[2],X,y+13+hsh(X,1)%3,1,1);
  // chains from seal platforms down into the ice / water, anchor rings, glow on bright runes
  const link=(X,Y0,Y1)=>{for(let Y=Y0;Y<Y1;Y+=4){if((Y>>2)&1){pxR(x,P.OUT,X-1,Y,3,4);pxR(x,'#5a6276',X,Y,1,4);}else{pxR(x,P.OUT,X-2,Y,5,4);pxR(x,'#7a8296',X-1,Y+1,1,2);pxR(x,'#3a4050',X+1,Y+1,1,2);}}};
  for(const[c0,c1,y,st]of plats){if(!st.startsWith('seal'))continue;const rows=st==='seal1'?3:st==='seal2'?2:4,yb=y+rows*TS-4;link(c0*TS+3,yb,330);link((c1+1)*TS-4,yb,330);
    for(const X of[c0*TS+3,(c1+1)*TS-4]){pxR(x,P.OUT,X-3,328,7,3);pxR(x,'#6a7286',X-2,329,5,1);}}
  // shore detail: snow-crusted boulders, a broken spear stuck in the ice, frozen bubbles on slabs, red hot cracks on some slabs
  for(const[c,o]of[[1,4],[6,9],[11,2],[77,6]]){const X=c*TS+o,Y=324-H[c]*TS;for(let dy=-7;dy<=0;dy++)for(let dx=-6;dx<=6;dx++){const d=dx*dx/36+dy*dy/49;if(d>1)continue;pxR(x,d>.75?P.OUT:dy<-4?P.SN[2]:dx>2?P.M[2]:P.M[3],X+dx,Y+dy,1,1);}}
  {const X=18*TS+6,Y=324;for(let j=0;j<22;j++)pxR(x,j<4?'#a0a8bc':'#4a4038',X+Math.round(j*.3),Y-j,2,1);pxR(x,P.OUT,X+6,Y-24,4,3);}
  for(const c of[16,25,36,49,55,59,67,71]){const X=c*TS+4+hsh(c,3)%8;pxR(x,Rd[2],X,330,1,6);pxR(x,Rd[3],X+1,333,1,4);pxR(x,Rd[2],X+2,337,1,3);}
  return L.c;}
function initStorm9(){initLair9();const r=rng(591);for(const s of SHARDS)s.c=r()<.15?'#ffb0b0':r()<.5?'#e8f0ff':'#a8c8f0';for(let i=0;i<40;i++)SHARDS.push({x:r()*SH9.width,y:r()*SH9.height,v:.9+r()*.8,s:1+(r()*2|0),a:r()*TAU,sp:(r()-.5)*6,ph:r()*6,c:'#dce8ff'});}
STAGES[4]={name:'Frozen lake (boss)',wind:1.15,snow:620,desc:'v9: the climax. A vast frozen lake to a low horizon under the worst storm of the map, with whiteout gusts. Under layered translucent ice the colossal boss sleeps: a horned, crested head with a half-open red eye and toothed jaws, a scaled back and coils that run off-screen, clawed forelimbs and tentacles, lit by a pulsing red glow, with bubbles, frozen debris and red-hot cracks above it. Five different failing seal-stones, varied guardians, fluted pillars. Playfield: shore rock, lake-ice slabs, broken floes over open water, rising seal-stone platforms.',layers(){
  addLayer('Storm sky, veiled moon, red under-glow',{mode:'paint',bake:paintSky9s5});
  addLayer('Frozen mountains on a low horizon',{mode:'paint',bake:paintMountains9s5,par:.03});
  addLayer('Far shore: varied guardians, gate, columns',{mode:'ink',bake:bakeFarShore9s5,par:.08});
  addLayer('Horizon mist',{mode:'paint',bake:paintHorizon9s5});
  addLayer('THE BOSS under the lake ice (layered depth, pulsing)',{mode:'paint',bake:paintLake9s5,par:.22,draw(){drawLake9s5(this);}});
  addLayer('Five different seal-stones on the ice',{mode:'ink',bake:bakeSeals9s5,par:.4});
  addLayer('Low drift mist',{mode:'pixel',bake:()=>pxFog(640,50,.4,[50,50,100],1)});
  addLayer('Blizzard gusts + whiteouts',{mode:'paint',bake:()=>{const s=paintGusts2(),c=cvs(s.width,s.height),x=c.getContext('2d');x.globalAlpha=.6;x.drawImage(s,0,0);return c;},draw(){drawGusts(this);}});
  addLayer('Near shore: spear guardian, fluted pillars, great seal stele',{mode:'ink',bake:bakeNear9s5,par:.72});
  addLayer('Shore rock + dark snow mounds (behind playfield)',{mode:'pixel',bake:bakeBackbank9s5,par:.85});
  addLayer('Depth veil',{mode:'paint',bake:paintVeil9});
  addLayer('PLAYFIELD TILES: shore rock, lake-ice slabs, floes, seal-stones, open water',{mode:'pixel',bake:()=>bakeTiles9s5(),par:1});
  addLayer('Strongest storm: snow, pixel ice shards + player-size marker',{mode:'pixel',init:initStorm9,draw:drawLair9});}};
