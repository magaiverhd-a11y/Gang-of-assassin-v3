// @ts-nocheck
/* Khaz-Vaelor · Corrupted Mines (Stage 9) · background v1 for ROOM 1 (Ironspine Foothills & Mine Mouth).
   Generated from the v4 art source by tools/mines-v1/gen.py; edit the sources there, not here.
   Code-built canvas only: no images, no AI art, no ctx.filter. */
let _art=null;
export function getMinesV1Art(){if(!_art)_art=createMinesV1Art();return _art}
function createMinesV1Art(){
const VW=960,VH=540,Z=1.08,G=125,HALFW=VW/2/Z,TW=500,DMIN=-300,DMAX=240;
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

/* ---------------- shared art kit (palette P passed in; qq = layer haze) ---------------- */
function pine(c,x,y,h,col,snow){const w=h*0.42;for(let i=0;i<4;i++){const ty=y-h*(0.18+i*0.22),bw=w*(1-i*0.2);
  c.fillStyle=col;c.beginPath();c.moveTo(x-bw/2,ty+h*0.26);c.lineTo(x,ty-h*0.12);c.lineTo(x+bw/2,ty+h*0.26);c.closePath();c.fill();
  if(snow){c.fillStyle=snow;c.beginPath();c.moveTo(x-bw*0.3,ty+h*0.08);c.lineTo(x,ty-h*0.12);c.lineTo(x+bw*0.32,ty+h*0.1);c.lineTo(x,ty+h*0.02);c.closePath();c.fill()}}
  c.fillStyle=col;c.fillRect(x-h*0.025,y-h*0.2,h*0.05,h*0.2)}
function cartBox(c,x,y,s,body,ore,glint){c.fillStyle='#16110e';c.beginPath();c.arc(x-s*0.3,y-s*0.12,s*0.13,0,7);c.fill();c.beginPath();c.arc(x+s*0.3,y-s*0.12,s*0.13,0,7);c.fill();
  c.fillStyle=body;c.beginPath();c.moveTo(x-s*0.55,y-s*0.62);c.lineTo(x+s*0.55,y-s*0.62);c.lineTo(x+s*0.45,y-s*0.2);c.lineTo(x-s*0.45,y-s*0.2);c.closePath();c.fill();
  c.fillStyle=ore;c.beginPath();c.arc(x-s*0.2,y-s*0.64,s*0.18,Math.PI,0);c.fill();c.beginPath();c.arc(x+s*0.15,y-s*0.66,s*0.2,Math.PI,0);c.fill();if(glint){c.fillStyle=glint;c.fillRect(x-s*0.05,y-s*0.78,s*0.09,s*0.09)}}
function rails(c,V,y,col,tie){c.fillStyle=tie;for(let x=Math.floor(V.x0/14)*14;x<V.x1+14;x+=14)c.fillRect(x,y-1,8,4);c.fillStyle=col;c.fillRect(V.x0-12,y-3,V.x1-V.x0+24,2)}
function trestle(c,V,y,h,col,colD,per){c.fillStyle=colD;c.fillRect(V.x0-12,y,V.x1-V.x0+24,6);c.strokeStyle=col;c.lineWidth=3;
  for(let x=Math.floor((V.x0-per)/per)*per;x<V.x1+per;x+=per){c.beginPath();c.moveTo(x,y+6);c.lineTo(x,y+h);c.moveTo(x+per,y+6);c.lineTo(x+per,y+h);c.moveTo(x,y+6);c.lineTo(x+per,y+h*0.55);c.moveTo(x+per,y+6);c.lineTo(x,y+h*0.55);c.stroke()}}
/* dwarf worker silhouette; cor 0 = healthy miner, 1 = crystal-fused husk. pose: pick|walk|push|carry|kneel|husk */
function dwarf(c,x,y,s,t,k,cor,P,pose,dir){dir=dir||1;const body=qq(P.dwarf),dk=qq(P.dwarfD);const hunch=cor*0.35;
  const sw=pose==='pick'?Math.sin(t*(3.2-cor*1.6)+k*1.7):0,step=pose==='walk'||pose==='push'?Math.sin(t*(5-cor*2.4)+k):0;
  c.save();c.translate(x,y);c.scale(dir*s,s);
  /* legs */c.fillStyle=dk;c.fillRect(-7+step*2,-12,5,12);c.fillRect(2-step*2,-12,5,12);
  if(pose==='kneel'){c.fillRect(-9,-6,18,6)}
  /* body (stout), hunched forward as corruption rises */
  c.save();c.rotate(hunch+(pose==='kneel'?0.5:0));
  c.fillStyle=body;c.beginPath();c.ellipse(0,-22,11,13,0,0,7);c.fill();
  /* head + helmet */c.beginPath();c.arc(2,-38,7,0,7);c.fill();c.fillStyle=dk;c.beginPath();c.arc(2,-40,8,Math.PI,0);c.fill();c.fillRect(-7,-41,18,3);
  /* beard */c.fillStyle=qq(P.beard);c.beginPath();c.moveTo(3,-36);c.lineTo(12,-33);c.lineTo(6,-20);c.lineTo(-1,-30);c.closePath();c.fill();
  /* corruption: crystal growths on the back + glowing eye */
  if(cor>0.25){const n=Math.round(cor*4);c.fillStyle=qq(P.crys);for(let i=0;i<n;i++){const bx=-9+i*3,by=-30+i*4;c.beginPath();c.moveTo(bx-3,by+4);c.lineTo(bx-6-i,by-8-cor*8);c.lineTo(bx+2,by+2);c.closePath();c.fill()}}
  if(cor>0.12){c.fillStyle=rgba(qq(P.vein),0.6+0.4*Math.sin(t*2+k));c.fillRect(5,-40,3,2)}
  /* tool */
  c.strokeStyle=qq(P.tool);c.lineWidth=2.2;
  if(pose==='pick'){c.save();c.translate(6,-26);c.rotate(-1.1+sw*1.0);c.beginPath();c.moveTo(0,0);c.lineTo(18,0);c.stroke();c.beginPath();c.moveTo(18,-7);c.quadraticCurveTo(22,0,18,7);c.stroke();c.restore()}
  else if(pose==='carry'){c.fillStyle=qq(P.ore);c.beginPath();c.arc(4,-50,8,0,7);c.fill()}
  else if(pose==='push'){c.beginPath();c.moveTo(6,-24);c.lineTo(16,-20);c.stroke()}
  c.restore();c.restore();
  /* helmet lamp: warm in healthy miners, sickly in corrupted ones (glow is additive, so it is cheap) */
  if(pose!=='husk'){const lx=x+dir*s*(6+hunch*20),ly=y-s*(40-hunch*6);glow(c,lx,ly,s*(10+6*(1-cor)),0.55*(1-cor*0.6),qq(cor>0.5?P.vein:P.lamp))}}
function lanternLight(c,x,y,t,k,col,a,r){const f=0.78+0.14*Math.sin(t*5.3+k*1.7)+0.08*Math.sin(t*13.1+k);glow(c,x,y,(r||44)*f,(a==null?0.5:a)*f,col);c.fillStyle=rgba('#fff4d0',0.8*f*(a==null?1:Math.min(1,a*2)));c.fillRect(x-1.5,y-2,3,4)}
function hangLantern(c,x,yTop,len,t,k,frame,light,a){const ang=Math.sin(t*1.1+k*2.1)*0.08,ex=x+Math.sin(ang)*len,ey=yTop+Math.cos(ang)*len;
  c.strokeStyle=frame;c.lineWidth=1.2;c.beginPath();c.moveTo(x,yTop);c.lineTo(ex,ey);c.stroke();c.fillStyle=frame;c.fillRect(ex-4,ey,8,2);c.fillRect(ex-3,ey+2,6,9);c.fillRect(ex-4,ey+11,8,2);
  c.fillStyle=light;c.fillRect(ex-2,ey+3,4,7);lanternLight(c,ex,ey+6,t,k,light,a,46)}
function chain(c,x,y0,len,t,k,col,amp){const a=Math.sin(t*0.7+k*1.3)*(amp==null?0.05:amp);c.strokeStyle=col;c.lineWidth=2;
  const n=Math.max(3,Math.floor(len/9));for(let i=0;i<n;i++){const u0=i/n,u1=(i+0.8)/n;const x0=x+Math.sin(a)*len*u0*u0,yy0=y0+len*u0,x1=x+Math.sin(a)*len*u1*u1,yy1=y0+len*u1;
   c.beginPath();if(i%2)c.ellipse((x0+x1)/2,(yy0+yy1)/2,1.4,4.4,0,0,7);else c.ellipse((x0+x1)/2,(yy0+yy1)/2,3.2,4.4,0,0,7);c.stroke()}
  return [x+Math.sin(a)*len,y0+len]}
function stalRow(c,V,y,len,col,seed,per){per=per||46;each(V,per,60,seed,(x,k,R)=>{const l=len*(0.35+R(1)*0.9),w=8+R(2)*16;c.fillStyle=col;c.beginPath();c.moveTo(x-w,y-4);c.lineTo(x-w*0.2,y+l*0.7);c.lineTo(x,y+l);c.lineTo(x+w*0.25,y+l*0.6);c.lineTo(x+w,y-4);c.closePath();c.fill()},0.8)}
function stalagmites(c,V,y,len,col,seed,per){each(V,per,60,seed,(x,k,R)=>{if(R(3)<0.35)return;const l=len*(0.4+R(1)*0.8),w=10+R(2)*16;c.fillStyle=col;c.beginPath();c.moveTo(x-w,y+4);c.lineTo(x-w*0.2,y-l*0.7);c.lineTo(x,y-l);c.lineTo(x+w*0.3,y-l*0.6);c.lineTo(x+w,y+4);c.closePath();c.fill()},0.8)}
function crystals(c,x,y,s,seed,col,colL,n){n=n||5;for(let i=0;i<n;i++){const a=-Math.PI/2+(hh2(seed,i)-0.5)*1.5,l=s*(0.5+hh2(seed,i+9)*0.8),w=s*(0.1+hh2(seed,i+19)*0.1);
  const bx=x+(hh2(seed,i+29)-0.5)*s*0.7,ex=bx+Math.cos(a)*l,ey=y+Math.sin(a)*l,nx=-Math.sin(a)*w,ny=Math.cos(a)*w;
  poly(c,[[bx-nx,y-ny],[bx+nx-nx*0.2,y+ny],[ex+nx*0.4,ey+ny*0.4],[ex,ey]],col);poly(c,[[bx-nx,y-ny],[bx,y],[ex,ey]],colL)}}
/* corruption vein: a jagged polyline; static dark line baked, pulse drawn live */
function veinPts(x,y,len,seed,dir){const pts=[[x,y]];let px=x,py=y;const n=8;for(let i=1;i<=n;i++){px+=dir[0]*len/n+(hh2(seed,i)-0.5)*len*0.18;py+=dir[1]*len/n+(hh2(seed,i+40)-0.5)*len*0.18;pts.push([px,py])}return pts}
function strokePts(c,pts,col,w){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.stroke()}
function veinPulse(c,pts,t,k,col,a){const u=posmod(t*0.35+k*0.37,1),i=Math.floor(u*(pts.length-1)),f=u*(pts.length-1)-i;const p=pts[i],q=pts[i+1]||p;const x=lerp(p[0],q[0],f),y=lerp(p[1],q[1],f);
  glow(c,x,y,16,a,col);for(let j=0;j<pts.length;j+=2)glow(c,pts[j][0],pts[j][1],7,a*0.35*(0.6+0.4*Math.sin(t*2+j+k)),col)}
function tendril(c,x,y,len,t,k,col,tip,down){const d=down?1:-1;c.strokeStyle=col;c.lineCap='round';let px=x,py=y;for(let i=0;i<7;i++){const u=i/7,w=(1-u)*6+1;const nx=x+Math.sin(t*0.9+k+u*3)*len*0.14*u+Math.sin(u*5+k)*8,ny=y+d*len*(u+1/7);
  c.lineWidth=w;c.beginPath();c.moveTo(px,py);c.lineTo(nx,ny);c.stroke();px=nx;py=ny}c.lineCap='butt';if(tip)glow(c,px,py,10,0.6+0.3*Math.sin(t*2+k),tip)}
function shroom(c,x,y,s,stem,cap,gills,k){c.fillStyle=stem;c.beginPath();c.moveTo(x-s*0.08,y);c.quadraticCurveTo(x-s*0.02,y-s*0.5,x-s*0.05,y-s*0.9);c.lineTo(x+s*0.07,y-s*0.9);c.quadraticCurveTo(x+s*0.04,y-s*0.5,x+s*0.1,y);c.closePath();c.fill();
  c.fillStyle=cap;c.beginPath();c.ellipse(x,y-s*0.9,s*0.46,s*0.2,0,Math.PI,0);c.closePath();c.fill();c.fillStyle=gills;c.fillRect(x-s*0.42,y-s*0.9,s*0.84,s*0.04)}
function arch(c,x,y,w,h,col,inner,pointed){c.fillStyle=col;c.fillRect(x-w/2-w*0.14,y-h,w*0.14,h);c.fillRect(x+w/2,y-h,w*0.14,h);c.beginPath();const ty=y-h;
  if(pointed){c.moveTo(x-w/2-w*0.14,ty);c.quadraticCurveTo(x-w/2,ty-w*0.7,x,ty-w*0.9);c.quadraticCurveTo(x+w/2,ty-w*0.7,x+w/2+w*0.14,ty);c.lineTo(x+w/2,ty);c.quadraticCurveTo(x+w*0.38,ty-w*0.5,x,ty-w*0.7);c.quadraticCurveTo(x-w*0.38,ty-w*0.5,x-w/2,ty);c.closePath()}
  else{c.arc(x,ty,w/2+w*0.14,Math.PI,0);c.lineTo(x+w/2,ty);c.arc(x,ty,w/2,0,Math.PI,true);c.closePath()}c.fill();if(inner){c.fillStyle=inner;c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-w/2,ty);if(pointed){c.quadraticCurveTo(x-w*0.38,ty-w*0.5,x,ty-w*0.7);c.quadraticCurveTo(x+w*0.38,ty-w*0.5,x+w/2,ty)}else c.arc(x,ty,w/2,Math.PI,0);c.lineTo(x+w/2,y);c.closePath();c.fill()}}
/* carved dwarf column with capital, rune band, optional cracks + veins */
function column(c,x,yT,yB,w,L,M,S,rune,cor,seed){c.fillStyle=M;c.fillRect(x-w/2,yT,w,yB-yT);c.fillStyle=L;c.fillRect(x-w/2,yT,w*0.38,yB-yT);c.fillStyle=S;c.fillRect(x+w*0.28,yT,w*0.22,yB-yT);
  c.fillStyle=S;c.fillRect(x-w*0.75,yT-12,w*1.5,14);c.fillRect(x-w*0.7,yB-12,w*1.4,12);c.fillStyle=L;c.fillRect(x-w*0.75,yT-12,w*1.5,3);
  if(rune){c.fillStyle=rune;for(let i=0;i<3;i++)c.fillRect(x-w*0.3+i*w*0.25,yT+24,w*0.12,8)}
  if(cor>0.2){c.strokeStyle=S;c.lineWidth=1.6;let px=x+(hh2(seed,1)-0.5)*w*0.5,py=yT+20;c.beginPath();c.moveTo(px,py);for(let i=0;i<6;i++){px+=(hh2(seed,i+3)-0.5)*w*0.5;py+=(yB-yT)*0.12*cor;c.lineTo(px,py)}c.stroke()}}
function dwarfColossus(g,K,cor,seed){/* K: L M S gold eye vein crys */
  const L=K.L,M=K.M,S=K.S;poly(g,[[-140,0],[140,0],[128,-30],[-128,-30]],S);poly(g,[[-120,-30],[120,-30],[110,-56],[-110,-56]],M);
  poly(g,[[-104,-56],[104,-56],[80,-340],[-80,-340]],M);poly(g,[[-104,-56],[0,-56],[0,-340],[-80,-340]],L);
  g.strokeStyle=rgba(S,0.8);g.lineWidth=3;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*26,-60);g.lineTo(i*21,-330);g.stroke()}
  poly(g,[[-92,-330],[92,-330],[92,-306],[-92,-306]],S);g.fillStyle=K.gold;g.fillRect(-20,-334,40,32);
  poly(g,[[-88,-340],[88,-340],[96,-470],[-96,-470]],M);poly(g,[[-88,-340],[0,-340],[0,-470],[-96,-470]],L);
  for(const sx of [-1,1]){g.fillStyle=sx<0?L:M;g.beginPath();g.ellipse(sx*98,-458,40,26,0,0,7);g.fill();g.fillStyle=sx<0?L:S;g.fillRect(sx*120-16,-450,32,130)}
  g.fillStyle=S;g.fillRect(-10,-560,20,500);poly(g,[[-66,-60],[66,-60],[60,-150],[-60,-150]],M);poly(g,[[0,-60],[66,-60],[60,-150],[0,-150]],S);
  g.fillStyle=L;g.beginPath();g.ellipse(-32,-326,24,16,0,0,7);g.fill();g.beginPath();g.ellipse(32,-326,24,16,0,0,7);g.fill();
  poly(g,[[-62,-482],[62,-482],[46,-330],[0,-300],[-46,-330]],mix(L,M,0.3));g.strokeStyle=S;g.lineWidth=3;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*20,-478);g.quadraticCurveTo(i*22+4,-400,i*14,-318);g.stroke()}
  g.fillStyle=K.gold;for(let i=-2;i<=2;i++)g.fillRect(i*17-5,-400,10,6);
  g.fillStyle=L;g.fillRect(-50,-560,100,82);g.fillStyle=M;g.fillRect(0,-560,50,82);g.fillStyle=S;g.fillRect(-46,-536,92,8);g.fillStyle=K.eye;g.fillRect(-36,-526,24,9);g.fillRect(12,-526,24,9);
  poly(g,[[0,-528],[-10,-494],[10,-494]],M);poly(g,[[-58,-560],[58,-560],[48,-600],[28,-588],[14,-626],[0,-594],[-14,-626],[-28,-588],[-48,-600]],M);g.fillStyle=K.gold;g.fillRect(-56,-566,112,8);
  if(cor>0.2){/* cracks */g.strokeStyle=K.S;g.lineWidth=3;for(let j=0;j<Math.round(cor*6);j++){let px=-80+hh2(seed,j)*160,py=-560+hh2(seed,j+7)*200;g.beginPath();g.moveTo(px,py);for(let i=0;i<7;i++){px+=(hh2(seed,j*9+i)-0.5)*40;py+=40+hh2(seed,j*5+i)*30;g.lineTo(px,py)}g.stroke()}
    g.strokeStyle=rgba(K.vein,0.55*cor);g.lineWidth=2;for(let j=0;j<Math.round(cor*5);j++){let px=-90+hh2(seed,j+50)*180,py=-60;g.beginPath();g.moveTo(px,py);for(let i=0;i<8;i++){px+=(hh2(seed,j*3+i+60)-0.5)*36;py-=38+hh2(seed,j+i)*20;g.lineTo(px,py)}g.stroke()}}
  if(cor>0.5){/* crystal fused: crystals bursting out of shoulders and chest */
    crystals(g,-104,-440,90*cor,seed+1,K.crys,mix(K.crys,'#ffffff',0.35),6);crystals(g,96,-420,110*cor,seed+2,K.crys,mix(K.crys,'#ffffff',0.35),7);crystals(g,10,-250,80*cor,seed+3,K.crys,mix(K.crys,'#ffffff',0.35),5);crystals(g,-60,-40,70*cor,seed+4,K.crys,mix(K.crys,'#ffffff',0.3),5)}}
function sealRing(c,x,y,r,ang,col,colS,runeCol){c.strokeStyle=colS;c.lineWidth=r*0.16;c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.strokeStyle=col;c.lineWidth=r*0.06;c.beginPath();c.arc(x,y,r*1.06,0,7);c.stroke();c.beginPath();c.arc(x,y,r*0.86,0,7);c.stroke();
  c.fillStyle=runeCol;for(let i=0;i<12;i++){const a=ang+i*Math.PI/6;c.save();c.translate(x+Math.cos(a)*r*0.96,y+Math.sin(a)*r*0.96);c.rotate(a+Math.PI/2);c.fillRect(-r*0.03,-r*0.05,r*0.06,r*0.1);c.restore()}
  c.strokeStyle=col;c.lineWidth=2;for(let i=0;i<3;i++){const a=-ang*0.6+i*2.094;c.beginPath();c.moveTo(x+Math.cos(a)*r*0.2,y+Math.sin(a)*r*0.2);c.lineTo(x+Math.cos(a)*r*0.8,y+Math.sin(a)*r*0.8);c.stroke()}}
function prisonBlock(c,x,y,w,h,col,colL,bars,glowCol){c.fillStyle=col;c.fillRect(x-w/2,y,w,h);c.fillStyle=colL;c.fillRect(x-w/2,y,w,4);c.fillRect(x-w/2,y+h-4,w,4);c.fillStyle=bars;c.fillRect(x-w*0.32,y+h*0.25,w*0.64,h*0.5);
  c.fillStyle=col;for(let i=0;i<4;i++)c.fillRect(x-w*0.3+i*w*0.18,y+h*0.25,w*0.05,h*0.5)}
function waterfall(c,x,y0,y1,w,t,col,colL,k){const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,rgba(col,0.9));g.addColorStop(1,rgba(col,0.35));c.fillStyle=g;c.fillRect(x-w/2,y0,w,y1-y0);
  c.fillStyle=rgba(colL,0.55);for(let i=0;i<Math.max(2,w/5);i++){const u=posmod(t*1.6+hh2(k,i),1),xx=x-w/2+((i*5.3)%w);c.fillRect(xx,y0+u*(y1-y0-14),1.6,14)}
  c.fillStyle=rgba(colL,0.4);for(let i=0;i<4;i++){const u=posmod(t*0.9+i/4,1);c.beginPath();c.ellipse(x+(i-1.5)*w*0.3,y1-2-u*6,w*0.22*(0.5+u),3,0,0,7);c.fill()}}
function drips(c,V,yTop,yBot,t,seed,col,per,splash){each(V,per,10,seed,(x,k,R)=>{const sp=0.5+R(1)*0.7,u=posmod(t*sp+R(2),1),y=yTop+R(3)*30;const yy=lerp(y,yBot,u*u);
  if(u<0.92){c.fillStyle=col;c.fillRect(x,yy,1.6,4+u*5)}else if(splash){const v=(u-0.92)/0.08;c.strokeStyle=rgba(splash,0.6*(1-v));c.lineWidth=1;c.beginPath();c.ellipse(x,yBot,3+v*9,1+v*2,0,0,7);c.stroke()}},0.9)}
function motes(c,n,seed,t,camX,D,par,col,a,size,vy,vx,glowR){for(let i=0;i<n;i++){const x=posmod(hh2(i,seed)*1160-camX*par*Z+Math.sin(t*0.6+i)*14+t*(vx||0),1160)-100,y=posmod(hh2(i,seed+1)*700+t*(vy||0)*(0.6+hh2(i,seed+2)*0.8)-D*par*Z,700)-80;
  const tw=0.6+0.4*Math.sin(t*(1.5+hh2(i,seed+3)*2)+i);if(glowR)glow(c,x,y,glowR,a*tw*0.6,col);c.fillStyle=rgba(col,a*tw);const s=size*(0.6+hh2(i,seed+4)*0.8);c.fillRect(x-s/2,y-s/2,s,s)}}
/* far rock wall columns (cave maps) */
function rockWallCols(c,V,per,seed,top0,col,colL,colD,yb){each(V,per,per,seed,(x,k,R)=>{const w=per*0.6+R(1)*per*0.45,top=top0+R(2)*90;c.fillStyle=k%2?col:mix(col,colL,0.45);c.beginPath();c.moveTo(x-w/2,yb);
  for(let y=yb;y>top;y-=26)c.lineTo(x-w/2+(hh2(k,y|0)-0.5)*12,y);c.lineTo(x-w*0.2,top-24);c.lineTo(x+w*0.25,top-10);for(let y=top;y<yb;y+=26)c.lineTo(x+w/2+(hh2(k+9,y|0)-0.5)*12,y);c.closePath();c.fill();
  c.strokeStyle=rgba(colD,0.6);c.lineWidth=1.5;for(let y=top+20;y<yb-10;y+=17+R(3)*8){c.beginPath();c.moveTo(x-w/2+3,y);c.lineTo(x+w/2-3,y+(R(4)-0.5)*6);c.stroke()}},0.3)}
/* seal-ring split: the circles are rotation-symmetric, so they are baked with the layer; only runes + spokes turn live */
function ringStatic(c,x,y,r,col,colS){c.strokeStyle=colS;c.lineWidth=r*0.16;c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.strokeStyle=col;c.lineWidth=r*0.06;c.beginPath();c.arc(x,y,r*1.06,0,7);c.stroke();c.beginPath();c.arc(x,y,r*0.86,0,7);c.stroke()}
function ringDyn(c,x,y,r,ang,col,runeCol){c.fillStyle=runeCol;const w=r*0.06,h=r*0.1;for(let i=0;i<12;i++){const a=ang+i*Math.PI/6,ca=Math.cos(a),sa=Math.sin(a),px=x+ca*r*0.96,py=y+sa*r*0.96;
  c.beginPath();c.moveTo(px-sa*w/2-ca*h/2,py+ca*w/2-sa*h/2);c.lineTo(px+sa*w/2-ca*h/2,py-ca*w/2-sa*h/2);c.lineTo(px+sa*w/2+ca*h/2,py-ca*w/2+sa*h/2);c.lineTo(px-sa*w/2+ca*h/2,py+ca*w/2+sa*h/2);c.fill()}
  c.strokeStyle=col;c.lineWidth=2;c.beginPath();for(let i=0;i<3;i++){const a=-ang*0.6+i*2.094;c.moveTo(x+Math.cos(a)*r*0.2,y+Math.sin(a)*r*0.2);c.lineTo(x+Math.cos(a)*r*0.8,y+Math.sin(a)*r*0.8)}c.stroke()}

/* ---------------- layer + map registry ---------------- */
const MAPS=[];
const mk=(id,name,sx,sy,o)=>Object.assign({id,name,sx,sy,on:true,grp:'Back'},o||{});
function addMap(M){M.i=MAPS.length;MAPS.push(M);return M}

function exitSign(c,x,y,txt,col,t,dir){c.save();plaque(c,x,y,txt,col);c.restore();if(dir==='down')chevrons(c,x,y+26,1,t,col);else if(dir==='up')chevrons(c,x,y+46,-1,t,col);else if(dir==='right')chevH(c,x-12,y+34,1,t,col);else if(dir==='left')chevH(c,x+12,y+34,-1,t,col)}
/* ======================= MAP 1 · Ironspine Foothills & Mine Mouth (outdoor alpine twilight · baseline) ======================= */
function buildMap1(){
const C={skyTop:'#24365f',skyMid:'#5c6194',skyLow:'#c48c8a',skyHor:'#f1c095',star:'#fff6e6',moon:'#fdf3dc',cloud:'#e9b4a4',cloudD:'#8f80aa',
 peakBack:'#a9b0cd',peakBackS:'#828aaf',peakFront:'#8f97bb',peakFrontS:'#686f99',snow:'#f2f4fa',snowS:'#c4cae1',
 mass:'#7c83a8',massS:'#5d638b',face:'#9095b4',faceS:'#686d92',haze:'#d4bfcc',hall:'#6f7297',hallS:'#575b82',win:'#ffcf7a',
 ridge:'#465374',ridgeD:'#37425f',wood:'#6e4c34',woodD:'#3f2a1d',iron:'#50546a',field:'#d5daec',fieldD:'#9ba3c1',rail:'#4b4a5a',
 relic:'#727999',relicS:'#555b7c',rune:'#ffd27a',pine:'#2f3b57',bank:'#4f5977',bankS:'#3d4664',fg:'#161c2b',lamp:'#ffc868',fire:'#ffb050'};
const P={dwarf:'#2c2e40',dwarfD:'#1e2030',beard:'#8a7a70',tool:'#3a3440',ore:'#8a8090',crys:'#a48ce8',vein:'#b88cff',lamp:'#ffc868',
 floorTop:'#dfe4f0',floorLip:'#eef1f8',floor:'#9ea6c0',floorD:'#646c8e',gate:'#7a8098',gateS:'#555b74',gateD:'#24263a',bossFire:'#ffc060'};
const M=({short:'1 Foothills',tone:0.83,name:'Map 1/5 · Ironspine Foothills & Mine Mouth (outdoor, surface)',L:5400,spawn:300,exitX:5220,base:C.skyHor,haze:'#b4b0cc',P,cor:0.05,
 note:'Baseline palette: alpine twilight, warm lanterns, snow. Dwarves at work on the rails and in the cabins. Only a hairline violet vein (on one rune stone) so far. The dwarf-king face of the Great Mine Mouth sits on the mountain (colossal, far) and again as the real exit portal at x 5220 (stairs DOWN to the Smeltery). Pine boughs and snowy rocks pass OVER the hero at x1.25 and fade while you are behind them.'});
function peakF(x,base,amp,s){return base-amp*(Math.pow(tri(x/430+s),1.5)*0.62+Math.pow(tri(x/170+s*1.7),1.2)*0.28+tri(x/53+s*2.3)*0.10)}
function range(c,V,base,amp,s,col,colS,snowLine,snow,snowS,step){const f=x=>peakF(x,base,amp,s),x0=Math.floor((V.x0-12)/step)*step;
  ridgeFill(c,V,f,col,step);c.save();ridgeFill(c,V,f,null,step);c.clip();
  c.fillStyle=colS;for(let x=x0;x<=V.x1+12;x+=step){if(f(x+step)>f(x)+0.15)c.fillRect(x,f(x)-2,step+0.7,V.y1-f(x)+40)}
  const sl=x=>base-amp*snowLine+10*Math.sin(x*0.09+s*9)+7*Math.sin(x*0.23+s)+(hh2(x|0,(s*99)|0)-0.5)*9;
  c.beginPath();c.moveTo(x0,V.y0-60);for(let x=x0;x<=V.x1+12+step;x+=step)c.lineTo(x,sl(x));c.lineTo(V.x1+12+step,V.y0-60);c.closePath();c.fillStyle=snow;c.fill();
  c.fillStyle=snowS;for(let x=x0;x<=V.x1+12;x+=step){if(f(x+step)>f(x)+0.15){const y=f(x),yy=sl(x);if(yy>y)c.fillRect(x,y-2,step+0.7,yy-y+3)}}c.restore()}
/* colossal landmark: the Ironspine massif with the Great Mine Mouth carved as a dwarf-king face (approved bg v2 art) */
function massif(){return spr('m1massif'+HZ.d,1140,760,570,560,g=>{
  const pts=[[-570,0],[-480,-120],[-410,-175],[-340,-262],[-262,-300],[-196,-392],[-124,-452],[-58,-476],[0,-462],[70,-436],[146,-384],[214,-334],[300,-302],[384,-214],[466,-118],[570,0],[570,200],[-570,200]];
  poly(g,pts,qq(C.mass));g.save();poly(g,pts);g.clip();poly(g,[[-58,-476],[0,-462],[70,-436],[146,-384],[214,-334],[300,-302],[384,-214],[466,-118],[570,0],[570,200],[40,200],[-10,-200]],qq(C.massS));
  for(let i=0;i<26;i++){const x=-520+i*41,y=-120-hh2(i,3)*260;g.strokeStyle=rgba(qq('#3d4266'),0.35);g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+18+hh2(i,4)*30,y+90+hh2(i,5)*120);g.stroke()}
  g.fillStyle=qq(C.snow);g.beginPath();g.moveTo(-262,-300);g.lineTo(-196,-392);g.lineTo(-124,-452);g.lineTo(-58,-476);g.lineTo(0,-462);g.lineTo(70,-436);g.lineTo(146,-384);g.lineTo(214,-334);
  for(let x=214;x>=-262;x-=16)g.lineTo(x,-330-60*Math.max(0,1-Math.abs(x+20)/260)+hh2(x|0,7)*22);g.closePath();g.fill();
  g.fillStyle=qq(C.snowS);g.beginPath();g.moveTo(0,-462);g.lineTo(70,-436);g.lineTo(146,-384);g.lineTo(214,-334);g.lineTo(150,-340);g.lineTo(60,-390);g.closePath();g.fill();g.restore();
  const fc=qq(C.face),fs=qq(C.faceS),dk=qq('#3a3d5e');
  poly(g,[[-132,-338],[132,-338],[100,-384],[60,-372],[0,-404],[-60,-372],[-100,-384]],fc);poly(g,[[0,-404],[60,-372],[100,-384],[132,-338],[0,-338]],fs);
  g.fillStyle=rgba(qq('#e8c27a'),0.55);for(let i=-5;i<=5;i++)g.fillRect(i*20-3,-356,6,8);
  poly(g,[[-118,-338],[118,-338],[110,-200],[-110,-200]],fc);poly(g,[[0,-338],[118,-338],[110,-200],[0,-200]],fs);
  g.fillStyle=dk;g.fillRect(-100,-292,200,12);g.fillStyle=qq(C.snow);g.fillRect(-104,-296,208,4);
  g.fillStyle=qq('#1d1c30');g.beginPath();g.ellipse(-46,-262,20,9,0,0,7);g.fill();g.beginPath();g.ellipse(46,-262,20,9,0,0,7);g.fill();
  poly(g,[[0,-284],[-17,-222],[17,-222]],fs);poly(g,[[0,-284],[-17,-222],[0,-222]],fc);
  g.fillStyle=fs;g.beginPath();g.moveTo(0,-214);g.quadraticCurveTo(-60,-226,-96,-188);g.quadraticCurveTo(-50,-200,0,-200);g.quadraticCurveTo(50,-200,96,-188);g.quadraticCurveTo(60,-226,0,-214);g.fill();
  g.fillStyle=qq(C.snow);g.fillRect(-70,-216,140,3);
  poly(g,[[-112,-204],[112,-204],[150,-60],[118,0],[-118,0],[-150,-60]],fc);poly(g,[[0,-204],[112,-204],[150,-60],[118,0],[0,0]],fs);
  g.strokeStyle=dk;g.lineWidth=3;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(i*24,-200);g.quadraticCurveTo(i*30+6,-110,i*30,-6);g.stroke()}
  g.fillStyle=rgba(qq('#e8c27a'),0.45);for(let i=-4;i<=4;i++)for(const y of [-150,-96]){g.fillRect(i*27-5,y,10,5)}
  for(const sx of [-1,1]){const x=sx*190;g.fillStyle=sx<0?fc:fs;g.fillRect(x-18,-232,36,232);g.fillStyle=dk;g.fillRect(x-24,-242,48,12);g.fillRect(x-24,-10,48,10);
    g.fillStyle=qq(C.snow);g.fillRect(x-24,-246,48,4);g.strokeStyle=rgba(dk,0.6);g.lineWidth=2;for(let y=-210;y<-20;y+=34){g.beginPath();g.moveTo(x-18,y);g.lineTo(x+18,y);g.stroke()}}
  g.fillStyle=dk;g.beginPath();g.moveTo(-66,0);g.lineTo(-66,-82);g.arc(0,-82,66,Math.PI,0);g.lineTo(66,0);g.closePath();g.fill();
  const mg=g.createLinearGradient(0,-140,0,0);mg.addColorStop(0,qq('#2a1c18'));mg.addColorStop(1,qq('#a8602a'));g.fillStyle=mg;g.beginPath();g.moveTo(-54,0);g.lineTo(-54,-82);g.arc(0,-82,54,Math.PI,0);g.lineTo(54,0);g.closePath();g.fill();
  g.fillStyle=rgba(qq('#2a1c18'),0.7);for(let i=0;i<6;i++)g.fillRect(-54+i*4,-18+i*3,108-i*8,2);g.fillStyle=qq(C.snow);g.beginPath();g.ellipse(0,-150,74,6,0,0,7);g.fill()})}
const fMid=x=>86+5*nz(x,4)-14*Math.pow(tri(x/520+0.4),2),fWork=x=>100+3*nz(x,7),fRel=x=>116+4*nz(x,11),fBank=x=>108+7*nz(x*1.3,13)+5*Math.sin(x*0.05),fHall=x=>70-30*Math.max(0,nz(x*0.6,3))-52*Math.pow(tri(x/640+0.2),5);
function bough(c,x,y,len,dir,t,k,R){const sw=Math.sin(t*0.9+k)*3,x0=x-dir*len*0.7,y0=y-80,x1=x+dir*len*0.45,y1=y+46+sw,cx=x,cy=y+6;
  const Pq=u=>[(1-u)*(1-u)*x0+2*(1-u)*u*cx+u*u*x1,(1-u)*(1-u)*y0+2*(1-u)*u*cy+u*u*y1];
  c.strokeStyle=C.fg;c.lineCap='round';c.lineWidth=7;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);c.stroke();c.lineCap='butt';
  c.fillStyle=C.fg;for(let i=3;i<=16;i++){const u=i/16,[px,py]=Pq(u),Lq=(18+R(10+i)*16)*(1.1-u*0.4);
    c.beginPath();for(let n=-4;n<=4;n++){const a=Math.PI/2+n*0.22+dir*0.35,ex=px+Math.cos(a)*Lq*0.7,ey=py+Math.sin(a)*Lq;c.moveTo(px,py);c.lineTo(ex-1.6,ey);c.lineTo(ex+1.6,ey);c.closePath()}c.fill()}
  c.strokeStyle=rgba('#d6dcee',0.85);c.lineWidth=2.4;c.beginPath();for(let i=4;i<=15;i++){const [px,py]=Pq(i/16);if(i===4)c.moveTo(px,py-3);else c.lineTo(px,py-3)}c.stroke()}

/* NEXT-AREA CUE (v2, approved by Magaiver Dec 6): drawn in layer 5 (mid ridge, x0.20), so the room keeps 12 layers.
   Room 1's exit leads DOWN to "Stage 2/8 · Depth -120m · Great Smeltery & Liftworks". The furnaces are inside the
   mountain, so from outside you see what breaks out of its flank: brick smelter stacks with ember tips and smoke,
   the furnace-hall front with glowing arched mouths, and the lift headframe with a moving cage.
   Placement: CUE_X puts the whole works to the RIGHT of the far dwarf-king face (layer 3) in the end view
   (camera at the exit), so the face stays visible; the cue starts rising on the right in the second half of the room. */
const CUE_X=1256;
const nearCue=x=>x>CUE_X-250&&x<CUE_X+480;
const CUE_CH=[[14,250,20],[64,300,26],[148,322,28],[202,262,22]];
function smelteryCue(c,V){if(V.x1<CUE_X-260||V.x0>CUE_X+480)return;const X=CUE_X,B=fMid(X)+6;
  /* mountain shoulder the works are cut into (kept low on the left so it does not climb over the face) */
  poly(c,[[X-200,B+4],[X-120,B-60],[X-30,B-110],[X+80,B-150],[X+190,B-160],[X+290,B-130],[X+380,B-80],[X+460,B+4]],qq('#4a4a66'));
  poly(c,[[X+190,B-160],[X+290,B-130],[X+380,B-80],[X+460,B+4],[X+200,B+4]],qq('#3e3d58'));
  c.fillStyle=qq('#dfe4f2');c.beginPath();c.moveTo(X-30,B-110);c.lineTo(X+80,B-150);c.lineTo(X+190,B-160);c.lineTo(X+290,B-130);for(let x=X+290;x>=X-30;x-=20)c.lineTo(x,B-118-24*Math.max(0,1-Math.abs(x-X-150)/170)+hh2(x|0,9)*8);c.closePath();c.fill();
  /* smelter stacks (behind the hall) */
  for(const [dx,h,w] of CUE_CH){const x=X+dx,top=B-h;c.fillStyle=qq('#5b4f5c');c.fillRect(x-w/2,top,w,h);c.fillStyle=qq('#463c4a');c.fillRect(x,top,w/2,h);
    c.fillStyle=qq('#2c2630');for(let y=top+18;y<B-60;y+=26)c.fillRect(x-w/2-2,y,w+4,3);
    c.fillStyle=qq('#3a3240');c.fillRect(x-w/2-5,top-8,w+10,10);c.fillStyle=qq('#eef1f8');c.fillRect(x-w/2-5,top-10,w+10,3)}
  /* furnace hall front: stone block, snowy pitched roof, buttresses, arched furnace mouths, rune band, dwarf-face keystone */
  const hx0=X-40,hx1=X+250,hm=(hx0+hx1)/2,ht=B-112;poly(c,[[hx0-16,ht+4],[hm,ht-38],[hx1+16,ht+4]],qq('#5d6280'));
  c.fillStyle=qq('#eef1f8');c.beginPath();c.moveTo(hx0-16,ht+4);c.lineTo(hm,ht-38);c.lineTo(hx1+16,ht+4);c.lineTo(hx1,ht);c.lineTo(hm,ht-30);c.lineTo(hx0,ht);c.closePath();c.fill();
  c.fillStyle=qq('#6a6d8c');c.fillRect(hx0,ht,hx1-hx0,B-ht);c.fillStyle=qq('#565975');c.fillRect(hm,ht,hx1-hm,B-ht);
  c.strokeStyle=rgba(qq('#3a3d5e'),0.7);c.lineWidth=1.5;for(let y=ht+14;y<B;y+=14){c.beginPath();c.moveTo(hx0,y);c.lineTo(hx1,y);c.stroke()}
  const bays=4,bw=(hx1-hx0)/bays;for(let i=0;i<=bays;i++){const x=hx0+i*bw;c.fillStyle=qq('#4a4d6a');c.fillRect(x-6,ht-4,12,B-ht+4)}
  for(let i=0;i<bays;i++){const x=hx0+(i+0.5)*bw;c.fillStyle=qq('#1d1622');c.beginPath();c.moveTo(x-15,B);c.lineTo(x-15,B-38);c.arc(x,B-38,15,Math.PI,0);c.lineTo(x+15,B);c.closePath();c.fill()}
  c.fillStyle=qq('#3a3d5e');c.fillRect(hx0,ht+6,hx1-hx0,6);c.fillStyle=qq('#7a7f99');c.beginPath();c.arc(hm,ht-6,15,0,7);c.fill();c.fillStyle=qq('#2a2840');c.fillRect(hm-7,ht-11,5,4);c.fillRect(hm+2,ht-11,5,4);c.fillRect(hm-6,ht-2,12,3);
  /* liftworks headframe at the right */
  const lx=X+330,lt=B-250;c.strokeStyle=qq('#2d2a36');c.lineWidth=5;c.beginPath();c.moveTo(lx-34,B);c.lineTo(lx-6,lt);c.moveTo(lx+34,B);c.lineTo(lx+6,lt);for(let y=B-40;y>lt+20;y-=40){const f=(B-y)/(B-lt),hw=34-28*f;c.moveTo(lx-hw,y);c.lineTo(lx+hw,y-40)}c.stroke();
  c.fillStyle=qq('#3a3440');c.fillRect(lx-20,lt-14,40,16);c.strokeStyle=qq('#22202c');c.lineWidth=1.2;c.beginPath();c.moveTo(lx,lt);c.lineTo(lx,B);c.stroke();
  /* ore rail climbing from the works floor into the hall */
  c.strokeStyle=qq('#2d2a36');c.lineWidth=3;c.beginPath();c.moveTo(X-250,B+2);c.lineTo(hx0+10,B-6);c.stroke();for(let x=X-240;x<hx0;x+=14){c.fillStyle=qq('#3a3440');c.fillRect(x,B-4-((x-(X-250))/(hx0-X+250))*6,3,6)}}
function smelteryCueAnim(c,V,t){if(V.x1<CUE_X-300||V.x0>CUE_X+520)return;const X=CUE_X,B=fMid(X)+6,hx0=X-40,hx1=X+250,ht=B-112,bw=(hx1-hx0)/4;
  const f=0.75+0.15*Math.sin(t*2.1)+0.1*Math.sin(t*6.3);
  for(let i=0;i<4;i++){const x=hx0+(i+0.5)*bw,ff=f*(0.85+0.15*Math.sin(t*3+i));c.globalAlpha=ff;c.fillStyle=qq(i%2?'#e88a3a':'#ffa24a');c.beginPath();c.moveTo(x-11,B);c.lineTo(x-11,B-38);c.arc(x,B-38,11,Math.PI,0);c.lineTo(x+11,B);c.closePath();c.fill();
    c.fillStyle=qq('#ffe0a0');c.fillRect(x-11,B-10,22,10);c.globalAlpha=1;glow(c,x,B-22,30,0.55*ff,qq('#ff9a40'))}
  for(let j=0;j<CUE_CH.length;j++){const [dx,h,w]=CUE_CH[j],x=X+dx,top=B-h-10;glow(c,x,top,w*1.6,0.55*f,qq('#ffb060'));smoke(c,x,top-4,t,j+11,qq('#cfc6d8'),0.42,w*0.7,150,34);
    for(let i=0;i<2;i++){const u=posmod(t*0.6+i/2+j*0.21,1);c.fillStyle=rgba(qq('#ffd08a'),0.9*(1-u));c.fillRect(x+Math.sin(u*9+i+j)*8,top-u*70,1.6,1.6)}}
  const lx=X+330,lt=B-250,u=0.5+0.5*Math.sin(t*0.5),cy=lt+30+u*(B-lt-70);c.fillStyle=qq('#3c3644');c.fillRect(lx-9,cy,18,22);c.fillStyle=rgba(qq('#ffcf7a'),0.8);c.fillRect(lx-4,cy+6,8,7);
  c.save();c.translate(lx,lt-6);c.rotate(t*1.2);c.strokeStyle=qq('#2d2a36');c.lineWidth=2.5;c.beginPath();c.arc(0,0,16,0,7);for(let i=0;i<6;i++){c.moveTo(0,0);c.lineTo(Math.cos(i*1.047)*16,Math.sin(i*1.047)*16)}c.stroke();c.restore();
  for(let i=0;i<6;i++){const x=hx0+20+i*46;c.fillStyle=rgba(qq('#ffcf7a'),0.75+0.25*Math.sin(t*3+i));c.fillRect(x,ht+22,6,9)}
  /* two ore carts riding the rail up into the hall */
  for(let i=0;i<2;i++){const u2=posmod(t*0.05+i*0.5,1),x=X-250+u2*(hx0+10-X+250),y=B-u2*8;cartBox(c,x,y,9,qq('#4e4552'),qq('#7a6f80'),null)}}
M.layers=[
 mk('sky','Sky: gradient, moon, twinkling stars, drifting clouds',0,0.01,{screen:1,
  stat:c=>{const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,C.skyTop);g.addColorStop(0.42,C.skyMid);g.addColorStop(0.72,C.skyLow);g.addColorStop(0.92,C.skyHor);c.fillStyle=g;c.fillRect(0,0,VW,VH)},
  anim:(c,V,t)=>{const oy=-V.D*0.01*Z,ox=-V.camX*0.004*Z;
   for(let i=0;i<80;i++){const x=posmod(hh2(i,1)*1100+ox,1100)-70,y=hh2(i,2)*240+oy,tw=0.5+0.5*Math.sin(t*(1+hh2(i,3)*2)+i),big=hh2(i,4)<0.12;c.fillStyle=rgba(C.star,(0.2+0.65*tw)*Math.max(0,1-y/270));c.fillRect(x,y,big?2:1.2,big?2:1.2)}
   const mx=742+ox*2,my=88+oy;glow(c,mx,my,95,0.32,'#fff0d8');c.fillStyle=C.moon;c.beginPath();c.arc(mx,my,21,0,7);c.fill();c.fillStyle=rgba('#c9c3d8',0.5);c.beginPath();c.arc(mx-6,my-4,5,0,7);c.fill();
   for(let i=0;i<10;i++){const w=170+hh2(i,7)*280,x=posmod(hh2(i,5)*1700+t*(4+hh2(i,6)*7)+ox*3,1700)-330,y=140+hh2(i,8)*160+oy*1.5;c.fillStyle=rgba(i%3?C.cloud:C.cloudD,0.2+0.16*hh2(i,9));c.beginPath();c.ellipse(x,y,w/2,4+hh2(i,10)*6,0,0,7);c.fill();c.beginPath();c.ellipse(x+w*0.14,y-5,w*0.3,3.5,0,0,7);c.fill()}}}),
 Object.assign(mk('peaks','Far snowy peaks (2 ranges + haze)',0.03,0.03,{stat:(c,V)=>{range(c,V,70,310,0.3,qq(C.peakBack),qq(C.peakBackS),0.52,qq(C.snow),qq(C.snowS),5);bandGrad(c,V,-60,130,qq(C.haze),0,0.35,0.6);
   range(c,V,108,190,0.77,qq(C.peakFront),qq(C.peakFrontS),0.6,qq('#e6e9f4'),qq('#b3b9d3'),5);bandGrad(c,V,40,160,qq(C.haze),0,0.3,0.55)}}),{ctop:-260,cbot:300}),
 Object.assign(mk('landmark','Colossal landmark: Ironspine massif, dwarf-king face, Great Mine Mouth (glowing, smoking vents)',0.06,0.06,{hz:0.28,
  stat:(c,V)=>{drawSpr(c,massif(),330,62,0.62);fillDown(c,V,62+124,qq(C.massS))},
  anim:(c,V,t)=>{const X=330,B=62,K=0.62,fl=0.75+0.15*Math.sin(t*2.3)+0.1*Math.sin(t*7.1);glow(c,X,B-26,70,0.45*fl,qq('#ffb060'));glow(c,X,B-14,30,0.5*fl,qq('#ffe0a0'));
   const ey=0.5+0.5*Math.sin(t*0.9);glow(c,X-46*K,B-262*K,14,0.25+0.25*ey,qq('#ffcf7a'));glow(c,X+46*K,B-262*K,14,0.25+0.25*ey,qq('#ffcf7a'));
   for(const [vx,vy,sd] of [[-300,-250,1],[262,-282,2],[424,-160,3],[-430,-150,4]])smoke(c,X+vx*K,B+vy*K,t,sd,qq('#d9d2e2'),0.3,8,100,22)}}),{ctop:-330,cbot:300}),
 Object.assign(mk('haze','Horizon haze (drifting)',0.09,0.09,{stat:(c,V)=>bandGrad(c,V,10,170,qq(C.haze),0,0.42,0.1),anim:(c,V,t)=>{fogBand(c,V,100,130,'#e2d4dc',0.5,7,t,1);fogBand(c,V,60,90,'#cbbfd6',0.3,-4,t,2)}}),{ctop:0,cbot:175}),
 Object.assign(mk('mid','Mid ridge: pines, headframes with turning wheels, moving cable buckets + NEXT-AREA CUE: Great Smeltery stacks, furnace hall and liftworks on the mountain flank ahead',0.2,0.2,{hz:0.2,
  stat:(c,V)=>{ridgeFill(c,V,fMid,qq(C.ridge),6);each(V,21,40,61,(x,k,R)=>{pine(c,x,fMid(x)+5,22+R(1)*34,qq(C.ridgeD),rgba(qq('#c8cee4'),0.55))},0.6);
   smelteryCue(c,V);
   const per=760;for(let k=Math.floor((V.x0-500)/per);k<=Math.ceil((V.x1+500)/per);k++){const x=k*per+200,y=fMid(x)-122,base=fMid(x)+4;if(nearCue(x)||nearCue((k+1)*per+200))continue;c.strokeStyle=qq('#2d2a36');c.lineWidth=4;c.beginPath();c.moveTo(x-38,base);c.lineTo(x,y);c.lineTo(x+38,base);c.moveTo(x-26,base-50);c.lineTo(x+26,base-50);c.moveTo(x-14,base-100);c.lineTo(x+14,base-100);c.stroke();
    c.fillStyle=qq(C.woodD);c.fillRect(x+30,base-26,40,26);poly(c,[[x+26,base-26],[x+50,base-40],[x+74,base-26]],qq('#d8dcea'));const x2=(k+1)*per+200,y2=fMid(x2)-122;c.strokeStyle=rgba(qq('#22202c'),0.8);c.lineWidth=1.3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+x2)/2,y+46,x2,y2);c.stroke()}},
  anim:(c,V,t)=>{smelteryCueAnim(c,V,t);const per=760;for(let k=Math.floor((V.x0-500)/per);k<=Math.ceil((V.x1+500)/per);k++){const x=k*per+200,y=fMid(x)-122,base=fMid(x)+4;if(nearCue(x)||nearCue((k+1)*per+200))continue;c.save();c.translate(x,y);c.rotate(t*0.8);c.strokeStyle=qq('#2d2a36');c.lineWidth=2.5;c.beginPath();c.arc(0,0,13,0,7);for(let i=0;i<4;i++){c.moveTo(0,0);c.lineTo(Math.cos(i*1.57)*13,Math.sin(i*1.57)*13)}c.stroke();c.restore();
    c.fillStyle=rgba(qq(C.win),0.8+0.2*Math.sin(t*4+k));c.fillRect(x+44,base-18,7,8);const x2=(k+1)*per+200,y2=fMid(x2)-122;
    for(let j=0;j<3;j++){const u=posmod(t*0.045+j/3+k*0.13,1),bx=(1-u)*(1-u)*x+2*(1-u)*u*(x+x2)/2+u*u*x2,by=(1-u)*(1-u)*y+2*(1-u)*u*(y+46)+u*u*y2;c.strokeStyle=qq('#22202c');c.lineWidth=1;c.beginPath();c.moveTo(bx,by);c.lineTo(bx,by+8);c.stroke();c.fillStyle=qq('#3c3644');c.fillRect(bx-5,by+8,10,7)}}}}),{ctop:-300,cbot:300}),
 Object.assign(mk('works','Working floor: rails, caravan cabins with chimney smoke, rolling carts, dwarf miners at work',0.32,0.32,{hz:0.1,
  stat:(c,V)=>{const g=c.createLinearGradient(0,96,0,280);g.addColorStop(0,qq(C.field));g.addColorStop(1,qq(C.fieldD));ridgeFill(c,V,fWork,null,8);c.fillStyle=g;c.fill();
   c.fillStyle=rgba(qq('#6d6880'),0.6);for(let x=Math.floor(V.x0/9)*9;x<V.x1+9;x+=9)c.fillRect(x,111,5,7);c.fillStyle=qq(C.rail);c.fillRect(V.x0-12,112,V.x1-V.x0+24,1.6);c.fillRect(V.x0-12,117,V.x1-V.x0+24,1.6);
   each(V,640,140,71,(x,k,R)=>{if(R(1)<0.3)return;const w=60+R(2)*30,h=30+R(3)*10,y=fWork(x)+2;c.fillStyle=qq(C.wood);c.fillRect(x-w/2,y-h,w,h);c.fillStyle=rgba(qq(C.woodD),0.6);for(let yy=y-h+5;yy<y;yy+=6)c.fillRect(x-w/2,yy,w,1.5);
    poly(c,[[x-w/2-8,y-h+2],[x,y-h-24],[x+w/2+8,y-h+2]],qq('#eef1f8'));poly(c,[[x,y-h-24],[x+w/2+8,y-h+2],[x,y-h+2]],qq('#c7cde2'));c.fillStyle=qq(C.woodD);c.fillRect(x+w*0.22,y-h-26,7,16)});
   each(V,520,100,74,(x,k,R)=>{if(R(1)<0.4)return;const y=fWork(x)+3;c.fillStyle=qq('#5a5464');for(let i=0;i<5;i++){c.beginPath();c.arc(x+(i-2)*9,y-4-(i%2)*5,6,0,7);c.fill()}c.fillStyle=qq(C.woodD);c.fillRect(x+30,y-16,14,16);c.fillRect(x+46,y-12,12,12)})},
  anim:(c,V,t)=>{each(V,640,140,71,(x,k,R)=>{if(R(1)<0.3)return;const w=60+R(2)*30,h=30+R(3)*10,y=fWork(x)+2,fl=0.8+0.2*Math.sin(t*5+k);c.fillStyle=rgba(qq(C.win),fl);c.fillRect(x-w*0.3,y-h*0.6,8,8);c.fillRect(x+w*0.1,y-h*0.6,8,8);glow(c,x,y-h*0.45,32,0.28*fl,qq(C.lamp));smoke(c,x+w*0.22+3,y-h-28,t,k,qq('#e8e4ee'),0.42,7,90,26)});
   each(V,300,40,73,(x,k,R)=>{if(R(1)<0.5)return;dwarf(c,x,fWork(x)+4,0.62,t,k,0.03,P,R(2)>0.5?'pick':'carry',R(3)<0.5?-1:1)});
   const S=M.L*0.32+1400;for(let i=0;i<5;i++){const dir=i%2?1:-1,x=-500+posmod(i*S/5+t*(14+i*4)*dir,S);if(x<V.x0-40||x>V.x1+40)continue;cartBox(c,x,114,20,qq(C.iron),qq('#857c8c'),qq('#ffe9a8'));dwarf(c,x-dir*20,116,0.6,t,i,0.03,P,'push',dir)}}}),{ctop:10,cbot:300}),
 Object.assign(mk('relics','Near relics: dwarf guardian statues, rune monoliths (one with a hairline violet vein), big pines, lantern posts',0.62,0.62,{hz:0.05,
  stat:(c,V)=>{const g=c.createLinearGradient(0,112,0,320);g.addColorStop(0,qq('#bfc6de'));g.addColorStop(1,qq('#7a83a4'));ridgeFill(c,V,fRel,null,8);c.fillStyle=g;c.fill();
   each(V,960,320,81,(x,k,R)=>{const y=fRel(x)+6,kind=R(1);
    if(kind<0.42){const s=0.8+R(2)*0.2;c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=qq(C.relicS);c.fillRect(-56,-26,112,26);c.fillStyle=qq(C.relic);c.fillRect(-56,-26,56,26);
     poly(c,[[-44,-26],[44,-26],[34,-150],[-34,-150]],qq(C.relic));poly(c,[[0,-26],[44,-26],[34,-150],[0,-150]],qq(C.relicS));poly(c,[[-30,-150],[30,-150],[24,-80],[0,-60],[-24,-80]],qq('#8a90ae'));
     c.strokeStyle=qq(C.relicS);c.lineWidth=2;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*9,-148);c.lineTo(i*8,-70);c.stroke()}poly(c,[[-54,-170],[-30,-150],[30,-150],[54,-170],[30,-176],[-30,-176]],qq(C.relicS));
     c.fillStyle=qq(C.relic);c.beginPath();c.arc(0,-176,22,Math.PI,0);c.fill();poly(c,[[-22,-180],[-46,-206],[-30,-182]],qq(C.relic));poly(c,[[22,-180],[46,-206],[30,-182]],qq(C.relicS));c.fillStyle=qq('#2a2d44');c.fillRect(-14,-170,10,4);c.fillRect(4,-170,10,4);
     c.fillStyle=qq(C.relicS);c.fillRect(56,-236,8,236);c.fillStyle=qq(C.relic);c.beginPath();c.ellipse(66,-212,22,26,0,-Math.PI/2,Math.PI/2);c.fill();c.fillStyle=qq(C.relicS);c.beginPath();c.ellipse(54,-212,18,22,0,Math.PI/2,Math.PI*1.5);c.fill();
     c.fillStyle=qq(C.snow);c.beginPath();c.ellipse(0,-194,15,3,0,0,7);c.fill();c.fillRect(-58,-29,116,4);c.restore();c.fillStyle=qq('#d6dbec');c.beginPath();c.ellipse(x+6,y+2,90,16,0,Math.PI,0);c.fill()}
    else if(kind<0.72){const h=110+R(3)*40,tl=(R(4)-0.5)*0.12;c.save();c.translate(x,y);c.rotate(tl);poly(c,[[-26,0],[-22,-h],[0,-h-14],[22,-h],[26,0]],qq(C.relic));poly(c,[[0,-h-14],[22,-h],[26,0],[0,0]],qq(C.relicS));
     if(k%3===0)strokePts(c,veinPts(-14,-6,h*0.8,k,[0.15,-1]),rgba(qq(P.vein),0.75),1.4);c.fillStyle=qq(C.snow);c.beginPath();c.ellipse(0,-h-8,18,5,0,0,7);c.fill();c.restore()}
    else{for(let j=0;j<3;j++)pine(c,x+(j-1)*46+R(5+j)*20,y,160+R(8+j)*80,qq(C.pine),qq('#dfe4f2'))}});
   each(V,430,40,83,(x,k,R)=>{if(R(1)<0.5)return;const y=fRel(x)+4;c.fillStyle=qq(C.woodD);c.fillRect(x-2,y-70,4,70);c.fillRect(x-2,y-70,16,3)})},
  anim:(c,V,t)=>{each(V,960,320,81,(x,k,R)=>{const y=fRel(x)+6,kind=R(1);if(kind>=0.42&&kind<0.72){const h=110+R(3)*40,pu=0.45+0.4*Math.sin(t*1.4+k);c.save();c.translate(x,y);c.rotate((R(4)-0.5)*0.12);
     c.fillStyle=rgba(qq(C.rune),0.55+0.4*pu);for(let i=0;i<5;i++){const yy=-20-i*(h-30)/5;c.fillRect(-8,yy,16,3);c.fillRect(-2,yy-8,4,8)}glow(c,0,-h*0.5,50,0.3*pu,qq('#ffcf7a'));if(k%3===0)veinPulse(c,veinPts(-14,-6,h*0.8,k,[0.15,-1]),t,k,qq(P.vein),0.5);c.restore()}});
   each(V,430,40,83,(x,k,R)=>{if(R(1)<0.5)return;const y=fRel(x)+4;hangLantern(c,x+12,y-67,10,t,k,qq(C.woodD),qq(C.lamp),0.55)})}}),{ctop:-150,cbot:330}),
 Object.assign(mk('bank','Back snowbank, rocks, small pines (x0.85)',0.85,0.85,{
  stat:(c,V)=>{ridgeFill(c,V,fBank,qq(C.bank),6);const g=c.createLinearGradient(0,110,0,260);g.addColorStop(0,rgba(qq(C.bankS),0));g.addColorStop(1,rgba(qq(C.bankS),0.9));c.fillStyle=g;c.fillRect(V.x0-12,110,V.x1-V.x0+24,Math.max(0,V.y1-110+30));
   each(V,90,40,91,(x,k,R)=>{const y=fBank(x)+6,w=18+R(1)*26;c.fillStyle=qq(C.bankS);c.beginPath();c.ellipse(x,y,w,w*0.55,0,Math.PI,0);c.fill();c.fillStyle=qq('#dfe5f2');c.beginPath();c.ellipse(x-w*0.1,y-w*0.5,w*0.8,4,0,0,7);c.fill()});
   c.strokeStyle=qq('#e8edf7');c.lineWidth=4;c.beginPath();for(let x=Math.floor((V.x0-12)/6)*6;x<V.x1+12;x+=6)c.lineTo(x,fBank(x)+1);c.stroke();
   each(V,170,60,92,(x,k,R)=>{if(R(1)<0.45)return;pine(c,x,fBank(x)+6,40+R(2)*40,qq('#2b3550'),qq('#dfe4f2'))})}}),{ctop:0,cbot:300}),
 mk('veil','Depth veil (darkens everything behind the playfield a touch)',0,0,{screen:1,stat:c=>{const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,'rgba(18,22,46,0.08)');g.addColorStop(0.7,'rgba(18,22,46,0.2)');g.addColorStop(1,'rgba(18,22,46,0.34)');c.fillStyle=g;c.fillRect(0,0,VW,VH)}}),
 mk('tiles','TILES: the game\'s own platforms (unchanged) + Mine Mouth portal frame, exit sign and trail sign behind them',1,1,{play:1,grp:'Playfield'}),
 mk('front1','FRONT 1 (over the hero, stuck to the world at parallax 1.0): snowy rocks with pines, icicles under the viaduct, tall gorge pines; each fades to 50% when a body is behind it',1,1,{front:1,grp:'Front'}),
 mk('front2','FRONT 2 (weather, world space at parallax 1.0): falling snow, soft near flakes, birds',1,1,{front:1,grp:'Front'})
];
M.playIndex=M.layers.findIndex(l=>l.play);M.C=C;return M}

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

}
