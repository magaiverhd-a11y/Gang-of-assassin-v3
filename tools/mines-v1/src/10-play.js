/* ---------------- shared playfield: flat placeholder floor + exits / gates ---------------- */
function floorStatic(c,V,P){const k0=HZ.k;HZ.k=1;const g=c.createLinearGradient(0,G,0,G+140);g.addColorStop(0,qq(P.floorTop));g.addColorStop(0.12,qq(P.floor));g.addColorStop(1,qq(P.floorD));c.fillStyle=g;c.fillRect(V.x0-12,G,V.x1-V.x0+24,V.y1-G+30);
  c.fillStyle=qq(P.floorLip);c.fillRect(V.x0-12,G-2,V.x1-V.x0+24,5);
  c.strokeStyle=rgba(qq(P.floorD),0.55);c.lineWidth=1.2;for(let y=G+22;y<V.y1;y+=26){c.beginPath();c.moveTo(V.x0-12,y);c.lineTo(V.x1+12,y);c.stroke();for(let x=Math.floor(V.x0/64)*64+((y/26)%2?32:0);x<V.x1+64;x+=64){c.beginPath();c.moveTo(x,y-26);c.lineTo(x,y);c.stroke()}}
  c.fillStyle=rgba(qq(P.floorLip),0.35);c.font='bold 10px system-ui,sans-serif';for(let x=Math.floor(V.x0/1000)*1000+500;x<V.x1+200;x+=1000)c.fillText('PLACEHOLDER FLOOR (tiles in step 4)',x-90,G+16);HZ.k=k0}
function playLayer(M,stat,anim){return mk('play','PLAYFIELD: flat placeholder floor, exits + boss gates, test hero',1,1,{play:1,grp:'Playfield',
  stat:(c,V)=>{floorStatic(c,V,M.P);if(stat)stat(c,V,M)},anim:anim?(c,V,t)=>anim(c,V,t,M):null,yr:[-330,560]})}
/* exit + gate kit (drawn at parallax 1, right on the floor) */
function bossGate(c,x,name,P,open){const H=230,W=150;c.fillStyle=qq(P.gateS);c.fillRect(x-W/2-30,G-H,30,H);c.fillRect(x+W/2,G-H,30,H);
  c.fillStyle=qq(P.gate);c.beginPath();c.moveTo(x-W/2-30,G-H);c.lineTo(x,G-H-50);c.lineTo(x+W/2+30,G-H);c.closePath();c.fill();c.fillRect(x-W/2-36,G-H-6,W+72,10);
  c.fillStyle=qq(P.gateD);c.fillRect(x-W/2,G-H,W,H);if(!open){c.fillStyle=qq(P.gateS);for(let i=0;i<7;i++)c.fillRect(x-W/2+8+i*21,G-H+6,5,H-6);c.fillRect(x-W/2,G-H*0.55,W,6)}
  c.fillStyle=qq(P.gate);c.beginPath();c.arc(x,G-H-14,16,0,7);c.fill();c.fillStyle=qq(P.gateD);c.fillRect(x-7,G-H-20,4,5);c.fillRect(x+3,G-H-20,4,5);c.fillRect(x-4,G-H-10,8,3)}
function bossGateAnim(c,x,name,P,t,open){const H=230,W=150;const f=0.75+0.25*Math.sin(t*3);for(const s of [-1,1]){const bx=x+s*(W/2+55);c.fillStyle=qq(P.gateS);c.fillRect(bx-6,G-46,12,46);c.fillRect(bx-12,G-52,24,8);glow(c,bx,G-62,46*f,0.6,qq(P.bossFire));c.fillStyle=rgba(qq('#fff2c8'),0.9);c.beginPath();c.moveTo(bx-6,G-52);c.quadraticCurveTo(bx,G-78-6*Math.sin(t*9+s),bx+6,G-52);c.fill()}
  glow(c,x,G-H*0.5,90,0.18*f,qq(P.bossFire));c.save();c.globalAlpha=0.8+0.2*Math.sin(t*2);plaque(c,x,G-H-74,(open?'BOSS VAULT · ':'⚔ BOSS GATE · ')+name,qq(P.bossFire));c.restore()}
function exitSign(c,x,y,txt,col,t,dir){c.save();plaque(c,x,y,txt,col);c.restore();if(dir==='down')chevrons(c,x,y+26,1,t,col);else if(dir==='up')chevrons(c,x,y+46,-1,t,col);else if(dir==='right')chevH(c,x-12,y+34,1,t,col);else if(dir==='left')chevH(c,x+12,y+34,-1,t,col)}
