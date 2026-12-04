// ===== Frostwarden composition (v3 layout), drawn through the style painter. Units: 1280x720 view. =====
function archPath(c,cx,yb,w,h){const hw=w/2,sp=yb-h+hw*1.15;c.moveTo(cx-hw,yb);c.lineTo(cx-hw,sp);
  c.quadraticCurveTo(cx-hw,yb-h+hw*.18,cx,yb-h);c.quadraticCurveTo(cx+hw,yb-h+hw*.18,cx+hw,sp);c.lineTo(cx+hw,yb);c.closePath();}
function archLine(c,cx,yb,w,h){const hw=w/2,sp=yb-h+hw*1.15;c.moveTo(cx-hw,yb);c.lineTo(cx-hw,sp);
  c.quadraticCurveTo(cx-hw,yb-h+hw*.18,cx,yb-h);c.quadraticCurveTo(cx+hw,yb-h+hw*.18,cx+hw,sp);c.lineTo(cx+hw,yb);}
// masonry block; light comes from the moon (upper right)
function stone(p,x,y,w,h,t,o={}){const D=p.D,r=rng((x*7.1+y*13.3+w)|0),rh=o.rh||D.rh,m=o.mat||'stone';
  p.clip(c=>c.rect(x,y,w,h));
  if(!D.blocks){p.bandsH(m,x,y,w,h,t-.12,t+.1);if(D.sparse)for(let i=0;i<w*h/2500;i++){const bx=x+r()*w,by=y+Math.floor(r()*h/rh)*rh,bw2=rh*(1.5+r()*2);p.rect(m,t+(r()<.5?-.2:.2),bx,by,bw2,rh*.8);}}
  else{let row=0;for(let yy=y;yy<y+h;yy+=rh,row++){const bw=rh*(o.bw||2.3);let xx=x-(row&1?bw*.5:0)-r()*bw*.3;
    while(xx<x+w){const ww=bw*(.75+r()*.5),sh=-.12+.24*clamp((xx+ww/2-x)/w);const tb=t+sh+(r()-.5)*D.var;
      p.rect(m,tb,xx,yy,ww,rh);if(D.hi)p.rect(m,tb+.16,xx+PX,yy+PX,ww-2*PX,PX*D.hi);
      if(D.mortar)p.rect(m,t-(D.mt||.26),xx,yy,PX*D.mortar,rh);xx+=ww;}
    if(D.mortar)p.rect(m,t-(D.mt||.26),x,yy,w,PX*D.mortar);}}
  if(D.cracks&&w>40&&h>40)for(let i=0;i<w*h/9000;i++){let cx=x+r()*w,cy=y+r()*h;p.line(m,t-.3,PX,c=>{c.moveTo(cx,cy);for(let k=0;k<4;k++){cx+=(r()-.5)*14;cy+=r()*12;c.lineTo(cx,cy);}});}
  // edge shading: left side in shadow, right rim lit
  const sw=clamp(w*.06,PX*2,12),rw=clamp(w*.04,PX*2,6);p.rect(m,t-.24,x,y,sw,h);p.rect(m,t+.3,x+w-rw,y,rw,h);
  p.unclip();}
function snowTop(p,x,y,w,t=.92,ic=true){const r=rng((x*3+y)|0);
  p.shape('snow',t,c=>{c.moveTo(x-2,y+2);let xx=x-2;while(xx<x+w+2){const s=6+r()*10;c.quadraticCurveTo(xx+s/2,y-3-r()*3,Math.min(x+w+2,xx+s),y-1);xx+=s;}c.lineTo(x+w+2,y+3);c.lineTo(x-2,y+3);c.closePath();});
  p.rect('snow',t-.3,x-1,y+2,w+2,PX*1.2);
  if(ic)for(let xx=x+3;xx<x+w-3;xx+=5+r()*9){const L=4+r()*(r()<.2?22:10);p.shape('ice',.75,c=>{c.moveTo(xx-1.6,y+3);c.lineTo(xx+1.6,y+3);c.lineTo(xx,y+3+L);c.closePath();});}}
function lancet(p,cx,yb,w,h,lit=1,t=.35){p.shape('stone',t-.28,c=>archPath(c,cx,yb+2,w+6,h+5));
  p.shape(lit?'glow':'glass',lit?.55*lit+.25:.4,c=>archPath(c,cx,yb,w,h));
  if(w>9){p.rect('metal',.15,cx-PX*.6,yb-h*.8,PX*1.4,h*.8);p.rect('metal',.15,cx-w/2,yb-h*.45,w,PX*1.2);}
  if(lit&&w>7)p.shape('glow',1,c=>archPath(c,cx+w*.18,yb-h*.08,w*.22,h*.6));
  p.rect('snow',.85,cx-w/2-3,yb+1,w+6,2.5);}
function rose(p,cx,cy,R){p.circ('stone',.12,cx,cy,R+7);p.line('stone',.8,3,c=>c.arc(cx,cy,R+5,0,TAU));p.circ('glow',.6,cx,cy,R);
  for(let i=0;i<12;i++){const a=i*TAU/12;p.line('metal',.12,2.2,c=>{c.moveTo(cx+Math.cos(a)*R*.3,cy+Math.sin(a)*R*.3);c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);});
    p.circ('glow',.95,cx+Math.cos(a+.26)*R*.68,cy+Math.sin(a+.26)*R*.68,R*.12);}
  p.line('metal',.12,2.2,c=>c.arc(cx,cy,R*.3,0,TAU));p.circ('warm',.7,cx,cy,R*.18);snowTop(p,cx-R*.7,cy-R-6,R*1.4,.9,false);}
function spire(p,cx,yb,w,h,t=.4){const r=rng((cx*5+yb)|0),D=p.D;
  p.shape('roof',t-.16,c=>{c.moveTo(cx-w/2,yb);c.lineTo(cx,yb-h);c.lineTo(cx,yb);c.closePath();});
  p.shape('roof',t+.2,c=>{c.moveTo(cx,yb-h);c.lineTo(cx+w/2,yb);c.lineTo(cx,yb);c.closePath();});
  if(D.blocks)for(let y=yb-D.rh*.9;y>yb-h+8;y-=D.rh*.9){const f=(yb-y)/h,hw=w/2*(1-f);p.rect('roof',t-.32,cx-hw,y,hw*2,PX*Math.max(1,D.mortar||1));}
  // snow streaks on the lit side
  for(let i=0;i<h/18;i++){const f=.15+r()*.75,hw=w/2*(1-f),y=yb-h*f;p.rect('snow',.8,cx+hw*.2,y,hw*.6*r()+PX,PX*1.5);}
  // crockets
  for(let f=.15;f<.92;f+=Math.max(.1,9/h)){const hw=w/2*(1-f),y=yb-h*f,s=Math.max(2.5,w*.07);
    p.shape('roof',t+.3,c=>{c.moveTo(cx+hw,y);c.lineTo(cx+hw+s,y-s*.4);c.lineTo(cx+hw,y-s);c.closePath();});
    p.shape('roof',t-.3,c=>{c.moveTo(cx-hw,y);c.lineTo(cx-hw-s,y-s*.4);c.lineTo(cx-hw,y-s);c.closePath();});}
  p.line('metal',.5,1.6,c=>{c.moveTo(cx,yb-h);c.lineTo(cx,yb-h-14);c.moveTo(cx-4,yb-h-9);c.lineTo(cx+4,yb-h-9);});
  p.circ('glow',.9,cx,yb-h-15,1.8);
  snowTop(p,cx-w/2-2,yb-2,w+4,.9);}
function battlements(p,x,y,w,t){const n=Math.max(2,Math.round(w/11));const mw=w/n;
  p.rect('stone',t-.25,x-3,y,w+6,6);p.rect('stone',t+.15,x-3,y,w+6,PX*1.5);
  for(let i=0;i<n;i+=2){p.rect('stone',t,x+i*mw,y-9,mw,9);snowTop(p,x+i*mw,y-9,mw,.92,false);}
  for(let i=0;i<w;i+=7)p.rect('stone',t-.35,x+i,y+6,4,4);}
function tower(p,cx,yTop,yBot,w,o={}){const t=o.t||.42;stone(p,cx-w/2,yTop,w,yBot-yTop,t);
  p.rect('stone',t+.2,cx-w/2-3,yTop+18,w+6,4);p.rect('stone',t-.3,cx-w/2-3,yTop+22,w+6,2);
  const n=Math.floor((yBot-yTop-50)/56);for(let i=0;i<n;i++){const yy=yTop+60+i*56;lancet(p,cx,yy+30,Math.min(16,w*.2),30,(i+o.s|0)%3?1:0,t);}
  if(o.spire!==false){battlements(p,cx-w/2,yTop,w,t);spire(p,cx,yTop-8,w*.84,o.sh||w*1.5,t);}else battlements(p,cx-w/2,yTop,w,t);
  if(o.turret){const tx=cx+w/2,ty=yTop+40;stone(p,tx-6,ty,16,46,t);spire(p,tx+2,ty,22,44,t);}}
function buttress(p,x,yTop,yBot,w,t){stone(p,x,yTop+20,w,yBot-yTop-20,t);stone(p,x-4,yTop+(yBot-yTop)*.55,w+8,(yBot-yTop)*.45,t-.05);
  p.shape('stone',t+.2,c=>{c.moveTo(x-4,yTop+(yBot-yTop)*.55);c.lineTo(x+w/2,yTop+(yBot-yTop)*.5);c.lineTo(x+w+4,yTop+(yBot-yTop)*.55);c.closePath();});
  spire(p,x+w/2,yTop+22,w*.8,40,t);}
function pine(p,x,yb,h,m='pine',t=.4,snow=.75){const tiers=5;for(let i=0;i<tiers;i++){const f=i/tiers,ww=h*.42*(1-f*.75),y0=yb-h*f*.85,y1=y0-h*.32;
  p.shape(m,t-.18,c=>{c.moveTo(x-ww/2,y0);c.lineTo(x,y1);c.lineTo(x+ww/2,y0);c.closePath();});
  p.shape(m,t+.15,c=>{c.moveTo(x,y1);c.lineTo(x+ww/2,y0);c.lineTo(x+ww*.12,y0-2);c.closePath();});
  if(snow&&h>20)p.shape('snow',m==='fg'?snow*.55:snow,c=>{c.moveTo(x-ww*.08,y1+h*.06);c.lineTo(x,y1);c.lineTo(x+ww*.3,y0-h*.1);c.lineTo(x+ww*.1,y0-h*.09);c.closePath();});}
  p.rect(m,t-.3,x-h*.03,yb-h*.08,h*.06,h*.1);}
function waterfall(p,x,y0,w,h){const r=rng(x|0);p.bandsH('ice',x,y0,w,h,.35,.8);
  for(let i=0;i<w/2.5;i++){const xx=x+r()*w,yy=y0+r()*h*.3;p.rect('ice',r()<.5?.95:.25,xx,yy,PX*1.4,h*(.3+r()*.7)-(yy-y0));}
  p.shape('glow',.7,c=>{c.rect(x+w*.55,y0,PX*2,h);});
  for(let xx=x;xx<x+w;xx+=4){const L=6+r()*16;p.shape('ice',.9,c=>{c.moveTo(xx,y0+h-2);c.lineTo(xx+4,y0+h-2);c.lineTo(xx+2,y0+h+L);c.closePath();});}
  p.shape('ice',.6,c=>c.ellipse(x+w/2,y0+h+8,w*.9,10,0,0,TAU));p.shape('snow',.95,c=>c.ellipse(x+w/2,y0+h+4,w*.7,4,0,0,TAU));}

// ---------- LAYER 2: clouds ----------
function bakeClouds(){const p=Painter(1600,.35,21),r=p.r;
  for(let i=0;i<9;i++){const cx=r()*1600,cy=150+r()*170,len=160+r()*260,rr=14+r()*16;p.wrap(()=>{
    const puffs=[];for(let x=-len/2;x<len/2;x+=rr*.9)puffs.push([cx+x,cy-Math.abs(Math.sin(x/len*3.1+1))*rr*.9*(1-Math.abs(x)/len*1.4),rr*(.7+r()*.6)*(1-Math.abs(x)/len)]);
    p.clip(c=>c.rect(cx-len,cy-200,len*2,200+rr*.4));
    puffs.forEach(([x,y,s])=>p.circ('cloud',.32,x,y,s+3));puffs.forEach(([x,y,s])=>p.circ('cloud',.58,x+s*.25,y-s*.2,s*.8));puffs.forEach(([x,y,s])=>p.circ('cloud',.85,x+s*.4,y-s*.42,s*.42));
    p.unclip();});}
  return p;}
// ---------- LAYER 3: far ridges with watchtowers ----------
function ridgeLine(P,seed,base,amp,n){const r=rng(seed),pk=[];for(let i=0;i<n;i++)pk.push([i*P/n+r()*P/n*.6,base-amp*(.45+r()*.55),.55+r()*.6]);
  const ys=[];for(let x=0;x<=P;x+=2){let y=1e9;for(const[px,ph,s]of pk){let d=Math.abs(x-px);d=Math.min(d,P-d);y=Math.min(y,ph+d*s);}
    y+=Math.sin(x*.07+seed)*3+Math.sin(x*.21)*1.5;ys.push(Math.min(y,base+60));}return{ys,pk};}
function drawRange(p,{ys,pk},yb,t,snowLine,seed){const P=p.P,r=rng(seed);
  p.shape('rock',t,c=>{c.moveTo(0,yb);ys.forEach((y,i)=>c.lineTo(i*2,y));c.lineTo(P,yb);c.closePath();});
  // lit (right-facing) faces; stepped on whole output pixels so pixel styles get no column stripes
  const st=ST.pixel?PX:2,yAt=x=>{const f=x/2,i=Math.min(ys.length-2,Math.floor(f));return lerp(ys[i],ys[i+1],f-i);},sl=x=>yAt(Math.min(P,x+18))-yAt(Math.max(0,x-18));
  for(let x=0;x<P;x+=st){const y=yAt(x);if(sl(x)>3){const dep=40+30*Math.sin(x*.025+seed);p.rect('rock',t+.22,x,y,st+.01,dep);p.rect('rock',t+.12,x,y+dep,st+.01,dep*.6);}}
  // gullies / ribs
  for(const[px,ph]of pk)for(let g=0;g<5;g++){let x=px+(r()-.5)*40,y=ph+8+r()*10;p.line('rock',t-.2,1.3,c=>{c.moveTo(x,y);for(let k=0;k<6;k++){x+=(r()-.3)*10;y+=10+r()*8;c.lineTo(x,y);}});}
  // snow caps
  for(let x=0;x<P;x+=st){const y=yAt(x);if(y<snowLine){const dep=(snowLine-y)*.55+6+Math.sin(x*.055)*5+Math.sin(x*.021)*6;p.rect('snow',sl(x)>3?.9:.5,x,y-1,st+.01,Math.max(2,dep));}}}
function watchtower(p,x,y,t){stone(p,x-6,y-34,12,40,t,{rh:6});battlements(p,x-6,y-34,12,t);spire(p,x,y-40,11,22,t);p.circ('warm',.8,x+1,y-20,1.8);p.shape('glow',.6,c=>c.ellipse(x+1,y-20,6,6,0,0,TAU));}
function bakeRidges(){const p=Painter(1600,.45,31);
  const far=ridgeLine(1600,5,330,190,9);drawRange(p,far,560,.42,250,5);
  const near=ridgeLine(1600,9,420,170,7);
  p.haze=.2;drawRange(p,near,560,.3,330,9);
  near.pk.forEach(([px,ph],i)=>{if(i%2===0){const yy=near.ys[Math.round(((px%1600)+1600)%1600/2)];watchtower(p,px,yy+2,.4);}});
  const r=rng(77);for(let i=0;i<120;i++){const x=r()*1600,yb=470+r()*40;pine(p,x,yb,14+r()*14,'pine',.35,.55);}
  p.rect('rock',.18,0,505,1600,60);
  for(let i=0;i<70;i++){const x=r()*1600;pine(p,x,512+r()*10,16+r()*10,'pine',.25,.5);}
  return p;}
// ---------- LAYER 4: citadel skyline ----------
function bakeCitadel(){return citadelInto(Painter(2400,ST.citHaze||.26,41));}
function citadelInto(p){const r=p.r,B=500;
  // cliff
  p.shape('rock',.3,c=>{c.moveTo(0,720);let x=0;c.lineTo(0,B);while(x<2400){x+=20+r()*40;c.lineTo(x,B-6+r()*16);}c.lineTo(2400,B);c.lineTo(2400,720);c.closePath();});
  for(let i=0;i<90;i++){const x=r()*2400,y=B+10+r()*200,s=10+r()*26;p.shape('rock',r()<.5?.5:.18,c=>{c.moveTo(x,y);c.lineTo(x+s,y+s*.3);c.lineTo(x+s*.6,y+s);c.closePath();});}
  for(let i=0;i<40;i++){const x=r()*2400,y=B+20+r()*190;p.rect('snow',.7,x,y,14+r()*30,2.5);}
  // keep (tall)
  tower(p,300,150,B,96,{sh:150,turret:1,s:1});
  // great hall
  stone(p,380,300,300,B-300,.42);
  p.shape('roof',.26,c=>{c.moveTo(372,302);c.lineTo(530,215);c.lineTo(530,302);c.closePath();});p.shape('roof',.58,c=>{c.moveTo(530,215);c.lineTo(688,302);c.lineTo(530,302);c.closePath();});
  p.clip(c=>{c.moveTo(372,302);c.lineTo(530,215);c.lineTo(688,302);c.closePath();});for(let y=230;y<300;y+=p.D.rh)p.rect('roof',.15,372,y,316,PX);p.unclip();
  snowTop(p,372,300,316,.9);for(let x=400;x<670;x+=36)p.shape('roof',.45,c=>{c.moveTo(x,300);c.lineTo(x+9,282);c.lineTo(x+18,300);c.closePath();});
  rose(p,530,370,38);for(const x of[420,465,595,640])lancet(p,x,470,14,56,1,.42);
  for(const x of[380,676])buttress(p,x-10,300,B,20,.42);
  // clock tower
  tower(p,800,190,B,80,{sh:120,s:2});p.circ('stone',.15,800,262,27);p.circ('glow',.45,800,262,23);
  for(let i=0;i<12;i++){const a=i*TAU/12;p.rect('metal',.1,800+Math.cos(a)*19-1,262+Math.sin(a)*19-1,2.4,2.4);}
  p.line('metal',.1,2.4,c=>{c.moveTo(800,262);c.lineTo(812,256);c.moveTo(800,262);c.lineTo(797,246);});
  // skybridge
  stone(p,840,330,240,26,.45);snowTop(p,840,330,240);for(let x=850;x<1070;x+=44){p.shape('stone',.12,c=>archPath(c,x+20,372,34,40));}
  p.rect('stone',.3,840,356,240,16);for(let x=852;x<1070;x+=44)p.erase(c=>archPath(c,x+20,372,30,34));
  tower(p,1110,250,B,86,{sh:130,s:0});
  // frozen waterfall from the cliff
  waterfall(p,1175,B-10,70,200);
  // abbey ruins
  stone(p,1320,380,260,B-380,.38);p.erase(c=>{c.moveTo(1320,370);let x=1320;while(x<1580){x+=16;c.lineTo(x,380+Math.abs(Math.sin(x*.05))*40+r()*20);}c.lineTo(1580,370);c.closePath();});
  for(const x of[1360,1420,1480,1540]){p.erase(c=>archPath(c,x,480,30,70));p.shape('stone',.12,c=>archPath(c,x,480,30,70));}
  for(let i=0;i<6;i++)p.rect('snow',.85,1330+i*44,428+r()*20,20,3);
  // twin towers + gatehouse
  tower(p,1700,210,B,74,{sh:120,s:1});tower(p,1860,240,B,70,{sh:110,s:2,turret:1});
  stone(p,1735,360,90,B-360,.42);battlements(p,1735,360,90,.42);p.shape('stone',.1,c=>archPath(c,1780,B,44,74));p.shape('warm',.5,c=>archPath(c,1780,B,34,62));
  // houses below
  for(let i=0;i<22;i++){const x=2000+i*17+r()*6,h=20+r()*28;stone(p,x,B-h,15,h,.38,{rh:6});p.shape('roof',.45,c=>{c.moveTo(x-2,B-h);c.lineTo(x+7.5,B-h-12);c.lineTo(x+17,B-h);c.closePath();});
    snowTop(p,x,B-h-2,15,.9,false);if(r()<.6)p.rect('warm',.7,x+5,B-h+8,4,5);}
  tower(p,2300,280,B,60,{sh:96,s:0});
  for(let i=0;i<30;i++)pine(p,r()*2400,B+6+r()*10,22+r()*16,'pine',.3,.6);
  return p;}
// ---------- LAYER 6: cloister arcade with back hall ----------
function bakeArcade(){return arcadeInto(Painter(1920,ST.arcHaze||0,61));}
function arcadeInto(p){const r=p.r,W0=ST.arcW0||405,YB=694,bw=480,ow=ST.arcOW||320,oh=ST.arcOH||286;
  if(!p.noHall){
  // back hall
  stone(p,0,W0+20,1920,300,.16);
  for(let b=0;b<4;b++){const cx=b*bw+bw/2;
    lancet(p,cx,YB-40,90,Math.min(190,oh-70),ST.hallLit||1,.16);lancet(p,cx-110,YB-50,34,120,.6,.16);lancet(p,cx+110,YB-50,34,120,.6,.16);
    for(let i=0;i<5;i++)p.rect('stone',.25+i*.08,cx-90-i*10,YB-40+i*8,180+i*20,8);
    p.line('metal',.2,1.4,c=>{c.moveTo(cx,W0+20);c.lineTo(cx,W0+110);});p.shape('metal',.25,c=>c.ellipse(cx,W0+116,24,6,0,0,TAU));
    for(const k of[-18,0,18])p.circ('warm',.9,cx+k,W0+108,3);}
  }
  // front wall with pointed openings
  const holes=c=>{c.rect(0,W0,1920,720-W0);for(let b=0;b<4;b++)archPath(c,b*bw+bw/2,YB,ow,oh);};
  p.clip(holes,'evenodd');stone(p,0,W0,1920,720-W0,.44);p.unclip();
  for(let b=0;b<4;b++){const cx=b*bw+bw/2;
    p.line('stone',.08,10,c=>archLine(c,cx,YB,ow+4,oh+3));        // reveal depth
    p.line('stone',.8,4,c=>archLine(c,cx,YB,ow+16,oh+12));p.line('stone',.22,3,c=>archLine(c,cx,YB,ow+24,oh+18));p.line('stone',.66,3,c=>archLine(c,cx,YB,ow+32,oh+24));
    // tracery: colonnette, two sub-arches, oculus
    p.rect('stone',.55,cx-4,YB-oh+120,8,oh-120);p.rect('stone',.8,cx+1,YB-oh+120,2,oh-120);
    p.line('stone',.62,4,c=>{archLine(c,cx-ow/4,YB-oh+200,ow/2-6,90);archLine(c,cx+ow/4,YB-oh+200,ow/2-6,90);});
    p.line('stone',.62,5,c=>c.arc(cx,YB-oh+70,34,0,TAU));p.line('stone',.62,3,c=>{for(let i=0;i<4;i++){const a=i*TAU/4+.785;c.moveTo(cx,YB-oh+70);c.lineTo(cx+Math.cos(a)*34,YB-oh+70+Math.sin(a)*34);}});
    for(let xx=cx-ow/2+8;xx<cx+ow/2-8;xx+=9){const L=6+r()*20;p.shape('ice',.8,c=>{const yy=YB-oh+20+Math.pow(Math.abs(xx-cx)/(ow/2),2.4)*(oh*.45);c.moveTo(xx-2,yy);c.lineTo(xx+2,yy);c.lineTo(xx,yy+L);c.closePath();});}
  }
  // cornice + blind arcade frieze
  p.rect('stone',.75,0,W0-4,1920,8);p.rect('stone',.12,0,W0+4,1920,4);
  for(let x=6;x<1920;x+=26){p.shape('stone',.18,c=>archPath(c,x+8,W0+44,14,26));p.rect('stone',.7,x+15,W0+18,2,26);}
  snowTop(p,0,W0-5,1920,.93);
  // buttresses with pinnacles
  for(let b=0;b<=4;b++){const x=b*bw-26;p.wrap(()=>{buttress(p,x,W0-50,720,52,.48);});}
  // ruined bay 3: broken top + frozen fall through it
  p.erase(c=>{c.moveTo(1000,0);c.lineTo(1000,W0-6);let x=1000;while(x<1400){x+=14;c.lineTo(x,W0+10+Math.sin(x*.04)*24+r()*26);}c.lineTo(1400,W0-6);c.lineTo(1400,0);c.closePath();});
  waterfall(p,1250,W0+30,58,YB-W0-30);
  for(let i=0;i<14;i++){const x=1080+r()*260,s=8+r()*14;stone(p,x,YB-s,s*1.6,s,.45,{rh:6});}
  // floor
  stone(p,0,YB,1920,26,.38,{rh:8});snowTop(p,0,YB,1920,.9,false);
  return p;}
// ---------- LAYER 8: foreground snowy bank ----------
function bakeBank(){const p=Painter(1600,0,81),r=p.r;
  p.shape('snow',.55,c=>{c.moveTo(0,720);c.lineTo(0,680);for(let x=0;x<=1600;x+=20)c.lineTo(x,676-Math.sin(x/1600*TAU*3)*12-Math.sin(x*.02)*4);c.lineTo(1600,720);c.closePath();});
  p.shape('snow',.85,c=>{c.moveTo(0,690);for(let x=0;x<=1600;x+=20)c.lineTo(x,676-Math.sin(x/1600*TAU*3)*12-Math.sin(x*.02)*4+3);c.lineTo(1600,694);c.lineTo(0,694);c.closePath();});
  for(let i=0;i<14;i++){const x=r()*1600,s=14+r()*22;p.shape('fg',.35,c=>{c.moveTo(x,700);c.lineTo(x+s*.3,700-s);c.lineTo(x+s,700-s*.8);c.lineTo(x+s*1.3,700);c.closePath();});snowTop(p,x+s*.3,700-s,s*.6,.8,false);}
  for(const x of[150,820,1230])pine(p,x,712,260+r()*60,'fg',ST.fgT||.35,0);
  for(const x of[260,1330])pine(p,x,712,150,'fg',ST.fgT||.35,0);
  return p;}
// hooded warden statue on a pedestal (foreground, pixel layer)
function statue(p,x,yb,h){const t=.36;stone(p,x-h*.2,yb-h*.18,h*.4,h*.18,t,{rh:5});p.rect('stone',t+.25,x-h*.22,yb-h*.19,h*.44,2.5);
  p.shape('stone',t-.1,c=>{c.moveTo(x-h*.15,yb-h*.18);c.lineTo(x-h*.1,yb-h*.75);c.quadraticCurveTo(x,yb-h*1.02,x+h*.1,yb-h*.75);c.lineTo(x+h*.15,yb-h*.18);c.closePath();});
  p.shape('stone',t+.22,c=>{c.moveTo(x+h*.02,yb-h*.9);c.quadraticCurveTo(x+h*.12,yb-h*.8,x+h*.1,yb-h*.75);c.lineTo(x+h*.15,yb-h*.18);c.lineTo(x+h*.05,yb-h*.18);c.closePath();});
  p.shape('stone',.05,c=>c.ellipse(x+h*.01,yb-h*.8,h*.05,h*.07,0,0,TAU));p.circ('glow',.9,x+h*.025,yb-h*.8,1.6);
  p.rect('metal',.4,x-1.5,yb-h*.7,3,h*.5);p.rect('metal',.6,x-h*.08,yb-h*.62,h*.16,2.5);
  for(let k=0;k<6;k++)p.rect('stone',t-.25,x-h*.12+k*h*.045,yb-h*.6,1.6,h*.4);
  snowTop(p,x-h*.09,yb-h*.92,h*.18,.85,false);snowTop(p,x-h*.2,yb-h*.18,h*.4,.85);}
function bakeBank6(){const p=bakeBank();const r=rng(55);for(const x of[520,1460]){statue(p,x,700,120);}
  for(let i=0;i<30;i++){const x=r()*1600;p.rect('ice',.6+r()*.3,x,690+r()*14,3+r()*8,2);}return p;}
