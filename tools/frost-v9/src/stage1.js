// transform helper: draw fn with translate/rotate/scale on both painter canvases
function xfDo(p,tx,ty,rot,sc,fn){const cs=[p.main.getContext('2d'),p.glow.getContext('2d')];for(const c of cs){c.save();c.translate(tx,ty);c.rotate(rot);c.scale(sc,sc);}fn();for(const c of cs)c.restore();}
// ===== STAGE 1: TUNDRA ARRIVAL — open icy plains, vast sky, far mountains, first hints of colossal ruins =====
function paintMountains1(){const P=1600,c=cvs(P*K,PH),x=c.getContext('2d'),r=rng(131);
  // a huge, far mountain wall: tall peaks but very hazy = miles away
  paintRange(x,ridgeLine(1600,21,330,250,6),600,{top:'#142046',base:'#18264c',lit:'rgba(70,92,146,A)',sh:'rgba(20,30,58,A)',snowL:'rgba(130,152,200,A)',snowS:'rgba(66,84,130,A)',gully:'rgba(14,20,44,.35)',fog:'rgba(30,46,88,.95)'},300,21,9000);
  const near=ridgeLine(1600,27,470,120,10);
  paintRange(x,near,600,{top:'#0c1430',base:'#0e1734',lit:'rgba(50,68,116,A)',sh:'rgba(8,12,30,A)',snowL:'rgba(146,168,214,A)',snowS:'rgba(52,66,112,A)',gully:'rgba(6,10,24,.55)',fog:'rgba(22,34,70,.9)'},430,27,8000);
  return c;}
// the first hints: colossal ruined towers on the horizon, tiny and hazy, with a few lit windows
function bakeFarRuins1(){const p=Painter(2400,.62,141),r=p.r,B=486;
  const towers=[[300,120,26],[352,200,34],[410,150,22],[1250,240,40],[1320,160,28],[1385,210,30],[2050,130,24]];
  for(const[x,h,w]of towers){stone(p,x-w/2,B-h,w,h,.4,{rh:5});
    p.erase(c=>{c.moveTo(x-w,B-h-30);c.lineTo(x-w,B-h+4+r()*10);c.lineTo(x-w*.2,B-h+r()*18);c.lineTo(x+w*.3,B-h+6+r()*8);c.lineTo(x+w,B-h+r()*14);c.lineTo(x+w,B-h-30);c.closePath();});
    for(let k=0;k<h/30;k++){const yy=B-h+20+k*28;if(r()<.5){p.shape('stone',.06,c=>archPath(c,x,yy+12,w*.3,14));}else lancet(p,x,yy+12,w*.25,12,1,.4);}
    snowTop(p,x-w/2,B-h+12,w*.5,.85,false);}
  // giant broken arch spanning between the central towers
  p.line('stone',.5,12,c=>{c.moveTo(1270,B-200);c.quadraticCurveTo(1300,B-300,1340,B-290);});p.line('stone',.12,3,c=>{c.moveTo(1272,B-194);c.quadraticCurveTo(1302,B-290,1338,B-282);});
  // a colossal statue far away, half buried
  p.shape('stone',.32,c=>{c.moveTo(1840,B);c.lineTo(1855,B-110);c.quadraticCurveTo(1870,B-150,1885,B-110);c.lineTo(1900,B);c.closePath();});p.circ('glow',.8,1872,B-118,2.2);
  p.rect('rock',.2,0,B-2,2400,40);return p;}
function paintHorizonMist1(){const a=paintMist(480,60,.7),b=paintMist(560,90,.45);a.getContext('2d').drawImage(b,0,0);return a;}
// mid tundra plain (pixel): rolling drifts, frozen ponds, rocks
function bakePlain1(){const p=Painter(1600,.3,151),r=p.r;
  const band=(y0,amp,t,f,ph)=>p.shape('snow',t,c=>{c.moveTo(0,720);for(let x=0;x<=1600;x+=8)c.lineTo(x,y0-Math.sin(x/1600*TAU*f+ph)*amp-Math.sin(x*.013+ph)*amp*.3);c.lineTo(1600,720);c.closePath();});
  band(490,8,.3,3,1);band(515,10,.38,2,2);
  for(let i=0;i<7;i++){const x=r()*1500+50,y=520+r()*40,w=60+r()*120;p.shape('ice',.45,c=>c.ellipse(x,y,w,6+r()*4,0,0,TAU));p.shape('ice',.8,c=>c.ellipse(x+w*.2,y-1,w*.4,1.5,0,0,TAU));}
  band(560,12,.45,4,3);for(let i=0;i<160;i++){const x=r()*1600,y=500+r()*110;p.rect('snow',r()<.5?.62:.22,x,y,10+r()*26,1.6);}
  for(let i=0;i<26;i++){const x=r()*1600,y=530+r()*60,s=4+r()*9;p.shape('rock',.25,c=>{c.moveTo(x,y);c.lineTo(x+s*.4,y-s);c.lineTo(x+s,y-s*.7);c.lineTo(x+s*1.3,y);c.closePath();});snowTop(p,x+s*.3,y-s,s*.6,.8,false);}
  // the empty middle: broken column stubs, a fallen ruin frame, dead trees, cracked glowing ponds
  for(const[x,h,w]of[[430,44,16],[470,22,14],[780,58,18],[1120,34,16],[1160,52,18],[1470,40,16]]){const yb=566+((x*7)%14);stone(p,x-w/2,yb-h,w,h,.36,{rh:7});
    snowTop(p,x-w/2,yb-h,w,.85,false);p.shape('snow',.6,c=>c.ellipse(x,yb,w*1.3,4,0,0,TAU));}
  {const x=640,yb=560;stone(p,x-40,yb-78,14,78,.34,{rh:7});stone(p,x+26,yb-60,14,60,.34,{rh:7});p.shape('stone',.42,c=>{c.moveTo(x-46,yb-80);c.lineTo(x+20,yb-86);c.lineTo(x+22,yb-74);c.lineTo(x-46,yb-70);c.closePath();});snowTop(p,x-46,yb-84,66,.88,true);
   p.shape('stone',.3,c=>{c.moveTo(x+30,yb);c.lineTo(x+60,yb-14);c.lineTo(x+86,yb-8);c.lineTo(x+70,yb+2);c.closePath();});p.line('glow',.6,1.6,c=>{c.moveTo(x-30,yb-60);c.lineTo(x-28,yb-40);});}
  for(const[x,h]of[[880,52],[1330,40],[300,34]]){const yb=572;p.line('pine',.25,3,c=>{c.moveTo(x,yb);c.lineTo(x+2,yb-h);});
    p.line('pine',.25,1.8,c=>{c.moveTo(x+1,yb-h*.6);c.lineTo(x+14,yb-h*.85);c.moveTo(x+1,yb-h*.4);c.lineTo(x-12,yb-h*.62);c.moveTo(x+2,yb-h*.85);c.lineTo(x-8,yb-h*1.05);c.moveTo(x+8,yb-h*.73);c.lineTo(x+12,yb-h*.95);});snowTop(p,x+2,yb-h*.6,12,.8,false);}
  for(const[x,y]of[[700,588],[1010,580]]){p.shape('ice',.5,c=>c.ellipse(x,y,90,7,0,0,TAU));p.line('glow',.45,1.4,c=>{c.moveTo(x-60,y);c.lineTo(x-20,y-2);c.lineTo(x+5,y+2);c.lineTo(x+50,y-1);c.moveTo(x-20,y-2);c.lineTo(x-10,y+4);});}
  band(600,10,.52,3,4);for(let i=0;i<60;i++){const x=r()*1600,y=605+r()*40;p.rect('snow',r()<.5?.7:.3,x,y,12+r()*30,1.6);}return p;}
// ancient waystones: a row of rune monoliths shrinking toward the horizon (ink)
function monolith(p,x,yb,h,t){const w=h*.32;p.shape('stone',t,c=>{c.moveTo(x-w/2,yb);c.lineTo(x-w*.42,yb-h);c.lineTo(x+w*.1,yb-h*1.08);c.lineTo(x+w*.42,yb-h*.98);c.lineTo(x+w/2,yb);c.closePath();});
  p.shape('stone',t+.22,c=>{c.moveTo(x+w*.1,yb-h*1.08);c.lineTo(x+w*.42,yb-h*.98);c.lineTo(x+w/2,yb);c.lineTo(x+w*.18,yb);c.closePath();});
  for(let k=0;k<5;k++){const yy=yb-h*.85+k*h*.15;p.line('glow',.6,Math.max(1.2,h*.02),c=>{c.moveTo(x-w*.2,yy);c.lineTo(x,yy-h*.04);c.lineTo(x+w*.12,yy+h*.03);});}
  p.line('stone',t-.3,Math.max(1,h*.012),c=>{c.moveTo(x-w*.3,yb-h*.6);c.lineTo(x-w*.1,yb-h*.4);c.lineTo(x-w*.25,yb-h*.2);});
  snowTop(p,x-w*.42,yb-h*1.02,w*.85,.9,h>60);p.shape('snow',.85,c=>c.ellipse(x,yb,w*.8,h*.05+2,0,0,TAU));}
function bakeWaystones1(){const p=Painter(1600,.18,161);
  [[120,520,26],[330,532,40],[600,548,62],[930,572,96],[1300,600,140]].forEach(([x,y,h],i)=>monolith(p,x,y,h,.42));return p;}
// colossal relics near the player: a giant rune pillar off the top, a fallen titan's helm, a giant sword (ink)
function bakeRelics1(){const p=Painter(2400,0,171),r=p.r;
  // giant rune pillar (runs off the top of the screen)
  const px=260,w=180;stone(p,px,-80,w,820,.42,{rh:14});for(let k=0;k<4;k++){p.rect('stone',.28,px+12+k*44,-80,14,820);p.rect('stone',.78,px+24+k*44,-80,2.5,820);}
  for(const yy of[90,360]){p.rect('stone',.75,px-12,yy,w+24,16);p.rect('stone',.1,px-12,yy+16,w+24,6);snowTop(p,px-12,yy,w+24,.9);}
  for(let k=0;k<6;k++)rune9(p,px+w/2,160+k*36,13,k,3.2);
  p.shape('ice',.6,c=>{c.moveTo(px+w,-80);c.lineTo(px+w+26,200);c.lineTo(px+w+10,420);c.lineTo(px+w,420);c.closePath();});
  for(let i=0;i<9;i++){const xx=px-8+i*24,L=20+r()*50;p.shape('ice',.85,c=>{c.moveTo(xx-4,382);c.lineTo(xx+4,382);c.lineTo(xx,382+L);c.closePath();});}
  stone(p,px-30,600,w+60,140,.36,{rh:12});snowTop(p,px-30,598,w+60,.92);
  // fallen titan helm, half buried and tilted (dwarfs the player ~5x)
  const hx=1150,hy=652;
  for(const sd of[-1,1]){p.shape('stone',sd<0?.3:.55,c=>{c.moveTo(hx+sd*150,hy-150);c.quadraticCurveTo(hx+sd*290,hy-170,hx+sd*300,hy-330);c.quadraticCurveTo(hx+sd*250,hy-220,hx+sd*140,hy-200);c.closePath();});
    p.line('stone',.15,2,c=>{for(let k=1;k<6;k++){const t=k/6;c.moveTo(hx+sd*(150+130*t),hy-150-25*t-60*t*t);c.lineTo(hx+sd*(140+100*t),hy-200+10*t-90*t*t);}});}
  p.shape('stone',.34,c=>{c.moveTo(hx-180,hy);c.quadraticCurveTo(hx-190,hy-230,hx,hy-250);c.quadraticCurveTo(hx+190,hy-230,hx+180,hy);c.closePath();});
  p.shape('stone',.55,c=>{c.moveTo(hx,hy-250);c.quadraticCurveTo(hx+190,hy-230,hx+180,hy);c.lineTo(hx+80,hy);c.quadraticCurveTo(hx+95,hy-190,hx,hy-250);c.closePath();});
  p.shape('stone',.7,c=>{c.moveTo(hx-14,hy-252);c.lineTo(hx,hy-300);c.lineTo(hx+14,hy-252);c.lineTo(hx+12,hy-60);c.lineTo(hx-12,hy-60);c.closePath();});
  p.rect('stone',.75,hx-180,hy-160,360,12);p.rect('stone',.12,hx-180,hy-148,360,5);
  for(let k=0;k<13;k++)p.circ('stone',.85,hx-168+k*28,hy-154,3);
  p.shape('stone',.03,c=>{c.moveTo(hx-150,hy-128);c.lineTo(hx-16,hy-128);c.lineTo(hx-16,hy-104);c.lineTo(hx-130,hy-96);c.closePath();c.moveTo(hx+16,hy-128);c.lineTo(hx+150,hy-128);c.lineTo(hx+130,hy-96);c.lineTo(hx+16,hy-104);c.closePath();});
  p.shape('glow',.55,c=>{c.ellipse(hx-78,hy-114,16,5,0,0,TAU);});
  p.rect('stone',.6,hx-10,hy-128,20,90);
  for(let k=0;k<4;k++)p.line('stone',.18,2,c=>{c.moveTo(hx-150+k*14,hy-30-k*26);c.quadraticCurveTo(hx-70,hy-50-k*30,hx-20,hy-50-k*32);});
  p.line('stone',.12,3,c=>{c.moveTo(hx+50,hy-240);c.lineTo(hx+80,hy-190);c.lineTo(hx+62,hy-150);c.lineTo(hx+100,hy-90);c.lineTo(hx+90,hy-40);});
  p.erase(c=>{c.moveTo(hx+120,hy-206);c.lineTo(hx+150,hy-190);c.lineTo(hx+140,hy-160);c.lineTo(hx+165,hy-120);c.lineTo(hx+190,hy-150);c.lineTo(hx+175,hy-215);c.closePath();});
  snowTop(p,hx-110,hy-238,220,.95);snowTop(p,hx-180,hy-162,360,.9);p.shape('snow',.8,c=>c.ellipse(hx,hy+4,250,26,0,0,TAU));
  // giant sword driven into the ground (~12x the player), notched, rune-etched, frosted
  const sx=1900,bw=46;xfDo(p,0,130,0,1,()=>{
  p.shape('metal',.32,c=>{c.moveTo(sx-bw,690);c.lineTo(sx-bw+4,160);c.lineTo(sx,150);c.lineTo(sx,690);c.closePath();});
  p.shape('metal',.72,c=>{c.moveTo(sx,150);c.lineTo(sx+bw-4,160);c.lineTo(sx+bw,690);c.lineTo(sx,690);c.closePath();});
  p.shape('metal',.12,c=>{c.moveTo(sx-8,175);c.lineTo(sx+8,175);c.lineTo(sx+6,640);c.lineTo(sx-6,640);c.closePath();});
  for(let k=0;k<9;k++)rune9(p,sx-2,222+k*46,10,k+1,2.6);
  for(const[y,d]of[[300,12],[420,8],[520,14]])p.erase(c=>{c.moveTo(sx+bw+2,y);c.lineTo(sx+bw-d,y+8);c.lineTo(sx+bw+2,y+18);c.closePath();});
  p.line('metal',.1,2,c=>{c.moveTo(sx-30,330);c.lineTo(sx-20,360);c.lineTo(sx-34,400);});
  p.shape('metal',.45,c=>{c.moveTo(sx-170,100);c.quadraticCurveTo(sx-150,140,sx-100,138);c.lineTo(sx+100,138);c.quadraticCurveTo(sx+150,140,sx+170,100);c.quadraticCurveTo(sx+150,160,sx+90,162);c.lineTo(sx-90,162);c.quadraticCurveTo(sx-150,160,sx-170,100);c.closePath();});
  p.shape('metal',.8,c=>{c.moveTo(sx-100,138);c.lineTo(sx+100,138);c.lineTo(sx+90,146);c.lineTo(sx-90,146);c.closePath();});
  p.circ('metal',.2,sx,150,20);p.circ('glow',.85,sx,150,12);
  p.rect('metal',.22,sx-16,62,32,78);for(let k=0;k<4;k++){p.rect('metal',.62,sx-16,68+k*17,32,5);p.rect('metal',.1,sx-16,73+k*17,32,2);}
  p.circ('metal',.3,sx,52,19);p.circ('metal',.7,sx+5,47,8);p.circ('glow',.8,sx,52,7);
  p.shape('ice',.7,c=>{c.moveTo(sx-bw+2,170);c.lineTo(sx-bw-14,320);c.lineTo(sx-bw+2,460);c.closePath();});
  for(let i=0;i<10;i++){const xx=sx-150+i*33,L=10+r()*34;p.shape('ice',.85,c=>{c.moveTo(xx-3,158);c.lineTo(xx+3,158);c.lineTo(xx,158+L);c.closePath();});}
  snowTop(p,sx-120,134,240,.92,false);p.shape('snow',.82,c=>c.ellipse(sx,564,110,18,0,0,TAU));});
  return p;}
// near ground where the player arrives (pixel): drifts, a signpost with a lantern, footprints
function bakeGround1(){const p=Painter(1280,0,181),r=p.r;
  p.shape('snow',.4,c=>{c.moveTo(0,720);for(let x=0;x<=1280;x+=10)c.lineTo(x,648-Math.sin(x/1280*TAU*2)*6-Math.sin(x*.03)*2);c.lineTo(1280,720);c.closePath();});
  p.shape('snow',.66,c=>{c.moveTo(0,660);for(let x=0;x<=1280;x+=10)c.lineTo(x,650-Math.sin(x/1280*TAU*2)*6-Math.sin(x*.03)*2);c.lineTo(1280,662);c.closePath();});
  for(let i=0;i<40;i++)p.rect('snow',.22,180+i*24+r()*4,672+(i%2)*6,6,2);
  for(let i=0;i<10;i++){const x=r()*1280,s=8+r()*16;if(x>300&&x<700)continue;p.shape('rock',.3,c=>{c.moveTo(x,690);c.lineTo(x+s*.3,690-s);c.lineTo(x+s,690-s*.8);c.lineTo(x+s*1.3,690);c.closePath();});snowTop(p,x+s*.3,690-s,s*.6,.85,false);}
  // wooden signpost + lantern
  const x0=860;p.rect('pine',.45,x0,560,8,100);p.rect('pine',.7,x0+6,560,2,100);p.rect('pine',.55,x0-30,575,70,14);p.rect('pine',.75,x0-30,575,70,3);
  p.line('metal',.5,2,c=>{c.moveTo(x0+30,590);c.lineTo(x0+30,604);});p.rect('metal',.3,x0+23,604,14,18);p.rect('warm',.9,x0+26,607,8,12);snowTop(p,x0-30,573,70,.9,false);
  for(let i=0;i<20;i++)p.rect('ice',.6+r()*.3,r()*1280,665+r()*30,3+r()*6,2);
  return p;}
STAGES.push({name:'Tundra arrival',wind:.35,snow:140,desc:'Open icy plains under a vast sky. Far, hazy mountains and the first colossal ruins on the horizon. Light snow, steady wind.',layers(){
  addLayer('Sky, moon, aurora',{mode:'paint',bake:paintSky});
  addLayer('Far mountain wall',{mode:'paint',bake:paintMountains1,par:.03});
  addLayer('Colossal ruins on the horizon',{mode:'ink',bake:bakeFarRuins1,par:.07});
  addLayer('Horizon mist',{mode:'paint',bake:paintHorizonMist1});
  addLayer('Tundra plain',{mode:'pixel',bake:bakePlain1,par:.22});
  addLayer('Rune waystones (row into distance)',{mode:'ink',bake:bakeWaystones1,par:.22});
  addLayer('Low drift mist',{mode:'pixel',bake:()=>pxFog(630,50,.5,[44,60,108],1)});
  addLayer('Colossal relics: rune pillar, titan helm, giant sword',{mode:'ink',bake:bakeRelics1,par:.6});
  addLayer('Arrival ground + lantern signpost',{mode:'pixel',bake:bakeGround1,par:1});
  addLayer('Snow, wind, birds + player-size marker',{mode:'pixel',init:initParticles,draw:drawParticles});}});
STAGES.push({name:'Deeper tundra'},{name:'Frozen civilization ruins'},{name:'Frost creature lair'},{name:'Frozen lake (boss)'});
