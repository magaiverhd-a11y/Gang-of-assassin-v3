// ===== v9 STAGE 4: THE FROST CREATURE'S LAIR — vast ice caverns, carved bones of prey, the serpent-dragon watching from the dark =====
// faceted crystal prism (ink): dark left face, mid face, lit right face, edge highlights, inner glint, growth lines
function prism(p,x,yb,w,h,ang,mat){xfDo(p,x,yb,ang,1,()=>{const s=h*.8,a1=-s-(h-s)*.7,a2=-s-(h-s)*.6;
  p.shape('stone',.05,c=>{c.moveTo(-w/2,0);c.lineTo(-w/2,-s);c.lineTo(0,-h);c.lineTo(w/2,-s);c.lineTo(w/2,0);c.closePath();});
  p.shape(mat,.2,c=>{c.moveTo(-w/2+1,0);c.lineTo(-w/2+1,-s);c.lineTo(-w*.15,a1);c.lineTo(-w*.15,0);c.closePath();});
  p.shape(mat,.4,c=>{c.moveTo(-w*.15,0);c.lineTo(-w*.15,a1);c.lineTo(0,-h+1);c.lineTo(w*.2,a2);c.lineTo(w*.2,0);c.closePath();});
  p.shape(mat,.64,c=>{c.moveTo(w*.2,0);c.lineTo(w*.2,a2);c.lineTo(w/2-1,-s);c.lineTo(w/2-1,0);c.closePath();});
  p.line(mat,.95,Math.max(1.2,w*.05),c=>{c.moveTo(w*.2,-2);c.lineTo(w*.2,a2);c.lineTo(0,-h+1);});
  p.line(mat,.85,Math.max(1,w*.035),c=>{c.moveTo(-w*.02,-h*.18);c.lineTo(-w*.06,-h*.66);});
  for(let k=1;k<3;k++)p.line(mat,.28,Math.max(1,w*.025),c=>{c.moveTo(-w/2,-s*k/3);c.lineTo(w/2,-s*k/3-w*.12);});});}
function prismCluster(p,x,yb,s,mat,seed){const r=rng(seed),n=4+(r()*4|0),ks=[];for(let k=0;k<n;k++)ks.push(k);const m=(n-1)/2;
  ks.sort((a,b)=>Math.abs(b-m)-Math.abs(a-m));
  for(const k of ks){const d=k-m,h=s*(1.15-Math.abs(d)/n*1.1)*(.8+r()*.4),w=s*(.16+r()*.08);prism(p,x+d*s*.17,yb+2,w,h,d*.2+(r()-.5)*.12,mat);}
  p.shape('stone',.12,c=>c.ellipse(x,yb+2,s*.62,s*.09,0,0,TAU));}
// carved, shaded bone along a polyline: base, shadow side, lit side, cracks, pores, knobbed ends
function boneStroke(p,pts,w,t,seed){const r=rng(seed||3),N=pts.length,nrm=[];
  for(let i=0;i<N;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;let nx=-dy/d,ny=dx/d;if(ny>0){nx=-nx;ny=-ny;}nrm.push([nx,ny]);}
  const off=(o,ww,mat,tt)=>p.line(mat,tt,ww,c=>{pts.forEach((q,i)=>{const X=q[0]+nrm[i][0]*o,Y=q[1]+nrm[i][1]*o;i?c.lineTo(X,Y):c.moveTo(X,Y);});});
  for(const e of[pts[0],pts[N-1]]){p.circ('bone',t,e[0],e[1],w*.72);p.circ('bone',t+.25,e[0]-w*.2,e[1]-w*.25,w*.3);}
  off(0,w,'bone',t);off(-w*.28,w*.34,'bone',t-.24);off(w*.26,w*.22,'bone',t+.3);off(w*.4,Math.max(1,w*.07),'bone',t+.45);
  for(let i=2;i<N-2;i+=2+((r()*4)|0)){const q=pts[i],n=nrm[i];if(r()<.4)continue;p.line('stone',.12,Math.max(1.2,w*.08),c=>{c.moveTo(q[0]+n[0]*w*.42,q[1]+n[1]*w*.42);c.lineTo(q[0]+n[0]*w*.05+(r()-.5)*w*.3,q[1]+n[1]*w*.05);c.lineTo(q[0]-n[0]*w*.3,q[1]-n[1]*w*.3);});}
  for(let i=1;i<N-1;i+=3)if(r()<.5){const q=pts[i];p.circ('bone',t-.3,q[0]+(r()-.5)*w*.4,q[1]+(r()-.5)*w*.3,Math.max(.8,w*.06));}}
const bz=(a,b,c,d,n)=>{const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]);}return o;};
function vertebra(p,x,y,s,t){p.shape('bone',t,c=>{c.moveTo(x-s*.2,y);c.lineTo(x-s*.08,y-s*1.1);c.lineTo(x+s*.12,y-s*1.05);c.lineTo(x+s*.2,y);c.closePath();});
  p.shape('bone',t,c=>c.ellipse(x,y,s*.55,s*.4,0,0,TAU));p.shape('bone',t+.28,c=>c.ellipse(x-s*.12,y-s*.12,s*.3,s*.18,0,0,TAU));p.shape('bone',t-.3,c=>c.ellipse(x+s*.15,y+s*.18,s*.3,s*.12,0,0,TAU));
  p.line('stone',.1,Math.max(1,s*.06),c=>{c.moveTo(x-s*.1,y-s*.3);c.lineTo(x+s*.05,y);c.lineTo(x-s*.05,y+s*.25);});}
function skull9(p,x,yb,s){skull(p,x,yb,s);
  // horn ridge rings
  for(let k=1;k<9;k++){const t=k/9,u=1-t,cx=u*u*(x-s*.6)+2*u*t*(x-s*1.4)+t*t*(x-s*.6),cy=u*u*(yb-s*.8)+2*u*t*(yb-s*1.6)+t*t*(yb-s*2.3);p.line('bone',.2,Math.max(1.5,s*.02),c=>{c.moveTo(cx-s*.14*(1-t*.6),cy+s*.02);c.quadraticCurveTo(cx,cy+s*.06,cx+s*.12*(1-t*.6),cy-s*.03);});}
  for(let k=1;k<8;k++){const t=k/8,u=1-t,cx=u*u*(x-s*.9)+2*u*t*(x-s*1.9)+t*t*(x-s*1.8),cy=u*u*(yb-s*.6)+2*u*t*(yb-s*1.0)+t*t*(yb-s*1.9);p.line('bone',.12,Math.max(1.5,s*.018),c=>{c.moveTo(cx-s*.1*(1-t*.5),cy);c.lineTo(cx+s*.1*(1-t*.5),cy-s*.04);});}
  // socket depth with a dead violet glint, sutures, cracks, chipped teeth, lit brow
  p.shape('stone',.0,c=>c.ellipse(x-s*.18,yb-s*.48,s*.15,s*.11,-.2,0,TAU));p.shape('vio',.5,c=>c.ellipse(x-s*.16,yb-s*.47,s*.04,s*.025,0,0,TAU));
  p.line('bone',.88,Math.max(2,s*.03),c=>{c.moveTo(x-s*.42,yb-s*.66);c.quadraticCurveTo(x-s*.2,yb-s*.76,x+s*.05,yb-s*.66);});
  p.line('stone',.1,Math.max(1.5,s*.015),c=>{let X=x+s*.1,Y=yb-s*.88;c.moveTo(X,Y);for(let k=0;k<7;k++){X+=s*.08;Y+=(k%2?-1:1)*s*.04;c.lineTo(X,Y);}});
  p.line('stone',.05,Math.max(2,s*.02),c=>{c.moveTo(x+s*.6,yb-s*.8);c.lineTo(x+s*.5,yb-s*.6);c.lineTo(x+s*.64,yb-s*.48);c.lineTo(x+s*.56,yb-s*.34);});
  p.shape('stone',.04,c=>{c.moveTo(x+s*.82,yb-s*.2);c.lineTo(x+s*.9,yb-s*.08);c.lineTo(x+s*.96,yb-s*.2);c.closePath();});
  for(let k=0;k<3;k++)p.circ('bone',.3,x+s*.9+k*s*.12,yb-s*.36,s*.025);}
// far cavern: stalactite curtains, distant ice columns, ledges with tiny crystal lights (ink, very hazy)
function bakeFarCave9s4(){const p=Painter(1600,.7,4021),r=p.r;
  for(let i=0;i<9;i++){const x=i*180+r()*60,w=40+r()*70;iceColumn(p,x,w,-20,740,.22);}
  for(let row=0;row<2;row++){const y0=row?120:40;for(let x=0;x<1600;x+=14+r()*26){const L=40+r()*(row?160:260),w=6+r()*12;p.shape('dice',.2+row*.06,c=>{c.moveTo(x-w,y0-60);c.lineTo(x+w,y0-60);c.lineTo(x+w*.25,y0+L);c.closePath();});}}
  for(let i=0;i<7;i++){const x=r()*1600,y=360+r()*200,w=80+r()*160;p.rect('dice',.28,x,y,w,8);for(let k=0;k<3;k++)p.circ(r()<.5?'vio':'ghost',.7,x+r()*w,y-2,1.6);}
  p.rect('dice',.2,0,640,1600,120);return p;}
// cavern darkness + backlight that silhouettes the creature
function paintCave9s4(){const c=paintCave4(),x=c.getContext('2d');x.save();x.globalCompositeOperation='lighter';
  for(const[u,v,R,col,a]of[[700,420,520,'110,70,220',.24],[900,240,300,'90,140,255',.18],[540,560,300,'80,60,180',.14]]){const g=x.createRadialGradient(u*K,v*K,0,u*K,v*K,R*K);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(0,0,PW,PH);}
  x.restore();return c;}
// the serpent-dragon: coiled around a colossal ice pillar, forelegs gripping, head turned toward the player, eyes + frost breath (ink)
function bakeCreature9s4(){const p=Painter(2400,.16,4111);
  for(const[x,w]of[[120,110],[1350,120],[1620,150],[1900,100],[2200,140]])iceColumn(p,x,w,-20,740,.15);
  const PX=640,PWd=230;iceColumn(p,PX,PWd,-20,740,.2,{glow:'vio'});
  const P=[[40,800],[150,700],[300,650],[470,650],[620,680],[760,650],[820,590],[740,520],[560,500],[500,440],[560,380],[700,345],[830,370],[920,320],[930,250],[880,210]];
  const wf=t=>t<.82?lerp(14,124,Math.pow(t/.82,.6)):lerp(124,92,(t-.82)/.18);
  const S=serpent(p,P,wf,.24);
  p.line('vio',.8,4,c=>{S.Q.forEach((q,i)=>{const[nx,ny,w]=S.NX[i],s=ny<0?1:-1,xx=q[0]+nx*w*s*.96,yy=q[1]+ny*w*s*.96;i?c.lineTo(xx,yy):c.moveTo(xx,yy);});});
  for(let i=6;i<S.Q.length-6;i+=6){const q=S.Q[i],[nx,ny,w]=S.NX[i],s=ny<0?1:-1;p.circ('vio',.9,q[0]+nx*w*s*.7,q[1]+ny*w*s*.7,2.2);}
  p.line('ghost',.35,2,c=>{S.Q.forEach((q,i)=>{const[nx,ny,w]=S.NX[i],s=ny<0?-1:1,xx=q[0]+nx*w*s*.8,yy=q[1]+ny*w*s*.8;i?c.lineTo(xx,yy):c.moveTo(xx,yy);});});
  // the coil passes behind the pillar here
  p.clip(c=>c.rect(PX-PWd,470,PWd*2,72));iceColumn(p,PX,PWd,-20,740,.2,{glow:'vio'});p.unclip();
  // forelegs with talons gripping the pillar
  for(const[a,b,tal]of[[[700,360],[PX+PWd*.42,430],1],[[860,350],[880,450],-1]]){const s1=phalanx(p,a,b,48,30,.26);
    for(let k=0;k<3;k++){const ang=(tal>0?2.2:1.2)+(k-1)*.35,L=34-k*4;p.shape('bone',.55,c=>{c.moveTo(b[0]-6,b[1]);c.quadraticCurveTo(b[0]+Math.cos(ang-.4*tal)*L*.7,b[1]+Math.sin(ang-.4*tal)*L*.7,b[0]+Math.cos(ang)*L,b[1]+Math.sin(ang)*L);c.lineTo(b[0]+6,b[1]);c.closePath();});}}
  // head turned toward the player (faces left), jaws parted, frost breath
  const hx=880,hy=210;
  p.shape('stone',.22,c=>{c.moveTo(hx+50,hy-56);c.lineTo(hx-80,hy-50);c.lineTo(hx-230,hy-14);c.lineTo(hx-240,hy+4);c.lineTo(hx-120,hy+14);c.lineTo(hx+40,hy+20);c.closePath();});
  p.shape('stone',.18,c=>{c.moveTo(hx+30,hy+30);c.lineTo(hx-110,hy+28);c.lineTo(hx-214,hy+62);c.lineTo(hx-206,hy+74);c.lineTo(hx-90,hy+56);c.lineTo(hx+40,hy+56);c.closePath();});
  p.shape('stone',.02,c=>{c.moveTo(hx-120,hy+14);c.lineTo(hx-226,hy+6);c.lineTo(hx-212,hy+60);c.lineTo(hx-110,hy+28);c.closePath();});
  p.shape('glow',.3,c=>{c.moveTo(hx-140,hy+18);c.lineTo(hx-210,hy+14);c.lineTo(hx-200,hy+48);c.closePath();});
  p.shape('stone',.46,c=>{c.moveTo(hx+50,hy-56);c.lineTo(hx-80,hy-50);c.lineTo(hx-230,hy-14);c.lineTo(hx-90,hy-30);c.lineTo(hx+40,hy-34);c.closePath();});
  p.line('vio',.8,3,c=>{c.moveTo(hx+50,hy-57);c.lineTo(hx-80,hy-51);c.lineTo(hx-231,hy-15);});
  for(let k=0;k<8;k++){const fx=hx-128-k*12;p.shape('ice',.85,c=>{c.moveTo(fx,hy+12);c.lineTo(fx-5,hy+12);c.lineTo(fx-3,hy+28-k);c.closePath();});p.shape('ice',.75,c=>{c.moveTo(fx-2,hy+30+k*3);c.lineTo(fx-7,hy+31+k*3);c.lineTo(fx-5,hy+18+k*3);c.closePath();});}
  for(const[a,l,w]of[[-.5,190,22],[-.25,160,16],[-.8,130,14]])p.shape('stone',.32,c=>{const bx=hx+20,by=hy-46;c.moveTo(bx-w,by);c.quadraticCurveTo(bx+Math.cos(a)*l*.5,by+Math.sin(a)*l*.9,bx+Math.cos(a)*l,by+Math.sin(a)*l-40);c.lineTo(bx+w,by+6);c.closePath();});
  for(let k=0;k<6;k++)p.shape('stone',.3,c=>{const bx=hx+40+k*14,by=hy+10+k*20;c.moveTo(bx,by);c.lineTo(bx+40,by-14);c.lineTo(bx+14,by+12);c.closePath();});
  p.shape('vio',.65,c=>c.ellipse(hx-96,hy-24,28,11,.18,0,TAU));p.shape('vio',.95,c=>c.ellipse(hx-96,hy-24,18,6,.18,0,TAU));p.shape('stone',.0,c=>c.ellipse(hx-96,hy-24,3,7,0,0,TAU));
  p.shape('vio',.7,c=>c.ellipse(hx-46,hy-30,12,5,.1,0,TAU));p.shape('vio',.9,c=>c.ellipse(hx-150,hy-20,7,3,.2,0,TAU));
  for(let k=0;k<5;k++)p.line('glow',.32+k*.06,6-k,c=>{c.moveTo(hx-226,hy+30);c.quadraticCurveTo(hx-300-k*20,hy+60+k*14,hx-380-k*30,hy+120+k*20);});
  p.rect('stone',.12,0,690,2400,40);return p;}
// mid cavern: strata wall packed with faceted crystal prisms, a shaded frozen ribcage, ice columns (ink)
function bakeMidCave9s4(){const p=Painter(2000,.38,4211),r=p.r,F=600;
  p.shape('dice',.16,c=>{c.moveTo(0,F);for(let x=0;x<=2000;x+=40)c.lineTo(x,430+Math.sin(x*.004)*50+((x*37)%29));c.lineTo(2000,F);c.closePath();});
  for(let k=0;k<6;k++)p.line('dice',k%2?.24:.1,2.5,c=>{for(let x=0;x<=2000;x+=40){const y=470+k*22+Math.sin(x*.005+k)*14;x?c.lineTo(x,y):c.moveTo(x,y);}});
  for(let i=0;i<8;i++)frostM(p,r()*2000,480+r()*80,50,-1.2+r()*.6,5,2.2,r()<.5?'vio':'ghost');
  // frozen ribcage of a huge past prey, carved bone shading under a skin of ice
  const sx=1150,sy=470;boneStroke(p,bz([sx-270,sy+40],[sx-90,sy-20],[sx+120,sy-24],[sx+290,sy+20],40),12,.5,77);
  for(let k=0;k<9;k++){const t=k/8,bx=lerp(sx-230,sx+250,t),by=sy+12-Math.sin(t*Math.PI)*30,L=140*(1-Math.abs(t-.45)*.9);boneStroke(p,bz([bx,by],[bx-30,by+L*.35],[bx-26,by+L*.75],[bx+12,by+L],16),7,.45,80+k);}
  for(let k=0;k<10;k++)vertebra(p,sx-240+k*54,sy+6-Math.sin(k/9*Math.PI)*28,16,.5);
  alphaDo(p,.5,()=>p.shape('dice',.3,c=>c.ellipse(sx,sy+60,340,112,0,0,TAU)));
  iceColumn(p,420,110,-20,F+20,.26,{glow:'vio'});iceColumn(p,1720,130,-20,F+20,.26,{glow:'ghost'});
  for(const[x,s,m,sd]of[[120,80,'vio',1],[300,110,'ghost',2],[620,60,'vio',3],[820,90,'glow',4],[1500,120,'vio',5],[1880,70,'ghost',6],[1980,56,'vio',7]])prismCluster(p,x,F-2,s,m,sd);
  iceCeiling(p,2000,24,96,.18,431);
  p.rect('dice',.18,0,F,2000,130);p.rect('dice',.5,0,F,2000,3);return p;}
// near lair (ink): ice ceiling, column, gouged cliff, carved prey skull, shaded ribs + spine, shed talon, nest, faceted crystals
function bakeNear9s4(){const p=Painter(2400,.16,4511),r=p.r,F=650;
  iceCeiling(p,2400,40,300,.14,452);
  iceColumn(p,140,240,-20,780,.16,{glow:'glow',waist:.5});
  p.shape('dice',.34,c=>{c.moveTo(1720,F+20);c.lineTo(1700,300);c.lineTo(1760,140);c.lineTo(1880,-20);c.lineTo(2400,-20);c.lineTo(2400,F+20);c.closePath();});
  p.shape('dice',.55,c=>{c.moveTo(1760,140);c.lineTo(1880,-20);c.lineTo(1940,-20);c.lineTo(1800,200);c.lineTo(1760,F+20);c.lineTo(1720,F+20);c.lineTo(1700,300);c.closePath();});
  for(let k=0;k<4;k++)gouge(p,1830+k*70,150+k*26,380-k*20,1.2,30);
  frostM(p,1760,520,80,-.3,6,3,'vio');frostM(p,2300,300,70,2.6,6,3,'ghost');
  // right cliff detail: strata, lit ice facets, ledges with icicles, embedded crystals + bones
  for(let k=0;k<7;k++){const y=60+k*84;p.line('dice',.2,3,c=>{c.moveTo(1730+(k%2)*20,y+40);for(let x=1760;x<=2400;x+=40)c.lineTo(x,y+Math.sin(x*.02+k)*10);});}
  for(let i=0;i<14;i++){const fx=1800+r()*580,fy=40+r()*540,s=20+r()*50;p.shape('dice',.42+r()*.12,c=>{c.moveTo(fx,fy);c.lineTo(fx+s*.8,fy+s*.2);c.lineTo(fx+s*.5,fy+s);c.lineTo(fx-s*.1,fy+s*.6);c.closePath();});p.line('dice',.7,1.5,c=>{c.moveTo(fx,fy);c.lineTo(fx+s*.8,fy+s*.2);});}
  for(const[lx,ly,lw]of[[1790,250,140],[1960,420,180],[2150,190,160],[2240,520,150]]){p.rect('dice',.5,lx,ly,lw,10);p.rect('snow',.7,lx,ly-3,lw,4);for(let x=lx+6;x<lx+lw-4;x+=9+r()*8){const L=10+r()*36;p.shape('ice',.72,c=>{c.moveTo(x-3,ly+10);c.lineTo(x+3,ly+10);c.lineTo(x,ly+10+L);c.closePath();});}}
  prismCluster(p,2050,422,60,'ghost',471);prismCluster(p,2290,522,50,'vio',472);
  for(let k=0;k<3;k++)boneStroke(p,lpts([1900+k*140,340+k*90],[1960+k*140,320+k*90],6),8,.6,480+k);
  skull9(p,760,F-26,140);
  // ribs arching over the floor (shaded, cracked) + the spine they hang from
  for(let k=0;k<6;k++){const bx=1040+k*95,H=330-Math.abs(k-2)*40;boneStroke(p,bz([bx,F+10],[bx-30,F-H*.6],[bx+80,F-H],[bx+140,F-H*.85],40),15-k,.85,200+k);
    alphaDo(p,.5,()=>p.shape('dice',.3,c=>c.ellipse(bx+10,F-10,40,26,0,0,TAU)));}
  for(let k=0;k<12;k++)vertebra(p,1000+k*55,F-2-Math.sin(k/11*Math.PI)*24,22,.82);
  // a shed talon of the creature
  {const tx=1660,ty=F;p.shape('bone',.36,c=>{c.moveTo(tx-70,ty);c.quadraticCurveTo(tx-40,ty-90,tx+40,ty-120);c.quadraticCurveTo(tx-6,ty-74,tx+10,ty);c.closePath();});p.shape('bone',.7,c=>{c.moveTo(tx-50,ty-10);c.quadraticCurveTo(tx-26,ty-80,tx+40,ty-120);c.quadraticCurveTo(tx-30,ty-70,tx-40,ty-8);c.closePath();});
    for(let k=1;k<5;k++)p.line('bone',.2,2,c=>{c.moveTo(tx-60+k*10,ty-k*18);c.lineTo(tx-30+k*12,ty-k*16-8);});}
  // shattered-ice nest hollow
  const nx=2120;p.shape('stone',.04,c=>c.ellipse(nx,F-6,170,34,0,0,TAU));
  for(let k=0;k<16;k++){const a=Math.PI+k/15*Math.PI,bx=nx+Math.cos(a)*170,by=F-6+Math.sin(a)*10,L=40+r()*90,tilt=(k-7.5)*.08;p.shape('ice',.3+r()*.3,c=>{c.moveTo(bx-12,by+8);c.lineTo(bx+12,by+8);c.lineTo(bx+Math.sin(tilt)*L+6,by-L);c.lineTo(bx+Math.sin(tilt)*L-4,by-L*.8);c.closePath();});}
  for(let k=0;k<4;k++)boneStroke(p,lpts([nx-90+k*50,F-12],[nx-60+k*50,F-20+(k%2)*8],6),7,.55,300+k);
  prismCluster(p,560,F+4,130,'vio',461);prismCluster(p,1500,F+4,100,'ghost',462);prismCluster(p,2350,F+4,90,'vio',463);
  frostM(p,240,600,70,-1.3,6,3,'glow');frostM(p,600,F,60,3.6,5,2.4,'vio');
  p.rect('dice',.14,0,F,2400,90);p.rect('dice',.5,0,F,2400,3);return p;}
// crystal glow pools (paint, same parallax as the near lair)
function paintCrystalGlow9s4(){const P=2400,c=cvs(P*K,PH),x=c.getContext('2d');x.globalCompositeOperation='lighter';
  for(const[m,y,R,col,a]of[[560,560,240,'150,110,255',.16],[1500,580,200,'90,240,180',.14],[2350,590,170,'150,110,255',.13],[140,420,180,'120,190,255',.08]]){const g=x.createRadialGradient(m*K,y*K,0,m*K,y*K,R*K);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(0,0,P*K,PH);}
  return c;}
// dark rock + ice mounds right behind the playfield (pixel)
function bakeBackbank9s4(){const p=Painter(1600,.25,4611),r=p.r;
  p.shape('dice',.12,c=>{c.moveTo(0,720);for(let x=0;x<=1600;x+=12)c.lineTo(x,632-Math.sin(x/1600*TAU*3)*18-Math.sin(x*.03)*6);c.lineTo(1600,720);c.closePath();});
  for(let i=0;i<20;i++){const x=r()*1600,s=10+r()*30;p.shape('dice',.2,c=>{c.moveTo(x,670);c.lineTo(x+s*.4,670-s*1.4);c.lineTo(x+s*.8,670);c.closePath();});}
  for(let i=0;i<14;i++){const x=r()*1600;p.circ(r()<.5?'vio':'ghost',.5,x,640+r()*30,1.5);}
  return p;}
// ---------- the playfield ----------
function bakeTiles9s4(){const cols=80,H=[];for(let i=0;i<cols;i++)H.push(0);const S=(a,b,v)=>{for(let i=a;i<=b;i++)H[i]=v;};
  S(4,6,1);S(10,11,1);H[12]=2;S(13,17,null);S(18,20,2);S(21,23,1);H[31]=1;S(32,33,3);S(34,35,2);S(36,41,null);S(42,44,1);S(49,52,1);S(53,55,2);S(56,58,4);S(59,60,2);S(61,64,null);S(65,68,1);
  const plats=[[4,6,236,'bone'],[13,17,292,'ibr'],[20,23,232,'bone'],[25,29,254,'low'],[36,41,276,'rib'],[38,40,196,'crys'],[44,47,246,'crys'],[61,64,292,'ibr'],[62,65,214,'bone'],[72,75,238,'crys']];
  const L=buildLevel({cols,y0:324,h:H,pal:'s4',seed:53,slopes:[[3,'su'],[7,'sd'],[48,'su'],[69,'sd']],plats}),x=L.x,P=TILEPAL.s4;
  for(const[a,b]of[[13,17],[36,41],[61,64]]){const g=x.createLinearGradient(0,318,0,360);g.addColorStop(0,'rgba(2,2,8,0)');g.addColorStop(1,'rgba(2,2,8,.94)');x.fillStyle=g;x.fillRect(a*TS,318,(b-a+1)*TS,42);}
  const halo=(X,Y,R,col)=>{for(let a=0;a<R*7;a++){const an=a/(R*7)*TAU,rr=R+(a%3);x.fillStyle=col;x.fillRect(Math.round(X+Math.cos(an)*rr),Math.round(Y+Math.sin(an)*rr),1,1);}};
  const B=P.BN;
  // rib arches under the rib-bone bridge: curved shaded ribs dropping into the chasm
  for(let k=0;k<6;k++){const X0=36*TS+6+k*16;for(let j=0;j<44;j++){const t=j/43,X=Math.round(X0+Math.sin(t*Math.PI*.85)*11),Y=287+j,f=1-t*.7;const sh=(c)=>c.map(q=>Math.round(q*f));pxR(x,P.OUT,X-2,Y,5,1);pxR(x,sh(B[3]),X-1,Y,1,1);pxR(x,sh(B[2]),X,Y,1,1);pxR(x,sh(B[1]),X+1,Y,1,1);}}
  // small crystals at the ends of crystal platforms (not on the walkway) + glow
  for(const[c0,c1,y,st]of plats){if(st!=='crys')continue;halo(((c0+c1+1)*TS)>>1,y+20,14,'rgba(150,110,255,.16)');}
  // floor crystal clusters with glow, stalagmites, scattered bones + a small skull, frozen puddles, claw scratches
  for(const[c,ci]of[[1,0],[27,1],[46,0],[57,1],[77,0]]){const X=c*TS+8,Y=324-(H[c]||0)*TS,C=P.CR[ci];for(const[dx,h]of[[-4,6],[-1,11],[2,8],[5,5]]){for(let j=0;j<h;j++){pxR(x,P.OUT,X+dx-1,Y-j-1,3,1);pxR(x,j===h-1?C[3]:dx<0?C[1]:C[2],X+dx,Y-j-1,1,1);}}halo(X,Y-6,10,ci?'rgba(90,240,180,.2)':'rgba(150,110,255,.2)');}
  for(const c of[9,22,52,66,74]){const X=c*TS+4,Y=324-(H[c]||0)*TS;for(let j=0;j<7;j++){const w=Math.max(1,3-(j>>1));pxR(x,P.OUT,X-1,Y-j-1,w+2,1);pxR(x,j>4?P.IC[3]:P.IC[1],X,Y-j-1,w,1);}}
  for(const[c,o]of[[8,2],[30,6],[45,3],[67,9],[71,1]]){const X=c*TS+o,Y=324-(H[c]||0)*TS-3;pxR(x,P.OUT,X-1,Y-1,12,4);pxR(x,B[3],X,Y,10,1);pxR(x,B[2],X,Y+1,10,1);pxR(x,P.OUT,X-2,Y-2,2,6);pxR(x,B[3],X-2,Y-1,1,4);pxR(x,P.OUT,X+10,Y-2,2,6);pxR(x,B[3],X+11,Y-1,1,4);}
  {const X=54*TS+4,Y=324-2*TS;for(let dy=-8;dy<=0;dy++)for(let dx=-7;dx<=9;dx++){const d=dx*dx/64+dy*dy/64;if(d>1)continue;pxR(x,d>.78?P.OUT:dx>2?B[4]:B[3],X+dx,Y+dy,1,1);}pxR(x,P.OUT,X-3,Y-5,3,3);pxR(x,'#b090ff',X-2,Y-4,1,1);pxR(x,P.OUT,X+3,Y-5,2,2);for(let k=0;k<4;k++)pxR(x,B[4],X+4+k*2,Y-1,1,2);}
  for(const[c,w]of[[24,30],[43,20],[70,26]]){const Y=324-(H[c]||0)*TS;pxR(x,P.IC[2],c*TS,Y+1,w,1);pxR(x,P.IC[3],c*TS+4,Y+1,6,1);}
  for(const c of[33,57]){const X=c*TS+3,Y=324-H[c]*TS+6;for(let k=0;k<3;k++)for(let j=0;j<12;j++)pxR(x,P.S[0],X+k*4+(j>>2),Y+j,1,1);}
  return L.c;}
// howling wind: snow + PIXEL ice shards (no more smooth vector shards over the pixel art)
let SH9=null,SHX9=null;
function initLair9(){initParticles();SH9=cvs(PC.width,PC.height);SHX9=SH9.getContext('2d');const r=rng(481);SHARDS=[];
  for(let i=0;i<70;i++)SHARDS.push({x:r()*SH9.width,y:r()*SH9.height,v:.6+r()*.8,s:1+(r()*3|0),a:r()*TAU,sp:(r()-.5)*6,ph:r()*6,c:r()<.25?'#c8a8ff':r()<.5?'#a0ffd8':'#dce8ff'});}
function drawLair9(dt){drawParticles(dt);const W=SH9.width,H=SH9.height;SHX9.clearRect(0,0,W,H);
  for(const s of SHARDS){s.x-=dt*(WIND*230*s.v+speed*.2);s.y+=dt*(Math.sin(time*1.6+s.ph)*50+14);s.a+=dt*s.sp;if(s.x<-6){s.x=W+6;s.y=Math.random()*H;}if(s.y>H+6)s.y=-6;if(s.y<-6)s.y=H;
    const X=Math.round(s.x),Y=Math.round(s.y),o=((s.a/(Math.PI/4))%4+4)%4|0,dx=[1,1,0,1][o],dy=[0,1,1,-1][o];SHX9.fillStyle=s.c;
    for(let k=-s.s;k<=s.s;k++)SHX9.fillRect(X+dx*k,Y+dy*k,1,1);SHX9.fillStyle='rgba(255,255,255,.9)';SHX9.fillRect(X,Y,1,1);}
  SHX9.fillStyle='rgba(170,190,240,.12)';for(let k=0;k<5;k++){const cx=((k*177-(time*WIND*140+cam*.27))%800+800)%800-80,cy=100+k*44+Math.sin(time+k)*14,R=40+k*7;for(let a=0;a<40;a++){const an=Math.PI*1.1+a/40*Math.PI*.8;SHX9.fillRect(Math.round(cx+Math.cos(an)*R),Math.round(cy+Math.sin(an)*R),2,1);}}
  ctx.drawImage(SH9,0,0,LW,LH);}
STAGES[3]={name:'Frost creature lair',wind:.8,snow:380,desc:'v9: vast ice caverns. Far stalactite curtains; the serpent-dragon coiled around a colossal ice pillar, forelegs gripping, head turned toward you with glowing eyes and frost breath; a strata wall of faceted crystals and a frozen ribcage; a carved prey skull, shaded ribs and spine, a shed talon, the nest; and a cave playfield (glassy ice over rock, bone-studded ledges, crystal platforms, stalactites, ice bridges, a rib-bone bridge, a crawl ledge).',layers(){
  addLayer('Cavern darkness + backlight',{mode:'paint',bake:paintCave9s4});
  addLayer('Far stalactite curtains + columns',{mode:'ink',bake:bakeFarCave9s4,par:.04});
  addLayer('THE SERPENT-DRAGON coiled on a colossal ice pillar',{mode:'ink',bake:bakeCreature9s4,par:.07});
  addLayer('Cavern mist (violet)',{mode:'paint',bake:paintCaveMist4});
  addLayer('Mid cavern: crystal strata wall, frozen ribcage',{mode:'ink',bake:bakeMidCave9s4,par:.24});
  addLayer('Frozen waterfalls',{mode:'paint',bake:paintFalls4,par:.24});
  addLayer('Low drift mist',{mode:'pixel',bake:()=>pxFog(620,60,.45,[50,46,110],1)});
  addLayer('Near lair: carved skull, ribs + spine, talon, nest, crystals',{mode:'ink',bake:bakeNear9s4,par:.7});
  addLayer('Crystal glow',{mode:'paint',bake:paintCrystalGlow9s4,par:.7});
  addLayer('Back rock + ice (behind playfield)',{mode:'pixel',bake:bakeBackbank9s4,par:.85});
  addLayer('Depth veil',{mode:'paint',bake:paintVeil9});
  addLayer('PLAYFIELD TILES: cave ice, bone ledges, crystals, ice bridges, rib bridge',{mode:'pixel',bake:()=>bakeTiles9s4(),par:1});
  addLayer('Howling wind, snow, pixel ice shards + player-size marker',{mode:'pixel',init:initLair9,draw:drawLair9});}};
