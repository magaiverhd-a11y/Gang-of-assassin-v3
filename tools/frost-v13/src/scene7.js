// ===== v7 SCALE: colossal hall, receding colonnades, distant citadel, light shafts, open floor =====
// distant citadel: the whole v6 skyline shrunk to ~45% and pushed miles away
function bakeCitadelFar(){const s=.3,p=Painter(2400*s,.7,41);p.P=2400;p.xf(s,0,262);citadelInto(p);p.P=2400*s;return p;}
// colonnade rows: the v6 cloister repeated at smaller sizes = rows shrinking into the distance
function bakeRow(s,ty,haze,seed,open){const p=Painter(1920*s,haze,seed);p.P=1920;p.noHall=open;p.xf(s,0,ty);arcadeInto(p);p.P=1920*s;return p;}
// the colossal hall around the player
function bakeColossal(){const p=Painter(1920,0,71),r=p.r,bays=[[180,1140],[1140,2100]];
  for(const px of[180,1140]){const w=170;
    // clustered pier rising off the top of the screen and below the floor
    stone(p,px,-60,w,840,.42,{rh:14});
    for(let k=0;k<5;k++){const sx=px+8+k*32;p.rect('stone',.3+(k%2)*.2,sx,-60,10,840);p.rect('stone',.75,sx+9,-60,2.5,840);}
    for(const yy of[150,420]){p.rect('stone',.7,px-10,yy,w+20,14);p.rect('stone',.15,px-10,yy+14,w+20,6);snowTop(p,px-10,yy,w+20,.9);
      for(let k=0;k<9;k++)p.shape('stone',.55,c=>{c.moveTo(px-10+k*21,yy+20);c.lineTo(px+k*21,yy+34);c.lineTo(px+10+k*21,yy+20);c.closePath();});}
    stone(p,px-26,600,w+52,140,.36,{rh:12});p.rect('stone',.8,px-26,600,w+52,5);snowTop(p,px-26,598,w+52,.92);
    // carved niche with a small saint
    p.shape('stone',.08,c=>archPath(c,px+w/2,560,64,120));p.shape('glass',.18,c=>archPath(c,px+w/2,560,40,96));p.circ('warm',.85,px+w/2,540,4);p.rect('snow',.8,px+w/2-2,544,4,14);
  }
  // giant pointed arches springing high above the player; spandrel wall fills the top of the screen
  for(const[a,b]of bays){const l=a+170,rr=b,m=(l+rr)/2,sp=250,ap=-30;
    const arch=c=>{c.moveTo(l,sp);c.quadraticCurveTo(l+10,ap+40,m,ap);c.quadraticCurveTo(rr-10,ap+40,rr,sp);};
    p.clip(c=>{c.moveTo(l,-80);c.lineTo(l,sp);c.quadraticCurveTo(l+10,ap+40,m,ap);c.quadraticCurveTo(rr-10,ap+40,rr,sp);c.lineTo(rr,-80);c.closePath();});
    stone(p,l,-80,rr-l,sp+90,.3,{rh:14});
    for(let k=0;k<7;k++){const x=l+40+k*((rr-l-80)/6);p.shape('stone',.06,c=>archPath(c,x,-4,26,60));p.shape('glow',.55,c=>archPath(c,x,-8,16,50));}
    p.unclip();
    for(const[e,t,lw]of[[0,.85,7],[12,.12,6],[24,.62,5],[36,.2,4]])p.line('stone',t,lw,c=>{c.moveTo(l+e,sp+20);c.quadraticCurveTo(l+10+e,ap+40+e,m,ap+e);c.quadraticCurveTo(rr-10-e,ap+40+e,rr-e,sp+20);});
    // voussoir joints
    for(let k=1;k<18;k++){const t=k/18,u=1-t;const bx=t<.5?null:null;}
    for(let i=0;i<14;i++)p.shape('ice',.8,c=>{const tt=(i+.5)/14,xx=l+(rr-l)*tt,yy=ap+Math.pow(Math.abs(tt-.5)*2,2)*(sp-ap)*.92+40,L=10+r()*36;c.moveTo(xx-3,yy);c.lineTo(xx+3,yy);c.lineTo(xx,yy+L);c.closePath();});}
  // giant statue between the first piers (dwarfs the player ~8x)
  statue(p,660,700,440);p.circ('glow',.9,664,700-440*.8,5);
  // giant chandelier in the second bay
  const cx=1620;p.line('metal',.35,4,c=>{c.moveTo(cx,-60);c.lineTo(cx,250);});
  for(let k=0;k<14;k++)p.shape('metal',.4,c=>c.ellipse(cx,-40+k*20,4,8,0,0,TAU));
  p.shape('metal',.3,c=>c.ellipse(cx,262,120,22,0,0,TAU));p.shape('metal',.08,c=>c.ellipse(cx,258,104,15,0,0,TAU));
  p.line('metal',.5,3,c=>{c.ellipse(cx,300,70,12,0,0,TAU);for(let k=0;k<8;k++){const a=k*TAU/8;c.moveTo(cx+Math.cos(a)*112,262+Math.sin(a)*20);c.lineTo(cx,250);}});
  for(let k=0;k<12;k++){const a=k*TAU/12,x=cx+Math.cos(a)*112,y=262+Math.sin(a)*20;p.rect('snow',.9,x-3,y-18,6,16);p.circ('warm',.85,x,y-22,3.5);}
  for(let k=0;k<16;k++){const a=k*TAU/16,x=cx+Math.cos(a)*100,y=275+Math.sin(a)*18;p.shape('ice',.85,c=>{c.moveTo(x-3,y);c.lineTo(x+3,y);c.lineTo(x,y+18+r()*22);c.closePath();});}
  return p;}
// hand-painted light shafts from the clerestory windows (additive), same parallax as the colossal hall
function paintShafts(){const P=1920,c=cvs(P*K,PH),x=c.getContext('2d'),r=rng(91);x.globalCompositeOperation='lighter';
  for(const m of[660,1620]){for(const[o,a,w]of[[0,.16,1],[30,.08,1.4],[-26,.06,.8]]){const g=x.createLinearGradient(0,10*K,0,680*K);g.addColorStop(0,`rgba(150,210,255,${a})`);g.addColorStop(1,'rgba(120,180,255,0)');x.fillStyle=g;
      x.beginPath();x.moveTo((m-60+o)*K,0);x.lineTo((m+20+o)*K,0);x.lineTo((m+250*w+o+160)*K,690*K);x.lineTo((m-60*w+o+160)*K,690*K);x.closePath();x.fill();}
    for(let i=0;i<70;i++){const t=r(),yy=(40+t*620),xx=m+(r()-.3)*60+t*200;x.fillStyle=`rgba(200,230,255,${.15+r()*.3})`;x.beginPath();x.arc(xx*K,yy*K,(.8+r()*1.4)*K,0,TAU);x.fill();}}
  return c;}
// open player floor (SotN pixel): carved flagstones, snow drifts, rubble; centre kept clear
function bakeFloor(){const p=Painter(1280,0,95),r=p.r;stone(p,0,648,1280,80,.4,{rh:12,bw:3.2});p.rect('stone',.8,0,646,1280,3);snowTop(p,0,646,1280,.9,false);
  for(const x0 of[40,980]){for(let i=0;i<8;i++){const x=x0+r()*220,s=8+r()*16;stone(p,x,646-s,s*1.7,s,.42,{rh:6});snowTop(p,x,646-s,s*1.7,.85,false);}}
  stone(p,1120,560,60,88,.4,{rh:10});p.erase(c=>{c.moveTo(1120,556);c.lineTo(1150,580);c.lineTo(1180,566);c.lineTo(1180,556);c.closePath();});snowTop(p,1120,572,30,.85,false);
  for(let i=0;i<30;i++)p.rect('ice',.6+r()*.3,r()*1280,652+r()*20,3+r()*7,2);return p;}
// player-size marker (pixel) fixed on screen
function drawPlayerMarker(c,X,Y){const S=[ '...##...','..####..','.##..##.','.#.##.#.','..####..','.######.','########','#.####.#','#.####.#','..####..','..####..','..#..#..','..#..#..','.##..##.'];
  const h=Math.round(24*K*2);const sc=Math.max(1,Math.round(h/S.length));c.fillStyle='#02030a';
  S.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='#')c.fillRect(X+i*sc-4*sc,Y-(S.length-j)*sc,sc,sc);}));
  c.fillStyle='#ff5070';c.fillRect(X-sc,Y-(S.length-3)*sc,sc,sc);c.fillRect(X+sc,Y-(S.length-3)*sc,sc,sc);
  c.fillStyle='#9fb8e8';c.fillRect(X+4*sc,Y-9*sc,sc,6*sc);}
