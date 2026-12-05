// ===== v9 TILE SYSTEM: hand-built SotN-style pixel tiles (16x16 native, shown at exact 3x) =====
// Each stage supplies a tile palette; tiles are generated per kind + variant and laid out from a level map.
// kinds: t/it (snow / ice top), f (fill), c (carved band), su/sd (slopes), ub (platform underside); suffix l/r = exposed edge, digit = depth
const TS=16;
const hsh=(a,b)=>{let h=(a*374761393+b*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
const hexc=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const hx=a=>a.map(hexc);
const TILEPAL={
 s1:{S:hx(['#070a18','#10162c','#1a2442','#26345a','#364a78','#4e6698']),SN:hx(['#4a5a8c','#7486ba','#a6b8e2','#e2ebff']),
     IC:hx(['#1a3866','#3a6ea8','#78b6e6','#d2f0ff']),OUT:hexc('#020309'),RUNE:hexc('#5cc8f0'),RUNE2:hexc('#b8f0ff'),
     M:hx(['#0a0a14','#18141f','#28202e','#3a2f40','#4e4054','#6a5870']),MOSS:hx(['#1c3a34','#2c5246']),warm:7,moss:13,nv:36,cap:[5,7]},
 // stage 2: ancient masonry (long ashlar blocks, drafted margins), deep wind-cut drifts, wind-polished ice
 s2:{S:hx(['#06070f','#0e1122','#1a1e36','#282e4e','#3a4168','#555e8c']),SN:hx(['#4c5c8e','#7a8cc0','#aec0ea','#e6efff']),
     IC:hx(['#1c3c6c','#4078b4','#86c4ee','#e4f8ff']),OUT:hexc('#020309'),RUNE:hexc('#58d0e8'),RUNE2:hexc('#c4f6ff'),
     M:hx(['#0a080e','#19131c','#2a202c','#3d303c','#544252','#705a68']),MOSS:hx(['#1e3a36','#30564a']),warm:5,moss:12,nv:24,
     bw:16,bh:8,off:8,tool:1,cap:[7,10],glaze:1,noRune:1},
 // stage 3: indoor hall — polished carved flagstones with inlaid runes + frost, ornate cornices, ice-sheathed broken edges, a gold trim accent
 s3:{S:hx(['#05080f','#0c1324','#17223a','#243452','#35486e','#4f6792']),SN:hx(['#4c5c8e','#7a8cc0','#aec0ea','#e6efff']),
     IC:hx(['#1c3c6c','#4078b4','#86c4ee','#e4f8ff']),OUT:hexc('#020309'),RUNE:hexc('#58d0e8'),RUNE2:hexc('#c4f6ff'),
     M:hx(['#0b0909','#1a1514','#2a221e','#3d322a','#54453a','#6e5e4c']),GOLD:hx(['#6a4a22','#c8a050','#f4d890']),warm:6,nv:24,
     bw:16,bh:8,off:8,tool:1,polish:1,iceEdge:1,noRune:1},
 // stage 4: the lair — glassy blue-violet cave ice with crystal glints + frost veins over dark rock, bones, crystals, stalactites
 s4:{S:hx(['#05040f','#0d0b24','#191844','#29296a','#3e4494','#6672c4']),SN:hx(['#3e3c7c','#6a72b8','#a4b0ea','#e2e8ff']),
     IC:hx(['#1e2a6a','#4062b4','#8ab8f0','#e6f4ff']),OUT:hexc('#020208'),RUNE:hexc('#b090ff'),RUNE2:hexc('#e8dcff'),
     M:hx(['#050508','#0e0e16','#191a24','#262734','#373848','#4e5064']),GL:hx(['#c8a8ff','#a0ffd8']),
     BN:hx(['#1e1b1a','#4a443c','#857b6a','#b8ad96','#e2dac6']),CR:[hx(['#22144e','#4e32a0','#9476ee','#e4d8ff']),hx(['#0c3428','#22785a','#62d4a2','#d4ffec'])],
     cave:1,nv:24,noRune:1},
 // stage 5: the frozen lake — snow-crusted shore rock, thick clear lake-ice slabs over a red glow, ancient seal-stones, broken floes
 s5:{S:hx(['#05060c','#0d1020','#191d33','#272c48','#3a4062','#565e86']),SN:hx(['#4a5888','#7888bc','#acbce6','#e8f0ff']),
     IC:hx(['#1c3c6c','#4078b4','#86c4ee','#e4f8ff']),OUT:hexc('#020309'),RUNE:hexc('#58d0e8'),RUNE2:hexc('#c4f6ff'),
     M:hx(['#08080c','#141419','#211f27','#302d38','#433f4c','#5c5866']),warm:4,nv:24,cap:[5,8],noRune:1,
     LK:hx(['#060c22','#0e1a3e','#1a2e5e','#2e4e8a','#5a86c0','#a8d0f2','#e8f6ff']),RD:hx(['#2a0610','#5e0c1c','#a8182c','#f04450','#ffb0a0']),
     SS:hx(['#07070c','#13131c','#22222e','#343444','#4a4a5e','#666680']),DR:hexc('#24384c')}};
// v10 boss arena: same lake palette, but no dithered red dots inside the ice slabs (v9 weak spot)
TILEPAL.s6=Object.assign({},TILEPAL.s5,{noRed:1});
// stone block pixel: staggered blocks, bevel light top-left, shadow bottom-right, dithered inner falloff; some blocks warm/mossy
function tStone(P,x,y,v,depth){const bw=P.bw||8,bh=P.bh||8,off=P.off||4,row=(y/bh)|0,bx=(x+(row&1)*off)&15,bi=(bx/bw)|0,blk=row*4+bi,lx=bx%bw,ly=y%bh;
  if(lx===0||ly===0)return P.S[0];
  const hb=hsh(v*7+blk,depth*31+11),S=(P.M&&hb%(P.warm||9)===4)?P.M:P.S;
  let base=2+(hb%3===0?1:0)-Math.min(2,depth);base=clamp(base,1,4);
  if(ly===1||lx===1)return S[Math.min(5,base+1)];
  if(ly===bh-1||lx===bw-1)return S[base-1];
  if(P.MOSS&&hb%(P.moss||7)===2&&ly>=bh-3&&bay(x,y)<.5)return P.MOSS[(x+y)&1];
  if(P.tool&&lx>2&&lx<bw-2&&ly>2&&ly<bh-2&&(lx+ly*3+hb)%5===0)return S[base-1]; // chisel tooling
  return bay(x,y)<ly/(bh*1.5)?S[base-1]:S[base];}
function tCave(P,x,y,v,depth){if(depth>=2||(depth===1&&hsh(v*3+(x>>3),(y>>3)+5)%3===0)){if(!P._rock)P._rock=Object.assign({},P,{S:P.M,M:null,MOSS:null,tool:0,bw:8,bh:8,off:4});return tStone(P._rock,x,y,v,depth);}
  const b=clamp(3-depth,2,4),f=(x*2+y*3+v*11)%19;
  if(hsh(v,x*16+y)%53===0)return P.GL[(x+v)&1];
  if(f===0)return P.S[b+1];if(f===1||f===2)return P.S[b-1];
  const pl=hsh(v,((x+y*2)>>2)+40)%3;return bay(x,y)<.3?P.S[b-1+(pl===2?1:0)]:P.S[b-(pl===0?1:0)];}
function tCrack(P,v,set){const r=rng(v*977+5);if(r()<.45)return;let x=2+(r()*12|0),y=2+(r()*6|0);for(let k=0;k<6+r()*5;k++){set(x,y,P.S[0]);set(x+1,y,P.S[2]);x+=r()<.5?1:(r()<.5?-1:0);y+=1;if(y>14||x<1||x>14)break;}}
function tRune(P,v,set,ox,oy){const g=[[[1,0],[1,1],[1,2],[1,3],[1,4],[2,1],[3,0]],[[0,0],[2,0],[1,1],[1,2],[0,3],[2,3],[1,4]],[[0,0],[0,1],[0,2],[0,3],[0,4],[1,2],[2,1],[2,3]]][v%3];
  for(const[a,b]of g)set(ox+a,oy+b,b===0?P.RUNE2:P.RUNE);}
// snow cap profile, seamless at tile borders
function tCap(P,v){const[a,b]=P.cap||[5,7],c=[];for(let x=0;x<16;x++){const n=hsh(v,x)%(b-a+1);c.push(x===0||x===15?a+1:a+n);}for(let x=1;x<15;x++)c[x]=Math.round((c[x-1]+c[x]*2+c[x+1])/4);return c;}
// carved relief patterns for monument-fragment bands (1 = groove)
const CARVE=[
 ['................','.##############.','.#............#.','.#.##########.#.','.#.#........#.#.','.#.#.######.#.#.','.#.#.#....#.#.#.','.#.#.#.##.#.#.#.','.#...#..#...#...','.#####..#####...','........#.......','.##############.','................'],
 ['................','.....######.....','...##......##...','..#...####...#..','.#...#....#...#.','#...#..EE..#...#','#...#..EE..#...#','.#...#....#...#.','..#...####...#..','...##......##...','.....######.....','................'],
 ['................','..#...#...#...#.','.###.###.###.###','.#.#.#.#.#.#.#.#','.#.#.#.#.#.#.#.#','.#.#.#.#.#.#.#.#','.#.#.#.#.#.#.#.#','.#.#.#.#.#.#.#.#','.#.#.#.#.#.#.#.#','.###.###.###.###','..#...#...#...#.','................'],
 ['................','#..............#','.#....#..#....#.','..#..#.##.#..#..','...##..##..##...','..#..#.##.#..#..','.#....#..#....#.','#..............#','................','.#.#.#.#.#.#.#.#','................','################']];
function makeTile(P,kind,v){const c=cvs(TS,TS),x=c.getContext('2d'),id=x.createImageData(TS,TS),d=id.data,M=new Array(256).fill(null);
  const TB=P.cave?tCave:tStone;const set=(X,Y,col)=>{if(X>=0&&X<16&&Y>=0&&Y<16)M[Y*16+X]=col;},get=(X,Y)=>M[Y*16+X];
  const depth=+(kind.match(/\d/)||[0])[0];const k=kind.replace(/\d/,'');let base,L=false,R=false;
  if(k==='su'||k==='sd')base=k;else if(k.startsWith('kb')){base='kb';L=k==='kbl';R=k==='kbr';}else if(k.startsWith('st')){base='st';L=k==='stl';R=k==='str';}else if(k.startsWith('ub')){base='ub';L=k==='ubl';R=k==='ubr';}
  else{const m=k.match(/^(it|t|c|f|k|bn|x|rb|lk|lf|ss|fl|)(l?)(r?)$/)||[0,'f','',''];base=m[1]||'f';L=!!m[2];R=!!m[3];}
  if(base==='su'||base==='sd'){for(let Y=0;Y<16;Y++)for(let X=0;X<16;X++){const ys=base==='su'?15-X:X;if(Y<ys-1)continue;if(Y===ys-1){set(X,Y,P.OUT);continue;}const s=Y-ys;
      set(X,Y,s===0?P.SN[3]:s===1?P.SN[2]:s<4?(bay(X,Y)<.5?P.SN[2]:P.SN[1]):s===4?P.SN[0]:TB(P,X,Y,v,s<7?1:0));}}
  else if(base==='ub'){const b=[];for(let X=0;X<16;X++){let h=6+hsh(v,X+40)%5;if(L)h=Math.min(h,1+X);if(R)h=Math.min(h,16-X);b.push(h);}
    for(let X=0;X<16;X++){for(let Y=0;Y<b[X];Y++)set(X,Y,Y===b[X]-1?P.S[1]:TB(P,X,Y,v,1));set(X,b[X],P.OUT);
      if(hsh(v,X+90)%4===0&&b[X]<12){const Lg=2+hsh(v,X+7)%(14-b[X]);for(let j=1;j<=Lg;j++){const yy=b[X]+j;set(X,yy,j===Lg?P.IC[3]:j<2?P.IC[1]:P.IC[2]);if(j<Lg*.5&&X<15&&hsh(v,X)%2)set(X+1,yy,P.IC[0]);}}}
    if(L)for(let Y=0;Y<16;Y++)if(get(0,Y))set(0,Y,P.OUT);
    if(R)for(let Y=0;Y<16;Y++)if(get(15,Y))set(15,Y,P.OUT);}
  else if(base==='k'){// ornate cornice: lit fillet, groove, egg-and-dart, dentils, stepped profile
    for(let Y=0;Y<16;Y++)for(let X=0;X<16;X++){let col;
      if(Y===0)col=P.S[4];else if(Y===1)col=P.S[5];else if(Y===2)col=P.S[3];
      else if(Y===3)col=(P.GOLD&&v%3===0)?P.GOLD[(X+v)%5===0?2:1]:P.S[0];
      else if(Y<8){const ey=Y-4,cv=v%3;
        if(cv===0){const ex=(X+4)%8;const egg=(ex>=2&&ex<=6)&&!((ex===2||ex===6)&&(ey===0||ey===3));
          col=egg?(ex===2||ey===3?P.S[1]:ex<4&&ey<2?P.S[5]:P.S[4]):(ex===0?P.S[3]:P.S[0]);if(egg&&v%5===1&&ex===4&&ey===1&&P.RUNE)col=P.RUNE;}
        else if(cv===1){const q=(X+ey)&3;col=q===0?P.S[0]:q===1?P.S[5]:q===2?P.S[4]:P.S[2];}  // twisted rope
        else{const rx=X&7,dx=Math.abs(rx-3.5),dy=Math.abs(ey-1.5),d=dx+dy;col=rx===7?P.S[0]:d<1.5?(P.GOLD?P.GOLD[2]:P.S[5]):d<2.6?P.S[4]:d<3.4?P.S[1]:P.S[2];}}  // rosettes
      else if(Y===8)col=P.S[0];else if(Y<11)col=(X%4)<3?(Y===9?P.S[4]:P.S[3]):P.S[0];
      else if(Y===11)col=P.S[1];else if(Y===12)col=bay(X,Y)<.5?P.S[3]:P.S[2];else if(Y===13)col=P.S[2];else if(Y===14)col=P.S[1];else col=P.S[0];
      set(X,Y,col);}
    if(v%4===3&&v%3===0){for(let Y=4;Y<9;Y++)for(let X=9;X<13;X++)set(X,Y,Y===4||X===9?P.S[0]:P.S[2]);} // a chipped egg
    if(L)for(let Y=0;Y<16;Y++){set(0,Y,P.OUT);set(1,Y,P.S[2]);}
    if(R)for(let Y=0;Y<16;Y++){set(15,Y,P.OUT);set(14,Y,P.S[5]);}}
  else if(base==='kb'){// balcony underside with carved corbels
    for(let Y=0;Y<4;Y++)for(let X=0;X<16;X++)set(X,Y,Y===3?P.S[0]:Y===0?P.S[3]:(bay(X,Y)<.5?P.S[2]:P.S[1]));
    const W=[6,5,5,4,3];for(const cx of[2,10]){for(let j=0;j<W.length;j++){const Y=4+j,w=W[j];for(let X=cx;X<cx+w;X++)set(X,Y,X===cx?P.S[4]:X===cx+w-1?P.S[1]:(j===W.length-1?P.S[2]:P.S[3]));}
      set(cx+1,5,P.S[5]);set(cx+2,6,P.S[1]);for(let X=cx;X<cx+3;X++)set(X,9,P.OUT);
      if(v%3===0){set(cx+1,10,P.IC[2]);set(cx+1,11,P.IC[3]);}}
    if(L)for(let Y=0;Y<4;Y++)set(0,Y,P.OUT);if(R)for(let Y=0;Y<4;Y++)set(15,Y,P.OUT);}
  else if(base==='st'){// stalactite underside: ice body then tapering spikes of different lengths
    for(let Y=0;Y<5;Y++)for(let X=0;X<16;X++)set(X,Y,Y===4?P.S[1]:TB(P,X,Y,v,1));
    for(let X=0;X<16;){const w=2+hsh(v,X+30)%2,Lg=3+hsh(v,X+70)%9;for(let j=0;j<Lg;j++){const ww=j<Lg*.4?w:j<Lg*.75?Math.max(1,w-1):1;for(let i=0;i<ww;i++){const XX=X+i;set(XX,5+j,j===Lg-1?P.IC[3]:i===0?P.IC[0]:i===ww-1?P.IC[2]:P.IC[1]);}}X+=w+1+hsh(v,X+9)%3;}
    if(L)for(let Y=0;Y<16;Y++){if(get(0,Y))set(0,Y,P.OUT);}if(R)for(let Y=0;Y<16;Y++){if(get(15,Y))set(15,Y,P.OUT);}}
  else if(base==='bn'){// bone-studded ice: frozen bones of prey, shaded, cracked
    for(let Y=0;Y<16;Y++)for(let X=0;X<16;X++)set(X,Y,Y===15?P.S[0]:TB(P,X,Y,v,1));
    // one carved bone per tile: capsule with knobbed ends, lit upper-left, shadowed lower side, crack
    const cap=(ax,ay,bx,by,r)=>{const dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy,nx=-dy/Math.sqrt(L2),ny=dx/Math.sqrt(L2);
      for(let Y=0;Y<16;Y++)for(let X=0;X<16;X++){const t=Math.max(0,Math.min(1,((X-ax)*dx+(Y-ay)*dy)/L2)),px=ax+dx*t,py=ay+dy*t;let rr=r+((t<.12||t>.88)?1.2:0),d=Math.hypot(X-px,Y-py);
        const kn=[[ax-nx*1.2,ay-ny*1.2],[ax+nx*1.2,ay+ny*1.2],[bx-nx*1.2,by-ny*1.2],[bx+nx*1.2,by+ny*1.2]];for(const k of kn)d=Math.min(d,Math.hypot(X-k[0],Y-k[1])+r-1.6);
        if(d<rr-.6){const side=(X-px)*nx+(Y-py)*ny;set(X,Y,side<-r*.35?P.BN[4]:side<r*.2?P.BN[3]:side<r*.6?P.BN[2]:P.BN[1]);}else if(d<rr+.5)set(X,Y,P.OUT);}
      const mx=Math.round((ax+bx)/2),my=Math.round((ay+by)/2);set(mx,my,P.BN[0]);set(mx+1,my+1,P.BN[1]);};
    const k3=v%3;if(k3===0)cap(3,4+hsh(v,2)%3,12,9+hsh(v,3)%3,1.7);else if(k3===1)cap(4,11,12,5,1.5);
    else{for(let Y=4;Y<12;Y++)for(let X=4;X<12;X++){const d=Math.hypot((X-7.5)/1.2,Y-7.5);if(d<3)set(X,Y,X+Y<15?P.BN[3]:P.BN[2]);else if(d<3.8)set(X,Y,P.OUT);}set(7,7,P.BN[0]);set(8,7,P.BN[1]);set(7,3,P.OUT);set(7,2,P.BN[2]);set(8,2,P.OUT);}
    if(L)for(let Y=0;Y<16;Y++){set(0,Y,P.OUT);set(1,Y,P.S[1]);}if(R)for(let Y=0;Y<16;Y++){set(15,Y,P.OUT);set(14,Y,P.S[5]);}}
  else if(base==='x'){// crystal cluster band (violet or ghost-green prisms)
    const C=P.CR[v%2];for(let Y=0;Y<16;Y++)for(let X=0;X<16;X++)set(X,Y,Y>13?P.S[0]:TB(P,X,Y,v,1));
    // 2-3 faceted crystals growing up out of the ice, pointed tips, left face dark / right face lit, edge glint
    for(const[cx,w,lean]of[[2+hsh(v,1)%2,4,-1],[7+hsh(v,2)%2,5,0],[12,3,1]]){if(cx>11&&v%2)continue;const top=2+hsh(v,cx)%6;
      for(let Y=top;Y<16;Y++){const k=Y-top,tw=k<1?1:k<3?Math.min(w,k*2):w,sh=Math.round(lean*(16-Y)/8),x0=cx+((w-tw)>>1)+sh;
        set(x0-1,Y,P.OUT);set(x0+tw,Y,P.OUT);for(let X=x0;X<x0+tw;X++){const f=(X-x0)/tw;set(X,Y,k<1?C[3]:f<.4?C[1]:f<.75?C[2]:C[3]);}}
      set(cx+(w>>1)+Math.round(lean),top-1,P.OUT);set(cx+(w>>1)+Math.round(lean*(16-top-3)/8),top+3,'#ffffff');}
    if(L)for(let Y=0;Y<16;Y++)set(0,Y,P.OUT);if(R)for(let Y=0;Y<16;Y++)set(15,Y,P.OUT);}
  else if(base==='rb'){// spine-bone beam: vertebrae joined end to end, rounded, carved shading
    for(let X=0;X<16;X++){const j=X<2||X>13,kn=(L&&X<3)||(R&&X>12);const y0=kn?0:j?2:1,y1=kn?10:j?8:9;for(let Y=y0;Y<=y1;Y++){let c;const f=(Y-y0)/(y1-y0);if(Y===y0||Y===y1)c=P.OUT;else if(f<.22)c=P.BN[3];else if(f<.5)c=bay(X,Y)<.6?P.BN[3]:P.BN[2];else if(f<.8)c=P.BN[2];else c=P.BN[1];set(X,Y,c);}}
    set(1,3,P.OUT);set(1,6,P.OUT);set(14,3,P.OUT);set(14,6,P.OUT);set(7,1,P.BN[4]);set(8,1,P.BN[4]);set(9,1,P.BN[4]);
    if(v%3===0){set(6,4,P.BN[0]);set(7,5,P.BN[0]);set(7,6,P.BN[1]);}if(v%4===1){set(11,5,P.BN[0]);set(4,6,P.BN[1]);}
    if(L)for(let Y=0;Y<=10;Y++)set(0,Y,P.OUT);if(R)for(let Y=0;Y<=10;Y++)set(15,Y,P.OUT);}
  else if(base==='lk'||base==='lf'){// thick clear lake-ice slab: bright rim, shine streaks, deep translucent body, bubbles, cracks, red glow beneath
    const Lk=P.LK,Rd=P.RD,top=base==='lk',dp=top?0:depth+1;
    for(let Y=0;Y<16;Y++)for(let X=0;X<16;X++){const yy=Y+dp*16;let col;
      if(top&&Y===0)col=P.OUT;else if(top&&Y===1)col=hsh(v,X+800)%5===0?P.SN[3]:Lk[6];else if(top&&Y===2)col=((X+hsh(v,3))%9<3)?P.SN[2]:Lk[5];
      else{const shine=((X*2-yy+v*7)%23+23)%23<2&&yy<20,g=Math.min(5,Math.floor((yy-3)/5));
        col=shine?Lk[5]:yy<6?(bay(X,Y)<.5?Lk[4]:Lk[3]):yy<12?(bay(X,Y)<.35?Lk[4]:Lk[3]):yy<20?(bay(X,Y)<.4?Lk[3]:Lk[2]):yy<30?(bay(X,Y)<.4?Lk[2]:Lk[1]):Lk[1];
        // red glow from far below bleeds up through the slab
        const red=!P.noRed&&(hsh(v,(X>>3)+(Y>>3)*3+500)%5)<(dp>0?2:1)?1:0;if(red&&yy>10){const k=yy>28?1:0;if(bay(X,Y)<.12+k*.12+(yy-10)*.006)col=Rd[k];}}
      set(X,Y,col);}
    // bubbles (ring + highlight)
    for(let i=0;i<1+v%3;i++){const X=2+hsh(v,i+40)%11,Y=(top?5:2)+hsh(v,i+60)%9;set(X,Y,Lk[5]);set(X+1,Y,Lk[2]);set(X,Y+1,Lk[2]);set(X-1,Y,Lk[4]);}
    // cracks: white fracture, red-lit near the glow
    if(v%3!==1){const r=rng(v*313+dp);let X=1+(r()*13|0),Y=top?3:0;const hot=P.noRed?v%13===0:v%4===0;for(let k=0;k<14;k++){set(X,Y,hot&&Y>6?Rd[3]:Lk[6]);if(X<15)set(X+1,Y,hot&&Y>6?Rd[1]:Lk[2]);X+=r()<.5?1:-1;Y+=r()<.65?1:0;if(Y>15||X<1||X>14)break;}}
    // slab seam every few tiles
    if(v%5===0)for(let Y=top?1:0;Y<16;Y++){set(15,Y,Y<4?Lk[5]:P.OUT);set(14,Y,Lk[4]);}
    if(L)for(let Y=0;Y<16;Y++){set(0,Y,P.OUT);set(1,Y,Lk[5]);set(2,Y,Y%3?Lk[4]:Lk[6]);}
    if(R)for(let Y=0;Y<16;Y++){set(15,Y,P.OUT);set(14,Y,Lk[2]);set(13,Y,Lk[4]);}
    if(top){if(L){set(0,0,null);set(1,0,P.OUT);set(0,1,P.OUT);}if(R){set(15,0,null);set(14,0,P.OUT);set(15,1,P.OUT);}}}
  else if(base==='ss'){// ancient seal-stone slab: snow crust, worn granite, rune band (bright / fading / dead) varying per tile
    const Q=P.SS,cap=tCap(P,v+7).map(a=>Math.max(3,a-2));
    for(let Y=0;Y<16;Y++)for(let X=0;X<16;X++){let col;const hs=cap[X];
      if(Y===0)col=P.OUT;else if(Y===1)col=P.SN[3];else if(Y<hs)col=bay(X,Y)<.4?P.SN[1]:P.SN[2];else if(Y===hs)col=P.SN[0];
      else{const blk=((X+(Y>9?5:0))>>3)%2;col=(Y===9||(X+(Y>9?5:0))%8===0)?Q[0]:Y===hs+1||(X+(Y>9?5:0))%8===1?Q[4]:bay(X,Y)<.3?Q[2+blk]:Q[3];}
      set(X,Y,col);}
    const pat=v%4,fade=hsh(v,5)%3; // 0 bright, 1 fading, 2 dead
    const rc=fade===0?[P.RUNE2,P.RUNE]:fade===1?[P.RUNE,Q[4]]:[Q[1],Q[1]];
    if(pat===0){for(let X=3;X<13;X++){set(X,11,X%3?rc[1]:rc[0]);}set(3,12,rc[1]);set(12,10,rc[1]);}
    else if(pat===1){const g=[[1,0],[1,1],[1,2],[1,3],[0,1],[2,2]];for(const[a,b]of g){set(5+a,10+b,rc[1]);set(9+a,10+b,b===0?rc[0]:rc[1]);}}
    else if(pat===2){for(let k=0;k<4;k++){set(3+k*3,12,rc[1]);set(4+k*3,11,rc[0]);set(5+k*3,12,rc[1]);}}
    else{set(7,10,Q[0]);set(8,11,Q[0]);set(8,12,Q[0]);set(9,13,Q[0]);set(9,10,Q[4]);}
    if(fade===1&&v%2){set(6,11,Q[1]);set(11,12,Q[1]);} // a rune flickering out
    if(L){for(let Y=1;Y<16;Y++){set(0,Y,P.OUT);if(Y>4)set(1,Y,Q[4]);}set(0,0,null);set(1,0,P.OUT);}
    if(R){for(let Y=1;Y<16;Y++){set(15,Y,P.OUT);if(Y>4)set(14,Y,Q[1]);}set(15,0,null);set(14,0,P.OUT);}}
  else if(base==='fl'){// broken ice floe: snowy top, thick clear edge, jagged submerged underside with a dark reflection
    const Lk=P.LK,bot=[];for(let X=0;X<16;X++){let b=8+hsh(v,X+20)%4;if(L)b=Math.min(b,3+X*2);if(R)b=Math.min(b,3+(15-X)*2);bot.push(b);}
    for(let X=0;X<16;X++){let t0=0;if(L&&X<2)t0=2-X;if(R&&X>13)t0=X-13;
      for(let Y=t0;Y<=bot[X];Y++){let col;if(Y===t0||Y===bot[X])col=P.OUT;else if(Y===t0+1)col=hsh(v,X)%4?P.SN[3]:Lk[6];else if(Y<t0+3+(hsh(v,X+9)%2))col=bay(X,Y)<.5?P.SN[2]:P.SN[1];
        else col=Y<6?Lk[5]:Y<8?(bay(X,Y)<.5?Lk[4]:Lk[3]):Lk[2];set(X,Y,col);}
      for(let Y=bot[X]+1;Y<bot[X]+4&&Y<16;Y++)if(bay(X,Y)<.5-(Y-bot[X])*.12)set(X,Y,Lk[1]);}
    if(v%2){set(5,5,Lk[6]);set(6,6,Lk[2]);set(7,5,Lk[6]);}}
  else if(base==='c'){const pat=CARVE[v%4],oy=2,g=(X,Y)=>{const row=pat[Y-oy];return row?row[X]:'.';};
    for(let Y=0;Y<16;Y++)for(let X=0;X<16;X++){let col;const ch=g(X,Y);
      if(Y===0)col=P.S[4];else if(Y===15)col=P.S[0];else if(Y===14)col=P.S[1];
      else if(ch==='#')col=P.S[0];else if(ch==='E')col=(v%8===1&&P.RUNE)?((X+Y)&1?P.RUNE:P.RUNE2):P.S[0];
      else if(g(X,Y-1)==='#')col=P.S[5];else if(g(X-1,Y)==='#')col=P.S[4];
      else col=bay(X,Y)<.18+Y/40?P.S[2]:P.S[3];
      set(X,Y,col);}
    if(v%3===2){for(let Y=0;Y<5;Y++)for(let X=11+Y;X<16;X++)set(X,Y,Y===0||X===11+Y?P.S[1]:P.S[0]);} // broken corner
    tCrack(P,v+3,(X,Y,cc)=>{if(Y>3)set(X,Y,cc);});
    if(L){for(let Y=0;Y<16;Y++){set(0,Y,P.OUT);set(1,Y,P.S[1]);}}
    if(R){for(let Y=0;Y<16;Y++){set(15,Y,P.OUT);set(14,Y,P.S[5]);}}}
  else{const top=base==='t'||base==='it';const ice=base==='it';const cap=(P.polish||P.cave)&&!ice?new Array(16).fill(5):ice?[4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4].map((a,X)=>a+(hsh(v,X+600)%5===0?1:0)):tCap(P,v);
    for(let Y=0;Y<16;Y++)for(let X=0;X<16;X++){let col;
      if(top){const hs=cap[X];
        if(Y===0)col=P.OUT;
        else if(P.cave&&!ice){col=Y===1?(hsh(v,X+800)%4===0?P.SN[3]:P.IC[3]):Y===2?(bay(X,Y)<.5?P.IC[2]:P.SN[2]):Y===3?(hsh(v,X+810)%9===0?P.GL[X&1]:P.S[5]):Y===4?P.S[4]:TB(P,X,Y,v,0);}
        else if(P.polish&&!ice){if(Y===1)col=hsh(v,X+800)%7===0?P.SN[3]:P.S[5];
          else if(Y<5)col=((X-Y*2+v*5)&15)<2?P.S[5]:(bay(X,Y)<.5?P.S[4]:P.S[3]);
          else if(Y===5)col=P.S[0];else if(Y===6)col=P.S[2];else col=TB(P,X,Y,v,1);
          if(Y>1&&Y<5&&X===0&&v%2)col=P.S[1];
          if(v%6===1&&Y===3&&X>3&&X<12)col=X%3?P.RUNE:P.RUNE2;
          if(v%6===4&&Y===3&&X>2&&X<13&&P.GOLD)col=P.GOLD[X%4?1:2];}
        else if(ice){col=Y===1?((hsh(v,X+700)%6===0)?P.SN[3]:P.IC[3]):Y===2?(((X+hsh(v,9))%7<3)?P.IC[3]:P.IC[2]):Y===3?(bay(X,Y)<.5?P.IC[2]:P.IC[1]):Y<hs?P.IC[1]:Y===hs?P.IC[0]:TB(P,X,Y,v,Y<hs+3?1:0);}
        else if(Y===1)col=P.glaze?(((X+hsh(v,3))%9<4)?P.IC[3]:P.SN[3]):((hsh(v,X*3+Y)%9===0)?P.SN[2]:P.SN[3]);
        else if(Y<hs){col=Y===2?P.SN[2]:(bay(X,Y)<.45?P.SN[1]:P.SN[2]);
          if(P.glaze&&Y===3&&(X*5+v)%11<4)col=P.SN[3]; // wind streak
          if(P.glaze&&Y===hs-2&&(X+v)%6===0)col=P.SN[0];}
        else if(Y===hs)col=P.SN[0];
        else if(Y===hs+1&&hsh(v,X+200)%5===0)col=P.SN[0];else col=TB(P,X,Y,v,Y<hs+3?1:0);}
      else col=TB(P,X,Y,v,depth);
      set(X,Y,col);}
    if(P.cave&&v%2===0){const r=rng(v*131+7);let X=2+(r()*12|0),Y=top?6:1;for(let k=0;k<12;k++){set(X,Y,k%3?P.IC[2]:P.IC[3]);X+=r()<.5?1:-1;Y+=r()<.7?1:0;if(Y>15||X<1||X>14)break;}}
    if(!P.cave&&(!top||v%2))tCrack(P,v,(X,Y,c)=>{if(!top||Y>8)set(X,Y,c);});
    if(v===1&&!top&&depth<2&&!P.noRune)tRune(P,v,set,6,5);
    // frost speckle + chipped corners for variety
    for(let i=0;i<3+v%3;i++){const X=hsh(v,i+300)%16,Y=(top?9:1)+hsh(v,i+400)%(top?7:15);if(get(X,Y)&&get(X,Y)!==P.OUT)set(X,Y,P.SN[0]);}
    if(v%4===2&&!top){set(8,8,P.S[0]);set(9,8,P.S[0]);set(8,9,P.S[0]);}
    if(ice&&v%3===0)for(let X=2;X<14;X+=5){const Lg=1+hsh(v,X)%2;for(let j=0;j<Lg;j++)set(X,cap[X]+1+j,P.IC[2]);}
    if(P.polish&&top&&v%3===0)for(let i=0;i<6;i++){const X=hsh(v,i+900)%16,Y=1+hsh(v,i+950)%3;set(X,Y,i%2?P.IC[3]:P.SN[2]);}
    if(L){for(let Y=0;Y<16;Y++){set(0,Y,P.OUT);if(get(1,Y)&&(!top||Y>cap[1]))set(1,Y,P.S[1]);}if(top){set(0,0,null);set(1,0,P.OUT);set(0,1,P.OUT);set(1,1,ice?P.IC[2]:P.SN[2]);}}
    if(R){for(let Y=0;Y<16;Y++){set(15,Y,P.OUT);if(!top||Y>cap[14]){set(14,Y,P.S[5]);set(13,Y,bay(13,Y)<.5?P.S[4]:get(13,Y));}}if(top){set(15,0,null);set(14,0,P.OUT);set(15,1,P.OUT);set(14,1,P.SN[3]);}}}
  if(P.iceEdge&&(L||R)&&(base==='f'||base==='t')&&hsh(v,77)%3!==0){const y0=base==='t'?6:0;for(let Y=y0;Y<16;Y++){const s1=bay(1,Y)<.5;
      if(L){set(1,Y,P.IC[2]);set(2,Y,s1?P.IC[1]:get(2,Y));if(Y%5===2)set(1,Y,P.IC[3]);}
      if(R){set(14,Y,P.IC[3]);set(13,Y,s1?P.IC[2]:P.IC[1]);if(Y%4===1)set(12,Y,P.IC[0]);}}}
  for(let i=0;i<256;i++){const col=M[i];if(!col)continue;d[i*4]=col[0];d[i*4+1]=col[1];d[i*4+2]=col[2];d[i*4+3]=255;}
  x.putImageData(id,0,0);return c;}
const TCACHE={};function tile(pal,kind,v){const key=pal+kind+v;return TCACHE[key]||(TCACHE[key]=makeTile(TILEPAL[pal],kind,v));}
// level builder: ground heightmap (in tiles; null = gap), slopes, floating platforms
// o.carve: tall stacks (h>=o.carve) get a carved band at depth 2. plats: [c0,c1,y,style] style 'mono' = ice top + carved band + underside
function buildLevel(o){const W=o.cols*TS,c=cvs(W,PH),x=c.getContext('2d'),Y0=o.y0,H=o.h,pal=o.pal,NV=TILEPAL[pal].nv||12;let vc=0;const V=()=>(hsh(o.seed,vc++)%NV);
  const slope={};for(const s of o.slopes||[])slope[s[0]]=s[1];const gt=o.gtop||'t';
  for(let cI=0;cI<o.cols;cI++){const h=H[cI];if(h==null)continue;const hl=H[(cI-1+o.cols)%o.cols],hr=H[(cI+1)%o.cols];
    const lExp=r=>hl==null||(hl<r&&slope[cI-1]!=='su'),rExp=r=>hr==null||(hr<r&&slope[cI+1]!=='sd');
    for(let r=h;;r--){const y=Y0-r*TS;if(y>PH)break;const depth=h-r;let kind;const le=lExp(r),re=rExp(r),ed=(le?'l':'')+(re?'r':'');
      if(r===h&&!slope[cI])kind=gt+ed;
      else if(o.carve&&h>=o.carve&&depth===2)kind='c'+ed;
      else kind=(ed||'f')+Math.min(2,depth);
      if(o.kindf)kind=o.kindf(cI,kind,depth);x.drawImage(tile(pal,kind,V()),cI*TS,y);if(r<-3)break;}
    if(slope[cI])x.drawImage(tile(pal,slope[cI],V()),cI*TS,Y0-(h+1)*TS);}
  const ROWS={seal1:['ss','c','ub'],seal2:['ss','ub'],seal3:['ss','c','c','ub'],floe:['fl'],mono:['it','c','ub'],corn:['t','k','kb'],chand:['t','kb'],bone:['t','bn','st'],crys:['t','x','st'],ibr:['it','st'],low:['t','f1','ub'],rib:['rb']};
  for(const[c0,c1,y,st]of o.plats||[]){const rows=ROWS[st]||['t','ub'];
    for(let cI=c0;cI<=c1;cI++){const ed=(cI===c0?'l':'')+(cI===c1?'r':'');rows.forEach((k,j)=>{const kind=(k==='ub'||k==='kb'||k==='st')?(cI===c0?k+'l':cI===c1?k+'r':k):k+ed;x.drawImage(tile(pal,kind,V()),cI*TS,y+TS*j);});}}
  LASTLEVEL={h:H,cols:o.cols,y0:Y0,plats:o.plats||[],slope,W};
  return {c,x,W};}
// small pixel props drawn straight onto the level canvas (native pixels)
function pxR(x,col,X,Y,w,h){x.fillStyle=Array.isArray(col)?rgb(col):col;x.fillRect(X|0,Y|0,w,h);}
// player-size marker now stands on the tile surface under it (no longer floats over gaps while panning)
let LASTLEVEL=null;const _dpm9=drawPlayerMarker;
drawPlayerMarker=function(c,X,Y){const L=LASTLEVEL;if(L){const xb=(((X+Math.round(cam*.5))%L.W)+L.W)%L.W,ci=Math.floor(xb/TS),h=L.h[ci];
  if(h==null){const pl=L.plats.find(q=>ci>=q[0]&&ci<=q[1]);if(pl)Y=pl[2]+1;}else{Y=L.y0-h*TS+1;const s=L.slope[ci];if(s){const lx=xb%TS;Y=L.y0-(h+1)*TS+(s==='su'?15-lx:lx)+1;}}}
  _dpm9(c,X,Y);};
