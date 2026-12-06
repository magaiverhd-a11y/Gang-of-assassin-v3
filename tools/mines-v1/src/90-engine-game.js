/* ======================= GAME ENGINE (room 1 only) =======================
   12 layers, back to front:
   back 4 (sky, peaks, landmark, haze) · middle 3 (mid ridge, works, relics) ·
   behind playfield 2 (snowbank x0.85, depth veil) · tiles 1 (the game's own
   platforms; this file adds the Mine Mouth portal frame + trail sign behind them) ·
   front 2 (foreground rocks/pines/icicles stuck to the world at parallax 1.0;
   falling snow + birds in world space at parallax 1.0).
   Every layer's static art is pre-baked at room load into its own 500-unit
   tiles (one tile set per layer, never merged). Only small animated details
   (lantern flicker, carts, smoke, wheels, snow) are drawn live.            */
const A_WORLD=920;               /* world y that layer-space ground (G=125) sits on: the caravan road */
const BAKE_MAX=1.5;              /* max bitmap px per layer unit (keeps memory sane on 2x screens) */
let ROOM=null,MAP=null,BUILT=false;
const LAYER_ON=[];
const STATS={bakeMs:0,tiles:0,px:0};
function layerList(){return MAP?MAP.layers.map((L,i)=>({i,id:L.id,name:L.name,sx:L.sx,sy:L.sy,grp:L.grp,on:LAYER_ON[i]!==false})):[]}
function viewKey(cam){return Math.round(cam.vw)+'x'+Math.round(cam.vh)+'@'+cam.zoom.toFixed(3)+'/'+cam.bs.toFixed(3)+(cam.lo?'L':'')}
/* --- per-layer tile store, filled at room load --- */
function needRange(L,cam){const W=ROOM.W,H=ROOM.H,hw=cam.vw/2/cam.zoom+40,hh=cam.vh/2/cam.zoom+40;
  const camYmin=Math.min(H/2,cam.vh/2/cam.zoom),camYmax=Math.max(H/2,H-cam.vh/2/cam.zoom);
  const Dmin=camYmin-(A_WORLD-G)-60,Dmax=camYmax-(A_WORLD-G)+60;
  const x0=-hw,x1=W*L.sx+hw;let y0=Dmin*L.sy-hh,y1=Dmax*L.sy+hh;
  y0=Math.max(y0,L.ctop==null?-420:L.ctop);y1=Math.min(y1,L.cbot==null?300:L.cbot);if(y1<y0+40)y1=y0+40;
  return {k0:Math.floor(x0/TW),k1:Math.floor(x1/TW),y0:Math.floor(y0),y1:Math.ceil(y1)}}
function bakeTile(L,k,y0,y1,bs){const w=Math.ceil(TW*bs),h=Math.ceil((y1-y0)*bs);
  const cv2=document.createElement('canvas');cv2.width=w;cv2.height=h;const g=cv2.getContext('2d');
  g.setTransform(bs,0,0,bs,-k*TW*bs,-y0*bs);g.beginPath();g.rect(k*TW,y0,TW,y1-y0);g.clip();
  HZ.col=MAP.haze;HZ.k=MAP.tone||1;HZ.d=L.hz||0;L.stat(g,{x0:k*TW,x1:(k+1)*TW,y0,y1},MAP);HZ.d=0;
  /* solid bottom row? then the area below is filled with that colour at draw time instead of baking it */
  let fill=null;try{const d=g.getImageData(0,h-1,w,1).data;let ok=true,r=0,gg=0,b=0,n=0;for(let x=2;x<w;x+=Math.max(1,(w/9)|0)){const p=x*4;if(d[p+3]<250){ok=false;break}r+=d[p];gg+=d[p+1];b+=d[p+2];n++}
    if(ok&&n)fill='rgb('+Math.round(r/n)+','+Math.round(gg/n)+','+Math.round(b/n)+')'}catch(e){}
  STATS.tiles++;STATS.px+=w*h;return {cv:cv2,y0,y1,fill,oneToOne:false}}
/* bake queue: every (layer, tile) job for the current view. bakeAll runs it at once (room load);
   bakeStep runs it a few ms per frame (live NEW/OLD flip) while the old art keeps drawing. */
let QUEUE=null;
function queueBake(cam){STATS.tiles=0;STATS.px=0;STATS.bakeMs=0;const jobs=[];
  for(const L of MAP.layers){L._t={};if(!L.stat||L.screen||L.front||L.play)continue;const r=needRange(L,cam);for(let k=r.k0;k<=r.k1;k++)jobs.push([L,k,r.y0,r.y1])}
  for(const L of MAP.layers)if(L.screen&&L.stat)L._scr=null;
  QUEUE={key:viewKey(cam),jobs,i:0,bs:cam.bs,one:Math.abs(cam.bs-cam.zoom*cam.base)<0.002&&Math.abs(TW*cam.bs-Math.round(TW*cam.bs))<0.001};BUILT=false}
function bakeStep(ms){if(!QUEUE)return true;const t0=performance.now(),Q=QUEUE;
  while(Q.i<Q.jobs.length){const [L,k,y0,y1]=Q.jobs[Q.i++];const e=bakeTile(L,k,y0,y1,Q.bs);e.oneToOne=Q.one;L._t[k]=e;if(performance.now()-t0>ms)break}
  STATS.bakeMs+=performance.now()-t0;if(Q.i>=Q.jobs.length){BUILT=Q.key;QUEUE=null;return true}return false}
function bakeAll(cam){queueBake(cam);bakeStep(1e9)}
function ready(cam){return !!ROOM&&BUILT===viewKey(cam)}
/* incremental view rebuild for the live flip (or a resize while the flip is still baking) */
function prepare(cam,ms){if(ready(cam))return true;if(!QUEUE||QUEUE.key!==viewKey(cam))queueBake(cam);return bakeStep(ms)}
function screenStatic(L,S){if(L._scr&&L._scr.S===S)return L._scr;const cv2=document.createElement('canvas');cv2.width=Math.ceil(VW*S);cv2.height=Math.ceil(VH*S);const g=cv2.getContext('2d');
  g.setTransform(S,0,0,S,0,0);HZ.col=MAP.haze;HZ.k=MAP.tone||1;HZ.d=L.hz||0;L.stat(g,MAP);HZ.d=0;return L._scr={cv:cv2,S}}
/* --- room setup: stage geometry -> front elements, portal --- */
function load(stage,platforms,cam,incremental){ROOM={W:stage.worldWidth,H:stage.worldHeight,floorY:stage.floorY,exitX:stage.exitDoorX||stage.worldWidth-180,spawnX:stage.spawnX||130,
   plats:platforms.map(p=>({x:p.x,y:p.y,w:p.w,h:p.h,oneWay:!!p.oneWay,style:p.style||'',id:p.id||''})),inter:(stage.interactables||[]).map(i=>({x:i.x,y:i.y}))};
  if(!MAP)MAP=buildMap1();MAP.layers.forEach((L,i)=>{if(LAYER_ON[i]==null)LAYER_ON[i]=true});
  ROOM.front=buildFront();ROOM.portal=findGround(ROOM.exitX);ROOM.sign=findGround(ROOM.spawnX+40);if(incremental)queueBake(cam);else bakeAll(cam)}
function findGround(x){let best=null;for(const p of ROOM.plats){if(p.oneWay||p.x<0||p.x>=ROOM.W)continue;if(x>=p.x&&x<=p.x+p.w&&(best==null||p.y<best))best=p.y}return best==null?ROOM.floorY:best}
function nearThing(x,pad){if(Math.abs(x-ROOM.exitX)<pad+220||Math.abs(x-ROOM.spawnX)<pad+120)return true;for(const i of ROOM.inter)if(Math.abs(i.x-x)<pad)return true;return false}
function buildFront(){const out=[],C=MAP.C,fg=C.fg;let n=0;
  /* 1) snowy rock mounds (some with a small pine) standing on solid ground, in front of the tile edge */
  const ground=ROOM.plats.filter(p=>!p.oneWay&&p.h>=150&&p.x>=0&&p.x<ROOM.W&&p.w>=300);
  for(const p of ground){for(let x=p.x+140;x<p.x+p.w-120;x+=400){const R=m=>H2((x/7)|0,m,301);if(R(1)<0.2)continue;const xx=x+(R(2)-0.5)*160;if(nearThing(xx,110))continue;
    const w=70+R(3)*70,h=42+R(4)*26,withPine=R(5)<0.55,ph=110+R(6)*70;
    const s=spr('fr_rock'+(n++),w*2+40,h+ph+60,w+20,h+ph+40,g=>{g.fillStyle=fg;g.beginPath();g.moveTo(-w,18);g.quadraticCurveTo(-w*0.75,-h,-w*0.1,-h*0.92);g.quadraticCurveTo(w*0.55,-h*1.05,w,18);g.closePath();g.fill();
      g.fillStyle=rgba('#a7afc9',0.85);g.beginPath();g.ellipse(-w*0.12,-h*0.9,w*0.45,5,0,0,7);g.fill();g.fillStyle=rgba('#a7afc9',0.5);g.beginPath();g.ellipse(w*0.4,-h*0.45,w*0.25,3,0.3,0,7);g.fill();
      if(withPine)pine(g,w*0.5*(R(7)<0.5?-1:1),-h*0.5,ph,'#121726',rgba('#a7afc9',0.7))});
    out.push({x:xx,y:p.y+22,spr:s,kind:'rock'})}}
  /* 2) icicles + snow cornice hanging under the stone viaduct spans */
  for(const p of ROOM.plats){if(p.style!=='bridge'||p.w<200)continue;const x0=p.x+20,x1=p.x+p.w-20,w=x1-x0,yb=p.y+p.h;
    const s=spr('fr_ice'+(n++),w+20,120,10,4,g=>{g.fillStyle=fg;g.fillRect(0,0,w,10);g.fillStyle=rgba('#cfd6ea',0.85);g.fillRect(0,0,w,3);
      for(let x=4;x<w-4;x+=7+hh2(x,3)*9){const L=10+hh2(x|0,5)*(hh2(x|0,6)<0.15?70:34);g.fillStyle=hh2(x|0,7)<0.5?'#1b2236':'#262f48';g.beginPath();g.moveTo(x-3,9);g.lineTo(x+3,9);g.lineTo(x+0.5,9+L);g.closePath();g.fill();g.fillStyle=rgba('#dfe6f6',0.6);g.fillRect(x-1,10,1.2,L*0.6)}});
    out.push({x:x0,y:yb,spr:s,kind:'ice'})}
  /* 3) tall foreground pines rising out of the gorge pits between ground blocks */
  const solids=ground.slice().sort((a,b)=>a.x-b.x);
  for(let i=0;i<solids.length-1;i++){const a=solids[i],b=solids[i+1],gap=b.x-(a.x+a.w);if(gap<60)continue;const xx=a.x+a.w+gap/2,top=Math.min(a.y,b.y);if(nearThing(xx,60))continue;
    const ph=top-ROOM.H+260;const H=ROOM.H-top+260;
    const s=spr('fr_pine'+(n++),280,H+20,140,H,g=>{const fb=-(ROOM.H-top);g.fillStyle='#10141f';g.fillRect(-8,-H,16,H);pine(g,0,fb+90,350,'#10141f',rgba('#a7afc9',0.75));pine(g,0,fb+200,230,'#10141f',rgba('#a7afc9',0.55))});
    out.push({x:xx,y:ROOM.H,spr:s,kind:'pine'})}
  out.sort((a,b)=>a.x-b.x);out.forEach((e,i)=>{e.slot=i%32;const s=e.spr;e.bx0=e.x-s.ox;e.by0=e.y-s.oy;e.bw=s.w;e.bh=s.h});return out}
/* portal frame + trail sign: world space, parallax 1, drawn BEFORE the game's platforms (part of the tiles layer) */
function portalSprite(){return spr('m1portal',440,380,220,350,c=>{const C=MAP.C,x=0,G0=0;
  c.fillStyle=qq('#7a7f99');c.beginPath();c.moveTo(x-200,G0);c.lineTo(x-170,G0-250);c.lineTo(x-90,G0-330);c.lineTo(x+90,G0-330);c.lineTo(x+170,G0-250);c.lineTo(x+200,G0);c.closePath();c.fill();
  c.fillStyle=qq('#5d6280');c.beginPath();c.moveTo(x,G0-330);c.lineTo(x+90,G0-330);c.lineTo(x+170,G0-250);c.lineTo(x+200,G0);c.lineTo(x,G0);c.closePath();c.fill();c.fillStyle=qq(C.snow);c.beginPath();c.ellipse(x,G0-332,96,8,0,0,7);c.fill();
  c.fillStyle=qq('#3a3d5e');c.beginPath();c.ellipse(x-40,G0-272,18,8,0,0,7);c.fill();c.beginPath();c.ellipse(x+40,G0-272,18,8,0,0,7);c.fill();poly(c,[[x,G0-262],[x-14,G0-214],[x+14,G0-214]],qq('#5d6280'));
  c.strokeStyle=qq('#3a3d5e');c.lineWidth=3;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(x+i*24,G0-200);c.quadraticCurveTo(x+i*28,G0-170,x+i*26,G0-150);c.stroke()}
  c.fillStyle=qq('#1a1420');c.beginPath();c.moveTo(x-70,G0);c.lineTo(x-70,G0-90);c.arc(x,G0-90,70,Math.PI,0);c.lineTo(x+70,G0);c.closePath();c.fill();
  const mg=c.createLinearGradient(0,G0-150,0,G0);mg.addColorStop(0,qq('#2a1c18'));mg.addColorStop(1,qq('#c87830'));c.fillStyle=mg;c.beginPath();c.moveTo(x-58,G0);c.lineTo(x-58,G0-90);c.arc(x,G0-90,58,Math.PI,0);c.lineTo(x+58,G0);c.closePath();c.fill();
  c.fillStyle=rgba('#2a1c18',0.75);for(let i=0;i<7;i++)c.fillRect(x-56+i*6,G0-22+i*3,112-i*12,2.5);for(const s of [-1,1]){c.fillStyle=qq('#3a3d5e');c.fillRect(x+s*96-5,G0-80,10,80)}})}
function signSprite(){return spr('m1sign',120,90,40,80,c=>{const C=MAP.C;c.fillStyle=qq(C.woodD);c.fillRect(-3,-70,6,70);poly(c,[[-36,-66],[44,-66],[54,-56],[44,-46],[-36,-46]],qq(C.wood))})}
/* ---------- drawing ---------- */
function tf(c,cam){return {cx:cam.vw/2+cam.ox,cy:cam.vh/2+cam.oy,D:cam.y-(A_WORLD-G)}}
function drawLayer(c,L,cam,T){const t=cam.t,Zg=cam.zoom;
  if(L.screen){const S=Math.max(cam.vw/VW,cam.vh/VH),ox0=(cam.vw-VW*S)/2,oy0=(cam.vh-VH*S)/2;
    if(L.stat){const s=screenStatic(L,S*cam.base),b=cam.base;c.drawImage(s.cv,Math.round(ox0*b)/b,Math.round(oy0*b)/b,s.cv.width/b,s.cv.height/b)}
    if(L.anim){c.save();c.translate(ox0,oy0);c.scale(S,S);HZ.col=MAP.haze;HZ.k=MAP.tone||1;HZ.d=L.hz||0;L.anim(c,{camX:cam.x,D:T.D},t,MAP);HZ.d=0;c.restore()}return}
  const ox=cam.x*L.sx,oy=T.D*L.sy,hw=Math.max(T.cx,cam.vw-T.cx)/Zg+4;
  if(L._t){const k0=Math.floor((ox-hw)/TW),k1=Math.floor((ox+hw)/TW);
    for(let k=k0;k<=k1;k++){const e=L._t[k];if(!e)continue;const x0=Math.round(T.cx+(k*TW-ox)*Zg),x1=Math.round(T.cx+((k+1)*TW-ox)*Zg),y0=Math.round(T.cy+(e.y0-oy)*Zg),y1=Math.round(T.cy+(e.y1-oy)*Zg);
      if(y1<0||y0>cam.vh)continue;
      /* 1:1 blit when the tile was baked at screen density (the fast path): snap to device pixels, no resampling */
      if(e.oneToOne){const b=cam.base,dx=Math.round(x0*b)/b,dy=Math.round(y0*b)/b;c.drawImage(e.cv,dx,dy,e.cv.width/b,e.cv.height/b)}else c.drawImage(e.cv,x0,y0,x1-x0,y1-y0);
      if(e.fill&&y1<cam.vh){c.fillStyle=e.fill;c.fillRect(x0,y1-1,x1-x0,cam.vh-y1+2)}}}
  if(L.anim){c.save();c.translate(T.cx-ox*Zg,T.cy-oy*Zg);c.scale(Zg,Zg);HZ.col=MAP.haze;HZ.k=MAP.tone||1;HZ.d=L.hz||0;
    const hh=Math.max(T.cy,cam.vh-T.cy)/Zg+4;L.anim(c,{x0:ox-hw,x1:ox+hw,y0:oy-hh,y1:oy+hh,camX:cam.x,D:T.D},t,MAP);HZ.d=0;c.restore()}}
/* layers 1-9: screen space, called by the renderer instead of the legacy parallax */
/* On dense screens (devicePixelRatio > 1) layers 1-9 are composed each frame at 1 px per CSS px into one
   reusable buffer, then that buffer is blitted once. Every layer is still its own pre-baked bitmap. */
let LO=null,LOG=null;
function drawBack(c,cam){if(!MAP||!ROOM)return false;if(BUILT!==viewKey(cam))bakeAll(cam);const T=tf(c,cam);HZ.k=MAP.tone||1;
  let g=c;if(cam.lo){const w=Math.ceil(cam.vw),h=Math.ceil(cam.vh);if(!LO){LO=document.createElement('canvas');LOG=LO.getContext('2d',{alpha:false})}
    if(LO.width!==w||LO.height!==h){LO.width=w;LO.height=h}g=LOG;g.setTransform(1,0,0,1,0,0)}
  g.save();g.fillStyle=MAP.base;g.fillRect(0,0,cam.vw,cam.vh);
  for(let i=0;i<MAP.layers.length;i++){const L=MAP.layers[i];if(L.front||L.play||LAYER_ON[i]===false)continue;drawLayer(g,L,cam,T)}
  g.restore();if(cam.lo){const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(LO,0,0,cam.vw,cam.vh);c.imageSmoothingEnabled=sm}return true}
/* layer 10 extras: inside the world transform, before the game's platforms */
function drawWorldBack(c,t){if(!MAP||!ROOM||LAYER_ON[MAP.playIndex]===false)return;HZ.k=MAP.tone||1;HZ.d=0;
  const px=ROOM.exitX,py=ROOM.portal;drawSpr(c,portalSprite(),px,py,1);
  const f=0.8+0.2*Math.sin(t*2.6);glow(c,px,py-40,110,0.5*f,qq('#ffb060'));for(const s of [-1,1])lanternLight(c,px+s*96,py-88,t,s,qq('#ffc060'),0.8,40);
  exitSign(c,px,py-196,'▼ DOWN · GREAT SMELTERY −120 m',qq('#ffd890'),t,'down');
  drawSpr(c,signSprite(),ROOM.spawnX+40,ROOM.sign,1);plaque(c,ROOM.spawnX+44,ROOM.sign-56,'◀ VALLEY ROAD',qq('#ffe6b0'))}
/* layers 11-12: inside the world transform, after every body. alphaFn(slot,x,y,w,h) is frontOcclusionAlphaWorld */
function drawFront(c,cam,alphaFn,slotBase){if(!MAP||!ROOM)return;const t=cam.t,Zg=cam.zoom,hw=cam.vw/2/Zg+60,hh=cam.vh/2/Zg+60,L0=cam.x-hw,R0=cam.x+hw,T0=cam.y-hh,B0=cam.y+hh;
  const fi=MAP.layers.length-2;HZ.k=1;HZ.d=0;
  if(LAYER_ON[fi]!==false){for(const e of ROOM.front){if(e.bx0>R0||e.bx0+e.bw<L0||e.by0>B0||e.by0+e.bh<T0)continue;
      const a=alphaFn?alphaFn(slotBase+e.slot,e.bx0,e.by0,e.bw,e.bh):1;const ga=c.globalAlpha;c.globalAlpha=ga*a;
      drawSpr(c,e.spr,e.x,e.y,1);c.globalAlpha=ga}}
  if(LAYER_ON[fi+1]!==false){/* falling snow, world space at parallax 1: each flake has a world position; the field wraps around the view */
    const SW=hw*2,SH=hh*2;for(let i=0;i<150;i++){const p=0.45+hh2(i,31)*0.6,wx=hh2(i,32)*4000+Math.sin(t*0.8+i)*12+t*(10+8*p),wy=hh2(i,33)*4000+t*(26+40*p);
      const x=L0+posmod(wx-L0,SW),y=T0+posmod(wy-T0,SH),s=(0.9+p*1.7)/Zg*1.1;c.fillStyle=rgba('#ffffff',0.35+0.45*p);c.fillRect(x,y,s,s)}
    for(let i=0;i<10;i++){const wx=hh2(i,21)*4000+t*(12+hh2(i,22)*16),wy=hh2(i,23)*4000+t*(34+hh2(i,24)*30),x=L0+posmod(wx-L0,SW),y=T0+posmod(wy-T0,SH),r=(5+hh2(i,25)*7)/Zg;glow(c,x,y,r*2.2,0.22,'#ffffff');c.fillStyle=rgba('#ffffff',0.4);c.beginPath();c.arc(x,y,r*0.32,0,7);c.fill()}
    for(let i=0;i<5;i++){const x=L0+posmod(i*610+t*(26+i*3)*1.0,SW),y=A_WORLD-520+(i%3)*40+Math.sin(t*0.7+i)*9,fl=Math.sin(t*8+i*1.7)*4;c.strokeStyle='#2c2c44';c.lineWidth=1.6;c.beginPath();c.moveTo(x-7,y-fl);c.lineTo(x,y);c.lineTo(x+7,y-fl);c.stroke()}}}
function setLayerOn(i,on){LAYER_ON[i]=!!on}
return {load,prepare,ready,drawBack,drawWorldBack,drawFront,layerList,setLayerOn,stats:()=>Object.assign({},STATS,{front:ROOM?ROOM.front.length:0,frontList:ROOM?ROOM.front.map(e=>({x:Math.round(e.x),y:Math.round(e.y),kind:e.kind})):[]}),loaded:()=>!!ROOM};
