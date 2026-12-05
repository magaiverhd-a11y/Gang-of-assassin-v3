// ===== v6 hybrid: hand-painted far background + ink-engraved structures + SotN pixel foreground, deep night =====
const STYLE={modes:{
 paint:{K:1.5,pixel:false,bands:12,minLine:1,D:{rh:11,blocks:0}},
 ink:{K:1.5,pixel:false,bands:10,minLine:1.3,citHaze:.22,arcHaze:.06,arcW0:250,arcOW:300,arcOH:360,hallLit:.7,
   D:{rh:11,blocks:1,hi:0,mortar:1,var:.12,cracks:1,mt:.26},
   col(m,t,haze){let c=ramp(m,t);if(m==='glow'||m==='warm'||m==='vio'||m==='ghost'||m==='blood')return c;const g=(c[0]+c[1]+c[2])/3;c=c.map(v=>clamp((g+(v-g)*1.25)*1.18,0,255));if(m==='glass')return c;return mixc(c,[26,36,74],haze*.6);},
   glowCol(m){return m==='warm'?'rgb(255,168,80)':m==='vio'?'rgb(185,135,255)':m==='ghost'?'rgb(130,255,185)':m==='blood'?'rgb(255,60,80)':'rgb(110,215,255)';},
   finish(p,l){inkColor(p,l);bloom(p,1);return p.main;}},
 pixel:{K:.5,pixel:true,fgT:.62,bands:4,minLine:1,D:{rh:9,blocks:1,hi:1,mortar:1,var:.16,cracks:1},
   col(m,t,haze){t=Math.round(t*6)/6;let c=ramp(m,t*.94+.03);if(m==='glow'||m==='warm'||m==='vio'||m==='ghost'||m==='blood')return c;const g=(c[0]+c[1]+c[2])/3;c=c.map(v=>clamp(g+(v-g)*1.3,0,255)*.72);return mixc(c,[30,40,80],haze*.7).map(v=>Math.round(v/4)*4);},
   finish(p){pxQuantize(p,45,[3,4,14]);bloom(p,.6);return p.main;}}},
 post(){if(!STYLE.vg){const c=cvs(LW,LH),x=c.getContext('2d'),g=x.createRadialGradient(LW/2,LH*.45,LH*.3,LW/2,LH/2,LH*1.05);g.addColorStop(0,'rgba(0,0,6,0)');g.addColorStop(1,'rgba(0,0,6,.62)');x.fillStyle=g;x.fillRect(0,0,LW,LH);STYLE.vg=c;}ctx.drawImage(STYLE.vg,0,0);}};
// v4d-style bloom: glow halos added over the layer
function bloom(p,s){const c=p.main.getContext('2d');c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='lighter';
  c.filter=`blur(${Math.round(9*K/1.5*s+1)}px)`;c.globalAlpha=.5;c.drawImage(p.glow,0,0);c.filter=`blur(${Math.round(30*K/1.5+2)}px)`;c.globalAlpha=.42;c.drawImage(p.glow,0,0);c.restore();}
// ---- INK (v4c engraving, now over coloured washes) ----
function inkColor(p,l){const W=p.w,H=p.h,c=p.main.getContext('2d');c.setTransform(1,0,0,1,0,0);const id=c.getImageData(0,0,W,H),d=id.data,gd=p.glow.getContext('2d').getImageData(0,0,W,H).data;
  const s=1-p.haze*.7,INK=[2,3,10],RIM=[160,192,240],sp=l.par<.4?6:5.5,ki=.9*s+.08;const L=new Float32Array(W*H),A=new Uint8Array(W*H);
  for(let i=0;i<W*H;i++){L[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;A[i]=d[i*4+3]>=128;}
  const c1=Math.cos(.5),s1=Math.sin(.5),c2=Math.cos(-.62),s2=Math.sin(-.62);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,o=i*4;if(!A[i]){d[o+3]=0;continue;}d[o+3]=255;const Li=L[i];
    let on=(x>0&&!A[i-1])||(x<W-1&&!A[i+1])||(y>0&&!A[i-W])||(y<H-1&&!A[i+W])||(x<W-1&&Math.abs(L[i+1]-Li)>.03)||(y<H-1&&Math.abs(L[i+W]-Li)>.03)||(x>0&&Math.abs(L[i-1]-Li)>.06)||(y>0&&Math.abs(L[i-W]-Li)>.06);
    if(!on&&gd[o+3]>30)continue;
    if(!on){const t=clamp((Li-.06)/.34),dk=(1-t)*(.45+.55*s),wob=Math.sin(x*.013+y*.021)*.9;
      if(dk>.12){const f=(((x*c1+y*s1+wob)/sp)%1+1)%1;if(f<Math.min(.55,(dk-.08)*.8))on=true;}
      if(!on&&dk>.45){const f=(((x*c2+y*s2)/sp)%1+1)%1;if(f<(dk-.4)*.8)on=true;}
      if(!on&&dk>.75){const f=((y/(sp*.8))%1+1)%1;if(f<(dk-.7)*1.1)on=true;}}
    if(on&&((y>0&&!A[i-W])||(x<W-1&&!A[i+1])||(x<W-2&&!A[i+2]))&&L[i]>.08){const k=.75*s;d[o]=lerp(d[o],RIM[0],k);d[o+1]=lerp(d[o+1],RIM[1],k);d[o+2]=lerp(d[o+2],RIM[2],k);continue;}
    if(on){d[o]=lerp(d[o],INK[0],ki);d[o+1]=lerp(d[o+1],INK[1],ki);d[o+2]=lerp(d[o+2],INK[2],ki);}}
  c.putImageData(id,0,0);}
// ---- HAND-PAINTED far background ----
function soft(x,b,fn){const t=cvs(x.canvas.width,x.canvas.height),tx=t.getContext('2d');fn(tx);x.save();x.filter=`blur(${b}px)`;x.drawImage(t,0,0);x.restore();}
function brush(x,x0,y0,x1,y1,w,col){x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(x0,y0);x.quadraticCurveTo((x0+x1)/2+(y1-y0)*.15,(y0+y1)/2,x1,y1);x.stroke();}
function paintSky(){const c=cvs(PW,PH),x=c.getContext('2d'),r=rng(11);
  const g=x.createLinearGradient(0,0,0,PH);g.addColorStop(0,'#010208');g.addColorStop(.45,'#040919');g.addColorStop(.75,'#0a1330');g.addColorStop(1,'#0e1a3c');x.fillStyle=g;x.fillRect(0,0,PW,PH);
  soft(x,2,x=>{for(let i=0;i<1800;i++){const sx=r()*PW,sy=r()*PH,l=30+r()*140,v=r();brush(x,sx-l,sy+(r()-.5)*10,sx+l,sy+(r()-.5)*10,4+r()*12,v<.5?`rgba(36,56,120,${.025+r()*.045})`:`rgba(0,0,6,${.05+r()*.06})`);}});
  for(let i=0;i<300;i++){const sx=r()*PW,sy=r()*PH*.62,s=r()<.07?2.3:.8+r()*.8;x.fillStyle=`rgba(210,225,255,${.3+r()*.6})`;x.beginPath();x.arc(sx,sy,s,0,TAU);x.fill();}
  const a=cvs(PW,PH),ax=a.getContext('2d');ax.globalCompositeOperation='lighter';
  const AY=xu=>(165+Math.sin(xu*.006)*30+Math.sin(xu*.017)*12)*K,AH=xu=>(75+30*Math.sin(xu*.02))*K*(.4+.6*Math.pow(.5+.5*Math.sin(xu*.09+Math.sin(xu*.013)*3),1.5));
  for(let X=0;X<PW;X+=2){const xu=X/K,ay=AY(xu),h=AH(xu);const gg=ax.createLinearGradient(0,ay-h,0,ay+3);gg.addColorStop(0,'rgba(50,190,160,0)');gg.addColorStop(.75,'rgba(50,200,165,.13)');gg.addColorStop(1,'rgba(140,255,210,.34)');ax.fillStyle=gg;ax.fillRect(X,ay-h,2.4,h+3);}
  for(let i=0;i<900;i++){const X=r()*PW,xu=X/K,ay=AY(xu),h=AH(xu)*(.4+r()*.6);brush(ax,X,ay,X+(r()-.5)*8,ay-h,2+r()*5,r()<.3?'rgba(140,120,255,.05)':'rgba(110,250,210,.06)');}
  x.save();x.filter='blur(2.5px)';x.drawImage(a,0,0);x.restore();
  const mx=860*K,my=118*K,mr=58*K;x.save();x.globalCompositeOperation='lighter';
  const hg=x.createRadialGradient(mx,my,mr*.9,mx,my,mr*6.5);hg.addColorStop(0,'rgba(150,195,255,.42)');hg.addColorStop(.3,'rgba(90,140,235,.12)');hg.addColorStop(1,'rgba(80,120,220,0)');x.fillStyle=hg;x.fillRect(0,0,PW,PH);
  for(const[rr,al]of[[mr*1.5,.08],[mr*2.4,.05],[mr*3.6,.03]]){x.fillStyle=`rgba(170,210,255,${al})`;x.beginPath();x.arc(mx,my,rr,0,TAU);x.fill();}x.restore();
  const mg=x.createRadialGradient(mx+mr*.3,my-mr*.3,mr*.1,mx,my,mr);mg.addColorStop(0,'#fdfdff');mg.addColorStop(.7,'#dfe6f8');mg.addColorStop(1,'#a9b6dc');x.fillStyle=mg;x.beginPath();x.arc(mx,my,mr,0,TAU);x.fill();
  x.save();x.beginPath();x.arc(mx,my,mr,0,TAU);x.clip();soft(x,1.5,x=>{for(let i=0;i<160;i++){const a2=r()*TAU,rd=r()*mr;const px=mx+Math.cos(a2)*rd,py=my+Math.sin(a2)*rd;brush(x,px-6,py,px+6,py+(r()-.5)*4,2+r()*4,`rgba(${r()<.5?'90,100,150':'255,255,255'},${.06+r()*.08})`);}});
  for(const[cx,cy,cr]of[[-.3,-.2,.18],[.2,.3,.14],[.35,-.35,.1],[-.1,.45,.08],[-.45,.25,.07]]){x.fillStyle='rgba(110,120,165,.2)';x.beginPath();x.arc(mx+cx*mr,my+cy*mr,cr*mr,0,TAU);x.fill();}
  const sh=x.createLinearGradient(mx-mr,0,mx+mr,0);sh.addColorStop(0,'rgba(20,30,70,.45)');sh.addColorStop(.5,'rgba(20,30,70,0)');x.fillStyle=sh;x.fillRect(mx-mr,my-mr,mr*2,mr*2);x.restore();
  return c;}
function paintClouds(){const P=1600,c=cvs(P*K,PH),X0=c.getContext('2d'),r=rng(23);soft(X0,5,x=>{
  for(let i=0;i<9;i++){const cx=r()*P,cy=150+r()*170,len=160+r()*260;for(const o of[-P,0,P])for(let k=0;k<26;k++){const u=cx+o+(r()-.5)*len,v=cy+(r()-.7)*26*(1-Math.abs(u-cx-o)/len);
      x.fillStyle=`rgba(14,20,46,${.35+r()*.2})`;x.beginPath();x.ellipse(u*K,v*K,(20+r()*30)*K,(6+r()*9)*K,0,0,TAU);x.fill();
      x.fillStyle=`rgba(80,100,160,${.06+r()*.08})`;x.beginPath();x.ellipse((u+8)*K,(v-6)*K,(14+r()*20)*K,(3+r()*4)*K,0,0,TAU);x.fill();}}});
  return c;}
function paintRange(x,R,yb,pal,snowLine,seed,n){const P=1600,r=rng(seed),yAt=u=>{u=clamp(u,0,P);const f=u/2,i=Math.min(R.ys.length-2,Math.floor(f));return lerp(R.ys[i],R.ys[i+1],f-i);};
  const path=()=>{x.beginPath();x.moveTo(0,yb*K);R.ys.forEach((y,i)=>x.lineTo(i*2*K,y*K));x.lineTo(P*K,yb*K);x.closePath();};
  path();const g=x.createLinearGradient(0,(yb-260)*K,0,yb*K);g.addColorStop(0,pal.top);g.addColorStop(1,pal.base);x.fillStyle=g;x.fill();
  x.save();path();x.clip();
  for(let i=0;i<n;i++){const u=r()*P,top=yAt(u),v=top+Math.pow(r(),1.5)*280,sl=yAt(u+16)-yAt(u-16),lit=sl>2,snow=top<snowLine&&v-top<(snowLine-top)*.6+8+Math.sin(u*.05)*6;
    const col=snow?(lit?pal.snowL:pal.snowS):(lit?pal.lit:pal.sh),ang=Math.atan2(sl,32)+(r()-.5)*.5,L=(4+r()*12)*K,dx=Math.cos(ang)*L,dy=Math.sin(ang)*L;
    brush(x,u*K-dx,v*K-dy,u*K+dx,v*K+dy,(1.2+r()*3)*K,col.replace('A',(.25+r()*.4).toFixed(2)));}
  for(const[px,ph]of R.pk)for(let k=0;k<4;k++){let u=px+(r()-.5)*40,v=ph+10;x.beginPath();x.moveTo(u*K,v*K);for(let s=0;s<6;s++){u+=(r()-.3)*10;v+=12+r()*8;x.lineTo(u*K,v*K);}x.strokeStyle=pal.gully;x.lineWidth=1.6*K;x.stroke();}
  const fg=x.createLinearGradient(0,(yb-150)*K,0,yb*K);fg.addColorStop(0,'rgba(20,30,64,0)');fg.addColorStop(1,pal.fog);x.fillStyle=fg;x.fillRect(0,0,P*K,PH);x.restore();}
function paintRidges(){const P=1600,c=cvs(P*K,PH),x=c.getContext('2d'),r=rng(31);
  paintRange(x,ridgeLine(1600,5,410,140,12),560,{top:'#121c3e',base:'#152246',lit:'rgba(62,82,134,A)',sh:'rgba(18,26,52,A)',snowL:'rgba(120,142,192,A)',snowS:'rgba(60,76,122,A)',gully:'rgba(12,18,40,.4)',fog:'rgba(28,42,82,.9)'},350,5,9000);
  const near=ridgeLine(1600,9,470,110,10);
  paintRange(x,near,560,{top:'#0a1129',base:'#0b1430',lit:'rgba(46,64,112,A)',sh:'rgba(6,10,26,A)',snowL:'rgba(150,172,218,A)',snowS:'rgba(48,62,108,A)',gully:'rgba(4,8,22,.6)',fog:'rgba(22,34,70,.85)'},420,9,9000);
  // watchtowers: painted silhouettes with lit windows
  near.pk.forEach(([px,ph],i)=>{if(i%2)return;const yy=near.ys[Math.round(((px%1600)+1600)%1600/2)]+2;x.fillStyle='#070b1c';x.fillRect((px-3)*K,(yy-18)*K,6*K,20*K);
    x.beginPath();x.moveTo((px-4)*K,(yy-18)*K);x.lineTo(px*K,(yy-32)*K);x.lineTo((px+4)*K,(yy-18)*K);x.fill();
    x.save();x.globalCompositeOperation='lighter';const gg=x.createRadialGradient(px*K,(yy-11)*K,0,px*K,(yy-11)*K,9*K);gg.addColorStop(0,'rgba(255,190,110,.9)');gg.addColorStop(.15,'rgba(255,170,90,.5)');gg.addColorStop(1,'rgba(255,150,80,0)');x.fillStyle=gg;x.fillRect((px-10)*K,(yy-21)*K,20*K,20*K);x.restore();});
  // painted forest band
  for(let i=0;i<1400;i++){const u=r()*1600,v=500+r()*24;brush(x,u*K,v*K,(u+(r()-.5)*2)*K,(v-4-r()*7)*K,(1.5+r()*2)*K,`rgba(${r()<.2?'40,56,96':'4,8,20'},${.5+r()*.4})`);}
  x.fillStyle='#050a1a';x.fillRect(0,512*K,1600*K,PH);return c;}
function paintMist(y,h,a){const c=cvs(PW,PH),x=c.getContext('2d'),r=rng(y|0),g=x.createLinearGradient(0,(y-h)*K,0,(y+h)*K);
  g.addColorStop(0,'rgba(26,38,80,0)');g.addColorStop(.5,`rgba(30,44,90,${a})`);g.addColorStop(1,'rgba(26,38,80,0)');x.fillStyle=g;x.fillRect(0,0,PW,PH);
  soft(x,6,x=>{for(let i=0;i<220;i++){const sx=r()*PW,sy=(y+(r()-.5)*h)*K,l=80+r()*200;brush(x,sx-l,sy,sx+l,sy+(r()-.5)*8,6+r()*14,`rgba(60,80,140,${.03+r()*.05})`);}});return c;}
// ---- PIXEL particles: snow + bats (SotN style) ----
let PC,PCX,FL,BATS,FARB,WIND=0,SNOWN=150,STREAKS=[];
function initParticles(){PC=cvs(PW,PH);PCX=PC.getContext('2d');const r=rng(9);STREAKS=[];for(let i=0;i<Math.round(WIND*40);i++)STREAKS.push({x:r()*PW,y:r()*PH,l:6+r()*18,v:.7+r()*.6});FL=[];for(let i=0;i<SNOWN;i++)FL.push({x:r()*PW,y:r()*PH,z:.3+r()*.7,ph:r()*6});
  BATS=[];for(let i=0;i<5;i++)BATS.push({x:r()*PW,y:30+r()*90,v:14+r()*16,ph:r()*6,a:6+r()*10});FARB=[];for(let i=0;i<14;i++)FARB.push({x:r()*PW,y:120+r()*60,v:3+r()*4,ph:r()*6});}
function drawParticles(dt){PCX.clearRect(0,0,PW,PH);
  if(WIND<.7)for(const b of BATS){b.x-=dt*(b.v+speed*.25*K);if(b.x<-10)b.x=PW+10;const bx=Math.round(b.x),by=Math.round(b.y+Math.sin(time*2+b.ph)*b.a),up=((time*9+b.ph)|0)&1;
    PCX.fillStyle='#04050c';PCX.fillRect(bx-1,by,3,2);const wing=up?[[-2,-1],[-3,-2],[-4,-2],[2,-1],[3,-2],[4,-2]]:[[-2,0],[-3,1],[-4,1],[2,0],[3,1],[4,1]];for(const[dx,dy]of wing)PCX.fillRect(bx+dx,by+dy,1,1);PCX.fillStyle='#ff4060';PCX.fillRect(bx,by,1,1);}
  if(WIND<.7)for(const b of FARB){b.x-=dt*(b.v+speed*.04*K);if(b.x<-4)b.x=PW+4;const up=((time*7+b.ph)|0)&1;PCX.fillStyle='rgba(10,14,30,.9)';PCX.fillRect(Math.round(b.x)-1,Math.round(b.y+Math.sin(time+b.ph)*3)-up,3,1);}
  for(const f of FL){f.y+=dt*28*f.z;f.x+=dt*(Math.sin(time+f.ph)*5-speed*f.z*.25-WIND*90*f.z);if(f.y>PH)f.y=-2;f.x=((f.x%PW)+PW)%PW;PCX.fillStyle=f.z>.75?'#eaf2ff':'#7f96c8';const s=f.z>.9?2:1;PCX.fillRect(Math.round(f.x),Math.round(f.y),s,s);}
  for(const w of STREAKS){w.x-=dt*WIND*260*w.v;if(w.x<-w.l)w.x=PW+w.l*2,w.y=Math.random()*PH;PCX.fillStyle='rgba(200,220,255,.18)';PCX.fillRect(Math.round(w.x),Math.round(w.y),Math.round(w.l),1);}
  if(MARK)drawPlayerMarker(PCX,Math.round(380*K),Math.round(648*K));ctx.drawImage(PC,0,0,LW,LH);}
let MARK=true;
