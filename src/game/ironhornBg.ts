import { StageDef } from './types';

// ============================================================================
// IRONHORN BLOODLANDS — 5 RADICALLY UNIQUE PER-STAGE ART & PARALLAX PACKS
//   Room 1: Red-Earth Steppe & Mammoth-Tusk Gate (Sunset Crimson Steppe)
//   Room 2: Canyon of the Howling War-Drums (Amber-Ochre Gorge & Hanging Drums)
//   Room 3: Ironhorn Forge-Pits & Crucible Terrace (Volcanic Smelting Foundry)
//   Room 4: Great Bone-Palisade & Blood-Totem Citadel (Blood-Moon Storm Keep)
//   Room 5: Great Bonfire Ring of Warchief Kragg (Eclipse Colosseum & Great Pyre)
// ============================================================================

interface IronhornLayerCache {
  skyFar: HTMLCanvasElement;
  landmark: HTMLCanvasElement;
  midArch: HTMLCanvasElement;
}

const IRONHORN_TILE_W = 1280;
const IRONHORN_TILE_H = 720;
const layerCacheByRoom = new Map<number, IronhornLayerCache>();

function makeOffscreen(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function drawInkHatch(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  step: number,
  alpha = 0.24
): void {
  ctx.save();
  ctx.strokeStyle = `rgba(12, 4, 3, ${alpha})`;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  for (let hx = x; hx < x + w; hx += step) {
    ctx.moveTo(hx, y);
    ctx.lineTo(hx - Math.min(18, h * 0.25), y + h);
  }
  ctx.stroke();
  ctx.restore();
}

function drawCurvedTusk(
  ctx: CanvasRenderingContext2D,
  baseX: number,
  baseY: number,
  ctrlX: number,
  ctrlY: number,
  tipX: number,
  tipY: number,
  width: number,
  fill: string,
  outline = '#180705'
): void {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = outline;
  ctx.lineWidth = width + 4;
  ctx.beginPath();
  ctx.moveTo(baseX, baseY);
  ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
  ctx.stroke();

  ctx.strokeStyle = fill;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(baseX, baseY);
  ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
  ctx.stroke();
  ctx.restore();
}

function buildIronhornCache(roomNum: number): IronhornLayerCache {
  const [skyFar, sctx] = makeOffscreen(IRONHORN_TILE_W, IRONHORN_TILE_H);
  const [landmark, lctx] = makeOffscreen(IRONHORN_TILE_W, IRONHORN_TILE_H);
  const [midArch, mctx] = makeOffscreen(IRONHORN_TILE_W, IRONHORN_TILE_H);

  // ==========================================================================
  // LAYER 1: HAND-PAINTED FAR SKY, MOON/SUN & DISTANT HORIZON (Per Stage)
  // ==========================================================================
  if (roomNum === 1) {
    // Room 1: Sunset Crimson Red-Earth Steppe + Warm Harvest Moon + Stepped Mesas
    const skyG = sctx.createLinearGradient(0, 0, 0, IRONHORN_TILE_H);
    skyG.addColorStop(0, '#160606');
    skyG.addColorStop(0.45, '#3b110d');
    skyG.addColorStop(0.82, '#691e12');
    skyG.addColorStop(1, '#260a07');
    sctx.fillStyle = skyG;
    sctx.fillRect(0, 0, IRONHORN_TILE_W, IRONHORN_TILE_H);

    // Harvest Moon Halo
    const moonG = sctx.createRadialGradient(940, 145, 16, 940, 145, 220);
    moonG.addColorStop(0, 'rgba(254, 243, 199, 0.92)');
    moonG.addColorStop(0.24, 'rgba(251, 146, 60, 0.45)');
    moonG.addColorStop(1, 'rgba(251, 146, 60, 0)');
    sctx.fillStyle = moonG;
    sctx.fillRect(700, 0, 480, 380);
    sctx.fillStyle = '#fef3c7';
    sctx.beginPath();
    sctx.arc(940, 145, 42, 0, Math.PI * 2);
    sctx.fill();

    // Distant Red-Earth Steppe Buttes
    sctx.fillStyle = '#2a0d0a';
    sctx.beginPath();
    sctx.moveTo(0, IRONHORN_TILE_H);
    const pts = [
      [0, 520], [110, 465], [260, 465], [340, 525], [470, 515], [560, 435],
      [740, 435], [820, 510], [980, 495], [1080, 455], [1210, 455], [1280, 520],
    ];
    for (const [px, py] of pts) sctx.lineTo(px, py);
    sctx.lineTo(IRONHORN_TILE_W, IRONHORN_TILE_H);
    sctx.closePath();
    sctx.fill();
  } else if (roomNum === 2) {
    // Room 2: Amber-Ochre Canyon Sky + Blazing Gorge Sun + Layered Sandstone Cliffs
    const skyG = sctx.createLinearGradient(0, 0, 0, IRONHORN_TILE_H);
    skyG.addColorStop(0, '#180a05');
    skyG.addColorStop(0.5, '#4c1e0c');
    skyG.addColorStop(0.84, '#853512');
    skyG.addColorStop(1, '#2b1107');
    sctx.fillStyle = skyG;
    sctx.fillRect(0, 0, IRONHORN_TILE_W, IRONHORN_TILE_H);

    // Canyon Sun Haze
    const sunG = sctx.createRadialGradient(640, 195, 18, 640, 195, 290);
    sunG.addColorStop(0, 'rgba(254, 215, 170, 0.9)');
    sunG.addColorStop(0.32, 'rgba(245, 158, 11, 0.42)');
    sunG.addColorStop(1, 'rgba(245, 158, 11, 0)');
    sctx.fillStyle = sunG;
    sctx.fillRect(320, 0, 640, 490);

    // Towering Far Canyon Walls
    sctx.fillStyle = '#33150a';
    sctx.beginPath();
    sctx.moveTo(0, IRONHORN_TILE_H);
    const pts = [
      [0, 320], [180, 310], [240, 530], [420, 540], [490, 290], [720, 285],
      [790, 545], [960, 535], [1030, 305], [1220, 315], [1280, 320],
    ];
    for (const [px, py] of pts) sctx.lineTo(px, py);
    sctx.lineTo(IRONHORN_TILE_W, IRONHORN_TILE_H);
    sctx.closePath();
    sctx.fill();
  } else if (roomNum === 3) {
    // Room 3: Deep Subterranean Forge-Pits + Glowing Molten Furnace Haze + Basalt Cavern Ribs
    const skyG = sctx.createLinearGradient(0, 0, 0, IRONHORN_TILE_H);
    skyG.addColorStop(0, '#0f0504');
    skyG.addColorStop(0.45, '#2b0b07');
    skyG.addColorStop(0.82, '#5c180a');
    skyG.addColorStop(1, '#8c280a');
    sctx.fillStyle = skyG;
    sctx.fillRect(0, 0, IRONHORN_TILE_W, IRONHORN_TILE_H);

    // Under-lit Molten Slag Glow rising from Pit Floor
    const slagG = sctx.createLinearGradient(0, 430, 0, IRONHORN_TILE_H);
    slagG.addColorStop(0, 'rgba(249, 115, 22, 0)');
    slagG.addColorStop(0.7, 'rgba(234, 88, 12, 0.34)');
    slagG.addColorStop(1, 'rgba(251, 191, 36, 0.56)');
    sctx.fillStyle = slagG;
    sctx.fillRect(0, 430, IRONHORN_TILE_W, 290);

    // Distant Foundry Chimneys & Basalt Arches
    sctx.fillStyle = '#1f0907';
    for (let x = 40; x < IRONHORN_TILE_W; x += 320) {
      sctx.fillRect(x, 120, 58, 600);
      sctx.fillRect(x + 150, 210, 44, 510);
      sctx.fillStyle = 'rgba(251, 146, 60, 0.35)';
      sctx.fillRect(x + 18, 220, 22, 40);
      sctx.fillRect(x + 18, 340, 22, 48);
      sctx.fillStyle = '#1f0907';
    }
  } else if (roomNum === 4) {
    // Room 4: Blood-Moon Storm Night + Huge Crimson Moon + Spiked Fortress Skyline
    const skyG = sctx.createLinearGradient(0, 0, 0, IRONHORN_TILE_H);
    skyG.addColorStop(0, '#0c0306');
    skyG.addColorStop(0.5, '#2a0810');
    skyG.addColorStop(0.86, '#4c0f16');
    skyG.addColorStop(1, '#1b0509');
    sctx.fillStyle = skyG;
    sctx.fillRect(0, 0, IRONHORN_TILE_W, IRONHORN_TILE_H);

    // Colossal Blood Moon
    const bmG = sctx.createRadialGradient(640, 175, 28, 640, 175, 250);
    bmG.addColorStop(0, 'rgba(254, 202, 202, 0.9)');
    bmG.addColorStop(0.28, 'rgba(220, 38, 38, 0.52)');
    bmG.addColorStop(1, 'rgba(153, 27, 27, 0)');
    sctx.fillStyle = bmG;
    sctx.fillRect(360, 0, 560, 440);
    sctx.fillStyle = '#ef4444';
    sctx.beginPath();
    sctx.arc(640, 175, 62, 0, Math.PI * 2);
    sctx.fill();

    // Jagged Far Palisade Ridge
    sctx.fillStyle = '#1e060b';
    sctx.beginPath();
    sctx.moveTo(0, IRONHORN_TILE_H);
    for (let x = 0; x <= IRONHORN_TILE_W; x += 64) {
      const h = 445 + ((x * 13) % 75) - (x % 128 === 0 ? 45 : 0);
      sctx.lineTo(x, h);
    }
    sctx.lineTo(IRONHORN_TILE_W, IRONHORN_TILE_H);
    sctx.closePath();
    sctx.fill();
  } else {
    // Room 5: Great Bonfire Ring — Abyssal Crimson-Gold Eclipse Sky & Colosseum Rim
    const skyG = sctx.createLinearGradient(0, 0, 0, IRONHORN_TILE_H);
    skyG.addColorStop(0, '#0a0204');
    skyG.addColorStop(0.45, '#2e090a');
    skyG.addColorStop(0.82, '#5c140e');
    skyG.addColorStop(1, '#1e0606');
    sctx.fillStyle = skyG;
    sctx.fillRect(0, 0, IRONHORN_TILE_W, IRONHORN_TILE_H);

    // Colosseum Tiered Amphitheater Rim
    sctx.fillStyle = '#1f0708';
    sctx.fillRect(0, 470, IRONHORN_TILE_W, 250);
    sctx.fillStyle = '#2d0c0b';
    sctx.fillRect(0, 515, IRONHORN_TILE_W, 205);
    sctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
    sctx.lineWidth = 2;
    for (let y = 485; y < 650; y += 34) {
      sctx.beginPath();
      sctx.moveTo(0, y);
      sctx.lineTo(IRONHORN_TILE_W, y);
      sctx.stroke();
    }
  }

  // ==========================================================================
  // LAYER 2: INK-ENGRAVED FOCAL LANDMARKS (Parallax 0.12 — Distinct Per Stage!)
  // ==========================================================================
  if (roomNum === 1) {
    // Room 1 Landmark: Giant Mammoth Ribcage Arches & Timber Watchtowers
    for (let cx = 210; cx < IRONHORN_TILE_W; cx += 420) {
      // Colossal Bleached Mammoth Rib-Arch
      drawCurvedTusk(lctx, cx - 95, 650, cx - 120, 380, cx - 15, 290, 14, '#e7d5b7');
      drawCurvedTusk(lctx, cx + 95, 650, cx + 120, 380, cx + 15, 290, 14, '#e7d5b7');
      // Timber Watchtower behind rib-arch
      lctx.fillStyle = '#3a1811';
      lctx.strokeStyle = '#140504';
      lctx.lineWidth = 2.5;
      lctx.fillRect(cx - 28, 355, 56, 300);
      lctx.strokeRect(cx - 28, 355, 56, 300);
      drawInkHatch(lctx, cx - 24, 360, 48, 280, 9, 0.28);
      // Watchtower spiked roof & fire-beacon
      lctx.beginPath();
      lctx.moveTo(cx - 46, 355);
      lctx.lineTo(cx, 285);
      lctx.lineTo(cx + 46, 355);
      lctx.closePath();
      lctx.fillStyle = '#4a1d12';
      lctx.fill();
      lctx.stroke();
      lctx.fillStyle = 'rgba(249, 115, 22, 0.85)';
      lctx.beginPath();
      lctx.arc(cx, 336, 9, 0, Math.PI * 2);
      lctx.fill();
    }
  } else if (roomNum === 2) {
    // Room 2 Landmark: Chained Cliffside War-Drum Suspension Towers & Totem Spires
    for (let cx = 190; cx < IRONHORN_TILE_W; cx += 420) {
      // Twin Sandstone Gorge Pillars
      lctx.fillStyle = '#4f2211';
      lctx.strokeStyle = '#180804';
      lctx.lineWidth = 2.4;
      lctx.fillRect(cx - 115, 240, 48, 460);
      lctx.strokeRect(cx - 115, 240, 48, 460);
      lctx.fillRect(cx + 67, 255, 48, 445);
      lctx.strokeRect(cx + 67, 255, 48, 445);
      drawInkHatch(lctx, cx - 110, 245, 40, 430, 8, 0.28);
      drawInkHatch(lctx, cx + 72, 260, 40, 420, 8, 0.28);

      // Giant Suspended Mammoth-Hide War-Drum hung on chains between pillars!
      lctx.strokeStyle = '#1b0905';
      lctx.lineWidth = 3.5;
      lctx.beginPath();
      lctx.moveTo(cx - 70, 275);
      lctx.lineTo(cx - 42, 375);
      lctx.moveTo(cx + 70, 285);
      lctx.lineTo(cx + 42, 375);
      lctx.stroke();

      lctx.fillStyle = '#7c2d12';
      lctx.fillRect(cx - 56, 375, 112, 62);
      lctx.strokeRect(cx - 56, 375, 112, 62);
      lctx.fillStyle = '#fde68a';
      lctx.fillRect(cx - 50, 381, 100, 12);
      // Red ochre drum zig-zag paint
      lctx.strokeStyle = '#dc2626';
      lctx.lineWidth = 2.2;
      lctx.beginPath();
      for (let zx = cx - 48; zx < cx + 48; zx += 16) {
        lctx.moveTo(zx, 405);
        lctx.lineTo(zx + 8, 425);
        lctx.lineTo(zx + 16, 405);
      }
      lctx.stroke();
    }
  } else if (roomNum === 3) {
    // Room 3 Landmark: Colossal Ironhorn Smelting Crucibles & Pouring Molten Slag Chutes!
    for (let cx = 200; cx < IRONHORN_TILE_W; cx += 420) {
      // Giant Hanging Smelter Cauldron
      lctx.strokeStyle = '#140504';
      lctx.lineWidth = 5;
      lctx.beginPath();
      lctx.moveTo(cx - 55, 0);
      lctx.lineTo(cx - 55, 290);
      lctx.moveTo(cx + 55, 0);
      lctx.lineTo(cx + 55, 290);
      lctx.stroke();

      lctx.fillStyle = '#2d1410';
      lctx.strokeStyle = '#0e0303';
      lctx.lineWidth = 3;
      lctx.beginPath();
      lctx.moveTo(cx - 72, 285);
      lctx.lineTo(cx + 72, 285);
      lctx.lineTo(cx + 52, 390);
      lctx.lineTo(cx - 52, 390);
      lctx.closePath();
      lctx.fill();
      lctx.stroke();
      drawInkHatch(lctx, cx - 58, 290, 112, 92, 9, 0.32);

      // Glowing Molten Iron Lip & Pouring Slag Waterfall!
      const lavaG = lctx.createLinearGradient(cx, 385, cx, 710);
      lavaG.addColorStop(0, 'rgba(254, 240, 138, 0.88)');
      lavaG.addColorStop(0.35, 'rgba(249, 115, 22, 0.72)');
      lavaG.addColorStop(1, 'rgba(220, 38, 38, 0.25)');
      lctx.fillStyle = lavaG;
      lctx.fillRect(cx - 12, 385, 24, 335);
      lctx.fillStyle = '#fde047';
      lctx.fillRect(cx - 64, 278, 128, 9);
    }
  } else if (roomNum === 4) {
    // Room 4 Landmark: Towering Skull-Palisade Bastions & Giant War-Horn Citadel Keep
    for (let cx = 220; cx < IRONHORN_TILE_W; cx += 430) {
      // Citadel Keep Bastion
      lctx.fillStyle = '#2e0e12';
      lctx.strokeStyle = '#120305';
      lctx.lineWidth = 2.6;
      lctx.fillRect(cx - 88, 295, 176, 410);
      lctx.strokeRect(cx - 88, 295, 176, 410);
      drawInkHatch(lctx, cx - 80, 305, 160, 380, 10, 0.32);

      // Spiked Timber Crown Ramparts
      for (let s = -78; s <= 78; s += 26) {
        lctx.beginPath();
        lctx.moveTo(cx + s - 9, 295);
        lctx.lineTo(cx + s, 238);
        lctx.lineTo(cx + s + 9, 295);
        lctx.closePath();
        lctx.fillStyle = '#441518';
        lctx.fill();
        lctx.stroke();
      }

      // Colossal Carved Horned Skull Gate Emblem
      lctx.fillStyle = '#e7d5c0';
      lctx.beginPath();
      lctx.arc(cx, 410, 34, 0, Math.PI * 2);
      lctx.fill();
      lctx.stroke();
      drawCurvedTusk(lctx, cx - 28, 400, cx - 78, 360, cx - 64, 305, 9, '#fef3c7');
      drawCurvedTusk(lctx, cx + 28, 400, cx + 78, 360, cx + 64, 305, 9, '#fef3c7');
      // Glowing crimson skull eyes
      lctx.fillStyle = '#ef4444';
      lctx.beginPath();
      lctx.arc(cx - 12, 408, 6, 0, Math.PI * 2);
      lctx.arc(cx + 12, 408, 6, 0, Math.PI * 2);
      lctx.fill();
    }
  } else {
    // Room 5 Landmark: Seven-Clan Mammoth-Tusk Colosseum Pylons & War-Banners
    for (let cx = 160; cx < IRONHORN_TILE_W; cx += 320) {
      drawCurvedTusk(lctx, cx - 64, 640, cx - 92, 390, cx - 20, 245, 13, '#fef3c7');
      drawCurvedTusk(lctx, cx + 64, 640, cx + 92, 390, cx + 20, 245, 13, '#fef3c7');
      // Crimson Bloodclan War-Banner hanging between tusks
      lctx.fillStyle = '#7f1d1d';
      lctx.strokeStyle = '#180405';
      lctx.lineWidth = 2;
      lctx.beginPath();
      lctx.moveTo(cx - 28, 315);
      lctx.lineTo(cx + 28, 315);
      lctx.lineTo(cx + 28, 515);
      lctx.lineTo(cx, 480);
      lctx.lineTo(cx - 28, 515);
      lctx.closePath();
      lctx.fill();
      lctx.stroke();
      // Gold Ironhorn Emblem on banner
      lctx.strokeStyle = '#fbbf24';
      lctx.lineWidth = 3;
      lctx.beginPath();
      lctx.arc(cx, 392, 13, 0.25, Math.PI - 0.25, true);
      lctx.stroke();
    }
  }

  // ==========================================================================
  // LAYER 3: MID-GROUND ARCHITECTURAL SILHOUETTES (Parallax 0.25)
  // ==========================================================================
  for (let x = 0; x < IRONHORN_TILE_W; x += 320) {
    if (roomNum === 1) {
      // Mid-ground Steppe Tusk Barricades & Totem Stakes
      mctx.fillStyle = '#240b08';
      for (let s = 0; s < 5; s++) {
        const sx = x + s * 22 + 24;
        const sh = 140 + ((s * 31) % 60);
        mctx.beginPath();
        mctx.moveTo(sx, IRONHORN_TILE_H);
        mctx.lineTo(sx, IRONHORN_TILE_H - sh);
        mctx.lineTo(sx + 7, IRONHORN_TILE_H - sh - 26);
        mctx.lineTo(sx + 14, IRONHORN_TILE_H - sh);
        mctx.lineTo(sx + 14, IRONHORN_TILE_H);
        mctx.closePath();
        mctx.fill();
      }
      drawCurvedTusk(mctx, x + 210, IRONHORN_TILE_H, x + 185, 560, x + 250, 495, 9, 'rgba(254, 243, 199, 0.45)');
    } else if (roomNum === 2) {
      // Mid-ground Canyon Totem Poles & Strung Bone-Pennants
      mctx.fillStyle = '#2b1008';
      mctx.fillRect(x + 120, 390, 24, 330);
      mctx.fillRect(x + 98, 435, 68, 12);
      mctx.fillRect(x + 106, 480, 52, 10);
      mctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
      mctx.lineWidth = 2;
      mctx.beginPath();
      mctx.moveTo(x + 132, 430);
      mctx.quadraticCurveTo(x + 290, 495, x + 440, 430);
      mctx.stroke();
    } else if (roomNum === 3) {
      // Mid-ground Heavy Foundry Gantries & Iron Chains
      mctx.fillStyle = '#1b0806';
      mctx.fillRect(x + 60, 0, 22, IRONHORN_TILE_H);
      mctx.fillRect(x + 40, 210, 240, 18);
      mctx.strokeStyle = 'rgba(249, 115, 22, 0.38)';
      mctx.lineWidth = 3;
      mctx.beginPath();
      mctx.moveTo(x + 220, 0);
      mctx.lineTo(x + 220, 560);
      mctx.stroke();
    } else if (roomNum === 4) {
      // Mid-ground Spiked Timber Siege Ramparts & Skull-Pikes
      mctx.fillStyle = '#1e060a';
      for (let s = 0; s < 6; s++) {
        const sx = x + s * 46;
        mctx.beginPath();
        mctx.moveTo(sx, IRONHORN_TILE_H);
        mctx.lineTo(sx, 485 - (s % 2) * 48);
        mctx.lineTo(sx + 12, 445 - (s % 2) * 48);
        mctx.lineTo(sx + 24, 485 - (s % 2) * 48);
        mctx.lineTo(sx + 24, IRONHORN_TILE_H);
        mctx.closePath();
        mctx.fill();
      }
    } else {
      // Mid-ground Colosseum Brazier Pillars
      mctx.fillStyle = '#200708';
      mctx.fillRect(x + 125, 430, 34, 290);
      mctx.fillStyle = 'rgba(249, 115, 22, 0.65)';
      mctx.beginPath();
      mctx.arc(x + 142, 422, 16, 0, Math.PI * 2);
      mctx.fill();
    }
  }

  return { skyFar, landmark, midArch };
}

function getIronhornCache(roomNum: number): IronhornLayerCache {
  let c = layerCacheByRoom.get(roomNum);
  if (!c) {
    c = buildIronhornCache(roomNum);
    layerCacheByRoom.set(roomNum, c);
  }
  return c;
}

export function drawIronhornParallax(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const roomNum = stage.roomNumber ?? 1;
  const cache = getIronhornCache(roomNum);
  const scaleY = viewportH / IRONHORN_TILE_H;
  const drawW = IRONHORN_TILE_W * scaleY;

  const drawTiled = (img: HTMLCanvasElement, speed: number) => {
    const shift = -((camX * speed) % drawW + drawW) % drawW;
    for (let x = shift - drawW; x < viewportW + drawW; x += drawW) {
      ctx.drawImage(img, x, 0, drawW, viewportH);
    }
  };

  // 1. Hand-painted Sky & Horizon
  drawTiled(cache.skyFar, 0.03);

  // Room 5 Special Live Feature: Animated Swirling Blood-Eclipse Halo behind Colosseum!
  if (roomNum === 5) {
    ctx.save();
    const ecx = viewportW * 0.5;
    const ecy = viewportH * 0.26;
    const pulse = 1 + Math.sin(time * 2.8) * 0.07;
    const eclipseG = ctx.createRadialGradient(ecx, ecy, 30, ecx, ecy, 210 * pulse);
    eclipseG.addColorStop(0, 'rgba(10, 2, 4, 0.96)');
    eclipseG.addColorStop(0.28, 'rgba(253, 224, 71, 0.85)');
    eclipseG.addColorStop(0.55, 'rgba(220, 38, 38, 0.42)');
    eclipseG.addColorStop(1, 'rgba(220, 38, 38, 0)');
    ctx.fillStyle = eclipseG;
    ctx.beginPath();
    ctx.arc(ecx, ecy, 210 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Rotating fiery eclipse corona rays
    ctx.translate(ecx, ecy);
    ctx.rotate(time * 0.22);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.34)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 62, Math.sin(a) * 62);
      ctx.lineTo(Math.cos(a) * (128 + (i % 2) * 34), Math.sin(a) * (128 + (i % 2) * 34));
      ctx.stroke();
    }
    ctx.fillStyle = '#090204';
    ctx.beginPath();
    ctx.arc(0, 0, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 2. Ink-Engraved Per-Stage Landmarks
  drawTiled(cache.landmark, 0.12);

  // Subtle Atmospheric Smoke Band between landmarks and mid architecture
  const mistG = ctx.createLinearGradient(0, viewportH * 0.55, 0, viewportH);
  mistG.addColorStop(0, 'rgba(28, 8, 6, 0)');
  mistG.addColorStop(1, roomNum === 3 ? 'rgba(124, 45, 18, 0.32)' : 'rgba(24, 7, 6, 0.38)');
  ctx.fillStyle = mistG;
  ctx.fillRect(0, viewportH * 0.55, viewportW, viewportH * 0.45);

  // 3. Mid-Ground Architecture
  drawTiled(cache.midArch, 0.25);

  // 4. Live Animated Rising War-Embers & Ash Sparks
  const emberCount = roomNum === 3 || roomNum === 5 ? 38 : 26;
  for (let i = 0; i < emberCount; i++) {
    const speedY = 58 + (i % 5) * 18;
    const ex =
      (((i * 117 - camX * 0.18 + time * (22 + (i % 4) * 10) + Math.sin(time * 2 + i) * 18) %
        (viewportW + 40)) +
        viewportW +
        40) %
        (viewportW + 40) -
      20;
    const ey = (((viewportH - ((i * 83 + time * speedY) % viewportH)) % viewportH) + viewportH) % viewportH;
    const size = i % 4 === 0 ? 3.2 : 2.1;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(253, 224, 71, 0.78)' : 'rgba(249, 115, 22, 0.72)';
    ctx.fillRect(ex, ey, size, size);
  }
}

// ============================================================================
// WORLD-SPACE STAGE ARCHITECTURE & SET-PIECE ART (5 Unique Per-Stage Kits!)
// ============================================================================
export function drawIronhornArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number
): void {
  const roomNum = stage.roomNumber ?? 1;
  const worldW = stage.worldWidth;
  const floorY = stage.floorY;

  if (roomNum === 1) {
    // ROOM 1: Red-Earth Steppe Mammoth Ribcage Arches, Tusk Gates & Fluttering Crimson Standards
    for (let x = 260; x < worldW - 200; x += 480) {
      drawCurvedTusk(ctx, x - 90, floorY, x - 115, floorY - 210, x - 10, floorY - 295, 11, 'rgba(254, 243, 199, 0.42)');
      drawCurvedTusk(ctx, x + 90, floorY, x + 115, floorY - 210, x + 10, floorY - 295, 11, 'rgba(254, 243, 199, 0.42)');

      // Wooden Clan Standard Pole + Fluttering Blood-Banner
      const px = x + 190;
      ctx.fillStyle = 'rgba(69, 26, 3, 0.78)';
      ctx.fillRect(px - 4, floorY - 245, 8, 245);
      const flutter = Math.sin(time * 4.2 + x * 0.01) * 10;
      ctx.fillStyle = 'rgba(185, 28, 28, 0.68)';
      ctx.beginPath();
      ctx.moveTo(px + 4, floorY - 235);
      ctx.lineTo(px + 68, floorY - 220 + flutter);
      ctx.lineTo(px + 52, floorY - 196 + flutter * 0.7);
      ctx.lineTo(px + 68, floorY - 172 + flutter);
      ctx.lineTo(px + 4, floorY - 165);
      ctx.closePath();
      ctx.fill();
    }
  } else if (roomNum === 2) {
    // ROOM 2: Canyon Hanging War-Drums, Totem Poles & Swinging Rope-and-Bone Garlands
    for (let x = 280; x < worldW - 200; x += 520) {
      // Tall Carved Skull-Totem Pillar
      ctx.fillStyle = 'rgba(84, 34, 15, 0.76)';
      ctx.fillRect(x - 16, floorY - 310, 32, 310);
      ctx.fillStyle = 'rgba(254, 243, 199, 0.52)';
      ctx.beginPath();
      ctx.arc(x, floorY - 285, 18, 0, Math.PI * 2);
      ctx.fill();
      // Glowing totem eyes
      ctx.fillStyle = 'rgba(245, 158, 11, 0.85)';
      ctx.fillRect(x - 8, floorY - 289, 5, 5);
      ctx.fillRect(x + 3, floorY - 289, 5, 5);

      // Hanging Canyon War-Drum Silhouette suspended above chasm
      const sway = Math.sin(time * 1.8 + x * 0.01) * 5;
      ctx.strokeStyle = 'rgba(28, 10, 5, 0.65)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 220, 120);
      ctx.lineTo(x + 220 + sway, 320);
      ctx.stroke();
      ctx.fillStyle = 'rgba(124, 45, 18, 0.7)';
      ctx.fillRect(x + 178 + sway, 320, 84, 42);
      ctx.fillStyle = 'rgba(253, 224, 71, 0.45)';
      ctx.fillRect(x + 184 + sway, 324, 72, 7);
    }
  } else if (roomNum === 3) {
    // ROOM 3: Forge-Pits — Giant Hanging Crucible Chains, Molten Pour Spouts & Glowing Anvil Hearths
    for (let x = 240; x < worldW - 180; x += 440) {
      // Heavy Iron Foundry Chains dropping from cavern roof
      ctx.strokeStyle = 'rgba(41, 17, 13, 0.82)';
      ctx.lineWidth = 6;
      ctx.setLineDash([14, 7]);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, stage.worldHeight - 160);
      ctx.stroke();
      ctx.setLineDash([]);

      // Glowing Slag Brazier Vat
      const glow = 0.55 + Math.sin(time * 5 + x * 0.02) * 0.2;
      ctx.fillStyle = 'rgba(38, 15, 12, 0.84)';
      ctx.fillRect(x + 150, floorY - 90, 74, 90);
      ctx.fillStyle = `rgba(249, 115, 22, ${glow})`;
      ctx.fillRect(x + 158, floorY - 96, 58, 12);
    }
  } else if (roomNum === 4) {
    // ROOM 4: Great Bone-Palisade — Dense Spiked Timber Stakes, Siege Brazier Towers & Giant Crimson Standards
    for (let x = 140; x < worldW - 140; x += 340) {
      // Spiked Palisade Wall Cluster
      ctx.fillStyle = 'rgba(58, 18, 22, 0.78)';
      for (let s = 0; s < 5; s++) {
        const sx = x + s * 22;
        const topY = floorY - 265 + (s % 2) * 32;
        ctx.beginPath();
        ctx.moveTo(sx, floorY);
        ctx.lineTo(sx, topY);
        ctx.lineTo(sx + 8, topY - 34);
        ctx.lineTo(sx + 16, topY);
        ctx.lineTo(sx + 16, floorY);
        ctx.closePath();
        ctx.fill();
      }
      // Impaled Horned War-Shield Trophy
      ctx.fillStyle = 'rgba(153, 27, 27, 0.72)';
      ctx.beginPath();
      ctx.arc(x + 210, floorY - 175, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(254, 243, 199, 0.55)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  } else {
    // ROOM 5: GREAT BONFIRE RING OF WARCHIEF KRAGG — Colossal Crossed Mammoth Tusks & Roaring Great Bonfire Pyre!
    const centerX = worldW * 0.5;
    // Giant Crossed Mammoth-Tusk Victory Arch framing the entire colosseum
    drawCurvedTusk(ctx, centerX - 360, floorY, centerX - 420, floorY - 430, centerX - 45, floorY - 620, 22, 'rgba(254, 243, 199, 0.58)');
    drawCurvedTusk(ctx, centerX + 360, floorY, centerX + 420, floorY - 430, centerX + 45, floorY - 620, 22, 'rgba(254, 243, 199, 0.58)');

    // Colossal Animated Great Bonfire Pyre roaring in the background center!
    const flicker = Math.sin(time * 11) * 14 + Math.cos(time * 7.3) * 10;
    const pyreG = ctx.createRadialGradient(centerX, floorY - 120, 24, centerX, floorY - 140, 290);
    pyreG.addColorStop(0, 'rgba(254, 240, 138, 0.44)');
    pyreG.addColorStop(0.45, 'rgba(249, 115, 22, 0.24)');
    pyreG.addColorStop(1, 'rgba(220, 38, 38, 0)');
    ctx.fillStyle = pyreG;
    ctx.beginPath();
    ctx.arc(centerX, floorY - 140, 290, 0, Math.PI * 2);
    ctx.fill();

    // Layered Fire Tongues
    const tongues = [
      { dx: -48, h: 205 + flicker * 0.7, w: 62, col: 'rgba(220, 38, 38, 0.42)' },
      { dx: 48, h: 195 - flicker * 0.6, w: 60, col: 'rgba(220, 38, 38, 0.42)' },
      { dx: 0, h: 275 + flicker, w: 84, col: 'rgba(249, 115, 22, 0.48)' },
      { dx: 0, h: 165 + flicker * 0.5, w: 46, col: 'rgba(253, 224, 71, 0.52)' },
    ];
    for (const t of tongues) {
      ctx.fillStyle = t.col;
      ctx.beginPath();
      ctx.moveTo(centerX + t.dx - t.w, floorY);
      ctx.quadraticCurveTo(centerX + t.dx - t.w * 0.45, floorY - t.h * 0.55, centerX + t.dx, floorY - t.h);
      ctx.quadraticCurveTo(centerX + t.dx + t.w * 0.45, floorY - t.h * 0.55, centerX + t.dx + t.w, floorY);
      ctx.closePath();
      ctx.fill();
    }
  }
}
