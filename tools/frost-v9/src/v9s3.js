// ===== v9 STAGE 3: RUINS OF THE FROZEN CIVILIZATION — colossal halls, grand stairs, a multi-level carved playfield, a little old warm light =====
// a warm brazier (ink): tripod, bowl, amber fire with a hot core
function brazier(p,x,yb,s,t){t=t||.4;
  for(const d of[-1,0,1])p.line('metal',.32,Math.max(2,s*.06),c=>{c.moveTo(x+d*s*.1,yb-s*.62);c.lineTo(x+d*s*.42,yb);});
  p.rect('metal',.5,x-s*.36,yb-s*.3,s*.72,Math.max(2,s*.04));
  p.shape('metal',t,c=>{c.moveTo(x-s*.5,yb-s*.78);c.lineTo(x+s*.5,yb-s*.78);c.quadraticCurveTo(x+s*.42,yb-s*.56,x,yb-s*.56);c.quadraticCurveTo(x-s*.42,yb-s*.56,x-s*.5,yb-s*.78);c.closePath();});
  p.rect('metal',.7,x-s*.5,yb-s*.8,s,Math.max(2,s*.035));for(let k=-2;k<=2;k++)p.circ('metal',.6,x+k*s*.2,yb-s*.68,Math.max(1.5,s*.025));
  p.shape('warm',.35,c=>{c.moveTo(x-s*.42,yb-s*.8);c.quadraticCurveTo(x-s*.36,yb-s*1.1,x-s*.12,yb-s*1.42);c.quadraticCurveTo(x-s*.06,yb-s*1.16,x+s*.04,yb-s*1.3);c.quadraticCurveTo(x+s*.12,yb-s*1.5,x+s*.2,yb-s*1.62);c.quadraticCurveTo(x+s*.24,yb-s*1.2,x+s*.42,yb-s*.8);c.closePath();});
  p.shape('warm',.7,c=>{c.moveTo(x-s*.24,yb-s*.8);c.quadraticCurveTo(x-s*.2,yb-s*1.04,x-s*.02,yb-s*1.2);c.quadraticCurveTo(x+s*.08,yb-s*1.08,x+s*.14,yb-s*1.26);c.quadraticCurveTo(x+s*.2,yb-s*1.0,x+s*.26,yb-s*.8);c.closePath();});
  p.shape('warm',.95,c=>c.ellipse(x,yb-s*.86,s*.14,s*.08,0,0,TAU));
  const r=rng((x*7)|0);for(let i=0;i<6;i++)p.circ('warm',.8,x+(r()-.5)*s*.6,yb-s*(1.5+r()*.8),Math.max(1,s*.018));}
// hanging amber lantern on a chain (ink)
function lantern(p,x,y0,y1,s){p.line('metal',.3,Math.max(1.5,s*.08),c=>{c.moveTo(x,y0);c.lineTo(x,y1);});for(let y=y0+6;y<y1;y+=s*.5)p.rect('metal',.5,x-s*.08,y,s*.16,s*.2);
  p.shape('metal',.45,c=>{c.moveTo(x-s*.3,y1);c.lineTo(x+s*.3,y1);c.lineTo(x+s*.2,y1+s*.16);c.lineTo(x-s*.2,y1+s*.16);c.closePath();});
  p.rect('metal',.3,x-s*.26,y1+s*.16,s*.52,s*.7);p.rect('warm',.75,x-s*.18,y1+s*.22,s*.36,s*.56);p.rect('warm',.98,x-s*.07,y1+s*.36,s*.14,s*.24);
  p.shape('metal',.45,c=>{c.moveTo(x-s*.3,y1+s*.86);c.lineTo(x+s*.3,y1+s*.86);c.lineTo(x,y1+s*1.06);c.closePath();});}
// deep claw gouges: a lit rim, a dark core, a stepped inner wall, chipped exit, cracks + frost
function claws9(p,x,y,L,ang,n,gap,W){const r=rng((x*5+y)|0);W=W||34;
  for(let k=0;k<n;k++){const ox=-Math.sin(ang)*gap*k,oy=Math.cos(ang)*gap*k,x0=x+ox,y0=y+oy,LL=L*(1-k*.07),x1=x0+Math.cos(ang)*LL,y1=y0+Math.sin(ang)*LL,nx=-Math.sin(ang),ny=Math.cos(ang),bw=W*(1-k*.08);
    const mid=(f,o)=>[lerp(x0,x1,f)+nx*o,lerp(y0,y1,f)+ny*o];const bulge=f=>Math.sin(f*Math.PI);
    const gouge=(sc,mat,t)=>p.shape(mat,t,c=>{c.moveTo(x0,y0);for(let i=1;i<=16;i++){const f=i/16,q=mid(f,bw*sc*bulge(f));c.lineTo(q[0],q[1]);}for(let i=15;i>=1;i--){const f=i/16,q=mid(f,-bw*sc*.55*bulge(f));c.lineTo(q[0],q[1]);}c.closePath();});
    gouge(1.15,'stone',.16);gouge(.85,'stone',.05);gouge(.4,'stone',.0);
    p.line('stone',.82,Math.max(2,bw*.14),c=>{for(let i=2;i<=14;i++){const q=mid(i/16,-bw*.62*bulge(i/16));i===2?c.moveTo(q[0],q[1]):c.lineTo(q[0],q[1]);}});
    p.line('stone',.4,Math.max(1.5,bw*.08),c=>{for(let i=2;i<=14;i++){const q=mid(i/16,bw*1.2*bulge(i/16));i===2?c.moveTo(q[0],q[1]):c.lineTo(q[0],q[1]);}});
    p.line('ice',.6,2,c=>{for(let i=4;i<=12;i++){const q=mid(i/16,-bw*.3*bulge(i/16));i===4?c.moveTo(q[0],q[1]):c.lineTo(q[0],q[1]);}});
    // chipped exit + falling chips
    for(let i=0;i<5;i++){const q=mid(1+r()*.12,(r()-.5)*bw),s=4+r()*8;p.shape('stone',.4,c=>{c.moveTo(q[0],q[1]-s);c.lineTo(q[0]+s,q[1]+s*.2);c.lineTo(q[0]-s*.4,q[1]+s*.7);c.closePath();});}
    for(let i=0;i<4;i++){const f=.15+r()*.7,q=mid(f,bw*1.2*bulge(f));p.line('stone',.04,2,c=>{c.moveTo(q[0],q[1]);let X=q[0],Y=q[1];for(let j=0;j<3;j++){X+=nx*(8+r()*12)+(r()-.5)*8;Y+=ny*(8+r()*12)+(r()-.5)*8;c.lineTo(X,Y);}});}
    frost(p,mid(.3,0)[0],mid(.3,0)[1],44,ang+1.7,4,2.4);frost(p,mid(.75,0)[0],mid(.75,0)[1],36,ang-1.5,4,2.2);}}
// far city, more of it: temples + spires + aqueduct bridges + a few warm windows (ink)
function bakeFarCity9s3(){const p=bakeFarCity3(),r=rng(3011),B=470;
  for(let i=0;i<5;i++){const x=120+i*320;p.rect('stone',.3,x,B-150,180,10);for(let k=0;k<4;k++){p.rect('stone',.3,x+k*56,B-140,10,140);}p.shape('stone',.04,c=>{for(let k=0;k<3;k++){c.moveTo(x+10+k*56,B-60);c.quadraticCurveTo(x+38+k*56,B-120,x+66+k*56,B-60);c.lineTo(x+66+k*56,B-140);c.lineTo(x+10+k*56,B-140);c.closePath();}});}
  for(let i=0;i<12;i++){const x=r()*1600,h=90+r()*150;p.shape('stone',.34,c=>{c.moveTo(x-8,B);c.lineTo(x-5,B-h);c.lineTo(x,B-h-26);c.lineTo(x+5,B-h);c.lineTo(x+8,B);c.closePath();});if(i%3===0)p.circ('glow',.6,x,B-h-28,1.6);}
  for(let i=0;i<9;i++){const x=r()*1600,y=B-40-r()*180;p.rect('warm',.45+r()*.2,x,y,3,4);}
  return p;}
// mid halls + hanging banners, chains and amber lanterns between the pillars
function bakeMidHall9s3(){const s=.52,p=Painter(1920*s,.36,352);p.P=1920;p.xf(s,0,214);hallInto(p);
  for(let i=0;i<4;i++){const cx=240+i*480;
    for(const sd of[-1,1]){const bx=cx+sd*170;p.shape('roof',.22,c=>{c.moveTo(bx-26,222);c.lineTo(bx+26,222);c.lineTo(bx+26,400);c.lineTo(bx+6,380);c.lineTo(bx-6,410);c.lineTo(bx-26,392);c.closePath();});p.shape('blood',.18,c=>{c.moveTo(bx-18,232);c.lineTo(bx+18,232);c.lineTo(bx+18,370);c.lineTo(bx-18,370);c.closePath();});rune(p,bx,300,16,i+sd+2,3);}
    if(i%2===0)lantern(p,cx,226,300,26);}
  p.P=1920*s;return p;}
// grand stair + upper gallery with balustrades, arched windows (one warm), statues in niches (ink)
function bakeStairs9s3(){const p=Painter(2200,.3,3021),r=p.r,F=640,G=360;
  p.rect('stone',.16,0,G-180,2200,F-G+190);
  // arched windows along the gallery wall
  for(let i=0;i<11;i++){const wx=60+i*200;p.shape('stone',.04,c=>{c.moveTo(wx,G-20);c.lineTo(wx,G-120);c.quadraticCurveTo(wx+30,G-170,wx+60,G-120);c.lineTo(wx+60,G-20);c.closePath();});
    p.shape(i===4?'warm':'glass',i===4?.32:.2,c=>{c.moveTo(wx+8,G-24);c.lineTo(wx+8,G-116);c.quadraticCurveTo(wx+30,G-156,wx+52,G-116);c.lineTo(wx+52,G-24);c.closePath();});
    p.rect('stone',.1,wx+28,G-150,4,130);p.rect('stone',.1,wx+8,G-80,44,4);
    if(i%3===1){ancient(p,wx+130,G-16,120,.3,false,i%3);}}
  // gallery floor slab + balustrade
  p.rect('stone',.4,0,G-16,2200,22);p.rect('stone',.68,0,G-16,2200,4);p.rect('stone',.1,0,G+6,2200,6);
  for(let x=10;x<2200;x+=22){p.shape('stone',.42,c=>{c.moveTo(x,G-16);c.quadraticCurveTo(x-5,G-30,x+2,G-40);c.lineTo(x+8,G-40);c.quadraticCurveTo(x+15,G-30,x+10,G-16);c.closePath();});}
  p.rect('stone',.52,0,G-46,2200,8);snowTop(p,0,G-46,2200,.8,false);
  // two grand stairways descending from the gallery
  for(const sx of[200,1300]){for(let k=0;k<22;k++){const y=G+6+k*13,x=sx+k*18;p.rect('stone',.3+(k%2)*.04,x,y,300-k*2,13);p.rect('stone',.6,x,y,300-k*2,2.5);}
    p.shape('stone',.24,c=>{c.moveTo(sx,G+6);c.lineTo(sx+22*18,F);c.lineTo(sx+22*18-30,F);c.lineTo(sx-30,G+6);c.closePath();});
    for(let k=0;k<22;k+=2){const x=sx-20+k*18,y=G-20+k*13;p.rect('stone',.46,x,y,6,28);}
    p.line('stone',.55,6,c=>{c.moveTo(sx-24,G-22);c.lineTo(sx-24+22*18,F-26);});
    brazier(p,sx-30,G-46,42);}
  // floor of the stair hall
  stone(p,0,F,2200,80,.3,{rh:12});snowTop(p,0,F,2200,.85,false);
  return p;}
// ice-sealed gallery + warm lamp stands
function bakeGallery9s3(){const p=bakeGallery3(),F=612;
  for(const lx of[500,1050,1560]){p.rect('stone',.36,lx-8,F-120,16,120);p.rect('stone',.6,lx+2,F-120,5,120);p.rect('stone',.5,lx-26,F-12,52,12);brazier(p,lx,F-120,40,.38);}
  return p;}
// the colossal hall around the player: frozen pillars with carved capitals, deep claw gouges, ceiling frieze, a fallen chandelier, braziers, the royal ice-sealed king
function bakeNear9s3(){const p=Painter(2400,.1,3211),r=p.r,F=650;
  for(const px of[140,1360]){const w=210;stone(p,px,-60,w,820,.34,{rh:16});
    for(let k=0;k<5;k++){p.rect('stone',.22,px+14+k*40,-60,12,820);p.rect('stone',.62,px+26+k*40,-60,2.5,820);}
    // carved relief band + capital
    p.rect('stone',.46,px-12,250,w+24,60);p.rect('stone',.7,px-12,250,w+24,5);p.rect('stone',.1,px-12,304,w+24,6);for(let k=0;k<7;k++){const fx=px+8+k*30;p.shape('stone',.24,c=>{c.moveTo(fx,300);c.lineTo(fx+4,266);c.quadraticCurveTo(fx+10,256,fx+16,266);c.lineTo(fx+20,300);c.closePath();});}
    for(let k=0;k<3;k++){p.rect('stone',.5+k*.06,px-20-k*14,150-k*22,w+40+k*28,22);snowTop(p,px-20-k*14,150-k*22,w+40+k*28,.82,false);}
    p.shape('ice',.3,c=>{c.moveTo(px+w-30,-60);c.lineTo(px+w+28,120);c.lineTo(px+w+12,330);c.lineTo(px+w+34,520);c.lineTo(px+w,660);c.lineTo(px+w-40,660);c.closePath();});
    p.line('ice',.7,3,c=>{c.moveTo(px+w+20,130);c.lineTo(px+w+8,330);c.lineTo(px+w+26,510);});
    for(let i=0;i<8;i++){const xx=px+w-20+i*7,L=20+r()*60;p.shape('ice',.85,c=>{c.moveTo(xx-4,640);c.lineTo(xx+4,640);c.lineTo(xx,640-L);c.closePath();});}
    stone(p,px-34,F-90,w+68,140,.3,{rh:12});p.rect('stone',.7,px-34,F-90,w+68,5);snowTop(p,px-34,F-92,w+68,.9);}
  // deep claw gouges across the second pillar + the wall: the frost creature passed here
  claws9(p,1510,190,380,1.38,4,40,16);claws9(p,300,300,200,1.3,3,30,11);
  // ceiling slab with carved frieze, broken open
  p.rect('stone',.3,0,-10,2400,96);p.rect('stone',.08,0,84,2400,8);
  p.rect('stone',.22,0,92,2400,64);p.rect('stone',.6,0,92,2400,4);p.rect('stone',.06,0,154,2400,8);
  for(let k=0;k<44;k++){const fx=20+k*54;if(fx>760&&fx<1120)continue;p.shape('stone',.48,c=>{c.moveTo(fx-10,152);c.lineTo(fx-7,112);c.quadraticCurveTo(fx,98,fx+7,112);c.lineTo(fx+10,152);c.closePath();});p.rect('stone',.58,fx+12,100,3,52);}
  for(const[gx,gw]of[[940,150],[2040,110]])p.erase(c=>{c.moveTo(gx-gw,-20);c.lineTo(gx-gw*.9,60);c.lineTo(gx-gw*.5,120);c.lineTo(gx-gw*.6,170);c.lineTo(gx,150);c.lineTo(gx+gw*.5,176);c.lineTo(gx+gw*.8,110);c.lineTo(gx+gw,-20);c.closePath();});
  snowTop(p,0,-8,2400,.85,false);
  for(let i=0;i<40;i++){const xx=r()*2400,L=14+r()*50;if(Math.abs(xx-940)<150||Math.abs(xx-2040)<110)continue;p.shape('ice',.8,c=>{c.moveTo(xx-4,160);c.lineTo(xx+4,160);c.lineTo(xx,160+L);c.closePath();});}
  // hanging chains from the ceiling, one still holding an amber lantern
  for(const[cx,L]of[[420,260],[1180,180],[2300,220]]){p.line('metal',.28,3,c=>{c.moveTo(cx,160);c.lineTo(cx,160+L);});for(let y=166;y<160+L;y+=10)p.rect('metal',.5,cx-2,y,4,6);}
  lantern(p,420,160,420,34);
  // the fallen chandelier: a great iron ring cracked on the floor, candles spilled
  {const cx=820,cy=F-6;p.shape('metal',.3,c=>{c.ellipse(cx,cy,150,26,0,0,TAU);c.ellipse(cx,cy,126,18,0,0,TAU);},'evenodd');p.line('metal',.6,3,c=>c.ellipse(cx,cy-2,150,26,0,Math.PI,TAU));
    for(let k=0;k<10;k++){const a=Math.PI+k/9*Math.PI,x=cx+Math.cos(a)*140,y=cy+Math.sin(a)*22;p.rect('metal',.45,x-3,y-18,6,18);p.rect('bone',.7,x-2,y-30,4,12);if(k%3===0)p.shape('warm',.7,c=>c.ellipse(x,y-34,2.5,5,0,0,TAU));}
    for(const a of[.6,2.2,3.8])p.line('metal',.36,4,c=>{c.moveTo(cx,cy-60);c.lineTo(cx+Math.cos(a)*140,cy+Math.sin(a)*22);});p.shape('metal',.5,c=>c.ellipse(cx,cy-60,14,8,0,0,TAU));}
  // the colossal ice-sealed king (~10x player), now with a royal crown
  ancient(p,1900,F+8,500,.3,true,0,'royal');
  // braziers flanking the king, rune lamp posts
  brazier(p,1620,F,90);brazier(p,2180,F,90);
  for(const lx of[700,1110]){p.rect('stone',.36,lx-12,F-150,24,150);p.rect('stone',.6,lx+4,F-150,8,150);p.rect('stone',.5,lx-30,F-14,60,14);
    p.shape('stone',.5,c=>{c.moveTo(lx-34,F-160);c.lineTo(lx+34,F-160);c.lineTo(lx+20,F-136);c.lineTo(lx-20,F-136);c.closePath();});
    p.shape('glow',.45,c=>{c.moveTo(lx-20,F-160);c.quadraticCurveTo(lx-16,F-188,lx-6,F-214);c.quadraticCurveTo(lx,F-190,lx+8,F-200);c.quadraticCurveTo(lx+14,F-180,lx+20,F-160);c.closePath();});p.shape('glow',.85,c=>c.ellipse(lx,F-170,6,10,0,0,TAU));
    for(let k=0;k<3;k++)rune(p,lx,F-110+k*34,9,k);snowTop(p,lx-34,F-162,68,.85,false);}
  // ice crystal clusters on the floor
  for(const[x,s]of[[380,40],[1640,30],[1040,26],[2320,36]])for(let k=0;k<5;k++){const a=-Math.PI/2+(k-2)*.32,L=s*(.6+((k*7)%5)/6);p.shape('ice',.5+k*.06,c=>{c.moveTo(x+(k-2)*6-5,F);c.lineTo(x+(k-2)*6+Math.cos(a)*L,F+Math.sin(a)*L);c.lineTo(x+(k-2)*6+5,F);c.closePath();});}
  return p;}
// warm firelight pools (paint, same parallax as the near hall) — the only warm light down here
function paintWarm9s3(){const P=2400,c=cvs(P*K,PH),x=c.getContext('2d');x.globalCompositeOperation='lighter';
  for(const[m,y,R,a]of[[1620,540,260,.2],[2180,540,260,.2],[420,450,180,.16],[820,620,160,.1]]){const g=x.createRadialGradient(m*K,y*K,0,m*K,y*K,R*K);g.addColorStop(0,`rgba(255,150,60,${a})`);g.addColorStop(.5,`rgba(220,110,40,${a*.4})`);g.addColorStop(1,'rgba(200,90,30,0)');x.fillStyle=g;x.fillRect(0,0,P*K,PH);}
  return c;}
// dark back wall right behind the playfield (pixel): pilasters, niches, a dado rail
function bakeBackwall9s3(){const p=Painter(1600,.25,3311),r=p.r;
  p.rect('stone',.12,0,560,1600,160);
  for(let i=0;i<16;i++){const x=i*100;p.rect('stone',.18,x,560,26,160);p.rect('stone',.26,x+20,560,6,160);
    p.shape('stone',.04,c=>{c.moveTo(x+44,646);c.lineTo(x+44,600);c.quadraticCurveTo(x+63,578,x+82,600);c.lineTo(x+82,646);c.closePath();});if(i%5===2)p.rect('warm',.3,x+60,600,4,6);}
  p.rect('stone',.3,0,560,1600,6);
  for(let i=0;i<10;i++){const x=r()*1600,w=20+r()*40;p.shape('snow',.25,c=>{c.moveTo(x,646);c.quadraticCurveTo(x+w/2,634,x+w,646);c.closePath();});}
  return p;}
// ---------- the playfield ----------
function bakeTiles9s3(){const cols=80,H=[];for(let i=0;i<cols;i++)H.push(0);const S=(a,b,v)=>{for(let i=a;i<=b;i++)H[i]=v;};
  H[4]=1;H[5]=2;H[6]=3;S(7,9,3);S(10,12,null);S(13,15,1);S(16,17,7);S(25,26,7);S(27,33,1);S(34,35,null);
  H[42]=1;H[43]=2;H[44]=3;H[45]=4;H[46]=5;S(47,50,5);S(51,52,null);S(53,58,2);S(59,60,7);S(68,69,3);
  const plats=[[0,2,228,'corn'],[10,12,276,'corn'],[13,15,196,'chand'],[18,20,212,'corn'],[22,24,212,'corn'],[19,23,132,'chand'],[28,31,244,'corn'],[33,36,190,'chand'],[37,40,262,'corn'],[51,52,250,'corn'],[54,57,226,'chand'],[61,64,212,'corn'],[66,67,150,'chand'],[72,76,240,'corn']];
  const L=buildLevel({cols,y0:324,h:H,pal:'s3',seed:41,carve:3,plats}),x=L.x,P=TILEPAL.s3;
  for(const[a,b]of[[10,12],[34,35],[51,52]]){const g=x.createLinearGradient(0,318,0,360);g.addColorStop(0,'rgba(2,3,10,0)');g.addColorStop(1,'rgba(2,3,10,.92)');x.fillStyle=g;x.fillRect(a*TS,318,(b-a+1)*TS,42);}
  const halo=(X,Y,R,col)=>{for(let a=0;a<R*7;a++){const an=a/(R*7)*TAU,rr=R+(a%3);x.fillStyle=col;x.fillRect(Math.round(X+Math.cos(an)*rr),Math.round(Y+Math.sin(an)*rr),1,1);}};
  const chain=(X,y0,y1)=>{for(let y=y0;y<y1;y+=4){pxR(x,P.OUT,X-1,y,3,4);pxR(x,'#5a6488',X,y,1,3);if((y>>2)&1)pxR(x,'#a4b0d4',X,y,1,1);}};
  // chandelier platforms: chains up into the dark + amber lanterns hanging beneath
  for(const[c0,c1,y,st]of plats){if(st!=='chand')continue;const X0=c0*TS+2,X1=c1*TS+13;chain(X0,0,y);chain(X1,0,y);
    const mx=((c0+c1+1)*TS)>>1,ly=y+TS+10;chain(mx,y+TS+2,ly);pxR(x,P.OUT,mx-3,ly,7,9);pxR(x,'#ffcf80',mx-2,ly+1,5,7);pxR(x,'#fff0c0',mx-1,ly+2,3,3);pxR(x,P.OUT,mx-2,ly+9,5,1);halo(mx,ly+4,8,'rgba(255,170,80,.25)');}
  // broken bridge ends: jagged stubs + falling icicles at the break (col 21)
  for(const X of[21*TS,21*TS+15]){pxR(x,P.S[3],X-(X%TS?0:0),214,1,1);}
  {const X=21*TS;for(let j=0;j<10;j++){pxR(x,P.S[2+(j%2)],X,212+j*2,2+(j%3),2);}for(let j=0;j<8;j++)pxR(x,P.S[2],X+14-(j%3),212+j*2,2,2);}
  // hanging banners under the bridges (deep red with a gold rune)
  for(const bx of[19*TS+4,23*TS+2,62*TS+6]){for(let j=0;j<26;j++){const w=10-(j>22?(j-22)*2:0);pxR(x,P.OUT,bx-1,260+j,w+2,1);pxR(x,j%7===0?'#7a2a30':'#5a1c24',bx,260+j,w,1);}pxR(x,'#c8a050',bx+4,266,2,1);pxR(x,'#c8a050',bx+3,267,4,1);pxR(x,'#f4d890',bx+2,268,6,1);pxR(x,'#c8a050',bx+3,269,4,1);pxR(x,'#c8a050',bx+4,270,2,1);pxR(x,'#c8a050',bx+4,272,2,6);}
  // floor braziers (pixel): tripod, bowl, fire, warm halo
  for(const c of[2,38,65,74]){const X=c*TS+8,Y=324-(H[c]||0)*TS;pxR(x,P.OUT,X-6,Y-12,13,4);pxR(x,'#4a3a30',X-5,Y-11,11,2);pxR(x,'#8a6a40',X-5,Y-11,11,1);
    for(const dx of[-4,0,4]){pxR(x,P.OUT,X+dx,Y-8,1,8);}pxR(x,'#5a4030',X-4,Y-6,9,1);
    for(const[dx,dy,w,h,col]of[[-4,-16,9,4,'#c05020'],[-3,-19,7,3,'#f08030'],[-2,-22,5,3,'#ffb050'],[-1,-25,3,3,'#ffe090'],[0,-27,1,2,'#fff4d0']])pxR(x,col,X+dx,Y+dy,w,h);
    pxR(x,'#ff9040',X-3,Y-29,1,1);pxR(x,'#ffc060',X+2,Y-31,1,1);halo(X,Y-18,12,'rgba(255,150,60,.22)');halo(X,Y-18,18,'rgba(255,130,50,.12)');}
  // props: toppled statue head, broken column drum, frozen puddles, ice crystal clusters, blown-in snow
  {const X=30*TS,Y=324-TS;for(let dy=-9;dy<=0;dy++)for(let dx=-8;dx<=8;dx++){const d=dx*dx/64+dy*dy/81;if(d>1)continue;pxR(x,d>.75?P.OUT:dx>2?P.S[4]:P.S[2],X+dx,Y+dy,1,1);}pxR(x,P.RUNE,X-3,Y-5,2,1);pxR(x,P.RUNE,X+2,Y-5,2,1);pxR(x,'#c8a050',X-6,Y-9,13,2);for(const dx of[-6,-2,2,6])pxR(x,'#f4d890',X+dx,Y-11,1,2);}
  {const X=56*TS,Y=324-2*TS;pxR(x,P.OUT,X-1,Y-11,22,11);pxR(x,P.S[3],X,Y-10,20,9);for(let k=0;k<5;k++)pxR(x,P.S[1],X+2+k*4,Y-10,1,9);pxR(x,P.S[5],X,Y-10,20,1);}
  for(const[c,w]of[[20,18],[44,0],[63,22],[73,16]]){if(!w)continue;const Y=324-(H[c]||0)*TS;pxR(x,P.IC[1],c*TS,Y+1,w,1);pxR(x,P.IC[3],c*TS+3,Y+1,4,1);}
  for(const c of[16,26,59,47]){const X=c*TS-2,Y=324-(H[c-1]||0)*TS;for(let k=0;k<4;k++){const h=4+((c+k)*5)%7;pxR(x,P.OUT,X-k*3-1,Y-h-1,3,h+1);pxR(x,k%2?P.IC[2]:P.IC[3],X-k*3,Y-h,1,h);pxR(x,P.IC[1],X-k*3+1,Y-h+1,1,h-1);}}
  for(const c of[1,28,70]){const X=c*TS,Y=324-(H[c]||0)*TS;for(let i=0;i<18;i++){const h=Math.round(3*Math.sin(i/18*Math.PI));for(let j=0;j<h;j++)pxR(x,j===h-1?P.SN[2]:P.SN[1],X+i,Y-1-j,1,1);}}
  return L.c;}
STAGES[2]={name:'Frozen civilization ruins',wind:.55,snow:260,desc:'v9: deep in the ancient city. Far temples and bridges, receding halls with banners and amber lanterns, a grand stair hall with galleries, ice-sealed statues by old braziers, colossal pillars with deep claw gouges, a fallen chandelier, the royal ice-sealed king, and a multi-level carved playfield (polished rune flagstones, cornice balconies, stairs, broken bridges, hanging chandeliers).',layers(){
  addLayer('Night sky (seen through the ruins)',{mode:'paint',bake:paintSky});
  addLayer('Far city: temples, spires, aqueduct bridges',{mode:'ink',bake:bakeFarCity9s3,par:.04});
  addLayer('Far halls (deep in the city)',{mode:'ink',bake:()=>bakeHall3(.3,300,.62,351),par:.12});
  addLayer('Hall mist',{mode:'paint',bake:paintHallMist3});
  addLayer('Mid halls: pillars, gates, banners, amber lanterns',{mode:'ink',bake:bakeMidHall9s3,par:.26});
  addLayer('Grand stair hall + galleries',{mode:'ink',bake:bakeStairs9s3,par:.34});
  addLayer('Ice-sealed statues, frozen waterfalls, braziers',{mode:'ink',bake:bakeGallery9s3,par:.42});
  addLayer('Colossal hall: pillars, deep claw gouges, fallen chandelier, royal king',{mode:'ink',bake:bakeNear9s3,par:.65});
  addLayer('Moonlight + snow through the broken ceiling',{mode:'paint',bake:paintShafts3,par:.65});
  addLayer('Warm firelight',{mode:'paint',bake:paintWarm9s3,par:.65});
  addLayer('Back wall (behind playfield)',{mode:'pixel',bake:bakeBackwall9s3,par:.85});
  addLayer('Depth veil',{mode:'paint',bake:paintVeil9});
  addLayer('PLAYFIELD TILES: rune flagstones, cornice balconies, stairs, bridges, chandeliers',{mode:'pixel',bake:()=>bakeTiles9s3(),par:1});
  addLayer('Blowing snow + player-size marker',{mode:'pixel',init:initParticles,draw:drawParticles});}};
