/* ===================== Nocturne Castle · Room 1 · Moonlit Gatehouse & Ramparts · bg v1 =====================
   12 layers (rules v5): back 4 · middle 3 · behind playfield 2 (incl. depth veil) · tiles 1 (the game's) · front 2.
   Everything is baked to bitmaps once at room load. Per frame: blits, plus a few tiny moving sprites. */
const P=palette(0);
function bakeCanvas(tw,th,res,fn){const c=mkCanvas(tw*res,th*res),g=c.getContext('2d');g.setTransform(res,0,0,res,0,0);fn(g);return c}
function trimRows(c){const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data;const has=y=>{const o=y*w*4;for(let x=0;x<w;x+=3)if(d[o+x*4+3]>2)return true;return false};
  let y0=0;while(y0<h&&!has(y0))y0++;let y1=h-1;while(y1>y0&&!has(y1))y1--;if(y0>=h)return{c,y0:0};if(y0<=1&&y1>=h-2)return{c,y0:0};const n=mkCanvas(w,y1-y0+1);n.getContext('2d').drawImage(c,0,-y0);return{c:n,y0}}
function mkCloud(W,H,col,seed,n,soft){const c=mkCanvas(W,H),g=c.getContext('2d'),r=rng(seed);for(let i=0;i<n;i++){const x=r()*W,y=H*0.25+r()*H*0.5,rx=50+r()*170*(soft||1),ry=rx*(0.18+r()*0.15),a=0.16+r()*0.12;
  for(const dx of[-W,0,W]){const gr=g.createRadialGradient(x+dx,y,0,x+dx,y,rx);gr.addColorStop(0,rgba(col,a));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.save();g.translate(x+dx,y);g.scale(1,ry/rx);g.translate(-(x+dx),-y);g.fillRect(x+dx-rx,y-rx,rx*2,rx*2);g.restore()}}return c}
function moonArt(g,x,y,R){rglow(g,x,y,R*4.2,P.moon,0.16);rglow(g,x,y,R*1.9,P.moon,0.32);g.fillStyle=P.moon;g.beginPath();g.arc(x,y,R,0,TAU);g.fill();
  g.fillStyle=rgba(sh(P.moon,-0.3),0.3);for(const[a,b,c,d]of[[-0.3,-0.2,0.28,0.2],[0.25,0.1,0.22,0.16],[-0.05,0.35,0.18,0.12],[0.35,-0.35,0.12,0.1]]){g.beginPath();g.ellipse(x+a*R,y+b*R,c*R,d*R,0.4,0,TAU);g.fill()}}
const GLOWS={};function glowSpr(col){if(GLOWS[col])return GLOWS[col];const c=mkCanvas(64,64),g=c.getContext('2d');rglow(g,32,32,32,col,0.55);return GLOWS[col]=c}
/* ---------- next-area cue: Stage 2/5 Great Clockwork Belfry (brass & amber clock tower with an open gear shaft) ---------- */
function gearArt(g,x,y,R,n,col,ang){g.fillStyle=col;g.beginPath();for(let i=0;i<n*2;i++){const a=ang+i*Math.PI/n,rr=i%2?R*0.8:R;const a2=a+Math.PI/n;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);g.lineTo(x+Math.cos(a2-0.04)*rr,y+Math.sin(a2-0.04)*rr)}g.closePath();g.fill();
  g.globalCompositeOperation='destination-out';g.beginPath();g.arc(x,y,R*0.28,0,TAU);g.fill();for(let i=0;i<5;i++){const a=ang+i*TAU/5;g.beginPath();g.arc(x+Math.cos(a)*R*0.55,y+Math.sin(a)*R*0.55,R*0.13,0,TAU);g.fill()}g.globalCompositeOperation='source-over'}
function clockworkBelfry(g,cx,base){const AMB='#ffb54a',HOT='#ffd98a',body=mixRGB(P.mid,'#3b2c18',0.38),dk=sh(body,-0.06),rim=mixRGB(P.rim,AMB,0.35),brass=mixRGB(P.brass,AMB,0.3);
  /* warm halo so it reads from far away */g.globalAlpha=0.55;g.drawImage(glowSpr(AMB),cx-330,40,660,560);g.globalAlpha=1;
  /* buttressed base and shaft */g.fillStyle=body;g.fillRect(cx-150,base-230,300,230);g.beginPath();g.moveTo(cx-190,base);g.lineTo(cx-150,base-230);g.lineTo(cx-150,base);g.fill();g.beginPath();g.moveTo(cx+190,base);g.lineTo(cx+150,base-230);g.lineTo(cx+150,base);g.fill();
  g.fillRect(cx-105,base-560,210,340);
  /* open gear shaft: amber-lit interior with gears in silhouette */const gy0=base-520,gh=230;g.fillStyle=mixRGB('#2a1606',AMB,0.55);g.fillRect(cx-78,gy0,156,gh);
  const lg=g.createLinearGradient(0,gy0,0,gy0+gh);lg.addColorStop(0,rgba(HOT,0.55));lg.addColorStop(1,rgba(AMB,0.1));g.fillStyle=lg;g.fillRect(cx-78,gy0,156,gh);
  g.save();g.beginPath();g.rect(cx-78,gy0,156,gh);g.clip();gearArt(g,cx-30,gy0+70,62,12,dk,0.2);gearArt(g,cx+46,gy0+150,48,10,dk,0.5);gearArt(g,cx-24,gy0+205,40,9,dk,0.1);
  g.fillStyle=dk;g.fillRect(cx+40,gy0,6,gh);g.fillRect(cx-78,gy0+112,156,5);g.restore();
  g.fillStyle=body;for(const dx of[-78,-3,72])g.fillRect(cx+dx,gy0,6,gh);g.strokeStyle=rim;g.lineWidth=2;g.strokeRect(cx-78,gy0,156,gh);
  /* lit slit windows down the base */g.fillStyle=rgba(AMB,0.9);for(let y=base-200;y<base-40;y+=52)for(const dx of[-110,-20,70]){g.fillRect(cx+dx,y,12,26)}
  /* clock stage (wider, brass ring, amber face) */const cy=base-660;g.fillStyle=body;g.fillRect(cx-128,cy-100,256,200);g.fillStyle=dk;g.fillRect(cx-136,cy+96,272,12);g.fillRect(cx-136,cy-108,272,12);
  g.globalAlpha=0.6;g.drawImage(glowSpr(HOT),cx-170,cy-170,340,340);g.globalAlpha=1;
  g.fillStyle=brass;g.beginPath();g.arc(cx,cy,92,0,TAU);g.fill();g.fillStyle=mixRGB(AMB,HOT,0.6);g.beginPath();g.arc(cx,cy,80,0,TAU);g.fill();
  g.fillStyle=mixRGB('#3a2410',AMB,0.15);for(let i=0;i<12;i++){const a=i*TAU/12;g.save();g.translate(cx+Math.cos(a)*68,cy+Math.sin(a)*68);g.rotate(a+Math.PI/2);g.fillRect(-2.5,-8,5,i%3?10:16);g.restore()}
  g.strokeStyle='#2a1808';g.lineCap='round';g.lineWidth=7;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(-2.1)*48,cy+Math.sin(-2.1)*48);g.stroke();g.lineWidth=4.5;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(-0.35)*66,cy+Math.sin(-0.35)*66);g.stroke();
  g.fillStyle='#2a1808';g.beginPath();g.arc(cx,cy,8,0,TAU);g.fill();g.lineCap='butt';
  /* open bell stage: three arches, bell against amber light */const by=cy-110;g.fillStyle=body;g.fillRect(cx-112,by-150,224,150);
  for(const dx of[-90,-28,34]){g.fillStyle=rgba(AMB,0.75);g.beginPath();archPath(g,cx+dx,by-136,56,124);g.fill()}
  g.fillStyle=dk;g.beginPath();g.moveTo(cx-20,by-30);g.quadraticCurveTo(cx-22,by-100,cx,by-104);g.quadraticCurveTo(cx+22,by-100,cx+20,by-30);g.lineTo(cx+28,by-18);g.lineTo(cx-28,by-18);g.closePath();g.fill();g.fillRect(cx-60,by-112,120,6);
  /* corner pinnacles and spire */g.fillStyle=body;for(const dx of[-122,108]){g.fillRect(cx+dx,by-190,14,190);g.beginPath();g.moveTo(cx+dx-4,by-190);g.lineTo(cx+dx+7,by-250);g.lineTo(cx+dx+18,by-190);g.fill()}
  g.fillStyle=dk;g.fillRect(cx-122,by-162,244,14);g.fillStyle=body;g.beginPath();g.moveTo(cx-104,by-150);g.lineTo(cx,by-330);g.lineTo(cx+104,by-150);g.fill();
  g.fillStyle=rgba(AMB,0.85);g.beginPath();archPath(g,cx-11,by-236,22,44);g.fill();g.fillStyle=brass;g.fillRect(cx-2,by-372,4,46);g.fillRect(cx-14,by-356,28,4);
  /* moon rim light on the left edges */g.fillStyle=rgba(P.rim,0.45);g.fillRect(cx-150,base-230,3,230);g.fillRect(cx-105,base-560,3,330);g.fillRect(cx-128,cy-100,3,200);g.fillRect(cx-112,by-150,3,150)}
/* ---------- layer bakers (world units; anchor = the row that lines up with the floor at the usual camera) ---------- */
/* p = X parallax, q = Y parallax, tile = repeats horizontally; res = bake detail relative to the screen */
const LAYERS=[
 {id:'sky',name:'Sky, full moon & drifting clouds',group:'back',p:0.01,q:0.05,tw:2800,th:1500,anchor:1150,tile:false,res:1,fillAbove:P.skyTop,fillBelow:P.haze,
  draw(g,L){vgrad(g,0,0,L.tw,L.th,[[0,P.skyTop],[0.5,mixRGB(P.skyTop,P.skyBot,0.6)],[0.74,P.skyBot],[0.8,P.haze],[1,P.haze]]);stars(g,L.tw,10,800,520,rng(7),mixRGB('#ffffff',P.moon,0.4));moonArt(g,1820,380,78)},
  moving(){return{a:mkCloud(2048,260,P.fog,31,26),b:mkCloud(2048,220,P.fog,57,18,0.7)}}},
 {id:'peaks',name:'Far Carpathian peaks',group:'back',p:0.04,q:0.06,tw:2048,th:800,anchor:760,tile:true,res:1,fillBelow:mixRGB(P.far,P.skyBot,0.3),
  draw(g,L){ridge(g,L.tw,500,300,mixRGB(P.far,P.skyBot,0.55),3,0.0045,900);ridge(g,L.tw,640,170,mixRGB(P.far,P.skyBot,0.3),5,0.006,900);
    const n=noise1(3),n2=noise1(10);g.fillStyle=rgba(P.moon,0.13);for(let x=0;x<L.tw;x+=6){const y=500-300*(0.62*n(x*0.0045)+0.38*n2(x*0.0045*3.1));if(y<330)g.fillRect(x,y,6,4)}}},
 {id:'castle',name:'Colossal castle keep on the crag',group:'back',p:0.08,q:0.1,tw:3300,th:1300,anchor:1150,tile:false,res:1,fillBelow:mixRGB(P.far2,P.skyBot,0.2),
  draw(g,L){const f=mixRGB(P.far2,P.skyBot,0.2),r=rng(81),cx=1900,base=1010;ridge(g,L.tw,1080,90,f,8,0.004,1400);
    g.fillStyle=f;g.beginPath();g.moveTo(cx-700,1100);g.lineTo(cx-460,base-40);g.lineTo(cx+430,base-60);g.lineTo(cx+720,1100);g.fill();
    skyline(g,cx-560,cx+560,base,1.6,{fill:f,rim:P.rim,win:rgba(P.glow,0.8),litP:0.4,hmul:1.1},r);
    tower(g,cx+40,base,96,470,{fill:f,rim:P.rim,roof:'spire',roofH:190,win:rgba(P.glow,0.85),rows:6,litP:0.6},r);
    tower(g,cx-250,base,64,330,{fill:f,rim:P.rim,roof:'spire',win:rgba(P.glow,0.8)},r);tower(g,cx+300,base,70,370,{fill:f,rim:P.rim,roof:'spire',win:rgba(P.glow,0.8)},r);
    tower(g,cx-450,base,50,250,{fill:f,rim:P.rim,roof:'cone',win:rgba(P.glow,0.8)},r)}},
 {id:'mist',name:'Valley mist (rolling)',group:'back',p:0.12,q:0.12,tw:2048,th:340,anchor:220,tile:true,res:1,
  draw(g,L){g.drawImage(mkCloud(2048,340,P.fog,91,34,1.3),0,0)},drift:7},
 {id:'ramparts',name:'Outer ramparts & towers',group:'middle',p:0.22,q:0.2,tw:2048,th:900,anchor:820,tile:true,res:1,fillBelow:P.mid,
  draw(g,L){const r=rng(22);skyline(g,0,L.tw,840,1.9,{fill:P.mid,rim:P.rim,win:rgba(P.glow,0.85),litP:0.5},r);g.fillStyle=P.mid;g.fillRect(0,820,L.tw,80)}},
 {id:'bailey',name:'Moonlit bailey: statues, lamps & graves',group:'middle',p:0.35,q:0.32,tw:2048,th:620,anchor:540,tile:true,res:1,fillBelow:mixRGB(P.mid,P.near,0.5),
  draw(g,L){const r=rng(35),c=mixRGB(P.mid,P.near,0.5);g.fillStyle=c;g.beginPath();g.moveTo(0,620);for(let x=0;x<=L.tw;x+=16)g.lineTo(x,540-8*Math.sin(x*0.004)-r()*3);g.lineTo(L.tw,620);g.fill();
    for(let x=60;x<L.tw;x+=34+r()*60){const h=26+r()*30;g.fillStyle=c;g.beginPath();g.moveTo(x,542);g.lineTo(x,542-h+8);g.arc(x+9,542-h+8,9,Math.PI,0);g.lineTo(x+18,542);g.fill();if(r()<0.4){g.fillRect(x+7,542-h-16,4,22);g.fillRect(x+2,542-h-10,14,4)}}
    for(let x=200;x<L.tw;x+=640){statue(g,x,545,230,c,P.rim);g.fillStyle=c;g.fillRect(x+260,250,9,292);g.fillRect(x+238,246,53,6);g.globalAlpha=0.9;g.drawImage(glowSpr(P.glow),x+232,214,64,64);g.globalAlpha=1;g.fillStyle=rgba(P.glow,0.95);g.fillRect(x+283,252,6,10)}
    g.strokeStyle=c;g.lineWidth=2;for(let x=0;x<L.tw;x+=10){g.beginPath();g.moveTo(x,540);g.lineTo(x,500);g.stroke()}g.fillRect(0,506,L.tw,3)}},
 {id:'battlement',name:'Battlement wall, gargoyles & great towers, with the Great Clockwork Belfry rising ahead (next-area cue)',group:'middle',p:0.55,q:0.5,tw:4300,th:1100,anchor:1000,tile:false,res:1,fillBelow:P.near,
  /* one strip (not tiled) so the belfry exists once. Unique layers are centred on the room middle, so the screen-centre
     layer-x is tw/2+(camX-worldW/2)*p -> ~3290 at the exit camera. The belfry sits at 3420 (just right of centre, towards
     the exit) and scrolls into view from camX ~3900; towers, gargoyles and banners leave a gap around it. */
  draw(g,L){const r=rng(55),BX=3420,gap=x=>Math.abs(x-BX)<330;wall(g,0,L.tw,700,1100,{fill:P.near,mw:20,rim:P.rim});g.fillStyle=rgba('#000000',0.3);for(let x=50;x<L.tw;x+=120)g.fillRect(x,760,7,40);
    g.save();g.translate(BX,1100);g.scale(0.74,0.74);g.translate(-BX,-1100);clockworkBelfry(g,BX,1100);g.restore();
    for(const x of[380,1250,2000,2780,3900]){if(!gap(x))tower(g,x,1100,150,720,{fill:P.near,rim:P.rim,roof:'cone',roofH:200,win:rgba(P.glow,0.9),rows:4,litP:0.5,buttress:true},r)}
    for(let x=150;x<L.tw;x+=330+r()*200){const d=r()<0.5?1:-1;if(!gap(x))gargoyle(g,x,680,1.6,sh(P.near,0.04),d)}
    for(const x of[800,1650,2450,4150]){g.fillStyle=P.accent;g.beginPath();g.moveTo(x,720);g.lineTo(x+56,720);g.lineTo(x+56,900);g.lineTo(x+28,872);g.lineTo(x,900);g.fill();g.fillStyle=rgba(P.rim,0.5);g.beginPath();batPath(g,x+28,780,14,0.2);g.fill()}}},
 {id:'cloister',name:'Inner bailey cloister & crypt foundations',group:'behind',p:0.85,q:0.85,tw:2160,th:1600,anchor:900,tile:true,res:1,fillBelow:'#06080e',
  draw(g,L){const A=900,wallC=mixRGB(P.stone,P.near,0.45);/* above the floor: cloister arcade with open arches */
    arcadeWall(g,0,L.tw,A-640,A+60,{fill:wallC,line:P.ink,courses:36,off:70,span:360,at:A-560,w:230,h:600,rim:P.rim,lw:3});
    g.fillStyle=wallC;for(let x=0;x<L.tw;x+=24)g.fillRect(x,A-670,13,32);g.fillRect(0,A-642,L.tw,8);g.fillStyle=rgba(P.rim,0.4);g.fillRect(0,A-642,L.tw,1.5);
    for(let x=70+230+65;x<L.tw;x+=360){g.fillStyle=sh(wallC,-0.05);g.fillRect(x-30,A-600,60,600);g.fillStyle=rgba(P.rim,0.3);g.fillRect(x-30,A-600,3,600)}
    g.fillStyle=rgba(mixRGB('#2b4a30',P.ink,0.4),0.85);const r=rng(85);for(let i=0;i<160;i++){const x=r()*L.tw,y=A-640+r()*r()*500;g.beginPath();g.ellipse(x,y,4+r()*5,3+r()*3,r()*3,0,TAU);g.fill()}
    /* foundation plinth that reads as wall base above the floor and as crypt top below it */
    vgrad(g,0,A-150,L.tw,210,[[0,sh(wallC,-0.04)],[1,sh(wallC,-0.12)]]);g.fillStyle=rgba(P.ink,0.5);for(let y=A-150;y<A+60;y+=30){g.fillRect(0,y,L.tw,2);for(let x=((y/30)%2)*45;x<L.tw;x+=90)g.fillRect(x,y,2,30)}
    /* below the floor: crypt vaults */vgrad(g,0,A+60,L.tw,L.th-A-60,[[0,'#121a2a'],[0.5,'#0c1220'],[1,'#06080e']]);
    for(let x=40;x<L.tw;x+=270){g.fillStyle='rgba(3,5,10,0.6)';g.beginPath();archPath(g,x,A+130,170,300);g.fill();g.strokeStyle=rgba(P.rim,0.28);g.lineWidth=5;g.stroke();
      g.fillStyle='rgba(60,75,100,0.3)';for(let bx=x+24;bx<x+150;bx+=24)g.fillRect(bx,A+190,3,230)}
    g.fillStyle=rgba(P.ink,0.5);for(let y=A+60;y<L.th;y+=34)g.fillRect(0,y,L.tw,1.5)}},
 {id:'veil',name:'Depth veil',group:'behind',veil:true},
 {id:'tiles',name:'Playfield tiles (the game\'s room-1 tiles)',group:'tiles',tilesSlot:true},
 {id:'front',name:'Front: ivy pillars, lamp posts, dead tree & rubble (over the player)',group:'front',front:true},
 {id:'weather',name:'Weather: bats, moon-dust & floor fog',group:'front',weather:true}];
/* ---------- front props (world space, stuck to the floor like the tiles) ---------- */
function mkIvyPillar(h){const w=74,c=mkCanvas(w+40,h),g=c.getContext('2d'),r=rng(h);const base=sh(P.ink,0.05);vgrad(g,20,40,w,h-40,[[0,base],[1,sh(P.ink,0.02)]]);
  g.fillStyle=rgba(P.rim,0.35);g.fillRect(20+w-4,40,3,h-40);g.fillStyle=rgba('#000000',0.4);for(let y=90;y<h;y+=48)g.fillRect(20,y,w,2);
  g.fillStyle=base;g.fillRect(8,h-66,w+24,66);g.fillRect(12,h-80,w+16,14);/* broken capital */g.beginPath();g.moveTo(10,46);g.lineTo(w+30,46);g.lineTo(w+22,30);g.lineTo(w*0.7,34);g.lineTo(w*0.55,10);g.lineTo(w*0.35,26);g.lineTo(18,22);g.closePath();g.fill();
  g.fillStyle=rgba(mixRGB('#2b4a30',P.ink,0.45),0.95);for(let i=0;i<90;i++){const y=40+r()*h*0.85,x=20+(Math.sin(y*0.025)*0.5+0.5)*w;g.beginPath();g.ellipse(x+(r()-0.5)*12,y,3+r()*4,2+r()*2,r()*3,0,TAU);g.fill()}return c}
function mkLampPost(h){const c=mkCanvas(110,h),g=c.getContext('2d'),m=sh(P.ink,0.08);g.fillStyle=m;g.fillRect(28,30,9,h-50);g.fillRect(14,h-24,38,24);g.fillRect(20,h-34,26,10);g.fillRect(28,30,62,7);
  g.strokeStyle=m;g.lineWidth=3;g.beginPath();g.moveTo(37,70);g.quadraticCurveTo(60,40,86,37);g.stroke();g.fillStyle=rgba(P.rim,0.3);g.fillRect(28,30,2,h-50);return c}
function mkLantern(){const c=mkCanvas(60,90),g=c.getContext('2d'),m=sh(P.ink,0.1);g.strokeStyle=m;g.lineWidth=2;g.beginPath();g.moveTo(30,0);g.lineTo(30,22);g.stroke();g.globalAlpha=0.8;g.drawImage(glowSpr(P.glow),-10,10,80,80);g.globalAlpha=1;
  g.fillStyle=m;g.fillRect(17,22,26,5);g.fillRect(15,60,30,6);g.fillStyle=rgba(P.glow,0.9);g.fillRect(20,27,20,33);g.strokeStyle=m;g.strokeRect(20,27,20,33);g.beginPath();g.moveTo(30,27);g.lineTo(30,60);g.stroke();return c}
function mkDeadTree(h){const w=520,c=mkCanvas(w,h),g=c.getContext('2d'),r=rng(77);g.strokeStyle=sh(P.ink,0.03);g.fillStyle=sh(P.ink,0.03);g.lineCap='round';
  g.beginPath();g.moveTo(w/2-26,h);g.quadraticCurveTo(w/2-10,h*0.6,w/2-4,h*0.35);g.lineTo(w/2+8,h*0.35);g.quadraticCurveTo(w/2+14,h*0.62,w/2+30,h);g.fill();
  const br=(x,y,a,l,wd)=>{if(wd<1||l<8)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;g.lineWidth=wd;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();br(x2,y2,a+(r()-0.5)*0.9,l*0.72,wd*0.66);if(r()<0.75)br(x2,y2,a-(r()-0.1)*0.9,l*0.62,wd*0.6)};
  br(w/2+2,h*0.37,-Math.PI/2-0.5,h*0.22,16);br(w/2+2,h*0.4,-Math.PI/2+0.55,h*0.2,14);br(w/2,h*0.5,-Math.PI+0.5,h*0.16,10);br(w/2,h*0.55,-0.4,h*0.16,10);return c}
function mkRubble(w,h){const c=mkCanvas(w,h),g=c.getContext('2d'),r=rng(w+h*3);g.fillStyle=sh(P.ink,0.03);g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=8)g.lineTo(x,h-(Math.sin(x/w*Math.PI)*h*0.85+r()*h*0.15));g.lineTo(w,h);g.closePath();g.fill();
  g.fillStyle=rgba(P.rim,0.25);for(let i=0;i<10;i++){const x=w*0.15+r()*w*0.7;g.fillRect(x,h-Math.sin(x/w*Math.PI)*h*0.85,6+r()*12,1.5)}return c}
function mkBat(f){const c=mkCanvas(40,26),g=c.getContext('2d');g.fillStyle=mixRGB(P.ink,P.mid,0.35);g.beginPath();batPath(g,20,10,16,f);g.fill();return c}
/* ---------- public API ---------- */
function bakeAll(res,floorY){const t0=performance.now(),out=[];
  for(const L of LAYERS){const o=Object.assign({},L);if(L.draw){const rr=Math.max(0.3,res*L.res);const c=bakeCanvas(L.tw,L.th,rr,g=>L.draw(g,L));const tr=trimRows(c);o.c=tr.c;o.cy0=tr.y0/rr;o.ch=tr.c.height/rr;o.r=rr;
      if(L.moving)o.mv=L.moving();}
    if(L.veil){const c=mkCanvas(4,512),g=c.getContext('2d');vgrad(g,0,0,4,512,[[0,'rgba(5,8,16,0.30)'],[0.55,'rgba(5,8,16,0.24)'],[0.62,'rgba(5,8,16,0.42)'],[1,'rgba(3,4,8,0.72)']]);o.c=c;o.y0=-1100;o.y1=700}
    out.push(o)}
  const pr=1,props=[];/* props are baked 1:1 in world units */const add=(c,x,bottomY,kind,extra)=>props.push(Object.assign({c,x,y:bottomY-c.height/pr,w:c.width/pr,h:c.height/pr,kind},extra||{}));
  const pil=mkIvyPillar(820),lamp=mkLampPost(380),tree=mkDeadTree(560),rub=mkRubble(300,90),rub2=mkRubble(220,70),lan=mkLantern();
  /* pillars & props stand on solid floor (never over a grate gap) */
  add(pil,600,floorY+6,'pillar');add(lamp,1430,floorY+4,'lamp',{lan,lanX:1430+86,lanY:floorY+4-380+37});add(tree,1900,floorY+10,'tree');add(pil,2470,floorY+6,'pillar');
  add(rub,2620,floorY+14,'rubble');add(lamp,3380,floorY+4,'lamp',{lan,lanX:3380+86,lanY:floorY+4-380+37});add(pil,4080,floorY+6,'pillar');add(rub2,4600,floorY+14,'rubble');add(rub2,250,floorY+14,'rubble');
  const bats=[0,1,2,3].map(i=>mkBat(Math.sin(i/4*TAU)));const fog=mkCloud(2048,200,P.fog,111,30,1.2);
  return{layers:out,props,bats,fog,lanRes:pr,ms:performance.now()-t0}}
return{LAYERS,bakeAll,P};
