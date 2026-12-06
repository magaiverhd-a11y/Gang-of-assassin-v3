import { Platform } from './types';

export interface BrimstonePalette {
  basaltDark: string;
  basaltMid: string;
  basaltLight: string;
  basaltCap: string;
  crack: string;
  magmaDeep: string;
  magmaMid: string;
  magmaBright: string;
  magmaCore: string;
  ironDark: string;
  ironMid: string;
  ironHi: string;
  brass: string;
  brassHi: string;
  glowSoft: string;
  ashTint: string;
}

const BRIMSTONE_PALETTES: BrimstonePalette[] = [
  // Stage 1: Crater Rim & Basalt Fissure (Smoked Obsidian & Sulfur-Amber)
  {
    basaltDark: '#160c0a',
    basaltMid: '#281714',
    basaltLight: '#422620',
    basaltCap: '#7c3f24',
    crack: '#0a0504',
    magmaDeep: '#7c2d12',
    magmaMid: '#ea580c',
    magmaBright: '#fb923c',
    magmaCore: '#fef08a',
    ironDark: '#1d191a',
    ironMid: '#3a3030',
    ironHi: '#786660',
    brass: '#a16207',
    brassHi: '#facc15',
    glowSoft: 'rgba(249, 115, 22, 0.30)',
    ashTint: '#6b4d42',
  },
  // Stage 2: Magma Cataracts & Crucible Descent (Crimson Slag & Ruby Magma)
  {
    basaltDark: '#1a0a0c',
    basaltMid: '#2e1417',
    basaltLight: '#4c2026',
    basaltCap: '#8c2d31',
    crack: '#0d0405',
    magmaDeep: '#7f1d1d',
    magmaMid: '#dc2626',
    magmaBright: '#fb7185',
    magmaCore: '#fecdd3',
    ironDark: '#211518',
    ironMid: '#42282d',
    ironHi: '#855860',
    brass: '#b45309',
    brassHi: '#fbbf24',
    glowSoft: 'rgba(239, 68, 68, 0.34)',
    ashTint: '#78424a',
  },
  // Stage 3: The Molten Sea Crossing (Forged Bronze & Golden Magma)
  {
    basaltDark: '#171008',
    basaltMid: '#2b1e11',
    basaltLight: '#47331c',
    basaltCap: '#9a5d1c',
    crack: '#0b0703',
    magmaDeep: '#92400e',
    magmaMid: '#f59e0b',
    magmaBright: '#fcd34d',
    magmaCore: '#fef9c3',
    ironDark: '#1e1912',
    ironMid: '#403425',
    ironHi: '#8c7454',
    brass: '#ca8a04',
    brassHi: '#fde047',
    glowSoft: 'rgba(245, 158, 11, 0.34)',
    ashTint: '#7a6343',
  },
  // Stage 4: Mantle Chambers & Core-Vents (Scorched Scarlet & Pressurized Copper)
  {
    basaltDark: '#1b0907',
    basaltMid: '#30130f',
    basaltLight: '#52221b',
    basaltCap: '#a8331e',
    crack: '#0c0302',
    magmaDeep: '#9a3412',
    magmaMid: '#f97316',
    magmaBright: '#fdba74',
    magmaCore: '#fff7ed',
    ironDark: '#241411',
    ironMid: '#4a2923',
    ironHi: '#965a4f',
    brass: '#c2410c',
    brassHi: '#fdba74',
    glowSoft: 'rgba(249, 115, 22, 0.38)',
    ashTint: '#804a3d',
  },
  // Stage 5: The Molten Core — Heart of the Volcano (Solar Gold & Incandescent Obsidian)
  {
    basaltDark: '#180704',
    basaltMid: '#2b0f08',
    basaltLight: '#4d1e12',
    basaltCap: '#c2410c',
    crack: '#0a0201',
    magmaDeep: '#b45309',
    magmaMid: '#f97316',
    magmaBright: '#fde047',
    magmaCore: '#ffffff',
    ironDark: '#21110c',
    ironMid: '#4a2618',
    ironHi: '#a35d3b',
    brass: '#d97706',
    brassHi: '#fef08a',
    glowSoft: 'rgba(253, 224, 71, 0.42)',
    ashTint: '#8f5534',
  },
];

export function getBrimstonePalette(roomNum: number): BrimstonePalette {
  const idx = Math.max(0, Math.min(BRIMSTONE_PALETTES.length - 1, (roomNum || 1) - 1));
  return BRIMSTONE_PALETTES[idx];
}

function hash2d(a: number, b: number): number {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Draws bespoke volcanic basalt, titan-brass foundry, magma-canal, and crucible tiles
 * for Brimstone Sanctum (Stages 1–5). Returns true when handled.
 */
export function drawBrimstonePlatformTile(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean,
  time: number,
  roomNum: number
): boolean {
  const { w, h } = p;
  const style = p.style || 'obsidian';
  const pal = getBrimstonePalette(roomNum);

  ctx.save();

  // 1. THERMAL VENT — Brass-Ringed Caldera Pressure Nozzle with Erupting Plume
  if (style === 'brimstone_thermal_vent') {
    const pulse = 0.72 + Math.sin(time * 7.4 + x * 0.03) * 0.28;

    // Rising translucent thermal updraft jet column above the nozzle
    const jetH = 88 + Math.sin(time * 9 + x * 0.05) * 14;
    const jetGrad = ctx.createLinearGradient(x, y, x, y - jetH);
    jetGrad.addColorStop(0, `rgba(253, 224, 71, ${0.42 * pulse})`);
    jetGrad.addColorStop(0.45, `rgba(249, 115, 22, ${0.24 * pulse})`);
    jetGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
    ctx.fillStyle = jetGrad;
    ctx.beginPath();
    ctx.moveTo(x + 12, y);
    ctx.lineTo(x + 4, y - jetH);
    ctx.lineTo(x + w - 4, y - jetH);
    ctx.lineTo(x + w - 12, y);
    ctx.closePath();
    ctx.fill();

    // Swirling thermal chevron wisps
    ctx.strokeStyle = `rgba(254, 240, 138, ${0.55 * pulse})`;
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const cy = y - 10 - (((time * 95 + i * 26) % 72));
      ctx.beginPath();
      ctx.moveTo(x + w * 0.28, cy + 6);
      ctx.lineTo(x + w * 0.5, cy);
      ctx.lineTo(x + w * 0.72, cy + 6);
      ctx.stroke();
    }

    // Heavy cast-iron & brass nozzle housing
    ctx.fillStyle = pal.ironDark;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.brass;
    ctx.fillRect(x + 2, y + 1, w - 4, 4);
    ctx.fillStyle = pal.brassHi;
    ctx.fillRect(x + 8, y + 1, w - 16, 2);

    // Incandescent vent slots
    ctx.fillStyle = pal.magmaCore;
    for (let vx = x + 12; vx < x + w - 14; vx += 14) {
      ctx.fillRect(vx, y + 6, 8, Math.max(4, h - 9));
      ctx.fillStyle = pal.magmaBright;
      ctx.fillRect(vx + 1, y + 5, 6, 3);
      ctx.fillStyle = pal.magmaCore;
    }

    // Side pressure bolts
    ctx.fillStyle = pal.ironHi;
    ctx.fillRect(x + 3, y + 6, 4, 4);
    ctx.fillRect(x + w - 7, y + 6, 4, 4);

    ctx.restore();
    return true;
  }

  // 2. MAGMA GRATE — Superheated Slotted Foundry Grate
  if (style === 'brimstone_magma_grate') {
    const pulse = 0.65 + Math.sin(time * 5.2 + x * 0.025) * 0.35;

    // Intense molten under-glow bleeding through grate bars
    const heatGrad = ctx.createLinearGradient(x, y - 14, x, y + h + 8);
    heatGrad.addColorStop(0, 'rgba(249, 115, 22, 0)');
    heatGrad.addColorStop(0.55, `rgba(239, 68, 68, ${0.42 * pulse})`);
    heatGrad.addColorStop(1, `rgba(253, 224, 71, ${0.62 * pulse})`);
    ctx.fillStyle = heatGrad;
    ctx.fillRect(x + 4, y - 10, w - 8, h + 16);

    // Forged iron frame
    ctx.fillStyle = pal.ironDark;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.magmaMid;
    ctx.fillRect(x + 4, y + 3, w - 8, h - 6);

    // Glowing red-hot iron crossbars
    ctx.fillStyle = pal.ironMid;
    for (let gx = x + 6; gx < x + w - 6; gx += 14) {
      ctx.fillRect(gx, y + 1, 6, h - 2);
      ctx.fillStyle = pal.magmaBright;
      ctx.fillRect(gx + 1, y + 1, 4, 2);
      ctx.fillStyle = pal.ironMid;
    }

    // Warning brass rivets on outer corners
    ctx.fillStyle = pal.brassHi;
    ctx.fillRect(x + 2, y + 2, 4, 4);
    ctx.fillRect(x + w - 6, y + 2, 4, 4);

    ctx.restore();
    return true;
  }

  // 3. SLAG CONVEYOR — Directional Cast-Iron Foundry Roller Belt Carrying Molten Slag
  if (style === 'brimstone_slag_conveyor') {
    const dir = p.conveyorDir ?? 1;
    const scroll = ((time * 110 * dir) % 24 + 24) % 24;

    // Side industrial frame
    ctx.fillStyle = pal.ironDark;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.ironMid;
    ctx.fillRect(x + 2, y + 2, w - 4, h - 4);

    // Glowing molten slag trough along top surface
    const slagGrad = ctx.createLinearGradient(x, y, x, y + 8);
    slagGrad.addColorStop(0, pal.magmaCore);
    slagGrad.addColorStop(0.5, pal.magmaBright);
    slagGrad.addColorStop(1, pal.magmaDeep);
    ctx.fillStyle = slagGrad;
    ctx.fillRect(x + 6, y + 1, w - 12, 6);

    // Moving foundry slag cleats & directional chevrons
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 6, y, w - 12, h);
    ctx.clip();
    for (let sx = x - 24 + scroll; sx < x + w + 24; sx += 24) {
      ctx.fillStyle = pal.ironDark;
      ctx.fillRect(sx, y + 1, 5, 6);
      // Directional chevron on belt apron
      ctx.strokeStyle = pal.brassHi;
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (dir >= 0) {
        ctx.moveTo(sx + 6, y + 9);
        ctx.lineTo(sx + 12, y + 13);
        ctx.lineTo(sx + 6, y + 16);
      } else {
        ctx.moveTo(sx + 12, y + 9);
        ctx.lineTo(sx + 6, y + 13);
        ctx.lineTo(sx + 12, y + 16);
      }
      ctx.stroke();
    }
    ctx.restore();

    // End roller drums
    ctx.fillStyle = pal.brass;
    ctx.beginPath();
    ctx.arc(x + 7, y + h * 0.5, h * 0.44, 0, Math.PI * 2);
    ctx.arc(x + w - 7, y + h * 0.5, h * 0.44, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pal.ironDark;
    ctx.beginPath();
    ctx.arc(x + 7, y + h * 0.5, h * 0.18, 0, Math.PI * 2);
    ctx.arc(x + w - 7, y + h * 0.5, h * 0.18, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    return true;
  }

  // 4. MAGMA CANAL — Subterranean Flowing Lava-Tube Current
  if (style === 'brimstone_magma_canal') {
    const dir = p.conveyorDir ?? 1;
    const flow = ((time * 95 * dir) % 42 + 42) % 42;

    // Molten river gradient body
    const riverGrad = ctx.createLinearGradient(x, y, x, y + h);
    riverGrad.addColorStop(0, pal.magmaCore);
    riverGrad.addColorStop(0.28, pal.magmaBright);
    riverGrad.addColorStop(0.68, pal.magmaMid);
    riverGrad.addColorStop(1, pal.magmaDeep);
    ctx.fillStyle = riverGrad;
    ctx.fillRect(x, y, w, h);

    // Floating cooled basalt crust rafts & swirling current bands
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    for (let rx = x - 42 + flow; rx < x + w + 42; rx += 42) {
      // Drifting dark obsidian crust slab
      ctx.fillStyle = pal.basaltDark;
      ctx.fillRect(rx + 4, y + 2, 22, 6);
      ctx.fillStyle = pal.basaltCap;
      ctx.fillRect(rx + 6, y + 2, 18, 2);

      // Glowing directional flow streak
      ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
      ctx.fillRect(rx + 12, y + 12, 16, 2.5);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.35)';
      ctx.fillRect(rx + 2, y + 20, 24, 2);
    }
    ctx.restore();

    // Soft glowing surface shimmer
    ctx.fillStyle = 'rgba(254, 240, 138, 0.24)';
    ctx.fillRect(x, y - 4, w, 4);

    ctx.restore();
    return true;
  }

  // 5. CHAIN WALKWAY — Heavy Suspended Wrought-Iron Catwalk with Forge Rivets
  if (style === 'brimstone_chain_walkway') {
    const shakeX = isShaking ? Math.sin(time * 42) * 2.5 : 0;
    const dx = x + shakeX;

    // Dark under-girder shadow
    ctx.fillStyle = pal.ironDark;
    ctx.fillRect(dx, y + 4, w, h - 4);

    // Top steel tread deck with warm ember reflection
    ctx.fillStyle = pal.ironMid;
    ctx.fillRect(dx, y, w, 7);
    ctx.fillStyle = pal.ironHi;
    ctx.fillRect(dx + 2, y, w - 4, 2);

    // Forged riveted iron girder pockets
    for (let px = dx + 6; px < dx + w - 12; px += 20) {
      ctx.fillStyle = pal.crack;
      ctx.fillRect(px + 3, y + 8, 12, Math.max(4, h - 11));
      // Rivets
      ctx.fillStyle = pal.brassHi;
      ctx.fillRect(px, y + 4, 2, 2);
      ctx.fillRect(px + 15, y + 4, 2, 2);
    }

    // End anchor shackles & glowing brass pins
    ctx.fillStyle = pal.brass;
    ctx.fillRect(dx, y - 2, 8, h + 3);
    ctx.fillRect(dx + w - 8, y - 2, 8, h + 3);
    ctx.fillStyle = pal.magmaBright;
    ctx.fillRect(dx + 2, y + 2, 4, 4);
    ctx.fillRect(dx + w - 6, y + 2, 4, 4);

    ctx.restore();
    return true;
  }

  // 6. FORGE CATWALK — Elevated Open-Lattice Industrial Foundry Gantry
  if (style === 'brimstone_forge_catwalk') {
    const dx = x + (isShaking ? Math.sin(time * 44) * 2 : 0);

    // Top flanged steel rail + bottom flange
    ctx.fillStyle = pal.ironDark;
    ctx.fillRect(dx, y, w, h);
    ctx.fillStyle = pal.brass;
    ctx.fillRect(dx, y, w, 4);
    ctx.fillStyle = pal.brassHi;
    ctx.fillRect(dx + 2, y, w - 4, 1.5);
    ctx.fillStyle = pal.ironMid;
    ctx.fillRect(dx, y + h - 4, w, 4);

    // Diagonal cross-braced iron lattice web
    ctx.strokeStyle = pal.ironHi;
    ctx.lineWidth = 2;
    const seg = 22;
    for (let lx = dx + 4; lx < dx + w - 6; lx += seg) {
      const rw = Math.min(seg, dx + w - 4 - lx);
      ctx.beginPath();
      ctx.moveTo(lx, y + 4);
      ctx.lineTo(lx + rw, y + h - 4);
      ctx.moveTo(lx + rw, y + 4);
      ctx.lineTo(lx, y + h - 4);
      ctx.stroke();
    }

    // Warm furnace under-glow shimmer
    ctx.fillStyle = pal.glowSoft;
    ctx.fillRect(dx + 6, y + h, w - 12, 3);

    ctx.restore();
    return true;
  }

  // 7. CRUCIBLE DECK — Heavy Cast-Iron Pouring Deck with Glowing Molten Lip
  if (style === 'brimstone_crucible_deck') {
    ctx.fillStyle = pal.ironDark;
    ctx.fillRect(x, y, w, h);

    // Cast-iron beveled body
    ctx.fillStyle = pal.basaltMid;
    ctx.fillRect(x + 3, y + 4, w - 6, h - 6);

    // Glowing molten gold trim inlaid across the top deck
    ctx.fillStyle = pal.brass;
    ctx.fillRect(x, y, w, 5);
    const pulse = 0.72 + Math.sin(time * 3.8 + x * 0.02) * 0.28;
    ctx.fillStyle = pal.magmaBright;
    ctx.globalAlpha = pulse;
    ctx.fillRect(x + 12, y + 2, w - 24, 2);
    ctx.globalAlpha = 1;

    // Heavy triangular bronze corner brackets
    ctx.fillStyle = pal.brass;
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x + 18, y + h);
    ctx.lineTo(x, y + h + 14);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + w, y + h);
    ctx.lineTo(x + w - 18, y + h);
    ctx.lineTo(x + w, y + h + 14);
    ctx.closePath();
    ctx.fill();

    // Riveted seams
    ctx.fillStyle = pal.brassHi;
    for (let rx = x + 16; rx < x + w - 12; rx += 32) {
      ctx.fillRect(rx, y + 8, 3, 3);
    }

    ctx.restore();
    return true;
  }

  // 8. DROP-THROUGH LAVA-TUBE GRATE HATCH
  if (style === 'grate') {
    ctx.fillStyle = pal.ironDark;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.brass;
    ctx.fillRect(x, y, w, 3);
    ctx.fillStyle = pal.crack;
    for (let gx = x + 8; gx < x + w - 8; gx += 14) {
      ctx.fillRect(gx, y + 3, 7, Math.max(4, h - 5));
    }
    // Warm volcanic lava-tube beckoning glow underneath
    const pulse = 0.35 + Math.sin(time * 4.2 + x * 0.02) * 0.18;
    ctx.fillStyle = `rgba(251, 146, 60, ${pulse})`;
    ctx.fillRect(x + 4, y + h, w - 8, 3);
    ctx.restore();
    return true;
  }

  // 9. BASALT COLUMN / PILLAR — Hexagonal Fractured Volcanic Basalt with Magma Seams
  if (style === 'brimstone_basalt_column' || style === 'pillar') {
    const colGrad = ctx.createLinearGradient(x, y, x + w, y);
    colGrad.addColorStop(0, pal.basaltDark);
    colGrad.addColorStop(0.28, pal.basaltMid);
    colGrad.addColorStop(0.55, pal.basaltLight);
    colGrad.addColorStop(1, pal.basaltDark);
    ctx.fillStyle = colGrad;
    ctx.fillRect(x, y, w, h);

    // Vertical hexagonal basalt column facets
    const colW = Math.max(16, Math.min(28, w / 3));
    ctx.strokeStyle = pal.crack;
    ctx.lineWidth = 2;
    for (let cx = x + colW; cx < x + w - 6; cx += colW) {
      ctx.beginPath();
      ctx.moveTo(cx, y);
      ctx.lineTo(cx, y + h);
      ctx.stroke();
    }

    // Horizontal basalt fracture joints & occasional glowing magma veins
    const pulse = 0.65 + Math.sin(time * 3.1 + x * 0.015) * 0.35;
    for (let ry = y + 28; ry < y + h - 14; ry += 34) {
      ctx.fillStyle = pal.crack;
      ctx.fillRect(x + 2, ry, w - 4, 2);
      if (hash2d(x, ry) > 0.56) {
        ctx.fillStyle = pal.magmaMid;
        ctx.globalAlpha = 0.72 * pulse;
        ctx.fillRect(x + 6, ry, w - 12, 2);
        ctx.fillStyle = pal.magmaCore;
        ctx.globalAlpha = 0.45 * pulse;
        ctx.fillRect(x + 12, ry, Math.max(6, w - 24), 1);
        ctx.globalAlpha = 1;
      }
    }

    // Forged iron tension collar bands near top & middle
    ctx.fillStyle = pal.ironDark;
    ctx.fillRect(x - 2, y, w + 4, 9);
    ctx.fillStyle = pal.brass;
    ctx.fillRect(x - 1, y + 2, w + 2, 3);
    if (h > 140) {
      const midY = y + Math.floor(h * 0.5);
      ctx.fillStyle = pal.ironDark;
      ctx.fillRect(x - 2, midY, w + 4, 10);
      ctx.fillStyle = pal.brassHi;
      ctx.fillRect(x + 4, midY + 3, 4, 4);
      ctx.fillRect(x + w - 8, midY + 3, 4, 4);
    }

    ctx.restore();
    return true;
  }

  // 10. BOSS FLOOR / CORE ALTAR — Monumental Obsidian Slab Inlaid with Molten Gold Channels
  if (style === 'boss_floor' || style === 'brimstone_core_altar') {
    const bodyGrad = ctx.createLinearGradient(x, y, x, y + Math.min(h, 240));
    bodyGrad.addColorStop(0, pal.basaltLight);
    bodyGrad.addColorStop(0.18, pal.basaltMid);
    bodyGrad.addColorStop(1, pal.basaltDark);
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(x, y, w, h);

    // Sculpted obsidian altar coping stones along the top deck
    ctx.fillStyle = pal.basaltCap;
    ctx.fillRect(x, y, w, 10);
    ctx.fillStyle = pal.magmaBright;
    ctx.fillRect(x, y, w, 3);

    // Repeating beveled obsidian slabs + glowing molten gold conduit seams
    const pulse = 0.7 + Math.sin(time * 3.4) * 0.3;
    const blockW = 72;
    for (let bx = x; bx < x + w; bx += blockW) {
      const bw = Math.min(blockW, x + w - bx);
      ctx.strokeStyle = pal.crack;
      ctx.lineWidth = 2;
      ctx.strokeRect(bx + 1, y + 10, bw - 2, 38);

      // Glowing magma rune slit inlaid every other stone
      if (Math.floor((bx - x) / blockW) % 2 === 0 && bw > 40) {
        ctx.fillStyle = pal.magmaMid;
        ctx.globalAlpha = 0.75 * pulse;
        ctx.fillRect(bx + 14, y + 24, bw - 28, 4);
        ctx.fillStyle = pal.magmaCore;
        ctx.globalAlpha = 0.65 * pulse;
        ctx.fillRect(bx + 20, y + 25, bw - 40, 2);
        ctx.globalAlpha = 1;
      }
    }

    // Lower fractured volcanic bedrock courses
    for (let row = 0; row < 5; row++) {
      const ry = y + 50 + row * 38;
      if (ry >= y + h) break;
      const offset = (row % 2) * 34;
      ctx.fillStyle = pal.crack;
      ctx.fillRect(x, ry, w, 2);
      for (let bx = x - offset; bx < x + w; bx += 68) {
        const vx = Math.max(x, bx);
        ctx.fillRect(vx, ry, 2, Math.min(38, y + h - ry));
        if (hash2d(bx, ry) > 0.72) {
          ctx.fillStyle = pal.magmaDeep;
          ctx.fillRect(vx + 6, ry + 14, 34, 3);
          ctx.fillStyle = pal.crack;
        }
      }
    }

    ctx.restore();
    return true;
  }

  // 11. DEFAULT SOLID VOLCANIC OBSIDIAN / BASALT DECK (`obsidian`, `stone`, `brimstone_obsidian_slab`)
  const slabGrad = ctx.createLinearGradient(x, y, x, y + Math.min(h, 220));
  slabGrad.addColorStop(0, pal.basaltLight);
  slabGrad.addColorStop(0.22, pal.basaltMid);
  slabGrad.addColorStop(1, pal.basaltDark);
  ctx.fillStyle = slabGrad;
  ctx.fillRect(x, y, w, h);

  // Chiseled basalt capstones with warm ember rim highlight
  ctx.fillStyle = pal.basaltCap;
  ctx.fillRect(x, y, w, 8);
  ctx.fillStyle = pal.magmaBright;
  ctx.globalAlpha = 0.52;
  ctx.fillRect(x, y, w, 2.5);
  ctx.globalAlpha = 1;

  // Forged iron deck edge clips every 96px on obsidian slabs
  if (style === 'brimstone_obsidian_slab') {
    for (let cx = x + 18; cx < x + w - 18; cx += 96) {
      ctx.fillStyle = pal.ironDark;
      ctx.fillRect(cx, y, 16, 12);
      ctx.fillStyle = pal.brass;
      ctx.fillRect(cx + 2, y + 2, 12, 5);
      ctx.fillStyle = pal.brassHi;
      ctx.fillRect(cx + 6, y + 4, 4, 3);
    }
  }

  // Staggered volcanic basalt masonry courses + glowing internal magma fissures
  const pulse = 0.65 + Math.sin(time * 2.8 + x * 0.01) * 0.35;
  const rowH = 30;
  for (let row = 0; y + 10 + row * rowH < y + h; row++) {
    const ry = y + 10 + row * rowH;
    const sh = Math.min(rowH, y + h - ry);
    const off = (row % 2) * 28;
    ctx.fillStyle = pal.crack;
    ctx.fillRect(x, ry, w, 2);

    for (let bx = x - off; bx < x + w; bx += 56) {
      const sx = Math.max(x, bx);
      const bw = Math.min(56, x + w - sx);
      if (bw < 6) continue;
      ctx.fillStyle = pal.crack;
      ctx.fillRect(sx, ry, 2, sh);

      const n = hash2d(bx * 0.13, ry * 0.17);
      if (n > 0.74 && sh > 14 && bw > 22) {
        // Glowing magma fissure seam inside volcanic bedrock
        ctx.strokeStyle = pal.magmaMid;
        ctx.globalAlpha = 0.72 * pulse;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx + 6, ry + sh * 0.35);
        ctx.lineTo(sx + bw * 0.45, ry + sh * 0.62);
        ctx.lineTo(sx + bw - 6, ry + sh * 0.44);
        ctx.stroke();
        ctx.strokeStyle = pal.magmaCore;
        ctx.globalAlpha = 0.45 * pulse;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.globalAlpha = 1;
      } else if (n < 0.22 && sh > 10) {
        // Dark volcanic ash facet highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.fillRect(sx + 3, ry + 3, bw - 6, Math.min(8, sh - 5));
      }
    }
  }

  // Rough jagged basalt crust underside if floating solid slab (e.g. ceiling of lava-tube)
  if (h <= 120) {
    ctx.fillStyle = pal.basaltDark;
    for (let tx = x + 8; tx < x + w - 12; tx += 26) {
      const toothH = 6 + Math.floor(hash2d(tx, y) * 9);
      ctx.beginPath();
      ctx.moveTo(tx, y + h);
      ctx.lineTo(tx + 9, y + h + toothH);
      ctx.lineTo(tx + 18, y + h);
      ctx.closePath();
      ctx.fill();
    }
  }

  ctx.restore();
  return true;
}

/**
 * Draws structural supports under elevated Brimstone platforms:
 * - Overhead heavy forged link-chains anchoring `brimstone_chain_walkway` & `brimstone_crucible_deck`
 * - Riveted foundry iron trusses & glowing magma conduit stanchions down to lower volcanic rock
 */
export function drawBrimstonePlatformSupport(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  leftColX: number,
  rightColX: number,
  topUnderY: number,
  bottomL: number,
  bottomR: number,
  roomNum: number,
  floorY: number
): void {
  const pal = getBrimstonePalette(roomNum);
  const style = p.style || 'obsidian';

  // Skip grates, thermal vents, magma grates, and floor-level canals
  if (
    style === 'grate' ||
    style === 'brimstone_thermal_vent' ||
    style === 'brimstone_magma_grate' ||
    style === 'brimstone_magma_canal'
  ) {
    return;
  }

  ctx.save();

  // Suspended chain walkways & crucible decks hang from massive ceiling forge chains!
  if (style === 'brimstone_chain_walkway' || style === 'brimstone_crucible_deck') {
    const chainTop = Math.max(0, p.y - 520);
    for (const cx of [p.x + 10, p.x + p.w - 10]) {
      ctx.strokeStyle = pal.ironDark;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx, chainTop);
      ctx.lineTo(cx, p.y + 2);
      ctx.stroke();

      // Individual oval iron chain links
      ctx.strokeStyle = pal.ironHi;
      ctx.lineWidth = 2;
      for (let ly = p.y - 10; ly > chainTop; ly -= 14) {
        ctx.strokeRect(cx - 3, ly, 6, 10);
      }
      // Brass shackle collar at deck junction
      ctx.fillStyle = pal.brass;
      ctx.fillRect(cx - 5, p.y - 4, 10, 6);
    }
    ctx.restore();
    return;
  }

  // Forge catwalks & slag conveyors rest on riveted foundry iron lattice stanchions
  const drawFoundryStanchion = (colX: number, bottomY: number) => {
    const span = bottomY - topUnderY;
    if (span <= 8 || span > 620) return;

    // Twin iron I-beam rails
    ctx.fillStyle = pal.ironDark;
    ctx.fillRect(colX - 6, topUnderY, 4, span);
    ctx.fillRect(colX + 2, topUnderY, 4, span);

    // Cross-bracing
    ctx.strokeStyle = pal.ironMid;
    ctx.lineWidth = 1.6;
    for (let sy = topUnderY; sy < bottomY - 12; sy += 22) {
      ctx.beginPath();
      ctx.moveTo(colX - 4, sy);
      ctx.lineTo(colX + 4, sy + 18);
      ctx.moveTo(colX + 4, sy);
      ctx.lineTo(colX - 4, sy + 18);
      ctx.stroke();
    }

    // Glowing basalt/brass base footing if resting on solid stone
    if (bottomY <= floorY + 560) {
      ctx.fillStyle = pal.brass;
      ctx.fillRect(colX - 9, bottomY - 6, 18, 6);
    }
  };

  drawFoundryStanchion(leftColX, bottomL);
  drawFoundryStanchion(rightColX, bottomR);

  ctx.restore();
}
