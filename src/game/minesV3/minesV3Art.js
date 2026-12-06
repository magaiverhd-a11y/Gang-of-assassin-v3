// @ts-nocheck
/* Khaz-Vaelor mines v3 art. Maps 1-2 are the approved bg v2 layered test (verbatim draw code).
   Maps 3-8 and secret Forgotten Deep use the same 15-layer recipe. Tiles are tiles v1 / rooms v1.
   Code-built canvas only: no images, no ctx.filter. */
let _minesV3=null;
export function getMinesV3Art(){if(!_minesV3)_minesV3=createMinesV3Art();return _minesV3;}
function createMinesV3Art(){
'use strict';
/* Gang of Assassins v3 · Stage 9 Khaz-Vaelor Corrupted Mines · bg v2 LAYERED TEST (maps 1-2), Test - Pass, 2026-12-05.
   Built on: Pip's bg v1.3 helpers + tiles v1 playfield (copied verbatim below), then the NEW v2 layered background
   (15 layers per map, workflow v4, modeled on the Frost Warden v9 layer recipe). */

'use strict';
/* ==========================================================================
   Gang on Assassins v3 · Stage 9 · Khaz-Vaelor · Corrupted Mines (dwarven_mines)
   BACKGROUND-ONLY mockup v1.3: the 5 main maps (game rooms 1, 2, 3, 5, 8) plus SECRET map 6 The Forgotten Deep (hidden crack behind the Heartstone throne, far-side cave-mouth exit). Deferred rooms 4, 6, 7 come with the map-structure pass. Everything is drawn in canvas code: no images,
   no painted layers, no ctx.filter. Real-game scale: view 960x540, zoom 1.08,
   floor at ~75% height (y=405), hero marker 32x56.
   5 maps chosen from the 8 rooms of DWARVEN_MINES_RAID_ROOMS (newRaids.ts).
   Palette cadence: even steps from alpine twilight + warm lanterns (area 1)
   through damp slate (map 3) to humid violet with a sickly crystal glow
   (area 8). Humidity (drips, mist, puddles) and corruption (veins, crystals,
   spores) rise every area; dwarven craft (lit runes, intact carvings, working
   machines) falls every area.
   ========================================================================== */
let VW=960,VH=540,Z=1.08,G=405,PW=32,PH=56; const HALF=VW/2/Z;
let ctx=null; let DPR=1;
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,posmod=(a,m)=>((a%m)+m)%m;
const hex2=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const toHex=a=>'#'+a.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('');
const memo={};
function mix(a,b,t){const k=a+b+t.toFixed(3);if(memo[k])return memo[k];const A=hex2(a),B=hex2(b);return memo[k]=toHex(A.map((v,i)=>v+(B[i]-v)*t))}
function rgba(h,a){const A=hex2(h);return 'rgba('+A[0]+','+A[1]+','+A[2]+','+clamp(a,0,1).toFixed(3)+')'}
function poly(c,pts,fill){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();if(fill){c.fillStyle=fill;c.fill()}}
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
const nz=(x,s)=>Math.sin(x*0.013+s)*0.5+Math.sin(x*0.031+s*1.7)*0.3+Math.sin(x*0.077+s*2.3)*0.2;

/* ---------- palette keyframes: 1 alpine twilight -> 4.5 damp slate -> 8 sickly crystal ---------- */
const K0={skyTop:'#3a5682',skyHor:'#d6c0ae',haze:'#9aa6bc',fog:'#c8d0dc',rockL:'#b4b8c4',rockM:'#7a8090',rockS:'#3e4454',
 woodL:'#c4945e',woodM:'#865a36',woodS:'#45291a',metal:'#9a9ea8',dark:'#161a24',lamp:'#ffc868',glow:'#ffd27a',vein:'#b88cff',crys:'#9f86e0',
 water:'#7aa4c0',mist:'#dde4ee',rune:'#ffd27a',gL:'#b8ab9c',gM:'#5e544c',gD:'#2a2420',vig:'#0c1018',snow:'#eef2f8',gold:'#e8b850',wallTop:'#2e221c',wallBot:'#8a6446'};
const K1={skyTop:'#1e2436',skyHor:'#4c5670',haze:'#4e5a74',fog:'#7a88a4',rockL:'#8a92a8',rockM:'#525a72',rockS:'#262c40',
 woodL:'#8a7058',woodM:'#56402e',woodS:'#2a1e16',metal:'#7a7e8e',dark:'#0c0e18',lamp:'#e8b070',glow:'#c8a8ff',vein:'#b070ff',crys:'#a07cf0',
 water:'#4a7090',mist:'#94a4c0',rune:'#c8b0ff',gL:'#727a90',gM:'#373d52',gD:'#161a26',vig:'#06080e',snow:'#c0c8d8',gold:'#c09a50',wallTop:'#161a28',wallBot:'#3e4860'};
const K2={skyTop:'#1c0f2c',skyHor:'#43305a',haze:'#46385e',fog:'#76648e',rockL:'#8a74a4',rockM:'#4e3e68',rockS:'#24183a',
 woodL:'#6e5a6a',woodM:'#42323e',woodS:'#20141e',metal:'#706680',dark:'#0a0612',lamp:'#d8ff86',glow:'#c8ff7a',vein:'#e27cff',crys:'#c08aff',
 water:'#3a4a6a',mist:'#8a7aa6',rune:'#d8ff86',gL:'#6e5c86',gM:'#33284a',gD:'#140e20',vig:'#08040e',snow:'#9a88b0',gold:'#b8a050',wallTop:'#120a1e',wallBot:'#2e2042'};
const K3={skyTop:'#080c14',skyHor:'#1a2c34',haze:'#26404a',fog:'#4a7280',rockL:'#5e7684',rockM:'#34485a',rockS:'#142030',woodL:'#5e5a58',woodM:'#3a3638',woodS:'#181618',metal:'#5a6a74',dark:'#050a10',lamp:'#8affc8',glow:'#5cffc0',vein:'#c06cff',crys:'#9a7cff',water:'#1e5a66',mist:'#6a9aa6',rune:'#7affd0',gL:'#52707a',gM:'#233a46',gD:'#0e1a22',vig:'#04080e',snow:'#6a8aa0',gold:'#a89048',wallTop:'#070c12',wallBot:'#18343c'};
function palette(i,n,out,deep){if(deep){const P={};for(const k in K3)P[k]=K3[k];P.haze=mix(P.wallBot,P.wallTop,0.25);P.fog=mix(P.fog,P.wallBot,0.45);P.skyTop=P.wallTop;P.skyHor=P.wallBot;return P}
 const t=i/(n-1),P={};for(const k in K0)P[k]=t<0.5?mix(K0[k],K1[k],t*2):mix(K1[k],K2[k],(t-0.5)*2);
 if(!out){P.haze=mix(P.wallBot,P.wallTop,0.25);P.fog=mix(P.fog,P.wallBot,0.45);P.skyTop=P.wallTop;P.skyHor=P.wallBot}return P}
function kit(P,type,d){return {l:mix(P[type+'L'],P.haze,d),m:mix(P[type+'M'],P.haze,d),s:mix(P[type+'S'],P.haze,d*0.9)}}

/* ---------- glow / fog sprites (radial gradients, additive; no filters) ---------- */
const glowCache={};
function glowSprite(col){if(glowCache[col])return glowCache[col];const s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d');
 const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,rgba(col,1));r.addColorStop(0.3,rgba(col,0.35));r.addColorStop(1,rgba(col,0));g.fillStyle=r;g.fillRect(0,0,64,64);return glowCache[col]=s}
function glow(c,x,y,r,a,col){if(a<=0.01||PASS===1)return;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=clamp(a,0,1);c.drawImage(glowSprite(col),x-r,y-r,r*2,r*2);c.restore()}
/* 0 = draw everything (direct path). 1 = static bake only. 2 = movers only, drawn over the bake. */
let PASS=0;
const fogCache={};
function fogSprite(col){if(fogCache[col])return fogCache[col];const s=document.createElement('canvas');s.width=640;s.height=160;const g=s.getContext('2d');const r=mulberry(11);
 for(let i=0;i<10;i++){const x=60+r()*520,y=50+r()*60,rx=80+r()*130,ry=22+r()*30;g.save();g.translate(x,y);g.scale(rx/ry,1);
  const gr=g.createRadialGradient(0,0,0,0,0,ry);gr.addColorStop(0,rgba(col,0.55));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.beginPath();g.arc(0,0,ry,0,7);g.fill();g.restore()}
 return fogCache[col]=s}
function drawFog(c,A,t,camX,y,par,spd,alpha,sc){if(alpha<=0.01)return;const s=fogSprite(A.pal.fog),w=640*sc,h=160*sc;c.save();c.globalAlpha=alpha;
 const off=posmod(camX*par*Z+t*spd,w);for(let x=-off;x<VW;x+=w)c.drawImage(s,x,y-h/2,w,h);c.restore()}

/* ---------- shared primitives ---------- */
function veins(c,x,y,w,h,seed,A,t,P,lw){if(A.cor<0.08)return;const r=mulberry(seed|0),n=1+Math.floor(A.cor*2.4);
 const a=A.cor*(0.55+0.45*Math.sin(t*2.2+seed));c.lineCap='round';
 for(let k=0;k<n;k++){let px=x+r()*w,py=y+r()*h;const pts=[[px,py]];for(let i=0;i<5;i++){px+=(r()-0.5)*w*0.3;py+=(r()-0.3)*h*0.22;pts.push([px,py])}
  c.strokeStyle=rgba(P.vein,a*0.8);c.lineWidth=(lw||1.6)*(0.5+0.6*A.cor);c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<5;i++)c.quadraticCurveTo(pts[i][0],pts[i][1],(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2);c.stroke();
  glow(c,pts[5][0],pts[5][1],5+7*A.cor,a*0.5,P.vein)}}
function shard(c,x,y,h,w,ang,body,hi){c.save();c.translate(x,y);c.rotate(ang);poly(c,[[-w/2,0],[-w/2,-h*0.75],[0,-h],[w/2,-h*0.75],[w/2,0]],body);
 poly(c,[[-w/2,-h*0.75],[0,-h],[0,0],[-w/2,0]],hi);c.restore()}
function crystals(c,x,y,s,seed,A,t,P,d){const r=mulberry(seed|0),n=3+Math.floor(r()*4),body=mix(mix(P.crys,P.rockS,0.35),P.haze,d),hi=mix(mix(P.crys,'#ffffff',0.25),P.haze,d);
 const pul=0.55+0.45*Math.sin(t*1.8+seed*0.7);glow(c,x,y-s*0.4,s*1.3,(0.25+0.45*A.cor)*pul*(1-d*0.6),P.glow);
 for(let i=0;i<n;i++){const hh=s*(0.45+r()*0.6),ww=s*(0.14+r()*0.12);shard(c,x+(r()-0.5)*s*0.8,y,hh,ww,(r()-0.5)*1.0,body,hi)}
 glow(c,x,y-s*0.3,s*0.5,0.35*pul,P.crys)}
function glyphs(c,x,y,w,seed,A,t,P,sz){const r=mulberry(seed|0),n=Math.max(2,Math.floor(w/(sz*1.6)));
 for(let i=0;i<n;i++){const lit=r()<A.craft*0.85+0.15,gx=x+i*w/n+sz*0.3;if(!lit&&r()<0.5)continue;
  const fl=lit?(0.55+0.35*Math.sin(t*3+i+seed)):0.18;c.strokeStyle=rgba(P.rune,fl);c.lineWidth=1.3;c.beginPath();
  const q=r();if(q<0.33){c.moveTo(gx,y);c.lineTo(gx+sz*0.5,y-sz);c.lineTo(gx+sz,y)}else if(q<0.66){c.moveTo(gx,y-sz);c.lineTo(gx,y);c.lineTo(gx+sz*0.8,y-sz*0.5)}else{c.moveTo(gx,y-sz*0.5);c.lineTo(gx+sz*0.4,y-sz);c.lineTo(gx+sz*0.8,y-sz*0.5);c.lineTo(gx+sz*0.4,y)}
  c.stroke();if(lit)glow(c,gx+sz*0.4,y-sz*0.5,sz*1.4,fl*0.35,P.rune)}}
function lanternAt(c,x,y,s,t,seed,A,P,lit){const fl=0.8+0.12*Math.sin(t*9+seed)+0.08*Math.sin(t*23+seed*3);
 const dim=lit===undefined?1:lit;rect(c,x-s*0.32,y-s*0.1,s*0.64,s*0.12,P.woodS);
 rect(c,x-s*0.26,y,s*0.52,s*0.7,rgba(P.lamp,0.9*dim+0.1));c.strokeStyle=P.woodS;c.lineWidth=Math.max(1,s*0.08);c.strokeRect(x-s*0.26,y,s*0.52,s*0.7);
 c.beginPath();c.moveTo(x,y);c.lineTo(x,y+s*0.7);c.stroke();rect(c,x-s*0.3,y+s*0.7,s*0.6,s*0.1,P.woodS);
 glow(c,x,y+s*0.35,s*3.2,0.55*fl*dim,P.lamp);glow(c,x,y+s*0.35,s*1.2,0.6*fl*dim,'#fff4d0')}
function chainLinks(c,x0,y0,x1,y1,lw,col,hi){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy);if(L<1)return;
 const n=Math.max(2,Math.floor(L/(lw*2.2))),a=Math.atan2(dy,dx),ux=dx/L,uy=dy/L;
 c.lineWidth=Math.max(1,lw*0.35);c.lineCap='butt';c.beginPath();c.strokeStyle=hi;
 for(let i=0;i<n;i+=2){const u=(i+0.5)/n,cx=x0+dx*u,cy=y0+dy*u;c.moveTo(cx-ux*lw*1.2,cy-uy*lw*1.2);c.lineTo(cx+ux*lw*1.2,cy+uy*lw*1.2)}
 c.stroke();c.strokeStyle=col;
 for(let i=1;i<n;i+=2){const u=(i+0.5)/n;c.beginPath();c.ellipse(x0+dx*u,y0+dy*u,lw*1.3,lw*0.5,a,0,7);c.stroke()}}
function dwarf(c,x,y,s,t,seed,col,work){/* worker silhouette: helmet, beard, swinging pick */
 const sw=work?Math.sin(t*4+seed):0;rect(c,x-s*0.22,y-s*0.55,s*0.44,s*0.55,col);
 c.fillStyle=col;c.beginPath();c.arc(x,y-s*0.68,s*0.17,0,7);c.fill();poly(c,[[x-s*0.2,y-s*0.72],[x,y-s*0.98],[x+s*0.2,y-s*0.72]],col);
 c.save();c.translate(x+s*0.12,y-s*0.48);c.rotate(-1.1+sw*0.9);c.strokeStyle=col;c.lineWidth=s*0.07;c.beginPath();c.moveTo(0,0);c.lineTo(s*0.5,0);c.stroke();
 c.beginPath();c.moveTo(s*0.5,-s*0.22);c.quadraticCurveTo(s*0.62,0,s*0.5,s*0.22);c.stroke();c.restore()}

/* ---------- element library: D[type](c,x,y,s,e,A,P,t,d) ; x,y = screen baseline ---------- */
const D={
pine(c,x,y,s,e,A,P,t,d){const g=mix(mix('#2e4a3c',P.dark,0.3),P.haze,d),sn=mix(P.snow,P.haze,d*0.6),w=s*0.42;rect(c,x-s*0.03,y-s*0.15,s*0.06,s*0.15,mix(P.woodS,P.haze,d));
 for(let i=0;i<4;i++){const ty=y-s*0.12-i*s*0.2,ww=w*(1-i*0.2);poly(c,[[x-ww,ty],[x,ty-s*0.34],[x+ww,ty]],g);poly(c,[[x-ww*0.35,ty-s*0.22],[x,ty-s*0.34],[x+ww*0.35,ty-s*0.22]],sn)}},
cabin(c,x,y,s,e,A,P,t,d){const K=kit(P,'wood',d),w=s*1.3;rect(c,x-w/2,y-s*0.6,w,s*0.6,K.m);for(let i=1;i<5;i++)rect(c,x-w/2,y-s*0.6+i*s*0.12,w,1.2,K.s);
 poly(c,[[x-w*0.6,y-s*0.58],[x,y-s],[x+w*0.6,y-s*0.58]],K.s);poly(c,[[x-w*0.6,y-s*0.58],[x,y-s],[x+w*0.6,y-s*0.58],[x+w*0.5,y-s*0.64],[x,y-s*0.92],[x-w*0.5,y-s*0.64]],mix(P.snow,P.haze,d*0.5));
 rect(c,x+w*0.2,y-s*1.05,s*0.12,s*0.3,mix(P.rockS,P.haze,d));const fl=0.8+0.2*Math.sin(t*7+e.seed);rect(c,x-w*0.3,y-s*0.42,s*0.22,s*0.18,rgba(P.lamp,fl));glow(c,x-w*0.3+s*0.11,y-s*0.33,s*0.6,0.5*fl,P.lamp);
 for(let i=0;i<5;i++){const u=posmod(t*0.25+i/5+e.seed,1);c.fillStyle=rgba(P.fog,(1-u)*0.35);c.beginPath();c.arc(x+w*0.26+u*s*0.6+Math.sin(u*6+t)*4,y-s*1.1-u*s*1.2,s*(0.06+u*0.16),0,7);c.fill()}},
viaduct(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),w=s*2.4,n=4,aw=w/n;poly(c,[[x-w/2,y],[x-w/2,y-s],[x+w/2,y-s],[x+w/2,y]],K.m);rect(c,x-w/2,y-s,w,s*0.1,K.l);
 c.fillStyle=mix(P.skyHor,P.haze,0.3);for(let i=0;i<n;i++){const cx=x-w/2+aw*(i+0.5);c.beginPath();c.moveTo(cx-aw*0.36,y);c.lineTo(cx-aw*0.36,y-s*0.55);c.arc(cx,y-s*0.55,aw*0.36,Math.PI,0);c.lineTo(cx+aw*0.36,y);c.fill()}
 const u=posmod(t*0.05+e.seed,1);rect(c,x-w/2+u*w-6,y-s*1.12,12,s*0.1,K.s)},
mouth(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),w=s*1.6;poly(c,[[x-w,y],[x-w*0.7,y-s*0.9],[x-w*0.25,y-s*1.25],[x+w*0.3,y-s*1.2],[x+w*0.8,y-s*0.85],[x+w,y]],K.m);
 poly(c,[[x-w*0.42,y],[x-w*0.42,y-s*0.6],[x,y-s*0.86],[x+w*0.42,y-s*0.6],[x+w*0.42,y]],K.s);/* carved dwarf face above the gate */
 const fy=y-s*0.95;c.fillStyle=K.l;c.beginPath();c.arc(x,fy,s*0.17,Math.PI,0);c.fill();rect(c,x-s*0.2,fy-s*0.02,s*0.4,s*0.06,K.s);
 for(let i=0;i<5;i++)rect(c,x-s*0.15+i*s*0.065,fy+s*0.06,s*0.04,s*0.16-Math.abs(i-2)*s*0.03,K.l);
 const ey=0.7+0.3*Math.sin(t*1.5);glow(c,x-s*0.07,fy-s*0.04,s*0.08,ey*0.6,P.rune);glow(c,x+s*0.07,fy-s*0.04,s*0.08,ey*0.6,P.rune);
 c.fillStyle=rgba(P.lamp,0.55);c.beginPath();c.moveTo(x-w*0.3,y);c.lineTo(x-w*0.3,y-s*0.5);c.lineTo(x,y-s*0.7);c.lineTo(x+w*0.3,y-s*0.5);c.lineTo(x+w*0.3,y);c.fill();glow(c,x,y-s*0.3,s*0.8,0.5,P.lamp);
 glyphs(c,x-w*0.36,y-s*0.64,w*0.72,7,A,t,P,s*0.05);for(const sx of[-1,1]){rect(c,x+sx*w*0.52-4,y-s*0.3,8,s*0.3,K.s);flame(c,x+sx*w*0.52,y-s*0.3,s*0.07,t,sx,P.lamp)}},
colossus(c,x,y,s,e,A,P,t,d){/* carved dwarf king statue: intact early, cracked + crystal-fused deeper */
 const K=kit(P,'rock',d),w=s*0.42;poly(c,[[x-w*0.75,y],[x-w*0.75,y-s*0.08],[x+w*0.75,y-s*0.08],[x+w*0.75,y]],K.s);
 poly(c,[[x-w*0.55,y-s*0.08],[x-w*0.62,y-s*0.6],[x-w*0.3,y-s*0.7],[x+w*0.3,y-s*0.7],[x+w*0.62,y-s*0.6],[x+w*0.55,y-s*0.08]],K.m);
 poly(c,[[x-w*0.3,y-s*0.68],[x-w*0.18,y-s*0.3],[x,y-s*0.22],[x+w*0.18,y-s*0.3],[x+w*0.3,y-s*0.68]],K.l);/* beard */
 c.fillStyle=K.m;c.beginPath();c.arc(x,y-s*0.76,w*0.26,0,7);c.fill();poly(c,[[x-w*0.34,y-s*0.78],[x,y-s*0.98],[x+w*0.34,y-s*0.78]],K.s);
 rect(c,x+w*0.6,y-s*0.95,s*0.03,s*0.87,K.s);rect(c,x+w*0.6-s*0.06,y-s*0.98,s*0.15,s*0.09,K.s);/* hammer */
 glyphs(c,x-w*0.5,y-s*0.12,w,e.seed,A,t,P,s*0.035);const ey=A.craft>0.5?P.rune:P.glow;glow(c,x-w*0.1,y-s*0.77,s*0.04,0.4+0.3*A.cor,ey);glow(c,x+w*0.1,y-s*0.77,s*0.04,0.4+0.3*A.cor,ey);
 if(A.cor>0.25){c.strokeStyle=K.s;c.lineWidth=2;c.beginPath();c.moveTo(x-w*0.1,y-s*0.98);c.lineTo(x+w*0.05,y-s*0.7);c.lineTo(x-w*0.12,y-s*0.45);c.lineTo(x+w*0.1,y-s*0.2);c.stroke()}
 veins(c,x-w*0.5,y-s*0.7,w,s*0.6,e.seed,A,t,P,2);if(A.cor>0.3)crystals(c,x-w*0.55,y-s*0.6,s*0.25*A.cor,e.seed+3,A,t,P,d);if(A.cor>0.5)crystals(c,x+w*0.3,y-s*0.08,s*0.3*A.cor,e.seed+5,A,t,P,d)},
pillarFar(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),w=s*0.18,top=y-s;c.fillStyle=K.m;c.beginPath();c.moveTo(x-w*1.4,y);c.quadraticCurveTo(x-w*0.4,y-s*0.5,x-w*1.3,top-20);c.lineTo(x+w*1.3,top-20);c.quadraticCurveTo(x+w*0.4,y-s*0.5,x+w*1.4,y);c.fill();
 c.strokeStyle=K.l;c.lineWidth=2;c.beginPath();c.moveTo(x-w*0.9,y-4);c.quadraticCurveTo(x-w*0.1,y-s*0.5,x-w*0.9,top);c.stroke();veins(c,x-w,y-s*0.9,w*2,s*0.8,e.seed,A,t,P)},
shaft(c,x,y,s,e,A,P,t,d){c.save();c.globalCompositeOperation='lighter';const a=(0.07+0.04*Math.sin(t*0.6+e.seed))*A.craft;const g=c.createLinearGradient(0,0,0,G);g.addColorStop(0,rgba(P.lamp,a));g.addColorStop(1,rgba(P.lamp,0));
 c.fillStyle=g;c.beginPath();c.moveTo(x-s*0.1,0);c.lineTo(x+s*0.1,0);c.lineTo(x+s*0.5,G);c.lineTo(x-s*0.05,G);c.fill();c.restore()},
furnaceFar(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d);poly(c,[[x-s*0.4,y],[x-s*0.3,y-s*0.7],[x-s*0.1,y-s*0.75],[x-s*0.08,y-s*1.2],[x+s*0.08,y-s*1.2],[x+s*0.1,y-s*0.75],[x+s*0.3,y-s*0.7],[x+s*0.4,y]],K.m);
 const fl=0.7+0.3*Math.sin(t*5+e.seed);c.fillStyle=rgba(P.lamp,fl*0.9);c.beginPath();c.arc(x,y-s*0.25,s*0.13,Math.PI,0);c.lineTo(x+s*0.13,y);c.lineTo(x-s*0.13,y);c.fill();glow(c,x,y-s*0.2,s*0.6,fl*0.45*A.craft+0.1,P.lamp);
 for(let i=0;i<4;i++){const u=posmod(t*0.2+i/4+e.seed,1);c.fillStyle=rgba(P.fog,(1-u)*0.25);c.beginPath();c.arc(x+u*s*0.3,y-s*1.25-u*s*0.9,s*(0.05+u*0.15),0,7);c.fill()}},
monolith(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),r=mulberry(e.seed),w=s*0.22;const pts=[[x-w,y]];for(let i=0;i<6;i++)pts.push([x-w+(r()-0.5)*w*0.5,y-s*(i+1)/6]);pts.push([x+w*0.2,y-s*1.05],[x+w,y-s*0.8]);for(let i=5;i>=0;i--)pts.push([x+w+(r()-0.5)*w*0.5,y-s*i/6]);
 poly(c,pts,K.m);c.fillStyle=K.s;for(let i=0;i<5;i++){c.beginPath();c.arc(x-w*0.4+r()*w*0.8,y-s*(0.15+r()*0.6),2.2,0,7);c.fill()}rect(c,x-w,y-s*0.3,w*2,2,K.l);veins(c,x-w,y-s,w*2,s,e.seed,A,t,P,2);if(A.cor>0.35)crystals(c,x+w*0.6,y-s*0.55,s*0.18,e.seed,A,t,P,d)},
geodeFar(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d);c.fillStyle=K.m;c.beginPath();c.ellipse(x,y-s*0.55,s*0.5,s*0.55,0,0,7);c.fill();c.fillStyle=mix(P.rockS,P.vein,0.15);c.beginPath();c.ellipse(x,y-s*0.55,s*0.36,s*0.42,0,0,7);c.fill();
 const r=mulberry(e.seed);for(let i=0;i<12;i++){const a=i/12*6.28,rx=Math.cos(a)*s*0.36,ry=Math.sin(a)*s*0.42;shard(c,x+rx,y-s*0.55+ry,s*(0.12+r()*0.1),s*0.06,a-Math.PI/2+Math.PI,mix(P.crys,P.haze,d*0.6),mix(P.crys,'#ffffff',0.3))}
 glow(c,x,y-s*0.55,s*0.5,0.35+0.2*Math.sin(t*1.3+e.seed),P.glow)},
chainFar(c,x,y,s,e,A,P,t,d){const sw=Math.sin(t*0.4+e.seed)*8;chainLinks(c,x,-10,x+sw,y+20,s*0.05,mix(P.metal,P.haze,d+0.1),mix(P.rockS,P.haze,d))},
sealRing(c,x,y,s,e,A,P,t,d){const cy=y-s*0.6,R=s*0.45,rot=t*0.15*(e.seed%2?1:-1);c.save();c.translate(x,cy);c.lineWidth=3;
 c.strokeStyle=mix(P.rockL,P.haze,d);c.beginPath();c.arc(0,0,R,0,7);c.stroke();c.beginPath();c.arc(0,0,R*0.72,0,7);c.stroke();c.rotate(rot);
 for(let i=0;i<12;i++){c.rotate(6.28/12);if(i%5===3)continue;c.strokeStyle=rgba(P.rune,0.5+0.3*Math.sin(t*2+i));c.beginPath();c.moveTo(R*0.78,-5);c.lineTo(R*0.92,0);c.lineTo(R*0.78,5);c.stroke()}
 c.restore();glow(c,x,cy,R*1.1,0.18+0.12*Math.sin(t*1.7),P.vein);c.strokeStyle=mix(P.dark,P.haze,d*0.5);c.lineWidth=4;c.beginPath();c.moveTo(x+R*0.2,cy-R);c.lineTo(x-R*0.1,cy-R*0.2);c.lineTo(x+R*0.15,cy+R*0.4);c.stroke()},
heartstone(c,x,y,s,e,A,P,t,d){const cy=y-s*0.98+Math.sin(t*0.8)*8,pul=0.6+0.4*Math.sin(t*1.6);glow(c,x,cy,s*1.1,0.35*pul,P.glow);glow(c,x,cy,s*0.6,0.4*pul,P.vein);
 for(const sx of[-1,1]){chainLinks(c,x+sx*s*0.9,cy-s*0.8,x+sx*s*0.12,cy-s*0.1,6,mix(P.metal,P.haze,d),P.gold);chainLinks(c,x+sx*s*0.9,y+10,x+sx*s*0.12,cy+s*0.15,6,mix(P.metal,P.haze,d),P.gold)}
 poly(c,[[x,cy-s*0.42],[x+s*0.22,cy-s*0.1],[x+s*0.16,cy+s*0.28],[x,cy+s*0.4],[x-s*0.16,cy+s*0.28],[x-s*0.22,cy-s*0.1]],mix(P.crys,P.vein,0.3));
 poly(c,[[x,cy-s*0.42],[x+s*0.22,cy-s*0.1],[x,cy+s*0.05],[x-s*0.22,cy-s*0.1]],mix(P.crys,'#ffffff',0.35));poly(c,[[x,cy+s*0.05],[x+s*0.16,cy+s*0.28],[x,cy+s*0.4]],mix(P.crys,P.dark,0.4));
 glow(c,x,cy,s*0.18,0.8*pul,P.glow);for(let i=0;i<6;i++){const a=t*0.6+i*1.047,ox=Math.cos(a)*s*0.4,oy=Math.sin(a)*s*0.12;shard(c,x+ox,cy+oy+6,s*0.07,s*0.03,a,mix(P.crys,P.haze,d),P.glow)}},
/* --- mid --- */
forge(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),W=kit(P,'wood',d);poly(c,[[x-s*0.45,y],[x-s*0.4,y-s*0.6],[x-s*0.15,y-s*0.7],[x-s*0.12,y-s*1.25],[x+s*0.06,y-s*1.25],[x+s*0.1,y-s*0.7],[x+s*0.4,y-s*0.6],[x+s*0.45,y]],K.m);
 rect(c,x-s*0.45,y-s*0.62,s*0.9,s*0.05,K.l);glyphs(c,x-s*0.38,y-s*0.5,s*0.76,e.seed,A,t,P,s*0.05);const fl=0.75+0.25*Math.sin(t*6+e.seed)*Math.sin(t*2.3);
 c.fillStyle=rgba(mix(P.lamp,'#ff6020',0.4),fl);c.beginPath();c.arc(x,y-s*0.2,s*0.15,Math.PI,0);c.lineTo(x+s*0.15,y);c.lineTo(x-s*0.15,y);c.fill();glow(c,x,y-s*0.18,s*0.9,fl*0.55*(0.4+0.6*A.craft),P.lamp);
 /* crucible pour */ const cx=x+s*0.6;rect(c,cx-2,y-s*1.1,4,s*0.5,W.s);c.save();c.translate(cx,y-s*0.6);c.rotate(0.5+0.15*Math.sin(t*0.7+e.seed));rect(c,-s*0.1,-s*0.02,s*0.2,s*0.12,K.s);c.restore();
 const pour=Math.max(0,Math.sin(t*0.7+e.seed));if(pour>0.2&&A.craft>0.3){c.fillStyle=rgba(P.lamp,0.9);c.fillRect(cx+s*0.08,y-s*0.52,3,s*0.42);glow(c,cx+s*0.09,y-s*0.15,s*0.25,0.6*pour,P.lamp)}
 rect(c,cx-s*0.05,y-s*0.1,s*0.3,s*0.1,K.s);for(let i=0;i<6;i++){const u=posmod(t*0.7+i/6+e.seed,1);glow(c,x+Math.sin(i*3+t)*s*0.2+u*s*0.1,y-s*0.3-u*s*0.6,3,(1-u)*0.9,P.lamp)}
 for(let i=0;i<4;i++){const u=posmod(t*0.18+i/4+e.seed,1);c.fillStyle=rgba(P.fog,(1-u)*0.22);c.beginPath();c.arc(x-s*0.03+u*s*0.25,y-s*1.3-u*s*0.8,s*(0.05+u*0.16),0,7);c.fill()}},
lift(c,x,y,s,e,A,P,t,d){const W=kit(P,'wood',d),M=mix(P.metal,P.haze,d),ph=Math.sin(t*0.35+e.seed),py=lerp(y-s*0.1,y-s*0.9,(ph+1)/2),qy=lerp(y-s*0.9,y-s*0.1,(ph+1)/2);
 rect(c,x-s*0.32,0,s*0.05,y,W.s);rect(c,x+s*0.27,0,s*0.05,y,W.s);c.save();c.translate(x,s*0.08);c.rotate(t*0.6*Math.cos(t*0.35+e.seed));c.strokeStyle=M;c.lineWidth=3;c.beginPath();c.arc(0,0,s*0.14,0,7);c.stroke();for(let i=0;i<4;i++){c.rotate(0.785);c.beginPath();c.moveTo(-s*0.14,0);c.lineTo(s*0.14,0);c.stroke()}c.restore();
 chainLinks(c,x-s*0.14,s*0.1,x-s*0.14,py-s*0.3,4,M,mix(M,'#000',0.3));chainLinks(c,x+s*0.14,s*0.1,x+s*0.14,qy-s*0.12,4,M,mix(M,'#000',0.3));
 rect(c,x-s*0.28,py-s*0.32,s*0.3,s*0.03,W.m);rect(c,x-s*0.28,py,s*0.3,s*0.04,W.m);for(let i=0;i<4;i++)rect(c,x-s*0.28+i*s*0.09,py-s*0.32,2,s*0.32,W.s);
 if(A.craft>0.45)rect(c,x-s*0.2,py-s*0.08,s*0.18,s*0.08,mix(P.rockS,P.haze,d));rect(c,x+s*0.07,qy-s*0.12,s*0.14,s*0.16,mix(P.rockS,P.haze,d))},
scaffold(c,x,y,s,e,A,P,t,d){const W=kit(P,'wood',d),w=s*0.9,lv=3,broken=A.cor>0.45;for(const sx of[-1,1])rect(c,x+sx*w/2-3,y-s,6,s,W.s);
 for(let i=1;i<=lv;i++){const ly=y-s*i/lv;if(broken&&i===2){c.save();c.translate(x-w/2,ly);c.rotate(0.18);rect(c,0,0,w*0.7,6,W.m);c.restore();continue}rect(c,x-w/2-6,ly,w+12,6,W.m);rect(c,x-w/2-6,ly,w+12,1.5,W.l)}
 c.strokeStyle=W.s;c.lineWidth=3;c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x+w/2,y-s/lv);c.moveTo(x+w/2,y-s/lv);c.lineTo(x-w/2,y-2*s/lv);c.stroke();
 const sw=Math.sin(t*1.4+e.seed)*0.22;c.save();c.translate(x+w*0.2,y-s+6);c.rotate(sw);c.strokeStyle=W.s;c.lineWidth=1.5;c.beginPath();c.moveTo(0,0);c.lineTo(0,s*0.12);c.stroke();lanternAt(c,0,s*0.12,s*0.08,t,e.seed,A,P,A.lamp);c.restore();
 if(A.craft>0.35){const col=mix(P.dark,P.haze,d*0.6);dwarf(c,x-w*0.2,y-s/lv,s*0.22,t,e.seed,col,1);if(A.craft>0.6)dwarf(c,x+w*0.15,y-2*s/lv,s*0.22,t,e.seed+2,col,1)}},
aqueduct(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),w=s*1.8,top=y-s;poly(c,[[x-w/2,y],[x-w/2,top],[x+w/2,top],[x+w/2,y]],K.m);rect(c,x-w/2,top,w,s*0.08,K.l);
 c.fillStyle=mix(P.skyHor,P.haze,0.2);for(let i=0;i<3;i++){const cx=x-w/2+w*(i+0.5)/3,aw=w/7;c.beginPath();c.moveTo(cx-aw,y);c.lineTo(cx-aw,y-s*0.5);c.arc(cx,y-s*0.5,aw,Math.PI,0);c.lineTo(cx+aw,y);c.fill()}
 glyphs(c,x-w*0.45,top+s*0.2,w*0.9,e.seed,A,t,P,s*0.05);veins(c,x-w/2,top,w,s,e.seed,A,t,P);
 /* broken spill -> waterfall */ const fx=x+w*0.18;c.fillStyle=mix(P.skyHor,P.haze,0.2);c.fillRect(fx-8,top-2,16,s*0.12);
 const wg=c.createLinearGradient(0,top,0,y);wg.addColorStop(0,rgba(P.water,0.8));wg.addColorStop(1,rgba(P.mist,0.35));c.fillStyle=wg;c.fillRect(fx-7,top+s*0.08,14,y-top);
 c.strokeStyle=rgba(P.mist,0.6);c.lineWidth=1.2;for(let i=0;i<4;i++){const u=posmod(t*1.6+i/4,1);c.beginPath();c.moveTo(fx-5+i*3,top+u*(y-top));c.lineTo(fx-5+i*3,top+u*(y-top)+18);c.stroke()}
 drawFogPuff(c,fx,y,s*0.4,t,P,0.4)},
waterwheel(c,x,y,s,e,A,P,t,d){const W=kit(P,'wood',d),R=s*0.42,cy=y-R-4,rot=t*0.5;c.save();c.translate(x,cy);c.rotate(rot);c.strokeStyle=W.m;c.lineWidth=4;c.beginPath();c.arc(0,0,R,0,7);c.stroke();c.lineWidth=2.5;
 for(let i=0;i<10;i++){c.rotate(0.628);c.beginPath();c.moveTo(0,0);c.lineTo(R,0);c.stroke();rect(c,R-2,-6,8,12,W.s)}c.restore();rect(c,x-4,cy-4,8,8,mix(P.metal,P.haze,d));
 c.fillStyle=rgba(P.water,0.6);c.fillRect(x-R-30,cy-R-8,R+30,6);for(let i=0;i<3;i++){const u=posmod(t*1.4+i/3,1);c.fillStyle=rgba(P.mist,0.5*(1-u));c.fillRect(x-R+i*6,cy-R+u*R*1.4,3,10)}},
runeDoor(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),w=s*0.75;poly(c,[[x-w*0.65,y],[x-w*0.65,y-s*0.75],[x,y-s*1.05],[x+w*0.65,y-s*0.75],[x+w*0.65,y]],K.m);
 poly(c,[[x-w*0.42,y],[x-w*0.42,y-s*0.6],[x,y-s*0.82],[x+w*0.42,y-s*0.6],[x+w*0.42,y]],K.s);rect(c,x-1.5,y-s*0.8,3,s*0.8,mix(P.dark,P.haze,d));
 glyphs(c,x-w*0.36,y-s*0.45,w*0.3,e.seed,A,t,P,s*0.06);glyphs(c,x+w*0.06,y-s*0.45,w*0.3,e.seed+1,A,t,P,s*0.06);
 c.strokeStyle=rgba(P.rune,0.4+0.4*A.craft);c.lineWidth=2;c.beginPath();c.arc(x,y-s*0.6,s*0.12,0,7);c.stroke();
 if(A.cor>0.4){c.strokeStyle=mix(P.dark,P.haze,d*0.5);c.lineWidth=3;c.beginPath();c.moveTo(x-w*0.2,y-s*0.9);c.lineTo(x+w*0.05,y-s*0.55);c.lineTo(x-w*0.1,y-s*0.3);c.lineTo(x+w*0.15,y);c.stroke()}veins(c,x-w*0.6,y-s*0.9,w*1.2,s*0.8,e.seed,A,t,P,2)},
watchtower(c,x,y,s,e,A,P,t,d){const W=kit(P,'wood',d),w=s*0.4;c.strokeStyle=W.s;c.lineWidth=5;c.beginPath();c.moveTo(x-w*0.6,y);c.lineTo(x-w*0.4,y-s);c.moveTo(x+w*0.6,y);c.lineTo(x+w*0.4,y-s);c.stroke();c.lineWidth=2.5;
 for(let i=0;i<4;i++){const ly=y-s*(i+1)/4.2;rect(c,x-w*0.7,ly,w*1.4,5,W.m);c.beginPath();c.moveTo(x-w*0.55,ly+s/4.2);c.lineTo(x+w*0.55,ly);c.stroke()}
 poly(c,[[x-w*0.75,y-s],[x,y-s*1.18],[x+w*0.75,y-s]],W.s);const fy=y-s*1.18;rect(c,x-1,fy-s*0.18,2,s*0.18,W.s);cloth(c,x+1,fy-s*0.18,s*0.16,s*0.07,mix('#8a2a22',P.haze,d),t,e.seed,3);
 lanternAt(c,x+w*0.5,y-s*0.72,s*0.06,t,e.seed,A,P,A.lamp)},
crystalCluster(c,x,y,s,e,A,P,t,d){crystals(c,x,y,s,e.seed,A,t,P,d);veins(c,x-s,y-s*0.3,s*2,s*0.3,e.seed,A,t,P)},
prisonBlock(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),sw=Math.sin(t*0.5+e.seed)*0.05,top=y-s*1.5;c.save();c.translate(x,0);c.rotate(sw);
 chainLinks(c,-s*0.25,-10,-s*0.25,top,5,mix(P.metal,P.haze,d),mix(P.rockS,P.haze,d));chainLinks(c,s*0.25,-10,s*0.25,top,5,mix(P.metal,P.haze,d),mix(P.rockS,P.haze,d));
 rect(c,-s*0.4,top,s*0.8,s*0.6,K.m);rect(c,-s*0.4,top,s*0.8,4,K.l);rect(c,-s*0.18,top+s*0.15,s*0.36,s*0.28,mix(P.dark,P.haze,d*0.5));for(let i=0;i<4;i++)rect(c,-s*0.16+i*s*0.1,top+s*0.15,2,s*0.28,mix(P.metal,P.haze,d));
 glow(c,0,top+s*0.3,s*0.18,0.3+0.2*Math.sin(t*2+e.seed),P.glow);veins(c,-s*0.4,top,s*0.8,s*0.6,e.seed,A,t,P);c.restore()},
cathArch(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),w=s*0.7;for(const sx of[-1,1]){rect(c,x+sx*w-s*0.07,y-s*0.7,s*0.14,s*0.7,K.m);rect(c,x+sx*w-s*0.09,y-s*0.72,s*0.18,s*0.05,K.l)}
 c.strokeStyle=K.m;c.lineWidth=s*0.1;c.beginPath();c.moveTo(x-w,y-s*0.7);c.quadraticCurveTo(x-w,y-s*1.25,x,y-s*1.35);c.quadraticCurveTo(x+w,y-s*1.25,x+w,y-s*0.7);c.stroke();
 glyphs(c,x-w*0.5,y-s*1.12,w,e.seed,A,t,P,s*0.05);crystals(c,x-w,y-s*0.7,s*0.35,e.seed,A,t,P,d);crystals(c,x+w*0.6,y,s*0.4,e.seed+9,A,t,P,d)},
throne(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),g=mix(P.gold,P.haze,d);for(let i=0;i<3;i++)rect(c,x-s*(0.7-i*0.15),y-s*0.08*(i+1),s*(1.4-i*0.3),s*0.08,i%2?K.m:K.l);
 const by=y-s*0.24;rect(c,x-s*0.3,by-s*0.75,s*0.6,s*0.75,K.s);poly(c,[[x-s*0.34,by-s*0.75],[x,by-s*1.0],[x+s*0.34,by-s*0.75]],g);rect(c,x-s*0.36,by-s*0.3,s*0.72,s*0.06,g);
 for(const sx of[-1,1])rect(c,x+sx*s*0.33-s*0.04,by-s*0.4,s*0.08,s*0.4,g);const pul=0.6+0.4*Math.sin(t*1.6);glow(c,x,by-s*0.6,s*0.35,0.5*pul,P.glow);
 poly(c,[[x,by-s*0.75],[x+s*0.07,by-s*0.6],[x,by-s*0.45],[x-s*0.07,by-s*0.6]],mix(P.crys,'#fff',0.2));crystals(c,x-s*0.55,y-s*0.24,s*0.3,e.seed,A,t,P,d);crystals(c,x+s*0.6,y-s*0.16,s*0.35,e.seed+4,A,t,P,d);if(A.secret)secretCrack(c,x-s*1.12,y,s,e,A,P,t)},
/* --- near --- */
beam(c,x,y,s,e,A,P,t,d){const W=kit(P,'wood',d),w=s*0.55,broken=A.cor>0.5&&e.seed%3===0;rect(c,x-w-6,y-s,12,s,W.m);rect(c,x-w-6,y-s,3,s,W.l);
 if(broken){c.save();c.translate(x+w,y);c.rotate(-0.22);rect(c,-6,-s*0.85,12,s*0.85,W.m);c.restore();c.save();c.translate(x-w-6,y-s);c.rotate(0.12);rect(c,0,0,w*2+12,12,W.m);c.restore()}
 else{rect(c,x+w-6,y-s,12,s,W.m);rect(c,x+w-6,y-s,3,s,W.l);rect(c,x-w-12,y-s-4,w*2+24,14,W.m);rect(c,x-w-12,y-s-4,w*2+24,3,W.l);c.strokeStyle=W.s;c.lineWidth=6;c.beginPath();c.moveTo(x-w,y-s+40);c.lineTo(x-w+34,y-s+8);c.moveTo(x+w,y-s+40);c.lineTo(x+w-34,y-s+8);c.stroke()}
 for(let i=0;i<4;i++)rect(c,x-w-6,y-s+20+i*s*0.24,12,2,W.s);veins(c,x-w-8,y-s*0.6,16,s*0.5,e.seed,A,t,P)},
lantern(c,x,y,s,e,A,P,t,d){const L=e.len||120,a=Math.sin(t*1.5+e.seed)*0.18*(0.5+A.hum),lx=x+Math.sin(a)*L,ly=Math.cos(a)*L;c.strokeStyle=mix(P.metal,P.dark,0.4);c.lineWidth=1.5;c.beginPath();c.moveTo(x,0);c.lineTo(lx,ly);c.stroke();
 const flick=A.lamp<0.6?(Math.sin(t*17+e.seed)>0.85-A.lamp?0.35:1):1;lanternAt(c,lx,ly,s*0.11,t,e.seed,A,P,A.lamp*flick)},
pillarNear(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),w=s*0.11;rect(c,x-w,0,w*2,y,K.m);rect(c,x-w,0,w*0.45,y,K.l);rect(c,x+w*0.6,0,w*0.4,y,K.s);
 for(const yy of[y-s*0.12,s*0.12]){rect(c,x-w*1.4,yy-10,w*2.8,20,K.m);rect(c,x-w*1.4,yy-10,w*2.8,4,K.l)}rect(c,x-w*1.2,y-s*0.5,w*2.4,s*0.1,K.s);glyphs(c,x-w,y-s*0.42,w*2,e.seed,A,t,P,s*0.05);
 if(A.cor>0.35){c.strokeStyle=K.s;c.lineWidth=2.5;c.beginPath();c.moveTo(x-w*0.3,s*0.2);c.lineTo(x+w*0.4,s*0.45);c.lineTo(x-w*0.2,s*0.7);c.stroke()}veins(c,x-w,s*0.15,w*2,y-s*0.3,e.seed,A,t,P,2.2)},
chainNear(c,x,y,s,e,A,P,t,d){const L=e.len||200,sw=Math.sin(t*0.9+e.seed)*14;chainLinks(c,x,-6,x+sw,L,6,mix(P.metal,P.haze,d),mix(P.rockS,P.haze,d));c.fillStyle=mix(P.metal,P.haze,d);c.beginPath();c.arc(x+sw,L+8,7,0,7);c.fill()},
crystalNear(c,x,y,s,e,A,P,t,d){crystals(c,x,y,s,e.seed,A,t,P,d)},
stalagmite(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d);poly(c,[[x-s*0.22,y],[x-s*0.05,y-s],[x+s*0.06,y-s*0.92],[x+s*0.24,y]],K.m);poly(c,[[x-s*0.22,y],[x-s*0.05,y-s],[x-s*0.02,y]],K.l);poly(c,[[x-s*0.1,0],[x+s*0.12,0],[x+s*0.01,s*0.55]],K.m);
 const u=posmod(t*0.6+e.seed*0.37,1);c.fillStyle=rgba(P.water,0.85);c.beginPath();c.arc(x+s*0.01,s*0.55+u*(y-s-s*0.55),2,0,7);c.fill()},
kegStack(c,x,y,s,e,A,P,t,d){for(let r=0;r<3;r++)for(let i=0;i<3-r;i++)barrel(c,x+(i-(2-r)/2)*s*0.34,y-r*s*0.33,s*0.32,P,d,r===2&&e.seed%2?'#a02818':0)},
signpost(c,x,y,s,e,A,P,t,d){const W=kit(P,'wood',d);rect(c,x-3,y-s,6,s,W.s);rect(c,x-s*0.3,y-s*0.9,s*0.6,s*0.16,W.m);glyphs(c,x-s*0.25,y-s*0.76,s*0.5,e.seed,A,t,P,s*0.08)},
};
function flame(c,x,y,s,t,seed,fire){const f=1+0.2*Math.sin(t*13+seed*2.1),sw=Math.sin(t*7+seed)*0.15*s;c.fillStyle=rgba(fire,0.95);c.beginPath();c.moveTo(x-s*0.4,y);c.quadraticCurveTo(x-s*0.45,y-s*0.7*f,x+sw,y-s*1.7*f);c.quadraticCurveTo(x+s*0.45,y-s*0.7*f,x+s*0.4,y);c.fill();glow(c,x,y-s*0.6,s*2.5,0.5,fire)}
function cloth(c,x,y,w,h,col,t,seed,amp){c.beginPath();c.moveTo(x,y);const n=6;for(let i=0;i<=n;i++){const u=i/n;c.lineTo(x+w*u,y+Math.sin(t*4+seed+u*5)*amp*u)}for(let i=n;i>=0;i--){const u=i/n;c.lineTo(x+w*u,y+h+Math.sin(t*4+seed+u*5)*amp*u)}c.closePath();c.fillStyle=col;c.fill()}
function barrel(c,x,y,s,P,d,band){const W=kit(P,'wood',d);c.fillStyle=W.m;c.beginPath();c.ellipse(x,y-s*0.5,s*0.4,s*0.5,0,0,7);c.fill();rect(c,x-s*0.4,y-s*0.78,s*0.8,2,band||mix(P.metal,P.haze,d));rect(c,x-s*0.4,y-s*0.24,s*0.8,2,band||mix(P.metal,P.haze,d));rect(c,x-s*0.15,y-s*0.95,s*0.08,s*0.9,W.l)}
function drawFogPuff(c,x,y,s,t,P,a){for(let i=0;i<3;i++){const u=posmod(t*0.5+i/3,1);c.fillStyle=rgba(P.mist,a*(1-u));c.beginPath();c.ellipse(x+(i-1)*s*0.3,y-u*s*0.4,s*(0.3+u*0.4),s*(0.12+u*0.15),0,0,7);c.fill()}}

/* v1.3: the SECRET PASSAGE entrance behind the Heartstone throne: a false wall panel with a hairline crack, a faint draft and a rare glint */
function secretCrack(c,px,y,s,e,A,P,t){const ph=s*0.95,pw=34,pul=0.5+0.5*Math.sin(t*0.9);
 c.fillStyle=rgba(P.rockL,0.10);c.fillRect(px-pw/2,y-ph,pw,ph);c.strokeStyle=rgba(P.rockL,0.2);c.lineWidth=1;c.strokeRect(px-pw/2+0.5,y-ph+0.5,pw-1,ph-1);
 c.strokeStyle=rgba(P.rockS,0.35);for(let i=1;i<5;i++){c.beginPath();c.moveTo(px-pw/2,y-i*ph/5);c.lineTo(px+pw/2,y-i*ph/5);c.stroke()}
 const pts=[[px+1,y],[px-3,y-ph*0.18],[px+2,y-ph*0.34],[px-2,y-ph*0.52],[px+3,y-ph*0.68],[px-1,y-ph*0.84],[px+1,y-ph*0.93]];
 const path=()=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]))};
 c.lineJoin='round';path();c.strokeStyle=rgba(P.dark,0.85);c.lineWidth=2.2;c.stroke();path();c.strokeStyle=rgba('#8fffe6',0.28+0.34*pul);c.lineWidth=1.1;c.stroke();
 glow(c,px,y-ph*0.45,30,0.12+0.1*pul,'#5cffd0');
 const sp=Math.pow(Math.max(0,Math.sin(t*1.4+1)),12);glow(c,px+1,y-ph*0.34,9,0.95*sp,'#e8fffa');
 for(let i=0;i<5;i++){const u=posmod(t*0.17+i/5,1);glow(c,px+3-u*38+Math.sin(u*8+i)*3,y-6-u*34-i*3,2.3,(1-u)*0.55,i%2?'#8fffe6':P.vein)}
 rect(c,px-5,y-1.5,12,2,rgba(P.glow,0.12+0.1*pul))}

D.workers=function(c,x,y,s,e,A,P,t,d){/* dwarves mining a veined rock face; fewer + hunched + glowing eyes deeper */
 const K=kit(P,'rock',d);poly(c,[[x-s*0.2,y],[x-s*0.1,y-s*0.8],[x+s*0.3,y-s],[x+s*0.6,y-s*0.7],[x+s*0.7,y]],K.m);veins(c,x,y-s*0.9,s*0.6,s*0.8,e.seed,{cor:Math.max(0.3,A.cor)},t,P,2);
 crystals(c,x+s*0.25,y-s*0.35,s*0.22,e.seed,A,t,P,d);const col=mix(P.dark,P.haze,d*0.5),n=A.craft>0.55?2:1;
 for(let i=0;i<n;i++){const dx=x-s*0.45-i*s*0.35;c.save();if(A.cor>0.4){c.translate(dx,y);c.rotate(0.12);c.translate(-dx,-y)}dwarf(c,dx,y,s*0.42,t*(A.cor>0.4?0.6:1),e.seed+i*2,col,1);c.restore();
  if(A.cor>0.4)glow(c,dx+2,y-s*0.42*0.68,4,0.9,P.glow)}
 const hit=Math.sin(t*4+e.seed);if(hit>0.9)for(let k=0;k<4;k++)glow(c,x-s*0.1+k*3,y-s*0.4-k*4,3,0.9,P.lamp)};

/* ---------- ground props (par 1, sit on the floor line G) ---------- */
const GP={
cart(c,x,s,A,P,t,e){const M=mix(P.metal,P.dark,0.3),W=kit(P,'wood',0);rect(c,x-40,G-3,80,3,M);poly(c,[[x-24,G-8],[x-28,G-30],[x+28,G-30],[x+24,G-8]],W.m);rect(c,x-28,G-30,56,3,M);rect(c,x-24,G-20,48,2,M);
 for(const sx of[-14,14]){c.fillStyle=P.dark;c.beginPath();c.arc(x+sx,G-6,6,0,7);c.fill();c.fillStyle=M;c.beginPath();c.arc(x+sx,G-6,2,0,7);c.fill()}
 const ore=A.cor>0.4?P.crys:P.gold;for(let i=0;i<6;i++){c.fillStyle=mix(ore,P.rockM,(i%3)*0.25);c.beginPath();c.arc(x-18+i*7,G-31-(i%2)*4,5,0,7);c.fill()}glow(c,x,G-34,26,0.25+0.25*A.cor,A.cor>0.4?P.glow:P.gold)},
barrel(c,x,s,A,P){barrel(c,x,G,26,P,0)},
crate(c,x,s,A,P){const W=kit(P,'wood',0);rect(c,x-15,G-30,30,30,W.m);c.strokeStyle=W.s;c.lineWidth=2;c.strokeRect(x-15,G-30,30,30);c.beginPath();c.moveTo(x-15,G-30);c.lineTo(x+15,G);c.stroke()},
anvil(c,x,s,A,P){const M=mix(P.metal,P.dark,0.35);rect(c,x-10,G-14,20,14,P.woodS);poly(c,[[x-22,G-24],[x+14,G-24],[x+24,G-20],[x+14,G-16],[x-14,G-16]],M);rect(c,x-22,G-25,36,2,mix(P.metal,'#fff',0.2))},
orePile(c,x,s,A,P,t,e){const r=mulberry(e.seed);for(let i=0;i<9;i++){c.fillStyle=mix(P.rockM,P.rockS,r());c.beginPath();c.arc(x-20+r()*40,G-4-r()*12,5+r()*5,0,7);c.fill()}if(A.cor<0.5){for(let i=0;i<3;i++)glow(c,x-12+i*12,G-10,5,0.6,P.gold)}else crystals(c,x,G,18,e.seed,A,t,P,0)},
pick(c,x,s,A,P){c.strokeStyle=P.woodM;c.lineWidth=3;c.beginPath();c.moveTo(x,G);c.lineTo(x+10,G-34);c.stroke();c.strokeStyle=mix(P.metal,P.dark,0.2);c.lineWidth=3;c.beginPath();c.moveTo(x-6,G-26);c.quadraticCurveTo(x+10,G-40,x+26,G-30);c.stroke()},
puddle(c,x,s,A,P,t,e){const w=40+e.seed%30;c.fillStyle=rgba(P.water,0.55);c.beginPath();c.ellipse(x,G+6,w,4,0,0,7);c.fill();c.fillStyle=rgba(P.glow,0.18);c.beginPath();c.ellipse(x-w*0.3,G+5,w*0.3,1.5,0,0,7);c.fill();
 for(let k=0;k<2;k++){const u=posmod(t*0.8+k*0.5+e.seed*0.13,1);c.strokeStyle=rgba(P.mist,0.6*(1-u));c.lineWidth=1;c.beginPath();c.ellipse(x+(e.seed%7-3)*4,G+6,4+u*w*0.6,1+u*3,0,0,7);c.stroke()}},
crystalG(c,x,s,A,P,t,e){crystals(c,x,G,18+A.cor*26,e.seed,A,t,P,0)},
helm(c,x,s,A,P){const M=mix(P.metal,P.dark,0.25);c.fillStyle=M;c.beginPath();c.arc(x,G-2,10,Math.PI,0);c.fill();poly(c,[[x-8,G-8],[x-16,G-18],[x-6,G-10]],mix(P.gold,P.dark,0.3));poly(c,[[x+8,G-8],[x+16,G-18],[x+6,G-10]],mix(P.gold,P.dark,0.3))},
rubble(c,x,s,A,P,t,e){const r=mulberry(e.seed),K=kit(P,'rock',0);for(let i=0;i<6;i++){const w=8+r()*14;poly(c,[[x-30+r()*60,G],[x-30+r()*60-w/2,G-r()*14-4],[x-30+r()*60+w/2,G-r()*10]],r()<0.5?K.m:K.s)}},
lanternPost(c,x,s,A,P,t,e){const W=kit(P,'wood',0);rect(c,x-3,G-70,6,70,W.s);rect(c,x-3,G-70,20,4,W.s);const sw=Math.sin(t*1.7+e.seed)*0.2;c.save();c.translate(x+14,G-66);c.rotate(sw);lanternAt(c,0,4,12,t,e.seed,A,P,A.lamp);c.restore()},
chainPile(c,x,s,A,P){for(let i=0;i<6;i++){c.strokeStyle=i%2?mix(P.metal,P.dark,0.3):P.metal;c.lineWidth=2.5;c.beginPath();c.ellipse(x-25+i*9,G-4-Math.sin(i)*3,6,3,i*0.4,0,7);c.stroke()}},
coins(c,x,s,A,P,t,e){const r=mulberry(e.seed);for(let i=0;i<14;i++){c.fillStyle=mix(P.gold,P.dark,r()*0.5);c.beginPath();c.ellipse(x-24+r()*48,G-2-r()*8*(1-Math.abs(r()-0.5)),4,1.8,0,0,7);c.fill()}glow(c,x,G-6,22,0.25+0.15*Math.sin(t*2+e.seed),P.gold)},
runeTile(c,x,s,A,P,t,e){const a=0.35+0.3*Math.sin(t*1.5+e.seed);c.strokeStyle=rgba(P.vein,a);c.lineWidth=1.5;c.beginPath();c.ellipse(x,G+10,30,5,0,0,7);c.stroke();glow(c,x,G+8,30,a*0.5,P.vein)},
};

/* ---------- foreground (par 1.3, passes OVER the player) ---------- */
const FG={
fgStal(c,x,A,P,t,e){const s=e.s,col=P.dark;poly(c,[[x-s*0.35,-4],[x-s*0.12,s*0.6],[x-s*0.02,s],[x+s*0.1,s*0.55],[x+s*0.4,-4]],col);c.strokeStyle=rgba(P.glow,0.18+0.2*A.cor);c.lineWidth=1.5;c.beginPath();c.moveTo(x-s*0.12,s*0.6);c.lineTo(x-s*0.02,s);c.stroke();
 const u=posmod(t*0.7+e.seed*0.31,1);c.fillStyle=rgba(P.water,0.9);c.beginPath();c.arc(x-s*0.02,s+u*(VH-s),2.4,0,7);c.fill()},
fgBeam(c,x,A,P,t,e){const col=P.dark;rect(c,x-16,0,32,VH,col);rect(c,x-60,30,120,22,col);rect(c,x+12,0,3,VH,rgba(P.lamp,0.12*A.lamp));c.strokeStyle=col;c.lineWidth=10;c.beginPath();c.moveTo(x-14,120);c.lineTo(x-56,52);c.stroke()},
fgChain(c,x,A,P,t,e){const sw=Math.sin(t*0.8+e.seed)*18,L=e.s*1.6;chainLinks(c,x,-6,x+sw,L,10,P.dark,mix(P.dark,P.metal,0.25))},
fgCrystal(c,x,A,P,t,e){const s=e.s,r=mulberry(e.seed);glow(c,x,VH-10,s*1.2,0.25+0.2*Math.sin(t*1.5+e.seed),P.glow);for(let i=0;i<4;i++)shard(c,x+(r()-0.5)*s,VH+6,s*(0.6+r()*0.6),s*0.22,(r()-0.5)*0.9,mix(P.dark,P.crys,0.18),mix(P.dark,P.crys,0.38))},
fgRock(c,x,A,P,t,e){const s=e.s;poly(c,[[x-s,VH],[x-s*0.6,VH-s*0.45],[x-s*0.1,VH-s*0.6],[x+s*0.5,VH-s*0.4],[x+s,VH]],P.dark)},
fgPine(c,x,A,P,t,e){const s=e.s,g='#0c1410';rect(c,x-6,VH-s*0.3,12,s*0.3,g);for(let i=0;i<4;i++){const ty=VH-s*0.2-i*s*0.22,w=s*0.4*(1-i*0.18);poly(c,[[x-w,ty],[x,ty-s*0.36],[x+w,ty]],g)}},
};

/* ---------- areas: the 8 rooms of DWARVEN_MINES_RAID_ROOMS (newRaids.ts) ---------- */
const S=(k,g0,g1,s0,s1)=>({k,g0,g1,s0,s1,at:null}),SA=(k,at,s)=>({k,g0:0,g1:0,s0:s,s1:s,at});
const AREAS=[
{name:'1 · Ironspine Foothills & Mine Mouth',L:5400,out:1,yF:300,yM:372,rail:338,floorRail:0,
 sub:'Map 1/5 = game room 1 (outdoors, no boss). Alpine twilight over snowy granite peaks: dwarven caravan cabins with lit windows and chimney smoke, a timber watchtower, powder kegs, ore carts rolling on a viaduct trestle, miners at work, and the Great Mine Mouth carved with a dwarf-king face at the end. Only a hairline violet vein so far. The brightest map.',
 far:[S('viaduct',380,640,70,100)],mid:[S('pine',110,260,90,150),S('cabin',700,1100,70,90),S('watchtower',1500,2200,150,170),S('workers',1300,1800,60,70)],
 near:[S('pine',260,560,180,260),S('kegStack',1200,1800,80,90),S('signpost',1100,1600,60,70)],props:['cart',800,1400,'crate',500,900,'pick',700,1200,'lanternPost',600,1000,'orePile',700,1200,'rubble',400,800],fg:[['fgPine',700,1100,260,340],['fgRock',600,1000,90,130]]},
{name:'2 · Depth -120m · Great Smeltery & Liftworks',L:5600,yF:340,yM:380,rail:300,floorRail:1,ceil:1,
 sub:'Map 2/5 = game room 2 (boss Foreman Grudak, Ore-Fevered). Warm lantern-lit smeltery: rune-carved furnaces pouring molten ore, counterweight lifts on chains, scaffolds full of working dwarves, an intact dwarf-king colossus, carts on rails above and on the floor, embers. First violet veins creep in. Dwarven craft at its peak.',
 far:[S('pillarFar',600,900,260,300),S('furnaceFar',400,700,120,160),SA('colossus',0.25,240),SA('colossus',0.72,240),S('shaft',700,1000,260,300)],
 mid:[S('forge',700,1100,120,150),S('lift',900,1300,300,320),S('scaffold',600,1000,150,190),S('crystalCluster',1500,2300,50,70),S('workers',1400,1900,60,70)],
 near:[S('beam',420,600,330,330),S('lantern',300,460,100,120),S('pillarNear',1000,1400,405,405),S('kegStack',1100,1700,80,90)],props:['anvil',500,900,'barrel',400,700,'cart',900,1500,'orePile',600,1000,'crate',500,900,'pick',800,1300],fg:[['fgBeam',900,1300,0,0],['fgChain',800,1200,140,200]]},
{name:'3 · Depth -360m · Flooded Cisterns & Aqueducts',L:5800,yF:345,yM:385,rail:310,floorRail:1,ceil:1,
 sub:'Map 3/5 = game room 3 (no boss). The air turns wet: waterfalls from cracked aqueducts, a turning waterwheel, sealed rune-doors, puddles rippling under steady drips, a flooded-quarry watchtower and monolith pillars, carts still running on rails. The colossus is cracked and blight runs along the stone. Cold slate-blue and humid.',
 far:[S('pillarFar',500,800,270,300),S('monolith',700,1100,180,260),S('aqueduct',600,900,140,170),SA('colossus',0.5,240)],mid:[S('aqueduct',700,1100,170,200),S('waterwheel',1300,1800,130,140),S('runeDoor',1100,1600,170,190),S('watchtower',1500,2300,170,190),S('workers',2200,2800,60,70)],
 near:[S('pillarNear',700,1000,405,405),S('lantern',380,560,100,120),S('stalagmite',500,900,90,140),S('beam',900,1400,330,330)],props:['puddle',220,420,'barrel',700,1100,'crystalG',900,1400,'pick',1000,1500,'rubble',700,1100],fg:[['fgStal',380,640,90,150],['fgChain',1000,1500,140,200]]},
{name:'4 · Depth -860m · Amethyst Cathedral & Geode Chasm',L:5760,yF:350,yM:390,rail:0,floorRail:0,ceil:1,
 sub:'Map 4/5 = game room 5 (boss Quarry Warden Halgor, Crystal-Fused). A humid, misty cathedral carved around giant geodes: pointed arches swallowed by amethyst, a crystal-fused colossus, glowing geodes, drifting spores, plus the abyss\'s giant chains, swaying prison blocks and a turning seal-ring. Dwarven lanterns are few and failing.',
 far:[S('pillarFar',450,700,270,300),S('chainFar',320,520,300,300),S('geodeFar',500,800,200,250),S('sealRing',1400,2000,230,260),SA('colossus',0.4,250)],mid:[S('cathArch',800,1200,190,210),S('crystalCluster',300,600,90,140),S('prisonBlock',900,1500,100,120),S('runeDoor',1900,2600,170,180)],
 near:[S('crystalNear',400,700,90,140),S('stalagmite',500,800,100,150),S('lantern',700,1100,100,120),S('pillarNear',1100,1600,405,405),S('chainNear',700,1100,0,0)],props:['puddle',260,460,'crystalG',300,600,'helm',1100,1700,'rubble',800,1200],fg:[['fgStal',320,560,100,170],['fgCrystal',700,1100,70,110]]},
{name:'5 · Depth -1,800m · The Heartstone Vault',L:2480,yF:360,yM:400,rail:0,floorRail:0,ceil:1,
 sub:'Map 5/5 = game room 8 (final boss Thane Borin, Heartstone Vessel). Short boss vault (2480 px like the game). The chained Heartstone floats over Borin\'s gilded throne, shards orbit it, seal-rings turn behind it, prison blocks hang from chains, crystals cover the obsidian, spilled gold glints between rune tiles. The extreme: humid violet with a sickly crystal glow, still readable.',
 far:[S('pillarFar',320,520,280,300),S('sealRing',500,800,230,260),SA('heartstone',0.5,250)],mid:[SA('throne',0.5,150),S('prisonBlock',400,700,100,120),S('crystalCluster',260,460,100,150)],
 near:[S('crystalNear',300,520,100,160),S('chainNear',500,800,0,0)],props:['coins',260,460,'crystalG',200,400,'runeTile',300,500,'helm',700,1000],fg:[['fgCrystal',380,600,90,130]]}

,{name:'6 · SECRET · Depth -2,400m · The Forgotten Deep',L:5600,yF:335,yM:398,rail:0,floorRail:0,ceil:1,lake:1,deep:1,gap:[3300,3950],
 sub:'Secret map 6 (no game room yet), reached by the hidden crack behind the Heartstone throne in map 5. Beyond the dwarven works: raw natural caverns and an older, buried civilisation (crude giant stone heads, spiral-carved ruin arches) older than Khaz-Vaelor. The forgotten dead are still here: slumped dwarf remains with rusted helmets. Bioluminescent corrupted fungus, glowing tendrils, spores, an underground lake. The darkest map (still readable). The exit is a natural cave mouth onto a cliff ledge over a gorge at dawn: another way out on the far side of the mountain. The open space around x 3300-3950 is kept free for a secret mini boss or treasure (not built).',
 far:[S('pillarFar',500,800,280,300),S('shroomFar',380,640,170,280),SA('ancientHead',0.34,280),SA('ancientHead',0.76,240),S('geodeFar',900,1500,140,200)],
 mid:[S('giantShroom',500,900,130,210),S('ruinArch',1100,1700,180,220),S('remains',900,1500,62,72),S('crystalCluster',500,900,60,100),S('monolith',900,1400,140,200)],
 near:[S('stalagmite',400,800,100,160),S('tendril',300,560,0,0),S('giantShroom',900,1400,90,130)],
 props:['fungusG',150,320,'boneG',500,900,'puddle',250,450,'ruinSlab',700,1100,'crystalG',500,900,'coins',900,1500,'helm',900,1500],
 fg:[['fgTendril',300,520,150,260],['fgShroom',700,1100,80,130],['fgStal',500,800,100,160]]}
];
const NA=AREAS.length;
AREAS.forEach((A,i)=>{const u=Math.min(i,4)/4;A.i=i;A.pal=A.deep?palette(5,5,0,1):palette(i,5,A.out);A.cor=A.deep?1:0.06+u*0.94;A.hum=A.deep?1:0.1+u*0.85;A.craft=A.deep?0.03:1-u*0.9;A.lamp=A.deep?0.2:1-u*0.72;A.secret=(i===4);A.ex=[-0.044,0.176,0.139,0.018,-0.221,-0.25][i]});
const PAR={far:0.25,mid:0.5,near:0.8,ground:1,fg:1.3};
function layerRange(A,p){return [HALF*p-HALF-320,(A.L-HALF)*p+HALF+320]}
function build(A){const r=mulberry(1000+A.i*77);A.els={};
 for(const ly of['far','mid','near']){const p=PAR[ly],[x0,x1]=layerRange(A,p),list=[];
  for(const sp of A[ly]){if(sp.at!==null){list.push({k:sp.k,x:(HALF+sp.at*(A.L-2*HALF))*p,s:sp.s0,seed:Math.floor(r()*999)});continue}
   let x=x0+r()*sp.g0*0.6;while(x<x1){list.push({k:sp.k,x,s:lerp(sp.s0,sp.s1,r()),seed:Math.floor(r()*999),len:80+r()*110});x+=lerp(sp.g0*Z,sp.g1*Z,r())/Z*1}}
  /* keep fixed set-pieces clear of repeating far/mid items */
  const fixed=list.filter(e=>A[ly].find(s=>s.k===e.k&&s.at!==null));A.els[ly]=list.filter(e=>fixed.includes(e)||!fixed.some(f=>Math.abs(f.x-e.x)<f.s*1.1&&e.k!=='shaft'))}
 const [g0,g1]=layerRange(A,1),pr=[];for(let j=0;j<A.props.length;j+=3){const k=A.props[j],a=A.props[j+1],b=A.props[j+2];let x=g0+r()*a;while(x<g1){pr.push({k,x,seed:Math.floor(r()*999)});x+=lerp(a,b,r())}}A.els.props=pr.filter(e=>!(Math.abs(e.x-A.exit.x)<170||(A.exit.boss&&Math.abs(e.x-A.exit.boss.x)<150)||(A.exit.entry&&Math.abs(e.x-A.exit.entry.x)<150)||(A.gap&&e.x>A.gap[0]&&e.x<A.gap[1])));
 const [f0,f1]=layerRange(A,PAR.fg),fg=[];for(const [k,a,b,s0,s1] of A.fg){let x=f0+r()*a;while(x<f1){fg.push({k,x,s:lerp(s0,s1,r()),seed:Math.floor(r()*999)});x+=lerp(a,b,r())}}A.els.fg=fg;
 A.wallV=[];for(let j=0;j<16;j++)A.wallV.push({x:r()*(A.L*0.12+VW),y:40+r()*260,seed:Math.floor(r()*999)});
 A.stars=[];for(let j=0;j<90;j++)A.stars.push([r()*VW,r()*200,r()]);A.built=true}

/* ======================= v1.1: VISIBLE EXITS + BOSS GATES =======================
   x values are the game's exitDoorX / bossZoneStartX (newRaids.ts), drawn at ground parallax 1. */
const EXITS=[
{x:5220,kind:'mouth',tag:'DOWN -120m',to:'Great Mine Mouth: carved stone portal with torch-lit stairs leading down into the Smeltery.'},
{x:5480,kind:'lift',tag:'DOWN -360m',to:'Cage elevator over a bottomless shaft, down to the Flooded Cisterns.',boss:{x:4360,name:'Foreman Grudak'}},
{x:5650,kind:'stairs',tag:'DOWN -860m',to:'Sluice gate spilling water onto a flooded stair going down toward the Amethyst Cathedral.'},
{x:5640,kind:'sealgate',tag:'DOWN -1800m',to:'Split warden seal door with violet light and stairs down to the Heartstone Vault.',boss:{x:4420,name:'Quarry Warden Halgor'}},
{x:2360,kind:'upstairs',tag:'UP  SURFACE',to:'Final exit after Thane Borin: a stair climbing out to pale light and the surface.',boss:{x:280,name:'Thane Borin',open:1},secret:{x:900,note:'SECRET: faint crack in a false wall behind the throne (hairline glow, drifting spores, a rare glint); the crack sits at world x about 900 (the Go to secret camera is at 966). Leads to map 6.'}},
{x:5300,kind:'gorge',tag:'OUTSIDE',to:'Natural cave mouth onto a cliff ledge over a gorge at dawn: a second way out, on the far side of the mountain.',entry:{x:200,note:'Entrance: the fissure from the Heartstone Vault'}},
];
AREAS.forEach((A,i)=>{A.exit=EXITS[i]});
function plaque(c,x,y,txt,col,P){c.save();c.font='bold 11px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';const w=c.measureText(txt).width+16;
 c.fillStyle=rgba(P.dark,0.82);c.fillRect(x-w/2,y-9,w,18);c.strokeStyle=rgba(col,0.9);c.lineWidth=1.2;c.strokeRect(x-w/2+0.5,y-8.5,w-1,17);c.fillStyle=rgba(col,0.98);c.fillText(txt,x,y+0.5);c.restore()}
function chevrons(c,x,y,dir,t,col,n){for(let i=0;i<(n||3);i++){const a=Math.max(0,Math.sin(t*3.2-i*0.9)),yy=y+dir*i*13;c.strokeStyle=rgba(col,0.2+0.8*a);c.lineWidth=3;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x-10,yy-dir*5);c.lineTo(x,yy+dir*5);c.lineTo(x+10,yy-dir*5);c.stroke();if(a>0.6)glow(c,x,yy,12,a*0.4,col)}}
function pitRect(c,x0,x1,P,deep){const g=c.createLinearGradient(0,G,0,VH);g.addColorStop(0,rgba(P.dark,0.96));g.addColorStop(1,deep||rgba(P.vig,1));c.fillStyle=g;c.fillRect(x0,G,x1-x0,VH-G);rect(c,x0-2,G,3,VH-G,P.gL);rect(c,x1-1,G,3,VH-G,P.gD)}
function rockMass(c,pts,P,t){poly(c,pts,P.rockM);c.save();c.beginPath();c.moveTo(pts[0][0],pts[0][1]);pts.forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.clip();rect(c,pts[0][0],0,24,VH,rgba(P.rockL,0.5));rect(c,pts[pts.length-1][0]-30,0,30,VH,rgba(P.rockS,0.55));c.restore()}
function braziers(c,x,y,P,t,sd){for(const sx of[-1,1]){rect(c,x+sx-3,y-34,6,34,P.woodS);rect(c,x+sx-8,y-38,16,5,P.metal);flame(c,x+sx,y-40,10,t,sd+sx,P.lamp)}}
const EXD={
mouth(c,x,A,P,t){const W=230,H=250;rockMass(c,[[x-W/2-24,G],[x-W/2-12,G-H*0.7],[x-W*0.25,G-H],[x+W*0.25,G-H],[x+W/2+12,G-H*0.7],[x+W/2+24,G]],P,t);
 const og=c.createLinearGradient(0,G-H*0.78,0,G);og.addColorStop(0,P.dark);og.addColorStop(1,rgba(mix(P.lamp,P.dark,0.45),1));c.fillStyle=og;
 c.beginPath();c.moveTo(x-W*0.34,G);c.lineTo(x-W*0.34,G-H*0.58);c.lineTo(x,G-H*0.78);c.lineTo(x+W*0.34,G-H*0.58);c.lineTo(x+W*0.34,G);c.fill();
 for(let i=0;i<6;i++)rect(c,x-W*0.3+i*8,G-8-i*i*2.4,W*0.6-i*16,2.2,rgba(P.lamp,0.55-i*0.07));glow(c,x,G-50,170,0.55+0.1*Math.sin(t*5),P.lamp);
 const fy=G-H*0.9;c.fillStyle=P.rockL;c.beginPath();c.arc(x,fy,16,Math.PI,0);c.fill();rect(c,x-17,fy-1,34,5,P.rockS);for(let i=0;i<5;i++)rect(c,x-11+i*5,fy+4,3,13-Math.abs(i-2)*3,P.rockL);
 glow(c,x-6,fy-4,7,0.7,P.rune);glow(c,x+6,fy-4,7,0.7,P.rune);glyphs(c,x-W*0.3,G-H*0.8,W*0.6,11,A,t,P,9);braziers(c,x-W/2-30,G,P,t,2);braziers(c,x+W/2+30,G,P,t,5);
 chevrons(c,x,G-H*0.42,1,t,P.rune);plaque(c,x,G-H-16,'\u25BC '+A.exit.tag,P.rune,P)},
lift(c,x,A,P,t){pitRect(c,x-56,x+56,P);for(const sx of[-34,34])rect(c,x+sx-1.5,G+4,3,VH-G,rgba(P.metal,0.5));glow(c,x,G+110,60,0.25+0.1*Math.sin(t*2),P.lamp);
 const top=G-270,bob=Math.sin(t*1.3)*3;for(const sx of[-82,82]){rect(c,x+sx-6,top,12,G-top,P.woodM);rect(c,x+sx-6,top,3,G-top,P.woodL)}rect(c,x-94,top-6,188,12,P.woodM);rect(c,x-94,top-6,188,3,P.woodL);
 c.strokeStyle=P.woodS;c.lineWidth=6;c.beginPath();c.moveTo(x-82,top+60);c.lineTo(x-40,top+8);c.moveTo(x+82,top+60);c.lineTo(x+40,top+8);c.stroke();
 c.save();c.translate(x,top+26);c.rotate(Math.sin(t*0.65)*0.9);c.strokeStyle=P.metal;c.lineWidth=4;c.beginPath();c.arc(0,0,20,0,7);c.stroke();for(let i=0;i<4;i++){c.rotate(0.785);c.beginPath();c.moveTo(-20,0);c.lineTo(20,0);c.stroke()}c.restore();
 const cy=G-104+bob;chainLinks(c,x-16,top+26,x-16,cy,4.5,P.metal,P.rockS);chainLinks(c,x+16,top+26,x+16,cy,4.5,P.metal,P.rockS);
 const cwy=lerp(top+90,G-80,(1-Math.sin(t*0.65))/2);rect(c,x+82-5,cwy-26,10,26,P.rockS);chainLinks(c,x+60,top+26,x+82,cwy-26,3,P.metal,P.rockS);
 rect(c,x-48,cy,96,104,rgba(P.lamp,0.12));c.strokeStyle=P.metal;c.lineWidth=3;c.strokeRect(x-48,cy,96,104);c.lineWidth=1.4;for(let i=1;i<6;i++){c.beginPath();c.moveTo(x-48+i*16,cy);c.lineTo(x-48+i*16,cy+104);c.stroke()}for(let i=1;i<4;i++){c.beginPath();c.moveTo(x-48,cy+i*26);c.lineTo(x+48,cy+i*26);c.stroke()}
 rect(c,x-52,cy-6,104,7,P.woodM);rect(c,x-52,G-4+bob,104,5,P.woodM);lanternAt(c,x,cy+8,11,t,3,A,P,A.lamp);rect(c,x+14,cy+28,34,76,P.dark);
 for(let i=0;i<3;i++){const u=posmod(t*0.9+i/3,1);glow(c,x+54,cy+20+u*30,3,(1-u),P.lamp)}
 chevrons(c,x,top-26,1,t,P.rune);plaque(c,x,top-48,'\u25BC '+A.exit.tag,P.rune,P)},
stairs(c,x,A,P,t){x-=85;const x0=x-70,x1=x+130;pitRect(c,x0,x1,P);const n=8;for(let i=0;i<n;i++){const sx=x0+6+i*15,sy=G+i*11;rect(c,sx,sy,x1-sx,VH-sy,i%2?P.gM:mix(P.gM,P.gD,0.4));rect(c,sx,sy,15,2.5,P.gL);
  const wa=0.5+0.4*Math.sin(t*3-i*0.8);rect(c,sx+2,sy+0.5,11,2,rgba(P.water,0.35+0.4*wa));if(i%2===0)glow(c,sx+8,sy,8,0.2*wa,P.mist)}
 const dg=c.createLinearGradient(x0,G,x1,VH);dg.addColorStop(0,rgba(P.dark,0));dg.addColorStop(1,rgba(P.vig,0.92));c.fillStyle=dg;c.fillRect(x0,G,x1-x0,VH-G);
 /* sluice gate arch with waterfall */ const ax=x-110,aw=64,ah=190;rockMass(c,[[ax-aw/2-18,G],[ax-aw/2-14,G-ah*0.85],[ax-aw/2+6,G-ah-14],[ax+aw/2-6,G-ah-14],[ax+aw/2+14,G-ah*0.85],[ax+aw/2+18,G]],P,t);
 c.fillStyle=P.dark;c.beginPath();c.moveTo(ax-22,G);c.lineTo(ax-22,G-ah*0.7);c.arc(ax,G-ah*0.7,22,Math.PI,0);c.lineTo(ax+22,G);c.fill();
 const wg=c.createLinearGradient(0,G-ah*0.9,0,G);wg.addColorStop(0,rgba(P.water,0.9));wg.addColorStop(1,rgba(P.mist,0.7));c.fillStyle=wg;c.fillRect(ax-14,G-ah*0.7,28,ah*0.7);
 c.strokeStyle=rgba(P.mist,0.8);c.lineWidth=1.3;for(let i=0;i<6;i++){const u=posmod(t*1.7+i/6,1);c.beginPath();c.moveTo(ax-11+i*4.4,G-ah*0.7+u*ah*0.7);c.lineTo(ax-11+i*4.4,G-ah*0.7+u*ah*0.7+14);c.stroke()}
 for(let i=0;i<4;i++)rect(c,ax-18+i*10,G-ah*0.72,2,ah*0.72,P.metal);glow(c,ax,G-8,40,0.25,P.mist);drawFogPuff(c,ax+8,G,56,t,P,0.5);
 for(const px of[x0-4,x1-8]){rect(c,px-2,G-46,5,46,P.woodM);lanternAt(c,px,G-60,9,t,px,A,P,A.lamp)}
 chevrons(c,x+40,G-70,1,t,P.rune);plaque(c,x+30,G-ah-22,'\u25BC '+A.exit.tag,P.rune,P)},
rail(c,x,A,P,t){const W=210,H=200;rockMass(c,[[x-W/2-30,G],[x-W/2-18,G-H*0.8],[x-W*0.2,G-H-20],[x+W*0.2,G-H-20],[x+W/2+18,G-H*0.8],[x+W/2+30,G]],P,t);
 const og=c.createLinearGradient(0,G-H,0,G);og.addColorStop(0,P.vig);og.addColorStop(1,P.dark);c.fillStyle=og;c.fillRect(x-W/2+10,G-H*0.78,W-20,H*0.78);
 glow(c,x,G-62,36,0.5+0.1*Math.sin(t*3),P.lamp);c.strokeStyle=rgba(P.metal,0.8);c.lineWidth=2.4;for(const s of[-1,1]){c.beginPath();c.moveTo(x+s*30,G);c.lineTo(x+s*5,G-62);c.stroke()}
 c.strokeStyle=rgba(P.woodS,0.9);c.lineWidth=3;for(let i=0;i<5;i++){const u=i/5,yy=G-u*u*62-2,w=30-u*25;c.beginPath();c.moveTo(x-w-4,yy);c.lineTo(x+w+4,yy);c.stroke()}
 for(const s of[-1,1]){rect(c,x+s*(W/2-4)-7,G-H*0.8,14,H*0.8,P.woodM);rect(c,x+s*(W/2-4)-7,G-H*0.8,4,H*0.8,P.woodL)}rect(c,x-W/2-6,G-H*0.8-8,W+12,15,P.woodM);rect(c,x-W/2-6,G-H*0.8-8,W+12,4,P.woodL);
 c.strokeStyle=P.woodS;c.lineWidth=7;c.beginPath();c.moveTo(x-W/2+4,G-H*0.8+60);c.lineTo(x-W/2+50,G-H*0.8+8);c.moveTo(x+W/2-4,G-H*0.8+60);c.lineTo(x+W/2-50,G-H*0.8+8);c.stroke();
 rect(c,x-360,G+1,360-28,3,P.metal);for(let sx=x-360;sx<x-30;sx+=22)rect(c,sx,G+4,10,4,P.woodS);
 const u=posmod(t*0.1,1),cx=x-300+u*290,fade=clamp((x-34-cx)/60,0,1);c.save();c.globalAlpha=fade;const M=P.metal;poly(c,[[cx-17,G-7],[cx-20,G-26],[cx+20,G-26],[cx+17,G-7]],P.woodM);rect(c,cx-20,G-27,40,3,M);c.fillStyle=P.dark;c.beginPath();c.arc(cx-10,G-6,4,0,7);c.arc(cx+10,G-6,4,0,7);c.fill();for(let i=0;i<4;i++){c.fillStyle=A.cor>0.35?P.crys:P.gold;c.beginPath();c.arc(cx-12+i*8,G-28,4,0,7);c.fill()}c.restore();
 const sw=Math.sin(t*1.6)*0.2;c.save();c.translate(x-W/2+20,G-H*0.8+6);c.rotate(sw);c.strokeStyle=P.metal;c.lineWidth=1.4;c.beginPath();c.moveTo(0,0);c.lineTo(0,18);c.stroke();lanternAt(c,0,18,11,t,9,A,P,A.lamp);c.restore();
 chevrons(c,x,G-H*0.55,1,t,P.rune);plaque(c,x,G-H-42,'\u25BC '+A.exit.tag,P.rune,P)},
cave(c,x,A,P,t){const W=240,H=230,r=mulberry(77);const pts=[[x-W/2-24,G]];for(let i=0;i<7;i++)pts.push([x-W/2-14+i*6+(r()-0.5)*14,G-H*0.14-i*H*0.12-r()*14]);pts.push([x-W*0.12,G-H-8],[x+W*0.12,G-H+4]);for(let i=6;i>=0;i--)pts.push([x+W/2+14-i*6+(r()-0.5)*14,G-H*0.14-i*H*0.12-r()*14]);pts.push([x+W/2+24,G]);rockMass(c,pts,P,t);
 const gg=c.createRadialGradient(x,G-60,10,x,G-60,W*0.6);gg.addColorStop(0,rgba(mix(P.glow,P.vein,0.5),0.95));gg.addColorStop(0.5,rgba(P.vein,0.45));gg.addColorStop(1,rgba(P.dark,1));c.fillStyle=gg;
 c.beginPath();c.moveTo(x-W*0.36,G);c.lineTo(x-W*0.36,G-H*0.5);c.quadraticCurveTo(x-W*0.3,G-H*0.8,x,G-H*0.8);c.quadraticCurveTo(x+W*0.3,G-H*0.8,x+W*0.36,G-H*0.5);c.lineTo(x+W*0.36,G);c.fill();
 glow(c,x,G-60,150,0.45+0.15*Math.sin(t*1.8),P.glow);crystals(c,x-W*0.4,G,70,31,A,t,P,0);crystals(c,x+W*0.42,G,80,33,A,t,P,0);crystals(c,x-W*0.3,G-H*0.55,34,35,A,t,P,0);crystals(c,x+W*0.3,G-H*0.58,30,37,A,t,P,0);
 c.strokeStyle=P.woodL;c.lineWidth=1.6;const ls=Math.sin(t*1.2)*3;c.beginPath();c.moveTo(x-14,G-H*0.8+6);c.lineTo(x-14+ls,G-12);c.moveTo(x+14,G-H*0.8+6);c.lineTo(x+14+ls,G-12);c.stroke();for(let i=0;i<9;i++){const yy=G-H*0.72+i*(H*0.72-12)/8;c.beginPath();c.moveTo(x-14+ls*(i/8),yy);c.lineTo(x+14+ls*(i/8),yy);c.stroke()}
 for(let i=0;i<3;i++)drawFogPuff(c,x+(i-1)*50,G,50,t+i,P,0.5);chevrons(c,x,G-H*0.95,1,t,P.glow);plaque(c,x,G-H-22,'\u25BC '+A.exit.tag,P.glow,P)},
chainlift(c,x,A,P,t){const x0=x-125,x1=x+125;pitRect(c,x0,x1,P,rgba(mix(P.vein,P.vig,0.6),1));glow(c,x,VH,200,0.35+0.1*Math.sin(t*1.3),P.vein);
 const bob=Math.sin(t*0.9)*4,py=G+bob;for(const sx of[-70,70]){chainLinks(c,x+sx,py,x+sx*0.45,-10,6,P.metal,P.rockS)}for(const sx of[-34,34]){chainLinks(c,x+sx,py,x+sx*0.4,-10,5,P.metal,P.rockS)}
 /* second platform far below */ const dy=G+80+posmod(t*18,100);c.save();c.globalAlpha=0.5;rect(c,x-40,dy,80,6,P.metal);glow(c,x,dy,30,0.3,P.lamp);c.restore();
 rect(c,x-78,py,156,11,P.metal);rect(c,x-78,py,156,3,mix(P.metal,'#ffffff',0.3));rect(c,x-78,py+11,156,4,P.rockS);c.strokeStyle=rgba(P.rune,0.5+0.4*Math.sin(t*2));c.lineWidth=1.6;c.beginPath();c.ellipse(x,py+2,48,4,0,0,7);c.stroke();
 for(const sx of[-84,84]){rect(c,x+sx-3,G-58+bob,6,58+bob,P.woodS);lanternAt(c,x+sx,G-68+bob,10,t,sx,A,P,A.lamp*(Math.sin(t*13+sx)>0.8?0.4:1))}
 chevrons(c,x,G-96,1,t,P.rune);plaque(c,x,G-150,'\u25BC '+A.exit.tag,P.rune,P)},
sealgate(c,x,A,P,t){const R=108,cy=G-R-4,gap=26;const rg=c.createLinearGradient(0,cy-R,0,G);rg.addColorStop(0,rgba(P.vein,0));rg.addColorStop(1,rgba(P.vein,0.5));
 c.fillStyle=P.rockS;c.fillRect(x-R-34,cy-R-30,R*2+68,G-cy+R+30);poly(c,[[x-R-34,G],[x-R-34,cy-R-30],[x+R+34,cy-R-30],[x+R+34,G]],P.rockM);rect(c,x-R-34,cy-R-30,24,G-cy+R+30,rgba(P.rockL,0.45));
 const lg=c.createLinearGradient(x,cy-R,x,G);lg.addColorStop(0,rgba(P.glow,0.55));lg.addColorStop(1,rgba(mix(P.glow,'#ffffff',0.5),0.95));c.fillStyle=lg;c.fillRect(x-gap,cy-R,gap*2,R*2);
 for(let i=0;i<8;i++){rect(c,x-gap+2,cy+R*0.1+i*12,gap*2-4,2,rgba(P.dark,0.45))}
 for(const s of[-1,1]){const cx=x+s*gap;c.fillStyle=mix(P.rockM,P.dark,0.25);c.beginPath();c.arc(cx,cy,R,s<0?Math.PI/2:-Math.PI/2,s<0?Math.PI*1.5:Math.PI/2);c.closePath();c.fill();
  c.strokeStyle=P.rockL;c.lineWidth=3;c.beginPath();c.arc(cx,cy,R-2,s<0?Math.PI/2:-Math.PI/2,s<0?Math.PI*1.5:Math.PI/2);c.stroke();c.strokeStyle=rgba(P.rune,0.55+0.35*Math.sin(t*2+s));c.lineWidth=2;c.beginPath();c.arc(cx,cy,R*0.62,s<0?Math.PI/2:-Math.PI/2,s<0?Math.PI*1.5:Math.PI/2);c.stroke();
  for(let i=0;i<5;i++){const a=(s<0?Math.PI/2:-Math.PI/2)+(i+0.5)*Math.PI/5;c.strokeStyle=rgba(P.rune,0.4+0.4*Math.sin(t*3+i));c.beginPath();c.moveTo(cx+Math.cos(a)*R*0.7,cy+Math.sin(a)*R*0.7);c.lineTo(cx+Math.cos(a)*R*0.9,cy+Math.sin(a)*R*0.9);c.stroke()}}
 glow(c,x,cy,R*1.3,0.4+0.15*Math.sin(t*2),P.glow);const fl=c.createLinearGradient(0,G-6,0,G+14);c.fillStyle=rgba(P.glow,0.35);c.beginPath();c.moveTo(x-gap,G);c.lineTo(x+gap,G);c.lineTo(x+gap*2.8,G+14);c.lineTo(x-gap*2.8,G+14);c.fill();
 chainLinks(c,x-R-20,cy-R,x-R*0.7,cy-R*0.2,5,P.metal,P.rockS);chainLinks(c,x+R+20,cy-R,x+R*0.7,cy-R*0.2,5,P.metal,P.rockS);
 for(let i=0;i<10;i++){const u=posmod(t*0.3+i/10,1);glow(c,x+Math.sin(i*5+t)*gap*0.8,G-u*R*1.6,3,(1-u)*0.8,P.glow)}
 chevrons(c,x,cy-R-62,1,t,P.rune);plaque(c,x,cy-R-86,'\u25BC '+A.exit.tag,P.rune,P)},
upstairs(c,x,A,P,t){x-=14;const W=168,H=240;rockMass(c,[[x-W/2-22,G],[x-W/2-10,G-H*0.72],[x-W*0.22,G-H],[x+W*0.22,G-H],[x+W/2+10,G-H*0.72],[x+W/2+22,G]],P,t);
 const lg=c.createLinearGradient(0,G-H*0.8,0,G);lg.addColorStop(0,rgba(mix(P.glow,'#ffffff',0.6),1));lg.addColorStop(1,rgba(mix(P.glow,P.vein,0.5),1));c.fillStyle=lg;
 c.beginPath();c.moveTo(x-W*0.36,G);c.lineTo(x-W*0.36,G-H*0.55);c.lineTo(x,G-H*0.78);c.lineTo(x+W*0.36,G-H*0.55);c.lineTo(x+W*0.36,G);c.fill();
 glow(c,x,G-H*0.5,190,0.45+0.1*Math.sin(t*1.5),mix(P.glow,'#ffffff',0.5));
 for(let i=0;i<7;i++){const sx=x-W*0.34+i*15,sh=(i+1)*13;rect(c,sx,G-sh,W*0.7-i*15+W*0.02,sh,i%2?P.rockM:P.rockS);rect(c,sx,G-sh,15,2.5,P.rockL)}
 glyphs(c,x-W*0.3,G-H*0.86,W*0.6,19,A,t,P,9);for(let i=0;i<14;i++){const u=posmod(t*0.22+i/14,1);glow(c,x-W*0.25+((i*37)%100)/100*W*0.5,G-u*H*0.7,3,Math.sin(u*Math.PI)*0.8,'#ffffff')}
 braziers(c,x-W/2-28,G,P,t,1);braziers(c,x+W/2+28,G,P,t,4);chevrons(c,x,G-H*0.5-30,-1,t,'#ffffff');plaque(c,x,G-H-16,'\u25B2 '+A.exit.tag,'#ffffff',P)},
};
const BOSSG={
draw(c,x,A,P,t,b){const W=176,H=236,op=b.open||0;rockMass(c,[[x-W/2-26,G],[x-W/2-14,G-H*0.74],[x-W*0.24,G-H],[x+W*0.24,G-H],[x+W/2+14,G-H*0.74],[x+W/2+26,G]],P,t);
 const pul=0.6+0.4*Math.sin(t*2.2),lg=c.createLinearGradient(0,G-H*0.8,0,G);lg.addColorStop(0,rgba(P.vein,0.9));lg.addColorStop(1,rgba(mix(P.glow,P.vein,0.5),0.9*(0.5+0.5*pul)));
 const gw=op?W*0.62:12+8*pul;c.fillStyle=lg;c.fillRect(x-gw/2,G-H*0.72,gw,H*0.72);
 for(const s of[-1,1]){const pw=(W*0.5-gw/2)*(op?0.55:1),px=s<0?x-gw/2-pw:x+gw/2;rect(c,px,G-H*0.72,pw,H*0.72,mix(P.rockS,P.metal,0.25));for(let i=0;i<4;i++)rect(c,px,G-H*0.72+8+i*H*0.18,pw,6,P.metal);c.fillStyle=P.rockL;for(let i=0;i<6;i++){c.beginPath();c.arc(px+(s<0?pw-8:8),G-H*0.72+16+i*28,2.2,0,7);c.fill()}rect(c,px+(s<0?0:pw-3),G-H*0.72,3,H*0.72,P.rockL)}
 poly(c,[[x-W*0.48,G-H*0.72],[x,G-H*0.92],[x+W*0.48,G-H*0.72]],P.rockS);
 if(!op){c.strokeStyle=P.metal;c.lineWidth=5;c.beginPath();c.moveTo(x-W*0.46,G-H*0.66);c.lineTo(x+W*0.46,G-H*0.14);c.moveTo(x+W*0.46,G-H*0.66);c.lineTo(x-W*0.46,G-H*0.14);c.stroke();c.strokeStyle=P.rockL;c.lineWidth=1.5;c.stroke()}
 const hy=G-H*0.5;c.fillStyle=P.rockS;c.beginPath();c.arc(x,hy,18,Math.PI,0);c.fill();rect(c,x-18,hy-1,36,7,P.metal);poly(c,[[x-16,hy-6],[x-30,hy-30],[x-9,hy-16]],P.rockL);poly(c,[[x+16,hy-6],[x+30,hy-30],[x+9,hy-16]],P.rockL);
 glow(c,x-7,hy-4,8,0.5+0.5*pul,P.glow);glow(c,x+7,hy-4,8,0.5+0.5*pul,P.glow);glow(c,x,G-H*0.4,150,0.3+0.2*pul,P.vein);
 c.strokeStyle=rgba(P.vein,0.4+0.5*pul);c.lineWidth=2;c.beginPath();c.ellipse(x,G+9,W*0.62,7,0,0,7);c.stroke();veins(c,x-W/2,G-H*0.9,W,H*0.8,b.x,{cor:Math.max(0.5,A.cor)},t,P,2);
 braziers(c,x-W/2-34,G,P,t,6);braziers(c,x+W/2+34,G,P,t,8);plaque(c,x,G-H-18,(op?'BOSS VAULT · ':'BOSS GATE · ')+b.name,P.glow,P)}};
function drawExits(c,A,t,camX){const P=A.pal,e=A.exit;if(e.entry){const sx=SX(e.entry.x,camX,1);if(sx>-260&&sx<VW+260)EXD.crack(c,sx,A,P,t)}if(e.boss){const sx=SX(e.boss.x,camX,1);if(sx>-260&&sx<VW+260)BOSSG.draw(c,sx,A,P,t,e.boss)}
 const sx=SX(e.x,camX,1);if(sx>-300&&sx<VW+300)EXD[e.kind](c,sx,A,P,t)}
function exitScreenXs(A,camX){const r=[SX(A.exit.x,camX,1)];if(A.exit.entry)r.push(SX(A.exit.entry.x,camX,1));if(A.exit.boss)r.push(SX(A.exit.boss.x,camX,1));return r}

/* ======================= v1.3: SECRET MAP 6 · THE FORGOTTEN DEEP (raw caverns, older buried civilisation, bioluminescent corruption) ======================= */
function spiral(c,x,y,r,col,lw,turns){c.strokeStyle=col;c.lineWidth=lw||1.3;c.beginPath();const n=40;for(let i=0;i<=n;i++){const u=i/n,a=u*Math.PI*2*(turns||2.2),rr=r*u;i?c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):c.moveTo(x,y)}c.stroke()}
D.giantShroom=function(c,x,y,s,e,A,P,t,d){const stalk=mix(mix(P.mist,P.rockM,0.55),P.haze,d),cap=mix(mix(P.glow,P.vein,0.4),P.rockS,0.5),rim=mix(P.glow,'#ffffff',0.15),sw=Math.sin(t*0.7+e.seed)*s*0.03,cy=y-s,pul=0.6+0.4*Math.sin(t*1.4+e.seed);
 c.fillStyle=stalk;c.beginPath();c.moveTo(x-s*0.07,y);c.quadraticCurveTo(x-s*0.05+sw,y-s*0.5,x-s*0.04+sw,cy);c.lineTo(x+s*0.04+sw,cy);c.quadraticCurveTo(x+s*0.05+sw,y-s*0.5,x+s*0.07,y);c.fill();
 glow(c,x+sw,cy,s*0.75,0.3*pul*(1-d*0.5),P.glow);
 c.fillStyle=cap;c.beginPath();c.ellipse(x+sw,cy,s*0.36,s*0.16,0,Math.PI,0);c.quadraticCurveTo(x+sw,cy+s*0.07,x+sw-s*0.36,cy);c.fill();
 c.strokeStyle=rgba(rim,0.55*pul+0.2);c.lineWidth=1.4;c.beginPath();c.ellipse(x+sw,cy,s*0.36,s*0.16,0,Math.PI*1.08,Math.PI*1.92);c.stroke();
 const r=mulberry(e.seed|0);for(let i=0;i<5;i++){const a=Math.PI*(1.15+r()*0.7),rr=s*0.2*r();glow(c,x+sw+Math.cos(a)*s*0.3*r(),cy+Math.sin(a)*s*0.12*r()-s*0.04,s*0.04,0.6*pul,rim)}
 for(let i=0;i<4;i++){const u=posmod(t*0.22+i/4+e.seed*0.13,1);glow(c,x+sw+(i-1.5)*s*0.12+Math.sin(u*6+i)*4,cy+s*0.04+u*s*0.7,2.2,(1-u)*0.8*pul*(1-d*0.6),P.glow)}};
D.shroomFar=function(c,x,y,s,e,A,P,t,d){D.giantShroom(c,x,y,s,e,A,P,t,Math.max(d,0.45))};
D.ancientHead=function(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),w=s*0.5,pul=0.55+0.45*Math.sin(t*1.1+e.seed);c.save();c.translate(x,y);c.rotate(-0.1);
 poly(c,[[-w*0.8,s*0.14],[-w*0.72,-s*0.45],[-w*0.3,-s*0.6],[w*0.3,-s*0.6],[w*0.72,-s*0.45],[w*0.8,s*0.14]],K.m);
 c.fillStyle=K.m;c.beginPath();c.ellipse(0,-s*0.78,w*0.8,s*0.36,0,0,7);c.fill();c.fillStyle=K.l;c.beginPath();c.ellipse(-w*0.18,-s*0.9,w*0.5,s*0.16,-0.15,0,7);c.fill();
 poly(c,[[-w*0.78,-s*0.86],[0,-s*0.97],[w*0.78,-s*0.86],[w*0.7,-s*0.76],[-w*0.7,-s*0.76]],K.s);
 for(const sx of[-1,1]){c.fillStyle=mix(P.dark,P.haze,d*0.5);c.beginPath();c.ellipse(sx*w*0.32,-s*0.73,s*0.085,s*0.055,0,0,7);c.fill();glow(c,sx*w*0.32,-s*0.73,s*0.12,0.65*pul*(1-d*0.4),P.glow)}
 poly(c,[[-w*0.08,-s*0.76],[w*0.08,-s*0.76],[w*0.12,-s*0.55],[-w*0.12,-s*0.55]],K.s);spiral(c,0,-s*0.97+s*0.03,s*0.06,rgba(P.rune,0.55),1.4,2);
 c.strokeStyle=K.l;c.lineWidth=3;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*w*0.22,-s*0.5);c.quadraticCurveTo(i*w*0.26+Math.sin(t*0.5+i)*2,-s*0.2,i*w*0.2,s*0.14);c.stroke()}
 veins(c,-w*0.7,-s*1.1,w*1.4,s*0.7,e.seed,A,t,P,1.6);c.restore();
 for(let i=0;i<6;i++){const gx=x-w*0.7+((i*53+e.seed)%100)/100*w*1.4;glow(c,gx,y-s*(0.95+((i*37)%10)/80),4,0.5*pul,P.glow)}};
D.ruinArch=function(c,x,y,s,e,A,P,t,d){const K=kit(P,'rock',d),w=s*0.62,bw=s*0.2,r=mulberry(e.seed|0);
 for(const sx of[-1,1]){let yy=y;for(let i=0;i<5-(sx>0?2:0);i++){const h=s*(0.15+r()*0.07),ox=(r()-0.5)*4;poly(c,[[x+sx*w+ox-bw/2,yy],[x+sx*w+ox-bw/2+r()*3,yy-h],[x+sx*w+ox+bw/2-r()*3,yy-h],[x+sx*w+ox+bw/2,yy]],i%2?K.m:K.l);c.strokeStyle=K.s;c.lineWidth=1.2;c.strokeRect(x+sx*w+ox-bw/2,yy-h,bw,h);yy-=h}}
 c.strokeStyle=K.m;c.lineWidth=bw*0.8;c.beginPath();c.moveTo(x-w,y-s*0.75);c.quadraticCurveTo(x-w*0.95,y-s*1.12,x-w*0.1,y-s*1.14);c.stroke();
 c.save();c.translate(x+w*0.1,y-s*0.2);c.rotate(0.35);poly(c,[[-bw,0],[bw*0.6,-bw*0.7],[bw*1.2,0]],K.s);c.restore();
 spiral(c,x-w,y-s*0.5,s*0.07,rgba(P.rune,0.45+0.2*Math.sin(t*1.2+e.seed)),1.4,2);spiral(c,x+w,y-s*0.35,s*0.05,rgba(P.rune,0.35),1.2,2);
 for(let i=0;i<5;i++)glow(c,x-w+(r()-0.3)*bw*2,y-s*(0.2+r()*0.6),3,0.5,P.glow);veins(c,x-w-bw,y-s*0.9,bw*2,s*0.8,e.seed,A,t,P,1.4)};
D.remains=function(c,x,y,s,e,A,P,t,d){const bone=mix(mix(P.mist,P.rockL,0.5),P.haze,d*0.4),M=mix(P.metal,P.dark,0.25),pul=0.5+0.5*Math.sin(t*1.7+e.seed);
 c.strokeStyle=bone;c.lineWidth=s*0.05;c.lineCap='round';c.beginPath();c.moveTo(x-s*0.1,y-s*0.15);c.quadraticCurveTo(x-s*0.2,y-s*0.35,x-s*0.12,y-s*0.52);c.stroke();
 c.lineWidth=s*0.035;for(let i=0;i<4;i++){c.beginPath();c.moveTo(x-s*0.17-i*0.002*s,y-s*(0.2+i*0.08));c.quadraticCurveTo(x+s*0.08,y-s*(0.18+i*0.08),x+s*0.03,y-s*(0.1+i*0.08));c.stroke()}
 c.lineWidth=s*0.05;c.beginPath();c.moveTo(x-s*0.1,y-s*0.15);c.lineTo(x+s*0.2,y-s*0.04);c.lineTo(x+s*0.38,y);c.stroke();c.beginPath();c.moveTo(x-s*0.12,y-s*0.45);c.lineTo(x+s*0.1,y-s*0.3);c.lineTo(x+s*0.18,y-s*0.12);c.stroke();
 c.fillStyle=bone;c.beginPath();c.arc(x-s*0.12,y-s*0.6,s*0.1,0,7);c.fill();c.fillStyle=M;c.beginPath();c.arc(x-s*0.12,y-s*0.63,s*0.115,Math.PI,0);c.fill();rect(c,x-s*0.24,y-s*0.64,s*0.24,s*0.03,mix(P.rockS,'#a0461e',0.3));
 for(const sx of[-0.16,-0.08]){c.fillStyle=P.dark;c.beginPath();c.arc(x+s*sx,y-s*0.58,s*0.022,0,7);c.fill();glow(c,x+s*sx,y-s*0.58,s*0.06,0.5*pul,P.glow)}
 c.strokeStyle=P.woodM;c.lineWidth=s*0.04;c.beginPath();c.moveTo(x+s*0.34,y);c.lineTo(x+s*0.22,y-s*0.7);c.stroke();c.strokeStyle=M;c.lineWidth=s*0.05;c.beginPath();c.moveTo(x+s*0.1,y-s*0.62);c.quadraticCurveTo(x+s*0.22,y-s*0.82,x+s*0.36,y-s*0.7);c.stroke()};
D.tendril=function(c,x,y,s,e,A,P,t,d){const L=e.len||120,N=12;let px=x,py=0;c.lineCap='round';
 for(let i=1;i<=N;i++){const u=i/N,nx=x+Math.sin(t*0.9+e.seed*0.7+u*3)*14*u,ny=u*L;c.strokeStyle=mix(mix(P.glow,P.rockS,0.65),P.haze,d);c.lineWidth=3.2*(1-u*0.6);c.beginPath();c.moveTo(px,py);c.lineTo(nx,ny);c.stroke();if(i%4===0)glow(c,nx,ny,5,0.4+0.3*Math.sin(t*2+i+e.seed),P.glow);px=nx;py=ny}
 glow(c,px,py,9,0.8,P.glow);c.fillStyle=rgba(P.glow,0.9);c.beginPath();c.arc(px,py,2.6,0,7);c.fill()};
GP.fungusG=function(c,x,s,A,P,t,e){const r=mulberry(e.seed|0);for(let i=0;i<5;i++){const h=10+r()*18,xx=x-22+i*10+(r()-0.5)*6,pul=0.6+0.4*Math.sin(t*1.5+i+e.seed);rect(c,xx-1,G-h,2,h,mix(P.mist,P.rockM,0.5));c.fillStyle=mix(mix(P.glow,P.vein,0.3),P.rockS,0.4);c.beginPath();c.ellipse(xx,G-h,6+r()*3,3.4,0,Math.PI,0);c.fill();glow(c,xx,G-h,14,0.4*pul,P.glow)}};
GP.boneG=function(c,x,s,A,P,t,e){const bone=mix(P.mist,P.rockL,0.5),r=mulberry(e.seed|0);c.strokeStyle=bone;c.lineWidth=3;c.lineCap='round';for(let i=0;i<4;i++){const a=r()*3,bx=x-20+r()*40;c.beginPath();c.moveTo(bx,G-2-r()*4);c.lineTo(bx+Math.cos(a)*14,G-2-Math.abs(Math.sin(a))*6);c.stroke()}
 c.fillStyle=bone;c.beginPath();c.arc(x+6,G-7,7,0,7);c.fill();c.fillStyle=P.dark;c.beginPath();c.arc(x+4,G-8,1.8,0,7);c.arc(x+9,G-8,1.8,0,7);c.fill()};
GP.ruinSlab=function(c,x,s,A,P,t,e){const K=kit(P,'rock',0);poly(c,[[x-28,G],[x-24,G-12],[x+22,G-14],[x+30,G]],K.m);rect(c,x-24,G-13,46,2,K.l);spiral(c,x,G-7,6,rgba(P.rune,0.4+0.3*Math.sin(t*1.3+e.seed)),1.2,1.8);glow(c,x,G-7,16,0.25,P.rune)};
FG.fgTendril=function(c,x,A,P,t,e){const L=e.s*1.5,N=14;let px=x,py=-6;c.lineCap='round';for(let i=1;i<=N;i++){const u=i/N,nx=x+Math.sin(t*0.7+e.seed*0.5+u*3.2)*22*u,ny=u*L;c.strokeStyle=P.dark;c.lineWidth=9*(1-u*0.7);c.beginPath();c.moveTo(px,py);c.lineTo(nx,ny);c.stroke();px=nx;py=ny}
 glow(c,px,py,16,0.55+0.25*Math.sin(t*2+e.seed),P.glow);c.fillStyle=rgba(P.glow,0.55);c.beginPath();c.arc(px,py,3.5,0,7);c.fill()};
FG.fgShroom=function(c,x,A,P,t,e){const s=e.s,cy=VH-s*1.4,pul=0.6+0.4*Math.sin(t*1.3+e.seed);rect(c,x-s*0.08,cy,s*0.16,VH-cy,P.dark);c.fillStyle=P.dark;c.beginPath();c.ellipse(x,cy,s*0.62,s*0.3,0,Math.PI,0);c.lineTo(x+s*0.62,cy+s*0.05);c.lineTo(x-s*0.62,cy+s*0.05);c.fill();
 c.strokeStyle=rgba(P.glow,0.3+0.35*pul);c.lineWidth=2;c.beginPath();c.ellipse(x,cy,s*0.62,s*0.3,0,Math.PI*1.1,Math.PI*1.9);c.stroke();glow(c,x,cy-s*0.1,s*0.8,0.18*pul,P.glow)};
function drawLake(c,A,t,camX){const P=A.pal,p=0.5,y0=A.yF+8,y1=G-2,h=y1-y0;const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,rgba(mix(P.water,P.dark,0.45),1));g.addColorStop(1,rgba(mix(P.water,P.dark,0.8),1));
 const ramp=(w,a,b)=>clamp((w-a)/(b-a),0,1);c.save();
 for(let sx=0;sx<VW;sx+=6){const w=camX*p+(sx-VW/2)/Z,a=ramp(w,520,800)*(1-ramp(w,2000,2300));if(a<0.02)continue;c.globalAlpha=a;c.fillStyle=g;c.fillRect(sx,y0,6.4,h)}
 for(let sx=0;sx<VW;sx+=14){const w=camX*p+(sx-VW/2)/Z,a=ramp(w,520,800)*(1-ramp(w,2000,2300));if(a<0.05)continue;for(let k=0;k<4;k++){const yy=y0+8+k*(h-14)/4+Math.sin(t*1.2+sx*0.05+k)*1.5;c.globalAlpha=a*0.22*(0.5+0.5*Math.sin(t*1.7+sx*0.11+k*2));c.fillStyle=P.glow;c.fillRect(sx,yy,9,1.2)}}
 for(let i=0;i<16;i++){const wx=i*131+40,sx=VW/2+(wx-camX*p)*Z;if(sx<-10||sx>VW+10)continue;const a=ramp(wx,520,800)*(1-ramp(wx,2000,2300));c.globalAlpha=a*(0.22+0.15*Math.sin(t*1.5+i));const gr=c.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,rgba(P.glow,0.9));gr.addColorStop(1,rgba(P.glow,0));c.fillStyle=gr;c.fillRect(sx-1.5,y0+2,3,h-4)}
 c.restore();}
function chevH(c,x,y,dir,t,col){for(let i=0;i<3;i++){const a=Math.max(0,Math.sin(t*3.2-i*0.9)),xx=x+dir*i*13;c.strokeStyle=rgba(col,0.25+0.75*a);c.lineWidth=3;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(xx-dir*5,y-10);c.lineTo(xx+dir*5,y);c.lineTo(xx-dir*5,y+10);c.stroke()}}
EXD.crack=function(c,x,A,P,t){const H=240;rockMass(c,[[x-110,G],[x-104,G-H*0.7],[x-60,G-H],[x+60,G-H*0.96],[x+104,G-H*0.66],[x+112,G]],P,t);
 /* remnant of dwarven masonry meeting raw rock */ const bx=x-100,bw=66;rect(c,bx,G-190,bw,190,mix(P.rockL,P.rockM,0.5));c.strokeStyle=rgba(P.rockS,0.8);c.lineWidth=1.2;for(let r=0;r<10;r++){const yy=G-r*19;c.beginPath();c.moveTo(bx,yy);c.lineTo(bx+bw,yy);c.stroke();for(let k=0;k<3;k++){const xx=bx+((r%2)?10:24)+k*22;c.beginPath();c.moveTo(xx,yy);c.lineTo(xx,yy-19);c.stroke()}}
 rect(c,bx-6,G-206,bw+14,16,P.rockL);glyphs(c,bx+4,G-170,bw-8,23,A,t,P,7);
 /* the fissure */ const fg=c.createLinearGradient(0,G-H*0.8,0,G);fg.addColorStop(0,rgba(P.dark,1));fg.addColorStop(1,rgba(mix(P.vein,P.dark,0.45),1));c.fillStyle=fg;c.beginPath();c.moveTo(x-12,G);c.lineTo(x-20,G-60);c.lineTo(x-9,G-120);c.lineTo(x-14,G-180);c.lineTo(x+2,G-H*0.82);c.lineTo(x+14,G-170);c.lineTo(x+8,G-110);c.lineTo(x+22,G-55);c.lineTo(x+16,G);c.fill();
 glow(c,x,G-80,120,0.3+0.12*Math.sin(t*1.7),P.vein);c.save();c.globalCompositeOperation='lighter';c.fillStyle=rgba(P.vein,0.1);c.beginPath();c.moveTo(x+16,G);c.lineTo(x+150,G);c.lineTo(x+60,G-70);c.lineTo(x+20,G-60);c.fill();c.restore();
 for(let i=0;i<8;i++){const u=posmod(t*0.22+i/8,1);glow(c,x+10+u*120,G-30-u*60+Math.sin(u*9+i)*6,2.6,(1-u)*0.8,i%2?P.glow:P.vein)}
 chevH(c,x+40,G-H*0.5,-1,t,P.rune);plaque(c,x,G-H-18,'\u25C0 HEARTSTONE VAULT',P.vein,P)};
EXD.gorge=function(c,x,A,P,t){const W=250,H=250,r=mulberry(404),pts=[[x-W/2-70,G]];for(let i=0;i<7;i++)pts.push([x-W/2-48+i*6+(r()-0.5)*14,G-H*0.12-i*H*0.12-r()*12]);pts.push([x-W*0.15,G-H-14],[x+W*0.15,G-H-6]);for(let i=6;i>=0;i--)pts.push([x+W/2+48-i*6+(r()-0.5)*14,G-H*0.12-i*H*0.12-r()*12]);pts.push([x+W/2+70,G]);rockMass(c,pts,P,t);
 const arch=()=>{c.beginPath();c.moveTo(x-W*0.4,G);c.lineTo(x-W*0.4,G-H*0.5);c.quadraticCurveTo(x-W*0.38,G-H*0.86,x,G-H*0.88);c.quadraticCurveTo(x+W*0.38,G-H*0.86,x+W*0.4,G-H*0.5);c.lineTo(x+W*0.4,G);c.closePath()};
 c.save();arch();c.clip();const sg=c.createLinearGradient(0,G-H*0.9,0,G);sg.addColorStop(0,'#35507f');sg.addColorStop(0.45,'#c9889a');sg.addColorStop(0.75,'#ffc08a');sg.addColorStop(1,'#ffe3b0');c.fillStyle=sg;c.fillRect(x-W/2,G-H,W,H);
 glow(c,x+W*0.12,G-H*0.3,110,0.8,'#ffd9a0');c.fillStyle='#fff3d0';c.beginPath();c.arc(x+W*0.12,G-H*0.3,15,0,7);c.fill();
 const rdg=(base,amp,seed,col,k)=>{c.fillStyle=col;c.beginPath();c.moveTo(x-W/2,G);for(let i=0;i<=24;i++){const xx=x-W/2+i*W/24;c.lineTo(xx,base-amp*(0.5+0.5*Math.sin(i*0.9+seed))-amp*0.4*Math.abs(Math.sin(i*0.37+seed*2)))}c.lineTo(x+W/2,G);c.fill()};
 rdg(G-H*0.3,26,1,'#8a82a8');rdg(G-H*0.2,22,3,'#6a7298');rdg(G-H*0.1,14,5,'#4a6a64');c.fillStyle=rgba('#ffe0b0',0.5);c.fillRect(x-W/2,G-H*0.075,W,2);
 for(let i=0;i<3;i++){const cx=x-W*0.3+posmod(t*6+i*80,W*0.9),cy=G-H*(0.55+i*0.08);c.fillStyle=rgba('#ffd0c0',0.45);c.beginPath();c.ellipse(cx,cy,34,6,0,0,7);c.fill()}
 c.strokeStyle='#2a2430';c.lineWidth=1.4;for(let i=0;i<3;i++){const bx=x-W*0.4+posmod(t*18+i*70,W*0.9),by=G-H*(0.62+i*0.05)+Math.sin(t*3+i)*3;c.beginPath();c.moveTo(bx-5,by-2);c.quadraticCurveTo(bx-2,by+1,bx,by);c.quadraticCurveTo(bx+2,by+1,bx+5,by-2);c.stroke()}
 c.restore();
 /* the ledge ends in a gorge */ const lx=x+W*0.42,gx1=lx+190;const gg=c.createLinearGradient(0,G,0,VH);gg.addColorStop(0,rgba('#ffd9b0',0.55));gg.addColorStop(0.4,rgba('#6a6a8c',0.9));gg.addColorStop(1,'#0a0e18');c.fillStyle=gg;c.fillRect(lx,G,gx1-lx,VH-G);
 c.fillStyle=rgba('#ffe0b0',0.35);for(let i=0;i<3;i++){c.beginPath();c.ellipse(lx+60+i*40+Math.sin(t*0.5+i)*10,G+40+i*28,50,6,0,0,7);c.fill()}rect(c,lx-3,G,3,VH-G,P.gL);rect(c,lx-1,G,2,6,'#ffe9c0');
 c.strokeStyle='#58724a';c.lineWidth=1.6;c.lineCap='round';for(let i=0;i<8;i++){const gx=lx-34+i*5,sw=Math.sin(t*2+i)*2.2;c.beginPath();c.moveTo(gx,G);c.quadraticCurveTo(gx+sw*0.5,G-8,gx+sw+1,G-13-(i%3)*3);c.stroke()}
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=rgba('#ffcf9a',0.1);c.beginPath();c.moveTo(x-W*0.4,G-H*0.7);c.lineTo(x-W*0.4,G);c.lineTo(x-W*0.4-240,G);c.lineTo(x-W*0.4-130,G-H*0.32);c.fill();c.restore();glow(c,x-60,G-4,150,0.4,'#ffcf9a');
 c.strokeStyle=rgba('#ffd9a0',0.6);c.lineWidth=3;arch();c.stroke();
 for(let i=0;i<14;i++){const u=posmod(t*0.18+i/14,1);glow(c,x-W*0.5+u*(W*1.1),G-30-((i*41)%90)-u*20,2.2,Math.sin(u*Math.PI)*0.8,'#fff0cc')}
 chevH(c,x-W*0.12,G-H*0.36,1,t,'#ffffff');plaque(c,x,G-H-26,'\u25B6 OUTSIDE \u00B7 FAR SIDE','#ffd9a0',P)};

/* ---------- sky / back wall ---------- */
const SX=(x,camX,p)=>VW/2+(x-camX*p)*Z;
function ridgeH(w,base,amp,seed){const a=Math.abs(posmod(w*0.0045+seed,2)-1),b=Math.abs(posmod(w*0.011+seed*1.3,2)-1);return base-amp*(0.35+0.45*(1-a)+0.2*(1-b))-6*nz(w,seed)}
function ridge(c,camX,p,base,amp,seed,col,snow){const off=camX*p*Z;c.save();c.beginPath();c.moveTo(0,VH);for(let x=0;x<=VW;x+=6)c.lineTo(x,ridgeH(x+off,base,amp,seed));c.lineTo(VW,VH);c.closePath();c.fillStyle=col;c.fill();
 if(snow){c.clip();c.fillStyle=snow;c.beginPath();c.moveTo(0,0);for(let x=0;x<=VW;x+=6){const w=x+off;c.lineTo(x,base-amp*0.62+8*Math.sin(w*0.05+seed)+5*Math.sin(w*0.13))}c.lineTo(VW,0);c.fill();
  c.fillStyle=rgba('#000000',0.12);c.beginPath();c.moveTo(0,VH);for(let x=0;x<=VW;x+=6){const w=x+off;c.lineTo(x,ridgeH(w,base,amp,seed)+(posmod(w*0.0045+seed,2)>1?0:400))}c.lineTo(VW,VH);c.fill()}c.restore()}
function drawSky(c,A,t,camX){const P=A.pal;const g=c.createLinearGradient(0,0,0,G);g.addColorStop(0,P.skyTop);g.addColorStop(1,P.skyHor);c.fillStyle=g;c.fillRect(0,0,VW,VH);
 if(A.out){for(const [x,y,b] of A.stars){c.fillStyle=rgba('#ffffff',(0.25+0.5*b)*(0.6+0.4*Math.sin(t*2+b*20))*(1-y/220));c.fillRect(x,y,1.5,1.5)}
  glow(c,760,80,90,0.35,'#fff2d0');c.fillStyle='#fff6dc';c.beginPath();c.arc(760,80,20,0,7);c.fill();
  ridge(c,camX,0.04,230,120,1,mix(P.rockM,P.haze,0.7),mix(P.snow,P.haze,0.4));ridge(c,camX,0.09,275,90,4,mix(P.rockM,P.haze,0.5),mix(P.snow,P.haze,0.25));
  /* far pine ridge */ const off=camX*0.15*Z;c.fillStyle=mix('#2e4a3c',P.haze,0.55);c.beginPath();c.moveTo(0,VH);for(let x=0;x<=VW;x+=6){const w=x+off;c.lineTo(x,300-10*nz(w,9)-(posmod(w,18)<9?posmod(w,18):18-posmod(w,18))*1.6)}c.lineTo(VW,VH);c.fill();return}
 /* cave back wall: strata + veins */ const p=0.1,off=camX*p*Z;for(let k=0;k<7;k++){const y0=60+k*48;c.fillStyle=k%2?rgba(P.rockS,0.35):rgba(P.rockM,0.18);c.beginPath();c.moveTo(0,y0);
  for(let x=0;x<=VW;x+=12)c.lineTo(x,y0+12*nz(x+off,k*3));for(let x=VW;x>=0;x-=12)c.lineTo(x,y0+26+12*nz(x+off,k*3+1));c.fill()}
 for(const v of A.wallV){const x=v.x*Z-off;if(x<-80||x>VW+80)continue;veins(c,x,v.y,90,70,v.seed,A,t,P,1.4);if(A.cor>0.5&&v.seed%3===0)crystals(c,x+40,v.y+60,10+12*A.cor,v.seed,A,t,P,0.6)}
 if(A.abyss){const ag=c.createLinearGradient(0,250,0,G);ag.addColorStop(0,rgba(P.skyTop,0));ag.addColorStop(1,rgba(P.vig,0.55));c.fillStyle=ag;c.fillRect(0,250,VW,G-250);glow(c,VW/2,G+40,420,0.12+0.05*Math.sin(t),P.vein)}
 if(A.deep){for(const s of A.stars){const x=posmod(s[0]*1.6-off,VW),y=36+s[1]*1.3,a=Math.pow(0.5+0.5*Math.sin(t*1.2+s[2]*20),2);c.fillStyle=rgba(P.glow,0.15+0.5*a);c.fillRect(x,y,2,2);if(s[2]>0.8)glow(c,x,y,6,0.4*a,P.glow)}}
 drawCeil(c,A,t,camX,0.18,40,mix(P.rockS,P.haze,0.35),3);}
function drawCeil(c,A,t,camX,p,depth,col,seed){const off=camX*p*Z;c.fillStyle=col;c.beginPath();c.moveTo(0,0);for(let x=0;x<=VW;x+=10){const w=x+off,sp=posmod(w,70);c.lineTo(x,depth+14*nz(w,seed)+(sp<12?(12-Math.abs(sp-6)*2)*4:0))}c.lineTo(VW,0);c.fill()}

/* ---------- layer drawing ---------- */
function drawLayer(c,A,t,camX,ly,yb){const p=PAR[ly],d=ly==='far'?0.5:ly==='mid'?0.26:0.06;
 for(const e of A.els[ly]){const x=SX(e.x,camX,p);const m=e.k==='heartstone'||e.k==='mouth'||e.k==='sealRing'?e.s*1.8:e.s*1.3+60;if(x<-m||x>VW+m)continue;D[e.k](c,x,yb,e.s,e,A,A.pal,t,d)}}
function drawRail(c,A,t,camX){if(!A.rail)return;const P=A.pal,p=PAR.mid,y=A.rail,W=kit(P,'wood',0.26),off=camX*p*Z;
 for(let x=-posmod(off,110);x<VW+110;x+=110){rect(c,x-4,y,8,A.yM-y,W.s);c.strokeStyle=W.s;c.lineWidth=2.5;c.beginPath();c.moveTo(x,y+8);c.lineTo(x+110,A.yM-4);c.stroke()}
 rect(c,0,y-4,VW,8,W.m);rect(c,0,y-6,VW,2,mix(P.metal,P.haze,0.26));
 const len=A.L*p+VW;for(let k=0;k<4;k++){const wx=posmod(t*70+k*len/4,len)-300,x=SX(wx,camX,p);if(x<-60||x>VW+60)continue;
  const M=mix(P.metal,P.haze,0.3);poly(c,[[x-18,y-8],[x-21,y-26],[x+21,y-26],[x+18,y-8]],W.m);rect(c,x-21,y-26,42,2,M);c.fillStyle=W.s;c.beginPath();c.arc(x-11,y-8,4,0,7);c.arc(x+11,y-8,4,0,7);c.fill();
  const ore=A.cor>0.35?P.crys:P.gold;for(let i=0;i<4;i++){c.fillStyle=ore;c.beginPath();c.arc(x-12+i*8,y-27,4,0,7);c.fill()}glow(c,x,y-28,18,0.3,A.cor>0.35?P.glow:P.gold)}}
function drawGround(c,A,t,camX){const P=A.pal,off=camX*Z;const g=c.createLinearGradient(0,G,0,VH);g.addColorStop(0,P.gM);g.addColorStop(1,P.gD);c.fillStyle=g;c.fillRect(0,G,VW,VH-G);
 rect(c,0,G,VW,4,P.gL);rect(c,0,G+4,VW,2,rgba(P.gD,0.6));for(let x=-posmod(off,64*Z);x<VW;x+=64*Z){rect(c,x,G+6,2,VH-G,rgba(P.gD,0.5))}
 for(let x=-posmod(off,32*Z);x<VW;x+=32*Z){const w=x+off;rect(c,x+6,G+28+((w/32|0)%3)*14,20,2,rgba(P.gL,0.12))}
 if(A.out){c.fillStyle=P.snow;c.beginPath();c.moveTo(0,G+3);for(let x=0;x<=VW;x+=10)c.lineTo(x,G-3-3*Math.abs(nz(x+off,5)));c.lineTo(VW,G+3);c.fill()}
 if(A.hum>0.3){c.fillStyle=rgba(P.glow,0.06*A.hum);c.fillRect(0,G+6,VW,6);for(let x=-posmod(off,140);x<VW;x+=140){c.fillStyle=rgba(P.mist,0.12*A.hum*(0.6+0.4*Math.sin(t*1.3+x)));c.fillRect(x,G+8+Math.sin(x)*3,40,1.5)}}
 if(A.cor>0.3){for(let x=-posmod(off,300*Z);x<VW;x+=300*Z){veins(c,x,G+14,120,60,((x+off)/300|0)+7,A,t,P,1.2)}}
 if(A.floorRail){const M=mix(P.metal,P.dark,0.2);for(let x=-posmod(off,24*Z);x<VW;x+=24*Z)rect(c,x,G+2,10,4,P.woodS);rect(c,0,G-1,VW,3,M);
  const len=A.L+600,wx=posmod(t*90,len)-300,x=SX(wx,camX,1);if(x>-60&&x<VW+60)GP.cart(c,x,0,A,P,t,{seed:3})}
 for(const e of A.els.props){const x=SX(e.x,camX,1);if(x<-80||x>VW+80)continue;GP[e.k](c,x,0,A,P,t,e)}}
function drawFg(c,A,t,camX){const ex=exitScreenXs(A,camX);for(const e of A.els.fg){const x=SX(e.x,camX,PAR.fg);if(x<-220||x>VW+220)continue;let a=1;for(const q of ex)a=Math.min(a,clamp((Math.abs(x-q)-60)/170,0.1,1));c.save();c.globalAlpha=a;FG[e.k](c,x,A,A.pal,t,e);c.restore()}}
function drawMarker(c,A,t){const w=PW*Z,h=PH*Z,x=VW/2-w/2,y=G-h;c.fillStyle='rgba(20,16,30,0.55)';c.fillRect(x,y,w,h);c.strokeStyle='#ffe9a8';c.lineWidth=1.5;c.setLineDash([4,3]);c.strokeRect(x,y,w,h);c.setLineDash([]);
 c.fillStyle='#ffe9a8';c.font='9px system-ui';c.textAlign='center';c.fillText('32x56',VW/2,y-4);c.fillStyle='rgba(255,233,168,0.9)';c.beginPath();c.arc(VW/2,y+12,6,0,7);c.fill()}

/* ---------- ambient FX ---------- */
function drawFx(c,A,t,camX){const P=A.pal,off=camX*Z;
 drawFog(c,A,t,camX,G-20,0.6,14,0.05+0.2*A.hum,1.2);drawFog(c,A,t,camX,250,0.3,8,0.03+0.14*A.hum,1.6);
 if(A.out){for(let i=0;i<110;i++){const sp=20+(i%7)*6,x=posmod(i*97.3-off*(0.4+(i%5)*0.15)+Math.sin(t+i)*20,VW),y=posmod(i*53.1+t*sp,VH);c.fillStyle=rgba(P.snow,0.5+(i%3)*0.15);c.fillRect(x,y,1.5+(i%3),1.5+(i%3))}}
 if(A.i===1){for(let i=0;i<30;i++){const u=posmod(t*0.25+i/30,1),x=posmod(i*131-off*0.7+Math.sin(t*1.5+i)*30,VW);glow(c,x,G-u*360,3,(1-u)*(0.9),A.i===1?P.lamp:P.fog)}}
 const nd=Math.round((1-A.hum)*40);for(let i=0;i<nd;i++){const x=posmod(i*71.7-off*0.85+Math.sin(t*0.4+i)*40,VW),y=posmod(i*37.9+Math.sin(t*0.3+i*2)*30-t*4,G);c.fillStyle=rgba(P.fog,0.35);c.fillRect(x,y,1.6,1.6)}
 if(!A.out){const n=Math.round(4+A.hum*26);for(let i=0;i<n;i++){const per=1.1+(i%5)*0.25,u=posmod(t/per+i*0.37,1),x=posmod(i*157.3-off*0.8,VW),y0=45,y1=G+4;
  if(u<0.82){const v=u/0.82;c.fillStyle=rgba(P.water,0.9);c.beginPath();c.ellipse(x,y0+v*v*(y1-y0),1.6,3,0,0,7);c.fill()}
  else{const v=(u-0.82)/0.18;c.strokeStyle=rgba(P.mist,0.7*(1-v));c.lineWidth=1;c.beginPath();c.ellipse(x,y1,3+v*14,1+v*2.5,0,0,7);c.stroke()}}}
 if(A.deep){for(let i=0;i<46;i++){const u=posmod(t*0.04+i*0.381,1),x=posmod(i*113.7-off*0.75+Math.sin(t*0.5+i)*34,VW),y=G+10-u*(G+20);glow(c,x,y,3+(i%3),0.7*Math.sin(u*Math.PI),i%4?P.glow:P.vein)}}
 const ns=Math.round(A.cor*70);for(let i=0;i<ns;i++){const u=posmod(t*0.05+i*0.618,1),x=posmod(i*89.1-off*0.9+Math.sin(t*0.7+i)*26,VW),y=VH-u*(VH+30);glow(c,x,y,4+(i%3)*2,0.55*Math.sin(u*Math.PI),i%3?P.vein:P.glow);c.fillStyle=rgba(P.glow,0.8*Math.sin(u*Math.PI));c.fillRect(x-1,y-1,2,2)}}
function drawOverlay(c,A,t){const P=A.pal;const ex=A.ex||0;/* exposure step that keeps the cadence even (composite rect, not a filter) */
 if(ex>0){c.save();c.globalCompositeOperation='screen';c.fillStyle=rgba(mix(P.lamp,P.fog,0.5),ex);c.fillRect(0,0,VW,VH);c.restore()}else if(ex<0){c.fillStyle=rgba(P.vig,-ex);c.fillRect(0,0,VW,VH)}
const v=c.createRadialGradient(VW/2,VH*0.55,VH*0.35,VW/2,VH*0.55,VH*1.05);v.addColorStop(0,rgba(P.vig,0));v.addColorStop(1,rgba(P.vig,0.55));c.fillStyle=v;c.fillRect(0,0,VW,VH);
 if(!A.out){const g=c.createLinearGradient(0,0,0,90);g.addColorStop(0,rgba(P.vig,0.5));g.addColorStop(1,rgba(P.vig,0));c.fillStyle=g;c.fillRect(0,0,VW,90)}}


/* ==========================================================================
   CORRUPTED MINES TILES v1 LAYER. Everything above this line is the bg v1.3
   code copied verbatim (sky/back wall, far, mid, near, exits, fg, fx, overlay).
   Below: code-built tiles + layout + walk/jump physics (copied from the approved
   Sand tiles v3 framework). No filters, no images.
   Game scale: view 960x540, zoom 1.08, hero 32x56. Platforms are free rects;
   steps and courses use a 20px module (grid toggle), one-way slabs 18-20px.
   Edge rule: worn/chamfered or rounded corners, per-map lips (snow, soot+iron,
   moss+drips, crystal, gilt+corruption, fungus+tendrils), uneven but readable
   tops, collision = drawn top.
   ========================================================================== */
const F=1000, BODY=420, MOD=20; let NMAP=9;
const PHY={g:1380,jump:548,move:248,coyote:0.135,buf:0.145,cut:0.5,fall:1.35,hang:0.72,maxFall:880,airJumps:1,airJumpK:0.94,stepMax:24};
const GM={area:0,camX:444,camY:F-125,tx:444,anchorY:F-125,t:0,keys:{},touch:{l:0,r:0,j:0,d:0},grid:false,bgOn:true,step:true,map:false,sheet:false,paused:false,
  p:{x:110,y:F,vx:0,vy:0,face:1,on:false,coy:0,buf:0,airJ:1,cutDone:false,drop:0,jprev:false,run:0}};
const LAY=[];
function pc(s){if(s[0]==='#')return hex2(s);const m=s.match(/[\d.]+/g);return[+m[0],+m[1],+m[2]]}
function tm(a,b,t){const A=pc(a),B=pc(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')'}
function ta(a,al){const A=pc(a);return 'rgba('+A.join(',')+','+al+')'}
function hh2(a,b){let h=(Math.imul(a|0,374761393)+Math.imul(b|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
/* per-map style: course pattern, top lip, underside lip */
const STY={
 snow:{course:'ashlar',lip:'snow',under:'icicle',bev:5},
 forge:{course:'banded',lip:'soot',under:'soot',bev:5},
 slate:{course:'slate',lip:'moss',under:'drip',bev:6},
 ameth:{course:'ashlar',lip:'crystal',under:'crystal',bev:5},
 vault:{course:'ashlar',lip:'gold',under:'gold',bev:4},
 falsewall:{course:'ashlar',lip:'gold',under:'gold',bev:4},
 cave:{course:'strata',lip:'fungus',under:'tendril',bev:0,round:9},
 ledge:{course:'strata',lip:'lichen',under:'rubble',bev:0,round:9}
};
const AREA_STY=['snow','forge','slate','ameth','vault','cave'];
function tilePal(A){const P=A.pal,i=A.i;
  const warmLedge={top:'#c9a88a',faceL:'#9a7f6c',face:'#6e5a50',deep:'#2e2428'};
  return {
    top:tm(P.rockL,'#ffffff',0.10), faceL:tm(P.rockL,P.rockM,0.5), face:tm(P.rockM,P.gM,0.2), deep:tm(P.rockS,P.dark,0.3),
    wood:P.woodM, woodL:P.woodL, woodD:P.woodS, metal:P.metal, metalL:tm(P.metal,'#ffffff',0.32), metalD:tm(P.metal,P.dark,0.55),
    line:'rgba(6,5,10,0.78)', rim:tm(P.rockL,'#ffffff',0.38), gold:P.gold, glow:P.glow, crys:P.crys, vein:P.vein, snow:P.snow, lamp:P.lamp, mist:P.mist,
    moss:tm('#4e7a3a',P.rockM,0.3), mossL:tm('#7cae58',P.rockL,0.25), rust:tm('#a0461e',P.rockM,0.25), dark:P.dark, L:warmLedge
  };
}

/* ---------- layout helpers ---------- */
function mkLayout(A,DS,spec){
  const rects=[];
  const push=(x,y,w,h,o)=>rects.push(Object.assign({x,y,w,h,ow:false,st:DS,on:true,ct:0,rt:0},o));
  const seg=(x0,x1,h,st,o)=>push(x0,F-h,x1-x0,BODY+h,Object.assign({st:st||DS,kind:'ground'},o||{}));
  const blk=(x0,x1,h,st,o)=>push(x0,F-h,x1-x0,h+80,Object.assign({st:st||DS,kind:'block'},o||{}));
  const ow=(x0,x1,h,st,o)=>push(x0,F-h,x1-x0,st==='grate'||st==='lift'?16:18,Object.assign({ow:true,st,sty:DS,kind:'plat'},o||{}));
  const ceil=(x0,x1,hb,st,o)=>push(x0,F-hb-420,x1-x0,420,Object.assign({st:st||DS,kind:'ceil'},o||{}));
  spec({seg,blk,ow,ceil,push});
  rects.push({x:-60,y:-2000,w:60,h:5000,ow:false,st:'wall',on:true,wall:true,ct:0,rt:0});
  rects.push({x:A.L,y:-2000,w:60,h:5000,ow:false,st:'wall',on:true,wall:true,ct:0,rt:0});
  return rects;
}
function stairs(seg,x0,step,n,h0,dh,st){for(let i=0;i<n;i++)seg(x0+i*step,x0+(i+1)*step,h0+dh*(i+1),st);return x0+n*step}
/* ---------- MAP LAYOUTS (game coords; F = floor). Floor stays flat around every bg exit / boss gate. ---------- */
function layout1(A){const inter=[];
  const rects=mkLayout(A,'snow',({seg,blk,ow,ceil})=>{
    seg(0,520,0);let x=stairs(seg,520,50,4,0,20);seg(x,1100,80);x=1100;for(let i=1;i<=4;i++){seg(x,x+50,80-20*i);x+=50}
    seg(1300,2000,0,'snow',{rail:1});blk(2060,2180,60);blk(2180,2220,40);seg(2000,3400,0);
    ow(1450,1650,110,'timber');ow(1720,1920,190,'timber');ow(2280,2470,120,'slab');ow(2560,2690,70,'timber');blk(2720,2780,140);
    ceil(3000,3300,150);
    x=stairs(seg,3400,60,3,0,20);seg(x,3900,60);x=3900;for(let i=1;i<=3;i++){seg(x,x+60,60-20*i);x+=60}seg(4080,A.L,0);
    ow(4250,4430,160,'timber');
  });
  inter.push({k:'lantern',x:300,h:0},{k:'cart',x:1700,h:0},{k:'lantern',x:2900,h:0},{k:'ladder',x:4230,h:0,top:160},{k:'chest',x:4360,h:160},{k:'lantern',x:4700,h:0});
  return {rects,inter,boss:null,spawn:110};
}
/* ==========================================================================
   MAP 2 TEST PLAYFIELD (bg v2 layered test). Tiles v1 map 2 was flat, so this
   test adds a clearly marked VERTICAL LIFT SHAFT section (x 2200-2860) that
   drops 1080 px to a lower gallery (F2). Same tiles v1 painters, palette and
   edge rules; shaft walls use a forge-masonry painter (kind 'shaft').
   x 0-2200 = tiles v1 map 2 upper floor unchanged. Lower gallery copies the
   tiles v1 piece types. Boss gate 4360 and cage-lift exit 5480 stay where tiles v1 had them.
   ========================================================================== */
const SHAFT={x0:2200,x1:2860,drop:1080};
function layout2(A){const inter=[];const F2=F+SHAFT.drop;
  const rects=mkLayout(A,'forge',({seg,blk,ow,ceil,push})=>{
    /* upper floor: tiles v1 map 2, x 0-2200 (unchanged pieces) */
    seg(0,500,0);seg(500,1400,0,'forge',{rail:1});let x=stairs(seg,1400,50,3,0,20);seg(x,1900,60);x=1900;for(let i=1;i<=3;i++){seg(x,x+50,60-20*i);x+=50}
    seg(2050,SHAFT.x0,0);
    ow(800,1000,120,'grate');ow(1060,1260,200,'grate');
    /* NEW shaft walls (solid, painted by drawShaftWalls) */
    push(1700,F+250,SHAFT.x0-1700,SHAFT.drop+170+BODY-250,{st:'forge',kind:'shaft',side:'L'});
    push(SHAFT.x1,F-560,200,SHAFT.drop+560-200,{st:'forge',kind:'shaft',side:'R'});
    /* NEW shaft ledges: one-way slabs / grates / chain lift, 154 px apart (double-jump climbable both ways) */
    const L=(x0,x1,d,st)=>push(x0,F+d,x1-x0,st==='grate'||st==='lift'?16:18,{ow:true,st,sty:'forge',kind:'plat'});
    L(2200,2400,154,'slab');L(2480,2680,308,'grate');L(2660,2860,462,'slab');L(2440,2580,616,'lift');L(2220,2400,770,'grate');L(2460,2660,924,'slab');
    /* NEW lower gallery at F2 (tiles v1 piece types) */
    const sg=(x0,x1,h)=>push(x0,F2-h,x1-x0,BODY+h,{st:'forge',kind:'ground'});
    const ow2=(x0,x1,h,st)=>push(x0,F2-h,x1-x0,st==='grate'||st==='lift'?16:18,{ow:true,st,sty:'forge',kind:'plat'});
    sg(SHAFT.x0,3200,0);x=3200;for(let i=1;i<=3;i++){sg(x,x+50,20*i);x+=50}sg(x,3700,60);x=3700;for(let i=1;i<=3;i++){sg(x,x+50,60-20*i);x+=50}sg(3850,A.L,0);
    ow2(3300,3500,190,'grate');ow2(3560,3720,300,'grate');ow2(3950,4080,150,'lift');
    push(4620,F2-160-420,300,420,{st:'forge',kind:'ceil'});
  });
  inter.push({k:'lantern',x:260,h:0},{k:'cart',x:900,h:0},{k:'chest',x:1160,h:200},{k:'lantern',x:1700,h:60},{k:'lantern',x:2080,h:0},
    {k:'lantern',x:3120,h:-SHAFT.drop},{k:'chest',x:3640,h:300-SHAFT.drop},{k:'lantern',x:4180,h:-SHAFT.drop});
  return {rects,inter,boss:4360,spawn:110,low:F2};
}

function layout3(A){const inter=[];
  const rects=mkLayout(A,'slate',({seg,blk,ow,ceil})=>{
    seg(0,480,0);seg(480,520,-20);seg(520,560,-40);seg(560,600,-60);seg(600,1200,-60);seg(1200,1240,-40);seg(1240,1280,-20);seg(1280,2200,0);
    ow(640,840,40,'slab');ow(920,1140,40,'slab');
    blk(1500,1600,80);blk(1600,1650,40);ow(1760,1960,150,'slab');ceil(2050,2420,140);seg(2200,2900,0);
    ow(2450,2580,70,'timber');blk(2620,2690,140);
    let x=stairs(seg,2900,50,4,0,20);seg(x,3500,80);x=3500;for(let i=1;i<=4;i++){seg(x,x+50,80-20*i);x+=50}seg(3700,A.L,0);
    ow(4000,4200,130,'slab');ow(4420,4590,180,'timber');
  });
  inter.push({k:'lantern',x:300,h:0},{k:'ladder',x:4400,h:0,top:180},{k:'chest',x:4520,h:180},{k:'lantern',x:3300,h:80});
  return {rects,inter,boss:null,spawn:110};
}
function layout4(A){const inter=[];
  const rects=mkLayout(A,'ameth',({seg,blk,ow,ceil})=>{
    seg(0,500,0);let x=stairs(seg,500,50,5,0,20);seg(x,1050,100);x=1050;for(let i=1;i<=5;i++){seg(x,x+50,100-20*i);x+=50}seg(1300,A.L,0);
    ow(1450,1650,120,'slab');ow(1720,1920,210,'slab');ow(2000,2200,120,'slab');
    ow(2280,2390,70,'slab');blk(2420,2490,140);ceil(2700,3100,150);blk(3300,3420,60);blk(3420,3470,40);
    ow(3600,3800,130,'slab');
  });
  inter.push({k:'lantern',x:280,h:0},{k:'chest',x:1820,h:210},{k:'lantern',x:3200,h:0},{k:'lantern',x:4000,h:0});
  return {rects,inter,boss:4420,spawn:110};
}
function layout5(A){const inter=[];
  const rects=mkLayout(A,'vault',({seg,blk,ow,push})=>{
    seg(0,A.L,0);blk(0,36,60);blk(36,72,40);
    ow(420,600,125,'slab');
    push(1010,F-160,60,160,{st:'falsewall',kind:'block',nocol:1});   // SECRET false-wall tile: looks solid, walk-through
    ow(1200,1420,140,'slab');ow(1500,1700,230,'slab');ow(1800,2000,140,'slab');
  });
  inter.push({k:'lantern',x:180,h:0},{k:'chest',x:1600,h:230},{k:'lantern',x:2150,h:0});
  return {rects,inter,boss:280,spawn:150};
}
function layout6(A){const inter=[];
  const rects=mkLayout(A,'cave',({seg,blk,ow,ceil,push})=>{
    seg(0,600,0);let x=stairs(seg,600,60,3,0,20);seg(x,1100,60);x=1100;for(let i=1;i<=3;i++){seg(x,x+60,60-20*i);x+=60}
    seg(1280,3300,0);blk(1450,1570,80);blk(1570,1610,40);ow(1700,1880,120,'shroom');ow(1950,2130,200,'shroom');ceil(2350,2750,150);
    seg(3300,3950,0,'cave',{gap:1});                              // reserved: optional secret mini boss / treasure (not built)
    seg(3950,4100,0);x=stairs(seg,4100,60,2,0,20);seg(x,4420,40);x=4420;for(let i=1;i<=2;i++){seg(x,x+60,40-20*i);x+=60}
    seg(4540,4980,0);ow(4150,4330,130,'shroom');
    seg(4980,5405,0,'ledge');                                      // far-side outside ledge rock
    push(5405,-2000,60,5000,{st:'wall',wall:true});                // gorge: the ledge ends here
  });
  inter.push({k:'chest',x:2040,h:200},{k:'lantern',x:4700,h:0,dim:0.5});
  return {rects,inter,boss:null,spawn:330};
}

/* ---------- v1.1 ROOMS: layouts for the 3 new maps (internal 6, 7, 8). Floor stays flat around every exit and boss gate. ---------- */
function layoutQ(A){const inter=[];
  const rects=mkLayout(A,'quarry',({seg,blk,ow,ceil})=>{
    // Zone A: west blasting cliff (stairs up to a cliff top, high ledge, stairs down into the pit)
    seg(0,520,0);let x=stairs(seg,520,50,5,0,20);seg(x,1050,100);x=1050;for(let i=1;i<=5;i++){seg(x,x+50,100-20*i);x+=50}
    ow(300,480,110,'timber');ceil(560,1000,230);
    // Zone B: quarry pit 1 and the 4-floor demolition watchtower (timber), pit floor 80 below the cliff foot
    seg(1300,1360,0);x=1360;for(let i=1;i<=4;i++){seg(x,x+40,-20*i);x+=40}seg(1520,2200,-80);x=2200;for(let i=1;i<=4;i++){seg(x,x+40,-80+20*i);x+=40}
    ow(1580,1860,20,'timber');ow(1640,1840,110,'timber');ow(1700,1900,200,'timber');ow(1760,1960,290,'slab');ow(1960,2160,150,'timber');
    // Zone C: blasted monolith ravine, flat floor with stone monoliths and blasting decks
    seg(2360,A.L,0);blk(2500,2590,160);blk(2590,2630,80);
    ow(2420,2700,120,'slab');ow(2760,3040,230,'timber');ow(3120,3400,120,'slab');ceil(2600,3200,400);ow(3480,3760,200,'timber');blk(3860,3950,140);blk(3815,3860,70);
    // Zone D: Captain Durn's powder-vault arena (flat from the boss gate to the exit)
    ow(4380,4620,150,'timber');ow(5000,5240,150,'timber');ow(4660,4930,260,'slab');
  });
  inter.push({k:'lantern',x:260,h:0},{k:'cart',x:400,h:0},{k:'lantern',x:900,h:100},{k:'ladder',x:1565,h:-80,top:20},{k:'chest',x:1860,h:290},{k:'ladder',x:2405,h:0,top:120},{k:'chest',x:2900,h:230},{k:'lantern',x:3300,h:0},{k:'lantern',x:4000,h:0});
  return {rects,inter,boss:4220,spawn:130};
}
function layoutA(A){const inter=[];
  const sink=(seg,x0)=>{let x=x0;for(let i=1;i<=5;i++){seg(x,x+40,-20*i);x+=40}seg(x,x+140,-100);x+=140;for(let i=1;i<=5;i++){seg(x,x+40,-100+20*i);x+=40}return x};
  const rects=mkLayout(A,'abyss',({seg,blk,ow,ceil})=>{
    seg(0,2140,0);ceil(200,600,230);
    // Cell block I: three decks of iron grates, a chest on the top deck, down the far side with a chain lift
    ow(840,1180,90,'grate');ow(1100,1440,180,'grate');ow(1360,1700,270,'grate');ow(1620,1960,180,'grate');ow(1900,2140,90,'lift');
    // Chain-bridge over the first chasm shelf (the shelf is walkable; the bridge is the clean way across)
    let x=sink(seg,2140);ow(2160,2660,50,'grate');
    // Cell block II
    seg(x,3900,0);ow(2760,3060,100,'grate');ow(2960,3260,190,'grate');ow(3180,3500,280,'grate');ow(3420,3700,190,'grate');ow(3640,3860,100,'lift');
    x=sink(seg,3900);ow(3920,4420,50,'grate');
    // Cell block III + the unsealed causeway (flat to the exit lift)
    seg(x,A.L,0);ow(4440,4720,100,'grate');ow(4620,4900,190,'grate');ow(4820,5100,100,'lift');ow(5240,5440,140,'slab');
  });
  inter.push({k:'lantern',x:300,h:0},{k:'ladder',x:820,h:0,top:90},{k:'chest',x:1520,h:270},{k:'lantern',x:2760,h:0},{k:'chest',x:4760,h:190},{k:'lantern',x:5080,h:0});
  return {rects,inter,boss:null,spawn:130};
}
function layoutS(A){const inter=[];
  const rects=mkLayout(A,'seal',({seg,blk,ow,ceil})=>{
    // Zone A: twin descending seal-causeways (raised entry, lower stair branch, upper gantry)
    seg(0,540,100);let x=540;for(let i=1;i<=5;i++){seg(x,x+50,100-20*i);x+=50}seg(790,A.L,0);
    ow(600,900,190,'grate');ow(980,1300,140,'grate');ceil(1380,1700,230);
    // Zone B: symmetrical 4-layer runic rotunda (floor, ring, gallery, apex altar deck) centred on x 2900
    blk(2260,2360,140);blk(3440,3540,140);
    ow(1800,2240,110,'slab');ow(2680,3120,110,'slab');ow(3560,3820,110,'slab');ow(2040,2540,200,'slab');ow(3260,3740,200,'slab');ow(2560,3240,290,'slab');
    // Zone C: Arch-Runesmith Korin's sundered seal-pit (flat from the boss gate to the exit)
    ow(4300,4540,155,'timber');ow(4980,5220,155,'timber');ow(4620,4900,260,'slab');
  });
  inter.push({k:'lantern',x:200,h:100},{k:'chest',x:2900,h:290},{k:'chest',x:2940,h:0},{k:'lantern',x:1500,h:0},{k:'lantern',x:3850,h:0});
  return {rects,inter,boss:4100,spawn:150};
}

const NOTES=[
 'Snowy carved dwarven stone: snow caps that wrap the worn corners, icicles under the overhang, timber scaffolds with mine posts, carved stone slab, mine rails with a cart, ladder to a chest. Length 5400, exit 5220.',
 'Iron-banded forge stone: iron bands and riveted corner caps, soot lips, hanging iron grates on chains, a chain lift platform, timber scaffold, forge hood ceiling, rails. Boss gate 4360, exit 5480.',
 'Wet slate with moss fringes and live drips, a safe flooded channel with slate slabs across it, aqueduct wall, dripping ceiling, ladder to a chest. Length 5800, exit 5650.',
 'Violet cathedral stone: crystal clusters grow from the corners and under slabs and the ceiling (tops stay clear). Boss gate 4420, exit 5640.',
 'Gilded corrupted vault masonry: gilt trim, violet corruption veins, glowing drips; SECRET false-wall tile at x 1010-1070 (looks solid, walk-through, faint teal hairline crack). Boss arena (Thane Borin), stairs up at 2360.',
 'Raw cave rock with rounded ends, glowing fungus lips and swaying tendrils, giant-mushroom shelves, tendril ceiling. x 3300-3950 kept flat and empty for an optional secret mini boss / treasure (not built). Ends on warm outside ledge rock at the far-side cave mouth (5300); the gorge drop is blocked.'
];
let BUILDERS=[layout1,layout2,layout3,layout4,layout5,layout6];

/* ---------- shape helpers (visual only; collision stays the rect) ---------- */
const PAD_TOP=24, PAD_X=14, PAD_BOT=14;
function solidish(q){return q&&!q.ow&&!q.wall&&!q.nocol&&q.kind!=='ceil'}
function linkNeighbors(rects){
  const g=rects.filter(solidish);
  for(const r of g){r.L=null;r.R=null;if(r.kind==='ceil')continue;
    for(const q of g){if(q===r)continue;if(Math.abs((q.x+q.w)-r.x)<1.6&&q.y<r.y+r.h)r.L=q;if(Math.abs((r.x+r.w)-q.x)<1.6&&q.y<r.y+r.h)r.R=q}}
  for(const r of rects){if(r.kind!=='ceil')continue;r.L=r.R=null}
}
function waveY(x,amp){return Math.sin(x*0.041)*amp+Math.sin(x*0.017+1.7)*amp*0.65+(hh2(x|0,11)-0.5)*amp*0.7}
function S_(r){return STY[r.ow?(r.sty||'snow'):r.st]||STY.snow}
function visY(r,x){const S=S_(r);if(!r.ow&&S.course==='strata')return r.y+Math.abs(waveY(x,1.1))*0.8;return r.y}
function exposed(r,side){const n=side<0?r.L:r.R;if(!n||n.ow)return true;return n.y>r.y+4}
function cornerR(r,side){if(!exposed(r,side))return 0;const S=S_(r);if(S.round){const n=side<0?r.L:r.R;return n?Math.min(S.round,Math.max(4,(n.y-r.y)*0.5)):S.round}
  const n=side<0?r.L:r.R;return n?Math.min(S.bev,Math.max(3,n.y-r.y-2)):S.bev}
function solidPath(c,r,bot){
  const rl=cornerR(r,-1),rr=cornerR(r,1),y=x=>visY(r,x),S=S_(r),jag=S.round?1.4:0;
  c.beginPath();
  c.moveTo(r.x+(rl?hh2(r.x|0,bot|0)*jag:0),bot);
  if(rl){for(let yy=bot;yy>r.y+rl;yy-=10)c.lineTo(r.x+hh2(r.x|0,yy|0)*jag,yy);c.lineTo(r.x,r.y+rl);c.quadraticCurveTo(r.x+rl*0.12,r.y+rl*0.12,r.x+rl,y(r.x+rl))}
  else c.lineTo(r.x,y(r.x));
  for(let x=r.x+rl+4;x<r.x+r.w-rr;x+=4)c.lineTo(x,y(x));
  if(rr){c.lineTo(r.x+r.w-rr,y(r.x+r.w-rr));c.quadraticCurveTo(r.x+r.w-rr*0.12,r.y+rr*0.12,r.x+r.w,r.y+rr);for(let yy=r.y+rr+10;yy<bot;yy+=10)c.lineTo(r.x+r.w-hh2((r.x+r.w)|0,yy|0)*jag,yy)}
  else c.lineTo(r.x+r.w,y(r.x+r.w));
  c.lineTo(r.x+r.w,bot);c.closePath();
}
function ceilPath(c,r,top){const yb=r.y+r.h,rad=S_(r).round?10:6,S=S_(r);const b=x=>yb-(S.round?Math.abs(waveY(x,1.2))*0.8:0);
  c.beginPath();c.moveTo(r.x,top);c.lineTo(r.x,yb-rad);c.quadraticCurveTo(r.x+rad*0.1,yb-rad*0.1,r.x+rad,b(r.x+rad));
  for(let x=r.x+rad+4;x<r.x+r.w-rad;x+=4)c.lineTo(x,b(x));
  c.lineTo(r.x+r.w-rad,b(r.x+r.w-rad));c.quadraticCurveTo(r.x+r.w-rad*0.1,yb-rad*0.1,r.x+r.w,yb-rad);c.lineTo(r.x+r.w,top);c.closePath()}
function slabPath(c,r,tb,bb){const h=r.h;c.beginPath();c.moveTo(r.x+tb,r.y);c.lineTo(r.x+r.w-tb,r.y);c.quadraticCurveTo(r.x+r.w,r.y,r.x+r.w,r.y+tb+1);
  c.lineTo(r.x+r.w,r.y+h-bb);c.lineTo(r.x+r.w-bb,r.y+h);c.lineTo(r.x+bb,r.y+h);c.lineTo(r.x,r.y+h-bb);c.lineTo(r.x,r.y+tb+1);c.quadraticCurveTo(r.x,r.y,r.x+tb,r.y);c.closePath()}
/* ---------- courses (block lines follow the 20px steps; rows anchored to F) ---------- */
function courses(c,r,x0,x1,yA,yB,T,S){
  const fc=S.course;
  if(fc==='strata'){let yy=yA,k=0;while(yy<yB){const th=8+hh2((r.x|0)+3,k)*16,col=k%3===0?T.deep:k%3===1?T.faceL:T.face;c.fillStyle=col;c.globalAlpha=k%3===1?0.28:0.42;
      c.beginPath();c.moveTo(x0,yy+Math.sin(x0*0.01+k)*3);for(let x=x0;x<=x1+10;x+=10)c.lineTo(x,yy+Math.sin(x*0.01+k)*3+(x-x0)*0.012);c.lineTo(x1+10,yy+th+6);c.lineTo(x0,yy+th);c.fill();yy+=th;k++}
    c.globalAlpha=1;c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=1.2;
    for(let gx=Math.floor(x0/37)*37;gx<x1;gx+=37){const v=hh2(gx,(r.y|0)+5);if(v<0.45){c.beginPath();c.moveTo(gx,yA+6+v*30);c.lineTo(gx+5,yA+18+v*40);c.lineTo(gx+1,yA+30+v*50);c.stroke()}}
    for(let gx=Math.floor(x0/16)*16;gx<x1;gx+=16)for(let gy=yA+8;gy<yB;gy+=14){const v=hh2(gx,gy|0);if(v<0.07){c.fillStyle=v<0.03?ta(T.top,0.35):'rgba(0,0,0,.3)';c.beginPath();c.ellipse(gx+v*120,gy,2.5,1.6,0,0,7);c.fill()}}
    return}
  const ch=fc==='slate'?10:20;
  const row0=Math.floor((yA-F)/ch);
  for(let k=row0;F+k*ch<yB;k++){const yy=F+k*ch;if(yy+ch<yA)continue;
    let bx=r.x-((k*23)%40)-40,i=0;
    if(fc!=='slate'&&r.w<=70&&yy===r.y){drawBlock(c,r.x,yy,r.w,ch,T,hh2(r.x|0,k),fc);continue}
    while(bx<x1){const w=fc==='slate'?70+hh2(k,i)*50:[40,50,60][Math.floor(hh2(k*7+(r.x>>4),i)*3)];if(bx+w>x0)drawBlock(c,bx,yy,w,ch,T,hh2((bx*3)|0,k),fc);bx+=w;i++}}
  if(fc==='banded'){for(let bx=Math.ceil(x0/120)*120;bx<x1;bx+=120){if(bx<r.x+12||bx>r.x+r.w-12)continue;c.fillStyle=T.metalD;c.fillRect(bx-4,yA,8,yB-yA);c.fillStyle=T.metal;c.fillRect(bx-3,yA,5,yB-yA);c.fillStyle=ta(T.metalL,0.6);c.fillRect(bx-3,yA,1.4,yB-yA);
      for(let ry=Math.ceil((yA-F)/20)*20+F+10;ry<yB;ry+=20){c.fillStyle=T.metalL;c.beginPath();c.arc(bx,ry,1.6,0,7);c.fill()}}}
  if(fc==='slate'){c.strokeStyle=ta(T.mist,0.10);c.lineWidth=1.2;for(let gx=Math.floor(x0/29)*29;gx<x1;gx+=29){const v=hh2(gx,7);if(v<0.5){c.beginPath();c.moveTo(gx+v*20,yA+4);c.lineTo(gx+v*20+2,yA+40+v*80);c.stroke()}}}
}
function drawBlock(c,x,y,w,h,T,v,fc){
  c.fillStyle=tm(T.face,v<0.5?T.deep:T.faceL,0.12+v*0.22);
  c.beginPath();if(c.roundRect)c.roundRect(x+1,y+1,w-2,h-1.5,fc==='slate'?1.2:2.4);else c.rect(x+1,y+1,w-2,h-1.5);c.fill();
  c.fillStyle=ta(T.top,0.16);c.fillRect(x+2,y+1.2,w-4,1.2);c.fillStyle='rgba(0,0,0,.22)';c.fillRect(x+2,y+h-2,w-4,1.4);
  if(v>0.86){c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=1;c.beginPath();c.moveTo(x+w*0.3,y+2);c.lineTo(x+w*0.38,y+h*0.6);c.lineTo(x+w*0.34,y+h-2);c.stroke()}
}
function shade(c,x0,x1,yA,yB){const g=c.createLinearGradient(0,yA,0,yA+200);g.addColorStop(0,'rgba(255,255,255,.07)');g.addColorStop(1,'rgba(0,0,0,.42)');c.fillStyle=g;c.fillRect(x0,yA,x1-x0,yB-yA)}
function rimStroke(c,r,x0,x1,T){
  const rl=r.ow?0:cornerR(r,-1),rr=r.ow?0:cornerR(r,1),y=x=>visY(r,x);
  const xa=Math.max(x0,r.x),xb=Math.min(x1,r.x+r.w);
  const build=off=>{c.beginPath();const L=xa<=r.x+1&&rl,R=xb>=r.x+r.w-1&&rr;
    if(L){c.moveTo(r.x+off*0.5,r.y+rl+off);c.quadraticCurveTo(r.x+rl*0.12+off*0.5,r.y+rl*0.12+off,r.x+rl,y(r.x+rl)+off)}else c.moveTo(xa,y(xa)+off);
    const xs=L?r.x+rl:xa,xe=R?r.x+r.w-rr:xb;for(let x=xs+3;x<=xe;x+=3)c.lineTo(Math.min(x,xe),y(Math.min(x,xe))+off);
    if(R)c.quadraticCurveTo(r.x+r.w-rr*0.12-off*0.5,r.y+rr*0.12+off,r.x+r.w-off*0.5,r.y+rr+off)};
  c.lineCap='round';c.lineJoin='round';
  c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=1.6;build(5.5);c.stroke();
  c.strokeStyle=T.rim;c.lineWidth=2;build(0.9);c.stroke();
}
/* ---------- lips (edge finish per map) ---------- */
function topLip(c,r,x0,x1,T,S,lay){
  const xa=Math.max(x0,r.x),xb=Math.min(x1,r.x+r.w),y=x=>visY(r,x);
  const eL=(r.ow||exposed(r,-1))&&x0<=r.x+1,eR=(r.ow||exposed(r,1))&&x1>=r.x+r.w-1;
  switch(S.lip){
    case 'snow':{const sn=tm(T.snow,'#ffffff',0.25),sh=tm(T.snow,T.deep,0.45);
      c.fillStyle=sh;c.beginPath();c.moveTo(xa,y(xa)+1);for(let x=xa;x<=xb;x+=4)c.lineTo(x,y(x)+5+Math.abs(waveY(x*1.7,2.6)));c.lineTo(xb,y(xb)+1);c.fill();
      c.fillStyle=sn;c.beginPath();c.moveTo(xa,y(xa)-0.6);for(let x=xa;x<=xb;x+=4)c.lineTo(x,y(x)+3.5+Math.abs(waveY(x*1.7,2.4)));c.lineTo(xb,y(xb)-0.6);c.fill();
      for(const [on,x,d] of [[eL,r.x,-1],[eR,r.x+r.w,1]]){if(!on)continue;c.fillStyle=sh;c.beginPath();c.ellipse(x+d*1,r.y+5,6,4.5,0,0,7);c.fill();c.fillStyle=sn;c.beginPath();c.ellipse(x+d*0.5,r.y+3,6,3.6,0,0,7);c.fill();
        c.beginPath();c.moveTo(x-d*3,r.y+4);c.quadraticCurveTo(x+d*3.5,r.y+6,x+d*1.5,r.y+11+hh2(x|0,3)*5);c.quadraticCurveTo(x,r.y+6,x-d*3,r.y+4);c.fill()}
      c.fillStyle='rgba(255,255,255,.75)';for(let x=Math.ceil(xa/9)*9;x<xb;x+=9)if(hh2(x,2)<0.18)c.fillRect(x,y(x)+1,1.4,1.4);break}
    case 'moss':{for(let x=Math.ceil(xa/3)*3;x<=xb;x+=3){const v=hh2(x,(r.y|0)),len=2+v*7+(((eL&&x<r.x+16)||(eR&&x>r.x+r.w-16))?6:0);c.strokeStyle=v<0.5?T.moss:tm(T.moss,T.mossL,0.5);c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.moveTo(x,y(x)+2);c.lineTo(x+(v-0.5)*2,y(x)+2+len);c.stroke();
        if(v>0.93&&lay)lay.fx.push({k:'drip',x:x,y:y(x)+2+len,ph:v*9})}
      c.strokeStyle=T.mossL;c.lineWidth=1.6;c.beginPath();for(let x=xa;x<=xb;x+=4)x===xa?c.moveTo(x,y(x)+2.2):c.lineTo(x,y(x)+2.2);c.stroke();
      for(const [on,x,d] of [[eL,r.x,-1],[eR,r.x+r.w,1]]){if(!on)continue;for(let k=0;k<5;k++){c.strokeStyle=k%2?T.moss:T.mossL;c.lineWidth=2.4;c.beginPath();c.moveTo(x-d*k*2,r.y+3);c.quadraticCurveTo(x+d*2,r.y+8+k*2,x+d*1,r.y+12+k*3+hh2(x|0,k)*6);c.stroke()}}break}
    case 'crystal':{const body=tm(T.crys,T.deep,0.3),hi=tm(T.crys,'#ffffff',0.35);
      for(const [on,x,d] of [[eL,r.x,-1],[eR,r.x+r.w,1]]){if(!on)continue;const n=3+Math.floor(hh2(x|0,9)*2);
        for(let k=0;k<n;k++){const ang=d*(1.55+k*0.28+hh2(x|0,k)*0.15),h=8+hh2(x|0,k+3)*9;shard(c,x-d*2,r.y+9+k*3,h,4.5+hh2(x|0,k)*2,ang,body,hi)}
        glow(c,x+d*4,r.y+12,16,0.25,T.crys)}
      if(!r.ow)for(let x=Math.ceil(xa/140)*140+40;x<xb-20;x+=140){if(x<r.x+20||x>r.x+r.w-20)continue;shard(c,x,y(x)+30,10,5,-0.3+hh2(x,1)*0.6,body,hi);shard(c,x+5,y(x)+30,7,4,0.4,body,hi)}
      c.strokeStyle=ta(T.crys,0.35);c.lineWidth=1;c.beginPath();for(let x=xa;x<=xb;x+=4)x===xa?c.moveTo(x,y(x)+3):c.lineTo(x,y(x)+3);c.stroke();break}
    case 'gold':{c.fillStyle=ta(T.gold,0.85);c.fillRect(xa,r.y+5,xb-xa,2.2);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(xa,r.y+7.2,xb-xa,1.2);
      for(const [on,x,d] of [[eL,r.x,-1],[eR,r.x+r.w,1]]){if(!on)continue;c.fillStyle=T.gold;c.beginPath();c.moveTo(x,r.y+5);c.lineTo(x-d*8,r.y+5);c.lineTo(x-d*8,r.y+8);c.lineTo(x-d*3,r.y+8);c.lineTo(x-d*3,r.y+18);c.lineTo(x,r.y+20);c.closePath();c.fill();c.fillStyle=tm(T.gold,'#ffffff',0.4);c.fillRect(x-d*6-0.7,r.y+5.4,1.4,1.4)}
      if(!r.ow)for(let x=Math.ceil(xa/90)*90;x<xb;x+=90){const v=hh2(x,(r.y|0)+1);if(v>0.5||x<r.x+10||x>r.x+r.w-10)continue;c.strokeStyle=ta(T.vein,0.7);c.lineWidth=1.2;c.beginPath();let px=x,py=r.y+9;c.moveTo(px,py);for(let k=0;k<4;k++){px+=(hh2(x,k)-0.5)*14;py+=8+hh2(x,k+5)*10;c.lineTo(px,py)}c.stroke();glow(c,px,py,7,0.45,T.vein);if(lay&&v<0.2)lay.fx.push({k:'gdrip',x:x,y:r.y+8,ph:v*20})}
      break}
    case 'soot':{const g=c.createLinearGradient(0,r.y+2,0,r.y+20);g.addColorStop(0,'rgba(10,6,4,.45)');g.addColorStop(1,'rgba(10,6,4,0)');c.fillStyle=g;c.fillRect(xa,r.y+2,xb-xa,18);
      if(!r.ow){c.fillStyle=T.metalD;c.fillRect(xa,r.y+3,xb-xa,4);c.fillStyle=T.metal;c.fillRect(xa,r.y+3,xb-xa,2.6);c.fillStyle=T.metalL;for(let x=Math.ceil(xa/30)*30;x<xb;x+=30)c.fillRect(x,r.y+4,1.6,1.6)}
      for(const [on,x,d] of [[eL,r.x,-1],[eR,r.x+r.w,1]]){if(!on)continue;c.fillStyle=T.metalD;c.beginPath();c.moveTo(x-d*0.5,r.y+3);c.lineTo(x-d*12,r.y+3);c.lineTo(x-d*12,r.y+8);c.lineTo(x-d*5,r.y+8);c.lineTo(x-d*5,r.y+20);c.quadraticCurveTo(x,r.y+22,x-d*0.5,r.y+16);c.closePath();c.fill();
        c.fillStyle=T.metal;c.fillRect(Math.min(x,x-d*10),r.y+3.5,9,2.5);c.fillStyle=T.metalL;c.beginPath();c.arc(x-d*3,r.y+12,1.5,0,7);c.arc(x-d*8,r.y+5.5,1.4,0,7);c.fill()}
      for(let x=Math.ceil(xa/23)*23;x<xb;x+=23)if(hh2(x,4)<0.12){c.fillStyle=ta(T.lamp,0.55);c.fillRect(x,r.y+9+hh2(x,5)*8,1.6,1.6)}break}
    case 'fungus':case 'lichen':{const fu=S.lip==='fungus';const cap=fu?tm(T.glow,T.vein,0.25):'#a8a860',stem=fu?tm(T.mist,T.face,0.4):'#7a7050';
      if(fu){c.strokeStyle=ta(T.glow,0.22);c.lineWidth=2;c.beginPath();for(let x=xa;x<=xb;x+=4)x===xa?c.moveTo(x,y(x)+3):c.lineTo(x,y(x)+3);c.stroke()}
      else{for(let x=Math.ceil(xa/4)*4;x<=xb;x+=4){const v=hh2(x,6);c.strokeStyle=v<0.5?'#7e7a46':'#a49a58';c.lineWidth=2;c.beginPath();c.moveTo(x,y(x)+2);c.lineTo(x,y(x)+3+v*5);c.stroke()}
        c.strokeStyle='rgba(255,214,160,.55)';c.lineWidth=1.6;c.beginPath();for(let x=xa;x<=xb;x+=4)x===xa?c.moveTo(x,y(x)+0.8):c.lineTo(x,y(x)+0.8);c.stroke()}
      const caps=(x,yy,d,n)=>{for(let k=0;k<n;k++){const cx=x+d*(2+k*3),cy=yy+k*5,s=3+hh2(x|0,k)*2.5;c.fillStyle=stem;c.fillRect(cx-0.8,cy,1.6,4);c.fillStyle=cap;c.beginPath();c.ellipse(cx+d*1,cy,s,s*0.55,0,Math.PI,0);c.fill();if(fu)glow(c,cx,cy,8,0.4,T.glow)}};
      if(eL)caps(r.x,r.y+8,-1,3);if(eR)caps(r.x+r.w,r.y+8,1,3);
      if(!r.ow)for(let x=Math.ceil(xa/110)*110+30;x<xb;x+=110){if(x<r.x+14||x>r.x+r.w-14)continue;const s=2.5;c.fillStyle=cap;for(let k=0;k<3;k++){c.beginPath();c.ellipse(x+k*5,y(x)+9+k%2*3,s,s*0.55,0,Math.PI,0);c.fill()}if(fu)glow(c,x+5,y(x)+10,10,0.35,T.glow)}
      break}
  }
}
function underLip(c,r,x0,x1,T,S,lay){
  const yb=r.y+r.h,xa=Math.max(x0,r.x+6),xb=Math.min(x1,r.x+r.w-6);
  switch(S.under){
    case 'icicle':{c.fillStyle=tm(T.snow,'#ffffff',0.2);for(let x=Math.ceil(xa/9)*9;x<xb;x+=9){const v=hh2(x,(yb|0));if(v<0.55){const h=3+v*10;c.beginPath();c.moveTo(x-2,yb-1);c.lineTo(x+2,yb-1);c.lineTo(x+0.3,yb+h);c.fill()}}break}
    case 'drip':case 'tendril':case 'rubble':{const col=S.under==='drip'?T.moss:S.under==='tendril'?tm(T.glow,T.face,0.6):tm(T.face,T.deep,0.3);
      for(let x=Math.ceil(xa/4)*4;x<xb;x+=4){const v=hh2(x,(yb|0)+2),len=1+v*(S.under==='rubble'?3:6);c.strokeStyle=col;c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(x,yb-2);c.lineTo(x,yb-2+len);c.stroke();
        if(lay&&v>0.9){if(S.under==='drip')lay.fx.push({k:'drip',x,y:yb+len-2,ph:v*7});else if(S.under==='tendril')lay.fx.push({k:'tendril',x,y:yb-1,len:20+v*40,ph:v*13})}}break}
    case 'crystal':{const body=tm(T.crys,T.deep,0.3),hi=tm(T.crys,'#ffffff',0.35);for(let x=Math.ceil(xa/26)*26;x<xb;x+=26){const v=hh2(x,(yb|0)+4);if(v<0.6)shard(c,x,yb-2,6+v*12,4+v*3,Math.PI+(v-0.3)*0.5,body,hi)}break}
    case 'gold':{c.fillStyle=ta(T.gold,0.8);c.fillRect(xa,yb-5,xb-xa,2);for(let x=Math.ceil(xa/60)*60;x<xb;x+=60){const v=hh2(x,(yb|0)+6);if(v<0.5){c.fillStyle=ta(T.vein,0.8);c.beginPath();c.moveTo(x-2,yb-1);c.quadraticCurveTo(x,yb+6+v*6,x+2,yb-1);c.fill();if(lay&&v<0.25)lay.fx.push({k:'gdrip',x,y:yb+2,ph:v*30})}}break}
    case 'soot':{c.fillStyle=T.metalD;c.fillRect(xa,yb-6,xb-xa,4);c.fillStyle=T.metalL;for(let x=Math.ceil(xa/26)*26;x<xb;x+=26)c.fillRect(x,yb-5,1.6,1.6);break}
  }
}
/* ---------- bodies ---------- */
function solidBody(c,r,x0,x1,hh,T,lay){
  const S=S_(r);let TT=T;if(r.st==='ledge')TT=Object.assign({},T,T.L,{rim:'#ffe0b8'});
  const bot=r.y+hh;c.fillStyle=TT.face;solidPath(c,r,bot);c.fill();
  c.save();solidPath(c,r,bot);c.clip();courses(c,r,x0,x1,r.y,bot,TT,S);shade(c,x0,x1,r.y,bot);
  if(r.rail){c.fillStyle=tm(TT.face,TT.deep,0.4);c.fillRect(x0,r.y,x1-x0,7);for(let x=Math.floor(x0/24)*24;x<x1;x+=24){c.fillStyle=TT.woodD;c.fillRect(x+3,r.y+1.5,13,4.5)}
    for(const ry of [0]){c.fillStyle=TT.metalD;c.fillRect(x0,r.y+ry,x1-x0,3);c.fillStyle=TT.metalL;c.fillRect(x0,r.y+ry,x1-x0,1.2)}}
  if(r.st==='falsewall'){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(r.x+6,r.y+6,r.w-12,hh-6);c.strokeStyle='rgba(8,4,14,.85)';c.lineWidth=2;c.beginPath();const cx=r.x+r.w*0.52;c.moveTo(cx,r.y+r.h);for(let k=1;k<=8;k++)c.lineTo(cx+((k%2)?-3:3)*hh2(k,3),r.y+r.h-k*r.h/8.6);c.stroke();
    c.strokeStyle=ta('#8fffe6',0.5);c.lineWidth=0.9;c.stroke();glow(c,cx,r.y+r.h*0.5,26,0.18,'#5cffd0')}
  c.restore();
  if(r.kind==='ceil')return;
  rimStroke(c,r,x0,x1,TT);topLip(c,r,x0,x1,TT,S,lay);
}
function ceilBody(c,r,x0,x1,top,T,lay){const S=S_(r),yb=r.y+r.h;c.fillStyle=T.face;ceilPath(c,r,top);c.fill();
  c.save();ceilPath(c,r,top);c.clip();courses(c,r,x0,x1,top,yb,T,S);const g=c.createLinearGradient(0,top,0,yb);g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(255,255,255,.05)');c.fillStyle=g;c.fillRect(x0,top,x1-x0,yb-top);c.restore();
  c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=1.6;c.beginPath();for(let x=Math.max(x0,r.x+8);x<=Math.min(x1,r.x+r.w-8);x+=4)c.lineTo(x,yb-(S.round?Math.abs(waveY(x,1.2))*0.8:0)-1);c.stroke();
  underLip(c,r,x0,x1,T,S,lay)}
function slabBody(c,r,x0,x1,T,lay){const S=STY[r.sty]||STY.snow,h=r.h;
  c.fillStyle=T.face;slabPath(c,r,4,9);c.fill();c.save();slabPath(c,r,4,9);c.clip();
  if(S.course==='strata')courses(c,r,x0,x1,r.y,r.y+h,T,S);else for(let bx=r.x+Math.floor((Math.max(x0,r.x)-r.x)/40)*40;bx<Math.min(x1,r.x+r.w);bx+=40)drawBlock(c,bx,r.y,Math.min(40,r.x+r.w-bx),h,T,hh2(bx|0,r.y|0),S.course);
  c.fillStyle='rgba(0,0,0,.3)';c.fillRect(x0,r.y+h-4,x1-x0,4);c.restore();rimStroke(c,r,x0,x1,T);topLip(c,r,x0,x1,T,S,lay);underLip(c,r,x0,x1,T,S,lay)}
function plankBody(c,r,x0,x1,T){const h=r.h,xa=Math.max(x0,r.x),xb=Math.min(x1,r.x+r.w),pw=22;
  c.fillStyle=T.wood;c.beginPath();c.moveTo(r.x+3,r.y);c.lineTo(r.x+r.w-3,r.y);c.lineTo(r.x+r.w,r.y+3);c.lineTo(r.x+r.w-1,r.y+h-3);c.lineTo(r.x+r.w-5,r.y+h);c.lineTo(r.x+5,r.y+h);c.lineTo(r.x+1,r.y+h-3);c.lineTo(r.x,r.y+3);c.closePath();c.fill();
  for(let px=r.x+Math.floor((xa-r.x)/pw)*pw;px<xb;px+=pw){const v=hh2(px,r.y|0);c.fillStyle=tm(T.wood,v<0.5?T.woodD:T.woodL,0.12+v*0.25);c.fillRect(Math.max(px+1,r.x+2),r.y+4,Math.min(pw-2,r.x+r.w-px-3),h-6);c.fillStyle=T.woodD;c.fillRect(px,r.y+3,1.2,h-4);c.fillStyle='#1a1410';c.fillRect(px+4,r.y+7,2,2)}
  for(const [x,d] of [[r.x,-1],[r.x+r.w,1]]){if((d<0&&x0>r.x+2)||(d>0&&x1<r.x+r.w-2))continue;for(let i=0;i<4;i++){const yy=r.y+4+i*3.3,len=2+hh2(x|0,i+4)*5;c.fillStyle=i%2?T.woodD:T.wood;c.fillRect(x,yy,d*len,2.4)}}
  c.fillStyle=ta(T.woodL,0.9);c.fillRect(xa,r.y,xb-xa,2);c.fillStyle='rgba(0,0,0,.45)';c.fillRect(xa,r.y+4.5,xb-xa,1.4);c.fillRect(xa,r.y+h-3,xb-xa,3)}
function grateBody(c,r,x0,x1,T,lift){const h=r.h,xa=Math.max(x0,r.x),xb=Math.min(x1,r.x+r.w);
  if(lift){plankBody(c,Object.assign({},r,{y:r.y+3,h:h-3}),x0,x1,T)}
  else{c.fillStyle=T.metalD;for(let x=Math.ceil(xa/10)*10;x<xb;x+=10){c.fillRect(x,r.y+3,3,h-5)}c.fillRect(xa,r.y+h-5,xb-xa,4)}
  c.fillStyle=T.metal;c.beginPath();if(c.roundRect)c.roundRect(r.x,r.y,r.w,5,2);else c.rect(r.x,r.y,r.w,5);c.fill();c.fillStyle=T.metalL;c.fillRect(xa+2,r.y+0.6,xb-xa-4,1.3);
  for(const x of [r.x,r.x+r.w]){c.fillStyle=T.metalD;c.beginPath();c.arc(x+(x===r.x?4:-4),r.y+h*0.5,4.5,0,7);c.fill();c.fillStyle=T.metalL;c.beginPath();c.arc(x+(x===r.x?4:-4),r.y+h*0.5-1,1.4,0,7);c.fill()}
  c.fillStyle=ta(T.rust,0.5);for(let x=Math.ceil(xa/17)*17;x<xb;x+=17)if(hh2(x,8)<0.3)c.fillRect(x,r.y+1,4,3)}
function shroomBody(c,r,x0,x1,T){const h=r.h,cap=tm(T.glow,T.deep,0.55),capL=tm(T.glow,T.face,0.3);
  c.fillStyle=cap;c.beginPath();c.moveTo(r.x+6,r.y);c.lineTo(r.x+r.w-6,r.y);c.quadraticCurveTo(r.x+r.w+2,r.y+2,r.x+r.w,r.y+8);c.quadraticCurveTo(r.x+r.w-10,r.y+h+4,r.x+r.w/2,r.y+h+2);c.quadraticCurveTo(r.x+10,r.y+h+4,r.x,r.y+8);c.quadraticCurveTo(r.x-2,r.y+2,r.x+6,r.y);c.fill();
  c.strokeStyle=ta(T.glow,0.45);c.lineWidth=1;for(let x=r.x+10;x<r.x+r.w-8;x+=7){c.beginPath();c.moveTo(x,r.y+9);c.lineTo(r.x+r.w/2+(x-r.x-r.w/2)*0.6,r.y+h);c.stroke()}
  for(let x=r.x+12;x<r.x+r.w-10;x+=26){glow(c,x,r.y+6,7,0.5,T.glow);c.fillStyle=capL;c.beginPath();c.arc(x,r.y+6,2,0,7);c.fill()}
  c.fillStyle=capL;c.fillRect(Math.max(x0,r.x+4),r.y,Math.min(x1,r.x+r.w-4)-Math.max(x0,r.x+4),2);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(Math.max(x0,r.x+4),r.y+4.5,Math.min(x1,r.x+r.w-4)-Math.max(x0,r.x+4),1.3)}
function paintChunk(c,r,x0,x1,hh,T,lay,ch){
  if(r.kind==='ceil'){ceilBody(c,r,x0,x1,ch.y0,T,lay);return}
  if(r.ow){if(r.st==='timber')plankBody(c,r,x0,x1,T);else if(r.st==='grate')grateBody(c,r,x0,x1,T,false);else if(r.st==='lift')grateBody(c,r,x0,x1,T,true);else if(r.st==='shroom')shroomBody(c,r,x0,x1,T);else slabBody(c,r,x0,x1,T,lay);return}
  solidBody(c,r,x0,x1,hh,T,lay);
}

function drawHero(c,p,t){
  const w=PW,h=PH,sp=Math.min(1,Math.abs(p.vx)/PHY.move);
  c.save();c.translate(p.x,p.y);
  c.fillStyle='rgba(50,20,8,.35)';c.beginPath();c.ellipse(0,0,w*0.5,3,0,0,7);c.fill();
  c.scale(p.face<0?-1:1,1);
  const lean=sp*0.12+(p.on?0:0.05);c.rotate(lean);
  poly(c,[[-w*0.42,0],[-w*0.32,-h*0.62],[w*0.3,-h*0.62],[w*0.42,0]],'#1d1220');c.fillStyle='#1d1220';c.beginPath();c.arc(0,-h*0.78,w*0.26,0,7);c.fill();
  poly(c,[[-w*0.3,-h*0.74],[0,-h*0.98],[w*0.3,-h*0.74]],'#1d1220');
  cloth(c,-w*0.3,-h*0.66,w*0.9+sp*10,h*0.2,'#4a1030',t,0.5,1.4);
  c.strokeStyle='#cfd8e6';c.lineWidth=1.6;c.beginPath();c.moveTo(w*0.3,-h*0.35);c.lineTo(w*0.9,-h*0.52);c.stroke();
  c.fillStyle='#e8f4ff';c.fillRect(w*0.06,-h*0.8,w*0.12,2);
  c.restore();
}
function drawGrid(c,lay,camX,camY){
  const x0=camX-500,x1=camX+500,y0=camY-290,y1=camY+290;
  c.save();c.lineWidth=1;c.strokeStyle='rgba(255,255,255,.12)';c.beginPath();
  for(let x=Math.floor(x0/MOD)*MOD;x<x1;x+=MOD){c.moveTo(x,y0);c.lineTo(x,y1)}
  for(let y=Math.floor(y0/MOD)*MOD;y<y1;y+=MOD){c.moveTo(x0,y);c.lineTo(x1,y)}c.stroke();
  c.strokeStyle='rgba(255,255,255,.28)';c.beginPath();for(let x=Math.floor(x0/100)*100;x<x1;x+=100){c.moveTo(x,y0);c.lineTo(x,y1)}for(let y=Math.floor(y0/100)*100;y<y1;y+=100){c.moveTo(x0,y);c.lineTo(x1,y)}c.stroke();
  c.font='bold 11px system-ui,sans-serif';
  for(const r of lay.rects){if(r.wall)continue;if(r.x+r.w<x0||r.x>x1||r.y>y1||r.y+Math.min(r.h,200)<y0)continue;
    if(r.ow){c.strokeStyle=r.crumble?'#ff6ad5':'#ffd84a';c.lineWidth=2;c.setLineDash([6,4]);c.beginPath();c.moveTo(r.x,r.y);c.lineTo(r.x+r.w,r.y);c.stroke();c.setLineDash([]);c.strokeRect(r.x,r.y,r.w,r.h)}
    else{c.strokeStyle=r.crumble?'#ff6ad5':'#3de0ff';c.lineWidth=2;c.strokeRect(r.x,r.y,r.w,Math.min(r.h,60))}
  }
  c.fillStyle='#fff';c.strokeStyle='rgba(0,0,0,.8)';c.lineWidth=3;
  for(let x=Math.ceil(x0/200)*200;x<x1;x+=200){const l='x'+x;c.strokeText(l,x+3,F+18);c.fillText(l,x+3,F+18)}
  c.restore();
}

/* ---------- physics ---------- */
function solids(lay,dropping){return lay.rects}
function stepPlayer(lay,dt){
  const p=GM.p,k=GM.keys,tc=GM.touch,A=AREAS[GM.area];
  const left=k.ArrowLeft||k.KeyA||tc.l,right=k.ArrowRight||k.KeyD||tc.r,jump=k.Space||k.KeyW||k.ArrowUp||tc.j,down=k.ArrowDown||k.KeyS||tc.d;
  const dir=(right?1:0)-(left?1:0);
  if(dir)p.face=dir;
  const tgt=dir*PHY.move,acc=p.on?3200:950;
  p.vx+=clamp(tgt-p.vx,-acc*dt,acc*dt);
  // jump buffer / coyote
  if(jump&&!p.jprev)p.buf=PHY.buf;else p.buf=Math.max(0,p.buf-dt);
  p.jprev=!!jump;
  p.coy=p.on?PHY.coyote:Math.max(0,p.coy-dt);
  if(down&&p.on&&p.ground&&p.ground.ow)p.drop=0.22;
  p.drop=Math.max(0,p.drop-dt);
  if(p.buf>0){
    if(p.on||p.coy>0){p.vy=-PHY.jump;p.on=false;p.coy=0;p.buf=0;p.cutDone=false;p.airJ=PHY.airJumps}
    else if(p.airJ>0){p.vy=-PHY.jump*PHY.airJumpK;p.airJ--;p.buf=0;p.cutDone=false}
  }
  if(!jump&&p.vy<0&&!p.cutDone){p.vy*=PHY.cut;p.cutDone=true}
  let g=PHY.g;if(p.vy>0)g*=PHY.fall;else if(Math.abs(p.vy)<90&&jump)g*=PHY.hang;
  p.vy=Math.min(PHY.maxFall,p.vy+g*dt);
  const HW=PW/2;
  // --- horizontal
  let nx=p.x+p.vx*dt;
  for(let pass=0;pass<3;pass++){
    const top=p.y-PH,bot=p.y;let moved=false;
    for(const r of lay.rects){
      if(r.ow||!r.on||r.nocol)continue;
      if(nx+HW>r.x&&nx-HW<r.x+r.w&&bot>r.y+0.01&&top<r.y+r.h){
        const rise=bot-r.y;
        if(GM.step&&p.on&&rise<=PHY.stepMax&&!r.wall){
          // headroom check
          let clear=true;for(const q of lay.rects){if(q===r||q.ow||!q.on||q.nocol)continue;if(nx+HW>q.x&&nx-HW<q.x+q.w&&r.y-PH<q.y+q.h&&r.y>q.y+0.01&&q.y>=r.y-PH-1){clear=false;break}}
          if(clear){p.y=r.y;moved=true;break}
        }
        if(p.vx>0)nx=r.x-HW;else if(p.vx<0)nx=r.x+r.w+HW;else nx=p.x;
        p.vx=0;moved=true;break;
      }
    }
    if(!moved)break;
  }
  p.x=nx;
  // --- vertical
  const prevBot=p.y,prevTop=p.y-PH;let ny=p.y+p.vy*dt;p.on=false;p.ground=null;
  if(p.vy>=0){
    let best=null;
    for(const r of lay.rects){if(!r.on||r.wall||r.nocol)continue;if(r.ow&&p.drop>0)continue;
      if(p.x+HW>r.x+0.5&&p.x-HW<r.x+r.w-0.5&&prevBot<=r.y+1&&ny>=r.y){if(!best||r.y<best.y)best=r}}
    if(best){ny=best.y;p.vy=0;p.on=true;p.ground=best;p.airJ=PHY.airJumps;
      if(best.crumble&&best.ct===0)best.ct=0.0001}
  }else{
    for(const r of lay.rects){if(r.ow||!r.on||r.nocol)continue;
      if(p.x+HW>r.x+0.5&&p.x-HW<r.x+r.w-0.5&&prevTop>=r.y+r.h-1&&ny-PH<r.y+r.h){ny=r.y+r.h+PH;p.vy=0}}
  }
  p.y=ny;
  if(p.y>(lay.low||F)+BODY+200){resetPlayer(lay,p.x)}
  // crumbling slabs
  for(const r of lay.rects){if(!r.crumble)continue;
    if(r.on&&r.ct>0){r.ct+=dt;if(r.ct>0.6){r.on=false;r.rt=3}}
    else if(!r.on){r.rt-=dt;if(r.rt<=0){r.on=true;r.ct=0}}}
}
function resetPlayer(lay,x){
  const p=GM.p;p.x=x==null?lay.spawn:x;p.vx=0;p.vy=0;p.y=F-lay.groundH(p.x)-0.01;p.on=false;p.airJ=PHY.airJumps;
  GM.tx=p.x;GM.camX=clamp(p.x,444,AREAS[GM.area].L-444);GM.anchorY=p.y-125;GM.camY=GM.anchorY;
}
function stepCamera(lay,dt){
  const p=GM.p,A=AREAS[GM.area],dz=95,dzY=65;
  if(p.x>GM.tx+dz)GM.tx=p.x-dz;else if(p.x<GM.tx-dz)GM.tx=p.x+dz;
  const want=p.y-125;
  if(p.on&&Math.abs(want-GM.anchorY)>dzY*0.65)GM.anchorY=want;
  else if(want<GM.anchorY-dzY)GM.anchorY=want+dzY;
  else if(want>GM.anchorY+dzY)GM.anchorY=want-dzY;
  const H=(lay.low||F)+BODY-100,halfW=480/Z,halfH=270/Z;
  const tx=clamp(GM.tx,Math.min(A.L/2,halfW),Math.max(A.L/2,A.L-halfW)),ty=clamp(GM.anchorY,Math.min(H/2,halfH),Math.max(H/2,H-halfH));
  const sm=1-Math.pow(1-0.14,dt*60);
  GM.camX+=(tx-GM.camX)*sm;GM.camY+=(ty-GM.camY)*sm;
  GM.camX=clamp(GM.camX,444,A.L-444);
}

/* ---------- reachability (jump graph) used by the smoke check ---------- */
function reachReport(i){
  const lay=LAY[i],nodes=lay.rects.filter(r=>!r.wall&&!r.nocol&&r.kind!=='ceil'&&r.kind!=='shaft');
  const top=r=>r.y;
  const adj=nodes.map(()=>[]);
  for(let a=0;a<nodes.length;a++)for(let b=0;b<nodes.length;b++){if(a===b)continue;
    const A_=nodes[a],B_=nodes[b];const gap=Math.max(0,Math.max(A_.x,B_.x)-Math.min(A_.x+A_.w,B_.x+B_.w));const rise=top(A_)-top(B_);
    const maxRise=(PHY.jump*PHY.jump/(2*PHY.g))*(1+PHY.airJumpK*PHY.airJumpK)*0.9; // ~ double-jump height with margin
    const maxGap=rise>110?170:rise>0?230:300;
    if(rise<=maxRise&&gap<=maxGap)adj[a].push(b)}
  const startIdx=nodes.findIndex(r=>!r.ow&&lay.spawn>=r.x&&lay.spawn<=r.x+r.w);
  const seen=new Set([startIdx]),q=[startIdx];while(q.length){const a=q.pop();for(const b of adj[a])if(!seen.has(b)){seen.add(b);q.push(b)}}
  const miss=[];for(let n=0;n<nodes.length;n++)if(!seen.has(n)&&nodes[n].on)miss.push(nodes[n].st+'@'+nodes[n].x+','+(F-nodes[n].y));
  const doorOk=lay.inter.filter(o=>o.k==='chest').map(o=>{const idx=nodes.findIndex(r=>o.x>=r.x&&o.x<=r.x+r.w&&Math.abs((F-o.h)-r.y)<2);return o.k+':'+(idx>=0&&seen.has(idx))});
  return {area:i+1,nodes:nodes.length,unreachable:miss,interactables:doorOk};
}

/* ---------- map overview ---------- */
function drawMap(c,lay,A){
  const T=lay.T,W=A.L,rows=2,half=W/2+60,sx=(VW-40)/half;
  c.fillStyle='#17110c';c.fillRect(0,0,VW,VH);
  c.fillStyle='#f6c445';c.font='bold 14px system-ui,sans-serif';c.fillText('LAYOUT MAP · '+A.name+' · length '+W+' px (walk end to end ≈ '+Math.round(W/PHY.move)+' s)',20,24);
  c.font='11px system-ui,sans-serif';c.fillStyle='#bba98a';c.fillText('cyan = solid · yellow = one-way · pink = crumbling · gold gate = boss zone · ★ chest/altar · ▲ player',20,42);
  for(let row=0;row<rows;row++){
    const x0=row*(W/2-30)-0,x1=x0+half;const baseY=row===0?238:488;const oy=baseY-(F-0)*0; 
    c.save();c.beginPath();c.rect(10,baseY-205,VW-20,248);c.clip();
    const sy=sx;const ty=y=>baseY+(y-F)*sy;const tx=x=>20+(x-x0)*sx;
    c.fillStyle='rgba(255,230,170,.04)';c.fillRect(10,baseY-205,VW-20,248);
    c.strokeStyle='rgba(255,255,255,.1)';c.lineWidth=1;c.beginPath();for(let x=Math.ceil(x0/200)*200;x<x1;x+=200){c.moveTo(tx(x),baseY-205);c.lineTo(tx(x),baseY+30)}c.stroke();
    c.fillStyle='#8f7f60';c.font='9px system-ui,sans-serif';for(let x=Math.ceil(x0/400)*400;x<x1;x+=400)c.fillText(x,tx(x)+2,baseY+26);
    for(const r of lay.rects){if(r.wall||!r.on&&!r.crumble)continue;
      if(r.x+r.w<x0||r.x>x1)continue;
      const yy=r.kind==='ceil'?r.y+r.h-30:r.y;const X=tx(r.x),Y=ty(yy),Wd=r.w*sx,Hd=Math.max(2,(r.ow?r.h:Math.min(r.h,70))*sy);
      if(r.ow){c.fillStyle=r.crumble?'#ff6ad5':'#ffd84a';c.fillRect(X,Y,Wd,Math.max(2,Hd))}
      else{c.fillStyle=r.nocol?'#5cffd0':r.kind==='ceil'?T.deep:T.face;c.globalAlpha=0.95;c.fillRect(X,Y,Wd,Hd);c.globalAlpha=1;c.fillStyle=r.crumble?'#ff6ad5':'#3de0ff';c.fillRect(X,Y,Wd,2)}
    }
    // boss zone
    if(lay.boss!=null&&lay.boss>=x0&&lay.boss<=x1){const X=tx(lay.boss);c.strokeStyle=T.gold;c.lineWidth=2;c.beginPath();c.moveTo(X,baseY-190);c.lineTo(X,baseY);c.stroke();c.fillStyle=T.gold;c.fillText('BOSS',X+3,baseY-176)}
    for(const o of lay.inter){if(o.x<x0||o.x>x1)continue;const X=tx(o.x),Y=ty(F-o.h);c.fillStyle=o.k==='chest'||o.k==='altar'?'#ffd84a':o.k==='door'?'#9fffd6':o.k==='fountain'?'#7ec6d6':'#ff9a40';c.font='11px system-ui,sans-serif';c.fillText(o.k==='door'?'⌂':o.k==='brazier'?'♨':o.k==='fountain'?'≈':'★',X-4,Y-4)}
    const p=GM.p;if(p.x>=x0&&p.x<=x1){c.fillStyle='#fff';c.fillText('▲',tx(p.x)-5,ty(p.y)-2)}
    c.restore();
  }
}


/* ---------- build per-area render data ---------- */
const CHUNK=320,SC=2;
function makeChunks(lay){lay.chunks=[];
  for(const r of lay.rects){if(r.wall||r.kind==='shaft')continue;
    const ceil=r.kind==='ceil',hh=r.ow?Math.max(r.h,22):ceil?220:Math.min(r.h,300),y0=ceil?r.y+r.h-220:r.y;
    for(let x=r.x;x<r.x+r.w;x+=CHUNK){const x1=Math.min(r.x+r.w,x+CHUNK);
      lay.chunks.push({r,x0:x,x1,hh,y0,cv:null,padL:(x<=r.x+0.1)?PAD_X:6,padR:(x1>=r.x+r.w-0.1)?PAD_X:6,padTop:PAD_TOP,padBot:PAD_BOT})}}
}
function prepArea(i){
  const A=AREAS[i];if(!A.built)build(A);
  const lay=BUILDERS[i](A);lay.T=tilePal(A);lay.i=i;lay.fx=[];
  linkNeighbors(lay.rects);makeChunks(lay);
  lay.edges=[];
  for(const r of lay.rects){if(r.wall||r.ow||r.kind==='ceil'||r.nocol||r.kind==='shaft')continue;
    for(const side of [0,1]){if(!exposed(r,side?1:-1))continue;const ex=side?r.x+r.w:r.x;const n=side?r.R:r.L;const y1=n&&!n.ow?n.y:r.y+Math.min(r.h,200);
      const rad=cornerR(r,side?1:-1);if(y1-r.y>rad+4)lay.edges.push([ex,r.y+rad+1,ex,y1])}}
  const floorBelow=(x,y)=>{let best=F+BODY;for(const q of lay.rects){if(q.ow||q.wall||q.nocol||q.kind==='ceil')continue;if(x>q.x&&x<q.x+q.w&&q.y>=y-1&&q.y<best)best=q.y}return best};
  lay.floorBelow=floorBelow;
  for(const r of lay.rects){if(r.ow){r.fl=floorBelow(r.x+14,r.y+18);r.fr=floorBelow(r.x+r.w-14,r.y+18)}}
  lay.groundH=x=>{let best=F+BODY;for(const q of lay.rects){if(q.ow||q.wall||q.nocol||q.kind==='ceil')continue;if(x>q.x&&x<q.x+q.w&&q.y<best)best=q.y}return F-best};
  // bg props stay only on flat floor, away from tiles and exits
  const ex=[A.exit.x,A.exit.boss&&A.exit.boss.x,A.exit.entry&&A.exit.entry.x].filter(v=>v!=null);
  A.els.props=A.els.props.filter(p=>p.x>200&&p.x<A.L-150&&lay.groundH(p.x)===0&&lay.groundH(p.x-60)===0&&lay.groundH(p.x+60)===0&&!lay.rects.some(r=>(r.ow||r.kind==='ceil'||r.nocol)&&p.x>r.x-40&&p.x<r.x+r.w+40)&&ex.every(e=>Math.abs(p.x-e)>160));
  return lay;
}
function chunkCanvas(lay,ch){
  if(ch.cv)return ch.cv;
  const r=ch.r,w=ch.x1-ch.x0,h=ch.hh,pL=ch.padL,pR=ch.padR,pT=ch.padTop,pB=ch.padBot;
  const Wpx=Math.ceil((w+pL+pR)*SC),Hpx=Math.ceil((h+pT+pB)*SC);
  if(!(Wpx>0&&Hpx>0&&Wpx<8192&&Hpx<8192))return null;
  try{
    const cv2=document.createElement('canvas');cv2.width=Wpx;cv2.height=Hpx;
    const c=cv2.getContext('2d');if(!c)return null;
    c.setTransform(SC,0,0,SC,-(ch.x0-pL)*SC,-(ch.y0-pT)*SC);
    c.save();c.beginPath();c.rect(ch.x0-pL,ch.y0-pT,w+pL+pR,h+pT+pB);c.clip();paintChunk(c,r,ch.x0-pL,ch.x1+pR,h,lay.T,lay,ch);c.restore();
    ch.cv=cv2;return cv2;
  }catch(err){return null}
}
function deepCol(lay,r){const T=lay.T;return r.st==='ledge'?T.L.deep:tm(T.face,T.dark,0.5)}
/* ---------- live decorations ---------- */
function chainV(c,x,y0,y1,T){c.strokeStyle=T.metalD;c.lineWidth=2.4;for(let y=y0;y<y1;y+=9){c.beginPath();c.ellipse(x,y+4,2.2,4.2,0,0,7);c.stroke()}c.strokeStyle=ta(T.metalL,0.5);c.lineWidth=1;for(let y=y0;y<y1;y+=18){c.beginPath();c.ellipse(x,y+4,2.2,4.2,0,0,7);c.stroke()}}
function drawSupports(c,lay,r,t){
  const T=lay.T,y=r.y+r.h;
  const post=(x,w,from,to)=>{if(to<=from)return;c.fillStyle=T.wood;c.fillRect(x-w/2,from,w,to-from);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(x-w/2,from,w*0.35,to-from);c.fillStyle=T.woodL;c.fillRect(x-w/2-2,from,w+4,3);c.fillStyle=T.woodD;c.fillRect(x-w/2-3,to-5,w+6,5)};
  switch(r.st){
    case 'timber':{const xl=r.x+12,xr=r.x+r.w-12;post(xl,10,y,r.fl);post(xr,10,y,r.fr);
      if(Math.min(r.fl,r.fr)-y>50){c.strokeStyle=T.woodD;c.lineWidth=4;c.beginPath();c.moveTo(xl,y+6);c.lineTo(xr,Math.min(r.fl,r.fr)-8);c.moveTo(xr,y+6);c.lineTo(xl,Math.min(r.fl,r.fr)-8);c.stroke();
        c.fillStyle=T.wood;c.fillRect(xl,y+(Math.min(r.fl,r.fr)-y)*0.5,xr-xl,5)}
      c.fillStyle=T.woodD;for(const x of [xl,xr]){c.beginPath();c.moveTo(x-14,y);c.lineTo(x+14,y);c.lineTo(x,y+12);c.fill()}break}
    case 'slab':{const d=tm(T.face,T.dark,0.45);c.fillStyle=d;c.beginPath();c.moveTo(r.x+8,y);c.lineTo(r.x+34,y);c.quadraticCurveTo(r.x+14,y+4,r.x+8,y+20);c.fill();c.beginPath();c.moveTo(r.x+r.w-8,y);c.lineTo(r.x+r.w-34,y);c.quadraticCurveTo(r.x+r.w-14,y+4,r.x+r.w-8,y+20);c.fill();break}
    case 'grate':{chainV(c,r.x+8,r.y-560,r.y,T);chainV(c,r.x+r.w-8,r.y-560,r.y,T);break}
    case 'lift':{const top=r.y-230;chainV(c,r.x+6,top,r.y,T);chainV(c,r.x+r.w-6,top,r.y,T);c.fillStyle=T.metalD;c.fillRect(r.x-4,top-6,r.w+8,8);
      const wx=r.x+r.w/2;c.save();c.translate(wx,top-22);c.rotate(t*0.6);c.strokeStyle=T.metal;c.lineWidth=4;c.beginPath();c.arc(0,0,16,0,7);c.stroke();for(let k=0;k<4;k++){c.rotate(Math.PI/4);c.beginPath();c.moveTo(-16,0);c.lineTo(16,0);c.stroke()}c.restore();
      c.fillStyle=T.woodD;c.fillRect(wx-2,top-40,4,14);c.fillStyle=T.metalD;c.fillRect(r.x+r.w+10,top+60,16,30);chainV(c,r.x+r.w+18,top-10,top+60,T);break}
    case 'shroom':{const sx=r.x+r.w/2,fl=lay.floorBelow(sx,r.y+18);c.fillStyle=tm(T.mist,T.face,0.5);c.beginPath();c.moveTo(sx-6,y);c.quadraticCurveTo(sx-11,(y+fl)/2,sx-13,fl);c.lineTo(sx+13,fl);c.quadraticCurveTo(sx+10,(y+fl)/2,sx+6,y);c.fill();c.fillStyle='rgba(0,0,0,.25)';c.fillRect(sx-8,y,5,fl-y);break}
  }
}
function drawInter(c,lay,t){const T=lay.T,A=AREAS[lay.i],P=A.pal;
  for(const o of lay.inter){const x=o.x,y=F-o.h;c.save();
    switch(o.k){
      case 'lantern':c.fillStyle=T.woodD;c.fillRect(x-3,y-70,6,70);c.fillRect(x-3,y-70,18,4);lanternAt(c,x+12,y-62,16,t,x,A,P,o.dim==null?1:o.dim);break;
      case 'chest':c.translate(x,y);c.fillStyle=T.wood;c.fillRect(-16,-20,32,20);c.fillStyle=T.woodD;c.fillRect(-16,-20,32,4);c.fillRect(-16,-9,32,3);c.fillStyle=T.gold;c.fillRect(-3,-14,6,7);c.strokeStyle=T.line;c.lineWidth=1.5;c.strokeRect(-16,-20,32,20);break;
      case 'ladder':{const top=F-o.top;c.fillStyle=T.woodD;c.fillRect(x-12,top-4,4,y-top+4);c.fillRect(x+8,top-4,4,y-top+4);c.fillStyle=T.wood;for(let yy=y-12;yy>top;yy-=16)c.fillRect(x-10,yy,20,3.5);break}
      case 'cart':c.translate(0,F-G);GP.cart(c,x,0,A,P,t,{seed:3});break;
    }
    c.restore()}
}
function drawLiveFx(c,lay,t,vx0,vx1){const T=lay.T;
  for(const f of lay.fx){if(f.x<vx0||f.x>vx1)continue;
    if(f.k==='drip'||f.k==='gdrip'){const per=2.2,u=posmod(t/per+f.ph,1),fl=lay.floorBelow(f.x,f.y+2),col=f.k==='drip'?T.mist:T.vein;
      if(u<0.35){const s=1+u*4;c.fillStyle=ta(col,0.8);c.beginPath();c.ellipse(f.x,f.y+s*0.6,1.4,s*0.7,0,0,7);c.fill()}
      else{const yy=f.y+Math.pow((u-0.35)/0.65,2)*(fl-f.y);if(yy<fl-2){c.fillStyle=ta(col,0.75);c.fillRect(f.x-0.8,yy,1.6,4)}else{const k=(u-0.35)/0.65;c.strokeStyle=ta(col,0.5*(1-k));c.lineWidth=1;c.beginPath();c.ellipse(f.x,fl-1,5*k+2,1.5,0,0,7);c.stroke()}}
      if(f.k==='gdrip')glow(c,f.x,f.y,6,0.4,T.vein)}
    else if(f.k==='tendril'){let px=f.x,py=f.y;c.lineCap='round';for(let i=1;i<=8;i++){const u=i/8,nx=f.x+Math.sin(t*0.9+f.ph+u*3)*8*u,ny=f.y+u*f.len;c.strokeStyle=tm(T.glow,T.deep,0.6);c.lineWidth=3*(1-u*0.6);c.beginPath();c.moveTo(px,py);c.lineTo(nx,ny);c.stroke();px=nx;py=ny}glow(c,px,py,7,0.7,T.glow)}}
  const fw=lay.rects.find(r=>r.st==='falsewall');if(fw&&fw.x<vx1&&fw.x+fw.w>vx0){const sp=Math.pow(Math.max(0,Math.sin(t*1.3)),14);glow(c,fw.x+fw.w*0.52,fw.y+fw.h*0.4,10,0.9*sp,'#e8fffa');
    for(let i=0;i<4;i++){const u=posmod(t*0.18+i/4,1);glow(c,fw.x+fw.w*0.52-u*36,fw.y+fw.h-20-u*40,2.2,(1-u)*0.55,'#8fffe6')}}
}
/* bg ground props (same code as bg v1.3 drawGround, minus the placeholder ground fill) */
function drawProps(c,A,t,camX){for(const e of A.els.props){const x=SX(e.x,camX,1);if(x<-80||x>VW+80)continue;GP[e.k](c,x,0,A,A.pal,t,e)}}
/* ---------- frame ---------- */

/* ==========================================================================
   v1.1 ROOMS: painters for the 3 new sets (quarry dust+scorch, abyss iron+chain, seal rune+gilt).
   They wrap the tiles v1 functions (topLip / underLip / courses) so the 6 approved sets stay byte-for-byte the same code path.
   Rules kept: the walkable top stays clear (everything is drawn at or below the collision line), shape = collision.
   ========================================================================== */
const STY_NEW={
 quarry:{course:'quarried',lip:'dust',under:'rubble',bev:6},
 abyss:{course:'banded',lip:'chain',under:'chain',bev:4},
 seal:{course:'rune',lip:'rune',under:'gold',bev:4}
};
Object.assign(STY,STY_NEW);
const _courses=courses,_topLip=topLip,_underLip=underLip;
courses=function(c,r,x0,x1,yA,yB,T,S){
  if(S.course==='quarried'){_courses(c,r,x0,x1,yA,yB,T,Object.assign({},S,{course:'ashlar'}));
    // drill-hole pairs, feather-and-wedge slots and a few saw cuts (quarry work marks), anchored to world coords
    for(let yy=Math.ceil((yA-F)/60)*60+F+16;yy<yB;yy+=60)for(let gx=Math.floor(x0/90)*90+14;gx<x1;gx+=90){const v=hh2(gx,yy|0);if(v>0.55||gx<r.x+8||gx>r.x+r.w-8)continue;
      c.fillStyle='rgba(4,3,6,.5)';c.beginPath();c.ellipse(gx,yy,2.4,1.7,0,0,7);c.ellipse(gx+14,yy,2.4,1.7,0,0,7);c.fill();c.fillStyle=ta(T.top,0.25);c.fillRect(gx-2,yy+1.8,4,0.8);c.fillRect(gx+12,yy+1.8,4,0.8);
      if(v<0.28){c.fillStyle='rgba(4,3,6,.38)';c.beginPath();c.moveTo(gx+30,yy-8);c.lineTo(gx+35,yy-8);c.lineTo(gx+33.6,yy+7);c.lineTo(gx+31.4,yy+7);c.closePath();c.fill()}}
    for(let gx=Math.floor(x0/220)*220+60;gx<x1;gx+=220){const v=hh2(gx,(r.y|0)+9);if(v>0.45||gx<r.x+30||gx>r.x+r.w-30)continue;const g=c.createRadialGradient(gx,yA+30,2,gx,yA+30,34);g.addColorStop(0,'rgba(8,6,10,.38)');g.addColorStop(1,'rgba(8,6,10,0)');c.fillStyle=g;c.fillRect(gx-34,yA,68,Math.min(80,yB-yA))}
    return}
  if(S.course==='rune'){_courses(c,r,x0,x1,yA,yB,T,Object.assign({},S,{course:'ashlar'}));
    // faint violet rune inlays on some blocks
    for(let yy=Math.ceil((yA-F)/40)*40+F+14;yy<yB;yy+=40)for(let gx=Math.floor(x0/70)*70+22;gx<x1;gx+=70){const v=hh2(gx,(yy|0)+5);if(v>0.3||gx<r.x+14||gx>r.x+r.w-14)continue;
      c.strokeStyle=ta(T.vein,0.5);c.lineWidth=1.2;c.beginPath();const q=hh2(gx,yy|0);if(q<0.5){c.moveTo(gx,yy+4);c.lineTo(gx+5,yy-4);c.lineTo(gx+10,yy+4)}else{c.moveTo(gx,yy-4);c.lineTo(gx,yy+4);c.moveTo(gx,yy);c.lineTo(gx+8,yy-3)}c.stroke();
      if(v<0.12)glow(c,gx+5,yy,9,0.22,T.vein)}
    return}
  return _courses(c,r,x0,x1,yA,yB,T,S)};
topLip=function(c,r,x0,x1,T,S,lay){
  const xa=Math.max(x0,r.x),xb=Math.min(x1,r.x+r.w),y=x=>visY(r,x);
  const eL=(r.ow||exposed(r,-1))&&x0<=r.x+1,eR=(r.ow||exposed(r,1))&&x1>=r.x+r.w-1;
  if(S.lip==='dust'){
    c.fillStyle=ta(T.mist,0.2);c.fillRect(xa,r.y+1.5,xb-xa,3);
    for(let x=Math.ceil(xa/7)*7;x<xb;x+=7){const v=hh2(x,(r.y|0)+3);if(v<0.5){c.fillStyle=v<0.25?ta(T.top,0.7):ta(T.deep,0.7);c.beginPath();c.ellipse(x+v*4,r.y+2.4+v*4,1.6+v*1.6,1,0,0,7);c.fill()}}
    if(!r.ow)for(let x=Math.ceil(xa/110)*110+30;x<xb;x+=110){if(x<r.x+20||x>r.x+r.w-20)continue;if(hh2(x,(r.y|0)+8)<0.5){const g=c.createRadialGradient(x,r.y+6,2,x,r.y+6,22);g.addColorStop(0,'rgba(8,6,10,.5)');g.addColorStop(1,'rgba(8,6,10,0)');c.fillStyle=g;c.fillRect(x-22,r.y+1,44,22)}}
    for(const [on,x,d] of [[eL,r.x,-1],[eR,r.x+r.w,1]]){if(!on)continue;
      c.fillStyle=tm(T.faceL,T.deep,0.25);c.beginPath();c.moveTo(x-d*10,r.y+6);c.lineTo(x-d*3,r.y+4);c.lineTo(x+d*1.5,r.y+11);c.lineTo(x-d*1,r.y+19+hh2(x|0,3)*4);c.lineTo(x-d*9,r.y+14);c.closePath();c.fill();
      c.fillStyle=ta(T.rim,0.55);c.fillRect(Math.min(x-d*1,x-d*7),r.y+5,6,1.4);c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.moveTo(x-d*4,r.y+13);c.lineTo(x-d*9,r.y+22);c.lineTo(x-d*1,r.y+25);c.closePath();c.fill()}
    return}
  if(S.lip==='chain'){
    const th=r.ow?3:4;c.fillStyle=T.metalD;c.fillRect(xa,r.y+3,xb-xa,th);c.fillStyle=T.metal;c.fillRect(xa,r.y+3,xb-xa,th-1.4);c.fillStyle=T.metalL;for(let x=Math.ceil(xa/28)*28;x<xb;x+=28)c.fillRect(x,r.y+3.8,1.6,1.6);
    c.fillStyle=ta(T.rust,0.5);for(let x=Math.ceil(xa/19)*19;x<xb;x+=19)if(hh2(x,12)<0.3)c.fillRect(x,r.y+3,4,2.4);
    for(const [on,x,d] of [[eL,r.x,-1],[eR,r.x+r.w,1]]){if(!on)continue;
      c.fillStyle=T.metalD;c.beginPath();c.moveTo(x-d*0.5,r.y+3);c.lineTo(x-d*11,r.y+3);c.lineTo(x-d*11,r.y+8);c.lineTo(x-d*5,r.y+8);c.lineTo(x-d*5,r.y+18);c.quadraticCurveTo(x,r.y+20,x-d*0.5,r.y+15);c.closePath();c.fill();c.fillStyle=T.metal;c.fillRect(Math.min(x,x-d*9),r.y+3.5,8,2.2);
      c.strokeStyle=T.metalD;c.lineWidth=1.8;for(let k=0;k<4;k++){c.beginPath();c.ellipse(x-d*3,r.y+22+k*6.5,2.2,3.4,0,0,7);c.stroke()}c.strokeStyle=ta(T.metalL,0.4);c.lineWidth=0.8;c.beginPath();c.moveTo(x-d*3,r.y+19);c.lineTo(x-d*3,r.y+44);c.stroke()}
    return}
  if(S.lip==='rune'){
    _topLip(c,r,x0,x1,T,Object.assign({},S,{lip:'gold'}),lay);
    for(let x=Math.ceil(xa/38)*38;x<xb;x+=38){const v=hh2(x,(r.y|0)+4);if(v>0.62||x<r.x+12||x>r.x+r.w-12)continue;c.strokeStyle=ta(T.vein,0.85);c.lineWidth=1.2;c.beginPath();if(v<0.3){c.moveTo(x,r.y+14);c.lineTo(x+3,r.y+9);c.lineTo(x+6,r.y+14)}else{c.moveTo(x,r.y+9);c.lineTo(x,r.y+14);c.moveTo(x,r.y+11.5);c.lineTo(x+5,r.y+10)}c.stroke();if(v<0.15)glow(c,x+3,r.y+12,8,0.35,T.vein)}
    return}
  return _topLip(c,r,x0,x1,T,S,lay)};
underLip=function(c,r,x0,x1,T,S,lay){
  if(S.under==='chain'){const yb=r.y+r.h,xa=Math.max(x0,r.x+6),xb=Math.min(x1,r.x+r.w-6);
    c.fillStyle=T.metalD;c.fillRect(xa,yb-6,xb-xa,4);c.fillStyle=T.metalL;for(let x=Math.ceil(xa/26)*26;x<xb;x+=26)c.fillRect(x,yb-5,1.6,1.6);
    c.strokeStyle=T.metalD;c.lineWidth=1.7;for(let x=Math.ceil(xa/34)*34;x<xb;x+=34){const v=hh2(x,(yb|0)+7);if(v<0.5){const n=2+Math.floor(v*8);for(let k=0;k<n;k++){c.beginPath();c.ellipse(x,yb-1+k*5.2,1.9,3,0,0,7);c.stroke()}}}
    return}
  return _underLip(c,r,x0,x1,T,S,lay)};

function drawWorld(c,lay,t,camX,camY,hero){
  const vx0=camX-VW/2/Z-480,vx1=camX+VW/2/Z+480,vy0=camY-VH/2/Z-640,vy1=camY+VH/2/Z+640;
  for(const r of lay.rects){if(!r.ow||r.x+r.w<vx0||r.x>vx1)continue;drawSupports(c,lay,r,t)}
  for(const r of lay.rects){if(r.wall||r.ow||r.kind==='ceil'||r.kind==='shaft'||r.x+r.w<vx0||r.x>vx1||r.h<=300)continue;c.fillStyle=deepCol(lay,r);c.fillRect(r.x,r.y+299,r.w+1,r.h-299)}
  for(const r of lay.rects){if(r.kind!=='ceil'||r.x+r.w<vx0||r.x>vx1)continue;c.fillStyle=tm(lay.T.face,lay.T.dark,0.55);c.fillRect(r.x+2,r.y,r.w-4,r.h-219)}
  drawShaftWalls(c,lay,t,vx0,vx1,vy0,vy1);
  for(const ch of lay.chunks){const r=ch.r;if(ch.x1<vx0||ch.x0>vx1||ch.y0>vy1||ch.y0+ch.hh<vy0)continue;
    const tile=chunkCanvas(lay,ch);if(!tile)continue;
    c.drawImage(tile,ch.x0-ch.padL,ch.y0-ch.padTop,(ch.x1-ch.x0)+ch.padL+ch.padR+0.6,ch.hh+ch.padTop+ch.padBot)}
  c.strokeStyle=lay.T.line;c.lineWidth=1.7;c.lineJoin='round';c.lineCap='round';
  for(const e of lay.edges){if(e[0]<vx0||e[0]>vx1)continue;c.beginPath();c.moveTo(e[0],e[1]);for(let y=e[1];y<=e[3];y+=5){const j=(hh2(e[0]|0,y|0)-0.5)*2.4;c.lineTo(e[0]+j,y)}c.lineTo(e[0],e[3]);c.stroke()}
  if(!drawWorld.skipLive){drawInter(c,lay,t);drawLiveFx(c,lay,t,vx0,vx1);}
  if(hero)drawHero(c,GM.p,t);
}
/* renderGame replaced by bg v2 layered renderer (see main-v2) */
/* ---------- tile sheet (every piece of the current map's set, same painters) ---------- */
function sheetLay(i){const A=AREAS[i],DS=AREA_STY[i],T=tilePal(A);
  const rects=[],push=(x,y,w,h,o)=>rects.push(Object.assign({x,y,w,h,ow:false,st:DS,on:true,ct:0,rt:0},o));
  const seg=(x0,x1,h,st,o)=>push(x0,F-h,x1-x0,BODY+h,Object.assign({st:st||DS,kind:'ground'},o||{}));
  const blk=(x0,x1,h,st,o)=>push(x0,F-h,x1-x0,h+80,Object.assign({st:st||DS,kind:'block'},o||{}));
  const ow=(x0,x1,h,st)=>push(x0,F-h,x1-x0,st==='grate'||st==='lift'?16:18,{ow:true,st,sty:DS,kind:'plat'});
  const ceil=(x0,x1,hb)=>push(x0,F-hb-420,x1-x0,420,{st:DS,kind:'ceil'});
  const lab=[];
  // row 1 (floor level): ground top + fill, raised block (outer corners), steps up/down (inner+outer corners), wall column, variant
  seg(0,200,0);lab.push(['GROUND TOP + FILL',10,F+30]);
  seg(200,250,20);seg(250,300,40);seg(300,350,60);seg(350,420,60);seg(420,470,40);seg(470,520,20);lab.push(['STEPS 20px (inner + outer corners)',200,F+30]);
  seg(520,620,0);blk(560,600,140);lab.push(['WALL / PILLAR',530,F+30]);
  seg(620,820,0);blk(650,770,60);lab.push(['RAISED BLOCK (end caps)',630,F+30]);
  const vst=i===4?'falsewall':i===5?'ledge':null;
  if(i<2){seg(820,1080,0,DS,{rail:1});lab.push(['MINE RAIL GROUND',830,F+30])}
  else if(vst==='falsewall'){seg(820,1080,0);push(920,F-160,60,160,{st:'falsewall',kind:'block',nocol:1});lab.push(['SECRET FALSE WALL (walk-through)',830,F+30])}
  else if(vst==='ledge'){seg(820,1080,0,'ledge');blk(880,980,40,'ledge');lab.push(['OUTSIDE LEDGE ROCK',830,F+30])}
  else{seg(820,1080,0);blk(860,940,80);blk(940,990,40);lab.push(['STEPPED BLOCK',830,F+30])}
  // row 2: one-way platforms + ceiling
  const plats=i===1?['slab','grate','lift','timber']:i===5?['slab','shroom','timber']:['slab','timber'];
  let x=20;for(const p of plats){ow(x,x+170,i===1&&p==='lift'?190:220,p);lab.push([(p==='slab'?'ONE-WAY SLAB':p==='timber'?'TIMBER SCAFFOLD':p==='grate'?'IRON GRATE':p==='lift'?'CHAIN LIFT':'MUSHROOM SHELF').toUpperCase(),x,F-246]);x+=200}
  ceil(820,1080,250);lab.push(['CEILING / OVERHANG',830,F-232]);
  rects.push({x:-60,y:-2000,w:60,h:5000,ow:false,st:'wall',on:true,wall:true});rects.push({x:1100,y:-2000,w:60,h:5000,ow:false,st:'wall',on:true,wall:true});
  const lay={rects,inter:[],T,i,fx:[],lab,sheet:1};linkNeighbors(rects);makeChunks(lay);
  lay.edges=[];for(const r of rects){if(r.wall||r.ow||r.kind==='ceil'||r.nocol)continue;for(const side of [0,1]){if(!exposed(r,side?1:-1))continue;const ex=side?r.x+r.w:r.x,n=side?r.R:r.L,y1=n&&!n.ow?n.y:r.y+Math.min(r.h,160),rad=cornerR(r,side?1:-1);if(y1-r.y>rad+4)lay.edges.push([ex,r.y+rad+1,ex,y1])}}
  lay.floorBelow=(x,y)=>{let best=F+BODY;for(const q of rects){if(q.ow||q.wall||q.nocol||q.kind==='ceil')continue;if(x>q.x&&x<q.x+q.w&&q.y>=y-1&&q.y<best)best=q.y}return best};
  for(const r of rects){if(r.ow){r.fl=lay.floorBelow(r.x+14,r.y+18);r.fr=lay.floorBelow(r.x+r.w-14,r.y+18)}}
  lay.pieces=lab.length;return lay}
const SHEETS=[];
function drawSheet(c,i,t){const A=AREAS[i],P=A.pal;if(!SHEETS[i])SHEETS[i]=sheetLay(i);const lay=SHEETS[i];
  const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,P.wallTop||P.skyTop);g.addColorStop(1,P.wallBot||P.skyHor);c.fillStyle=g;c.fillRect(0,0,VW,VH);
  const s=0.84,cx=550,cy=F-120;c.save();c.translate(480,290);c.scale(s,s);c.translate(-cx,-cy);
  c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=1;c.beginPath();for(let x=0;x<=1100;x+=20){c.moveTo(x,F-420);c.lineTo(x,F+60)}for(let y=F-420;y<=F+60;y+=20){c.moveTo(0,y);c.lineTo(1100,y)}c.stroke();
  drawWorld(c,lay,t,cx,cy,false);
  c.font='bold 12px system-ui,sans-serif';for(const [l,x,y] of lay.lab){c.fillStyle='rgba(0,0,0,.7)';c.fillRect(x-3,y-12,c.measureText(l).width+6,16);c.fillStyle='#ffe9a8';c.fillText(l,x,y)}
  c.restore();
  c.fillStyle='#ffe9a8';c.font='bold 14px system-ui,sans-serif';c.fillText('TILE SHEET · map '+(i+1)+' · '+A.name.split('·').slice(-1)[0].trim()+' · '+lay.pieces+' pieces · 20px module',14,22);
  c.font='11px system-ui,sans-serif';c.fillStyle='#cdbb98';c.fillText('Code-drawn at 2x, same painters as the level. Faint grid = 20px step module. Lips and corner finishes are what the edge rule asks for; walkable tops stay clear.',14,40);
}

/* ==========================================================================
   BG v2 · SOTN-STYLE LAYERED BACKGROUNDS (workflow v4). Code-built canvas only:
   no images, no Imagine/AI art, no ctx.filter. Each layer has its own parallax
   speed in X AND Y: layer space -> screen = 480+(lx-camX*sx)*Z , 270+(ly-D*sy)*Z,
   D = camY - Y0 (Y0 = camera resting on the upper floor). At rest the playfield
   floor sits at ly = +125 (screen y 405, same as bg v1.x).
   ========================================================================== */
const Y0=F-125;
const tri=x=>1-Math.abs(2*posmod(x,1)-1);
const H2=(k,n,s)=>hh2(k*977+n*131+s*7,s*53+n*11+3);
function each(V,per,pad,seed,fn,jit){const j=jit==null?0.5:jit;const a=Math.floor((V.x0-pad)/per),b=Math.ceil((V.x1+pad)/per);
  for(let k=a;k<=b;k++){const R=n=>H2(k,n,seed);fn(k*per+(R(0)-0.5)*per*j,k,R)}}
function ridgeFill(c,V,fy,col,step){const x0=Math.floor((V.x0-12)/step)*step;c.beginPath();c.moveTo(x0,V.y1+30);
  for(let x=x0;x<=V.x1+12+step;x+=step)c.lineTo(x,fy(x));c.lineTo(V.x1+12+step,V.y1+30);c.closePath();if(col){c.fillStyle=col;c.fill()}}
function bandGrad(c,V,y0,y1,col,a0,a1,a2){const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,rgba(col,a0));g.addColorStop(0.5,rgba(col,a1));g.addColorStop(1,rgba(col,a2));c.fillStyle=g;c.fillRect(V.x0-12,y0,V.x1-V.x0+24,y1-y0)}
function fillDown(c,V,y,col){c.fillStyle=col;c.fillRect(V.x0-12,y,V.x1-V.x0+24,Math.max(0,V.y1-y+30))}
function fogBand(c,V,y,h,col,alpha,spd,t,seed){const s=fogSprite(col),w=h*4;c.save();c.globalAlpha=alpha;const off=posmod(t*spd+seed*311,w);
  for(let x=Math.floor((V.x0-w)/w)*w+off;x<V.x1+w;x+=w)c.drawImage(s,x,y-h/2,w,h);c.restore()}
function smoke(c,x,y,t,seed,col,a,s,rise,wind){if(PASS===1)return;for(let i=0;i<6;i++){const u=posmod(t*0.11+i/6+seed*0.37,1);
  const px=x+Math.sin(u*4+seed)*s*0.3*u+u*(wind==null?s*1.6:wind),py=y-u*rise,r=s*(0.35+u*1.1);c.fillStyle=rgba(col,a*(1-u)*Math.min(1,u*6));c.beginPath();c.arc(px,py,r,0,7);c.fill()}}
const SPR={};
function spr(key,w,h,ox,oy,fn){if(SPR[key])return SPR[key];const cv2=document.createElement('canvas');cv2.width=w*2;cv2.height=h*2;const g=cv2.getContext('2d');
  g.setTransform(2,0,0,2,ox*2,oy*2);fn(g);return SPR[key]={cv:cv2,w,h,ox,oy}}
function drawSpr(c,s,x,y,k){k=k||1;c.drawImage(s.cv,x-s.ox*k,y-s.oy*k,s.w*k,s.h*k)}
/* aerial perspective: every colour of a layer is mixed toward the map's haze by that layer's hz amount (no filters) */
const HZ={col:'#000000',d:0};const qq=c=>HZ.d?mix(c,HZ.col,HZ.d):c;
/* camera Y range per map (same clamp as stepCamera) and a static strip cache for slow far layers */
const CAMYR=[[250,1070],[250,2150]];const STRIP={};
function stripCached(key,c,area,sx,sy,paint){let s=STRIP[key];if(!s||s.dpr!==DPR){const A=AREAS[area],yr=CAMYR[area];if(!A||!yr)return;const x0=444*sx-490,x1=(A.L-444)*sx+490,y0=(yr[0]-Y0)*sy-290,y1=(yr[1]-Y0)*sy+290;
  const sc=Math.max(0.5,Math.min(3,DPR*Z)),bw=Math.ceil((x1-x0)*sc),bh=Math.ceil((y1-y0)*sc);if(!(bw>0&&bh>0&&bw<8192&&bh<8192))return;
  const cv2=document.createElement('canvas');cv2.width=bw;cv2.height=bh;const g=cv2.getContext('2d');if(!g)return;g.setTransform(sc,0,0,sc,-x0*sc,-y0*sc);paint(g,{x0,x1,y0,y1});s=STRIP[key]={cv:cv2,x0,y0,x1,y1,dpr:DPR}}
  if(s)c.drawImage(s.cv,s.x0,s.y0,s.x1-s.x0,s.y1-s.y0)}
function pine(c,x,y,h,col,snow){const w=h*0.42;for(let i=0;i<4;i++){const ty=y-h*(0.18+i*0.22),bw=w*(1-i*0.2);
  c.fillStyle=col;c.beginPath();c.moveTo(x-bw/2,ty+h*0.26);c.lineTo(x,ty-h*0.12);c.lineTo(x+bw/2,ty+h*0.26);c.closePath();c.fill();
  if(snow){c.fillStyle=snow;c.beginPath();c.moveTo(x-bw*0.3,ty+h*0.08);c.lineTo(x,ty-h*0.12);c.lineTo(x+bw*0.32,ty+h*0.1);c.lineTo(x,ty+h*0.02);c.closePath();c.fill()}}
  c.fillStyle=col;c.fillRect(x-h*0.025,y-h*0.2,h*0.05,h*0.2)}
function cartBox(c,x,y,s,body,ore,glint){c.fillStyle='#16110e';c.beginPath();c.arc(x-s*0.3,y-s*0.12,s*0.13,0,7);c.fill();c.beginPath();c.arc(x+s*0.3,y-s*0.12,s*0.13,0,7);c.fill();
  c.fillStyle=body;c.beginPath();c.moveTo(x-s*0.55,y-s*0.62);c.lineTo(x+s*0.55,y-s*0.62);c.lineTo(x+s*0.45,y-s*0.2);c.lineTo(x-s*0.45,y-s*0.2);c.closePath();c.fill();
  c.fillStyle=ore;c.beginPath();c.arc(x-s*0.2,y-s*0.64,s*0.18,Math.PI,0);c.fill();c.beginPath();c.arc(x+s*0.15,y-s*0.66,s*0.2,Math.PI,0);c.fill();if(glint){c.fillStyle=glint;c.fillRect(x-s*0.05,y-s*0.78,s*0.09,s*0.09)}}
function screenV(){return {D:GM.camY-Y0,camX:GM.camX,camY:GM.camY}}

/* ======================= MAP 1 · Ironspine Foothills & Mine Mouth (alpine twilight, baseline brightness) ======================= */
const C1={skyTop:'#24365f',skyMid:'#5c6194',skyLow:'#c48c8a',skyHor:'#f1c095',star:'#fff6e6',moon:'#fdf3dc',cloud:'#e9b4a4',cloudD:'#8f80aa',
 peakBack:'#a9b0cd',peakBackS:'#828aaf',peakFront:'#8f97bb',peakFrontS:'#686f99',snow:'#f2f4fa',snowS:'#c4cae1',
 mass:'#7c83a8',massS:'#5d638b',face:'#9095b4',faceS:'#686d92',haze:'#d4bfcc',hall:'#6f7297',hallS:'#575b82',win:'#ffcf7a',
 ridge:'#465374',ridgeD:'#37425f',wood:'#6e4c34',woodD:'#3f2a1d',iron:'#50546a',field:'#d5daec',fieldD:'#9ba3c1',rail:'#4b4a5a',
 relic:'#727999',relicS:'#555b7c',rune:'#a6ecff',pine:'#2f3b57',bank:'#4f5977',bankS:'#3d4664',fg:'#161c2b',lamp:'#ffc868',fire:'#ffb050'};
function m1Sky(c,V,t){
  if(PASS!==2){const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,qq(C1.skyTop));g.addColorStop(0.42,qq(C1.skyMid));g.addColorStop(0.72,qq(C1.skyLow));g.addColorStop(0.92,qq(C1.skyHor));c.fillStyle=g;c.fillRect(0,0,VW,VH);
    const oy=-V.D*0.01*Z,ox=-V.camX*0.004*Z;
    const mx=742+ox*2,my=88+oy;c.fillStyle=qq(C1.moon);c.beginPath();c.arc(mx,my,21,0,7);c.fill();
    c.fillStyle=rgba(qq('#c9c3d8'),0.5);c.beginPath();c.arc(mx-6,my-4,5,0,7);c.fill();c.beginPath();c.arc(mx+7,my+6,3.4,0,7);c.fill()}
  if(PASS===1)return;
  const oy=-V.D*0.01*Z,ox=-V.camX*0.004*Z;
  for(let i=0;i<80;i++){const x=posmod(hh2(i,1)*1100+ox,1100)-70,y=hh2(i,2)*240+oy;const tw=0.5+0.5*Math.sin(t*(1+hh2(i,3)*2)+i);const big=hh2(i,4)<0.12;
    c.fillStyle=rgba(qq(C1.star),(0.2+0.65*tw)*Math.max(0,1-y/270));c.fillRect(x,y,big?2:1.2,big?2:1.2)}
  const mx=742+ox*2,my=88+oy;glow(c,mx,my,95,0.32,qq('#fff0d8'));
  for(let i=0;i<10;i++){const w=170+hh2(i,7)*280,x=posmod(hh2(i,5)*1700+t*(4+hh2(i,6)*7)+ox*3,1700)-330,y=140+hh2(i,8)*160+oy*1.5;
    c.fillStyle=rgba(i%3?qq(C1.cloud):qq(C1.cloudD),0.2+0.16*hh2(i,9));c.beginPath();c.ellipse(x,y,w/2,4+hh2(i,10)*6,0,0,7);c.fill();c.beginPath();c.ellipse(x+w*0.14,y-5,w*0.3,3.5,0,0,7);c.fill()}
}
function peakF(x,base,amp,s){return base-amp*(Math.pow(tri(x/430+s),1.5)*0.62+Math.pow(tri(x/170+s*1.7),1.2)*0.28+tri(x/53+s*2.3)*0.10)}
function mountainRange(c,V,base,amp,s,col,colS,snowLine,snow,snowS,step){const f=x=>peakF(x,base,amp,s),x0=Math.floor((V.x0-12)/step)*step;
  ridgeFill(c,V,f,col,step);c.save();ridgeFill(c,V,f,null,step);c.clip();
  c.fillStyle=colS;for(let x=x0;x<=V.x1+12;x+=step){if(f(x+step)>f(x)+0.15)c.fillRect(x,f(x)-2,step+0.7,V.y1-f(x)+40)}
  const sl=x=>base-amp*snowLine+10*Math.sin(x*0.09+s*9)+7*Math.sin(x*0.23+s)+(hh2(x|0,(s*99)|0)-0.5)*9;
  c.beginPath();c.moveTo(x0,V.y0-60);for(let x=x0;x<=V.x1+12+step;x+=step)c.lineTo(x,sl(x));c.lineTo(V.x1+12+step,V.y0-60);c.closePath();c.fillStyle=snow;c.fill();
  c.fillStyle=snowS;for(let x=x0;x<=V.x1+12;x+=step){if(f(x+step)>f(x)+0.15){const y=f(x),yy=sl(x);if(yy>y)c.fillRect(x,y-2,step+0.7,yy-y+3)}}
  c.restore()}
function m1Peaks(c,V,t){stripCached('m1peaks',c,0,0.03,0.03,(g,VB)=>m1PeaksStatic(g,VB))}
function m1PeaksStatic(c,V){mountainRange(c,V,70,310,0.3,qq(C1.peakBack),qq(C1.peakBackS),0.52,qq(C1.snow),qq(C1.snowS),5);bandGrad(c,V,-60,130,qq(C1.haze),0,0.35,0.6);
  mountainRange(c,V,108,190,0.77,qq(C1.peakFront),qq(C1.peakFrontS),0.6,qq('#e6e9f4'),qq('#b3b9d3'),5);bandGrad(c,V,40,160,qq(C1.haze),0,0.3,0.55)}
/* colossal landmark: the Ironspine massif with the Great Mine Mouth carved as a dwarf-king face */
function massifSprite(){return spr('m1massif',1140,760,570,560,g=>{
  const pts=[[-570,0],[-480,-120],[-410,-175],[-340,-262],[-262,-300],[-196,-392],[-124,-452],[-58,-476],[0,-462],[70,-436],[146,-384],[214,-334],[300,-302],[384,-214],[466,-118],[570,0],[570,200],[-570,200]];
  poly(g,pts,qq(C1.mass));g.save();poly(g,pts);g.clip();
  poly(g,[[-58,-476],[0,-462],[70,-436],[146,-384],[214,-334],[300,-302],[384,-214],[466,-118],[570,0],[570,200],[40,200],[-10,-200]],qq(C1.massS));
  for(let i=0;i<26;i++){const x=-520+i*41,y=-120-hh2(i,3)*260;g.strokeStyle=rgba(qq('#3d4266'),0.35);g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+18+hh2(i,4)*30,y+90+hh2(i,5)*120);g.stroke()}
  g.fillStyle=qq(C1.snow);g.beginPath();g.moveTo(-262,-300);g.lineTo(-196,-392);g.lineTo(-124,-452);g.lineTo(-58,-476);g.lineTo(0,-462);g.lineTo(70,-436);g.lineTo(146,-384);g.lineTo(214,-334);
  for(let x=214;x>=-262;x-=16)g.lineTo(x,-330-60*Math.max(0,1-Math.abs(x+20)/260)+hh2(x|0,7)*22);g.closePath();g.fill();
  g.fillStyle=qq(C1.snowS);g.beginPath();g.moveTo(0,-462);g.lineTo(70,-436);g.lineTo(146,-384);g.lineTo(214,-334);g.lineTo(150,-340);g.lineTo(60,-390);g.closePath();g.fill();
  g.restore();
  /* carved face plane + crown */
  const fc=qq(C1.face),fs=qq(C1.faceS),dk=qq('#3a3d5e');
  poly(g,[[-132,-338],[132,-338],[100,-384],[60,-372],[0,-404],[-60,-372],[-100,-384]],fc);poly(g,[[0,-404],[60,-372],[100,-384],[132,-338],[0,-338]],fs);
  g.fillStyle=rgba(qq('#e8c27a'),0.55);for(let i=-5;i<=5;i++)g.fillRect(i*20-3,-356,6,8);
  poly(g,[[-118,-338],[118,-338],[110,-200],[-110,-200]],fc);poly(g,[[0,-338],[118,-338],[110,-200],[0,-200]],fs);
  g.fillStyle=dk;g.fillRect(-100,-292,200,12);g.fillStyle=qq(C1.snow);g.fillRect(-104,-296,208,4);
  g.fillStyle=qq('#1d1c30');g.beginPath();g.ellipse(-46,-262,20,9,0,0,7);g.fill();g.beginPath();g.ellipse(46,-262,20,9,0,0,7);g.fill();
  poly(g,[[0,-284],[-17,-222],[17,-222]],fs);poly(g,[[0,-284],[-17,-222],[0,-222]],fc);
  g.fillStyle=fs;g.beginPath();g.moveTo(0,-214);g.quadraticCurveTo(-60,-226,-96,-188);g.quadraticCurveTo(-50,-200,0,-200);g.quadraticCurveTo(50,-200,96,-188);g.quadraticCurveTo(60,-226,0,-214);g.fill();
  g.fillStyle=qq(C1.snow);g.fillRect(-70,-216,140,3);
  /* beard flowing down to the mine mouth */
  poly(g,[[-112,-204],[112,-204],[150,-60],[118,0],[-118,0],[-150,-60]],fc);poly(g,[[0,-204],[112,-204],[150,-60],[118,0],[0,0]],fs);
  g.strokeStyle=dk;g.lineWidth=3;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(i*24,-200);g.quadraticCurveTo(i*30+6,-110,i*30,-6);g.stroke()}
  g.fillStyle=rgba(qq('#e8c27a'),0.45);for(let i=-4;i<=4;i++)for(const y of [-150,-96]){g.fillRect(i*27-5,y,10,5)}
  /* flanking carved columns */
  for(const sx of [-1,1]){const x=sx*190;g.fillStyle=sx<0?fc:fs;g.fillRect(x-18,-232,36,232);g.fillStyle=dk;g.fillRect(x-24,-242,48,12);g.fillRect(x-24,-10,48,10);
    g.fillStyle=qq(C1.snow);g.fillRect(x-24,-246,48,4);g.strokeStyle=rgba(dk,0.6);g.lineWidth=2;for(let y=-210;y<-20;y+=34){g.beginPath();g.moveTo(x-18,y);g.lineTo(x+18,y);g.stroke()}}
  /* the Great Mine Mouth (arched opening in the beard) */
  g.fillStyle=dk;g.beginPath();g.moveTo(-66,0);g.lineTo(-66,-82);g.arc(0,-82,66,Math.PI,0);g.lineTo(66,0);g.closePath();g.fill();
  const mg=g.createLinearGradient(0,-140,0,0);mg.addColorStop(0,qq('#2a1c18'));mg.addColorStop(1,qq('#a8602a'));g.fillStyle=mg;g.beginPath();g.moveTo(-54,0);g.lineTo(-54,-82);g.arc(0,-82,54,Math.PI,0);g.lineTo(54,0);g.closePath();g.fill();
  g.fillStyle=rgba(qq('#2a1c18'),0.7);for(let i=0;i<6;i++)g.fillRect(-54+i*4,-18+i*3,108-i*8,2);
  g.fillStyle=qq(C1.snow);g.beginPath();g.ellipse(0,-150,74,6,0,0,7);g.fill();
})}
function m1Landmark(c,V,t){const s=massifSprite(),X=330,B=62,K=0.62;
  if(PASS!==2){drawSpr(c,s,X,B,K);fillDown(c,V,B+124,qq(C1.massS))}
  if(PASS===1)return;
  const fl=0.75+0.15*Math.sin(t*2.3)+0.1*Math.sin(t*7.1);glow(c,X,B-26,70,0.45*fl,qq('#ffb060'));glow(c,X,B-14,30,0.5*fl,qq('#ffe0a0'));
  const ey=0.5+0.5*Math.sin(t*0.9);glow(c,X-46*K,B-262*K,14,0.25+0.25*ey,qq('#ffcf7a'));glow(c,X+46*K,B-262*K,14,0.25+0.25*ey,qq('#ffcf7a'));
  for(const [vx,vy,sd] of [[-300,-250,1],[262,-282,2],[424,-160,3],[-430,-150,4]])smoke(c,X+vx*K,B+vy*K,t,sd,qq('#d9d2e2'),0.3,8,100,22)}
function m1Haze(c,V,t){bandGrad(c,V,10,170,qq(C1.haze),0,0.42,0.1);fogBand(c,V,100,130,qq('#e2d4dc'),0.5,7,t,1);fogBand(c,V,60,90,qq('#cbbfd6'),0.3,-4,t,2)}
function m1Halls(c,V,t){const f=x=>70-30*Math.max(0,nz(x*0.6,3))-52*Math.pow(tri(x/640+0.2),5);
  if(PASS!==2){ridgeFill(c,V,f,qq(C1.hall),6);c.save();ridgeFill(c,V,f,null,6);c.clip();c.strokeStyle=rgba(qq(C1.hallS),0.8);c.lineWidth=2;for(let y=30;y<170;y+=11){c.beginPath();c.moveTo(V.x0-10,y+Math.sin(y)*3);c.lineTo(V.x1+10,y);c.stroke()}c.restore();
    each(V,640,240,51,(x,k,R)=>{const xx=k*640+128;const top=f(xx);if(top>46)return;const w=80+R(2)*50,h=46+R(3)*24,y=top+16;
      poly(c,[[xx-w/2-6,y],[xx,y-16],[xx+w/2+6,y]],qq(C1.hallS));c.fillStyle=qq(C1.face);c.fillRect(xx-w/2,y,w,h);c.fillStyle=qq(C1.hallS);for(let cx=xx-w/2+6;cx<xx+w/2;cx+=14)c.fillRect(cx,y+4,3,h-6);
      for(let r=0;r<2;r++)for(let cx=xx-w/2+11;cx<xx+w/2-4;cx+=14){const lit=hh2(cx|0,r+k)>0.25;if(!lit)continue;const fl=0.75+0.25*Math.sin(t*3+cx+r);c.fillStyle=rgba(qq(C1.win),0.85*fl);c.fillRect(cx,y+10+r*18,3.5,7)}},0);
    c.fillStyle=qq(C1.hallS);c.fillRect(V.x0-12,58,V.x1-V.x0+24,7);c.fillStyle=rgba(qq('#c8c4dc'),0.5);c.fillRect(V.x0-12,57,V.x1-V.x0+24,1.5);
    const a=Math.floor((V.x0-60)/46),b=Math.ceil((V.x1+60)/46);c.strokeStyle=qq(C1.hallS);c.lineWidth=5;
    for(let k=a;k<=b;k++){const x=k*46;c.fillStyle=qq(C1.hallS);c.fillRect(x-4,64,8,100);c.beginPath();c.arc(x+23,84,19,Math.PI,0);c.stroke()}
    c.strokeStyle=rgba(qq(C1.hallS),0.9);c.lineWidth=1.2;c.beginPath();c.moveTo(V.x0-12,52);c.lineTo(V.x1+12,52);c.stroke()}
  if(PASS!==1){each(V,640,240,51,(x,k,R)=>{const xx=k*640+128;const top=f(xx);if(top>46)return;const w=80+R(2)*50,h=46+R(3)*24,y=top+16;
      glow(c,xx,y+h*0.5,w*0.6,0.18,qq(C1.lamp));smoke(c,xx+w*0.3,y-18,t,k,qq('#d8d0e2'),0.3,6,70,20)},0);
    const S=AREAS[0].L*0.12+1800;for(let i=0;i<8;i++){const dir=i%2?1:-1,x=-600+posmod(i*S/8+t*22*dir,S);if(x<V.x0-30||x>V.x1+30)continue;cartBox(c,x,58,15,qq('#4e4552'),qq('#7a6f80'),null);glow(c,x,50,8,0.25,qq(C1.lamp))}}
}
function m1Mid(c,V,t){const f=x=>86+5*nz(x,4)-14*Math.pow(tri(x/520+0.4),2);
  if(PASS!==2){ridgeFill(c,V,f,qq(C1.ridge),6);
    each(V,21,40,61,(x,k,R)=>{pine(c,x,f(x)+5,22+R(1)*34,qq(C1.ridgeD),rgba(qq('#c8cee4'),0.55))},0.6)}
  if(PASS===1)return;
  /* timber headframes with turning wheels + cableway buckets */
  const per=760,a=Math.floor((V.x0-500)/per),b=Math.ceil((V.x1+500)/per);const top=k=>{const x=k*per+200;return [x,f(x)-122]};
  for(let k=a;k<=b;k++){const [x,y]=top(k),base=f(x)+4;c.strokeStyle=qq('#2d2a36');c.lineWidth=4;c.beginPath();c.moveTo(x-38,base);c.lineTo(x,y);c.lineTo(x+38,base);c.moveTo(x-26,base-50);c.lineTo(x+26,base-50);c.moveTo(x-14,base-100);c.lineTo(x+14,base-100);c.stroke();
    c.save();c.translate(x,y);c.rotate(t*0.8);c.lineWidth=2.5;c.beginPath();c.arc(0,0,13,0,7);for(let i=0;i<4;i++){c.moveTo(0,0);c.lineTo(Math.cos(i*1.57)*13,Math.sin(i*1.57)*13)}c.stroke();c.restore();
    c.fillStyle=qq(C1.woodD);c.fillRect(x+30,base-26,40,26);poly(c,[[x+26,base-26],[x+50,base-40],[x+74,base-26]],qq('#d8dcea'));c.fillStyle=rgba(qq(C1.win),0.8+0.2*Math.sin(t*4+k));c.fillRect(x+44,base-18,7,8);
    const [x2,y2]=top(k+1);c.strokeStyle=rgba(qq('#22202c'),0.8);c.lineWidth=1.3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+x2)/2,y+46,x2,y2);c.stroke();
    for(let j=0;j<3;j++){const u=posmod(t*0.045+j/3+k*0.13,1),bx=(1-u)*(1-u)*x+2*(1-u)*u*(x+x2)/2+u*u*x2,by=(1-u)*(1-u)*y+2*(1-u)*u*(y+46)+u*u*y2;
      c.strokeStyle=qq('#22202c');c.lineWidth=1;c.beginPath();c.moveTo(bx,by);c.lineTo(bx,by+8);c.stroke();c.fillStyle=qq('#3c3644');c.fillRect(bx-5,by+8,10,7)}}
}
function m1Floor(c,V,t){const f=x=>100+3*nz(x,7);
  if(PASS!==2){const g=c.createLinearGradient(0,96,0,280);g.addColorStop(0,qq(C1.field));g.addColorStop(1,qq(C1.fieldD));ridgeFill(c,V,f,null,8);c.fillStyle=g;c.fill();
    c.fillStyle=rgba(qq('#6d6880'),0.6);for(let x=Math.floor(V.x0/9)*9;x<V.x1+9;x+=9)c.fillRect(x,111,5,7);c.fillStyle=qq(C1.rail);c.fillRect(V.x0-12,112,V.x1-V.x0+24,1.6);c.fillRect(V.x0-12,117,V.x1-V.x0+24,1.6);
    each(V,640,140,71,(x,k,R)=>{if(R(1)<0.3)return;const w=60+R(2)*30,h=30+R(3)*10,y=f(x)+2;c.fillStyle=qq(C1.wood);c.fillRect(x-w/2,y-h,w,h);c.fillStyle=rgba(qq(C1.woodD),0.6);for(let yy=y-h+5;yy<y;yy+=6)c.fillRect(x-w/2,yy,w,1.5);
      poly(c,[[x-w/2-8,y-h+2],[x,y-h-24],[x+w/2+8,y-h+2]],qq('#eef1f8'));poly(c,[[x,y-h-24],[x+w/2+8,y-h+2],[x,y-h+2]],qq('#c7cde2'));
      c.fillStyle=qq(C1.woodD);c.fillRect(x+w*0.22,y-h-26,7,16);c.fillStyle=rgba(qq(C1.win),0.9);c.fillRect(x-w*0.3,y-h*0.6,8,8);c.fillRect(x+w*0.1,y-h*0.6,8,8)},0);
    each(V,880,100,72,(x,k,R)=>{if(R(1)<0.5)return;const y=f(x)+4;c.fillStyle=qq('#3a2a22');c.fillRect(x-8,y-3,16,3)},0)}
  if(PASS===1)return;
  each(V,640,140,71,(x,k,R)=>{if(R(1)<0.3)return;const w=60+R(2)*30,h=30+R(3)*10,y=f(x)+2;const fl=0.8+0.2*Math.sin(t*5+k);glow(c,x,y-h*0.45,32,0.28*fl,qq(C1.lamp));
    smoke(c,x+w*0.22+3,y-h-28,t,k,qq('#e8e4ee'),0.42,7,90,26)});
  each(V,880,100,72,(x,k,R)=>{if(R(1)<0.5)return;const y=f(x)+4;flame(c,x,y-3,6,t,k,qq(C1.fire))});
  each(V,300,40,73,(x,k,R)=>{if(R(1)<0.55)return;dwarf(c,x,f(x)+4,24,t,k,qq('#2c2e40'),R(2)>0.45)});
  const S=AREAS[0].L*0.3+1400;for(let i=0;i<5;i++){const dir=i%2?1:-1,x=-500+posmod(i*S/5+t*(14+i*4)*dir,S);if(x<V.x0-40||x>V.x1+40)continue;cartBox(c,x,114,20,qq(C1.iron),qq('#857c8c'),qq('#ffe9a8'))}}
function m1Mist(c,V,t){bandGrad(c,V,84,170,qq(C1.haze),0,0.34,0);fogBand(c,V,122,100,qq('#e4e8f2'),0.42,14,t,3)}
function m1Relics(c,V,t){const f=x=>116+4*nz(x,11);
  if(PASS===2){each(V,960,320,81,(x,k,R)=>{const kind=R(1);if(kind<0.42||kind>=0.72)return;const h=110+R(3)*40,pu=0.45+0.4*Math.sin(t*1.4+k);glow(c,x,f(x)+6-h*0.5,50,0.3*pu,qq('#7fdcff'))});return}
  const g=c.createLinearGradient(0,112,0,320);g.addColorStop(0,qq('#bfc6de'));g.addColorStop(1,qq('#7a83a4'));ridgeFill(c,V,f,null,8);c.fillStyle=g;c.fill();
  each(V,960,320,81,(x,k,R)=>{const y=f(x)+6,kind=R(1);
    if(kind<0.42){/* half-buried dwarf guardian statue with a great axe */
      const s=0.8+R(2)*0.2;c.save();c.translate(x,y);c.scale(s,s);
      c.fillStyle=qq(C1.relicS);c.fillRect(-56,-26,112,26);c.fillStyle=qq(C1.relic);c.fillRect(-56,-26,56,26);
      poly(c,[[-44,-26],[44,-26],[34,-150],[-34,-150]],qq(C1.relic));poly(c,[[0,-26],[44,-26],[34,-150],[0,-150]],qq(C1.relicS));
      poly(c,[[-30,-150],[30,-150],[24,-80],[0,-60],[-24,-80]],qq('#8a90ae'));c.strokeStyle=qq(C1.relicS);c.lineWidth=2;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*9,-148);c.lineTo(i*8,-70);c.stroke()}
      poly(c,[[-54,-170],[-30,-150],[30,-150],[54,-170],[30,-176],[-30,-176]],qq(C1.relicS));
      c.fillStyle=qq(C1.relic);c.beginPath();c.arc(0,-176,22,Math.PI,0);c.fill();poly(c,[[-22,-180],[-46,-206],[-30,-182]],qq(C1.relic));poly(c,[[22,-180],[46,-206],[30,-182]],qq(C1.relicS));
      c.fillStyle=qq('#2a2d44');c.fillRect(-14,-170,10,4);c.fillRect(4,-170,10,4);
      c.fillStyle=qq(C1.relicS);c.fillRect(56,-236,8,236);c.fillStyle=qq(C1.relic);c.beginPath();c.ellipse(66,-212,22,26,0,-Math.PI/2,Math.PI/2);c.fill();c.fillStyle=qq(C1.relicS);c.beginPath();c.ellipse(54,-212,18,22,0,Math.PI/2,Math.PI*1.5);c.fill();
      c.fillStyle=qq(C1.snow);c.beginPath();c.ellipse(0,-194,15,3,0,0,7);c.fill();c.beginPath();c.ellipse(-44,-172,10,2.5,0,0,7);c.fill();c.beginPath();c.ellipse(44,-172,10,2.5,0,0,7);c.fill();c.beginPath();c.ellipse(70,-238,12,2.5,0,0,7);c.fill();c.fillRect(-58,-29,116,4);
      c.restore();c.fillStyle=qq('#d6dbec');c.beginPath();c.ellipse(x+6,y+2,90,16,0,Math.PI,0);c.fill()}
    else if(kind<0.72){/* rune monolith with pulsing runes */
      const h=110+R(3)*40,tl=(R(4)-0.5)*0.12;c.save();c.translate(x,y);c.rotate(tl);poly(c,[[-26,0],[-22,-h],[0,-h-14],[22,-h],[26,0]],qq(C1.relic));poly(c,[[0,-h-14],[22,-h],[26,0],[0,0]],qq(C1.relicS));
      const pu=0.45+0.4*Math.sin(t*1.4+k);c.fillStyle=rgba(qq(C1.rune),0.55+0.4*pu);for(let i=0;i<5;i++){const yy=-20-i*(h-30)/5;c.fillRect(-8,yy,16,3);c.fillRect(-2,yy-8,4,8)}glow(c,0,-h*0.5,50,0.3*pu,qq('#7fdcff'));
      c.fillStyle=qq(C1.snow);c.beginPath();c.ellipse(0,-h-8,18,5,0,0,7);c.fill();c.restore()}
    else{for(let j=0;j<3;j++)pine(c,x+(j-1)*46+R(5+j)*20,y,160+R(8+j)*80,qq(C1.pine),qq('#dfe4f2'))}});
}
function m1Bank(c,V,t){const f=x=>108+7*nz(x*1.3,13)+5*Math.sin(x*0.05);ridgeFill(c,V,f,qq(C1.bank),6);
  const g=c.createLinearGradient(0,110,0,260);g.addColorStop(0,rgba(qq(C1.bankS),0));g.addColorStop(1,rgba(qq(C1.bankS),0.9));c.fillStyle=g;c.fillRect(V.x0-12,110,V.x1-V.x0+24,Math.max(0,V.y1-110+30));
  each(V,90,40,91,(x,k,R)=>{const y=f(x)+6,w=18+R(1)*26;c.fillStyle=qq(C1.bankS);c.beginPath();c.ellipse(x,y,w,w*0.55,0,Math.PI,0);c.fill();c.fillStyle=qq('#dfe5f2');c.beginPath();c.ellipse(x-w*0.1,y-w*0.5,w*0.8,4,0,0,7);c.fill()});
  c.fillStyle=qq('#e6ebf6');ridgeFill(c,V,x=>f(x)-2,null,6);c.save();c.clip();c.fillRect(V.x0-12,0,V.x1-V.x0+24,1);c.restore();
  c.strokeStyle=qq('#e8edf7');c.lineWidth=4;c.beginPath();for(let x=Math.floor((V.x0-12)/6)*6;x<V.x1+12;x+=6)c.lineTo(x,f(x)+1);c.stroke();
  each(V,170,60,92,(x,k,R)=>{if(R(1)<0.45)return;pine(c,x,f(x)+6,40+R(2)*40,qq('#2b3550'),qq('#dfe4f2'))})}
function m1Veil(c,V,t){const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,'rgba(18,22,46,0.08)');g.addColorStop(0.7,'rgba(18,22,46,0.2)');g.addColorStop(1,'rgba(18,22,46,0.34)');c.fillStyle=g;c.fillRect(0,0,VW,VH)}
function bough(c,x,y,len,dir,t,k,R){const sw=Math.sin(t*0.9+k)*3,x0=x-dir*len*0.7,y0=y-80,x1=x+dir*len*0.45,y1=y+46+sw,cx=x,cy=y+6;
  const P=u=>[(1-u)*(1-u)*x0+2*(1-u)*u*cx+u*u*x1,(1-u)*(1-u)*y0+2*(1-u)*u*cy+u*u*y1];
  c.strokeStyle=qq(C1.fg);c.lineCap='round';c.lineWidth=7;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);c.stroke();
  c.fillStyle=qq(C1.fg);for(let i=3;i<=16;i++){const u=i/16,[px,py]=P(u),L=(18+R(10+i)*16)*(1.1-u*0.4);
    c.beginPath();for(let n=-4;n<=4;n++){const a=Math.PI/2+n*0.22+dir*0.35,ex=px+Math.cos(a)*L*0.7,ey=py+Math.sin(a)*L;c.moveTo(px,py);c.lineTo(ex-1.6,ey);c.lineTo(ex+1.6,ey);c.closePath()}c.fill()}
  c.strokeStyle=rgba(qq('#d6dcee'),0.85);c.lineWidth=2.4;c.beginPath();for(let i=4;i<=15;i++){const [px,py]=P(i/16);if(i===4)c.moveTo(px,py-3);else c.lineTo(px,py-3)}c.stroke()}
function m1Front1(c,V,t){
  each(V,820,240,101,(x,k,R)=>{if(R(1)>0.6)return;bough(c,x,-262,170+R(2)*110,R(3)<0.5?-1:1,t,k,R)});
  each(V,1150,260,102,(x,k,R)=>{if(R(1)>0.55)return;const y=268,w=120+R(2)*110,h=72+R(3)*34;c.fillStyle=qq('#1a2030');c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x-w*0.7,y-h,x-w*0.1,y-h*0.92);c.quadraticCurveTo(x+w*0.5,y-h*1.05,x+w,y);c.closePath();c.fill();
    c.fillStyle=rgba(qq('#a7afc9'),0.8);c.beginPath();c.ellipse(x-w*0.15,y-h*0.92,w*0.42,5,0,0,7);c.fill();pine(c,x+w*0.55,y-h*0.35,90+R(4)*40,qq('#141a28'),rgba(qq('#a7afc9'),0.7))});
}
function stuckField(c,V,stepX,stepY,n,seed,draw){const x0=Math.floor((V.x0-20)/stepX)*stepX,y0=Math.floor((V.y0-20)/stepY)*stepY;
  for(let gy=y0;gy<V.y1+stepY;gy+=stepY)for(let gx=x0;gx<V.x1+stepX;gx+=stepX)for(let i=0;i<n;i++){
    const px=gx+hh2((gx|0)+i,seed)*stepX,py=gy+hh2(i,seed+5)*stepY;
    if(px<V.x0-36||px>V.x1+36||py<V.y0-36||py>V.y1+36)continue;draw(px,py,i)}}
function m1Front2(c,V,t){stuckField(c,V,680,420,3,21,(x,y,i)=>{const r=6+hh2(i,25)*8;glow(c,x,y,r*2.2,0.28,qq('#ffffff'));c.fillStyle=rgba(qq('#ffffff'),0.5);c.beginPath();c.arc(x,y,r*0.32,0,7);c.fill()})}
function m1Weather(c,V,t){for(let i=0;i<170;i++){const p=0.45+hh2(i,31)*0.6,x=posmod(hh2(i,32)*1100-V.camX*p*Z+Math.sin(t*0.8+i)*12+t*10*p,1100)-70,y=posmod(hh2(i,33)*640+t*(22+44*p)-V.D*p*Z,640)-50,s=0.9+p*1.7;
    c.fillStyle=rgba(qq('#ffffff'),0.35+0.45*p);c.fillRect(x,y,s,s)}
  for(let i=0;i<6;i++){const x=posmod(i*263+t*(26+i*3),1300)-170,y=70+(i%3)*30+Math.sin(t*0.7+i)*9-V.D*0.05*Z,fl=Math.sin(t*8+i*1.7)*4;c.strokeStyle=qq('#2c2c44');c.lineWidth=1.6;c.beginPath();c.moveTo(x-7,y-fl);c.lineTo(x,y);c.lineTo(x+7,y-fl);c.stroke()}}

/* ======================= MAP 2 · Great Smeltery & Liftworks -120 m (warm lantern-lit cave, a step darker) ======================= */
const C2={vTop:'#21140f',vMid:'#3d2318',vLow:'#66361f',wall:'#563628',wallL:'#6a4430',wallD:'#3a251c',glow:'#ff8a33',hot:'#ffb347',molten:'#ffd27a',moltenD:'#ff6a1a',steam:'#c4917a',
 stone:'#6f4d3b',stoneL:'#8d654d',stoneD:'#432d23',iron:'#544a46',ironL:'#86766c',ironD:'#2c2421',wood:'#704d31',woodD:'#402c1d',lamp:'#ffc870',win:'#ffb060',rune:'#ffcf6a',fg:'#150d0a',ember:'#ff9a3c'};
function m2Vault(c,V,t){const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,qq(C2.vTop));g.addColorStop(0.55,qq(C2.vMid));g.addColorStop(1,qq(C2.vLow));c.fillStyle=g;c.fillRect(0,0,VW,VH);
  const ox=-V.camX*0.01*Z,oy=-V.D*0.02*Z;c.fillStyle=qq('#180e0b');
  for(let i=0;i<46;i++){const x=posmod(hh2(i,41)*1150+ox,1150)-90,l=30+hh2(i,42)*90,w=10+hh2(i,43)*22;c.beginPath();c.moveTo(x-w,oy-4);c.lineTo(x,oy+l);c.lineTo(x+w,oy-4);c.closePath();c.fill()}
  c.fillRect(0,0,VW,Math.max(0,oy))}
function m2Walls(c,V,t){stripCached('m2walls',c,1,0.03,0.03,(g,VB)=>m2WallsStatic(g,VB));each(V,520,200,202,(x,k,R)=>{glow(c,x,110+R(1)*120,150,0.1+0.06*Math.sin(t*0.6+k),qq(C2.glow))})}
function m2WallsStatic(c,V){fillDown(c,V,230,qq(C2.wallD));
  each(V,150,120,201,(x,k,R)=>{const w=90+R(1)*70,top=-235+R(2)*90;const col=k%2?qq(C2.wall):mix(qq(C2.wall),qq(C2.wallL),0.45);c.fillStyle=col;c.beginPath();c.moveTo(x-w/2,V.y1+30);
    for(let y=V.y1+30;y>top;y-=26)c.lineTo(x-w/2+(hh2(k,y|0)-0.5)*12,y);c.lineTo(x-w*0.2,top-24);c.lineTo(x+w*0.25,top-10);for(let y=top;y<V.y1+30;y+=26)c.lineTo(x+w/2+(hh2(k+9,y|0)-0.5)*12,y);c.closePath();c.fill();
    c.strokeStyle=rgba(qq(C2.wallD),0.6);c.lineWidth=1.5;for(let y=top+20;y<V.y1;y+=17+R(3)*8){c.beginPath();c.moveTo(x-w/2+3,y);c.lineTo(x+w/2-3,y+(R(4)-0.5)*6);c.stroke()}
    c.fillStyle=rgba(qq('#ff9a50'),0.08);c.fillRect(x+w*0.2,top,w*0.3,V.y1-top)})}
function colossusSprite(){return spr('m2colossus',420,700,210,660,g=>{
  const L=qq('#7c5744'),M=qq('#5f4234'),S=qq('#3f2b22'),rim=qq(C2.glow);
  poly(g,[[-140,0],[140,0],[128,-30],[-128,-30]],S);poly(g,[[-120,-30],[120,-30],[110,-56],[-110,-56]],M);
  poly(g,[[-104,-56],[104,-56],[80,-340],[-80,-340]],M);poly(g,[[-104,-56],[0,-56],[0,-340],[-80,-340]],L);
  g.strokeStyle=rgba(S,0.8);g.lineWidth=3;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*26,-60);g.lineTo(i*21,-330);g.stroke()}
  poly(g,[[-92,-330],[92,-330],[92,-306],[-92,-306]],S);g.fillStyle=qq('#b8904c');g.fillRect(-20,-334,40,32);
  poly(g,[[-88,-340],[88,-340],[96,-470],[-96,-470]],M);poly(g,[[-88,-340],[0,-340],[0,-470],[-96,-470]],L);
  for(const sx of [-1,1]){g.fillStyle=sx<0?L:M;g.beginPath();g.ellipse(sx*98,-458,40,26,0,0,7);g.fill();g.fillStyle=sx<0?L:S;g.fillRect(sx*120-16,-450,32,130)}
  g.fillStyle=S;g.fillRect(-10,-560,20,500);poly(g,[[-66,-60],[66,-60],[60,-150],[-60,-150]],M);poly(g,[[0,-60],[66,-60],[60,-150],[0,-150]],S);
  g.fillStyle=L;g.beginPath();g.ellipse(-32,-326,24,16,0,0,7);g.fill();g.beginPath();g.ellipse(32,-326,24,16,0,0,7);g.fill();
  poly(g,[[-62,-482],[62,-482],[46,-330],[0,-300],[-46,-330]],qq('#86604a'));g.strokeStyle=S;g.lineWidth=3;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*20,-478);g.quadraticCurveTo(i*22+4,-400,i*14,-318);g.stroke()}
  g.fillStyle=qq('#b8904c');for(let i=-2;i<=2;i++)g.fillRect(i*17-5,-400,10,6);
  g.fillStyle=L;g.fillRect(-50,-560,100,82);g.fillStyle=M;g.fillRect(0,-560,50,82);g.fillStyle=S;g.fillRect(-46,-536,92,8);g.fillStyle=qq('#1c120e');g.fillRect(-36,-526,24,9);g.fillRect(12,-526,24,9);
  poly(g,[[0,-528],[-10,-494],[10,-494]],M);poly(g,[[-58,-560],[58,-560],[48,-600],[28,-588],[14,-626],[0,-594],[-14,-626],[-28,-588],[-48,-600]],M);g.fillStyle=qq('#b8904c');g.fillRect(-56,-566,112,8);
  g.strokeStyle=rgba(rim,0.5);g.lineWidth=3;g.beginPath();g.moveTo(104,-56);g.lineTo(96,-470);g.moveTo(140,0);g.lineTo(128,-30);g.stroke();
})}
function furnaceHallSprite(){return spr('m2hall',520,760,260,700,g=>{
  const B=qq('#5d3d2e'),BL=qq('#74503b'),BS=qq('#3c271e');
  g.fillStyle=BS;for(const [x,w,top] of [[-112,32,-560],[0,44,-640],[112,32,-560]]){g.fillRect(x-w/2,top,w,400);g.fillStyle=qq(C2.ironD);for(let y=top+20;y<-330;y+=46)g.fillRect(x-w/2-3,y,w+6,6);g.fillStyle=BS}
  poly(g,[[-236,0],[236,0],[236,-120],[-236,-120]],B);poly(g,[[-200,-120],[200,-120],[200,-240],[-200,-240]],BL);poly(g,[[-150,-240],[150,-240],[150,-336],[-150,-336]],B);
  poly(g,[[60,0],[236,0],[236,-120],[60,-120]],BS);poly(g,[[60,-120],[200,-120],[200,-240],[60,-240]],B);poly(g,[[50,-240],[150,-240],[150,-336],[50,-336]],BS);
  g.strokeStyle=rgba(qq('#2a1a14'),0.55);g.lineWidth=1.2;for(let y=-10;y>-336;y-=14){const hw=y>-120?236:y>-240?200:150;g.beginPath();g.moveTo(-hw,y);g.lineTo(hw,y);g.stroke();for(let x=-hw+((y/14)%2?0:12);x<hw;x+=24){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+14);g.stroke()}}
  g.fillStyle=qq('#1e120e');g.beginPath();g.moveTo(-84,-60);g.lineTo(-84,-150);g.arc(0,-150,84,Math.PI,0);g.lineTo(84,-60);g.closePath();g.fill();
  const mg=g.createLinearGradient(0,-230,0,-60);mg.addColorStop(0,qq('#ff8a33'));mg.addColorStop(0.6,qq('#ffcf6a'));mg.addColorStop(1,qq('#fff0b0'));g.fillStyle=mg;g.beginPath();g.moveTo(-70,-66);g.lineTo(-70,-150);g.arc(0,-150,70,Math.PI,0);g.lineTo(70,-66);g.closePath();g.fill();
  g.fillStyle=qq(C2.ironD);g.fillRect(-100,-70,200,12);g.fillStyle=qq('#ffcf6a');g.fillRect(-14,-62,28,8);
})}
function m2Landmark(c,V,t){const s1=colossusSprite(),s2=furnaceHallSprite();
  if(PASS!==2){fillDown(c,V,296,qq('#3c261d'));drawSpr(c,s2,500,300);drawSpr(c,s1,140,300)}
  if(PASS===1)return;
  const fl=0.8+0.12*Math.sin(t*3.1)+0.08*Math.sin(t*9.3);glow(c,500,160,170,0.5*fl,qq(C2.glow));glow(c,500,180,70,0.6*fl,qq('#fff0b0'));
  /* molten cascade from the furnace mouth into the pool */
  const g=c.createLinearGradient(0,240,0,300);g.addColorStop(0,qq('#ffe9a0'));g.addColorStop(1,qq('#ff7a1e'));c.fillStyle=g;c.beginPath();c.moveTo(488,240);c.quadraticCurveTo(484,270,476,300);c.lineTo(524,300);c.quadraticCurveTo(516,270,512,240);c.closePath();c.fill();
  c.fillStyle=rgba(qq('#fff6d0'),0.7);for(let i=0;i<5;i++){const u=posmod(t*0.9+i/5,1);c.fillRect(492+i*4,240+u*58,2,7)}
  c.fillStyle=rgba(qq('#ff9a3c'),0.85);c.beginPath();c.ellipse(500,304,110,10,0,0,7);c.fill();glow(c,500,302,130,0.45*fl,qq(C2.moltenD));
  const ey=0.55+0.45*Math.sin(t*0.8);glow(c,140-24,300-521,16,0.5*ey,qq('#ffb347'));glow(c,140+24,300-521,16,0.5*ey,qq('#ffb347'));
  for(const [x,y,sd] of [[388,-262,1],[500,-342,2],[612,-262,3]])smoke(c,x,y,t,sd,qq('#2e1d17'),0.55,16,170,24)}
function m2Steam(c,V,t){bandGrad(c,V,10,140,qq(C2.steam),0,0.2,0);fogBand(c,V,70,140,qq('#c79a80'),0.26,9,t,4);fogBand(c,V,282,120,qq('#b08068'),0.2,-7,t,5)}
function m2Galleries(c,V,t){
  if(PASS===2){const S=AREAS[1].L*0.12+2200;
    for(const [y,dir,sd] of [[18,1,0],[246,-1,3],[392,1,6]])for(let i=0;i<6;i++){const x=-700+posmod(i*S/6+sd*97+t*20*dir,S);if(x<V.x0-30||x>V.x1+30)continue;cartBox(c,x,y,15,qq('#3b2c26'),qq('#c46a2a'),qq('#ffd27a'));glow(c,x,y-8,10,0.3,qq(C2.hot))}
    each(V,560,320,211,(x,k,R)=>{if(R(1)<0.38)return;const w=170+R(2)*130,top=-150+R(3)*130,n=2+Math.floor(R(4)*3),th=96;glow(c,x,top+n*th*0.5,w*0.7,0.12,qq(C2.lamp))});
    return}
  each(V,560,320,211,(x,k,R)=>{if(R(1)<0.38)return;const w=170+R(2)*130,top=-150+R(3)*130,n=2+Math.floor(R(4)*3),th=96;
    c.fillStyle=qq(C2.stoneD);c.fillRect(x-w*0.32,top+n*th,w*0.64,Math.max(0,V.y1-top-n*th+30));
    for(let i=0;i<n;i++){const y=top+i*th;c.fillStyle=mix(qq(C2.stone),qq(C2.wall),0.35);c.fillRect(x-w/2,y,w,th);c.fillStyle=qq(C2.stoneL);c.fillRect(x-w/2-8,y,w+16,7);c.fillStyle=qq(C2.stoneD);c.fillRect(x-w/2-8,y+7,w+16,3);
      for(let wx=x-w/2+18;wx<x+w/2-12;wx+=36){const lit=hh2(wx|0,i+k*7)>0.3,fl=0.8+0.2*Math.sin(t*2.6+wx*0.3+i);c.fillStyle=lit?rgba(qq(C2.win),0.85*fl):qq('#24150f');c.beginPath();c.moveTo(wx-9,y+th-14);c.lineTo(wx-9,y+44);c.arc(wx,y+44,9,Math.PI,0);c.lineTo(wx+9,y+th-14);c.closePath();c.fill();
        c.fillStyle=qq(C2.stoneD);c.fillRect(wx+14,y+16,5,th-24)}
      c.strokeStyle=rgba(qq(C2.ironD),0.9);c.lineWidth=1.4;c.beginPath();c.moveTo(x-w/2,y-8);c.lineTo(x+w/2,y-8);c.stroke();for(let rx=x-w/2;rx<x+w/2;rx+=10){c.beginPath();c.moveTo(rx,y-8);c.lineTo(rx,y);c.stroke()}}
    if(PASS!==1)glow(c,x,top+n*th*0.5,w*0.7,0.12,qq(C2.lamp))});
  const S=AREAS[1].L*0.12+2200;
  for(const [y,dir,sd] of [[18,1,0],[246,-1,3],[392,1,6]]){c.fillStyle=qq(C2.ironD);c.fillRect(V.x0-12,y,V.x1-V.x0+24,6);c.fillStyle=rgba(qq(C2.ironL),0.6);c.fillRect(V.x0-12,y,V.x1-V.x0+24,1.3);
    for(let x=Math.floor(V.x0/120)*120;x<V.x1+120;x+=120){c.strokeStyle=qq(C2.ironD);c.lineWidth=2;c.beginPath();c.moveTo(x,y+6);c.lineTo(x+20,y+40);c.lineTo(x+40,y+6);c.stroke()}
    if(PASS!==1)for(let i=0;i<6;i++){const x=-700+posmod(i*S/6+sd*97+t*20*dir,S);if(x<V.x0-30||x>V.x1+30)continue;cartBox(c,x,y,15,qq('#3b2c26'),qq('#c46a2a'),qq('#ffd27a'));glow(c,x,y-8,10,0.3,qq(C2.hot))}}
}
function m2Mid(c,V,t){const per=620,a=Math.floor((V.x0-200)/per),b=Math.ceil((V.x1+200)/per);
  for(let k=a;k<=b;k++){const R=n=>H2(k,n,221);if(R(1)<0.45)continue;const x=k*per+(R(2)-0.5)*160,top=-340,bot=V.y1+40;
    c.strokeStyle=qq('#2c201b');c.lineWidth=4;c.beginPath();c.moveTo(x-22,top);c.lineTo(x-22,bot);c.moveTo(x+22,top);c.lineTo(x+22,bot);c.stroke();
    c.lineWidth=1.8;c.beginPath();for(let y=top;y<bot;y+=44){const l=((y-top)/44)%2?1:-1;c.moveTo(x-22*l,y);c.lineTo(x+22*l,y+44);c.moveTo(x-22,y);c.lineTo(x+22,y)}c.stroke();
    c.save();c.translate(x,top+6);c.rotate(t*0.9*(k%2?1:-1));c.strokeStyle=qq('#3b2c25');c.lineWidth=4;c.beginPath();c.arc(0,0,22,0,7);for(let i=0;i<6;i++){c.moveTo(0,0);c.lineTo(Math.cos(i*1.047)*22,Math.sin(i*1.047)*22)}c.stroke();c.restore();
    const ph=R(3)*6.28,span=600,u=0.5+0.5*Math.sin(t*0.32+ph),cy=-170+u*span,wy=-170+(1-u)*span;
    c.strokeStyle=qq('#241a16');c.lineWidth=1.6;c.beginPath();c.moveTo(x-16,top+8);c.lineTo(x-16,cy-30);c.moveTo(x+18,top+8);c.lineTo(x+18,wy-20);c.stroke();
    c.fillStyle=qq('#3a2a22');c.fillRect(x-36,cy-30,40,46);c.strokeStyle=qq('#1c1410');c.lineWidth=2;for(let bx=x-34;bx<x+4;bx+=7){c.beginPath();c.moveTo(bx,cy-28);c.lineTo(bx,cy+14);c.stroke()}
    c.fillStyle=qq('#24180f');c.fillRect(x-38,cy-34,44,5);c.fillRect(x-38,cy+14,44,4);glow(c,x-16,cy-8,34,0.45*(0.85+0.15*Math.sin(t*7+k)),qq(C2.lamp));
    c.fillStyle=qq(C2.ironD);c.fillRect(x+10,wy-20,18,40);c.fillStyle=rgba(qq(C2.ironL),0.5);for(let ry=wy-14;ry<wy+18;ry+=10)c.fillRect(x+12,ry,2,2);
    for(const sy of (R(8)<0.5?[40+R(4)*60]:[40+R(4)*60,300+R(5)*60])){const len=120+R(6)*90,dir=R(7)<0.5?-1:1,x0=dir<0?x-22-len:x+22;
      c.fillStyle=qq(C2.wood);c.fillRect(x0,sy,len,7);c.fillStyle=qq(C2.woodD);c.fillRect(x0,sy+7,len,2);c.strokeStyle=qq(C2.woodD);c.lineWidth=2;for(let px=x0+8;px<x0+len;px+=30){c.beginPath();c.moveTo(px,sy+7);c.lineTo(px,sy+56);c.stroke()}
      c.beginPath();c.moveTo(x0,sy-14);c.lineTo(x0+len,sy-14);c.stroke();for(let px=x0;px<=x0+len;px+=20){c.beginPath();c.moveTo(px,sy-14);c.lineTo(px,sy);c.stroke()}
      for(let j=0;j<2;j++){const dx=x0+len*(0.3+j*0.4);dwarf(c,dx,sy,22,t,k*3+j+sy,qq('#2a1c16'),true);const hit=Math.max(0,Math.sin(t*4+k*3+j+sy));if(hit>0.96)glow(c,dx+12,sy-6,14,0.8,qq('#ffd27a'))}
      lanternAt(c,x0+(dir<0?6:len-6),sy-40,10,t,k+sy,AREAS[1],AREAS[1].pal,1)}}
}
function m2Floor(c,V,t){const A=148,B=470;
  if(PASS!==2){for(let x=Math.floor(V.x0/200)*200;x<V.x1+200;x+=200){c.strokeStyle=qq(C2.woodD);c.lineWidth=7;c.beginPath();c.moveTo(x,A+20);c.lineTo(x,B);c.moveTo(x+60,A+20);c.lineTo(x+60,B);c.stroke();c.lineWidth=3;c.beginPath();for(let y=A+40;y<B-40;y+=100){c.moveTo(x,y);c.lineTo(x+60,y+100);c.moveTo(x+60,y);c.lineTo(x,y+100)}c.stroke()}
    c.fillStyle=qq(C2.stone);c.fillRect(V.x0-12,A,V.x1-V.x0+24,24);c.fillStyle=qq(C2.stoneL);c.fillRect(V.x0-12,A,V.x1-V.x0+24,3);c.fillStyle=qq(C2.stoneD);c.fillRect(V.x0-12,A+20,V.x1-V.x0+24,4);
    const g=c.createLinearGradient(0,B,0,B+260);g.addColorStop(0,qq(C2.stone));g.addColorStop(0.12,qq(C2.stoneD));g.addColorStop(1,qq('#2d1b14'));c.fillStyle=g;c.fillRect(V.x0-12,B,V.x1-V.x0+24,Math.max(0,V.y1-B+30));c.fillStyle=qq(C2.stoneL);c.fillRect(V.x0-12,B,V.x1-V.x0+24,3);
    for(const y of [B+40,B+90])c.fillStyle=rgba(qq(C2.moltenD),0.75),c.fillRect(V.x0-12,y,V.x1-V.x0+24,4);
    for(const y of [A,B]){c.fillStyle=qq('#2a1f1b');c.fillRect(V.x0-12,y-6,V.x1-V.x0+24,1.6);c.fillRect(V.x0-12,y-2,V.x1-V.x0+24,1.6)}
    each(V,520,120,232,(x,k,R)=>{const y=R(1)<0.5?A:B;const w=46;c.fillStyle=qq(C2.stoneD);c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-w/2,y-34);c.quadraticCurveTo(x,y-70,x+w/2,y-34);c.lineTo(x+w/2,y);c.closePath();c.fill();c.fillStyle=qq(C2.ironD);c.fillRect(x-5,y-100,10,48)},0)}
  if(PASS===1)return;
  each(V,380,60,231,(x,k,R)=>{if(R(1)<0.4)return;lanternAt(c,x,A+36,11,t,k,AREAS[1],AREAS[1].pal,1)});
  for(const y of [B+40,B+90])for(let x=Math.floor(V.x0/40)*40;x<V.x1+40;x+=40){const u=posmod(t*0.5+x*0.01,1);c.fillStyle=rgba(qq('#ffe9a0'),0.8);c.fillRect(x+u*40,y+1,8,2)}
  each(V,520,120,232,(x,k,R)=>{const y=R(1)<0.5?A:B;const fl=0.8+0.2*Math.sin(t*6+k);c.fillStyle=rgba(qq(C2.hot),fl);c.beginPath();c.arc(x,y-14,9,Math.PI,0);c.fill();glow(c,x,y-14,40,0.4*fl,qq(C2.glow));smoke(c,x,y-102,t,k,qq('#2e1d17'),0.5,8,80,16)});
  const S=AREAS[1].L*0.3+1600;for(const [y,dir,n] of [[A,1,4],[B,-1,4]])for(let i=0;i<n;i++){const x=-600+posmod(i*S/n+t*(16+i*3)*dir+y,S);if(x<V.x0-40||x>V.x1+40)continue;cartBox(c,x,y-1,22,qq('#3e302a'),qq('#c4682a'),qq('#ffd27a'));glow(c,x,y-14,14,0.35,qq(C2.hot))}
  each(V,260,40,233,(x,k,R)=>{if(R(1)<0.5)return;const y=R(2)<0.5?A:B;dwarf(c,x,y,22,t,k,qq('#24170f'),R(3)>0.4)})}
function m2Smoke(c,V,t){fogBand(c,V,96,120,qq('#8a5a40'),0.16,6,t,6);fogBand(c,V,112,160,qq('#3a2620'),0.45,12,t,7);fogBand(c,V,540,170,qq('#3a2620'),0.4,-10,t,8)}
function runeFurnace(c,x,y,t,k){const B=qq('#6a4636'),BL=qq('#835a44'),BS=qq('#40291f');
  if(PASS!==2){c.fillStyle=BS;c.fillRect(x-12,y-520,24,330);c.fillStyle=qq(C2.ironD);for(let yy=y-500;yy<y-200;yy+=60)c.fillRect(x-15,yy,30,6);
    c.fillStyle=B;c.beginPath();c.moveTo(x-80,y);c.lineTo(x-80,y-110);c.quadraticCurveTo(x-76,y-200,x,y-210);c.quadraticCurveTo(x+76,y-200,x+80,y-110);c.lineTo(x+80,y);c.closePath();c.fill();
    c.fillStyle=BL;c.beginPath();c.moveTo(x-80,y);c.lineTo(x-80,y-110);c.quadraticCurveTo(x-76,y-200,x,y-210);c.lineTo(x,y);c.closePath();c.fill();
    c.fillStyle=qq(C2.ironD);for(const yy of [y-40,y-110]){c.fillRect(x-84,yy,168,8)}c.fillStyle=rgba(qq(C2.ironL),0.7);for(let rx=x-78;rx<x+80;rx+=14){c.fillRect(rx,y-38,2.5,2.5);c.fillRect(rx,y-108,2.5,2.5)}
    c.fillStyle=rgba(qq(C2.rune),0.7);for(let i=0;i<7;i++){const rx=x-54+i*18;c.fillRect(rx,y-82,8,3);c.fillRect(rx+2.5,y-92,3,12)}
    c.fillStyle=qq(C2.ironD);c.beginPath();c.moveTo(x+76,y-128);c.lineTo(x+128,y-118);c.lineTo(x+128,y-108);c.lineTo(x+76,y-112);c.closePath();c.fill();
    c.fillStyle=qq(C2.ironD);c.beginPath();c.moveTo(x+100,y-34);c.lineTo(x+152,y-34);c.lineTo(x+144,y);c.lineTo(x+108,y);c.closePath();c.fill();c.fillStyle=qq('#ffb347');c.fillRect(x+104,y-36,44,4)}
  if(PASS===1)return;
  const pu=0.55+0.45*Math.sin(t*1.6+k);glow(c,x,y-86,70,0.25*pu,qq(C2.hot));
  const fl=0.8+0.2*Math.sin(t*8+k);const mg=c.createLinearGradient(0,y-60,0,y-8);mg.addColorStop(0,qq('#ff8a33'));mg.addColorStop(1,qq('#fff0b0'));c.fillStyle=mg;c.beginPath();c.moveTo(x-30,y-8);c.lineTo(x-30,y-40);c.arc(x,y-40,30,Math.PI,0);c.lineTo(x+30,y-8);c.closePath();c.fill();glow(c,x,y-30,80,0.5*fl,qq(C2.glow));
  const g=c.createLinearGradient(0,y-110,0,y-30);g.addColorStop(0,qq('#ffe9a0'));g.addColorStop(1,qq('#ff7a1e'));c.fillStyle=g;const wob=Math.sin(t*5+k)*1.5;c.fillRect(x+122+wob,y-110,7,80);
  c.fillStyle=rgba(qq('#fff6d0'),0.8);for(let i=0;i<4;i++){const u=posmod(t*1.2+i/4,1);c.fillRect(x+124+wob,y-110+u*76,2.5,8)}
  glow(c,x+126,y-34,40,0.6*fl,qq(C2.moltenD))}
function m2Relics(c,V,t){const A=170,B=170+648;
  if(PASS!==2){each(V,1400,200,241,(x,k,R)=>{if(R(1)<0.55)return;const g=c.createLinearGradient(0,A+40,0,B);g.addColorStop(0,qq('#ffe9a0'));g.addColorStop(0.3,qq('#ffa040'));g.addColorStop(1,qq('#ff6a1a'));c.fillStyle=g;const w=5+R(2)*4;c.globalAlpha=0.8;c.fillRect(x-w/2,A+44,w,B-A-44);c.globalAlpha=1});
    for(const y of [A,B]){c.fillStyle=qq(C2.stone);c.fillRect(V.x0-12,y,V.x1-V.x0+24,y===A?46:Math.max(0,V.y1-y+30));c.fillStyle=qq(C2.stoneL);c.fillRect(V.x0-12,y,V.x1-V.x0+24,4);
      c.fillStyle=qq(C2.ironD);c.fillRect(V.x0-12,y+30,V.x1-V.x0+24,9);c.fillStyle=rgba(qq(C2.ironL),0.6);for(let x=Math.floor(V.x0/22)*22;x<V.x1+22;x+=22)c.fillRect(x,y+33,2.5,2.5)}
    const g2=c.createLinearGradient(0,B+40,0,B+300);g2.addColorStop(0,rgba(qq('#2e1c15'),0));g2.addColorStop(1,qq('#2e1c15'));c.fillStyle=g2;c.fillRect(V.x0-12,B+40,V.x1-V.x0+24,Math.max(0,V.y1-B))}
  if(PASS!==1){each(V,1400,200,241,(x,k,R)=>{if(R(1)<0.55)return;c.fillStyle=rgba(qq('#fff6d0'),0.7);for(let i=0;i<10;i++){const u=posmod(t*0.7+i/10,1);c.fillRect(x-2+(i%3-1)*3,A+44+u*(B-A-60),2.5,14)}glow(c,x,B-6,70,0.5,qq(C2.moltenD))});
    each(V,1000,160,242,(x,k,R)=>{if(R(1)<0.5)return;const top=A-520+R(2)*120,yb=A+60+R(3)*260,sw=Math.sin(t*0.7+k)*0.05;c.save();c.translate(x,top);c.rotate(sw);const L=yb-top;chainLinks(c,-14,0,-14,L-30,4,qq('#2a1f1b'),qq('#4a3a32'));chainLinks(c,14,0,14,L-30,4,qq('#2a1f1b'),qq('#4a3a32'));
      c.fillStyle=qq(C2.ironD);c.beginPath();c.moveTo(-34,L-30);c.lineTo(34,L-30);c.lineTo(26,L+10);c.lineTo(-26,L+10);c.closePath();c.fill();c.fillStyle=qq('#ffb347');c.fillRect(-30,L-33,60,4);glow(c,0,L-30,40,0.5,qq(C2.glow));c.restore()})}
  for(const y of [A,B])each(V,920,260,243+y,(x,k,R)=>{const kind=R(1);if(kind<0.62)runeFurnace(c,x,y,t,k+y);else if(PASS!==2){/* giant anvil monument */
      c.fillStyle=qq(C2.stoneD);c.fillRect(x-70,y-30,140,30);c.fillStyle=qq(C2.iron);c.beginPath();c.moveTo(x-40,y-30);c.lineTo(x-26,y-90);c.lineTo(x-110,y-100);c.quadraticCurveTo(x-60,y-120,x-40,y-140);c.lineTo(x+90,y-140);c.lineTo(x+90,y-100);c.lineTo(x+26,y-90);c.lineTo(x+40,y-30);c.closePath();c.fill();
      c.fillStyle=qq(C2.ironL);c.fillRect(x-40,y-142,130,5);c.fillStyle=qq(C2.wood);c.save();c.translate(x+70,y-140);c.rotate(-0.5);c.fillRect(-4,-130,8,130);c.fillStyle=qq(C2.iron);c.fillRect(-26,-150,52,28);c.restore()}
    if(kind>=0.62&&PASS!==1)glow(c,x,y-60,70,0.15,qq(C2.glow))});
}
function m2Bank(c,V,t){const top=x=>106+6*nz(x,21),Z0=1640,Z1=2760,LOW=1048,P=AREAS[1].pal;
  if(PASS===2){if(V.x1>Z0&&V.x0<Z1){const cols=[Z0+20,Z0+380,Z0+740,Z1-20];
      for(let i=0;i<7;i++){const y=200+i*180,px=cols[i%4];if(px<V.x0-12||px>V.x1+12)continue;lanternAt(c,px+14,y+14,10,t,i+7,AREAS[1],P,1)}}
    each(V,300,40,251,(x,k,R)=>{if(x>Z0-30&&x<Z1+30)return;lanternAt(c,x,top(x)-34,10,t,k,AREAS[1],P,1)});return}
  const mason=(x0,x1,y0,y1)=>{c.fillStyle=qq('#4a3024');c.fillRect(x0,y0,x1-x0,y1-y0);c.strokeStyle=rgba(qq('#24160f'),0.7);c.lineWidth=1.4;
    for(let y=Math.ceil(y0/34)*34;y<y1;y+=34){c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();const off=(y/34)%2?0:40;for(let x=Math.floor(x0/80)*80+off;x<x1;x+=80){c.beginPath();c.moveTo(x,y);c.lineTo(x,Math.min(y1,y+34));c.stroke()}}
    c.fillStyle=rgba(qq('#ffb070'),0.05);for(let y=Math.ceil(y0/34)*34;y<y1;y+=34)c.fillRect(x0,y+1,x1-x0,2)};
  const xa=V.x0-12,xb=V.x1+12;
  /* upper shelf (outside the shaft zone) */
  ridgeFill(c,{x0:V.x0,x1:V.x1,y1:330},top,null,6);c.save();c.clip();mason(xa,xb,90,340);c.restore();
  c.fillStyle=qq('#3a251c');c.beginPath();c.moveTo(xa,330);for(let x=Math.floor(xa/14)*14;x<xb+14;x+=14)c.lineTo(x,330+hh2(x,5)*16);c.lineTo(xb,300);c.lineTo(xa,300);c.closePath();c.fill();
  c.fillStyle=qq(C2.ironD);c.fillRect(xa,300,xb-xa,8);c.fillStyle=qq(C2.ironD);c.fillRect(xa,116,xb-xa,6);c.fillStyle=rgba(qq(C2.ironL),0.5);c.fillRect(xa,116,xb-xa,1.4);
  c.strokeStyle=qq(C2.stoneL);c.lineWidth=3;c.beginPath();for(let x=Math.floor(xa/6)*6;x<xb+6;x+=6)c.lineTo(x,top(x));c.stroke();
  /* lower ledge behind the lower gallery */
  if(V.y1>LOW-40){ridgeFill(c,V,x=>LOW+6*nz(x,23),null,6);c.save();c.clip();mason(xa,xb,LOW-20,V.y1+30);c.restore();c.strokeStyle=qq(C2.stoneL);c.lineWidth=3;c.beginPath();for(let x=Math.floor(xa/6)*6;x<xb+6;x+=6)c.lineTo(x,LOW+6*nz(x,23));c.stroke()}
  /* shaft zone: full back wall of the lift shaft */
  if(V.x1>Z0&&V.x0<Z1){/* the lift shaft is an open iron frame: the big cavern stays visible behind it */
    const yT=Math.max(V.y0-20,100),yB=V.y1+30,cols=[Z0+20,Z0+380,Z0+740,Z1-20];
    for(const px of cols){if(px<xa-20||px>xb+20)continue;c.fillStyle=qq(C2.ironD);c.fillRect(px-8,yT,16,yB-yT);c.fillStyle=rgba(qq(C2.ironL),0.45);c.fillRect(px-6,yT,2,yB-yT)}
    for(let y=Math.ceil(yT/180)*180;y<yB;y+=180){c.fillStyle=qq(C2.ironD);c.fillRect(Math.max(xa,Z0),y,Math.min(xb,Z1)-Math.max(xa,Z0),10);c.fillStyle=rgba(qq(C2.ironL),0.6);for(let x=Math.ceil(Math.max(xa,Z0)/24)*24;x<Math.min(xb,Z1);x+=24)c.fillRect(x,y+3,2.5,2.5);
      c.strokeStyle=rgba(qq(C2.ironD),0.5);c.lineWidth=2.4;c.beginPath();for(let q=0;q<cols.length-1;q++){c.moveTo(cols[q],y+10);c.lineTo(cols[q+1],y+180);c.moveTo(cols[q+1],y+10);c.lineTo(cols[q],y+180)}c.stroke()}
    for(let i=0;i<6;i++){const y=270+i*180,px=cols[1+(i%2)];if(px<xa-60||px>xb+60)continue;c.fillStyle=rgba(P.dark,0.88);c.fillRect(px-34,y-11,68,22);c.strokeStyle=rgba(qq('#d8b46a'),0.9);c.lineWidth=1.2;c.strokeRect(px-33.5,y-10.5,67,21);
      c.fillStyle=qq('#e8c87a');c.font='bold 12px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('−'+(120+i*6)+' m',px,y);c.textAlign='left';c.textBaseline='alphabetic'}
    if(PASS!==1)for(let i=0;i<7;i++){const y=200+i*180,px=cols[i%4];if(px<xa||px>xb)continue;lanternAt(c,px+14,y+14,10,t,i+7,AREAS[1],P,1)}}
  each(V,300,40,251,(x,k,R)=>{if(x>Z0-30&&x<Z1+30)return;if(PASS!==2){c.fillStyle=qq(C2.woodD);c.fillRect(x-2,top(x)-36,4,36)}if(PASS!==1)lanternAt(c,x,top(x)-34,10,t,k,AREAS[1],P,1)})}
function m2Veil(c,V,t){const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,'rgba(24,10,6,0.14)');g.addColorStop(0.7,'rgba(24,10,6,0.24)');g.addColorStop(1,'rgba(24,10,6,0.38)');c.fillStyle=g;c.fillRect(0,0,VW,VH)}
function m2Front1(c,V,t){const b0=Math.floor((V.y0+520)/460)-1,b1=Math.ceil((V.y1+520)/460);
  for(let b=b0;b<=b1;b++){const by=-520+b*460;
    each(V,560,240,261+b*13,(x,k,R)=>{const r=R(1);if(r<0.3){const top=by-260,len=300+R(2)*220,sw=Math.sin(t*0.9+k+b)*0.05;c.save();c.translate(x,top);c.rotate(sw);chainLinks(c,0,0,0,len,4.5,qq('#1a110d'),qq('#3c2c25'));
        c.strokeStyle=qq('#1a110d');c.lineWidth=4;c.beginPath();c.arc(0,len+10,9,-Math.PI*0.5,Math.PI*0.9);c.stroke();c.restore()}
      else if(r<0.42){const y=by+R(3)*80,w=240+R(4)*120;c.fillStyle=qq(C2.fg);c.fillRect(x-w/2,y,w,16);c.strokeStyle=qq(C2.fg);c.lineWidth=3;c.beginPath();for(let gx=x-w/2;gx<x+w/2-20;gx+=30){c.moveTo(gx,y+16);c.lineTo(gx+15,y+34);c.lineTo(gx+30,y+16)}c.stroke();
        c.fillStyle=rgba(qq('#5a3e30'),0.8);c.fillRect(x-w/2,y,w,2);c.fillStyle=rgba(qq(C2.ironL),0.4);for(let gx=x-w/2+6;gx<x+w/2;gx+=16)c.fillRect(gx,y+6,2.5,2.5);
        lanternAt(c,x+(R(5)-0.5)*w*0.6,y+38,10,t,k+b,AREAS[1],AREAS[1].pal,1)}})}
  if(V.y0<-150){c.fillStyle=qq(C2.fg);each(V,70,40,262,(x,k,R)=>{const l=22+R(1)*60,w=10+R(2)*14;c.beginPath();c.moveTo(x-w,-275);c.lineTo(x,-275+l);c.lineTo(x+w,-275);c.closePath();c.fill()},0.8);c.fillRect(V.x0-12,-320,V.x1-V.x0+24,46)}}
function m2Front2(c,V,t){stuckField(c,V,420,320,4,51,(x,y,i)=>{c.fillStyle=rgba(qq('#1a100c'),0.7);c.fillRect(x,y,1.8,3.6)});
  stuckField(c,V,900,640,1,54,(x,y,i)=>{glow(c,x,y,16+hh2(i,57)*10,0.3,qq(C2.ember))});
  stuckField(c,V,780,500,1,58,(x,y,i)=>{c.fillStyle=rgba(qq('#e0b090'),0.45);c.fillRect(x,y,1.4,12)})}
function m2Weather(c,V,t){for(let i=0;i<110;i++){const p=0.4+hh2(i,61)*0.6,x=posmod(hh2(i,62)*1100-V.camX*p*Z+Math.sin(t*1.3+i)*14,1100)-70,y=posmod(hh2(i,63)*640-t*(28+50*hh2(i,64))-V.D*p*Z,640)-50;
    const fl=0.5+0.5*Math.sin(t*9+i*3);c.fillStyle=rgba(i%4?qq(C2.ember):qq('#ffe09a'),0.45+0.5*fl);c.fillRect(x,y,1.2+p*1.6,1.2+p*1.6);if(i%5===0)glow(c,x,y,5+p*4,0.3*fl,qq(C2.ember))}
  for(let i=0;i<14;i++){const x=posmod(hh2(i,65)*1100-V.camX*0.7*Z+Math.sin(t*0.5+i)*30,1100)-70,y=posmod(hh2(i,66)*640+t*14-V.D*0.7*Z,640)-50;c.fillStyle=rgba(qq('#8a7a70'),0.5);c.fillRect(x,y,2,2)}}

/* ---------- NEW for the test: shaft-wall painter (forge masonry, finished edges) + exits drawn in world space ---------- */
function drawShaftWalls(c,lay,t,vx0,vx1,vy0,vy1){const T=lay.T;
  for(const r of lay.rects){if(r.kind!=='shaft')continue;const x0=Math.max(r.x,vx0),x1=Math.min(r.x+r.w,vx1),y0=Math.max(r.y,vy0),y1=Math.min(r.y+r.h,vy1);if(x1<=x0||y1<=y0)continue;
    c.save();c.beginPath();const ch=8;c.moveTo(r.x,r.y);c.lineTo(r.x+r.w,r.y);c.lineTo(r.x+r.w,r.y+r.h-ch);c.lineTo(r.x+r.w-ch,r.y+r.h);c.lineTo(r.x+ch,r.y+r.h);c.lineTo(r.x,r.y+r.h-ch);c.closePath();c.clip();
    c.fillStyle=tm(T.face,T.dark,0.25);c.fillRect(x0,y0,x1-x0,y1-y0);
    c.strokeStyle=ta(T.dark,0.55);c.lineWidth=1.5;for(let y=Math.floor(y0/40)*40;y<y1;y+=40){c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();const off=(y/40)%2?0:38;for(let x=Math.floor(x0/76)*76+off;x<x1;x+=76){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+40);c.stroke()}}
    c.fillStyle=ta(T.rim,0.08);for(let y=Math.floor(y0/40)*40;y<y1;y+=40)c.fillRect(x0,y+1,x1-x0,2);
    for(let y=Math.floor(y0/200)*200+60;y<y1;y+=200){c.fillStyle=T.metalD;c.fillRect(x0,y,x1-x0,9);c.fillStyle=T.metalL;for(let x=Math.ceil(x0/22)*22;x<x1;x+=22)c.fillRect(x,y+3,2.5,2.5)}
    const face=r.side==='L'?r.x+r.w:r.x,dir=r.side==='L'?-1:1;
    const g=c.createLinearGradient(face,0,face+dir*60,0);g.addColorStop(0,ta(T.rim,0.22));g.addColorStop(1,ta(T.rim,0));c.fillStyle=g;c.fillRect(Math.min(face,face+dir*60),y0,60,y1-y0);
    c.fillStyle=ta(T.dark,0.5);c.fillRect(r.side==='L'?face-5:face,y0,5,y1-y0);
    c.restore();
    if(r.side==='R'){const yb=r.y+r.h;if(yb>vy0&&yb<vy1+20){c.fillStyle=T.metalD;c.fillRect(r.x+8,yb-7,r.w-16,5);c.fillStyle=T.metalL;for(let x=r.x+14;x<r.x+r.w-10;x+=24)c.fillRect(x,yb-6,2,2);
      c.fillStyle=ta(T.dark,0.6);for(let x=r.x+10;x<r.x+r.w-10;x+=7){const v=hh2(x,7);c.fillRect(x,yb-1,2,2+v*5)}}}
    c.strokeStyle=T.line;c.lineWidth=1.7;c.beginPath();if(r.side==='L'){c.moveTo(r.x+r.w,Math.max(r.y,vy0));c.lineTo(r.x+r.w,Math.min(r.y+r.h,vy1))}else{c.moveTo(r.x,Math.max(r.y,vy0));c.lineTo(r.x,Math.min(r.y+r.h-8,vy1));c.lineTo(r.x+8,r.y+r.h);c.lineTo(r.x+r.w-8,r.y+r.h);c.lineTo(r.x+r.w,r.y+r.h-8);c.lineTo(r.x+r.w,Math.max(r.y,vy0))}c.stroke();
  }
}
function signPlaque(c,x,y,txt,col,P){plaque(c,x,y,txt,col,P)}
function gateMine(c,x,y,t,P){/* map 1 exit: carved mine-mouth portal with stairs going DOWN */
  const st='#7a7f9c',sd='#555a78',dk='#1b1620';
  c.fillStyle=dk;c.beginPath();c.moveTo(x-62,y);c.lineTo(x-62,y-120);c.arc(x,y-120,62,Math.PI,0);c.lineTo(x+62,y);c.closePath();c.fill();
  const g=c.createLinearGradient(0,y-180,0,y);g.addColorStop(0,'#1d1514');g.addColorStop(1,'#8a4f22');c.fillStyle=g;c.beginPath();c.moveTo(x-52,y);c.lineTo(x-52,y-120);c.arc(x,y-120,52,Math.PI,0);c.lineTo(x+52,y);c.closePath();c.fill();
  c.fillStyle=rgba('#20160f',0.75);for(let i=0;i<7;i++)c.fillRect(x-50+i*5,y-34+i*5,100-i*10,2.5);
  const fl=0.8+0.2*Math.sin(t*3);glow(c,x,y-24,80,0.55*fl,'#ffb060');
  for(const s of [-1,1]){c.fillStyle=s<0?st:sd;c.fillRect(x+s*78-17,y-176,34,176);c.fillStyle=dk;c.fillRect(x+s*78-22,y-186,44,10);c.fillRect(x+s*78-22,y-8,44,8);c.fillStyle='#eef1f8';c.fillRect(x+s*78-22,y-190,44,4);
    c.fillStyle=rgba('#e8c27a',0.6);for(let yy=y-160;yy<y-20;yy+=28)c.fillRect(x+s*78-4,yy,8,10);
    c.fillStyle=P.woodS;c.fillRect(x+s*112-3,y-56,6,56);c.fillStyle=P.metal;c.fillRect(x+s*112-9,y-60,18,5);flame(c,x+s*112,y-61,9,t,s+3,'#ffb050')}
  c.fillStyle=st;c.fillRect(x-104,y-222,208,34);c.fillStyle=sd;c.fillRect(x,y-222,104,34);c.fillStyle='#eef1f8';c.fillRect(x-108,y-226,216,5);
  c.fillStyle=rgba('#ffd27a',0.7);for(let i=-6;i<=6;i++)if(i)c.fillRect(x+i*14-3,y-210,6,10);
  c.fillStyle=st;c.beginPath();c.arc(x,y-205,20,0,7);c.fill();c.fillStyle=sd;poly(c,[[x-16,y-198],[x+16,y-198],[x,y-168]],sd);c.fillStyle='#ffcf7a';c.fillRect(x-9,y-210,5,3);c.fillRect(x+4,y-210,5,3);
  signPlaque(c,x,y-246,'▼ MINE MOUTH · down to Great Smeltery (−120 m)','#ffd27a',P);chevrons(c,x,y-92,1,t,'#ffd27a',3)}
function gateBoss(c,x,y,t,P){/* map 2 boss gate: Foreman Grudak */
  const st='#6b4a3a',sd='#45302a';c.fillStyle=rgba('#1a0d0a',0.7);c.fillRect(x-70,y-220,140,220);
  c.strokeStyle='#2a201c';c.lineWidth=5;const lift=60+Math.sin(t*0.8)*4;for(let bx=x-62;bx<=x+62;bx+=17){c.beginPath();c.moveTo(bx,y-220);c.lineTo(bx,y-220+lift+40);c.stroke()}
  c.lineWidth=4;for(let by=y-210;by<y-220+lift+40;by+=26){c.beginPath();c.moveTo(x-64,by);c.lineTo(x+64,by);c.stroke()}
  c.fillStyle='#1f1410';for(let bx=x-62;bx<=x+62;bx+=17){c.beginPath();c.moveTo(bx-4,y-220+lift+40);c.lineTo(bx,y-220+lift+52);c.lineTo(bx+4,y-220+lift+40);c.fill()}
  for(const s of [-1,1]){c.fillStyle=s<0?st:sd;c.fillRect(x+s*90-22,y-250,44,250);c.fillStyle='#2c2421';c.fillRect(x+s*90-26,y-258,52,12);c.fillRect(x+s*90-26,y-12,52,12);
    cloth(c,x+s*90-14,y-236,28,90,'#8a2418',t,s,2);c.fillStyle='#e0b050';c.fillRect(x+s*90-6,y-200,12,12);
    c.fillStyle='#3a2a22';c.fillRect(x+s*130-3,y-60,6,60);c.fillStyle='#544a46';c.fillRect(x+s*130-10,y-64,20,5);flame(c,x+s*130,y-65,10,t,s+7,'#ff9a3c')}
  c.fillStyle=st;c.fillRect(x-118,y-288,236,34);c.fillStyle=sd;c.fillRect(x,y-288,118,34);
  c.fillStyle='#2c2421';c.beginPath();c.moveTo(x-30,y-262);c.lineTo(x+30,y-262);c.lineTo(x+18,y-276);c.lineTo(x+40,y-280);c.lineTo(x-40,y-280);c.lineTo(x-18,y-276);c.closePath();c.fill();
  const pu=0.6+0.4*Math.sin(t*2.2);glow(c,x,y-20,110,0.35*pu,'#ff4a1a');signPlaque(c,x,y-308,'BOSS GATE · FOREMAN GRUDAK','#ff9a6a',P)}
function cageLift(c,x,y,t,P){/* map 2 exit: cage lift going DOWN */
  const top=y-300;c.strokeStyle='#2c201b';c.lineWidth=7;c.beginPath();c.moveTo(x-58,y);c.lineTo(x-58,top);c.moveTo(x+58,y);c.lineTo(x+58,top);c.stroke();c.fillStyle='#2c201b';c.fillRect(x-72,top-8,144,12);
  c.lineWidth=2;c.beginPath();for(let yy=top;yy<y-20;yy+=46){c.moveTo(x-58,yy);c.lineTo(x+58,yy+46);c.moveTo(x+58,yy);c.lineTo(x-58,yy+46)}c.stroke();
  c.save();c.translate(x,top-22);c.rotate(t*0.7);c.strokeStyle='#5a4a42';c.lineWidth=4;c.beginPath();c.arc(0,0,22,0,7);for(let i=0;i<6;i++){c.moveTo(0,0);c.lineTo(Math.cos(i*1.047)*22,Math.sin(i*1.047)*22)}c.stroke();c.restore();
  const bob=Math.sin(t*1.4)*3,cy=y-82+bob;chainLinks(c,x-14,top,x-14,cy,3.5,'#2a1f1b','#6a5a50');chainLinks(c,x+14,top,x+14,cy,3.5,'#2a1f1b','#6a5a50');
  c.fillStyle=rgba('#1b120e',0.6);c.fillRect(x-40,cy,80,80);c.strokeStyle='#4a3a32';c.lineWidth=3;c.strokeRect(x-40,cy,80,80);c.lineWidth=2;for(let bx=x-30;bx<x+40;bx+=10){c.beginPath();c.moveTo(bx,cy);c.lineTo(bx,cy+80);c.stroke()}
  c.fillStyle='#3a2a22';c.fillRect(x-44,cy-6,88,7);c.fillRect(x-44,cy+78,88,6);lanternAt(c,x,cy+6,10,t,9,AREAS[1],P,1);
  signPlaque(c,x-120,top-56,'▼ CAGE LIFT · down to Flooded Cisterns (−360 m)','#ffd27a',P);chevrons(c,x,y-150,1,t,'#ffd27a',3)}
function shaftSign(c,x,y,t,P){c.fillStyle=P.woodS;c.fillRect(x-3,y-90,6,90);signPlaque(c,x,y-100,'▼ LIFT SHAFT (test section)','#ffd27a',P);chevrons(c,x+70,y-30,1,t,'#ffd27a',3)}
function drawGates(c,lay,t){const A=AREAS[lay.i],P=A.pal;
  if(lay.i===0){gateMine(c,A.exit.x,F,t,P);return}
  if(lay.i===1){const F2=lay.low;gateBoss(c,4360,F2,t,P);cageLift(c,5480,F2,t,P);shaftSign(c,2110,F,t,P);return}
  drawThemedGates(c,lay,t,A,P)}

/* ---------- layer sets (back -> front). sx/sy = parallax speed in X / Y; screen = drawn in screen space ---------- */
const mk=(id,name,sx,sy,draw,o)=>Object.assign({id,name,sx,sy,draw,on:true},o||{});
const LAYERSETS=[
 {name:'Map 1 · Ironspine Foothills & Mine Mouth',base:C1.skyHor,haze:'#b4b0cc',hz:{landmark:0.28,halls:0.32,mid:0.2,floor:0.1,relics:0.05},list:[
  mk('sky','Sky, moon, stars, drifting clouds',0,0.01,m1Sky,{screen:1,grp:'Back',tag:60}),
  mk('peaks','Far snowy peaks (2 ranges)',0.03,0.03,m1Peaks,{grp:'Back',tag:-120}),
  mk('landmark','Colossal landmark: Ironspine massif, dwarf-king face, Great Mine Mouth',0.06,0.06,m1Landmark,{grp:'Back',tag:-250}),
  mk('haze','Horizon haze (drifting)',0.08,0.08,m1Haze,{grp:'Back',tag:95}),
  mk('halls','Far dwarf halls + viaduct with moving ore carts',0.12,0.12,m1Halls,{grp:'Back',tag:60}),
  mk('mid','Mid: pine ridge, headframes, moving cable buckets',0.2,0.2,m1Mid,{grp:'Middle',tag:-30}),
  mk('floor','Working floor: rails, moving carts, cabins + smoke, miners',0.3,0.3,m1Floor,{grp:'Middle',tag:100}),
  mk('mist','Low mist band (drifting)',0.4,0.4,m1Mist,{grp:'Middle',tag:140}),
  mk('relics','Near relics: guardian statues, rune stones, big pines',0.6,0.6,m1Relics,{grp:'Middle',tag:-60}),
  mk('bank','Back snowbank + rocks (0.85)',0.85,0.85,m1Bank,{grp:'Behind playfield',tag:100}),
  mk('veil','Depth veil (darkens all behind playfield)',0,0,m1Veil,{screen:1,grp:'Behind playfield',tag:470}),
  mk('play','PLAYFIELD: tiles v1 + exit gate + hero',1,1,null,{play:1,grp:'Playfield',tag:110}),
  mk('front1','FRONT 1 (over player): pine boughs, snowy rocks',1,1,m1Front1,{grp:'Front',tag:-230}),
  mk('front2','FRONT 2 (over player): near-camera snow clumps',1,1,m1Front2,{grp:'Front',tag:40}),
  mk('weather','Weather: snow (3 depths) + birds',0,0,m1Weather,{screen:1,grp:'Weather',tag:20})]},
 {name:'Map 2 · Great Smeltery & Liftworks −120 m',base:C2.vMid,haze:'#70442f',hz:{walls:0.55,landmark:0.36,galleries:0.5,mid:0.36,floor:0.24,smoke:0,relics:0.06},list:[
  mk('vault','Cavern vault: ceiling, stalactites, forge glow',0.01,0.02,m2Vault,{screen:1,grp:'Back',tag:30}),
  mk('walls','Far rock walls + pulsing furnace glow',0.03,0.03,m2Walls,{grp:'Back',tag:-150}),
  mk('landmark','Colossal landmark: intact colossus + great furnace hall, molten cascade',0.06,0.06,m2Landmark,{grp:'Back',tag:-300}),
  mk('steam','Horizon steam haze (drifting)',0.08,0.08,m2Steam,{grp:'Back',tag:70}),
  mk('galleries','Far tiered galleries + high rails with moving carts',0.12,0.12,m2Galleries,{grp:'Back',tag:10}),
  mk('mid','Mid: lift towers, moving cages + counterweights, scaffolds, dwarves',0.2,0.2,m2Mid,{grp:'Middle',tag:-60}),
  mk('floor','Working floors (2 tiers): rails, moving carts, kilns',0.3,0.3,m2Floor,{grp:'Middle',tag:140}),
  mk('smoke','Smoke band (drifting)',0.4,0.4,m2Smoke,{grp:'Middle',tag:110}),
  mk('relics','Near relics: rune furnaces pouring, anvils, crucibles, molten falls',0.6,0.6,m2Relics,{grp:'Middle',tag:-30}),
  mk('bank','Back rock bank + shaft back wall (0.85)',0.85,0.85,m2Bank,{grp:'Behind playfield',tag:110}),
  mk('veil','Depth veil (darkens all behind playfield)',0,0,m2Veil,{screen:1,grp:'Behind playfield',tag:470}),
  mk('play','PLAYFIELD: tiles v1 + shaft test section + gates + hero',1,1,null,{play:1,grp:'Playfield',tag:110}),
  mk('front1','FRONT 1 (over player): swinging chains, girders, stalactites',1,1,m2Front1,{grp:'Front',tag:-220}),
  mk('front2','FRONT 2 (over player): falling grit, drips, near embers',1,1,m2Front2,{grp:'Front',tag:40}),
  mk('weather','Weather: rising embers + ash',0,0,m2Weather,{screen:1,grp:'Weather',tag:20})]}
];


/* Themed SOTN layers for maps 3-9. Maps 1-2 stay the approved bg v2 code.
   Same recipe: 15 layers, camX+camY parallax, two front layers over the player,
   things that move on their own. Code-built canvas only. */
function drawThemedGates(c,lay,t,A,P){
  const yAt=x=>{let b=1e9;for(const r of lay.rects){if(r.wall||r.ow||r.nocol||r.kind==='ceil'||r.kind==='shaft')continue;if(x>r.x&&x<r.x+r.w&&r.y<b)b=r.y}return b>1e8?F:b};
  const gate=(x,label,col,boss)=>{
    const y=yAt(x);c.save();
    c.fillStyle=rgba(P.dark,0.78);c.fillRect(x-78,y-250,156,250);
    c.strokeStyle=rgba(col,0.9);c.lineWidth=4;c.strokeRect(x-70,y-230,140,230);
    for(const s of [-1,1]){c.fillStyle=s<0?P.rockL:P.rockM;c.fillRect(x+s*96-18,y-260,36,260);c.fillStyle=P.dark;c.fillRect(x+s*96-22,y-270,44,12)}
    c.fillStyle=P.rockL;c.fillRect(x-110,y-286,220,28);c.fillStyle=P.rockS;c.fillRect(x,y-286,110,28);
    const fl=0.65+0.35*Math.sin(t*2.2);glow(c,x,y-40,90,0.35*fl,col);
    if(boss){c.fillStyle=rgba(col,0.8);c.fillRect(x-8,y-210,16,16);chevrons(c,x,y-120,1,t,col,3)}
    else chevrons(c,x,y-130,lay.i===7?-1:1,t,col,3);
    signPlaque(c,x,y-310,label,col,P);c.restore()};
  if(A.exit&&A.exit.boss)gate(A.exit.boss.x,'BOSS GATE',P.glow||P.lamp,1);
  if(A.exit)gate(A.exit.x,A.exit.tag||'EXIT',P.rune||P.gold,0);
  if(A.exit&&A.exit.entry){const x=A.exit.entry.x,y=yAt(x);
    c.fillStyle=rgba('#04120f',0.55);c.beginPath();c.moveTo(x-30,y);c.lineTo(x-18,y-90);c.lineTo(x+8,y-70);c.lineTo(x+22,y-120);c.lineTo(x+34,y);c.fill();
    const sp=0.4+0.6*Math.pow(Math.max(0,Math.sin(t*1.4)),6);glow(c,x,y-50,18,0.7*sp,'#b8fff0');
    signPlaque(c,x,y-140,'HIDDEN FISSURE · back to the Vault','#9fffe6',P)}
  if(lay.i===8){const x=2500,y=yAt(x);signPlaque(c,x,y-70,'OPEN DEEP · kept clear','#7dffe0',P)}
}
function installMinesExtra(){
  const src=AREAS.slice();
  const mkA=(name,L,o)=>Object.assign({name,L,out:0,yF:350,yM:390,rail:0,floorRail:0,ceil:1,sub:name,far:[],mid:[],near:[],props:[],fg:[],gap:null,lake:0,deep:0,wallV:[],stars:[],exit:{x:L-180,kind:'stairs',tag:'ONWARD',to:''}},o||{});
  const quarry=mkA('4 · Shattered Quarry & Blasting Pits −580 m',5560);
  const abyss=mkA('6 · The Chain-Bound Abyss −1,200 m',5920);
  const seal=mkA('7 · Malgrim\'s Sundered Seal-Chamber −1,500 m',5480);
  AREAS.length=0;
  AREAS.push(src[0],src[1],src[2],quarry,src[3],abyss,seal,src[4],src[5]);
  const exits=[
    {x:5220,kind:'mouth',tag:'▼ MINE MOUTH · −120 m',to:''},
    {x:5480,kind:'lift',tag:'▼ CAGE LIFT · −360 m',to:'',boss:{x:4360,name:'Foreman Grudak'}},
    {x:5650,kind:'stairs',tag:'▼ SLUICE · −580 m',to:''},
    {x:5440,kind:'stairs',tag:'▼ TO THE CATHEDRAL · −860 m',to:'',boss:{x:4220,name:'Blaster Captain Durn'}},
    {x:5640,kind:'sealgate',tag:'▼ TO THE ABYSS · −1,200 m',to:'',boss:{x:4420,name:'Quarry Warden Halgor'}},
    {x:5780,kind:'stairs',tag:'▼ SEAL-CHAMBER · −1,500 m',to:''},
    {x:5360,kind:'sealgate',tag:'▼ HEARTSTONE VAULT · −1,800 m',to:'',boss:{x:4100,name:'Arch-Runesmith Korin'}},
    {x:2360,kind:'upstairs',tag:'▲ SURFACE',to:'',boss:{x:280,name:'Thane Borin',open:1},secret:{x:1040}},
    {x:5300,kind:'gorge',tag:'CAVE MOUTH · far side',to:'',entry:{x:220,note:'fissure back to the Vault'}}
  ];
  const cadenceT=[0,0.25,0.38,0.48,0.58,0.7,0.8,0.92,1];
  AREAS.forEach((A,i)=>{
    const deep=i===8,t=cadenceT[i],out=i===0;
    A.i=i;A.out=out?1:0;A.deep=deep?1:0;A.secret=(i===7);A.built=false;A.exit=exits[i];
    if(i===3)A.L=5560;if(i===5)A.L=5920;if(i===6)A.L=5480;
    if(deep)A.pal=palette(5,5,0,1);
    else if(i===0)A.pal=palette(0,5,1);
    else if(i===1)A.pal=palette(1,5,0);
    else A.pal=palAt(t,0);
    A.cor=deep?1:0.05+(i/8)*0.95;A.hum=deep?1:0.1+(i/8)*0.88;A.craft=deep?0.02:1-(i/8)*0.9;A.lamp=deep?0.18:1-(i/8)*0.75;
  });
  AREAS[8].lake=1;AREAS[8].gap=[3300,3950];
  BUILDERS=[layout1,layout2,layout3,layoutQ,layout4,layoutA,layoutS,layout5,layout6];
  NMAP=9;
  const themes=[
    {kind:'cistern',name:'Map 3 · Flooded Cisterns & Aqueducts −360 m',base:'#1a2836',haze:'#7e9ab0',sky:['#0c1826','#1a3a52','#4e738c','#9eb6c6'],rock:'#3d556c',rockS:'#243848',accent:'#7ec8d4',hot:'#d5f6ff',fg:'#0c141c',mist:'#c5d5e2'},
    {kind:'quarry',name:'Map 4 · Shattered Quarry & Blasting Pits −580 m',base:'#241c22',haze:'#8a7080',sky:['#140e16','#3a2430','#6a4050','#c49a78'],rock:'#5a463f',rockS:'#32241f',accent:'#ff8a3c',hot:'#ffd0a0',fg:'#140e10',mist:'#d8c2b4'},
    {kind:'cathedral',name:'Map 5 · Amethyst Cathedral & Geode Chasm −860 m',base:'#1a1028',haze:'#8a74aa',sky:['#100818','#2a1848','#5a3a78','#b090c8'],rock:'#4a3868',rockS:'#2a1840',accent:'#c084fc',hot:'#f0d0ff',fg:'#100818',mist:'#c8b4dc'},
    {kind:'abyss',name:'Map 6 · The Chain-Bound Abyss −1,200 m',base:'#100814',haze:'#6a5878',sky:['#07040c','#1a1024','#3a2848','#6a5878'],rock:'#2c2238',rockS:'#16101e',accent:'#e879f9',hot:'#ffd0f0',fg:'#07040c',mist:'#8a7aa0'},
    {kind:'seal',name:'Map 7 · Sundered Seal-Chamber −1,500 m',base:'#120816',haze:'#7a6088',sky:['#08040e','#221028','#4a2858','#a08060'],rock:'#3a2848',rockS:'#1c1028',accent:'#e8b050',hot:'#ffe0a0',fg:'#0c0610',mist:'#b09a88'},
    {kind:'vault',name:'Map 8 · The Heartstone Vault −1,800 m',base:'#160818',haze:'#8a6898',sky:['#06020c','#2a0838','#5a2060','#c06098'],rock:'#3a1848',rockS:'#1a0820',accent:'#f0abfc',hot:'#ffe9a8',fg:'#080210',mist:'#c090b0'},
    {kind:'deep',name:'Map 9 · SECRET Forgotten Deep −2,400 m',base:'#070c12',haze:'#3a606c',sky:['#04080c','#0c242c','#164048','#2a6870'],rock:'#1c343c',rockS:'#0c1c22',accent:'#5cffc0',hot:'#c06cff',fg:'#030608',mist:'#6a9aa6'}
  ];
  for(const th of themes)LAYERSETS.push(makeThemedSet(th));
}
function palAt(t,out){const P={};for(const k in K0)P[k]=t<0.5?mix(K0[k],K1[k],t*2):mix(K1[k],K2[k],(t-0.5)*2);
  if(!out){P.haze=mix(P.wallBot,P.wallTop,0.25);P.fog=mix(P.fog,P.wallBot,0.45);P.skyTop=P.wallTop;P.skyHor=P.wallBot}return P}
function makeThemedSet(th){
  const P=th,kk=P.kind;
  const sky=(c,V,t)=>{const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,qq(P.sky[0]));g.addColorStop(0.45,qq(P.sky[1]));g.addColorStop(0.75,qq(P.sky[2]));g.addColorStop(1,qq(P.sky[3]));c.fillStyle=g;c.fillRect(0,0,VW,VH);
    const ox=-V.camX*0.004*Z,oy=-V.D*0.02*Z,span=Math.max(VW,1100)+80;
    for(let i=0;i<70;i++){const x=posmod(hh2(i,1)*span+ox,span)-20,y=hh2(i,2)*(VH*0.46)+oy;const tw=0.45+0.55*Math.sin(t*(1+hh2(i,3))+i);
      c.fillStyle=rgba(qq(i%5?P.hot:'#ffffff'),(0.15+0.5*tw)*(kk==='deep'?0.35:0.8));c.fillRect(x,y,hh2(i,4)<0.1?2:1.1,hh2(i,4)<0.1?2:1.1)}
    if(kk==='quarry'||kk==='cistern'){const mx=VW*0.78+ox,my=VH*0.16+oy;glow(c,mx,my,70,0.18,qq(P.hot));c.fillStyle=qq(P.mist);c.beginPath();c.arc(mx,my,16,0,7);c.fill()}
    for(let i=0;i<8;i++){const w=140+hh2(i,5)*220,x=posmod(hh2(i,6)*span+t*(6+hh2(i,7)*10)+ox,span)-w,y=VH*0.22+hh2(i,8)*VH*0.2+oy;
      c.fillStyle=rgba(qq(P.mist),kk==='deep'?0.05:0.12);c.beginPath();c.ellipse(x,y,w/2,5+hh2(i,9)*5,0,0,7);c.fill()}};
  const walls=(c,V,t)=>{const f=x=>40+30*nz(x*0.7,kk.length)+ (kk==='cathedral'?-40*Math.pow(tri(x/520),3):0);
    ridgeFill(c,V,f,qq(P.rock),7);c.save();ridgeFill(c,V,f,null,7);c.clip();c.fillStyle=rgba(qq(P.rockS),0.45);
    for(let x=Math.floor(V.x0/28)*28;x<V.x1;x+=28)if(f(x+28)>f(x))c.fillRect(x,f(x),30,V.y1-f(x)+40);c.restore();
    if(kk==='cistern'){c.fillStyle=rgba(qq(P.accent),0.35);for(let x=Math.floor(V.x0/180)*180;x<V.x1;x+=180){c.fillRect(x,f(x)+10,8,80);c.beginPath();c.moveTo(x,f(x)+30);c.lineTo(x+70,f(x)+50);c.lineTo(x,f(x)+70);c.fill()}}
    bandGrad(c,V,20,150,qq(P.haze),0,0.25,0.45)};
  const landmark=(c,V,t)=>{
    if(kk==='cistern'){const X=V.x0<-100&&V.x1>400?420: (Math.floor(V.x0/900)*900+420);
      c.fillStyle=qq(P.rockS);c.fillRect(X-160,20,320,150);c.fillStyle=qq(P.rock);for(let i=0;i<5;i++)c.fillRect(X-150+i*70,30,18,120);
      c.fillStyle=rgba(qq(P.accent),0.55);c.fillRect(X-150,78,300,16);
      const pour=posmod(t*40,80);c.fillStyle=rgba(qq(P.accent),0.45);c.fillRect(X+40,90,10,pour);glow(c,X+45,90+pour,12,0.3,qq(P.accent));
      tWheel(c,X-40,120,28,t,P.rock,P.accent);smoke(c,X+80,40,t,2,qq(P.mist),0.2,10,40,8)}
    else if(kk==='quarry'){const X=380;c.fillStyle=qq(P.rockS);poly(c,[[X-220,180],[X-160,20],[X-40,40],[X+30,10],[X+150,50],[X+220,180]],qq(P.rock));
      c.fillStyle=qq(P.rockS);poly(c,[[X+20,40],[X+150,50],[X+220,180],[X+40,180]],qq(P.rockS));
      c.fillStyle=rgba(qq('#1a1010'),0.8);c.fillRect(X-20,70,50,110);glow(c,X+5,100,30,0.25+0.1*Math.sin(t*3),qq(P.accent));
      c.strokeStyle=qq(P.fg);c.lineWidth=6;c.beginPath();c.moveTo(X-180,40);c.lineTo(X+40,16);c.stroke();
      const sw=Math.sin(t*0.8)*18;chainLinks(c,X+40,16,X+40+sw,150,4,qq(P.fg),qq(P.hot));smoke(c,X+80,60,t,4,qq(P.mist),0.25,12,50,16)}
    else if(kk==='cathedral'){const X=300;c.fillStyle=qq(P.rock);poly(c,[[X-40,190],[X-30,20],[X,0],[X+30,20],[X+40,190]],qq(P.rock));
      for(let i=-3;i<=3;i++){const h=90+Math.abs(i)*8;poly(c,[[X-180+i*50,190],[X-160+i*50,190-h],[X-140+i*50,190]],i<0?qq(P.rock):qq(P.rockS));
        glow(c,X-160+i*50,190-h+16,16,0.2+0.15*Math.sin(t*1.5+i),qq(P.accent))}
      const pu=0.5+0.5*Math.sin(t*1.2);glow(c,X,70,80,0.35*pu,qq(P.accent));
      for(let i=0;i<5;i++){const a=t*0.4+i*1.2,r=50+i*8;glow(c,X+Math.cos(a)*r,80+Math.sin(a)*20,6,0.5,qq(P.hot))}}
    else if(kk==='abyss'){const X=260;for(let i=0;i<3;i++){const x=X+i*220,sw=Math.sin(t*0.7+i)*16;
      chainLinks(c,x,-40,x+sw,70,6,qq(P.fg),qq(P.rock));c.fillStyle=rgba(qq(P.rockS),0.9);c.fillRect(x+sw-40,70,80,50);c.strokeStyle=qq(P.accent);c.strokeRect(x+sw-40,70,80,50);
      glow(c,x+sw,90,20,0.2,qq(P.accent))}}
    else if(kk==='seal'){const X=340;c.save();c.translate(X,90);c.rotate(t*0.25);c.strokeStyle=qq(P.accent);c.lineWidth=6;c.beginPath();c.arc(0,0,70,0,7);c.stroke();c.lineWidth=2;for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.beginPath();c.moveTo(48,0);c.lineTo(78,0);c.stroke()}c.restore();
      glow(c,X,90,50,0.3+0.15*Math.sin(t*2),qq(P.hot));c.fillStyle=qq(P.rock);c.fillRect(X-120,150,240,40);c.fillStyle=qq(P.accent);for(let i=-4;i<=4;i++)c.fillRect(X+i*22,158,8,6)}
    else if(kk==='vault'){const X=360,bob=Math.sin(t*1.1)*8;c.fillStyle=qq(P.rockS);poly(c,[[X-80,200],[X-40,40],[X+40,40],[X+80,200]],qq(P.rock));c.fillStyle=qq(P.accent);c.fillRect(X-50,30,100,14);
      glow(c,X,80+bob,70,0.55,qq(P.accent));c.fillStyle=qq(P.hot);c.beginPath();c.arc(X,80+bob,18,0,7);c.fill();
      for(let i=0;i<6;i++){const a=t*0.8+i;c.fillStyle=qq(P.hot);c.beginPath();c.arc(X+Math.cos(a)*46,80+bob+Math.sin(a)*22,4,0,7);c.fill()}
      chainLinks(c,X-30,-20,X-16,60+bob,3,qq(P.fg),qq(P.hot));chainLinks(c,X+30,-20,X+16,60+bob,3,qq(P.fg),qq(P.hot))}
    else {const X=280;poly(c,[[X-70,190],[X-40,40],[X-10,70],[X,20],[X+20,60],[X+50,30],[X+80,190]],qq(P.rock));c.fillStyle=qq(P.rockS);c.beginPath();c.arc(X,78,16,0,7);c.fill();c.beginPath();c.arc(X+8,90,8,0,7);c.fill();
      glow(c,X-20,120,14,0.35+0.2*Math.sin(t),qq(P.accent));const X2=X+520;poly(c,[[X2-50,190],[X2-20,50],[X2+10,80],[X2+40,40],[X2+60,190]],qq(P.rockS));glow(c,X2,100,12,0.3,qq(P.hot));
      smoke(c,X,150,t,3,qq(P.accent),0.15,8,30,-6)}};
  const haze=(c,V,t)=>{bandGrad(c,V,30,160,qq(P.haze),0,0.35,0.08);fogBand(c,V,90,110,qq(P.mist),kk==='deep'?0.22:0.4,6,t,3)};
  const halls=(c,V,t)=>{const y=kk==='abyss'?30:58;c.fillStyle=qq(P.rockS);c.fillRect(V.x0-12,y,V.x1-V.x0+24,8);
    if(kk!=='deep'&&kk!=='cathedral'){const S=2400;for(let i=0;i<6;i++){const x=-400+posmod(i*S/6+t*(18+i*3)*(i%2?1:-1),S);if(x<V.x0-30||x>V.x1+30)continue;cartBox(c,x,y,14,qq(P.rock),qq(P.accent),qq(P.hot));glow(c,x,y-8,8,0.2,qq(P.hot))}}
    if(kk==='cistern'){c.strokeStyle=rgba(qq(P.accent),0.4);c.lineWidth=3;c.beginPath();c.moveTo(V.x0,y+18);for(let x=V.x0;x<V.x1;x+=12)c.lineTo(x,y+18+Math.sin(x*0.05+t*2)*2);c.stroke()}
    each(V,520,80,11,(x,k,R)=>{if(R(1)<0.4)return;const h=40+R(2)*30;c.fillStyle=qq(P.rock);c.fillRect(x-16,y+16,32,h);if(kk==='cathedral'||kk==='vault'||kk==='deep')glow(c,x,y+30,12,0.25,qq(P.accent))},0.2)};
  const mid=(c,V,t)=>{const f=x=>100+8*nz(x,5);ridgeFill(c,V,f,qq(P.rockS),8);
    each(V,280,40,21,(x,k,R)=>{const y=f(x);
      if(kk==='cistern'&&R(1)>0.6)tWheel(c,x,y-10,16+R(2)*10,t*(R(3)<0.5?1:-1),P.rock,P.accent);
      else if(kk==='quarry'){c.fillStyle=qq(P.fg);c.fillRect(x-2,y-70,4,70);const sw=Math.sin(t+k)*10;chainLinks(c,x,y-70,x+sw,y,3,qq(P.fg),qq(P.hot))}
      else if(kk==='abyss'){const sw=Math.sin(t*0.9+k)*12;chainLinks(c,x,y-90,x+sw,y-10,3.5,qq(P.fg),qq(P.rock));c.fillStyle=qq(P.rock);c.fillRect(x+sw-14,y-10,28,16)}
      else if(kk==='deep'){c.fillStyle=qq(P.accent);c.beginPath();c.ellipse(x,y-18,16+R(2)*10,8,0,Math.PI,0);c.fill();c.fillStyle=qq(P.rock);c.fillRect(x-3,y-18,6,18);glow(c,x,y-20,10,0.35,qq(P.accent))}
      else {c.fillStyle=qq(P.rock);c.fillRect(x-10,y-50,20,50);glow(c,x,y-30,10,0.2+0.15*Math.sin(t*2+k),qq(P.accent))}
    },0.4)};
  const floor=(c,V,t)=>{const y=128;c.fillStyle=qq(P.rock);c.fillRect(V.x0-12,y,V.x1-V.x0+24,10);c.fillStyle=rgba(qq(P.hot),0.25);c.fillRect(V.x0-12,y,V.x1-V.x0+24,2);
    if(kk==='cistern'){c.fillStyle=rgba(qq(P.accent),0.35);c.fillRect(V.x0-12,y+8,V.x1-V.x0+24,8);for(let x=V.x0;x<V.x1;x+=16){c.fillStyle=rgba(qq('#ffffff'),0.15);c.fillRect(x+posmod(t*30,16),y+10,6,2)}}
    const S=2000;if(kk!=='deep')for(let i=0;i<4;i++){const x=-300+posmod(i*S/4+t*16*(i%2?1:-1),S);if(x>V.x0-20&&x<V.x1+20)cartBox(c,x,y,16,qq(P.rockS),qq(P.accent),null)}
    if(kk==='vault'||kk==='seal'){const x=posmod(t*22,400)-200+ (V.ox||0);/* lamps along the floor */ }
    each(V,360,20,31,(x,k,R)=>{if(R(1)<0.55)return;glow(c,x,y-6,14,0.25+0.15*Math.sin(t*3+k),qq(P.hot))},0)};
  const mist=(c,V,t)=>{fogBand(c,V,150,80,qq(P.mist),kk==='deep'?0.18:0.32,kk==='cistern'?10:5,t,7);
    if(kk==='cistern'||kk==='deep')for(let i=0;i<8;i++){const x=V.x0+((i*173+t*20)%Math.max(40,V.x1-V.x0));smoke(c,x,160,t,i,qq(P.mist),0.12,8,24,6)}};
  const relics=(c,V,t)=>{each(V,340,60,41,(x,k,R)=>{const y=150;
    if(kk==='cathedral'||kk==='vault'||kk==='seal'){poly(c,[[x-18,y],[x-8,y-70],[x,y-86],[x+8,y-70],[x+18,y]],qq(P.rock));const pu=0.4+0.4*Math.sin(t*1.6+k);c.strokeStyle=rgba(qq(P.accent),0.4+pu);c.stroke();glow(c,x,y-40,16,0.35*pu,qq(P.accent))}
    else if(kk==='deep'){c.fillStyle=qq(P.rock);c.beginPath();c.ellipse(x,y-6,22,8,0,Math.PI,0);c.fill();glow(c,x,y-8,10,0.4,qq(P.accent));if(R(2)>0.5){c.strokeStyle=qq(P.hot);c.lineWidth=2;let px=x,py=y;c.beginPath();c.moveTo(px,py);for(let i=0;i<6;i++){px+=Math.sin(t+i+k)*6;py+=10;c.lineTo(px,py)}c.stroke();glow(c,px,py,6,0.5,qq(P.hot))}}
    else if(kk==='quarry'){c.fillStyle=qq(P.rockS);for(let i=0;i<4;i++)c.fillRect(x-20+i*10,y-8-R(3+i)*14,8,10+R(3+i)*14);if(R(1)>0.7)glow(c,x,y-20,10,0.3,qq(P.accent))}
    else {c.fillStyle=qq(P.rock);c.fillRect(x-14,y-40,28,40);c.fillStyle=rgba(qq(P.accent),0.4);c.fillRect(x-10,y-8,20,4)}
  },0.3)};
  const bank=(c,V,t)=>{const f=x=>168+6*nz(x,9);ridgeFill(c,V,f,qq(P.fg),6);c.fillStyle=rgba(qq(P.rockS),0.35);c.fillRect(V.x0-12,f(V.x0),V.x1-V.x0+24,40);
    if(kk==='cistern'){c.fillStyle=rgba(qq(P.accent),0.25);c.fillRect(V.x0-12,176,V.x1-V.x0+24,14)}
    if(kk==='deep')each(V,160,20,55,(x,k,R)=>{glow(c,x,f(x)-4,8,0.35,R(1)>0.5?qq(P.accent):qq(P.hot))},0.4)};
  const veil=(c)=>{const a=kk==='deep'?0.55:kk==='vault'?0.42:kk==='abyss'?0.4:0.28;const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,rgba(P.fg,0.12));g.addColorStop(0.72,rgba(P.fg,a*0.55));g.addColorStop(1,rgba(P.fg,a));c.fillStyle=g;c.fillRect(0,0,VW,VH)};
  const front1=(c,V,t)=>{
    if(kk==='cistern'||kk==='cathedral'||kk==='deep')each(V,520,80,71,(x,k,R)=>{if(R(1)>0.55)return;const h=50+R(2)*80;c.fillStyle=qq(P.fg);poly(c,[[x-10,-20],[x-2,-20+h],[x+8,-20]],qq(P.fg));
      const u=posmod(t*0.8+R(3),1);c.fillStyle=rgba(qq(kk==='deep'?P.accent:P.hot),0.7);c.fillRect(x-1,-20+h+u*40,2,6)},0.3);
    if(kk==='quarry'||kk==='abyss'||kk==='seal'||kk==='vault')each(V,640,100,72,(x,k,R)=>{if(R(1)>0.6)return;const sw=Math.sin(t*0.85+k)*22,len=120+R(2)*80;chainLinks(c,x,-10,x+sw,len,kk==='abyss'?8:5,qq(P.fg),qq(P.rock));
      if(kk==='abyss'){c.fillStyle=rgba(qq(P.rockS),0.85);c.fillRect(x+sw-16,len,32,22)}},0.2);
    if(kk==='cathedral'||kk==='vault')each(V,700,60,73,(x,k,R)=>{if(R(1)>0.5)return;poly(c,[[x,VH*0],[x-16,40],[x,70],[x+16,40]],qq(P.fg));glow(c,x,36,12,0.25,qq(P.accent))},0.2);
    if(kk==='deep')each(V,400,40,74,(x,k,R)=>{c.strokeStyle=qq(P.accent);c.lineWidth=3;c.beginPath();c.moveTo(x,-10);let px=x,py=-10;for(let i=1;i<=7;i++){const nx=x+Math.sin(t*0.9+k+i)*10*i/7,ny=-10+i*16;c.lineTo(nx,ny);px=nx;py=ny}c.stroke();glow(c,px,py,7,0.45,qq(P.accent))},0.3)};
  const front2=(c,V,t)=>{stuckField(c,V,480,340,kk==='deep'?3:4,81,(x,y,i)=>{
    if(kk==='cistern'||kk==='deep'){c.fillStyle=rgba(qq(kk==='deep'?P.accent:P.hot),0.55);c.fillRect(x,y,1.5,8)}
    else if(kk==='quarry'){c.fillStyle=rgba(qq(P.mist),0.45);c.fillRect(x,y,2.2,2.2)}
    else {c.fillStyle=rgba(qq(P.hot),0.5);c.fillRect(x,y,1.6,1.6);if(i%4===0)glow(c,x,y,8,0.25,qq(P.accent))}})};
  const weather=(c,V,t)=>{const n=kk==='deep'?80:kk==='vault'?90:120;const span=Math.max(VW,1100);
    for(let i=0;i<n;i++){const p=0.35+hh2(i,91)*0.65,x=posmod(hh2(i,92)*span-V.camX*p*Z+Math.sin(t+i)*10,span)-30,y=posmod(hh2(i,93)*Math.max(VH,640)+(kk==='quarry'||kk==='vault'?-1:1)*t*(16+40*p)-V.D*p*Z,Math.max(VH,640))-20;
      const col=kk==='deep'?(i%3?P.accent:P.hot):kk==='quarry'?P.mist:P.hot;
      c.fillStyle=rgba(qq(col),0.25+0.4*p);c.fillRect(x,y,kk==='cistern'?1.2:1.4+p,kk==='cistern'?6:1.4+p);
      if(i%7===0)glow(c,x,y,4+p*3,0.2,qq(col))}};
  const hz={landmark:0.26,halls:0.3,mid:0.18,floor:0.1,relics:0.05};
  return {name:P.name,base:P.base,haze:P.haze,hz,list:[
    mk('sky','Vault sky, motes, drifting haze',0,0.02,sky,{screen:1,grp:'Back',tag:36}),
    mk('walls','Far cavern walls',0.03,0.03,walls,{grp:'Back',tag:-140}),
    mk('landmark','Colossal landmark for this depth',0.06,0.06,landmark,{grp:'Back',tag:-280}),
    mk('haze','Horizon haze (drifting)',0.08,0.08,haze,{grp:'Back',tag:80}),
    mk('halls','Far galleries and moving carts',0.12,0.12,halls,{grp:'Back',tag:20}),
    mk('mid','Mid machines, wheels, cages, scaffolds',0.2,0.2,mid,{grp:'Middle',tag:-40}),
    mk('floor','Working floor: rails, flow, lamps',0.3,0.3,floor,{grp:'Middle',tag:120}),
    mk('mist','Drifting mist / steam band',0.4,0.4,mist,{grp:'Middle',tag:130}),
    mk('relics','Near relics, crystals, fungus, rubble',0.6,0.6,relics,{grp:'Middle',tag:-20}),
    mk('bank','Back bank just behind the playfield',0.85,0.85,bank,{grp:'Behind playfield',tag:100}),
    mk('veil','Depth veil',0,0,veil,{screen:1,grp:'Behind playfield',tag:460}),
    mk('play','PLAYFIELD: tiles + gates',1,1,null,{play:1,grp:'Playfield',tag:110}),
    mk('front1','FRONT 1 (over player): chains, teeth, drips, tendrils',1,1,front1,{grp:'Front',tag:-200}),
    mk('front2','FRONT 2 (over player): near grit, drips, spores',1,1,front2,{grp:'Front',tag:36}),
    mk('weather','Weather: drips, dust, embers, spores',0,0,weather,{screen:1,grp:'Weather',tag:18})
  ]};
}
function tWheel(c,x,y,r,t,rock,accent){c.save();c.translate(x,y);c.rotate(t*0.7);c.strokeStyle=qq(rock);c.lineWidth=3;c.beginPath();c.arc(0,0,r,0,7);c.stroke();
  for(let i=0;i<6;i++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(r,0);c.stroke()}c.restore();
  c.fillStyle=rgba(qq(accent),0.35);c.beginPath();c.ellipse(x,y+r*0.65,r*0.9,4,0,0,7);c.fill()}

installMinesExtra();
LAY.length=0;
for(let i=0;i<NMAP;i++){AREAS[i].built=false;LAY.push(prepArea(i));}

function setView(c,vw,vh,zoom,dpr){ctx=c;VW=Math.max(2,vw||2);VH=Math.max(2,vh||2);Z=zoom>0.2&&zoom<8?zoom:1.08;DPR=dpr>0.2&&dpr<8?dpr:1;}
/* Front layers are locked to the world: parallax 1,1, same scroll as the floor.
   No eased camera and no extra 1.25/1.5 screen drift. */
/* Maps 1-2 repaint every backdrop layer from paths each frame. That raster, not the
   tile chunks, is what saturates a machine. Bake the still scenery once (and only the
   newly exposed strip when the camera scrolls) and keep carts, smoke, glow and swings live.
   Other rooms stay on the direct path. Leaving a room drops its bitmaps. */
let cacheOn=true;
const MARGIN={};
const GROUP_CACHE={};
const cacheStats={bakes:0,strips:0,blits:0,groups:0};
const CACHE_MODE=[
  {landmark:'split',halls:'split',mid:'split',floor:'split',relics:'split',bank:'static',veil:'screen',front1:'static'},
  {landmark:'split',galleries:'split',floor:'split',relics:'split',bank:'split',veil:'screen'}
];
let roomHeld=-1;
function holdRoom(i){
  if(roomHeld===i)return;
  if(roomHeld>=0){
    const lay=LAY[roomHeld];
    if(lay&&lay.chunks)for(const ch of lay.chunks)ch.cv=null;
    const pfx=roomHeld+'|';
    for(const k of Object.keys(MARGIN))if(k.startsWith(pfx))delete MARGIN[k];
    if(roomHeld===0)delete STRIP.m1peaks;
    if(roomHeld===1)delete STRIP.m2walls;
    PLAY.key='';
    if(PLATES.back)PLATES.back.key='';
    if(PLATES.front)PLATES.front.key='';
    const gp=roomHeld+'|';
    for(const k of Object.keys(GROUP_CACHE))if(k.startsWith(gp))delete GROUP_CACHE[k];
  }
  roomHeld=i;
}
function setCache(on){cacheOn=!!on;if(!on){for(const k of Object.keys(MARGIN))delete MARGIN[k];for(const k of Object.keys(GROUP_CACHE))delete GROUP_CACHE[k];if(PLATES.back)PLATES.back.key='';if(PLATES.front)PLATES.front.key='';PLAY.key='';}}
function paintLayer(g,L,V,t,pass){const prev=PASS;PASS=pass;try{L.draw(g,V,t);}finally{PASS=prev;}}
function drawScreenCache(c,area,L,V,pass){
  const key=area+'|'+L.id+'|s|'+DPR+'|'+VW+'|'+VH+'|'+(pass||0);
  let s=MARGIN[key];
  if(!s){
    const cv=document.createElement('canvas');
    cv.width=Math.max(1,Math.ceil(VW*DPR));cv.height=Math.max(1,Math.ceil(VH*DPR));
    const g=cv.getContext('2d');if(!g){paintLayer(c,L,V,0,pass||0);return;}
    g.setTransform(DPR,0,0,DPR,0,0);
    paintLayer(g,L,V,0,pass||0);
    s=MARGIN[key]={cv};cacheStats.bakes++;
  }
  c.setTransform(DPR,0,0,DPR,0,0);
  c.drawImage(s.cv,0,0,VW,VH);cacheStats.blits++;
}
function drawMargin(c,area,L,t,ox,oy,Duse,camX,camY,mode){
  const key=area+'|'+L.id,margin=180,pad=200;
  const hx=VW/(2*Z)+80,hy=VH/(2*Z)+80;
  const vx0=ox-hx,vx1=ox+hx,vy0=oy-hy,vy1=oy+hy;
  let s=MARGIN[key];
  const sc=Math.max(1,DPR)*1.08;
  const covers=s&&s.dpr===DPR&&s.vw===VW&&s.vh===VH&&vx0>=s.x0&&vx1<=s.x1&&vy0>=s.y0&&vy1<=s.y1;
  if(!covers){
    const x0=ox-hx-margin,x1=ox+hx+margin,y0=oy-hy-margin,y1=oy+hy+margin;
    const w=Math.ceil((x1-x0)*sc),h=Math.ceil((y1-y0)*sc);
    const view={x0:vx0,x1:vx1,y0:vy0,y1:vy1,ox,oy,D:Duse,camX,camY};
    if(!(w>0&&h>0&&w<=8192&&h<=8192)){paintLayer(c,L,view,t,0);return;}
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;
    const g=cv.getContext('2d');
    if(!g){paintLayer(c,L,view,t,0);return;}
    g.setTransform(sc,0,0,sc,-x0*sc,-y0*sc);
    const bakePass=mode==='split'?1:0;
    let copied=false;
    if(s&&s.dpr===DPR&&s.sc===sc){
      const ix0=Math.max(x0,s.x0),iy0=Math.max(y0,s.y0),ix1=Math.min(x1,s.x1),iy1=Math.min(y1,s.y1);
      if(ix1-ix0>48&&iy1-iy0>48){
        g.drawImage(s.cv,s.x0,s.y0,s.cv.width/s.sc,s.cv.height/s.sc);
        copied=true;
        const strips=[[x0,y0,Math.min(x1,s.x0),y1],[Math.max(x0,s.x1),y0,x1,y1],[Math.max(x0,s.x0),y0,Math.min(x1,s.x1),Math.min(y1,s.y0)],[Math.max(x0,s.x0),Math.max(y0,s.y1),Math.min(x1,s.x1),y1]];
        for(const r of strips){if(r[2]-r[0]<1||r[3]-r[1]<1)continue;
          g.save();g.beginPath();g.rect(r[0],r[1],r[2]-r[0],r[3]-r[1]);g.clip();
          paintLayer(g,L,{x0:r[0]-pad,x1:r[2]+pad,y0:r[1]-pad,y1:r[3]+pad,ox,oy,D:Duse,camX,camY},0,bakePass);
          g.restore();cacheStats.strips++;}
      }
    }
    if(!copied){paintLayer(g,L,{x0,x1,y0,y1,ox,oy,D:Duse,camX,camY},0,bakePass);cacheStats.bakes++;}
    s=MARGIN[key]={cv,x0,y0,x1,y1,dpr:DPR,vw:VW,vh:VH,sc};
  }
  const sx0=Math.max(0,(vx0-s.x0)*s.sc),sy0=Math.max(0,(vy0-s.y0)*s.sc);
  const sw=Math.min(s.cv.width-sx0,(vx1-vx0)*s.sc),sh=Math.min(s.cv.height-sy0,(vy1-vy0)*s.sc);
  if(sw>1&&sh>1)c.drawImage(s.cv,sx0,sy0,sw,sh,vx0,vy0,sw/s.sc,sh/s.sc);
  cacheStats.blits++;
  if(mode==='split'&&!drawMargin.skipLive)paintLayer(c,L,{x0:vx0,x1:vx1,y0:vy0,y1:vy1,ox,oy,D:Duse,camX,camY},t,2);
}
const PLATES={back:null,front:null};
const PLAY={cv:null,key:''};
function plateOf(which){
  const w=Math.max(1,Math.ceil(VW*DPR)),h=Math.max(1,Math.ceil(VH*DPR));
  let p=PLATES[which];
  if(!p||p.cv.width!==w||p.cv.height!==h){
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;
    p=PLATES[which]={cv,w,h,key:'',g:cv.getContext('2d',{alpha:true})};
  }
  return p;
}
function drawOneLayer(c,area,L,camX,camY,t,D,live){
  const LS=LAYERSETS[area];
  HZ.col=LS.haze;HZ.d=LS.hz[L.id]||0;
  const mode=cacheOn&&CACHE_MODE[area]&&CACHE_MODE[area][L.id];
  let Duse=D;
  if(L.id==='veil'){if(!live)return;c.setTransform(DPR,0,0,DPR,0,0);drawScreenCache(c,area,L,{D:Duse,camX,camY},0);return;}
  const alwaysLive=cacheOn&&(L.id==='front2'||L.id==='weather');
  if(alwaysLive){if(!live)return;}
  else if(live){if(mode!=='split')return;}
  if(L.screen){c.setTransform(DPR,0,0,DPR,0,0);
    if(!live&&mode==='screen')drawScreenCache(c,area,L,{D:Duse,camX,camY},0);
    else if(!live&&mode==='split')drawScreenCache(c,area,L,{D:Duse,camX,camY},1);
    else if(live&&mode==='split')paintLayer(c,L,{D:Duse,camX,camY},t,2);
    else if(live||!mode)L.draw(c,{D:Duse,camX,camY},t);
    return;}
  const ox=camX*L.sx,oy=Duse*L.sy;if(!Number.isFinite(ox)||!Number.isFinite(oy))return;
  c.setTransform(DPR*Z,0,0,DPR*Z,DPR*(VW/2-ox*Z),DPR*(VH/2-oy*Z));
  const hx=VW/2/Z+80,hy=VH/2/Z+80;
  const V={x0:ox-hx,x1:ox+hx,y0:oy-hy,y1:oy+hy,ox,oy,D:Duse,camX,camY};
  if(!live&&mode){drawMargin.skipLive=true;drawMargin(c,area,L,t,ox,oy,Duse,camX,camY,mode);drawMargin.skipLive=false;return;}
  if(live&&mode==='split'){paintLayer(c,L,V,t,2);return;}
  if(!live)L.draw(c,V,t);
}
function bucketOf(L){
  if(L.play)return null;
  if(L.id==='weather')return 'weather';
  if(L.id==='veil')return 'veil';
  if(L.id==='sky'||L.id==='vault')return 'sky';
  if(L.id==='front1'||L.id==='front2')return 'front';
  if(L.sx<0.10)return 'far';
  if(L.sx<0.55)return 'middle';
  return 'near';
}
const GROUP_INFO={
  sky:{screen:1,sx:0,sy:0},
  veil:{screen:1,sx:0,sy:0},
  weather:{screen:1,live:1,sx:0,sy:0},
  far:{sx:0.06,sy:0.06},
  middle:{sx:0.26,sy:0.26},
  near:{sx:0.72,sy:0.72},
  front:{sx:1,sy:1,frozen:1}
};
const SPLIT_IDS={
  0:['landmark','halls','mid','floor','relics'],
  1:['landmark','galleries','floor','relics','bank']
};
function isSplit(area,L){const s=SPLIT_IDS[area];return !!(s&&s.indexOf(L.id)>=0);}
function groupsFor(area){
  const order=[],map={};
  for(const L of LAYERSETS[area].list){
    if(!L.on)continue;
    const id=bucketOf(L);if(!id)continue;
    if(!map[id]){map[id]={id,info:GROUP_INFO[id],layers:[]};order.push(map[id]);}
    map[id].layers.push(L);
  }
  return order;
}
function drawLayerRaw(c,area,L,camX,camY,t,pass,pad){
  pad=pad||0;
  const LS=LAYERSETS[area];
  HZ.col=LS.haze;HZ.d=LS.hz[L.id]||0;
  const D=camY-Y0;
  const prev=PASS;PASS=pass;
  try{
    if(L.screen){c.setTransform(DPR,0,0,DPR,pad,pad);L.draw(c,{D,camX,camY},t);return;}
    const ox=camX*L.sx,oy=D*L.sy;
    const extra=pad/Math.max(0.25,DPR)/Z;
    c.setTransform(DPR*Z,0,0,DPR*Z,pad+DPR*(VW/2-ox*Z),pad+DPR*(VH/2-oy*Z));
    const hx=VW/2/Z+80+extra,hy=VH/2/Z+80+extra;
    L.draw(c,{x0:ox-hx,x1:ox+hx,y0:oy-hy,y1:oy+hy,ox,oy,D,camX,camY},t);
  }finally{PASS=prev;}
}
function bakeGroup(area,g,camX,camY,t){
  const info=g.info,pad=Math.round(150*Math.max(1,DPR));
  const w=Math.max(2,Math.ceil(VW*DPR+pad*2)),h=Math.max(2,Math.ceil(VH*DPR+pad*2));
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const ctx2=cv.getContext('2d');if(!ctx2)return null;
  ctx2.clearRect(0,0,w,h);
  const bt=info.frozen?0:t;
  for(const L of g.layers){
    try{drawLayerRaw(ctx2,area,L,camX,camY,bt,isSplit(area,L)?1:0,pad);}catch(err){}
  }
  cacheStats.bakes++;
  return {cv,pad,camX,camY,dpr:DPR,vw:VW,vh:VH,z:Z};
}
function blitGroup(c,area,g,camX,camY,t){
  const key=area+'|'+g.id+'|'+DPR+'|'+VW+'|'+VH;
  let s=GROUP_CACHE[key];
  const info=g.info;
  const shiftX=s?(camX-s.camX)*info.sx*Z*DPR:0;
  const shiftY=s?(camY-s.camY)*info.sy*Z*DPR:0;
  let err=0;
  if(s)for(const L of g.layers){
    const e=Math.abs((camX-s.camX)*(L.sx-info.sx)*Z*DPR)+Math.abs((camY-s.camY)*((L.sy||0)-info.sy)*Z*DPR);
    if(e>err)err=e;
  }
  const stale=!s||s.dpr!==DPR||s.vw!==VW||s.vh!==VH||Math.abs(s.z-Z)>0.08||Math.abs(shiftX)>s.pad*0.62||Math.abs(shiftY)>s.pad*0.62||err>10||(info.screen&&Math.hypot(camX-s.camX,camY-s.camY)>180);
  if(stale){s=bakeGroup(area,g,camX,camY,t);if(!s)return;GROUP_CACHE[key]=s;cacheStats.groups++;}
  c.setTransform(DPR,0,0,DPR,0,0);
  const sx=s.pad+(camX-s.camX)*info.sx*Z*DPR, sy=s.pad+(camY-s.camY)*info.sy*Z*DPR;
  c.drawImage(s.cv,sx,sy,VW*DPR,VH*DPR,0,0,VW,VH);
  cacheStats.blits++;
  for(const L of g.layers)if(isSplit(area,L)){try{drawLayerRaw(c,area,L,camX,camY,t,2,0);}catch(err){}}
}
function renderPass(pass,area,camX,camY,t){
  const LS=LAYERSETS[area],c=ctx;
  if(!Number.isFinite(camX)||!Number.isFinite(camY))return;
  holdRoom(area);
  GM.area=area;GM.camX=camX;GM.camY=camY;GM.t=t;
  HZ.col=LS.haze;
  c.save();
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
  const frontPass=pass==='front';
  if(!cacheOn){
    if(!frontPass){c.setTransform(DPR,0,0,DPR,0,0);c.fillStyle=LS.base;c.fillRect(0,0,VW,VH);}
    let seen=false;
    for(const L of LS.list){if(L.play){seen=true;continue}const front=seen;if(!frontPass&&front)continue;if(frontPass&&!front)continue;if(!L.on)continue;
      try{drawLayerRaw(c,area,L,camX,camY,t,0,0);}catch(err){}}
    HZ.d=0;c.restore();return;
  }
  if(!frontPass){c.setTransform(DPR,0,0,DPR,0,0);c.fillStyle=LS.base;c.fillRect(0,0,VW,VH);}
  for(const g of groupsFor(area)){
    const isFront=g.id==='front'||g.id==='weather';
    if(frontPass!==isFront)continue;
    if(g.info.live){for(const L of g.layers){try{drawLayerRaw(c,area,L,camX,camY,t,0,0);}catch(err){}}continue;}
    try{blitGroup(c,area,g,camX,camY,t);}catch(err){}
  }
  HZ.d=0;
  c.restore();
}
function groupPlan(i){return groupsFor(i).map(g=>({id:g.id,sx:g.info.sx,sy:g.info.sy,screen:!!g.info.screen,live:!!g.info.live,layers:g.layers.map(L=>L.id)}));}
function drawPlayfield(c,area,camX,camY,t){
  holdRoom(area);
  const prev=ctx;ctx=c;GM.area=area;GM.camX=camX;GM.camY=camY;GM.t=t;HZ.d=0;
  const play=LAYERSETS[area].list.find(L=>L.play);if(play&&!play.on){ctx=prev;return}
  if(cacheOn&&c.canvas){
    const pw=c.canvas.width,ph=c.canvas.height;
    const key=area+'|'+pw+'|'+ph+'|'+Z.toFixed(2)+'|'+Math.round(camX/2)+'|'+Math.round(camY/2);
    if(!PLAY.cv||PLAY.cv.width!==pw||PLAY.cv.height!==ph){PLAY.cv=document.createElement('canvas');PLAY.cv.width=pw;PLAY.cv.height=ph;PLAY.key='';}
    if(PLAY.key!==key){
      const g=PLAY.cv.getContext('2d');
      g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,pw,ph);g.setTransform(c.getTransform());
      drawWorld.skipLive=true;drawWorld(g,LAY[area],t,camX,camY,false);drawWorld.skipLive=false;
      PLAY.key=key;
    }
    const keep=c.getTransform();
    c.setTransform(1,0,0,1,0,0);c.drawImage(PLAY.cv,0,0);c.setTransform(keep);
    const vx0=camX-VW/2/Z-80,vx1=camX+VW/2/Z+80;
    drawGates(c,LAY[area],t);drawInter(c,LAY[area],t);drawLiveFx(c,LAY[area],t,vx0,vx1);
    ctx=prev;return;
  }
  drawGates(c,LAY[area],t);drawWorld(c,LAY[area],t,camX,camY,false);ctx=prev;
}
function meta(i){
  const A=AREAS[i],lay=LAY[i];let maxB=0;
  for(const r of lay.rects)if(r.y+r.h>maxB)maxB=r.y+r.h;
  return {i,name:LAYERSETS[i].name,areaName:A.name,L:A.L,exit:A.exit,spawn:lay.spawn,boss:lay.boss==null?null:lay.boss,low:lay.low||null,
    worldHeight:Math.ceil(maxB+720),rects:lay.rects,inter:lay.inter,
    layerCount:LAYERSETS[i].list.length,
    layers:LAYERSETS[i].list.map(L=>({id:L.id,name:L.name,grp:L.grp||'',sx:L.sx,sy:L.sy,screen:!!L.screen,play:!!L.play,on:L.on}))};
}
function setLayer(i,id,on){const L=LAYERSETS[i].list.find(x=>x.id===id);if(L)L.on=on!==false;}
function setAllLayers(i,on){LAYERSETS[i].list.forEach(L=>{L.on=!!on});}
function soloPlay(i){LAYERSETS[i].list.forEach(L=>{L.on=!!L.play});}
let testHook=null;
function mountTest(canvas){
  ctx=canvas.getContext('2d');DPR=1;VW=960;VH=540;Z=1.08;canvas.width=960;canvas.height=540;
  GM.paused=false;GM.keys={};
  const setArea=i=>{GM.area=clamp(i,0,NMAP-1);resetPlayer(LAY[GM.area]);if(testHook)testHook();};
  let last=performance.now(),acc=0,n=0;
  function loop(now){const dt=Math.min(0.05,(now-last)/1000);last=now;acc+=dt;n++;if(acc>0.5){GM.fps=n/acc;acc=0;n=0}
    if(!GM.paused){const lay=LAY[GM.area];GM.t+=dt;const s=dt>1/90?2:1;for(let k=0;k<s;k++)stepPlayer(lay,dt/s);stepCamera(lay,dt)}
    renderPass('back',GM.area,GM.camX,GM.camY,GM.t);
    ctx.save();ctx.setTransform(Z,0,0,Z,VW/2-GM.camX*Z,VH/2-GM.camY*Z);
    drawPlayfield(ctx,GM.area,GM.camX,GM.camY,GM.t);drawHero(ctx,GM.p,GM.t);ctx.restore();
    renderPass('front',GM.area,GM.camX,GM.camY,GM.t);
    requestAnimationFrame(loop)}
  setArea(0);requestAnimationFrame(loop);
  window.addEventListener('keydown',e=>{if(/^(Arrow|Key[ADWS]|Space)/.test(e.code)){GM.keys[e.code]=1;e.preventDefault()}
    if(/^Digit[1-9]$/.test(e.code))setArea(+e.code.slice(5)-1)});
  window.addEventListener('keyup',e=>{GM.keys[e.code]=0});
  return {setArea,setKey:(code,v)=>{GM.keys[code]=v},onChange:fn=>{testHook=fn},
    state:()=>({area:GM.area,fps:GM.fps,x:GM.p.x,y:GM.p.y,camX:GM.camX,camY:GM.camY})};
}
const api={mapCount:NMAP,F,meta,setView,renderPass,drawPlayfield,setLayer,setAllLayers,soloPlay,mountTest,setCache,cacheStats,groupPlan,
  layerSets:()=>LAYERSETS.map((S,i)=>({name:S.name,list:S.list}))};
return api;

}
