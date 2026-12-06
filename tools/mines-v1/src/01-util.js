/* ==========================================================================
   Gang of Assassins v3 · Stage 9 · Khaz-Vaelor · Corrupted Mines (dwarven_mines)
   BACKGROUND MOCKUP v4 · workflow step 1 · 2026-12-05
   5 main maps (Foothills/Mine Mouth, Smeltery, Cisterns, Amethyst Cathedral,
   Heartstone Vault) + the secret Forgotten Deep behind the vault false wall.
   Code-built canvas only: no images, no AI art, no ctx.filter.
   Symphony-of-the-Night style multilayer parallax. Each layer has its own X and
   Y speed (sx, sy). Layer space -> screen: 480+(lx-camX*sx)*Z , 270+(ly-D*sy)*Z
   where D is the camera's vertical offset from rest. At rest the floor is ly=125
   (screen y 405, same as the game: view 960x540, zoom 1.08, hero 32x56).
   PERFORMANCE: the static part of every layer is baked into 500-unit offscreen
   tiles (per layer, so parallax stays real) and only light animated elements
   are drawn live each frame. Front layers (sx 1.22-1.38) are NOT locked to the
   floor; each front element eases to ~40% alpha while it covers the player.
   ========================================================================== */
const VW=960,VH=540,Z=1.08,G=125,HALFW=VW/2/Z,TW=500,DMIN=-300,DMAX=240;
const cv=document.getElementById('cv'),ctx=cv.getContext('2d',{alpha:false});
let DPR=1,CS=1;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,posmod=(a,m)=>((a%m)+m)%m;
function hh2(a,b){let h=(Math.imul(a|0,374761393)+Math.imul(b|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
const tri=x=>1-Math.abs(2*posmod(x,1)-1);
const nz=(x,s)=>Math.sin(x*0.013+s)*0.5+Math.sin(x*0.031+s*1.7)*0.3+Math.sin(x*0.077+s*2.3)*0.2;
const hex2=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const toHex=a=>'#'+a.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('');
const MEMO={};
function mix(a,b,t){const k=a+b+t.toFixed(3);let v=MEMO[k];if(v)return v;const A=hex2(a),B=hex2(b);return MEMO[k]=toHex(A.map((x,i)=>x+(B[i]-x)*t))}
const RG={};
function rgba(h,a){let A=RG[h];if(!A)A=RG[h]=hex2(h);return 'rgba('+A[0]+','+A[1]+','+A[2]+','+clamp(a,0,1).toFixed(3)+')'}
function poly(c,pts,fill){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();if(fill){c.fillStyle=fill;c.fill()}}
/* aerial perspective: colours of a layer are mixed toward the map haze by HZ.d */
const HZ={col:'#000000',d:0,k:1};
/* per-map exposure (palette cadence): every layer colour is scaled by HZ.k, keeping hue and contrast */
const TONEM={};function tone(c,k){if(k===1)return c;const key=c+k;let v=TONEM[key];if(v)return v;let v2=hex2(c).map(x=>x*k);const mx=Math.max(...v2);if(mx>255)v2=v2.map(x=>x*255/mx);return TONEM[key]=toHex(v2)}
const qq=c=>tone(HZ.d?mix(c,HZ.col,HZ.d):c,HZ.k);
/* deterministic scatter: one object per period, hashed by slot k */
const H2=(k,n,s)=>hh2(k*977+n*131+s*7,s*53+n*11+3);
function each(V,per,pad,seed,fn,jit){const j=jit==null?0.5:jit;const a=Math.floor((V.x0-pad)/per),b=Math.ceil((V.x1+pad)/per);
  for(let k=a;k<=b;k++){const R=n=>H2(k,n,seed);fn(k*per+(R(0)-0.5)*per*j,k,R)}}
function ridgeFill(c,V,fy,col,step){const x0=Math.floor((V.x0-12)/step)*step;c.beginPath();c.moveTo(x0,V.y1+30);
  for(let x=x0;x<=V.x1+12+step;x+=step)c.lineTo(x,fy(x));c.lineTo(V.x1+12+step,V.y1+30);c.closePath();if(col){c.fillStyle=col;c.fill()}}
function ceilFill(c,V,fy,col,step){const x0=Math.floor((V.x0-12)/step)*step;c.beginPath();c.moveTo(x0,V.y0-30);
  for(let x=x0;x<=V.x1+12+step;x+=step)c.lineTo(x,fy(x));c.lineTo(V.x1+12+step,V.y0-30);c.closePath();if(col){c.fillStyle=col;c.fill()}}
function bandGrad(c,V,y0,y1,col,a0,a1,a2){const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,rgba(col,a0));g.addColorStop(0.5,rgba(col,a1));g.addColorStop(1,rgba(col,a2));c.fillStyle=g;c.fillRect(V.x0-12,y0,V.x1-V.x0+24,y1-y0)}
function fillDown(c,V,y,col){c.fillStyle=col;c.fillRect(V.x0-12,y,V.x1-V.x0+24,Math.max(0,V.y1-y+30))}
function fillUp(c,V,y,col){c.fillStyle=col;c.fillRect(V.x0-12,V.y0-30,V.x1-V.x0+24,Math.max(0,y-V.y0+30))}
/* cached sprites (radial glow, fog puffs, arbitrary vector sprites) */
const GLOW={};
function glowSprite(col){let s=GLOW[col];if(s)return s;s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d');
  const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,rgba(col,1));r.addColorStop(0.3,rgba(col,0.35));r.addColorStop(1,rgba(col,0));g.fillStyle=r;g.fillRect(0,0,64,64);return GLOW[col]=s}
function glow(c,x,y,r,a,col){if(a<=0.01)return;const o=c.globalCompositeOperation,ga=c.globalAlpha;c.globalCompositeOperation='lighter';c.globalAlpha=ga*clamp(a,0,1);c.drawImage(glowSprite(col),x-r,y-r,r*2,r*2);c.globalAlpha=ga;c.globalCompositeOperation=o}
function shade(c,x,y,r,a,col){if(a<=0.01)return;const ga=c.globalAlpha;c.globalAlpha=ga*clamp(a,0,1);c.drawImage(glowSprite(col),x-r,y-r,r*2,r*2);c.globalAlpha=ga}
const FOG={};
function fogSprite(col){let s=FOG[col];if(s)return s;s=document.createElement('canvas');s.width=640;s.height=160;const g=s.getContext('2d');
  for(let i=0;i<10;i++){const x=60+hh2(i,1)*520,y=50+hh2(i,2)*60,rx=80+hh2(i,3)*130,ry=22+hh2(i,4)*30;g.save();g.translate(x,y);g.scale(rx/ry,1);
   const gr=g.createRadialGradient(0,0,0,0,0,ry);gr.addColorStop(0,rgba(col,0.55));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.beginPath();g.arc(0,0,ry,0,7);g.fill();g.restore()}
  return FOG[col]=s}
function fogBand(c,V,y,h,col,alpha,spd,t,seed){const s=fogSprite(col),w=h*4;const ga=c.globalAlpha;c.globalAlpha=ga*alpha;const off=posmod(t*spd+seed*311,w);
  for(let x=V.x0-posmod(V.x0-off,w);x<V.x1;x+=w)c.drawImage(s,x,y-h/2,w,h);c.globalAlpha=ga}
function smoke(c,x,y,t,seed,col,a,s,rise,wind){for(let i=0;i<5;i++){const u=posmod(t*0.11+i/5+seed*0.37,1);
  const px=x+Math.sin(u*4+seed)*s*0.3*u+u*(wind==null?s*1.6:wind),py=y-u*rise,r=s*(0.35+u*1.1);c.fillStyle=rgba(col,a*(1-u)*Math.min(1,u*6));c.beginPath();c.arc(px,py,r,0,7);c.fill()}}
const SPR={};
function spr(key,w,h,ox,oy,fn){let s=SPR[key];if(s)return s;const k=2;const cv2=document.createElement('canvas');cv2.width=Math.ceil(w*k);cv2.height=Math.ceil(h*k);const g=cv2.getContext('2d');
  g.setTransform(k,0,0,k,ox*k,oy*k);fn(g);return SPR[key]={cv:cv2,w,h,ox,oy}}
function drawSpr(c,s,x,y,k,flip){k=k||1;if(flip){c.save();c.translate(x,y);c.scale(-1,1);c.drawImage(s.cv,-s.ox*k,-s.oy*k,s.w*k,s.h*k);c.restore()}else c.drawImage(s.cv,x-s.ox*k,y-s.oy*k,s.w*k,s.h*k)}
function plaque(c,x,y,txt,col,bg){c.save();c.font='bold 11px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';const w=c.measureText(txt).width+16;
  c.fillStyle=rgba(bg||'#0c0810',0.82);c.fillRect(x-w/2,y-10,w,20);c.strokeStyle=col;c.lineWidth=1.2;c.strokeRect(x-w/2+0.5,y-9.5,w-1,19);c.fillStyle=col;c.fillText(txt,x,y+0.5);c.restore()}
function chevrons(c,x,y,dir,t,col){for(let i=0;i<3;i++){const u=posmod(t*1.2-i*0.33,1);const yy=y+dir*(i*12+u*6);c.strokeStyle=rgba(col,0.35+0.6*(1-Math.abs(u-0.5)*2));c.lineWidth=3;c.beginPath();c.moveTo(x-12,yy-dir*6);c.lineTo(x,yy+dir*2);c.lineTo(x+12,yy-dir*6);c.stroke()}}
function chevH(c,x,y,dir,t,col){for(let i=0;i<3;i++){const u=posmod(t*1.2-i*0.33,1);const xx=x+dir*(i*12+u*6);c.strokeStyle=rgba(col,0.35+0.6*(1-Math.abs(u-0.5)*2));c.lineWidth=3;c.beginPath();c.moveTo(xx-dir*6,y-12);c.lineTo(xx+dir*2,y);c.lineTo(xx-dir*6,y+12);c.stroke()}}
