// ===== STAGE 5: THE FROZEN LAKE — the boss lies dormant under the ice; the ancient seal is failing =====
let LAKEPULSE=null;
// dramatic storm sky, veiled moon, red under-glow from the lake (paint)
function paintSky5(){const c=paintSky(),x=c.getContext('2d'),r=rng(501);x.fillStyle='rgba(4,6,18,.45)';x.fillRect(0,0,PW,PH);
  soft(x,6*K,x=>{for(let i=0;i<220;i++){const a=r()*TAU,R=200+r()*700,u=640+Math.cos(a)*R*1.3,v=150+Math.sin(a)*R*.28,l=100+r()*240;x.fillStyle=`rgba(${r()<.25?'44,40,86':'8,10,28'},${.2+r()*.25})`;x.beginPath();x.ellipse(u*K,v*K,l*K,(12+r()*26)*K,a+Math.PI/2+.25,0,TAU);x.fill();}});
  soft(x,2*K,x=>{for(let i=0;i<260;i++){const a=r()*TAU,R=150+r()*650,u=640+Math.cos(a)*R*1.3,v=160+Math.sin(a)*R*.3;brush(x,u*K,v*K,(u+Math.cos(a+Math.PI/2)*60)*K,(v+Math.sin(a+Math.PI/2)*14)*K,(2+r()*5)*K,`rgba(${r()<.3?'150,90,140':'110,130,200'},${.03+r()*.05})`);}});
  x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(640*K,520*K,0,640*K,520*K,700*K);g.addColorStop(0,'rgba(170,30,50,.32)');g.addColorStop(.5,'rgba(110,20,50,.12)');g.addColorStop(1,'rgba(80,20,60,0)');x.fillStyle=g;x.fillRect(0,0,PW,PH);x.restore();
  return c;}
function paintMountains5(){const P=1600,c=cvs(P*K,PH),x=c.getContext('2d');
  paintRange(x,ridgeLine(1600,53,330,230,9),600,{top:'#141c40',base:'#1a2248',lit:'rgba(80,96,150,A)',sh:'rgba(22,26,56,A)',snowL:'rgba(150,164,210,A)',snowS:'rgba(70,80,130,A)',gully:'rgba(12,14,36,.4)',fog:'rgba(36,34,76,.92)'},320,53,9000);
  const near=ridgeLine(1600,57,420,170,6);paintRange(x,near,600,{top:'#090d24',base:'#0b1028',lit:'rgba(56,66,116,A)',sh:'rgba(6,8,24,A)',snowL:'rgba(150,166,214,A)',snowS:'rgba(52,60,104,A)',gully:'rgba(4,6,18,.6)',fog:'rgba(30,26,64,.85)'},430,57,8000);
  return c;}
// far shore: colossal guardian statues facing the lake, broken pillars (ink, hazy)
function bakeFarShore5(){const p=Painter(2400,.6,511),B=440;
  for(const[x,h,a]of[[200,250,1],[700,300,0],[1250,340,1],[1800,280,0],[2250,240,1]])robed(p,x,B,h,.36,a);
  for(let i=0;i<10;i++){const x=380+i*190+((i*53)%60),h=40+((i*37)%70);stone(p,x,B-h,16,h,.36,{rh:6});snowTop(p,x,B-h,16,.8,false);}
  p.rect('stone',.2,0,B-4,2400,60);return p;}
function paintHorizon5(){const a=paintMist(432,34,.7),b=paintMist(470,60,.35);a.getContext('2d').drawImage(b,0,0);return a;}
// the lake + the dormant colossus under translucent ice (paint) + a separate pulse-glow canvas
function paintLake5(){const P=2400,c=cvs(P*K,PH),x=c.getContext('2d'),r=rng(521),H0=430,E=[760,585];
  const g=x.createLinearGradient(0,H0*K,0,PH);g.addColorStop(0,'#6a78a8');g.addColorStop(.12,'#46548a');g.addColorStop(.6,'#2a3666');g.addColorStop(1,'#141c40');x.fillStyle=g;x.fillRect(0,H0*K,P*K,PH);
  // the boss: a vast dark mass, scales, tentacles / limbs reaching out under the ice
  x.save();x.beginPath();x.rect(0,(H0+4)*K,P*K,PH);x.clip();
  soft(x,16*K,x=>{x.fillStyle='rgba(2,2,10,.88)';for(const[u,v,a,b]of[[0,60,900,170],[-420,40,380,120],[430,70,420,140],[-60,-10,330,70],[880,90,300,90],[-900,80,300,80]]){x.beginPath();x.ellipse((E[0]+u)*K,(E[1]+v)*K,a*K,b*K,0,0,TAU);x.fill();}x.fillStyle='rgba(40,6,20,.55)';x.beginPath();x.ellipse((E[0]-40)*K,(E[1]+6)*K,420*K,60*K,0,0,TAU);x.fill();});
  x.save();x.globalCompositeOperation='lighter';soft(x,10*K,x=>{x.strokeStyle='rgba(120,20,50,.22)';x.lineWidth=14*K;x.beginPath();x.ellipse(E[0]*K,(E[1]+40)*K,860*K,140*K,0,Math.PI*1.05,Math.PI*1.95);x.stroke();});x.restore();
  soft(x,6*K,x=>{for(let k=0;k<14;k++){const a=(k/13)*Math.PI*1.1-.05,dir=k%2?1:-1;let u=E[0]+Math.cos(a)*dir*300,v=E[1]+30+Math.sin(a)*40;const L=500+r()*500;
      for(let s=0;s<20;s++){const t=s/20,nu=u+dir*L/20*(1+Math.sin(s*.6+k)*.3),nv=v+Math.sin(s*.5+k)*14+(t*30);brush(x,u*K,v*K,nu*K,nv*K,(60*(1-t)+6)*K,'rgba(2,2,10,.55)');u=nu;v=nv;}}});
  soft(x,1.5*K,x=>{for(let row=0;row<7;row++)for(let k=0;k<26;k++){const u=E[0]-650+k*50+(row%2)*25,v=E[1]-30+row*22;if(Math.hypot((u-E[0])/700,(v-E[1]-40)/120)>1)continue;x.strokeStyle='rgba(140,40,80,.3)';x.lineWidth=2.4*K;x.beginPath();x.arc(u*K,v*K,18*K,.2,Math.PI-.2);x.stroke();}});
  // the eye: a huge half-open slit
  x.save();x.globalCompositeOperation='lighter';let eg=x.createRadialGradient(E[0]*K,E[1]*K,0,E[0]*K,E[1]*K,150*K);eg.addColorStop(0,'rgba(220,40,60,.4)');eg.addColorStop(.3,'rgba(150,20,50,.16)');eg.addColorStop(1,'rgba(100,10,40,0)');x.fillStyle=eg;x.fillRect(0,0,P*K,PH);x.restore();
  x.fillStyle='rgba(40,4,10,.9)';x.beginPath();x.ellipse(E[0]*K,E[1]*K,130*K,22*K,0,0,TAU);x.fill();
  const ig=x.createLinearGradient(0,(E[1]-14)*K,0,(E[1]+14)*K);ig.addColorStop(0,'rgba(120,10,30,.9)');ig.addColorStop(.5,'rgba(255,120,110,.95)');ig.addColorStop(1,'rgba(120,10,30,.9)');x.fillStyle=ig;x.beginPath();x.ellipse(E[0]*K,E[1]*K,110*K,9*K,0,0,TAU);x.fill();
  x.fillStyle='rgba(10,0,4,.95)';x.beginPath();x.ellipse(E[0]*K,E[1]*K,7*K,9*K,0,0,TAU);x.fill();
  x.restore();
  // the ice over it: veil, reflections, snow patches, frost spots
  x.fillStyle='rgba(90,110,170,.16)';x.fillRect(0,(H0+4)*K,P*K,PH);
  soft(x,2*K,x=>{for(let i=0;i<300;i++){const u=r()*P,v=H0+8+Math.pow(r(),.7)*250,l=(20+r()*120)*(v-H0)/250+10;brush(x,(u-l)*K,v*K,(u+l)*K,v*K,(1+r()*2.5)*K,`rgba(200,215,255,${.04+r()*.08})`);}});
  soft(x,4*K,x=>{for(let i=0;i<40;i++){const u=r()*P,v=H0+30+r()*220,w=60+r()*200;x.fillStyle=`rgba(170,186,230,${.08+r()*.12})`;x.beginPath();x.ellipse(u*K,v*K,w*K,(4+r()*8)*K,0,0,TAU);x.fill();}});
  // cracks radiating from the eye (crisp), reddish near it
  const cracks=[];for(let k=0;k<16;k++){let a=r()*TAU,u=E[0]+Math.cos(a)*120,v=E[1]+Math.sin(a)*24;const seg=[[u,v]];const L=8+(r()*16|0);for(let s=0;s<L;s++){a+=(r()-.5)*.6;u+=Math.cos(a)*(30+r()*30);v+=Math.sin(a)*(6+r()*6);if(v<H0+6)break;seg.push([u,v]);}cracks.push(seg);}
  for(const seg of cracks){x.lineWidth=1.6*K;for(let i=1;i<seg.length;i++){const d=Math.hypot(seg[i][0]-E[0],(seg[i][1]-E[1])*4);x.strokeStyle=d<280?`rgba(255,110,120,${.6-d/700})`:'rgba(200,220,255,.35)';x.beginPath();x.moveTo(seg[i-1][0]*K,seg[i-1][1]*K);x.lineTo(seg[i][0]*K,seg[i][1]*K);x.stroke();}}
  x.fillStyle='rgba(210,225,255,.5)';x.fillRect(0,(H0+2)*K,P*K,2*K);
  // pulse canvas
  const pc=cvs(P*K,PH),px=pc.getContext('2d');px.globalCompositeOperation='lighter';eg=px.createRadialGradient(E[0]*K,E[1]*K,0,E[0]*K,E[1]*K,200*K);eg.addColorStop(0,'rgba(255,50,70,.45)');eg.addColorStop(.25,'rgba(180,20,60,.2)');eg.addColorStop(1,'rgba(120,10,50,0)');px.fillStyle=eg;px.beginPath();px.rect(0,(H0+4)*K,P*K,PH);px.fill();
  for(const seg of cracks){px.lineWidth=3*K;px.strokeStyle='rgba(255,60,80,.16)';px.beginPath();seg.slice(0,5).forEach((q,i)=>i?px.lineTo(q[0]*K,q[1]*K):px.moveTo(q[0]*K,q[1]*K));px.stroke();}
  LAKEPULSE=pc;return c;}
function tileImg(img,par,s,alpha){const Pd=img.width*s;let x=-cam*par*1.5;x=((x%Pd)+Pd)%Pd-Pd;ctx.globalAlpha=alpha;for(;x<LW;x+=Pd)ctx.drawImage(img,Math.round(x),0,Math.ceil(Pd)+1,LH);ctx.globalAlpha=1;}
function drawLake5(l){tileImg(l.img,l.par,l.scale,1);if(LAKEPULSE){const a=.25+.75*Math.pow(.5+.5*Math.sin(time*1.1),3);ctx.globalCompositeOperation='lighter';tileImg(LAKEPULSE,l.par,l.scale,a);ctx.globalCompositeOperation='source-over';}}
// chains: alternating face-on / side-on links along a sagging curve
function chain(p,x0,y0,x1,y1,sag,lk,t){const N=Math.max(2,Math.round(Math.hypot(x1-x0,y1-y0)/(lk*1.5)));const mx=(x0+x1)/2,my=(y0+y1)/2+sag;
  for(let i=0;i<N;i++){const s=i/N,s2=(i+1)/N,P=u=>[(1-u)*(1-u)*x0+2*(1-u)*u*mx+u*u*x1,(1-u)*(1-u)*y0+2*(1-u)*u*my+u*u*y1],a=P(s),b=P(s2),ang=Math.atan2(b[1]-a[1],b[0]-a[0]),cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2;
    if(i%2)p.line('metal',t+.25,Math.max(1.5,lk*.18),c=>{c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);});
    else{p.line('metal',t,Math.max(1.5,lk*.22),c=>c.ellipse(cx,cy,lk*.8,lk*.42,ang,0,TAU));p.line('metal',t+.4,Math.max(1,lk*.07),c=>c.ellipse(cx,cy-lk*.08,lk*.6,lk*.28,ang,Math.PI*1.1,Math.PI*1.9));}}}
// a seal-stone: monolith with a carved seal ring, runes (some fading, some dead), iron ring + chains into the ice
function sealStone(p,x,yb,h,t,o={}){const w=h*.45;
  p.shape('stone',t,c=>{c.moveTo(x-w/2,yb);c.lineTo(x-w*.46,yb-h);c.lineTo(x+w*.1,yb-h*1.05);c.lineTo(x+w*.46,yb-h*.97);c.lineTo(x+w/2,yb);c.closePath();});
  p.shape('stone',t+.22,c=>{c.moveTo(x+w*.1,yb-h*1.05);c.lineTo(x+w*.46,yb-h*.97);c.lineTo(x+w/2,yb);c.lineTo(x+w*.22,yb);c.closePath();});
  const cy=yb-h*.55,R=w*.34;p.line('stone',.05,Math.max(2,R*.1),c=>c.arc(x,cy,R,0,TAU));p.line('stone',.6,Math.max(1,R*.03),c=>c.arc(x,cy-R*.03,R*.98,Math.PI*1.1,Math.PI*1.9));p.line('stone',.05,Math.max(1.5,R*.06),c=>c.arc(x,cy,R*.62,0,TAU));
  for(let k=0;k<8;k++){const a=k/8*TAU-Math.PI/2,rx=x+Math.cos(a)*R*.81,ry=cy+Math.sin(a)*R*.81,dead=(k+(o.seed||0))%3===0;
    if(dead)p.line('stone',.05,Math.max(1.5,R*.04),c=>{c.moveTo(rx,ry-R*.1);c.lineTo(rx,ry+R*.1);});else rune(p,rx,ry,R*.1,k,Math.max(1.4,R*.035));}
  p.shape(o.red?'blood':'glow',o.red?.45:.3,c=>c.arc(x,cy,R*.11,0,TAU));p.line(o.red?'blood':'glow',.3,Math.max(1,R*.03),c=>c.arc(x,cy,R*.42,0,TAU));
  p.line('stone',.05,Math.max(2,h*.008),c=>{c.moveTo(x+w*.3,yb-h*.98);c.lineTo(x+w*.15,yb-h*.8);c.lineTo(x+w*.32,yb-h*.66);c.lineTo(x+w*.12,yb-h*.4);});
  p.line('metal',.4,Math.max(3,h*.03),c=>c.arc(x-w*.5,yb-h*.8,h*.07,0,TAU));p.line('metal',.4,Math.max(3,h*.03),c=>c.arc(x+w*.5,yb-h*.75,h*.07,0,TAU));
  if(o.chains)for(const[sx,sy,ex,ey]of o.chains)chain(p,sx,sy,ex,ey,30,Math.max(5,h*.035),.3);
  snowTop(p,x-w*.46,yb-h*1.02,w*.92,.9,h>120);p.shape('snow',.8,c=>c.ellipse(x,yb,w*.8,h*.03+3,0,0,TAU));}
function bakeSeals5(){const p=Painter(2000,.28,531),r=p.r;
  for(const[x,yb,h,s]of[[120,560,150,1],[420,590,200,2],[1150,575,170,0],[1650,600,220,1]]){const w=h*.45;sealStone(p,x,yb,h,.36,{seed:s,red:s===0,chains:[[x-w*.5,yb-h*.8,x-w*1.6,yb+10],[x+w*.5,yb-h*.75,x+w*1.5,yb+14]]});}
  for(let i=0;i<7;i++){const x=80+i*290+r()*60,h=30+r()*60,yb=575+r()*30;stone(p,x,yb-h,22,h,.36,{rh:7});snowTop(p,x,yb-h,22,.85,false);p.shape('snow',.7,c=>c.ellipse(x+11,yb,20,4,0,0,TAU));}
  return p;}
// near shore (ink): a colossal guardian statue with a spear facing the lake, the great chained seal-stone, broken pillars
function bakeNear5(){const p=Painter(2600,.12,541),r=p.r,F=660;
  robed(p,330,F+10,600,.3,true);
  sealStone(p,1500,F+6,440,.3,{seed:2,red:true,chains:[[1500-99,F-346,1210,F+30],[1500+99,F-324,1810,F+30]]});
  for(const[x,h]of[[1020,300],[1900,180]]){stone(p,x,F-h,90,h,.32,{rh:14});for(let k=0;k<3;k++)p.rect('stone',.18,x+12+k*26,F-h,8,h);p.erase(c=>{c.moveTo(x-6,F-h-40);c.lineTo(x-6,F-h+20);c.lineTo(x+40,F-h+4);c.lineTo(x+96,F-h+30);c.lineTo(x+96,F-h-40);c.closePath();});snowTop(p,x,F-h+30,90,.88,true);}
  fallenColumn(p,1980,F-10,240,34,.06,.32);
  robed(p,2380,F+10,520,.3,true);
  // fading seal circle carved into the ice shelf
  p.line('glow',.3,3,c=>c.ellipse(1500,F+14,360,22,0,0,TAU));for(let k=0;k<12;k++){const a=k/12*TAU;if(k%3)rune(p,1500+Math.cos(a)*330,F+14+Math.sin(a)*18,7,k,2);}
  p.rect('dice',.2,0,F,2600,80);p.rect('dice',.55,0,F,2600,3);return p;}
// player ice floor (pixel): glassy ice with reflections, faint red cracks, drifts, a chain anchor, rune tile
function bakeFloor5(){const p=Painter(1280,0,551),r=p.r;p.rect('dice',.26,0,648,1280,80);p.rect('dice',.6,0,646,1280,3);
  for(let i=0;i<60;i++)p.rect('dice',r()<.5?.48:.12,r()*1280,654+r()*60,20+r()*70,1.6);
  for(const x of[150,700,1100])p.line('blood',.45,1.6,c=>{c.moveTo(x,654);c.lineTo(x+40,664);c.lineTo(x+30,680);c.lineTo(x+80,696);c.moveTo(x+40,664);c.lineTo(x+66,658);});
  for(const[x,w]of[[60,200],[900,260]]){p.shape('snow',.5,c=>{c.moveTo(x-w/2,652);c.quadraticCurveTo(x,622,x+w/2,652);c.closePath();});}
  const ax=560;p.rect('metal',.3,ax-30,640,60,12);p.rect('metal',.6,ax-30,640,60,3);p.line('metal',.5,4,c=>c.arc(ax,630,12,0,TAU));chain(p,ax,618,ax+200,520,-10,10,.3);
  p.line('glow',.3,1.6,c=>c.ellipse(1000,690,70,10,0,0,TAU));
  return p;}
STAGES[4]={name:'Frozen lake (boss)',wind:1.05,snow:560,desc:'The climax. A vast frozen lake under a storm sky. Beneath the ice the colossal boss sleeps: one red eye, scales, limbs reaching out, cracks spreading. Ancient guardians and chained seal-stones ring the lake; their runes are fading.',layers(){
  addLayer('Storm sky, veiled moon, red under-glow',{mode:'paint',bake:paintSky5});
  addLayer('Frozen mountains ringing the lake',{mode:'paint',bake:paintMountains5,par:.03});
  addLayer('Far shore: guardian statues facing the lake',{mode:'ink',bake:bakeFarShore5,par:.08});
  addLayer('Horizon mist',{mode:'paint',bake:paintHorizon5});
  addLayer('The lake + dormant boss under the ice (pulsing)',{mode:'paint',bake:paintLake5,par:.22,draw(){drawLake5(this);}});
  addLayer('Chained seal-stones on the ice (fading runes)',{mode:'ink',bake:bakeSeals5,par:.4});
  addLayer('Low drift mist',{mode:'pixel',bake:()=>pxFog(640,50,.45,[50,50,100],1)});
  addLayer('Near shore: colossal guardian, great seal-stone, broken pillars',{mode:'ink',bake:bakeNear5,par:.72});
  addLayer('Ice floor + chain anchor',{mode:'pixel',bake:bakeFloor5,par:1});
  addLayer('Strongest wind, snow, ice shards + player-size marker',{mode:'pixel',init:initLair,draw:drawLair});}};
