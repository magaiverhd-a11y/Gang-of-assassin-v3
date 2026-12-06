/* ---------- constants: hero 1.35x Castlevania scale -> ~76px tall in a 720px view ---------- */
const FLOOR=0;/* mockup floor helpers are unused in the game build */
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
function rng(seed){let s=(Math.imul(seed|0,2654435761)>>>0)||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}}
function h2r(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function r2h(r,g,b){return'#'+[r,g,b].map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('')}
function r2hsl(c){let[r,g,b]=c;r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0;const l=(mx+mn)/2;
  if(mx!==mn){const d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function hsl2r(h,s,l){h=(((h%360)+360)%360)/360;if(s===0)return[l*255,l*255,l*255];
  const f=(p,q,t)=>{if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p};
  const q=l<0.5?l*(1+s):l+s-l*s,p=2*l-q;return[f(p,q,h+1/3)*255,f(p,q,h)*255,f(p,q,h-1/3)*255]}
/* hue takes the short way round: blue(220) -> violet -> crimson(350) */
function mixHSL(a,b,t){const A=r2hsl(h2r(a)),B=r2hsl(h2r(b));let d=B[0]-A[0];if(d>180)d-=360;if(d<-180)d+=360;
  return r2h(...hsl2r(A[0]+d*t,lerp(A[1],B[1],t),lerp(A[2],B[2],t)))}
function mixRGB(a,b,t){const A=h2r(a),B=h2r(b);return r2h(lerp(A[0],B[0],t),lerp(A[1],B[1],t),lerp(A[2],B[2],t))}
function sh(hex,dl,ds){const[h,s,l]=r2hsl(h2r(hex));return r2h(...hsl2r(h,clamp(s+(ds||0),0,1),clamp(l+dl,0,1)))}
function rgba(hex,a){const[r,g,b]=h2r(hex);return`rgba(${r},${g},${b},${a})`}
function mkCanvas(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c}
/* ---------- the Blood-Eclipse palette ramp: map 1 (t=0) cold moonlit blue -> map 5 (t=1) blood red ---------- */
const PAL_A={skyTop:'#0c1733',skyBot:'#2f4d7c',haze:'#6280b0',far:'#26395e',far2:'#1d2d4c',mid:'#18263f',near:'#111b2e',
  stone:'#33425f',stoneDk:'#1c263b',rim:'#adc6ea',glow:'#ffcf86',glass:'#86b6ff',accent:'#40609a',fog:'#8199c4',moon:'#f3f7ff',ink:'#080c16'};
const PAL_B={skyTop:'#1e060d',skyBot:'#74182b',haze:'#ab3549',far:'#56182a',far2:'#45131f',mid:'#360e19',near:'#260a12',
  stone:'#4b2330',stoneDk:'#2e131b',rim:'#ff8796',glow:'#ff7048',glass:'#ff4458',accent:'#b8152f',fog:'#ad4555',moon:'#ff3d4f',ink:'#120408'};
/* half HSL (keeps colour) + half RGB (keeps the middle steps from going candy-pink) */
function palette(t){const P={t};for(const k in PAL_A)P[k]=mixRGB(mixHSL(PAL_A[k],PAL_B[k],t),mixRGB(PAL_A[k],PAL_B[k],t),0.5);P.brass=mixRGB('#c8a050',P.rim,0.25);return P}
/* smooth 1D value noise */
function noise1(seed){const r=rng(seed),N=256,v=[];for(let i=0;i<N;i++)v.push(r());
  return x=>{const i=Math.floor(x),f=x-i,a=v[((i%N)+N)%N],b=v[(((i+1)%N)+N)%N],u=f*f*(3-2*f);return a+(b-a)*u}}
