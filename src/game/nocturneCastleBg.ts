import { frontLayerShiftY, frontScroll } from './frontOcclusion';
import { StageDef } from './types';

// ============================================================================
// NOCTURNE CASTLE — 5 PER-STAGE TRANSYLVANIAN GOTHIC BACKDROPS,
// ABOVE-FLOOR CATHEDRAL ARCHITECTURE & SUBTERRANEAN CUTAWAY SEWERS/CRYPTS
// Distinct from Velvet Blood Chateau, Eclipse Citadel, and Camp Stage.
// ============================================================================

interface NocturneBgCache {
  skyFar: HTMLCanvasElement;
  citadelMid: HTMLCanvasElement;
}

const TILE_W = 1280;
const TILE_H = 720;
const bgCache = new Map<number, NocturneBgCache>();

function makeOffscreen(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

function drawSpireSilhouette(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  w: number,
  h: number,
  fill: string,
  rim: string,
  winGlow: string
): void {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.5, baseY);
  ctx.lineTo(cx - w * 0.44, baseY - h * 0.62);
  ctx.lineTo(cx - w * 0.54, baseY - h * 0.66);
  ctx.lineTo(cx, baseY - h);
  ctx.lineTo(cx + w * 0.54, baseY - h * 0.66);
  ctx.lineTo(cx + w * 0.44, baseY - h * 0.62);
  ctx.lineTo(cx + w * 0.5, baseY);
  ctx.closePath();
  ctx.fill();

  // Moonlit left edge rim
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.48, baseY);
  ctx.lineTo(cx - w * 0.43, baseY - h * 0.62);
  ctx.lineTo(cx, baseY - h + 2);
  ctx.stroke();

  // Lancet windows
  const ww = Math.max(5, w * 0.14);
  const wh = Math.max(16, h * 0.16);
  ctx.fillStyle = winGlow;
  for (let row = 0; row < 2; row++) {
    const wy = baseY - h * (0.24 + row * 0.22);
    ctx.beginPath();
    ctx.moveTo(cx - ww * 0.5, wy);
    ctx.lineTo(cx - ww * 0.5, wy - wh * 0.65);
    ctx.quadraticCurveTo(cx, wy - wh * 1.15, cx + ww * 0.5, wy - wh * 0.65);
    ctx.lineTo(cx + ww * 0.5, wy);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function getBgCache(roomNum: number): NocturneBgCache {
  const s = Math.max(1, Math.min(5, Math.round(roomNum || 1)));
  const hit = bgCache.get(s);
  if (hit) return hit;

  const palettes: Record<
    number,
    {
      skyTop: string;
      skyMid: string;
      skyBot: string;
      farMtn: string;
      midFill: string;
      midRim: string;
      winGlow: string;
      cloud: string;
    }
  > = {
    1: {
      skyTop: '#060d1f',
      skyMid: '#122240',
      skyBot: '#213659',
      farMtn: '#0d182e',
      midFill: '#121d33',
      midRim: 'rgba(186, 230, 253, 0.36)',
      winGlow: 'rgba(251, 191, 36, 0.48)',
      cloud: 'rgba(148, 184, 230, 0.12)',
    },
    2: {
      skyTop: '#140c06',
      skyMid: '#2a1a0d',
      skyBot: '#422914',
      farMtn: '#1b1109',
      midFill: '#22150b',
      midRim: 'rgba(253, 224, 71, 0.34)',
      winGlow: 'rgba(245, 158, 11, 0.55)',
      cloud: 'rgba(245, 158, 11, 0.1)',
    },
    3: {
      skyTop: '#0d0720',
      skyMid: '#1f1242',
      skyBot: '#331d63',
      farMtn: '#140b2c',
      midFill: '#1a0f38',
      midRim: 'rgba(216, 180, 254, 0.36)',
      winGlow: 'rgba(192, 132, 252, 0.52)',
      cloud: 'rgba(167, 139, 250, 0.12)',
    },
    4: {
      skyTop: '#16040a',
      skyMid: '#300b17',
      skyBot: '#4c1324',
      farMtn: '#210710',
      midFill: '#290a14',
      midRim: 'rgba(253, 164, 175, 0.36)',
      winGlow: 'rgba(244, 63, 94, 0.58)',
      cloud: 'rgba(244, 63, 94, 0.11)',
    },
    5: {
      skyTop: '#120206',
      skyMid: '#2d0611',
      skyBot: '#520c1e',
      farMtn: '#1f040b',
      midFill: '#26060f',
      midRim: 'rgba(254, 205, 211, 0.4)',
      winGlow: 'rgba(251, 191, 36, 0.62)',
      cloud: 'rgba(239, 68, 68, 0.14)',
    },
  };
  const p = palettes[s];

  // Far sky + jagged Carpathian mountain range
  const [skyFar, sctx] = makeOffscreen(TILE_W, TILE_H);
  const g = sctx.createLinearGradient(0, 0, 0, TILE_H);
  g.addColorStop(0, p.skyTop);
  g.addColorStop(0.58, p.skyMid);
  g.addColorStop(1, p.skyBot);
  sctx.fillStyle = g;
  sctx.fillRect(0, 0, TILE_W, TILE_H);

  // Subtle starfield
  sctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  for (let i = 0; i < 64; i++) {
    const sx = (i * 197 + s * 53) % TILE_W;
    const sy = (i * 83 + s * 29) % Math.floor(TILE_H * 0.52);
    const sz = i % 4 === 0 ? 2 : 1.2;
    sctx.fillRect(sx, sy, sz, sz);
  }

  // Atmospheric cloud ribbons
  sctx.fillStyle = p.cloud;
  for (let c = 0; c < 6; c++) {
    const cx = (c * 240 + s * 70) % TILE_W;
    const cy = 95 + (c % 3) * 78;
    sctx.beginPath();
    sctx.ellipse(cx, cy, 180 + (c % 2) * 55, 22, 0, 0, Math.PI * 2);
    sctx.fill();
  }

  // Jagged distant peaks
  sctx.fillStyle = p.farMtn;
  sctx.beginPath();
  sctx.moveTo(0, TILE_H);
  const pts = [
    [0, 520],
    [130, 410],
    [250, 470],
    [390, 355],
    [540, 455],
    [710, 330],
    [860, 435],
    [1010, 375],
    [1150, 445],
    [1280, 520],
  ];
  for (const [mx, my] of pts) sctx.lineTo(mx, my);
  sctx.lineTo(TILE_W, TILE_H);
  sctx.closePath();
  sctx.fill();

  // Midground Transylvanian castle spires & flying-buttress viaduct
  const [citadelMid, mctx] = makeOffscreen(TILE_W, TILE_H);
  // Connecting arched castle aqueduct/curtain wall
  mctx.fillStyle = p.midFill;
  mctx.fillRect(0, 535, TILE_W, 185);
  // Cut out gothic viaduct arches
  mctx.globalCompositeOperation = 'destination-out';
  for (let ax = 48; ax < TILE_W; ax += 116) {
    mctx.beginPath();
    mctx.moveTo(ax, 720);
    mctx.lineTo(ax, 610);
    mctx.quadraticCurveTo(ax + 34, 558, ax + 68, 610);
    mctx.lineTo(ax + 68, 720);
    mctx.closePath();
    mctx.fill();
  }
  mctx.globalCompositeOperation = 'source-over';

  // Iconic Gothic towers & flying buttresses along the skyline
  const towers: Array<[number, number, number]> = [
    [110, 82, 290],
    [310, 56, 220],
    [540, 108, 365],
    [760, 64, 240],
    [980, 96, 330],
    [1180, 70, 260],
  ];
  for (const [tx, tw, th] of towers) {
    drawSpireSilhouette(mctx, tx, 545, tw, th, p.midFill, p.midRim, p.winGlow);
    // Flying buttress ribs flanking tall towers
    if (tw >= 80) {
      mctx.strokeStyle = p.midFill;
      mctx.lineWidth = 10;
      mctx.beginPath();
      mctx.moveTo(tx - tw * 0.45, 540 - th * 0.42);
      mctx.quadraticCurveTo(tx - tw * 0.9, 540 - th * 0.32, tx - tw * 1.15, 545);
      mctx.moveTo(tx + tw * 0.45, 540 - th * 0.42);
      mctx.quadraticCurveTo(tx + tw * 0.9, 540 - th * 0.32, tx + tw * 1.15, 545);
      mctx.stroke();
    }
  }

  const entry: NocturneBgCache = { skyFar, citadelMid };
  bgCache.set(s, entry);
  return entry;
}

export function drawNocturneParallax(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const cache = getBgCache(roomNum);
  const scaleY = Math.max(1, viewportH / TILE_H);
  const drawW = TILE_W * scaleY;

  // 1. Far sky & mountain range
  const farOff = -((camX * 0.05) % drawW);
  for (let x = farOff - drawW; x < viewportW + drawW; x += drawW) {
    ctx.drawImage(cache.skyFar, x, 0, drawW, viewportH);
  }

  // 2. Signature Per-Stage Moon (Silver / Amber Clockwork / Violet Eclipse / Ruby Blood-Moon / Sovereign Blood-Moon)
  const moonX = viewportW * 0.74 - ((camX * 0.012) % 180);
  const moonY = viewportH * 0.21;
  const moonR = roomNum === 5 ? 64 : roomNum === 1 ? 46 : 42;
  const moonCore =
    roomNum === 1
      ? '#f1f5f9'
      : roomNum === 2
        ? '#fde68a'
        : roomNum === 3
          ? '#e9d5ff'
          : roomNum === 4
            ? '#fb7185'
            : '#ff3b5c';
  const moonHaloColor =
    roomNum === 1
      ? 'rgba(147, 197, 253, 0.32)'
      : roomNum === 2
        ? 'rgba(245, 158, 11, 0.34)'
        : roomNum === 3
          ? 'rgba(167, 139, 250, 0.34)'
          : 'rgba(239, 68, 68, 0.42)';

  const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.4, moonX, moonY, moonR * 3.1);
  halo.addColorStop(0, moonHaloColor);
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonR * 3.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = moonCore;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
  ctx.fill();

  // Stage 2: subtle giant clockwork astrolabe ring encircling the amber moon
  if (roomNum === 2) {
    ctx.save();
    ctx.translate(moonX, moonY);
    ctx.rotate(time * 0.14);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.42)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, moonR + 16, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (moonR + 11), Math.sin(a) * (moonR + 11));
      ctx.lineTo(Math.cos(a) * (moonR + 21), Math.sin(a) * (moonR + 21));
      ctx.stroke();
    }
    ctx.restore();
  }

  // Stage 5: crimson eclipse corona & silhouette bats circling the Blood Moon
  if (roomNum === 5) {
    ctx.fillStyle = 'rgba(24, 3, 10, 0.45)';
    ctx.beginPath();
    ctx.arc(moonX - 10, moonY - 6, moonR * 0.62, 0, Math.PI * 2);
    ctx.fill();
  }

  // Distant circling castle bats across the moonlit sky
  ctx.fillStyle = 'rgba(10, 8, 18, 0.65)';
  for (let b = 0; b < 7; b++) {
    const bx = ((b * 190 + time * (26 + b * 4) - camX * 0.08) % (viewportW + 120)) - 60;
    const by = viewportH * (0.14 + (b % 4) * 0.08) + Math.sin(time * 4.5 + b * 2) * 9;
    const flap = Math.sin(time * 11 + b * 1.7) * 5;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx - 9, by - 4 + flap);
    ctx.lineTo(bx - 3, by + 2);
    ctx.lineTo(bx + 3, by + 2);
    ctx.lineTo(bx + 9, by - 4 + flap);
    ctx.closePath();
    ctx.fill();
  }

  // 3. Midground gothic castle skyline parallax
  const midOff = -((camX * 0.18) % drawW);
  for (let x = midOff - drawW; x < viewportW + drawW; x += drawW) {
    ctx.drawImage(cache.citadelMid, x, 0, drawW, viewportH);
  }
}

function drawRoseWindow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  colorA: string,
  colorB: string,
  time: number
): void {
  ctx.save();
  const pulse = 0.85 + Math.sin(time * 1.8 + cx * 0.01) * 0.15;
  const glow = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.4);
  glow.addColorStop(0, colorA);
  glow.addColorStop(0.65, colorB);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.34 * pulse;
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 0.56;
  ctx.fillStyle = colorB;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // Radial leaded tracery spokes
  ctx.globalAlpha = 0.85;
  ctx.strokeStyle = '#0c0814';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2);
  ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ctx.moveTo(cx + Math.cos(a) * r * 0.22, cy + Math.sin(a) * r * 0.22);
    ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  ctx.stroke();

  // Inner jewel petals
  ctx.fillStyle = colorA;
  ctx.globalAlpha = 0.65;
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6 + Math.PI / 12;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * r * 0.76, cy + Math.sin(a) * r * 0.76, r * 0.11, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawNocturneArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const worldW = stage.worldWidth;
  const worldH = stage.worldHeight;
  const floorY = stage.floorY;

  ctx.save();

  // ==========================================================================
  // PART A: SUBTERRANEAN CUTAWAY CATACOMB & FLOODED SEWER BACKING (BELOW FLOOR)
  // Renders dark vaulted stonework, sewer arches & dripping sluices so the
  // bottom strata feel genuinely underground!
  // ==========================================================================
  const subH = Math.max(0, worldH - floorY);
  if (subH > 40) {
    const subGrad = ctx.createLinearGradient(0, floorY, 0, worldH);
    if (roomNum === 4 || roomNum === 5) {
      subGrad.addColorStop(0, '#14060c');
      subGrad.addColorStop(0.5, '#1d0811');
      subGrad.addColorStop(1, '#090205');
    } else if (roomNum === 2) {
      subGrad.addColorStop(0, '#140d08');
      subGrad.addColorStop(0.5, '#1f150d');
      subGrad.addColorStop(1, '#0a0604');
    } else {
      subGrad.addColorStop(0, '#0b101b');
      subGrad.addColorStop(0.5, '#111a29');
      subGrad.addColorStop(1, '#05080f');
    }
    ctx.fillStyle = subGrad;
    ctx.fillRect(0, floorY, worldW, subH);

    // Repeating vaulted subterranean brick arches (upper crypt row + deep sewer row!)
    const rowYs = subH > 420 ? [floorY + 34, floorY + 290] : [floorY + 34];
    for (let rIdx = 0; rIdx < rowYs.length; rIdx++) {
      const ay = rowYs[rIdx];
      const ah = 210;
      for (let ax = 60; ax < worldW - 80; ax += 260) {
        // Recessed shadowed sewer/crypt archway
        ctx.fillStyle = 'rgba(3, 5, 10, 0.62)';
        ctx.beginPath();
        ctx.moveTo(ax, ay + ah);
        ctx.lineTo(ax, ay + 64);
        ctx.quadraticCurveTo(ax + 78, ay - 6, ax + 156, ay + 64);
        ctx.lineTo(ax + 156, ay + ah);
        ctx.closePath();
        ctx.fill();

        // Pointed stone arch voussoir outline
        ctx.strokeStyle =
          roomNum === 4 || roomNum === 5
            ? 'rgba(136, 43, 72, 0.34)'
            : roomNum === 2
              ? 'rgba(161, 108, 56, 0.32)'
              : 'rgba(100, 116, 139, 0.3)';
        ctx.lineWidth = 4;
        ctx.stroke();

        // Iron sewer sluice bars inside recessed archway
        ctx.fillStyle = 'rgba(51, 65, 85, 0.35)';
        for (let bx = ax + 24; bx < ax + 140; bx += 22) {
          ctx.fillRect(bx, ay + 48, 3, ah - 56);
        }

        // Animated dripping subterranean water droplet
        const dropP = ((time * 0.9 + ax * 0.013 + rIdx * 0.5) % 1);
        const dy = ay + 42 + dropP * (ah - 46);
        ctx.fillStyle = roomNum >= 4 ? 'rgba(244, 63, 94, 0.48)' : 'rgba(103, 232, 249, 0.44)';
        ctx.fillRect(ax + 77, dy, 2, 7);
      }
    }

    // Subtle flooded sewer sheen along the very bottom of the abyss
    const waterY = worldH - 46;
    const wg = ctx.createLinearGradient(0, waterY, 0, worldH);
    wg.addColorStop(0, roomNum >= 4 ? 'rgba(136, 19, 55, 0.42)' : 'rgba(15, 76, 92, 0.42)');
    wg.addColorStop(1, 'rgba(4, 6, 12, 0.88)');
    ctx.fillStyle = wg;
    ctx.fillRect(0, waterY, worldW, 46);
  }

  // ==========================================================================
  // PART B: ABOVE-FLOOR BESPOKE PER-STAGE GOTHIC ARCHITECTURE
  // ==========================================================================
  const archSpan = 340;

  if (roomNum === 1) {
    // STAGE 1: Moonlit Gatehouse Curtain Wall, Portcullis Arches & Watchtower Banners
    for (let x = 140; x < worldW - 140; x += archSpan) {
      // Tall stone watch-buttress columns rising high into rooftop layer
      ctx.fillStyle = 'rgba(15, 23, 42, 0.62)';
      ctx.fillRect(x, 120, 44, floorY - 120);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, 120, 44, floorY - 120);

      // Pointed gothic lancet window between buttresses
      const wx = x + 135;
      ctx.fillStyle = 'rgba(147, 197, 253, 0.14)';
      ctx.beginPath();
      ctx.moveTo(wx, floorY - 110);
      ctx.lineTo(wx, floorY - 340);
      ctx.quadraticCurveTo(wx + 52, floorY - 430, wx + 104, floorY - 340);
      ctx.lineTo(wx + 104, floorY - 110);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.8)';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Fluttering Midnight-Blue & Crimson House Banner
      const flutter = Math.sin(time * 2.6 + x * 0.02) * 7;
      ctx.fillStyle = 'rgba(127, 29, 29, 0.65)';
      ctx.beginPath();
      ctx.moveTo(x + 8, floorY - 390);
      ctx.lineTo(x + 36, floorY - 390);
      ctx.lineTo(x + 36 + flutter, floorY - 245);
      ctx.lineTo(x + 22 + flutter * 0.7, floorY - 270);
      ctx.lineTo(x + 8 + flutter, floorY - 245);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
  } else if (roomNum === 2) {
    // STAGE 2: GREAT CLOCKWORK BELFRY — Colossal Rotating Gears, Clock Faces & Hanging Bells!
    // Massive rotating background clockwork gears spanning vertical tower heights
    const gears: Array<[number, number, number, number]> = [
      [620, floorY - 340, 155, 0.18],
      [960, floorY - 560, 115, -0.26],
      [1720, floorY - 420, 185, 0.14],
      [2160, floorY - 240, 120, -0.28],
      [2880, floorY - 540, 175, 0.16],
      [3640, floorY - 360, 150, -0.22],
      [4760, floorY - 410, 195, 0.15],
    ];
    for (const [gx, gy, gr, spd] of gears) {
      if (gx > worldW - 80) continue;
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(time * spd);
      ctx.strokeStyle = 'rgba(180, 120, 52, 0.28)';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(0, 0, gr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(0, 0, gr * 0.38, 0, Math.PI * 2);
      ctx.stroke();
      for (let t = 0; t < 16; t++) {
        const a = (t * Math.PI) / 8;
        ctx.fillStyle = 'rgba(180, 120, 52, 0.28)';
        ctx.save();
        ctx.rotate(a);
        ctx.fillRect(gr - 4, -8, 20, 16);
        ctx.restore();
      }
      for (let sp = 0; sp < 6; sp++) {
        const a = (sp * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * gr, Math.sin(a) * gr);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Glowing Illuminated Belfry Clock Faces
    for (let cx = 420; cx < worldW - 220; cx += 940) {
      const cy = floorY - 480;
      const cr = 105;
      ctx.save();
      ctx.fillStyle = 'rgba(251, 191, 36, 0.12)';
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.45)';
      ctx.lineWidth = 5;
      ctx.stroke();
      // Clock hands
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
      ctx.lineWidth = 4;
      const hAng = time * 0.15;
      const mAng = time * 1.1;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(hAng) * cr * 0.55, cy + Math.sin(hAng) * cr * 0.55);
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(mAng) * cr * 0.82, cy + Math.sin(mAng) * cr * 0.82);
      ctx.stroke();
      ctx.restore();
    }
  } else if (roomNum === 3) {
    // STAGE 3: THE HANGING NAVE ABYSS — Colossal Stained-Glass Rose Windows & Cathedral Vault Ribs
    for (let x = 220; x < worldW - 180; x += 520) {
      drawRoseWindow(ctx, x + 150, floorY - 510, 118, '#a78bfa', '#38bdf8', time);
      // Tall nave vault piers
      ctx.fillStyle = 'rgba(24, 15, 48, 0.65)';
      ctx.fillRect(x - 28, 70, 52, floorY - 70);
      // Slanted diagonal cathedral light shafts
      ctx.save();
      ctx.fillStyle = 'rgba(167, 139, 250, 0.06)';
      ctx.beginPath();
      ctx.moveTo(x + 95, floorY - 510);
      ctx.lineTo(x + 215, floorY - 510);
      ctx.lineTo(x + 360, floorY);
      ctx.lineTo(x + 160, floorY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  } else if (roomNum === 4) {
    // STAGE 4: CRIMSON SANCTUM & BLOOD-RELIQUARY — Ruby Cloister Arcades & Velvet Tapestries
    for (let x = 120; x < worldW - 120; x += 380) {
      ctx.fillStyle = 'rgba(38, 10, 20, 0.66)';
      ctx.fillRect(x, 80, 48, floorY - 80);
      // Pointed crimson reliquary window
      const wx = x + 125;
      ctx.fillStyle = 'rgba(225, 29, 72, 0.16)';
      ctx.beginPath();
      ctx.moveTo(wx, floorY - 90);
      ctx.lineTo(wx, floorY - 450);
      ctx.quadraticCurveTo(wx + 66, floorY - 565, wx + 132, floorY - 450);
      ctx.lineTo(wx + 132, floorY - 90);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Long royal crimson banner with gilded cross emblem
      ctx.fillStyle = 'rgba(159, 18, 57, 0.56)';
      ctx.fillRect(x + 10, floorY - 540, 28, 220);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.5)';
      ctx.fillRect(x + 22, floorY - 490, 4, 62);
      ctx.fillRect(x + 14, floorY - 472, 20, 4);
    }
  } else {
    // STAGE 5: BLOOD-MOON OPERA CATHEDRAL — Colossal Pipe Organ & Sovereign Rose Window!
    const centerX = worldW * 0.5;
    // Giant Blood-Moon Rose Window centered high behind the throne
    drawRoseWindow(ctx, centerX, floorY - 520, 175, '#f43f5e', '#fbbf24', time);

    // Colossal Golden Cathedral Pipe Organ flanking the central altar!
    const organStart = centerX - 380;
    const pipeCount = 33;
    for (let i = 0; i < pipeCount; i++) {
      const px = organStart + i * 23;
      const dist = Math.abs(i - (pipeCount - 1) / 2);
      const ph = 180 + (1 - Math.abs(dist - 7) / 10) * 210;
      const og = ctx.createLinearGradient(px, 0, px + 14, 0);
      og.addColorStop(0, 'rgba(69, 26, 3, 0.62)');
      og.addColorStop(0.45, 'rgba(251, 191, 36, 0.42)');
      og.addColorStop(1, 'rgba(28, 12, 8, 0.65)');
      ctx.fillStyle = og;
      ctx.fillRect(px, floorY - ph, 14, ph);
    }

    // Flanking velvet opera-box colonnade pillars
    for (let x = 180; x < worldW - 140; x += 420) {
      ctx.fillStyle = 'rgba(36, 8, 16, 0.68)';
      ctx.fillRect(x, 60, 56, floorY - 60);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.25)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, 60, 56, floorY - 60);
    }
  }

  // Soaring Gothic ceiling vault ribs along the very top of interior stages (2..5)
  if (roomNum >= 2) {
    ctx.fillStyle = 'rgba(8, 4, 12, 0.82)';
    ctx.fillRect(0, 0, worldW, 68);
    ctx.strokeStyle =
      roomNum === 2
        ? 'rgba(217, 119, 6, 0.32)'
        : roomNum === 3
          ? 'rgba(167, 139, 250, 0.3)'
          : 'rgba(244, 63, 94, 0.34)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 68);
    ctx.lineTo(worldW, 68);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawNocturneForeground(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number,
  camY = 0
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  ctx.save();

  // Subtle floating gothic atmosphere motes (moonlight snow-dust, brass belfry sparks, violet incense, crimson petals)
  const moteColor =
    roomNum === 1
      ? 'rgba(203, 213, 225, 0.45)'
      : roomNum === 2
        ? 'rgba(251, 191, 36, 0.48)'
        : roomNum === 3
          ? 'rgba(196, 181, 253, 0.46)'
          : 'rgba(251, 113, 133, 0.52)';

  ctx.fillStyle = moteColor;
  for (let i = 0; i < 22; i++) {
    const px = ((i * 157 - frontScroll(1.15) + time * (12 + (i % 4) * 6)) % (viewportW + 40) + viewportW + 40) % (viewportW + 40) - 20;
    const py = ((i * 97 + time * (16 + (i % 3) * 8)) % (viewportH + 40)) - 20 + frontLayerShiftY();
    const sz = i % 3 === 0 ? 3.2 : 2;
    ctx.beginPath();
    ctx.arc(px, py, sz, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle subterranean atmospheric vignette when descending below floorY into catacombs/sewers
  const depthBelow = Math.max(0, camY + viewportH * 0.5 - stage.floorY);
  if (depthBelow > 30) {
    const alpha = Math.min(0.42, (depthBelow / 320) * 0.36);
    const vig = ctx.createRadialGradient(
      viewportW * 0.5,
      viewportH * 0.5,
      Math.min(viewportW, viewportH) * 0.34,
      viewportW * 0.5,
      viewportH * 0.5,
      Math.max(viewportW, viewportH) * 0.78
    );
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, `rgba(4, 6, 14, ${alpha})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, viewportW, viewportH);
  }

  ctx.restore();
}
