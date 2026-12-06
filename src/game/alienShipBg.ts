import { FRONT_SLOT, frontLayerShiftY, frontOcclusionAlpha, frontScroll, frontTileSlot } from './frontOcclusion';
import { StageDef } from './types';
import { getEffectiveBgVersion } from './bgVersionChoice';
import { CRACKED_POD_INDEX, drawCreepyPod, drawCreepyPodFloor, podBayCenters } from './alienShipV2/alienPodArt';

// ============================================================================
// THE ALIEN SHIP ("OBLIVION ARK" XENO-DREADNOUGHT) — CINEMA-GRADE 5-STAGE
// MULTI-LAYER PARALLAX, 3-STORY WORLD ARCHITECTURE (UPPER DORSAL SUPERSTRUCTURE
// + MAIN DECK SETPIECES + 2-TIER CUTAWAY SUB-DECK UNDERWORLD) AND NEAR-FOREGROUND
// PARALLAX FRAMING OVERLAY
//   Stage 1: Low-G Docking Hangar   (Ringed Sapphire Gas Giant, Landed Xeno-Dropship & Crane Bays)
//   Stage 2: Plasma Reactor Shaft   (Twin Binary Fusion Stars, Arcing Core Towers & Coolant Sumps)
//   Stage 3: Zero-G Bio-Airlock     (Open Exterior Hull Breach Spacewalk, Asteroid Belt & Specimen Vats)
//   Stage 4: Neural Command Deck    (Galactic Star-Chart Armada, 3D Holo War-Table & Server Catacombs)
//   Stage 5: Singularity Bridge     (Rotating Black Hole w/ Polar Relativistic Jets & Gravity Well)
// ============================================================================

interface AlienStagePalette {
  spaceTop: string;
  spaceMid: string;
  spaceBot: string;
  nebulaA: string;
  nebulaB: string;
  hullFar: string;
  hullMid: string;
  hullBulkhead: string;
  hullTrim: string;
  energyA: string;
  energyB: string;
  warnStripe: string;
  subDeckDark: string;
  subKeelAbyss: string;
  subPipe: string;
  subGlow: string;
  glassTint: string;
  sectorCode: string;
}

const STAGE_PALETTES: Record<number, AlienStagePalette> = {
  1: {
    spaceTop: '#010512',
    spaceMid: '#07152e',
    spaceBot: '#0c2847',
    nebulaA: 'rgba(14, 165, 233, 0.28)',
    nebulaB: 'rgba(56, 189, 248, 0.16)',
    hullFar: '#0a1628',
    hullMid: '#102138',
    hullBulkhead: '#162940',
    hullTrim: '#38bdf8',
    energyA: '#22d3ee',
    energyB: '#f59e0b',
    warnStripe: '#f59e0b',
    subDeckDark: '#07101f',
    subKeelAbyss: '#02060f',
    subPipe: '#1e3a5f',
    subGlow: '#06b6d4',
    glassTint: 'rgba(14, 116, 144, 0.14)',
    sectorCode: 'DOCK-01',
  },
  2: {
    spaceTop: '#020c0c',
    spaceMid: '#072221',
    spaceBot: '#0f3b31',
    nebulaA: 'rgba(16, 185, 129, 0.3)',
    nebulaB: 'rgba(250, 204, 21, 0.16)',
    hullFar: '#091a19',
    hullMid: '#102a27',
    hullBulkhead: '#163530',
    hullTrim: '#34d399',
    energyA: '#10b981',
    energyB: '#fde047',
    warnStripe: '#eab308',
    subDeckDark: '#061412',
    subKeelAbyss: '#020908',
    subPipe: '#1b433a',
    subGlow: '#34d399',
    glassTint: 'rgba(16, 185, 129, 0.13)',
    sectorCode: 'CORE-02',
  },
  3: {
    spaceTop: '#070316',
    spaceMid: '#150d34',
    spaceBot: '#1d2152',
    nebulaA: 'rgba(168, 85, 247, 0.3)',
    nebulaB: 'rgba(45, 212, 191, 0.2)',
    hullFar: '#100c24',
    hullMid: '#1a1538',
    hullBulkhead: '#211c45',
    hullTrim: '#2dd4bf',
    energyA: '#2dd4bf',
    energyB: '#e879f9',
    warnStripe: '#c084fc',
    subDeckDark: '#0a081a',
    subKeelAbyss: '#04030c',
    subPipe: '#2d2457',
    subGlow: '#a855f7',
    glassTint: 'rgba(45, 212, 191, 0.12)',
    sectorCode: 'BIO-03',
  },
  4: {
    spaceTop: '#090318',
    spaceMid: '#1b0b38',
    spaceBot: '#2e1654',
    nebulaA: 'rgba(192, 132, 252, 0.28)',
    nebulaB: 'rgba(251, 191, 36, 0.18)',
    hullFar: '#130b26',
    hullMid: '#1f123b',
    hullBulkhead: '#291a4a',
    hullTrim: '#fbbf24',
    energyA: '#c084fc',
    energyB: '#fbbf24',
    warnStripe: '#fbbf24',
    subDeckDark: '#0d061c',
    subKeelAbyss: '#05020e',
    subPipe: '#382261',
    subGlow: '#e879f9',
    glassTint: 'rgba(168, 85, 247, 0.14)',
    sectorCode: 'CIC-04',
  },
  5: {
    spaceTop: '#01020d',
    spaceMid: '#0b0a29',
    spaceBot: '#1b144a',
    nebulaA: 'rgba(56, 189, 248, 0.32)',
    nebulaB: 'rgba(244, 114, 182, 0.24)',
    hullFar: '#090a1f',
    hullMid: '#121536',
    hullBulkhead: '#191e47',
    hullTrim: '#67e8f9',
    energyA: '#67e8f9',
    energyB: '#f472b6',
    warnStripe: '#fde047',
    subDeckDark: '#060717',
    subKeelAbyss: '#010209',
    subPipe: '#23285e',
    subGlow: '#818cf8',
    glassTint: 'rgba(99, 102, 241, 0.16)',
    sectorCode: 'APEX-05',
  },
};

function getPalette(stage: StageDef): AlienStagePalette {
  const rn = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  return STAGE_PALETTES[rn] || STAGE_PALETTES[1];
}

// ============================================================================
// 1. FAR PARALLAX LAYER — Deep-Space Orbital Vistas, Stage-Unique Celestial
//    Megastructures, Escort Fleets, Warp Streaks & Dual-Plane Exterior Hulls
// ============================================================================
export function drawAlienParallax(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
) {
  const pal = getPalette(stage);
  const rn = Math.max(1, Math.min(5, stage.roomNumber ?? 1));

  // Deep cosmic sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, viewportH);
  sky.addColorStop(0, pal.spaceTop);
  sky.addColorStop(0.55, pal.spaceMid);
  sky.addColorStop(1, pal.spaceBot);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, viewportW, viewportH);

  // Tri-lobe cosmic nebula wash
  const nebX1 = viewportW * 0.25 - (camX * 0.02) % (viewportW * 0.45);
  const neb1 = ctx.createRadialGradient(nebX1, viewportH * 0.28, 18, nebX1, viewportH * 0.28, viewportW * 0.48);
  neb1.addColorStop(0, pal.nebulaA);
  neb1.addColorStop(0.5, pal.nebulaB);
  neb1.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = neb1;
  ctx.fillRect(0, 0, viewportW, viewportH);

  const nebX2 = viewportW * 0.78 - (camX * 0.015) % (viewportW * 0.4);
  const neb2 = ctx.createRadialGradient(nebX2, viewportH * 0.46, 16, nebX2, viewportH * 0.46, viewportW * 0.38);
  neb2.addColorStop(0, pal.nebulaB);
  neb2.addColorStop(0.6, pal.nebulaA);
  neb2.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = neb2;
  ctx.fillRect(0, 0, viewportW, viewportH);

  // Diagonal distant Milky-Way starband glow
  ctx.save();
  ctx.translate(viewportW * 0.5, viewportH * 0.35);
  ctx.rotate(-0.22);
  const band = ctx.createLinearGradient(0, -110, 0, 110);
  band.addColorStop(0, 'rgba(0,0,0,0)');
  band.addColorStop(0.5, pal.nebulaB);
  band.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = band;
  ctx.fillRect(-viewportW, -110, viewportW * 2, 220);
  ctx.restore();

  // Multi-depth starfield + subtle drifting warp-speed star micro-streaks
  for (let i = 0; i < 110; i++) {
    const depthMul = i % 3 === 0 ? 0.012 : i % 3 === 1 ? 0.028 : 0.052;
    const drift = i % 5 === 0 ? time * 14 : 0;
    const sx = (((i * 137.3 - camX * depthMul - drift) % viewportW) + viewportW) % viewportW;
    const sy = ((i * 89.7 + 19) % (viewportH * 0.9));
    const twinkle = 0.25 + Math.sin(time * (2.0 + (i % 5) * 0.48) + i * 1.9) * 0.45;
    const starCol = i % 7 === 0 ? pal.energyA : i % 11 === 0 ? pal.energyB : '#e2e8f0';
    ctx.fillStyle = starCol;
    ctx.globalAlpha = Math.max(0.1, Math.min(0.95, twinkle));
    const sz = i % 6 === 0 ? 2.6 : 1.5;
    if (i % 9 === 0) {
      // Subtle warp-cruise streak
      ctx.fillRect(sx, sy, 14 + (i % 4) * 5, 1.3);
    } else {
      ctx.fillRect(sx, sy, sz, sz);
    }
    if (i % 15 === 0) {
      ctx.fillRect(sx - 3.5, sy + 0.5, 9, 1);
      ctx.fillRect(sx + 0.5, sy - 3.5, 1, 9);
    }
  }
  ctx.globalAlpha = 1;

  // ── STAGE-SPECIFIC CELESTIAL MEGASTRUCTURE BEYOND THE VIEWPORTS ──
  if (rn === 1) {
    // Stage 1 (Low-G Docking Hangar): Colossal Ringed Sapphire Gas Giant + Orbital Shipyard Ring + Patrol Shuttles
    const px = viewportW * 0.7 - camX * 0.032;
    const py = viewportH * 0.31;
    const pr = 104;
    const aura = ctx.createRadialGradient(px, py, pr * 0.65, px, py, pr * 2.6);
    aura.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
    aura.addColorStop(0.55, 'rgba(29, 78, 216, 0.14)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(px, py, pr * 2.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-0.24);
    // Back planetary rings
    ctx.strokeStyle = 'rgba(165, 243, 252, 0.32)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.ellipse(0, 0, pr * 2.2, pr * 0.42, 0, Math.PI, Math.PI * 2);
    ctx.stroke();

    // Planet sphere with crisp limb highlight & swirling storms
    const pg = ctx.createLinearGradient(-pr, -pr, pr, pr);
    pg.addColorStop(0, '#cffafe');
    pg.addColorStop(0.32, '#0284c7');
    pg.addColorStop(0.72, '#1e3a8a');
    pg.addColorStop(1, '#060919');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(0, 0, pr, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, pr, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = 'rgba(186, 230, 253, 0.16)';
    ctx.fillRect(-pr, -pr * 0.45, pr * 2, 12);
    ctx.fillRect(-pr, pr * 0.08, pr * 2, 18);
    ctx.fillStyle = 'rgba(34, 211, 238, 0.2)';
    ctx.beginPath();
    ctx.ellipse(-22, 14, 24, 9, 0.08, 0, Math.PI * 2);
    ctx.fill();
    // Artificial orbital city-lights grid on the planet's night limb!
    ctx.fillStyle = 'rgba(250, 204, 21, 0.55)';
    for (let c = 0; c < 12; c++) {
      ctx.fillRect(pr * 0.25 + ((c * 17) % 52), -36 + ((c * 23) % 72), 2.5, 1.5);
    }
    ctx.restore();

    // Front rings + orbital shipyard drydock station silhouette
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.68)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(0, 0, pr * 2.2, pr * 0.42, 0, 0, Math.PI);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.4)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, pr * 2.55, pr * 0.5, 0, 0, Math.PI);
    ctx.stroke();
    ctx.restore();

    // Escort fighters & orbital freighters drifting past the hangar vista
    for (let s = 0; s < 4; s++) {
      const span = viewportW + 280;
      const fx = (((s * 360 + time * (22 + s * 10) - camX * 0.055) % span) + span) % span - 140;
      const fy = viewportH * (0.16 + s * 0.14);
      const sc = s % 2 === 0 ? 1 : 0.65;
      ctx.fillStyle = 'rgba(12, 28, 52, 0.9)';
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + 54 * sc, fy - 8 * sc);
      ctx.lineTo(fx + 70 * sc, fy + 2 * sc);
      ctx.lineTo(fx + 54 * sc, fy + 11 * sc);
      ctx.lineTo(fx, fy + 7 * sc);
      ctx.closePath();
      ctx.fill();
      // Twin cyan ion engine trails
      const trail = ctx.createLinearGradient(fx - 26 * sc, fy, fx, fy);
      trail.addColorStop(0, 'rgba(34, 211, 238, 0)');
      trail.addColorStop(1, 'rgba(103, 232, 249, 0.85)');
      ctx.fillStyle = trail;
      ctx.fillRect(fx - 26 * sc, fy + 1 * sc, 26 * sc, 4 * sc);
    }
  } else if (rn === 2) {
    // Stage 2 (Plasma Reactor Shaft): Twin Binary Fusion Stars with Spiraling Plasma Corona Stream!
    const bx = viewportW * 0.56 - camX * 0.028;
    const by = viewportH * 0.3;
    const orbit = time * 0.42;
    const s1x = bx + Math.cos(orbit) * 84;
    const s1y = by + Math.sin(orbit) * 28;
    const s2x = bx - Math.cos(orbit) * 84;
    const s2y = by - Math.sin(orbit) * 28;

    // Plasma bridge streaming between the twin binary stars
    ctx.strokeStyle = 'rgba(110, 231, 183, 0.35)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(s1x, s1y);
    ctx.quadraticCurveTo(bx, by - 36, s2x, s2y);
    ctx.stroke();

    for (const [sx, sy, r, isA] of [
      [s1x, s1y, 46, true],
      [s2x, s2y, 32, false],
    ] as const) {
      const g = ctx.createRadialGradient(sx, sy, 4, sx, sy, r * 3.2);
      g.addColorStop(0, isA ? '#ecfdf5' : '#fef9c3');
      g.addColorStop(0.32, isA ? 'rgba(16, 185, 129, 0.52)' : 'rgba(250, 204, 21, 0.48)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, r * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (rn === 3) {
    // Stage 3 (Zero-G Bio-Airlock): Glowing Xeno-Rift Nebula + Tumbling Illuminated Asteroid Belt & Hull Debris!
    for (let a = 0; a < 14; a++) {
      const span = viewportW + 200;
      const ax = (((a * 155 - camX * (0.035 + (a % 3) * 0.022) + time * (7 + (a % 4) * 3.5)) % span) + span) % span - 100;
      const ay = viewportH * (0.12 + ((a * 37) % 58) * 0.01);
      const ar = 11 + (a % 4) * 9;
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(time * (0.14 + (a % 3) * 0.06) * (a % 2 === 0 ? 1 : -1) + a);
      ctx.fillStyle = '#181130';
      ctx.strokeStyle = a % 2 === 0 ? 'rgba(45, 212, 191, 0.55)' : 'rgba(232, 121, 249, 0.5)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let v = 0; v < 7; v++) {
        const va = (v / 7) * Math.PI * 2;
        const vr = ar * (0.7 + ((a * 13 + v * 7) % 5) * 0.11);
        const vx = Math.cos(va) * vr;
        const vy = Math.sin(va) * vr;
        if (v === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Glowing xeno-crystal vein embedded inside asteroid
      ctx.fillStyle = a % 2 === 0 ? 'rgba(45, 212, 191, 0.55)' : 'rgba(232, 121, 249, 0.55)';
      ctx.fillRect(-ar * 0.25, -2, ar * 0.5, 3);
      ctx.restore();
    }
  } else if (rn === 4) {
    // Stage 4 (Neural Command Deck): Colossal 3D Galactic Star-Map Orrery + Dreadnought Fleet Silhouettes
    const cx = viewportW * 0.56 - (camX * 0.025) % 200;
    const cy = viewportH * 0.34;
    ctx.save();
    ctx.translate(cx, cy);
    for (let ring = 1; ring <= 4; ring++) {
      ctx.strokeStyle = ring % 2 === 0 ? 'rgba(251, 191, 36, 0.28)' : 'rgba(192, 132, 252, 0.26)';
      ctx.lineWidth = ring === 2 ? 2.2 : 1.3;
      ctx.setLineDash(ring === 3 ? [10, 8] : []);
      ctx.beginPath();
      ctx.ellipse(0, 0, ring * 74, ring * 28, -0.18, 0, Math.PI * 2);
      ctx.stroke();
      const na = time * (0.5 / ring) + ring * 1.9;
      const nx = Math.cos(na) * ring * 74;
      const ny = Math.sin(na) * ring * 28;
      ctx.fillStyle = ring % 2 === 0 ? '#fde047' : '#e879f9';
      ctx.beginPath();
      ctx.arc(nx * Math.cos(-0.18) - ny * Math.sin(-0.18), nx * Math.sin(-0.18) + ny * Math.cos(-0.18), 3.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.setLineDash([]);
    ctx.restore();
  } else {
    // Stage 5 (Singularity Bridge): COLOSSAL BLACK HOLE WITH RELATIVISTIC POLAR JETS & ACCRETION DISK!
    const bx = viewportW * 0.52 - camX * 0.02;
    const by = viewportH * 0.35;
    const coreR = 68;

    // Relativistic polar plasma jets firing vertically from both poles of the Singularity!
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-0.2);
    const jetGrad = ctx.createLinearGradient(0, -viewportH * 0.5, 0, viewportH * 0.5);
    jetGrad.addColorStop(0, 'rgba(103, 232, 249, 0)');
    jetGrad.addColorStop(0.35, 'rgba(103, 232, 249, 0.28)');
    jetGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.55)');
    jetGrad.addColorStop(0.65, 'rgba(244, 114, 182, 0.28)');
    jetGrad.addColorStop(1, 'rgba(244, 114, 182, 0)');
    ctx.fillStyle = jetGrad;
    ctx.beginPath();
    ctx.moveTo(-8, -coreR);
    ctx.lineTo(-34, -viewportH * 0.55);
    ctx.lineTo(34, -viewportH * 0.55);
    ctx.lineTo(8, -coreR);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-8, coreR);
    ctx.lineTo(-34, viewportH * 0.55);
    ctx.lineTo(34, viewportH * 0.55);
    ctx.lineTo(8, coreR);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Gravitational lensing halo
    const lens = ctx.createRadialGradient(bx, by, coreR * 0.9, bx, by, coreR * 4.8);
    lens.addColorStop(0, 'rgba(255, 255, 255, 0.62)');
    lens.addColorStop(0.18, 'rgba(103, 232, 249, 0.48)');
    lens.addColorStop(0.42, 'rgba(129, 140, 248, 0.28)');
    lens.addColorStop(0.7, 'rgba(244, 114, 182, 0.16)');
    lens.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = lens;
    ctx.beginPath();
    ctx.arc(bx, by, coreR * 4.8, 0, Math.PI * 2);
    ctx.fill();

    // Spinning accretion rings
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-0.2);
    for (let k = 0; k < 5; k++) {
      const rr = coreR * (1.7 + k * 0.48);
      ctx.strokeStyle =
        k === 0
          ? 'rgba(254, 249, 195, 0.85)'
          : k === 1
            ? 'rgba(103, 232, 249, 0.68)'
            : k === 2
              ? 'rgba(192, 132, 252, 0.5)'
              : 'rgba(244, 114, 182, 0.34)';
      ctx.lineWidth = Math.max(1.5, 6 - k * 1.1);
      ctx.setLineDash([32 + k * 14, 10 + k * 6]);
      ctx.lineDashOffset = -time * (54 - k * 9);
      ctx.beginPath();
      ctx.ellipse(0, 0, rr, rr * 0.27, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.fillStyle = '#010108';
    ctx.beginPath();
    ctx.arc(0, 0, coreR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.95)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, 0, coreR + 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Far exterior starship spine trusses & dorsal fins (0.12x parallax)
  const ribSpan = 380;
  const ribShift = -((camX * 0.12) % ribSpan);
  ctx.fillStyle = pal.hullFar;
  for (let x = ribShift - ribSpan; x < viewportW + ribSpan; x += ribSpan) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 40, 0);
    ctx.lineTo(x + 84, viewportH);
    ctx.lineTo(x + 38, viewportH);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = pal.hullMid;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x + 40, 62);
    ctx.lineTo(x + ribSpan - 12, 235);
    ctx.moveTo(x + 52, viewportH - 180);
    ctx.lineTo(x + ribSpan - 10, viewportH - 42);
    ctx.stroke();
    const glowA = 0.18 + Math.sin(time * 2.6 + x * 0.02) * 0.11;
    ctx.fillStyle = pal.energyA;
    ctx.globalAlpha = glowA;
    ctx.fillRect(x + 18, 36, 3.5, viewportH - 72);
    ctx.globalAlpha = 1;
    ctx.fillStyle = pal.hullFar;
  }

  // Mid-far exterior starship hull wings & antennae silhouettes (0.24x parallax)
  const ridgeSpan = 300;
  const ridgeShift = -((camX * 0.24) % ridgeSpan);
  ctx.fillStyle = pal.hullMid;
  for (let x = ridgeShift - ridgeSpan; x < viewportW + ridgeSpan; x += ridgeSpan) {
    const h = 95 + Math.abs(Math.sin(x * 0.015 + rn)) * 82;
    ctx.beginPath();
    ctx.moveTo(x, viewportH);
    ctx.lineTo(x + 24, viewportH - h);
    ctx.lineTo(x + ridgeSpan - 44, viewportH - h);
    ctx.lineTo(x + ridgeSpan - 18, viewportH - h * 0.52);
    ctx.lineTo(x + ridgeSpan, viewportH);
    ctx.closePath();
    ctx.fill();
    // Blinking red/cyan navigation spire tip
    const blink = Math.sin(time * 4 + x * 0.03) > 0.2;
    ctx.fillStyle = blink ? pal.energyB : pal.energyA;
    ctx.globalAlpha = 0.65;
    ctx.fillRect(x + 46, viewportH - h - 18, 2, 18);
    ctx.fillRect(x + 44, viewportH - h - 20, 6, 3);
    ctx.globalAlpha = 1;
    ctx.fillStyle = pal.hullMid;
  }
}

// ============================================================================
// 2. WORLD-SPACE 3-STORY STARSHIP ARCHITECTURE
//    (A) UPPER DORSAL SUPERSTRUCTURE & SPACEWALK BREACH (y = 0..490)
//    (B) MAIN DECK INTERIOR & STAGE-UNIQUE SETPIECES (y = 490..floorY)
//    (C) 2-TIER CUTAWAY SUB-DECK MAINTENANCE & COOLANT UNDERWORLD (below floorY)
// ============================================================================
export function drawAlienArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number
) {
  const pal = getPalette(stage);
  const rn = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const worldW = stage.worldWidth;
  const worldH = stage.worldHeight;
  const floorY = stage.floorY;

  // ──────────────────────────────────────────────────────────────────────────
  // (A) UPPER DORSAL CEILING SUPERSTRUCTURE (Stage 3 first half is OPEN OUTER-SPACE HULL BREACH!)
  // ──────────────────────────────────────────────────────────────────────────
  const ceilStartX = rn === 3 ? 1950 : 0;
  if (ceilStartX < worldW) {
    const ceilGrad = ctx.createLinearGradient(0, 0, 0, 175);
    ceilGrad.addColorStop(0, '#040812');
    ceilGrad.addColorStop(0.62, pal.hullFar);
    ceilGrad.addColorStop(1, 'rgba(6, 14, 28, 0.12)');
    ctx.fillStyle = ceilGrad;
    ctx.fillRect(ceilStartX, 0, worldW - ceilStartX, 175);

    for (let x = ceilStartX; x < worldW; x += 260) {
      ctx.fillStyle = pal.hullBulkhead;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 240, 0);
      ctx.lineTo(x + 216, 78);
      ctx.lineTo(x + 24, 78);
      ctx.closePath();
      ctx.fill();

      const p = 0.45 + Math.sin(time * 2.8 + x * 0.015) * 0.25;
      ctx.fillStyle = pal.energyA;
      ctx.globalAlpha = p;
      ctx.fillRect(x + 48, 66, 144, 5);
      ctx.globalAlpha = 1;

      // Overhead gantry rail clamps & status diode
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x + 114, 78, 12, 52);
      ctx.fillStyle = pal.hullTrim;
      ctx.fillRect(x + 110, 126, 20, 4);
    }
  }

  // Stage 3 Torn Exterior Hull Breach Ribs along x = 1880..1990 (dramatic transition from Open Space to Pressurized Lab!)
  if (rn === 3) {
    ctx.fillStyle = '#181336';
    for (let k = 0; k < 5; k++) {
      const rx = 1950;
      const ry = 24 + k * 72;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 44 - (k % 2) * 28, ry + 14);
      ctx.lineTo(rx - 22, ry + 34);
      ctx.lineTo(rx, ry + 42);
      ctx.closePath();
      ctx.fill();
    }
    // Crackling turquoise atmospheric containment force-field curtain across the hull breach!
    const ffGrad = ctx.createLinearGradient(1920, 0, 1980, 0);
    ffGrad.addColorStop(0, 'rgba(45, 212, 191, 0)');
    ffGrad.addColorStop(0.5, 'rgba(45, 212, 191, 0.28)');
    ffGrad.addColorStop(1, 'rgba(45, 212, 191, 0)');
    ctx.fillStyle = ffGrad;
    ctx.fillRect(1920, 60, 60, floorY - 60);
  }

  // ──────────────────────────────────────────────────────────────────────────
  // (B) MAIN & UPPER DECK BULKHEAD RIBS + STAGE-UNIQUE SETPIECES
  // ──────────────────────────────────────────────────────────────────────────
  const bayW = 380;
  for (let x = 80; x < worldW - 80; x += bayW) {
    // Stage 3 exterior spacewalk section (x < 1900) leaves the sky wide open to deep space!
    const isSpacewalkZone = rn === 3 && x < 1850;
    if (!isSpacewalkZone) {
      // Sweeping armored starship bulkhead rib
      ctx.fillStyle = 'rgba(10, 18, 34, 0.84)';
      ctx.beginPath();
      ctx.moveTo(x, 78);
      ctx.lineTo(x + 46, 78);
      ctx.lineTo(x + 38, floorY);
      ctx.lineTo(x - 8, floorY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.fillRect(x + 38, 82, 4, floorY - 82);
      const pulse = 0.35 + Math.sin(time * 3.1 + x * 0.014) * 0.22;
      ctx.fillStyle = pal.energyA;
      ctx.globalAlpha = pulse;
      ctx.fillRect(x + 17, 108, 5, floorY - 130);
      ctx.globalAlpha = 1;

      // Upper-deck glass mullion divider beam
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.fillRect(x + 42, 495, bayW - 46, 16);
      ctx.fillStyle = pal.hullTrim;
      ctx.globalAlpha = 0.26;
      ctx.fillRect(x + 46, 501, bayW - 54, 3);
      ctx.globalAlpha = 1;

      // Giant beveled octagonal starship viewport frame with HUD targeting ticks
      const vx = x + 66;
      const vy = 154;
      const vw = bayW - 104;
      const vh = 296;
      ctx.fillStyle = pal.glassTint;
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.25)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(vx + 24, vy);
      ctx.lineTo(vx + vw - 24, vy);
      ctx.lineTo(vx + vw, vy + 24);
      ctx.lineTo(vx + vw, vy + vh - 24);
      ctx.lineTo(vx + vw - 24, vy + vh);
      ctx.lineTo(vx + 24, vy + vh);
      ctx.lineTo(vx, vy + vh - 24);
      ctx.lineTo(vx, vy + 24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Diagonal glass reflection glint + corner HUD ticks
      ctx.fillStyle = 'rgba(224, 242, 254, 0.05)';
      ctx.beginPath();
      ctx.moveTo(vx + 38, vy + 8);
      ctx.lineTo(vx + 102, vy + 8);
      ctx.lineTo(vx + 42, vy + vh - 8);
      ctx.lineTo(vx + 12, vy + vh - 8);
      ctx.closePath();
      ctx.fill();

      // Faint holographic sector stencil on bulkhead
      ctx.fillStyle = pal.energyA;
      ctx.globalAlpha = 0.22;
      ctx.font = 'bold 11px monospace';
      ctx.fillText(pal.sectorCode, x + 58, 530);
      ctx.globalAlpha = 1;
    }

    // ── STAGE-UNIQUE ARCHITECTURAL CENTERPIECES INSIDE EACH BAY ──
    const midX = x + bayW * 0.52;
    if (rn === 1) {
      // Stage 1: Docked Hangar Bay Blast Doors + Articulated Overhead Gantry Crane Claw
      ctx.fillStyle = 'rgba(14, 27, 46, 0.86)';
      ctx.fillRect(midX - 84, floorY - 220, 168, 220);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.36)';
      ctx.lineWidth = 2;
      ctx.strokeRect(midX - 84, floorY - 220, 168, 220);
      // Hazard stripe lintel
      ctx.fillStyle = pal.warnStripe;
      ctx.globalAlpha = 0.45;
      for (let s = -76; s < 70; s += 20) {
        ctx.beginPath();
        ctx.moveTo(midX + s, floorY - 220);
        ctx.lineTo(midX + s + 10, floorY - 220);
        ctx.lineTo(midX + s + 2, floorY - 204);
        ctx.lineTo(midX + s - 8, floorY - 204);
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      // Overhead robotic crane arm swaying gently in upper hangar
      const sway = Math.sin(time * 1.4 + x * 0.01) * 12;
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.82)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(midX, 78);
      ctx.lineTo(midX + sway, 206);
      ctx.stroke();
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(midX + sway - 26, 202, 52, 16);
      ctx.fillStyle = pal.warnStripe;
      ctx.fillRect(midX + sway - 18, 207, 36, 5);
    } else if (rn === 2) {
      // Stage 2: Giant Vertical Plasma Fusion Core Cylinders with Arcing Energy Bolts!
      const colW = 62;
      const coreGrad = ctx.createLinearGradient(midX - colW / 2, 0, midX + colW / 2, 0);
      coreGrad.addColorStop(0, 'rgba(6, 78, 59, 0.22)');
      coreGrad.addColorStop(0.5, 'rgba(52, 211, 153, 0.52)');
      coreGrad.addColorStop(1, 'rgba(6, 78, 59, 0.22)');
      ctx.fillStyle = coreGrad;
      ctx.fillRect(midX - colW / 2, 96, colW, floorY - 96);
      // Rising plasma energy pulses inside cylinder
      for (let pIdx = 0; pIdx < 5; pIdx++) {
        const py = floorY - (((time * 145 + pIdx * 185 + x) % (floorY - 130)) + 16);
        ctx.fillStyle = 'rgba(254, 240, 138, 0.68)';
        ctx.fillRect(midX - 20, py, 40, 11);
      }
      // Magnetic containment ring collars + crackling lightning ticks
      for (let ry = 170; ry < floorY - 40; ry += 105) {
        ctx.fillStyle = '#0d211e';
        ctx.fillRect(midX - 42, ry, 84, 15);
        ctx.fillStyle = pal.energyB;
        ctx.globalAlpha = 0.62;
        ctx.fillRect(midX - 34, ry + 5, 68, 3.5);
        ctx.globalAlpha = 1;
      }
    } else if (rn === 3 && !isSpacewalkZone) {
      if (stage.raidId === 'alien_ship' && getEffectiveBgVersion('alien_ship') === 'old') {
        // Stage 3 Pressurized Bio-Lab: Giant Glowing Cryo-Specimen Stasis Cylinders!
        const tankW = 84;
        const tankH = 210;
        const ty = floorY - 250;
        const tankGrad = ctx.createLinearGradient(midX - tankW / 2, ty, midX + tankW / 2, ty);
        tankGrad.addColorStop(0, 'rgba(17, 94, 89, 0.34)');
        tankGrad.addColorStop(0.5, 'rgba(45, 212, 191, 0.32)');
        tankGrad.addColorStop(1, 'rgba(88, 28, 135, 0.36)');
        ctx.fillStyle = tankGrad;
        ctx.fillRect(midX - tankW / 2, ty, tankW, tankH);
        ctx.strokeStyle = 'rgba(94, 234, 212, 0.5)';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(midX - tankW / 2, ty, tankW, tankH);
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(midX - tankW / 2 - 7, ty - 16, tankW + 14, 18);
        ctx.fillRect(midX - tankW / 2 - 7, ty + tankH - 2, tankW + 14, 24);
        const bob = Math.sin(time * 1.9 + x * 0.03) * 9;
        ctx.fillStyle = 'rgba(15, 10, 34, 0.72)';
        ctx.beginPath();
        ctx.ellipse(midX, ty + tankH * 0.48 + bob, 18, 28, 0.14, 0, Math.PI * 2);
        ctx.fill();
        for (let b = 0; b < 4; b++) {
          const by = ty + tankH - (((time * 38 + b * 54 + x) % (tankH - 18)) + 8);
          ctx.fillStyle = 'rgba(167, 243, 208, 0.65)';
          ctx.beginPath();
          ctx.arc(midX - 21 + b * 14, by, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Stage 3 Pressurized Bio-Lab: creepy liquid stasis pods v2 (pre-baked sprites, alienShipV2/alienPodArt.ts)
        const podIdx = Math.round((x - 1980) / bayW);
        drawCreepyPod(ctx, midX, floorY, podIdx, podIdx === CRACKED_POD_INDEX, time);
      }
    } else if (rn === 4) {
      // Stage 4: Glowing 3D Holographic War-Table Projectors & Imperial Alien Glyph Obelisks!
      const py = floorY - 185;
      const cone = ctx.createLinearGradient(midX, py - 95, midX, floorY - 20);
      cone.addColorStop(0, 'rgba(251, 191, 36, 0.05)');
      cone.addColorStop(0.5, 'rgba(192, 132, 252, 0.24)');
      cone.addColorStop(1, 'rgba(192, 132, 252, 0.02)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(midX - 82, py - 76);
      ctx.lineTo(midX + 82, py - 76);
      ctx.lineTo(midX + 28, floorY - 24);
      ctx.lineTo(midX - 28, floorY - 24);
      ctx.closePath();
      ctx.fill();
      ctx.save();
      ctx.translate(midX, py - 8 + Math.sin(time * 2 + x) * 6);
      ctx.rotate(time * 0.55 + x * 0.01);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.62)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let s = 0; s < 6; s++) {
        const a = (s / 6) * Math.PI * 2;
        const hx = Math.cos(a) * 32;
        const hy = Math.sin(a) * 32;
        if (s === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#1e1038';
      ctx.fillRect(midX - 38, floorY - 32, 76, 32);
      ctx.fillStyle = pal.energyB;
      ctx.fillRect(midX - 28, floorY - 28, 56, 3.5);
    } else if (rn === 5) {
      // Stage 5: Cathedral-Scale Singularity Stabilizer Arcs!
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.36)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(midX, floorY - 265, 118, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(244, 114, 182, 0.3)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(midX, floorY - 265, 90, Math.PI * 0.1, Math.PI * 0.9);
      ctx.stroke();
    }
  }

  // Stage 1 Signature Background Landmark: Colossal Docked Xeno-Dropship Fuselage Silhouette (x = 1120..2380)!
  if (rn === 1) {
    ctx.save();
    const sx = 1180;
    const sy = 590;
    const sw = 1140;
    const sh = 320;
    const shipGrad = ctx.createLinearGradient(sx, sy, sx, sy + sh);
    shipGrad.addColorStop(0, 'rgba(20, 38, 62, 0.72)');
    shipGrad.addColorStop(0.55, 'rgba(12, 24, 42, 0.82)');
    shipGrad.addColorStop(1, 'rgba(6, 12, 24, 0.9)');
    ctx.fillStyle = shipGrad;
    ctx.beginPath();
    ctx.moveTo(sx + 160, sy);
    ctx.lineTo(sx + sw - 210, sy);
    ctx.lineTo(sx + sw, sy + 145);
    ctx.lineTo(sx + sw - 120, sy + sh);
    ctx.lineTo(sx + 90, sy + sh);
    ctx.lineTo(sx, sy + 175);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    // Glowing cockpit canopy visor + engine intake vents on dropship hull
    ctx.fillStyle = 'rgba(34, 211, 238, 0.28)';
    ctx.beginPath();
    ctx.moveTo(sx + sw - 210, sy + 34);
    ctx.lineTo(sx + sw - 70, sy + 124);
    ctx.lineTo(sx + sw - 150, sy + 138);
    ctx.lineTo(sx + sw - 250, sy + 64);
    ctx.closePath();
    ctx.fill();
    // Pulsing thruster nacelle rings on left tail of docked dropship
    const engPulse = 0.4 + Math.sin(time * 4.5) * 0.22;
    ctx.fillStyle = `rgba(34, 211, 238, ${engPulse})`;
    ctx.fillRect(sx + 24, sy + 130, 18, 95);
    ctx.fillStyle = `rgba(245, 158, 11, ${engPulse})`;
    ctx.fillRect(sx + 54, sy + 152, 12, 54);
    ctx.restore();
  }

  // ──────────────────────────────────────────────────────────────────────────
  // (C) 2-TIER CUTAWAY SUB-DECK MAINTENANCE & COOLANT UNDERWORLD (below floorY)
  // ──────────────────────────────────────────────────────────────────────────
  if (worldH > floorY + 260) {
    const subStart = floorY + 55;
    const subGrad = ctx.createLinearGradient(0, subStart, 0, worldH);
    subGrad.addColorStop(0, pal.subDeckDark);
    subGrad.addColorStop(0.5, '#040814');
    subGrad.addColorStop(1, pal.subKeelAbyss);
    ctx.fillStyle = subGrad;
    ctx.fillRect(0, subStart, worldW, worldH - subStart);

    // Mid-subdeck armored structural deck divider beam
    const midTierY = floorY + 325;
    ctx.fillStyle = pal.subPipe;
    ctx.globalAlpha = 0.52;
    ctx.fillRect(0, midTierY, worldW, 20);
    ctx.fillStyle = pal.subGlow;
    ctx.globalAlpha = 0.24;
    ctx.fillRect(0, midTierY + 8, worldW, 4);
    ctx.globalAlpha = 1;

    // 3 Depth-Layered Horizontal Pressurized Coolant Pipelines running across the sub-decks
    for (const [pipeY, pipeH, alpha] of [
      [floorY + 138, 28, 0.48],
      [floorY + 248, 22, 0.4],
      [floorY + 412, 30, 0.44],
    ] as const) {
      ctx.fillStyle = pal.subPipe;
      ctx.globalAlpha = alpha;
      ctx.fillRect(0, pipeY, worldW, pipeH);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.09)';
      ctx.fillRect(0, pipeY + 3, worldW, 5);
      for (let px = 90; px < worldW; px += 220) {
        ctx.fillStyle = '#070c19';
        ctx.globalAlpha = 0.85;
        ctx.fillRect(px, pipeY - 4, 14, pipeH + 8);
        const gp = 0.28 + Math.sin(time * 3.4 + px * 0.02 + pipeY) * 0.2;
        ctx.fillStyle = pal.energyA;
        ctx.globalAlpha = gp;
        ctx.fillRect(px + 60, pipeY + pipeH * 0.3, 46, pipeH * 0.4);
      }
      ctx.globalAlpha = 1;
    }

    // Backlit Spinning Ventilation Intake Turbines recessed into the lower hull wall!
    for (let tx = 260; tx < worldW - 200; tx += 500) {
      const ty = floorY + 215;
      const tr = 62;
      ctx.save();
      ctx.translate(tx, ty);
      // Warm/cool backlit chamber glow behind spinning turbine blades
      const bgGlow = ctx.createRadialGradient(0, 0, 8, 0, 0, tr);
      bgGlow.addColorStop(0, pal.nebulaA);
      bgGlow.addColorStop(1, '#02050d');
      ctx.fillStyle = bgGlow;
      ctx.beginPath();
      ctx.arc(0, 0, tr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.26)';
      ctx.lineWidth = 4.5;
      ctx.stroke();

      ctx.rotate(time * 1.2 + tx * 0.01);
      ctx.fillStyle = pal.hullBulkhead;
      for (let b = 0; b < 6; b++) {
        ctx.rotate((Math.PI * 2) / 6);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(tr - 7, -10);
        ctx.lineTo(tr - 5, 9);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = pal.subGlow;
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Vertical armored sub-deck stanchions + blinking diagnostic server racks (extra dense in Stage 4!)
    const rackStep = rn === 4 ? 240 : 340;
    for (let sx = 160; sx < worldW; sx += rackStep) {
      ctx.fillStyle = 'rgba(11, 20, 38, 0.82)';
      ctx.fillRect(sx, subStart, 32, worldH - subStart);
      for (let led = 0; led < 6; led++) {
        const blink = 0.2 + Math.sin(time * (3.5 + led * 0.7) + sx * 0.04) * 0.25;
        ctx.fillStyle = led % 2 === 0 ? pal.energyA : pal.energyB;
        ctx.globalAlpha = Math.max(0.08, blink);
        ctx.fillRect(sx + 9, subStart + 36 + led * 44, 14, 14);
      }
      ctx.globalAlpha = 1;
    }

    // Deep Keel Warp-Coolant Sump radiant upward glow
    const sumpGrad = ctx.createLinearGradient(0, worldH - 240, 0, worldH);
    sumpGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    sumpGrad.addColorStop(0.6, pal.nebulaA);
    sumpGrad.addColorStop(1, pal.nebulaB);
    ctx.fillStyle = sumpGrad;
    ctx.fillRect(0, worldH - 240, worldW, 240);
  }
}

// ============================================================================
// 3. NEAR-FOREGROUND STARSHIP PARALLAX LAYER (drawn AFTER player & tiles!)
//    Overhead dorsal girders, hanging braided fiber-optic cables, occasional
//    soft silhouette extreme-foreground structural struts (1.38x), bottom sub-deck
//    flange rivets & zero-G ionized sparks — center combat zone stays 100% clear!
// ============================================================================
export function drawAlienForeground(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
) {
  const pal = getPalette(stage);
  ctx.save();
  ctx.translate(0, frontLayerShiftY());

  // Hull struts, brackets, and the deck flange are stuck to the world (parallax 1).
  const pillarSpan = 1260;
  const pillarShift = -((frontScroll(1.38) % pillarSpan));
  ctx.fillStyle = 'rgba(3, 6, 16, 0.24)';
  for (let x = pillarShift - pillarSpan; x < viewportW + pillarSpan; x += pillarSpan) {
    ctx.save();
    ctx.globalAlpha *= frontOcclusionAlpha(
      frontTileSlot(FRONT_SLOT.alien, Math.floor((frontScroll(1.38) - x) / pillarSpan)),
      x - 16,
      0,
      64,
      viewportH,
    );
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 48, 0);
    ctx.lineTo(x + 28, viewportH);
    ctx.lineTo(x - 16, viewportH);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Overhead silhouette dorsal framing brackets & swaying braided plasma cables (1.26x parallax)
  const fgSpan = 540;
  const fgShift = -((frontScroll(1.26) % fgSpan));
  for (let x = fgShift - fgSpan; x < viewportW + fgSpan; x += fgSpan) {
    const occl = frontOcclusionAlpha(
      frontTileSlot(FRONT_SLOT.alien + 16, Math.floor((frontScroll(1.26) - x) / fgSpan)),
      x,
      0,
      fgSpan,
      96,
    );
    ctx.save();
    ctx.globalAlpha *= occl;
    ctx.fillStyle = 'rgba(3, 7, 18, 0.84)';
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 102, 0);
    ctx.lineTo(x + 62, 50);
    ctx.lineTo(x + 20, 50);
    ctx.closePath();
    ctx.fill();

    // Blinking aviation clearance LED bar
    const blink = 0.42 + Math.sin(time * 4.2 + x * 0.03) * 0.36;
    ctx.fillStyle = pal.energyA;
    ctx.globalAlpha = blink * occl;
    ctx.fillRect(x + 32, 37, 22, 3.5);
    ctx.globalAlpha = occl;

    // Double catenary braided plasma cables looping along upper border
    const sag = 76 + Math.sin(time * 1.35 + x * 0.01) * 5;
    ctx.strokeStyle = 'rgba(5, 10, 22, 0.72)';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(x + 60, 44);
    ctx.quadraticCurveTo(x + fgSpan * 0.5, sag, x + fgSpan + 22, 44);
    ctx.stroke();

    ctx.strokeStyle = pal.energyA;
    ctx.globalAlpha = 0.26 * occl;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x + 60, 45);
    ctx.quadraticCurveTo(x + fgSpan * 0.5, sag + 1, x + fgSpan + 22, 45);
    ctx.stroke();
    ctx.restore();
  }

  // Lower-edge foreground riveted starship deck flange silhouettes (1.22x parallax, bottom 28px only!)
  const botSpan = 420;
  const botShift = -((frontScroll(1.22) % botSpan));
  ctx.fillStyle = 'rgba(3, 6, 16, 0.75)';
  for (let x = botShift - botSpan; x < viewportW + botSpan; x += botSpan) {
    const occl = frontOcclusionAlpha(
      frontTileSlot(FRONT_SLOT.alien + 32, Math.floor((frontScroll(1.22) - x) / botSpan)),
      x,
      viewportH - 22,
      140,
      22,
    );
    ctx.save();
    ctx.globalAlpha *= occl;
    ctx.beginPath();
    ctx.moveTo(x, viewportH);
    ctx.lineTo(x + 22, viewportH - 22);
    ctx.lineTo(x + 118, viewportH - 22);
    ctx.lineTo(x + 140, viewportH);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = pal.energyB;
    ctx.globalAlpha = 0.25 * occl;
    ctx.fillRect(x + 42, viewportH - 16, 56, 2.5);
    ctx.restore();
    ctx.fillStyle = 'rgba(3, 6, 16, 0.75)';
  }

  ctx.translate(0, -frontLayerShiftY());
  // Motes stay a screen-space shimmer. The struts above scroll with the floor.
  for (let i = 0; i < 26; i++) {
    const mx = (((i * 113 - frontScroll(1.16) + time * (18 + (i % 4) * 7)) % viewportW) + viewportW) % viewportW;
    const my = (((i * 79 - time * (12 + (i % 3) * 5)) % viewportH) + viewportH) % viewportH;
    const alpha = 0.16 + Math.sin(time * 3.5 + i * 1.7) * 0.15;
    ctx.fillStyle = i % 3 === 0 ? pal.energyB : pal.energyA;
    ctx.globalAlpha = Math.max(0.05, alpha);
    ctx.beginPath();
    ctx.arc(mx, my, i % 4 === 0 ? 2.3 : 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Soft bottom deck shadow gradient
  const botGrad = ctx.createLinearGradient(0, viewportH - 46, 0, viewportH);
  botGrad.addColorStop(0, 'rgba(2, 6, 20, 0)');
  botGrad.addColorStop(1, 'rgba(2, 6, 20, 0.36)');
  ctx.fillStyle = botGrad;
  ctx.fillRect(0, viewportH - 46, viewportW, 46);

  ctx.restore();
}

/** Room 3 (Zero-G Bio-Airlock): the breached pod's puddle, drawn after the tiles so it sits on the deck. */
export function drawAlienPodFloorDecals(ctx: CanvasRenderingContext2D, stage: StageDef, time: number): void {
  if (stage.raidId !== 'alien_ship' || (stage.roomNumber ?? 1) !== 3 || stage.isCamp || getEffectiveBgVersion('alien_ship') === 'old') return;
  const c = podBayCenters(stage.worldWidth)[CRACKED_POD_INDEX];
  if (c !== undefined) drawCreepyPodFloor(ctx, c, stage.floorY, time);
}
