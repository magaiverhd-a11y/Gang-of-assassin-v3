// ===== shared helpers for the styles (called after the engine loads) =====
function pxQuantize(p,outline,outCol){const c=p.main.getContext('2d');c.setTransform(1,0,0,1,0,0);const id=c.getImageData(0,0,p.w,p.h),d=id.data,pal=[...p.used.values()],cache=new Map();
  for(let i=0;i<d.length;i+=4){if(d[i+3]<128){d[i+3]=0;continue;}d[i+3]=255;const key=(d[i]<<16)|(d[i+1]<<8)|d[i+2];let best=cache.get(key);
    if(best===undefined){let bd=1e9;for(let j=0;j<pal.length;j++){const q=pal[j],e=(q[0]-d[i])**2*.3+(q[1]-d[i+1])**2*.59+(q[2]-d[i+2])**2*.11;if(e<bd){bd=e;best=j;}}cache.set(key,best);}
    const q=pal[best];d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];}
  if(outline){const W=p.w,H=p.h,a=new Uint8Array(W*H);for(let i=0;i<W*H;i++)a[i]=d[i*4+3];
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!a[i])continue;if((x>0&&!a[i-1])||(x<W-1&&!a[i+1])||(y>0&&!a[i-W])){d[i*4]=outCol[0];d[i*4+1]=outCol[1];d[i*4+2]=outCol[2];}}}
  c.putImageData(id,0,0);return p.main;}
function pxSky(o){const c=cvs(PW,PH),x=c.getContext('2d'),id=x.createImageData(PW,PH),d=id.data,r=rng(3),S=o.steps.length-1;
  const mx=860*K,my=118*K,mr=58*K;
  for(let y=0;y<PH;y++)for(let X=0;X<PW;X++){const i=(y*PW+X)*4;let f=clamp(Math.pow(y/(PH*.78),1.25))*S;
    const dm=Math.hypot(X-mx,y-my);if(dm<mr*3.2)f+=(1-dm/(mr*3.2))*o.halo*S;
    // aurora curtains
    const xu=X/K,ay=(165+Math.sin(xu*.006)*30+Math.sin(xu*.017)*12)*K,dy=(ay-y)/K;let av=dy<0?Math.max(0,1+dy/5):Math.max(0,1-dy/(80+30*Math.sin(xu*.02)));const cu=o.curtain==null?.55:o.curtain;av*=1-cu+cu*Math.pow(.5+.5*Math.sin(xu*.09+Math.sin(xu*.013)*3),1.5);
    let k=o.skyDither?Math.floor(f+bay(X,y)):Math.floor(f);k=clamp(k,0,S);let col=o.steps[k];
    if(av>0){const lv=av*o.aur.length;const kk=Math.floor(o.dither?lv+bay(X+1,y)-.5:lv);if(kk>0)col=o.aur[Math.min(o.aur.length-1,kk-1)];}
    d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];d[i+3]=255;}
  for(let s=0;s<o.stars;s++){const X=r()*PW|0,y=r()*PH*.6|0,i=(y*PW+X)*4,b=r()<.15;d[i]=d[i+1]=220;d[i+2]=255;
    if(b&&o.dither){for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const j=((y+dy)*PW+X+dx)*4;if(j>0){d[j]=110;d[j+1]=130;d[j+2]=200;}}}}
  for(let y=-mr;y<=mr;y++)for(let X=-mr;X<=mr;X++){const dd=Math.hypot(X,y);if(dd>mr)continue;const i=(((my+y)|0)*PW+((mx+X)|0))*4;
    let f=.55+.45*(X/mr)*.6-(y/mr)*.25;f+=Math.sin(X*.9/K)*Math.cos(y*.7/K)*.04;
    for(const[cx,cy,cr]of o.craters)if(Math.hypot(X-cx*mr,y-cy*mr)<cr*mr)f-=.22;
    if(dd>mr-1.2)f=.95;let k=o.moon.length-1;k=clamp(o.dither?Math.floor(f*k+bay(X,y)):Math.round(f*k),0,k);const col=o.moon[k];d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];}
  x.putImageData(id,0,0);return c;}
function pxFog(yc,h,a,col,dither){const c=cvs(PW,PH),x=c.getContext('2d'),id=x.createImageData(PW,PH),d=id.data;
  for(let y=0;y<PH;y++){const v=Math.max(0,1-Math.abs(y/K-yc)/h)*a;for(let X=0;X<PW;X++){const i=(y*PW+X)*4;const w=Math.sin(X*.05+y*.3)*.08;
    const lv=Math.floor(clamp(v+w)*3)/3;if(lv>0){d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];d[i+3]=lv*(dither?190:170);}}}
  x.putImageData(id,0,0);return c;}
let FLAKES=null;
function initFlakes(n){const r=rng(9);FLAKES=[];for(let i=0;i<n;i++)FLAKES.push({x:r()*PW,y:r()*PH,z:.3+r()*.7,ph:r()*6});}
function pxSnow(dt,cols){if(!FLAKES)initFlakes(Math.round(PW*PH/2600));for(const f of FLAKES){f.y+=dt*30*K*f.z*1.6;f.x+=dt*(Math.sin(time+f.ph)*8-speed*f.z*.4)*K;if(f.y>PH)f.y=-2;f.x=((f.x%PW)+PW)%PW;
  ctx.fillStyle=f.z>.75?cols[0]:cols[1];const s=f.z>.9?2:1;ctx.fillRect(Math.round(f.x),Math.round(f.y),s,s);}}
