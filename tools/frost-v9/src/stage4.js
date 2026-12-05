// ===== STAGE 4: THE FROST CREATURE'S LAIR — vast ice caverns, bones of past prey, the serpent-dragon in the dark =====
// cavern darkness: no sky, deep gradient with far violet / ghost-green crystal glows and glints (paint)
function paintCave4(){const c=cvs(PW,PH),x=c.getContext('2d'),r=rng(401);
  const g=x.createLinearGradient(0,0,0,PH);g.addColorStop(0,'#010106');g.addColorStop(.5,'#050818');g.addColorStop(1,'#0a1028');x.fillStyle=g;x.fillRect(0,0,PW,PH);
  x.save();x.globalCompositeOperation='lighter';
  for(const[u,v,R,col]of[[260,420,340,'110,70,200'],[900,300,420,'40,90,150'],[1150,470,300,'50,160,110'],[600,560,260,'90,60,170']]){const rg=x.createRadialGradient(u*K,v*K,0,u*K,v*K,R*K);rg.addColorStop(0,`rgba(${col},.22)`);rg.addColorStop(1,`rgba(${col},0)`);x.fillStyle=rg;x.fillRect(0,0,PW,PH);}
  for(let i=0;i<160;i++){x.fillStyle=`rgba(${r()<.3?'200,170,255':r()<.5?'170,255,210':'190,220,255'},${.2+r()*.5})`;x.beginPath();x.arc(r()*PW,r()*PH*.85,(.5+r()*1.2)*K,0,TAU);x.fill();}
  x.restore();
  soft(x,3*K,x=>{for(let i=0;i<500;i++){const u=r()*1280,v=r()*720,l=30+r()*120;brush(x,u*K,(v-l)*K,(u+(r()-.5)*20)*K,(v+l)*K,(3+r()*10)*K,`rgba(${r()<.5?'30,40,80':'0,0,6'},${.04+r()*.06})`);}});return c;}
// tapered hourglass ice column from ceiling to floor
function iceColumn(p,x,w,yT,yB,t,o={}){const wm=w*(o.waist||.45),ym=lerp(yT,yB,o.wy||.48);
  const path=c=>{c.moveTo(x-w/2,yT);c.lineTo(x+w/2,yT);c.quadraticCurveTo(x+wm/2,ym,x+w*.58,yB);c.lineTo(x-w*.58,yB);c.quadraticCurveTo(x-wm/2,ym,x-w/2,yT);c.closePath();};
  const M=o.mat||'dice';p.shape(M,t,path);
  p.shape(M,t+.18,c=>{c.moveTo(x+w*.1,yT);c.lineTo(x+w/2,yT);c.quadraticCurveTo(x+wm/2,ym,x+w*.58,yB);c.lineTo(x+w*.2,yB);c.quadraticCurveTo(x+wm*.15,ym,x+w*.1,yT);c.closePath();});
  p.shape(M,t-.1,c=>{c.moveTo(x-w/2,yT);c.lineTo(x-w*.25,yT);c.quadraticCurveTo(x-wm*.3,ym,x-w*.3,yB);c.lineTo(x-w*.58,yB);c.quadraticCurveTo(x-wm/2,ym,x-w/2,yT);c.closePath();});
  const r=rng(x|0);for(let k=0;k<5;k++){const f=(k+1)/6;p.line(M,t+.3,Math.max(1.2,w*.012),c=>{c.moveTo(lerp(x-w/2,x+w/2,f),yT);c.quadraticCurveTo(lerp(x-wm/2,x+wm/2,f)+(r()-.5)*w*.05,ym,lerp(x-w*.58,x+w*.58,f),yB);});}
  if(o.glow)p.line(o.glow,.5,Math.max(2,w*.03),c=>{c.moveTo(x+w*.15,yT+(yB-yT)*.1);c.quadraticCurveTo(x+wm*.1,ym,x+w*.2,yB-(yB-yT)*.1);});}
// Catmull-Rom chain -> dense points
function crPts(P,n){const out=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];
  for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;out.push([.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)]);}}
  out.push(P[P.length-1]);return out;}
// serpent body: tapered tube with lit back, spines and belly plates. wf(t) = width at 0..1
function serpent(p,P,wf,t){const Q=crPts(P,14),N=Q.length,L=[],R=[],NX=[];
  for(let i=0;i<N;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=wf(i/(N-1))/2;NX.push([nx,ny,w]);L.push([Q[i][0]+nx*w,Q[i][1]+ny*w]);R.push([Q[i][0]-nx*w,Q[i][1]-ny*w]);}
  // ensure "up" side (smaller y) is L
  p.shape('stone',t,c=>{c.moveTo(L[0][0],L[0][1]);for(const q of L)c.lineTo(q[0],q[1]);for(let i=N-1;i>=0;i--)c.lineTo(R[i][0],R[i][1]);c.closePath();});
  const up=i=>NX[i][1]<0?L[i]:R[i],sg=i=>NX[i][1]<0?1:-1;
  p.line('stone',t+.3,3,c=>{for(let i=0;i<N;i++){const q=Q[i],[nx,ny,w]=NX[i],s=sg(i),xx=q[0]+nx*w*.55*s,yy=q[1]+ny*w*.55*s;i?c.lineTo(xx,yy):c.moveTo(xx,yy);}});
  for(let i=4;i<N-6;i+=5){const [nx,ny,w]=NX[i],s=sg(i),u=up(i),a=Q[Math.min(N-1,i+2)];p.shape('stone',t-.05,c=>{c.moveTo(u[0],u[1]);c.lineTo(u[0]+nx*s*w*.9+(a[0]-Q[i][0])*.6,u[1]+ny*s*w*.9+(a[1]-Q[i][1])*.6);c.lineTo(u[0]+(a[0]-Q[i][0])*1.3,u[1]+(a[1]-Q[i][1])*1.3);c.closePath();});}
  for(let i=3;i<N-3;i+=3)p.line('stone',t-.18,1.5,c=>{c.moveTo(L[i][0],L[i][1]);c.lineTo(R[i][0],R[i][1]);});
  return {Q,NX};}
// far: colossal ice columns with the serpent-dragon coiled around them, glowing eye (ink, hazy)
function bakeCreature4(){const p=Painter(2400,.3,411);
  iceColumn(p,496,170,-20,740,.22);iceColumn(p,958,200,-20,740,.22);iceColumn(p,199,120,-20,740,.2);for(const[x,w]of[[1500,110],[1750,150],[2020,90],[2250,130]])iceColumn(p,x,w,-20,740,.18);
  const P=[[199,800],[309,640],[430,590],[518,560],[534,500],[458,470],[430,420],[485,350],[595,300],[732,340],[870,410],[980,400],[1002,330],[914,300],[903,240],[958,190],[1046,200],[1101,240]];
  const S=serpent(p,P,t=>t<.9?lerp(16,78,Math.pow(t/.9,.7)):lerp(78,60,(t-.9)/.1),.22);
  p.line('vio',.6,3,c=>{S.Q.forEach((q,i)=>{const[nx,ny,w]=S.NX[i],s=ny<0?1:-1,xx=q[0]+nx*w*s*.95,yy=q[1]+ny*w*s*.95;i?c.lineTo(xx,yy):c.moveTo(xx,yy);});});
  // coil passes behind the columns here
  for(const[x,w,y0,y1]of[[496,170,520,600],[958,200,370,430]]){p.clip(c=>c.rect(x-w,y0,w*2,y1-y0));iceColumn(p,x,w,-20,740,.22);p.unclip();}
  // head: long wedge skull, horns, jaw, glowing eye
  const hx=1101,hy=240;p.shape('stone',.24,c=>{c.moveTo(hx-30,hy-34);c.lineTo(hx+60,hy-30);c.lineTo(hx+150,hy-6);c.lineTo(hx+156,hy+6);c.lineTo(hx+70,hy+14);c.lineTo(hx+150,hy+30);c.lineTo(hx+60,hy+40);c.lineTo(hx-30,hy+34);c.closePath();});
  p.shape('stone',.5,c=>{c.moveTo(hx-20,hy-34);c.lineTo(hx+60,hy-30);c.lineTo(hx+150,hy-6);c.lineTo(hx+60,hy-16);c.closePath();});
  for(const[a,l]of[[-2.4,120],[-2.0,90]])p.shape('stone',.3,c=>{c.moveTo(hx+10,hy-30);c.quadraticCurveTo(hx+10+Math.cos(a)*l*.6,hy-30+Math.sin(a)*l*.9,hx+Math.cos(a)*l,hy-30+Math.sin(a)*l);c.lineTo(hx+30,hy-30);c.closePath();});
  for(let k=0;k<6;k++)p.shape('ice',.7,c=>{const xx=hx+80+k*11;c.moveTo(xx,hy+12);c.lineTo(xx+4,hy+12);c.lineTo(xx+2,hy+24);c.closePath();});
  p.shape('vio',.6,c=>c.ellipse(hx+58,hy-14,22,9,-.15,0,TAU));p.shape('vio',.9,c=>c.ellipse(hx+58,hy-14,15,5,-.15,0,TAU));p.shape('stone',.02,c=>c.ellipse(hx+58,hy-14,2.5,5,0,0,TAU));
  p.rect('stone',.15,0,690,2400,40);return p;}
function paintCaveMist4(){const a=paintMist(560,90,.55),b=paintMist(300,140,.25),x=a.getContext('2d');x.drawImage(b,0,0);
  x.save();x.globalCompositeOperation='source-atop';x.fillStyle='rgba(70,50,130,.18)';x.fillRect(0,0,a.width,a.height);x.restore();return a;}
// crystal cluster with an inner glow (vio / ghost / glow)
function crystals(p,x,yb,s,mat,seed){const r=rng(seed);const n=5+(r()*3|0);
  for(let k=0;k<n;k++){const a=-Math.PI/2+(k-(n-1)/2)*.32+(r()-.5)*.2,L=s*(.5+r()*.6)*(k===(n>>1)?1.4:1),w=s*(.12+r()*.06),bx=x+(k-(n-1)/2)*s*.12,ca=Math.cos(a),sa=Math.sin(a),nx=-sa*w,ny=ca*w;
    const tx=bx+ca*L,ty=yb+sa*L;
    p.shape('stone',.08,c=>{c.moveTo(bx+nx,yb+ny);c.lineTo(tx+nx*.8-ca*w,ty+ny*.8-sa*w);c.lineTo(tx,ty);c.lineTo(tx-nx*.8-ca*w,ty-ny*.8-sa*w);c.lineTo(bx-nx,yb-ny);c.closePath();});
    p.shape(mat,.35,c=>{c.moveTo(bx+nx*.6,yb+ny*.6);c.lineTo(tx+nx*.4-ca*w,ty+ny*.4-sa*w);c.lineTo(tx,ty);c.lineTo(bx,yb);c.closePath();});
    p.line(mat,.9,Math.max(1.2,w*.15),c=>{c.moveTo(bx,yb);c.lineTo(tx,ty);});}
  p.shape('stone',.2,c=>c.ellipse(x,yb,s*.6,s*.1,0,0,TAU));}
function frostM(p,x,y,len,ang,d,lw,mat){if(d<=0||len<4)return;const x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len;p.line(mat,.35+d*.07,lw,c=>{c.moveTo(x,y);c.lineTo(x2,y2);});
  const r=rng((x*13+y*7)|0);frostM(p,x2,y2,len*.72,ang+(r()-.5)*.6,d-1,lw*.8,mat);if(d>1){frostM(p,lerp(x,x2,.5),lerp(y,y2,.5),len*.5,ang+.9,d-2,lw*.7,mat);frostM(p,lerp(x,x2,.6),lerp(y,y2,.6),len*.45,ang-.9,d-2,lw*.7,mat);}}
// jagged ice ceiling with huge icicles
function iceCeiling(p,P,y0,maxL,t,seed){const r=rng(seed);p.shape('dice',t,c=>{c.moveTo(0,-20);c.lineTo(P,-20);c.lineTo(P,y0);for(let x=P;x>=0;x-=30)c.lineTo(x,y0+r()*26);c.closePath();});
  for(let x=10;x<P;x+=24+r()*40){const L=(r()<.18?maxL*(.6+r()*.4):maxL*(.08+r()*.25)),w=L*.12+4;p.shape('dice',t,c=>{c.moveTo(x-w,y0+4);c.lineTo(x+w,y0+4);c.lineTo(x+w*.2,y0+L);c.closePath();});p.shape('dice',t+.3,c=>{c.moveTo(x,y0+4);c.lineTo(x+w,y0+4);c.lineTo(x+w*.2,y0+L);c.closePath();});}}
// mid cavern: stalactites, ice columns, crystal walls with inner glow, a ribcage frozen in the ice wall (ink)
function bakeMidCave4(){const p=Painter(2000,.4,421),r=p.r,F=600;
  // crystal wall
  p.shape('dice',.16,c=>{c.moveTo(0,F);for(let x=0;x<=2000;x+=50)c.lineTo(x,450+Math.sin(x*.004)*50+r()*30);c.lineTo(2000,F);c.closePath();});
  for(let i=0;i<30;i++){const x=r()*2000,y=500+r()*80,s=14+r()*34;p.shape('dice',.3+r()*.15,c=>{c.moveTo(x,y-s);c.lineTo(x+s*.4,y);c.lineTo(x,y+s*.7);c.lineTo(x-s*.4,y);c.closePath();});}
  // frozen ribcage of a huge past prey inside the wall
  const sx=1150,sy=470;p.line('bone',.55,10,c=>{c.moveTo(sx-260,sy+40);c.quadraticCurveTo(sx,sy-30,sx+280,sy+20);});
  for(let k=0;k<9;k++){const t=k/8,bx=lerp(sx-230,sx+250,t),by=sy+10-Math.sin(t*Math.PI)*30,L=140*(1-Math.abs(t-.45)*.9);p.line('bone',.45,6,c=>{c.moveTo(bx,by);c.quadraticCurveTo(bx-30,by+L*.6,bx+10,by+L);});}
  alphaDo(p,.56,()=>p.shape('dice',.3,c=>c.ellipse(sx,sy+60,330,110,0,0,TAU)));
  iceColumn(p,420,110,-20,F+20,.26,{glow:'vio'});iceColumn(p,1700,130,-20,F+20,.26,{glow:'ghost'});
  for(const[x,s,m,sd]of[[260,90,'vio',3],[820,70,'ghost',4],[1500,100,'vio',5],[1900,60,'ghost',6]])crystals(p,x,F-4,s,m,sd);
  iceCeiling(p,2000,30,200,.18,431);
  p.rect('dice',.18,0,F,2000,130);p.rect('dice',.5,0,F,2000,3);return p;}
// frozen waterfalls (paint): translucent ribbed ice, cold core glow, bulging ripples, icicle fringe, a violet tint at the base
function paintFalls4(){const P=2000,c=cvs(P*K,PH),x=c.getContext('2d'),r=rng(441);
  for(const[fx,w]of[[560,120],[1380,90]]){const top=60,bot=640;
    const g=x.createLinearGradient(0,top*K,0,bot*K);g.addColorStop(0,'rgba(70,100,160,.75)');g.addColorStop(.6,'rgba(80,110,170,.62)');g.addColorStop(1,'rgba(90,80,170,.7)');
    const path=()=>{x.beginPath();x.moveTo((fx-w*.4)*K,top*K);x.lineTo((fx+w*.4)*K,top*K);x.bezierCurveTo((fx+w*.6)*K,(top+200)*K,(fx+w*.45)*K,(bot-200)*K,(fx+w*.75)*K,bot*K);x.lineTo((fx-w*.75)*K,bot*K);x.bezierCurveTo((fx-w*.45)*K,(bot-200)*K,(fx-w*.6)*K,(top+200)*K,(fx-w*.4)*K,top*K);x.closePath();};
    path();x.fillStyle=g;x.fill();x.save();path();x.clip();
    soft(x,1.2*K,x=>{for(let i=0;i<45;i++){const u=fx+(r()-.5)*w*1.1,wob=(r()-.5)*16;brush(x,u*K,top*K,(u+wob+(u-fx)*.4)*K,bot*K,(1+r()*4)*K,r()<.25?`rgba(220,236,255,${.15+r()*.25})`:`rgba(20,30,70,${.2+r()*.25})`);}});
    for(let yy=top+60;yy<bot;yy+=70+r()*60){x.strokeStyle=`rgba(200,225,255,${.07+r()*.07})`;x.lineWidth=(2+r()*3)*K;x.beginPath();x.moveTo((fx-w)*K,yy*K);x.quadraticCurveTo(fx*K,(yy+10)*K,(fx+w)*K,yy*K);x.stroke();}
    x.restore();
    x.save();x.globalCompositeOperation='lighter';const cg=x.createLinearGradient((fx-w*.3)*K,0,(fx+w*.3)*K,0);cg.addColorStop(0,'rgba(120,180,255,0)');cg.addColorStop(.6,'rgba(140,200,255,.18)');cg.addColorStop(1,'rgba(120,180,255,0)');x.fillStyle=cg;x.fillRect((fx-w*.3)*K,top*K,w*.6*K,(bot-top)*K);
    const bg=x.createRadialGradient(fx*K,bot*K,0,fx*K,bot*K,w*1.6*K);bg.addColorStop(0,'rgba(150,110,255,.25)');bg.addColorStop(1,'rgba(150,110,255,0)');x.fillStyle=bg;x.fillRect(0,0,P*K,PH);x.restore();
    for(let k=0;k<14;k++){const u=fx-w*.7+k*w*.1,L=10+r()*30;x.fillStyle='rgba(190,215,255,.7)';x.beginPath();x.moveTo((u-3)*K,(bot-2)*K);x.lineTo((u+3)*K,(bot-2)*K);x.lineTo(u*K,(bot+L)*K);x.fill();}
    x.fillStyle='rgba(120,140,200,.8)';x.beginPath();x.ellipse(fx*K,(bot+10)*K,w*1.1*K,16*K,0,0,TAU);x.fill();}
  return c;}
// near lair (ink): ice ceiling + giant icicles, colossal ice columns, a gouged ice cliff, a giant prey skull + ribs, crystals, a shattered-ice nest, frost veins
function gouge(p,x,y,L,ang,w){const ca=Math.cos(ang),sa=Math.sin(ang),nx=-sa,ny=ca,x1=x+ca*L,y1=y+sa*L,mx=(x+x1)/2,my=(y+y1)/2;
  p.shape('ice',.55,c=>{c.moveTo(x,y);c.quadraticCurveTo(mx+nx*w*1.4,my+ny*w*1.4,x1,y1);c.quadraticCurveTo(mx+nx*w*.2,my+ny*w*.2,x,y);c.closePath();});
  p.shape('stone',.02,c=>{c.moveTo(x,y);c.quadraticCurveTo(mx+nx*w,my+ny*w,x1,y1);c.quadraticCurveTo(mx-nx*w*.5,my-ny*w*.5,x,y);c.closePath();});
  p.shape('dice',.16,c=>{c.moveTo(x,y);c.quadraticCurveTo(mx+nx*w*.55,my+ny*w*.55,x1,y1);c.quadraticCurveTo(mx-nx*w*.35,my-ny*w*.35,x,y);c.closePath();});
  p.line('ice',.95,3,c=>{c.moveTo(x,y);c.quadraticCurveTo(mx+nx*w*1.02,my+ny*w*1.02,x1,y1);});
  p.line('stone',.0,4,c=>{c.moveTo(x,y);c.quadraticCurveTo(mx-nx*w*.52,my-ny*w*.52,x1,y1);});
  for(let k=0;k<5;k++){const t=.15+k*.17,px=lerp(x,x1,t)+nx*w*.8,py=lerp(y,y1,t)+ny*w*.8;p.shape('ice',.8,c=>{c.moveTo(px,py);c.lineTo(px+4,py+3);c.lineTo(px+1,py+14+k*2);c.closePath();});}
  frostM(p,lerp(x,x1,.25),lerp(y,y1,.25),60,ang-1.6,5,2.6,'vio');frostM(p,lerp(x,x1,.7),lerp(y,y1,.7),50,ang+1.5,4,2.2,'glow');}
function skull(p,x,yb,s){// horned beast skull lying on its jaw
  p.shape('bone',.42,c=>{c.moveTo(x-s,yb);c.quadraticCurveTo(x-s*1.1,yb-s*.7,x-s*.4,yb-s*.9);c.quadraticCurveTo(x+s*.4,yb-s*.95,x+s*1.4,yb-s*.4);c.lineTo(x+s*1.6,yb-s*.15);c.lineTo(x+s*1.2,yb);c.closePath();});
  p.shape('bone',.66,c=>{c.moveTo(x-s*.4,yb-s*.9);c.quadraticCurveTo(x+s*.4,yb-s*.95,x+s*1.4,yb-s*.4);c.lineTo(x+s*.6,yb-s*.5);c.quadraticCurveTo(x,yb-s*.7,x-s*.4,yb-s*.9);c.closePath();});
  p.shape('stone',.02,c=>c.ellipse(x-s*.2,yb-s*.5,s*.22,s*.17,-.2,0,TAU));p.shape('stone',.02,c=>c.ellipse(x+s*1.1,yb-s*.32,s*.08,s*.05,0,0,TAU));
  for(let k=0;k<7;k++){const tx=x+s*.4+k*s*.14;p.shape('bone',.75,c=>{c.moveTo(tx,yb-s*.2);c.lineTo(tx+s*.05,yb-s*.2);c.lineTo(tx+s*.02,yb-s*.02);c.closePath();});}
  p.line('stone',.02,3,c=>{c.moveTo(x+s*.3,yb-s*.2);c.lineTo(x+s*1.3,yb-s*.2);});
  p.shape('bone',.5,c=>{c.moveTo(x-s*.6,yb-s*.8);c.quadraticCurveTo(x-s*1.4,yb-s*1.6,x-s*.6,yb-s*2.3);c.quadraticCurveTo(x-s*1.1,yb-s*1.5,x-s*.3,yb-s*.9);c.closePath();});
  p.shape('bone',.3,c=>{c.moveTo(x-s*.9,yb-s*.6);c.quadraticCurveTo(x-s*1.9,yb-s*1.0,x-s*1.8,yb-s*1.9);c.quadraticCurveTo(x-s*1.5,yb-s*1.0,x-s*.8,yb-s*.4);c.closePath();});
  p.line('stone',.1,2,c=>{c.moveTo(x-s*.1,yb-s*.86);c.lineTo(x+s*.05,yb-s*.6);c.lineTo(x-s*.05,yb-s*.4);});
  snowTop(p,x-s*.3,yb-s*.92,s*1.0,.85,false);}
function bakeNear4(){const p=Painter(2400,.16,451),r=p.r,F=650;
  iceCeiling(p,2400,40,290,.14,452);
  iceColumn(p,140,240,-20,780,.16,{glow:'glow',waist:.5});
  // gouged ice cliff
  p.shape('dice',.34,c=>{c.moveTo(1720,F+20);c.lineTo(1700,300);c.lineTo(1760,140);c.lineTo(1880,-20);c.lineTo(2400,-20);c.lineTo(2400,F+20);c.closePath();});
  p.shape('dice',.55,c=>{c.moveTo(1760,140);c.lineTo(1880,-20);c.lineTo(1940,-20);c.lineTo(1800,200);c.lineTo(1760,F+20);c.lineTo(1720,F+20);c.lineTo(1700,300);c.closePath();});
  for(let k=0;k<4;k++)gouge(p,1830+k*70,150+k*26,380-k*20,1.2,30);
  frostM(p,1760,520,80,-.3,6,3,'vio');frostM(p,2300,300,70,2.6,6,3,'ghost');
  // giant prey skull (~8x player in length) and ribs arching over the floor
  skull(p,760,F+6,120);
  for(let k=0;k<6;k++){const bx=1040+k*95,H=330-Math.abs(k-2)*40;p.line('bone',.45,14-k,c=>{c.moveTo(bx,F+10);c.bezierCurveTo(bx-30,F-H*.6,bx+80,F-H,bx+140,F-H*.85);});p.line('bone',.75,4,c=>{c.moveTo(bx+3,F);c.bezierCurveTo(bx-25,F-H*.6,bx+82,F-H+6,bx+138,F-H*.85+4);});
    alphaDo(p,.56,()=>p.shape('dice',.3,c=>c.ellipse(bx+10,F-10,40,26,0,0,TAU)));}
  p.line('bone',.5,16,c=>{c.moveTo(980,F+4);c.quadraticCurveTo(1300,F-30,1640,F+4);});for(let k=0;k<12;k++)p.circ('bone',.7,1000+k*55,F-6-Math.sin(k/11*Math.PI)*24,7);
  // shattered-ice nest hollow
  const nx=2120;p.shape('stone',.04,c=>c.ellipse(nx,F-6,170,34,0,0,TAU));
  for(let k=0;k<16;k++){const a=Math.PI+k/15*Math.PI,bx=nx+Math.cos(a)*170,by=F-6+Math.sin(a)*10,L=40+r()*90,tilt=(k-7.5)*.08;p.shape('ice',.3+r()*.3,c=>{c.moveTo(bx-12,by+8);c.lineTo(bx+12,by+8);c.lineTo(bx+Math.sin(tilt)*L+6,by-L);c.lineTo(bx+Math.sin(tilt)*L-4,by-L*.8);c.closePath();});}
  for(let k=0;k<4;k++)p.shape('bone',.6,c=>c.ellipse(nx-80+k*50,F-12,22,8,(k-1.5)*.4,0,TAU));
  crystals(p,560,F+4,150,'vio',461);crystals(p,1500,F+4,110,'ghost',462);crystals(p,2350,F+4,90,'vio',463);
  frostM(p,240,600,70,-1.3,6,3,'glow');frostM(p,600,F,60,3.6,5,2.4,'vio');
  p.rect('dice',.14,0,F,2400,90);p.rect('dice',.5,0,F,2400,3);return p;}
// player floor (pixel): glassy ice floor with reflections, cracks, bone fragments, shards, scratch marks
function bakeFloor4(){const p=Painter(1280,0,471),r=p.r;p.rect('dice',.24,0,648,1280,80);p.rect('dice',.6,0,646,1280,3);
  for(let i=0;i<50;i++)p.rect('dice',r()<.5?.45:.12,r()*1280,654+r()*60,20+r()*60,1.6);
  for(const x of[200,620,1040])p.line('vio',.5,1.6,c=>{c.moveTo(x,656);c.lineTo(x+30,668);c.lineTo(x+20,684);c.lineTo(x+60,698);c.moveTo(x+30,668);c.lineTo(x+52,660);});
  for(const x of[880,1160])for(let k=0;k<3;k++)p.line('stone',.02,2.4,c=>{c.moveTo(x+k*14,652);c.lineTo(x+40+k*14,700);});
  for(let i=0;i<10;i++){const x=r()*1280;if(x>300&&x<480)continue;p.shape('bone',.55,c=>c.ellipse(x,662+r()*20,10+r()*16,3,r()-.5,0,TAU));}
  for(let i=0;i<16;i++){const x=r()*1280,s=6+r()*16;if(x>300&&x<480)continue;p.shape('ice',.5+r()*.3,c=>{c.moveTo(x,650);c.lineTo(x+s*.3,650-s);c.lineTo(x+s*.6,650);c.closePath();});}
  return p;}
// swirling wind: heavy snow + spinning ice shards in a vortex drift
let SHARDS=[];
function initLair(){initParticles();const r=rng(481);SHARDS=[];for(let i=0;i<60;i++)SHARDS.push({x:r()*LW,y:r()*LH,v:.6+r()*.8,s:3+r()*7,a:r()*TAU,sp:(r()-.5)*8,ph:r()*6,c:r()<.25?'rgba(200,170,255,.75)':r()<.5?'rgba(170,255,210,.6)':'rgba(210,230,255,.8)'});}
function drawLair(dt){drawParticles(dt);
  for(const s of SHARDS){s.x-=dt*(WIND*700*s.v+speed*.6);s.y+=dt*(Math.sin(time*1.6+s.ph)*160+40);s.a+=dt*s.sp;if(s.x<-20){s.x=LW+20;s.y=Math.random()*LH;}if(s.y>LH+20)s.y=-20;if(s.y<-20)s.y=LH;
    ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.fillStyle=s.c;ctx.beginPath();ctx.moveTo(-s.s,0);ctx.lineTo(0,-s.s*.35);ctx.lineTo(s.s*1.6,0);ctx.lineTo(0,s.s*.35);ctx.closePath();ctx.fill();ctx.restore();}
  // wind howl swirls: faint curved streaks
  ctx.strokeStyle='rgba(170,190,240,.08)';ctx.lineWidth=3;for(let k=0;k<5;k++){const cx=((k*530-(time*WIND*420+cam*.8)*1.5)%2400+2400)%2400-240,cy=300+k*130+Math.sin(time+k)*40;ctx.beginPath();ctx.arc(cx,cy,120+k*20,Math.PI*1.1,Math.PI*1.9);ctx.stroke();}}
STAGES[3]={name:'Frost creature lair',wind:.8,snow:380,desc:'Beyond the ruins: vast ice caverns. Bones of past prey frozen in the ice, deep claw gouges, frost veins and shattered-ice nests. Far in the dark the serpent-dragon coils around the ice pillars, one violet eye open.',layers(){
  addLayer('Cavern darkness + crystal glows',{mode:'paint',bake:paintCave4});
  addLayer('The serpent-dragon coiled on far ice pillars',{mode:'ink',bake:bakeCreature4,par:.07});
  addLayer('Cavern mist (violet)',{mode:'paint',bake:paintCaveMist4});
  addLayer('Mid cavern: crystal wall, frozen ribcage, ice columns',{mode:'ink',bake:bakeMidCave4,par:.24});
  addLayer('Frozen waterfalls',{mode:'paint',bake:paintFalls4,par:.24});
  addLayer('Low drift mist',{mode:'pixel',bake:()=>pxFog(620,60,.45,[50,46,110],1)});
  addLayer('Near lair: gouged cliff, prey skull + ribs, nest, crystals',{mode:'ink',bake:bakeNear4,par:.7});
  addLayer('Ice floor + bones',{mode:'pixel',bake:bakeFloor4,par:1});
  addLayer('Howling wind, snow, ice shards + player-size marker',{mode:'pixel',init:initLair,draw:drawLair});}};
