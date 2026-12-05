// ===== Frostwarden v6 hybrid engine: each layer has its own render mode (paint / ink / pixel) =====
const LW=1920,LH=1080;let ST,K,PX,PW,PH;
function setMode(m){ST=STYLE.modes[m];K=ST.K;PX=1/K;PW=Math.round(1280*K);PH=Math.round(720*K);}
const q=id=>document.getElementById(id);
const cv=q('cv');cv.width=LW;cv.height=LH;const ctx=cv.getContext('2d');
const TAU=Math.PI*2, clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
function rng(s){s=s|0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function cvs(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;}
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
const bay=(x,y)=>BAYER[(y&3)*4+(x&3)];
const MAT={stone:[[9,14,36],[50,70,128],[168,196,238]],roof:[[6,9,28],[34,46,104],[118,140,214]],rock:[[10,15,36],[56,70,118],[156,176,216]],
 snow:[[64,84,146],[166,192,234],[242,248,255]],ice:[[26,70,132],[96,186,228],[226,252,255]],glow:[[50,150,210],[130,232,255],[246,255,255]],
 glass:[[14,30,76],[44,110,180],[150,220,255]],pine:[[3,8,22],[14,32,56],[56,90,120]],metal:[[6,8,16],[36,42,66],[126,136,166]],
 fg:[[2,4,12],[9,16,34],[40,62,96]],cloud:[[34,44,84],[92,108,164],[196,210,242]],warm:[[110,60,30],[240,160,80],[255,236,180]],
 vio:[[60,30,110],[160,110,250],[240,226,255]],ghost:[[20,80,60],[100,230,160],[226,255,236]],blood:[[50,6,14],[190,36,56],[255,190,196]],dice:[[4,8,22],[30,52,100],[150,190,236]],bone:[[38,30,26],[156,132,104],[240,226,194]]};
const GLOWM={glow:1,glass:.35,warm:1,vio:1,ghost:1,blood:1};
function ramp(mat,t){const k=MAT[mat]||MAT.stone;t=clamp(t);const a=t<.5?k[0]:k[1],b=t<.5?k[1]:k[2],f=t<.5?t*2:(t-.5)*2;return [lerp(a[0],b[0],f),lerp(a[1],b[1],f),lerp(a[2],b[2],f)];}
function mixc(c,d,f){return [lerp(c[0],d[0],f),lerp(c[1],d[1],f),lerp(c[2],d[2],f)];}
const rgb=c=>`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;
function Painter(P,haze,seed){const w=Math.round(P*K),h=PH;
  const main=cvs(w,h),mx=main.getContext('2d',{willReadFrequently:true});mx.scale(K,K);const glow=cvs(w,h),gx=glow.getContext('2d',{willReadFrequently:true});gx.scale(K,K);
  const p={P,w,h,main,glow,haze,used:new Map(),px:PX,r:rng(seed||7),D:ST.D};
  p.col=(m,t)=>{const c=ST.col(m,clamp(t),p.haze);const s=rgb(c);if(!p.used.has(s))p.used.set(s,c.map(v=>v|0));return s;};
  const gl=(m,t,fn,stroke,lw)=>{if(!GLOWM[m])return;gx.globalAlpha=GLOWM[m];const c=ST.glowCol?ST.glowCol(m,t):p.col(m,t);
    if(stroke){gx.strokeStyle=c;gx.lineWidth=lw;gx.beginPath();fn(gx);gx.stroke();}else{gx.fillStyle=c;gx.beginPath();fn(gx);gx.fill();}gx.globalAlpha=1;};
  p.shape=(m,t,fn,rule)=>{mx.fillStyle=p.col(m,t);mx.beginPath();fn(mx);mx.fill(rule||'nonzero');gl(m,t,fn);};
  p.line=(m,t,lw,fn)=>{lw=Math.max(lw,ST.minLine*PX);mx.strokeStyle=p.col(m,t);mx.lineWidth=lw;mx.lineJoin='round';mx.beginPath();fn(mx);mx.stroke();gl(m,t,fn,1,lw);};
  p.rect=(m,t,x,y,w,h)=>p.shape(m,t,c=>c.rect(x,y,w,h));
  p.circ=(m,t,x,y,r)=>p.shape(m,t,c=>c.arc(x,y,r,0,TAU));
  p.bandsH=(m,x,y,w,h,t0,t1)=>{const n=ST.bands;for(let i=0;i<n;i++)p.rect(m,lerp(t0,t1,(i+.5)/n),x+w*i/n,y,w/n+PX*.6,h);};
  p.bandsV=(m,x,y,w,h,t0,t1)=>{const n=ST.bands;for(let i=0;i<n;i++)p.rect(m,lerp(t0,t1,(i+.5)/n),x,y+h*i/n,w,h/n+PX*.6);};
  p.clip=(fn,rule)=>{for(const c of[mx,gx]){c.save();c.beginPath();fn(c);c.clip(rule||'nonzero');}};
  p.unclip=()=>{mx.restore();gx.restore();};
  p.erase=fn=>{for(const c of[mx,gx]){c.save();c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.beginPath();fn(c);c.fill();c.restore();}};
  p.wrap=fn=>{const P=p.P;for(const o of[-P,0,P]){mx.save();gx.save();mx.translate(o,0);gx.translate(o,0);fn(o);mx.restore();gx.restore();}};
  p.xf=(s,tx,ty)=>{for(const c of[mx,gx]){c.translate(tx,ty);c.scale(s,s);}};
  return p;}
const LAYERS=[];
function addLayer(name,o){o.name=name;o.on=true;LAYERS.push(o);return o;}
let cam=0,auto=true,speed=55,time=0,dragging=false,lastX=0;const keys={};
function drawTiled(l){const img=l.img,s=l.scale,Pd=img.width*s;let x=-cam*l.par*1.5;if(l.pixel)x=Math.round(x/s)*s;x=((x%Pd)+Pd)%Pd-Pd;
  for(;x<LW;x+=Pd)ctx.drawImage(img,Math.round(x),0,Math.ceil(Pd)+(l.pixel?0:1),LH);}
function buildPanel(){q('layers').innerHTML=LAYERS.map((l,i)=>`<label><input type="checkbox" id="L${i}" checked> ${i<10?((i+1)%10)+' ':''}${l.name} <small style="display:inline;color:#58708f">${l.mode}</small></label>`).join('');
  LAYERS.forEach((l,i)=>q('L'+i).onchange=e=>l.on=e.target.checked);}
let STAGE=0;const STAGES=[];
function bakeLayers(){const t0=performance.now();
  for(const l of LAYERS){setMode(l.mode);l.scale=1.5/K;l.pixel=!!ST.pixel;if(l.bake){const r=l.bake();l.img=r.main?(ST.finish?ST.finish(r,l):r.main):r;}if(l.init)l.init();}
  buildPanel();q('bake').textContent='stage '+(STAGE+1)+' baked in '+Math.round(performance.now()-t0)+' ms';}
function stageUI(){q('stages').innerHTML=STAGES.map((s,i)=>`<button id="S${i}" ${s.layers?'':'disabled'} class="${i===STAGE?'on':''}">${i+1}. ${s.name}${s.layers?'':' <i>(coming next)</i>'}</button>`).join('');
  STAGES.forEach((s,i)=>{if(s.layers)q('S'+i).onclick=()=>loadStage(i);});q('stdesc').textContent=STAGES[STAGE].desc||'';}
function loadStage(i){if(!STAGES[i]||!STAGES[i].layers)return;STAGE=i;LAYERS.length=0;WIND=STAGES[i].wind||0;SNOWN=STAGES[i].snow||150;STAGES[i].layers();bakeLayers();stageUI();const bu=q('bossui');if(bu)bu.style.display=STAGES[i].bossUI?'block':'none';if(STAGES[i].onLoad)STAGES[i].onLoad();}
function startApp(){const qs0=new URLSearchParams(location.search);loadStage(Math.max(0,(+qs0.get('stage')||1)-1));
  q('auto').onchange=e=>auto=e.target.checked;q('spd').oninput=e=>speed=+e.target.value;
  const view=q('view');
  view.onpointerdown=e=>{dragging=true;lastX=e.clientX;view.setPointerCapture(e.pointerId);};
  view.onpointermove=e=>{if(dragging){cam-=(e.clientX-lastX)*(1280/view.clientWidth);lastX=e.clientX;}};
  view.onpointerup=()=>dragging=false;view.onwheel=e=>{cam+=e.deltaY*.8;e.preventDefault();};
  addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys[k]=1;if(k===' '){auto=!auto;q('auto').checked=auto;e.preventDefault();}
    if(e.shiftKey&&/^digit[1-6]$/i.test(e.code)){loadStage(+e.code.slice(5)-1);return;}
    if(/^[0-9]$/.test(k)){const i=k==='0'?9:+k-1;if(LAYERS[i]){LAYERS[i].on=!LAYERS[i].on;q('L'+i).checked=LAYERS[i].on;}}});
  addEventListener('keyup',e=>delete keys[e.key.toLowerCase()]);
  const qs=new URLSearchParams(location.search);if(qs.get('cam'))cam=+qs.get('cam');if(qs.get('auto')==='0'){auto=false;q('auto').checked=false;}
  if(qs.get('off'))qs.get('off').split(',').forEach(i=>{LAYERS[+i].on=false;q('L'+i).checked=false;});
  let last=performance.now(),fpsT=0,frames=0;
  function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;time+=dt;if(auto)cam+=speed*dt;
    cam+=((keys['arrowright']||keys['d']?1:0)-(keys['arrowleft']||keys['a']?1:0))*420*dt;{const S=STAGES[STAGE];if(S&&S.camMin!=null)cam=clamp(cam,S.camMin,S.camMax);}
    ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle='#000';ctx.fillRect(0,0,LW,LH);
    for(const l of LAYERS)if(l.on){ctx.save();ctx.imageSmoothingEnabled=!l.pixel;ctx.imageSmoothingQuality='high';
      if(l.draw)l.draw(dt);else if(l.par==null)ctx.drawImage(l.img,0,0,LW,LH);else drawTiled(l);ctx.restore();}
    if(STYLE.post)STYLE.post(dt);frames++;fpsT+=dt;if(fpsT>.5){q('fps').textContent=Math.round(frames/fpsT)+' fps · 1920×1080 (pixel layers 640×360 at exact 3×)';frames=0;fpsT=0;}
    requestAnimationFrame(frame);}
  requestAnimationFrame(frame);window.__ready=true;}
