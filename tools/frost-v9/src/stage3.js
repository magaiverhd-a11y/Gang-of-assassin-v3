// ===== STAGE 3: RUINS OF THE FROZEN CIVILIZATION — colossal frozen halls deep in the ancient city =====
function alphaDo(p,a,fn){const cs=[p.main.getContext('2d'),p.glow.getContext('2d')];for(const c of cs){c.save();c.globalAlpha=a;}fn();for(const c of cs)c.restore();}
// far city: stepped temple-mountains and a giant dome, hazy, a few cold lights (paint)
function bakeFarCity3(){const p=Painter(1600,.72,301),r=p.r,B=470;
  const zig=(x,w,h,n)=>{for(let k=0;k<n;k++){const ww=w*(1-k/n*.7),hh=h/n;p.shape('stone',.32+k*.03,c=>c.rect(x-ww/2,B-hh*(k+1),ww,hh+1));p.rect('stone',.5,x,B-hh*(k+1),ww/2,hh);if(k%2)p.circ('glow',.6,x-ww*.25,B-hh*(k+.5),1.6);}};
  zig(260,300,230,6);zig(1150,380,300,7);zig(700,160,120,4);
  p.shape('stone',.34,c=>{c.moveTo(1440,B);c.lineTo(1440,B-140);c.quadraticCurveTo(1520,B-260,1600,B-140);c.lineTo(1600,B);c.closePath();});
  p.shape('stone',.5,c=>{c.moveTo(1520,B-200);c.quadraticCurveTo(1570,B-190,1600,B-140);c.lineTo(1600,B);c.lineTo(1540,B);c.closePath();});
  for(let i=0;i<9;i++){const x=r()*1600,h=60+r()*110;p.rect('stone',.3,x,B-h,14,h);p.rect('stone',.5,x+8,B-h,6,h);}
  p.rect('stone',.28,0,B-6,1600,250);return p;}
// one bay-repeating hall section of the ancient people: monolithic pillars, trapezoid gates, frieze, rune lamps
function hallInto(p){const r=p.r,F=660;
  p.rect('stone',.14,0,70,1920,F-70);
  for(let i=0;i<4;i++){const cx=240+i*480;
    // trapezoid gate into the next hall, glowing faintly far inside
    p.shape('stone',.03,c=>{c.moveTo(cx-110,F);c.lineTo(cx-72,F-330);c.lineTo(cx+72,F-330);c.lineTo(cx+110,F);c.closePath();});
    p.shape('glass',.22,c=>{c.moveTo(cx-60,F);c.lineTo(cx-40,F-200);c.lineTo(cx+40,F-200);c.lineTo(cx+60,F);c.closePath();});
    p.shape('glow',.35,c=>{c.moveTo(cx-20,F);c.lineTo(cx-14,F-90);c.lineTo(cx+14,F-90);c.lineTo(cx+20,F);c.closePath();});
    for(const[e,t]of[[0,.55],[14,.2]])p.line('stone',t,8,c=>{c.moveTo(cx-118-e,F);c.lineTo(cx-78-e,F-338-e);c.lineTo(cx+78+e,F-338-e);c.lineTo(cx+118+e,F);});
    p.rect('stone',.5,cx-110,F-380,220,34);p.rect('stone',.1,cx-110,F-346,220,6);for(let k=-2;k<=2;k++)p.circ('glow',.75,cx+k*36,F-363,3);
    // frieze: procession of the ancient people
    p.rect('stone',.24,cx-240,150,480,70);p.rect('stone',.62,cx-240,150,480,5);p.rect('stone',.08,cx-240,220,480,6);
    for(let k=0;k<9;k++){const fx=cx-210+k*52;p.shape('stone',.5,c=>{c.moveTo(fx-9,214);c.lineTo(fx-6,176);c.quadraticCurveTo(fx,164,fx+6,176);c.lineTo(fx+9,214);c.closePath();});p.rect('stone',.6,fx+10,166,2.5,48);}
    snowTop(p,cx-240,150,480,.85,false);}
  // monolithic pillars with stepped capitals
  for(let i=0;i<5;i++){const x=i*480-60;stone(p,x,70,120,F-70,.36,{rh:16});p.rect('stone',.6,x+84,70,36,F-70);
    for(let k=0;k<3;k++){p.rect('stone',.46+k*.08,x-14-k*12,230-k*26,148+k*24,26);snowTop(p,x-14-k*12,230-k*26,148+k*24,.85,false);}
    p.rect('stone',.4,x-24,F-60,168,60);snowTop(p,x-24,F-60,168,.9,false);
    // rune lamp bowl on the pillar
    p.shape('stone',.5,c=>{c.moveTo(x+30,420);c.lineTo(x+90,420);c.lineTo(x+78,440);c.lineTo(x+42,440);c.closePath();});
    p.shape('glow',.5,c=>{c.moveTo(x+48,420);c.quadraticCurveTo(x+50,402,x+58,388);c.quadraticCurveTo(x+60,404,x+66,396);c.quadraticCurveTo(x+70,408,x+72,420);c.closePath();});p.shape('glow',.85,c=>c.ellipse(x+60,412,5,7,0,0,TAU));
    for(let k=0;k<4;k++)p.line('glow',.6,3,c=>{c.moveTo(x+60,470+k*36);c.lineTo(x+60,494+k*36);c.moveTo(x+50,478+k*36);c.lineTo(x+70,486+k*36);});}
  // ceiling slab, broken in places
  p.rect('stone',.3,0,0,1920,74);p.rect('stone',.08,0,70,1920,8);
  for(const gx of[700,1580])p.erase(c=>{c.moveTo(gx-90,-10);c.lineTo(gx-80,30);c.lineTo(gx-40,60);c.lineTo(gx+10,80);c.lineTo(gx+70,56);c.lineTo(gx+100,20);c.lineTo(gx+110,-10);c.closePath();});
  stone(p,0,F,1920,60,.34,{rh:12});snowTop(p,0,F,1920,.88,false);}
function bakeHall3(s,ty,haze,seed){const p=Painter(1920*s,haze,seed);p.P=1920;p.xf(s,0,ty);hallInto(p);p.P=1920*s;return p;}
function paintHallMist3(){const a=paintMist(500,70,.6),b=paintMist(380,120,.35);a.getContext('2d').drawImage(b,0,0);return a;}
// ancient person statue (arms crossed over a sword, tall crown), optionally sealed in ice
function ancient(p,x,yb,h,t,iced,v=0,crown){const w=h*.24;
  stone(p,x-w*.9,yb-h*.12,w*1.8,h*.12,t,{rh:Math.max(5,h*.03)});p.rect('stone',t+.3,x-w*.95,yb-h*.125,w*1.9,Math.max(2,h*.012));
  const y0=yb-h*.12;
  p.shape('stone',t-.04,c=>{c.moveTo(x-w*.6,y0);c.lineTo(x-w*.5,y0-h*.5);c.lineTo(x-w*.62,y0-h*.66);c.quadraticCurveTo(x,y0-h*.74,x+w*.62,y0-h*.66);c.lineTo(x+w*.5,y0-h*.5);c.lineTo(x+w*.6,y0);c.closePath();});
  p.shape('stone',t+.2,c=>{c.moveTo(x+w*.1,y0-h*.71);c.quadraticCurveTo(x+w*.4,y0-h*.7,x+w*.62,y0-h*.66);c.lineTo(x+w*.5,y0-h*.5);c.lineTo(x+w*.6,y0);c.lineTo(x+w*.15,y0);c.closePath();});
  for(let k=1;k<5;k++)p.line('stone',t-.2,Math.max(1,h*.005),c=>{c.moveTo(x-w*.45+k*w*.2,y0-h*.4);c.lineTo(x-w*.55+k*w*.24,y0);});
  if(v===0){
  // crossed arms + sword point-down
  p.shape('stone',t+.12,c=>{c.moveTo(x-w*.5,y0-h*.56);c.lineTo(x+w*.3,y0-h*.42);c.lineTo(x+w*.36,y0-h*.36);c.lineTo(x-w*.46,y0-h*.48);c.closePath();});
  p.shape('stone',t+.05,c=>{c.moveTo(x+w*.5,y0-h*.56);c.lineTo(x-w*.3,y0-h*.42);c.lineTo(x-w*.36,y0-h*.36);c.lineTo(x+w*.46,y0-h*.48);c.closePath();});
  p.rect('metal',.5,x-w*.05,y0-h*.42,w*.1,h*.4);p.rect('metal',.45,x-w*.25,y0-h*.44,w*.5,Math.max(2,h*.015));p.circ('glow',.85,x,y0-h*.47,Math.max(1.5,h*.012));
  }else if(v===1){// one hand raises a tall rune staff
  p.shape('stone',t+.12,c=>{c.moveTo(x+w*.4,y0-h*.62);c.lineTo(x+w*.78,y0-h*.5);c.lineTo(x+w*.74,y0-h*.44);c.lineTo(x+w*.36,y0-h*.54);c.closePath();});
  p.rect('metal',.45,x+w*.72,y0-h*1.0,Math.max(2,w*.08),h*.98);p.circ('glow',.85,x+w*.76,y0-h*1.02,Math.max(2,h*.014));
  p.shape('stone',t+.05,c=>{c.moveTo(x-w*.45,y0-h*.6);c.lineTo(x-w*.1,y0-h*.4);c.lineTo(x-w*.16,y0-h*.36);c.lineTo(x-w*.5,y0-h*.52);c.closePath();});
  }else{// round rune shield held in front
  p.circ('stone',t+.08,x,y0-h*.4,w*.42);p.circ('stone',t+.3,x+w*.06,y0-h*.42,w*.3);p.circ('stone',t-.1,x,y0-h*.4,w*.12);rune(p,x,y0-h*.4,w*.09,2,Math.max(1.4,h*.006));}
  // head with tall crown, glowing eyes
  p.shape('stone',t,c=>c.ellipse(x,y0-h*.78,w*.22,h*.07,0,0,TAU));
  if(crown==='royal'||(v===0&&crown!=='spikes')){// v9: a compact royal crown (band + short points + jewels), no more antler spikes
  p.shape('stone',t+.1,c=>c.ellipse(x,y0-h*.835,w*.2,h*.03,0,Math.PI,TAU));
  p.rect('metal',.5,x-w*.25,y0-h*.86,w*.5,h*.04);p.rect('metal',.75,x-w*.25,y0-h*.86,w*.5,Math.max(1.5,h*.006));p.rect('metal',.2,x-w*.25,y0-h*.826,w*.5,Math.max(1.2,h*.005));
  for(let k=-2;k<=2;k++){const px=x+k*w*.11,ph=h*(k===0?.05:Math.abs(k)===1?.036:.026);p.shape('metal',.55,c=>{c.moveTo(px-w*.045,y0-h*.858);c.lineTo(px,y0-h*.858-ph);c.lineTo(px+w*.045,y0-h*.858);c.closePath();});p.circ(k===0?'warm':'glow',.85,px,y0-h*.86-ph,Math.max(1.4,h*.006));}
  for(let k=-2;k<=2;k++)p.circ(k%2?'glow':'warm',.75,x+k*w*.1,y0-h*.84,Math.max(1.2,h*.0045));
  }else if(v===0){
  p.shape('stone',t+.15,c=>{c.moveTo(x-w*.24,y0-h*.82);c.lineTo(x-w*.3,y0-h*.98);c.lineTo(x-w*.1,y0-h*.9);c.lineTo(x,y0-h*1.02);c.lineTo(x+w*.1,y0-h*.9);c.lineTo(x+w*.3,y0-h*.98);c.lineTo(x+w*.24,y0-h*.82);c.closePath();});
  }else if(v===1){p.shape('stone',t-.08,c=>{c.moveTo(x-w*.3,y0-h*.7);c.quadraticCurveTo(x-w*.34,y0-h*.9,x,y0-h*.92);c.quadraticCurveTo(x+w*.34,y0-h*.9,x+w*.3,y0-h*.7);c.lineTo(x+w*.2,y0-h*.76);c.quadraticCurveTo(x,y0-h*.86,x-w*.2,y0-h*.76);c.closePath();});}
  else{p.shape('stone',t+.1,c=>{c.moveTo(x-w*.24,y0-h*.8);c.quadraticCurveTo(x,y0-h*.92,x+w*.24,y0-h*.8);c.closePath();});for(const sd of[-1,1])p.shape('stone',t+.2,c=>{c.moveTo(x+sd*w*.2,y0-h*.84);c.quadraticCurveTo(x+sd*w*.5,y0-h*.9,x+sd*w*.42,y0-h*1.02);c.quadraticCurveTo(x+sd*w*.36,y0-h*.92,x+sd*w*.14,y0-h*.86);c.closePath();});}
  for(const sd of[-1,1])p.circ('glow',.85,x+sd*w*.08,y0-h*.785,Math.max(1.2,h*.006));
  snowTop(p,x-w*.6,y0-h*.67,w*.45,.85,false);snowTop(p,x-w*.9,yb-h*.12,w*1.8,.88,false);
  if(iced){const r=rng(x|0);alphaDo(p,.56,()=>p.shape('ice',.16,c=>{c.moveTo(x-w*.95,y0);c.lineTo(x-w*1.05,y0-h*.6);c.lineTo(x-w*.7,y0-h*1.05);c.lineTo(x+w*.2,y0-h*1.12);c.lineTo(x+w*.95,y0-h*.85);c.lineTo(x+w*1.05,y0-h*.3);c.lineTo(x+w*.9,y0);c.closePath();}));
    p.line('ice',.7,Math.max(1.5,h*.006),c=>{c.moveTo(x+w*.2,y0-h*1.12);c.lineTo(x+w*.95,y0-h*.85);c.lineTo(x+w*1.05,y0-h*.3);c.moveTo(x-w*.7,y0-h*1.05);c.lineTo(x+w*.2,y0-h*1.12);});
    p.line('ice',.5,Math.max(1,h*.004),c=>{c.moveTo(x-w*.2,y0-h*1.1);c.lineTo(x+w*.1,y0-h*.6);c.lineTo(x-w*.1,y0-h*.2);c.moveTo(x+w*.6,y0-h*.95);c.lineTo(x+w*.4,y0-h*.5);});
    for(let k=0;k<5;k++){const L=h*(.03+r()*.06),xx=x-w*.8+k*w*.4;p.shape('ice',.85,c=>{c.moveTo(xx-3,y0+2);c.lineTo(xx+3,y0+2);c.lineTo(xx,y0+2+L);c.closePath();});}}}
// frozen waterfall drawn as carved ice (darker, ribbed, few highlights) instead of flat cyan bars
function inkFall(p,x,y0,w,h,mat='ice'){const r=rng((x*3+y0)|0);
  p.shape(mat,.2,c=>{c.moveTo(x+w*.1,y0);c.lineTo(x+w*.9,y0);c.quadraticCurveTo(x+w*1.05,y0+h*.5,x+w*1.15,y0+h);c.lineTo(x-w*.15,y0+h);c.quadraticCurveTo(x-w*.05,y0+h*.5,x+w*.1,y0);c.closePath();});
  p.shape(mat,.36,c=>{c.moveTo(x+w*.55,y0);c.lineTo(x+w*.9,y0);c.quadraticCurveTo(x+w*1.05,y0+h*.5,x+w*1.15,y0+h);c.lineTo(x+w*.7,y0+h);c.quadraticCurveTo(x+w*.6,y0+h*.5,x+w*.55,y0);c.closePath();});
  for(let k=0;k<6;k++){const xx=x+w*(.15+k*.14),wob=(r()-.5)*w*.1;p.line(mat,k%2?.12:.46,Math.max(1.2,w*.03),c=>{c.moveTo(xx,y0+4);c.quadraticCurveTo(xx+wob,y0+h*.5,xx+(xx-x-w/2)*.3,y0+h-4);});}
  for(let yy=y0+h*.15;yy<y0+h;yy+=h*(.12+r()*.08))p.line(mat,.5,Math.max(1.2,w*.025),c=>{c.moveTo(x+w*.05,yy);c.quadraticCurveTo(x+w*.5,yy+h*.03,x+w*.95+ (yy-y0)/h*w*.15,yy);});
  p.line('glow',.45,Math.max(1.5,w*.03),c=>{c.moveTo(x+w*.72,y0+h*.1);c.quadraticCurveTo(x+w*.8,y0+h*.5,x+w*.9,y0+h*.85);});
  for(let xx=x-w*.1;xx<x+w*1.1;xx+=w*.12){const L=8+r()*22;p.shape(mat,.55,c=>{c.moveTo(xx-3,y0+h-2);c.lineTo(xx+3,y0+h-2);c.lineTo(xx,y0+h+L);c.closePath();});}
  p.shape(mat,.3,c=>c.ellipse(x+w/2,y0+h+6,w*.95,12,0,0,TAU));p.shape('snow',.7,c=>c.ellipse(x+w/2,y0+h+2,w*.6,4,0,0,TAU));}
// gallery of ice-sealed statues, frozen waterfalls pouring from a broken ceiling beam (ink)
function bakeGallery3(){const p=Painter(2000,.34,311),r=p.r,F=612;
  for(const[x,h,v]of[[220,300,1],[760,350,0],[1300,280,2],[1780,330,1]])ancient(p,x,F,h,.32,true,v);
  // broken ceiling beam with jagged gaps; waterfalls frozen mid-pour
  p.shape('stone',.26,c=>{c.moveTo(0,-10);c.lineTo(2000,-10);c.lineTo(2000,40);for(let x=2000;x>=0;x-=40)c.lineTo(x,40+((x*37)%23));c.closePath();});
  for(const[gx,gw]of[[490,60],[1040,80],[1560,50]]){p.erase(c=>{c.moveTo(gx-gw,-12);c.lineTo(gx-gw*.7,70);c.lineTo(gx+gw*.8,70);c.lineTo(gx+gw,-12);c.closePath();});
    inkFall(p,gx-gw*.45,40,gw*.9,F-60);}
  p.rect('stone',.3,0,F,2000,120);snowTop(p,0,F,2000,.85,false);return p;}
// frost spreading: branching glowing ice crystal lines
function frost(p,x,y,len,ang,d,lw){if(d<=0||len<4)return;const x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len;p.line('glow',.42+d*.06,lw,c=>{c.moveTo(x,y);c.lineTo(x2,y2);});
  const r=rng((x*13+y*7)|0);frost(p,x2,y2,len*.72,ang+(r()-.5)*.5,d-1,lw*.8);if(d>1){frost(p,lerp(x,x2,.5),lerp(y,y2,.5),len*.5,ang+.9,d-2,lw*.7);frost(p,lerp(x,x2,.6),lerp(y,y2,.6),len*.45,ang-.9,d-2,lw*.7);}}
function claws(p,x,y,L,ang,n,gap){for(let k=0;k<n;k++){const ox=-Math.sin(ang)*gap*k,oy=Math.cos(ang)*gap*k,x0=x+ox,y0=y+oy,x1=x0+Math.cos(ang)*L*(1-k*.06),y1=y0+Math.sin(ang)*L*(1-k*.06),nx=-Math.sin(ang)*24,ny=Math.cos(ang)*24;
  p.shape('stone',.02,c=>{c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2+nx,(y0+y1)/2+ny,x1,y1);c.quadraticCurveTo((x0+x1)/2-nx*.4,(y0+y1)/2-ny*.4,x0,y0);c.closePath();});
  p.line('stone',.8,3,c=>{c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2+nx*1.05,(y0+y1)/2+ny*1.05,x1,y1);});p.line('ice',.55,2,c=>{c.moveTo(lerp(x0,x1,.2),lerp(y0,y1,.2));c.quadraticCurveTo((x0+x1)/2+nx*.4,(y0+y1)/2+ny*.4,lerp(x0,x1,.8),lerp(y0,y1,.8));});
  frost(p,lerp(x0,x1,.3),lerp(y0,y1,.3),40,ang+1.7,4,2.4);frost(p,lerp(x0,x1,.7),lerp(y0,y1,.7),34,ang-1.5,4,2.2);}}
// the colossal frozen hall around the player (ink)
function bakeNear3(){const p=Painter(2400,.1,321),r=p.r,F=650;
  // giant frozen pillars (~16x player), off the top and bottom
  for(const px of[140,1360]){const w=210;stone(p,px,-60,w,820,.34,{rh:16});
    for(let k=0;k<5;k++){p.rect('stone',.22,px+14+k*40,-60,12,820);p.rect('stone',.62,px+26+k*40,-60,2.5,820);}
    p.shape('ice',.3,c=>{c.moveTo(px+w-30,-60);c.lineTo(px+w+28,120);c.lineTo(px+w+12,330);c.lineTo(px+w+34,520);c.lineTo(px+w,660);c.lineTo(px+w-40,660);c.closePath();});
    p.line('ice',.7,3,c=>{c.moveTo(px+w+20,130);c.lineTo(px+w+8,330);c.lineTo(px+w+26,510);});
    for(let i=0;i<8;i++){const xx=px+w-20+i*7,L=20+r()*60;p.shape('ice',.85,c=>{c.moveTo(xx-4,640);c.lineTo(xx+4,640);c.lineTo(xx,640-L);c.closePath();});}
    stone(p,px-34,F-90,w+68,140,.3,{rh:12});p.rect('stone',.7,px-34,F-90,w+68,5);snowTop(p,px-34,F-92,w+68,.9);
    // rune lamp brackets
    for(const sd of[-1,1]){const lx=sd<0?px-36:px+w+36,ly=330;p.rect('metal',.4,Math.min(lx,lx-sd*36),ly+20,36,6);p.shape('stone',.48,c=>{c.moveTo(lx-26,ly);c.lineTo(lx+26,ly);c.lineTo(lx+16,ly+24);c.lineTo(lx-16,ly+24);c.closePath();});
      p.shape('glow',.45,c=>{c.moveTo(lx-16,ly);c.quadraticCurveTo(lx-12,ly-24,lx-4,ly-44);c.quadraticCurveTo(lx,ly-26,lx+6,ly-34);c.quadraticCurveTo(lx+10,ly-16,lx+16,ly);c.closePath();});p.shape('glow',.85,c=>c.ellipse(lx,ly-8,5,9,0,0,TAU));}}
  // giant claw marks + frost spreading over the second pillar: the frost creature passed here
  claws(p,1300,190,420,1.08,4,56);
  // ceiling: massive slab with a carved frieze band, broken open in two places
  p.rect('stone',.3,0,-10,2400,96);p.rect('stone',.08,0,84,2400,8);
  p.rect('stone',.22,0,92,2400,64);p.rect('stone',.6,0,92,2400,4);p.rect('stone',.06,0,154,2400,8);
  for(let k=0;k<44;k++){const fx=20+k*54;if(fx>760&&fx<1120)continue;p.shape('stone',.48,c=>{c.moveTo(fx-10,152);c.lineTo(fx-7,112);c.quadraticCurveTo(fx,98,fx+7,112);c.lineTo(fx+10,152);c.closePath();});p.rect('stone',.58,fx+12,100,3,52);}
  // the frieze shows the frost creature: a long serpent-dragon coiling between the people
  p.line('stone',.55,10,c=>{c.moveTo(1780,140);c.bezierCurveTo(1840,96,1900,150,1960,118);c.bezierCurveTo(2020,90,2060,150,2130,112);});p.line('stone',.12,3,c=>{c.moveTo(1780,146);c.bezierCurveTo(1840,104,1900,156,1960,126);c.bezierCurveTo(2020,98,2060,156,2130,120);});
  p.shape('stone',.6,c=>{c.moveTo(2130,112);c.lineTo(2170,100);c.lineTo(2160,116);c.lineTo(2180,124);c.lineTo(2134,124);c.closePath();});p.circ('glow',.9,2158,110,2.5);
  for(const[gx,gw]of[[940,150],[2040,110]])p.erase(c=>{c.moveTo(gx-gw,-20);c.lineTo(gx-gw*.9,60);c.lineTo(gx-gw*.5,120);c.lineTo(gx-gw*.6,170);c.lineTo(gx,150);c.lineTo(gx+gw*.5,176);c.lineTo(gx+gw*.8,110);c.lineTo(gx+gw,-20);c.closePath();});
  snowTop(p,0,-8,2400,.85,false);
  for(let i=0;i<40;i++){const xx=r()*2400,L=14+r()*50;if(Math.abs(xx-940)<150||Math.abs(xx-2040)<110)continue;p.shape('ice',.8,c=>{c.moveTo(xx-4,160);c.lineTo(xx+4,160);c.lineTo(xx,160+L);c.closePath();});}
  // a colossal ice-sealed king (~10x player)
  ancient(p,1900,F+8,500,.3,true);
  // standing rune lamps on the floor
  for(const lx of[700,1110]){p.rect('stone',.36,lx-12,F-150,24,150);p.rect('stone',.6,lx+4,F-150,8,150);p.rect('stone',.5,lx-30,F-14,60,14);
    p.shape('stone',.5,c=>{c.moveTo(lx-34,F-160);c.lineTo(lx+34,F-160);c.lineTo(lx+20,F-136);c.lineTo(lx-20,F-136);c.closePath();});
    p.shape('glow',.45,c=>{c.moveTo(lx-20,F-160);c.quadraticCurveTo(lx-16,F-188,lx-6,F-214);c.quadraticCurveTo(lx,F-190,lx+8,F-200);c.quadraticCurveTo(lx+14,F-180,lx+20,F-160);c.closePath();});p.shape('glow',.85,c=>c.ellipse(lx,F-170,6,10,0,0,TAU));
    for(let k=0;k<3;k++)rune(p,lx,F-110+k*34,9,k);snowTop(p,lx-34,F-162,68,.85,false);}
  return p;}
// moonlight and blown snow pouring in through the broken ceiling (paint)
function paintShafts3(){const P=2400,c=cvs(P*K,PH),x=c.getContext('2d'),r=rng(331);x.globalCompositeOperation='lighter';
  for(const[m,w0]of[[940,150],[2040,110]]){for(const[o,a,w]of[[0,.14,1],[20,.07,1.5],[-30,.05,.7]]){const g=x.createLinearGradient(0,0,0,680*K);g.addColorStop(0,`rgba(150,200,255,${a})`);g.addColorStop(1,'rgba(120,170,255,0)');x.fillStyle=g;
      x.beginPath();x.moveTo((m-w0*.7+o)*K,0);x.lineTo((m+w0*.7+o)*K,0);x.lineTo((m+w0*w+o-90)*K,690*K);x.lineTo((m-w0*w+o-150)*K,690*K);x.closePath();x.fill();}
    soft(x,1.5*K,x=>{for(let i=0;i<90;i++){const t=r(),yy=30+t*620,xx=m+(r()-.5)*w0*1.2-t*120;brush(x,xx*K,yy*K,(xx-14-r()*20)*K,(yy+6)*K,(1+r()*1.6)*K,`rgba(220,236,255,${.12+r()*.25})`);}});
    const sg=x.createRadialGradient(m*K,650*K,0,m*K,650*K,180*K);sg.addColorStop(0,'rgba(140,180,240,.16)');sg.addColorStop(1,'rgba(140,180,240,0)');x.fillStyle=sg;x.fillRect(0,0,P*K,PH);}
  return c;}
// player floor (pixel): carved flagstones, drifts blown in through the gaps, rubble, a toppled rune lamp
function bakeFloor3(){const p=Painter(1280,0,341),r=p.r;stone(p,0,648,1280,80,.32,{rh:12,bw:3.2});p.rect('stone',.7,0,646,1280,3);
  for(let k=0;k<1280;k+=64)p.rect('stone',.14,k,650,2,70);
  for(const[x,w]of[[120,180],[760,240]]){p.shape('snow',.62,c=>{c.moveTo(x-w/2,652);c.quadraticCurveTo(x,610,x+w/2,652);c.closePath();});p.shape('snow',.85,c=>c.ellipse(x+w*.1,640,w*.25,5,0,0,TAU));}
  for(const x0 of[300,1050]){for(let i=0;i<6;i++){const x=x0+r()*160,s=8+r()*14;stone(p,x,646-s,s*1.7,s,.36,{rh:6});snowTop(p,x,646-s,s*1.7,.8,false);}}
  // toppled rune lamp
  xfDo(p,560,640,-.12,1,()=>{p.rect('stone',.34,0,-14,130,22);p.rect('stone',.55,0,-14,130,6);p.shape('stone',.48,c=>{c.moveTo(130,-26);c.lineTo(150,-30);c.lineTo(156,12);c.lineTo(132,8);c.closePath();});p.shape('glow',.55,c=>c.ellipse(150,-4,6,10,0,0,TAU));});
  for(let i=0;i<26;i++)p.rect('ice',.55+r()*.3,r()*1280,654+r()*30,3+r()*8,2);
  for(const x of[440,980])p.line('glow',.4,1.6,c=>{c.moveTo(x,660);c.lineTo(x+20,668);c.lineTo(x+14,680);c.lineTo(x+40,690);c.moveTo(x+20,668);c.lineTo(x+34,664);});
  return p;}
STAGES[2]={name:'Frozen civilization ruins',wind:.55,snow:260,desc:'Deep in the ancient city. Colossal frozen halls recede into the dark; ice-sealed statues of the old people, frozen waterfalls from a broken ceiling, rune lamps. Giant claw marks and spreading frost: the creature has been here.',layers(){
  addLayer('Night sky (seen through the ruins)',{mode:'paint',bake:paintSky});
  addLayer('Far city: stepped temples, giant dome',{mode:'ink',bake:bakeFarCity3,par:.04});
  addLayer('Far halls (deep in the city)',{mode:'ink',bake:()=>bakeHall3(.3,300,.62,351),par:.12});
  addLayer('Hall mist',{mode:'paint',bake:paintHallMist3});
  addLayer('Mid halls: pillars, gates, friezes, rune lamps',{mode:'ink',bake:()=>bakeHall3(.52,214,.36,352),par:.26});
  addLayer('Ice-sealed statues + frozen waterfalls',{mode:'ink',bake:bakeGallery3,par:.42});
  addLayer('Colossal hall: frozen pillars, claw marks, frieze, ice-sealed king',{mode:'ink',bake:bakeNear3,par:.65});
  addLayer('Moonlight + snow through the broken ceiling',{mode:'paint',bake:paintShafts3,par:.65});
  addLayer('Flagstone floor + blown-in drifts',{mode:'pixel',bake:bakeFloor3,par:1});
  addLayer('Blowing snow + player-size marker',{mode:'pixel',init:initParticles,draw:drawParticles});}};
