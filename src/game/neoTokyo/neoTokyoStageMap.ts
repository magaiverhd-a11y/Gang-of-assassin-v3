// Connected climb of the five Neo-Tokyo rooms, drawn outside the game view for ?neoMap=1.
import { NEO_MAPS } from './neoTokyoMaps';

const TAU = Math.PI * 2;

export function drawNeoTokyoStageMap(c: CanvasRenderingContext2D, highlight = 0): void {
  const Wc = 1920;
  const Hc = 1080;
  const s = 0.07;
  const gap = 58;
  const g = c.createLinearGradient(0, 0, 0, Hc);
  g.addColorStop(0, '#05020f');
  g.addColorStop(1, '#2a0c3c');
  c.fillStyle = g;
  c.fillRect(0, 0, Wc, Hc);
  c.fillStyle = '#120a24';
  for (let x = 0; x < Wc; x += 48) c.fillRect(x, Hc - 40 - (x % 90), 30, 40 + (x % 90));

  const panels: Array<{ i: number; x: number; y: number; w: number; h: number }> = [];
  let x = 36;
  let top = 0;
  NEO_MAPS.forEach((map, i) => {
    const w = map.W * s;
    const h = map.H * s;
    if (i > 0) {
      const prev = panels[i - 1];
      const prevMap = NEO_MAPS[i - 1];
      const ey = prev.y + prevMap.exit.y * s;
      top = ey - map.spawn[1] * s - 26;
    }
    panels.push({ i, x, y: top, w, h });
    x += w + gap;
  });
  const minY = Math.min(...panels.map((p) => p.y));
  const sh = 150 - minY;
  for (const p of panels) p.y += sh;

  c.fillStyle = '#ff4fd8';
  c.font = '900 28px sans-serif';
  c.textAlign = 'left';
  c.fillText('NEO TOKYO 2099 · STAGE MAP', 36, 48);
  c.fillStyle = '#9fb0ff';
  c.font = '14px sans-serif';
  c.fillText('Sector 7 up to the crown of Kuro-Corp HQ. Five rooms, one climb. Click a panel.', 36, 72);

  for (const p of panels) {
    const map = NEO_MAPS[p.i];
    const X = (v: number) => p.x + v * s;
    const Y = (v: number) => p.y + v * s;
    c.fillStyle = p.i === highlight ? 'rgba(40,16,64,0.95)' : 'rgba(12,8,28,0.92)';
    c.fillRect(p.x, p.y, p.w, p.h);
    c.strokeStyle = p.i === highlight ? '#ff2fb4' : '#4b3b9a';
    c.lineWidth = p.i === highlight ? 3 : 1.5;
    c.strokeRect(p.x, p.y, p.w, p.h);
    for (const bk of map.backings) {
      c.fillStyle = 'rgba(255,180,60,0.16)';
      c.fillRect(X(bk.x), Y(bk.y), bk.w * s, bk.h * s);
    }
    for (const pl of map.platforms) {
      if (pl.neoKind === 'street' || pl.neoKind === 'terrace') {
        c.fillStyle = 'rgba(255,40,60,0.35)';
        c.fillRect(X(pl.x), Y(pl.y), pl.w * s, Math.max(3, pl.h * s));
        continue;
      }
      if (!pl.oneWay) {
        c.fillStyle = pl.neoKind === 'wall' ? '#6a5aa8' : '#2c2350';
        c.fillRect(X(pl.x), Y(pl.y), Math.max(1.5, pl.w * s), Math.max(1.5, pl.h * s));
        continue;
      }
      c.fillStyle = pl.neoKind === 'pad' ? '#22e6ff' : pl.neoKind === 'conveyor' ? '#ffd23f' : '#b9a8ff';
      c.fillRect(X(pl.x), Y(pl.y), Math.max(2, pl.w * s), 2);
    }
    c.strokeStyle = 'rgba(255,210,63,0.9)';
    c.lineWidth = 2;
    c.setLineDash([6, 4]);
    c.beginPath();
    map.route.forEach((q, k) => (k ? c.lineTo(X(q[0]), Y(q[1])) : c.moveTo(X(q[0]), Y(q[1]))));
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#fff';
    c.fillRect(X(map.spawn[0]) - 1, Y(map.spawn[1]) - 14, 2, 14);
    c.strokeStyle = '#3dff9e';
    c.strokeRect(X(map.exit.x) - 4, Y(map.exit.y) - 10, 8, 10);
    c.fillStyle = '#ff3b5c';
    c.beginPath();
    c.arc(X(map.boss.x), Y(map.boss.y) - 6, 5, 0, TAU);
    c.fill();
    c.fillStyle = '#ff6fd8';
    c.font = '900 13px sans-serif';
    c.textAlign = 'left';
    c.fillText(`MAP ${p.i + 1}`, p.x, p.y - 18);
    c.fillStyle = '#c9b8ff';
    c.font = '11px sans-serif';
    c.fillText(map.name.replace(/^Map \d · /, ''), p.x, p.y - 4);
  }
}

/** Test controls for ?neoMap=1. They sit in a bar above the page, not on the game canvas. */
export function mountNeoMapBar(jump: (roomIndex: number) => void): void {
  if (document.getElementById('neo-tokyo-testbar')) return;
  const bar = document.createElement('div');
  bar.id = 'neo-tokyo-testbar';
  bar.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:80;display:flex;gap:6px;align-items:center;padding:6px 8px;background:#100a24;border-bottom:1px solid #2b1f55;font:12px sans-serif;color:#dfe6ff';
  const names = ['1 Sector 7', '2 Rooftops', '3 Megatower', '4 Foundry', '5 Spire'];
  names.forEach((label, i) => {
    const b = document.createElement('button');
    b.textContent = label;
    b.style.cssText = 'background:#1d1440;color:#dfe6ff;border:1px solid #3b2d7a;border-radius:6px;padding:4px 8px;cursor:pointer';
    b.onclick = () => jump(i);
    bar.appendChild(b);
  });
  const mapBtn = document.createElement('button');
  mapBtn.textContent = 'Stage map';
  mapBtn.style.cssText = 'background:#1d1440;color:#dfe6ff;border:1px solid #3b2d7a;border-radius:6px;padding:4px 8px;cursor:pointer';
  const map = document.createElement('canvas');
  map.width = 1920;
  map.height = 1080;
  map.style.cssText = 'display:none;position:fixed;left:8px;top:40px;width:min(960px, calc(100vw - 16px));height:auto;z-index:81;border:1px solid #2b1f55;background:#05020f;cursor:pointer';
  let open = false;
  const paint = (hi: number) => {
    const g = map.getContext('2d');
    if (g) drawNeoTokyoStageMap(g, hi);
  };
  mapBtn.onclick = () => {
    open = !open;
    map.style.display = open ? 'block' : 'none';
    if (open) paint(0);
  };
  map.onclick = (e) => {
    const r = map.getBoundingClientRect();
    const hit = neoMapPanelAt(e.clientX - r.left, e.clientY - r.top, r.width, r.height);
    if (hit >= 0) {
      paint(hit);
      jump(hit);
    }
  };
  bar.appendChild(mapBtn);
  document.body.appendChild(bar);
  document.body.appendChild(map);
}

export function neoMapPanelAt(px: number, py: number, canvasW: number, canvasH: number): number {
  const sx = (px / canvasW) * 1920;
  const sy = (py / canvasH) * 1080;
  // Recompute the same layout as drawNeoTokyoStageMap.
  const s = 0.07;
  const gap = 58;
  let x = 36;
  let top = 0;
  const panels: Array<{ i: number; x: number; y: number; w: number; h: number }> = [];
  NEO_MAPS.forEach((map, i) => {
    const w = map.W * s;
    const h = map.H * s;
    if (i > 0) {
      const prev = panels[i - 1];
      const ey = prev.y + NEO_MAPS[i - 1].exit.y * s;
      top = ey - map.spawn[1] * s - 26;
    }
    panels.push({ i, x, y: top, w, h });
    x += w + gap;
  });
  const minY = Math.min(...panels.map((p) => p.y));
  const sh = 150 - minY;
  for (const p of panels) {
    const y = p.y + sh;
    if (sx >= p.x - 8 && sx <= p.x + p.w + 8 && sy >= y - 24 && sy <= y + p.h + 8) return p.i;
  }
  return -1;
}
