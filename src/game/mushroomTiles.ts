import { Platform } from './types';

// ============================================================================
// THE MUSHROOM KINGDOM — BESPOKE MULTI-LAYER ORGANIC FUNGAL TILE RENDERER
// 100% unique living-ecosystem tiles across 5 stage palettes (Rooms 1..5):
//   * mushroom_canopy_cap    (Upper Canopy giant fluted spotted toadstool umbrella + spore-dust)
//   * mushroom_jelly_cap     (Floating translucent bioluminescent jelly-medusa cap + swaying tentacles)
//   * mushroom_spore_blossom (Blooming multi-petal spore-lotus vault pad)
//   * mushroom_gill_bridge   (Arched translucent glowing gill-membrane catwalk)
//   * mushroom_amber_sap     (Carved hollow-root trough flowing with golden honey-nectar)
//   * mushroom_spore_vent    (Flexing puffball crater with swirling dual-helix spore cyclone)
//   * mushroom_root_arch     (Woven subterranean hyphae root-bridge with hanging dew vines)
//   * mushroom_root_floor    (Deep cavern root-earth with pulsing geodes & glowing root pools)
//   * stone / boss_floor     (Multi-strata mossy fungal deck with underside hanging cavern roots!)
//   * bounce_cap / grate / pillar (100% bespoke fungal trampoline, woven root-lattice, stalk column)
// ============================================================================

interface MushroomTilePalette {
  soilBase: string;
  soilMid: string;
  soilDeep: string;
  mossTop: string;
  mossGlow: string;
  capPrimary: string;
  capMid: string;
  capDark: string;
  capSpot: string;
  gillLight: string;
  gillDark: string;
  hyphae: string;
  hyphaeAlt: string;
  ventGlow: string;
  sapGold: string;
  jellyMain: string;
  jellyCore: string;
  blossomOuter: string;
  blossomInner: string;
}

const TILE_PALETTES: Record<number, MushroomTilePalette> = {
  1: {
    soilBase: '#152b27',
    soilMid: '#0e1f1c',
    soilDeep: '#081312',
    mossTop: '#10b981',
    mossGlow: '#6ee7b7',
    capPrimary: '#0d9488',
    capMid: '#0f766e',
    capDark: '#114440',
    capSpot: '#ccfbf1',
    gillLight: '#5eead4',
    gillDark: '#115e59',
    hyphae: '#34d399',
    hyphaeAlt: '#2dd4bf',
    ventGlow: '#2dd4bf',
    sapGold: '#fbbf24',
    jellyMain: '#2dd4bf',
    jellyCore: '#ccfbf1',
    blossomOuter: '#059669',
    blossomInner: '#a7f3d0',
  },
  2: {
    soilBase: '#182140',
    soilMid: '#101730',
    soilDeep: '#090d1f',
    mossTop: '#38bdf8',
    mossGlow: '#bae6fd',
    capPrimary: '#2563eb',
    capMid: '#1d4ed8',
    capDark: '#172554',
    capSpot: '#e0f2fe',
    gillLight: '#93c5fd',
    gillDark: '#1e3a8a',
    hyphae: '#38bdf8',
    hyphaeAlt: '#a78bfa',
    ventGlow: '#60a5fa',
    sapGold: '#fcd34d',
    jellyMain: '#38bdf8',
    jellyCore: '#e0f2fe',
    blossomOuter: '#4f46e5',
    blossomInner: '#c4b5fd',
  },
  3: {
    soilBase: '#1c2b14',
    soilMid: '#131f0d',
    soilDeep: '#0a1207',
    mossTop: '#84cc16',
    mossGlow: '#ecfccb',
    capPrimary: '#65a30d',
    capMid: '#4d7c0f',
    capDark: '#2c420c',
    capSpot: '#fef9c3',
    gillLight: '#bef264',
    gillDark: '#365314',
    hyphae: '#a3e635',
    hyphaeAlt: '#facc15',
    ventGlow: '#a3e635',
    sapGold: '#f59e0b',
    jellyMain: '#a3e635',
    jellyCore: '#fef9c3',
    blossomOuter: '#ca8a04',
    blossomInner: '#fef08a',
  },
  4: {
    soilBase: '#2c122d',
    soilMid: '#1d0b20',
    soilDeep: '#100614',
    mossTop: '#ec4899',
    mossGlow: '#fbcfe8',
    capPrimary: '#e11d48',
    capMid: '#be123c',
    capDark: '#6b0d2c',
    capSpot: '#fff1f2',
    gillLight: '#f9a8d4',
    gillDark: '#831843',
    hyphae: '#f472b6',
    hyphaeAlt: '#fde047',
    ventGlow: '#e879f9',
    sapGold: '#fbbf24',
    jellyMain: '#f472b6',
    jellyCore: '#fce7f3',
    blossomOuter: '#be185d',
    blossomInner: '#fde047',
  },
  5: {
    soilBase: '#1c1530',
    soilMid: '#120d22',
    soilDeep: '#090614',
    mossTop: '#10b981',
    mossGlow: '#f472b6',
    capPrimary: '#be185d',
    capMid: '#831843',
    capDark: '#3f0c2e',
    capSpot: '#6ee7b7',
    gillLight: '#6ee7b7',
    gillDark: '#4c1d95',
    hyphae: '#34d399',
    hyphaeAlt: '#f472b6',
    ventGlow: '#ec4899',
    sapGold: '#fde047',
    jellyMain: '#34d399',
    jellyCore: '#fbcfe8',
    blossomOuter: '#9d174d',
    blossomInner: '#6ee7b7',
  },
};

function getTilePal(roomNum: number): MushroomTilePalette {
  return TILE_PALETTES[Math.max(1, Math.min(5, roomNum))] ?? TILE_PALETTES[1];
}

export function drawMushroomPlatformTile(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean,
  time: number,
  roomNum: number
): boolean {
  const pal = getTilePal(roomNum);
  const style = p.style;

  // 1. FLOATING BIOLUMINESCENT JELLY-MEDUSA CAP (mushroom_jelly_cap)
  if (style === 'mushroom_jelly_cap') {
    ctx.save();
    const bob = Math.sin(time * 2.8 + x * 0.015) * 3;
    const drawY = y + bob;
    const cx = x + p.w * 0.5;

    // Soft ambient radial glow halo
    const halo = ctx.createRadialGradient(cx, drawY + p.h * 0.6, 8, cx, drawY + p.h * 0.6, p.w * 0.68);
    halo.addColorStop(0, `${pal.jellyMain}44`);
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.ellipse(cx, drawY + p.h * 0.6, p.w * 0.68, p.h * 1.9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Swaying bioluminescent trailing tentacles underneath
    const tentCount = Math.max(4, Math.floor(p.w / 24));
    for (let i = 0; i < tentCount; i++) {
      const tx = x + 16 + (i / Math.max(1, tentCount - 1)) * Math.max(0, p.w - 32);
      const tLen = 36 + ((i * 17) % 34);
      const wave1 = Math.sin(time * 3.5 + i * 0.9 + x * 0.01) * 9;
      const wave2 = Math.cos(time * 2.9 + i * 1.3) * 11;
      ctx.strokeStyle = i % 2 === 0 ? pal.jellyMain : pal.hyphaeAlt;
      ctx.globalAlpha = 0.62;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(tx, drawY + p.h - 2);
      ctx.bezierCurveTo(
        tx + wave1,
        drawY + p.h + tLen * 0.4,
        tx - wave2,
        drawY + p.h + tLen * 0.75,
        tx + wave1 * 0.8,
        drawY + p.h + tLen
      );
      ctx.stroke();

      // Glowing stinging pearl at tip
      ctx.fillStyle = pal.jellyCore;
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.arc(tx + wave1 * 0.8, drawY + p.h + tLen, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Translucent curved Medusa-Bell Dome
    const bellGrad = ctx.createLinearGradient(x, drawY - 12, x, drawY + p.h);
    bellGrad.addColorStop(0, `${pal.jellyCore}ee`);
    bellGrad.addColorStop(0.45, `${pal.jellyMain}cc`);
    bellGrad.addColorStop(1, `${pal.capDark}dd`);
    ctx.fillStyle = bellGrad;
    ctx.beginPath();
    ctx.moveTo(x - 4, drawY + p.h - 2);
    ctx.bezierCurveTo(x - 6, drawY - 16, x + p.w + 6, drawY - 16, x + p.w + 4, drawY + p.h - 2);
    // Scalloped translucent skirt rim
    const scallops = Math.max(4, Math.floor(p.w / 24));
    const stepW = (p.w + 8) / scallops;
    for (let s = scallops - 1; s >= 0; s--) {
      const sx = x - 4 + s * stepW;
      ctx.quadraticCurveTo(sx + stepW * 0.5, drawY + p.h + 5, sx, drawY + p.h - 2);
    }
    ctx.closePath();
    ctx.fill();

    // Inner glowing radial jelly-ribs
    ctx.strokeStyle = pal.jellyCore;
    ctx.globalAlpha = 0.52;
    ctx.lineWidth = 1.6;
    for (let r = 1; r <= 5; r++) {
      const rx = x + (p.w * r) / 6;
      ctx.beginPath();
      ctx.moveTo(cx, drawY - 4);
      ctx.quadraticCurveTo((cx + rx) * 0.5, drawY + 2, rx, drawY + p.h - 4);
      ctx.stroke();
    }

    // Crisp shimmering crown rim
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 12, drawY - 1);
    ctx.quadraticCurveTo(cx, drawY - 9, x + p.w - 12, drawY - 1);
    ctx.stroke();
    ctx.restore();
    return true;
  }

  // 2. GIANT BLOOMING SPORE-LOTUS VAULT PAD (mushroom_spore_blossom)
  if (style === 'mushroom_spore_blossom') {
    ctx.save();
    const cx = x + p.w * 0.5;
    const bloom = 0.85 + 0.15 * Math.sin(time * 4.2 + x * 0.02);

    // Radiant upward pollen glow
    const glow = ctx.createRadialGradient(cx, y, 6, cx, y - 16, p.w * 0.72);
    glow.addColorStop(0, `${pal.blossomInner}66`);
    glow.addColorStop(0.55, `${pal.hyphaeAlt}28`);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.ellipse(cx, y - 8, p.w * 0.72, 46, 0, 0, Math.PI * 2);
    ctx.fill();

    // Organic leafy calyx cup underneath
    ctx.fillStyle = pal.capDark;
    ctx.beginPath();
    ctx.moveTo(x + 8, y + 6);
    ctx.quadraticCurveTo(cx, y + p.h + 14, x + p.w - 8, y + 6);
    ctx.closePath();
    ctx.fill();

    // Outer wide lotus petals fanning outward
    const petalCount = 5;
    for (let i = 0; i < petalCount; i++) {
      const t = (i / (petalCount - 1)) * 2 - 1; // -1..1
      const px = cx + t * (p.w * 0.42);
      const lift = (1 - Math.abs(t)) * 10 * bloom;
      const pGrad = ctx.createLinearGradient(px, y - lift - 8, px, y + p.h);
      pGrad.addColorStop(0, pal.blossomInner);
      pGrad.addColorStop(0.55, pal.blossomOuter);
      pGrad.addColorStop(1, pal.capDark);
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.ellipse(px, y + 4 - lift * 0.4, p.w * 0.22, 11 + lift * 0.35, t * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = pal.blossomInner;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Glowing golden pollen stamen core in center
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.ellipse(cx, y + 2, p.w * 0.24 * bloom, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath();
    ctx.ellipse(cx, y + 1, p.w * 0.13 * bloom, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rising pollen motes
    for (let m = 0; m < 4; m++) {
      const rise = ((time * 34 + m * 14) % 44);
      const mx = cx + Math.sin(time * 2.5 + m * 1.9) * (p.w * 0.32);
      ctx.globalAlpha = (1 - rise / 44) * 0.85;
      ctx.fillStyle = m % 2 === 0 ? '#fde047' : pal.blossomInner;
      ctx.beginPath();
      ctx.arc(mx, y - 4 - rise, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // 3. UPPER SKY-CANOPY GIANT TOADSTOOL SHELF (mushroom_canopy_cap)
  if (style === 'mushroom_canopy_cap') {
    ctx.save();
    const cx = x + p.w * 0.5;

    // Backlit glowing gill-cavity underside with curved pleated gill ribs
    const gillGrad = ctx.createLinearGradient(x, y + p.h * 0.4, x, y + p.h + 12);
    gillGrad.addColorStop(0, pal.gillLight);
    gillGrad.addColorStop(0.55, pal.gillDark);
    gillGrad.addColorStop(1, pal.soilDeep);
    ctx.fillStyle = gillGrad;
    ctx.beginPath();
    ctx.moveTo(x + 6, y + p.h * 0.45);
    ctx.lineTo(x + p.w - 6, y + p.h * 0.45);
    ctx.quadraticCurveTo(cx, y + p.h + 15, x + 6, y + p.h * 0.45);
    ctx.closePath();
    ctx.fill();

    // Pleated radiating gill ribs
    ctx.strokeStyle = pal.capSpot;
    ctx.globalAlpha = 0.48;
    ctx.lineWidth = 1.4;
    for (let gx = x + 14; gx < x + p.w - 10; gx += 11) {
      const frac = Math.abs((gx - cx) / Math.max(1, p.w * 0.5));
      const ribBot = y + p.h + (1 - frac * frac) * 8;
      ctx.beginPath();
      ctx.moveTo(gx, y + p.h * 0.46);
      ctx.lineTo(gx, ribBot);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Drifting glowing spore-dust beneath the cap
    for (let s = 0; s < Math.min(7, Math.floor(p.w / 46)); s++) {
      const sx = x + 28 + s * 46;
      const drop = ((time * 22 + s * 13) % 34);
      ctx.globalAlpha = (1 - drop / 34) * 0.68;
      ctx.fillStyle = s % 2 === 0 ? pal.mossGlow : pal.hyphaeAlt;
      ctx.beginPath();
      ctx.arc(sx + Math.sin(time * 2 + s) * 4, y + p.h + 4 + drop, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Plump multi-toned curved toadstool umbrella dome
    const capGrad = ctx.createLinearGradient(x, y - 10, x, y + p.h * 0.78);
    capGrad.addColorStop(0, pal.capPrimary);
    capGrad.addColorStop(0.55, pal.capMid);
    capGrad.addColorStop(1, pal.capDark);
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.moveTo(x - 8, y + p.h * 0.58);
    ctx.bezierCurveTo(x - 10, y - 12, x + p.w + 10, y - 12, x + p.w + 8, y + p.h * 0.58);
    // Ruffled organic wavy skirt edge
    const ruffles = Math.max(5, Math.floor(p.w / 32));
    const rStep = (p.w + 16) / ruffles;
    for (let r = ruffles - 1; r >= 0; r--) {
      const rx = x - 8 + r * rStep;
      ctx.quadraticCurveTo(rx + rStep * 0.5, y + p.h * 0.78 + (r % 2 === 0 ? 3 : -2), rx, y + p.h * 0.58);
    }
    ctx.closePath();
    ctx.fill();

    // Luminous polka-dot cap warts with subtle rim glow
    for (let sx = x + 18; sx < x + p.w - 14; sx += 30) {
      const r = 4 + ((sx * 5) % 5);
      const sy = y + 3 + ((sx * 7) % 6);
      ctx.fillStyle = pal.capSpot;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.ellipse(sx, sy, r, r * 0.55, ((sx % 3) - 1) * 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Glossy bioluminescent moon-dew rim sheen across top
    ctx.strokeStyle = pal.mossGlow;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x + 6, y - 1);
    ctx.quadraticCurveTo(cx, y - 7, x + p.w - 6, y - 1);
    ctx.stroke();

    // Small sprouting shelf-baby mushrooms on edges
    for (const edgeX of [x + 12, x + p.w - 12]) {
      ctx.fillStyle = pal.capSpot;
      ctx.fillRect(edgeX - 1.5, y - 7, 3, 7);
      ctx.fillStyle = pal.mossGlow;
      ctx.beginPath();
      ctx.arc(edgeX, y - 7, 5, Math.PI, 0);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // 4. WOVEN SUBTERRANEAN HYPHAE ROOT-BRIDGE (mushroom_root_arch)
  if (style === 'mushroom_root_arch') {
    ctx.save();
    const cx = x + p.w * 0.5;

    // Arched living root-cable truss underneath
    ctx.strokeStyle = pal.soilMid;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(x + 4, y + p.h + 10);
    ctx.quadraticCurveTo(cx, y + p.h * 0.35, x + p.w - 4, y + p.h + 10);
    ctx.stroke();

    // Woven knotted root deck body
    const rGrad = ctx.createLinearGradient(x, y, x, y + p.h);
    rGrad.addColorStop(0, '#3a2618');
    rGrad.addColorStop(0.55, pal.soilBase);
    rGrad.addColorStop(1, pal.soilDeep);
    ctx.fillStyle = rGrad;
    ctx.beginPath();
    ctx.roundRect(x - 2, y, p.w + 4, p.h, 8);
    ctx.fill();

    // Braided intertwining root cords + pulsing hyphae veins
    const pulse = 0.45 + 0.35 * Math.sin(time * 2.8 + x * 0.02);
    ctx.strokeStyle = pal.hyphae;
    ctx.globalAlpha = pulse;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    for (let rx = x; rx <= x + p.w; rx += 16) {
      const ry = y + p.h * 0.55 + Math.sin(rx * 0.09) * 4.5;
      if (rx === x) ctx.moveTo(rx, ry);
      else ctx.lineTo(rx, ry);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Plush bioluminescent moss cushions along top surface
    ctx.fillStyle = pal.mossTop;
    for (let mx = x + 10; mx < x + p.w - 8; mx += 26) {
      ctx.beginPath();
      ctx.ellipse(mx + 10, y + 2, 15, 4.5, 0, Math.PI, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = pal.mossGlow;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x + 6, y + 1);
    ctx.lineTo(x + p.w - 6, y + 1);
    ctx.stroke();

    // Hanging glowing dewdrop root-vines underneath
    for (let vx = x + 24; vx < x + p.w - 20; vx += 48) {
      const vLen = 18 + ((vx * 7) % 24);
      const sway = Math.sin(time * 2.2 + vx * 0.04) * 3.5;
      ctx.strokeStyle = pal.capDark;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(vx, y + p.h);
      ctx.quadraticCurveTo(vx + sway, y + p.h + vLen * 0.5, vx + sway * 1.2, y + p.h + vLen);
      ctx.stroke();
      ctx.fillStyle = pal.hyphaeAlt;
      ctx.beginPath();
      ctx.arc(vx + sway * 1.2, y + p.h + vLen, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // 5. ARCHED TRANSLUCENT GILL-MEMBRANE CATWALK (mushroom_gill_bridge)
  if (style === 'mushroom_gill_bridge') {
    ctx.save();
    const alpha = isShaking ? 0.58 + Math.sin(time * 48) * 0.3 : 0.94;
    ctx.globalAlpha = alpha;

    // Curved organic translucent membrane arch
    const g = ctx.createLinearGradient(x, y, x, y + p.h + 6);
    g.addColorStop(0, pal.gillLight);
    g.addColorStop(0.65, pal.gillDark);
    g.addColorStop(1, pal.capDark);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, y + 3);
    ctx.quadraticCurveTo(x + p.w * 0.5, y - 3, x + p.w, y + 3);
    ctx.lineTo(x + p.w - 4, y + p.h);
    ctx.quadraticCurveTo(x + p.w * 0.5, y + p.h + 6, x + 4, y + p.h);
    ctx.closePath();
    ctx.fill();

    // Delicate slanted radial gill-slats
    ctx.strokeStyle = pal.capSpot;
    ctx.globalAlpha = alpha * 0.55;
    ctx.lineWidth = 1.6;
    for (let gx = x + 10; gx < x + p.w - 8; gx += 12) {
      ctx.beginPath();
      ctx.moveTo(gx, y + 2);
      ctx.lineTo(gx + 3, y + p.h - 1);
      ctx.stroke();
    }

    // Horizontal pulsing nutrient vein
    ctx.strokeStyle = '#ffffff';
    ctx.globalAlpha = alpha * (0.45 + 0.3 * Math.sin(time * 4 + x * 0.02));
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x + 6, y + p.h * 0.42);
    ctx.lineTo(x + p.w - 6, y + p.h * 0.42);
    ctx.stroke();

    // Glowing spore-dew droplets underneath
    ctx.globalAlpha = alpha * 0.85;
    ctx.fillStyle = pal.hyphae;
    for (let dx = x + 18; dx < x + p.w - 16; dx += 38) {
      const dropY = y + p.h + 5 + Math.sin(time * 3.4 + dx * 0.06) * 3.5;
      ctx.beginPath();
      ctx.arc(dx, dropY, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // 6. CARVED HOLLOW-ROOT GOLDEN NECTAR-SAP CONDUIT (mushroom_amber_sap)
  if (style === 'mushroom_amber_sap') {
    ctx.save();
    const dir = p.conveyorDir ?? 1;
    const isDeepSlab = p.h > 48;

    // If thick floor slab, draw deep subterranean living root soil below the sap channel!
    if (isDeepSlab) {
      const baseGrad = ctx.createLinearGradient(x, y + 20, x, y + Math.min(200, p.h));
      baseGrad.addColorStop(0, pal.soilMid);
      baseGrad.addColorStop(1, '#05090a');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(x, y + 18, p.w, p.h - 18);

      // Glowing amber-veined root fibers below
      for (let rx = x + 20; rx < x + p.w - 10; rx += 58) {
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.24)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rx, y + 24);
        ctx.quadraticCurveTo(rx + 18, y + 72, rx - 8, y + Math.min(130, p.h - 10));
        ctx.stroke();
      }
    }

    const channelH = isDeepSlab ? 26 : p.h;
    // Organic gnarled bark trough casing
    ctx.fillStyle = '#2d1609';
    ctx.strokeStyle = pal.sapGold;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(x - 2, y, p.w + 4, channelH, [6, 6, 10, 10]);
    ctx.fill();
    ctx.stroke();

    // Flowing luminous golden honey-nectar stream
    const flow = ((time * 115 * dir) % 30 + 30) % 30;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x + 2, y + 2, p.w - 4, channelH - 4, 5);
    ctx.clip();
    const sapGrad = ctx.createLinearGradient(x, y, x, y + channelH);
    sapGrad.addColorStop(0, '#fef08a');
    sapGrad.addColorStop(0.45, '#f59e0b');
    sapGrad.addColorStop(1, '#92400e');
    ctx.fillStyle = sapGrad;
    ctx.fillRect(x + 2, y + 2, p.w - 4, channelH - 4);

    // Animated directional honey-wave chevrons + glowing bubbles
    ctx.strokeStyle = '#fffbeb';
    ctx.lineWidth = 2.2;
    for (let cx = x - 30 + flow; cx < x + p.w + 30; cx += 30) {
      ctx.beginPath();
      ctx.moveTo(cx - dir * 6, y + 5);
      ctx.lineTo(cx + dir * 5, y + channelH * 0.5);
      ctx.lineTo(cx - dir * 6, y + channelH - 5);
      ctx.stroke();

      // Shimmering sap bubble
      ctx.fillStyle = 'rgba(255,251,235,0.65)';
      ctx.beginPath();
      ctx.arc(cx + dir * 10, y + 7 + ((cx * 3) % Math.max(4, channelH - 12)), 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Glowing moss accents gripping the trough edges
    ctx.fillStyle = pal.mossGlow;
    for (const ex of [x + 4, x + p.w - 14]) {
      ctx.beginPath();
      ctx.roundRect(ex, y - 2, 10, 5, 3);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // 7. LIVING PUFFBALL CYCLONE GEYSER CRATER (mushroom_spore_vent)
  if (style === 'mushroom_spore_vent') {
    ctx.save();
    const cx = x + p.w * 0.5;
    const pulse = 0.65 + 0.35 * Math.sin(time * 5.6);

    // Tall swirling dual-helix spore cyclone column (95px high!)
    const colH = 96;
    const colGrad = ctx.createLinearGradient(x, y - colH, x, y);
    colGrad.addColorStop(0, 'rgba(0,0,0,0)');
    colGrad.addColorStop(0.55, `${pal.ventGlow}26`);
    colGrad.addColorStop(1, `${pal.ventGlow}66`);
    ctx.fillStyle = colGrad;
    ctx.beginPath();
    ctx.moveTo(x + 8, y);
    ctx.lineTo(x + p.w * 0.22, y - colH);
    ctx.lineTo(x + p.w * 0.78, y - colH);
    ctx.lineTo(x + p.w - 8, y);
    ctx.closePath();
    ctx.fill();

    // Swirling helix ribbons & rising spore-chevrons
    ctx.strokeStyle = pal.ventGlow;
    ctx.lineWidth = 2.2;
    for (let k = 0; k < 4; k++) {
      const lift = ((time * 72 + k * 23) % 88);
      const frac = 1 - lift / 88;
      ctx.globalAlpha = frac * 0.9;
      ctx.beginPath();
      ctx.moveTo(cx - p.w * 0.24 * frac, y - lift);
      ctx.lineTo(cx, y - lift - 10);
      ctx.lineTo(cx + p.w * 0.24 * frac, y - lift);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Fleshy organic puffball crater bowl with flexing petal-valves
    const bowlGrad = ctx.createLinearGradient(x, y - 6, x, y + p.h);
    bowlGrad.addColorStop(0, pal.capPrimary);
    bowlGrad.addColorStop(1, pal.capDark);
    ctx.fillStyle = bowlGrad;
    ctx.strokeStyle = pal.ventGlow;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x - 4, y + 2);
    ctx.quadraticCurveTo(x + 4, y + p.h + 4, cx, y + p.h + 2);
    ctx.quadraticCurveTo(x + p.w - 4, y + p.h + 4, x + p.w + 4, y + 2);
    ctx.lineTo(x + p.w - 6, y - 4);
    ctx.lineTo(x + 6, y - 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Blazing pulsing spore-vent core orifice
    ctx.fillStyle = pal.mossGlow;
    ctx.globalAlpha = pulse;
    ctx.beginPath();
    ctx.ellipse(cx, y + 2, p.w * 0.34, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(cx, y + 2, p.w * 0.18, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return true;
  }

  // 8. BESPOKE STAGE-TINTED ELASTIC TRAMPOLINE TOADSTOOL (bounce_cap)
  if (style === 'bounce_cap') {
    ctx.save();
    const cx = x + p.w * 0.5;
    const bob = Math.sin(time * 4.5 + x * 0.03) * 1.8;

    // Elastic accordion gill base stalk
    ctx.fillStyle = pal.gillDark;
    ctx.fillRect(cx - p.w * 0.22, y + p.h * 0.45, p.w * 0.44, p.h * 0.65);
    ctx.strokeStyle = pal.gillLight;
    ctx.lineWidth = 1.6;
    for (let gy = y + p.h * 0.55; gy < y + p.h + 2; gy += 5) {
      ctx.beginPath();
      ctx.moveTo(cx - p.w * 0.22, gy);
      ctx.lineTo(cx + p.w * 0.22, gy);
      ctx.stroke();
    }

    // Plump glossy spring-dome cap
    const capGrad = ctx.createLinearGradient(x, y - 10 + bob, x, y + p.h * 0.72);
    capGrad.addColorStop(0, pal.hyphaeAlt);
    capGrad.addColorStop(0.5, pal.capPrimary);
    capGrad.addColorStop(1, pal.capDark);
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.moveTo(x - 6, y + p.h * 0.62 + bob);
    ctx.bezierCurveTo(x - 8, y - 14 + bob, x + p.w + 8, y - 14 + bob, x + p.w + 6, y + p.h * 0.62 + bob);
    ctx.quadraticCurveTo(cx, y + p.h * 0.8 + bob, x - 6, y + p.h * 0.62 + bob);
    ctx.closePath();
    ctx.fill();

    // Glowing spring polka-dots
    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = 0.88;
    for (const [ox, oy, r] of [
      [-0.28, 0.14, 5.5],
      [0, -0.1, 7],
      [0.28, 0.14, 5.5],
    ]) {
      ctx.beginPath();
      ctx.ellipse(cx + ox * p.w, y + oy * p.h + 4 + bob, r, r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Bright elastic bounce rim halo
    ctx.strokeStyle = pal.mossGlow;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x + 6, y - 1 + bob);
    ctx.quadraticCurveTo(cx, y - 7 + bob, x + p.w - 6, y - 1 + bob);
    ctx.stroke();
    ctx.restore();
    return true;
  }

  // 9. WOVEN LIVING MYCELIUM ROOT-LATTICE HATCH (grate — drop-through into Root-Tunnels!)
  if (style === 'grate') {
    ctx.save();
    // Subtle glowing upward mist hinting at the subterranean root cavern below!
    const pulse = 0.32 + 0.22 * Math.sin(time * 3.6 + x * 0.02);
    const mist = ctx.createLinearGradient(x, y - 16, x, y + p.h + 20);
    mist.addColorStop(0, 'rgba(0,0,0,0)');
    mist.addColorStop(0.5, `${pal.hyphae}${Math.round(pulse * 120).toString(16).padStart(2, '0')}`);
    mist.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = mist;
    ctx.fillRect(x, y - 16, p.w, p.h + 36);

    // Outer gnarled root rim
    ctx.fillStyle = '#261710';
    ctx.fillRect(x, y, p.w, 5);
    ctx.fillRect(x, y + p.h - 4, p.w, 4);

    // Woven diagonal organic root-lattice slats (NOT iron bars!)
    ctx.strokeStyle = '#4a2e1f';
    ctx.lineWidth = 3.5;
    for (let rx = x + 6; rx < x + p.w - 6; rx += 16) {
      ctx.beginPath();
      ctx.moveTo(rx, y + 3);
      ctx.lineTo(rx + 8, y + p.h - 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(rx + 8, y + 3);
      ctx.lineTo(rx, y + p.h - 2);
      ctx.stroke();
    }

    // Glowing bioluminescent hyphae nodes woven into the hatch
    ctx.strokeStyle = pal.hyphae;
    ctx.globalAlpha = 0.65 + pulse * 0.3;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 2);
    ctx.lineTo(x + p.w - 4, y + 2);
    ctx.stroke();

    // Downward glowing chevrons subtly signaling drop-through
    ctx.fillStyle = pal.mossGlow;
    for (let dx = x + 28; dx < x + p.w - 20; dx += 44) {
      ctx.beginPath();
      ctx.moveTo(dx - 5, y + p.h + 2);
      ctx.lineTo(dx + 5, y + p.h + 2);
      ctx.lineTo(dx, y + p.h + 8);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // 10. COLOSSAL LIVING MUSHROOM STALK / ROOT-COLUMN (pillar)
  if (style === 'pillar') {
    ctx.save();
    const colGrad = ctx.createLinearGradient(x, y, x + p.w, y);
    colGrad.addColorStop(0, pal.soilDeep);
    colGrad.addColorStop(0.32, pal.soilBase);
    colGrad.addColorStop(0.65, pal.capDark);
    colGrad.addColorStop(1, pal.soilDeep);
    ctx.fillStyle = colGrad;
    ctx.fillRect(x, y, p.w, p.h);

    // Vertical fibrous stalk ridges
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1.5;
    for (let fx = x + 8; fx < x + p.w - 4; fx += 10) {
      ctx.beginPath();
      ctx.moveTo(fx, y);
      ctx.lineTo(fx, y + p.h);
      ctx.stroke();
    }

    // Spiraling bioluminescent hyphae bands & mini protruding shelf-fungi brackets
    const pulse = 0.32 + 0.22 * Math.sin(time * 2.2 + x * 0.01);
    for (let py = y + 48; py < y + p.h - 40; py += 92) {
      ctx.strokeStyle = pal.hyphae;
      ctx.globalAlpha = pulse;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 2, py);
      ctx.quadraticCurveTo(x + p.w * 0.5, py + 12, x + p.w - 2, py + 4);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Mini shelf-bracket mushroom growing out of the stalk wall!
      if (p.w <= 120) {
        const side = (py / 92) % 2 === 0 ? -1 : 1;
        const bx = side < 0 ? x : x + p.w;
        ctx.fillStyle = pal.capPrimary;
        ctx.beginPath();
        ctx.ellipse(bx + side * 8, py + 24, 12, 5, side * -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.mossGlow;
        ctx.fillRect(bx + (side < 0 ? -14 : 2), py + 22, 12, 2);
      }
    }
    ctx.restore();
    return true;
  }

  // 11. MULTI-STRATA LIVING FUNGAL EARTH, BOSS THRONE DECK & DEEP MYCELIUM ROOT-BEDROCK
  if (
    style === 'mushroom_root_floor' ||
    style === 'stone' ||
    style === 'boss_floor' ||
    style === 'underground' ||
    style === 'rafter' ||
    style === 'bridge'
  ) {
    ctx.save();
    const isRoot = style === 'mushroom_root_floor' || style === 'underground';
    const isBoss = style === 'boss_floor';
    const baseGrad = ctx.createLinearGradient(x, y, x, y + Math.min(220, p.h));
    baseGrad.addColorStop(0, isRoot ? pal.soilMid : pal.soilBase);
    baseGrad.addColorStop(0.55, pal.soilDeep);
    baseGrad.addColorStop(1, '#040809');
    ctx.fillStyle = baseGrad;
    ctx.beginPath();
    ctx.roundRect(x, y, p.w, p.h, [6, 6, 0, 0]);
    ctx.fill();

    // Clip interior strata details (braided horizontal roots, pulsing hyphae network, embedded spore geodes)
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, p.w, p.h, [6, 6, 0, 0]);
    ctx.clip();

    // Rich loamy root-strata contour bands
    ctx.strokeStyle = 'rgba(255,255,255,0.045)';
    ctx.lineWidth = 2;
    for (let sy = y + 32; sy < y + Math.min(180, p.h - 10); sy += 34) {
      ctx.beginPath();
      for (let sx = x; sx <= x + p.w + 40; sx += 44) {
        const wy = sy + Math.sin(sx * 0.025 + sy) * 6;
        if (sx === x) ctx.moveTo(sx, wy);
        else ctx.lineTo(sx, wy);
      }
      ctx.stroke();
    }

    // Pulsing bioluminescent mycelium veins & embedded crystal spore-nodules
    const cellW = 68;
    for (let cx = x; cx < x + p.w; cx += cellW) {
      const pulse = 0.26 + 0.24 * Math.sin(time * 2.4 + cx * 0.025);
      // Gnarled root cord weaving through soil
      ctx.strokeStyle = isRoot ? '#301d14' : '#241812';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, y + 18);
      ctx.bezierCurveTo(cx + 22, y + 46, cx + 42, y + 26, cx + cellW, y + 52);
      ctx.stroke();

      // Glowing bioluminescent hyphae thread
      ctx.strokeStyle = isBoss && ((cx / cellW) % 2 === 0) ? pal.hyphaeAlt : pal.hyphae;
      ctx.globalAlpha = pulse;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(cx + 14, y + 10);
      ctx.quadraticCurveTo(cx + 38, y + 42, cx + 22, y + Math.min(115, p.h - 8));
      ctx.stroke();

      // Embedded glowing subterranean spore-geode bulb
      if (p.h >= 80 && ((Math.floor(cx / cellW)) % 2 === 0)) {
        const gy = y + 54 + ((cx * 7) % 34);
        const gRad = ctx.createRadialGradient(cx + 34, gy, 1, cx + 34, gy, 14);
        gRad.addColorStop(0, pal.mossGlow);
        gRad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = pulse * 0.85;
        ctx.fillStyle = gRad;
        ctx.beginPath();
        ctx.arc(cx + 34, gy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx + 34, gy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    ctx.restore();

    // UNDERSIDE CEILING ROOTS & HANGING CAVERN MUSHROOMS (for main deck slabs above root tunnels!)
    if (!isRoot && p.h >= 90 && p.h <= 210) {
      for (let ux = x + 36; ux < x + p.w - 30; ux += 74) {
        const rLen = 22 + ((ux * 11) % 34);
        const sway = Math.sin(time * 1.9 + ux * 0.03) * 3;
        ctx.strokeStyle = pal.soilMid;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(ux, y + p.h);
        ctx.quadraticCurveTo(ux + sway, y + p.h + rLen * 0.55, ux + sway * 1.4, y + p.h + rLen);
        ctx.stroke();
        // Glowing cave-lantern spore droplet on alternating roots
        if ((Math.floor(ux / 74)) % 2 === 0) {
          ctx.fillStyle = pal.hyphae;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(ux + sway * 1.4, y + p.h + rLen, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    }

    // Lush undulating mossy mycelium cap-turf along the top surface with overhanging organic scallops!
    const topH = isBoss ? 14 : 11;
    const topGrad = ctx.createLinearGradient(x, y - 2, x, y + topH + 6);
    topGrad.addColorStop(0, isBoss ? pal.mossGlow : pal.mossTop);
    topGrad.addColorStop(0.65, pal.capMid);
    topGrad.addColorStop(1, pal.capDark);
    ctx.fillStyle = topGrad;
    ctx.beginPath();
    ctx.moveTo(x - 2, y);
    ctx.lineTo(x + p.w + 2, y);
    ctx.lineTo(x + p.w + 2, y + topH);
    const scallops = Math.max(4, Math.floor(p.w / 28));
    const sw = (p.w + 4) / scallops;
    for (let s = scallops - 1; s >= 0; s--) {
      const sx = x - 2 + s * sw;
      ctx.quadraticCurveTo(sx + sw * 0.5, y + topH + (s % 2 === 0 ? 7 : 3), sx, y + topH);
    }
    ctx.closePath();
    ctx.fill();

    // Boss floor inlaid glowing fairy-ring filigree trim
    if (isBoss) {
      ctx.strokeStyle = pal.hyphaeAlt;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 8, y + 4);
      ctx.lineTo(x + p.w - 8, y + 4);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Sprouting miniature glowing mushroom clusters & moss tufts along the top lip
    for (let mx = x + 26; mx < x + p.w - 22; mx += 72) {
      const mh = 6 + ((mx * 5) % 6);
      // Primary tiny toadstool
      ctx.fillStyle = pal.capSpot;
      ctx.fillRect(mx - 1.5, y - mh, 3, mh);
      ctx.fillStyle = (Math.floor(mx / 72)) % 2 === 0 ? pal.mossGlow : pal.capPrimary;
      ctx.beginPath();
      ctx.arc(mx, y - mh, 6, Math.PI, 0);
      ctx.fill();
      // Companion baby sprout beside it
      ctx.fillStyle = pal.capSpot;
      ctx.fillRect(mx + 7, y - mh * 0.55, 2, mh * 0.55);
      ctx.fillStyle = pal.hyphaeAlt;
      ctx.beginPath();
      ctx.arc(mx + 8, y - mh * 0.55, 3.6, Math.PI, 0);
      ctx.fill();
    }

    ctx.restore();
    return true;
  }

  return false;
}

export function drawMushroomPlatformSupport(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  leftColX: number,
  rightColX: number,
  topUnderY: number,
  bottomL: number,
  bottomR: number,
  roomNum: number,
  floorY = 1000
): void {
  const pal = getTilePal(roomNum);
  const spanW = rightColX - leftColX;
  const midX = (leftColX + rightColX) * 0.5;
  ctx.save();

  // Floating jelly-caps & blooming spore-lotus pads float organically — no clunky pillar supports!
  if (p.style === 'mushroom_jelly_cap' || p.style === 'mushroom_spore_blossom') {
    ctx.restore();
    return;
  }

  // Upper Sky-Canopy caps & suspended gill bridges: organic canopy anchor vines + hanging spore-beards!
  if (p.style === 'mushroom_canopy_cap' || p.style === 'mushroom_gill_bridge' || p.y < floorY - 340) {
    // Organic curving mycelium vines reaching upward into the upper canopy ceiling
    for (const [cx, curve] of [
      [leftColX + 16, -14],
      [rightColX - 16, 14],
    ]) {
      const topReach = Math.max(0, p.y - 240);
      ctx.strokeStyle = pal.capDark;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(cx, p.y);
      ctx.quadraticCurveTo(cx + curve, (p.y + topReach) * 0.5, cx - curve * 0.5, topReach);
      ctx.stroke();

      ctx.strokeStyle = pal.hyphae;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Delicate glowing trailing gill-beards & lantern spore-drops underneath
    const count = Math.max(3, Math.floor(spanW / 56));
    for (let i = 0; i < count; i++) {
      const bx = leftColX + 20 + (i / Math.max(1, count - 1)) * Math.max(0, spanW - 40);
      const len = 30 + ((i * 23) % 44);
      ctx.strokeStyle = i % 2 === 0 ? pal.hyphae : pal.hyphaeAlt;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx, topUnderY);
      ctx.lineTo(bx, topUnderY + len);
      ctx.stroke();
      ctx.fillStyle = pal.mossGlow;
      ctx.beginPath();
      ctx.arc(bx, topUnderY + len, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  // Subterranean root arches & mid-tier platforms: Fluted giant mushroom stalks with flaring roots & side shelf-fungi!
  const targetBot = Math.max(bottomL, bottomR);
  const stalkH = Math.max(28, targetBot - topUnderY);
  const stalkW = Math.min(54, Math.max(24, spanW * 0.22));

  if (stalkH < 460) {
    const grad = ctx.createLinearGradient(midX - stalkW, topUnderY, midX + stalkW, topUnderY);
    grad.addColorStop(0, pal.soilDeep);
    grad.addColorStop(0.45, pal.capDark);
    grad.addColorStop(0.75, pal.soilBase);
    grad.addColorStop(1, pal.soilDeep);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(midX - stalkW * 0.52, topUnderY);
    ctx.lineTo(midX + stalkW * 0.52, topUnderY);
    ctx.quadraticCurveTo(midX + stalkW * 0.48, topUnderY + stalkH * 0.55, midX + stalkW * 0.96, topUnderY + stalkH);
    ctx.lineTo(midX - stalkW * 0.96, topUnderY + stalkH);
    ctx.quadraticCurveTo(midX - stalkW * 0.48, topUnderY + stalkH * 0.55, midX - stalkW * 0.52, topUnderY);
    ctx.closePath();
    ctx.fill();

    // Glowing hyphae ring bands & protruding mini bracket-caps along the stalk
    for (let ry = topUnderY + 30; ry < topUnderY + stalkH - 22; ry += 46) {
      ctx.strokeStyle = pal.hyphae;
      ctx.globalAlpha = 0.36;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(midX - stalkW * 0.58, ry);
      ctx.quadraticCurveTo(midX, ry + 6, midX + stalkW * 0.58, ry);
      ctx.stroke();
      ctx.globalAlpha = 1;

      const side = ((Math.floor(ry / 46)) % 2 === 0) ? -1 : 1;
      ctx.fillStyle = pal.capPrimary;
      ctx.beginPath();
      ctx.ellipse(midX + side * (stalkW * 0.62), ry + 14, 13, 5, side * -0.15, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
