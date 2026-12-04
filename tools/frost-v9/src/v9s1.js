// ===== v9 STAGE 1: TUNDRA ARRIVAL — denser, richer, with a real tiled playfield =====
function rune9(p,x,y,h,k,lw){lw=lw||Math.max(1.6,h*.14);p.line('glow',.7,lw,c=>{c.moveTo(x,y-h);c.lineTo(x,y+h);const v=k%4;
  if(v===0){c.moveTo(x,y-h*.6);c.lineTo(x+h*.55,y-h);c.moveTo(x,y-h*.1);c.lineTo(x+h*.55,y-h*.5);}else if(v===1){c.moveTo(x,y-h);c.lineTo(x+h*.55,y-h*.4);c.lineTo(x,y);c.lineTo(x+h*.6,y+h);}
  else if(v===2){c.moveTo(x-h*.5,y-h*.5);c.lineTo(x+h*.5,y+h*.1);c.moveTo(x+h*.5,y-h*.5);c.lineTo(x-h*.5,y+h*.1);}else{c.moveTo(x,y-h*.3);c.lineTo(x-h*.5,y-h*.8);c.moveTo(x,y-h*.3);c.lineTo(x+h*.5,y-h*.8);}});}
// second mountain plane: jagged crags + glacier tongues (paint)
function paintCrags9(){const P=1600,c=cvs(P*K,PH),x=c.getContext('2d'),r=rng(911);
  const R=ridgeLine(1600,91,452,150,22);paintRange(x,R,620,{top:'#0a1028',base:'#0c132e',lit:'rgba(54,72,122,A)',sh:'rgba(6,10,26,A)',snowL:'rgba(150,170,216,A)',snowS:'rgba(50,64,110,A)',gully:'rgba(4,8,20,.6)',fog:'rgba(20,30,64,.9)'},470,91,9000);
  soft(x,1.5*K,x=>{for(const[px,ph]of R.pk){if(r()<.4)continue;let u=px,v=ph+6;for(let s=0;s<8;s++){const nu=u+(r()-.45)*10,nv=v+10+r()*8;brush(x,u*K,v*K,nu*K,nv*K,(3-s*.3)*K,'rgba(170,190,235,.35)');u=nu;v=nv;}}});
  return c;}
// ancient-civilization silhouettes on the horizon (ink): obelisk towers, stepped towers, horned towers, ring-gate, broken colossus, bridges
function aTower(p,x,B,h,w,type,t,r){
  if(type===0){p.shape('stone',t,c=>{c.moveTo(x-w/2,B);c.lineTo(x-w*.32,B-h);c.lineTo(x+w*.1,B-h-w*.5);c.lineTo(x+w*.32,B-h+w*.2);c.lineTo(x+w/2,B);c.closePath();});
    p.shape('stone',t+.2,c=>{c.moveTo(x+w*.1,B);c.lineTo(x+w*.12,B-h-w*.3);c.lineTo(x+w*.32,B-h+w*.2);c.lineTo(x+w/2,B);c.closePath();});
    for(let k=1;k<5;k++)p.rect('stone',t+.3,x-w*.48+k*w*.03,B-h*k/5,w*(.96-k*.06),Math.max(2,h*.012));
    for(let k=0;k<h/40;k++)if(r()<.6)p.rect('glow',.75,x-1.5,B-h*.85+k*36,3,8);}
  else if(type===1){for(let k=0;k<4;k++){const ww=w*(1-k*.2),hh=h/4;stone(p,x-ww/2,B-hh*(k+1),ww,hh+1,t+k*.03,{rh:6});snowTop(p,x-ww/2,B-hh*(k+1),ww,.85,false);if(k%2)p.rect('glow',.7,x-2,B-hh*(k+.6),4,6);}
    p.line('metal',.4,1.5,c=>{c.moveTo(x,B-h);c.lineTo(x,B-h-26);});p.circ('glow',.9,x,B-h-27,2);}
  else if(type===2){stone(p,x-w/2,B-h*.75,w,h*.75,t,{rh:7});for(const sd of[-1,1])p.shape('stone',t+(sd>0?.2:0),c=>{c.moveTo(x+sd*w*.1,B-h*.75);c.quadraticCurveTo(x+sd*w*.9,B-h*.8,x+sd*w*.7,B-h);c.quadraticCurveTo(x+sd*w*.55,B-h*.86,x+sd*w*.5,B-h*.75);c.closePath();});
    for(let k=0;k<3;k++)lancet(p,x,B-h*.2-k*h*.18,w*.24,14,r()<.7?1:0,t);snowTop(p,x-w/2,B-h*.75,w,.88,false);}
  else{// broken colossus: torso + raised arm + broken spear
    p.shape('stone',t,c=>{c.moveTo(x-w*.6,B);c.lineTo(x-w*.5,B-h*.6);c.lineTo(x-w*.2,B-h*.72);c.lineTo(x+w*.25,B-h*.7);c.lineTo(x+w*.5,B-h*.55);c.lineTo(x+w*.6,B);c.closePath();});
    p.shape('stone',t+.05,c=>c.ellipse(x,B-h*.78,w*.18,h*.07,0,0,TAU));p.circ('glow',.9,x+w*.05,B-h*.79,1.6);
    p.shape('stone',t+.2,c=>{c.moveTo(x+w*.4,B-h*.6);c.lineTo(x+w*.7,B-h*.95);c.lineTo(x+w*.82,B-h*.9);c.lineTo(x+w*.52,B-h*.52);c.closePath();});
    p.line('metal',.4,2,c=>{c.moveTo(x+w*.76,B-h*1.15);c.lineTo(x+w*.78,B-h*.7);});
    p.erase(c=>{c.moveTo(x-w*.7,B-h*.4);c.lineTo(x-w*.3,B-h*.5);c.lineTo(x-w*.45,B-h*.2);c.lineTo(x-w*.7,B-h*.25);c.closePath();});}}
function bakeFarRuins9(){const p=Painter(2400,.6,921),r=p.r,B=486;
  const list=[[120,150,30,0],[200,90,40,1],[300,220,36,2],[360,130,28,0],[520,170,60,3],[700,110,34,1],[800,250,40,0],[880,180,48,2],[1000,140,30,0],[1180,280,46,0],[1260,200,40,2],[1330,240,36,1],[1500,160,70,3],[1680,120,30,0],[1760,210,44,2],[1880,150,38,1],[2050,190,34,0],[2150,120,46,2],[2290,170,30,0]];
  for(const[x,h,w,t]of list)aTower(p,x,B,h,w,t,.38,r);
  // bridges between towers
  for(const[a,b,y]of[[300,360,B-150],[800,880,B-160],[1180,1260,B-190],[1260,1330,B-150],[1760,1880,B-120]]){p.line('stone',.42,6,c=>{c.moveTo(a,y);c.quadraticCurveTo((a+b)/2,y+18,b,y);});p.erase(c=>{c.rect((a+b)/2-3,y-6,6,30);});}
  // colossal ring-gate, half buried
  p.line('stone',.36,16,c=>c.arc(2400*.43,B+20,95,Math.PI*1.05,Math.PI*1.95));p.line('stone',.62,4,c=>c.arc(2400*.43,B+20,103,Math.PI*1.08,Math.PI*1.6));for(let k=0;k<7;k++){const a=Math.PI*(1.1+k*.12);p.circ('glow',.7,2400*.43+Math.cos(a)*95,B+20+Math.sin(a)*95,2.2);}
  // a toppled tower lying across the horizon
  xfDo(p,1580,B-6,-.12,1,()=>{stone(p,0,-26,170,26,.36,{rh:6});p.rect('stone',.6,0,-26,170,4);});
  p.rect('rock',.2,0,B-2,2400,40);return p;}
// broken ancient wall line across the plain: a new depth plane (ink)
function bakeMidWall9(){const p=Painter(2000,.42,931),r=p.r,B=522;
  for(let i=0;i<9;i++){const x=i*230+r()*60,w=90+r()*90,h=40+r()*50;stone(p,x,B-h,w,h,.36,{rh:7});
    p.erase(c=>{c.moveTo(x-2,B-h-30);let xx=x;while(xx<x+w){xx+=8;c.lineTo(xx,B-h+r()*h*.5);}c.lineTo(x+w+2,B-h-30);c.closePath();});
    for(let k=0;k<w/34;k++)p.erase(c=>archPath(c,x+18+k*34,B,18,30));snowTop(p,x,B-h*.55,w*.5,.82,false);
    if(r()<.5){p.line('metal',.4,1.5,c=>{c.moveTo(x+w*.3,B-h);c.lineTo(x+w*.3,B-h-30);});p.shape('roof',.3,c=>{c.moveTo(x+w*.3,B-h-30);c.lineTo(x+w*.3+16,B-h-27);c.lineTo(x+w*.3+10,B-h-22);c.lineTo(x+w*.3+18,B-h-17);c.lineTo(x+w*.3,B-h-18);c.closePath();});}
    if(r()<.45){p.circ('warm',.85,x+w*.7,B-6,2.2);p.shape('warm',.4,c=>c.ellipse(x+w*.7,B-3,8,2,0,0,TAU));}}
  for(let i=0;i<30;i++){const x=r()*2000,s=5+r()*10;p.shape('stone',.3,c=>{c.moveTo(x,B);c.lineTo(x+s*.4,B-s);c.lineTo(x+s,B-s*.6);c.lineTo(x+s*1.4,B);c.closePath();});}
  p.rect('snow',.4,0,B-2,2000,30);return p;}
function bakePlain9(){const p=bakePlain1(),r=rng(941);
  // abandoned camp: torn tents, embers, a broken cart, spears
  for(const x of[360,1240]){p.shape('roof',.3,c=>{c.moveTo(x-26,588);c.lineTo(x,556);c.lineTo(x+30,588);c.closePath();});p.shape('roof',.5,c=>{c.moveTo(x,556);c.lineTo(x+30,588);c.lineTo(x+10,588);c.closePath();});p.shape('stone',.05,c=>{c.moveTo(x-6,588);c.lineTo(x+1,568);c.lineTo(x+8,588);c.closePath();});snowTop(p,x-10,560,24,.85,false);
    p.circ('warm',.9,x+48,586,2.5);p.circ('warm',.6,x+44,588,1.6);for(let k=0;k<3;k++)p.line('pine',.3,2,c=>{c.moveTo(x+40+k*6,590);c.lineTo(x+46+k*2,580);});}
  {const x=980,y=590;p.rect('pine',.35,x,y-10,46,8);p.line('pine',.5,2,c=>c.arc(x+8,y,8,0,TAU));p.line('pine',.5,2,c=>c.arc(x+38,y+2,8,0,Math.PI*1.3));p.line('pine',.4,2,c=>{c.moveTo(x+46,y-6);c.lineTo(x+66,y+2);});snowTop(p,x,y-12,46,.8,false);}
  for(const[x,a]of[[560,.3],[574,-.2],[1420,.25]])p.line('metal',.45,2,c=>{c.moveTo(x,592);c.lineTo(x+Math.sin(a)*40,592-40);});
  return p;}
function bakeWaystones9(){const p=Painter(1600,.18,951);[[80,512,30],[290,526,46],[560,544,72],[900,572,112],[1300,604,176]].forEach(([x,y,h],i)=>monolith(p,x,y,h,.42));
  for(const[x,y,h]of[[440,534,20],[1100,592,40]]){p.shape('stone',.3,c=>{c.moveTo(x-h*.4,y);c.lineTo(x-h*.2,y-h*.5);c.lineTo(x+h*.4,y-h*.3);c.lineTo(x+h*.5,y);c.closePath();});snowTop(p,x-h*.3,y-h*.5,h*.6,.85,false);}return p;}
// redesigned titan helm (front-facing, Corinthian style): dome, crest, cheek guards, T-slit with glowing eyes inside
function titanHelm(p,hx,hy,S){xfDo(p,hx,hy,.14,1,()=>{
  // crest of frozen plume
  for(let k=0;k<9;k++){const a=-Math.PI*.74+k*Math.PI*.06,x0=Math.cos(a)*S*.6,y0=-S*.5+Math.sin(a)*S*.5,L=S*(.1+(k%3)*.03);p.shape('stone',.26+(k%2)*.12,c=>{c.moveTo(x0-12,y0+6);c.quadraticCurveTo(x0+Math.cos(a)*L*.6-8,y0+Math.sin(a)*L*.8,x0+Math.cos(a)*L+10,y0+Math.sin(a)*L);c.lineTo(x0+12,y0+6);c.closePath();});}
  p.rect('stone',.6,-12,-S*1.06,24,S*.32);
  // dome + cheek guards
  p.shape('stone',.32,c=>{c.moveTo(-S*.62,0);c.lineTo(-S*.66,-S*.5);c.quadraticCurveTo(-S*.62,-S*.98,0,-S*1.0);c.quadraticCurveTo(S*.62,-S*.98,S*.66,-S*.5);c.lineTo(S*.62,0);c.lineTo(S*.3,S*.08);c.lineTo(S*.16,-S*.3);c.lineTo(-S*.16,-S*.3);c.lineTo(-S*.3,S*.08);c.closePath();});
  p.shape('stone',.56,c=>{c.moveTo(0,-S*1.0);c.quadraticCurveTo(S*.62,-S*.98,S*.66,-S*.5);c.lineTo(S*.62,0);c.lineTo(S*.3,S*.08);c.lineTo(S*.24,-S*.1);c.lineTo(S*.4,-S*.45);c.quadraticCurveTo(S*.36,-S*.86,0,-S*.92);c.closePath();});
  // brow band with rivets + engraved runes
  p.rect('stone',.7,-S*.64,-S*.62,S*1.28,S*.07);p.rect('stone',.12,-S*.64,-S*.55,S*1.28,S*.02);for(let k=0;k<15;k++)p.circ('stone',.85,-S*.6+k*S*.085,-S*.585,3);
  for(let k=0;k<5;k++)rune9(p,-S*.44+k*S*.22,-S*.75,S*.04,k,2.2);
  // T-slit: eye slots + mouth slot, dark inside with two glowing eyes
  p.shape('stone',.02,c=>{c.moveTo(-S*.5,-S*.48);c.lineTo(-S*.06,-S*.48);c.lineTo(-S*.06,S*.06);c.lineTo(S*.06,S*.06);c.lineTo(S*.06,-S*.48);c.lineTo(S*.5,-S*.48);c.lineTo(S*.46,-S*.38);c.lineTo(S*.12,-S*.36);c.lineTo(S*.14,S*.06);c.lineTo(-S*.14,S*.06);c.lineTo(-S*.12,-S*.36);c.lineTo(-S*.46,-S*.38);c.closePath();});
  p.rect('stone',.62,-S*.05,-S*.5,S*.1,S*.46);
  p.shape('glow',.85,c=>c.ellipse(-S*.28,-S*.43,S*.07,S*.025,0,0,TAU));p.shape('glow',.55,c=>c.ellipse(S*.28,-S*.43,S*.05,S*.02,0,0,TAU));
  // damage: cracks + broken chunk, icicles from cheek guards
  p.line('stone',.06,3,c=>{c.moveTo(S*.2,-S*.98);c.lineTo(S*.28,-S*.78);c.lineTo(S*.18,-S*.66);c.lineTo(S*.32,-S*.5);});
  p.erase(c=>{c.moveTo(-S*.7,-S*.3);c.lineTo(-S*.5,-S*.36);c.lineTo(-S*.56,-S*.18);c.lineTo(-S*.46,-S*.06);c.lineTo(-S*.7,-S*.02);c.closePath();});
  for(let i=0;i<9;i++){const xx=-S*.3+i*S*.075,L=10+((i*37)%30);p.shape('ice',.85,c=>{c.moveTo(xx-3,S*.06);c.lineTo(xx+3,S*.06);c.lineTo(xx,S*.06+L);c.closePath();});}
  snowTop(p,-S*.4,-S*.98,S*.8,.95,false);snowTop(p,-S*.64,-S*.66,S*1.28,.9,true);});
  p.shape('snow',.82,c=>c.ellipse(hx+10,hy+16,S*1.0,S*.12,0,0,TAU));}
function giantShield(p,x,y,R){xfDo(p,x,y,-.35,1,()=>{p.shape('metal',.32,c=>c.ellipse(0,0,R,R*.95,0,0,TAU));p.shape('metal',.6,c=>c.ellipse(R*.12,-R*.1,R*.8,R*.76,0,0,TAU));p.line('metal',.1,5,c=>c.ellipse(0,0,R*.82,R*.78,0,0,TAU));
  p.circ('metal',.2,0,0,R*.2);p.circ('glow',.8,0,0,R*.1);for(let k=0;k<8;k++){const a=k/8*TAU;rune9(p,Math.cos(a)*R*.55,Math.sin(a)*R*.52,R*.06,k,2);}
  p.erase(c=>{c.moveTo(R*.5,-R*.9);c.lineTo(R*.95,-R*.4);c.lineTo(R*.6,-R*.3);c.lineTo(R*.68,-R*.6);c.closePath();});snowTop(p,-R*.7,-R*.72,R*1.0,.9,true);});}
function bakeRelics9(){const p=bakeRelics1();// keeps pillar + sword; overpaint helm area with the new design
  p.erase(c=>c.rect(900,320,540,420));
  titanHelm(p,1150,650,300);
  // engraved lit side of the sword
  for(let k=0;k<6;k++)p.line('metal',.45,1.6,c=>{c.moveTo(1912+k*5,320+k*40);c.lineTo(1930+k*2,350+k*40);});
  giantShield(p,1560,600,110);
  for(const[x,a,L]of[[700,.35,300],[740,.18,260],[1440,-.25,280],[2250,.3,320]]){p.line('metal',.3,7,c=>{c.moveTo(x,690);c.lineTo(x+Math.sin(a)*L,690-Math.cos(a)*L);});p.line('metal',.7,2,c=>{c.moveTo(x+2,690);c.lineTo(x+2+Math.sin(a)*L,690-Math.cos(a)*L);});
    const tx=x+Math.sin(a)*L,ty=690-Math.cos(a)*L;p.shape('metal',.55,c=>{c.moveTo(tx-8,ty);c.lineTo(tx+Math.sin(a)*40,ty-Math.cos(a)*40);c.lineTo(tx+8,ty);c.closePath();});p.shape('roof',.3,c=>{c.moveTo(tx-2,ty+20);c.lineTo(tx+30,ty+30);c.lineTo(tx+16,ty+40);c.lineTo(tx+34,ty+52);c.lineTo(tx,ty+50);c.closePath();});}
  for(let i=0;i<16;i++){const x=p.r()*2400,s=14+p.r()*30;stone(p,x,690-s,s*1.6,s,.34,{rh:7});snowTop(p,x,690-s,s*1.6,.88,false);}
  return p;}
// back bank behind the playfield (pixel, darker): shows through the gap and between platforms
function bakeBackbank9(){const p=Painter(1600,.25,961),r=p.r;
  p.shape('snow',.18,c=>{c.moveTo(0,720);for(let x=0;x<=1600;x+=10)c.lineTo(x,624-Math.sin(x/1600*TAU*4)*10-Math.sin(x*.03)*4);c.lineTo(1600,720);c.closePath();});
  for(let i=0;i<24;i++){const x=r()*1600,s=10+r()*26;p.shape('rock',.18,c=>{c.moveTo(x,650);c.lineTo(x+s*.3,650-s);c.lineTo(x+s,650-s*.8);c.lineTo(x+s*1.3,650);c.closePath();});snowTop(p,x+s*.3,650-s,s*.6,.6,false);}
  for(let i=0;i<10;i++){const x=r()*1600;p.rect('pine',.2,x,600,3,40);p.rect('pine',.2,x+16,606,3,34);p.rect('pine',.25,x-2,612,24,3);}
  return p;}
function paintVeil9(){const c=cvs(PW,PH),x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,PH);g.addColorStop(0,'rgba(2,3,10,.12)');g.addColorStop(.7,'rgba(2,3,10,.3)');g.addColorStop(1,'rgba(2,3,10,.45)');x.fillStyle=g;x.fillRect(0,0,PW,PH);return c;}
// the playfield: tiled level with ground, steps, slopes, a gap and floating platforms + props
function bakeTiles9(){const cols=80,H=[];for(let i=0;i<cols;i++)H.push(0);
  for(let i=19;i<=26;i++)H[i]=1;for(let i=34;i<=37;i++)H[i]=null;H[51]=1;for(let i=52;i<=58;i++)H[i]=2;H[59]=1;
  const L=buildLevel({cols,y0:324,h:H,pal:'s1',seed:7,slopes:[[18,'su'],[27,'sd']],plats:[[8,12,268],[14,18,228],[35,38,276],[44,48,250],[62,67,244],[70,72,204]]}),x=L.x,P=TILEPAL.s1;
  // pit darkness + icicles on the pit walls
  const gx=34*TS;const g=x.createLinearGradient(0,324,0,360);g.addColorStop(0,'rgba(2,3,10,0)');g.addColorStop(1,'rgba(2,3,10,.9)');x.fillStyle=g;x.fillRect(gx,330,4*TS,40);
  // signpost + lantern (col 5)
  const sx=5*TS+6;pxR(x,P.OUT,sx-1,290,4,35);pxR(x,'#3a2a22',sx,291,2,33);pxR(x,P.OUT,sx-12,293,26,9);pxR(x,'#5a4030',sx-11,294,24,7);pxR(x,'#7a5a40',sx-11,294,24,1);pxR(x,P.SN[3],sx-12,292,26,1);
  pxR(x,'#2a1a14',sx-8,296,3,1);pxR(x,'#2a1a14',sx-2,296,6,1);pxR(x,'#2a1a14',sx+6,297,4,1);
  pxR(x,P.OUT,sx+9,302,1,5);pxR(x,P.OUT,sx+6,307,7,9);pxR(x,'#ffcf80',sx+7,308,5,7);pxR(x,'#fff0c0',sx+8,309,3,3);
  for(let a=0;a<40;a++){const ang=a/40*TAU,rr=6+(a%3);x.fillStyle='rgba(255,170,80,.25)';x.fillRect(Math.round(sx+9+Math.cos(ang)*rr),Math.round(311+Math.sin(ang)*rr),1,1);}
  // props: spear in snow, broken shield, bones, small rune stone, frozen weeds, a skull
  pxR(x,P.OUT,22*TS+4,290-16,2,20);pxR(x,'#8b96b8',22*TS+5,290-16,1,19);pxR(x,'#c6d2f0',22*TS+3,272,4,3);
  {const X=30*TS,Y=318;for(let dy=-5;dy<=5;dy++)for(let dx=-6;dx<=6;dx++)if(dx*dx/36+dy*dy/25<=1)pxR(x,dx*dx/36+dy*dy/25>.7?P.OUT:(dx>0?P.S[4]:P.S[2]),X+dx,Y+dy,1,1);pxR(x,P.RUNE,X,Y,1,1);}
  for(const bx of[41*TS,60*TS+4]){pxR(x,'#d8d2c2',bx,319,8,2);pxR(x,'#d8d2c2',bx+2,317,1,2);pxR(x,'#d8d2c2',bx+5,317,1,2);pxR(x,P.OUT,bx,321,8,1);}
  {const X=46*TS,Y=324;pxR(x,P.OUT,X-1,Y-17,10,17);pxR(x,P.S[3],X,Y-16,8,16);pxR(x,P.S[4],X+5,Y-16,3,16);pxR(x,P.SN[3],X,Y-17,8,1);pxR(x,P.RUNE,X+3,Y-12,1,6);pxR(x,P.RUNE2,X+2,Y-10,3,1);}
  for(let i=0;i<26;i++){const X=(hsh(3,i)%(cols*TS));const c=Math.floor(X/TS);if(H[c]==null)continue;const top=324-(H[c]||0)*TS;const h=2+hsh(5,i)%4;pxR(x,'#1a2236',X,top-h+1,1,h);if(h>3)pxR(x,'#1a2236',X+1,top-h+2,1,1);}
  {const X=56*TS,Y=324-2*TS;pxR(x,P.OUT,X-1,Y-8,10,8);pxR(x,'#d8d2c2',X,Y-7,8,6);pxR(x,P.OUT,X+1,Y-5,2,2);pxR(x,P.OUT,X+5,Y-5,2,2);pxR(x,P.OUT,X+2,Y-2,4,1);}
  return L.c;}
STAGES[0]={name:'Tundra arrival',wind:.4,snow:170,desc:'v9: open icy plains under a vast sky, far mountains and crags, a horizon of colossal ancient ruins, a broken wall line, a titan helm and giant sword, and a real tiled playfield (ground, steps, slopes, a gap, floating platforms).',layers(){
  addLayer('Sky, moon, aurora',{mode:'paint',bake:paintSky});
  addLayer('Far mountain wall',{mode:'paint',bake:paintMountains1,par:.03});
  addLayer('Crags + glacier tongues',{mode:'paint',bake:paintCrags9,par:.05});
  addLayer('Colossal ancient ruins on the horizon',{mode:'ink',bake:bakeFarRuins9,par:.08});
  addLayer('Horizon mist',{mode:'paint',bake:paintHorizonMist1});
  addLayer('Broken ancient wall + camp fires',{mode:'ink',bake:bakeMidWall9,par:.14});
  addLayer('Tundra plain + abandoned camp',{mode:'pixel',bake:bakePlain9,par:.22});
  addLayer('Rune waystones (bigger, into distance)',{mode:'ink',bake:bakeWaystones9,par:.3});
  addLayer('Low drift mist',{mode:'pixel',bake:()=>pxFog(630,50,.5,[44,60,108],1)});
  addLayer('Relics: rune pillar, new titan helm, sword, shield, spears',{mode:'ink',bake:bakeRelics9,par:.6});
  addLayer('Back snowbank (behind playfield)',{mode:'pixel',bake:bakeBackbank9,par:.85});
  addLayer('Depth veil (darkens everything behind the playfield)',{mode:'paint',bake:paintVeil9});
  addLayer('PLAYFIELD TILES: ground, steps, slopes, gap, platforms',{mode:'pixel',bake:()=>bakeTiles9(),par:1});
  addLayer('Snow, wind, birds + player-size marker',{mode:'pixel',init:initParticles,draw:drawParticles});}};
