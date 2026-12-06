import { FRONT_SLOT, frontOcclusionAlpha, frontTileSlot } from './frontOcclusion';
import { StageDef } from './types';

// ============================================================================
// THE MUSHROOM KINGDOM — BESPOKE 5-STAGE MULTI-LAYER PARALLAX, WORLD
// ARCHITECTURE (UPPER CANOPY VAULT + MAIN REALM + 2-TIER ROOT UNDERWORLD)
// AND NEAR-FOREGROUND SILHOUETTE FRAMING
//   Stage 1: Bioluminescent Sporewood       (Emerald-Teal Hollow Mother-Trees & Fairy Rings)
//   Stage 2: Bouncing Cap Spire             (Indigo-Azure Helical Toadstool Towers & Dew Falls)
//   Stage 3: Sunken Spore Chasm             (Chartreuse-Amber Biolume Canyon & Hanging Root-Webs)
//   Stage 4: Royal Amanita Court            (Magenta-Crimson Spotted Palace Domes & Velvet Banners)
//   Stage 5: Throne of the Mycelium Sovereign (Cosmic Emerald-Magenta World-Root Cathedral)
// ============================================================================

interface MushroomStagePalette {
  skyTop: string;
  skyMid: string;
  skyBot: string;
  moonCore: string;
  moonHalo: string;
  farSil: string;
  midSil: string;
  stalkFill: string;
  capFill: string;
  capSpot: string;
  glowA: string;
  glowB: string;
  rootDark: string;
  rootAbyss: string;
  rootVein: string;
  fogColor: string;
}

const STAGE_PALETTES: Record<number, MushroomStagePalette> = {
  1: {
    skyTop: '#031315',
    skyMid: '#0a2d2b',
    skyBot: '#155046',
    moonCore: '#d1fae5',
    moonHalo: 'rgba(52, 211, 153, 0.38)',
    farSil: '#082020',
    midSil: '#0e3531',
    stalkFill: '#183f39',
    capFill: '#0f6655',
    capSpot: '#6ee7b7',
    glowA: '#34d399',
    glowB: '#2dd4bf',
    rootDark: '#071b1a',
    rootAbyss: '#030c0c',
    rootVein: '#34d399',
    fogColor: 'rgba(52, 211, 153, 0.16)',
  },
  2: {
    skyTop: '#06081d',
    skyMid: '#131d47',
    skyBot: '#1f3b76',
    moonCore: '#e0e7ff',
    moonHalo: 'rgba(129, 140, 248, 0.44)',
    farSil: '#0e1536',
    midSil: '#182654',
    stalkFill: '#213166',
    capFill: '#1d4ed8',
    capSpot: '#bae6fd',
    glowA: '#38bdf8',
    glowB: '#a78bfa',
    rootDark: '#0a1029',
    rootAbyss: '#040716',
    rootVein: '#38bdf8',
    fogColor: 'rgba(56, 189, 248, 0.16)',
  },
  3: {
    skyTop: '#061408',
    skyMid: '#122f14',
    skyBot: '#254d1d',
    moonCore: '#ecfccb',
    moonHalo: 'rgba(163, 230, 53, 0.38)',
    farSil: '#0c2110',
    midSil: '#163318',
    stalkFill: '#224520',
    capFill: '#4d7c0f',
    capSpot: '#d9f99d',
    glowA: '#a3e635',
    glowB: '#fbbf24',
    rootDark: '#09180a',
    rootAbyss: '#040b04',
    rootVein: '#a3e635',
    fogColor: 'rgba(163, 230, 53, 0.16)',
  },
  4: {
    skyTop: '#160521',
    skyMid: '#370c4a',
    skyBot: '#61144b',
    moonCore: '#fce7f3',
    moonHalo: 'rgba(244, 114, 182, 0.44)',
    farSil: '#230833',
    midSil: '#360d47',
    stalkFill: '#4b1749',
    capFill: '#be123c',
    capSpot: '#fbcfe8',
    glowA: '#f472b6',
    glowB: '#fde047',
    rootDark: '#190622',
    rootAbyss: '#0b0210',
    rootVein: '#f472b6',
    fogColor: 'rgba(244, 114, 182, 0.16)',
  },
  5: {
    skyTop: '#041317',
    skyMid: '#1d0f3a',
    skyBot: '#4a103d',
    moonCore: '#a7f3d0',
    moonHalo: 'rgba(236, 72, 153, 0.48)',
    farSil: '#10152b',
    midSil: '#1f143b',
    stalkFill: '#2c1b47',
    capFill: '#9d174d',
    capSpot: '#6ee7b7',
    glowA: '#34d399',
    glowB: '#ec4899',
    rootDark: '#0b0c1e',
    rootAbyss: '#04050d',
    rootVein: '#34d399',
    fogColor: 'rgba(52, 211, 153, 0.18)',
  },
};

function getPal(roomNum: number): MushroomStagePalette {
  return STAGE_PALETTES[Math.max(1, Math.min(5, roomNum))] ?? STAGE_PALETTES[1];
}

function drawGiantSilMushroom(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  stalkW: number,
  stalkH: number,
  capW: number,
  capH: number,
  stalkCol: string,
  capCol: string,
  spotCol: string,
  glowCol: string,
  alpha = 1
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  // Curved fibrous stalk with flared root base
  ctx.fillStyle = stalkCol;
  ctx.beginPath();
  ctx.moveTo(cx - stalkW * 0.72, baseY);
  ctx.quadraticCurveTo(cx - stalkW * 0.34, baseY - stalkH * 0.55, cx - stalkW * 0.36, baseY - stalkH);
  ctx.lineTo(cx + stalkW * 0.36, baseY - stalkH);
  ctx.quadraticCurveTo(cx + stalkW * 0.34, baseY - stalkH * 0.55, cx + stalkW * 0.72, baseY);
  ctx.closePath();
  ctx.fill();

  // Bioluminescent gill-lantern aura beneath the cap
  const capY = baseY - stalkH;
  const gGrad = ctx.createRadialGradient(cx, capY + 6, 4, cx, capY + 10, capW * 0.72);
  gGrad.addColorStop(0, glowCol);
  gGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = alpha * 0.36;
  ctx.fillStyle = gGrad;
  ctx.beginPath();
  ctx.ellipse(cx, capY + 10, capW * 0.72, capH * 0.62, 0, 0, Math.PI * 2);
  ctx.fill();

  // Domed pleated cap
  ctx.globalAlpha = alpha;
  ctx.fillStyle = capCol;
  ctx.beginPath();
  ctx.moveTo(cx - capW * 0.52, capY + 5);
  ctx.bezierCurveTo(cx - capW * 0.54, capY - capH * 1.18, cx + capW * 0.54, capY - capH * 1.18, cx + capW * 0.52, capY + 5);
  ctx.quadraticCurveTo(cx, capY + capH * 0.24, cx - capW * 0.52, capY + 5);
  ctx.closePath();
  ctx.fill();

  // Glowing spots on cap
  ctx.fillStyle = spotCol;
  ctx.globalAlpha = alpha * 0.68;
  const spots = [
    [-0.27, -0.34, 0.085],
    [0.02, -0.6, 0.105],
    [0.26, -0.31, 0.08],
    [-0.11, -0.22, 0.062],
    [0.15, -0.49, 0.058],
  ];
  for (const [ox, oy, r] of spots) {
    ctx.beginPath();
    ctx.ellipse(cx + ox * capW, capY + oy * capH, r * capW, r * capH * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawMushroomParallax(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const pal = getPal(roomNum);

  // 1. Rich Multi-Stop Bioluminescent Sky Gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, viewportH);
  skyGrad.addColorStop(0, pal.skyTop);
  skyGrad.addColorStop(0.55, pal.skyMid);
  skyGrad.addColorStop(1, pal.skyBot);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewportW, viewportH);

  // 2. Celestial Focal Moon & Spore-Aurora Ribbons
  const focalX = viewportW * (roomNum === 5 ? 0.5 : 0.72) - ((camX * 0.04) % (viewportW * 0.4));
  const focalY = viewportH * (roomNum === 2 ? 0.18 : 0.22);
  const haloR = roomNum === 5 ? 260 : 175;
  const mHalo = ctx.createRadialGradient(focalX, focalY, 18, focalX, focalY, haloR);
  mHalo.addColorStop(0, pal.moonHalo);
  mHalo.addColorStop(0.55, pal.fogColor);
  mHalo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = mHalo;
  ctx.beginPath();
  ctx.arc(focalX, focalY, haloR, 0, Math.PI * 2);
  ctx.fill();

  // Flowing Bioluminescent Spore-Aurora ribbons in upper sky
  if (roomNum === 1 || roomNum === 2 || roomNum === 5) {
    ctx.save();
    for (let r = 0; r < 3; r++) {
      ctx.strokeStyle = r % 2 === 0 ? pal.glowA : pal.glowB;
      ctx.globalAlpha = roomNum === 5 ? 0.26 : 0.16;
      ctx.lineWidth = 26 - r * 6;
      ctx.beginPath();
      for (let x = 0; x <= viewportW + 80; x += 60) {
        const y = 78 + r * 42 + Math.sin(x * 0.005 + time * 0.65 + r * 1.5) * 32;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // Luminous Moon Disk
  ctx.save();
  ctx.fillStyle = pal.moonCore;
  ctx.beginPath();
  ctx.arc(focalX, focalY, roomNum === 5 ? 60 : 42, 0, Math.PI * 2);
  ctx.fill();
  if (roomNum === 2) {
    ctx.fillStyle = pal.skyTop;
    ctx.beginPath();
    ctx.arc(focalX + 16, focalY - 6, 36, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Twinkling Canopy Stars & Drifting Sky-Medusa Silhouettes (0.08x)
  ctx.save();
  for (let i = 0; i < 46; i++) {
    const sx = ((i * 197 + 43) % (viewportW + 120)) - ((camX * 0.03) % 120);
    const sy = ((i * 89 + 29) % (viewportH * 0.56));
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(time * (1.2 + (i % 4) * 0.4) + i));
    ctx.globalAlpha = tw * 0.78;
    ctx.fillStyle = i % 3 === 0 ? pal.glowA : i % 3 === 1 ? pal.glowB : '#ffffff';
    ctx.beginPath();
    ctx.arc(sx, sy, i % 5 === 0 ? 2.5 : 1.3, 0, Math.PI * 2);
    ctx.fill();
  }
  // Distant drifting glowing sky-medusa mushrooms in the upper air
  for (let j = 0; j < 4; j++) {
    const jx = (((j * 370 + time * 11 - camX * 0.1) % (viewportW + 200)) + (viewportW + 200)) % (viewportW + 200) - 100;
    const jy = 120 + (j % 3) * 70 + Math.sin(time * 1.4 + j * 1.8) * 18;
    ctx.globalAlpha = 0.24;
    ctx.fillStyle = j % 2 === 0 ? pal.glowA : pal.glowB;
    ctx.beginPath();
    ctx.arc(jx, jy, 24 + (j % 2) * 10, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = pal.glowA;
    ctx.lineWidth = 1.5;
    for (let t = -1; t <= 1; t++) {
      ctx.beginPath();
      ctx.moveTo(jx + t * 8, jy);
      ctx.quadraticCurveTo(jx + t * 12 + Math.sin(time * 2 + j) * 6, jy + 22, jx + t * 9, jy + 44);
      ctx.stroke();
    }
  }
  ctx.restore();

  // 3. Far Parallax Layer (0.14x): Stage-Distinct Mega-Fungal Horizons
  const farSpan = 340;
  const farOffset = -((camX * 0.14) % farSpan);
  for (let gx = farOffset - farSpan; gx < viewportW + farSpan; gx += farSpan) {
    const idx = Math.abs(Math.round((gx + camX * 0.14) / farSpan));
    const hVar = 220 + (idx % 3) * 75;
    if (roomNum === 3) {
      // Sunken Spore Chasm: Towering bioluminescent canyon cliffs + clinging shelf-fungi brackets!
      ctx.fillStyle = pal.farSil;
      ctx.beginPath();
      ctx.moveTo(gx, viewportH);
      ctx.lineTo(gx + 32, viewportH - hVar - 150);
      ctx.lineTo(gx + 145, viewportH - hVar - 95);
      ctx.lineTo(gx + 215, viewportH - hVar - 175);
      ctx.lineTo(gx + 310, viewportH - hVar - 75);
      ctx.lineTo(gx + farSpan, viewportH);
      ctx.closePath();
      ctx.fill();
      // Hanging glowing chasm web-cables between far cliffs
      ctx.strokeStyle = pal.glowA;
      ctx.globalAlpha = 0.18;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(gx + 32, viewportH - hVar - 105);
      ctx.quadraticCurveTo(gx + 170, viewportH - hVar - 20, gx + 310, viewportH - hVar - 70);
      ctx.stroke();
      ctx.globalAlpha = 1;
      drawGiantSilMushroom(ctx, gx + 125, viewportH - 35, 24, 155 + (idx % 2) * 55, 138, 56, pal.farSil, pal.midSil, pal.glowA, pal.glowA, 0.8);
    } else if (roomNum === 4) {
      // Royal Amanita Court: Grand crimson spotted gothic-fungal cathedral domes!
      drawGiantSilMushroom(ctx, gx + 150, viewportH + 10, 62, hVar + 125, 265, 135, pal.farSil, pal.midSil, pal.capSpot, pal.glowA, 0.88);
    } else if (roomNum === 2) {
      // Bouncing Cap Spire: Ultra-tall stacked helical azure toadstool towers!
      drawGiantSilMushroom(ctx, gx + 135, viewportH + 10, 26, hVar + 190, 152, 58, pal.farSil, pal.midSil, pal.glowA, pal.glowA, 0.84);
      drawGiantSilMushroom(ctx, gx + 245, viewportH + 10, 18, hVar + 85, 112, 44, pal.farSil, pal.midSil, pal.glowB, pal.glowB, 0.74);
    } else {
      // Sporewood & Heartroot: Broad ancient World-Tree Mother-Toadstools
      drawGiantSilMushroom(ctx, gx + 165, viewportH + 12, 52, hVar + 105, 240, 98, pal.farSil, pal.midSil, pal.capSpot, pal.glowA, 0.86);
    }
  }

  // 4. Mid Parallax Layer (0.30x): Detailed Glowing Toadstools, Cascading Dew-Falls & Hollow Arches
  const midSpan = 280;
  const midOffset = -((camX * 0.3) % midSpan);
  for (let gx = midOffset - midSpan; gx < viewportW + midSpan; gx += midSpan) {
    const idx = Math.abs(Math.round((gx + camX * 0.3) / midSpan));
    const sh = 148 + (idx % 4) * 52;
    drawGiantSilMushroom(
      ctx,
      gx + 125,
      viewportH + 15,
      32 + (idx % 2) * 10,
      sh,
      155 + (idx % 3) * 34,
      62 + (idx % 2) * 18,
      pal.stalkFill,
      pal.capFill,
      pal.capSpot,
      idx % 2 === 0 ? pal.glowA : pal.glowB,
      0.74
    );
    // Stage 2 luminous cascading dew-waterfalls streaming down from spire caps!
    if (roomNum === 2 && idx % 2 === 0) {
      ctx.save();
      const fallGrad = ctx.createLinearGradient(0, viewportH - sh, 0, viewportH);
      fallGrad.addColorStop(0, 'rgba(56, 189, 248, 0.48)');
      fallGrad.addColorStop(0.7, 'rgba(129, 140, 248, 0.22)');
      fallGrad.addColorStop(1, 'rgba(56, 189, 248, 0.02)');
      ctx.fillStyle = fallGrad;
      ctx.fillRect(gx + 164, viewportH - sh + 8, 14, sh);
      ctx.restore();
    }
  }

  // 5. Drifting Bioluminescent Spores & Rising Firefly Motes
  ctx.save();
  for (let i = 0; i < 38; i++) {
    const speed = 14 + (i % 5) * 6;
    const x = (((i * 151 + time * speed * (i % 2 === 0 ? 1 : -0.7)) - camX * 0.42) % (viewportW + 80) + (viewportW + 80)) % (viewportW + 80) - 40;
    const y = (((i * 97 - time * (10 + (i % 4) * 5)) % viewportH) + viewportH) % viewportH;
    const pulse = 0.4 + 0.6 * Math.sin(time * 2.8 + i * 1.1);
    ctx.globalAlpha = pulse * 0.82;
    ctx.fillStyle = i % 2 === 0 ? pal.glowA : pal.glowB;
    ctx.beginPath();
    ctx.arc(x, y, 2.2 + (i % 3) * 1.15, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawMushroomArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const pal = getPal(roomNum);
  const worldW = stage.worldWidth;
  const worldH = stage.worldHeight;
  const floorY = stage.floorY;

  ctx.save();

  // === A. 2-TIER DEEP SUBTERRANEAN MYCELIUM ROOT-UNDERWORLD (below floorY) ===
  const subGrad = ctx.createLinearGradient(0, floorY, 0, worldH);
  subGrad.addColorStop(0, pal.rootDark);
  subGrad.addColorStop(0.45, pal.rootAbyss);
  subGrad.addColorStop(1, '#020406');
  ctx.fillStyle = subGrad;
  ctx.fillRect(0, floorY, worldW, worldH - floorY);

  // Upper Root-Labyrinth Arches + Deep Sub-Cavern World-Root Cathedrals
  const archSpan = 340;
  for (let x = 140; x < worldW - 120; x += archSpan) {
    // Upper tier gnarled root arch
    ctx.strokeStyle = 'rgba(24, 48, 42, 0.72)';
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(x - 155, floorY + 380);
    ctx.quadraticCurveTo(x, floorY + 18, x + 155, floorY + 380);
    ctx.stroke();

    // Lower tier abyssal World-Root mega-arch reaching to cavern bottom
    ctx.strokeStyle = 'rgba(14, 28, 28, 0.82)';
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.moveTo(x - 170, worldH);
    ctx.quadraticCurveTo(x, floorY + 340, x + 170, worldH);
    ctx.stroke();

    // Pulsing glowing mycelium nutrient vein spiraling along both tiers!
    const pulse = 0.34 + 0.32 * Math.sin(time * 2.4 + x * 0.01);
    ctx.strokeStyle = pal.rootVein;
    ctx.globalAlpha = pulse;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(x - 145, floorY + 380);
    ctx.quadraticCurveTo(x, floorY + 26, x + 145, floorY + 380);
    ctx.stroke();

    ctx.strokeStyle = pal.glowB;
    ctx.globalAlpha = pulse * 0.72;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x - 160, worldH);
    ctx.quadraticCurveTo(x, floorY + 350, x + 160, worldH);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Buried giant glowing crystal-mycelium geode clusters in the deep cavern wall
    if ((Math.floor(x / archSpan)) % 2 === 0) {
      const gx = x;
      const gy = floorY + 480;
      const gHalo = ctx.createRadialGradient(gx, gy, 8, gx, gy, 88);
      gHalo.addColorStop(0, `${pal.glowA}44`);
      gHalo.addColorStop(0.55, `${pal.glowB}18`);
      gHalo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gHalo;
      ctx.beginPath();
      ctx.arc(gx, gy, 88, 0, Math.PI * 2);
      ctx.fill();

      // Shimmering subterranean amber-sap waterfall trickle down cavern wall
      const sapFall = ctx.createLinearGradient(gx, floorY + 40, gx, worldH - 120);
      sapFall.addColorStop(0, 'rgba(251, 191, 36, 0.24)');
      sapFall.addColorStop(0.55, 'rgba(245, 158, 11, 0.14)');
      sapFall.addColorStop(1, 'rgba(251, 191, 36, 0.02)');
      ctx.fillStyle = sapFall;
      ctx.fillRect(gx - 5, floorY + 40, 10, worldH - floorY - 160);
    }
  }

  // === B. UPPER CANOPY VAULTED ARCHES, HANGING MYCELIUM CURTAINS & SPORE CHANDELIERS (y = 0 .. 380) ===
  // Overarching organic fungal canopy ribs spanning the very top of the world!
  for (let cx = 220; cx < worldW - 140; cx += 480) {
    ctx.strokeStyle = pal.farSil;
    ctx.globalAlpha = 0.75;
    ctx.lineWidth = 28;
    ctx.beginPath();
    ctx.moveTo(cx - 260, 0);
    ctx.quadraticCurveTo(cx, 130, cx + 260, 0);
    ctx.stroke();

    ctx.strokeStyle = pal.glowA;
    ctx.globalAlpha = 0.2;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 245, 0);
    ctx.quadraticCurveTo(cx, 126, cx + 245, 0);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  for (let x = 110; x < worldW - 70; x += 240) {
    const drapeLen = 105 + ((x * 7) % 130);
    const sway = Math.sin(time * 1.6 + x * 0.015) * 10;
    ctx.strokeStyle = pal.midSil;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.quadraticCurveTo(x + sway, drapeLen * 0.55, x + sway * 1.4, drapeLen);
    ctx.stroke();

    // Glowing lantern spore-pod chandelier at tip
    const podColor = (Math.floor(x / 240)) % 2 === 0 ? pal.glowA : pal.glowB;
    const rad = ctx.createRadialGradient(x + sway * 1.4, drapeLen, 2, x + sway * 1.4, drapeLen, roomNum === 4 ? 42 : 28);
    rad.addColorStop(0, podColor);
    rad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(x + sway * 1.4, drapeLen, roomNum === 4 ? 42 : 28, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x + sway * 1.4, drapeLen, roomNum === 4 ? 5.2 : 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // === C. STAGE-SPECIFIC WORLD-SPACE FOCAL MONUMENTS ===
  if (roomNum === 1) {
    // Stage 1: Ancient Hollow Fairy-Ring Mother-Trees & luminous spore rings
    for (let x = 440; x < worldW - 380; x += 820) {
      ctx.save();
      ctx.fillStyle = 'rgba(10, 38, 34, 0.52)';
      ctx.beginPath();
      ctx.moveTo(x - 115, floorY);
      ctx.quadraticCurveTo(x - 75, floorY - 320, x - 145, 0);
      ctx.lineTo(x + 145, 0);
      ctx.quadraticCurveTo(x + 75, floorY - 320, x + 115, floorY);
      ctx.closePath();
      ctx.fill();

      // Glowing fairy-ring halo at base
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.42)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(x, floorY - 4, 92, 18, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  } else if (roomNum === 2) {
    // Stage 2: Colossal Helical Spire-Pillars with glowing dew-rings running from sky to root-well!
    for (let x = 620; x < worldW - 420; x += 980) {
      ctx.save();
      const spGrad = ctx.createLinearGradient(x - 85, 0, x + 85, 0);
      spGrad.addColorStop(0, 'rgba(14, 24, 58, 0.25)');
      spGrad.addColorStop(0.5, 'rgba(30, 58, 138, 0.42)');
      spGrad.addColorStop(1, 'rgba(14, 24, 58, 0.25)');
      ctx.fillStyle = spGrad;
      ctx.fillRect(x - 75, 0, 150, worldH);
      for (let ry = 180; ry < worldH - 120; ry += 160) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(x, ry, 84, 16, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  } else if (roomNum === 3) {
    // Stage 3: Sunken Spore Chasm — Sweeping suspension root-webs crisscrossing the abyss!
    ctx.save();
    for (let x = 320; x < worldW - 320; x += 640) {
      ctx.strokeStyle = 'rgba(132, 204, 22, 0.22)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x - 280, 180);
      ctx.quadraticCurveTo(x, floorY + 180, x + 280, 220);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.16)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x - 240, floorY - 120);
      ctx.quadraticCurveTo(x, floorY + 420, x + 240, floorY - 100);
      ctx.stroke();
    }
    ctx.restore();
  } else if (roomNum === 4) {
    // Stage 4: Royal Amanita Court stained-gill palace colonnades & velvet spore banners
    for (let x = 380; x < worldW - 300; x += 540) {
      ctx.strokeStyle = 'rgba(244, 114, 182, 0.28)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(x, floorY - 280, 130, Math.PI, 0);
      ctx.stroke();
      // Royal Palace Velvet Banner
      ctx.fillStyle = 'rgba(157, 23, 77, 0.48)';
      ctx.beginPath();
      ctx.moveTo(x - 24, floorY - 395);
      ctx.lineTo(x + 24, floorY - 395);
      ctx.lineTo(x + 20, floorY - 220);
      ctx.lineTo(x, floorY - 190);
      ctx.lineTo(x - 20, floorY - 220);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.45)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }
  } else if (roomNum === 5) {
    // Stage 5: COLOSSAL LIVING MOTHER-TOADSTOOL & WORLD-ROOT HEART CATHEDRAL!
    const cx = worldW * 0.5;
    const pulse = 0.72 + 0.28 * Math.sin(time * 2.2);
    // Massive glowing root cathedral ribs radiating from center throne up to canopy AND down to deep roots!
    for (let i = -4; i <= 4; i++) {
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(52, 211, 153, 0.28)' : 'rgba(236, 72, 153, 0.25)';
      ctx.lineWidth = 16 - Math.abs(i) * 2;
      ctx.beginPath();
      ctx.moveTo(cx + i * 52, floorY);
      ctx.quadraticCurveTo(cx + i * 210, floorY - 400, cx + i * 330, 20);
      ctx.stroke();

      // Downward Heartroot tap-roots plunging into the 2-tier Sanctuary Bunker below!
      ctx.beginPath();
      ctx.moveTo(cx + i * 48, floorY);
      ctx.quadraticCurveTo(cx + i * 165, floorY + 340, cx + i * 250, worldH);
      ctx.stroke();
    }
    // Giant Aurora Mother-Cap looming behind Sporelord Amanita
    drawGiantSilMushroom(ctx, cx, floorY + 16, 155, 480, 680, 240, '#221438', '#701a45', '#6ee7b7', '#34d399', 0.84);
    // Pulsing Heartroot Core Orb in the center
    const coreG = ctx.createRadialGradient(cx, floorY - 260, 14, cx, floorY - 260, 155 * pulse);
    coreG.addColorStop(0, 'rgba(110, 231, 183, 0.88)');
    coreG.addColorStop(0.5, 'rgba(236, 72, 153, 0.38)');
    coreG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = coreG;
    ctx.beginPath();
    ctx.arc(cx, floorY - 260, 155 * pulse, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawMushroomForeground(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const pal = getPal(roomNum);

  ctx.save();
  // 1.18x Near-Foreground Framing Silhouettes: Giant curved corner mushroom caps & overhanging spore-lantern vines!
  const fgSpan = 740;
  const fgOffset = -((camX * 1.18) % fgSpan);

  for (let gx = fgOffset - fgSpan; gx < viewportW + fgSpan; gx += fgSpan) {
    const tile = Math.floor((camX * 1.18 - gx) / fgSpan);
    const capA = frontOcclusionAlpha(
      frontTileSlot(FRONT_SLOT.mushroom, tile),
      gx + 95 - 122,
      viewportH + 24 - 60,
      244,
      84,
    );
    ctx.fillStyle = '#03080a';
    ctx.globalAlpha = 0.66 * capA;
    ctx.beginPath();
    ctx.ellipse(gx + 95, viewportH + 24, 122, 60, -0.14, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = pal.glowA;
    ctx.globalAlpha = 0.3 * capA;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(gx + 95, viewportH + 24, 122, 60, -0.14, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();

    // Overhanging canopy tendril lantern along top edge
    const sway = Math.sin(time * 1.8 + gx * 0.01) * 10;
    const vineA = frontOcclusionAlpha(
      frontTileSlot(FRONT_SLOT.mushroom + 16, tile),
      gx + 400,
      -10,
      80,
      110,
    );
    ctx.globalAlpha = 0.54 * vineA;
    ctx.strokeStyle = '#040a0d';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(gx + 420, -10);
    ctx.quadraticCurveTo(gx + 430 + sway, 46, gx + 412 + sway * 1.3, 88);
    ctx.stroke();
    ctx.fillStyle = pal.glowB;
    ctx.globalAlpha = 0.65 * vineA;
    ctx.beginPath();
    ctx.arc(gx + 412 + sway * 1.3, 88, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Floating near-foreground bioluminescent pollen motes (1.22x parallax)
  for (let i = 0; i < 16; i++) {
    const px = (((i * 223 + time * 26 - camX * 1.22) % (viewportW + 80)) + (viewportW + 80)) % (viewportW + 80) - 40;
    const py = (((i * 131 + Math.sin(time * 1.4 + i) * 35) % viewportH) + viewportH) % viewportH;
    ctx.globalAlpha = 0.32 + 0.25 * Math.sin(time * 3.1 + i);
    ctx.fillStyle = i % 2 === 0 ? pal.glowA : pal.glowB;
    ctx.beginPath();
    ctx.arc(px, py, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
