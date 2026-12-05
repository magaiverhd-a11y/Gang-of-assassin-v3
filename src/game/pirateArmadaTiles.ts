import { Platform } from './types';

// ============================================================================
// SKULLTIDE COVE & PIRATE ARMADA — 12 BESPOKE NAUTICAL TILE RENDERERS
//   * pirate_teak_deck        (Cutaway Galleon Teak Decking w/ plank seams, nails & underside hull ribs)
//   * pirate_coral_reef       (Golden Beachhead Sand & Tide-Carved Living Coral Reef w/ hanging kelp)
//   * pirate_rigging_net      (Woven Hemp Rope-Bridge & Knotted Diamond Ratline Catwalk)
//   * pirate_yardarm_spar     (Tapered Oak Mast Yardarm & Draped Tattered Sailcloth Beam)
//   * pirate_crows_nest       (Iron-Banded Perched Watchtower Crow's Nest w/ glowing lantern)
//   * pirate_powder_tramp     (Spring-Loaded Blackpowder Keg-Launcher w/ sizzling spark fuse)
//   * pirate_broadside_cannon (Directional Tilted Naval Broadside Cannon-Vault w/ glowing ember muzzle)
//   * pirate_tide_plank       (High-Speed Foaming Sea-Surge & Deck-Roller Gangplank Conveyor)
//   * pirate_hull_timber      (Submerged Cursed Bilge-Deck & Iron-Bound Sunken Keel Floor)
//   * pirate_gold_hoard       (Glittering Stamped Gold Doubloon, Chalice & Crown Treasure Floor)
//   * pirate_cargo_net        (Crumbling Smuggler Cargo-Sling Crate Platform suspended in frayed netting)
//   * pirate_cursed_helm      (Barnacle-Encrusted Brass Ship's Wheel & Spectral Sea-Compass Geyser)
// Plus bespoke Pirate 'grate' (Bilge Hatch), 'pillar' (Barnacle Pier), and 'boss_floor' (Gilded Quarterdeck)!
// ============================================================================

function drawHangingKelp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len: number,
  time: number,
  color: string
): void {
  const sway = Math.sin(time * 2.4 + x * 0.04) * 6;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + sway, y + len * 0.5, x - sway * 0.6, y + len);
  ctx.stroke();
}

export function drawPiratePlatformTile(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean,
  time: number,
  depth: number
): boolean {
  const { w, h } = p;
  const style = p.style || 'pirate_teak_deck';
  const accent = depth === 3 || depth === 5 ? '#34d399' : '#fbbf24';

  ctx.save();

  // ── 1. BLACKPOWDER KEG-LAUNCHER (pirate_powder_tramp) ──
  if (style === 'pirate_powder_tramp') {
    const isDeep = y > 1320;
    const pulse = 0.55 + Math.sin(time * 8 + x * 0.04) * 0.45;

    // Rising amber spark plume above keg pad
    const glowGrad = ctx.createLinearGradient(x, y - 72, x, y);
    glowGrad.addColorStop(0, 'rgba(251, 191, 36, 0)');
    glowGrad.addColorStop(1, isDeep ? 'rgba(249, 115, 22, 0.36)' : 'rgba(251, 191, 36, 0.28)');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(x + 8, y - 72, w - 16, 72);

    // Rising launch chevrons
    for (let c = 0; c < 3; c++) {
      const cy = y - 10 - ((time * 58 + c * 22) % 62);
      const alpha = Math.max(0, 1 - (y - cy) / 64) * 0.72;
      ctx.strokeStyle = `rgba(254, 240, 138, ${alpha})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.26, cy + 7);
      ctx.lineTo(x + w * 0.5, cy);
      ctx.lineTo(x + w * 0.74, cy + 7);
      ctx.stroke();
    }

    // Iron-hooped oak powder-keg mortar base
    const kegGrad = ctx.createLinearGradient(x, y, x, y + h);
    kegGrad.addColorStop(0, '#7c2d12');
    kegGrad.addColorStop(0.5, '#431407');
    kegGrad.addColorStop(1, '#1c0a04');
    ctx.fillStyle = kegGrad;
    ctx.fillRect(x + 4, y + 4, w - 8, h - 4);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 4, y + 4, w - 8, h - 4);

    // Top spring-loaded brass launch plate + glowing fuse spark
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(x, y, w, 6);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(x + 12, y + 6, w - 24, 5);
    // Sizzling spark star
    ctx.fillStyle = `rgba(254, 240, 138, ${pulse})`;
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + 2, 6 + pulse * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return true;
  }

  // ── 2. DIRECTIONAL BROADSIDE CANNON-VAULT (pirate_broadside_cannon) ──
  if (style === 'pirate_broadside_cannon') {
    const dir = p.conveyorDir ?? 1;
    const pulse = 0.6 + Math.sin(time * 9 + x * 0.05) * 0.4;

    // Angled golden cannonball trajectory arc preview!
    ctx.save();
    for (let i = 0; i < 4; i++) {
      const prog = ((time * 2.2 + i * 0.25) % 1);
      const ax = x + w * 0.5 + dir * prog * 68;
      const ay = y - 8 - prog * 54;
      ctx.fillStyle = `rgba(251, 191, 36, ${(1 - prog) * 0.85})`;
      ctx.beginPath();
      ctx.arc(ax, ay, 4.5 - prog * 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Wheeled oak naval gun carriage base
    ctx.fillStyle = '#5c2810';
    ctx.fillRect(x + 6, y + 8, w - 12, h - 8);
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(x + 6, y + 8, w - 12, h - 8);
    // Brass carriage wheels
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + 22, y + h - 4, 7, 0, Math.PI * 2);
    ctx.arc(x + w - 22, y + h - 4, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tilted Cast-Iron Broadside Naval Cannon Barrel pointing in launch direction!
    ctx.save();
    ctx.translate(x + w * 0.5, y + 7);
    ctx.rotate(dir >= 0 ? -0.42 : 0.42);
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.fillRect(-26, -8, 52, 16);
    ctx.strokeRect(-26, -8, 52, 16);
    // Glowing hot muzzle ring
    ctx.fillStyle = `rgba(251, 146, 60, ${pulse})`;
    ctx.fillRect(dir >= 0 ? 22 : -28, -9, 6, 18);
    ctx.restore();

    // Top stepping plank
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(x + 4, y, w - 8, 4);
    ctx.restore();
    return true;
  }

  // ── 3. CURSED SEA-COMPASS GEYSER PAD (pirate_cursed_helm) ──
  if (style === 'pirate_cursed_helm') {
    const swirl = time * 3.5;
    // Swirling emerald spectral sea-geyser aura above pad
    const gGrad = ctx.createRadialGradient(x + w * 0.5, y - 16, 4, x + w * 0.5, y - 16, w * 0.55);
    gGrad.addColorStop(0, 'rgba(110, 231, 183, 0.55)');
    gGrad.addColorStop(0.55, 'rgba(16, 185, 129, 0.22)');
    gGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = gGrad;
    ctx.fillRect(x, y - 62, w, 66);

    // Barnacle-encrusted gilded brass dais
    ctx.fillStyle = '#134e4a';
    ctx.fillRect(x, y + 3, w, h - 3);
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 3, w - 2, h - 4);

    // Spinning brass ship's helm compass wheel emblem in center!
    ctx.save();
    ctx.translate(x + w * 0.5, y + 4);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
    for (let s = 0; s < 4; s++) {
      const a = swirl + (s * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * -28, Math.sin(a) * -8);
      ctx.lineTo(Math.cos(a) * 28, Math.sin(a) * 8);
      ctx.stroke();
    }
    ctx.fillStyle = '#6ee7b7';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();
    return true;
  }

  // ── 4. TIDE-SURGE CONVEYOR GANGPLANK (pirate_tide_plank) ──
  if (style === 'pirate_tide_plank') {
    const dir = p.conveyorDir ?? 1;
    // Wet dark-oak gangplank housing
    const baseGrad = ctx.createLinearGradient(x, y, x, y + h);
    baseGrad.addColorStop(0, '#0f3d4c');
    baseGrad.addColorStop(0.25, '#2b1a10');
    baseGrad.addColorStop(1, '#120a06');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(x, y, w, h);

    // Animated rushing turquoise seafoam surf across top deck!
    ctx.fillStyle = '#0891b2';
    ctx.fillRect(x, y, w, 9);
    const waveOff = ((time * 135 * dir) % 36 + 36) % 36;
    ctx.fillStyle = '#e0f2fe';
    for (let wx = x + waveOff - 36; wx < x + w; wx += 36) {
      if (wx + 18 > x && wx < x + w) {
        const cx = Math.max(x, wx);
        const cw = Math.min(x + w, wx + 18) - cx;
        ctx.fillRect(cx, y + 1, cw, 4);
      }
    }
    // Directional white-gold tide arrows
    const arrowOff = ((time * 95 * dir) % 52 + 52) % 52;
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
    ctx.lineWidth = 2.2;
    for (let ax = x + arrowOff; ax < x + w - 12; ax += 52) {
      ctx.beginPath();
      ctx.moveTo(ax - dir * 7, y + 15);
      ctx.lineTo(ax + dir * 5, y + 19);
      ctx.lineTo(ax - dir * 7, y + 23);
      ctx.stroke();
    }
    // Rolling brass-hubbed wooden rollers along underside
    for (let rx = x + 22; rx < x + w - 14; rx += 44) {
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(rx, y + Math.min(h - 7, 22), 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // ── 5. WOVEN HEMP ROPE-BRIDGE & RATLINE CATWALK (pirate_rigging_net) ──
  if (style === 'pirate_rigging_net') {
    // Upper + lower tensioned hemp cables
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(x, y + 2);
    ctx.lineTo(x + w, y + 2);
    ctx.moveTo(x, y + h - 3);
    ctx.lineTo(x + w, y + h - 3);
    ctx.stroke();

    // Knotted diamond ratline rope mesh!
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1.8;
    for (let rx = x + 6; rx < x + w - 6; rx += 18) {
      ctx.beginPath();
      ctx.moveTo(rx, y + 2);
      ctx.lineTo(rx + 12, y + h - 3);
      ctx.moveTo(rx + 12, y + 2);
      ctx.lineTo(rx, y + h - 3);
      ctx.stroke();
      // Stepping plank slat tied to rigging
      ctx.fillStyle = '#78350f';
      ctx.fillRect(rx - 2, y, 13, 5);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(rx - 2, y, 13, 1.5);
    }
    // Swaying knotted rope tassels below
    for (let tx = x + 28; tx < x + w - 20; tx += 64) {
      drawHangingKelp(ctx, tx, y + h - 2, 16, time, '#b45309');
    }
    ctx.restore();
    return true;
  }

  // ── 6. HEAVY MAST YARDARM & DRAPED SAILCLOTH BEAM (pirate_yardarm_spar) ──
  if (style === 'pirate_yardarm_spar') {
    // Draped furled cream/crimson canvas sail hanging below spar!
    const billow = Math.sin(time * 2.8 + x * 0.02) * 5;
    ctx.fillStyle = depth === 4 || depth === 5 ? 'rgba(159, 18, 57, 0.55)' : 'rgba(254, 243, 199, 0.52)';
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + 12, y + h - 4);
    for (let sx = x + 12; sx <= x + w - 12; sx += 38) {
      const mid = Math.min(x + w - 12, sx + 19);
      const end = Math.min(x + w - 12, sx + 38);
      ctx.quadraticCurveTo(mid, y + h + 18 + billow, end, y + h - 2);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tapered carved oak yardarm timber beam
    const sparGrad = ctx.createLinearGradient(x, y, x, y + h);
    sparGrad.addColorStop(0, '#92400e');
    sparGrad.addColorStop(0.5, '#5c2810');
    sparGrad.addColorStop(1, '#2b1207');
    ctx.fillStyle = sparGrad;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(x, y, w, 3);
    // Iron lashing bands & cleats
    ctx.fillStyle = '#334155';
    for (let bx = x + 20; bx < x + w - 16; bx += 68) {
      ctx.fillRect(bx, y, 8, h);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(bx + 2, y + 4, 4, 4);
      ctx.fillStyle = '#334155';
    }
    ctx.restore();
    return true;
  }

  // ── 7. PERCHED WATCHTOWER CROW'S NEST (pirate_crows_nest) ──
  if (style === 'pirate_crows_nest') {
    // Curved wooden basket tub below stepping lip
    const tubGrad = ctx.createLinearGradient(x, y, x, y + h + 16);
    tubGrad.addColorStop(0, '#78350f');
    tubGrad.addColorStop(1, '#291206');
    ctx.fillStyle = tubGrad;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w - 14, y + h + 14);
    ctx.lineTo(x + 14, y + h + 14);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Vertical barrel staves + iron hoop
    ctx.strokeStyle = '#1c0a04';
    ctx.lineWidth = 1.5;
    for (let sx = x + 16; sx < x + w - 12; sx += 16) {
      ctx.beginPath();
      ctx.moveTo(sx, y + 3);
      ctx.lineTo(sx, y + h + 10);
      ctx.stroke();
    }
    ctx.fillStyle = '#334155';
    ctx.fillRect(x + 6, y + h * 0.55, w - 12, 5);
    // Glowing storm lantern mounted on lookout rail
    const lGlow = ctx.createRadialGradient(x + w - 12, y - 8, 2, x + w - 12, y - 8, 26);
    lGlow.addColorStop(0, accent + 'cc');
    lGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = lGlow;
    ctx.beginPath();
    ctx.arc(x + w - 12, y - 8, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(x + w - 15, y - 12, 6, 9);
    ctx.restore();
    return true;
  }

  // ── 8. CRUMBLING SMUGGLER CARGO-SLING NET (pirate_cargo_net) ──
  if (style === 'pirate_cargo_net') {
    const shakeX = isShaking ? Math.sin(time * 55) * 3 : 0;
    ctx.translate(shakeX, 0);
    // Lashed wooden smuggler crates wrapped in frayed rope net
    ctx.fillStyle = isShaking ? '#991b1b' : '#713f12';
    ctx.fillRect(x + 4, y + 2, w - 8, h - 2);
    ctx.strokeStyle = isShaking ? '#fca5a5' : '#eab308';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 4, y + 2, w - 8, h - 2);
    // Diagonal crate bracing + rope net criss-cross
    ctx.strokeStyle = '#422006';
    ctx.lineWidth = 1.8;
    for (let cx = x + 6; cx < x + w - 10; cx += 42) {
      const cw = Math.min(38, x + w - 6 - cx);
      ctx.strokeRect(cx, y + 4, cw, h - 6);
      ctx.beginPath();
      ctx.moveTo(cx, y + 4);
      ctx.lineTo(cx + cw, y + h - 2);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // ── 9. GOLDEN BEACHHEAD & LIVING CORAL REEF (pirate_coral_reef) ──
  if (style === 'pirate_coral_reef') {
    // Deep tide-carved limestone & sea-rock body
    const rockGrad = ctx.createLinearGradient(x, y, x, y + h);
    rockGrad.addColorStop(0, '#f59e0b');
    rockGrad.addColorStop(0.14, '#b45309');
    rockGrad.addColorStop(0.32, '#334155');
    rockGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = rockGrad;
    ctx.fillRect(x, y, w, h);

    // Sun-bleached golden beach sand top crust
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(x, y, w, 9);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(x, y + 8, w, 5);

    // Living pink/teal coral clusters & barnacles embedded in limestone face!
    for (let cx = x + 28; cx < x + w - 24; cx += 72) {
      ctx.fillStyle = (cx / 72) % 2 === 0 ? '#f472b6' : '#2dd4bf';
      ctx.beginPath();
      ctx.arc(cx, y + 26, 7, 0, Math.PI * 2);
      ctx.arc(cx + 9, y + 29, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Swaying green sea-kelp fronds dangling beneath reef ledges
    if (h < 90) {
      for (let kx = x + 36; kx < x + w - 24; kx += 78) {
        drawHangingKelp(ctx, kx, y + h - 2, 22, time, '#10b981');
      }
    }
    ctx.restore();
    return true;
  }

  // ── 10. GLITTERING PIRATE GOLD BULLION HOARD FLOOR (pirate_gold_hoard) ──
  if (style === 'pirate_gold_hoard') {
    const baseGrad = ctx.createLinearGradient(x, y, x, y + h);
    baseGrad.addColorStop(0, '#f59e0b');
    baseGrad.addColorStop(0.16, '#92400e');
    baseGrad.addColorStop(0.45, '#451a03');
    baseGrad.addColorStop(1, '#1c0a04');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(x, y, w, h);

    // Mound of stamped gold doubloons & sparkling rubies/emeralds along top!
    for (let gx = x + 8; gx < x + w - 8; gx += 16) {
      const mound = Math.sin(gx * 0.08) * 3;
      ctx.fillStyle = gx % 32 === 8 ? '#fef08a' : '#fbbf24';
      ctx.beginPath();
      ctx.ellipse(gx, y + 5 + mound, 9, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    // Animated treasure glints + scattered ruby/sapphire jewels!
    for (let jx = x + 32; jx < x + w - 24; jx += 68) {
      const sparkle = Math.sin(time * 4.5 + jx * 0.05);
      ctx.fillStyle = jx % 136 === 32 ? '#f43f5e' : '#34d399';
      ctx.beginPath();
      ctx.moveTo(jx, y + 4);
      ctx.lineTo(jx + 5, y + 10);
      ctx.lineTo(jx, y + 16);
      ctx.lineTo(jx - 5, y + 10);
      ctx.closePath();
      ctx.fill();
      if (sparkle > 0.65) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(jx - 1, y - 5, 2, 10);
        ctx.fillRect(jx - 5, y - 1, 10, 2);
      }
    }
    ctx.restore();
    return true;
  }

  // ── 11. SUBMERGED CURSED BILGE-DECK & SUNKEN KEEL FLOOR (pirate_hull_timber) ──
  if (style === 'pirate_hull_timber') {
    const bGrad = ctx.createLinearGradient(x, y, x, y + h);
    bGrad.addColorStop(0, '#1e293b');
    bGrad.addColorStop(0.14, '#291a12');
    bGrad.addColorStop(1, '#090608');
    ctx.fillStyle = bGrad;
    ctx.fillRect(x, y, w, h);

    // Waterlogged dark-oak planks + glowing emerald bilge-moss rim!
    ctx.fillStyle = '#10b981';
    ctx.fillRect(x, y, w, 4);
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.lineWidth = 2;
    for (let py = y + 18; py < y + Math.min(h, 90); py += 18) {
      ctx.beginPath();
      ctx.moveTo(x, py);
      ctx.lineTo(x + w, py);
      ctx.stroke();
    }
    // Iron hull bolts & ballast ribs
    for (let bx = x + 24; bx < x + w - 16; bx += 56) {
      ctx.fillStyle = '#475569';
      ctx.fillRect(bx, y + 6, 8, Math.min(h - 10, 48));
      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.arc(bx + 4, y + 12, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // ── 12. IRON BILGE-HATCH GRATE (grate — Drop-through into Smuggler Caves/Bilge!) ──
  if (style === 'grate') {
    ctx.fillStyle = '#1c120c';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    // Heavy cast-iron grate bars
    ctx.fillStyle = '#475569';
    for (let gx = x + 10; gx < x + w - 8; gx += 16) {
      ctx.fillRect(gx, y + 2, 6, h - 4);
    }
    // Downward glowing treasure/bilge beckon chevrons hinting at secret lower deck!
    const pulse = 0.45 + Math.sin(time * 4.5 + x * 0.02) * 0.35;
    ctx.strokeStyle = `rgba(52, 211, 153, ${pulse})`;
    ctx.lineWidth = 2.2;
    const mid = x + w * 0.5;
    ctx.beginPath();
    ctx.moveTo(mid - 10, y + h + 5);
    ctx.lineTo(mid, y + h + 13);
    ctx.lineTo(mid + 10, y + h + 5);
    ctx.stroke();
    ctx.restore();
    return true;
  }

  // ── 13. BARNACLE BULKHEAD / BASALT SEA-PIER PILLAR (pillar) ──
  if (style === 'pillar') {
    const pGrad = ctx.createLinearGradient(x, y, x + w, y);
    pGrad.addColorStop(0, '#140b06');
    pGrad.addColorStop(0.5, '#3b1e0f');
    pGrad.addColorStop(1, '#120905');
    ctx.fillStyle = pGrad;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#475569';
    for (let by = y + 36; by < y + h - 20; by += 84) {
      ctx.fillRect(x, by, w, 7);
    }
    ctx.restore();
    return true;
  }

  // ── 14. MAIN CUTAWAY GALLEON TEAK DECK & ADMIRAL'S GILDED QUARTERDECK (pirate_teak_deck / boss_floor / default) ──
  const isBossFloor = style === 'boss_floor';
  const deckGrad = ctx.createLinearGradient(x, y, x, y + h);
  deckGrad.addColorStop(0, isBossFloor ? '#b45309' : '#854d0e');
  deckGrad.addColorStop(0.14, isBossFloor ? '#5c2810' : '#4a2511');
  deckGrad.addColorStop(0.55, '#26130a');
  deckGrad.addColorStop(1, '#100704');
  ctx.fillStyle = deckGrad;
  ctx.fillRect(x, y, w, h);

  // Sun-bleached top teak planks + caulk seams + brass deck-nails
  ctx.fillStyle = isBossFloor ? '#fbbf24' : '#d97706';
  ctx.fillRect(x, y, w, 5);
  ctx.fillStyle = isBossFloor ? '#fef08a' : '#f59e0b';
  ctx.fillRect(x, y, w, 2);

  // Horizontal plank strata & cutaway oak hull cross-section ribs visible inside thick decks!
  ctx.strokeStyle = 'rgba(15, 7, 3, 0.72)';
  ctx.lineWidth = 1.6;
  for (let py = y + 16; py < y + Math.min(h, 96); py += 16) {
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();
  }
  for (let bx = x + 36; bx < x + w - 20; bx += 72) {
    // Structural oak beam knee + brass studs
    ctx.fillStyle = 'rgba(18, 9, 4, 0.72)';
    ctx.fillRect(bx, y + 8, 12, Math.min(h - 12, 86));
    ctx.fillStyle = isBossFloor ? '#fef08a' : '#d97706';
    ctx.fillRect(bx + 4, y + 12, 4, 4);
    ctx.fillRect(bx + 4, y + 32, 4, 4);
  }

  // Boss Quarterdeck: Inlaid Gilded Compass Rose Trim + Glowing Emerald/Gold Studs!
  if (isBossFloor) {
    const pulse = 0.55 + Math.sin(time * 3.5) * 0.25;
    ctx.fillStyle = `rgba(52, 211, 153, ${pulse})`;
    for (let sx = x + 48; sx < x + w - 32; sx += 96) {
      ctx.beginPath();
      ctx.moveTo(sx, y + 12);
      ctx.lineTo(sx + 8, y + 20);
      ctx.lineTo(sx, y + 28);
      ctx.lineTo(sx - 8, y + 20);
      ctx.closePath();
      ctx.fill();
    }
  }

  ctx.restore();
  return true;
}

// ----------------------------------------------------------------------------
// PIRATE PLATFORM SUPPORTS (ROPE RIGGING HANGERS OR TIMBER STANCHIONS!)
// ----------------------------------------------------------------------------
export function drawPiratePlatformSupport(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  leftColX: number,
  rightColX: number,
  topUnderY: number,
  bottomL: number,
  bottomR: number,
  _depth: number,
  floorY: number
): void {
  const style = p.style || 'pirate_teak_deck';
  // Interactive pads & swaying rigging/cargo nets stay clean or hang from overhead rigging ropes!
  if (
    style === 'pirate_powder_tramp' ||
    style === 'pirate_broadside_cannon' ||
    style === 'pirate_cursed_helm' ||
    style === 'grate'
  ) {
    return;
  }

  ctx.save();
  // High rigging platforms (yardarms, rope bridges, cargo nets, crows' nests) hang from hemp ropes above!
  if (
    style === 'pirate_rigging_net' ||
    style === 'pirate_yardarm_spar' ||
    style === 'pirate_cargo_net' ||
    style === 'pirate_crows_nest'
  ) {
    const ropeTop = Math.max(0, p.y - 360);
    ctx.strokeStyle = 'rgba(180, 120, 60, 0.55)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(leftColX, ropeTop);
    ctx.lineTo(leftColX, p.y + 4);
    ctx.moveTo(rightColX, ropeTop);
    ctx.lineTo(rightColX, p.y + 4);
    ctx.stroke();
    ctx.restore();
    return;
  }

  // Timber deck stanchions or coral piers supporting raised decks
  const cols: Array<[number, number]> = [
    [leftColX, bottomL],
    [rightColX, bottomR],
  ];
  for (const [cx, botY] of cols) {
    const len = botY - topUnderY;
    if (len < 16 || len > 520) continue;
    ctx.fillStyle = p.y > floorY ? '#1c100a' : '#3b1e0f';
    ctx.fillRect(cx - 8, topUnderY, 16, len);
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(cx - 8, topUnderY, 16, len);
  }
  ctx.restore();
}
