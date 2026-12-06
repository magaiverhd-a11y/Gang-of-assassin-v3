// ===== v11 (Frost Warden): raised backdrop + painted snow banks + zoomed-out distance =====
// Same baked v9 layers, drawn with a different camera: far layers smaller (zoomed out, slower parallax),
// mid/near layers lifted so their bases sit above the game's floor line, and a pixel snow bank fills the gap.
const V11={GROUND:.885*LH,HO:.675*LH,FREF:.70*LH,LIFT:40,bank:null,bankIdx:-1};
function v11Kind(l,i){if(i===0)return'sky';if(/veil/i.test(l.name))return'veil';if(/gust|whiteout/i.test(l.name))return'screen';
  if(l.init)return'fx';if(l.par==null)return/low drift/i.test(l.name)?'nearmist':'farmist';
  if(l.par>=.8)return'back';if(l.par>=.3)return'near';if(l.par>=.17)return'mid';return'far';}
function v11Tiled(l,z,ty){const img=l.img,s=l.scale*z,Pd=img.width*s;let x=-cam*l.par*1.5*z;if(l.pixel)x=Math.round(x/s)*s;x=((x%Pd)+Pd)%Pd-Pd;
  for(;x<LW;x+=Pd)ctx.drawImage(img,Math.round(x),Math.round(ty),Math.ceil(Pd)+(l.pixel?0:1),Math.round(LH*z));}
function v11BakeBank(idx){const P=TILEPAL['s'+(idx+1)]||TILEPAL.s1,SN=P.SN,S=P.S,RU=P.RUNE||[90,200,240],OUT=P.OUT||[2,3,9];
  const BW=800,BH=230,c=cvs(BW,BH),x=c.getContext('2d'),id=x.createImageData(BW,BH),d=id.data,r=rng(4100+idx*31),W=TAU/BW;
  const put=(X,Y,col,a)=>{X=((X%BW)+BW)%BW;if(Y<0||Y>=BH)return;const i=(Y*BW+X)*4;const k=a==null?1:a;
    d[i]=d[i]*(1-k)+col[0]*k;d[i+1]=d[i+1]*(1-k)+col[1]*k;d[i+2]=d[i+2]*(1-k)+col[2]*k;d[i+3]=Math.max(d[i+3],255*k);};
  const ph=[0,0,0].map(()=>[r()*6,r()*6,r()*6]);
  const mk=n=>{const m=[];for(let i=0;i<n;i++)m.push([r()*BW,14+r()*46,3+r()*9]);return m;};
  const MS=[mk(12),mk(10),mk(8)];
  const mound=(X,set)=>{let m=0;for(const[mx,w,h]of set){let dx=Math.abs(X-mx);dx=Math.min(dx,BW-dx);if(dx<w)m=Math.max(m,h*(1-(dx/w)*(dx/w)));}return m;};
  const top=(k,X)=>{const p=ph[k],A=[[4,2.4,1.1],[3.4,2,1],[2.6,1.6,.8]][k],o=[6,15,25][k];
    return o+A[0]*Math.sin(X*W*3+p[0])+A[1]*Math.sin(X*W*7+p[1])+A[2]*Math.sin(X*W*17+p[2])-mound(X,MS[k]);};
  const ramp=[[SN[1],SN[0],S[4],S[3],S[2]],[SN[2],SN[1],SN[0],S[4],S[3]],[SN[3],SN[2],SN[1],SN[0],S[4]]];
  const dark=S[0];
  function ridge(k){const R=ramp[k];for(let X=0;X<BW;X++){const t0=Math.round(top(k,X)),sl=top(k,X+1.5)-top(k,X-1.5);// sl<0: slope faces left (lit side)
    for(let Y=Math.max(0,t0);Y<BH;Y++){const dep=Y-t0;let v=dep/(k===2?46:38)+(sl>0?.55:-.1)*Math.exp(-dep/18);
      if(dep===0){put(X,Y,k===0?S[2]:(sl>.6?R[1]:R[0]));continue;}
      const lv=clamp(Math.floor(v*2.2+bay(X,Y)),0,4);let col=R[lv];
      // ink hatching on the shaded faces (diagonal strokes)
      if(dep>3&&dep<30&&sl>.25&&((X+Y)%5===0))col=mixc(col,OUT,.6);
      // deep part fades into the dark below the floor (matches the tile depth gradient)
      const f=clamp((Y-70)/120);put(X,Y,f>0?mixc(col,dark,Math.min(1,f+(bay(X,Y)-.5)*.15)):col);}}}
  ridge(0);
  // half-buried ancient rubble + rune shards behind the middle drift
  for(let i=0;i<16;i++){const sx=Math.floor(r()*BW),w=4+Math.floor(r()*12),h=4+Math.floor(r()*10),by=Math.round(top(1,sx+w/2))+3,lean=r()<.5?0:1;
    for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){const e=(xx===0||xx===w-1||yy===0);put(sx+xx+(lean&&yy<h/2?1:0),by-h+yy,e?OUT:(xx<w/3?S[4]:S[3]));}
    for(let xx=1;xx<w-1;xx++)put(sx+xx,by-h-1,SN[2]);if(r()<.45)for(let yy=2;yy<h-1;yy+=3)put(sx+Math.floor(w/2),by-h+yy,RU);}
  if(idx===3&&P.CR)for(let i=0;i<10;i++){const sx=Math.floor(r()*BW),h=5+Math.floor(r()*9),by=Math.round(top(1,sx))+4,CR=P.CR[i%2];
    for(let yy=0;yy<h;yy++){const hw=Math.max(0,Math.floor((yy/h)*3));for(let xx=-hw;xx<=hw;xx++)put(sx+xx,by-h+yy,xx<0?CR[2]:xx===0?CR[3]:CR[1]);}}
  ridge(1);ridge(2);
  // sparkles + wind lips on the crests
  for(let i=0;i<500;i++){const X=Math.floor(r()*BW),k=Math.floor(r()*3),Y=Math.round(top(k,X))+1+Math.floor(r()*6);put(X,Y,SN[3],.9);}
  for(let i=0;i<40;i++){const X=Math.floor(r()*BW),k=Math.floor(r()*3),Y=Math.round(top(k,X));for(let j=0;j<3+r()*6;j++)put(X+j,Y-1,SN[3],.7);}
  x.putImageData(id,0,0);return c;}
function v11Bank(F){if(V11.bankIdx!==STAGE){V11.bank=v11BakeBank(STAGE);V11.bankIdx=STAGE;}
  const b=V11.bank,S3=3,Pd=b.width*S3;let x=-cam*.9*1.5;x=Math.round(x/S3)*S3;x=((x%Pd)+Pd)%Pd-Pd;const y=Math.round(F-V11.LIFT-18);
  ctx.save();ctx.imageSmoothingEnabled=false;for(;x<LW;x+=Pd)ctx.drawImage(b,Math.round(x),y,Pd,b.height*S3);
  // painted cold haze hugging the drifts (soft, behind the playfield)
  ctx.imageSmoothingEnabled=true;const sn=(TILEPAL['s'+(STAGE+1)]||TILEPAL.s1).SN[1],g=ctx.createLinearGradient(0,y-70,0,y+90);
  g.addColorStop(0,`rgba(${sn[0]},${sn[1]},${sn[2]},0)`);g.addColorStop(.55,`rgba(${sn[0]},${sn[1]},${sn[2]},.16)`);g.addColorStop(1,`rgba(${sn[0]},${sn[1]},${sn[2]},0)`);
  ctx.fillStyle=g;ctx.fillRect(0,y-70,LW,160);ctx.restore();}
function v11Render(g,camUnits,t,dt,vw,vh,Fbg){cam=camUnits;time=t;
  const F=clamp(isFinite(Fbg)?Fbg:V11.FREF,.45*LH,1.05*LH);
  const R=vp=>clamp(V11.GROUND-(V11.FREF+(F-V11.FREF)*vp),-80,460);
  ctx.setTransform(RQ,0,0,RQ,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle='#000';ctx.fillRect(0,0,LW,LH);
  let veil=LAYERS.findIndex(l=>/veil/i.test(l.name));if(veil<0)veil=LAYERS.length-1;
  LAYERS.forEach((l,i)=>{if(i===veil)v11Bank(F);if(!l.on||isFrontLayer(l))return;const k=v11Kind(l,i);
    ctx.save();ctx.imageSmoothingEnabled=!l.pixel;ctx.imageSmoothingQuality='low';
    if(k==='sky'||k==='veil'||k==='screen'||k==='fx'){if(l.draw)l.draw(dt);else if(l.par==null)ctx.drawImage(l.img,0,0,LW,LH);else drawTiled(l);}
    else if(k==='farmist'||k==='nearmist'){const dy=k==='farmist'?-R(.25)*.5:-(R(1)+V11.LIFT);ctx.drawImage(l.img,0,Math.round(dy),LW,LH);}
    else{let z=1,yg,T;
      if(k==='far'){z=l.par<=.05?.6:l.par<=.09?.66:.76;yg=V11.HO;T=V11.HO-R(.25)*.5;}
      else if(k==='mid'){z=l.pixel?1:.9;yg=.8*LH;T=yg-R(.6)*.8;}
      else{yg=V11.GROUND;T=F-V11.LIFT;}
      if(l.draw){ctx.translate(0,Math.round(T-yg));l.draw(dt);}else v11Tiled(l,z,T-yg*z);}
    ctx.restore();});
  const s=Math.max(vw/LW,vh/LH),dw=LW*s,dh=LH*s;g.save();g.imageSmoothingEnabled=true;g.drawImage(cv,(vw-dw)/2,(vh-dh)/2,dw,dh);g.restore();return s;}

// Front layers sit in front of the playfield (front:true, par>1, or a name starting with "Front").
// They are omitted from the backdrop and drawn later by renderFront / renderFrontV11, one tiled
// copy at a time, so the game can fade only the copy a player or enemy is behind.
function isFrontLayer(l){return !!(l&&(l.front===true||(typeof l.par==='number'&&l.par>1)||(typeof l.name==='string'&&/^front\b/i.test(l.name))));}
let _frontA=null,_frontSlot=null,_frontBase=16;
function setFrontFade(alphaFn,slotFn,base){_frontA=alphaFn;_frontSlot=slotFn;if(base!=null)_frontBase=base|0;}
function frontA(layerI,tileI,sx,sy,sw,sh){
  if(!_frontA||!(sw>0)||!(sh>0))return 1;
  const base=_frontBase+((layerI&3)*16);
  const slot=_frontSlot?_frontSlot(base,tileI):(base+(tileI&15));
  return _frontA(slot,sx,sy,sw,sh);
}
function measureBox(img){
  if(!img||!img.width||!img.height)return null;
  const c=img.getContext('2d');if(!c)return null;
  const w=img.width,h=img.height,d=c.getImageData(0,0,w,h).data,st=w>800?4:2;
  let x0=w,y0=h,x1=-1,y1=-1;
  for(let y=0;y<h;y+=st){let p=(y*w)<<2;for(let x=0;x<w;x+=st){if(d[p+3]>20){if(x<x0)x0=x;if(y<y0)y0=y;if(x>x1)x1=x;if(y>y1)y1=y;}p+=st<<2;}}
  if(x1<0)return null;
  return {x:x0,y:y0,w:x1-x0+st,h:y1-y0+st};
}
function layerBox(l){if(l.box)return l.box;try{l.box=measureBox(l.img);}catch(e){l.box=null;}
  if(!l.box)l.box=l.img?{x:0,y:0,w:l.img.width||1,h:l.img.height||1}:{x:0,y:0,w:1,h:1};return l.box;}
function hasFront(){for(let i=0;i<LAYERS.length;i++)if(LAYERS[i].on&&isFrontLayer(LAYERS[i]))return true;return false;}
let _fsx=0,_fsy=0,_fsw=0,_fsh=0;
function screenOf(lx,ly,lw,lh,vw,vh){
  const sc=Math.max(vw/LW,vh/LH),dw=LW*sc,dh=LH*sc,ox=(vw-dw)/2,oy=(vh-dh)/2;
  _fsx=ox+(lx/LW)*dw;_fsy=oy+(ly/LH)*dh;_fsw=(lw/LW)*dw;_fsh=(lh/LH)*dh;
}
let _frontCamRef=null;
function frontParUnits(par){
  const p=(typeof par==='number')?par:1;
  if(_frontCamRef==null)_frontCamRef=cam;
  return _frontCamRef*p+(cam-_frontCamRef);
}
function tiledFade(l,z,ty,layerI,vw,vh){
  const img=l.img;if(!img)return;
  const s=l.scale*z,Pd=img.width*s,u=frontParUnits(l.par||0);let x=-u*1.5*z;
  if(l.pixel)x=Math.round(x/s)*s;x=((x%Pd)+Pd)%Pd-Pd;
  const box=layerBox(l),iw=img.width||1,ih=img.height||1,destH=Math.round(LH*z);
  for(;x<LW;x+=Pd){
    const tw=Math.ceil(Pd)+(l.pixel?0:1);
    const bx=x+(box.x/iw)*Pd,by=ty+(box.y/ih)*destH,bw=(box.w/iw)*Pd,bh=(box.h/ih)*destH;
    screenOf(bx,by,bw,bh,vw,vh);
    const tileI=Math.floor((u*1.5*z-x)/Pd);
    ctx.save();ctx.globalAlpha=frontA(layerI,tileI,_fsx,_fsy,_fsw,_fsh);
    ctx.drawImage(img,Math.round(x),Math.round(ty),tw,destH);ctx.restore();
  }
}
function paintFrontLayers(vw,vh,F,dt){
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);
  ctx.setTransform(RQ,0,0,RQ,0,0);ctx.globalCompositeOperation='source-over';
  const useV11=F!=null&&isFinite(F);
  for(let i=0;i<LAYERS.length;i++){const l=LAYERS[i];if(!l.on||!isFrontLayer(l))continue;
    ctx.save();ctx.imageSmoothingEnabled=!l.pixel;ctx.imageSmoothingQuality='low';
    if(useV11&&l.img&&!l.draw){tiledFade(l,1,Math.round((F-V11.LIFT)-V11.GROUND),i,vw,vh);}
    else if(l.img&&!l.draw){tiledFade(l,1,0,i,vw,vh);}
    else if(l.draw){
      const ty=useV11?Math.round((F-V11.LIFT)-V11.GROUND):0;
      screenOf(0,ty,LW,LH,vw,vh);
      ctx.globalAlpha=frontA(i,0,_fsx,_fsy,_fsw,_fsh);
      if(ty)ctx.translate(0,ty);
      l.draw(dt||0);
    }
    ctx.restore();}
}
function blitFront(g,vw,vh){
  const s=Math.max(vw/LW,vh/LH),dw=LW*s,dh=LH*s;
  g.save();g.imageSmoothingEnabled=true;g.drawImage(cv,(vw-dw)/2,(vh-dh)/2,dw,dh);g.restore();return true;
}
function v9RenderFront(g,camUnits,t,dt,vw,vh){cam=camUnits;time=t;if(!hasFront())return false;paintFrontLayers(vw,vh,null,dt);return blitFront(g,vw,vh);}
function v11RenderFront(g,camUnits,t,dt,vw,vh,Fbg){cam=camUnits;time=t;if(!hasFront())return false;
  const F=clamp(isFinite(Fbg)?Fbg:V11.FREF,.45*LH,1.05*LH);
  paintFrontLayers(vw,vh,F,dt);return blitFront(g,vw,vh);}
