/* ================= code-built gothic art primitives (no images, no ctx.filter) ================= */
function vgrad(g,x,y,w,h,stops){const gr=g.createLinearGradient(0,y,0,y+h);for(const[o,c]of stops)gr.addColorStop(o,c);g.fillStyle=gr;g.fillRect(x,y,w,h)}
function rglow(g,x,y,r,col,a){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,rgba(col,a));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
function stars(g,W,y0,y1,n,r,col){g.fillStyle=col;for(let i=0;i<n;i++){const x=r()*W,y=lerp(y0,y1,r()*r()),big=r()<0.07,s=big?2:r()*1.1+0.5;g.globalAlpha=0.25+r()*0.75;g.fillRect(x,y,s,s);
  if(big){g.globalAlpha*=0.4;g.fillRect(x-2,y+0.5,6,1);g.fillRect(x+0.5,y-2,1,6)}}g.globalAlpha=1}
/* mountain / crag ridge */
function ridge(g,W,base,amp,col,seed,freq,bottom){const n=noise1(seed),n2=noise1(seed+7);g.fillStyle=col;g.beginPath();g.moveTo(-10,bottom||900);
  for(let x=-10;x<=W+10;x+=6){const y=base-amp*(0.62*n(x*freq)+0.38*n2(x*freq*3.1))+(n2(x*freq*9)-0.5)*amp*0.12;g.lineTo(x,y)}g.lineTo(W+10,bottom||900);g.closePath();g.fill()}
function lancet(g,x,y,w,h){g.moveTo(x,y+h);g.lineTo(x,y+w*0.55);g.quadraticCurveTo(x,y,x+w/2,y-w*0.35);g.quadraticCurveTo(x+w,y,x+w,y+w*0.55);g.lineTo(x+w,y+h);g.closePath()}
function archPath(g,x,y,w,h){/* pointed arch opening: top at y, base y+h */const sp=w*0.62;g.moveTo(x,y+h);g.lineTo(x,y+sp);g.quadraticCurveTo(x,y+sp*0.15,x+w/2,y);g.quadraticCurveTo(x+w,y+sp*0.15,x+w,y+sp);g.lineTo(x+w,y+h);g.closePath()}
/* tower with roof kinds: cone | spire | crenel | dome | clock */
function tower(g,cx,base,w,h,o,r){const x=cx-w/2,top=base-h;g.fillStyle=o.fill;g.fillRect(x,top,w,h);
  if(o.buttress){g.fillRect(x-w*0.12,top+h*0.35,w*0.12,h*0.65);g.fillRect(x+w,top+h*0.35,w*0.12,h*0.65)}
  const roof=o.roof||'cone';
  if(roof==='crenel'||o.cren){const n=Math.max(3,Math.round(w/11)|1),mw=w/n;g.fillRect(x-3,top-3,w+6,5);for(let i=0;i<n;i+=2)g.fillRect(x-3+i*mw*(w+6)/w,top-3-mw*0.9,mw*(w+6)/w,mw*0.9)}
  if(roof==='cone'||roof==='spire'||roof==='clock'){const rh=o.roofH||w*(roof==='spire'?2.6:1.5),ov=roof==='spire'?0.04:0.14;g.beginPath();g.moveTo(x-w*ov,top);
    if(roof==='spire'){g.lineTo(cx,top-rh)}else{g.quadraticCurveTo(cx-w*0.2,top-rh*0.45,cx,top-rh)}
    if(roof==='spire')g.lineTo(x+w*(1+ov),top);else g.quadraticCurveTo(cx+w*0.2,top-rh*0.45,x+w*(1+ov),top);g.closePath();g.fill();
    g.fillRect(cx-0.8,top-rh-w*0.25,1.6,w*0.25);if(roof==='spire'){for(const px of[x,x+w]){g.beginPath();g.moveTo(px-w*0.09,top);g.lineTo(px,top-w*0.7);g.lineTo(px+w*0.09,top);g.fill()}}
    if(o.rim){g.strokeStyle=o.rim;g.globalAlpha=0.55;g.lineWidth=1.2;g.beginPath();g.moveTo(x-w*ov,top);g.lineTo(cx,top-rh);g.stroke();g.globalAlpha=1}}
  if(roof==='dome'){g.beginPath();g.ellipse(cx,top,w*0.55,w*0.6,0,Math.PI,0);g.fill();g.fillRect(cx-1,top-w*0.9,2,w*0.32)}
  if(roof==='clock'&&o.clockCol){const cr=w*0.32;g.fillStyle=o.clockCol;g.beginPath();g.arc(cx,top+cr+w*0.12,cr,0,TAU);g.fill();g.strokeStyle=o.fill;g.lineWidth=Math.max(1,cr*0.12);g.beginPath();g.moveTo(cx,top+cr+w*0.12);g.lineTo(cx,top+w*0.2);g.moveTo(cx,top+cr+w*0.12);g.lineTo(cx+cr*0.6,top+cr+w*0.12);g.stroke()}
  if(o.rim){g.fillStyle=o.rim;g.globalAlpha=0.35;g.fillRect(x,top,Math.max(1,w*0.06),h);g.globalAlpha=1}
  if(o.win){const rows=o.rows||Math.max(1,Math.floor(h/(w*1.1))),ww=Math.max(2,w*0.16),wh=ww*2.4;
    for(let i=0;i<rows;i++){const wy=top+h*0.12+i*(h*0.8/rows);if(wy+wh>base-4)break;const cols=w>40?2:1;
      for(let c=0;c<cols;c++){const lit=r()<(o.litP==null?0.55:o.litP);g.fillStyle=lit?o.win:o.dark||rgba('#000000',0.35);g.beginPath();lancet(g,cols===1?cx-ww/2:x+w*(c?0.62:0.22),wy,ww,wh);g.fill()}}}}
/* curtain wall between towers */
function wall(g,x0,x1,top,base,o){g.fillStyle=o.fill;g.fillRect(x0,top,x1-x0,base-top);const mw=o.mw||8;for(let x=x0;x<x1-mw;x+=mw*2)g.fillRect(x,top-mw*0.9,mw,mw*0.9);
  if(o.rim){g.fillStyle=o.rim;g.globalAlpha=0.3;g.fillRect(x0,top,x1-x0,1.2);g.globalAlpha=1}}
/* castle skyline: towers + walls across [x0,x1] */
function skyline(g,x0,x1,base,s,o,r){let x=x0;const towers=[];while(x<x1){const w=(14+r()*22)*s,h=(70+r()*140)*s*(o.hmul||1);towers.push([x+w/2,w,h]);x+=w+(30+r()*90)*s}
  for(let i=0;i<towers.length-1;i++){const[a,aw]=towers[i],[b,bw]=towers[i+1];wall(g,a,b,base-(26+r()*30)*s*(o.hmul||1),base,{fill:o.fill,mw:5*s,rim:o.rim})}
  for(const[cx,w,h]of towers){const k=r();tower(g,cx,base,w,h,{fill:o.fill,rim:o.rim,win:o.win,litP:o.litP,roof:k<0.45?'cone':k<0.7?'spire':k<0.9?'crenel':'dome',rows:Math.max(1,Math.round(h/(28*s)))},r)}}
/* arcade wall with pointed openings punched out (destination-out reveals the layers behind) */
function arcadeWall(g,x0,x1,top,base,o){g.fillStyle=o.fill;g.fillRect(x0,top,x1-x0,base-top);
  if(o.courses){g.fillStyle=o.line;g.globalAlpha=0.35;for(let y=top+o.courses;y<base;y+=o.courses)g.fillRect(x0,y,x1-x0,1);g.globalAlpha=1}
  g.save();g.globalCompositeOperation='destination-out';g.beginPath();for(let x=x0+o.off;x<x1;x+=o.span)archPath(g,x,o.at,o.w,o.h);g.fill();g.restore();
  /* arch mouldings + pillars */
  g.strokeStyle=o.rim;g.lineWidth=o.lw||2;g.globalAlpha=0.55;g.beginPath();for(let x=x0+o.off;x<x1;x+=o.span)archPath(g,x-2,o.at-3,o.w+4,o.h+3);g.stroke();g.globalAlpha=1;
  if(o.pillar){for(let x=x0+o.off-o.pillar*0.5-(o.span-o.w)/2;x<x1;x+=o.span){const px=x+o.pillar*0.5-o.pillar/2;g.fillStyle=o.pfill||o.fill;g.fillRect(px,o.at+o.h*0.1,o.pillar,base-o.at);g.fillStyle=o.rim;g.globalAlpha=0.4;g.fillRect(px,o.at+o.h*0.1,2,base-o.at);g.globalAlpha=1}}}
function roseWindow(g,cx,cy,R,o){g.fillStyle=o.frame;g.beginPath();g.arc(cx,cy,R*1.12,0,TAU);g.fill();
  const n=o.n||12;for(let ring=0;ring<3;ring++){const r0=R*[0,0.36,0.7][ring],r1=R*[0.34,0.68,1][ring],k=ring===0?1:ring===1?n/2:n;
    for(let i=0;i<k;i++){const a0=i/k*TAU+0.03,a1=(i+1)/k*TAU-0.03;g.fillStyle=o.glass[(i+ring)%o.glass.length];g.beginPath();g.arc(cx,cy,r1-2,a0,a1);g.arc(cx,cy,r0+2,a1,a0,true);g.closePath();g.fill()}}
  g.strokeStyle=o.frame;g.lineWidth=R*0.05;g.beginPath();g.arc(cx,cy,R,0,TAU);g.stroke();g.strokeStyle=o.rim;g.lineWidth=1.2;g.globalAlpha=0.6;g.beginPath();g.arc(cx,cy,R*1.1,0,TAU);g.stroke();g.globalAlpha=1}
function gearPath(g,r,teeth,depth){g.beginPath();for(let i=0;i<teeth*2;i++){const a0=i/(teeth*2)*TAU,a1=(i+1)/(teeth*2)*TAU,rr=i%2?r:r+depth;g.arc(0,0,rr,a0,a1)}g.closePath()}
function mkGear(r,teeth,fill,hi,dark){const s=Math.ceil((r+r*0.22)*2+4),c=mkCanvas(s,s),g=c.getContext('2d');g.translate(s/2,s/2);gearPath(g,r,teeth,r*0.16);g.fillStyle=fill;g.fill();
  g.strokeStyle=hi;g.lineWidth=1.5;g.globalAlpha=0.6;g.stroke();g.globalAlpha=1;g.fillStyle=dark;const sp=teeth>14?6:4;
  for(let i=0;i<sp;i++){g.save();g.rotate(i/sp*TAU);g.beginPath();g.ellipse(r*0.55,0,r*0.22,r*0.15,0,0,TAU);g.fill();g.restore()}
  g.beginPath();g.arc(0,0,r*0.16,0,TAU);g.fill();g.strokeStyle=hi;g.globalAlpha=0.5;g.beginPath();g.arc(0,0,r*0.8,0,TAU);g.stroke();g.globalAlpha=1;return c}
function batPath(g,x,y,s,f){/* f in [-1,1] wing flap */const wy=-f*s*0.7;g.moveTo(x,y);g.quadraticCurveTo(x-s*0.5,y+wy-s*0.2,x-s,y+wy);g.quadraticCurveTo(x-s*0.6,y+wy*0.4+s*0.15,x-s*0.25,y+s*0.25);
  g.lineTo(x,y+s*0.12);g.lineTo(x+s*0.25,y+s*0.25);g.quadraticCurveTo(x+s*0.6,y+wy*0.4+s*0.15,x+s,y+wy);g.quadraticCurveTo(x+s*0.5,y+wy-s*0.2,x,y)}
function banner(g,x,y,w,h,col,trim,emb){g.fillStyle=trim;g.fillRect(x-w*0.12,y-3,w*1.24,4);g.fillStyle=col;g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w,y+h);g.lineTo(x+w/2,y+h-w*0.4);g.lineTo(x,y+h);g.closePath();g.fill();
  g.strokeStyle=trim;g.lineWidth=1.2;g.globalAlpha=0.7;g.beginPath();g.moveTo(x+2,y+2);g.lineTo(x+2,y+h-3);g.moveTo(x+w-2,y+2);g.lineTo(x+w-2,y+h-3);g.stroke();g.globalAlpha=1;
  if(emb){g.fillStyle=emb;g.beginPath();batPath(g,x+w/2,y+h*0.38,w*0.32,0.3);g.fill()}}
function gargoyle(g,x,y,s,col,dir){/* crouched winged gargoyle silhouette on a plinth, facing dir */g.save();g.translate(x,y);g.scale(dir*s,s);g.fillStyle=col;g.beginPath();
  g.moveTo(-14,0);g.lineTo(14,0);g.lineTo(12,-8);g.lineTo(8,-10);g.quadraticCurveTo(10,-22,4,-28);g.lineTo(9,-34);g.lineTo(5,-33);g.lineTo(2,-38);g.lineTo(-1,-31);
  g.quadraticCurveTo(-8,-30,-10,-22);g.lineTo(-22,-40);g.lineTo(-18,-26);g.lineTo(-26,-30);g.lineTo(-16,-14);g.quadraticCurveTo(-12,-6,-10,-8);g.lineTo(-12,0);g.closePath();g.fill();g.fillRect(-16,0,32,6);g.restore()}
function statue(g,x,base,h,col,rim){/* robed saint holding sword, on plinth */const s=h/100;g.save();g.translate(x,base);g.scale(s,s);g.fillStyle=col;g.fillRect(-16,-14,32,14);g.fillRect(-12,-18,24,4);
  g.beginPath();g.moveTo(-11,-18);g.lineTo(-9,-62);g.quadraticCurveTo(-10,-74,-5,-80);g.arc(0,-84,6,Math.PI*0.9,Math.PI*0.1,false);g.quadraticCurveTo(10,-74,9,-62);g.lineTo(11,-18);g.closePath();g.fill();
  g.fillRect(-1.5,-100,3,48);g.fillRect(-7,-62,14,3);if(rim){g.fillStyle=rim;g.globalAlpha=0.35;g.fillRect(-10,-62,2,44);g.globalAlpha=1}g.restore()}
function mkChandelier(w,P,crystal){const h=w*1.05,c=mkCanvas(w+8,h+8),g=c.getContext('2d');g.translate(w/2+4,4);const metal=sh(P.brass,-0.18);g.strokeStyle=metal;g.fillStyle=metal;
  g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(0,h*0.35);g.stroke();
  for(const[ty,tw]of[[h*0.45,w*0.48],[h*0.62,w*0.34],[h*0.76,w*0.2]]){g.lineWidth=2.4;g.beginPath();g.ellipse(0,ty,tw,tw*0.16,0,0,TAU);g.stroke();
    g.lineWidth=1.2;g.beginPath();g.moveTo(0,h*0.35);g.lineTo(-tw,ty);g.moveTo(0,h*0.35);g.lineTo(tw,ty);g.stroke();
    const n=Math.max(4,Math.round(tw/7));for(let i=0;i<n;i++){const cx=lerp(-tw,tw,i/(n-1));g.fillStyle='#e9dfc8';g.fillRect(cx-1.5,ty-9,3,8);g.fillStyle=rgba(P.glow,0.95);g.beginPath();g.ellipse(cx,ty-12,1.6,3.2,0,0,TAU);g.fill();
      if(crystal){g.fillStyle=rgba(crystal,0.85);g.beginPath();g.moveTo(cx,ty+2);g.lineTo(cx-2,ty+7);g.lineTo(cx,ty+12);g.lineTo(cx+2,ty+7);g.closePath();g.fill()}}}
  g.fillStyle=metal;g.beginPath();g.moveTo(-5,h*0.82);g.lineTo(5,h*0.82);g.lineTo(0,h*0.98);g.closePath();g.fill();return c}
function pipeOrgan(g,cx,base,w,h,P){const n=Math.round(w/14),pw=w/n;const metal=mixRGB(P.brass,P.stone,0.58);g.fillStyle=sh(P.stone,-0.08);g.fillRect(cx-w*0.56,base-h*0.32,w*1.12,h*0.32);
  for(let i=0;i<n;i++){const u=Math.abs(i-(n-1)/2)/((n-1)/2),ph=h*(0.42+0.58*(1-u*u))*(i%2?0.94:1),x=cx-w/2+i*pw;
    const gr=g.createLinearGradient(x,0,x+pw,0);gr.addColorStop(0,sh(metal,-0.15));gr.addColorStop(0.35,sh(metal,0.18));gr.addColorStop(1,sh(metal,-0.22));g.fillStyle=gr;g.fillRect(x+1.5,base-ph,pw-3,ph-h*0.3);
    g.fillStyle=sh(metal,-0.3);g.beginPath();g.ellipse(x+pw/2,base-h*0.3-ph*0.1,pw*0.3,pw*0.14,0,0,TAU);g.fill();g.fillStyle=sh(metal,0.1);g.beginPath();g.moveTo(x+1.5,base-ph);g.lineTo(x+pw/2,base-ph-pw*0.5);g.lineTo(x+pw-1.5,base-ph);g.fill()}
  g.fillStyle=sh(P.stone,-0.02);g.fillRect(cx-w*0.6,base-h*0.34,w*1.2,6)}
/* ---------- placeholder floor with finished tile edges (chamfered lips, worn tops, moss / rubble / drips) ---------- */
function floorStrip(g,x0,x1,P,r,o){const top=FLOOR,bh=o.bh||28;
  /* body courses */vgrad(g,x0,top,x1-x0,420,[[0,o.body],[0.5,sh(o.body,-0.06)],[1,sh(o.body,-0.12)]]);
  for(let row=0,y=top;y<top+420;row++,y+=bh){let x=x0-(row%2?r()*40:0);while(x<x1){const w=(o.bw||70)*(0.7+r()*0.6);
    g.fillStyle=rgba(o.line,0.55);g.fillRect(x,y,1.5,bh);g.fillStyle=rgba(o.hi,0.06+r()*0.05);g.fillRect(x+2,y+2,w-4,bh-4);x+=w}g.fillStyle=rgba(o.line,0.6);g.fillRect(x0,y,x1-x0,1.5)}
  /* top lip: blocks with chamfered corners + uneven tops */
  let x=x0;while(x<x1){const w=(o.bw||70)*(0.75+r()*0.5),dy=(r()-0.5)*2.4,ch=3+r()*2;g.fillStyle=o.top;g.beginPath();g.moveTo(x+ch,top-4+dy);g.lineTo(x+w-ch,top-4+dy*0.6);g.lineTo(x+w-0.5,top-4+ch);
    g.lineTo(x+w-0.5,top+10);g.lineTo(x+0.5,top+10);g.lineTo(x+0.5,top-4+ch);g.closePath();g.fill();g.fillStyle=rgba(o.hi,0.55);g.fillRect(x+ch,top-4+Math.max(dy,dy*0.6),w-ch*2,1.3);
    g.fillStyle=rgba(o.line,0.7);g.fillRect(x+w-1,top-2,1.5,12);if(o.veins&&r()<0.5){g.strokeStyle=rgba(o.veins,0.55);g.lineWidth=1;g.beginPath();let vx=x+r()*w,vy=top+r()*8;g.moveTo(vx,vy);for(let k=0;k<4;k++){vx+=(r()-0.3)*14;vy+=r()*9;g.lineTo(vx,vy)}g.stroke()}x+=w}
  g.fillStyle=rgba('#000000',0.35);g.fillRect(x0,top+10,x1-x0,3);
  /* lips & overhangs */for(let i=0;i<(x1-x0)/26;i++){const lx=x0+r()*(x1-x0);if(o.lip==='moss'){g.fillStyle=rgba(o.lipCol,0.8);g.beginPath();g.ellipse(lx,top-3,6+r()*10,2+r()*2,0,Math.PI,0);g.fill();
      if(r()<0.5){g.fillRect(lx-1,top+8,1.5,5+r()*12)}}else if(o.lip==='rubble'){g.fillStyle=r()<0.5?o.top:sh(o.top,-0.12);g.beginPath();g.ellipse(lx,top-4,2+r()*4,1.5+r()*2,0,0,TAU);g.fill()}
    else if(o.lip==='drip'){g.fillStyle=rgba(o.lipCol,0.85);const dl=3+r()*12;g.beginPath();g.moveTo(lx-2,top+9);g.lineTo(lx+2,top+9);g.lineTo(lx+0.6,top+9+dl);g.arc(lx,top+9+dl,1.3,0,Math.PI);g.closePath();g.fill()}
    else if(o.lip==='rivet'){g.fillStyle=rgba(o.hi,0.6);g.beginPath();g.arc(lx,top+3,1.5,0,TAU);g.fill()}}}
/* ---------- exits (always visible) ---------- */
function archDoor(g,x,base,w,h,P,o){/* stone arch frame with voussoirs around an opening */const fw=w*0.16;g.fillStyle=o.frame||P.stone;g.beginPath();archPath(g,x-fw,base-h-fw,w+fw*2,h+fw);g.fill();
  g.fillStyle=o.inner||P.ink;g.beginPath();archPath(g,x,base-h,w,h);g.fill();
  g.strokeStyle=rgba(P.ink,0.6);g.lineWidth=1.2;for(let i=1;i<9;i++){const a=Math.PI+i/9*Math.PI,cx=x+w/2,cy=base-h+w*0.5;g.beginPath();g.moveTo(cx+Math.cos(a)*w*0.5,cy+Math.sin(a)*w*0.6);g.lineTo(cx+Math.cos(a)*(w*0.5+fw),cy+Math.sin(a)*(w*0.6+fw));g.stroke()}
  g.strokeStyle=rgba(P.rim,0.55);g.lineWidth=1.5;g.beginPath();archPath(g,x-fw,base-h-fw,w+fw*2,h+fw);g.stroke();
  g.fillStyle=o.frame||P.stone;g.fillRect(x-fw-6,base-8,w+fw*2+12,8)}
function exitArt(g,e,P,r){const x=e.x,b=FLOOR;
  if(e.kind==='gate'||e.kind==='boss'||e.kind==='door'||e.kind==='entry'){const w=e.kind==='boss'?120:e.kind==='entry'?96:104,h=e.kind==='boss'?176:150,dx=x-w/2;
    archDoor(g,dx,b,w,h,P,{inner:e.kind==='boss'?sh(P.accent,-0.3):e.kind==='entry'?mixRGB(P.ink,P.fog,0.25):mixRGB(P.ink,P.glow,0.12)});
    if(e.kind==='gate'){g.strokeStyle=sh(P.stoneDk,-0.05);g.lineWidth=3;g.beginPath();for(let i=1;i<6;i++){g.moveTo(dx+i*w/6,b-h*0.95);g.lineTo(dx+i*w/6,b-h*0.42)}for(let j=0;j<4;j++){g.moveTo(dx,b-h*0.9+j*22);g.lineTo(dx+w,b-h*0.9+j*22)}g.stroke();
      g.fillStyle=sh(P.stoneDk,-0.05);for(let i=1;i<6;i++){g.beginPath();g.moveTo(dx+i*w/6-3,b-h*0.42);g.lineTo(dx+i*w/6+3,b-h*0.42);g.lineTo(dx+i*w/6,b-h*0.36);g.fill()}
      rglow(g,x,b-30,70,P.glow,0.25)}
    if(e.kind==='boss'){g.fillStyle=sh(P.stoneDk,-0.02);g.fillRect(dx+4,b-h*0.62,w/2-6,h*0.62);g.fillRect(x+2,b-h*0.62,w/2-6,h*0.62);g.fillStyle=rgba(P.glass,0.9);g.fillRect(x-1.5,b-h*0.62,3,h*0.62);
      g.fillStyle=rgba(P.rim,0.5);for(let i=0;i<4;i++)for(let j=0;j<5;j++){g.beginPath();g.arc(dx+14+i*((w/2-24)/3)+(i>1?w*0.1:0),b-h*0.55+j*20,1.8,0,TAU);g.fill()}
      /* crimson sigil above the gate */const sy=b-h-36;g.fillStyle=P.stone;g.beginPath();g.arc(x,sy,24,0,TAU);g.fill();g.strokeStyle=P.accent;g.lineWidth=3;g.beginPath();g.arc(x,sy,19,0,TAU);g.stroke();
      g.fillStyle=sh(P.accent,0.15);g.beginPath();batPath(g,x,sy-3,15,0.2);g.fill();g.fillStyle=P.glass;g.beginPath();g.arc(x,sy+8,3,0,TAU);g.fill();
      for(const sx of[-1,1]){gargoyle(g,x+sx*(w/2+30),b-h*0.7,0.9,P.stoneDk,-sx);g.fillStyle=P.stone;g.fillRect(x+sx*(w/2+30)-16,b-h*0.7+5,32,h*0.7-5)}}
    if(e.kind==='door'){g.fillStyle=mixRGB(P.stoneDk,'#3a2414',0.6);g.fillRect(dx+5,b-h*0.66,w-10,h*0.66);g.strokeStyle=rgba(P.ink,0.7);g.lineWidth=1.5;for(let i=1;i<5;i++){g.beginPath();g.moveTo(dx+5+i*(w-10)/5,b-h*0.64);g.lineTo(dx+5+i*(w-10)/5,b);g.stroke()}
      g.fillStyle=P.brass;g.fillRect(dx+8,b-h*0.5,w-16,3);g.fillRect(dx+8,b-h*0.22,w-16,3);g.save();g.globalAlpha=0.9;g.fillStyle=mixRGB(P.ink,P.glow,0.3);g.fillRect(dx+w*0.62,b-h*0.66,w*0.32,h*0.66);g.restore()}
    if(e.kind==='entry'){rglow(g,x,b-60,80,P.fog,0.18)}}
  if(e.kind==='stairsUp'||e.kind==='stairsDown'){const up=e.kind==='stairsUp',n=7,sw=22,sh2=up?-17:0;const sx0=x-80;g.fillStyle=P.stone;
    if(up){for(let i=0;i<n;i++){g.fillRect(sx0+i*sw,b+sh2*(i+1),sw+2,-sh2*(i+1));g.fillStyle=rgba(P.rim,0.45);g.fillRect(sx0+i*sw,b+sh2*(i+1),sw,1.3);g.fillStyle=P.stone}
      const lx=sx0+n*sw,ly=b+sh2*n;g.fillRect(lx,ly,70,-sh2*n);archDoor(g,lx+8,ly,56,104,P,{inner:mixRGB(P.ink,P.glow,0.18)});g.strokeStyle=sh(P.stoneDk,0.1);g.lineWidth=2;g.beginPath();g.moveTo(sx0,b-30);g.lineTo(lx,ly-30);g.stroke();
      for(let i=0;i<n;i+=2){g.fillStyle=sh(P.stoneDk,0.1);g.fillRect(sx0+i*sw+8,b+sh2*(i+1)-30,2,30)}}
    else{g.fillStyle=P.ink;g.fillRect(x-58,b-2,116,14);g.fillStyle=P.stone;for(let i=0;i<5;i++){g.fillStyle=sh(P.stone,-0.05*i);g.fillRect(x-54+i*6,b+2+i*3,108-i*12,3)}archDoor(g,x-44,b,88,120,P,{inner:mixRGB(P.ink,P.glow,0.1)});
      g.fillStyle=P.stoneDk;for(let i=0;i<4;i++){g.fillStyle=sh(P.stone,-0.06*i);g.fillRect(x-36+i*4,b-12-0+i*0,72-i*8,0)}}}
  if(e.kind==='grate'){g.fillStyle=P.ink;g.fillRect(x-50,b-4,100,16);g.fillStyle=rgba(P.glow,0.3);g.fillRect(x-46,b+2,92,8);g.strokeStyle=sh(P.stoneDk,0.12);g.lineWidth=3;g.beginPath();for(let i=0;i<=8;i++){g.moveTo(x-48+i*12,b-4);g.lineTo(x-48+i*12,b+10)}g.stroke();
    g.fillStyle=sh(P.stoneDk,0.12);g.fillRect(x-52,b-6,104,3);/* chain + winch post marks the way down */g.fillStyle=P.stone;g.fillRect(x+60,b-90,10,90);g.fillRect(x+54,b-96,22,8);g.strokeStyle=sh(P.brass,-0.2);g.lineWidth=2;g.setLineDash([4,3]);g.beginPath();g.moveTo(x+65,b-88);g.lineTo(x+30,b-6);g.stroke();g.setLineDash([])}
  if(e.kind==='ladderUp'){g.fillStyle=P.ink;g.fillRect(x-40,b-330,80,30);g.strokeStyle=rgba(P.glow,0.35);g.lineWidth=2;g.strokeRect(x-40,b-330,80,30);g.strokeStyle=sh(P.brass,-0.15);g.lineWidth=3;g.beginPath();g.moveTo(x-16,b);g.lineTo(x-16,b-300);g.moveTo(x+16,b);g.lineTo(x+16,b-300);
    for(let y=b-12;y>b-300;y-=20){g.moveTo(x-16,y);g.lineTo(x+16,y)}g.stroke()}
  if(e.kind==='crack'){g.fillStyle=P.stone;g.fillRect(x-50,b-140,100,140);g.strokeStyle=rgba(P.ink,0.9);g.lineWidth=2;g.beginPath();g.moveTo(x-8,b-140);g.lineTo(x+4,b-100);g.lineTo(x-10,b-70);g.lineTo(x+6,b-30);g.lineTo(x-2,b);g.moveTo(x+4,b-100);g.lineTo(x+24,b-88);g.stroke();
    g.fillStyle=rgba(P.glow,0.5);g.fillRect(x-1,b-96,3,40)}
  if(e.kind==='chest'){g.save();g.translate(x,b);g.globalAlpha=0.8;g.drawImage(glowSpr(P.glow),-70,-110,140,120);g.globalAlpha=1;g.fillStyle=mixRGB('#4a2e18',P.stone,0.3);g.fillRect(-28,-34,56,34);g.beginPath();g.ellipse(0,-34,28,14,0,Math.PI,0);g.fill();
    g.fillStyle=P.brass;g.fillRect(-28,-24,56,4);g.fillRect(-4,-30,8,10);g.fillRect(-26,-34,3,34);g.fillRect(23,-34,3,34);g.restore()}
  if(e.kind==='portal'){g.save();g.translate(x,b-100);g.strokeStyle=P.brass;g.lineWidth=5;g.beginPath();g.ellipse(0,0,52,92,0,0,TAU);g.stroke();g.fillStyle=rgba(P.ink,0.9);g.beginPath();g.ellipse(0,0,48,88,0,0,TAU);g.fill();g.restore()}}
