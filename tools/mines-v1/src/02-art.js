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
