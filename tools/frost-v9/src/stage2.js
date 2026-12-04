// ===== STAGE 2: DEEPER TUNDRA — blizzard, giant half-buried monuments of the frozen civilization =====
// a carved glowing rune of the frozen civilization (stave + branches), variant k
function rune(p,x,y,h,k,lw){lw=lw||Math.max(1.6,h*.14);p.line('glow',.7,lw,c=>{c.moveTo(x,y-h);c.lineTo(x,y+h);const v=k%4;
  if(v===0){c.moveTo(x,y-h*.6);c.lineTo(x+h*.55,y-h);c.moveTo(x,y-h*.1);c.lineTo(x+h*.55,y-h*.5);}
  else if(v===1){c.moveTo(x,y-h);c.lineTo(x+h*.55,y-h*.4);c.lineTo(x,y);c.lineTo(x+h*.6,y+h);}
  else if(v===2){c.moveTo(x-h*.5,y-h*.5);c.lineTo(x+h*.5,y+h*.1);c.moveTo(x+h*.5,y-h*.5);c.lineTo(x-h*.5,y+h*.1);}
  else{c.moveTo(x,y-h*.3);c.lineTo(x-h*.5,y-h*.8);c.moveTo(x,y-h*.3);c.lineTo(x+h*.5,y-h*.8);}});}
// storm sky: the v7 sky smothered by heavy storm clouds, the moon only a diffuse glow
function paintSky2(){const c=paintSky(),x=c.getContext('2d'),r=rng(211);x.fillStyle='rgba(6,9,24,.72)';x.fillRect(0,0,PW,PH);
  {x.save();x.globalCompositeOperation='lighter';const hg=x.createRadialGradient(860*K,118*K,0,860*K,118*K,300*K);hg.addColorStop(0,'rgba(120,150,220,.32)');hg.addColorStop(.4,'rgba(80,110,190,.1)');hg.addColorStop(1,'rgba(60,90,170,0)');x.fillStyle=hg;x.fillRect(0,0,PW,PH);x.restore();}
  soft(x,10*K,x=>{for(let i=0;i<260;i++){const u=r()*1280,v=-20+Math.pow(r(),.8)*420,l=90+r()*260;x.fillStyle=`rgba(${r()<.3?'38,50,92':'10,15,34'},${.18+r()*.25})`;x.beginPath();x.ellipse(u*K,v*K,l*K,(14+r()*30)*K,(r()-.5)*.12,0,TAU);x.fill();}});
  soft(x,3*K,x=>{for(let i=0;i<220;i++){const u=r()*1280,v=r()*520,l=40+r()*160;brush(x,(u-l)*K,v*K,(u+l)*K,(v+6+(r()-.5)*8)*K,(2+r()*6)*K,`rgba(120,146,210,${.02+r()*.04})`);}});
  const g=x.createLinearGradient(0,0,0,PH);g.addColorStop(0,'rgba(8,12,30,.2)');g.addColorStop(.6,'rgba(34,48,92,.35)');g.addColorStop(1,'rgba(44,60,108,.55)');x.fillStyle=g;x.fillRect(0,0,PW,PH);
  return c;}
function paintMountains2(){const P=1600,c=cvs(P*K,PH),x=c.getContext('2d');
  paintRange(x,ridgeLine(1600,37,360,210,7),600,{top:'#1c2a54',base:'#22305a',lit:'rgba(80,100,150,A)',sh:'rgba(30,42,76,A)',snowL:'rgba(120,140,190,A)',snowS:'rgba(70,88,134,A)',gully:'rgba(20,28,56,.25)',fog:'rgba(40,56,100,.98)'},330,37,6000);
  const g=x.createLinearGradient(0,150*K,0,560*K);g.addColorStop(0,'rgba(40,56,100,.25)');g.addColorStop(1,'rgba(44,60,106,.8)');x.fillStyle=g;x.fillRect(0,0,P*K,PH);return c;}
// colossal robed statue (ink), standing; h = full height
function robed(p,x,yb,h,t,arm){const w=h*.26;
  p.shape('stone',t,c=>{c.moveTo(x-w*.75,yb);c.lineTo(x-w*.5,yb-h*.55);c.lineTo(x-w*.62,yb-h*.74);c.quadraticCurveTo(x-w*.3,yb-h*.82,x-w*.18,yb-h*.84);c.lineTo(x+w*.18,yb-h*.84);c.quadraticCurveTo(x+w*.3,yb-h*.82,x+w*.62,yb-h*.74);c.lineTo(x+w*.5,yb-h*.55);c.lineTo(x+w*.75,yb);c.closePath();});
  p.shape('stone',t+.2,c=>{c.moveTo(x+w*.05,yb-h*.84);c.lineTo(x+w*.18,yb-h*.84);c.quadraticCurveTo(x+w*.3,yb-h*.82,x+w*.62,yb-h*.74);c.lineTo(x+w*.5,yb-h*.55);c.lineTo(x+w*.75,yb);c.lineTo(x+w*.2,yb);c.closePath();});
  for(let k=1;k<6;k++)p.line('stone',t-.2,Math.max(1,h*.006),c=>{c.moveTo(x-w*.5+k*w*.18,yb-h*.6);c.lineTo(x-w*.7+k*w*.26,yb);});
  // hooded head
  p.shape('stone',t-.05,c=>{c.moveTo(x-w*.26,yb-h*.83);c.quadraticCurveTo(x-w*.3,yb-h*1.0,x,yb-h);c.quadraticCurveTo(x+w*.3,yb-h*1.0,x+w*.26,yb-h*.83);c.closePath();});
  p.shape('stone',.04,c=>c.ellipse(x,yb-h*.9,w*.14,h*.045,0,0,TAU));
  p.circ('glow',.9,x-w*.06,yb-h*.9,Math.max(1.5,h*.007));p.circ('glow',.9,x+w*.06,yb-h*.9,Math.max(1.5,h*.007));
  if(arm){p.shape('stone',t+.1,c=>{c.moveTo(x+w*.5,yb-h*.74);c.lineTo(x+w*.95,yb-h*.95);c.lineTo(x+w*1.02,yb-h*.9);c.lineTo(x+w*.56,yb-h*.62);c.closePath();});
    p.line('metal',.35,Math.max(2,h*.012),c=>{c.moveTo(x+w*1.0,yb-h*1.2);c.lineTo(x+w*.98,yb-h*.2);});p.circ('glow',.85,x+w,yb-h*1.22,Math.max(2,h*.014));}
  snowTop(p,x-w*.62,yb-h*.75,w*.4,.85,false);snowTop(p,x+w*.22,yb-h*.75,w*.4,.85,false);snowTop(p,x-w*.2,yb-h*.985,w*.4,.85,false);
  p.shape('snow',.6,c=>{c.moveTo(x-w*1.6,yb+4);c.quadraticCurveTo(x-w*.5,yb-h*.22,x+w*.2,yb-h*.18);c.quadraticCurveTo(x+w*1.1,yb-h*.12,x+w*1.8,yb+4);c.closePath();});}
function bakeFarStatues2(){const p=Painter(2400,.62,221),B=520;
  robed(p,420,B,330,.38,true);robed(p,1300,B,420,.36,false);robed(p,2050,B,280,.38,true);
  // toppled colonnade line between them
  for(let i=0;i<7;i++){const x=640+i*70,h=60+((i*37)%50);stone(p,x,B-h,18,h,.36,{rh:6});p.erase(c=>{c.moveTo(x-4,B-h-20);c.lineTo(x-4,B-h+8);c.lineTo(x+22,B-h+((i*13)%14));c.lineTo(x+22,B-h-20);c.closePath();});snowTop(p,x,B-h+8,18,.8,false);}
  p.rect('rock',.2,0,B-4,2400,60);return p;}
// blizzard haze that swallows the far layers
function paintHaze2(){const c=cvs(PW,PH),x=c.getContext('2d'),r=rng(231);
  const g=x.createLinearGradient(0,0,0,PH);g.addColorStop(0,'rgba(40,56,100,.12)');g.addColorStop(.45,'rgba(34,48,90,.4)');g.addColorStop(.72,'rgba(38,52,96,.46)');g.addColorStop(1,'rgba(40,56,100,.15)');x.fillStyle=g;x.fillRect(0,0,PW,PH);
  soft(x,5*K,x=>{for(let i=0;i<420;i++){const u=r()*1280,v=200+r()*400,l=80+r()*240;brush(x,(u-l)*K,v*K,(u+l)*K,(v-8-r()*14)*K,(6+r()*18)*K,`rgba(90,112,170,${.03+r()*.04})`);}});return c;}
// mid band (pixel): deep drifts with toppled columns and drums
function fallenColumn(p,x,y,L,R,ang,t){xfDo(p,x,y,ang,1,()=>{p.rect('stone',t,0,-R,L,R*2);p.rect('stone',t+.22,0,-R,L,R*.55);p.rect('stone',t-.18,0,R*.5,L,R*.5);
  for(let k=1;k<4;k++)p.rect('stone',t-.12,0,-R+k*R*.5,L,Math.max(1,R*.08));for(let k=1;k<L/(R*1.6);k++)p.rect('stone',t-.25,k*R*1.6,-R,Math.max(1.2,R*.08),R*2);
  p.shape('stone',t+.08,c=>{c.moveTo(L,-R*1.4);c.lineTo(L+R*.9,-R*1.4);c.lineTo(L+R*.9,R*1.4);c.lineTo(L,R*1.4);c.closePath();});
  p.erase(c=>{c.moveTo(-2,-R-2);c.lineTo(R*.8,-R-2);c.lineTo(R*.3,0);c.lineTo(R*.9,R+2);c.lineTo(-2,R+2);c.closePath();});
  snowTop(p,R,-R,L-R,.85,false);});}
function bakeDrifts2(){const p=Painter(1600,.32,241),r=p.r;
  const band=(y0,amp,t,f,ph)=>p.shape('snow',t,c=>{c.moveTo(0,720);for(let x=0;x<=1600;x+=8)c.lineTo(x,y0-Math.sin(x/1600*TAU*f+ph)*amp-Math.sin(x*.011+ph)*amp*.35);c.lineTo(1600,720);c.closePath();});
  band(500,14,.32,3,1);
  fallenColumn(p,180,520,220,18,-.08,.4);fallenColumn(p,980,532,300,22,.05,.38);
  for(const[x,R]of[[560,20],[620,15],[1400,24]]){p.shape('stone',.36,c=>c.ellipse(x,540,R*1.2,R,0,0,TAU));p.shape('stone',.6,c=>c.ellipse(x+R*.3,540-R*.2,R*.6,R*.6,0,0,TAU));p.shape('stone',.1,c=>c.ellipse(x,540,R*.25,R*.22,0,0,TAU));snowTop(p,x-R,540-R+2,R*2,.85,false);}
  for(const[x,h]of[[760,110],[1250,80]]){stone(p,x-16,548-h,32,h,.36,{rh:8});for(let k=0;k<3;k++)p.rect('stone',.15,x-10+k*9,548-h,2,h);p.erase(c=>{c.moveTo(x-20,548-h-30);c.lineTo(x-20,548-h+12);c.lineTo(x+4,548-h);c.lineTo(x+20,548-h+16);c.lineTo(x+20,548-h-30);c.closePath();});snowTop(p,x-16,548-h+14,32,.85,true);}
  band(552,16,.42,2,2);for(let i=0;i<140;i++){const x=r()*1600,y=520+r()*90;p.rect('snow',r()<.5?.62:.24,x,y,14+r()*34,1.6);}
  band(600,12,.5,4,3);return p;}
// giant carved faces jutting from the drifts (ink). Local face: 0,0 = centre, s = half height
function carvedFace(p,cx,cy,s,rot,t,o={}){xfDo(p,cx,cy,rot,1,()=>{const w=s*.78;
  p.shape('stone',t,c=>{c.moveTo(-w,-s*.75);c.quadraticCurveTo(-w*1.05,s*.3,-w*.55,s*.85);c.quadraticCurveTo(0,s*1.12,w*.55,s*.85);c.quadraticCurveTo(w*1.05,s*.3,w,-s*.75);c.quadraticCurveTo(0,-s*1.1,-w,-s*.75);c.closePath();});
  p.shape('stone',t+.22,c=>{c.moveTo(w*.05,-s*.98);c.quadraticCurveTo(w*.6,-s*.95,w,-s*.75);c.quadraticCurveTo(w*1.05,s*.3,w*.55,s*.85);c.quadraticCurveTo(w*.3,s*.98,w*.1,s);c.closePath();});
  // crown band with runes
  p.rect('stone',t+.3,-w*1.02,-s*.78,w*2.04,s*.14);p.rect('stone',t-.2,-w*1.02,-s*.64,w*2.04,s*.03);
  for(let k=-3;k<=3;k++)rune(p,k*w*.27,-s*.71,s*.05,k+3,Math.max(1.4,s*.014));
  if(o.crown)for(let k=-2;k<=2;k++)p.shape('stone',t+.18,c=>{const xx=k*w*.42;c.moveTo(xx-s*.1,-s*.78);c.lineTo(xx,-s*1.12);c.lineTo(xx+s*.1,-s*.78);c.closePath();});
  // brow, sockets, eyes
  p.shape('stone',t+.35,c=>{c.moveTo(-w*.85,-s*.36);c.quadraticCurveTo(-w*.4,-s*.5,0,-s*.36);c.quadraticCurveTo(w*.4,-s*.5,w*.85,-s*.36);c.lineTo(w*.85,-s*.3);c.quadraticCurveTo(0,-s*.38,-w*.85,-s*.3);c.closePath();});
  for(const sd of[-1,1]){p.shape('stone',.04,c=>c.ellipse(sd*w*.42,-s*.2,w*.26,s*.11,0,0,TAU));
    if(o.closed)p.line('glow',.6,Math.max(1.5,s*.02),c=>{c.moveTo(sd*w*.42-w*.18,-s*.2);c.quadraticCurveTo(sd*w*.42,-s*.15,sd*w*.42+w*.18,-s*.2);});
    else p.shape('glow',.8,c=>c.ellipse(sd*w*.42,-s*.2,w*.08,s*.04,0,0,TAU));}
  // nose
  p.shape('stone',t+.4,c=>{c.moveTo(-w*.05,-s*.32);c.lineTo(w*.12,-s*.32);c.lineTo(w*.2,s*.18);c.lineTo(-w*.14,s*.2);c.closePath();});
  p.shape('stone',t-.15,c=>{c.moveTo(-w*.05,-s*.32);c.lineTo(-w*.14,s*.2);c.lineTo(-w*.22,s*.17);c.closePath();});
  p.shape('stone',.05,c=>{c.ellipse(-w*.08,s*.2,w*.05,s*.025,0,0,TAU);c.ellipse(w*.12,s*.2,w*.05,s*.025,0,0,TAU);});
  // mouth + carved beard
  p.line('stone',.04,Math.max(2,s*.03),c=>{c.moveTo(-w*.3,s*.42);c.quadraticCurveTo(0,s*.38,w*.3,s*.42);});
  for(let k=-4;k<=4;k++)p.line('stone',t-.15,Math.max(1.2,s*.02),c=>{c.moveTo(k*w*.12,s*.52);c.quadraticCurveTo(k*w*.13,s*.75,k*w*.1,s*.98);});
  // damage: cracks, a broken chunk
  p.line('stone',.05,Math.max(1.5,s*.015),c=>{c.moveTo(w*.62,-s*.86);c.lineTo(w*.52,-s*.7);c.lineTo(w*.66,-s*.58);c.lineTo(w*.58,-s*.46);});
  p.erase(c=>{c.moveTo(-w*1.1,-s*1.2);c.lineTo(-w*.3,-s*1.2);c.lineTo(-w*.5,-s*.86);c.lineTo(-w*.8,-s*.92);c.lineTo(-w*.95,-s*.6);c.lineTo(-w*1.1,-s*.55);c.closePath();});
  if(!o.nosnow){snowTop(p,-w*.15,-s*.93,w*.55,.92,false);snowTop(p,-w*.8,-s*.43,w*.7,.88,false);snowTop(p,w*.12,-s*.43,w*.68,.88,false);snowTop(p,-w*.06,-s*.34,w*.2,.9,false);}});}
function bakeFaces2(){const p=Painter(2000,.16,251);
  carvedFace(p,520,560,150,-.18,.32,{closed:true});p.shape('snow',.62,c=>{c.moveTo(250,640);c.quadraticCurveTo(420,560,560,600);c.quadraticCurveTo(700,560,820,640);c.closePath();});
  carvedFace(p,1500,520,120,.5,.32,{crown:true});p.shape('snow',.62,c=>{c.moveTo(1300,640);c.quadraticCurveTo(1440,540,1560,580);c.quadraticCurveTo(1680,570,1760,640);c.closePath();});
  p.rect('snow',.55,0,612,2000,60);return p;}
// moving blizzard gusts (paint), drawn scrolling with the wind
function paintGusts2(){const P=1600,c=cvs(P*K,PH),x=c.getContext('2d'),r=rng(261);
  soft(x,4*K,x=>{for(let i=0;i<300;i++){const u=r()*P,v=260+r()*460,l=60+r()*260,a=(v>480?.045:.025)+r()*.04;for(const o of[-P,0,P])brush(x,(u+o-l)*K,v*K,(u+o+l)*K,(v+10+(r()-.5)*10)*K,(3+r()*16)*K,`rgba(150,176,226,${a})`);}});
  const g=x.createLinearGradient(0,520*K,0,PH);g.addColorStop(0,'rgba(80,100,150,0)');g.addColorStop(1,'rgba(60,78,126,.3)');x.fillStyle=g;x.fillRect(0,0,P*K,PH);return c;}
function drawGusts(l){const img=l.img,Pd=img.width*l.scale;
  for(const[sp,dy,al]of[[1,0,1],[1.7,40,.7]]){let x=-(cam*.9+time*WIND*520*sp)*1.5;x=((x%Pd)+Pd)%Pd-Pd;ctx.globalAlpha=al;for(;x<LW;x+=Pd)ctx.drawImage(img,Math.round(x),dy,Math.ceil(Pd)+1,LH);}ctx.globalAlpha=1;
  // whiteout pulse: every few seconds the blizzard swallows the view, then clears
  const wp=Math.pow(Math.max(0,Math.sin(time*.45)*.6+Math.sin(time*1.3+1)*.4),6);if(wp>.01){ctx.fillStyle=`rgba(150,172,218,${(wp*.42).toFixed(3)})`;ctx.fillRect(0,0,LW,LH);}}
// near colossal monuments (ink): a giant stone hand reaching out of the snow, a leaning toppled column, a fallen colossus head
function finger(p,x0,y0,x1,y1,w,t){const a=Math.atan2(y1-y0,x1-x0),nx=-Math.sin(a)*w/2,ny=Math.cos(a)*w/2;
  p.shape('stone',t,c=>{c.moveTo(x0+nx,y0+ny);c.lineTo(x1+nx,y1+ny);c.arc(x1,y1,w/2,a+Math.PI/2,a-Math.PI/2,true);c.lineTo(x0-nx,y0-ny);c.closePath();});
  p.line('stone',t+.28,w*.22,c=>{c.moveTo(x0+nx*.55,y0+ny*.55);c.lineTo(x1+nx*.55,y1+ny*.55);});
  for(const f of[.4,.7])p.line('stone',t-.25,Math.max(1.5,w*.06),c=>{const xx=lerp(x0,x1,f),yy=lerp(y0,y1,f);c.moveTo(xx-nx*.8,yy-ny*.8);c.lineTo(xx+nx*.8,yy+ny*.8);});}
function bakeMonuments2(){const p=Painter(2600,.16,271),r=p.r;
  // giant hand (~8x player): palm up, fingers curled toward the sky
  const hx=380,hb=690;
  p.shape('stone',0.26,c=>{c.moveTo(hx-120,hb);c.lineTo(hx-140,hb-200);c.quadraticCurveTo(hx-120,hb-300,hx-20,hb-310);c.quadraticCurveTo(hx+110,hb-300,hx+120,hb-200);c.lineTo(hx+110,hb);c.closePath();});
  p.shape('stone',0.48,c=>{c.moveTo(hx+20,hb-308);c.quadraticCurveTo(hx+110,hb-300,hx+120,hb-200);c.lineTo(hx+110,hb);c.lineTo(hx+40,hb);c.closePath();});
  finger(p,hx-110,hb-280,hx-160,hb-430,46,.28);finger(p,hx-50,hb-305,hx-70,hb-520,50,.3);finger(p,hx+15,hb-308,hx+20,hb-540,50,.34);finger(p,hx+80,hb-295,hx+120,hb-480,44,.38);
  finger(p,hx+115,hb-200,hx+200,hb-300,48,.4);
  p.rect('metal',.4,hx-14,hb-470,72,22);p.rect('metal',.75,hx-14,hb-470,72,5);p.shape('glow',.85,c=>c.ellipse(hx+22,hb-459,12,8,0,0,TAU));
  p.line('stone',.1,3,c=>{c.moveTo(hx-60,hb-240);c.lineTo(hx-20,hb-180);c.lineTo(hx-50,hb-120);c.lineTo(hx,hb-60);});
  for(const[x,y,w]of[[hx-180,hb-440,44],[hx-96,hb-528,48],[hx-6,hb-548,50],[hx+96,hb-490,44],[hx+178,hb-318,40]])snowTop(p,x,y,w,.92,true);
  p.shape('snow',.82,c=>{c.moveTo(hx-300,hb+30);c.quadraticCurveTo(hx-150,hb-90,hx,hb-60);c.quadraticCurveTo(hx+160,hb-80,hx+320,hb+30);c.closePath();});
  // toppled column leaning diagonally, running off the top (~15x player)
  xfDo(p,1180,700,-1.18,1,()=>{const L=900,R=70;p.rect('stone',0.26,0,-R,L,R*2);p.rect('stone',0.50,0,-R,L,R*.5);p.rect('stone',0.06,0,R*.55,L,R*.45);
    for(let k=1;k<6;k++)p.rect('stone',0.12,0,-R+k*R/3,L,3);for(let k=1;k<6;k++){p.rect('stone',0.04,k*150,-R,5,R*2);p.rect('stone',0.62,k*150+5,-R,2,R*2);}
    p.erase(c=>{c.moveTo(380,-R-4);c.lineTo(420,-R-4);c.lineTo(395,-R+30);c.closePath();});
    for(let k=0;k<6;k++)rune(p,200+k*42,0,16,k);});
  snowTop(p,1100,640,180,.9,false);
  // a toppled drum at its base
  p.shape('stone',0.24,c=>c.ellipse(1350,660,70,44,0,0,TAU));p.shape('stone',0.52,c=>c.ellipse(1372,650,40,32,0,0,TAU));p.shape('stone',0.04,c=>c.ellipse(1372,650,12,10,0,0,TAU));snowTop(p,1290,618,110,.9,false);
  // fallen colossus head (~10x player), lying on its side, cropped by the bottom
  carvedFace(p,2060,520,240,-.42,.3,{closed:false});
  p.shape('snow',.84,c=>{c.moveTo(1700,740);c.quadraticCurveTo(1880,610,2080,668);c.quadraticCurveTo(2260,630,2420,740);c.closePath();});
  return p;}
// near ground (pixel): deep wind-cut drifts, a buried capital, a torn banner pole
function bakeGround2(){const p=Painter(1280,0,281),r=p.r;
  p.shape('snow',.3,c=>{c.moveTo(0,720);for(let x=0;x<=1280;x+=10)c.lineTo(x,646-Math.sin(x/1280*TAU*3)*10-Math.sin(x*.04)*3);c.lineTo(1280,720);c.closePath();});
  p.shape('snow',.56,c=>{c.moveTo(0,664);for(let x=0;x<=1280;x+=10)c.lineTo(x,648-Math.sin(x/1280*TAU*3)*10-Math.sin(x*.04)*3);c.lineTo(1280,666);c.closePath();});
  for(let i=0;i<70;i++)p.rect('snow',r()<.5?.5:.18,r()*1280,666+r()*44,14+r()*30,2);
  // buried capital
  const cx=960;stone(p,cx-70,612,140,28,.4,{rh:7});p.shape('stone',.5,c=>{c.moveTo(cx-90,612);c.quadraticCurveTo(cx-104,596,cx-86,590);c.lineTo(cx+86,590);c.quadraticCurveTo(cx+104,596,cx+90,612);c.closePath();});
  for(const sd of[-1,1])p.shape('stone',.25,c=>c.arc(cx+sd*84,600,9,0,TAU));snowTop(p,cx-92,590,184,.9,true);
  // torn banner on a leaning pole, whipped by the wind
  const bx=180;p.line('pine',.4,5,c=>{c.moveTo(bx,670);c.lineTo(bx+24,520);});p.rect('metal',.5,bx+18,520,14,6);
  p.shape('roof',.3,c=>{c.moveTo(bx+24,528);c.lineTo(bx+110,520);c.lineTo(bx+90,536);c.lineTo(bx+120,546);c.lineTo(bx+70,552);c.lineTo(bx+84,566);c.lineTo(bx+21,560);c.closePath();});
  p.shape('roof',.12,c=>{c.moveTo(bx+21,560);c.lineTo(bx+84,566);c.lineTo(bx+50,570);c.closePath();});
  for(let i=0;i<9;i++){const x=r()*1280,s=8+r()*14;if(x>280&&x<560)continue;p.shape('rock',.3,c=>{c.moveTo(x,694);c.lineTo(x+s*.3,694-s);c.lineTo(x+s,694-s*.8);c.lineTo(x+s*1.3,694);c.closePath();});snowTop(p,x+s*.3,694-s,s*.6,.85,false);}
  return p;}
STAGES[1]={name:'Deeper tundra',wind:.95,snow:480,desc:'A howling blizzard. Snow haze swallows the far statues; giant half-buried monuments of the frozen civilization jut from the drifts: a stone hand, toppled columns, carved faces.',layers(){
  addLayer('Storm sky (moon hidden)',{mode:'paint',bake:paintSky2});
  addLayer('Far mountains in the storm',{mode:'paint',bake:paintMountains2,par:.03});
  addLayer('Colossal robed statues in the haze',{mode:'ink',bake:bakeFarStatues2,par:.08});
  addLayer('Blizzard haze',{mode:'paint',bake:paintHaze2});
  addLayer('Drifts + toppled columns',{mode:'pixel',bake:bakeDrifts2,par:.25});
  addLayer('Giant carved faces in the drifts',{mode:'ink',bake:bakeFaces2,par:.42});
  addLayer('Moving blizzard gusts',{mode:'paint',bake:paintGusts2,draw(){drawGusts(this);}});
  addLayer('Near monuments: stone hand, leaning column, fallen head',{mode:'ink',bake:bakeMonuments2,par:.72});
  addLayer('Deep drifts + torn banner',{mode:'pixel',bake:bakeGround2,par:1});
  addLayer('Heavy snow, wind streaks + player-size marker',{mode:'pixel',init:initParticles,draw:drawParticles});}};
