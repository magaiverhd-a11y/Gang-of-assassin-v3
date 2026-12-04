import {
  isMobaStructureVulnerable,
  MOBA_GROTTO_Y,
  MOBA_LANE_Y,
  MOBA_SKY_JUNGLE_Y,
  MOBA_UNDER_JUNGLE_Y,
  type MobaCreep,
  type MobaNeutralCamp,
  type MobaNeutralMonster,
  type MobaState,
  type MobaStructure,
} from './mobaSiege';

/** Render Base Fountains, Neutral Jungle Zone, 6 Neutral Camps & Item Altars, Big Boss Pit, 12 Towers, 2 Main Crystals, Creeps & Neutral Monsters. */
export function drawMobaWorld(
  ctx: CanvasRenderingContext2D,
  moba: MobaState,
  time: number
): void {
  drawBaseSanctuariesAndJungle(ctx, moba, time);

  // 6 Neutral Camps: Relic Pedestals & Guarded Item Altars
  for (const camp of moba.camps) {
    drawMobaNeutralCamp(ctx, camp, time);
  }

  // Structures (12 Towers + 2 Main Crystals)
  for (const s of moba.structures) {
    const vulnerable = isMobaStructureVulnerable(s, moba.structures);
    drawMobaStructure(ctx, s, vulnerable, time);
  }

  // Neutral Jungle Monsters, Mini-Bosses & World Big Boss
  for (const monster of moba.neutrals) {
    if (!monster.dead) {
      drawMobaNeutralMonster(ctx, monster, time);
    }
  }

  // Marching Raid Creeps across all 3 lanes
  for (const creep of moba.creeps) {
    if (!creep.dead) {
      drawMobaCreep(ctx, creep, time);
    }
  }
}

function drawBaseSanctuariesAndJungle(
  ctx: CanvasRenderingContext2D,
  moba: MobaState,
  time: number
): void {
  ctx.save();
  const L = moba.layout;
  const W = L.worldWidth;
  const skyY = MOBA_SKY_JUNGLE_Y;
  const botY = MOBA_LANE_Y.bot;
  const midY = MOBA_LANE_Y.mid;
  const topY = MOBA_LANE_Y.top;
  const underY = MOBA_UNDER_JUNGLE_Y;
  const pulse = 0.55 + Math.sin(time * 3.2) * 0.18;

  // Vast Neutral Jungle atmospheric backdrop tint spanning Sky Canopy down to Deep Undercroft!
  const neutralW = L.neutralMaxX - L.neutralMinX;
  const jungleGrad = ctx.createLinearGradient(L.neutralMinX, skyY - 110, L.neutralMaxX, skyY - 110);
  jungleGrad.addColorStop(0, 'rgba(16, 185, 129, 0.01)');
  jungleGrad.addColorStop(0.15, 'rgba(16, 185, 129, 0.065)');
  jungleGrad.addColorStop(0.5, 'rgba(245, 158, 11, 0.085)');
  jungleGrad.addColorStop(0.85, 'rgba(16, 185, 129, 0.065)');
  jungleGrad.addColorStop(1, 'rgba(16, 185, 129, 0.01)');
  ctx.fillStyle = jungleGrad;
  ctx.fillRect(L.neutralMinX, skyY - 120, neutralW, underY - (skyY - 120));

  // Extra Upper Level: Sky Canopy celestial tint above Superior Lane
  const skyGrad = ctx.createLinearGradient(0, skyY - 120, 0, topY);
  skyGrad.addColorStop(0, 'rgba(99, 102, 241, 0.13)');
  skyGrad.addColorStop(1, 'rgba(16, 185, 129, 0.0)');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(L.skyMinX - 40, skyY - 120, L.skyMaxX - L.skyMinX + 80, topY - (skyY - 120));

  // Extra Lower Level: Deep Undercroft cavernous abyssal chamber below Inferior Lane
  const underW = L.undercroftMaxX - L.undercroftMinX;
  const underGrad = ctx.createLinearGradient(0, botY, 0, underY);
  underGrad.addColorStop(0, 'rgba(6, 10, 20, 0.42)');
  underGrad.addColorStop(1, 'rgba(16, 185, 129, 0.12)');
  ctx.fillStyle = underGrad;
  ctx.fillRect(L.undercroftMinX, botY + 18, underW, underY - botY - 18);

  // Neutral Territory Boundary Runes
  const borderPad = L.isHalfMap ? 100 : 180;
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.25)';
  ctx.setLineDash([10, 10]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(L.neutralMinX + borderPad, skyY - 90);
  ctx.lineTo(L.neutralMinX + borderPad, underY);
  ctx.moveTo(L.neutralMaxX - borderPad, skyY - 90);
  ctx.lineTo(L.neutralMaxX - borderPad, underY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Center World Big Boss Arena Sanctum at Mid Lane
  const bossActive = moba.neutrals.some((n) => !n.dead && n.isBigBoss);
  const pitGrad = ctx.createRadialGradient(L.bigBossX, midY - 40, 16, L.bigBossX, midY - 40, 210);
  pitGrad.addColorStop(0, bossActive ? `rgba(244, 63, 94, ${0.28 * pulse})` : `rgba(245, 158, 11, ${0.18 * pulse})`);
  pitGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = pitGrad;
  ctx.fillRect(L.bigBossX - 220, midY - 220, 440, 220);

  // Etched Boss Pit Floor Emblem
  ctx.fillStyle = bossActive ? '#f43f5e' : '#f59e0b';
  ctx.fillRect(L.bigBossX - 140, midY - 3, 280, 3);
  ctx.font = '700 11px "Cinzel", serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = bossActive ? 'rgba(253, 164, 175, 0.92)' : 'rgba(253, 230, 138, 0.78)';
  const bossLabel = bossActive
    ? '☠ WORLD BIG BOSS AWAKENED ☠'
    : `☠ BIG BOSS SANCTUM · NEXT IN ${Math.ceil(moba.bigBossTimer)}s ☠`;
  ctx.fillText(bossLabel, L.bigBossX, midY - 122);

  // Blue Base Healing Fountain (Left)
  const blueGrad = ctx.createRadialGradient(L.blueBaseX, botY - 40, 10, L.blueBaseX, botY - 40, 170);
  blueGrad.addColorStop(0, `rgba(56, 189, 248, ${0.28 * pulse})`);
  blueGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = blueGrad;
  ctx.fillRect(0, botY - 200, L.baseZoneWidth + 40, 200);

  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(14, botY - 4, L.baseZoneWidth, 4);

  // Crimson Base Healing Fountain (Right — exact mirror)
  const redGrad = ctx.createRadialGradient(L.redBaseX, botY - 40, 10, L.redBaseX, botY - 40, 170);
  redGrad.addColorStop(0, `rgba(244, 63, 94, ${0.28 * pulse})`);
  redGrad.addColorStop(1, 'rgba(244, 63, 94, 0)');
  ctx.fillStyle = redGrad;
  ctx.fillRect(W - L.baseZoneWidth - 40, botY - 200, L.baseZoneWidth + 40, 200);

  ctx.fillStyle = '#f43f5e';
  ctx.fillRect(W - L.baseZoneWidth - 14, botY - 4, L.baseZoneWidth, 4);

  // Center River Divider spanning all 5 vertical levels
  const midX = W / 2;
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
  ctx.setLineDash([8, 8]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(midX, skyY - 90);
  ctx.lineTo(midX, underY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Subtle etched lane & off-lane jungle banners
  ctx.font = '700 11px "Cinzel", serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(125, 211, 252, 0.78)';
  ctx.fillText('BLUE BASE · FOUNTAIN & STORE [B]', L.blueBaseX, botY - 128);
  ctx.fillStyle = 'rgba(253, 164, 175, 0.78)';
  ctx.fillText('CRIMSON BASE · FOUNTAIN', L.redBaseX, botY - 128);

  ctx.fillStyle = 'rgba(196, 181, 253, 0.72)';
  ctx.fillText('▲ SKY CANOPY · UPPER JUNGLE · TEAM RELIC LAIRS ▲', midX, skyY - 68);
  ctx.fillStyle = 'rgba(226, 232, 240, 0.45)';
  ctx.fillText('SUPERIOR LANE · CLIMB UP FOR SKY CANOPY', midX, topY - 76);
  ctx.fillText('INFERIOR BRIDGE · PRESS DOWN + JUMP FOR DEEP UNDERCROFT', midX, botY - 66);
  ctx.fillStyle = 'rgba(110, 231, 183, 0.72)';
  ctx.fillText('▼ DEEP UNDERCROFT · LOWER JUNGLE · RELIC & CRYPT ALTAR ▼', midX, underY - 82);

  // Subtle Grotto banners above the two Off-Lane Mid Grotto Platforms
  ctx.font = '700 9px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(251, 191, 36, 0.58)';
  ctx.fillText('◆ WEST JUNGLE GROTTO ◆', L.grottoCampOffset, MOBA_GROTTO_Y - 108);
  ctx.fillText('◆ EAST JUNGLE GROTTO ◆', W - L.grottoCampOffset, MOBA_GROTTO_Y - 108);

  ctx.restore();
}

function drawMobaNeutralCamp(
  ctx: CanvasRenderingContext2D,
  camp: MobaNeutralCamp,
  time: number
): void {
  ctx.save();
  ctx.translate(camp.x, camp.y);
  const pulse = 0.65 + Math.sin(time * 4.2 + camp.index) * 0.25;

  // Ancient Jungle Stone Dais
  ctx.fillStyle = '#141a26';
  ctx.fillRect(-56, -8, 112, 8);
  ctx.fillStyle = camp.unlocked && !camp.claimed ? '#facc15' : camp.accent;
  ctx.globalAlpha = camp.claimed ? 0.35 : 0.85;
  ctx.fillRect(-58, -10, 116, 2.5);
  ctx.globalAlpha = 1;

  if (camp.kind === 'altar_pack') {
    // Ornate Neutral Item Altar guarded by monsters
    ctx.fillStyle = '#1a2033';
    ctx.fillRect(-20, -48, 40, 40);
    ctx.strokeStyle = camp.unlocked && !camp.claimed ? '#facc15' : camp.claimed ? '#475569' : camp.accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(-20, -48, 40, 40);

    // Altar crown & floating item crystal
    ctx.fillStyle = '#252e47';
    ctx.fillRect(-26, -54, 52, 8);

    if (!camp.claimed) {
      const hover = Math.sin(time * 3.5 + camp.index) * 4;
      const orbColor = camp.unlocked ? '#facc15' : '#94a3b8';
      if (camp.unlocked) {
        // Unlocked Golden Pillar Beam!
        const beam = ctx.createLinearGradient(0, -135, 0, -48);
        beam.addColorStop(0, 'rgba(250, 204, 21, 0)');
        beam.addColorStop(1, `rgba(250, 204, 21, ${0.32 * pulse})`);
        ctx.fillStyle = beam;
        ctx.fillRect(-22, -135, 44, 87);
      }
      ctx.fillStyle = orbColor;
      ctx.beginPath();
      ctx.moveTo(0, -82 + hover);
      ctx.lineTo(11, -68 + hover);
      ctx.lineTo(0, -54 + hover);
      ctx.lineTo(-11, -68 + hover);
      ctx.closePath();
      ctx.fill();

      if (!camp.unlocked) {
        // Red Lock Rune over guarded altar
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -68 + hover, 15, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    if (camp.claimed) {
      ctx.fillStyle = '#64748b';
      ctx.fillText(`ALTAR CLAIMED · ${Math.ceil(camp.respawnTimer)}s`, 0, -66);
    } else if (camp.unlocked) {
      ctx.fillStyle = '#fde047';
      ctx.fillText(`[0] CLAIM ${camp.rewardName.toUpperCase()}`, 0, -96);
    } else {
      ctx.fillStyle = camp.accent;
      ctx.fillText(`SLAY GUARDS → ${camp.rewardName.toUpperCase()}`, 0, -94);
    }
  } else {
    // Mini-Boss Relic Lair Pedestal
    ctx.fillStyle = '#1a1626';
    ctx.fillRect(-28, -22, 56, 14);
    ctx.strokeStyle = camp.accent;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-28, -22, 56, 14);

    // Floating Dropped Relic Orb when Mini-Boss is defeated!
    if (camp.unlocked && !camp.claimed) {
      const hover = Math.sin(time * 4.6) * 5;
      const glow = ctx.createRadialGradient(0, -48 + hover, 4, 0, -48 + hover, 34);
      glow.addColorStop(0, `${camp.accent}cc`);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, -48 + hover, 34, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(0, -64 + hover);
      ctx.lineTo(13, -48 + hover);
      ctx.lineTo(0, -32 + hover);
      ctx.lineTo(-13, -48 + hover);
      ctx.closePath();
      ctx.fill();

      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fde047';
      ctx.fillText(`[0] ${camp.rewardName.toUpperCase()}`, 0, -76 + hover);
    } else if (camp.claimed) {
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#64748b';
      ctx.fillText(`${camp.name.toUpperCase()} · ${Math.ceil(camp.respawnTimer)}s`, 0, -34);
    } else {
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = camp.accent;
      ctx.fillText(`MINI-BOSS · ${camp.rewardName.toUpperCase()}`, 0, -34);
    }
  }

  ctx.restore();
}

function drawMobaNeutralMonster(
  ctx: CanvasRenderingContext2D,
  m: MobaNeutralMonster,
  time: number
): void {
  const flash = m.flashTimer > 0;
  const bob = Math.abs(Math.sin(time * (m.isBigBoss ? 4.2 : 6.8) + m.animTime)) * (m.isBigBoss ? 4 : 2.5);
  const main = flash ? '#ffffff' : m.accent;
  const body = flash ? '#ffffff' : m.isBigBoss ? '#220b18' : m.isMiniBoss ? '#1f1830' : '#18242e';

  ctx.save();
  ctx.translate(m.x, m.y);

  // Ground Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.48)';
  ctx.beginPath();
  ctx.ellipse(0, -1, m.w * 0.52, m.isBigBoss ? 7 : 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.scale(m.facing, 1);

  if (m.isBigBoss) {
    // Colossal 2-Minute World Big Boss (Overlord Titan)
    const aura = ctx.createRadialGradient(0, -m.h * 0.55, 10, 0, -m.h * 0.55, m.w * 1.15);
    aura.addColorStop(0, 'rgba(244, 63, 94, 0.36)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -m.h * 0.55, m.w * 1.15, 0, Math.PI * 2);
    ctx.fill();

    // Armored Colossal Torso
    ctx.fillStyle = body;
    ctx.fillRect(-30, -78 - bob, 60, 68);
    ctx.strokeStyle = main;
    ctx.lineWidth = 3;
    ctx.strokeRect(-30, -78 - bob, 60, 68);

    // Crowned Horned Helm
    ctx.fillStyle = '#3b0e20';
    ctx.fillRect(-20, -100 - bob, 40, 24);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-24, -96 - bob);
    ctx.lineTo(-34, -120 - bob);
    ctx.lineTo(-12, -100 - bob);
    ctx.moveTo(24, -96 - bob);
    ctx.lineTo(34, -120 - bob);
    ctx.lineTo(12, -100 - bob);
    ctx.fill();

    // Burning Eyes & Chest Relic Core
    ctx.fillStyle = '#fde047';
    ctx.fillRect(4, -92 - bob, 11, 5);
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.arc(0, -52 - bob, 10, 0, Math.PI * 2);
    ctx.fill();

    // Giant Executioner Halberd
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(26, -86 - bob, 6, 76);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(32, -84 - bob);
    ctx.lineTo(54, -68 - bob);
    ctx.lineTo(32, -50 - bob);
    ctx.closePath();
    ctx.fill();
  } else if (m.isMiniBoss) {
    // Jungle Mini-Boss Guardian
    ctx.fillStyle = body;
    ctx.fillRect(-20, -52 - bob, 40, 48);
    ctx.strokeStyle = main;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(-20, -52 - bob, 40, 48);

    // Horned Crest
    ctx.fillStyle = main;
    ctx.beginPath();
    ctx.moveTo(-16, -52 - bob);
    ctx.lineTo(-24, -70 - bob);
    ctx.lineTo(-6, -56 - bob);
    ctx.moveTo(16, -52 - bob);
    ctx.lineTo(24, -70 - bob);
    ctx.lineTo(6, -56 - bob);
    ctx.fill();
    ctx.fillRect(-14, -66 - bob, 28, 16);

    // Glowing Visor & Relic Core
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(3, -61 - bob, 8, 4);
    ctx.fillStyle = main;
    ctx.fillRect(18, -42 - bob, 14, 8);
  } else {
    // Neutral Camp Pack Guardian Monster
    ctx.fillStyle = body;
    ctx.fillRect(-11, -30 - bob, 22, 28);
    ctx.strokeStyle = main;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-11, -30 - bob, 22, 28);
    ctx.fillStyle = main;
    ctx.beginPath();
    ctx.arc(0, -34 - bob, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.fillRect(2, -36 - bob, 5, 3);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(10, -22 - bob, 11, 3.5);
  }

  ctx.restore();

  // HP Bar & Title
  const bw = m.isBigBoss ? 92 : m.isMiniBoss ? 56 : 28;
  const bh = m.isBigBoss ? 7 : m.isMiniBoss ? 5 : 3.5;
  const by = -m.h - (m.isBigBoss ? 22 : 12);
  const pct = Math.max(0, Math.min(1, m.hp / Math.max(1, m.maxHp)));
  ctx.fillStyle = 'rgba(7, 10, 18, 0.92)';
  ctx.fillRect(-bw / 2 - 1, by - 1, bw + 2, bh + 2);
  ctx.fillStyle = m.isBigBoss ? '#f43f5e' : main;
  ctx.fillRect(-bw / 2, by, bw * pct, bh);

  if (m.isBigBoss || m.isMiniBoss) {
    ctx.font = m.isBigBoss ? '700 10px "Cinzel", serif' : '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = m.isBigBoss ? '#fde047' : '#f8fafc';
    ctx.fillText(m.name.toUpperCase(), 0, by - 4);
  }

  ctx.restore();
}

function drawMobaStructure(
  ctx: CanvasRenderingContext2D,
  s: MobaStructure,
  vulnerable: boolean,
  time: number
): void {
  const isBlue = s.team === 'blue';
  const primary = isBlue ? '#38bdf8' : '#f43f5e';
  const dark = isBlue ? '#0c2340' : '#3b0b18';
  const rim = isBlue ? '#bae6fd' : '#fecdd3';
  const flash = s.flashTimer > 0;

  ctx.save();
  ctx.translate(s.x, s.y);

  if (s.destroyed) {
    ctx.fillStyle = '#1e2230';
    ctx.fillRect(-s.w * 0.55, -14, s.w * 1.1, 14);
    ctx.fillStyle = '#2d3347';
    ctx.beginPath();
    ctx.moveTo(-s.w * 0.4, -14);
    ctx.lineTo(-s.w * 0.15, -26);
    ctx.lineTo(s.w * 0.1, -18);
    ctx.lineTo(s.w * 0.35, -24);
    ctx.lineTo(s.w * 0.45, -14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    return;
  }

  if (s.kind === 'crystal') {
    const hover = Math.sin(time * 2.8) * 6;
    ctx.fillStyle = dark;
    ctx.fillRect(-44, -22, 88, 22);
    ctx.fillStyle = primary;
    ctx.fillRect(-46, -24, 92, 4);
    ctx.fillStyle = '#1f2538';
    ctx.fillRect(-32, -36, 64, 14);

    const glow = ctx.createRadialGradient(0, -76 + hover, 6, 0, -76 + hover, 74);
    glow.addColorStop(0, isBlue ? 'rgba(56, 189, 248, 0.55)' : 'rgba(244, 63, 94, 0.55)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -76 + hover, 74, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = flash ? '#ffffff' : primary;
    ctx.beginPath();
    ctx.moveTo(0, -126 + hover);
    ctx.lineTo(26, -84 + hover);
    ctx.lineTo(18, -38 + hover);
    ctx.lineTo(0, -28 + hover);
    ctx.lineTo(-18, -38 + hover);
    ctx.lineTo(-26, -84 + hover);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = flash ? '#ffffff' : rim;
    ctx.beginPath();
    ctx.moveTo(0, -122 + hover);
    ctx.lineTo(10, -82 + hover);
    ctx.lineTo(0, -40 + hover);
    ctx.lineTo(-10, -82 + hover);
    ctx.closePath();
    ctx.fill();

    for (let k = 0; k < 3; k++) {
      const a = time * 1.9 + (k * Math.PI * 2) / 3;
      const sx = Math.cos(a) * 38;
      const sy = -76 + hover + Math.sin(a) * 14;
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.moveTo(sx, sy - 8);
      ctx.lineTo(sx + 5, sy);
      ctx.lineTo(sx, sy + 8);
      ctx.lineTo(sx - 5, sy);
      ctx.closePath();
      ctx.fill();
    }
  } else {
    const isBase = s.kind === 'base_tower';
    const hw = s.w * 0.5;
    const h = s.h;

    ctx.fillStyle = flash ? '#ffffff' : dark;
    ctx.fillRect(-hw - 4, -14, s.w + 8, 14);
    ctx.beginPath();
    ctx.moveTo(-hw, -14);
    ctx.lineTo(-hw + 6, -h + 24);
    ctx.lineTo(hw - 6, -h + 24);
    ctx.lineTo(hw, -14);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = s.aggroLock ? '#fde047' : primary;
    ctx.lineWidth = s.aggroLock ? 3 : isBase ? 2.2 : 1.6;
    ctx.stroke();

    ctx.fillStyle = flash ? '#ffffff' : '#1e2438';
    ctx.fillRect(-hw - 2, -h + 14, s.w + 4, 12);
    ctx.fillStyle = s.aggroLock ? '#fde047' : primary;
    ctx.fillRect(-hw - 2, -h + 14, s.w + 4, 3);

    const orbY = -h + 2 + Math.sin(time * 4 + s.x * 0.01) * 3;
    const orbR = isBase ? 11 : 9;
    ctx.fillStyle = s.aggroLock ? '#facc15' : primary;
    ctx.beginPath();
    ctx.arc(0, orbY, orbR + 5, 0, Math.PI * 2);
    ctx.globalAlpha = 0.32;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = flash ? '#ffffff' : rim;
    ctx.beginPath();
    ctx.arc(0, orbY, orbR, 0, Math.PI * 2);
    ctx.fill();
  }

  if (!vulnerable) {
    ctx.strokeStyle = isBlue ? 'rgba(186, 230, 253, 0.58)' : 'rgba(254, 205, 211, 0.58)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.ellipse(0, -s.h * 0.5, s.w * 0.72, s.h * 0.58, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Active turret targeting sightline — blazing thick crimson/gold beam when locked onto a hero via PvP Tower Aggro!
  if (s.targetX != null && s.targetY != null) {
    ctx.strokeStyle = s.aggroLock
      ? '#facc15'
      : isBlue
        ? 'rgba(56, 189, 248, 0.55)'
        : 'rgba(244, 63, 94, 0.55)';
    ctx.lineWidth = s.aggroLock ? 3.2 : 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -s.h + 2);
    ctx.lineTo(s.targetX - s.x, s.targetY - s.y);
    ctx.stroke();
  }

  const barW = s.kind === 'crystal' ? 84 : 56;
  const barY = -s.h - 20;
  const pct = Math.max(0, Math.min(1, s.hp / Math.max(1, s.maxHp)));
  ctx.fillStyle = 'rgba(7, 10, 18, 0.9)';
  ctx.fillRect(-barW / 2 - 1, barY - 1, barW + 2, 8);
  ctx.fillStyle = primary;
  ctx.fillRect(-barW / 2, barY, barW * pct, 6);
  ctx.font = '700 9px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = s.aggroLock ? '#fde047' : vulnerable ? rim : '#94a3b8';
  const tag = s.aggroLock
    ? '⚠ HERO AGGRO!'
    : s.kind === 'crystal'
      ? `${isBlue ? 'BLUE' : 'RED'} CRYSTAL${vulnerable ? '' : ' [SHIELD]'}`
      : s.kind === 'base_tower'
        ? `BASE T2${vulnerable ? '' : ' [SHIELD]'}`
        : 'FRONT T1';
  ctx.fillText(tag, 0, barY - 4);

  ctx.restore();
}

function drawMobaCreep(ctx: CanvasRenderingContext2D, c: MobaCreep, time: number): void {
  const isBlue = c.team === 'blue';
  const main = c.flashTimer > 0 ? '#ffffff' : isBlue ? '#38bdf8' : '#f43f5e';
  const body = c.flashTimer > 0 ? '#ffffff' : isBlue ? '#1e3a5f' : '#4c1122';
  const accent = isBlue ? '#bae6fd' : '#fda4af';
  const bob = Math.abs(Math.sin(time * 9 + c.animTime)) * 2.5;

  ctx.save();
  ctx.translate(c.x, c.y);

  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(0, -1, c.w * 0.45, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.scale(c.facing, 1);

  if (c.role === 'siege') {
    ctx.fillStyle = body;
    ctx.fillRect(-15, -36 - bob, 30, 34);
    ctx.strokeStyle = main;
    ctx.lineWidth = 2;
    ctx.strokeRect(-15, -36 - bob, 30, 34);
    ctx.fillStyle = main;
    ctx.fillRect(-11, -44 - bob, 22, 10);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(3, -39 - bob, 6, 4);
    ctx.fillStyle = accent;
    ctx.fillRect(10, -24 - bob, 14, 7);
  } else if (c.role === 'ranged') {
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(-10, -2);
    ctx.lineTo(-7, -26 - bob);
    ctx.lineTo(7, -26 - bob);
    ctx.lineTo(10, -2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = main;
    ctx.beginPath();
    ctx.arc(0, -29 - bob, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(8, -6 - bob);
    ctx.lineTo(10, -28 - bob);
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(10, -29 - bob, 3, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = body;
    ctx.fillRect(-9, -24 - bob, 18, 22);
    ctx.fillStyle = main;
    ctx.beginPath();
    ctx.arc(0, -28 - bob, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(2, -29 - bob, 4, 2.5);
    ctx.fillStyle = main;
    ctx.fillRect(7, -22 - bob, 4, 14);
    ctx.fillStyle = accent;
    ctx.fillRect(10, -18 - bob, 10, 3);
  }

  ctx.restore();

  const bw = c.role === 'siege' ? 34 : 24;
  const by = -c.h - 9;
  const pct = Math.max(0, Math.min(1, c.hp / Math.max(1, c.maxHp)));
  ctx.fillStyle = 'rgba(8, 10, 18, 0.88)';
  ctx.fillRect(-bw / 2 - 1, by - 1, bw + 2, 5);
  ctx.fillStyle = main;
  ctx.fillRect(-bw / 2, by, bw * pct, 3);

  ctx.restore();
}
