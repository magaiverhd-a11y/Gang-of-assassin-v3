import { frontLayerShiftY, frontScroll } from './frontOcclusion';
import { StageDef } from './types';

// ============================================================================
// GOBLIN IRON-SPIKE FORTRESS — 5 PER-STAGE PARALLAX BACKDROPS,
// SIEGE-FORTRESS / SLAUGHTER-HALL / KENNEL / HANGING-PRISON / OLD-GOD MAW
// ARCHITECTURE & CUTAWAY SUBTERRANEAN GOBLIN WARREN TUNNELS
// ============================================================================

interface GoblinBgCache {
  skyFar: HTMLCanvasElement;
  fortressMid: HTMLCanvasElement;
}

const TILE_W = 1280;
const TILE_H = 720;
const bgCache = new Map<number, GoblinBgCache>();

function makeOffscreen(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

function getBgCache(roomNum: number): GoblinBgCache {
  const s = Math.max(1, Math.min(5, Math.round(roomNum || 1)));
  const hit = bgCache.get(s);
  if (hit) return hit;

  const palettes: Record<
    number,
    {
      skyTop: string;
      skyMid: string;
      skyBot: string;
      farHill: string;
      palisadeFill: string;
      palisadeRim: string;
      fireGlow: string;
      smoke: string;
    }
  > = {
    1: {
      skyTop: '#09080c',
      skyMid: '#1f1211',
      skyBot: '#381b14',
      farHill: '#130d0c',
      palisadeFill: '#181310',
      palisadeRim: 'rgba(251, 146, 60, 0.34)',
      fireGlow: 'rgba(249, 115, 22, 0.55)',
      smoke: 'rgba(234, 88, 12, 0.1)',
    },
    2: {
      skyTop: '#0b0807',
      skyMid: '#24120c',
      skyBot: '#3b190f',
      farHill: '#150d0a',
      palisadeFill: '#1c120e',
      palisadeRim: 'rgba(248, 113, 113, 0.32)',
      fireGlow: 'rgba(234, 88, 12, 0.58)',
      smoke: 'rgba(239, 68, 68, 0.11)',
    },
    3: {
      skyTop: '#060c09',
      skyMid: '#122118',
      skyBot: '#1f3323',
      farHill: '#0d1610',
      palisadeFill: '#131b15',
      palisadeRim: 'rgba(134, 239, 172, 0.28)',
      fireGlow: 'rgba(132, 204, 22, 0.52)',
      smoke: 'rgba(74, 222, 128, 0.1)',
    },
    4: {
      skyTop: '#07080d',
      skyMid: '#16141f',
      skyBot: '#271a24',
      farHill: '#0e1017',
      palisadeFill: '#141720',
      palisadeRim: 'rgba(148, 163, 184, 0.3)',
      fireGlow: 'rgba(225, 29, 72, 0.5)',
      smoke: 'rgba(148, 163, 184, 0.1)',
    },
    5: {
      skyTop: '#050206',
      skyMid: '#1c050c',
      skyBot: '#380914',
      farHill: '#110409',
      palisadeFill: '#16080d',
      palisadeRim: 'rgba(255, 59, 92, 0.38)',
      fireGlow: 'rgba(239, 68, 68, 0.62)',
      smoke: 'rgba(220, 38, 38, 0.14)',
    },
  };
  const p = palettes[s];

  // Far smoky siege sky & distant jagged hills/spires
  const [skyFar, sctx] = makeOffscreen(TILE_W, TILE_H);
  const g = sctx.createLinearGradient(0, 0, 0, TILE_H);
  g.addColorStop(0, p.skyTop);
  g.addColorStop(0.55, p.skyMid);
  g.addColorStop(1, p.skyBot);
  sctx.fillStyle = g;
  sctx.fillRect(0, 0, TILE_W, TILE_H);

  // Drifting soot-smoke plumes
  sctx.fillStyle = p.smoke;
  for (let i = 0; i < 8; i++) {
    const cx = (i * 195 + s * 60) % TILE_W;
    const cy = 110 + (i % 4) * 75;
    sctx.beginPath();
    sctx.ellipse(cx, cy, 175, 34, -0.12, 0, Math.PI * 2);
    sctx.fill();
  }

  // Far jagged quarry ridge silhouette
  sctx.fillStyle = p.farHill;
  sctx.beginPath();
  sctx.moveTo(0, TILE_H);
  for (let x = 0; x <= TILE_W; x += 96) {
    const peak = 470 - Math.abs(Math.sin(x * 0.011 + s * 1.4)) * 125;
    sctx.lineTo(x, peak);
  }
  sctx.lineTo(TILE_W, TILE_H);
  sctx.closePath();
  sctx.fill();

  // Midground jagged Iron-Spike Timber Palisade Wall & Watchtowers
  const [fortressMid, mctx] = makeOffscreen(TILE_W, TILE_H);
  mctx.fillStyle = p.palisadeFill;
  mctx.fillRect(0, 560, TILE_W, 160);
  // Sharpened jagged timber palisade stakes across entire horizon
  for (let sx = 0; sx < TILE_W; sx += 26) {
    const sh = 42 + ((sx * 13 + s * 7) % 34);
    mctx.beginPath();
    mctx.moveTo(sx, 565);
    mctx.lineTo(sx + 11, 565 - sh);
    mctx.lineTo(sx + 24, 565);
    mctx.closePath();
    mctx.fill();
  }

  // Tall crooked goblin watchtowers & smokestacks
  const towers: Array<[number, number, number]> = [
    [150, 74, 240],
    [490, 96, 305],
    [870, 82, 265],
    [1150, 68, 225],
  ];
  for (const [tx, tw, th] of towers) {
    mctx.fillStyle = p.palisadeFill;
    // Slightly tilted crooked goblin tower silhouette
    mctx.beginPath();
    mctx.moveTo(tx - tw * 0.55, 575);
    mctx.lineTo(tx - tw * 0.38, 575 - th);
    mctx.lineTo(tx + tw * 0.44, 575 - th + 12);
    mctx.lineTo(tx + tw * 0.55, 575);
    mctx.closePath();
    mctx.fill();

    // Jagged spikes protruding horizontally from tower sides
    mctx.strokeStyle = p.palisadeRim;
    mctx.lineWidth = 2.2;
    mctx.beginPath();
    for (let sy = 575 - th + 35; sy < 540; sy += 42) {
      mctx.moveTo(tx - tw * 0.42, sy);
      mctx.lineTo(tx - tw * 0.72, sy - 10);
      mctx.moveTo(tx + tw * 0.44, sy);
      mctx.lineTo(tx + tw * 0.74, sy - 10);
    }
    mctx.stroke();

    // Burning brazier slit window
    mctx.fillStyle = p.fireGlow;
    mctx.fillRect(tx - 12, 575 - th + 36, 24, 16);
  }

  const entry: GoblinBgCache = { skyFar, fortressMid };
  bgCache.set(s, entry);
  return entry;
}

export function drawGoblinParallax(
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

  // 1. Far smoky sky
  const farOff = -((camX * 0.05) % drawW);
  for (let x = farOff - drawW; x < viewportW + drawW; x += drawW) {
    ctx.drawImage(cache.skyFar, x, 0, drawW, viewportH);
  }

  // 2. Stage-specific ominous moon / blood-smoke sun
  const moonX = viewportW * 0.72 - ((camX * 0.015) % 160);
  const moonY = viewportH * 0.2;
  const moonR = roomNum === 5 ? 58 : 38;
  const moonColor =
    roomNum === 3 ? '#86efac' : roomNum === 4 ? '#cbd5e1' : roomNum === 5 ? '#ff1e42' : '#fca5a5';
  const haloColor =
    roomNum === 3
      ? 'rgba(74, 222, 128, 0.28)'
      : roomNum === 4
        ? 'rgba(148, 163, 184, 0.24)'
        : 'rgba(239, 68, 68, 0.38)';
  const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.3, moonX, moonY, moonR * 3);
  halo.addColorStop(0, haloColor);
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonR * 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = moonColor;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
  ctx.fill();

  // Rising fortress chimney fire-glow pulses along horizon
  const pulse = 0.75 + Math.sin(time * 3.8) * 0.25;
  const fireGrad = ctx.createLinearGradient(0, viewportH * 0.65, 0, viewportH);
  fireGrad.addColorStop(0, 'rgba(0,0,0,0)');
  fireGrad.addColorStop(
    1,
    roomNum === 3
      ? `rgba(74, 222, 128, ${0.14 * pulse})`
      : roomNum === 4
        ? `rgba(185, 28, 28, ${0.14 * pulse})`
        : `rgba(234, 88, 12, ${0.2 * pulse})`
  );
  ctx.fillStyle = fireGrad;
  ctx.fillRect(0, viewportH * 0.65, viewportW, viewportH * 0.35);

  // 3. Midground spiked palisade fortress silhouette
  const midOff = -((camX * 0.18) % drawW);
  for (let x = midOff - drawW; x < viewportW + drawW; x += drawW) {
    ctx.drawImage(cache.fortressMid, x, 0, drawW, viewportH);
  }
}

export function drawGoblinArchitecture(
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
  // PART A: SUBTERRANEAN CUTAWAY GOBLIN WARRENS & TIMBER-SHORED MINE TUNNELS
  // ==========================================================================
  const subH = Math.max(0, worldH - floorY);
  if (subH > 40) {
    const subGrad = ctx.createLinearGradient(0, floorY, 0, worldH);
    if (roomNum === 3) {
      subGrad.addColorStop(0, '#0f1811');
      subGrad.addColorStop(0.55, '#152217');
      subGrad.addColorStop(1, '#070d08');
    } else if (roomNum === 5) {
      subGrad.addColorStop(0, '#14060a');
      subGrad.addColorStop(0.55, '#1e0810');
      subGrad.addColorStop(1, '#080205');
    } else {
      subGrad.addColorStop(0, '#16100c');
      subGrad.addColorStop(0.55, '#1e1611');
      subGrad.addColorStop(1, '#0a0705');
    }
    ctx.fillStyle = subGrad;
    ctx.fillRect(0, floorY, worldW, subH);

    // Repeating rough-hewn timber mine-tunnel frames & glowing goblin burrow eyes!
    const rowYs = subH > 440 ? [floorY + 32, floorY + 295] : [floorY + 32];
    for (let r = 0; r < rowYs.length; r++) {
      const ty = rowYs[r];
      const th = 220;
      for (let tx = 70; tx < worldW - 90; tx += 270) {
        // Dark dug-out alcove behind timber frame
        ctx.fillStyle = 'rgba(4, 3, 5, 0.65)';
        ctx.fillRect(tx, ty + 14, 150, th - 14);
        // Heavy rough timber lintel & upright shoring posts
        ctx.fillStyle = roomNum === 3 ? '#263020' : '#2e1f16';
        ctx.fillRect(tx - 10, ty + 8, 170, 16);
        ctx.fillRect(tx - 6, ty + 14, 14, th - 14);
        ctx.fillRect(tx + 142, ty + 14, 14, th - 14);
        // Diagonal brace corners
        ctx.strokeStyle = '#3f2c20';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(tx + 8, ty + 52);
        ctx.lineTo(tx + 36, ty + 24);
        ctx.moveTo(tx + 142, ty + 52);
        ctx.lineTo(tx + 114, ty + 24);
        ctx.stroke();

        // Occasional eerie blinking yellow/green goblin eyes peering from background warren cracks!
        if (((tx / 270) | 0) % 2 === r % 2) {
          const blink = Math.sin(time * 2.2 + tx * 0.03) > -0.82 ? 1 : 0.1;
          ctx.fillStyle = roomNum === 3 ? `rgba(163, 230, 53, ${0.75 * blink})` : `rgba(251, 191, 36, ${0.72 * blink})`;
          ctx.fillRect(tx + 62, ty + 115, 5, 3);
          ctx.fillRect(tx + 74, ty + 115, 5, 3);
        }
      }
    }

    // Bottom subterranean mire/tar trench glow
    const mireH = 44;
    const mg = ctx.createLinearGradient(0, worldH - mireH, 0, worldH);
    mg.addColorStop(0, roomNum === 3 ? 'rgba(77, 124, 15, 0.42)' : roomNum === 5 ? 'rgba(153, 27, 27, 0.48)' : 'rgba(124, 45, 18, 0.42)');
    mg.addColorStop(1, 'rgba(5, 4, 4, 0.9)');
    ctx.fillStyle = mg;
    ctx.fillRect(0, worldH - mireH, worldW, mireH);
  }

  // ==========================================================================
  // PART B: ABOVE-FLOOR BESPOKE PER-STAGE GOBLIN FORTRESS LANDMARKS
  // ==========================================================================
  if (roomNum === 1) {
    // STAGE 1: Towering Iron-Spike Palisade Gatehouses, War-Skulls on Pikes & Tattered Crimson Standards
    for (let x = 160; x < worldW - 140; x += 380) {
      // Heavy timber bastion tower pillars
      ctx.fillStyle = 'rgba(28, 20, 15, 0.7)';
      ctx.fillRect(x, 120, 48, floorY - 120);
      // Forged iron spikes sticking horizontally off bastion columns
      ctx.fillStyle = 'rgba(100, 116, 139, 0.52)';
      for (let sy = 240; sy < floorY - 80; sy += 95) {
        ctx.beginPath();
        ctx.moveTo(x, sy);
        ctx.lineTo(x - 24, sy - 6);
        ctx.lineTo(x, sy + 12);
        ctx.moveTo(x + 48, sy);
        ctx.lineTo(x + 72, sy - 6);
        ctx.lineTo(x + 48, sy + 12);
        ctx.fill();
      }
      // Torn crimson war-rag banner
      const fl = Math.sin(time * 3.4 + x * 0.02) * 8;
      ctx.fillStyle = 'rgba(153, 27, 27, 0.65)';
      ctx.beginPath();
      ctx.moveTo(x + 8, floorY - 420);
      ctx.lineTo(x + 40, floorY - 420);
      ctx.lineTo(x + 36 + fl, floorY - 260);
      ctx.lineTo(x + 24 + fl * 0.6, floorY - 295);
      ctx.lineTo(x + 10 + fl, floorY - 255);
      ctx.closePath();
      ctx.fill();
    }
  } else if (roomNum === 2) {
    // STAGE 2: SLAUGHTER-HALLS — Hanging Iron Butcher Chains, Smokestack Vats & Forge Arches!
    for (let x = 140; x < worldW - 140; x += 340) {
      // Riveted iron slaughter-hall structural ribs
      ctx.fillStyle = 'rgba(32, 22, 18, 0.72)';
      ctx.fillRect(x, 60, 44, floorY - 60);
      // Swaying hanging iron butcher chains & hooks from ceiling rafters
      const sway = Math.sin(time * 1.9 + x * 0.015) * 10;
      const hx = x + 170;
      ctx.strokeStyle = 'rgba(120, 113, 108, 0.45)';
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(hx, 64);
      ctx.lineTo(hx + sway, 310);
      ctx.stroke();
      ctx.setLineDash([]);
      // Large curved meat-hook at bottom of chain
      ctx.strokeStyle = 'rgba(168, 162, 158, 0.55)';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(hx + sway, 326, 15, -Math.PI * 0.2, Math.PI * 1.15);
      ctx.stroke();
    }
  } else if (roomNum === 3) {
    // STAGE 3: SOOT-BARRACKS & FLESH-KENNELS — Stacked Iron Kennel Bars & Glowing Goblin Eyes!
    for (let x = 150; x < worldW - 150; x += 360) {
      // Recessed background iron kennel cells on two tiers
      for (const ky of [floorY - 270, floorY - 540]) {
        ctx.fillStyle = 'rgba(8, 14, 10, 0.72)';
        ctx.fillRect(x, ky, 150, 145);
        ctx.strokeStyle = 'rgba(74, 92, 68, 0.5)';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, ky, 150, 145);
        // Iron kennel bars
        ctx.fillStyle = 'rgba(55, 68, 56, 0.65)';
        for (let bx = x + 16; bx < x + 140; bx += 18) {
          ctx.fillRect(bx, ky, 3.5, 145);
        }
        // Eerie glowing green eyes blinking inside kennel darkness
        const blink = Math.sin(time * 2.6 + x * 0.02 + ky) > -0.78 ? 1 : 0.12;
        ctx.fillStyle = `rgba(163, 230, 53, ${0.78 * blink})`;
        ctx.fillRect(x + 54, ky + 68, 5, 3);
        ctx.fillRect(x + 68, ky + 68, 5, 3);
      }
    }
  } else if (roomNum === 4) {
    // STAGE 4: HANGING PRISONS — Swaying Iron Gibbet Cages Suspended on Tall Chains!
    for (let x = 180; x < worldW - 160; x += 320) {
      const sway = Math.sin(time * 1.45 + x * 0.017) * 12;
      const cageY = 235 + ((x * 7) % 140);
      // Heavy suspension chain from dungeon vault
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.42)';
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 4]);
      ctx.beginPath();
      ctx.moveTo(x, 60);
      ctx.lineTo(x + sway, cageY);
      ctx.stroke();
      ctx.setLineDash([]);
      // Hanging iron gibbet cage silhouette
      const cx = x + sway;
      ctx.fillStyle = 'rgba(15, 18, 26, 0.75)';
      ctx.fillRect(cx - 26, cageY, 52, 74);
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.62)';
      ctx.lineWidth = 2.6;
      ctx.strokeRect(cx - 26, cageY, 52, 74);
      for (let bx = cx - 14; bx <= cx + 14; bx += 14) {
        ctx.beginPath();
        ctx.moveTo(bx, cageY);
        ctx.lineTo(bx, cageY + 74);
        ctx.stroke();
      }
    }
  } else {
    // STAGE 5: THE OLD GOD'S RITUAL SANCTUM — Colossal Pulsing Abyssal Maw Rift & Bone Monoliths!
    const cx = worldW * 0.5;
    const cy = floorY - 430;
    const pulse = 0.88 + Math.sin(time * 2.8) * 0.12;
    // Giant pulsing eldritch crimson aura behind High Shaman Malgrok
    const mawGlow = ctx.createRadialGradient(cx, cy, 24, cx, cy, 310 * pulse);
    mawGlow.addColorStop(0, 'rgba(255, 30, 66, 0.52)');
    mawGlow.addColorStop(0.45, 'rgba(153, 27, 27, 0.24)');
    mawGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = mawGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, 310 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Jagged Void-Maw vertical eye/rift with ring of bone fangs
    ctx.fillStyle = '#070205';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 86, 185, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Glowing eldritch pupil slit inside the Maw
    ctx.fillStyle = '#ff3b5c';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 14 + Math.sin(time * 4) * 5, 95, 0, 0, Math.PI * 2);
    ctx.fill();

    // Jagged bone fangs curving inward around the Maw perimeter
    ctx.fillStyle = '#e7dcc8';
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const fx = cx + Math.cos(a) * 86;
      const fy = cy + Math.sin(a) * 185;
      const ix = cx + Math.cos(a) * 54;
      const iy = cy + Math.sin(a) * 135;
      ctx.beginPath();
      ctx.moveTo(fx - Math.sin(a) * 9, fy + Math.cos(a) * 9);
      ctx.lineTo(ix, iy);
      ctx.lineTo(fx + Math.sin(a) * 9, fy - Math.cos(a) * 9);
      ctx.closePath();
      ctx.fill();
    }

    // Flanking carved bone-totem obelisks
    for (const ox of [cx - 460, cx - 260, cx + 260, cx + 460]) {
      ctx.fillStyle = 'rgba(24, 11, 16, 0.78)';
      ctx.beginPath();
      ctx.moveTo(ox - 28, floorY);
      ctx.lineTo(ox - 16, floorY - 490);
      ctx.lineTo(ox, floorY - 545);
      ctx.lineTo(ox + 16, floorY - 490);
      ctx.lineTo(ox + 28, floorY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(220, 38, 38, 0.35)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  // Heavy iron-spiked roof rafters across interior stages (2..5)
  if (roomNum >= 2) {
    ctx.fillStyle = 'rgba(10, 7, 7, 0.85)';
    ctx.fillRect(0, 0, worldW, 64);
    ctx.fillStyle = roomNum === 3 ? 'rgba(132, 204, 22, 0.25)' : 'rgba(220, 38, 38, 0.28)';
    ctx.fillRect(0, 62, worldW, 3);
  }

  ctx.restore();
}

export function drawGoblinForeground(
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

  // Rising forge cinders / toxic kennel spores / crimson ritual ashes
  const cinderColor =
    roomNum === 3
      ? 'rgba(163, 230, 53, 0.5)'
      : roomNum === 4
        ? 'rgba(248, 113, 113, 0.44)'
        : roomNum === 5
          ? 'rgba(255, 59, 92, 0.56)'
          : 'rgba(251, 146, 60, 0.54)';

  ctx.fillStyle = cinderColor;
  for (let i = 0; i < 24; i++) {
    const px =
      (((i * 163 - frontScroll(1.18) + time * (16 + (i % 5) * 7)) % (viewportW + 40)) + viewportW + 40) %
        (viewportW + 40) -
      20;
    const py =
      (((i * 89 - time * (22 + (i % 4) * 9)) % (viewportH + 40)) + viewportH + 40) %
        (viewportH + 40) -
      20 +
      frontLayerShiftY();
    ctx.fillRect(px, py, i % 3 === 0 ? 3.2 : 2.1, i % 3 === 0 ? 3.2 : 2.1);
  }

  // Deep warren tunnel vignette when descending below floorY
  const depthBelow = Math.max(0, camY + viewportH * 0.5 - stage.floorY);
  if (depthBelow > 30) {
    const alpha = Math.min(0.46, (depthBelow / 300) * 0.38);
    const vig = ctx.createRadialGradient(
      viewportW * 0.5,
      viewportH * 0.5,
      Math.min(viewportW, viewportH) * 0.34,
      viewportW * 0.5,
      viewportH * 0.5,
      Math.max(viewportW, viewportH) * 0.78
    );
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, `rgba(7, 5, 4, ${alpha})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, viewportW, viewportH);
  }

  ctx.restore();
}
