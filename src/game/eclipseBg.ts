import { FRONT_SLOT, frontLayerShiftY, frontOcclusionAlpha, frontScroll, frontTileSlot } from './frontOcclusion';
import { StageDef } from './types';

// ============================================================================
// ECLIPSE CITADEL — 5 GRAND FINALE PER-STAGE PARALLAX & ARCHITECTURE PACKS
//   Room 1: Hall of Shattered Crowns (Crimson Dusk & Floating Realm-Spires)
//   Room 2: Astral Bell-Spire (Amethyst Rift-Storm & Colossal Astrolabes)
//   Room 3: Crucible of Fallen Titans (Solar-Gold Corona & Celestial Gears)
//   Room 4: Sanctum of the Twin Moons (Ruby & Silver Twin Moons & Rose Glass)
//   Room 5: THE BLOOD ECLIPSE APEX (Total Black-Sun Singularity & Prism Throne)
// ============================================================================

interface EclipseLayerCache {
  skyFar: HTMLCanvasElement;
  landmark: HTMLCanvasElement;
  midArch: HTMLCanvasElement;
}

const ECLIPSE_TILE_W = 1280;
const ECLIPSE_TILE_H = 720;
const layerCacheByRoom = new Map<number, EclipseLayerCache>();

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
  alpha = 0.25
): void {
  ctx.save();
  ctx.strokeStyle = `rgba(9, 3, 12, ${alpha})`;
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  for (let hx = x; hx < x + w; hx += step) {
    ctx.moveTo(hx, y);
    ctx.lineTo(hx - Math.min(20, h * 0.24), y + h);
  }
  ctx.stroke();
  ctx.restore();
}

function drawGothicSpire(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  w: number,
  h: number,
  bodyFill: string,
  rimColor: string,
  windowGlow: string
): void {
  ctx.save();
  // Main spire silhouette
  ctx.fillStyle = bodyFill;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.5, baseY);
  ctx.lineTo(cx - w * 0.42, baseY - h * 0.58);
  ctx.lineTo(cx - w * 0.52, baseY - h * 0.62);
  ctx.lineTo(cx, baseY - h);
  ctx.lineTo(cx + w * 0.52, baseY - h * 0.62);
  ctx.lineTo(cx + w * 0.42, baseY - h * 0.58);
  ctx.lineTo(cx + w * 0.5, baseY);
  ctx.closePath();
  ctx.fill();

  // Engraving outline & cross-hatch shadow on right side
  ctx.strokeStyle = '#09030b';
  ctx.lineWidth = 2;
  ctx.stroke();
  drawInkHatch(ctx, cx, baseY - h * 0.6, w * 0.44, h * 0.58, 7, 0.28);

  // Left rim highlight facing celestial source
  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.48, baseY);
  ctx.lineTo(cx - w * 0.4, baseY - h * 0.58);
  ctx.lineTo(cx, baseY - h + 3);
  ctx.stroke();

  // Tall gothic lancet windows
  const winW = Math.max(6, w * 0.14);
  const winH = Math.max(22, h * 0.19);
  for (let row = 0; row < 2; row++) {
    const wy = baseY - h * (0.24 + row * 0.22);
    ctx.fillStyle = windowGlow;
    ctx.beginPath();
    ctx.moveTo(cx - winW * 0.5, wy);
    ctx.lineTo(cx - winW * 0.5, wy - winH * 0.65);
    ctx.quadraticCurveTo(cx, wy - winH * 1.12, cx + winW * 0.5, wy - winH * 0.65);
    ctx.lineTo(cx + winW * 0.5, wy);
    ctx.closePath();
    ctx.fill();

    // Window mullion
    ctx.strokeStyle = '#120612';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx, wy);
    ctx.lineTo(cx, wy - winH * 0.85);
    ctx.moveTo(cx - winW * 0.5, wy - winH * 0.4);
    ctx.lineTo(cx + winW * 0.5, wy - winH * 0.4);
    ctx.stroke();
  }
  ctx.restore();
}

function drawFloatingSpireIsland(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  bodyFill: string,
  rimColor: string,
  glowColor: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Jagged fractured underside
  ctx.fillStyle = bodyFill;
  ctx.beginPath();
  ctx.moveTo(-48, 0);
  ctx.lineTo(-34, 34);
  ctx.lineTo(-14, 24);
  ctx.lineTo(0, 62);
  ctx.lineTo(18, 28);
  ctx.lineTo(36, 40);
  ctx.lineTo(48, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#09030b';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Mini ruined cathedral tower perched atop the floating shard
  drawGothicSpire(ctx, 0, 2, 54, 118, bodyFill, rimColor, glowColor);
  drawGothicSpire(ctx, -28, 2, 24, 62, bodyFill, rimColor, glowColor);
  drawGothicSpire(ctx, 26, 2, 22, 54, bodyFill, rimColor, glowColor);

  ctx.restore();
}

function drawRoseWindow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  outerColor: string,
  innerColor: string,
  spokeColor: string
): void {
  ctx.save();
  const rg = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius);
  rg.addColorStop(0, innerColor);
  rg.addColorStop(0.55, outerColor);
  rg.addColorStop(1, 'rgba(18, 5, 24, 0.92)');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = spokeColor;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.64, 0, Math.PI * 2);
  ctx.arc(cx, cy, radius * 0.28, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * radius * 0.28, cy + Math.sin(a) * radius * 0.28);
    ctx.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCelestialGear(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  teeth: number,
  fill: string,
  rim: string,
  angle = 0
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  ctx.fillStyle = fill;
  ctx.strokeStyle = rim;
  ctx.lineWidth = 2;

  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.35) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.85) / teeth) * Math.PI * 2;
    const rOut = radius + 11;
    const rIn = radius - 3;
    if (i === 0) ctx.moveTo(Math.cos(a0) * rIn, Math.sin(a0) * rIn);
    ctx.lineTo(Math.cos(a1) * rOut, Math.sin(a1) * rOut);
    ctx.lineTo(Math.cos(a2) * rOut, Math.sin(a2) * rOut);
    ctx.lineTo(Math.cos(a3) * rIn, Math.sin(a3) * rIn);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Inner cutout ring & spokes
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  ctx.strokeStyle = rim;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 7;
  ctx.strokeStyle = fill;
  for (let s = 0; s < 6; s++) {
    const sa = (s / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(sa) * radius * 0.72, Math.sin(sa) * radius * 0.72);
    ctx.stroke();
  }
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = rim;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function buildEclipseRoomCache(roomNum: number): EclipseLayerCache {
  const clamped = Math.max(1, Math.min(5, Math.floor(roomNum || 1)));
  const cached = layerCacheByRoom.get(clamped);
  if (cached) return cached;

  const W = ECLIPSE_TILE_W;
  const H = ECLIPSE_TILE_H;
  const [skyFar, sctx] = makeOffscreen(W, H);
  const [landmark, lctx] = makeOffscreen(W, H);
  const [midArch, mctx] = makeOffscreen(W, H);

  // ==========================================================================
  // LAYER 1: HAND-PAINTED SKY, NEBULA CLOUDS & DISTANT ECLIPSE HORIZON
  // ==========================================================================
  const skyGrad = sctx.createLinearGradient(0, 0, 0, H);
  if (clamped === 1) {
    // Room 1: Crimson Dusk
    skyGrad.addColorStop(0, '#09030b');
    skyGrad.addColorStop(0.32, '#240819');
    skyGrad.addColorStop(0.68, '#4a0d22');
    skyGrad.addColorStop(1, '#1a060f');
  } else if (clamped === 2) {
    // Room 2: Violet Rift-Storm
    skyGrad.addColorStop(0, '#060312');
    skyGrad.addColorStop(0.34, '#1b0b38');
    skyGrad.addColorStop(0.7, '#341357');
    skyGrad.addColorStop(1, '#130724');
  } else if (clamped === 3) {
    // Room 3: Molten Solar Corona
    skyGrad.addColorStop(0, '#0c0506');
    skyGrad.addColorStop(0.34, '#2b0d0a');
    skyGrad.addColorStop(0.68, '#66240c');
    skyGrad.addColorStop(1, '#220b07');
  } else if (clamped === 4) {
    // Room 4: Sanctum of the Twin Moons
    skyGrad.addColorStop(0, '#070414');
    skyGrad.addColorStop(0.35, '#1c0c2c');
    skyGrad.addColorStop(0.72, '#3d1031');
    skyGrad.addColorStop(1, '#15061c');
  } else {
    // Room 5: Total Black-Sun Singularity
    skyGrad.addColorStop(0, '#050106');
    skyGrad.addColorStop(0.32, '#1d030d');
    skyGrad.addColorStop(0.66, '#460813');
    skyGrad.addColorStop(1, '#130207');
  }
  sctx.fillStyle = skyGrad;
  sctx.fillRect(0, 0, W, H);

  // Subtle starfield in upper sky
  for (let i = 0; i < 92; i++) {
    const sx = (i * 157 + clamped * 83) % W;
    const sy = (i * 71 + clamped * 37) % Math.floor(H * 0.56);
    const r = i % 7 === 0 ? 1.8 : 1.05;
    sctx.fillStyle =
      clamped === 3
        ? `rgba(254, 240, 138, ${0.22 + (i % 5) * 0.12})`
        : clamped === 2
        ? `rgba(216, 180, 254, ${0.25 + (i % 5) * 0.12})`
        : `rgba(254, 205, 211, ${0.22 + (i % 5) * 0.12})`;
    sctx.beginPath();
    sctx.arc(sx, sy, r, 0, Math.PI * 2);
    sctx.fill();
  }

  // Painterly banded storm clouds (seamless horizontally across W)
  const cloudPalette =
    clamped === 1
      ? ['rgba(159, 18, 57, 0.24)', 'rgba(251, 113, 133, 0.11)']
      : clamped === 2
      ? ['rgba(109, 40, 217, 0.28)', 'rgba(192, 132, 252, 0.13)']
      : clamped === 3
      ? ['rgba(194, 65, 12, 0.28)', 'rgba(251, 191, 36, 0.14)']
      : clamped === 4
      ? ['rgba(131, 24, 67, 0.24)', 'rgba(244, 114, 182, 0.12)']
      : ['rgba(153, 27, 27, 0.30)', 'rgba(245, 158, 11, 0.15)'];

  for (let band = 0; band < 7; band++) {
    const cy = 95 + band * 68;
    const col = cloudPalette[band % 2];
    for (let cx = -120; cx < W + 240; cx += 220) {
      const rx = 155 + ((band * 47 + cx) % 70);
      const ry = 28 + (band % 3) * 12;
      const g = sctx.createRadialGradient(cx, cy, 10, cx, cy, rx);
      g.addColorStop(0, col);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      sctx.fillStyle = g;
      sctx.beginPath();
      sctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      sctx.fill();
    }
  }

  // Far horizon jagged obsidian mountain ridge (tileable)
  sctx.fillStyle = clamped === 2 ? '#120723' : clamped === 3 ? '#1a0806' : '#14050d';
  sctx.beginPath();
  sctx.moveTo(0, H);
  const ridgePts = 16;
  for (let i = 0; i <= ridgePts; i++) {
    const px = (i / ridgePts) * W;
    const hVar =
      Math.sin((i / ridgePts) * Math.PI * 4 + clamped) * 46 +
      Math.cos((i / ridgePts) * Math.PI * 8 + clamped * 2) * 24;
    sctx.lineTo(px, H * 0.66 - hVar);
  }
  sctx.lineTo(W, H);
  sctx.closePath();
  sctx.fill();

  // ==========================================================================
  // LAYER 2: MAIN LANDMARK STRUCTURES (INK-ETCHED SILHOUETTES & MONUMENTS)
  // ==========================================================================
  if (clamped === 1) {
    // Room 1: Floating Shattered Realm-Spires & Distant Eclipse Viaduct
    drawFloatingSpireIsland(lctx, 210, 265, 0.85, '#1d0917', 'rgba(251, 113, 133, 0.45)', 'rgba(244, 63, 94, 0.42)');
    drawFloatingSpireIsland(lctx, 640, 210, 1.05, '#210a1a', 'rgba(253, 186, 116, 0.5)', 'rgba(245, 158, 11, 0.48)');
    drawFloatingSpireIsland(lctx, 1065, 275, 0.88, '#1a0815', 'rgba(251, 113, 133, 0.42)', 'rgba(225, 29, 72, 0.42)');

    // Distant gothic aqueduct bridge spanning the crimson abyss
    lctx.fillStyle = '#170611';
    lctx.fillRect(0, 470, W, 24);
    for (let x = 0; x < W; x += 160) {
      lctx.fillRect(x, 494, 28, H - 494);
      lctx.beginPath();
      lctx.moveTo(x + 28, 494);
      lctx.quadraticCurveTo(x + 80, 472, x + 132, 494);
      lctx.lineTo(x + 132, 540);
      lctx.quadraticCurveTo(x + 80, 505, x + 28, 540);
      lctx.closePath();
      lctx.fill();
    }
  } else if (clamped === 2) {
    // Room 2: Giant Astral Belfry Towers & Hanging Rift-Chains
    const spireXs = [150, 430, 770, 1080];
    spireXs.forEach((sx, idx) => {
      drawGothicSpire(
        lctx,
        sx,
        H,
        125 + (idx % 2) * 28,
        430 + (idx % 3) * 58,
        '#170a2e',
        'rgba(192, 132, 252, 0.48)',
        'rgba(168, 85, 247, 0.52)'
      );
    });
    // Colossal static engraved zodiac arc behind the spires
    lctx.save();
    lctx.strokeStyle = 'rgba(192, 132, 252, 0.22)';
    lctx.lineWidth = 3;
    lctx.beginPath();
    lctx.arc(W * 0.5, H * 0.42, 250, 0, Math.PI * 2);
    lctx.arc(W * 0.5, H * 0.42, 215, 0, Math.PI * 2);
    lctx.stroke();
    lctx.restore();
  } else if (clamped === 3) {
    // Room 3: Crucible of Fallen Titans — Giant Interlocked Celestial Gears & Obelisks
    drawCelestialGear(lctx, 240, 320, 128, 16, '#230d09', 'rgba(245, 158, 11, 0.45)', 0.15);
    drawCelestialGear(lctx, 430, 420, 88, 12, '#1d0a07', 'rgba(251, 191, 36, 0.42)', 0.4);
    drawCelestialGear(lctx, 980, 290, 140, 18, '#230d09', 'rgba(245, 158, 11, 0.45)', 0.2);
    drawCelestialGear(lctx, 790, 415, 92, 12, '#1a0906', 'rgba(249, 115, 22, 0.42)', 0.55);

    // Tall obsidian forge obelisks
    for (let x = 90; x < W; x += 310) {
      lctx.fillStyle = '#180706';
      lctx.beginPath();
      lctx.moveTo(x - 32, H);
      lctx.lineTo(x - 20, 250);
      lctx.lineTo(x, 195);
      lctx.lineTo(x + 20, 250);
      lctx.lineTo(x + 32, H);
      lctx.closePath();
      lctx.fill();
      lctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
      lctx.lineWidth = 2;
      lctx.stroke();
      // Glowing molten channel down obelisk center
      lctx.strokeStyle = 'rgba(251, 146, 60, 0.55)';
      lctx.lineWidth = 3;
      lctx.beginPath();
      lctx.moveTo(x, 235);
      lctx.lineTo(x, H - 40);
      lctx.stroke();
    }
  } else if (clamped === 4) {
    // Room 4: Sanctum of the Twin Moons — Grand Cathedral Facade & Rose Windows
    for (let x = 160; x < W; x += 320) {
      drawGothicSpire(
        lctx,
        x,
        H,
        142,
        490,
        '#1a0822',
        'rgba(244, 114, 182, 0.46)',
        'rgba(251, 113, 133, 0.52)'
      );
    }
    drawRoseWindow(lctx, 320, 290, 74, 'rgba(225, 29, 72, 0.45)', 'rgba(253, 224, 71, 0.55)', '#290b24');
    drawRoseWindow(lctx, 960, 290, 74, 'rgba(147, 197, 253, 0.42)', 'rgba(244, 114, 182, 0.52)', '#290b24');
  } else {
    // Room 5: THE BLOOD ECLIPSE APEX — Colossal Sword-Monoliths & Orbiting Shattered Spires
    const swordXs = [190, 440, 840, 1090];
    swordXs.forEach((sx, idx) => {
      const topY = 165 + (idx % 2) * 55;
      lctx.save();
      lctx.fillStyle = '#18050b';
      // Giant blade silhouette planted into clouds
      lctx.beginPath();
      lctx.moveTo(sx - 18, H);
      lctx.lineTo(sx - 13, topY + 60);
      lctx.lineTo(sx, topY);
      lctx.lineTo(sx + 13, topY + 60);
      lctx.lineTo(sx + 18, H);
      lctx.closePath();
      lctx.fill();
      lctx.strokeStyle = 'rgba(245, 158, 11, 0.42)';
      lctx.lineWidth = 1.8;
      lctx.stroke();
      // Crossguard
      lctx.fillStyle = '#290a12';
      lctx.fillRect(sx - 46, topY + 88, 92, 12);
      lctx.strokeRect(sx - 46, topY + 88, 92, 12);
      // Glowing crimson fuller rune line
      lctx.strokeStyle = 'rgba(239, 68, 68, 0.55)';
      lctx.lineWidth = 2.5;
      lctx.beginPath();
      lctx.moveTo(sx, topY + 110);
      lctx.lineTo(sx, H - 80);
      lctx.stroke();
      lctx.restore();
    });
    drawFloatingSpireIsland(lctx, 320, 210, 0.72, '#1f060e', 'rgba(251, 191, 36, 0.55)', 'rgba(239, 68, 68, 0.55)');
    drawFloatingSpireIsland(lctx, 960, 225, 0.76, '#1f060e', 'rgba(251, 191, 36, 0.55)', 'rgba(239, 68, 68, 0.55)');
  }

  // ==========================================================================
  // LAYER 3: MIDGROUND COLONNADE & FLYING BUTTRESSES (SEAMLESS 1280px TILE)
  // ==========================================================================
  const pillarFill =
    clamped === 1
      ? '#160610'
      : clamped === 2
      ? '#130726'
      : clamped === 3
      ? '#1a0906'
      : clamped === 4
      ? '#15061d'
      : '#140308';
  const trimStroke =
    clamped === 1
      ? 'rgba(244, 63, 94, 0.32)'
      : clamped === 2
      ? 'rgba(192, 132, 252, 0.34)'
      : clamped === 3
      ? 'rgba(251, 191, 36, 0.38)'
      : clamped === 4
      ? 'rgba(244, 114, 182, 0.34)'
      : 'rgba(245, 158, 11, 0.42)';

  for (let bx = 0; bx < W; bx += 320) {
    // Tall gothic nave column
    mctx.fillStyle = pillarFill;
    mctx.fillRect(bx + 18, 120, 38, H - 120);
    mctx.strokeStyle = trimStroke;
    mctx.lineWidth = 1.6;
    mctx.strokeRect(bx + 18, 120, 38, H - 120);
    drawInkHatch(mctx, bx + 36, 124, 18, H - 128, 8, 0.35);

    // Pointed ribbed gothic arch connecting across bay
    mctx.strokeStyle = pillarFill;
    mctx.lineWidth = 18;
    mctx.beginPath();
    mctx.moveTo(bx + 44, 290);
    mctx.quadraticCurveTo(bx + 160, 120, bx + 276, 290);
    mctx.stroke();

    mctx.strokeStyle = trimStroke;
    mctx.lineWidth = 2;
    mctx.beginPath();
    mctx.moveTo(bx + 44, 290);
    mctx.quadraticCurveTo(bx + 160, 120, bx + 276, 290);
    mctx.stroke();

    // Hanging crown/prism medallion at arch apex
    mctx.fillStyle = trimStroke;
    mctx.beginPath();
    mctx.moveTo(bx + 160, 192);
    mctx.lineTo(bx + 168, 212);
    mctx.lineTo(bx + 160, 232);
    mctx.lineTo(bx + 152, 212);
    mctx.closePath();
    mctx.fill();
  }

  const pack: EclipseLayerCache = { skyFar, landmark, midArch };
  layerCacheByRoom.set(clamped, pack);
  return pack;
}

function drawTiledLayer(
  ctx: CanvasRenderingContext2D,
  img: HTMLCanvasElement,
  camX: number,
  speed: number,
  viewportW: number,
  viewportH: number
): void {
  const scaleY = viewportH / img.height;
  const drawW = Math.round(img.width * scaleY);
  const offset = -(((camX * speed) % drawW) + drawW) % drawW;
  for (let x = offset - drawW; x < viewportW + drawW; x += drawW) {
    ctx.drawImage(img, x, 0, drawW, viewportH);
  }
}

export function drawEclipseParallax(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const cache = buildEclipseRoomCache(roomNum);

  // 1. Far Painted Sky & Ridge
  drawTiledLayer(ctx, cache.skyFar, camX, 0.04, viewportW, viewportH);

  // 2. Live Celestial Focal Landmark per Room
  ctx.save();
  if (roomNum === 1) {
    // Room 1: Giant Blood-Eclipse Crescent Moon
    const mx = viewportW * 0.56 - (camX * 0.02) % 180;
    const my = viewportH * 0.25;
    const halo = ctx.createRadialGradient(mx, my, 46, mx, my, 210);
    halo.addColorStop(0, 'rgba(244, 63, 94, 0.55)');
    halo.addColorStop(0.5, 'rgba(159, 18, 57, 0.22)');
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(mx, my, 210, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fda4af';
    ctx.beginPath();
    ctx.arc(mx, my, 74, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#180511';
    ctx.beginPath();
    ctx.arc(mx + 22, my - 6, 68, 0, Math.PI * 2);
    ctx.fill();
  } else if (roomNum === 2) {
    // Room 2: Slowly Rotating Colossal Astral Astrolabe
    const ax = viewportW * 0.52;
    const ay = viewportH * 0.3;
    ctx.translate(ax, ay);
    const glow = ctx.createRadialGradient(0, 0, 20, 0, 0, 220);
    glow.addColorStop(0, 'rgba(192, 132, 252, 0.34)');
    glow.addColorStop(0.6, 'rgba(109, 40, 217, 0.14)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 220, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(time * 0.08);
    ctx.strokeStyle = 'rgba(216, 180, 254, 0.45)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, 138, 0, Math.PI * 2);
    ctx.arc(0, 0, 114, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 114, Math.sin(a) * 114);
      ctx.lineTo(Math.cos(a) * 144, Math.sin(a) * 144);
      ctx.stroke();
    }
    ctx.rotate(-time * 0.21);
    ctx.strokeStyle = 'rgba(244, 114, 182, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 76, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#0f041e';
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e879f9';
    ctx.stroke();
  } else if (roomNum === 3) {
    // Room 3: Molten Solar Corona Eclipse with Rotating Light Shafts
    const sx = viewportW * 0.5;
    const sy = viewportH * 0.24;
    ctx.translate(sx, sy);
    const cg = ctx.createRadialGradient(0, 0, 48, 0, 0, 260);
    cg.addColorStop(0, 'rgba(254, 240, 138, 0.68)');
    cg.addColorStop(0.35, 'rgba(245, 158, 11, 0.34)');
    cg.addColorStop(0.7, 'rgba(185, 28, 28, 0.14)');
    cg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, 260, 0, Math.PI * 2);
    ctx.fill();

    // Sweeping solar rays
    ctx.rotate(time * 0.05);
    for (let r = 0; r < 10; r++) {
      ctx.rotate((Math.PI * 2) / 10);
      ctx.fillStyle = 'rgba(253, 224, 71, 0.08)';
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(290, -28);
      ctx.lineTo(290, 28);
      ctx.lineTo(0, 14);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#120504';
    ctx.beginPath();
    ctx.arc(0, 0, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3.5;
    ctx.stroke();
  } else if (roomNum === 4) {
    // Room 4: Twin Eclipsed Moons (Blood-Ruby & Pale-Silver)
    const cx = viewportW * 0.5;
    const cy = viewportH * 0.24;
    // Left Blood Moon
    const rHalo = ctx.createRadialGradient(cx - 115, cy + 8, 24, cx - 115, cy + 8, 140);
    rHalo.addColorStop(0, 'rgba(225, 29, 72, 0.55)');
    rHalo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rHalo;
    ctx.beginPath();
    ctx.arc(cx - 115, cy + 8, 140, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.arc(cx - 115, cy + 8, 50, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#19061e';
    ctx.beginPath();
    ctx.arc(cx - 101, cy + 4, 44, 0, Math.PI * 2);
    ctx.fill();

    // Right Silver Moon
    const sHalo = ctx.createRadialGradient(cx + 115, cy - 8, 24, cx + 115, cy - 8, 140);
    sHalo.addColorStop(0, 'rgba(186, 230, 253, 0.5)');
    sHalo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sHalo;
    ctx.beginPath();
    ctx.arc(cx + 115, cy - 8, 140, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.arc(cx + 115, cy - 8, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#19061e';
    ctx.beginPath();
    ctx.arc(cx + 101, cy - 12, 42, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Room 5: TOTAL BLACK-SUN SINGULARITY
    const bx = viewportW * 0.5;
    const by = viewportH * 0.25;
    const pulse = 1 + Math.sin(time * 2.4) * 0.06;
    const sg = ctx.createRadialGradient(bx, by, 68, bx, by, 310 * pulse);
    sg.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
    sg.addColorStop(0.24, 'rgba(239, 68, 68, 0.58)');
    sg.addColorStop(0.55, 'rgba(136, 19, 55, 0.24)');
    sg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(bx, by, 310 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Gravitational lensing halo ring (tilted)
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(Math.sin(time * 0.35) * 0.12 - 0.18);
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 185, 42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 228, 56, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Pitch-black singularity disc with burning golden-crimson rim
    ctx.fillStyle = '#040105';
    ctx.beginPath();
    ctx.arc(bx, by, 76, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(bx, by, 81, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // 3. Landmark Layer (Ink-etched Spires, Gears, Cathedrals, Sword-Monoliths)
  drawTiledLayer(ctx, cache.landmark, camX, 0.14, viewportW, viewportH);

  // Mid atmospheric mist separating landmark & midground
  const mistGrad = ctx.createLinearGradient(0, viewportH * 0.42, 0, viewportH);
  const mistCol =
    roomNum === 2
      ? 'rgba(88, 28, 135, 0.22)'
      : roomNum === 3
      ? 'rgba(154, 52, 18, 0.22)'
      : roomNum === 4
      ? 'rgba(131, 24, 67, 0.2)'
      : 'rgba(127, 29, 29, 0.24)';
  mistGrad.addColorStop(0, 'rgba(0,0,0,0)');
  mistGrad.addColorStop(0.55, mistCol);
  mistGrad.addColorStop(1, 'rgba(10, 3, 12, 0.52)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, viewportH * 0.42, viewportW, viewportH * 0.58);

  // 4. Midground Ribbed Colonnade
  drawTiledLayer(ctx, cache.midArch, camX, 0.28, viewportW, viewportH);

  // 5. Cheap Live Atmospheric Motes (Crimson Ash / Astral Sparks / Solar Embers)
  ctx.save();
  const moteCount = roomNum === 5 ? 34 : 24;
  for (let i = 0; i < moteCount; i++) {
    const speedX = 14 + (i % 5) * 9;
    const speedY = 18 + (i % 4) * 11;
    const mx = ((i * 193 - time * speedX - camX * 0.4) % viewportW + viewportW) % viewportW;
    const my = ((i * 97 - time * speedY) % viewportH + viewportH) % viewportH;
    const sz = i % 4 === 0 ? 3 : 2;
    ctx.fillStyle =
      roomNum === 2
        ? i % 2 === 0
          ? 'rgba(216, 180, 254, 0.65)'
          : 'rgba(244, 114, 182, 0.55)'
        : roomNum === 3
        ? i % 2 === 0
          ? 'rgba(253, 224, 71, 0.72)'
          : 'rgba(251, 146, 60, 0.62)'
        : roomNum === 4
        ? i % 2 === 0
          ? 'rgba(251, 113, 133, 0.65)'
          : 'rgba(186, 230, 253, 0.65)'
        : i % 2 === 0
        ? 'rgba(253, 224, 71, 0.72)'
        : 'rgba(244, 63, 94, 0.72)';
    ctx.fillRect(mx, my, sz, sz);
  }
  ctx.restore();
}

export function drawEclipseArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const worldW = stage.worldWidth;
  const worldH = stage.worldHeight;
  const floorY = stage.floorY;

  const accentColor =
    roomNum === 1
      ? '#f43f5e'
      : roomNum === 2
      ? '#c084fc'
      : roomNum === 3
      ? '#f59e0b'
      : roomNum === 4
      ? '#f472b6'
      : '#fde047';
  const secondaryGlow =
    roomNum === 1
      ? 'rgba(244, 63, 94, 0.24)'
      : roomNum === 2
      ? 'rgba(168, 85, 247, 0.26)'
      : roomNum === 3
      ? 'rgba(245, 158, 11, 0.26)'
      : roomNum === 4
      ? 'rgba(56, 189, 248, 0.24)'
      : 'rgba(239, 68, 68, 0.28)';

  ctx.save();

  // ==========================================================================
  // A. UPPER SKY-CANOPY LAYER ARCHITECTURE (y: 0 .. floorY - 460)
  // Vaulted celestial cathedral ribbing & suspended room-unique overhead relics!
  // ==========================================================================
  const canopyBottomY = Math.max(220, floorY - 520);
  const canopyShade = ctx.createLinearGradient(0, 0, 0, canopyBottomY);
  canopyShade.addColorStop(0, 'rgba(6, 1, 10, 0.88)');
  canopyShade.addColorStop(0.55, 'rgba(18, 5, 22, 0.42)');
  canopyShade.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = canopyShade;
  ctx.fillRect(0, 0, worldW, canopyBottomY);

  // Ribbed gothic sky-vault arches spanning overhead across the entire upper layer
  for (let vx = 0; vx < worldW; vx += 380) {
    ctx.strokeStyle = 'rgba(22, 7, 24, 0.85)';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(vx, 0);
    ctx.quadraticCurveTo(vx + 190, 210, vx + 380, 0);
    ctx.stroke();

    ctx.strokeStyle = secondaryGlow;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(vx, 6);
    ctx.quadraticCurveTo(vx + 190, 216, vx + 380, 6);
    ctx.stroke();

    // Hanging gilded crown-lantern / astrolabe chandelier descending into the Upper Sky Layer
    const lx = vx + 190;
    const sway = Math.sin(time * 1.4 + vx * 0.01) * 5;
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx, 96);
    ctx.lineTo(lx + sway, 185);
    ctx.stroke();

    const orbGlow = ctx.createRadialGradient(lx + sway, 196, 3, lx + sway, 196, 36);
    orbGlow.addColorStop(0, 'rgba(254, 240, 138, 0.75)');
    orbGlow.addColorStop(0.45, secondaryGlow);
    orbGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = orbGlow;
    ctx.beginPath();
    ctx.arc(lx + sway, 196, 36, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.moveTo(lx + sway, 184);
    ctx.lineTo(lx + sway + 8, 196);
    ctx.lineTo(lx + sway, 208);
    ctx.lineTo(lx + sway - 8, 196);
    ctx.closePath();
    ctx.fill();
  }

  // ==========================================================================
  // B. LOWER ABYSSAL UNDER-LAYER ARCHITECTURE (y: floorY .. worldH)
  // Deep subterranean vaulted catacombs, pulsing chasm energy vents & chained obelisks!
  // ==========================================================================
  if (worldH > floorY + 260) {
    const subH = worldH - floorY;
    const subBg = ctx.createLinearGradient(0, floorY, 0, worldH);
    subBg.addColorStop(0, '#0a020c');
    subBg.addColorStop(0.58, roomNum === 2 ? '#15072c' : roomNum === 3 ? '#1f0906' : '#180411');
    subBg.addColorStop(1, roomNum === 3 ? '#451207' : roomNum === 4 ? '#152542' : '#3a0616');
    ctx.fillStyle = subBg;
    ctx.fillRect(0, floorY, worldW, subH);

    // Subterranean vaulted catacomb colonnade & glowing abyssal fissure vents
    for (let cx = 120; cx < worldW - 80; cx += 300) {
      // Deep gothic crypt arch recess
      ctx.fillStyle = 'rgba(5, 1, 9, 0.72)';
      ctx.beginPath();
      ctx.moveTo(cx - 88, worldH);
      ctx.lineTo(cx - 88, floorY + 115);
      ctx.quadraticCurveTo(cx, floorY + 26, cx + 88, floorY + 115);
      ctx.lineTo(cx + 88, worldH);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = secondaryGlow;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Pulsing vertical abyssal energy rift fissure inside the crypt alcove
      const pulse = 0.55 + Math.sin(time * 2.8 + cx * 0.02) * 0.35;
      const riftGrad = ctx.createLinearGradient(cx, floorY + 95, cx, worldH);
      riftGrad.addColorStop(0, 'rgba(0,0,0,0)');
      riftGrad.addColorStop(0.5, secondaryGlow);
      riftGrad.addColorStop(1, accentColor);
      ctx.save();
      ctx.globalAlpha = pulse * 0.55;
      ctx.fillStyle = riftGrad;
      ctx.fillRect(cx - 10, floorY + 95, 20, subH - 95);
      ctx.restore();

      // Hanging subterranean rune-chain from ceiling underside
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.32)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(cx - 48, floorY + 22);
      ctx.lineTo(cx - 48, floorY + 132);
      ctx.moveTo(cx + 48, floorY + 22);
      ctx.lineTo(cx + 48, floorY + 118);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Glowing chasm mist rising from the very bottom of the subterranean well
    const abyssMist = ctx.createLinearGradient(0, worldH - 170, 0, worldH);
    abyssMist.addColorStop(0, 'rgba(0, 0, 0, 0)');
    abyssMist.addColorStop(1, secondaryGlow);
    ctx.fillStyle = abyssMist;
    ctx.fillRect(0, worldH - 170, worldW, 170);
  }

  // ==========================================================================
  // C. MID ARENA LAYER ROOM-UNIQUE SET-PIECES (y: floorY - 560 .. floorY)
  // ==========================================================================
  const floorGlow = ctx.createLinearGradient(0, floorY - 220, 0, floorY + 20);
  floorGlow.addColorStop(0, 'rgba(0,0,0,0)');
  floorGlow.addColorStop(1, secondaryGlow);
  ctx.fillStyle = floorGlow;
  ctx.fillRect(0, floorY - 220, worldW, 240);

  if (roomNum === 1) {
    // Room 1: Hall of Shattered Crowns — Fallen-Kingdom Tattered Banners & Obsidian Triumphal Columns
    for (let x = 260; x < worldW - 220; x += 480) {
      ctx.fillStyle = 'rgba(24, 8, 18, 0.82)';
      ctx.fillRect(x - 18, floorY - 560, 36, 560);
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 18, floorY - 560, 36, 560);

      const sway = Math.sin(time * 1.9 + x * 0.01) * 7;
      ctx.fillStyle = x % 960 === 260 ? 'rgba(159, 18, 57, 0.75)' : 'rgba(120, 53, 15, 0.72)';
      ctx.beginPath();
      ctx.moveTo(x - 24, floorY - 460);
      ctx.lineTo(x + 24, floorY - 460);
      ctx.lineTo(x + 20 + sway, floorY - 290);
      ctx.lineTo(x + sway * 0.6, floorY - 320);
      ctx.lineTo(x - 20 + sway, floorY - 285);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(x - 10 + sway * 0.3, floorY - 395);
      ctx.lineTo(x - 12 + sway * 0.3, floorY - 412);
      ctx.lineTo(x - 4 + sway * 0.3, floorY - 404);
      ctx.lineTo(x + sway * 0.3, floorY - 417);
      ctx.lineTo(x + 4 + sway * 0.3, floorY - 404);
      ctx.lineTo(x + 12 + sway * 0.3, floorY - 412);
      ctx.lineTo(x + 10 + sway * 0.3, floorY - 395);
      ctx.closePath();
      ctx.fill();
    }
  } else if (roomNum === 2) {
    // Room 2: Astral Bell-Spire — Suspended Giant Cracked Cathedral Bells & Rift Pendulums
    for (let x = 320; x < worldW - 260; x += 520) {
      const swing = Math.sin(time * 1.25 + x * 0.013) * 0.08;
      ctx.save();
      ctx.translate(x, floorY - 620);
      ctx.rotate(swing);
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.45)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 155);
      ctx.stroke();

      ctx.fillStyle = 'rgba(46, 16, 101, 0.85)';
      ctx.strokeStyle = 'rgba(216, 180, 254, 0.55)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-22, 155);
      ctx.quadraticCurveTo(-36, 215, -52, 238);
      ctx.lineTo(52, 238);
      ctx.quadraticCurveTo(36, 215, 22, 155);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#e879f9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(4, 172);
      ctx.lineTo(-7, 200);
      ctx.lineTo(9, 222);
      ctx.lineTo(2, 236);
      ctx.stroke();
      ctx.restore();
    }
  } else if (roomNum === 3) {
    // Room 3: Crucible of Fallen Titans — Towering Solar-Furnace Obelisks & Molten-Gold Chains
    for (let x = 300; x < worldW - 240; x += 540) {
      ctx.fillStyle = 'rgba(28, 10, 7, 0.85)';
      ctx.beginPath();
      ctx.moveTo(x - 32, floorY);
      ctx.lineTo(x - 20, floorY - 540);
      ctx.lineTo(x, floorY - 585);
      ctx.lineTo(x + 20, floorY - 540);
      ctx.lineTo(x + 32, floorY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.42)';
      ctx.lineWidth = 2;
      ctx.stroke();

      const pulse = 0.72 + Math.sin(time * 3.2 + x) * 0.25;
      const bg = ctx.createRadialGradient(x, floorY - 555, 4, x, floorY - 555, 58);
      bg.addColorStop(0, `rgba(254, 240, 138, ${0.75 * pulse})`);
      bg.addColorStop(0.5, `rgba(245, 158, 11, ${0.32 * pulse})`);
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(x, floorY - 555, 58, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (roomNum === 4) {
    // Room 4: Sanctum of the Twin Moons — Towering Stained-Glass Rose Windows & Prism Moonbeams
    for (let x = 420; x < worldW - 360; x += 680) {
      const isLeft = ((x / 680) | 0) % 2 === 0;
      const beamGrad = ctx.createLinearGradient(x - 60, floorY - 560, x + 110, floorY);
      beamGrad.addColorStop(0, isLeft ? 'rgba(244, 63, 94, 0.16)' : 'rgba(186, 230, 253, 0.16)');
      beamGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(x - 68, floorY - 540);
      ctx.lineTo(x + 68, floorY - 540);
      ctx.lineTo(x + 210, floorY);
      ctx.lineTo(x - 10, floorY);
      ctx.closePath();
      ctx.fill();

      drawRoseWindow(
        ctx,
        x,
        floorY - 450,
        84,
        isLeft ? 'rgba(225, 29, 72, 0.42)' : 'rgba(56, 189, 248, 0.36)',
        'rgba(254, 240, 138, 0.48)',
        '#3b0f2e'
      );
    }
  } else {
    // Room 5: THE BLOOD ECLIPSE APEX — Draculor's Grand Eclipse Prism Throne & Orbiting Crown Relics
    const throneX = Math.round(worldW * 0.5);
    const throneY = floorY;

    const aura = ctx.createRadialGradient(throneX, throneY - 270, 20, throneX, throneY - 270, 360);
    aura.addColorStop(0, 'rgba(239, 68, 68, 0.28)');
    aura.addColorStop(0.55, 'rgba(245, 158, 11, 0.12)');
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(throneX, throneY - 270, 360, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(throneX, throneY - 290);
    ctx.rotate(time * 0.14);
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.32)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 188, 0, Math.PI * 2);
    ctx.arc(0, 0, 158, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 158, Math.sin(a) * 158);
      ctx.lineTo(Math.cos(a) * 202, Math.sin(a) * 202);
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = 'rgba(24, 5, 12, 0.9)';
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(throneX - 88, throneY);
    ctx.lineTo(throneX - 72, throneY - 295);
    ctx.lineTo(throneX - 36, throneY - 365);
    ctx.lineTo(throneX, throneY - 435);
    ctx.lineTo(throneX + 36, throneY - 365);
    ctx.lineTo(throneX + 72, throneY - 295);
    ctx.lineTo(throneX + 88, throneY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    for (const ox of [throneX - 720, throneX + 720]) {
      ctx.fillStyle = 'rgba(20, 4, 10, 0.88)';
      ctx.beginPath();
      ctx.moveTo(ox - 28, floorY);
      ctx.lineTo(ox - 18, floorY - 480);
      ctx.lineTo(ox, floorY - 540);
      ctx.lineTo(ox + 18, floorY - 480);
      ctx.lineTo(ox + 28, floorY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  ctx.restore();
}

/**
 * NEAR-FOREGROUND 1.18x PARALLAX DEPTH LAYER (Drawn ON TOP of world entities/tiles in screen space!)
 * Keeps the central combat lane 100% crisp and clear while adding dramatic Symphony-of-the-Night
 * depth framing: overhanging obsidian vault ribs at the extreme top edge, jagged abyssal shard tips
 * along the extreme bottom margin, and drifting foreground astral prism motes!
 */
export function drawEclipseForeground(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const rimCol =
    roomNum === 1
      ? 'rgba(244, 63, 94, 0.42)'
      : roomNum === 2
      ? 'rgba(192, 132, 252, 0.45)'
      : roomNum === 3
      ? 'rgba(251, 191, 36, 0.45)'
      : roomNum === 4
      ? 'rgba(244, 114, 182, 0.42)'
      : 'rgba(253, 224, 71, 0.5)';

  ctx.save();
  ctx.translate(0, frontLayerShiftY());

  // Vault spikes and finials are stuck to the world (parallax 1).
  const topSpan = 460;
  const topOffset = -(((frontScroll(1.18) % topSpan) + topSpan) % topSpan);
  ctx.fillStyle = 'rgba(7, 2, 10, 0.76)';
  ctx.strokeStyle = rimCol;
  ctx.lineWidth = 1.6;
  for (let x = topOffset - topSpan; x < viewportW + topSpan; x += topSpan) {
    ctx.save();
    ctx.globalAlpha *= frontOcclusionAlpha(
      frontTileSlot(FRONT_SLOT.eclipse, Math.floor((frontScroll(1.18) - x) / topSpan)),
      x,
      0,
      topSpan,
      58,
    );
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + topSpan, 0);
    ctx.lineTo(x + topSpan, 14);
    ctx.quadraticCurveTo(x + topSpan * 0.72, 20, x + topSpan * 0.54, 48);
    ctx.lineTo(x + topSpan * 0.5, 58);
    ctx.lineTo(x + topSpan * 0.46, 48);
    ctx.quadraticCurveTo(x + topSpan * 0.28, 20, x, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 2. Bottom Foreground Silhouette Obsidian Finials (1.22x Foreground Parallax, bottom 0..38px only)
  const botSpan = 520;
  const botOffset = -(((frontScroll(1.22) % botSpan) + botSpan) % botSpan);
  ctx.fillStyle = 'rgba(6, 1, 9, 0.72)';
  for (let x = botOffset - botSpan; x < viewportW + botSpan; x += botSpan) {
    ctx.save();
    ctx.globalAlpha *= frontOcclusionAlpha(
      frontTileSlot(FRONT_SLOT.eclipse + 16, Math.floor((frontScroll(1.22) - x) / botSpan)),
      x,
      viewportH - 34,
      128,
      34,
    );
    ctx.beginPath();
    ctx.moveTo(x, viewportH);
    ctx.lineTo(x + 36, viewportH - 34);
    ctx.lineTo(x + 74, viewportH - 12);
    ctx.lineTo(x + 128, viewportH);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = rimCol;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }

  ctx.translate(0, -frontLayerShiftY());
  for (let i = 0; i < 10; i++) {
    const px = (((i * 239 - frontScroll(1.28) - time * (26 + (i % 3) * 14)) % viewportW) + viewportW) % viewportW;
    const py =
      i % 2 === 0
        ? 22 + ((i * 41) % 72) + Math.sin(time * 2.1 + i) * 6
        : viewportH - 22 - ((i * 37) % 68) + Math.cos(time * 1.8 + i) * 6;
    ctx.fillStyle = rimCol;
    ctx.beginPath();
    ctx.moveTo(px, py - 5);
    ctx.lineTo(px + 3.5, py);
    ctx.lineTo(px, py + 5);
    ctx.lineTo(px - 3.5, py);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}
