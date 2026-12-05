// ===== v9 STAGE 2: DEEPER TUNDRA — blizzard, half-buried colossal monuments, a vertical masonry playfield =====
const wpt=(cx,cy,a,X,Y)=>[cx+X*Math.cos(a)-Y*Math.sin(a),cy+X*Math.sin(a)+Y*Math.cos(a)];
function qpts(a,b,c,n){const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]]);}return o;}
function lpts(a,b,n){const o=[];for(let i=0;i<=n;i++)o.push([lerp(a[0],b[0],i/n),lerp(a[1],b[1],i/n)]);return o;}
function polyPts(poly,step){let o=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];o=o.concat(lpts(a,b,Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/(step||3)))));}return o;}
function inPoly(pt,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const[xi,yi]=poly[i],[xj,yj]=poly[j];if((yi>pt[1])!==(yj>pt[1])&&pt[0]<(xj-xi)*(pt[1]-yi)/(yj-yi)+xi)c=!c;}return c;}
function envTop(pts,bin){const m=new Map();for(const[x,y]of pts){const k=Math.round(x/bin);if(!m.has(k)||m.get(k)>y)m.set(k,y);}const e=[...m.keys()].sort((a,b)=>a-b).map(k=>[k*bin,m.get(k)]);return e.filter((q,i)=>{const a=e[i-1],b=e[i+1];return !(a&&b&&q[1]>a[1]+bin*3&&q[1]>b[1]+bin*3)&&!(a&&!b&&q[1]>a[1]+bin*4)&&!(!a&&b&&q[1]>b[1]+bin*4);});}
// snow that settles on whatever faces UP in world space (fixes v8: snow caps rotated together with tilted stone)
function capSil(p,pts,thick,t,o={}){const bin=o.bin||3,e=envTop(pts,bin);if(e.length<3)return;const r=rng((e[0][0]*7+e[0][1]*3)|0),mS=o.maxS||1.1;
  const th=e.map((q,i)=>{const a=e[Math.max(0,i-2)],b=e[Math.min(e.length-1,i+2)];const s=Math.abs((b[1]-a[1])/((b[0]-a[0])||1));return thick*clamp(1-s/mS)*(.75+.25*Math.sin(q[0]*.21+q[1]));});
  const runs=[];let run=[];e.forEach((q,i)=>{const gap=i>0&&q[0]-e[i-1][0]>bin*2.5;if(th[i]>.8&&!gap)run.push([q[0],q[1],th[i]]);else{if(run.length>2)runs.push(run);run=th[i]>.8?[[q[0],q[1],th[i]]]:[];}});if(run.length>2)runs.push(run);
  for(const R of runs){const L=R.length,tap=i=>Math.min(1,Math.min(i,L-1-i)/2.5+.15);
    p.shape('snow',t,c=>{c.moveTo(R[0][0],R[0][1]);for(let i=0;i<L;i++){const q=R[i];c.lineTo(q[0],q[1]-q[2]*.45*tap(i));}for(let i=L-1;i>=0;i--){const q=R[i];c.lineTo(q[0],q[1]+q[2]*.55*tap(i));}c.closePath();});
    if(L>4)p.line('snow',Math.min(1,t+.07),Math.max(1,thick*.14),c=>{for(let i=1;i<L-1;i++){const q=R[i],y=q[1]-q[2]*.4*tap(i);i===1?c.moveTo(q[0],y):c.lineTo(q[0],y);}});
    if(o.ic)for(let i=2;i<L-2;i+=2+((r()*5)|0)){if(r()<.45)continue;const q=R[i],y0=q[1]+q[2]*.5,Lg=3+r()*o.ic;p.shape('ice',.72,c=>{c.moveTo(q[0]-1.6,y0);c.lineTo(q[0]+1.6,y0);c.lineTo(q[0]+.3,y0+Lg);c.closePath();});}}}
// icicles hanging straight down (world) from a list of points
function hangIce(p,pts,maxL,seed){const r=rng(seed||5);for(const q of pts){if(r()<.4)continue;const L=4+r()*maxL;p.shape('ice',.7+r()*.15,c=>{c.moveTo(q[0]-2,q[1]);c.lineTo(q[0]+2,q[1]);c.lineTo(q[0]+.4,q[1]+L);c.closePath();});}}

// ---------- sky + far planes ----------
function paintSky9s2(){const c=paintSky2(),x=c.getContext('2d'),r=rng(2211);
  // rolling storm shelves with moon-lit rims
  soft(x,6*K,x=>{for(let b=0;b<4;b++){const y0=90+b*95;x.fillStyle=`rgba(${8+b*3},${12+b*4},${30+b*6},${.55-b*.08})`;x.beginPath();x.moveTo(0,(y0+60)*K);
      for(let u=0;u<=1280;u+=20)x.lineTo(u*K,(y0+Math.sin(u*.006+b*1.7)*26+Math.sin(u*.021+b)*9)*K);x.lineTo(1280*K,(y0+90)*K);x.closePath();x.fill();
      x.strokeStyle=`rgba(120,146,210,${.10-b*.02})`;x.lineWidth=(3+r()*3)*K;x.beginPath();for(let u=0;u<=1280;u+=20){const yy=(y0+Math.sin(u*.006+b*1.7)*26+Math.sin(u*.021+b)*9)*K;u?x.lineTo(u*K,yy):x.moveTo(0,yy);}x.stroke();}});
  soft(x,2*K,x=>{for(let i=0;i<160;i++){const u=r()*1280,v=r()*560,l=60+r()*200;brush(x,(u+l)*K,v*K,(u-l)*K,(v+4+(r()-.5)*6)*K,(1+r()*3)*K,`rgba(160,184,236,${.025+r()*.04})`);}});
  return c;}
// glacier ice cliffs + seracs between the mountains and the statues (paint, seamless 1600)
function paintIceCliffs9s2(){const P=1600,c=cvs(P*K,PH),x=c.getContext('2d'),r=rng(2231),T=u=>360+Math.sin(u/P*TAU*3+1)*30+Math.sin(u/P*TAU*7)*14;
  const g=x.createLinearGradient(0,320*K,0,560*K);g.addColorStop(0,'#26386a');g.addColorStop(1,'#1a2650');x.fillStyle=g;x.beginPath();x.moveTo(0,560*K);
  for(let u=0;u<=P;u+=10){const s=((u*7919)%37)<6?-(14+((u*13)%22)):0;x.lineTo(u*K,(T(u)+s)*K);}x.lineTo(P*K,560*K);x.closePath();x.fill();
  x.save();x.clip();for(let i=0;i<240;i++){const u=r()*P,w=(2+r()*7)*K,tp=T(u);x.fillStyle=r()<.5?`rgba(96,130,200,${.08+r()*.12})`:`rgba(8,12,34,${.12+r()*.2})`;x.fillRect(u*K,(tp-10)*K,w,(120+r()*120)*K);}
  for(let i=0;i<40;i++){const u=r()*P;x.fillStyle='rgba(150,190,240,.14)';x.fillRect(u*K,(T(u)+4)*K,1.5*K,(30+r()*80)*K);}x.restore();
  x.strokeStyle='rgba(170,196,240,.35)';x.lineWidth=2*K;x.beginPath();for(let u=0;u<=P;u+=10){u?x.lineTo(u*K,(T(u)+1)*K):x.moveTo(0,(T(u)+1)*K);}x.stroke();
  const f=x.createLinearGradient(0,330*K,0,560*K);f.addColorStop(0,'rgba(40,56,100,.35)');f.addColorStop(1,'rgba(44,60,106,.85)');x.fillStyle=f;x.fillRect(0,0,P*K,PH);return c;}
// colossal statues in the haze: 5 varied poses + a broken arch gate + receding colonnade (ink)
function robed9(p,x,yb,h,t,o){const w=h*.26;
  robed(p,x,yb,h,t,!!o.staff);
  // robe hem band with carved marks, extra folds, cracks
  p.rect('stone',t+.12,x-w*.74,yb-h*.08,w*1.48,h*.03);for(let k=0;k<9;k++)p.rect('stone',t-.2,x-w*.68+k*w*.16,yb-h*.075,Math.max(1,w*.04),h*.02);
  for(let k=0;k<4;k++)p.line('stone',t+.18,Math.max(1,h*.004),c=>{c.moveTo(x-w*.3+k*w*.22,yb-h*.7);c.quadraticCurveTo(x-w*.2+k*w*.24,yb-h*.4,x-w*.34+k*w*.3,yb-h*.05);});
  p.line('stone',t-.25,Math.max(1,h*.004),c=>{c.moveTo(x+w*.1,yb-h*.6);c.lineTo(x+w*.2,yb-h*.5);c.lineTo(x+w*.12,yb-h*.42);});
  if(o.sword){p.shape('metal',.3,c=>{c.moveTo(x-w*.06,yb-h*.62);c.lineTo(x+w*.06,yb-h*.62);c.lineTo(x+w*.04,yb-h*.12);c.lineTo(x,yb-h*.06);c.lineTo(x-w*.04,yb-h*.12);c.closePath();});
    p.rect('metal',.45,x-w*.28,yb-h*.66,w*.56,h*.02);p.shape('stone',t+.15,c=>c.ellipse(x,yb-h*.67,w*.2,h*.03,0,0,TAU));p.circ('glow',.8,x,yb-h*.7,Math.max(1.5,h*.008));}
  if(o.ring){p.line('stone',t+.1,Math.max(2,h*.012),c=>c.ellipse(x,yb-h*.93,w*.42,h*.05,0,0,TAU));}}
function bakeFarStatues9s2(){const p=Painter(2400,.62,2221),B=520,r=p.r;
  // headless statue first (the erase only touches it)
  robed9(p,1880,B,300,.36,{});p.erase(c=>{c.moveTo(1800,B-330);c.lineTo(1960,B-330);c.lineTo(1960,B-262);c.lineTo(1905,B-248);c.lineTo(1880,B-262);c.lineTo(1850,B-246);c.lineTo(1800,B-258);c.closePath();});
  snowTop(p,1850,B-252,60,.85,false);
  // broken arch gate
  for(const ax of[1460,1660]){stone(p,ax-22,B-250,44,250,.34,{rh:10});p.rect('stone',.48,ax-26,B-256,52,10);snowTop(p,ax-26,B-256,52,.82,false);}
  p.shape('stone',.34,c=>{c.moveTo(1438,B-246);c.quadraticCurveTo(1440,B-372,1560,B-376);c.lineTo(1580,B-376);c.lineTo(1592,B-350);c.lineTo(1572,B-344);c.quadraticCurveTo(1478,B-336,1482,B-246);c.closePath();});
  snowTop(p,1500,B-374,70,.82,false);p.circ('glow',.75,1560,B-356,3);
  // receding colonnade with fallen drums + long stair
  for(let i=0;i<12;i++){const xx=520+i*58,h=50+((i*37)%70);stone(p,xx,B-h,16,h,.36,{rh:6});p.erase(c=>{c.moveTo(xx-4,B-h-20);c.lineTo(xx-4,B-h+8);c.lineTo(xx+20,B-h+((i*13)%14));c.lineTo(xx+20,B-h-20);c.closePath();});snowTop(p,xx,B-h+8,16,.8,false);}
  p.rect('stone',.34,540,B-120,640,8);
  for(let k=0;k<7;k++)p.rect('stone',.3+k*.02,1150-k*14,B-k*8-8,140+k*28,8);
  robed9(p,300,B,320,.38,{staff:1});robed9(p,820,B,360,.37,{sword:1});robed9(p,1240,B,460,.35,{ring:1});robed9(p,2200,B,300,.38,{staff:1});
  for(let i=0;i<20;i++){const xx=r()*2400,s=6+r()*16;p.shape('rock',.25,c=>{c.moveTo(xx,B);c.lineTo(xx+s*.4,B-s);c.lineTo(xx+s,B-s*.6);c.lineTo(xx+s*1.3,B);c.closePath();});}
  p.rect('rock',.2,0,B-4,2400,60);return p;}
// buried city under the drifts: domes, gables, a sunken gate, obelisks (ink)
function dome9(p,x,yb,R,t){const pts=[];for(let i=0;i<=40;i++){const a=Math.PI+i/40*Math.PI;pts.push([x+Math.cos(a)*R,yb+Math.sin(a)*R*.85]);}
  p.shape('stone',t,c=>{c.moveTo(x-R,yb);c.ellipse(x,yb,R,R*.85,0,Math.PI,TAU);c.closePath();});
  p.shape('stone',t+.2,c=>{c.moveTo(x+R*.15,yb-R*.84);c.ellipse(x,yb,R,R*.85,0,-Math.PI/2+.15,0);c.lineTo(x+R*.35,yb);c.closePath();});
  for(let k=1;k<6;k++){const f=-1+k/3;p.line('stone',t-.18,Math.max(1,R*.03),c=>{c.moveTo(x+f*R*.95,yb);c.quadraticCurveTo(x+f*R*.7,yb-R*.75,x,yb-R*.85);});}
  p.rect('stone',t+.1,x-R*.12,yb-R*1.02,R*.24,R*.18);p.shape('stone',t+.25,c=>{c.moveTo(x-R*.08,yb-R*1.02);c.lineTo(x,yb-R*1.2);c.lineTo(x+R*.08,yb-R*1.02);c.closePath();});
  p.shape('stone',.04,c=>c.ellipse(x-R*.4,yb-R*.42,R*.16,R*.1,-.4,0,TAU));
  capSil(p,pts,Math.max(4,R*.09),.86,{ic:6});}
function bakeBuriedCity9s2(){const p=Painter(2000,.48,2241),r=p.r,B=566;
  p.shape('snow',.34,c=>{c.moveTo(0,720);for(let u=0;u<=2000;u+=10)c.lineTo(u,B-6-Math.sin(u/2000*TAU*4)*10-Math.sin(u*.013)*5);c.lineTo(2000,720);c.closePath();});
  dome9(p,180,B,90,.3);dome9(p,700,B+10,130,.28);dome9(p,1460,B,70,.3);dome9(p,1780,B+8,110,.29);
  // gabled roofs poking out of the snow
  for(const[gx,gw,gh]of[[400,120,70],[1040,160,90],[1230,90,56]]){const poly=[[gx-gw/2,B],[gx,B-gh],[gx+gw/2,B]];p.shape('roof',.3,c=>{c.moveTo(...poly[0]);c.lineTo(...poly[1]);c.lineTo(...poly[2]);c.closePath();});
    p.shape('roof',.5,c=>{c.moveTo(gx,B-gh);c.lineTo(gx+gw/2,B);c.lineTo(gx+gw*.2,B);c.closePath();});for(let k=1;k<6;k++)p.line('roof',.16,1.5,c=>{c.moveTo(gx-gw/2*k/6,B-gh+gh*k/6);c.lineTo(gx+gw/2*k/6,B-gh+gh*k/6);});
    p.rect('stone',.4,gx-4,B-gh-14,8,16);capSil(p,polyPts(poly,3),5,.86,{maxS:1.6});}
  // a sunken gate with steps going down into the drift; faint cold light inside
  {const gx=900;stone(p,gx-60,B-120,24,120,.32,{rh:8});stone(p,gx+36,B-120,24,120,.32,{rh:8});p.shape('stone',.3,c=>{c.moveTo(gx-64,B-118);c.quadraticCurveTo(gx,B-190,gx+64,B-118);c.lineTo(gx+64,B-104);c.quadraticCurveTo(gx,B-168,gx-64,B-104);c.closePath();});
    p.shape('stone',.05,c=>{c.moveTo(gx-36,B);c.lineTo(gx-36,B-100);c.quadraticCurveTo(gx,B-150,gx+36,B-100);c.lineTo(gx+36,B);c.closePath();});p.shape('glow',.35,c=>c.ellipse(gx,B-40,18,26,0,0,TAU));
    for(let k=0;k<5;k++)p.rect('stone',.26+k*.04,gx-36+k*3,B-12+k*4,72-k*6,4);capSil(p,qpts([gx-64,B-118],[gx,B-190],[gx+64,B-118],30),6,.88,{ic:8});}
  // obelisks + broken spires
  for(const[ox,oh]of[[300,150],[560,110],[1160,180],[1620,130],[1950,90]]){p.shape('stone',.32,c=>{c.moveTo(ox-12,B);c.lineTo(ox-8,B-oh);c.lineTo(ox,B-oh-18);c.lineTo(ox+8,B-oh);c.lineTo(ox+12,B);c.closePath();});
    p.shape('stone',.5,c=>{c.moveTo(ox,B-oh-18);c.lineTo(ox+8,B-oh);c.lineTo(ox+12,B);c.lineTo(ox+3,B);c.closePath();});for(let k=0;k<3;k++)rune(p,ox,B-oh+24+k*26,6,k+ox,1.4);}
  // drift front swallowing everything
  p.shape('snow',.5,c=>{c.moveTo(0,720);for(let u=0;u<=2000;u+=10)c.lineTo(u,B+14-Math.sin(u/2000*TAU*5+1)*12-Math.sin(u*.02)*4);c.lineTo(2000,720);c.closePath();});
  for(let i=0;i<120;i++)p.rect('snow',r()<.5?.62:.3,r()*2000,B+10+r()*60,10+r()*30,1.5);
  return p;}
// mid drifts (pixel): toppled columns, drums, broken aqueduct, a buried statue torso
function bakeDrifts9s2(){const p=Painter(1600,.32,2251),r=p.r;
  const band=(y0,amp,t,f,ph)=>p.shape('snow',t,c=>{c.moveTo(0,720);for(let x=0;x<=1600;x+=8)c.lineTo(x,y0-Math.sin(x/1600*TAU*f+ph)*amp-Math.sin(x*.011+ph)*amp*.35);c.lineTo(1600,720);c.closePath();});
  band(500,14,.32,3,1);
  // broken aqueduct
  for(let i=0;i<6;i++){const ax=1080+i*70;stone(p,ax,440,18,100,.34,{rh:7});if(i<5&&i!==3){p.shape('stone',.34,c=>{c.moveTo(ax+18,452);c.quadraticCurveTo(ax+44,420,ax+70,452);c.lineTo(ax+70,440);c.lineTo(ax+18,440);c.closePath();});}}
  p.rect('stone',.42,1076,432,250,10);p.rect('stone',.42,1380,432,40,10);snowTop(p,1076,432,250,.85,true);snowTop(p,1380,432,40,.85,true);
  // buried statue torso (hood + shoulders) upright
  {const tx=330,ty=540;p.shape('stone',.34,c=>{c.moveTo(tx-60,ty+10);c.quadraticCurveTo(tx-58,ty-40,tx-24,ty-52);c.quadraticCurveTo(tx-26,ty-100,tx,ty-104);c.quadraticCurveTo(tx+26,ty-100,tx+24,ty-52);c.quadraticCurveTo(tx+58,ty-40,tx+60,ty+10);c.closePath();});
    p.shape('stone',.55,c=>{c.moveTo(tx+4,ty-104);c.quadraticCurveTo(tx+26,ty-100,tx+24,ty-52);c.quadraticCurveTo(tx+58,ty-40,tx+60,ty+10);c.lineTo(tx+20,ty+10);c.closePath();});
    p.shape('stone',.04,c=>c.ellipse(tx,ty-78,12,14,0,0,TAU));p.circ('glow',.85,tx-4,ty-80,1.6);p.circ('glow',.85,tx+4,ty-80,1.6);snowTop(p,tx-56,ty-44,32,.88,false);snowTop(p,tx+24,ty-44,32,.88,false);snowTop(p,tx-12,ty-102,24,.9,false);}
  fallenColumn(p,140,526,200,18,-.08,.4);fallenColumn(p,960,532,300,22,.05,.38);
  for(const[x,R]of[[560,20],[620,15],[1450,24],[1500,14]]){p.shape('stone',.36,c=>c.ellipse(x,540,R*1.2,R,0,0,TAU));p.shape('stone',.6,c=>c.ellipse(x+R*.3,540-R*.2,R*.6,R*.6,0,0,TAU));p.shape('stone',.1,c=>c.ellipse(x,540,R*.25,R*.22,0,0,TAU));snowTop(p,x-R,540-R+2,R*2,.85,false);}
  for(const[x,h]of[[760,110],[1250,80],[40,90]]){stone(p,x-16,548-h,32,h,.36,{rh:8});for(let k=0;k<3;k++)p.rect('stone',.15,x-10+k*9,548-h,2,h);p.erase(c=>{c.moveTo(x-20,548-h-30);c.lineTo(x-20,548-h+12);c.lineTo(x+4,548-h);c.lineTo(x+20,548-h+16);c.lineTo(x+20,548-h-30);c.closePath();});snowTop(p,x-16,548-h+14,32,.85,true);}
  band(552,16,.42,2,2);for(let i=0;i<170;i++){const x=r()*1600,y=520+r()*90;p.rect('snow',r()<.5?.62:.24,x,y,14+r()*34,1.6);}
  for(let i=0;i<14;i++){const x=r()*1600;p.rect('pine',.25,x,560+r()*20,2,18+r()*14);}
  band(600,12,.5,4,3);return p;}
// giant carved faces jutting from the drifts — snow now settles on their upward faces in world space
function carvedFace9(p,cx,cy,s,rot,t,o={}){carvedFace(p,cx,cy,s,rot,t,Object.assign({nosnow:1},o));const w=s*.78,W=q=>wpt(cx,cy,rot,q[0],q[1]);
  let out=[...qpts([-w,-s*.75],[-w*1.05,s*.3],[-w*.55,s*.85],120),...qpts([-w*.55,s*.85],[0,s*1.12],[w*.55,s*.85],120),...qpts([w*.55,s*.85],[w*1.05,s*.3],[w,-s*.75],120),...qpts([w,-s*.75],[0,-s*1.1],[-w,-s*.75],200)];
  if(o.crown)for(let k=-2;k<=2;k++){const xx=k*w*.42;out=out.concat(lpts([xx-s*.1,-s*.78],[xx,-s*1.12],30),lpts([xx,-s*1.12],[xx+s*.1,-s*.78],30));}
  const er=[[-w*1.1,-s*1.2],[-w*.3,-s*1.2],[-w*.5,-s*.86],[-w*.8,-s*.92],[-w*.95,-s*.6],[-w*1.1,-s*.55]];const orig=out.slice();
  out=out.filter(q=>!inPoly(q,er)).concat(polyPts(er,3).filter(q=>inPoly(q,orig)));
  capSil(p,out.map(W),s*.085,.92,{ic:s*.08});
  capSil(p,lpts([-w*1.02,-s*.78],[w*1.02,-s*.78],150).filter(q=>!inPoly(q,er)).map(W),s*.045,.88,{maxS:.9});
  capSil(p,[...qpts([-w*.85,-s*.36],[-w*.4,-s*.5],[0,-s*.36],60),...qpts([0,-s*.36],[w*.4,-s*.5],[w*.85,-s*.36],60)].map(W),s*.045,.9,{maxS:.9,ic:s*.05});
  capSil(p,qpts([-w*.3,s*.42],[0,s*.38],[w*.3,s*.42],40).map(W),s*.03,.86,{maxS:.8});}
function bakeFaces9s2(){const p=Painter(2000,.16,2261);
  carvedFace9(p,1100,500,80,.12,.3,{crown:true,closed:true});p.shape('snow',.6,c=>{c.moveTo(960,620);c.quadraticCurveTo(1060,540,1120,560);c.quadraticCurveTo(1200,550,1260,620);c.closePath();});
  carvedFace9(p,520,560,150,-.18,.32,{closed:true});p.shape('snow',.62,c=>{c.moveTo(250,640);c.quadraticCurveTo(420,560,560,600);c.quadraticCurveTo(700,560,820,640);c.closePath();});
  carvedFace9(p,1560,520,120,.5,.32,{crown:true});p.shape('snow',.62,c=>{c.moveTo(1360,640);c.quadraticCurveTo(1500,540,1620,580);c.quadraticCurveTo(1740,570,1820,640);c.closePath();});
  p.rect('snow',.55,0,612,2000,60);return p;}
// ---------- near colossal monuments (ink) ----------
// one finger bone: tapered capsule a->b, shaded, crease at the joint; returns its outline points (world)
function phalanx(p,a,b,w0,w1,t,o={}){const ang=Math.atan2(b[1]-a[1],b[0]-a[0]),nx=-Math.sin(ang),ny=Math.cos(ang);
  p.shape('stone',t,c=>{c.moveTo(a[0]+nx*w0/2,a[1]+ny*w0/2);c.lineTo(b[0]+nx*w1/2,b[1]+ny*w1/2);c.arc(b[0],b[1],w1/2,ang+Math.PI/2,ang-Math.PI/2,true);c.lineTo(a[0]-nx*w0/2,a[1]-ny*w0/2);c.arc(a[0],a[1],w0/2,ang-Math.PI/2,ang+Math.PI/2,true);c.closePath();});
  const sd=(nx>0?1:-1),lit=f=>[lerp(a[0],b[0],f)+nx*sd*lerp(w0,w1,f)*.28,lerp(a[1],b[1],f)+ny*sd*lerp(w0,w1,f)*.28];
  p.line('stone',t+.26,lerp(w0,w1,.5)*.2,c=>{c.moveTo(...lit(.05));c.lineTo(...lit(.95));});
  p.line('stone',t-.2,lerp(w0,w1,.5)*.14,c=>{const q=f=>[lerp(a[0],b[0],f)-nx*sd*lerp(w0,w1,f)*.34,lerp(a[1],b[1],f)-ny*sd*lerp(w0,w1,f)*.34];c.moveTo(...q(.1));c.lineTo(...q(.9));});
  // joint creases
  for(const f of[.1])p.line('stone',t-.24,Math.max(1.4,w0*.04),c=>{const cx=lerp(a[0],b[0],f),cy=lerp(a[1],b[1],f);c.moveTo(cx-nx*w0*.36,cy-ny*w0*.36);c.quadraticCurveTo(cx+Math.cos(ang)*w0*.06,cy+Math.sin(ang)*w0*.06,cx+nx*w0*.36,cy+ny*w0*.36);});
  if(o.nail){const nb=[lerp(a[0],b[0],.62)+nx*sd*w1*.05,lerp(a[1],b[1],.62)+ny*sd*w1*.05];p.shape('stone',t+.32,c=>c.ellipse(lerp(nb[0],b[0],.5),lerp(nb[1],b[1],.5),Math.hypot(b[0]-nb[0],b[1]-nb[1])*.55,w1*.3,ang,0,TAU));}
  const pts=[];for(let i=0;i<=12;i++){const f=i/12,ww=lerp(w0,w1,f)/2;pts.push([lerp(a[0],b[0],f)+nx*ww,lerp(a[1],b[1],f)+ny*ww],[lerp(a[0],b[0],f)-nx*ww,lerp(a[1],b[1],f)-ny*ww]);}
  for(let i=0;i<=10;i++){const aa=ang-Math.PI/2+i/10*Math.PI;pts.push([b[0]+Math.cos(aa)*w1/2,b[1]+Math.sin(aa)*w1/2]);}
  return {pts,under:lpts([a[0]-nx*sd*w0*.45,a[1]-ny*sd*w0*.45],[b[0]-nx*sd*w1*.45,b[1]-ny*sd*w1*.45],5)};}
function finger9(p,x,y,ang,lens,w,curl,t,o={}){let a=[x,y],an=ang,ww=w;const segs=[];
  lens.forEach((L,i)=>{if(i)an+=curl[i-1];const b=[a[0]+Math.cos(an)*L,a[1]+Math.sin(an)*L],w1=ww*.86;const last=i===lens.length-1;
    if(i)p.shape('stone',t+.02,c=>c.arc(a[0],a[1],ww*.55,0,TAU)); // knuckle bump under the next bone
    const s=phalanx(p,a,b,ww,w1,t+(i%2?.03:0),{nail:last&&!o.broken});segs.push({a,b,an,w1,s});
    if(o.ring&&i===0){const f=[lerp(a[0],b[0],.55),lerp(a[1],b[1],.55)],nx=-Math.sin(an),ny=Math.cos(an);p.line('metal',.42,ww*.2,c=>{c.moveTo(f[0]-nx*ww*.54,f[1]-ny*ww*.54);c.lineTo(f[0]+nx*ww*.54,f[1]+ny*ww*.54);});p.circ('glow',.88,f[0]+nx*ww*.1,f[1]+ny*ww*.1,ww*.11);}
    capSil(p,s.pts,10,.9,{ic:12});hangIce(p,s.under.filter(()=>Math.abs(Math.cos(an))>.5),18,(x*3+i)|0);
    a=b;ww=w1;});
  if(o.broken){const g=segs[segs.length-1];p.shape('stone',.06,c=>c.ellipse(g.b[0],g.b[1],g.w1*.42,g.w1*.22,g.an+Math.PI/2,0,TAU));p.shape('stone',.42,c=>c.ellipse(g.b[0]+2,g.b[1]-2,g.w1*.2,g.w1*.1,g.an+Math.PI/2,0,TAU));}
  return segs;}
function fallenHood9(p,cx,cy,s,rot){const W=q=>wpt(cx,cy,rot,q[0],q[1]);
  const hood=[...qpts([0,-s*1.15],[-s*.62,-s*.75],[-s*.82,s*.55],60),...qpts([-s*.82,s*.55],[0,s*.8],[s*.82,s*.55],60),...qpts([s*.82,s*.55],[s*.62,-s*.75],[0,-s*1.15],60)];
  xfDo(p,cx,cy,rot,1,()=>{
    p.shape('stone',.28,c=>{c.moveTo(0,-s*1.15);c.quadraticCurveTo(-s*.62,-s*.75,-s*.82,s*.55);c.quadraticCurveTo(0,s*.8,s*.82,s*.55);c.quadraticCurveTo(s*.62,-s*.75,0,-s*1.15);c.closePath();});
    p.shape('stone',.46,c=>{c.moveTo(0,-s*1.15);c.quadraticCurveTo(s*.62,-s*.75,s*.82,s*.55);c.quadraticCurveTo(s*.5,s*.7,s*.3,s*.72);c.quadraticCurveTo(s*.42,-s*.4,0,-s*1.15);c.closePath();});
    for(let k=-3;k<=3;k++)if(k)p.line('stone',k<0?.14:.34,Math.max(1.5,s*.012),c=>{c.moveTo(k*s*.04,-s*1.05);c.quadraticCurveTo(k*s*.2,-s*.4,k*s*.24,s*.62);});
    // carved hem band along the hood opening
    p.line('stone',.56,s*.07,c=>c.ellipse(0,s*.02,s*.47,s*.6,0,0,TAU));
    for(let k=0;k<14;k++){const a=k/14*TAU;p.rect('stone',.2,Math.cos(a)*s*.47-2,s*.02+Math.sin(a)*s*.6-2,4,4);}
    // the face deep in shadow, two cold eyes still lit
    p.shape('stone',.1,c=>c.ellipse(0,s*.04,s*.42,s*.55,0,0,TAU));p.shape('stone',.03,c=>c.ellipse(-s*.08,s*.04,s*.32,s*.5,0,0,TAU));
    p.shape('stone',.12,c=>{c.moveTo(-s*.3,-s*.12);c.quadraticCurveTo(0,-s*.24,s*.3,-s*.12);c.lineTo(s*.26,-s*.04);c.quadraticCurveTo(0,-s*.14,-s*.26,-s*.04);c.closePath();});
    p.shape('stone',.1,c=>{c.moveTo(-s*.04,-s*.06);c.lineTo(s*.04,-s*.06);c.lineTo(s*.07,s*.18);c.lineTo(-s*.07,s*.18);c.closePath();});
    for(const sd of[-1,1]){p.shape('glow',.75,c=>c.ellipse(sd*s*.15,-s*.02,s*.07,s*.03,0,0,TAU));p.shape('glow',.95,c=>c.ellipse(sd*s*.15,-s*.02,s*.02,s*.01,0,0,TAU));}
    // broken neck: the snapped base shows rough inner stone
    p.shape('stone',.08,c=>{c.moveTo(-s*.5,s*.66);c.lineTo(-s*.3,s*.82);c.lineTo(-s*.1,s*.74);c.lineTo(s*.08,s*.88);c.lineTo(s*.3,s*.76);c.lineTo(s*.5,s*.68);c.quadraticCurveTo(0,s*.62,-s*.5,s*.66);c.closePath();});
    p.line('stone',.04,Math.max(2,s*.012),c=>{c.moveTo(s*.35,-s*.6);c.lineTo(s*.22,-s*.42);c.lineTo(s*.34,-s*.26);c.lineTo(s*.25,-s*.1);});
    p.line('stone',.04,Math.max(2,s*.012),c=>{c.moveTo(-s*.5,-s*.2);c.lineTo(-s*.38,s*.0);c.lineTo(-s*.52,s*.2);});});
  capSil(p,hood.map(W),s*.08,.92,{ic:s*.09});
  capSil(p,qpts([-s*.3,-s*.12],[0,-s*.24],[s*.3,-s*.12],60).map(W),s*.035,.86,{maxS:.9});}
function bakeMonuments9s2(){const p=Painter(2600,.16,2271),r=p.r;
  // ---- the giant hand (~9x player): forearm out of the snow, carved bracer, curled grasping fingers, opposing thumb
  const hx=380,hb=700;
  p.shape('stone',.24,c=>{c.moveTo(hx-120,hb+20);c.lineTo(hx-118,hb-150);c.lineTo(hx+112,hb-150);c.lineTo(hx+120,hb+20);c.closePath();});
  p.shape('stone',.46,c=>{c.moveTo(hx+40,hb-150);c.lineTo(hx+112,hb-150);c.lineTo(hx+120,hb+20);c.lineTo(hx+52,hb+20);c.closePath();});
  p.rect('stone',.34,hx-128,hb-176,252,34);p.rect('stone',.56,hx-128,hb-176,252,5);p.rect('stone',.1,hx-128,hb-146,252,4);
  for(let k=0;k<7;k++){p.rect('stone',.12,hx-118+k*34,hb-168,3,20);if(k===3)rune(p,hx-100+k*34,hb-159,8,k,2);else p.shape('stone',.1,c=>{const X=hx-104+k*34;c.moveTo(X,hb-166);c.lineTo(X+8,hb-158);c.lineTo(X,hb-150);c.closePath();});}
  const palm=[[hx-132,hb-176],[hx-142,hb-282],[hx-70,hb-314],[hx+40,hb-310],[hx+112,hb-268],[hx+124,hb-176]];
  p.shape('stone',.27,c=>{c.moveTo(...palm[0]);c.lineTo(...palm[1]);c.quadraticCurveTo(hx-120,hb-312,...palm[2]);c.quadraticCurveTo(hx-10,hb-322,...palm[3]);c.quadraticCurveTo(hx+96,hb-300,...palm[4]);c.lineTo(...palm[5]);c.closePath();});
  p.shape('stone',.48,c=>{c.moveTo(hx+40,hb-310);c.quadraticCurveTo(hx+96,hb-300,hx+112,hb-268);c.lineTo(hx+124,hb-176);c.lineTo(hx+60,hb-176);c.quadraticCurveTo(hx+70,hb-250,hx+40,hb-310);c.closePath();});
  for(const[ax,ay,bx,by]of[[hx-110,hb-250,hx+30,hb-218],[hx-90,hb-280,hx+60,hb-262]])p.line('stone',.1,2.5,c=>{c.moveTo(ax,ay);c.quadraticCurveTo((ax+bx)/2,(ay+by)/2+14,bx,by);});
  p.line('stone',.05,3,c=>{c.moveTo(hx-70,hb-300);c.lineTo(hx-40,hb-250);c.lineTo(hx-64,hb-206);c.lineTo(hx-30,hb-178);});
  finger9(p,hx+72,hb-298,-1.36,[104,78,54],46,[.52,.62],.36);
  finger9(p,hx+8,hb-312,-1.58,[118,88,60],50,[.44,.56],.32,{ring:1});
  finger9(p,hx-56,hb-306,-1.76,[106,72],46,[.4],.3,{broken:1});
  finger9(p,hx-118,hb-284,-1.98,[82,60,44],40,[.36,.46],.28);
  finger9(p,hx+112,hb-214,-.52,[92,72],54,[-.68],.42);
  capSil(p,polyPts(palm,3),12,.9,{ic:14});
  // the broken fingertip lying in the snow
  {const s=phalanx(p,[hx+210,hb-30],[hx+268,hb-44],38,32,.34,{nail:1});p.shape('stone',.06,c=>c.ellipse(hx+210,hb-30,8,17,-.24,0,TAU));capSil(p,s.pts,8,.9);}
  p.shape('snow',.82,c=>{c.moveTo(hx-320,hb+30);c.quadraticCurveTo(hx-150,hb-96,hx,hb-70);c.quadraticCurveTo(hx+170,hb-90,hx+340,hb+30);c.closePath();});
  // ---- the toppled fluted column, fractured in two, running off the top (~15x player)
  const col=(ox,oy,a,L,R,t,brk)=>{xfDo(p,ox,oy,a,1,()=>{p.rect('stone',t,0,-R,L,R*2);p.rect('stone',t+.24,0,-R,L,R*.42);p.rect('stone',t-.2,0,R*.55,L,R*.45);
      for(let k=1;k<8;k++){const yy=-R+k*R*2/8;p.rect('stone',t-.16,0,yy-2,L,3.2);p.rect('stone',t+.3,0,yy+1.2,L,1.4);}
      for(let xb=50;xb<L-30;xb+=170){p.rect('stone',t+.04,xb,-R-7,28,R*2+14);p.rect('stone',t+.34,xb+22,-R-7,6,R*2+14);p.rect('stone',t-.24,xb,-R-7,4,R*2+14);
        for(let j=0;j<6;j++)p.shape('stone',t-.26,c=>{const yy=-R+6+j*(R*2-12)/5;c.moveTo(xb+8,yy-4);c.lineTo(xb+18,yy);c.lineTo(xb+8,yy+4);c.closePath();});}
      for(let k=0;k<4;k++)rune(p,120+k*36,-R*.15,12,k+2,2.4);
      for(let i=0;i<10;i++){const xc=20+r()*(L-40),sd=r()<.5?-1:1,sz=6+r()*14;p.erase(c=>{c.moveTo(xc-sz,sd*(R+1));c.lineTo(xc,sd*(R-sz*.7));c.lineTo(xc+sz*.8,sd*(R+1));c.closePath();});}
      p.line('stone',.05,2.5,c=>{let X=r()*L*.6+40,Y=-R*.6;c.moveTo(X,Y);for(let k=0;k<5;k++){X+=10+r()*24;Y+=(r()-.3)*20;c.lineTo(X,Y);}});
      if(brk==='top'){p.erase(c=>{c.moveTo(L-30,-R-12);c.lineTo(L+20,-R-12);c.lineTo(L+20,R+12);c.lineTo(L-6,R+12);c.lineTo(L-22,R*.4);c.lineTo(L-2,0);c.lineTo(L-26,-R*.5);c.closePath();});}
      if(brk==='bot'){p.shape('stone',.08,c=>{c.moveTo(-2,-R);c.lineTo(18,-R*.5);c.lineTo(4,0);c.lineTo(22,R*.45);c.lineTo(-2,R);c.closePath();});}});};
  const A=[1180,700,-1.18],R=70,LA=470;col(A[0],A[1],A[2],LA,R,.26,'top');
  const Bo=wpt(A[0],A[1],A[2],LA+34,-12);col(Bo[0],Bo[1],-1.24,900,R*.97,.27,'bot');
  // snow + icicles in WORLD space: on the band ledges (they face up), on the fracture, hanging from the underside
  for(let xb=50;xb<LA-30;xb+=170)capSil(p,lpts([xb+28,-R-7],[xb+28,R+7],20).map(q=>wpt(A[0],A[1],A[2],q[0],q[1])),9,.9,{ic:16,maxS:.9});
  for(let xb=50;xb<900-30;xb+=170)capSil(p,lpts([xb+28,-R-7],[xb+28,R+7],20).map(q=>wpt(Bo[0],Bo[1],-1.24,q[0],q[1])),9,.9,{ic:16,maxS:.9});
  capSil(p,lpts([LA-26,-R*.5],[LA-2,0],10).concat(lpts([LA-2,0],[LA-22,R*.4],10)).map(q=>wpt(A[0],A[1],A[2],q[0],q[1])),8,.88,{maxS:1.4});
  hangIce(p,lpts([20,R],[LA-30,R],14).map(q=>wpt(A[0],A[1],A[2],q[0],q[1])),26,77);hangIce(p,lpts([20,R],[700,R],20).map(q=>wpt(Bo[0],Bo[1],-1.24,q[0],q[1])),30,78);
  // shards falling from the fracture
  for(let i=0;i<6;i++){const q=wpt(A[0],A[1],A[2],LA+12+r()*16,(r()-.5)*R*2.2),s=4+r()*7;p.shape('stone',.3,c=>{c.moveTo(q[0],q[1]-s);c.lineTo(q[0]+s,q[1]);c.lineTo(q[0]-s*.3,q[1]+s*.8);c.closePath();});}
  // fallen drums at the base (fluted rims)
  for(const[x,y,rx,ry]of[[1350,664,70,44],[1462,694,54,34],[1040,700,46,30]]){p.shape('stone',.24,c=>c.ellipse(x,y,rx,ry,0,0,TAU));p.shape('stone',.5,c=>c.ellipse(x+rx*.3,y-ry*.2,rx*.58,ry*.7,0,0,TAU));
    for(let k=0;k<14;k++){const aa=k/14*TAU;p.rect('stone',.1,x+rx*.3+Math.cos(aa)*rx*.56,y-ry*.2+Math.sin(aa)*ry*.68,3,3);}
    p.shape('stone',.04,c=>c.ellipse(x+rx*.3,y-ry*.2,rx*.16,ry*.2,0,0,TAU));const pts=[];for(let i=0;i<=30;i++){const aa=Math.PI+i/30*Math.PI;pts.push([x+Math.cos(aa)*rx,y+Math.sin(aa)*ry]);}capSil(p,pts,8,.9,{ic:8});}
  // ---- carved stele, snapped diagonally, relief of a robed figure + glyph columns
  {const sx=1700,top=[[1630,452],[1770,404]];p.shape('stone',.28,c=>{c.moveTo(1630,720);c.lineTo(...top[0]);c.lineTo(1700,428);c.lineTo(1722,436);c.lineTo(...top[1]);c.lineTo(1770,720);c.closePath();});
    p.shape('stone',.5,c=>{c.moveTo(1740,416);c.lineTo(1770,404);c.lineTo(1770,720);c.lineTo(1742,720);c.closePath();});p.rect('stone',.16,1640,470,4,250);p.rect('stone',.16,1726,440,4,280);
    p.shape('stone',.14,c=>{c.moveTo(1668,690);c.lineTo(1676,560);c.quadraticCurveTo(1686,520,1698,522);c.quadraticCurveTo(1710,520,1716,560);c.lineTo(1726,690);c.closePath();});
    p.shape('stone',.34,c=>{c.moveTo(1672,688);c.lineTo(1679,566);c.quadraticCurveTo(1688,530,1698,531);c.quadraticCurveTo(1708,530,1713,566);c.lineTo(1722,688);c.closePath();});p.circ('glow',.8,1698,546,2.2);
    for(let k=0;k<6;k++)p.rect('stone',.1,1650,480+k*36,10,4);for(let k=0;k<6;k++)p.rect('stone',.1,1740,470+k*38,12,4);rune(p,1745,560,10,3,2.2);
    capSil(p,lpts(top[0],[1700,428],20).concat(lpts([1700,428],[1722,436],6),lpts([1722,436],top[1],12)),9,.9,{ic:12,maxS:1.4});}
  // ---- the fallen colossus head (~10x player), snow now lies on its upward faces
  fallenHood9(p,2150,560,230,1.32);
  {const q=[[1960,690],[1990,640],[2050,650],[2070,700]];p.shape('stone',.34,c=>{c.moveTo(...q[0]);q.forEach(v=>c.lineTo(...v));c.closePath();});capSil(p,polyPts(q,3),9,.9);}
  p.shape('snow',.84,c=>{c.moveTo(1800,740);c.quadraticCurveTo(1980,610,2180,668);c.quadraticCurveTo(2360,630,2520,740);c.closePath();});
  p.shape('snow',.8,c=>{c.moveTo(1480,740);c.quadraticCurveTo(1600,680,1840,740);c.closePath();});
  return p;}
// back snowbank directly behind the playfield (pixel, dark)
function bakeBackbank9s2(){const p=Painter(1600,.25,2281),r=p.r;
  p.shape('snow',.17,c=>{c.moveTo(0,720);for(let x=0;x<=1600;x+=10)c.lineTo(x,600-Math.sin(x/1600*TAU*3)*22-Math.sin(x*.025)*6);c.lineTo(1600,720);c.closePath();});
  for(let i=0;i<14;i++){const x=r()*1600,w=30+r()*60,h=20+r()*40;stone(p,x,640-h,w,h,.2,{rh:10});snowTop(p,x,640-h,w,.55,false);}
  for(let i=0;i<8;i++){const x=r()*1600,h=60+r()*80;p.rect('stone',.16,x,640-h,14,h);snowTop(p,x,640-h,14,.5,false);}
  p.shape('snow',.22,c=>{c.moveTo(0,720);for(let x=0;x<=1600;x+=10)c.lineTo(x,652-Math.sin(x/1600*TAU*5+2)*8);c.lineTo(1600,720);c.closePath();});
  return p;}
// ---------- the playfield ----------
function pxDrift(x,P,X1,Yb,hgt,len,dir){for(let i=0;i<len;i++){const f=1-i/len,hh=Math.round(hgt*Math.pow(f,2.6));if(hh<1)continue;const X=X1+dir*(i+1);
    for(let j=0;j<hh;j++){const Y=Yb-1-j;pxR(x,j===hh-1?P.SN[1]:(bay(X,Y)<.5?P.SN[0]:P.SN[1]),X,Y,1,1);}}}
function bakeTiles9s2(){const cols=80,H=[];for(let i=0;i<cols;i++)H.push(0);const S=(a,b,v)=>{for(let i=a;i<=b;i++)H[i]=v;};
  S(6,6,1);S(7,10,2);S(11,14,null);S(15,18,1);S(19,21,4);S(28,29,null);S(30,35,2);S(36,38,3);S(39,41,5);S(42,47,1);S(48,50,null);S(59,61,2);S(62,64,4);S(65,68,6);S(69,71,3);S(72,72,2);S(73,73,1);
  const plats=[[1,3,232,'mono'],[11,14,276],[16,18,212,'mono'],[23,26,238],[25,27,164,'mono'],[28,29,262],[32,34,196,'mono'],[40,41,150],[45,47,204,'mono'],[48,50,268],[53,56,232,'mono'],[57,60,146],[66,68,128,'mono'],[75,77,214,'mono']];
  const L=buildLevel({cols,y0:324,h:H,pal:'s2',seed:29,carve:3,slopes:[[5,'su'],[73,'sd']],plats}),x=L.x,P=TILEPAL.s2;
  // chasm darkness
  for(const[a,b]of[[11,14],[28,29],[48,50]]){const g=x.createLinearGradient(0,318,0,360);g.addColorStop(0,'rgba(2,3,10,0)');g.addColorStop(1,'rgba(2,3,10,.92)');x.fillStyle=g;x.fillRect(a*TS,318,(b-a+1)*TS,42);}
  // chains holding a hanging monument fragment
  for(const cx of[57*TS+5,60*TS+9]){const yb=cx<59*TS?324:292;for(let y=178;y<yb;y+=4){pxR(x,P.OUT,cx-1,y,4,4);pxR(x,'#5a6488',cx,y,2,3);pxR(x,'#a4b0d4',cx,y,1,1);}}
  // deep drifts piled on the lee (left) side of every step up, cornices curling off the left edges
  for(let c=1;c<cols;c++){const a=H[c-1],b=H[c];if(a==null||b==null||b<=a||c===6)continue;const diff=(b-a)*TS;pxDrift(x,P,c*TS,324-a*TS,Math.min(diff-8,6),Math.min(diff*.9,14),-1);}
  for(let c=0;c<cols;c++){const a=H[(c-1+cols)%cols],b=H[c];if(b==null||(a!=null&&a>=b))continue;const X0=c*TS,Y=324-b*TS;for(let j=1;j<=3;j++)pxR(x,j===3?P.SN[1]:P.SN[3],X0-5+j,Y+j-1,5-j,1);pxR(x,P.OUT,X0-5,Y-1,5,1);pxR(x,P.OUT,X0-4,Y+3,4,1);pxR(x,P.IC[2],X0-3,Y+4,1,3);pxR(x,P.IC[3],X0-3,Y+7,1,1);pxR(x,P.IC[2],X0-1,Y+4,1,2);}
  // low drift mounds on long flat runs
  for(const[c0,len,h]of[[0,30,3],[23,40,3],[52,44,3],[75,30,2]]){const Y=324-(H[c0]||0)*TS;pxDrift(x,P,c0*TS+len,Y,h,len,-1);}
  // props: torn banner, broken capital, cairn + warm lantern, sword + skull, glowing carved eye disc, spear
  {const X=2*TS+10;pxR(x,P.OUT,X-1,268,3,57);pxR(x,'#4a3a30',X,269,1,55);pxR(x,P.OUT,X-1,265,3,3);
    const cl=[[0,14],[1,13],[2,15],[3,12],[4,14],[5,11],[6,13],[7,10],[8,12],[9,8],[10,9],[11,6]];for(const[j,l]of cl){pxR(x,P.OUT,X-l-1,271+j,l+1,1);pxR(x,j<2?'#7a2a30':'#5a1c24',X-l,271+j,l,1);if(j%3===1)pxR(x,'#2a0c12',X-l+2,271+j,1,1);}}
  {const X=24*TS,Y=324;pxR(x,P.OUT,X-1,Y-12,26,12);pxR(x,P.S[3],X,Y-11,24,10);pxR(x,P.S[5],X,Y-11,24,1);pxR(x,P.S[1],X,Y-3,24,2);
    for(const vx of[X+2,X+18])for(const[dx,dy]of[[0,0],[1,0],[2,0],[3,1],[3,2],[2,3],[1,3],[1,2]])pxR(x,P.S[0],vx+dx,Y-9+dy,1,1);pxR(x,P.SN[3],X+1,Y-12,22,1);}
  {const X=33*TS+4,Y=324-2*TS;for(const[dx,dy,w]of[[0,-4,12],[2,-8,8],[3,-11,6]]){pxR(x,P.OUT,X+dx-1,Y+dy-1,w+2,5);pxR(x,P.S[3],X+dx,Y+dy,w,3);pxR(x,P.S[5],X+dx,Y+dy,w,1);}
    pxR(x,P.OUT,X+3,Y-20,7,9);pxR(x,'#ffcf80',X+4,Y-19,5,7);pxR(x,'#fff0c0',X+5,Y-18,3,3);for(let a=0;a<40;a++){const an=a/40*TAU,rr=6+(a%3);x.fillStyle='rgba(255,170,80,.25)';x.fillRect(Math.round(X+6+Math.cos(an)*rr),Math.round(Y-15+Math.sin(an)*rr),1,1);}}
  {const X=44*TS,Y=324-TS;pxR(x,P.OUT,X-1,Y-22,3,22);pxR(x,'#9aa6c8',X,Y-21,1,21);pxR(x,P.OUT,X-4,Y-17,9,3);pxR(x,'#c9b48a',X-3,Y-16,7,1);
    pxR(x,P.OUT,X+7,Y-8,10,8);pxR(x,'#d8d2c2',X+8,Y-7,8,6);pxR(x,P.OUT,X+9,Y-5,2,2);pxR(x,P.OUT,X+13,Y-5,2,2);pxR(x,'#d8d2c2',X+18,Y-2,8,2);}
  {const X=54*TS,Y=324;for(let dy=-9;dy<=0;dy++)for(let dx=-9;dx<=9;dx++){const d=dx*dx+dy*dy;if(d>81)continue;let col=d>64?P.OUT:d>40?P.S[4]:d>20?P.S[2]:d>6?P.S[0]:(((dx+dy)&1)?P.RUNE:P.RUNE2);pxR(x,col,X+dx,Y+dy,1,1);}
    for(let a=0;a<50;a++){const an=Math.PI+a/50*Math.PI,rr=12+(a%3);x.fillStyle='rgba(90,210,240,.22)';x.fillRect(Math.round(X+Math.cos(an)*rr),Math.round(Y+Math.sin(an)*rr),1,1);}}
  {const X=78*TS;pxR(x,P.OUT,X,300,2,25);pxR(x,'#8b96b8',X+1,300,1,24);pxR(x,'#c6d2f0',X-1,297,4,3);}
  for(let i=0;i<30;i++){const X=hsh(13,i)%(cols*TS),c=Math.floor(X/TS);if(H[c]==null)continue;const top=324-H[c]*TS;const h=2+hsh(15,i)%4;pxR(x,'#1a2236',X,top-h+1,1,h);}
  return L.c;}
STAGES[1]={name:'Deeper tundra',wind:.95,snow:480,desc:'v9: a howling blizzard over a buried city. Storm shelves, glacier cliffs, colossal statues and a broken arch gate in the haze, domes and gables under the drifts, carved faces with snow settling the right way, a grasping stone hand, a fractured fluted column, a snapped stele, and a vertical masonry playfield (deep drifts, carved monument platforms, wind-polished ice, chasms, chains).',layers(){
  addLayer('Storm sky + rolling storm shelves',{mode:'paint',bake:paintSky9s2});
  addLayer('Far mountains in the storm',{mode:'paint',bake:paintMountains2,par:.03});
  addLayer('Glacier ice cliffs + seracs',{mode:'paint',bake:paintIceCliffs9s2,par:.05});
  addLayer('Colossal statues, broken arch gate, colonnade',{mode:'ink',bake:bakeFarStatues9s2,par:.08});
  addLayer('Blizzard haze',{mode:'paint',bake:paintHaze2});
  addLayer('Buried city: domes, gables, sunken gate',{mode:'ink',bake:bakeBuriedCity9s2,par:.16});
  addLayer('Drifts, aqueduct, buried statue torso',{mode:'pixel',bake:bakeDrifts9s2,par:.25});
  addLayer('Giant carved faces (snow fixed)',{mode:'ink',bake:bakeFaces9s2,par:.42});
  addLayer('Moving blizzard gusts',{mode:'paint',bake:paintGusts2,draw(){drawGusts(this);}});
  addLayer('Near monuments: stone hand, fractured column, stele, fallen head',{mode:'ink',bake:bakeMonuments9s2,par:.72});
  addLayer('Back snowbank (behind playfield)',{mode:'pixel',bake:bakeBackbank9s2,par:.85});
  addLayer('Depth veil',{mode:'paint',bake:paintVeil9});
  addLayer('PLAYFIELD TILES: masonry, drifts, carved platforms, ice, chasms',{mode:'pixel',bake:()=>bakeTiles9s2(),par:1});
  addLayer('Heavy snow, wind streaks + player-size marker',{mode:'pixel',init:initParticles,draw:drawParticles});}};
