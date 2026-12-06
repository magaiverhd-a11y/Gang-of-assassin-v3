import { FRONT_SLOT, frontLayerShiftY, frontOcclusionAlpha, frontScroll, frontTileSlot } from './frontOcclusion';
import { StageDef } from './types';

// ============================================================================
// SKULLTIDE COVE & PIRATE ARMADA — CINEMA-GRADE MULTI-LAYER NAUTICAL WORLD
// 5 Distinct Stage Skies & Sea Horizons · 3-Story Cutaway Galleons & Grottos
// Multi-Plane Near-Foreground Rigging, Anchor Chains, Lanterns & Sea-Spray
// ============================================================================

interface PiratePalette {
  skyTop: string;
  skyMid: string;
  skyBot: string;
  sunOrMoon: string;
  seaTop: string;
  seaDeep: string;
  foam: string;
  accent: string;
  glow: string;
  woodDark: string;
  woodMid: string;
  sailTint: string;
  bilgeGlow: string;
  isCave: boolean;
  isStorm: boolean;
  isGhost: boolean;
}

function getPiratePalette(stage: StageDef): PiratePalette {
  const depth = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const isGhost = stage.raidId === 'ghost_paradox';
  if (isGhost) {
    return {
      skyTop: '#06081a',
      skyMid: '#131b3d',
      skyBot: '#1f2d5c',
      sunOrMoon: '#a5b4fc',
      seaTop: '#0f172a',
      seaDeep: '#050816',
      foam: 'rgba(129, 140, 248, 0.35)',
      accent: '#2dd4bf',
      glow: '#818cf8',
      woodDark: '#161b30',
      woodMid: '#263052',
      sailTint: 'rgba(165, 180, 252, 0.24)',
      bilgeGlow: 'rgba(45, 212, 191, 0.26)',
      isCave: false,
      isStorm: true,
      isGhost: true,
    };
  }
  switch (depth) {
    case 1: // Treasure Island Beachhead — Golden Caribbean Sunset!
      return {
        skyTop: '#161b3d',
        skyMid: '#7c2d3c',
        skyBot: '#f59e0b',
        sunOrMoon: '#fef08a',
        seaTop: '#0e7490',
        seaDeep: '#082f49',
        foam: 'rgba(254, 243, 199, 0.48)',
        accent: '#fbbf24',
        glow: '#f97316',
        woodDark: '#3b1d0c',
        woodMid: '#6b3416',
        sailTint: 'rgba(254, 243, 199, 0.32)',
        bilgeGlow: 'rgba(45, 212, 191, 0.28)',
        isCave: false,
        isStorm: false,
        isGhost: false,
      };
    case 2: // Corsair Galleon Main Deck — Dusk Broadside Squall
      return {
        skyTop: '#0b1026',
        skyMid: '#292145',
        skyBot: '#9a3412',
        sunOrMoon: '#fdba74',
        seaTop: '#0c4a6e',
        seaDeep: '#061a2e',
        foam: 'rgba(186, 230, 253, 0.36)',
        accent: '#fb923c',
        glow: '#f59e0b',
        woodDark: '#2e160a',
        woodMid: '#572913',
        sailTint: 'rgba(254, 215, 170, 0.26)',
        bilgeGlow: 'rgba(245, 158, 11, 0.24)',
        isCave: false,
        isStorm: false,
        isGhost: false,
      };
    case 3: // Skull-Rock Treasure Cavern — Bioluminescent Emerald-Gold Cenote Grotto!
      return {
        skyTop: '#041214',
        skyMid: '#0b2b2c',
        skyBot: '#134e4a',
        sunOrMoon: '#6ee7b7',
        seaTop: '#0f766e',
        seaDeep: '#042f2e',
        foam: 'rgba(167, 243, 208, 0.42)',
        accent: '#fbbf24',
        glow: '#10b981',
        woodDark: '#26180f',
        woodMid: '#4a2e19',
        sailTint: 'rgba(167, 243, 208, 0.22)',
        bilgeGlow: 'rgba(250, 204, 21, 0.30)',
        isCave: true,
        isStorm: false,
        isGhost: false,
      };
    case 4: // Black Armada Quarterdeck — Hurricane Night Crimson-Teal Squall
      return {
        skyTop: '#060916',
        skyMid: '#141e38',
        skyBot: '#1e3a5f',
        sunOrMoon: '#cbd5e1',
        seaTop: '#0f2942',
        seaDeep: '#040d1a',
        foam: 'rgba(125, 211, 252, 0.34)',
        accent: '#f43f5e',
        glow: '#38bdf8',
        woodDark: '#1c1210',
        woodMid: '#3b201a',
        sailTint: 'rgba(226, 232, 240, 0.20)',
        bilgeGlow: 'rgba(56, 189, 248, 0.24)',
        isCave: false,
        isStorm: true,
        isGhost: false,
      };
    default: // Stage 5: Flagship Black Sovereign — Maelstrom Eclipse Vortex!
      return {
        skyTop: '#030812',
        skyMid: '#0a2429',
        skyBot: '#134e4a',
        sunOrMoon: '#34d399',
        seaTop: '#0d4a46',
        seaDeep: '#021518',
        foam: 'rgba(110, 231, 183, 0.44)',
        accent: '#fbbf24',
        glow: '#10b981',
        woodDark: '#170f0c',
        woodMid: '#361e14',
        sailTint: 'rgba(110, 231, 183, 0.24)',
        bilgeGlow: 'rgba(16, 185, 129, 0.32)',
        isCave: false,
        isStorm: true,
        isGhost: false,
      };
  }
}

function drawDistantGalleon(
  ctx: CanvasRenderingContext2D,
  x: number,
  waterY: number,
  scale: number,
  hullColor: string,
  sailColor: string,
  lanternColor: string,
  time: number,
  seed: number,
  cannonFlash: boolean
): void {
  const bob = Math.sin(time * 1.6 + seed) * 4 * scale;
  const rock = Math.sin(time * 1.15 + seed * 1.7) * 0.035;
  ctx.save();
  ctx.translate(x, waterY + bob);
  ctx.rotate(rock);

  // Hull silhouette with raised poop-deck stern & pointed bowsprit
  ctx.fillStyle = hullColor;
  ctx.beginPath();
  ctx.moveTo(-78 * scale, -14 * scale);
  ctx.lineTo(-98 * scale, -28 * scale); // bowsprit prow
  ctx.lineTo(-64 * scale, -22 * scale);
  ctx.lineTo(42 * scale, -22 * scale);
  ctx.lineTo(68 * scale, -40 * scale); // raised stern-castle
  ctx.lineTo(80 * scale, -34 * scale);
  ctx.lineTo(62 * scale, 6 * scale);
  ctx.lineTo(-64 * scale, 6 * scale);
  ctx.closePath();
  ctx.fill();

  // Warm stern cabin lantern glow
  ctx.fillStyle = lanternColor;
  ctx.fillRect(54 * scale, -32 * scale, 8 * scale, 6 * scale);
  ctx.fillRect(66 * scale, -32 * scale, 6 * scale, 6 * scale);

  // 3 Masts & billowing layered sails
  const masts = [
    { mx: -38 * scale, mh: 92 * scale, sw: 34 * scale },
    { mx: 4 * scale, mh: 122 * scale, sw: 46 * scale },
    { mx: 44 * scale, mh: 86 * scale, sw: 30 * scale },
  ];
  for (const m of masts) {
    ctx.fillStyle = hullColor;
    ctx.fillRect(m.mx - 2.2 * scale, -22 * scale - m.mh, 4.4 * scale, m.mh);
    // Lower + upper billowing sails
    ctx.fillStyle = sailColor;
    for (let tier = 0; tier < 2; tier++) {
      const sy = -22 * scale - m.mh * (tier === 0 ? 0.45 : 0.85);
      const sh = m.mh * (tier === 0 ? 0.34 : 0.28);
      const w = m.sw * (tier === 0 ? 1 : 0.78);
      const billow = (10 + Math.sin(time * 2.2 + seed + tier) * 3) * scale;
      ctx.beginPath();
      ctx.moveTo(m.mx - w * 0.45, sy);
      ctx.lineTo(m.mx + w * 0.45, sy);
      ctx.quadraticCurveTo(m.mx + w * 0.52 + billow, sy + sh * 0.5, m.mx + w * 0.42, sy + sh);
      ctx.lineTo(m.mx - w * 0.42, sy + sh);
      ctx.quadraticCurveTo(m.mx - w * 0.3 + billow * 0.6, sy + sh * 0.5, m.mx - w * 0.45, sy);
      ctx.closePath();
      ctx.fill();
    }
    // Fluttering pennant flag at mast top
    const fl = Math.sin(time * 6 + seed + m.mx) * 4 * scale;
    ctx.fillStyle = lanternColor;
    ctx.beginPath();
    ctx.moveTo(m.mx, -22 * scale - m.mh);
    ctx.lineTo(m.mx + 18 * scale, -20 * scale - m.mh + fl);
    ctx.lineTo(m.mx, -15 * scale - m.mh);
    ctx.closePath();
    ctx.fill();
  }

  // Occasional broadside cannon muzzle flash!
  if (cannonFlash) {
    const pulse = Math.sin(time * 2.1 + seed * 3.1);
    if (pulse > 0.92) {
      const fx = (-20 + ((seed * 37) % 60)) * scale;
      const fy = -10 * scale;
      const g = ctx.createRadialGradient(fx, fy, 1, fx, fy, 26 * scale);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.35, 'rgba(251, 191, 36, 0.9)');
      g.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(fx, fy, 26 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawPalmSilhouette(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  h: number,
  lean: number,
  color: string,
  time: number
): void {
  const sway = Math.sin(time * 1.4 + x * 0.01) * 8;
  const topX = x + lean * h * 0.35 + sway;
  const topY = baseY - h;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(4, h * 0.08);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x + lean * h * 0.12, baseY - h * 0.55, topX, topY);
  ctx.stroke();

  // 6 sweeping tropical palm fronds
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI + (i / 5) * Math.PI + Math.sin(time * 1.8 + i) * 0.06;
    const len = h * (0.42 + (i % 2) * 0.1);
    const ex = topX + Math.cos(a) * len;
    const ey = topY + Math.sin(a) * len * 0.55 + len * 0.25;
    ctx.lineWidth = Math.max(2.5, h * 0.045);
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(topX + Math.cos(a) * len * 0.55, topY + Math.sin(a) * len * 0.35 - 12, ex, ey);
    ctx.stroke();
  }
}

// ----------------------------------------------------------------------------
// 1. PARALLAX SKY, CELESTIAL SPECTACLE & ROLLING OCEAN HORIZON
// ----------------------------------------------------------------------------
export function drawPirateParallax(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const depth = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const pal = getPiratePalette(stage);
  ctx.save();

  // Rich 3-stop tropical/storm/grotto sky backdrop
  const skyGrad = ctx.createLinearGradient(0, 0, 0, viewportH * 0.78);
  skyGrad.addColorStop(0, pal.skyTop);
  skyGrad.addColorStop(0.54, pal.skyMid);
  skyGrad.addColorStop(1, pal.skyBot);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewportW, viewportH);

  const horizonY = viewportH * 0.64;

  // Stage-specific sky spectacle
  if (pal.isCave) {
    // Stage 3: Cenote Grotto Ceiling Vault & Volumetric Sunbeam Shafts!
    ctx.fillStyle = '#030d0e';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(viewportW, 0);
    ctx.lineTo(viewportW, viewportH * 0.24);
    for (let x = viewportW; x >= 0; x -= 75) {
      const stal = Math.sin(x * 0.025 + 1.2) * 38 + Math.cos(x * 0.07) * 22;
      ctx.lineTo(x, viewportH * 0.18 + stal);
    }
    ctx.closePath();
    ctx.fill();

    // Twin golden-emerald volumetric skylight shafts pouring into the lagoon
    for (let s = 0; s < 3; s++) {
      const sx = ((viewportW * (0.24 + s * 0.28) - camX * 0.05) % (viewportW + 300) + viewportW + 300) % (viewportW + 300) - 150;
      const beam = ctx.createLinearGradient(sx, 0, sx + 90, horizonY + 120);
      beam.addColorStop(0, 'rgba(110, 231, 183, 0.22)');
      beam.addColorStop(0.55, 'rgba(250, 204, 21, 0.11)');
      beam.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(sx - 35, 0);
      ctx.lineTo(sx + 48, 0);
      ctx.lineTo(sx + 165, horizonY + 140);
      ctx.lineTo(sx - 60, horizonY + 140);
      ctx.closePath();
      ctx.fill();
    }
  } else {
    // Stars in upper night/dusk sky
    for (let i = 0; i < 42; i++) {
      const sx = ((i * 137.5 - camX * 0.02) % viewportW + viewportW) % viewportW;
      const sy = (i * 53.7) % (viewportH * 0.38);
      const tw = 0.25 + 0.45 * Math.abs(Math.sin(time * 1.5 + i * 2.3));
      ctx.fillStyle = `rgba(255, 251, 235, ${pal.isStorm ? tw * 0.55 : tw})`;
      ctx.fillRect(sx, sy, i % 4 === 0 ? 2.4 : 1.5, i % 4 === 0 ? 2.4 : 1.5);
    }

    // Blazing Tropical Sun (Stage 1), Dusk Blood-Sun (Stage 2), Storm Moon (Stage 4), Cursed Maelstrom Eclipse Moon (Stage 5)
    const orbX = viewportW * (depth === 1 ? 0.62 : depth === 5 ? 0.5 : 0.72) - camX * 0.02;
    const orbY = depth === 1 ? horizonY - 42 : viewportH * 0.22;
    const orbR = depth === 1 ? 78 : depth === 5 ? 88 : 54;
    const halo = ctx.createRadialGradient(orbX, orbY, orbR * 0.35, orbX, orbY, orbR * 3.1);
    halo.addColorStop(0, pal.sunOrMoon + 'cc');
    halo.addColorStop(0.4, pal.glow + '44');
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(orbX, orbY, orbR * 3.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = pal.sunOrMoon;
    ctx.beginPath();
    ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
    ctx.fill();

    // Stage 5: Cursed Maelstrom Eclipse Dark Core + Swirling Emerald-Gold Storm Ring!
    if (depth === 5 && !pal.isGhost) {
      ctx.fillStyle = '#030812';
      ctx.beginPath();
      ctx.arc(orbX, orbY, orbR * 0.76, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.translate(orbX, orbY);
      ctx.rotate(time * 0.45);
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
      ctx.lineWidth = 3.5;
      ctx.setLineDash([28, 16]);
      ctx.beginPath();
      ctx.arc(0, 0, orbR * 1.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Hurricane Fork-Lightning flashes in Storm Stages (4 & 5)
    if (pal.isStorm) {
      const boltCycle = Math.sin(time * 1.35) * Math.sin(time * 4.7 + 0.8);
      if (boltCycle > 0.86) {
        const lx = viewportW * (0.22 + ((Math.floor(time) * 37) % 58) / 100);
        ctx.fillStyle = 'rgba(186, 230, 253, 0.08)';
        ctx.fillRect(0, 0, viewportW, viewportH * 0.7);
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(lx, 0);
        ctx.lineTo(lx - 26, viewportH * 0.16);
        ctx.lineTo(lx + 18, viewportH * 0.31);
        ctx.lineTo(lx - 22, viewportH * 0.48);
        ctx.lineTo(lx + 8, horizonY);
        ctx.stroke();
      }
    }

    // Circling sea-gulls in Stage 1 sunset sky
    if (depth === 1 && !pal.isGhost) {
      ctx.strokeStyle = 'rgba(30, 18, 22, 0.65)';
      ctx.lineWidth = 2;
      for (let g = 0; g < 6; g++) {
        const gx = ((g * 220 + time * (26 + g * 4) - camX * 0.06) % (viewportW + 120)) - 60;
        const gy = viewportH * (0.18 + (g % 3) * 0.08) + Math.sin(time * 2.5 + g) * 14;
        const flap = Math.sin(time * 7 + g * 1.6) * 5;
        ctx.beginPath();
        ctx.moveTo(gx - 9, gy + flap);
        ctx.quadraticCurveTo(gx - 4, gy - 4, gx, gy);
        ctx.quadraticCurveTo(gx + 4, gy - 4, gx + 9, gy + flap);
        ctx.stroke();
      }
    }
  }

  // Far-horizon Skull-Rock Volcano / Tropical Island Chain (Stages 1, 2, 3)
  const farShift = -(camX * 0.06) % 720;
  for (let x = farShift - 720; x < viewportW + 720; x += 720) {
    if (depth === 1 || depth === 3) {
      // Giant Carved Skull-Rock Crag on horizon!
      const sx = x + 390;
      ctx.fillStyle = depth === 3 ? '#072221' : '#1b172c';
      ctx.beginPath();
      ctx.moveTo(sx - 155, horizonY + 18);
      ctx.lineTo(sx - 110, horizonY - 125);
      ctx.quadraticCurveTo(sx, horizonY - 195, sx + 108, horizonY - 120);
      ctx.lineTo(sx + 165, horizonY + 18);
      ctx.closePath();
      ctx.fill();
      // Glowing Skull Eye Sockets inside the island mountain!
      ctx.fillStyle = depth === 3 ? 'rgba(52, 211, 153, 0.42)' : 'rgba(251, 146, 60, 0.35)';
      ctx.beginPath();
      ctx.ellipse(sx - 34, horizonY - 88, 18, 13, -0.1, 0, Math.PI * 2);
      ctx.ellipse(sx + 32, horizonY - 88, 18, 13, 0.1, 0, Math.PI * 2);
      ctx.fill();
      // Palm grove island silhouette beside it
      if (depth === 1) {
        ctx.fillStyle = '#181426';
        ctx.beginPath();
        ctx.ellipse(x + 125, horizonY + 10, 120, 34, 0, Math.PI, 0);
        ctx.fill();
        drawPalmSilhouette(ctx, x + 78, horizonY - 12, 68, -0.45, '#141021', time);
        drawPalmSilhouette(ctx, x + 150, horizonY - 16, 82, 0.5, '#141021', time);
      }
    }
  }

  // Rolling Multi-Layer Ocean Sea beneath horizon
  const seaGrad = ctx.createLinearGradient(0, horizonY, 0, viewportH);
  seaGrad.addColorStop(0, pal.seaTop);
  seaGrad.addColorStop(0.55, pal.seaDeep);
  seaGrad.addColorStop(1, '#02060e');
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, horizonY, viewportW, viewportH - horizonY);

  // Shimmering sun/moon reflection column across water
  if (!pal.isCave) {
    const reflX = viewportW * (depth === 1 ? 0.62 : depth === 5 ? 0.5 : 0.72) - camX * 0.02;
    for (let r = 0; r < 14; r++) {
      const ry = horizonY + 6 + r * 14;
      const rw = (95 + r * 16) * (0.75 + Math.sin(time * 2.4 + r) * 0.25);
      const rx = reflX + Math.sin(time * 1.8 + r * 1.4) * 18;
      ctx.fillStyle = pal.sunOrMoon + (r < 5 ? '44' : '22');
      ctx.fillRect(rx - rw * 0.5, ry, rw, 4);
    }
  }

  // Mid-distance Pirate Armada Warships riding rolling waves!
  const shipStep = depth === 2 || depth === 4 ? 480 : 680;
  const shipShift = -(camX * 0.14) % shipStep;
  for (let i = -1; i <= Math.ceil(viewportW / shipStep) + 1; i++) {
    const sx = shipShift + i * shipStep + 190;
    if (!pal.isCave) {
      drawDistantGalleon(
        ctx,
        sx,
        horizonY + 18 + (i % 2) * 26,
        depth === 2 || depth === 4 ? 0.92 : 0.72,
        pal.isStorm ? '#0a1120' : '#161428',
        pal.sailTint,
        pal.accent,
        time,
        i + depth * 7,
        depth === 2 || depth === 4 || depth === 5
      );
    }
  }

  // Animated Foreground-Horizon Sea-Wave Crests & Maelstrom Swirl (Stage 5)
  for (let w = 0; w < 3; w++) {
    const wy = horizonY + 28 + w * 46;
    const spd = (24 + w * 18) * (w % 2 === 0 ? 1 : -1);
    const waveShift = -(camX * (0.16 + w * 0.06) + time * spd) % 180;
    ctx.strokeStyle = pal.foam;
    ctx.lineWidth = 2.4 - w * 0.4;
    ctx.beginPath();
    for (let x = waveShift - 180; x < viewportW + 180; x += 180) {
      ctx.moveTo(x, wy);
      ctx.quadraticCurveTo(x + 45, wy - (9 + w * 3), x + 90, wy);
      ctx.quadraticCurveTo(x + 135, wy + (6 + w * 2), x + 180, wy);
    }
    ctx.stroke();
  }

  ctx.restore();
}

// ----------------------------------------------------------------------------
// 2. WORLD-SPACE 3-STORY ARCHITECTURE (MASTS/SAILS ABOVE + SETPIECES + CUTAWAY BILGE BELOW)
// ----------------------------------------------------------------------------
export function drawPirateArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number
): void {
  const depth = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const pal = getPiratePalette(stage);
  const worldW = stage.worldWidth;
  const worldH = stage.worldHeight;
  const floorY = stage.floorY;

  ctx.save();

  // ── A. UPPER DECK ARCHITECTURE: TOWERING MASTS, BILLOWING SAILS, YARDARMS & LANTERNS ──
  if (depth === 3) {
    // Stage 3: Towering Limestone Skull-Grotto Archways & Hanging Gold-Chained Lanterns
    for (let x = 220; x < worldW; x += 480) {
      ctx.fillStyle = 'rgba(6, 26, 28, 0.72)';
      ctx.fillRect(x - 32, 0, 64, floorY + 80);
      // Stalactite ceiling ribs
      ctx.beginPath();
      ctx.moveTo(x - 160, 0);
      ctx.quadraticCurveTo(x, 210, x + 160, 0);
      ctx.fill();
      // Cascading glittering gold coin / waterfall streaks in background niches!
      const glim = 0.25 + Math.sin(time * 3 + x * 0.01) * 0.1;
      const gGrad = ctx.createLinearGradient(x + 140, 120, x + 140, floorY);
      gGrad.addColorStop(0, `rgba(251, 191, 36, ${glim})`);
      gGrad.addColorStop(0.6, `rgba(52, 211, 153, ${glim * 0.85})`);
      gGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = gGrad;
      ctx.fillRect(x + 132, 120, 16, floorY - 120);
    }
    // Monumental Carved Pirate Skull-Gate Setpiece in center cavern (x = 1850..2350)
    const sgX = 2120;
    ctx.fillStyle = 'rgba(10, 32, 34, 0.85)';
    ctx.beginPath();
    ctx.arc(sgX, floorY - 260, 215, Math.PI, 0);
    ctx.lineTo(sgX + 215, floorY);
    ctx.lineTo(sgX - 215, floorY);
    ctx.closePath();
    ctx.fill();
    // Glowing emerald skull eyes + golden crown teeth
    ctx.fillStyle = 'rgba(52, 211, 153, 0.42)';
    ctx.beginPath();
    ctx.ellipse(sgX - 68, floorY - 285, 36, 26, -0.12, 0, Math.PI * 2);
    ctx.ellipse(sgX + 68, floorY - 285, 36, 26, 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(251, 191, 36, 0.34)';
    for (let t = -3; t <= 3; t++) {
      ctx.fillRect(sgX + t * 28 - 9, floorY - 195, 18, 34);
    }
  } else {
    // Stages 1, 2, 4, 5: Towering Timber Galleon Masts, Billowing Sails, Crossed Yardarms & Ratlines!
    const mastStep = depth === 5 ? 520 : 540;
    const startX = depth === 1 ? 1120 : 280; // Stage 1 left side is open palm beachhead, center+right is beached brigantine!
    for (let x = startX; x < worldW - 160; x += mastStep) {
      // Main tapered oak mast column
      const mGrad = ctx.createLinearGradient(x - 20, 0, x + 20, 0);
      mGrad.addColorStop(0, '#1a0c05');
      mGrad.addColorStop(0.45, pal.woodMid);
      mGrad.addColorStop(1, '#120804');
      ctx.fillStyle = mGrad;
      ctx.beginPath();
      ctx.moveTo(x - 12, 40);
      ctx.lineTo(x + 12, 40);
      ctx.lineTo(x + 22, floorY + 20);
      ctx.lineTo(x - 22, floorY + 20);
      ctx.closePath();
      ctx.fill();

      // Iron mast bands
      ctx.fillStyle = '#334155';
      for (let by = 140; by < floorY; by += 110) {
        ctx.fillRect(x - 20, by, 40, 7);
      }

      // 2 Billowing Giant Background Sails hung on Yardarms!
      for (let s = 0; s < 2; s++) {
        const sy = s === 0 ? 180 : 440;
        const sw = s === 0 ? 165 : 215;
        const sh = s === 0 ? 185 : 230;
        const billow = 26 + Math.sin(time * 2.0 + x * 0.01 + s) * 10;

        // Horizontal wooden yardarm beam
        ctx.fillStyle = pal.woodDark;
        ctx.fillRect(x - sw * 0.62, sy - 8, sw * 1.24, 14);
        ctx.fillStyle = '#d97706';
        ctx.fillRect(x - 16, sy - 9, 32, 16);

        // Billowing layered canvas mainsail
        ctx.fillStyle = pal.sailTint;
        ctx.strokeStyle = 'rgba(254, 243, 199, 0.18)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x - sw * 0.55, sy + 6);
        ctx.lineTo(x + sw * 0.55, sy + 6);
        ctx.quadraticCurveTo(x + sw * 0.58 + billow, sy + sh * 0.52, x + sw * 0.48, sy + sh);
        // Tattered scalloped bottom hem
        ctx.quadraticCurveTo(x + sw * 0.16, sy + sh - 18, x, sy + sh + 6);
        ctx.quadraticCurveTo(x - sw * 0.2, sy + sh - 16, x - sw * 0.48, sy + sh);
        ctx.quadraticCurveTo(x - sw * 0.42 + billow * 0.55, sy + sh * 0.52, x - sw * 0.55, sy + 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Painted Crimson/Emerald Jolly Roger Skull Emblem on lower mainsail!
        if (s === 1) {
          ctx.fillStyle = depth === 5 ? 'rgba(52, 211, 153, 0.20)' : 'rgba(220, 38, 38, 0.18)';
          ctx.beginPath();
          ctx.arc(x + billow * 0.3, sy + sh * 0.44, 34, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = depth === 5 ? 'rgba(52, 211, 153, 0.25)' : 'rgba(251, 191, 36, 0.22)';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(x - 36 + billow * 0.3, sy + sh * 0.62);
          ctx.lineTo(x + 36 + billow * 0.3, sy + sh * 0.3);
          ctx.moveTo(x + 36 + billow * 0.3, sy + sh * 0.62);
          ctx.lineTo(x - 36 + billow * 0.3, sy + sh * 0.3);
          ctx.stroke();
        }
      }

      // Diagonal Shroud Rope Ratline Ladders sweeping down to deck!
      ctx.strokeStyle = 'rgba(180, 130, 75, 0.26)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 120);
      ctx.lineTo(x - 135, floorY);
      ctx.moveTo(x, 120);
      ctx.lineTo(x + 135, floorY);
      ctx.stroke();
      // Horizontal ratline rungs
      ctx.lineWidth = 1.2;
      for (let r = 0; r < 10; r++) {
        const frac = (r + 1) / 11;
        const ry = 120 + (floorY - 120) * frac;
        const spread = 135 * frac;
        ctx.beginPath();
        ctx.moveTo(x - spread, ry);
        ctx.lineTo(x - spread * 0.55, ry);
        ctx.moveTo(x + spread * 0.55, ry);
        ctx.lineTo(x + spread, ry);
        ctx.stroke();
      }

      // Swaying Hanging Brass Ship Lantern on yardarm end!
      const lx = x + 150;
      const ly = 450;
      const swing = Math.sin(time * 2.6 + x * 0.02) * 10;
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + swing, ly + 42);
      ctx.stroke();
      const lg = ctx.createRadialGradient(lx + swing, ly + 50, 3, lx + swing, ly + 50, 44);
      lg.addColorStop(0, pal.accent + 'cc');
      lg.addColorStop(0.45, pal.glow + '44');
      lg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lx + swing, ly + 50, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(lx + swing - 5, ly + 44, 10, 13);
    }

    // Stage 1: Giant Tropical Palm Canopy & Shipwreck Prow on left beachhead (x = 0..1050)
    if (depth === 1) {
      drawPalmSilhouette(ctx, 210, floorY + 20, 420, 0.32, 'rgba(20, 32, 24, 0.72)', time);
      drawPalmSilhouette(ctx, 640, floorY + 20, 380, -0.35, 'rgba(18, 28, 22, 0.68)', time);
      // Giant Beached Shipwreck Stern Gallery Silhouette behind center dropship/ship (x = 1240..2420)
      ctx.fillStyle = 'rgba(42, 20, 10, 0.62)';
      ctx.beginPath();
      ctx.moveTo(1180, floorY);
      ctx.lineTo(1320, floorY - 340);
      ctx.lineTo(2340, floorY - 360);
      ctx.lineTo(2460, floorY);
      ctx.closePath();
      ctx.fill();
      // Glowing arched captain-cabin mullioned windows!
      for (let w = 0; w < 5; w++) {
        const wx = 1480 + w * 145;
        ctx.fillStyle = 'rgba(251, 191, 36, 0.24)';
        ctx.fillRect(wx, floorY - 260, 74, 110);
        ctx.strokeStyle = 'rgba(120, 53, 15, 0.8)';
        ctx.lineWidth = 4;
        ctx.strokeRect(wx, floorY - 260, 74, 110);
      }
    }

    // Stage 5: Colossal Glowing Spectral Sea-Compass Rose behind Flagship Black Sovereign!
    if (depth === 5) {
      const cx = worldW * 0.5;
      const cy = floorY - 330;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.14);
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.22)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 290, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 225, 0, Math.PI * 2);
      ctx.stroke();
      // 8 Compass Star Points
      for (let k = 0; k < 8; k++) {
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = k % 2 === 0 ? 'rgba(251, 191, 36, 0.18)' : 'rgba(52, 211, 153, 0.16)';
        ctx.beginPath();
        ctx.moveTo(0, -280);
        ctx.lineTo(24, -40);
        ctx.lineTo(0, 0);
        ctx.lineTo(-24, -40);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // ── B. 2-TIER CUTAWAY SUB-DECK BILGE / SMUGGLER SEA-CAVE UNDERWORLD (y > floorY + 70) ──
  const subTop = floorY + 75;
  const subH = Math.max(420, worldH - subTop);
  const subGrad = ctx.createLinearGradient(0, subTop, 0, worldH);
  subGrad.addColorStop(0, '#0a0709');
  subGrad.addColorStop(0.45, depth === 3 ? '#071c1d' : '#140b08');
  subGrad.addColorStop(1, '#040910');
  ctx.fillStyle = subGrad;
  ctx.fillRect(0, subTop, worldW, subH);

  // Curved Oak Hull Rib Frames / Limestone Sea-Cave Vault Ribs & Hanging Anchor Chains!
  const ribStep = 260;
  for (let x = 140; x < worldW; x += ribStep) {
    // Deep recessed oak hull rib arch
    ctx.strokeStyle = depth === 3 ? 'rgba(20, 83, 75, 0.45)' : 'rgba(92, 45, 20, 0.48)';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(x, subTop);
    ctx.quadraticCurveTo(x - 42, subTop + subH * 0.5, x + 12, worldH);
    ctx.stroke();

    // Glowing submerged cannon porthole or treasure alcove lamp!
    const py = subTop + 135;
    const pGlow = ctx.createRadialGradient(x + 120, py, 6, x + 120, py, 75);
    pGlow.addColorStop(0, pal.bilgeGlow);
    pGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = pGlow;
    ctx.beginPath();
    ctx.arc(x + 120, py, 75, 0, Math.PI * 2);
    ctx.fill();

    // Brass-rimmed porthole / gunport window
    ctx.fillStyle = '#071a24';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x + 120, py, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Shimmering underwater moonbeam through porthole
    ctx.fillStyle = pal.glow + '44';
    ctx.beginPath();
    ctx.arc(x + 120, py, 19, 0, Math.PI * 2);
    ctx.fill();

    // Stacked Rum Barrels & Ballast Crates silhouette in the lower bilge depth plane!
    ctx.fillStyle = 'rgba(38, 18, 9, 0.72)';
    ctx.fillRect(x + 48, subTop + 340, 44, 56);
    ctx.fillRect(x + 96, subTop + 352, 40, 44);
    ctx.fillStyle = 'rgba(180, 83, 9, 0.42)';
    ctx.fillRect(x + 48, subTop + 352, 44, 4);
    ctx.fillRect(x + 48, subTop + 382, 44, 4);

    // Swaying Iron Anchor Chain dangling through the sub-deck
    if (x % (ribStep * 2) === 140) {
      const cSwing = Math.sin(time * 1.4 + x * 0.01) * 14;
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.34)';
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 6]);
      ctx.beginPath();
      ctx.moveTo(x + 65, subTop);
      ctx.quadraticCurveTo(x + 65 + cSwing, subTop + 260, x + 65 + cSwing * 1.4, worldH - 40);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // Radiant Lapping Bilge-Water / Lagoon Shimmer along the Deep Keel Sump!
  const waterGlow = ctx.createLinearGradient(0, worldH - 220, 0, worldH);
  waterGlow.addColorStop(0, 'rgba(0,0,0,0)');
  waterGlow.addColorStop(0.55, pal.bilgeGlow);
  waterGlow.addColorStop(1, 'rgba(6, 78, 59, 0.45)');
  ctx.fillStyle = waterGlow;
  ctx.fillRect(0, worldH - 220, worldW, 220);

  ctx.restore();
}

// ----------------------------------------------------------------------------
// 3. NEAR-FOREGROUND MULTI-PLANE DEPTH (OVERHEAD RIGGING, ANCHOR CHAINS & SEA SPRAY)
// ----------------------------------------------------------------------------
export function drawPirateForeground(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const pal = getPiratePalette(stage);
  ctx.save();
  ctx.translate(0, frontLayerShiftY());

  // Rigging, ropes, and gunwale posts are stuck to the world (parallax 1).
  const span = 520;
  const shift1 = -(frontScroll(1.24)) % span;
  ctx.strokeStyle = 'rgba(26, 14, 7, 0.78)';
  ctx.lineWidth = 4.5;
  for (let x = shift1 - span; x < viewportW + span; x += span) {
    const dip = 44 + Math.sin(time * 1.6 + x * 0.01) * 8;
    ctx.save();
    ctx.globalAlpha *= frontOcclusionAlpha(
      frontTileSlot(FRONT_SLOT.pirate, Math.floor((frontScroll(1.24) - x) / span)),
      x,
      -6,
      span,
      dip + 46,
    );
    ctx.beginPath();
    ctx.moveTo(x, -6);
    ctx.quadraticCurveTo(x + span * 0.5, dip, x + span, -6);
    ctx.stroke();

    // Tattered Triangular Armada Pennant Flags hanging along the top rigging!
    for (let f = 1; f <= 3; f++) {
      const fx = x + span * (f * 0.25);
      const fy = dip * (1 - Math.abs(f - 2) * 0.35) - 6;
      const flutter = Math.sin(time * 5.2 + f * 1.7 + x * 0.02) * 8;
      ctx.fillStyle = f === 2 ? pal.accent + '88' : 'rgba(30, 16, 12, 0.72)';
      ctx.beginPath();
      ctx.moveTo(fx - 10, fy);
      ctx.lineTo(fx + 10, fy);
      ctx.lineTo(fx + flutter, fy + 34);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Plane 2 (1.36x): Soft Extreme-Foreground Vertical Rigging Ropes & Hanging Anchor Chains at screen edges
  const ropeSpan = 880;
  const shift2 = -(frontScroll(1.36)) % ropeSpan;
  ctx.strokeStyle = 'rgba(15, 10, 8, 0.52)';
  ctx.lineWidth = 10;
  for (let x = shift2 - ropeSpan; x < viewportW + ropeSpan; x += ropeSpan) {
    // Only draw near top & bottom vignette zones so combat center remains 100% clear!
    const sway = Math.sin(time * 1.3 + x * 0.008) * 14;
    ctx.save();
    ctx.globalAlpha *= frontOcclusionAlpha(
      frontTileSlot(FRONT_SLOT.pirate + 16, Math.floor((frontScroll(1.36) - x) / ropeSpan)),
      x + 80,
      0,
      70,
      120,
    );
    ctx.beginPath();
    ctx.moveTo(x + 120, 0);
    ctx.lineTo(x + 95 + sway, 115);
    ctx.stroke();
    ctx.restore();
  }

  // Plane 3 (1.20x): Bottom Ship Gunwale Posts + Floating Sea-Spray Mist & Lantern Embers
  const postSpan = 340;
  const shift3 = -(frontScroll(1.2)) % postSpan;
  ctx.save();
  ctx.globalAlpha *= frontOcclusionAlpha(FRONT_SLOT.extra, 0, viewportH - 14, viewportW, 14);
  ctx.fillStyle = 'rgba(18, 9, 5, 0.62)';
  ctx.fillRect(0, viewportH - 12, viewportW, 14);
  ctx.restore();
  ctx.fillStyle = 'rgba(18, 9, 5, 0.62)';
  for (let x = shift3 - postSpan; x < viewportW + postSpan; x += postSpan) {
    const occl = frontOcclusionAlpha(
      frontTileSlot(FRONT_SLOT.pirate + 32, Math.floor((frontScroll(1.2) - x) / postSpan)),
      x,
      viewportH - 36,
      22,
      36,
    );
    ctx.save();
    ctx.globalAlpha *= occl;
    ctx.fillRect(x, viewportH - 36, 22, 36);
    ctx.fillStyle = pal.accent + '44';
    ctx.fillRect(x + 4, viewportH - 34, 14, 4);
    ctx.restore();
    ctx.fillStyle = 'rgba(18, 9, 5, 0.62)';
  }

  ctx.translate(0, -frontLayerShiftY());
  for (let i = 0; i < 24; i++) {
    const px = ((i * 173.3 - frontScroll(1.15) - time * (pal.isStorm ? 95 : 34)) % (viewportW + 80) + viewportW + 80) % (viewportW + 80) - 40;
    const py = ((i * 97.1 + Math.sin(time * 1.5 + i) * 42 + time * (pal.isStorm ? 36 : -14)) % viewportH + viewportH) % viewportH;
    ctx.fillStyle = i % 3 === 0 ? pal.accent + '66' : pal.foam;
    ctx.beginPath();
    ctx.arc(px, py, i % 3 === 0 ? 2.4 : 1.9, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
