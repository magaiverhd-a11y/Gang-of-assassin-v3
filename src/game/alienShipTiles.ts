import { Platform } from './types';

// ============================================================================
// THE ALIEN SHIP ("OBLIVION ARK") — MULTI-PASS VOLUMETRIC SCI-FI TILE RENDERER
// 12 Bespoke Xeno-Tech Starship Tiles across 5 Stage Palettes (Rooms 1..5):
//   * alien_hull_deck     (Multi-strata cutaway hull cross-section: hex armor, wire looms & underside ribs!)
//   * alien_dropship_hull (Swept biomechanical xeno-dropship wing/fuselage deck with glowing intakes)
//   * alien_reactor_ring  (Curved fusion containment ring catwalk with arcing plasma coils & stator ribs)
//   * alien_holo_bridge   (Volumetric hardlight force-field bridge with emitter blooms & hex scanlines)
//   * alien_grav_lift     (Towering volumetric anti-grav tractor-beam column with dual-helix rings)
//   * alien_cryo_vent     (Directional zero-G vector-thruster pad with angled ion exhaust ribbons)
//   * alien_mag_rail      (High-speed electromagnetic induction rail with racing neon-chevron waves)
//   * alien_stasis_pod    (Hovering anti-grav saucer pad with twin thruster plumes & gyroscopic ring)
//   * alien_warp_pad      (Swirling quantum mini-singularity vault pad with crackling twin pylons)
//   * alien_cryo_gantry   (Heavy upper-hull steel truss catwalk with hanging optic cables & beacons)
//   * alien_conduit_pipe  (Pressurized sub-deck coolant pipeline with animated bubbling sight-glass)
//   * alien_core_floor    (Deep under-hull sub-keel decking with glowing louvered cooling vents)
//   * grate / pillar / boss_floor (Laser-grid hatch, glyph telemetry bulkhead, command dais)
// ============================================================================

interface AlienTilePalette {
  hullTop: string;
  hullMid: string;
  hullDeep: string;
  hullLine: string;
  trim: string;
  energyA: string;
  energyB: string;
  holoCore: string;
  warn: string;
  pipeMetal: string;
  coreFloor: string;
  warpOuter: string;
  warpInner: string;
  copper: string;
}

const TILE_PALETTES: Record<number, AlienTilePalette> = {
  1: {
    hullTop: '#243b55',
    hullMid: '#152538',
    hullDeep: '#0a1320',
    hullLine: '#38587a',
    trim: '#38bdf8',
    energyA: '#22d3ee',
    energyB: '#f59e0b',
    holoCore: '#cffafe',
    warn: '#f59e0b',
    pipeMetal: '#1e3a5f',
    coreFloor: '#0d1b2e',
    warpOuter: '#0284c7',
    warpInner: '#a5f3fc',
    copper: '#d97706',
  },
  2: {
    hullTop: '#1f3d36',
    hullMid: '#122622',
    hullDeep: '#091512',
    hullLine: '#316156',
    trim: '#34d399',
    energyA: '#10b981',
    energyB: '#fde047',
    holoCore: '#d1fae5',
    warn: '#eab308',
    pipeMetal: '#1b433a',
    coreFloor: '#0c1f1b',
    warpOuter: '#059669',
    warpInner: '#fef08a',
    copper: '#ca8a04',
  },
  3: {
    hullTop: '#2c2454',
    hullMid: '#1a1538',
    hullDeep: '#0e0b21',
    hullLine: '#4a3d87',
    trim: '#2dd4bf',
    energyA: '#2dd4bf',
    energyB: '#e879f9',
    holoCore: '#ccfbf1',
    warn: '#c084fc',
    pipeMetal: '#2e2459',
    coreFloor: '#120e2b',
    warpOuter: '#9333ea',
    warpInner: '#99f6e4',
    copper: '#a855f7',
  },
  4: {
    hullTop: '#36215c',
    hullMid: '#21133b',
    hullDeep: '#120921',
    hullLine: '#5a3b94',
    trim: '#fbbf24',
    energyA: '#c084fc',
    energyB: '#fbbf24',
    holoCore: '#fef3c7',
    warn: '#fbbf24',
    pipeMetal: '#3a2263',
    coreFloor: '#160d29',
    warpOuter: '#7c3aed',
    warpInner: '#fde68a',
    copper: '#f59e0b',
  },
  5: {
    hullTop: '#232959',
    hullMid: '#141838',
    hullDeep: '#090b1f',
    hullLine: '#3f4b96',
    trim: '#67e8f9',
    energyA: '#67e8f9',
    energyB: '#f472b6',
    holoCore: '#e0f2fe',
    warn: '#fde047',
    pipeMetal: '#252b61',
    coreFloor: '#0d102b',
    warpOuter: '#6366f1',
    warpInner: '#f5d0fe',
    copper: '#ec4899',
  },
};

function getPal(depth: number): AlienTilePalette {
  const idx = Math.max(1, Math.min(5, Math.round(depth || 1)));
  return TILE_PALETTES[idx] || TILE_PALETTES[1];
}

// Multi-strata cutaway underside hull ribs, inspection lamps & swaying braided cables (visible from sub-decks!)
function drawUndersideHullDetail(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  pal: AlienTilePalette,
  time: number
) {
  if (h < 54) return;
  const botY = y + h;

  // Exposed internal cutaway machinery conduits inside thick hull floor
  if (h >= 82) {
    const midY = y + Math.min(54, h * 0.56);
    ctx.fillStyle = '#050914';
    ctx.fillRect(x + 8, midY, w - 16, 16);
    // Horizontal internal copper-alloy power loom & glowing plasma micro-pipe
    ctx.fillStyle = pal.copper;
    ctx.globalAlpha = 0.55;
    ctx.fillRect(x + 12, midY + 3, w - 24, 3);
    ctx.fillStyle = pal.energyA;
    ctx.globalAlpha = 0.45 + Math.sin(time * 4 + x * 0.02) * 0.2;
    ctx.fillRect(x + 12, midY + 9, w - 24, 3.5);
    ctx.globalAlpha = 1;
    // Vertical ribbed access-hatch dividers over internal conduits
    ctx.fillStyle = pal.hullMid;
    for (let dx = x + 36; dx < x + w - 24; dx += 64) {
      ctx.fillRect(dx, midY - 2, 10, 20);
    }
  }

  // Dark structural keel lip
  ctx.fillStyle = '#040710';
  ctx.fillRect(x, botY - 9, w, 9);

  // Repeating underside structural hull ribs, swaying cables & inspection diodes
  for (let bx = x + 30; bx < x + w - 30; bx += 78) {
    ctx.fillStyle = pal.hullMid;
    ctx.beginPath();
    ctx.moveTo(bx - 14, botY - 7);
    ctx.lineTo(bx + 14, botY - 7);
    ctx.lineTo(bx + 8, botY + 10);
    ctx.lineTo(bx - 8, botY + 10);
    ctx.closePath();
    ctx.fill();

    // Downward sub-deck inspection cone lamp on alternate brackets
    const blink = 0.36 + Math.sin(time * 3.6 + bx * 0.04) * 0.34;
    ctx.fillStyle = bx % 156 === 0 ? pal.energyB : pal.energyA;
    ctx.globalAlpha = blink;
    ctx.fillRect(bx - 4, botY + 3, 8, 3.5);
    if (bx % 156 === 0) {
      const cone = ctx.createLinearGradient(bx, botY + 6, bx, botY + 36);
      cone.addColorStop(0, `${pal.energyA}33`);
      cone.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(bx - 6, botY + 6);
      ctx.lineTo(bx + 6, botY + 6);
      ctx.lineTo(bx + 22, botY + 36);
      ctx.lineTo(bx - 22, botY + 36);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Hanging braided power cable looping between adjacent brackets
    if (bx + 78 < x + w - 24) {
      const sag = 16 + Math.sin(time * 1.6 + bx * 0.03) * 3;
      ctx.strokeStyle = '#0b1424';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(bx + 8, botY + 4);
      ctx.quadraticCurveTo(bx + 39, botY + sag, bx + 70, botY + 4);
      ctx.stroke();
    }
  }
}

export function drawAlienPlatformTile(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean,
  time: number,
  depth = 1
): boolean {
  const pal = getPal(depth);
  const w = p.w;
  const h = p.h;
  const style = p.style || 'alien_hull_deck';

  // ── 1. LASER-GRID BLAST HATCH (Drop-through Sub-Deck Grate!) ──
  if (style === 'grate') {
    const cx = x + w * 0.5;
    // Subtle downward holographic arrow field inviting player to drop into sub-deck!
    const downGrad = ctx.createLinearGradient(x, y + h, x, y + h + 34);
    downGrad.addColorStop(0, `${pal.energyA}33`);
    downGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = downGrad;
    ctx.fillRect(x + 14, y + h, w - 28, 34);

    // Animated downward chevron hologram below grate
    const dropOff = (time * 28) % 20;
    ctx.strokeStyle = pal.holoCore;
    ctx.globalAlpha = 0.55 - (dropOff / 20) * 0.45;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - 12, y + h + 4 + dropOff);
    ctx.lineTo(cx, y + h + 12 + dropOff);
    ctx.lineTo(cx + 12, y + h + 4 + dropOff);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Armored blast-hatch emitter clamps
    ctx.fillStyle = pal.hullDeep;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.hullTop;
    ctx.fillRect(x, y - 1, 16, h + 2);
    ctx.fillRect(x + w - 16, y - 1, 16, h + 2);
    ctx.fillStyle = pal.warn;
    ctx.fillRect(x + 3, y + 2, 9, 4);
    ctx.fillRect(x + w - 12, y + 2, 9, 4);

    // Shimmering laser barrier lattice
    const pulse = 0.62 + Math.sin(time * 5.6 + x * 0.03) * 0.28;
    ctx.fillStyle = pal.holoCore;
    ctx.globalAlpha = pulse;
    ctx.fillRect(x + 16, y + 2, w - 32, 3);
    ctx.fillStyle = pal.energyA;
    for (let gx = x + 22; gx < x + w - 22; gx += 14) {
      ctx.fillRect(gx, y + 3, 2.2, h - 5);
    }
    ctx.globalAlpha = 1;
    return true;
  }

  // ── 2. VOLUMETRIC HARDLIGHT HOLOGRAM BRIDGE (alien_holo_bridge / bridge) ──
  if (style === 'alien_holo_bridge' || style === 'bridge') {
    const flicker = isShaking
      ? Math.sin(time * 48) > 0
        ? 0.3
        : 0.96
      : 0.84 + Math.sin(time * 4.5 + x * 0.02) * 0.14;
    const beamColor = isShaking ? '#f43f5e' : pal.energyA;
    const coreColor = isShaking ? '#fecdd3' : pal.holoCore;

    ctx.save();
    // Soft volumetric light bloom above and below the hardlight bridge
    const aura = ctx.createLinearGradient(x, y - 12, x, y + h + 16);
    aura.addColorStop(0, 'rgba(0,0,0,0)');
    aura.addColorStop(0.45, `${beamColor}38`);
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.fillRect(x + 12, y - 12, w - 24, h + 28);

    // Main translucent hardlight energy slab
    const hg = ctx.createLinearGradient(x, y, x, y + h);
    hg.addColorStop(0, coreColor);
    hg.addColorStop(0.28, beamColor);
    hg.addColorStop(1, `${beamColor}22`);
    ctx.globalAlpha = flicker;
    ctx.fillStyle = hg;
    ctx.fillRect(x + 16, y + 1, w - 32, Math.max(9, h - 4));

    // Scrolling holographic diamond-hex energy weave
    ctx.strokeStyle = coreColor;
    ctx.lineWidth = 1.3;
    const shift = (time * 42) % 26;
    for (let hx = x + 18 + shift; hx < x + w - 24; hx += 26) {
      ctx.beginPath();
      ctx.moveTo(hx, y + 2);
      ctx.lineTo(hx + 9, y + h * 0.45);
      ctx.lineTo(hx, y + h - 3);
      ctx.stroke();
    }

    // Crisp laser top-edge deck sheen
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 16, y + 1, w - 32, 2);
    ctx.restore();

    // Articulated armored hardlight projector clamps on both ends + emitter glow blooms
    for (const isLeft of [true, false]) {
      const ex = isLeft ? x : x + w - 18;
      ctx.fillStyle = pal.hullTop;
      ctx.beginPath();
      ctx.moveTo(ex, y - 3);
      ctx.lineTo(ex + 18, y - 3);
      ctx.lineTo(ex + 18, y + h + 3);
      ctx.lineTo(ex, y + h + 3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = pal.hullDeep;
      ctx.fillRect(ex + 3, y, 12, h);
      ctx.fillStyle = beamColor;
      ctx.fillRect(isLeft ? ex + 12 : ex + 2, y + 3, 4, Math.max(5, h - 6));
      // Emitter flare halo
      const flareX = isLeft ? ex + 16 : ex + 2;
      const fg = ctx.createRadialGradient(flareX, y + h * 0.4, 2, flareX, y + h * 0.4, 18);
      fg.addColorStop(0, `${coreColor}bb`);
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(flareX, y + h * 0.4, 18, 0, Math.PI * 2);
      ctx.fill();
    }
    return true;
  }

  // ── 3. TOWERING VOLUMETRIC ANTI-GRAV TRACTOR-BEAM LIFT (alien_grav_lift) ──
  if (style === 'alien_grav_lift') {
    const cx = x + w * 0.5;
    const beamH = 115;

    // Towering translucent tractor-beam column
    const bg = ctx.createLinearGradient(x, y - beamH, x, y);
    bg.addColorStop(0, 'rgba(34, 211, 238, 0)');
    bg.addColorStop(0.55, `${pal.energyA}22`);
    bg.addColorStop(1, `${pal.energyA}66`);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(x + 18, y - beamH);
    ctx.lineTo(x + w - 18, y - beamH);
    ctx.lineTo(x + w - 8, y);
    ctx.lineTo(x + 8, y);
    ctx.closePath();
    ctx.fill();

    // Dual rising counter-phased plasma rings + upward directional chevrons!
    for (let k = 0; k < 4; k++) {
      const prog = (time * 1.85 + k * 0.25) % 1;
      const ry = y - 6 - prog * (beamH - 14);
      const rw = (w * 0.36) * (1 - prog * 0.25);
      ctx.strokeStyle = k % 2 === 0 ? pal.holoCore : pal.energyA;
      ctx.globalAlpha = (1 - prog) * 0.85;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, ry, rw, 4.5, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Center ascending chevron
      ctx.beginPath();
      ctx.moveTo(cx - 14, ry + 6);
      ctx.lineTo(cx, ry - 4);
      ctx.lineTo(cx + 14, ry + 6);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Heavy armored grav-coil projector baseplate
    ctx.fillStyle = pal.hullDeep;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.hullTop;
    ctx.beginPath();
    ctx.moveTo(x + 10, y);
    ctx.lineTo(x + w - 10, y);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fill();
    // Glowing magnetic emitter lens & side hazard beacons
    ctx.fillStyle = pal.holoCore;
    ctx.fillRect(x + 16, y + 1, w - 32, 4);
    ctx.fillStyle = pal.energyA;
    ctx.fillRect(x + 12, y + 5, w - 24, 3);
    ctx.fillStyle = pal.warn;
    ctx.fillRect(x + 4, y + h - 6, 12, 4);
    ctx.fillRect(x + w - 16, y + h - 6, 12, 4);
    return true;
  }

  // ── 4. DIRECTIONAL ZERO-G VECTOR THRUSTER PAD (alien_cryo_vent) ──
  if (style === 'alien_cryo_vent') {
    const dir = p.conveyorDir ?? 1;
    const cx = x + w * 0.5;

    // Streaming angled cyan-white ion thruster ribbons pointing the exact diagonal launch arc!
    ctx.save();
    for (let r = 0; r < 3; r++) {
      const prog = (time * 2.6 + r * 0.33) % 1;
      const sx = cx + (r - 1) * 18;
      const ex = sx + dir * (48 + prog * 36);
      const ey = y - 24 - prog * 54;
      const grad = ctx.createLinearGradient(sx, y, ex, ey);
      grad.addColorStop(0, `${pal.holoCore}cc`);
      grad.addColorStop(0.5, `${pal.energyA}88`);
      grad.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 4 - prog * 2;
      ctx.beginPath();
      ctx.moveTo(sx, y - 2);
      ctx.quadraticCurveTo(sx + dir * 24, y - 28, ex, ey);
      ctx.stroke();
    }

    // Animated glowing diagonal vector arrows hovering over the vent
    for (let a = 0; a < 2; a++) {
      const prog = (time * 2.1 + a * 0.5) % 1;
      const ax = cx + dir * (12 + prog * 44);
      const ay = y - 16 - prog * 42;
      ctx.strokeStyle = pal.holoCore;
      ctx.globalAlpha = (1 - prog) * 0.9;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(ax - dir * 8, ay - 6);
      ctx.lineTo(ax + dir * 4, ay - 8);
      ctx.lineTo(ax + dir * 2, ay + 4);
      ctx.stroke();
    }
    ctx.restore();

    // Angled armored thruster nozzle manifold chassis
    ctx.fillStyle = pal.hullDeep;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.hullTop;
    ctx.fillRect(x + 4, y + 2, w - 8, h - 4);
    // Twin tilted ceramic-titanium nozzle bells
    for (const nx of [x + w * 0.3, x + w * 0.7]) {
      ctx.save();
      ctx.translate(nx, y + 4);
      ctx.rotate(dir * 0.45);
      ctx.fillStyle = pal.hullLine;
      ctx.fillRect(-10, -7, 20, 11);
      ctx.fillStyle = pal.energyA;
      ctx.fillRect(-7, -7, 14, 3.5);
      ctx.restore();
    }
    ctx.fillStyle = pal.warn;
    ctx.fillRect(x + 2, y + h - 5, w - 4, 3);
    return true;
  }

  // ── 5. HOVERING ZERO-G REPULSOR STASIS POD (alien_stasis_pod) ──
  if (style === 'alien_stasis_pod') {
    const hover = Math.sin(time * 4.2 + x * 0.025) * 3.5;
    const py = y + hover;
    const cx = x + w * 0.5;

    // Soft radial anti-grav aura halo
    const halo = ctx.createRadialGradient(cx, py + h * 0.5, 6, cx, py + h * 0.5, w * 0.65);
    halo.addColorStop(0, `${pal.energyA}38`);
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.ellipse(cx, py + h * 0.5, w * 0.65, h * 1.9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Twin flickering downward ion-thruster exhaust cones
    for (const tx of [x + w * 0.25, x + w * 0.75]) {
      const plumeH = 22 + Math.sin(time * 22 + tx) * 6;
      const pg = ctx.createLinearGradient(tx, py + h, tx, py + h + plumeH);
      pg.addColorStop(0, '#ffffff');
      pg.addColorStop(0.35, pal.energyA);
      pg.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.moveTo(tx - 9, py + h - 2);
      ctx.lineTo(tx + 9, py + h - 2);
      ctx.lineTo(tx, py + h + plumeH);
      ctx.closePath();
      ctx.fill();
    }

    // Orbiting holographic gyroscopic stabilizer ring around saucer
    ctx.strokeStyle = pal.energyB;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(cx, py + h * 0.5, w * 0.54, 6, Math.sin(time * 2.5 + x) * 0.08, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Sculpted biomechanical anti-grav saucer chassis
    const sg = ctx.createLinearGradient(x, py, x, py + h);
    sg.addColorStop(0, pal.hullLine);
    sg.addColorStop(0.45, pal.hullTop);
    sg.addColorStop(1, pal.hullDeep);
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(x + 16, py);
    ctx.lineTo(x + w - 16, py);
    ctx.lineTo(x + w, py + h * 0.52);
    ctx.lineTo(x + w - 20, py + h);
    ctx.lineTo(x + 20, py + h);
    ctx.lineTo(x, py + h * 0.52);
    ctx.closePath();
    ctx.fill();

    // Luminous top landing strip & pulsing central repulsor nucleus
    ctx.fillStyle = pal.holoCore;
    ctx.fillRect(x + 18, py + 1, w - 36, 3.5);
    ctx.fillStyle = pal.energyA;
    ctx.fillRect(x + 12, py + 5, w - 24, 2.5);
    const coreGlow = 0.7 + Math.sin(time * 6 + x) * 0.3;
    ctx.fillStyle = pal.energyB;
    ctx.globalAlpha = coreGlow;
    ctx.beginPath();
    ctx.ellipse(cx, py + h * 0.62, 18, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    return true;
  }

  // ── 6. QUANTUM PHASE-VAULT SINGULARITY PAD (alien_warp_pad) ──
  if (style === 'alien_warp_pad') {
    const cx = x + w * 0.5;
    const pulse = 0.75 + Math.sin(time * 6.5 + x) * 0.25;

    // Swirling dual-color mini event-horizon vortex floating over emitter
    const rg = ctx.createRadialGradient(cx, y - 6, 4, cx, y - 6, w * 0.55);
    rg.addColorStop(0, '#ffffff');
    rg.addColorStop(0.32, pal.warpInner);
    rg.addColorStop(0.65, pal.warpOuter);
    rg.addColorStop(1, 'rgba(147, 51, 234, 0)');
    ctx.fillStyle = rg;
    ctx.globalAlpha = pulse;
    ctx.beginPath();
    ctx.ellipse(cx, y - 6, w * 0.5, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Rotating dashed quantum accretion ring
    ctx.save();
    ctx.strokeStyle = pal.holoCore;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([12, 8]);
    ctx.lineDashOffset = -time * 55;
    ctx.beginPath();
    ctx.ellipse(cx, y - 6, w * 0.42, 10, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Beveled quantum emitter chassis + twin crackling pylons
    ctx.fillStyle = pal.hullDeep;
    ctx.fillRect(x + 4, y, w - 8, h);
    ctx.strokeStyle = pal.warpOuter;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 5, y + 1, w - 10, h - 2);
    ctx.fillStyle = pal.warpInner;
    ctx.fillRect(x + 14, y + 2, w - 28, 4);
    for (const px of [x + 2, x + w - 11]) {
      ctx.fillStyle = pal.hullTop;
      ctx.fillRect(px, y - 9, 9, h + 9);
      ctx.fillStyle = pal.energyB;
      ctx.fillRect(px + 2, y - 7, 5, 5);
    }
    return true;
  }

  // ── 7. ELECTROMAGNETIC MAG-RAIL ACCELERATOR (alien_mag_rail) ──
  if (style === 'alien_mag_rail') {
    const dir = p.conveyorDir ?? 1;
    const mg = ctx.createLinearGradient(x, y, x, y + h);
    mg.addColorStop(0, pal.hullTop);
    mg.addColorStop(0.35, pal.hullMid);
    mg.addColorStop(1, pal.hullDeep);
    ctx.fillStyle = mg;
    ctx.fillRect(x, y, w, h);

    // Recessed dark-carbon linear induction channel
    ctx.fillStyle = '#060a14';
    ctx.fillRect(x + 4, y + 2, w - 8, 13);

    // Racing high-speed neon-chevron waves!
    const speedShift = (((time * 155 * dir) % 28) + 28) % 28;
    ctx.strokeStyle = pal.energyA;
    ctx.lineWidth = 2.6;
    for (let cx = x + 10 + speedShift; cx < x + w - 12; cx += 28) {
      ctx.beginPath();
      if (dir >= 0) {
        ctx.moveTo(cx - 7, y + 4);
        ctx.lineTo(cx + 3, y + 8.5);
        ctx.lineTo(cx - 7, y + 13);
      } else {
        ctx.moveTo(cx + 7, y + 4);
        ctx.lineTo(cx - 3, y + 8.5);
        ctx.lineTo(cx + 7, y + 13);
      }
      ctx.stroke();
    }

    // Copper-gold linear stator coils + glowing plasma rim
    for (let rx = x + 14; rx < x + w - 18; rx += 36) {
      ctx.fillStyle = pal.copper;
      ctx.fillRect(rx, y + 17, 18, 5);
      ctx.fillStyle = pal.energyB;
      ctx.fillRect(rx + 3, y + 18, 12, 2);
    }
    ctx.fillStyle = pal.holoCore;
    ctx.fillRect(x, y, w, 2);
    drawUndersideHullDetail(ctx, x, y, w, h, pal, time);
    return true;
  }

  // ── 8. SWEPT XENO-DROPSHIP / HULL-PLATE DECK (alien_dropship_hull) ──
  if (style === 'alien_dropship_hull') {
    // Aerodynamic beveled biomechanical starship wing / fuselage plate
    const wg = ctx.createLinearGradient(x, y, x, y + h);
    wg.addColorStop(0, pal.hullLine);
    wg.addColorStop(0.42, pal.hullTop);
    wg.addColorStop(1, pal.hullDeep);
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.moveTo(x + 14, y);
    ctx.lineTo(x + w - 14, y);
    ctx.lineTo(x + w, y + h * 0.5);
    ctx.lineTo(x + w - 18, y + h);
    ctx.lineTo(x + 18, y + h);
    ctx.lineTo(x, y + h * 0.5);
    ctx.closePath();
    ctx.fill();

    // Top luminous alloy spine + biomechanical angled carapace ribs
    ctx.fillStyle = pal.trim;
    ctx.fillRect(x + 14, y, w - 28, 3);
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.22)';
    ctx.lineWidth = 1.6;
    for (let rx = x + 36; rx < x + w - 36; rx += 54) {
      ctx.beginPath();
      ctx.moveTo(rx, y + 3);
      ctx.lineTo(rx - 10, y + h - 3);
      ctx.stroke();
      // Glowing recessed intake thruster slit
      const pulse = 0.5 + Math.sin(time * 4.4 + rx * 0.03) * 0.3;
      ctx.fillStyle = pal.energyA;
      ctx.globalAlpha = pulse;
      ctx.fillRect(rx + 8, y + h * 0.42, 20, 4);
      ctx.globalAlpha = 1;
    }
    // Wingtip red/amber navigation strobe lights
    const strobe = Math.sin(time * 6 + x) > 0;
    ctx.fillStyle = strobe ? pal.energyB : pal.energyA;
    ctx.fillRect(x + 3, y + h * 0.35, 6, 6);
    ctx.fillRect(x + w - 9, y + h * 0.35, 6, 6);
    return true;
  }

  // ── 9. CURVED FUSION CONTAINMENT RING CATWALK (alien_reactor_ring) ──
  if (style === 'alien_reactor_ring') {
    // Glowing magnetic containment energy halo underneath ring
    const rg = ctx.createLinearGradient(x, y + h, x, y + h + 18);
    rg.addColorStop(0, `${pal.energyA}55`);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(x + 10, y + h - 2, w - 20, 18);

    // Armored curved containment ring chassis
    const cg = ctx.createLinearGradient(x, y, x, y + h);
    cg.addColorStop(0, pal.hullLine);
    cg.addColorStop(0.5, pal.hullMid);
    cg.addColorStop(1, pal.hullDeep);
    ctx.fillStyle = cg;
    ctx.fillRect(x, y, w, h);

    // Pulsing plasma containment rail along top & copper-gold coil wraps
    ctx.fillStyle = pal.energyA;
    ctx.fillRect(x, y, w, 3.5);
    ctx.fillStyle = pal.holoCore;
    ctx.fillRect(x + 8, y + 1, w - 16, 1.5);
    for (let cx = x + 18; cx < x + w - 22; cx += 44) {
      ctx.fillStyle = pal.copper;
      ctx.fillRect(cx, y + 4, 10, h - 6);
      // Crackling fusion arc between neighboring coils
      const arcGlow = 0.4 + Math.sin(time * 9 + cx * 0.1) * 0.4;
      ctx.strokeStyle = pal.energyB;
      ctx.globalAlpha = Math.max(0.1, arcGlow);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx + 10, y + h * 0.55);
      ctx.lineTo(cx + 22, y + h * 0.55 + Math.sin(time * 24 + cx) * 4);
      ctx.lineTo(cx + 34, y + h * 0.55);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    return true;
  }

  // ── 10. HEAVY UPPER HULL STEEL TRUSS GANTRY (alien_cryo_gantry / rafter) ──
  if (style === 'alien_cryo_gantry' || style === 'rafter') {
    ctx.fillStyle = pal.hullTop;
    ctx.fillRect(x, y, w, 7);
    ctx.fillStyle = pal.trim;
    ctx.fillRect(x, y, w, 2);

    // Open 3D triangular starship truss lattice
    const trussH = Math.max(12, h - 6);
    ctx.fillStyle = 'rgba(5, 10, 22, 0.76)';
    ctx.fillRect(x + 2, y + 7, w - 4, trussH - 2);
    ctx.strokeStyle = pal.hullLine;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    for (let tx = x + 6; tx < x + w - 18; tx += 22) {
      ctx.moveTo(tx, y + 7);
      ctx.lineTo(tx + 11, y + 6 + trussH);
      ctx.lineTo(tx + 22, y + 7);
    }
    ctx.stroke();

    // Bottom flange + hanging braided optic-fiber cable loop beneath gantry
    ctx.fillStyle = pal.hullMid;
    ctx.fillRect(x, y + h - 3, w, 3);
    if (w >= 180) {
      ctx.strokeStyle = 'rgba(8, 16, 32, 0.72)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 24, y + h);
      ctx.quadraticCurveTo(x + w * 0.5, y + h + 16 + Math.sin(time * 1.5 + x) * 3, x + w - 24, y + h);
      ctx.stroke();
    }
    // Dual blinking corner aviation beacons
    const beacon = Math.sin(time * 5 + x * 0.02) > 0;
    ctx.fillStyle = beacon ? pal.warn : pal.energyA;
    ctx.fillRect(x + 3, y + 2, 6, 4);
    ctx.fillRect(x + w - 9, y + 2, 6, 4);
    return true;
  }

  // ── 11. SUB-DECK PRESSURIZED PLASMA CONDUIT PIPE (alien_conduit_pipe) ──
  if (style === 'alien_conduit_pipe') {
    const pg = ctx.createLinearGradient(x, y, x, y + h);
    pg.addColorStop(0, pal.hullLine);
    pg.addColorStop(0.28, pal.pipeMetal);
    pg.addColorStop(0.72, pal.hullDeep);
    pg.addColorStop(1, '#03060e');
    ctx.fillStyle = pg;
    ctx.fillRect(x, y, w, h);

    // Non-slip catwalk grating welded onto top of conduit
    ctx.fillStyle = pal.hullTop;
    ctx.fillRect(x + 4, y, w - 8, 5);
    ctx.fillStyle = pal.energyA;
    ctx.globalAlpha = 0.7;
    ctx.fillRect(x + 8, y + 1, w - 16, 2);
    ctx.globalAlpha = 1;

    // Bolted tungsten flanges + animated bubbling plasma sight-glass windows!
    for (let px = x + 26; px < x + w - 26; px += 72) {
      ctx.fillStyle = '#09101e';
      ctx.fillRect(px - 6, y - 1, 12, h + 2);
      ctx.fillStyle = pal.hullLine;
      ctx.fillRect(px - 4, y + 1, 8, h - 2);
      if (px + 44 < x + w - 12) {
        const sx = px + 12;
        const sw = 40;
        const sh = Math.max(6, h * 0.38);
        const sy = y + h * 0.36;
        ctx.fillStyle = '#030812';
        ctx.fillRect(sx, sy, sw, sh);
        ctx.fillStyle = pal.energyA;
        ctx.globalAlpha = 0.55 + Math.sin(time * 4 + px * 0.05) * 0.22;
        ctx.fillRect(sx + 1, sy + 1, sw - 2, sh - 2);
        // Animated flowing plasma bubble inside sight-glass
        const bx = sx + 4 + ((time * 28 + px) % (sw - 8));
        ctx.fillStyle = pal.holoCore;
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(bx, sy + sh * 0.5, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    return true;
  }

  // ── 12. DEEP UNDER-HULL REACTOR CORE FLOOR (alien_core_floor / underground) ──
  if (style === 'alien_core_floor' || style === 'underground') {
    const cg = ctx.createLinearGradient(x, y, x, y + Math.min(h, 170));
    cg.addColorStop(0, pal.hullTop);
    cg.addColorStop(0.14, pal.coreFloor);
    cg.addColorStop(1, '#02040a');
    ctx.fillStyle = cg;
    ctx.fillRect(x, y, w, h);

    ctx.fillStyle = pal.trim;
    ctx.fillRect(x, y, w, 3.5);
    // Glowing recessed louvered warp-core cooling vents revealing plasma river beneath!
    for (let vx = x + 22; vx < x + w - 44; vx += 88) {
      ctx.fillStyle = '#02040b';
      ctx.fillRect(vx, y + 10, 54, 18);
      const glow = 0.45 + Math.sin(time * 3.4 + vx * 0.025) * 0.28;
      ctx.fillStyle = pal.energyA;
      ctx.globalAlpha = glow;
      ctx.fillRect(vx + 4, y + 14, 46, 10);
      ctx.globalAlpha = 1;
      ctx.fillStyle = pal.hullMid;
      for (let sl = vx + 10; sl < vx + 50; sl += 10) {
        ctx.fillRect(sl, y + 10, 3, 18);
      }
    }
    // Deep horizontal energy bus lines below cooling vents
    ctx.strokeStyle = pal.energyB;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x + 10, y + 50);
    ctx.lineTo(x + w - 10, y + 50);
    ctx.stroke();
    ctx.globalAlpha = 1;
    return true;
  }

  // ── 13. RIBBED TELEMETRY BULKHEAD COLUMN / WALL (pillar) ──
  if (style === 'pillar') {
    const wg = ctx.createLinearGradient(x, y, x + w, y);
    wg.addColorStop(0, pal.hullDeep);
    wg.addColorStop(0.45, pal.hullTop);
    wg.addColorStop(1, pal.hullDeep);
    ctx.fillStyle = wg;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#040812';
    for (let sy = y + 26; sy < y + h; sy += 42) {
      ctx.fillRect(x, sy, w, 3);
    }
    const tp = 0.38 + Math.sin(time * 3.2 + x * 0.03) * 0.24;
    ctx.fillStyle = pal.energyA;
    ctx.globalAlpha = tp;
    ctx.fillRect(x + w * 0.5 - 2, y + 12, 4, h - 24);
    ctx.globalAlpha = 1;
    return true;
  }

  // ── 14. MAIN ARMORED XENO-HULL DECK & BOSS COMMAND FLOOR (alien_hull_deck / stone / obsidian / boss_floor) ──
  const isBoss = style === 'boss_floor';
  const dg = ctx.createLinearGradient(x, y, x, y + Math.min(h, 140));
  dg.addColorStop(0, pal.hullTop);
  dg.addColorStop(0.24, pal.hullMid);
  dg.addColorStop(1, pal.hullDeep);
  ctx.fillStyle = dg;
  ctx.fillRect(x, y, w, h);

  // Top beveled armor trim + crisp plasma deck highlight
  ctx.fillStyle = isBoss ? pal.energyB : pal.trim;
  ctx.fillRect(x, y, w, 4);
  ctx.fillStyle = pal.holoCore;
  ctx.globalAlpha = 0.65;
  ctx.fillRect(x, y, w, 1.5);
  ctx.globalAlpha = 1;

  // Interlocking beveled hexagonal starship armor plates with recessed plasma circuit lines
  const panelW = 72;
  ctx.strokeStyle = pal.hullLine;
  ctx.lineWidth = 1.4;
  for (let px = x + 6; px < x + w - 12; px += panelW) {
    const pw = Math.min(panelW - 8, x + w - px - 4);
    if (pw < 18) continue;
    ctx.strokeRect(px, y + 10, pw, Math.min(28, Math.max(12, h - 18)));
    ctx.fillStyle = pal.hullLine;
    ctx.fillRect(px + 3, y + 13, 2, 2);
    ctx.fillRect(px + pw - 5, y + 13, 2, 2);
    if (isBoss || Math.floor((px - x) / panelW) % 2 === 0) {
      const pulse = 0.36 + Math.sin(time * 3.4 + px * 0.03) * 0.26;
      ctx.fillStyle = isBoss ? pal.energyB : pal.energyA;
      ctx.globalAlpha = pulse;
      ctx.fillRect(px + 10, y + 20, Math.max(8, pw - 20), 4);
      ctx.globalAlpha = 1;
    }
  }

  if (isBoss) {
    ctx.fillStyle = pal.warn;
    ctx.globalAlpha = 0.28;
    for (let cx = x + 16; cx < x + w - 24; cx += 40) {
      ctx.beginPath();
      ctx.moveTo(cx, y + 4);
      ctx.lineTo(cx + 12, y + 4);
      ctx.lineTo(cx + 6, y + 10);
      ctx.lineTo(cx - 6, y + 10);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Multi-strata cutaway machinery + underside structural ribs & hanging cables!
  drawUndersideHullDetail(ctx, x, y, w, h, pal, time);
  return true;
}

// ============================================================================
// BESPOKE ALIEN SHIP PLATFORM SUPPORTS
// ============================================================================
export function drawAlienPlatformSupport(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  leftColX: number,
  rightColX: number,
  topUnderY: number,
  bottomL: number,
  bottomR: number,
  depth = 1,
  floorY = 1000
) {
  const pal = getPal(depth);
  const style = p.style || 'alien_hull_deck';

  // Self-levitating pads, floor-mounted thrusters/lifts & floating dropship debris need no physical pillars
  if (
    style === 'alien_stasis_pod' ||
    style === 'alien_grav_lift' ||
    style === 'alien_warp_pad' ||
    style === 'alien_cryo_vent' ||
    style === 'alien_dropship_hull' ||
    style === 'grate'
  ) {
    return;
  }

  // Sub-deck conduits & underground catwalks: reinforced armored brackets down to the lower sub-deck
  if (p.y > floorY + 20) {
    for (const [cx, botY] of [
      [leftColX, bottomL],
      [rightColX, bottomR],
    ] as const) {
      if (botY - topUnderY < 16 || botY - topUnderY > 380) continue;
      ctx.fillStyle = '#091122';
      ctx.fillRect(cx - 5, topUnderY, 10, botY - topUnderY);
      ctx.fillStyle = pal.hullLine;
      ctx.fillRect(cx - 2, topUnderY, 2.5, botY - topUnderY);
      ctx.fillStyle = pal.hullTop;
      ctx.fillRect(cx - 10, topUnderY, 20, 6);
      ctx.fillRect(cx - 10, botY - 6, 20, 6);
    }
    return;
  }

  // Stage 3 exterior spacewalk section (left half) has no ceiling to anchor chains to!
  if (depth === 3 && p.x + p.w < 1920) {
    return;
  }

  // Upper deck gantries, reactor rings & hardlight catwalks: sleek dorsal suspension cables + glowing plasma tethers
  const ceilingY = 78;
  for (const cx of [leftColX, rightColX]) {
    if (p.y <= ceilingY + 20) continue;
    ctx.strokeStyle = 'rgba(8, 15, 30, 0.72)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, ceilingY);
    ctx.lineTo(cx, p.y);
    ctx.stroke();

    ctx.strokeStyle = pal.energyA;
    ctx.globalAlpha = 0.34;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, ceilingY);
    ctx.lineTo(cx, p.y);
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.fillStyle = pal.hullTop;
    ctx.fillRect(cx - 7, ceilingY, 14, 7);
    ctx.fillRect(cx - 6, p.y - 6, 12, 6);
  }
}
