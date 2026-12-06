/* ======================= MAP 1 · Ironspine Foothills & Mine Mouth (outdoor alpine twilight · baseline) ======================= */
(function(){
const C={skyTop:'#24365f',skyMid:'#5c6194',skyLow:'#c48c8a',skyHor:'#f1c095',star:'#fff6e6',moon:'#fdf3dc',cloud:'#e9b4a4',cloudD:'#8f80aa',
 peakBack:'#a9b0cd',peakBackS:'#828aaf',peakFront:'#8f97bb',peakFrontS:'#686f99',snow:'#f2f4fa',snowS:'#c4cae1',
 mass:'#7c83a8',massS:'#5d638b',face:'#9095b4',faceS:'#686d92',haze:'#d4bfcc',hall:'#6f7297',hallS:'#575b82',win:'#ffcf7a',
 ridge:'#465374',ridgeD:'#37425f',wood:'#6e4c34',woodD:'#3f2a1d',iron:'#50546a',field:'#d5daec',fieldD:'#9ba3c1',rail:'#4b4a5a',
 relic:'#727999',relicS:'#555b7c',rune:'#ffd27a',pine:'#2f3b57',bank:'#4f5977',bankS:'#3d4664',fg:'#161c2b',lamp:'#ffc868',fire:'#ffb050'};
const P={dwarf:'#2c2e40',dwarfD:'#1e2030',beard:'#8a7a70',tool:'#3a3440',ore:'#8a8090',crys:'#a48ce8',vein:'#b88cff',lamp:'#ffc868',
 floorTop:'#dfe4f0',floorLip:'#eef1f8',floor:'#9ea6c0',floorD:'#646c8e',gate:'#7a8098',gateS:'#555b74',gateD:'#24263a',bossFire:'#ffc060'};
const M=addMap({short:'1 Foothills',tone:0.83,name:'Map 1/5 · Ironspine Foothills & Mine Mouth (outdoor, surface)',L:5400,spawn:300,exitX:5220,base:C.skyHor,haze:'#b4b0cc',P,cor:0.05,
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
 mk('peaks','Far snowy peaks (2 ranges + haze)',0.03,0.03,{stat:(c,V)=>{range(c,V,70,310,0.3,qq(C.peakBack),qq(C.peakBackS),0.52,qq(C.snow),qq(C.snowS),5);bandGrad(c,V,-60,130,qq(C.haze),0,0.35,0.6);
   range(c,V,108,190,0.77,qq(C.peakFront),qq(C.peakFrontS),0.6,qq('#e6e9f4'),qq('#b3b9d3'),5);bandGrad(c,V,40,160,qq(C.haze),0,0.3,0.55)}}),
 mk('landmark','Colossal landmark: Ironspine massif, dwarf-king face, Great Mine Mouth (glowing, smoking vents)',0.06,0.06,{hz:0.28,
  stat:(c,V)=>{drawSpr(c,massif(),330,62,0.62);fillDown(c,V,62+124,qq(C.massS))},
  anim:(c,V,t)=>{const X=330,B=62,K=0.62,fl=0.75+0.15*Math.sin(t*2.3)+0.1*Math.sin(t*7.1);glow(c,X,B-26,70,0.45*fl,qq('#ffb060'));glow(c,X,B-14,30,0.5*fl,qq('#ffe0a0'));
   const ey=0.5+0.5*Math.sin(t*0.9);glow(c,X-46*K,B-262*K,14,0.25+0.25*ey,qq('#ffcf7a'));glow(c,X+46*K,B-262*K,14,0.25+0.25*ey,qq('#ffcf7a'));
   for(const [vx,vy,sd] of [[-300,-250,1],[262,-282,2],[424,-160,3],[-430,-150,4]])smoke(c,X+vx*K,B+vy*K,t,sd,qq('#d9d2e2'),0.3,8,100,22)}}),
 mk('haze','Horizon haze (drifting)',0.09,0.09,{stat:(c,V)=>bandGrad(c,V,10,170,qq(C.haze),0,0.42,0.1),anim:(c,V,t)=>{fogBand(c,V,100,130,'#e2d4dc',0.5,7,t,1);fogBand(c,V,60,90,'#cbbfd6',0.3,-4,t,2)}}),
 mk('halls','Far dwarf halls with lit windows + viaduct with moving ore carts',0.13,0.13,{hz:0.32,
  stat:(c,V)=>{ridgeFill(c,V,fHall,qq(C.hall),6);c.save();ridgeFill(c,V,fHall,null,6);c.clip();c.strokeStyle=rgba(qq(C.hallS),0.8);c.lineWidth=2;for(let y=30;y<170;y+=11){c.beginPath();c.moveTo(V.x0-10,y+Math.sin(y)*3);c.lineTo(V.x1+10,y);c.stroke()}c.restore();
   each(V,640,240,51,(x,k,R)=>{const xx=k*640+128,top=fHall(xx);if(top>46)return;const w=80+R(2)*50,h=46+R(3)*24,y=top+16;poly(c,[[xx-w/2-6,y],[xx,y-16],[xx+w/2+6,y]],qq(C.hallS));c.fillStyle=qq(C.face);c.fillRect(xx-w/2,y,w,h);c.fillStyle=qq(C.hallS);for(let cx=xx-w/2+6;cx<xx+w/2;cx+=14)c.fillRect(cx,y+4,3,h-6)},0);
   c.fillStyle=qq(C.hallS);c.fillRect(V.x0-12,58,V.x1-V.x0+24,7);c.fillStyle=rgba(qq('#c8c4dc'),0.5);c.fillRect(V.x0-12,57,V.x1-V.x0+24,1.5);
   c.strokeStyle=qq(C.hallS);c.lineWidth=5;for(let k=Math.floor((V.x0-60)/46);k<=Math.ceil((V.x1+60)/46);k++){const x=k*46;c.fillStyle=qq(C.hallS);c.fillRect(x-4,64,8,100);c.beginPath();c.arc(x+23,84,19,Math.PI,0);c.stroke()}},
  anim:(c,V,t)=>{each(V,640,240,51,(x,k,R)=>{const xx=k*640+128,top=fHall(xx);if(top>46)return;const w=80+R(2)*50,h=46+R(3)*24,y=top+16;
     for(let r=0;r<2;r++)for(let cx=xx-w/2+11;cx<xx+w/2-4;cx+=14){if(hh2(cx|0,r+k)<=0.25)continue;c.fillStyle=rgba(qq(C.win),0.85*(0.75+0.25*Math.sin(t*3+cx+r)));c.fillRect(cx,y+10+r*18,3.5,7)}
     glow(c,xx,y+h*0.5,w*0.6,0.18,qq(C.lamp));smoke(c,xx+w*0.3,y-18,t,k,qq('#d8d0e2'),0.3,6,70,20)},0);
   const S=M.L*0.13+1800;for(let i=0;i<8;i++){const dir=i%2?1:-1,x=-600+posmod(i*S/8+t*22*dir,S);if(x<V.x0-30||x>V.x1+30)continue;cartBox(c,x,58,15,qq('#4e4552'),qq('#7a6f80'),null);glow(c,x,50,8,0.25,qq(C.lamp))}}}),
 mk('mid','Mid ridge: pines, headframes with turning wheels, moving cable buckets + NEXT-AREA CUE: Great Smeltery stacks, furnace hall and liftworks on the mountain flank ahead',0.2,0.2,{hz:0.2,
  stat:(c,V)=>{ridgeFill(c,V,fMid,qq(C.ridge),6);each(V,21,40,61,(x,k,R)=>{pine(c,x,fMid(x)+5,22+R(1)*34,qq(C.ridgeD),rgba(qq('#c8cee4'),0.55))},0.6);
   smelteryCue(c,V);
   const per=760;for(let k=Math.floor((V.x0-500)/per);k<=Math.ceil((V.x1+500)/per);k++){const x=k*per+200,y=fMid(x)-122,base=fMid(x)+4;if(nearCue(x)||nearCue((k+1)*per+200))continue;c.strokeStyle=qq('#2d2a36');c.lineWidth=4;c.beginPath();c.moveTo(x-38,base);c.lineTo(x,y);c.lineTo(x+38,base);c.moveTo(x-26,base-50);c.lineTo(x+26,base-50);c.moveTo(x-14,base-100);c.lineTo(x+14,base-100);c.stroke();
    c.fillStyle=qq(C.woodD);c.fillRect(x+30,base-26,40,26);poly(c,[[x+26,base-26],[x+50,base-40],[x+74,base-26]],qq('#d8dcea'));const x2=(k+1)*per+200,y2=fMid(x2)-122;c.strokeStyle=rgba(qq('#22202c'),0.8);c.lineWidth=1.3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+x2)/2,y+46,x2,y2);c.stroke()}},
  anim:(c,V,t)=>{smelteryCueAnim(c,V,t);const per=760;for(let k=Math.floor((V.x0-500)/per);k<=Math.ceil((V.x1+500)/per);k++){const x=k*per+200,y=fMid(x)-122,base=fMid(x)+4;if(nearCue(x)||nearCue((k+1)*per+200))continue;c.save();c.translate(x,y);c.rotate(t*0.8);c.strokeStyle=qq('#2d2a36');c.lineWidth=2.5;c.beginPath();c.arc(0,0,13,0,7);for(let i=0;i<4;i++){c.moveTo(0,0);c.lineTo(Math.cos(i*1.57)*13,Math.sin(i*1.57)*13)}c.stroke();c.restore();
    c.fillStyle=rgba(qq(C.win),0.8+0.2*Math.sin(t*4+k));c.fillRect(x+44,base-18,7,8);const x2=(k+1)*per+200,y2=fMid(x2)-122;
    for(let j=0;j<3;j++){const u=posmod(t*0.045+j/3+k*0.13,1),bx=(1-u)*(1-u)*x+2*(1-u)*u*(x+x2)/2+u*u*x2,by=(1-u)*(1-u)*y+2*(1-u)*u*(y+46)+u*u*y2;c.strokeStyle=qq('#22202c');c.lineWidth=1;c.beginPath();c.moveTo(bx,by);c.lineTo(bx,by+8);c.stroke();c.fillStyle=qq('#3c3644');c.fillRect(bx-5,by+8,10,7)}}}}),
 mk('works','Working floor: rails, caravan cabins with chimney smoke, rolling carts, dwarf miners at work',0.32,0.32,{hz:0.1,
  stat:(c,V)=>{const g=c.createLinearGradient(0,96,0,280);g.addColorStop(0,qq(C.field));g.addColorStop(1,qq(C.fieldD));ridgeFill(c,V,fWork,null,8);c.fillStyle=g;c.fill();
   c.fillStyle=rgba(qq('#6d6880'),0.6);for(let x=Math.floor(V.x0/9)*9;x<V.x1+9;x+=9)c.fillRect(x,111,5,7);c.fillStyle=qq(C.rail);c.fillRect(V.x0-12,112,V.x1-V.x0+24,1.6);c.fillRect(V.x0-12,117,V.x1-V.x0+24,1.6);
   each(V,640,140,71,(x,k,R)=>{if(R(1)<0.3)return;const w=60+R(2)*30,h=30+R(3)*10,y=fWork(x)+2;c.fillStyle=qq(C.wood);c.fillRect(x-w/2,y-h,w,h);c.fillStyle=rgba(qq(C.woodD),0.6);for(let yy=y-h+5;yy<y;yy+=6)c.fillRect(x-w/2,yy,w,1.5);
    poly(c,[[x-w/2-8,y-h+2],[x,y-h-24],[x+w/2+8,y-h+2]],qq('#eef1f8'));poly(c,[[x,y-h-24],[x+w/2+8,y-h+2],[x,y-h+2]],qq('#c7cde2'));c.fillStyle=qq(C.woodD);c.fillRect(x+w*0.22,y-h-26,7,16)});
   each(V,520,100,74,(x,k,R)=>{if(R(1)<0.4)return;const y=fWork(x)+3;c.fillStyle=qq('#5a5464');for(let i=0;i<5;i++){c.beginPath();c.arc(x+(i-2)*9,y-4-(i%2)*5,6,0,7);c.fill()}c.fillStyle=qq(C.woodD);c.fillRect(x+30,y-16,14,16);c.fillRect(x+46,y-12,12,12)})},
  anim:(c,V,t)=>{each(V,640,140,71,(x,k,R)=>{if(R(1)<0.3)return;const w=60+R(2)*30,h=30+R(3)*10,y=fWork(x)+2,fl=0.8+0.2*Math.sin(t*5+k);c.fillStyle=rgba(qq(C.win),fl);c.fillRect(x-w*0.3,y-h*0.6,8,8);c.fillRect(x+w*0.1,y-h*0.6,8,8);glow(c,x,y-h*0.45,32,0.28*fl,qq(C.lamp));smoke(c,x+w*0.22+3,y-h-28,t,k,qq('#e8e4ee'),0.42,7,90,26)});
   each(V,300,40,73,(x,k,R)=>{if(R(1)<0.5)return;dwarf(c,x,fWork(x)+4,0.62,t,k,0.03,P,R(2)>0.5?'pick':'carry',R(3)<0.5?-1:1)});
   const S=M.L*0.32+1400;for(let i=0;i<5;i++){const dir=i%2?1:-1,x=-500+posmod(i*S/5+t*(14+i*4)*dir,S);if(x<V.x0-40||x>V.x1+40)continue;cartBox(c,x,114,20,qq(C.iron),qq('#857c8c'),qq('#ffe9a8'));dwarf(c,x-dir*20,116,0.6,t,i,0.03,P,'push',dir)}}}),
 mk('mist','Low mist band (drifting)',0.42,0.42,{stat:(c,V)=>bandGrad(c,V,84,170,qq(C.haze),0,0.34,0),anim:(c,V,t)=>fogBand(c,V,122,100,'#e4e8f2',0.42,14,t,3)}),
 mk('relics','Near relics: dwarf guardian statues, rune monoliths (one with a hairline violet vein), big pines, lantern posts',0.62,0.62,{hz:0.05,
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
   each(V,430,40,83,(x,k,R)=>{if(R(1)<0.5)return;const y=fRel(x)+4;hangLantern(c,x+12,y-67,10,t,k,qq(C.woodD),qq(C.lamp),0.55)})}}),
 mk('bank','Back snowbank, rocks, small pines (x0.85)',0.85,0.85,{
  stat:(c,V)=>{ridgeFill(c,V,fBank,qq(C.bank),6);const g=c.createLinearGradient(0,110,0,260);g.addColorStop(0,rgba(qq(C.bankS),0));g.addColorStop(1,rgba(qq(C.bankS),0.9));c.fillStyle=g;c.fillRect(V.x0-12,110,V.x1-V.x0+24,Math.max(0,V.y1-110+30));
   each(V,90,40,91,(x,k,R)=>{const y=fBank(x)+6,w=18+R(1)*26;c.fillStyle=qq(C.bankS);c.beginPath();c.ellipse(x,y,w,w*0.55,0,Math.PI,0);c.fill();c.fillStyle=qq('#dfe5f2');c.beginPath();c.ellipse(x-w*0.1,y-w*0.5,w*0.8,4,0,0,7);c.fill()});
   c.strokeStyle=qq('#e8edf7');c.lineWidth=4;c.beginPath();for(let x=Math.floor((V.x0-12)/6)*6;x<V.x1+12;x+=6)c.lineTo(x,fBank(x)+1);c.stroke();
   each(V,170,60,92,(x,k,R)=>{if(R(1)<0.45)return;pine(c,x,fBank(x)+6,40+R(2)*40,qq('#2b3550'),qq('#dfe4f2'))})}}),
 mk('veil','Depth veil (darkens everything behind the playfield a touch)',0,0,{screen:1,stat:c=>{const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,'rgba(18,22,46,0.08)');g.addColorStop(0.7,'rgba(18,22,46,0.2)');g.addColorStop(1,'rgba(18,22,46,0.34)');c.fillStyle=g;c.fillRect(0,0,VW,VH)}}),
 playLayer(M,(c,V)=>{/* trail sign at the start (arrived from the valley road) */c.fillStyle=qq(C.woodD);c.fillRect(96,G-70,6,70);poly(c,[[60,G-66],[140,G-66],[150,G-56],[140,G-46],[60,G-46]],qq(C.wood));
   /* exit: the real Great Mine Mouth portal at x 5220, a carved dwarf-king face over torch-lit stairs going DOWN */
   const x=5220;c.fillStyle=qq('#7a7f99');c.beginPath();c.moveTo(x-200,G);c.lineTo(x-170,G-250);c.lineTo(x-90,G-330);c.lineTo(x+90,G-330);c.lineTo(x+170,G-250);c.lineTo(x+200,G);c.closePath();c.fill();
   c.fillStyle=qq('#5d6280');c.beginPath();c.moveTo(x,G-330);c.lineTo(x+90,G-330);c.lineTo(x+170,G-250);c.lineTo(x+200,G);c.lineTo(x,G);c.closePath();c.fill();c.fillStyle=qq(C.snow);c.beginPath();c.ellipse(x,G-332,96,8,0,0,7);c.fill();
   c.fillStyle=qq('#3a3d5e');c.beginPath();c.ellipse(x-40,G-272,18,8,0,0,7);c.fill();c.beginPath();c.ellipse(x+40,G-272,18,8,0,0,7);c.fill();poly(c,[[x,G-262],[x-14,G-214],[x+14,G-214]],qq('#5d6280'));
   c.strokeStyle=qq('#3a3d5e');c.lineWidth=3;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(x+i*24,G-200);c.quadraticCurveTo(x+i*28,G-170,x+i*26,G-150);c.stroke()}
   c.fillStyle=qq('#1a1420');c.beginPath();c.moveTo(x-70,G);c.lineTo(x-70,G-90);c.arc(x,G-90,70,Math.PI,0);c.lineTo(x+70,G);c.closePath();c.fill();
   const mg=c.createLinearGradient(0,G-150,0,G);mg.addColorStop(0,qq('#2a1c18'));mg.addColorStop(1,qq('#c87830'));c.fillStyle=mg;c.beginPath();c.moveTo(x-58,G);c.lineTo(x-58,G-90);c.arc(x,G-90,58,Math.PI,0);c.lineTo(x+58,G);c.closePath();c.fill();
   c.fillStyle=rgba('#2a1c18',0.75);for(let i=0;i<7;i++)c.fillRect(x-56+i*6,G-22+i*3,112-i*12,2.5);for(const s of [-1,1]){c.fillStyle=qq('#3a3d5e');c.fillRect(x+s*96-5,G-80,10,80)}},
  (c,V,t)=>{const x=5220,f=0.8+0.2*Math.sin(t*2.6);glow(c,x,G-40,110,0.5*f,qq('#ffb060'));for(const s of [-1,1])lanternLight(c,x+s*96,G-88,t,s,qq('#ffc060'),0.8,40);exitSign(c,x,G-196,'▼ DOWN · GREAT SMELTERY −120 m',qq('#ffd890'),t,'down');
   c.save();plaque(c,100,G-56,'◀ VALLEY ROAD',qq('#ffe6b0'));c.restore()}),
 mk('front1','FRONT 1 (over the hero, x1.25): pine boughs, snowy rocks; each one fades while you are behind it',1.25,1.25,{front:1,grp:'Front',
  elems:()=>{const out=[];for(let k=0;k*820<M.L*1.25+900;k++){const R=n=>H2(k,n,101),x=k*820+(R(0)-0.5)*400;if(R(1)<0.62){const len=170+R(2)*110,dir=R(3)<0.5?-1:1;out.push({x,y:-262,bx0:-len,bx1:len,by0:-90,by1:70,draw:(c,e,t)=>bough(c,e.x,e.y,len,dir,t,k,R)})}}
   for(let k=0;k*1150<M.L*1.25+900;k++){const R=n=>H2(k,n,102),x=k*1150+(R(0)-0.5)*500;if(R(1)>0.55)continue;const w=120+R(2)*110,h=72+R(3)*34,y=268;
    const s=spr('m1rock'+k,w*2+40,h+150,w+20,h+140,g=>{g.fillStyle=C.fg;g.beginPath();g.moveTo(-w,0);g.quadraticCurveTo(-w*0.7,-h,-w*0.1,-h*0.92);g.quadraticCurveTo(w*0.5,-h*1.05,w,0);g.closePath();g.fill();g.fillStyle=rgba('#a7afc9',0.8);g.beginPath();g.ellipse(-w*0.15,-h*0.92,w*0.42,5,0,0,7);g.fill();pine(g,w*0.55,-h*0.35,90+R(4)*40,'#141a28',rgba('#a7afc9',0.7))});
    out.push({x,y,spr:s,k:1,bx0:-w,bx1:w,by0:-h-130,by1:10})}return out}}),
 mk('front2','FRONT 2 (near camera, x1.38): falling snow in 3 depths, soft near-lens flakes, birds',1.38,1.38,{grp:'Front',
  anim:(c,V,t)=>{c.setTransform(DPR,0,0,DPR,0,0);for(let i=0;i<150;i++){const p=0.45+hh2(i,31)*0.6,x=posmod(hh2(i,32)*1100-V.camX*p*Z+Math.sin(t*0.8+i)*12+t*10*p,1100)-70,y=posmod(hh2(i,33)*640+t*(22+44*p)-V.D*p*Z,640)-50,s=0.9+p*1.7;c.fillStyle=rgba('#ffffff',0.35+0.45*p);c.fillRect(x,y,s,s)}
   for(let i=0;i<14;i++){const x=posmod(hh2(i,21)*1240-V.camX*1.38*Z+t*(12+hh2(i,22)*16),1240)-140,y=posmod(hh2(i,23)*720+t*(34+hh2(i,24)*30)-V.D*1.38*Z,720)-90,r=6+hh2(i,25)*8;glow(c,x,y,r*2.2,0.26,'#ffffff');c.fillStyle=rgba('#ffffff',0.45);c.beginPath();c.arc(x,y,r*0.32,0,7);c.fill()}
   for(let i=0;i<5;i++){const x=posmod(i*263+t*(26+i*3),1300)-170,y=70+(i%3)*30+Math.sin(t*0.7+i)*9-V.D*0.05*Z,fl=Math.sin(t*8+i*1.7)*4;c.strokeStyle='#2c2c44';c.lineWidth=1.6;c.beginPath();c.moveTo(x-7,y-fl);c.lineTo(x,y);c.lineTo(x+7,y-fl);c.stroke()}}})
];
})();
