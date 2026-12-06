import { Enemy, GroundHazard } from './types';
import { BASE_ELEMENTS, getEnemyElement } from './elementFusions';
import { drawAlienShipEnemySprite } from './alienShipEnemies';
import { drawPirateArmadaEnemySprite } from './pirateArmadaEnemies';
import { drawGhostParadoxEnemySprite } from './ghostParadoxEnemies';
import { drawFrostwardenAbyssEnemySprite } from './frostwardenAbyssEnemies';
import { drawChateauPelagiaBossSprite } from './chateauPelagiaBosses';

function snap30(t: number): number {
  return Math.floor(t * 30) / 30;
}

function limb(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  width: number,
  color: string,
  outline = '#090b12'
): void {
  ctx.lineCap = 'round';
  ctx.strokeStyle = outline;
  ctx.lineWidth = width + 2.2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function roundedPoly(
  ctx: CanvasRenderingContext2D,
  pts: Array<[number, number]>,
  fill: string,
  stroke = '#090b12',
  lineWidth = 1.6
): void {
  if (pts.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (lineWidth > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function drawEyeGlow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string
): void {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0.5, x, y, r * 2.6);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x + r * 0.2, y - r * 0.2, r * 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGroundShadow(
  ctx: CanvasRenderingContext2D,
  w: number,
  isFlying: boolean,
  scale: number
): void {
  ctx.save();
  ctx.fillStyle = isFlying ? 'rgba(5, 7, 12, 0.28)' : 'rgba(5, 7, 12, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 1, w * (isFlying ? 0.36 : 0.48), Math.max(3, 5 * scale), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFlowingCape(
  ctx: CanvasRenderingContext2D,
  shoulderX: number,
  shoulderY: number,
  w: number,
  h: number,
  t: number,
  color: string,
  trimColor?: string
): void {
  const wave1 = Math.sin(t * 5.2) * w * 0.14;
  const wave2 = Math.cos(t * 6.4) * w * 0.12;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(shoulderX - w * 0.26, shoulderY);
  ctx.quadraticCurveTo(
    shoulderX - w * 0.68 + wave1 * 0.5,
    shoulderY + h * 0.42,
    shoulderX - w * 0.8 + wave1,
    -h * 0.04
  );
  ctx.lineTo(shoulderX - w * 0.35 + wave2, -h * 0.12);
  ctx.lineTo(shoulderX + w * 0.18 + wave1 * 0.4, -h * 0.04);
  ctx.lineTo(shoulderX + w * 0.3, shoulderY + h * 0.06);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = '#090b12';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  if (trimColor) {
    ctx.strokeStyle = trimColor;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(shoulderX - w * 0.78 + wave1, -h * 0.06);
    ctx.lineTo(shoulderX - w * 0.35 + wave2, -h * 0.14);
    ctx.lineTo(shoulderX + w * 0.16 + wave1 * 0.4, -h * 0.06);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBatWing(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  dir: -1 | 1,
  span: number,
  height: number,
  flap: number,
  membrane: string,
  bone: string
): void {
  const tipX = ox + dir * span;
  const tipY = oy - height * 0.55 + flap;
  const midX = ox + dir * span * 0.56;
  const midY = oy - height * 0.78 + flap * 0.65;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(ox, oy);
  ctx.lineTo(midX, midY);
  ctx.lineTo(tipX, tipY);
  ctx.quadraticCurveTo(ox + dir * span * 0.72, oy + height * 0.18 + flap * 0.3, ox + dir * span * 0.52, oy + height * 0.32);
  ctx.quadraticCurveTo(ox + dir * span * 0.32, oy + height * 0.12, ox + dir * span * 0.18, oy + height * 0.28);
  ctx.closePath();
  ctx.fillStyle = membrane;
  ctx.fill();
  ctx.strokeStyle = '#090b12';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Wing finger ribs
  ctx.strokeStyle = bone;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(ox, oy);
  ctx.lineTo(midX, midY);
  ctx.lineTo(tipX, tipY);
  ctx.moveTo(midX, midY);
  ctx.lineTo(ox + dir * span * 0.52, oy + height * 0.3);
  ctx.moveTo(midX, midY);
  ctx.lineTo(ox + dir * span * 0.24, oy + height * 0.24);
  ctx.stroke();
  ctx.restore();
}

function drawBipedLegs(
  ctx: CanvasRenderingContext2D,
  hipY: number,
  w: number,
  stridePhase: number,
  isMoving: boolean,
  isAirborne: boolean,
  thighColor: string,
  bootColor: string,
  legW: number
): void {
  const s = isAirborne ? 0.55 : isMoving ? Math.sin(stridePhase) : 0;
  const c = isAirborne ? 0.35 : isMoving ? Math.cos(stridePhase) : 0;
  const strideX = w * 0.28;

  // Back leg
  const bxKnee = -s * strideX * 0.5 - w * 0.08;
  const byKnee = hipY * 0.52 - Math.max(0, -c) * 4;
  const bxFoot = -s * strideX - w * 0.1;
  const byFoot = isAirborne ? -6 : -Math.max(0, -c) * 5;
  limb(ctx, -w * 0.08, hipY, bxKnee, byKnee, legW, thighColor);
  limb(ctx, bxKnee, byKnee, bxFoot, byFoot, legW * 0.9, bootColor);

  // Front leg
  const fxKnee = s * strideX * 0.55 + w * 0.1;
  const fyKnee = hipY * 0.52 - Math.max(0, c) * 4;
  const fxFoot = s * strideX + w * 0.12;
  const fyFoot = isAirborne ? -3 : -Math.max(0, c) * 5;
  limb(ctx, w * 0.08, hipY, fxKnee, fyKnee, legW, thighColor);
  limb(ctx, fxKnee, fyKnee, fxFoot, fyFoot, legW * 0.9, bootColor);
}

function drawTowerShield(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  trim: string,
  emblem: string,
  glowing: boolean
): void {
  ctx.save();
  if (glowing) {
    ctx.shadowColor = trim;
    ctx.shadowBlur = 10;
  }
  ctx.beginPath();
  ctx.moveTo(x - w * 0.5, y - h * 0.5);
  ctx.lineTo(x + w * 0.5, y - h * 0.5);
  ctx.lineTo(x + w * 0.5, y + h * 0.22);
  ctx.lineTo(x, y + h * 0.55);
  ctx.lineTo(x - w * 0.5, y + h * 0.22);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = trim;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Inner emblem diamond
  ctx.fillStyle = emblem;
  ctx.beginPath();
  ctx.moveTo(x, y - h * 0.24);
  ctx.lineTo(x + w * 0.26, y);
  ctx.lineTo(x, y + h * 0.24);
  ctx.lineTo(x - w * 0.26, y);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawGroundHazard(
  ctx: CanvasRenderingContext2D,
  hazard: GroundHazard,
  time: number
): void {
  const palette =
    hazard.kind === 'hex_pillar'
      ? { warn: '#34d399', outer: 'rgba(16, 185, 129, 0.55)', mid: '#34d399', core: '#ecfdf5' }
      : hazard.kind === 'eclipse_pillar'
        ? { warn: '#ff334b', outer: 'rgba(200, 35, 51, 0.58)', mid: '#ff334b', core: '#ffd166' }
        : hazard.kind === 'bone_spike'
          ? { warn: '#cbd5e1', outer: 'rgba(148, 163, 184, 0.45)', mid: '#e7e5e4', core: '#2dd4bf' }
          : { warn: '#f97316', outer: 'rgba(234, 88, 12, 0.55)', mid: '#f97316', core: '#fef08a' };

  ctx.save();
  ctx.translate(hazard.x, hazard.y);

  if (hazard.warnTimer > 0) {
    const prog = 1 - hazard.warnTimer / Math.max(0.1, hazard.maxWarn);
    const pulse = 0.55 + Math.sin(time * 28) * 0.25;

    // Ground warning rune ellipse
    ctx.fillStyle = palette.outer;
    ctx.globalAlpha = 0.28 + prog * 0.45;
    ctx.beginPath();
    ctx.ellipse(0, -2, hazard.width * (0.55 + prog * 0.1), 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Shrinking crisp lock-in ring
    ctx.globalAlpha = pulse;
    ctx.strokeStyle = palette.warn;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, -2, hazard.width * (0.95 - prog * 0.45), 11 * (1 - prog * 0.35), 0, 0, Math.PI * 2);
    ctx.stroke();

    // Rising vertical warning laser guide lines
    ctx.globalAlpha = 0.2 + prog * 0.5;
    ctx.strokeStyle = palette.core;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(-hazard.width * 0.38, 0);
    ctx.lineTo(-hazard.width * 0.38, -hazard.height * (0.4 + prog * 0.6));
    ctx.moveTo(hazard.width * 0.38, 0);
    ctx.lineTo(hazard.width * 0.38, -hazard.height * (0.4 + prog * 0.6));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    return;
  }

  // Active Eruption Column!
  const activeFrac = Math.max(0, hazard.activeTimer / Math.max(0.08, hazard.maxActive));
  const widthScale = activeFrac > 0.25 ? 1 : activeFrac / 0.25;
  const colW = hazard.width * widthScale;
  const colH = hazard.height * Math.min(1, (1 - activeFrac) * 8 + 0.35);

  if (hazard.kind === 'bone_spike') {
    // Jagged colossal erupting bone spear!
    roundedPoly(
      ctx,
      [
        [-colW * 0.48, 0],
        [-colW * 0.22, -colH * 0.68],
        [0, -colH],
        [colW * 0.24, -colH * 0.66],
        [colW * 0.48, 0],
      ],
      palette.mid,
      '#090b12',
      2
    );
    roundedPoly(
      ctx,
      [
        [-colW * 0.14, -4],
        [0, -colH * 0.84],
        [colW * 0.14, -4],
      ],
      palette.core,
      palette.core,
      0
    );
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, -colH);
    grad.addColorStop(0, palette.mid);
    grad.addColorStop(0.65, palette.outer);
    grad.addColorStop(1, 'rgba(0,0,0,0)');

    ctx.fillStyle = grad;
    ctx.fillRect(-colW * 0.56, -colH, colW * 1.12, colH);

    // Bright crackling core beam
    const jitter = Math.sin(time * 42 + hazard.id) * 4;
    ctx.fillStyle = palette.core;
    ctx.globalAlpha = 0.85 * widthScale;
    ctx.beginPath();
    ctx.moveTo(-colW * 0.26, 0);
    ctx.quadraticCurveTo(-colW * 0.18 + jitter, -colH * 0.5, 0, -colH * 0.98);
    ctx.quadraticCurveTo(colW * 0.18 + jitter, -colH * 0.5, colW * 0.26, 0);
    ctx.closePath();
    ctx.fill();

    // Base blast crown
    ctx.fillStyle = palette.core;
    ctx.beginPath();
    ctx.ellipse(0, -3, colW * 0.68, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawDetailedEnemySprite(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  scale: number,
  assassinationEnabled: boolean
): void {
  const w = enemy.baseW * scale;
  const h = enemy.baseH * scale;
  const t = snap30(enemy.animTime);
  const isFlashing = enemy.flashTimer > 0;
  const flashWhite = isFlashing && Math.floor(enemy.flashTimer * 40) % 2 === 0;
  const isBossInvuln = enemy.isBoss && enemy.invulnTimer > 0;

  const isCharging = enemy.attackChargeTimer > 0 && !enemy.dead;
  const chargeDur = Math.max(0.22, enemy.chargeDuration || 0.55);
  const chargeProg = isCharging ? Math.max(0, Math.min(1, 1 - enemy.attackChargeTimer / chargeDur)) : 0;
  const isLunging = enemy.lungeTimer > 0;
  const isSwinging = (enemy.attackSwingTimer ?? 0) > 0;
  const isHurt = enemy.hurtStunTimer > 0 && !enemy.isBoss;
  const isMoving = Math.abs(enemy.vx) > 10 && enemy.onGround;
  const isAirborne = !enemy.onGround;
  const stridePhase = t * (Math.abs(enemy.vx) > 120 ? 15 : 8.5);
  const bob = isMoving ? Math.abs(Math.sin(stridePhase)) * -3.5 * scale : Math.sin(t * 3.8) * 1.8 * scale;

  const pick = (normal: string, hitTint = '#ff6b6b'): string =>
    flashWhite ? '#ffffff' : isFlashing ? hitTint : normal;

  ctx.save();
  ctx.translate(enemy.x, enemy.y);

  if (isBossInvuln) {
    ctx.globalAlpha = Math.floor(enemy.invulnTimer * 24) % 2 === 0 ? 0.45 : 0.92;
  }

  // Stealth vision cone for unalerted non-boss enemies
  if (!enemy.alerted && assassinationEnabled && enemy.type !== 'bat' && !enemy.isBoss) {
    const wedgeLen = Math.min(enemy.visionRange * 0.45, 96);
    ctx.fillStyle = 'rgba(229, 169, 60, 0.075)';
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.65);
    ctx.lineTo(enemy.facing * wedgeLen, -h * 0.95);
    ctx.lineTo(enemy.facing * wedgeLen, -h * 0.14);
    ctx.closePath();
    ctx.fill();
  }

  // Enraged Phase II Aura behind Big Bosses
  if (enemy.enraged && !enemy.dead) {
    const pulseR = Math.max(w, h) * (0.76 + Math.sin(t * 9) * 0.08);
    const aura = ctx.createRadialGradient(0, -h * 0.52, w * 0.1, 0, -h * 0.52, pulseR);
    aura.addColorStop(0, 'rgba(255, 51, 75, 0.46)');
    aura.addColorStop(0.55, 'rgba(249, 115, 22, 0.22)');
    aura.addColorStop(1, 'rgba(200, 35, 51, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -h * 0.52, pulseR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ground shadow
  const flyingVisual =
    enemy.type === 'bat' ||
    enemy.type === 'goblin_shaman' ||
    enemy.type === 'goblin_acolyte' ||
    enemy.type === 'wraith' ||
    enemy.type === 'gargoyle' ||
    enemy.type === 'ember_imp' ||
    enemy.type === 'holo_sniper' ||
    enemy.type === 'reef_parrot' ||
    enemy.type === 'rift_flicker' ||
    enemy.type === 'clockwork_wisp' ||
    enemy.type === 'chandelier_imp' ||
    enemy.type === 'coral_lancer' ||
    enemy.type === 'abyssal_jelly' ||
    enemy.type === 'glacier_valkyrie' ||
    enemy.type === 'rime_caster' ||
    enemy.type === 'boss_malakor' ||
    enemy.type === 'boss_gargoyle_king' ||
    enemy.type === 'boss_goblin_shaman' ||
    enemy.type === 'boss_banshee' ||
    enemy.type === 'boss_necromancer' ||
    enemy.type === 'boss_pyre_matriarch' ||
    enemy.type === 'boss_cyber_hacker' ||
    enemy.type === 'boss_cyber_warden' ||
    enemy.type === 'drone_swarm' ||
    enemy.type === 'stone_sentinel' ||
    enemy.type === 'lantern_reaper' ||
    enemy.type === 'cinder_seraph' ||
    enemy.type === 'frost_reaper' ||
    enemy.type === 'crystal_gargoyle' ||
    enemy.type === 'portrait_specter' ||
    enemy.type === 'pelagian_crystal_mage' ||
    enemy.type === 'ironhorn_bone_shaman' ||
    enemy.type === 'ironhorn_sky_roc' ||
    enemy.type === 'boss_ironhorn_archshaman' ||
    enemy.type === 'eclipse_chrono_weaver' ||
    enemy.type === 'eclipse_sun_sentinel' ||
    enemy.type === 'boss_eclipse_bellkeeper' ||
    enemy.type === 'boss_eclipse_seraph' ||
    enemy.type === 'boss_eclipse_alchemist' ||
    enemy.type === 'boss_eclipse_silver_moon' ||
    enemy.type === 'mushroom_lantern_moth' ||
    enemy.type === 'mushroom_jelly_drifter' ||
    enemy.type === 'boss_mushroom_matriarch' ||
    enemy.type === 'plasma_drone' ||
    enemy.type === 'alien_grav_weaver' ||
    enemy.type === 'alien_bio_swarm_pod' ||
    enemy.type === 'boss_alien_probe_alpha' ||
    enemy.type === 'boss_alien_praetorian' ||
    enemy.type === 'boss_alien_archon' ||
    enemy.type === 'pirate_siren_lantern' ||
    enemy.type === 'boss_pirate_deckmaster';
  drawGroundShadow(ctx, w, flyingVisual, scale);

  // Squash / Stretch + Wind-up Crouch + Hurt Recoil Transform
  ctx.scale(enemy.facing, 1);
  let sx = 1;
  let sy = 1;
  let lean = 0;
  if (isHurt) {
    lean = -0.22;
    sx = 0.92;
    sy = 1.06;
  } else if (isCharging) {
    const tremor = Math.sin(t * 48) * 0.025 * chargeProg;
    sx = 1 + 0.1 * chargeProg + tremor;
    sy = 1 - 0.1 * chargeProg;
    lean = -0.14 * chargeProg;
  } else if (isLunging) {
    sx = 1.12;
    sy = 0.9;
    lean = 0.24;
  } else if (isSwinging) {
    lean = 0.18;
  }

  ctx.rotate(lean);
  ctx.scale(sx, sy);

  // Weapon windup angle helper
  const windupLift = isCharging ? -chargeProg * h * 0.24 : isSwinging ? h * 0.12 : 0;

  const spriteKey = enemy.dwarfBossForm ? 'boss_dwarf_king' : enemy.type;
  const spritePayload = {
    w,
    h,
    t,
    scale,
    bob,
    stridePhase,
    isMoving,
    isAirborne,
    isCharging,
    chargeProg,
    isLunging,
    isSwinging,
    windupLift,
    pick,
  };
  const handledByModular =
    !enemy.dwarfBossForm &&
    (drawAlienShipEnemySprite(ctx, enemy, spritePayload) ||
      drawPirateArmadaEnemySprite(ctx, enemy, spritePayload) ||
      drawGhostParadoxEnemySprite(ctx, enemy, spritePayload) ||
      drawFrostwardenAbyssEnemySprite(ctx, enemy, spritePayload) ||
      drawChateauPelagiaBossSprite(ctx, enemy, spritePayload));
  if (!handledByModular) switch (spriteKey) {
    // =========================================================================
    // NOCTURNE CASTLE — REGULAR ENEMIES
    // =========================================================================
    case 'ghoul': {
      const skin = pick('#5f7d5e');
      const darkSkin = pick('#3c523c');
      const cloth = pick('#2d3336');
      drawBipedLegs(ctx, -h * 0.36, w, stridePhase, isMoving, isAirborne, cloth, darkSkin, 4.5 * scale);

      // Hunched tattered burial torso
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.32],
          [-w * 0.32, -h * 0.74 + bob],
          [w * 0.28, -h * 0.72 + bob],
          [w * 0.34, -h * 0.28],
        ],
        cloth
      );
      // Exposed spine/ribs accent
      ctx.fillStyle = pick('#c4c9b8');
      for (let i = 0; i < 3; i++) {
        ctx.fillRect(-w * 0.12, -h * (0.62 - i * 0.08) + bob, w * 0.32, Math.max(1.8, 2.2 * scale));
      }
      // Hunched gaunt skull-head with jutting jaw
      roundedPoly(
        ctx,
        [
          [-w * 0.12, -h * 0.98 + bob],
          [w * 0.38, -h * 0.96 + bob],
          [w * 0.44, -h * 0.74 + bob],
          [w * 0.22, -h * 0.68 + bob],
          [-w * 0.14, -h * 0.74 + bob],
        ],
        skin
      );
      // Snapping jaw
      ctx.fillStyle = '#180d10';
      ctx.fillRect(w * 0.16, -h * 0.78 + bob, w * 0.22, h * (isCharging ? 0.11 : 0.05));
      drawEyeGlow(ctx, w * 0.24, -h * 0.87 + bob, 2.5 * scale, enemy.alerted ? '#ff334b' : '#a7f3d0');

      // Elongated bone-clawed arms reaching forward
      const reachY = -h * 0.56 + bob + (isCharging ? -h * 0.14 : isLunging ? h * 0.06 : 0);
      limb(ctx, w * 0.06, -h * 0.64 + bob, w * 0.58, reachY, 4 * scale, skin);
      // Curved claws
      ctx.strokeStyle = pick('#e7e5e4');
      ctx.lineWidth = 1.8 * scale;
      for (let c = -1; c <= 1; c++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.58, reachY + c * 2.5 * scale);
        ctx.lineTo(w * 0.78, reachY + (c * 3.5 + 3) * scale);
        ctx.stroke();
      }
      break;
    }

    case 'skeleton': {
      const bone = pick('#e2dccd');
      const shade = pick('#9e9584');
      drawFlowingCape(ctx, -w * 0.05, -h * 0.72 + bob, w * 0.9, h * 0.68, t, pick('#3a1c24'));
      drawBipedLegs(ctx, -h * 0.38, w, stridePhase, isMoving, isAirborne, bone, shade, 3.6 * scale);

      // Spine & Gothic Ribcage
      limb(ctx, 0, -h * 0.38, 0, -h * 0.74 + bob, 4 * scale, shade);
      for (let r = 0; r < 3; r++) {
        const ry = -h * (0.68 - r * 0.09) + bob;
        limb(ctx, -w * 0.28, ry, w * 0.28, ry, 3 * scale, bone);
      }
      // Pelvis
      roundedPoly(ctx, [[-w * 0.26, -h * 0.42], [w * 0.26, -h * 0.42], [w * 0.16, -h * 0.32], [-w * 0.16, -h * 0.32]], bone);

      // Detailed Skull & Cracked Helm Brow
      roundedPoly(
        ctx,
        [
          [-w * 0.26, -h * 0.98 + bob],
          [w * 0.28, -h * 0.98 + bob],
          [w * 0.34, -h * 0.78 + bob],
          [w * 0.22, -h * 0.71 + bob],
          [-w * 0.16, -h * 0.72 + bob],
        ],
        bone
      );
      // Hollow jaw teeth
      ctx.fillStyle = '#0f1117';
      ctx.fillRect(w * 0.02, -h * 0.78 + bob, w * 0.26, h * 0.06);
      drawEyeGlow(ctx, w * 0.16, -h * 0.87 + bob, 2.8 * scale, enemy.alerted ? '#ff334b' : '#fbbf24');

      // Throwing arm holding a bone raised high when telegraphing
      const throwX = isCharging ? -w * 0.22 : w * 0.38;
      const throwY = isCharging ? -h * 1.04 + bob : -h * 0.62 + bob;
      limb(ctx, w * 0.1, -h * 0.68 + bob, throwX, throwY, 3.2 * scale, bone);
      // Held Bone Club/Projectile
      ctx.save();
      ctx.translate(throwX, throwY);
      ctx.rotate(isCharging ? -0.8 : 0.4);
      ctx.fillStyle = bone;
      ctx.fillRect(-3 * scale, -10 * scale, 5 * scale, 16 * scale);
      ctx.beginPath();
      ctx.arc(-1 * scale, -10 * scale, 3.2 * scale, 0, Math.PI * 2);
      ctx.arc(-1 * scale, 6 * scale, 3.2 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    case 'cyber_turret': {
      // KURO-TECH AUTO-TURRET: Armored tripod, octagonal swivel pod, twin rail-barrels & crimson targeting laser!
      const steel = pick('#1e293b');
      const gunmetal = pick('#334155');
      const cyan = '#22d3ee';
      const red = '#f43f5e';
      // Heavy armored tripod legs anchored to rooftop/catwalk
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 5 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.36, 0);
      ctx.lineTo(0, -h * 0.42);
      ctx.lineTo(w * 0.36, 0);
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -h * 0.42);
      ctx.stroke();
      ctx.fillStyle = '#475569';
      ctx.fillRect(-w * 0.24, -h * 0.48, w * 0.48, h * 0.14);
      // Octagonal turret housing
      roundedPoly(
        ctx,
        [
          [-w * 0.4, -h * 0.48],
          [-w * 0.44, -h * 0.84],
          [-w * 0.2, -h * 0.98],
          [w * 0.32, -h * 0.96],
          [w * 0.44, -h * 0.68],
          [w * 0.36, -h * 0.46],
        ],
        steel,
        cyan,
        1.5
      );
      // Side armor plate + hazard amber stripe
      ctx.fillStyle = gunmetal;
      ctx.fillRect(-w * 0.26, -h * 0.84, w * 0.34, h * 0.24);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-w * 0.22, -h * 0.64, w * 0.24, 3.5 * scale);
      // Twin forward rail-gun barrels (recoil back slightly when firing)
      const recoil = isCharging ? -3 * scale * chargeProg : 0;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(w * 0.26 + recoil, -h * 0.88, w * 0.44, 5.5 * scale);
      ctx.fillRect(w * 0.26 + recoil, -h * 0.72, w * 0.44, 5.5 * scale);
      ctx.fillStyle = isCharging ? red : cyan;
      ctx.fillRect(w * 0.62 + recoil, -h * 0.87, 5 * scale, 4 * scale);
      ctx.fillRect(w * 0.62 + recoil, -h * 0.71, 5 * scale, 4 * scale);
      // Glowing crimson targeting sensor eye + aiming laser sight during telegraph!
      drawEyeGlow(ctx, w * 0.24, -h * 0.79, 4.5 * scale, red);
      if (isCharging) {
        ctx.save();
        ctx.strokeStyle = `rgba(244, 63, 94, ${0.45 + Math.sin(t * 28) * 0.35})`;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.moveTo(w * 0.7, -h * 0.79);
        ctx.lineTo(w * 4.5, -h * 0.79);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
      break;
    }

    case 'drone_swarm': {
      // CORPSEC HUNTER-DRONE: Hovering quad-rotor security drone with spinning neon blades & police strobes!
      const hover = Math.sin(t * 7.5 + enemy.id) * 6 * scale;
      const body = pick('#1e293b');
      const strobeRed = Math.sin(t * 16) > 0;
      // Spinning twin rotor-blade motion blurs above fuselage
      ctx.fillStyle = 'rgba(34, 211, 238, 0.45)';
      ctx.beginPath();
      ctx.ellipse(-w * 0.44, -h * 0.88 + hover, w * 0.32, 3.5 * scale, 0, 0, Math.PI * 2);
      ctx.ellipse(w * 0.44, -h * 0.88 + hover, w * 0.32, 3.5 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, -h * 0.86 + hover);
      ctx.lineTo(-w * 0.16, -h * 0.62 + hover);
      ctx.moveTo(w * 0.44, -h * 0.86 + hover);
      ctx.lineTo(w * 0.16, -h * 0.62 + hover);
      ctx.stroke();
      // Sleek angular drone chassis
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.62 + hover],
          [-w * 0.18, -h * 0.8 + hover],
          [w * 0.28, -h * 0.76 + hover],
          [w * 0.48, -h * 0.52 + hover],
          [w * 0.16, -h * 0.34 + hover],
          [-w * 0.32, -h * 0.4 + hover],
        ],
        body,
        '#22d3ee',
        1.4
      );
      // Flashing red/blue CorpSec police patrol strobe beacon!
      drawEyeGlow(ctx, -w * 0.08, -h * 0.84 + hover, 4 * scale, strobeRed ? '#f43f5e' : '#38bdf8');
      // Forward scanner eye & under-slung twin stun blasters
      drawEyeGlow(ctx, w * 0.28, -h * 0.56 + hover, 4.2 * scale, isCharging ? '#fde047' : '#f43f5e');
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(w * 0.06, -h * 0.36 + hover, w * 0.36, 5 * scale);
      break;
    }

    case 'plasma_heavy': {
      // KURO-CORP INCINERATOR MECH: Bulky hazard-yellow industrial cyber-brute with back canisters & plasma cannon!
      const hull = pick('#ca8a04');
      const dark = pick('#1e293b');
      const glow = '#f97316';
      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.96, stridePhase, isMoving, isAirborne, '#1e293b', '#334155', 7 * scale);
      // Twin pressurized back plasma fuel canisters
      ctx.fillStyle = '#7c2d12';
      ctx.fillRect(-w * 0.48, -h * 0.86 + bob, w * 0.22, h * 0.42);
      ctx.fillStyle = glow;
      ctx.fillRect(-w * 0.44, -h * 0.76 + bob, w * 0.14, h * 0.18);
      // Heavy armored industrial torso with hazard stripes
      roundedPoly(
        ctx,
        [
          [-w * 0.36, -h * 0.86 + bob],
          [w * 0.36, -h * 0.86 + bob],
          [w * 0.42, -h * 0.34 + bob],
          [-w * 0.38, -h * 0.34 + bob],
        ],
        hull,
        '#090b12',
        1.8
      );
      ctx.fillStyle = dark;
      ctx.fillRect(-w * 0.3, -h * 0.52 + bob, w * 0.6, h * 0.14);
      ctx.fillStyle = '#facc15';
      for (let hx = -w * 0.24; hx < w * 0.22; hx += 10 * scale) {
        ctx.fillRect(hx, -h * 0.5 + bob, 5 * scale, h * 0.1);
      }
      // Recessed helmet & blazing orange thermal visor
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 1.0 + bob],
          [w * 0.24, -h * 1.0 + bob],
          [w * 0.28, -h * 0.82 + bob],
          [-w * 0.24, -h * 0.82 + bob],
        ],
        dark,
        '#facc15',
        1.4
      );
      drawEyeGlow(ctx, w * 0.1, -h * 0.91 + bob, 5 * scale, isCharging ? '#fef08a' : '#f97316');
      // Oversized Plasma Incinerator Cannon
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.58 + bob);
      ctx.rotate(isCharging ? -0.22 : 0.06);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-4 * scale, -7 * scale, w * 0.68, 15 * scale);
      ctx.fillStyle = isCharging ? '#fef08a' : '#f97316';
      ctx.fillRect(w * 0.46, -4.5 * scale, w * 0.22, 9 * scale);
      ctx.restore();
      break;
    }

    case 'net_runner': {
      // SYNDICATE PHANTOM HACKER: Hooded cyber-criminal with neon visor & floating holo-keyboards!
      const coat = pick('#1e1b4b');
      const cyan = '#22d3ee';
      const mag = '#ec4899';
      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.84, stridePhase, isMoving, isAirborne, '#0f172a', '#1e293b', 4.6 * scale);
      drawFlowingCape(ctx, -w * 0.12, -h * 0.78 + bob, w * 0.86, h * 0.68, t * 1.3, '#0f172a', mag);
      // Sleek cyber-hooded trenchcoat torso
      roundedPoly(
        ctx,
        [
          [-w * 0.28, -h * 0.78 + bob],
          [w * 0.28, -h * 0.78 + bob],
          [w * 0.34, -h * 0.28 + bob],
          [-w * 0.32, -h * 0.28 + bob],
        ],
        coat,
        cyan,
        1.4
      );
      // Glowing cyber-hood + wide magenta holo-visor
      roundedPoly(
        ctx,
        [
          [-w * 0.3, -h * 0.8 + bob],
          [-w * 0.22, -h * 1.05 + bob],
          [w * 0.22, -h * 1.05 + bob],
          [w * 0.3, -h * 0.8 + bob],
        ],
        '#0f172a',
        mag,
        1.5
      );
      ctx.fillStyle = isCharging ? '#ffffff' : cyan;
      ctx.fillRect(-w * 0.12, -h * 0.93 + bob, w * 0.36, 4.5 * scale);
      // Floating holographic wrist-deck / data rings!
      const deckY = -h * 0.56 + bob + Math.sin(t * 7) * 4 * scale;
      ctx.fillStyle = isCharging ? 'rgba(236, 72, 153, 0.75)' : 'rgba(34, 211, 238, 0.62)';
      ctx.fillRect(w * 0.26, deckY - 5 * scale, w * 0.36, 10 * scale);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(w * 0.26, deckY - 5 * scale, w * 0.36, 10 * scale);
      break;
    }

    case 'bat': {
      const flap = Math.sin(t * (isCharging ? 28 : 16)) * h * 0.52;
      const membrane = pick('#4c2661');
      const fur = pick('#2b1838');
      drawBatWing(ctx, -w * 0.1, -h * 0.5, -1, w * 0.88, h * 0.82, flap, membrane, pick('#7e4b96'));
      drawBatWing(ctx, w * 0.1, -h * 0.5, 1, w * 0.88, h * 0.82, flap, membrane, pick('#7e4b96'));

      // Furry body + pointed bat ears + fangs
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.48, w * 0.28, h * 0.38, 0, 0, Math.PI * 2);
      ctx.fillStyle = fur;
      ctx.fill();
      ctx.strokeStyle = '#090b12';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Pointed ears
      roundedPoly(ctx, [[-w * 0.18, -h * 0.72], [-w * 0.24, -h * 1.05], [-w * 0.04, -h * 0.8]], fur);
      roundedPoly(ctx, [[w * 0.04, -h * 0.8], [w * 0.24, -h * 1.05], [w * 0.2, -h * 0.72]], fur);

      // Tiny white fangs
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(w * 0.04, -h * 0.36, 2 * scale, 4 * scale);
      ctx.fillRect(w * 0.14, -h * 0.36, 2 * scale, 4 * scale);
      drawEyeGlow(ctx, w * 0.12, -h * 0.58, 2.8 * scale, isCharging ? '#fde047' : '#ff334b');
      break;
    }

    case 'knight': {
      const steel = pick('#75849c');
      const darkSteel = pick('#343e52');
      const plume = pick('#c82333');
      drawFlowingCape(ctx, -w * 0.08, -h * 0.76 + bob, w * 0.92, h * 0.72, t, pick('#611420'), '#e5a93c');
      drawBipedLegs(ctx, -h * 0.36, w, stridePhase, isMoving, isAirborne, darkSteel, steel, 5.5 * scale);

      // Gothic Breastplate & Heraldic Tabard
      roundedPoly(
        ctx,
        [
          [-w * 0.4, -h * 0.76 + bob],
          [w * 0.4, -h * 0.76 + bob],
          [w * 0.32, -h * 0.32 + bob],
          [-w * 0.32, -h * 0.32 + bob],
        ],
        steel
      );
      ctx.fillStyle = pick('#8f1d2c');
      ctx.fillRect(-w * 0.16, -h * 0.68 + bob, w * 0.32, h * 0.38);
      ctx.fillStyle = '#e5a93c';
      ctx.fillRect(-w * 0.04, -h * 0.64 + bob, w * 0.08, h * 0.26);

      // Pauldron
      ctx.beginPath();
      ctx.arc(-w * 0.32, -h * 0.72 + bob, w * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = darkSteel;
      ctx.fill();
      ctx.strokeStyle = '#090b12';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Plumed Sallet Helm
      roundedPoly(
        ctx,
        [
          [-w * 0.28, -h * 1.0 + bob],
          [w * 0.26, -h * 1.0 + bob],
          [w * 0.36, -h * 0.84 + bob],
          [w * 0.22, -h * 0.74 + bob],
          [-w * 0.28, -h * 0.74 + bob],
        ],
        steel
      );
      // Sweeping crimson crest plume
      roundedPoly(
        ctx,
        [
          [-w * 0.05, -h * 1.0 + bob],
          [-w * 0.45, -h * 1.15 + bob],
          [-w * 0.6, -h * 0.96 + bob],
          [-w * 0.22, -h * 0.92 + bob],
        ],
        plume
      );
      // Glowing visor slit
      ctx.fillStyle = '#090b12';
      ctx.fillRect(w * 0.02, -h * 0.89 + bob, w * 0.28, 4 * scale);
      drawEyeGlow(ctx, w * 0.18, -h * 0.87 + bob, 2.2 * scale, enemy.alerted ? '#ff334b' : '#93c5fd');

      // Ornate Halberd Polearm (tilts forward when charging/lunging)
      ctx.save();
      ctx.translate(w * 0.22, -h * 0.58 + bob + windupLift * 0.5);
      ctx.rotate(isLunging ? 1.15 : isCharging ? -0.45 : 0.22);
      limb(ctx, 0, h * 0.45, 0, -h * 0.58, 3.6 * scale, '#6e4e37');
      // Axe-blade + spearhead
      roundedPoly(
        ctx,
        [
          [0, -h * 0.74],
          [w * 0.14, -h * 0.5],
          [w * 0.44, -h * 0.42],
          [w * 0.34, -h * 0.22],
          [0, -h * 0.28],
        ],
        pick('#e2e8f0')
      );
      ctx.restore();

      // Front Tower Shield (visibly raised when shieldActive is true!)
      if (enemy.shieldActive) {
        drawTowerShield(
          ctx,
          w * 0.42,
          -h * 0.5 + bob,
          w * 0.44,
          h * 0.46,
          darkSteel,
          '#cbd5e1',
          '#e5a93c',
          true
        );
      }
      break;
    }

    // =========================================================================
    // GOBLIN DARK FORTRESS — GROTESQUE SMALL CREATURES (9 DISTINCT CLASSES)
    // =========================================================================
    case 'goblin_grunt': {
      // Grotesque hunched Goblin Gnawer — warty mottled hide, hooked nose, snaggle-teeth & rusted shiv
      const skin = pick('#4d6b38');
      const skinDark = pick('#334725');
      const rag = pick('#2b1d17');
      drawBipedLegs(ctx, -h * 0.34, w, stridePhase * 1.35, isMoving, isAirborne, skinDark, '#1a1410', 3.4 * scale);

      // Hunched spine hump & tattered blood-stained rag tunic
      roundedPoly(ctx, [[-w * 0.48, -h * 0.66 + bob], [-w * 0.12, -h * 0.86 + bob], [w * 0.28, -h * 0.66 + bob], [w * 0.24, -h * 0.3], [-w * 0.34, -h * 0.3]], rag);
      // Exposed spine warts / bone nubs on hump
      ctx.fillStyle = '#a8a29e';
      ctx.fillRect(-w * 0.36, -h * 0.78 + bob, 3 * scale, 4 * scale);
      ctx.fillRect(-w * 0.24, -h * 0.83 + bob, 3 * scale, 4 * scale);
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(-w * 0.3, -h * 0.44 + bob, w * 0.56, 3.5 * scale);

      // Jagged notched bat-ear + gnarled forward-jutting skull + hooked goblin nose
      roundedPoly(ctx, [[-w * 0.16, -h * 0.82 + bob], [-w * 0.88, -h * 0.96 + bob], [-w * 0.54, -h * 0.78 + bob], [-w * 0.74, -h * 0.72 + bob], [-w * 0.14, -h * 0.68 + bob]], skinDark);
      roundedPoly(ctx, [[-w * 0.22, -h * 0.94 + bob], [w * 0.28, -h * 0.92 + bob], [w * 0.56, -h * 0.78 + bob], [w * 0.32, -h * 0.64 + bob], [-w * 0.2, -h * 0.64 + bob]], skin);
      // Warty brow + jagged snaggle-teeth grin
      ctx.fillStyle = '#18181b';
      ctx.fillRect(w * 0.04, -h * 0.72 + bob, w * 0.3, 4.5 * scale);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(w * 0.08, -h * 0.73 + bob, 2.2 * scale, 3.2 * scale);
      ctx.fillRect(w * 0.18, -h * 0.71 + bob, 2.2 * scale, 3.6 * scale);
      ctx.fillRect(w * 0.27, -h * 0.73 + bob, 2.2 * scale, 3 * scale);
      drawEyeGlow(ctx, w * 0.18, -h * 0.85 + bob, 2.5 * scale, isCharging ? '#ff1e42' : '#facc15');

      // Spindly clawed arm + notched blood-rusted cleaver-shiv
      const armY = -h * 0.48 + bob + windupLift * 0.55;
      limb(ctx, w * 0.08, -h * 0.56 + bob, w * 0.42, armY, 3 * scale, skin);
      roundedPoly(ctx, [[w * 0.4, armY - 5 * scale], [w * 1.04, armY - 2 * scale], [w * 0.86, armY + 5 * scale], [w * 0.4, armY + 4 * scale]], pick('#94a3b8'), '#450a0a', 1);
      break;
    }

    case 'goblin_skulker': {
      // Feral Skulker — grotesque quadruped knuckle-crawling tunnel-goblin with bone dorsal spines & gaping claws!
      const skin = pick('#5a6b47');
      const skinDark = pick('#36422b');
      const skitter = isMoving || isLunging ? Math.sin(t * 20) : 0;

      // 4 spindly clawed limbs scuttling low to the ground
      limb(ctx, -w * 0.36, -h * 0.44, -w * 0.48 - skitter * 7 * scale, 0, 3.2 * scale, skinDark);
      limb(ctx, -w * 0.22, -h * 0.46, -w * 0.16 + skitter * 7 * scale, 0, 3 * scale, skin);
      limb(ctx, w * 0.22, -h * 0.46, w * 0.42 + skitter * 8 * scale, 0, 3.2 * scale, skin);
      limb(ctx, w * 0.12, -h * 0.44, w * 0.14 - skitter * 6 * scale, 0, 2.8 * scale, skinDark);

      // Arched bony hunched torso + serrated spine ridge
      roundedPoly(ctx, [[-w * 0.48, -h * 0.38 + bob], [-w * 0.24, -h * 0.86 + bob], [w * 0.18, -h * 0.78 + bob], [w * 0.34, -h * 0.42 + bob], [-w * 0.36, -h * 0.28 + bob]], skin);
      ctx.fillStyle = '#d6d3d1';
      for (let sp = -2; sp <= 1; sp++) {
        const sx = sp * w * 0.15;
        const sy = -h * 0.78 - (1 - Math.abs(sp + 0.5) * 0.35) * h * 0.12 + bob;
        roundedPoly(ctx, [[sx - 2 * scale, sy + 6 * scale], [sx, sy - 6 * scale], [sx + 3 * scale, sy + 6 * scale]], '#d6d3d1');
      }

      // Swept-back bat-ears + elongated feral snout + blood-red bulging eyes + needle fangs
      roundedPoly(ctx, [[w * 0.06, -h * 0.74 + bob], [-w * 0.56, -h * 1.06 + bob], [w * 0.12, -h * 0.6 + bob]], skinDark);
      roundedPoly(ctx, [[w * 0.06, -h * 0.78 + bob], [w * 0.66, -h * 0.64 + bob], [w * 0.58, -h * 0.38 + bob], [w * 0.08, -h * 0.46 + bob]], skin);
      ctx.fillStyle = '#09090b';
      ctx.fillRect(w * 0.28, -h * 0.54 + bob, w * 0.32, 4.5 * scale);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(w * 0.34, -h * 0.55 + bob, 2 * scale, 4 * scale);
      ctx.fillRect(w * 0.46, -h * 0.55 + bob, 2 * scale, 4.2 * scale);
      drawEyeGlow(ctx, w * 0.32, -h * 0.68 + bob, 3 * scale, '#ff1e42');
      break;
    }

    case 'goblin_archer': {
      // Grotesque hunched Goblin Stalker in damp tattered shroud with bone-rib recurve bow
      const skin = pick('#456134');
      const cloak = pick('#1c241d');
      drawBipedLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, '#201a15', '#120f0c', 3.4 * scale);

      // Bone-quiver bristling with venom-dipped shafts
      roundedPoly(ctx, [[-w * 0.56, -h * 0.84 + bob], [-w * 0.3, -h * 0.82 + bob], [-w * 0.22, -h * 0.4 + bob], [-w * 0.46, -h * 0.42 + bob]], '#3f2718');
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(-w * 0.54, -h * 0.94 + bob, 4 * scale, 6 * scale);
      ctx.fillRect(-w * 0.44, -h * 0.96 + bob, 4 * scale, 6 * scale);

      // Hunched tattered cowl & ragged cloak
      roundedPoly(ctx, [[-w * 0.4, -h * 0.72 + bob], [w * 0.3, -h * 0.72 + bob], [w * 0.38, -h * 0.24], [0, -h * 0.34], [-w * 0.42, -h * 0.24]], cloak);
      roundedPoly(ctx, [[-w * 0.42, -h * 0.98 + bob], [w * 0.28, -h * 0.96 + bob], [w * 0.36, -h * 0.7 + bob], [-w * 0.38, -h * 0.68 + bob]], cloak);
      // Protruding crooked snout & warty ears poking through torn hood
      roundedPoly(ctx, [[-w * 0.28, -h * 0.84 + bob], [-w * 0.78, -h * 0.94 + bob], [-w * 0.24, -h * 0.72 + bob]], skin);
      roundedPoly(ctx, [[-w * 0.04, -h * 0.9 + bob], [w * 0.5, -h * 0.8 + bob], [w * 0.28, -h * 0.68 + bob], [-w * 0.04, -h * 0.7 + bob]], skin);
      drawEyeGlow(ctx, w * 0.16, -h * 0.84 + bob, 2.6 * scale, isCharging ? '#bef264' : '#facc15');

      // Crooked Bone-Rib Bow
      const pull = isCharging ? chargeProg * 9 * scale : 2 * scale;
      ctx.strokeStyle = '#d6d3d1';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.arc(w * 0.24, -h * 0.56 + bob, h * 0.3, -Math.PI * 0.46, Math.PI * 0.46);
      ctx.stroke();
      ctx.strokeStyle = '#a8a29e';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(w * 0.24, -h * 0.84 + bob);
      ctx.lineTo(w * 0.22 - pull, -h * 0.56 + bob);
      ctx.lineTo(w * 0.24, -h * 0.28 + bob);
      ctx.stroke();
      ctx.fillStyle = isCharging ? '#a3e635' : '#e2e8f0';
      ctx.fillRect(w * 0.18 - pull, -h * 0.58 + bob, w * 0.68, 2.5 * scale);
      break;
    }

    case 'goblin_hornblower': {
      // Grotesque Goblin Horn-Caller: hunched warty fiend in blood-stained rags & spiked iron cap blowing a twisted skull-belled bone horn!
      const skin = pick('#516e32');
      drawFlowingCape(ctx, -w * 0.1, -h * 0.74 + bob, w * 0.88, h * 0.54, t, pick('#6b1116'), '#b45309');
      drawBipedLegs(ctx, -h * 0.34, w, stridePhase * 1.2, isMoving, isAirborne, '#2b1d14', '#140f0c', 3.4 * scale);

      // Hunched torso with crossed bone-talismans
      roundedPoly(ctx, [[-w * 0.4, -h * 0.7 + bob], [w * 0.3, -h * 0.68 + bob], [w * 0.26, -h * 0.3], [-w * 0.34, -h * 0.3]], pick('#2d160c'));
      ctx.strokeStyle = '#a8a29e';
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.3, -h * 0.64 + bob);
      ctx.lineTo(w * 0.22, -h * 0.34 + bob);
      ctx.stroke();

      // Long ragged ear + hooked grotesque snout + rusted spiked skullcap
      roundedPoly(ctx, [[-w * 0.2, -h * 0.84 + bob], [-w * 0.88, -h * 1.0 + bob], [-w * 0.14, -h * 0.72 + bob]], '#374c22');
      roundedPoly(ctx, [[-w * 0.26, -h * 0.96 + bob], [w * 0.28, -h * 0.94 + bob], [w * 0.48, -h * 0.8 + bob], [w * 0.3, -h * 0.66 + bob], [-w * 0.24, -h * 0.68 + bob]], skin);
      roundedPoly(ctx, [[-w * 0.32, -h * 0.94 + bob], [w * 0.32, -h * 0.94 + bob], [w * 0.22, -h * 1.08 + bob], [-w * 0.24, -h * 1.08 + bob]], '#334155');
      roundedPoly(ctx, [[-w * 0.04, -h * 1.08 + bob], [0, -h * 1.26 + bob], [w * 0.08, -h * 1.08 + bob]], '#cbd5e1');
      drawEyeGlow(ctx, w * 0.16, -h * 0.85 + bob, 2.7 * scale, isCharging ? '#fef08a' : '#ff334b');

      // Large Curved Bone & Blood-Brass War-Horn
      const hornTilt = isCharging ? -0.45 - chargeProg * 0.24 : 0.12;
      ctx.save();
      ctx.translate(w * 0.24, -h * 0.75 + bob);
      ctx.rotate(hornTilt);
      ctx.fillStyle = '#e7e5e4';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(w * 0.46, -h * 0.08, w * 0.9, -h * 0.3);
      ctx.lineTo(w * 1.0, -h * 0.06);
      ctx.quadraticCurveTo(w * 0.5, h * 0.08, 0, h * 0.06);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.ellipse(w * 0.95, -h * 0.18, 5 * scale, 11 * scale, -0.35, 0, Math.PI * 2);
      ctx.fill();

      if (isCharging) {
        const wavePulse = (t * 4.8) % 1;
        for (let r = 0; r < 2; r++) {
          const prog = (wavePulse + r * 0.5) % 1;
          ctx.strokeStyle = `rgba(251, 146, 60, ${(1 - prog) * 0.92})`;
          ctx.lineWidth = 2.8 * scale;
          ctx.beginPath();
          ctx.arc(w * 0.98, -h * 0.18, (8 + prog * 36) * scale, -0.9, 0.9);
          ctx.stroke();
        }
      }
      ctx.restore();
      break;
    }

    case 'goblin_bomber': {
      // Grotesque scorched Sapper goblin with welded cracked brass goggles & chained powder keg
      const skin = pick('#536b38');
      drawBipedLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, '#291c15', '#140f0c', 3.6 * scale);

      // Chained iron-hooped powder keg on hunched back
      roundedPoly(ctx, [[-w * 0.68, -h * 0.8 + bob], [-w * 0.24, -h * 0.8 + bob], [-w * 0.24, -h * 0.34 + bob], [-w * 0.68, -h * 0.34 + bob]], '#451a03');
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-w * 0.68, -h * 0.62 + bob, w * 0.44, 4.5 * scale);

      roundedPoly(ctx, [[-w * 0.36, -h * 0.68 + bob], [w * 0.32, -h * 0.68 + bob], [w * 0.3, -h * 0.3], [-w * 0.32, -h * 0.3]], '#261c17');
      roundedPoly(ctx, [[-w * 0.26, -h * 0.96 + bob], [w * 0.28, -h * 0.94 + bob], [w * 0.46, -h * 0.8 + bob], [w * 0.32, -h * 0.66 + bob], [-w * 0.26, -h * 0.68 + bob]], skin);
      // Maniacal jagged grin + cracked goggles
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(w * 0.08, -h * 0.72 + bob, 2.2 * scale, 3 * scale);
      ctx.fillRect(w * 0.2, -h * 0.72 + bob, 2.2 * scale, 3.4 * scale);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(-w * 0.04, -h * 0.9 + bob, w * 0.36, h * 0.14);
      ctx.fillStyle = isCharging ? '#fef08a' : '#f97316';
      ctx.beginPath();
      ctx.arc(w * 0.18, -h * 0.83 + bob, 4.4 * scale, 0, Math.PI * 2);
      ctx.fill();

      const bombY = isCharging ? -h * 1.18 + bob : -h * 0.74 + bob;
      limb(ctx, w * 0.12, -h * 0.58 + bob, w * 0.3, bombY + 6 * scale, 3.2 * scale, skin);
      ctx.beginPath();
      ctx.arc(w * 0.32, bombY, 7.5 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#18181b';
      ctx.fill();
      ctx.strokeStyle = '#52525b';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.35, bombY - 9 * scale, (isCharging ? 4.8 : 3.2) * scale, '#f97316');
      break;
    }

    case 'goblin_jailer': {
      // Goblin Jailer — grotesque hunched prison-warden in barred iron cage-mask with rattling keys & spiked shackle-flail!
      const skin = pick('#415435');
      const iron = pick('#334155');
      drawBipedLegs(ctx, -h * 0.34, w, stridePhase * 0.9, isMoving, isAirborne, '#1f1c18', '#0f172a', 5 * scale);

      // Hunched tattered jailer coat + belt with iron key-ring
      roundedPoly(ctx, [[-w * 0.46, -h * 0.78 + bob], [w * 0.42, -h * 0.74 + bob], [w * 0.36, -h * 0.28], [-w * 0.42, -h * 0.28]], pick('#272220'));
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-w * 0.4, -h * 0.44 + bob, w * 0.78, 5 * scale);
      // Rattling iron key-ring at hip
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.8 * scale;
      ctx.beginPath();
      ctx.arc(-w * 0.16, -h * 0.38 + bob, 5 * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-w * 0.18, -h * 0.33 + bob, 2.5 * scale, 7 * scale);
      ctx.fillRect(-w * 0.13, -h * 0.33 + bob, 2.5 * scale, 5.5 * scale);

      // Barred Iron Torture-Mask over grotesque head
      roundedPoly(ctx, [[-w * 0.32, -h * 1.02 + bob], [w * 0.34, -h * 1.0 + bob], [w * 0.36, -h * 0.7 + bob], [-w * 0.3, -h * 0.72 + bob]], iron, '#0f172a', 1.4);
      ctx.strokeStyle = '#090b12';
      ctx.lineWidth = 1.8 * scale;
      for (let b = -1; b <= 1; b++) {
        ctx.beginPath();
        ctx.moveTo(w * (0.04 + b * 0.11), -h * 0.98 + bob);
        ctx.lineTo(w * (0.04 + b * 0.11), -h * 0.72 + bob);
        ctx.stroke();
      }
      // Sickly glowing eyes behind iron bars
      drawEyeGlow(ctx, w * 0.14, -h * 0.87 + bob, 3 * scale, isCharging ? '#ff1e42' : '#84cc16');

      // Spiked Iron Manacle-Flail & Hooked Chain
      const swing = isCharging ? -h * 0.22 : isSwinging ? h * 0.14 : Math.sin(t * 4.5) * 4 * scale;
      limb(ctx, w * 0.18, -h * 0.56 + bob, w * 0.48, -h * 0.52 + bob + swing, 4.5 * scale, skin);
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.48, -h * 0.52 + bob + swing);
      ctx.lineTo(w * 0.82, -h * 0.34 + bob + swing * 1.3);
      ctx.stroke();
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(w * 0.85, -h * 0.32 + bob + swing * 1.3, 8 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      break;
    }

    case 'goblin_shaman': {
      // Grotesque floating Goblin Hexer with bone-stitched shreds & cracked horned beast-skull
      const hover = Math.sin(t * 4.5) * 5 * scale;
      const robe = pick('#122922');
      for (let i = 0; i < 2; i++) {
        const a = t * 3.5 + i * Math.PI;
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.arc(Math.cos(a) * w * 0.64, -h * 0.55 + hover + Math.sin(a) * 8 * scale, 3.2 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      roundedPoly(
        ctx,
        [
          [-w * 0.4, -h * 0.74 + hover],
          [w * 0.36, -h * 0.74 + hover],
          [w * 0.5, -h * 0.04 + hover],
          [0, -h * 0.2 + hover],
          [-w * 0.54, -h * 0.04 + hover],
        ],
        robe
      );
      // Cracked Beast-Skull Mask + twisted horns
      roundedPoly(ctx, [[-w * 0.28, -h * 1.0 + hover], [w * 0.3, -h * 1.0 + hover], [w * 0.36, -h * 0.68 + hover], [-w * 0.26, -h * 0.7 + hover]], pick('#d6d3d1'));
      limb(ctx, -w * 0.22, -h * 0.98 + hover, -w * 0.48, -h * 1.24 + hover, 3.2 * scale, '#78716c');
      limb(ctx, w * 0.22, -h * 0.98 + hover, w * 0.44, -h * 1.22 + hover, 3.2 * scale, '#78716c');
      drawEyeGlow(ctx, w * 0.14, -h * 0.85 + hover, 3.2 * scale, '#22c55e');

      limb(ctx, w * 0.38, -h * 0.08 + hover, w * 0.44, -h * 0.96 + hover + windupLift * 0.4, 3.4 * scale, '#785a46');
      drawEyeGlow(ctx, w * 0.44, -h * 0.98 + hover + windupLift * 0.4, (isCharging ? 8 : 5.2) * scale, '#4ade80');
      break;
    }

    case 'goblin_acolyte': {
      // Maw Acolyte — eerie Old God ritualist goblin in blood-hemmed black cowl, 3-eyed bone mask & swinging crimson censer!
      const hover = Math.sin(t * 4.2 + 1) * 5.5 * scale;
      const cowl = pick('#180d14');

      // Orbiting eldritch blood-sigil motes
      for (let i = 0; i < 2; i++) {
        const a = t * 3.8 + i * Math.PI;
        drawEyeGlow(ctx, Math.cos(a) * w * 0.68, -h * 0.54 + hover + Math.sin(a) * 9 * scale, 3 * scale, '#ff1e42');
      }

      // Tattered black-and-crimson ritual vestments
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.76 + hover],
          [w * 0.36, -h * 0.76 + hover],
          [w * 0.52, -h * 0.04 + hover],
          [w * 0.14, -h * 0.18 + hover],
          [-w * 0.16, -h * 0.06 + hover],
          [-w * 0.54, -h * 0.08 + hover],
        ],
        cowl,
        '#7f1d1d',
        1.4
      );
      // Pointed crooked ritual hood + pale stitched bone mask with 3 glowing crimson eyes!
      roundedPoly(ctx, [[-w * 0.34, -h * 0.98 + hover], [-w * 0.12, -h * 1.24 + hover], [w * 0.32, -h * 0.96 + hover], [w * 0.34, -h * 0.7 + hover], [-w * 0.32, -h * 0.72 + hover]], cowl);
      roundedPoly(ctx, [[-w * 0.12, -h * 0.94 + hover], [w * 0.3, -h * 0.92 + hover], [w * 0.32, -h * 0.7 + hover], [-w * 0.1, -h * 0.72 + hover]], '#e7e5e4');
      drawEyeGlow(ctx, w * 0.06, -h * 0.84 + hover, 2.2 * scale, '#ff1e42');
      drawEyeGlow(ctx, w * 0.22, -h * 0.84 + hover, 2.2 * scale, '#ff1e42');
      drawEyeGlow(ctx, w * 0.14, -h * 0.9 + hover, 2 * scale, '#fbbf24');

      // Swinging Chained Blood-Censer
      const sway = Math.sin(t * 5.2) * 8 * scale;
      limb(ctx, w * 0.16, -h * 0.56 + hover, w * 0.52, -h * 0.62 + hover + windupLift * 0.35, 3 * scale, '#455a34');
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.6 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.52, -h * 0.62 + hover + windupLift * 0.35);
      ctx.lineTo(w * 0.54 + sway, -h * 0.36 + hover + windupLift * 0.35);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.54 + sway, -h * 0.32 + hover + windupLift * 0.35, (isCharging ? 7.5 : 4.5) * scale, '#ff1e42');
      break;
    }

    case 'goblin_brute': {
      // Grotesque hunched Hobgoblin Flayer — bloated scarred brute with stitched iron plate & notched butcher-maul
      const skin = pick('#3c572b');
      const iron = pick('#334155');
      drawBipedLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, '#2b1e16', iron, 7 * scale);

      roundedPoly(ctx, [[-w * 0.52, -h * 0.82 + bob], [w * 0.48, -h * 0.78 + bob], [w * 0.36, -h * 0.3], [-w * 0.42, -h * 0.3]], skin);
      // Crimson ritual scar slashes across chest
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.24, -h * 0.66 + bob);
      ctx.lineTo(w * 0.22, -h * 0.42 + bob);
      ctx.stroke();
      roundedPoly(ctx, [[-w * 0.58, -h * 0.88 + bob], [-w * 0.12, -h * 0.84 + bob], [-w * 0.18, -h * 0.6 + bob], [-w * 0.56, -h * 0.64 + bob]], iron);
      roundedPoly(ctx, [[-w * 0.46, -h * 0.88 + bob], [-w * 0.54, -h * 1.04 + bob], [-w * 0.34, -h * 0.88 + bob]], '#d6d3d1');

      // Grotesque tusked head + notched ears
      roundedPoly(ctx, [[-w * 0.24, -h * 0.98 + bob], [w * 0.32, -h * 0.96 + bob], [w * 0.38, -h * 0.72 + bob], [-w * 0.22, -h * 0.72 + bob]], skin);
      roundedPoly(ctx, [[w * 0.16, -h * 0.74 + bob], [w * 0.28, -h * 0.88 + bob], [w * 0.28, -h * 0.72 + bob]], '#fef3c7');
      roundedPoly(ctx, [[w * 0.04, -h * 0.74 + bob], [w * 0.12, -h * 0.84 + bob], [w * 0.14, -h * 0.72 + bob]], '#fef3c7');
      drawEyeGlow(ctx, w * 0.18, -h * 0.88 + bob, 3.2 * scale, '#ff1e42');

      const clubLift = isCharging ? -h * 0.26 : isSwinging ? h * 0.16 : 0;
      limb(ctx, w * 0.26, -h * 0.54 + bob, w * 0.44, -h * 0.64 + bob + clubLift, 6.5 * scale, skin);
      roundedPoly(
        ctx,
        [
          [w * 0.36, -h * 0.32 + bob + clubLift],
          [w * 0.52, -h * 0.32 + bob + clubLift],
          [w * 0.66, -h * 0.98 + bob + clubLift],
          [w * 0.28, -h * 0.98 + bob + clubLift],
        ],
        '#473020',
        '#7f1d1d',
        1.4
      );
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(w * 0.3, -h * 0.92 + bob + clubLift, w * 0.34, 4.5 * scale);
      ctx.fillRect(w * 0.34, -h * 0.76 + bob + clubLift, w * 0.28, 4.5 * scale);
      break;
    }

    // =========================================================================
    // WEEPING NECROPOLIS & BRIMSTONE — REGULAR ENEMIES
    // =========================================================================
    case 'grave_hound': {
      // Quadruped Skeletal-Pelt Crypt Hound with 4-leg gallop cycle!
      const fur = pick('#2b343b');
      const bone = pick('#e2ded5');
      const gallop = isMoving || isLunging ? Math.sin(t * 18) : 0;

      // 4 articulated hound legs
      limb(ctx, -w * 0.34, -h * 0.48, -w * 0.44 - gallop * 8 * scale, 0, 4.2 * scale, fur);
      limb(ctx, -w * 0.24, -h * 0.48, -w * 0.22 + gallop * 8 * scale, 0, 4 * scale, '#1c2329');
      limb(ctx, w * 0.22, -h * 0.48, w * 0.36 + gallop * 9 * scale, 0, 4.2 * scale, fur);
      limb(ctx, w * 0.14, -h * 0.48, w * 0.12 - gallop * 7 * scale, 0, 4 * scale, '#1c2329');

      // Tail whip
      limb(ctx, -w * 0.44, -h * 0.64, -w * 0.68, -h * 0.82 + Math.sin(t * 10) * 5 * scale, 3 * scale, bone);

      // Lean body + exposed ribs
      roundedPoly(
        ctx,
        [
          [-w * 0.48, -h * 0.7 + bob * 0.4],
          [w * 0.32, -h * 0.76 + bob * 0.4],
          [w * 0.34, -h * 0.4 + bob * 0.4],
          [-w * 0.44, -h * 0.42 + bob * 0.4],
        ],
        fur
      );
      ctx.fillStyle = bone;
      for (let r = 0; r < 3; r++) {
        ctx.fillRect(-w * 0.26 + r * w * 0.14, -h * 0.64 + bob * 0.4, 3 * scale, h * 0.2);
      }

      // Snarling Bone Skull Muzzle + Spectral Teal Mane
      roundedPoly(ctx, [[w * 0.14, -h * 0.96 + bob * 0.3], [w * 0.62, -h * 0.84 + bob * 0.3], [w * 0.56, -h * 0.58 + bob * 0.3], [w * 0.16, -h * 0.62 + bob * 0.3]], bone);
      // Spectral mane spikes
      roundedPoly(ctx, [[w * 0.04, -h * 0.74], [w * 0.14, -h * 1.12], [w * 0.28, -h * 0.88]], '#2dd4bf');
      drawEyeGlow(ctx, w * 0.36, -h * 0.82 + bob * 0.3, 2.8 * scale, isCharging ? '#ff334b' : '#2dd4bf');
      break;
    }

    case 'wraith': {
      const hover = Math.sin(t * 4.5) * 6 * scale;
      ctx.save();
      ctx.globalAlpha *= isCharging ? 0.96 : 0.78;
      // Trailing ectoplasmic wisps
      roundedPoly(
        ctx,
        [
          [-w * 0.38, -h * 0.82 + hover],
          [w * 0.34, -h * 0.82 + hover],
          [w * 0.48, -h * 0.04 + hover],
          [w * 0.14, -h * 0.2 + hover + Math.sin(t * 8) * 4 * scale],
          [-w * 0.16, -h * 0.04 + hover],
          [-w * 0.52, -h * 0.18 + hover],
        ],
        pick('#163b4d')
      );
      // Hood & Shadow Void
      roundedPoly(ctx, [[-w * 0.3, -h * 1.02 + hover], [w * 0.28, -h * 1.0 + hover], [w * 0.34, -h * 0.72 + hover], [-w * 0.32, -h * 0.72 + hover]], '#0a1622');
      drawEyeGlow(ctx, w * 0.12, -h * 0.86 + hover, 3.2 * scale, '#5eead4');
      // Clawing spectral hands
      limb(ctx, w * 0.1, -h * 0.64 + hover, w * 0.52, -h * 0.58 + hover + windupLift * 0.4, 3.5 * scale, '#5eead4', '#0e2c3a');
      ctx.restore();
      break;
    }

    case 'gargoyle': {
      const hover = Math.sin(t * 4.8) * 5 * scale;
      const flap = Math.sin(t * 13) * 12 * scale;
      const stone = pick('#57606f');
      const darkStone = pick('#333b48');
      drawBatWing(ctx, -w * 0.08, -h * 0.56 + hover, -1, w * 0.85, h * 0.66, flap, darkStone, '#747d8c');
      drawBatWing(ctx, w * 0.08, -h * 0.56 + hover, 1, w * 0.85, h * 0.66, flap, darkStone, '#747d8c');

      roundedPoly(ctx, [[-w * 0.3, -h * 0.82 + hover], [w * 0.3, -h * 0.82 + hover], [w * 0.24, -h * 0.18 + hover], [-w * 0.24, -h * 0.18 + hover]], stone);
      // Glowing amber rune on chest
      ctx.fillStyle = isCharging ? '#fef08a' : '#f59e0b';
      ctx.fillRect(-w * 0.08, -h * 0.64 + hover, w * 0.16, h * 0.16);
      // Curled stone horns
      roundedPoly(ctx, [[-w * 0.22, -h * 0.82 + hover], [-w * 0.42, -h * 1.06 + hover], [-w * 0.1, -h * 0.88 + hover]], '#94a3b8');
      roundedPoly(ctx, [[w * 0.1, -h * 0.88 + hover], [w * 0.42, -h * 1.06 + hover], [w * 0.22, -h * 0.82 + hover]], '#94a3b8');
      drawEyeGlow(ctx, w * 0.12, -h * 0.72 + hover, 3 * scale, '#facc15');
      break;
    }

    case 'acolyte': {
      const robe = pick('#183633');
      drawBipedLegs(ctx, -h * 0.26, w, stridePhase, isMoving, isAirborne, '#0f201e', '#0a1413', 4 * scale);
      roundedPoly(ctx, [[-w * 0.36, -h * 0.74 + bob], [w * 0.34, -h * 0.74 + bob], [w * 0.44, -h * 0.04], [-w * 0.42, -h * 0.04]], robe);
      // Teal ritual stole
      ctx.fillStyle = '#2dd4bf';
      ctx.fillRect(-w * 0.08, -h * 0.72 + bob, w * 0.16, h * 0.56);
      // Pointed cultist hood + bone mask
      roundedPoly(ctx, [[-w * 0.28, -h * 0.74 + bob], [0, -h * 1.1 + bob], [w * 0.3, -h * 0.74 + bob]], '#0e1f1d');
      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(0, -h * 0.92 + bob, w * 0.24, h * 0.16);
      drawEyeGlow(ctx, w * 0.14, -h * 0.86 + bob, 2.6 * scale, '#2dd4bf');

      // Swinging Soul-Lantern Staff
      limb(ctx, w * 0.34, -h * 0.06, w * 0.36, -h * 0.92 + bob + windupLift * 0.4, 3.2 * scale, '#78716c');
      const sway = Math.sin(t * 5) * 4 * scale;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(w * 0.36, -h * 0.9 + bob + windupLift * 0.4);
      ctx.lineTo(w * 0.54 + sway, -h * 0.76 + bob + windupLift * 0.4);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.54 + sway, -h * 0.74 + bob + windupLift * 0.4, (isCharging ? 6.5 : 4.5) * scale, '#2dd4bf');
      break;
    }

    case 'ember_imp': {
      const hover = Math.sin(t * 7) * 5 * scale;
      const flap = Math.sin(t * 18) * 11 * scale;
      drawBatWing(ctx, -w * 0.08, -h * 0.52 + hover, -1, w * 0.8, h * 0.72, flap, pick('#9a3412'), '#fb923c');
      drawBatWing(ctx, w * 0.08, -h * 0.52 + hover, 1, w * 0.8, h * 0.72, flap, pick('#9a3412'), '#fb923c');
      // Barbed demon tail
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.16, -h * 0.24 + hover);
      ctx.quadraticCurveTo(-w * 0.6, -h * 0.08 + hover, -w * 0.45, -h * 0.36 + hover + Math.sin(t * 9) * 5);
      ctx.stroke();

      roundedPoly(ctx, [[-w * 0.28, -h * 0.82 + hover], [w * 0.28, -h * 0.82 + hover], [w * 0.24, -h * 0.2 + hover], [-w * 0.24, -h * 0.2 + hover]], pick('#dc2626'));
      // Glowing lava belly
      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.ellipse(w * 0.04, -h * 0.44 + hover, w * 0.16, h * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      // Demon horns
      roundedPoly(ctx, [[-w * 0.18, -h * 0.82 + hover], [-w * 0.32, -h * 1.06 + hover], [-w * 0.04, -h * 0.84 + hover]], '#291518');
      roundedPoly(ctx, [[w * 0.04, -h * 0.84 + hover], [w * 0.32, -h * 1.06 + hover], [w * 0.18, -h * 0.82 + hover]], '#291518');
      drawEyeGlow(ctx, w * 0.12, -h * 0.68 + hover, 3 * scale, '#fef08a');
      break;
    }

    case 'obsidian_guard': {
      const basalt = pick('#231b21');
      const lava = '#f97316';
      drawBipedLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, basalt, '#140e12', 6 * scale);
      roundedPoly(ctx, [[-w * 0.44, -h * 0.78 + bob], [w * 0.44, -h * 0.78 + bob], [w * 0.36, -h * 0.3], [-w * 0.36, -h * 0.3]], basalt);
      // Glowing volcanic fissure veins
      ctx.strokeStyle = lava;
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.26, -h * 0.68 + bob);
      ctx.lineTo(0, -h * 0.56 + bob);
      ctx.lineTo(w * 0.24, -h * 0.66 + bob);
      ctx.moveTo(0, -h * 0.56 + bob);
      ctx.lineTo(0, -h * 0.36 + bob);
      ctx.stroke();

      // Crowned Basalt Helm
      roundedPoly(ctx, [[-w * 0.3, -h * 1.02 + bob], [w * 0.3, -h * 1.02 + bob], [w * 0.34, -h * 0.76 + bob], [-w * 0.3, -h * 0.76 + bob]], basalt);
      drawEyeGlow(ctx, w * 0.14, -h * 0.89 + bob, 3.2 * scale, '#f97316');

      // Blazing Volcanic Greatsword
      ctx.save();
      ctx.translate(w * 0.24, -h * 0.56 + bob + windupLift * 0.5);
      ctx.rotate(isLunging ? 1.1 : isCharging ? -0.55 : 0.18);
      roundedPoly(ctx, [[-3 * scale, 10 * scale], [3 * scale, 10 * scale], [5 * scale, -h * 0.58], [0, -h * 0.68], [-5 * scale, -h * 0.58]], pick('#fb923c'), '#7c2d12', 1.6);
      ctx.restore();

      if (enemy.shieldActive) {
        drawTowerShield(ctx, w * 0.44, -h * 0.5 + bob, w * 0.44, h * 0.48, basalt, '#f97316', '#fef08a', true);
      }
      break;
    }

    // =========================================================================
    // NOCTURNE CASTLE — 5 UNIQUE BOSSES
    // =========================================================================
    case 'boss_vampire_duelist': {
      // Baron Bloodfang — Aristocratic Opera-Cape Fencing Vampire
      drawFlowingCape(ctx, -w * 0.06, -h * 0.82 + bob, w * 1.15, h * 0.82, t * 1.2, pick('#5c0f24'), '#e5a93c');
      drawBipedLegs(ctx, -h * 0.38, w, stridePhase, isMoving, isAirborne, '#1b1624', '#0f0c14', 5.2 * scale);

      // Tailored Gothic Coat + High Crimson Opera Collar
      roundedPoly(ctx, [[-w * 0.32, -h * 0.76 + bob], [w * 0.32, -h * 0.76 + bob], [w * 0.26, -h * 0.34], [-w * 0.28, -h * 0.34]], pick('#1d1828'));
      roundedPoly(ctx, [[-w * 0.34, -h * 0.76 + bob], [-w * 0.48, -h * 1.02 + bob], [-w * 0.16, -h * 0.82 + bob]], pick('#7f122d'));
      ctx.fillStyle = '#e5a93c';
      ctx.fillRect(-w * 0.26, -h * 0.54 + bob, w * 0.52, 4 * scale);

      // Pale Noble Head + Swept Silver Hair
      roundedPoly(ctx, [[-w * 0.22, -h * 0.98 + bob], [w * 0.24, -h * 0.98 + bob], [w * 0.26, -h * 0.76 + bob], [-w * 0.2, -h * 0.76 + bob]], pick('#ebe4dc'));
      roundedPoly(ctx, [[-w * 0.3, -h * 0.94 + bob], [-w * 0.08, -h * 1.08 + bob], [w * 0.28, -h * 1.0 + bob], [-w * 0.24, -h * 0.86 + bob]], '#cbd5e1');
      drawEyeGlow(ctx, w * 0.12, -h * 0.88 + bob, 3.2 * scale, '#ff334b');

      // Baroque Crimson Rapier Thrust
      const thrustX = isLunging ? w * 1.25 : isCharging ? w * 0.55 : w * 0.95;
      const thrustY = -h * 0.58 + bob + (isCharging ? -6 * scale : 0);
      limb(ctx, w * 0.14, -h * 0.64 + bob, w * 0.36, thrustY, 4.5 * scale, '#1d1828');
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.34, thrustY);
      ctx.lineTo(thrustX, thrustY);
      ctx.stroke();
      ctx.strokeStyle = '#fff1f2';
      ctx.lineWidth = 1.4 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.38, thrustY);
      ctx.lineTo(thrustX, thrustY);
      ctx.stroke();
      // Gold basket hilt
      ctx.fillStyle = '#e5a93c';
      ctx.beginPath();
      ctx.arc(w * 0.36, thrustY, 6 * scale, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'boss_colossus': {
      // Clockwork Colossus — Brass & Iron Automaton with Spinning Chest Gears!
      const iron = pick('#505b70');
      const dark = pick('#242936');
      const brass = pick('#d99b38');
      drawBipedLegs(ctx, -h * 0.32, w, stridePhase * 0.8, isMoving, isAirborne, dark, iron, 9.5 * scale);

      // Colossal Boiler-Plate Chest
      roundedPoly(ctx, [[-w * 0.52, -h * 0.82 + bob], [w * 0.52, -h * 0.82 + bob], [w * 0.44, -h * 0.28], [-w * 0.44, -h * 0.28]], iron);
      // Heavy Pauldrons with Steam Chimneys
      roundedPoly(ctx, [[-w * 0.64, -h * 0.86 + bob], [-w * 0.3, -h * 0.86 + bob], [-w * 0.32, -h * 0.58 + bob], [-w * 0.62, -h * 0.62 + bob]], dark);
      roundedPoly(ctx, [[w * 0.3, -h * 0.86 + bob], [w * 0.64, -h * 0.86 + bob], [w * 0.62, -h * 0.62 + bob], [w * 0.32, -h * 0.58 + bob]], dark);

      // Rotating Brass Clockwork Gear Core!
      ctx.save();
      ctx.translate(0, -h * 0.56 + bob);
      ctx.rotate(t * (isCharging ? 9 : 2.5));
      ctx.strokeStyle = brass;
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.2, 0, Math.PI * 2);
      ctx.stroke();
      for (let g = 0; g < 6; g++) {
        const ga = (g * Math.PI) / 3;
        ctx.fillStyle = brass;
        ctx.fillRect(Math.cos(ga) * w * 0.2 - 3 * scale, Math.sin(ga) * w * 0.2 - 3 * scale, 6 * scale, 6 * scale);
      }
      drawEyeGlow(ctx, 0, 0, 5 * scale, '#f59e0b');
      ctx.restore();

      // Horned Automaton Greathelm
      roundedPoly(ctx, [[-w * 0.26, -h * 1.02 + bob], [w * 0.26, -h * 1.02 + bob], [w * 0.3, -h * 0.8 + bob], [-w * 0.3, -h * 0.8 + bob]], iron);
      roundedPoly(ctx, [[-w * 0.28, -h * 0.96 + bob], [-w * 0.48, -h * 1.18 + bob], [-w * 0.16, -h * 1.0 + bob]], '#cbd5e1');
      roundedPoly(ctx, [[w * 0.16, -h * 1.0 + bob], [w * 0.48, -h * 1.18 + bob], [w * 0.28, -h * 0.96 + bob]], '#cbd5e1');
      drawEyeGlow(ctx, w * 0.12, -h * 0.9 + bob, 4 * scale, '#f59e0b');

      // Chained Wrecking Mace
      const maceY = -h * 0.64 + bob + windupLift;
      limb(ctx, w * 0.46, -h * 0.66 + bob, w * 0.54, maceY, 7 * scale, dark);
      limb(ctx, w * 0.54, maceY, w * 0.56, maceY - h * 0.36, 4.5 * scale, '#6e4e37');
      ctx.beginPath();
      ctx.arc(w * 0.56, maceY - h * 0.4, w * 0.24, 0, Math.PI * 2);
      ctx.fillStyle = iron;
      ctx.fill();
      ctx.strokeStyle = brass;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      break;
    }

    case 'boss_malakor': {
      // Hollow Inquisitor — Levitating Cathedral Arch-Lich with Rotating Triple-Ring Halo!
      const hover = Math.sin(t * 3.8) * 6 * scale;
      // Rotating arcane halo
      ctx.save();
      ctx.translate(0, -h * 0.82 + hover);
      ctx.rotate(t * 1.6);
      ctx.strokeStyle = '#d946ef';
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.6, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.arc(Math.cos(a) * w * 0.6, Math.sin(a) * w * 0.6, 4 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Ornate Liturgical Vestments
      roundedPoly(
        ctx,
        [
          [-w * 0.44, -h * 0.8 + hover],
          [w * 0.42, -h * 0.8 + hover],
          [w * 0.58, -h * 0.04 + hover],
          [0, -h * 0.16 + hover],
          [-w * 0.62, -h * 0.04 + hover],
        ],
        pick('#45102d')
      );
      ctx.fillStyle = '#e5a93c';
      ctx.fillRect(-w * 0.1, -h * 0.78 + hover, w * 0.2, h * 0.6);

      // Tall Inquisitor Mitre Crown & Shadowed Visage
      roundedPoly(ctx, [[-w * 0.28, -h * 0.78 + hover], [-w * 0.18, -h * 1.18 + hover], [0, -h * 1.04 + hover], [w * 0.18, -h * 1.18 + hover], [w * 0.28, -h * 0.78 + hover]], pick('#210918'), '#e5a93c', 1.8);
      drawEyeGlow(ctx, w * 0.1, -h * 0.88 + hover, 4 * scale, '#ff2e63');

      // Floating Censer-Staff
      limb(ctx, w * 0.48, -h * 0.14 + hover, w * 0.52, -h * 0.92 + hover + windupLift * 0.5, 4 * scale, '#78716c');
      drawEyeGlow(ctx, w * 0.52, -h * 0.96 + hover + windupLift * 0.5, (isCharging ? 10 : 7) * scale, '#e879f9');
      break;
    }

    case 'boss_gargoyle_king': {
      // Obsidian Gargoyle Lord — Towering Winged Cathedral Stone Demon
      const hover = Math.sin(t * 4.2) * 6 * scale;
      const flap = Math.sin(t * 10.5) * 18 * scale;
      const stone = pick('#3e4756');
      drawBatWing(ctx, -w * 0.1, -h * 0.62 + hover, -1, w * 1.08, h * 0.74, flap, pick('#272e3a'), '#64748b');
      drawBatWing(ctx, w * 0.1, -h * 0.62 + hover, 1, w * 1.08, h * 0.74, flap, pick('#272e3a'), '#64748b');

      // Cracked Granite Musculature & Claws
      roundedPoly(ctx, [[-w * 0.42, -h * 0.8 + hover], [w * 0.42, -h * 0.8 + hover], [w * 0.3, -h * 0.16 + hover], [-w * 0.3, -h * 0.16 + hover]], stone);
      // Glowing Amber Crack Fissures
      ctx.strokeStyle = isCharging ? '#fef08a' : '#f59e0b';
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.24, -h * 0.72 + hover);
      ctx.lineTo(0, -h * 0.54 + hover);
      ctx.lineTo(w * 0.22, -h * 0.66 + hover);
      ctx.stroke();

      // Crowned Horned Stone Head
      roundedPoly(ctx, [[-w * 0.28, -h * 1.02 + hover], [w * 0.28, -h * 1.02 + hover], [w * 0.32, -h * 0.78 + hover], [-w * 0.28, -h * 0.78 + hover]], stone);
      roundedPoly(ctx, [[-w * 0.26, -h * 0.96 + hover], [-w * 0.54, -h * 1.24 + hover], [-w * 0.1, -h * 1.02 + hover]], '#cbd5e1');
      roundedPoly(ctx, [[w * 0.1, -h * 1.02 + hover], [w * 0.54, -h * 1.24 + hover], [w * 0.26, -h * 0.96 + hover]], '#cbd5e1');
      drawEyeGlow(ctx, w * 0.12, -h * 0.9 + hover, 4.2 * scale, '#facc15');
      break;
    }

    case 'boss_valerius': {
      // Lord Valerius · Crimson Sovereign (HUGE Final Boss!)
      const flap = Math.sin(t * 7.5) * 12 * scale;
      if (enemy.enraged) {
        // Phase II Unleashed Crimson Demon Wings!
        drawBatWing(ctx, -w * 0.1, -h * 0.68, -1, w * 1.05, h * 0.68, flap, '#7a0c21', '#ffd166');
        drawBatWing(ctx, w * 0.1, -h * 0.68, 1, w * 1.05, h * 0.68, flap, '#7a0c21', '#ffd166');
      }
      drawFlowingCape(ctx, -w * 0.08, -h * 0.88 + bob, w * 1.28, h * 0.88, t, pick('#6b0d1d'), '#ffd166');
      drawBipedLegs(ctx, -h * 0.34, w, stridePhase * 0.8, isMoving, isAirborne, '#161220', '#2b1e2e', 8 * scale);

      // Sovereign Obsidian-Gold Plate Torso
      roundedPoly(ctx, [[-w * 0.42, -h * 0.82 + bob], [w * 0.42, -h * 0.82 + bob], [w * 0.34, -h * 0.28], [-w * 0.34, -h * 0.28]], pick('#1b1626'));
      // Gold rib filigree & ruby medallion
      ctx.fillStyle = '#e5a93c';
      ctx.fillRect(-w * 0.3, -h * 0.72 + bob, w * 0.6, 5 * scale);
      ctx.fillRect(-w * 0.24, -h * 0.56 + bob, w * 0.48, 4 * scale);
      drawEyeGlow(ctx, 0, -h * 0.66 + bob, 5.5 * scale, '#ff334b');

      // High Gothic Vampire Collar & Pale Crowned Visage
      roundedPoly(ctx, [[-w * 0.44, -h * 0.8 + bob], [-w * 0.58, -h * 1.06 + bob], [-w * 0.2, -h * 0.84 + bob]], '#6b0d1d', '#e5a93c', 1.8);
      roundedPoly(ctx, [[-w * 0.24, -h * 1.0 + bob], [w * 0.24, -h * 1.0 + bob], [w * 0.26, -h * 0.78 + bob], [-w * 0.24, -h * 0.78 + bob]], pick('#e6ded6'));
      // 3-Spire Blood-Gold Crown
      roundedPoly(
        ctx,
        [
          [-w * 0.28, -h * 0.98 + bob],
          [-w * 0.24, -h * 1.14 + bob],
          [-w * 0.08, -h * 1.04 + bob],
          [0, -h * 1.18 + bob],
          [w * 0.08, -h * 1.04 + bob],
          [w * 0.24, -h * 1.14 + bob],
          [w * 0.28, -h * 0.98 + bob],
        ],
        '#ffd166'
      );
      drawEyeGlow(ctx, w * 0.11, -h * 0.9 + bob, 4.2 * scale, '#ff334b');

      // Crimson Sovereign Claymore
      ctx.save();
      ctx.translate(w * 0.36, -h * 0.56 + bob + windupLift * 0.6);
      ctx.rotate(isCharging ? -0.6 : isSwinging ? 0.95 : 0.12);
      roundedPoly(ctx, [[-4 * scale, 12 * scale], [4 * scale, 12 * scale], [6 * scale, -h * 0.58], [0, -h * 0.72], [-6 * scale, -h * 0.58]], '#dc2626', '#ffd166', 1.8);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(-14 * scale, 6 * scale, 28 * scale, 5 * scale);
      ctx.restore();
      break;
    }

    case 'boss_duke_vane': {
      // DUKE AURELIUS VANE · VELVET BLOOD SOVEREIGN (Bespoke 3-Phase Castlevania Grand Salon Boss!)
      const isPhase3 = enemy.hp <= enemy.maxHp * 0.33;
      const flap = Math.sin(t * (isPhase3 ? 9.5 : 7.2)) * 13 * scale;
      const velvet = pick('#7f0d24');
      const noir = pick('#18111f');
      const gold = '#f5c451';

      if (enemy.enraged) {
        // Phase II & III: Unleashed Scarlet Velvet Bat-Wings with gilded wing-ribs
        drawBatWing(ctx, -w * 0.12, -h * 0.68, -1, w * 1.18, h * 0.7, flap, isPhase3 ? '#9f1239' : '#6b0d1d', gold);
        drawBatWing(ctx, w * 0.12, -h * 0.68, 1, w * 1.18, h * 0.7, flap, isPhase3 ? '#9f1239' : '#6b0d1d', gold);

        // Orbiting Antique Golden Candelabras with crimson-gold flames
        for (let ci = 0; ci < 2; ci++) {
          const orbAng = t * (isPhase3 ? 2.8 : 2.1) + ci * Math.PI;
          const cxOff = Math.cos(orbAng) * w * 0.96;
          const cyOff = -h * 0.72 + Math.sin(orbAng * 2) * 10 * scale;
          ctx.fillStyle = gold;
          ctx.fillRect(cxOff - 2 * scale, cyOff, 4 * scale, 14 * scale);
          ctx.fillRect(cxOff - 8 * scale, cyOff + 3 * scale, 16 * scale, 2.5 * scale);
          // Three candle tapers & flickering ruby-gold flames
          for (const tx of [-6, 0, 6]) {
            ctx.fillStyle = '#fef3c7';
            ctx.fillRect(cxOff + (tx - 1) * scale, cyOff - 6 * scale, 2.2 * scale, 8 * scale);
            drawEyeGlow(ctx, cxOff + tx * scale, cyOff - 8 * scale, 3.2 * scale, isPhase3 ? '#ff2e55' : '#fbbf24');
          }
        }
      }

      // Billowing Floor-Length Crimson Velvet & Gold Brocade Opera Cape
      drawFlowingCape(ctx, -w * 0.1, -h * 0.88 + bob, w * 1.38, h * 0.9, t * 1.1, velvet, gold);
      drawBipedLegs(ctx, -h * 0.34, w * 0.92, stridePhase * 0.82, isMoving, isAirborne, '#160d1c', '#2a1224', 7.5 * scale);

      // Tailored Aristocratic Obsidian-Velvet Frock Coat
      roundedPoly(
        ctx,
        [
          [-w * 0.4, -h * 0.82 + bob],
          [w * 0.4, -h * 0.82 + bob],
          [w * 0.34, -h * 0.26],
          [-w * 0.36, -h * 0.26],
        ],
        noir,
        gold,
        1.7
      );
      // Crimson velvet lapels & double-breasted gold brocade frogs
      roundedPoly(
        ctx,
        [
          [-w * 0.26, -h * 0.81 + bob],
          [0, -h * 0.56 + bob],
          [w * 0.26, -h * 0.81 + bob],
          [w * 0.14, -h * 0.82 + bob],
          [0, -h * 0.68 + bob],
          [-w * 0.14, -h * 0.82 + bob],
        ],
        '#9f1239'
      );
      // Ivory ruffled jabot cravat + pulsing Ruby Signet Heart
      roundedPoly(
        ctx,
        [
          [-w * 0.1, -h * 0.8 + bob],
          [w * 0.1, -h * 0.8 + bob],
          [w * 0.13, -h * 0.62 + bob],
          [0, -h * 0.56 + bob],
          [-w * 0.13, -h * 0.62 + bob],
        ],
        '#f8fafc',
        '#cbd5e1',
        1.1
      );
      ctx.fillStyle = gold;
      for (let r = 0; r < 3; r++) {
        ctx.fillRect(-w * 0.22, -h * (0.52 - r * 0.08) + bob, w * 0.44, 2.5 * scale);
      }
      drawEyeGlow(ctx, 0, -h * 0.68 + bob, 5.2 * scale, '#ff1e4d');

      // Towering Winged Opera Collar (Crimson & Gold)
      roundedPoly(
        ctx,
        [
          [-w * 0.38, -h * 0.8 + bob],
          [-w * 0.64, -h * 1.09 + bob],
          [-w * 0.24, -h * 0.94 + bob],
          [-w * 0.18, -h * 0.82 + bob],
        ],
        '#881337',
        gold,
        1.8
      );
      roundedPoly(
        ctx,
        [
          [w * 0.32, -h * 0.8 + bob],
          [w * 0.52, -h * 1.05 + bob],
          [w * 0.2, -h * 0.92 + bob],
        ],
        '#6b0d1d',
        gold,
        1.5
      );

      // Swept-back Silver-White Aristocratic Hair + Pale Noble Visage
      roundedPoly(
        ctx,
        [
          [-w * 0.3, -h * 0.94 + bob],
          [-w * 0.48, -h * 0.82 + bob],
          [-w * 0.36, -h * 0.72 + bob],
          [-w * 0.18, -h * 0.8 + bob],
        ],
        '#e2e8f0',
        '#94a3b8',
        1.2
      );
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 1.01 + bob],
          [w * 0.24, -h * 1.0 + bob],
          [w * 0.26, -h * 0.79 + bob],
          [-w * 0.2, -h * 0.79 + bob],
        ],
        pick('#f1ebe6'),
        '#3b1824',
        1.4
      );
      // Gilded Blood-Thorn Diadem with central ruby spire
      roundedPoly(
        ctx,
        [
          [-w * 0.26, -h * 0.99 + bob],
          [-w * 0.22, -h * 1.13 + bob],
          [-w * 0.1, -h * 1.04 + bob],
          [0, -h * 1.2 + bob],
          [w * 0.1, -h * 1.04 + bob],
          [w * 0.22, -h * 1.13 + bob],
          [w * 0.26, -h * 0.99 + bob],
        ],
        gold,
        '#78350f',
        1.4
      );
      drawEyeGlow(ctx, 0, -h * 1.08 + bob, 3.2 * scale, '#ff1e4d');
      drawEyeGlow(ctx, w * 0.11, -h * 0.9 + bob, 4.0 * scale, isCharging ? '#ffffff' : '#ff244e');

      // Floating Golden Blood-Chalice beside off-hand
      const chaliceY = -h * 0.66 + bob + Math.sin(t * 4.5) * 4 * scale;
      const chaliceX = -w * 0.56;
      ctx.fillStyle = gold;
      ctx.fillRect(chaliceX - 4 * scale, chaliceY + 7 * scale, 8 * scale, 2.5 * scale);
      ctx.fillRect(chaliceX - 1.5 * scale, chaliceY + 1 * scale, 3 * scale, 7 * scale);
      roundedPoly(
        ctx,
        [
          [chaliceX - 7 * scale, chaliceY - 7 * scale],
          [chaliceX + 7 * scale, chaliceY - 7 * scale],
          [chaliceX + 4 * scale, chaliceY + 2 * scale],
          [chaliceX - 4 * scale, chaliceY + 2 * scale],
        ],
        gold,
        '#78350f',
        1.2
      );
      drawEyeGlow(ctx, chaliceX, chaliceY - 6 * scale, 4.2 * scale, '#ff1e4d');

      // Gilded Crimson Rapier-Cane with ornate Rose-Basket Hilt
      ctx.save();
      ctx.translate(w * 0.36, -h * 0.56 + bob + windupLift * 0.65);
      ctx.rotate(isCharging ? -0.68 : isSwinging ? 0.98 : 0.18);
      // Slender crimson-edged rapier blade
      roundedPoly(
        ctx,
        [
          [-2.6 * scale, 10 * scale],
          [2.6 * scale, 10 * scale],
          [3.6 * scale, -h * 0.64],
          [0, -h * 0.78],
          [-3.6 * scale, -h * 0.64],
        ],
        '#f8fafc',
        '#e11d48',
        1.8
      );
      // Ornate gold rose-basket guard & ruby pommel
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.arc(0, 6 * scale, 9 * scale, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = gold;
      ctx.fillRect(-13 * scale, 5 * scale, 26 * scale, 4 * scale);
      drawEyeGlow(ctx, 0, 12 * scale, 2.8 * scale, '#ff1e4d');
      ctx.restore();
      break;
    }

    case 'boss_ironhorn_champion': {
      // SKARR BLOOD-AXE · STEPPE CHAMPION (Room 1 Bespoke Boss)
      // Crimson-mantled steppe war-duelist with dire-wolf pelt, spiked pauldrons & colossal Twin-Headed Blood-Greataxe!
      const bronze = '#b45309';
      const darkIron = '#1c1210';
      const crimson = '#991b1b';
      const ivory = '#fef3c7';
      const enraged = Boolean(enemy.enraged);

      if (enraged || isCharging) {
        const ag = ctx.createRadialGradient(0, -h * 0.52 + bob, 8, 0, -h * 0.52 + bob, 48 * scale);
        ag.addColorStop(0, enraged ? 'rgba(220, 38, 38, 0.45)' : 'rgba(249, 115, 22, 0.3)');
        ag.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.arc(0, -h * 0.52 + bob, 48 * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Billowing torn crimson war-mantle
      roundedPoly(
        ctx,
        [
          [-w * 0.46, -h * 0.8 + bob],
          [w * 0.14, -h * 0.8 + bob],
          [-w * 0.34 + Math.sin(t * 6) * 7 * scale, -h * 0.08],
          [-w * 0.62 + Math.sin(t * 5.2) * 9 * scale, -h * 0.16],
        ],
        crimson,
        '#450a0a',
        1.8
      );

      // Articulated armored war-legs
      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.95, stridePhase, isMoving, isAirborne, '#292524', '#451a03', 8 * scale);

      // Muscular bronze-strapped chest & belt of throwing hatchets
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.82 + bob],
          [w * 0.4, -h * 0.82 + bob],
          [w * 0.32, -h * 0.3 + bob],
          [-w * 0.34, -h * 0.3 + bob],
        ],
        '#5c2d16',
        bronze,
        2.0
      );
      // Crimson war-paint X-brand on chest
      ctx.strokeStyle = enraged ? '#fde047' : '#dc2626';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.2, -h * 0.72 + bob);
      ctx.lineTo(w * 0.18, -h * 0.44 + bob);
      ctx.moveTo(w * 0.18, -h * 0.72 + bob);
      ctx.lineTo(-w * 0.2, -h * 0.44 + bob);
      ctx.stroke();

      // Dire-Wolf Pelt Shoulder Mantle + Ivory Fang Collar
      roundedPoly(
        ctx,
        [
          [-w * 0.52, -h * 0.86 + bob],
          [w * 0.48, -h * 0.86 + bob],
          [w * 0.4, -h * 0.68 + bob],
          [-w * 0.48, -h * 0.66 + bob],
        ],
        '#3b180e',
        '#78350f',
        1.8
      );
      // Spiked iron pauldron
      roundedPoly(
        ctx,
        [
          [-w * 0.54, -h * 0.88 + bob],
          [-w * 0.22, -h * 0.92 + bob],
          [-w * 0.2, -h * 0.7 + bob],
          [-w * 0.52, -h * 0.72 + bob],
        ],
        darkIron,
        '#f59e0b',
        1.8
      );

      // Horned Steppe Champion Helm
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 1.02 + bob],
          [w * 0.22, -h * 1.02 + bob],
          [w * 0.24, -h * 0.8 + bob],
          [-w * 0.24, -h * 0.8 + bob],
        ],
        darkIron,
        '#f59e0b',
        1.8
      );
      ctx.strokeStyle = ivory;
      ctx.lineWidth = 4.6 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-w * 0.2, -h * 0.95 + bob);
      ctx.quadraticCurveTo(-w * 0.52, -h * 1.06 + bob, -w * 0.36, -h * 1.2 + bob);
      ctx.moveTo(w * 0.2, -h * 0.95 + bob);
      ctx.quadraticCurveTo(w * 0.52, -h * 1.06 + bob, w * 0.36, -h * 1.2 + bob);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.1, -h * 0.91 + bob, 3.8 * scale, enraged || isCharging ? '#fde047' : '#ef4444');

      // Colossal Twin-Headed Blood-Greataxe
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.58 + bob + windupLift * 0.7);
      ctx.rotate(isLunging ? t * 18 : isCharging ? -1.08 : isSwinging ? 1.15 : 0.24);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-3.5 * scale, -h * 0.62, 7 * scale, h * 0.92);
      // Front & Back notched axe blades
      roundedPoly(
        ctx,
        [
          [3 * scale, -h * 0.58],
          [w * 0.5, -h * 0.7],
          [w * 0.44, -h * 0.3],
          [3 * scale, -h * 0.38],
        ],
        enraged ? '#ef4444' : '#cbd5e1',
        '#7f1d1d',
        2.0
      );
      roundedPoly(
        ctx,
        [
          [-3 * scale, -h * 0.56],
          [-w * 0.36, -h * 0.64],
          [-w * 0.32, -h * 0.34],
          [-3 * scale, -h * 0.4],
        ],
        '#94a3b8',
        '#450a0a',
        1.8
      );
      ctx.restore();
      break;
    }

    case 'boss_ironhorn_archshaman': {
      // VEX'KAL BONE-CALLER · CANYON ARCH-SHAMAN (Room 2 Bespoke Flying Boss)
      // Towering levitating tribal arch-mystic with huge mammoth-skull stag-antler mask & 4 orbiting spirit-skulls!
      const floatY = Math.sin(t * 3.6) * 7 * scale;
      const enraged = Boolean(enemy.enraged);

      // Fiery canyon spirit aura
      const ag = ctx.createRadialGradient(0, -h * 0.52 + floatY, 10, 0, -h * 0.52 + floatY, (enraged ? 58 : 44) * scale);
      ag.addColorStop(0, enraged ? 'rgba(249, 115, 22, 0.52)' : 'rgba(234, 88, 12, 0.32)');
      ag.addColorStop(1, 'rgba(234, 88, 12, 0)');
      ctx.fillStyle = ag;
      ctx.beginPath();
      ctx.arc(0, -h * 0.52 + floatY, (enraged ? 58 : 44) * scale, 0, Math.PI * 2);
      ctx.fill();

      // Layered Tattered Crimson & Ochre Spirit-Banner Robes
      roundedPoly(
        ctx,
        [
          [-w * 0.44, -h * 0.78 + floatY],
          [w * 0.44, -h * 0.78 + floatY],
          [w * 0.58 + Math.sin(t * 5) * 6 * scale, -h * 0.04 + floatY],
          [w * 0.16, -h * 0.18 + floatY],
          [0, -h * 0.02 + floatY],
          [-w * 0.18, -h * 0.18 + floatY],
          [-w * 0.58 + Math.sin(t * 4.4) * 6 * scale, -h * 0.06 + floatY],
        ],
        '#7f1d1d',
        '#f59e0b',
        2.0
      );
      // Bone-talisman stole
      ctx.fillStyle = '#fef3c7';
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(-w * 0.12, -h * (0.68 - i * 0.11) + floatY, w * 0.24, 4.2 * scale);
      }

      // Towering Bleached Mammoth-Skull & Branching Stag-Antler Mask
      roundedPoly(
        ctx,
        [
          [-w * 0.32, -h * 1.02 + floatY],
          [w * 0.32, -h * 1.02 + floatY],
          [w * 0.26, -h * 0.74 + floatY],
          [0, -h * 0.68 + floatY],
          [-w * 0.26, -h * 0.74 + floatY],
        ],
        '#fef3c7',
        '#291512',
        2.0
      );
      // Branching Antler Crown
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 4 * scale;
      ctx.lineCap = 'round';
      for (const side of [-1, 1] as const) {
        ctx.beginPath();
        ctx.moveTo(side * w * 0.24, -h * 0.98 + floatY);
        ctx.quadraticCurveTo(side * w * 0.62, -h * 1.14 + floatY, side * w * 0.56, -h * 1.32 + floatY);
        ctx.moveTo(side * w * 0.44, -h * 1.12 + floatY);
        ctx.lineTo(side * w * 0.72, -h * 1.2 + floatY);
        ctx.stroke();
      }
      drawEyeGlow(ctx, -w * 0.1, -h * 0.88 + floatY, 4 * scale, enraged || isCharging ? '#fde047' : '#f97316');
      drawEyeGlow(ctx, w * 0.14, -h * 0.88 + floatY, 4 * scale, enraged || isCharging ? '#fde047' : '#f97316');

      // Blazing Double-Ended Ritual War-Drum Staff
      ctx.save();
      ctx.translate(w * 0.44, -h * 0.56 + floatY);
      ctx.rotate(isCharging ? -0.35 : 0.14);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 4.6 * scale;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.44);
      ctx.lineTo(0, -h * 0.56);
      ctx.stroke();
      // Flaming Ritual Drum Hoop at top of staff
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.arc(0, -h * 0.56, 13 * scale, 0, Math.PI * 2);
      ctx.stroke();
      drawEyeGlow(ctx, 0, -h * 0.56, (isCharging ? 11 : 7) * scale, '#fde047');
      ctx.restore();

      // 4 Orbiting Flaming Spirit-Skulls
      const skullCount = enraged ? 4 : 3;
      for (let k = 0; k < skullCount; k++) {
        const a = t * (enraged ? 3.8 : 2.6) + (k / skullCount) * Math.PI * 2;
        const ox = Math.cos(a) * w * 0.85;
        const oy = -h * 0.55 + floatY + Math.sin(a) * 18 * scale;
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.arc(ox, oy, 5 * scale, 0, Math.PI * 2);
        ctx.fill();
        drawEyeGlow(ctx, ox, oy, 3.8 * scale, k % 2 === 0 ? '#f97316' : '#fde047');
      }
      break;
    }

    case 'boss_ironhorn_behemoth': {
      // GRIM-TUSK · CRUCIBLE WAR-BEHEMOTH (Room 3 Bespoke Siege-Titan Boss)
      // Colossal volcanic-iron furnace juggernaut with molten slag-grille ribcage, twin 8-foot curved tusks & chained anvil-flail!
      const crouch = isCharging ? 9 * scale : 0;
      const enraged = Boolean(enemy.enraged);

      if (enraged || isCharging) {
        const ag = ctx.createRadialGradient(0, -h * 0.5 + bob, 14, 0, -h * 0.5 + bob, 62 * scale);
        ag.addColorStop(0, 'rgba(249, 115, 22, 0.46)');
        ag.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.arc(0, -h * 0.5 + bob, 62 * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Massive Pillar Legs
      drawBipedLegs(ctx, -h * 0.3 + bob, w * 0.92, stridePhase, isMoving, isAirborne, '#1c1917', '#44403c', 11 * scale);

      // Broad Forged Basalt-Iron Furnace Torso
      roundedPoly(
        ctx,
        [
          [-w * 0.54, -h * 0.84 + bob + crouch],
          [w * 0.52, -h * 0.84 + bob + crouch],
          [w * 0.44, -h * 0.22 + bob + crouch],
          [-w * 0.46, -h * 0.22 + bob + crouch],
        ],
        '#241410',
        '#b45309',
        2.4
      );
      // Glowing Molten Slag-Grille Furnace Belly!
      ctx.fillStyle = enraged ? '#fde047' : '#f97316';
      ctx.fillRect(-w * 0.26, -h * 0.68 + bob + crouch, w * 0.48, h * 0.28);
      ctx.fillStyle = '#1c0f0c';
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(-w * 0.26, -h * (0.66 - i * 0.07) + bob + crouch, w * 0.48, 3.2 * scale);
      }

      // Twin Colossal 8-Foot Curved Mammoth Tusks bolted to shoulders!
      for (const side of [-1, 1] as const) {
        ctx.strokeStyle = '#fef3c7';
        ctx.lineWidth = 8.5 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(side * w * 0.42, -h * 0.78 + bob + crouch);
        ctx.quadraticCurveTo(side * w * 0.82, -h * 0.92 + bob + crouch, side * w * 0.66, -h * 1.18 + bob + crouch);
        ctx.stroke();
        // Bronze clamp rings on tusks
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.moveTo(side * w * 0.48, -h * 0.84 + bob + crouch);
        ctx.lineTo(side * w * 0.56, -h * 0.78 + bob + crouch);
        ctx.stroke();
      }

      // Horned Iron Bull-Mask Head
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 1.0 + bob + crouch],
          [w * 0.26, -h * 1.0 + bob + crouch],
          [w * 0.28, -h * 0.78 + bob + crouch],
          [-w * 0.24, -h * 0.78 + bob + crouch],
        ],
        '#1f1210',
        '#f59e0b',
        2.0
      );
      drawEyeGlow(ctx, w * 0.14, -h * 0.9 + bob + crouch, 4.4 * scale, enraged || isCharging ? '#fde047' : '#f97316');

      // Frontal Ironhorn Bulwark Guard (glows amber when shieldActive!)
      if (enemy.shieldActive) {
        ctx.save();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.82)';
        ctx.lineWidth = 3.5 * scale;
        ctx.beginPath();
        ctx.arc(w * 0.44, -h * 0.52 + bob, h * 0.34, -0.75, 0.75);
        ctx.stroke();
        ctx.restore();
      }

      // Chained Molten Anvil-Flail Hammer!
      ctx.save();
      ctx.translate(w * 0.36, -h * 0.58 + bob + crouch + windupLift * 0.7);
      ctx.rotate(isCharging ? -1.1 : isSwinging ? 1.15 : 0.25);
      // Forged iron chain links
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -h * 0.5);
      ctx.stroke();
      // Glowing molten anvil head
      roundedPoly(
        ctx,
        [
          [-20 * scale, -h * 0.66],
          [22 * scale, -h * 0.66],
          [18 * scale, -h * 0.44],
          [-18 * scale, -h * 0.44],
        ],
        '#291512',
        enraged ? '#fde047' : '#f97316',
        2.5
      );
      drawEyeGlow(ctx, 0, -h * 0.55, 8 * scale, '#f97316');
      ctx.restore();
      break;
    }

    case 'boss_ironhorn_executioner': {
      // GORRATH IRON-CLEAVER · HIGH EXECUTIONER (Room 4 Bespoke Citadel Boss)
      // Towering blackened-iron executioner with back-mounted skull trophy rack, horned iron hood & Serrated Guillotine Greatsword!
      const darkSteel = '#18141a';
      const crimson = '#991b1b';
      const bone = '#fef3c7';
      const enraged = Boolean(enemy.enraged);

      if (enraged || isCharging) {
        const ag = ctx.createRadialGradient(0, -h * 0.55 + bob, 10, 0, -h * 0.55 + bob, 56 * scale);
        ag.addColorStop(0, 'rgba(220, 38, 38, 0.48)');
        ag.addColorStop(1, 'rgba(127, 29, 29, 0)');
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.arc(0, -h * 0.55 + bob, 56 * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Back-Mounted Iron Skull-Trophy Rack + Tattered Citadel War-Banners!
      ctx.strokeStyle = '#44403c';
      ctx.lineWidth = 3.5 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.28, -h * 0.72 + bob);
      ctx.lineTo(-w * 0.54, -h * 1.18 + bob);
      ctx.moveTo(-w * 0.08, -h * 0.72 + bob);
      ctx.lineTo(-w * 0.22, -h * 1.24 + bob);
      ctx.stroke();
      for (const [sx, sy] of [[-w * 0.54, -h * 1.18 + bob], [-w * 0.22, -h * 1.24 + bob]]) {
        ctx.fillStyle = bone;
        ctx.beginPath();
        ctx.arc(sx, sy, 6 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      // Flowing Crimson Executioner Cloak
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.84 + bob],
          [w * 0.16, -h * 0.84 + bob],
          [-w * 0.28 + Math.sin(t * 5.8) * 9 * scale, -h * 0.04],
          [-w * 0.66 + Math.sin(t * 5.0) * 11 * scale, -h * 0.1],
        ],
        crimson,
        '#450a0a',
        2.0
      );

      // Tall Armored Executioner Legs
      drawBipedLegs(ctx, -h * 0.36 + bob, w * 0.9, stridePhase, isMoving, isAirborne, '#1c1917', '#450a0a', 7.5 * scale);

      // Blackened Iron Plate & Blood-Rib Breastplate
      roundedPoly(
        ctx,
        [
          [-w * 0.38, -h * 0.84 + bob],
          [w * 0.38, -h * 0.84 + bob],
          [w * 0.3, -h * 0.32 + bob],
          [-w * 0.3, -h * 0.32 + bob],
        ],
        darkSteel,
        '#b91c1c',
        2.0
      );
      // Coiled barbed chain-harpoon across chest
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.34, -h * 0.76 + bob);
      ctx.lineTo(w * 0.3, -h * 0.42 + bob);
      ctx.stroke();

      // Spiked Horned Executioner Hood-Helm
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 1.04 + bob],
          [0, -h * 1.14 + bob],
          [w * 0.24, -h * 1.04 + bob],
          [w * 0.22, -h * 0.82 + bob],
          [-w * 0.22, -h * 0.82 + bob],
        ],
        darkSteel,
        '#dc2626',
        1.8
      );
      ctx.strokeStyle = bone;
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.18, -h * 1.0 + bob);
      ctx.quadraticCurveTo(-w * 0.46, -h * 1.12 + bob, -w * 0.36, -h * 1.26 + bob);
      ctx.moveTo(w * 0.18, -h * 1.0 + bob);
      ctx.quadraticCurveTo(w * 0.46, -h * 1.12 + bob, w * 0.36, -h * 1.26 + bob);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.1, -h * 0.92 + bob, 4.2 * scale, enraged || isCharging ? '#fef08a' : '#ef4444');

      // Massive Serrated Guillotine Greatsword
      ctx.save();
      ctx.translate(w * 0.32, -h * 0.56 + bob + windupLift * 0.75);
      ctx.rotate(isCharging ? -1.15 : isSwinging ? 1.25 : 0.18);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-3.5 * scale, -h * 0.12, 7 * scale, h * 0.36);
      // Heavy rectangular executioner cleaver blade with blood edge!
      roundedPoly(
        ctx,
        [
          [-6 * scale, -h * 0.76],
          [16 * scale, -h * 0.72],
          [18 * scale, -h * 0.1],
          [-6 * scale, -h * 0.1],
        ],
        '#334155',
        enraged ? '#ef4444' : '#e2e8f0',
        2.2
      );
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(12 * scale, -h * 0.7, 5 * scale, h * 0.58);
      ctx.restore();
      break;
    }

    case 'boss_warchief_kragg': {
      // WARCHIEF KRAGG IRONHORN · BLOOD-TITAN (Supreme 3-Phase Final Boss — Full Visual Overhaul!)
      // Towering Seven-Clan Blood-Titan with skull-knee greaves, glowing molten clan-runes, billowing wolf-fur war-cape,
      // colossal curved mammoth-tusk shoulder arches with hanging war-skulls, seven-horned Greathelm,
      // DUAL-WIELDED giant notched Great-Axes that ignite in Phases II & III, and an orbiting Phase III ember-rune halo!
      const crimson = '#991b1b';
      const darkIron = '#1a0f0e';
      const ivory = '#fef3c7';
      const amber = '#f59e0b';
      const phase2 = enemy.hp <= enemy.maxHp * 0.6;
      const phase3 = enemy.hp <= enemy.maxHp * 0.33;

      // Blazing Blood-Titan Rage Aura + Phase III Orbiting Ember-Rune Halo
      if (phase2 || isCharging) {
        const auraR = (phase3 ? 74 : 58) * scale + Math.sin(t * 10) * 6 * scale;
        const ag = ctx.createRadialGradient(0, -h * 0.55 + bob, 12, 0, -h * 0.55 + bob, auraR);
        ag.addColorStop(0, phase3 ? 'rgba(239, 68, 68, 0.58)' : 'rgba(249, 115, 22, 0.4)');
        ag.addColorStop(0.65, phase3 ? 'rgba(251, 191, 36, 0.22)' : 'rgba(220, 38, 38, 0.14)');
        ag.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.arc(0, -h * 0.55 + bob, auraR, 0, Math.PI * 2);
        ctx.fill();
      }
      if (phase3) {
        ctx.save();
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
        ctx.lineWidth = 2.4 * scale;
        ctx.beginPath();
        ctx.arc(0, -h * 0.62 + bob, 56 * scale, 0, Math.PI * 2);
        ctx.stroke();
        for (let k = 0; k < 7; k++) {
          const a = t * 3.2 + (k / 7) * Math.PI * 2;
          drawEyeGlow(ctx, Math.cos(a) * 56 * scale, -h * 0.62 + bob + Math.sin(a) * 56 * scale, 4.2 * scale, '#fde047');
        }
        ctx.restore();
      }

      // Off-Hand Back Great-Axe (dual-wielded!)
      ctx.save();
      ctx.translate(-w * 0.36, -h * 0.56 + bob + windupLift * 0.5);
      ctx.rotate(isCharging ? 0.88 : isSwinging ? -0.95 : -0.35 + Math.sin(t * 3.2) * 0.08);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-3.2 * scale, -h * 0.54, 6.4 * scale, h * 0.8);
      roundedPoly(
        ctx,
        [
          [-2 * scale, -h * 0.52],
          [-w * 0.46, -h * 0.62],
          [-w * 0.42, -h * 0.26],
          [-2 * scale, -h * 0.34],
        ],
        phase3 ? '#f97316' : '#b91c1c',
        phase2 ? '#fde047' : ivory,
        2.0
      );
      ctx.restore();

      // Multi-Layered Billowing Crimson Wolf-Fur War-Cloak
      roundedPoly(
        ctx,
        [
          [-w * 0.58, -h * 0.84 + bob],
          [w * 0.26, -h * 0.84 + bob],
          [-w * 0.38 + Math.sin(t * 5.2) * 9 * scale, -h * 0.03],
          [-w * 0.78 + Math.sin(t * 4.5) * 12 * scale, -h * 0.12],
        ],
        crimson,
        '#450a0a',
        2.2
      );

      // Massive Articulated Armored Legs & Skull-Knee Greaves
      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.96, stridePhase, isMoving, isAirborne, darkIron, '#291512', 10 * scale);
      ctx.fillStyle = ivory;
      ctx.beginPath();
      ctx.arc(-w * 0.16, -h * 0.18 + bob * 0.4, 4.6 * scale, 0, Math.PI * 2);
      ctx.arc(w * 0.18, -h * 0.18 + bob * 0.4, 4.6 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Hulking Seven-Clan Obsidian Breastplate & Molten War-Scar Runes
      roundedPoly(
        ctx,
        [
          [-w * 0.48, -h * 0.86 + bob],
          [w * 0.48, -h * 0.86 + bob],
          [w * 0.38, -h * 0.28 + bob],
          [-w * 0.38, -h * 0.28 + bob],
        ],
        darkIron,
        amber,
        2.4
      );
      // Horned skull belt buckle
      ctx.fillStyle = ivory;
      ctx.beginPath();
      ctx.arc(0, -h * 0.33 + bob, 7.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      // Glowing molten war-brand runes on chest
      ctx.strokeStyle = phase3 ? '#fde047' : phase2 ? '#fb923c' : '#dc2626';
      ctx.lineWidth = 2.8 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.22, -h * 0.74 + bob);
      ctx.lineTo(0, -h * 0.5 + bob);
      ctx.lineTo(w * 0.22, -h * 0.74 + bob);
      ctx.moveTo(0, -h * 0.76 + bob);
      ctx.lineTo(0, -h * 0.42 + bob);
      ctx.stroke();

      // Colossal Curved Mammoth-Tusk Shoulder Arches + Hanging War-Skulls
      for (const side of [-1, 1] as const) {
        ctx.strokeStyle = ivory;
        ctx.lineWidth = 8 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(side * w * 0.38, -h * 0.8 + bob);
        ctx.quadraticCurveTo(side * w * 0.76, -h * 0.96 + bob, side * w * 0.58, -h * 1.18 + bob);
        ctx.stroke();
        // Hanging clan trophy skull under each tusk arch
        ctx.fillStyle = '#e7e5e4';
        ctx.beginPath();
        ctx.arc(side * w * 0.52, -h * 0.78 + bob, 4.8 * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crowned Seven-Horned Ironhorn Greathelm & Blazing Titan Eyes
      roundedPoly(
        ctx,
        [
          [-w * 0.25, -h * 1.04 + bob],
          [w * 0.25, -h * 1.04 + bob],
          [w * 0.28, -h * 0.82 + bob],
          [-w * 0.28, -h * 0.82 + bob],
        ],
        '#2b1713',
        amber,
        2.0
      );
      // Golden iron crown spikes
      ctx.fillStyle = amber;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 6 * scale - 3 * scale, -h * 1.03 + bob);
        ctx.lineTo(i * 7 * scale, -h * 1.14 + bob);
        ctx.lineTo(i * 6 * scale + 3 * scale, -h * 1.03 + bob);
        ctx.fill();
      }
      drawEyeGlow(ctx, w * 0.11, -h * 0.93 + bob, 4.8 * scale, isCharging || phase3 ? '#fde047' : '#ef4444');

      // Primary Giant Notched Blood-Titan Great-Axe
      ctx.save();
      ctx.translate(w * 0.4, -h * 0.58 + bob + windupLift * 0.75);
      ctx.rotate(isCharging ? -1.02 : isSwinging ? 1.2 : 0.2);
      ctx.fillStyle = '#5c2d16';
      ctx.fillRect(-4 * scale, -h * 0.64, 8 * scale, h * 0.92);
      roundedPoly(
        ctx,
        [
          [3 * scale, -h * 0.6],
          [w * 0.56, -h * 0.74],
          [w * 0.48, -h * 0.28],
          [3 * scale, -h * 0.36],
        ],
        phase3 ? '#f97316' : '#dc2626',
        phase2 ? '#fde047' : ivory,
        2.4
      );
      if (phase2) {
        drawEyeGlow(ctx, w * 0.34, -h * 0.5, (phase3 ? 11 : 7) * scale, '#fde047');
      }
      ctx.restore();
      break;
    }

    case 'boss_king_nereus': {
      // KING NEREUS · DROWNED ARCHMAGE OF PELAGIA (Poseidon-like Sea-King corrupted by greed-crystals)
      const teal = '#0f4c5c';
      const deepTeal = '#072a35';
      const gold = '#f5c451';
      const cyan = '#2dd4bf';
      const phase2 = enemy.hp <= enemy.maxHp * 0.6;
      const phase3 = enemy.hp <= enemy.maxHp * 0.33;
      const windupLift = isCharging ? -10 * scale * chargeProg : 0;
      const mantleWave = Math.sin(t * 4.4) * 7 * scale;

      // Phase II / III Arcane Greed-Crystal Rune Halo
      if (phase2) {
        ctx.save();
        ctx.strokeStyle = phase3 ? 'rgba(245, 196, 81, 0.72)' : 'rgba(45, 212, 191, 0.56)';
        ctx.lineWidth = 2.4 * scale;
        ctx.setLineDash([7 * scale, 6 * scale]);
        ctx.beginPath();
        ctx.arc(0, -h * 0.62 + bob, w * 0.68, t * 1.6, t * 1.6 + Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        for (let i = 0; i < (phase3 ? 5 : 3); i++) {
          const ang = t * 2.1 + (i * Math.PI * 2) / (phase3 ? 5 : 3);
          const rx = Math.cos(ang) * w * 0.68;
          const ry = -h * 0.62 + bob + Math.sin(ang) * w * 0.52;
          ctx.fillStyle = i % 2 === 0 ? gold : cyan;
          ctx.beginPath();
          ctx.moveTo(rx, ry - 6 * scale);
          ctx.lineTo(rx + 4 * scale, ry);
          ctx.lineTo(rx, ry + 6 * scale);
          ctx.lineTo(rx - 4 * scale, ry);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // Billowing Royal Abyssal Sea-Mantle
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.78 + bob],
          [w * 0.3, -h * 0.78 + bob],
          [w * 0.48 + mantleWave * 0.4, -h * 0.06],
          [-w * 0.62 + mantleWave, -h * 0.04],
        ],
        deepTeal,
        gold,
        1.8
      );

      // Regal Gilded Sea-King Armor & Mutated Crystal Chestplate
      roundedPoly(
        ctx,
        [
          [-w * 0.34, -h * 0.8 + bob],
          [w * 0.34, -h * 0.8 + bob],
          [w * 0.28, -h * 0.14],
          [-w * 0.28, -h * 0.14],
        ],
        teal,
        gold,
        2.0
      );
      // Glowing Crystal Core embedded in chest
      roundedPoly(
        ctx,
        [
          [0, -h * 0.68 + bob],
          [w * 0.12, -h * 0.56 + bob],
          [0, -h * 0.44 + bob],
          [-w * 0.12, -h * 0.56 + bob],
        ],
        phase3 ? gold : cyan,
        '#ffffff',
        1.5
      );

      // Broad Finned Golden Pauldrons
      roundedPoly(
        ctx,
        [
          [-w * 0.56, -h * 0.84 + bob],
          [-w * 0.24, -h * 0.86 + bob],
          [-w * 0.28, -h * 0.68 + bob],
          [-w * 0.52, -h * 0.7 + bob],
        ],
        '#134e5e',
        gold,
        1.8
      );
      roundedPoly(
        ctx,
        [
          [w * 0.24, -h * 0.86 + bob],
          [w * 0.56, -h * 0.84 + bob],
          [w * 0.52, -h * 0.7 + bob],
          [w * 0.28, -h * 0.68 + bob],
        ],
        '#134e5e',
        gold,
        1.8
      );

      // Head, Luminous Poseidon Sea-Beard & Jagged Gold-Crystal Crown
      ctx.fillStyle = '#5f9ea0';
      ctx.beginPath();
      ctx.arc(0, -h * 0.9 + bob, w * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = deepTeal;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Flowing Luminous White-Teal Beard
      roundedPoly(
        ctx,
        [
          [-w * 0.18, -h * 0.85 + bob],
          [w * 0.2, -h * 0.85 + bob],
          [w * 0.14, -h * 0.64 + bob],
          [0, -h * 0.58 + bob],
          [-w * 0.14, -h * 0.66 + bob],
        ],
        '#ccfbf1',
        cyan,
        1.3
      );

      // Jagged Gold & Crystal Greed-Crown
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 0.98 + bob],
          [-w * 0.2, -h * 1.18 + bob],
          [-w * 0.08, -h * 1.04 + bob],
          [0, -h * 1.24 + bob],
          [w * 0.08, -h * 1.04 + bob],
          [w * 0.2, -h * 1.18 + bob],
          [w * 0.24, -h * 0.98 + bob],
        ],
        gold,
        '#78350f',
        1.5
      );
      drawEyeGlow(ctx, w * 0.09, -h * 0.91 + bob, 4.2 * scale, isCharging ? '#ffffff' : phase3 ? gold : cyan);

      // Towering Abyssal Crystal Trident
      ctx.save();
      ctx.translate(w * 0.4, -h * 0.52 + bob + windupLift * 0.7);
      ctx.rotate(isCharging ? -0.58 : isSwinging ? 0.95 : 0.1);
      ctx.fillStyle = gold;
      ctx.fillRect(-3 * scale, -h * 0.68, 6 * scale, h * 1.05);
      // Trident cross-bar & three crystal prongs
      ctx.fillRect(-16 * scale, -h * 0.68, 32 * scale, 5 * scale);
      for (const px of [-13, 0, 13]) {
        const tipH = px === 0 ? h * 0.34 : h * 0.24;
        roundedPoly(
          ctx,
          [
            [(px - 3.5) * scale, -h * 0.68],
            [px * scale, -h * 0.68 - tipH],
            [(px + 3.5) * scale, -h * 0.68],
          ],
          px === 0 ? cyan : gold,
          '#ffffff',
          1.4
        );
      }
      drawEyeGlow(ctx, 0, -h * 0.72, 4.5 * scale, isCharging ? '#ffffff' : cyan);
      ctx.restore();
      break;
    }

    // =========================================================================
    // GOBLIN DARK FORTRESS — 7 UNIQUE GROTESQUE BOSSES
    // =========================================================================
    case 'boss_goblin_chief': {
      // Skritch the Gate-Gnawer — Grotesque hunched dual-cleaver ambush fiend
      drawFlowingCape(ctx, -w * 0.1, -h * 0.78 + bob, w * 1.15, h * 0.74, t * 1.4, pick('#5c0f18'), '#7f1d1d');
      drawBipedLegs(ctx, -h * 0.36, w, stridePhase * 1.25, isMoving, isAirborne, '#211c19', '#120f0d', 5.2 * scale);
      roundedPoly(ctx, [[-w * 0.42, -h * 0.74 + bob], [w * 0.36, -h * 0.72 + bob], [w * 0.3, -h * 0.32], [-w * 0.34, -h * 0.32]], '#231d1a');
      // Bone-jaw trophy belt
      ctx.fillStyle = '#d6d3d1';
      ctx.fillRect(-w * 0.34, -h * 0.44 + bob, w * 0.68, 5 * scale);

      // Grotesque Scarred Goblin Head + Hooked Snout + Torn Bat-Ears + Jagged Fangs
      const skin = pick('#456930');
      roundedPoly(ctx, [[-w * 0.22, -h * 0.86 + bob], [-w * 0.88, -h * 1.06 + bob], [-w * 0.56, -h * 0.84 + bob], [-w * 0.76, -h * 0.76 + bob], [-w * 0.14, -h * 0.72 + bob]], '#2e4720');
      roundedPoly(ctx, [[-w * 0.28, -h * 0.98 + bob], [w * 0.3, -h * 0.96 + bob], [w * 0.52, -h * 0.82 + bob], [w * 0.34, -h * 0.68 + bob], [-w * 0.26, -h * 0.68 + bob]], skin);
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(-w * 0.32, -h * 0.98 + bob, w * 0.66, h * 0.09);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(w * 0.1, -h * 0.75 + bob, 3 * scale, 5 * scale);
      ctx.fillRect(w * 0.24, -h * 0.75 + bob, 3 * scale, 5.5 * scale);
      drawEyeGlow(ctx, w * 0.18, -h * 0.86 + bob, 3.6 * scale, '#ff1e42');

      // Twin Jagged Butcher-Hooks
      const bladeY = -h * 0.56 + bob + windupLift * 0.55;
      roundedPoly(ctx, [[w * 0.24, bladeY], [w * 1.04, bladeY - 14 * scale], [w * 0.92, bladeY + 8 * scale], [w * 0.24, bladeY + 8 * scale]], '#cbd5e1', '#7f1d1d', 1.4);
      roundedPoly(ctx, [[-w * 0.24, bladeY + 8 * scale], [-w * 0.86, bladeY - 6 * scale], [-w * 0.76, bladeY + 12 * scale], [-w * 0.22, bladeY + 14 * scale]], '#94a3b8', '#450a0a', 1.2);
      break;
    }

    case 'boss_goblin_sapper': {
      // Bombo the Mad Sapper — Heavy Keg-Cannon Demolitionist
      const skin = pick('#516f34');
      drawBipedLegs(ctx, -h * 0.32, w, stridePhase, isMoving, isAirborne, '#292524', '#18181b', 6 * scale);
      roundedPoly(ctx, [[-w * 0.74, -h * 0.88 + bob], [-w * 0.24, -h * 0.88 + bob], [-w * 0.24, -h * 0.32 + bob], [-w * 0.74, -h * 0.32 + bob]], '#451a03');
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-w * 0.74, -h * 0.66 + bob, w * 0.5, 6 * scale);
      roundedPoly(ctx, [[-w * 0.38, -h * 0.72 + bob], [w * 0.38, -h * 0.72 + bob], [w * 0.36, -h * 0.3], [-w * 0.36, -h * 0.3]], '#261c17');
      roundedPoly(ctx, [[-w * 0.26, -h * 1.0 + bob], [w * 0.28, -h * 0.98 + bob], [w * 0.44, -h * 0.82 + bob], [w * 0.32, -h * 0.7 + bob], [-w * 0.26, -h * 0.7 + bob]], skin);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(-w * 0.06, -h * 0.92 + bob, w * 0.4, h * 0.14);
      drawEyeGlow(ctx, w * 0.18, -h * 0.85 + bob, 4.2 * scale, '#fef08a');
      const canY = -h * 0.52 + bob + windupLift * 0.4;
      roundedPoly(ctx, [[w * 0.08, canY - 10 * scale], [w * 0.76, canY - 14 * scale], [w * 0.76, canY + 12 * scale], [w * 0.08, canY + 8 * scale]], '#334155', '#f59e0b', 1.8);
      if (isCharging) {
        drawEyeGlow(ctx, w * 0.8, canY, 7 * scale, '#f97316');
      }
      break;
    }

    case 'boss_goblin_drillmaster': {
      // Drillmaster Gnaw-Spine — Grotesque Barracks Taskmaster with Rib-Cage Armor, Back Alarm-Bell & Barbed Whip-Cleaver!
      const skin = pick('#455e2e');
      const iron = pick('#334155');
      drawFlowingCape(ctx, -w * 0.12, -h * 0.8 + bob, w * 0.96, h * 0.62, t * 1.3, pick('#3b1214'));
      drawBipedLegs(ctx, -h * 0.34, w, stridePhase * 1.15, isMoving, isAirborne, '#241b16', iron, 6.2 * scale);

      // Giant Iron Barracks Alarm-Bell mounted on hunched back (rings when summoning!)
      const bellShake = isCharging && enemy.pendingAttackKind === 'bell_call' ? Math.sin(t * 45) * 6 * scale : 0;
      roundedPoly(
        ctx,
        [
          [-w * 0.64 + bellShake, -h * 1.06 + bob],
          [-w * 0.24 + bellShake, -h * 1.06 + bob],
          [-w * 0.14 + bellShake, -h * 0.68 + bob],
          [-w * 0.74 + bellShake, -h * 0.68 + bob],
        ],
        '#78350f',
        '#f59e0b',
        1.8
      );
      if (isCharging && enemy.pendingAttackKind === 'bell_call') {
        const pulse = (t * 5) % 1;
        ctx.strokeStyle = `rgba(251, 146, 60, ${(1 - pulse) * 0.9})`;
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.arc(-w * 0.44, -h * 0.86 + bob, (14 + pulse * 44) * scale, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Hunched scarred torso strapped with bone-rib armor
      roundedPoly(ctx, [[-w * 0.44, -h * 0.78 + bob], [w * 0.42, -h * 0.76 + bob], [w * 0.34, -h * 0.28], [-w * 0.38, -h * 0.28]], skin);
      ctx.strokeStyle = '#e7e5e4';
      ctx.lineWidth = 3.2 * scale;
      for (let r = 0; r < 3; r++) {
        const ry = -h * (0.68 - r * 0.1) + bob;
        ctx.beginPath();
        ctx.moveTo(-w * 0.32, ry);
        ctx.quadraticCurveTo(0, ry + 6 * scale, w * 0.3, ry);
        ctx.stroke();
      }

      // Grotesque tusked head + hooked nose + spiked iron brow-band
      roundedPoly(ctx, [[-w * 0.26, -h * 0.98 + bob], [w * 0.3, -h * 0.96 + bob], [w * 0.54, -h * 0.82 + bob], [w * 0.34, -h * 0.7 + bob], [-w * 0.26, -h * 0.7 + bob]], skin);
      roundedPoly(ctx, [[-w * 0.32, -h * 0.98 + bob], [w * 0.34, -h * 0.98 + bob], [w * 0.28, -h * 1.1 + bob], [-w * 0.28, -h * 1.1 + bob]], iron);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(w * 0.14, -h * 0.76 + bob, 3.5 * scale, 6 * scale);
      ctx.fillRect(w * 0.28, -h * 0.76 + bob, 3.5 * scale, 6.5 * scale);
      drawEyeGlow(ctx, w * 0.18, -h * 0.88 + bob, 4 * scale, enemy.enraged ? '#ff1e42' : '#f97316');

      // Barbed Iron Taskmaster Whip-Cleaver
      const lashY = -h * 0.56 + bob + windupLift * 0.65;
      limb(ctx, w * 0.2, -h * 0.58 + bob, w * 0.56, lashY, 5 * scale, skin);
      ctx.strokeStyle = isCharging ? '#ff334b' : '#cbd5e1';
      ctx.lineWidth = 3.5 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.54, lashY);
      ctx.quadraticCurveTo(w * 0.96, lashY - 22 * scale, w * 1.18, lashY + (isSwinging ? 24 : -6) * scale);
      ctx.stroke();
      break;
    }

    case 'boss_goblin_warden': {
      // Warden Bone-Rattle — Towering hunched iron-hooded Prison Warden dragging a Spiked Hanging Cage Flail!
      const iron = pick('#334155');
      const rust = pick('#451a03');
      drawFlowingCape(ctx, -w * 0.12, -h * 0.86 + bob, w * 1.12, h * 0.82, t, pick('#1e1b24'), '#475569');
      drawBipedLegs(ctx, -h * 0.32, w, stridePhase * 0.82, isMoving, isAirborne, '#1f1c1a', iron, 8.5 * scale);

      // Giant Rusted Prison Key strapped diagonally on back
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 5 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.58, -h * 1.06 + bob);
      ctx.lineTo(w * 0.14, -h * 0.34 + bob);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-w * 0.6, -h * 1.08 + bob, 11 * scale, 0, Math.PI * 2);
      ctx.stroke();

      // Massive hunched iron-shackled torso
      roundedPoly(ctx, [[-w * 0.54, -h * 0.84 + bob], [w * 0.5, -h * 0.82 + bob], [w * 0.4, -h * 0.28], [-w * 0.44, -h * 0.28]], '#262221', iron, 2);
      // Crossed prison chains over chest
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.42, -h * 0.78 + bob);
      ctx.lineTo(w * 0.38, -h * 0.34 + bob);
      ctx.moveTo(w * 0.42, -h * 0.78 + bob);
      ctx.lineTo(-w * 0.38, -h * 0.34 + bob);
      ctx.stroke();

      // Bolted Iron Executioner Cage-Hood with glowing crimson slits
      roundedPoly(ctx, [[-w * 0.32, -h * 1.06 + bob], [w * 0.34, -h * 1.06 + bob], [w * 0.38, -h * 0.74 + bob], [-w * 0.3, -h * 0.76 + bob]], iron, '#0f172a', 2);
      ctx.fillStyle = '#090b12';
      ctx.fillRect(-w * 0.04, -h * 0.94 + bob, w * 0.36, 7 * scale);
      drawEyeGlow(ctx, w * 0.16, -h * 0.9 + bob, 4.4 * scale, '#ff1e42');

      // Spiked Chained Hanging-Cage Flail!
      const cageLift = isCharging ? -h * 0.32 : isSwinging ? h * 0.2 : Math.sin(t * 3.5) * 6 * scale;
      limb(ctx, w * 0.26, -h * 0.6 + bob, w * 0.56, -h * 0.64 + bob + cageLift, 6.5 * scale, '#3f5432');
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3.5 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.56, -h * 0.64 + bob + cageLift);
      ctx.lineTo(w * 0.88, -h * 0.4 + bob + cageLift);
      ctx.stroke();
      const cx = w * 0.92;
      const cy = -h * 0.34 + bob + cageLift;
      ctx.fillStyle = rust;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2.6 * scale;
      ctx.strokeRect(cx - 16 * scale, cy - 18 * scale, 32 * scale, 36 * scale);
      ctx.beginPath();
      ctx.moveTo(cx - 6 * scale, cy - 18 * scale);
      ctx.lineTo(cx - 6 * scale, cy + 18 * scale);
      ctx.moveTo(cx + 6 * scale, cy - 18 * scale);
      ctx.lineTo(cx + 6 * scale, cy + 18 * scale);
      ctx.stroke();
      // Eerie sickly glow inside warden's cage flail
      drawEyeGlow(ctx, cx, cy, 5.5 * scale, enemy.enraged ? '#ff1e42' : '#4ade80');
      break;
    }

    case 'boss_goblin_shaman': {
      // High Shaman Malgrok · Herald of the Maw (COLOSSAL FINAL BOSS OF THE GOBLIN FORTRESS!)
      const hover = Math.sin(t * 3.2) * 7 * scale;
      const isRitualLord = Boolean(enemy.isBigBoss);

      // Pulsing Old God Abyssal Rift Halo behind the High Shaman!
      const haloR = (isRitualLord ? w * 1.15 : w * 0.85) * (enemy.enraged ? 1.18 : 1);
      const rift = ctx.createRadialGradient(0, -h * 0.58 + hover, 8, 0, -h * 0.58 + hover, haloR);
      rift.addColorStop(0, enemy.enraged ? 'rgba(220, 38, 38, 0.42)' : 'rgba(127, 29, 29, 0.28)');
      rift.addColorStop(0.55, 'rgba(22, 163, 74, 0.14)');
      rift.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = rift;
      ctx.beginPath();
      ctx.arc(0, -h * 0.58 + hover, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Writhing shadowy Old God tendrils emerging from behind his ritual cloak
      const tendrilCount = isRitualLord ? 6 : 3;
      for (let i = 0; i < tendrilCount; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const idx = Math.floor(i / 2);
        const wave = Math.sin(t * 4.2 + i * 1.7) * 14 * scale;
        ctx.strokeStyle = enemy.enraged ? 'rgba(153, 27, 27, 0.78)' : 'rgba(24, 24, 34, 0.82)';
        ctx.lineWidth = (4.8 - idx * 0.8) * scale;
        ctx.beginPath();
        ctx.moveTo(side * w * 0.22, -h * (0.42 + idx * 0.16) + hover);
        ctx.quadraticCurveTo(
          side * w * (0.68 + idx * 0.14),
          -h * (0.58 + idx * 0.12) + hover + wave,
          side * w * (0.98 + idx * 0.16),
          -h * (0.48 + idx * 0.2) + hover - wave * 0.8
        );
        ctx.stroke();
      }

      // 3 Orbiting Bleeding Eldritch Eye-Totems
      for (let i = 0; i < 3; i++) {
        const a = t * (enemy.enraged ? 3.4 : 2.3) + (i * Math.PI * 2) / 3;
        const ox = Math.cos(a) * w * 0.84;
        const oy = -h * 0.62 + hover + Math.sin(a) * 18 * scale;
        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.arc(ox, oy, 7 * scale, 0, Math.PI * 2);
        ctx.fill();
        drawEyeGlow(ctx, ox, oy, 4.5 * scale, i === 0 || enemy.enraged ? '#ff1e42' : '#4ade80');
      }

      // Tattered Black-and-Blood Ritual Vestments stitched with bone ribs
      roundedPoly(
        ctx,
        [
          [-w * 0.48, -h * 0.8 + hover],
          [w * 0.44, -h * 0.8 + hover],
          [w * 0.62, -h * 0.04 + hover],
          [w * 0.2, -h * 0.18 + hover],
          [0, -h * 0.06 + hover],
          [-w * 0.22, -h * 0.18 + hover],
          [-w * 0.64, -h * 0.04 + hover],
        ],
        pick('#160d14'),
        '#7f1d1d',
        2
      );
      // Glowing crimson ritual sigil down front of robe
      ctx.strokeStyle = enemy.enraged ? '#ff334b' : '#22c55e';
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.72 + hover);
      ctx.lineTo(0, -h * 0.24 + hover);
      ctx.moveTo(-w * 0.16, -h * 0.56 + hover);
      ctx.lineTo(w * 0.16, -h * 0.56 + hover);
      ctx.stroke();

      // Grotesque Antlered Skull-Headdress & Gnarled Goblin Face beneath
      roundedPoly(ctx, [[-w * 0.34, -h * 1.04 + hover], [w * 0.36, -h * 1.04 + hover], [w * 0.4, -h * 0.72 + hover], [-w * 0.32, -h * 0.72 + hover]], pick('#e7e5e4'), '#292524', 1.6);
      // Towering gnarled bone antlers
      limb(ctx, -w * 0.28, -h * 1.0 + hover, -w * 0.66, -h * 1.38 + hover, 4.5 * scale, '#a8a29e');
      limb(ctx, -w * 0.48, -h * 1.2 + hover, -w * 0.76, -h * 1.24 + hover, 3 * scale, '#a8a29e');
      limb(ctx, w * 0.28, -h * 1.0 + hover, w * 0.66, -h * 1.38 + hover, 4.5 * scale, '#a8a29e');
      limb(ctx, w * 0.48, -h * 1.2 + hover, w * 0.76, -h * 1.24 + hover, 3 * scale, '#a8a29e');
      // 3 glowing eldritch eyes on the High Shaman's skull-mask
      drawEyeGlow(ctx, -w * 0.04, -h * 0.86 + hover, 3.4 * scale, '#ff1e42');
      drawEyeGlow(ctx, w * 0.2, -h * 0.86 + hover, 3.8 * scale, '#ff1e42');
      drawEyeGlow(ctx, w * 0.08, -h * 0.96 + hover, 3 * scale, '#4ade80');

      // Gnarled Bone-and-Living-Eye Ritual Staff
      const staffTopY = -h * 1.02 + hover + windupLift * 0.45;
      limb(ctx, w * 0.48, -h * 0.06 + hover, w * 0.56, staffTopY, 5 * scale, '#574234');
      // Clawed bone cradle holding a pulsing crimson Old God Eye!
      ctx.strokeStyle = '#e7e5e4';
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.arc(w * 0.56, staffTopY - 4 * scale, 11 * scale, 0.2, Math.PI - 0.2);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.56, staffTopY - 6 * scale, (isCharging ? 12 : 8) * scale, enemy.enraged ? '#ff1e42' : '#4ade80');
      break;
    }

    case 'boss_goblin_behemoth': {
      // Grimjaw the Siege-Hulk — Massive Battering-Ram Gauntlet Ogre
      const skin = pick('#365226');
      const iron = pick('#334155');
      drawBipedLegs(ctx, -h * 0.3, w, stridePhase * 0.8, isMoving, isAirborne, '#292524', iron, 9 * scale);
      roundedPoly(ctx, [[-w * 0.56, -h * 0.84 + bob], [w * 0.56, -h * 0.84 + bob], [w * 0.44, -h * 0.28], [-w * 0.46, -h * 0.28]], skin);
      roundedPoly(ctx, [[-w * 0.68, -h * 0.9 + bob], [-w * 0.24, -h * 0.86 + bob], [-w * 0.3, -h * 0.6 + bob], [-w * 0.66, -h * 0.64 + bob]], iron);
      roundedPoly(ctx, [[w * 0.24, -h * 0.86 + bob], [w * 0.68, -h * 0.9 + bob], [w * 0.66, -h * 0.64 + bob], [w * 0.3, -h * 0.6 + bob]], iron);
      roundedPoly(ctx, [[-w * 0.28, -h * 1.02 + bob], [w * 0.3, -h * 1.02 + bob], [w * 0.34, -h * 0.78 + bob], [-w * 0.26, -h * 0.78 + bob]], skin);
      ctx.fillStyle = iron;
      ctx.fillRect(-w * 0.16, -h * 0.86 + bob, w * 0.48, h * 0.1);
      drawEyeGlow(ctx, w * 0.14, -h * 0.92 + bob, 4 * scale, '#ff334b');
      const fistY = -h * 0.48 + bob + windupLift * 0.7;
      roundedPoly(ctx, [[w * 0.34, fistY - 14 * scale], [w * 0.84, fistY - 16 * scale], [w * 0.88, fistY + 16 * scale], [w * 0.34, fistY + 14 * scale]], '#64748b', '#e5a93c', 2);
      break;
    }

    case 'boss_goblin_warlord': {
      // Warchief Kragmash · Goblin King (HUGE Final Boss!)
      const skin = pick('#3c6e29');
      const iron = pick('#334155');
      drawFlowingCape(ctx, -w * 0.1, -h * 0.86 + bob, w * 1.24, h * 0.86, t, pick('#7f1d1d'), '#f97316');
      drawBipedLegs(ctx, -h * 0.32, w, stridePhase * 0.75, isMoving, isAirborne, iron, '#1e293b', 10 * scale);

      roundedPoly(ctx, [[-w * 0.54, -h * 0.82 + bob], [w * 0.54, -h * 0.82 + bob], [w * 0.44, -h * 0.28], [-w * 0.44, -h * 0.28]], skin);
      // Giant Skull-Trophy Shoulder Pauldrons
      ctx.beginPath();
      ctx.arc(-w * 0.48, -h * 0.78 + bob, w * 0.2, 0, Math.PI * 2);
      ctx.arc(w * 0.48, -h * 0.78 + bob, w * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = '#e7e5e4';
      ctx.fill();
      ctx.strokeStyle = '#090b12';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Crowned Horned Warlord Helm
      roundedPoly(ctx, [[-w * 0.3, -h * 1.02 + bob], [w * 0.32, -h * 1.02 + bob], [w * 0.34, -h * 0.78 + bob], [-w * 0.28, -h * 0.78 + bob]], skin);
      roundedPoly(ctx, [[-w * 0.34, -h * 0.98 + bob], [-w * 0.26, -h * 1.14 + bob], [0, -h * 1.04 + bob], [w * 0.26, -h * 1.14 + bob], [w * 0.34, -h * 0.98 + bob]], '#ffd166');
      roundedPoly(ctx, [[-w * 0.32, -h * 1.02 + bob], [-w * 0.58, -h * 1.28 + bob], [-w * 0.18, -h * 1.06 + bob]], '#f5f5f4');
      roundedPoly(ctx, [[w * 0.18, -h * 1.06 + bob], [w * 0.58, -h * 1.28 + bob], [w * 0.32, -h * 1.02 + bob]], '#f5f5f4');
      drawEyeGlow(ctx, w * 0.14, -h * 0.9 + bob, 4.6 * scale, '#ff334b');

      // Curved Warchief Bone War-Horn slung at hip + Enraged Molten Aura
      if (enemy.enraged) {
        const aura = ctx.createRadialGradient(0, -h * 0.55 + bob, 10, 0, -h * 0.55 + bob, w * 0.88);
        aura.addColorStop(0, 'rgba(249, 115, 22, 0.28)');
        aura.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, -h * 0.55 + bob, w * 0.88, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 4.5 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.22, -h * 0.42 + bob);
      ctx.quadraticCurveTo(-w * 0.46, -h * 0.34 + bob, -w * 0.36, -h * 0.18 + bob);
      ctx.stroke();

      // Colossal Molten-Edged War-Cleaver
      ctx.save();
      ctx.translate(w * 0.42, -h * 0.58 + bob + windupLift * 0.8);
      ctx.rotate(isCharging ? -0.65 : isSwinging ? 0.9 : 0.15);
      limb(ctx, 0, h * 0.36, 0, -h * 0.56, 6 * scale, '#5c3c24');
      roundedPoly(ctx, [[0, -h * 0.62], [w * 0.52, -h * 0.54], [w * 0.44, -h * 0.2], [0, -h * 0.26]], '#334155', '#f97316', 2.4);
      ctx.restore();
      break;
    }

    // =========================================================================
    // WEEPING NECROPOLIS — 5 UNIQUE BOSSES
    // =========================================================================
    case 'boss_gravedigger': {
      // Mortis the Gravedigger — Wide-Brimmed Undertaker with Coffin & Iron Grave-Spade!
      // Wooden Coffin strapped diagonally to back
      ctx.save();
      ctx.translate(-w * 0.32, -h * 0.56 + bob);
      ctx.rotate(-0.22);
      roundedPoly(ctx, [[-w * 0.2, -h * 0.38], [w * 0.2, -h * 0.38], [w * 0.26, -h * 0.14], [w * 0.16, h * 0.34], [-w * 0.16, h * 0.34], [-w * 0.26, -h * 0.14]], '#4a3222', '#1e140e', 1.8);
      ctx.restore();

      drawBipedLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, '#232826', '#141716', 6.5 * scale);
      roundedPoly(ctx, [[-w * 0.42, -h * 0.78 + bob], [w * 0.42, -h * 0.78 + bob], [w * 0.48, -h * 0.16], [-w * 0.46, -h * 0.16]], pick('#2d3330'));

      // Wide-Brimmed Pilgrim Hat & Shadowed Face
      roundedPoly(ctx, [[-w * 0.24, -h * 0.96 + bob], [w * 0.26, -h * 0.96 + bob], [w * 0.28, -h * 0.76 + bob], [-w * 0.24, -h * 0.76 + bob]], '#131615');
      roundedPoly(ctx, [[-w * 0.62, -h * 0.94 + bob], [w * 0.62, -h * 0.94 + bob], [w * 0.56, -h * 0.87 + bob], [-w * 0.56, -h * 0.87 + bob]], '#1b1f1e');
      roundedPoly(ctx, [[-w * 0.28, -h * 1.14 + bob], [w * 0.28, -h * 1.14 + bob], [w * 0.32, -h * 0.94 + bob], [-w * 0.32, -h * 0.94 + bob]], '#1b1f1e');
      drawEyeGlow(ctx, w * 0.12, -h * 0.84 + bob, 3.6 * scale, '#a7f3d0');

      // Swinging Oil Lantern on Hip
      drawEyeGlow(ctx, -w * 0.26, -h * 0.36 + bob + Math.sin(t * 6) * 3, 5 * scale, '#34d399');

      // Heavy Iron Grave-Spade
      ctx.save();
      ctx.translate(w * 0.36, -h * 0.56 + bob + windupLift * 0.7);
      ctx.rotate(isCharging ? -0.55 : isLunging ? 1.15 : 0.15);
      limb(ctx, 0, h * 0.42, 0, -h * 0.46, 4.5 * scale, '#785a46');
      roundedPoly(ctx, [[-w * 0.2, -h * 0.44], [w * 0.2, -h * 0.44], [w * 0.16, -h * 0.64], [0, -h * 0.74], [-w * 0.16, -h * 0.64]], '#94a3b8');
      ctx.restore();
      break;
    }

    case 'boss_banshee': {
      // Wailing Banshee — Flowing Spectral Bridal Queen with Sonic Ribbons!
      const hover = Math.sin(t * 4.2) * 7 * scale;
      ctx.save();
      ctx.globalAlpha *= 0.86;
      // Expanding sonic shimmer aura when charging wail
      if (isCharging) {
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, -h * 0.65 + hover, w * (0.65 + chargeProg * 0.45), 0, Math.PI * 2);
        ctx.stroke();
      }
      // Flowing Spectral Gown & Torn Silver Veil
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.84 + hover],
          [w * 0.38, -h * 0.84 + hover],
          [w * 0.62, -h * 0.04 + hover],
          [w * 0.18, -h * 0.22 + hover],
          [-w * 0.18, -h * 0.04 + hover],
          [-w * 0.68, -h * 0.14 + hover],
        ],
        pick('#164e63')
      );
      // Floating luminous hair tendrils
      roundedPoly(ctx, [[-w * 0.26, -h * 1.02 + hover], [-w * 0.72, -h * 0.86 + hover + Math.sin(t * 7) * 6], [-w * 0.48, -h * 0.56 + hover], [-w * 0.16, -h * 0.78 + hover]], '#a5f3fc');
      roundedPoly(ctx, [[-w * 0.24, -h * 1.02 + hover], [w * 0.24, -h * 1.02 + hover], [w * 0.24, -h * 0.78 + hover], [-w * 0.24, -h * 0.78 + hover]], '#ecfeff');
      // Silver Tiara Crown
      roundedPoly(ctx, [[-w * 0.24, -h * 1.02 + hover], [0, -h * 1.18 + hover], [w * 0.24, -h * 1.02 + hover]], '#cffafe');
      drawEyeGlow(ctx, w * 0.1, -h * 0.9 + hover, 4 * scale, '#22d3ee');
      ctx.restore();
      break;
    }

    case 'boss_executioner': {
      // Crypt Executioner — Pointed Crimson-Stained Hood & Colossal Headsman Cleaver
      drawBipedLegs(ctx, -h * 0.34, w, stridePhase * 0.85, isMoving, isAirborne, '#1f2937', '#111827', 8.5 * scale);
      roundedPoly(ctx, [[-w * 0.46, -h * 0.78 + bob], [w * 0.46, -h * 0.78 + bob], [w * 0.4, -h * 0.28], [-w * 0.4, -h * 0.28]], pick('#262d3a'));
      // Leather butcher apron
      ctx.fillStyle = '#4c1622';
      ctx.fillRect(-w * 0.3, -h * 0.68 + bob, w * 0.6, h * 0.5);
      // Pointed Executioner Hood
      roundedPoly(ctx, [[-w * 0.34, -h * 0.74 + bob], [0, -h * 1.2 + bob], [w * 0.34, -h * 0.74 + bob]], pick('#3b1520'));
      drawEyeGlow(ctx, w * 0.1, -h * 0.88 + bob, 3.8 * scale, '#ff334b');

      // Gargantuan Notched Executioner Greataxe
      ctx.save();
      ctx.translate(w * 0.38, -h * 0.56 + bob + windupLift * 0.75);
      ctx.rotate(isCharging ? -0.7 : isSwinging ? 0.95 : 0.18);
      limb(ctx, 0, h * 0.42, 0, -h * 0.56, 5.5 * scale, '#5c3c24');
      roundedPoly(ctx, [[0, -h * 0.64], [w * 0.54, -h * 0.58], [w * 0.58, -h * 0.22], [0, -h * 0.3]], '#cbd5e1', '#991b2e', 2);
      ctx.restore();
      break;
    }

    case 'boss_bone_reaver': {
      // Bone Reaver Lord — Skeletal Reaper Knight with Soul-Core Ribcage & Twin Curved Bone Scythe!
      drawFlowingCape(ctx, -w * 0.08, -h * 0.8 + bob, w * 1.15, h * 0.78, t, pick('#182436'), '#2dd4bf');
      drawBipedLegs(ctx, -h * 0.36, w, stridePhase, isMoving, isAirborne, '#1e293b', '#e7e5e4', 6.5 * scale);
      roundedPoly(ctx, [[-w * 0.4, -h * 0.78 + bob], [w * 0.4, -h * 0.78 + bob], [w * 0.32, -h * 0.32], [-w * 0.32, -h * 0.32]], '#151f2e');
      // Glowing Soul Core behind Exposed Ribcage
      drawEyeGlow(ctx, 0, -h * 0.56 + bob, 6.5 * scale, '#2dd4bf');
      ctx.fillStyle = pick('#e7e5e4');
      for (let r = 0; r < 4; r++) {
        ctx.fillRect(-w * 0.34, -h * (0.7 - r * 0.09) + bob, w * 0.68, 3.2 * scale);
      }
      // Horned Skull Helm
      roundedPoly(ctx, [[-w * 0.28, -h * 1.02 + bob], [w * 0.28, -h * 1.02 + bob], [w * 0.3, -h * 0.78 + bob], [-w * 0.26, -h * 0.78 + bob]], pick('#e7e5e4'));
      roundedPoly(ctx, [[-w * 0.24, -h * 0.98 + bob], [-w * 0.48, -h * 1.2 + bob], [-w * 0.1, -h * 1.02 + bob]], '#94a3b8');
      roundedPoly(ctx, [[w * 0.1, -h * 1.02 + bob], [w * 0.48, -h * 1.2 + bob], [w * 0.24, -h * 0.98 + bob]], '#94a3b8');
      drawEyeGlow(ctx, w * 0.12, -h * 0.9 + bob, 3.8 * scale, '#2dd4bf');

      // Colossal Curved Bone Scythe
      ctx.save();
      ctx.translate(w * 0.36, -h * 0.56 + bob + windupLift * 0.6);
      ctx.rotate(isCharging ? -0.6 : isSwinging ? 0.95 : 0.14);
      limb(ctx, 0, h * 0.46, 0, -h * 0.56, 4.5 * scale, '#78716c');
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.56);
      ctx.quadraticCurveTo(w * 0.96, -h * 0.66, w * 0.78, -h * 0.14);
      ctx.quadraticCurveTo(w * 0.54, -h * 0.42, 0, -h * 0.38);
      ctx.closePath();
      ctx.fillStyle = '#e7e5e4';
      ctx.fill();
      ctx.strokeStyle = '#2dd4bf';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'boss_necromancer': {
      // Vespera · Arch-Necromancer (HUGE Final Boss!)
      const hover = Math.sin(t * 3.0) * 6 * scale;
      const glow = enemy.enraged ? '#ff334b' : '#2dd4bf';
      // Dual Counter-Rotating Phylactery Orbital Rings!
      ctx.save();
      ctx.translate(0, -h * 0.8 + hover);
      ctx.rotate(t * 1.4);
      ctx.strokeStyle = glow;
      ctx.lineWidth = 3.5 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.68, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.fillStyle = i % 2 === 0 ? '#ffd166' : glow;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * w * 0.68, Math.sin(a) * w * 0.68, 4.5 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Towering Sovereign Necromancer Vestments
      roundedPoly(
        ctx,
        [
          [-w * 0.52, -h * 0.84 + hover],
          [w * 0.48, -h * 0.84 + hover],
          [w * 0.72, -h * 0.02 + hover],
          [w * 0.18, -h * 0.16 + hover],
          [-w * 0.18, -h * 0.04 + hover],
          [-w * 0.78, -h * 0.02 + hover],
        ],
        pick('#0e2928')
      );
      // Rib-Bone Mantle Shoulder Collar
      roundedPoly(ctx, [[-w * 0.56, -h * 0.84 + hover], [w * 0.52, -h * 0.84 + hover], [w * 0.4, -h * 0.7 + hover], [-w * 0.44, -h * 0.7 + hover]], '#e7e5e4');
      // Crescent Crown & Shadowed Lich Visage
      roundedPoly(ctx, [[-w * 0.28, -h * 1.02 + hover], [w * 0.28, -h * 1.02 + hover], [w * 0.3, -h * 0.8 + hover], [-w * 0.28, -h * 0.8 + hover]], '#111b1e');
      roundedPoly(ctx, [[-w * 0.34, -h * 1.0 + hover], [-w * 0.42, -h * 1.2 + hover], [-w * 0.14, -h * 1.04 + hover], [0, -h * 1.18 + hover], [w * 0.14, -h * 1.04 + hover], [w * 0.42, -h * 1.2 + hover], [w * 0.34, -h * 1.0 + hover]], '#ffd166');
      drawEyeGlow(ctx, w * 0.1, -h * 0.9 + hover, 5 * scale, glow);

      // Towering Soul-Lantern Scythe Staff
      limb(ctx, w * 0.48, -h * 0.06 + hover, w * 0.52, -h * 1.0 + hover + windupLift * 0.4, 5.5 * scale, '#57534e');
      drawEyeGlow(ctx, w * 0.52, -h * 1.02 + hover + windupLift * 0.4, (isCharging ? 13 : 9.5) * scale, glow);
      break;
    }

    // =========================================================================
    // BRIMSTONE SANCTUM — 5 UNIQUE BOSSES
    // =========================================================================
    case 'boss_cinder_warden': {
      // Cinder Warden — Chained Iron-Grate Furnace Jailer!
      drawFlowingCape(ctx, -w * 0.08, -h * 0.8 + bob, w * 1.05, h * 0.76, t, pick('#7c2d12'), '#fb923c');
      drawBipedLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, '#2b1d1c', '#181010', 7.5 * scale);
      roundedPoly(ctx, [[-w * 0.44, -h * 0.78 + bob], [w * 0.44, -h * 0.78 + bob], [w * 0.38, -h * 0.3], [-w * 0.38, -h * 0.3]], pick('#332322'));
      // Glowing Furnace Grate Helmet (Fire burning inside iron bars!)
      roundedPoly(ctx, [[-w * 0.3, -h * 1.04 + bob], [w * 0.3, -h * 1.04 + bob], [w * 0.32, -h * 0.78 + bob], [-w * 0.3, -h * 0.78 + bob]], '#1f1616');
      ctx.fillStyle = '#f97316';
      ctx.fillRect(-w * 0.2, -h * 0.98 + bob, w * 0.44, h * 0.16);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-w * 0.12, -h * 0.94 + bob, w * 0.28, h * 0.08);
      // Vertical iron cage bars across face
      ctx.fillStyle = '#1f1616';
      for (let b = -1; b <= 2; b++) {
        ctx.fillRect(b * w * 0.11, -h * 1.02 + bob, 3 * scale, h * 0.22);
      }

      // Chained Flaming Censer-Flail
      const flailX = isLunging ? w * 0.95 : w * 0.56;
      const flailY = -h * 0.54 + bob + windupLift * 0.6;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3 * scale;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      ctx.moveTo(w * 0.26, -h * 0.58 + bob);
      ctx.lineTo(flailX, flailY);
      ctx.stroke();
      ctx.setLineDash([]);
      drawEyeGlow(ctx, flailX, flailY, 9 * scale, '#f97316');
      break;
    }

    case 'boss_pyre_matriarch': {
      // Pyre Matriarch — Floating Flame-Crowned Priestess with 3 Orbiting Ember Orbs!
      const hover = Math.sin(t * 4.0) * 6 * scale;
      for (let i = 0; i < 3; i++) {
        const a = t * 3.0 + (i * Math.PI * 2) / 3;
        drawEyeGlow(ctx, Math.cos(a) * w * 0.74, -h * 0.65 + hover + Math.sin(a) * 14 * scale, 5.5 * scale, '#f97316');
      }
      roundedPoly(ctx, [[-w * 0.42, -h * 0.8 + hover], [w * 0.4, -h * 0.8 + hover], [w * 0.58, -h * 0.04 + hover], [0, -h * 0.16 + hover], [-w * 0.62, -h * 0.04 + hover]], pick('#4c1212'), '#f97316', 1.6);
      // Crown of Living Flame Horns
      roundedPoly(ctx, [[-w * 0.24, -h * 1.0 + hover], [w * 0.24, -h * 1.0 + hover], [w * 0.26, -h * 0.78 + hover], [-w * 0.24, -h * 0.78 + hover]], '#2a0c0e');
      roundedPoly(ctx, [[-w * 0.24, -h * 0.98 + hover], [-w * 0.44, -h * 1.24 + hover], [-w * 0.06, -h * 1.02 + hover]], '#f97316');
      roundedPoly(ctx, [[w * 0.06, -h * 1.02 + hover], [w * 0.44, -h * 1.24 + hover], [w * 0.24, -h * 0.98 + hover]], '#f97316');
      drawEyeGlow(ctx, w * 0.1, -h * 0.89 + hover, 4.2 * scale, '#fef08a');
      break;
    }

    case 'boss_slag_titan': {
      // Slag Colossus — Hulking Asymmetric Molten Basalt Golem!
      const rock = pick('#2b201e');
      drawBipedLegs(ctx, -h * 0.28, w, stridePhase * 0.75, isMoving, isAirborne, rock, '#171010', 11 * scale);
      // Craggy Volcanic Torso
      roundedPoly(ctx, [[-w * 0.58, -h * 0.86 + bob], [-w * 0.34, -h * 0.94 + bob], [w * 0.38, -h * 0.92 + bob], [w * 0.58, -h * 0.82 + bob], [w * 0.48, -h * 0.26], [-w * 0.48, -h * 0.26]], rock);
      // Pouring Molten Lava Chest Veins
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 4.5 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.36, -h * 0.74 + bob);
      ctx.lineTo(0, -h * 0.62 + bob);
      ctx.lineTo(w * 0.36, -h * 0.74 + bob);
      ctx.moveTo(0, -h * 0.62 + bob);
      ctx.lineTo(0, -h * 0.32 + bob);
      ctx.stroke();
      // Small sunken molten head
      roundedPoly(ctx, [[-w * 0.26, -h * 1.04 + bob], [w * 0.28, -h * 1.04 + bob], [w * 0.3, -h * 0.84 + bob], [-w * 0.26, -h * 0.84 + bob]], rock);
      drawEyeGlow(ctx, w * 0.12, -h * 0.94 + bob, 4.5 * scale, '#fef08a');
      // Colossal Asymmetric Magma Fist
      const fistY = -h * 0.44 + bob + windupLift * 0.8;
      roundedPoly(ctx, [[w * 0.36, fistY - 18 * scale], [w * 0.88, fistY - 20 * scale], [w * 0.92, fistY + 20 * scale], [w * 0.34, fistY + 18 * scale]], rock, '#f97316', 2.6);
      break;
    }

    case 'boss_infernal_knight': {
      // Ashen Dread-Knight — Sleek Demon Plate Knight with Swept Bull-Horns & Blazing Claymore!
      drawFlowingCape(ctx, -w * 0.08, -h * 0.82 + bob, w * 1.18, h * 0.82, t * 1.2, pick('#7f1d1d'), '#f97316');
      drawBipedLegs(ctx, -h * 0.36, w, stridePhase, isMoving, isAirborne, '#211316', '#120a0c', 6.5 * scale);
      roundedPoly(ctx, [[-w * 0.4, -h * 0.8 + bob], [w * 0.4, -h * 0.8 + bob], [w * 0.32, -h * 0.32], [-w * 0.32, -h * 0.32]], pick('#261519'));
      ctx.fillStyle = '#f97316';
      ctx.fillRect(-w * 0.24, -h * 0.62 + bob, w * 0.48, 4.5 * scale);

      // Swept Bull-Horned Demon Helm
      roundedPoly(ctx, [[-w * 0.26, -h * 1.02 + bob], [w * 0.26, -h * 1.02 + bob], [w * 0.3, -h * 0.78 + bob], [-w * 0.26, -h * 0.78 + bob]], '#1c0f12');
      roundedPoly(ctx, [[-w * 0.22, -h * 0.96 + bob], [-w * 0.58, -h * 1.2 + bob], [-w * 0.14, -h * 1.02 + bob]], '#fb923c');
      roundedPoly(ctx, [[w * 0.14, -h * 1.02 + bob], [w * 0.58, -h * 1.2 + bob], [w * 0.22, -h * 0.96 + bob]], '#fb923c');
      drawEyeGlow(ctx, w * 0.12, -h * 0.9 + bob, 3.8 * scale, '#f97316');

      // Towering Volcanic Claymore
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.56 + bob + windupLift * 0.6);
      ctx.rotate(isCharging ? -0.65 : isSwinging ? 0.95 : 0.16);
      roundedPoly(ctx, [[-4 * scale, 12 * scale], [4 * scale, 12 * scale], [6 * scale, -h * 0.62], [0, -h * 0.76], [-6 * scale, -h * 0.62]], '#f97316', '#fef08a', 1.8);
      ctx.restore();
      break;
    }

    case 'boss_forge_lord': {
      // IGNIS · COLOSSAL MAGMA-CORE GOLEM (HUGE Living Volcanic Fire Golem Final Boss!)
      const obsidian = pick('#180e0e');
      const basalt = pick('#2b1714');
      const isOverdrive = enemy.hp <= enemy.maxHp * 0.34;
      const coreColor = isOverdrive ? '#fef9c3' : enemy.enraged ? '#fde047' : '#f97316';
      const seamColor = isOverdrive ? '#fde047' : enemy.enraged ? '#fb923c' : '#ea580c';
      const corePulse = 0.8 + Math.sin(t * (isOverdrive ? 12 : 6.5)) * 0.2;

      // Blazing volcanic core aura radiating behind the Colossal Fire Golem!
      ctx.save();
      const auraG = ctx.createRadialGradient(0, -h * 0.56 + bob, w * 0.15, 0, -h * 0.56 + bob, w * 1.12);
      auraG.addColorStop(0, isOverdrive ? 'rgba(254, 240, 138, 0.55)' : 'rgba(249, 115, 22, 0.42)');
      auraG.addColorStop(0.55, 'rgba(220, 38, 38, 0.22)');
      auraG.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = auraG;
      ctx.beginPath();
      ctx.arc(0, -h * 0.56 + bob, w * 1.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Pillar-thick magma-veined obsidian legs stomping the crater floor
      drawBipedLegs(ctx, -h * 0.34, w * 1.05, stridePhase * 0.65, isMoving, isAirborne, obsidian, basalt, 15 * scale);
      // Glowing lava cracks on shins
      ctx.strokeStyle = seamColor;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.24, -h * 0.28);
      ctx.lineTo(-w * 0.28, -h * 0.06);
      ctx.moveTo(w * 0.24, -h * 0.28);
      ctx.lineTo(w * 0.28, -h * 0.06);
      ctx.stroke();

      // Gargantuan jagged obsidian boulder torso!
      roundedPoly(
        ctx,
        [
          [-w * 0.64, -h * 0.88 + bob],
          [0, -h * 0.96 + bob],
          [w * 0.64, -h * 0.88 + bob],
          [w * 0.52, -h * 0.28 + bob * 0.5],
          [0, -h * 0.22 + bob * 0.5],
          [-w * 0.52, -h * 0.28 + bob * 0.5],
        ],
        obsidian,
        seamColor,
        2.6
      );

      // Blazing Exposed SUN-BRIGHT VOLCANIC MAGMA-CORE inside stone ribcage!
      ctx.save();
      const heartG = ctx.createRadialGradient(0, -h * 0.58 + bob, 4, 0, -h * 0.58 + bob, w * 0.42);
      heartG.addColorStop(0, '#ffffff');
      heartG.addColorStop(0.35, coreColor);
      heartG.addColorStop(0.75, '#ea580c');
      heartG.addColorStop(1, 'rgba(185, 28, 28, 0)');
      ctx.fillStyle = heartG;
      ctx.beginPath();
      ctx.arc(0, -h * 0.58 + bob, w * 0.42 * corePulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Cracked obsidian chest ribs framing the glowing lava core
      for (const side of [-1, 1]) {
        for (let r = 0; r < 3; r++) {
          const ry = -h * (0.74 - r * 0.12) + bob;
          roundedPoly(
            ctx,
            [
              [side * w * 0.54, ry - 4 * scale],
              [side * w * 0.16, ry + 2 * scale],
              [side * w * 0.2, ry + 11 * scale],
              [side * w * 0.5, ry + 7 * scale],
            ],
            basalt,
            seamColor,
            1.4
          );
        }
      }

      // Twin Volcanic Caldera-Vent Mountain Shoulders spewing blazing fire plumes!
      for (const side of [-1, 1]) {
        roundedPoly(
          ctx,
          [
            [side * w * 0.36, -h * 0.88 + bob],
            [side * w * 0.56, -h * 1.12 + bob],
            [side * w * 0.78, -h * 0.98 + bob],
            [side * w * 0.74, -h * 0.68 + bob],
            [side * w * 0.36, -h * 0.66 + bob],
          ],
          basalt,
          seamColor,
          2
        );
        // Erupting shoulder volcano fire plumes
        const flameH = (26 + Math.sin(t * 11 + side * 2) * 10) * scale;
        ctx.fillStyle = coreColor;
        ctx.beginPath();
        ctx.moveTo(side * w * 0.48, -h * 1.04 + bob);
        ctx.lineTo(side * w * 0.62, -h * 1.08 - flameH + bob);
        ctx.lineTo(side * w * 0.74, -h * 1.0 + bob);
        ctx.closePath();
        ctx.fill();
      }

      // Orbiting floating fiery obsidian crown-shards around the Golem's volcanic head!
      for (let i = 0; i < 4; i++) {
        const ang = t * 2.2 + (i * Math.PI) / 2;
        const sx = Math.cos(ang) * w * 0.46;
        const sy = -h * 1.12 + Math.sin(ang) * 9 * scale + bob;
        roundedPoly(
          ctx,
          [
            [sx, sy - 10 * scale],
            [sx + 6 * scale, sy],
            [sx, sy + 8 * scale],
            [sx - 6 * scale, sy],
          ],
          obsidian,
          coreColor,
          1.8
        );
      }

      // Horned Cracked Basalt Golem Head + Blazing Molten Jaw & Eyes
      roundedPoly(
        ctx,
        [
          [-w * 0.28, -h * 1.12 + bob],
          [0, -h * 1.2 + bob],
          [w * 0.28, -h * 1.12 + bob],
          [w * 0.32, -h * 0.86 + bob],
          [-w * 0.32, -h * 0.86 + bob],
        ],
        obsidian,
        coreColor,
        2.2
      );
      // Glowing molten furnace maw
      ctx.fillStyle = coreColor;
      ctx.fillRect(-w * 0.14, -h * 0.94 + bob, w * 0.32, 6 * scale);
      drawEyeGlow(ctx, w * 0.12, -h * 1.03 + bob, 6 * scale, coreColor);
      drawEyeGlow(ctx, -w * 0.08, -h * 1.03 + bob, 4.5 * scale, seamColor);

      // Rear Colossal Magma Fist (swinging counter-balance)
      const backArmAngle = isCharging ? 0.55 : isSwinging ? -0.5 : -0.18 + Math.sin(t * 3.5) * 0.1;
      ctx.save();
      ctx.translate(-w * 0.56, -h * 0.68 + bob);
      ctx.rotate(backArmAngle);
      limb(ctx, 0, 0, -w * 0.12, h * 0.34, 14 * scale, basalt);
      roundedPoly(
        ctx,
        [
          [-w * 0.32, h * 0.26],
          [w * 0.06, h * 0.26],
          [w * 0.08, h * 0.48],
          [-w * 0.3, h * 0.48],
        ],
        obsidian,
        coreColor,
        2.8
      );
      ctx.restore();

      // Lead Colossal Molten Obsidian Golem Fist & Volcanic Smashing Gauntlet!
      ctx.save();
      ctx.translate(w * 0.54, -h * 0.66 + bob + windupLift * 0.9);
      ctx.rotate(isCharging ? -0.95 : isSwinging ? 0.95 : 0.16);
      limb(ctx, 0, 0, w * 0.12, h * 0.36, 15 * scale, basalt);
      // Gargantuan molten rock-fist glowing incandescent orange-gold
      roundedPoly(
        ctx,
        [
          [-w * 0.1, h * 0.24],
          [w * 0.38, h * 0.22],
          [w * 0.44, h * 0.52],
          [-w * 0.12, h * 0.5],
        ],
        '#29120e',
        coreColor,
        3.4
      );
      // Glowing molten knuckle cracks
      ctx.fillStyle = coreColor;
      ctx.fillRect(w * 0.04, h * 0.32, w * 0.24, 6 * scale);
      ctx.fillRect(w * 0.08, h * 0.42, w * 0.2, 5 * scale);
      ctx.restore();
      break;
    }

    // =========================================================================
    // ECLIPSE CITADEL — 8 BESPOKE SOVEREIGN DUO-BOSSES & BIG BAD FINAL END BOSS
    // =========================================================================
    case 'boss_eclipse_blade': {
      // SERAPHINE · THE GILDED DAWN-REAPER
      const armor = pick('#1c1026');
      const gold = enemy.enraged ? '#fef08a' : '#fbbf24';
      const bladeCol = enemy.enraged ? '#ff334b' : '#fde047';
      const hover = Math.sin(t * 4.2) * 3 * scale;
      // Orbiting Dawn Crescent Halo behind shoulders
      ctx.save();
      ctx.translate(0, -h * 0.72 + hover);
      ctx.rotate(Math.sin(t * 2.2) * 0.14);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.62, Math.PI * 0.85, Math.PI * 2.15);
      ctx.stroke();
      ctx.restore();
      // Twin Crimson-Gold Silk Ribbons flowing behind
      drawFlowingCape(ctx, -w * 0.16, -h * 0.64, w * 0.54, h * 0.6, t * 1.4, '#7f1d1d', '#fbbf24');
      // Sleek Armored Torso & Greaves
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 0.72],
          [w * 0.26, -h * 0.72],
          [w * 0.34, -h * 0.04],
          [-w * 0.32, -h * 0.04],
        ],
        armor,
        gold,
        2.0
      );
      // Dawn-Crested Helm
      roundedPoly(
        ctx,
        [
          [-w * 0.18, -h * 0.96],
          [w * 0.2, -h * 0.94],
          [w * 0.16, -h * 0.72],
          [-w * 0.16, -h * 0.72],
        ],
        '#f8fafc',
        gold,
        1.8
      );
      // Twin Sweeping Dawn-Crown Horns
      roundedPoly(ctx, [[-w * 0.14, -h * 0.94], [-w * 0.42, -h * 1.14], [-w * 0.06, -h * 0.88]], gold, '#7f1d1d', 1.4);
      roundedPoly(ctx, [[w * 0.14, -h * 0.94], [w * 0.44, -h * 1.12], [w * 0.08, -h * 0.86]], gold, '#7f1d1d', 1.4);
      drawEyeGlow(ctx, w * 0.08, -h * 0.83, 4.2 * scale, enemy.enraged ? '#ff334b' : '#fde047');
      // Dual Radiant Crescent Twinblades
      ctx.save();
      ctx.translate(w * 0.28, -h * 0.52 + windupLift * 0.6);
      ctx.rotate(isSwinging ? 0.55 : isCharging ? -0.65 : -0.2);
      roundedPoly(
        ctx,
        [
          [-4 * scale, 0],
          [w * 0.88, -h * 0.24],
          [w * 0.62, -h * 0.02],
          [4 * scale, 8 * scale],
        ],
        bladeCol,
        '#ffffff',
        1.8
      );
      ctx.restore();
      ctx.save();
      ctx.translate(-w * 0.26, -h * 0.46 - windupLift * 0.4);
      ctx.rotate(isSwinging ? -0.5 : 0.35);
      roundedPoly(
        ctx,
        [
          [0, 0],
          [-w * 0.66, -h * 0.18],
          [-w * 0.44, 4 * scale],
        ],
        gold,
        '#f43f5e',
        1.6
      );
      ctx.restore();
      break;
    }

    case 'boss_eclipse_warden': {
      // VALKOR · KEEPER OF SHATTERED CROWNS
      const plate = pick('#181124');
      const gold = enemy.enraged ? '#fef08a' : '#f59e0b';
      const crimson = '#881337';
      drawFlowingCape(ctx, -w * 0.24, -h * 0.72, w * 0.66, h * 0.68, t * 0.9, crimson, gold);
      // Colossal Sovereign Armor Body
      roundedPoly(
        ctx,
        [
          [-w * 0.38, -h * 0.76],
          [w * 0.38, -h * 0.76],
          [w * 0.44, -h * 0.02],
          [-w * 0.42, -h * 0.02],
        ],
        plate,
        gold,
        2.4
      );
      // Heavy Gilded Pauldrons
      roundedPoly(ctx, [[-w * 0.54, -h * 0.78], [-w * 0.16, -h * 0.82], [-w * 0.2, -h * 0.56], [-w * 0.48, -h * 0.58]], '#2e1065', gold, 2.0);
      roundedPoly(ctx, [[w * 0.16, -h * 0.82], [w * 0.54, -h * 0.78], [w * 0.48, -h * 0.58], [w * 0.2, -h * 0.56]], '#2e1065', gold, 2.0);
      // Greathelm & Orbiting Shattered Crown Shards
      roundedPoly(ctx, [[-w * 0.2, -h * 0.98], [w * 0.2, -h * 0.98], [w * 0.22, -h * 0.74], [-w * 0.22, -h * 0.74]], '#0f0720', gold, 2.0);
      drawEyeGlow(ctx, w * 0.07, -h * 0.86, 4.5 * scale, enemy.enraged ? '#ff334b' : '#fde047');
      for (let i = 0; i < 5; i++) {
        const a = t * 1.8 + (i / 5) * Math.PI * 2;
        const cx = Math.cos(a) * w * 0.42;
        const cy = -h * 1.04 + Math.sin(a) * 8 * scale;
        roundedPoly(ctx, [[cx, cy - 10 * scale], [cx + 5 * scale, cy + 4 * scale], [cx - 5 * scale, cy + 4 * scale]], gold, '#fffbeb', 1.2);
      }
      // Colossal Sovereign Scepter-Halberd
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.54 + windupLift * 0.7);
      ctx.rotate(isSwinging ? 0.65 : isCharging ? -0.45 : -0.1);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 4.5 * scale;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.45);
      ctx.lineTo(0, -h * 0.58);
      ctx.stroke();
      roundedPoly(
        ctx,
        [
          [-14 * scale, -h * 0.54],
          [0, -h * 0.74],
          [18 * scale, -h * 0.52],
          [0, -h * 0.42],
        ],
        enemy.enraged ? '#ff334b' : '#fde047',
        '#ffffff',
        1.8
      );
      ctx.restore();
      break;
    }

    case 'boss_eclipse_bellkeeper': {
      // CHRONOS-BELL · THE TOLL-ARCHON (Floating Colossal Astral Bell Construct)
      const hover = Math.sin(t * 3.1 + enemy.id) * 6 * scale;
      const sway = Math.sin(t * 4.4) * (isCharging ? 0.18 : 0.07);
      ctx.save();
      ctx.translate(0, -h * 0.52 + hover);
      ctx.rotate(sway);
      // Rotating Astral Clockwork Ring behind the Bell
      ctx.save();
      ctx.rotate(t * (enemy.enraged ? 1.8 : 0.9));
      ctx.strokeStyle = enemy.enraged ? '#fde047' : '#c084fc';
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.arc(0, -h * 0.08, w * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.fillStyle = '#fde047';
        ctx.fillRect(Math.cos(a) * w * 0.75 - 2 * scale, -h * 0.08 + Math.sin(a) * w * 0.75 - 2 * scale, 4 * scale, 4 * scale);
      }
      ctx.restore();
      // Tattered Violet Astral Vestments below Bell
      drawFlowingCape(ctx, -w * 0.28, h * 0.16, w * 0.56, h * 0.34, t * 1.5, '#3b0764', '#c084fc');
      // Colossal Ornate Astral-Bronze Cathedral Bell Body
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 0.42],
          [w * 0.24, -h * 0.42],
          [w * 0.48, h * 0.18],
          [-w * 0.48, h * 0.18],
        ],
        pick('#312e81'),
        '#fbbf24',
        2.6
      );
      // Glowing Bell Crown Arch & Core Rune Eye
      roundedPoly(ctx, [[-w * 0.16, -h * 0.56], [w * 0.16, -h * 0.56], [w * 0.22, -h * 0.4], [-w * 0.22, -h * 0.4]], '#f59e0b', '#fef08a', 1.8);
      drawEyeGlow(ctx, 0, -h * 0.12, (isCharging ? 9.5 : 6.5) * scale, enemy.enraged ? '#fde047' : '#e879f9');
      // Swinging Molten Bell Clapper
      const clapperX = Math.sin(t * 7.5) * w * 0.22;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.05);
      ctx.lineTo(clapperX, h * 0.3);
      ctx.stroke();
      ctx.fillStyle = enemy.enraged ? '#ff334b' : '#fde047';
      ctx.beginPath();
      ctx.arc(clapperX, h * 0.32, 8 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    case 'boss_eclipse_seraph': {
      // AURELIA · SIX-WINGED RIFT-SERAPH (Radiant 6-Wing Celestial Sovereign)
      const hover = Math.sin(t * 3.8 + enemy.id) * 6 * scale;
      const flap = Math.sin(t * (enemy.enraged ? 10 : 6.5)) * 12 * scale;
      ctx.save();
      ctx.translate(0, hover);
      // 3 Pairs of Radiant Feathered Light-Wings (6 Wings Total!)
      const wingTiers = [
        { y: -h * 0.78, span: w * 1.05, lift: -h * 0.26 - flap, col: '#fef08a' },
        { y: -h * 0.6, span: w * 0.92, lift: -h * 0.04 + flap * 0.6, col: '#38bdf8' },
        { y: -h * 0.44, span: w * 0.72, lift: h * 0.14 - flap * 0.4, col: '#c084fc' },
      ];
      for (const wt of wingTiers) {
        for (const side of [-1, 1] as const) {
          roundedPoly(
            ctx,
            [
              [side * w * 0.12, wt.y],
              [side * wt.span, wt.y + wt.lift],
              [side * wt.span * 0.74, wt.y + wt.lift + 18 * scale],
              [side * w * 0.14, wt.y + 12 * scale],
            ],
            wt.col,
            '#ffffff',
            1.5
          );
        }
      }
      // White-Obsidian Seraphic Robes
      roundedPoly(
        ctx,
        [
          [-w * 0.2, -h * 0.76],
          [w * 0.2, -h * 0.76],
          [w * 0.3, -h * 0.08],
          [-w * 0.3, -h * 0.08],
        ],
        pick('#f1f5f9'),
        '#fbbf24',
        2.0
      );
      // Celestial Visor Head & Radiant Halo Crown
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, -h * 0.86, w * 0.17, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.ellipse(0, -h * 1.04, w * 0.28, 6 * scale, 0, 0, Math.PI * 2);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.05, -h * 0.86, 4.2 * scale, enemy.enraged ? '#fde047' : '#38bdf8');
      // Twin Light-Lance Spears
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.26, -h * 0.25);
      ctx.lineTo(w * 0.56, -h * 0.95);
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'boss_eclipse_titan': {
      // HELIOS-KRAG · THE SOLAR-ANVIL TITAN (Colossal Molten Obsidian Forge Juggernaut)
      const rock = pick('#1c1110');
      const lava = enemy.enraged ? '#fef08a' : '#f97316';
      // Rotating Solar-Gear Back Crest
      ctx.save();
      ctx.translate(0, -h * 0.76);
      ctx.rotate(t * (enemy.enraged ? 2.4 : 1.1));
      ctx.strokeStyle = lava;
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.56, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.fillStyle = '#fde047';
        ctx.fillRect(Math.cos(a) * w * 0.58 - 4 * scale, Math.sin(a) * w * 0.58 - 4 * scale, 8 * scale, 8 * scale);
      }
      ctx.restore();
      // Massive Anvil-Shaped Obsidian Torso
      roundedPoly(
        ctx,
        [
          [-w * 0.48, -h * 0.82],
          [w * 0.48, -h * 0.82],
          [w * 0.38, -h * 0.02],
          [-w * 0.38, -h * 0.02],
        ],
        rock,
        lava,
        2.8
      );
      // Blazing Furnace Chest-Core
      drawEyeGlow(ctx, 0, -h * 0.52, (enemy.enraged ? 13 : 9.5) * scale, lava);
      // Horned Anvil Helm
      roundedPoly(ctx, [[-w * 0.26, -h * 1.0], [w * 0.26, -h * 1.0], [w * 0.22, -h * 0.78], [-w * 0.22, -h * 0.78]], '#291512', '#fbbf24', 2.2);
      drawEyeGlow(ctx, w * 0.08, -h * 0.89, 4.6 * scale, '#fef08a');
      // Gigantic Solar-Anvil Greathammer
      ctx.save();
      ctx.translate(w * 0.38, -h * 0.56 + windupLift);
      ctx.rotate(isSwinging ? 0.85 : isCharging ? -0.65 : -0.18);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 6 * scale;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.38);
      ctx.lineTo(0, -h * 0.44);
      ctx.stroke();
      roundedPoly(
        ctx,
        [
          [-26 * scale, -h * 0.56],
          [28 * scale, -h * 0.56],
          [22 * scale, -h * 0.34],
          [-22 * scale, -h * 0.34],
        ],
        '#431407',
        lava,
        2.6
      );
      ctx.restore();
      break;
    }

    case 'boss_eclipse_alchemist': {
      // IGNIS-VAEL · THE STAR-SMELTER (Floating Crucible Alchemist with Orbiting Molten Flasks)
      const hover = Math.sin(t * 3.4 + enemy.id) * 6 * scale;
      ctx.save();
      ctx.translate(0, hover);
      drawFlowingCape(ctx, -w * 0.26, -h * 0.68, w * 0.58, h * 0.62, t * 1.3, '#431407', '#fb923c');
      // Ember-Gold Alchemist Robe
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 0.74],
          [w * 0.24, -h * 0.74],
          [w * 0.34, -h * 0.12],
          [-w * 0.34, -h * 0.12],
        ],
        pick('#27120e'),
        '#f59e0b',
        2.0
      );
      // Brass Astrolabe Hood & Visor Mask
      roundedPoly(ctx, [[-w * 0.2, -h * 0.96], [w * 0.2, -h * 0.96], [w * 0.18, -h * 0.72], [-w * 0.18, -h * 0.72]], '#fbbf24', '#7c2d12', 1.8);
      drawEyeGlow(ctx, w * 0.06, -h * 0.84, 4.4 * scale, enemy.enraged ? '#fef08a' : '#f97316');
      // 3 Orbiting Molten Solar-Crucible Flasks
      for (let i = 0; i < 3; i++) {
        const a = t * (enemy.enraged ? 3.2 : 2.0) + (i / 3) * Math.PI * 2;
        const fx = Math.cos(a) * w * 0.64;
        const fy = -h * 0.54 + Math.sin(a) * 16 * scale;
        ctx.fillStyle = '#f97316';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.6 * scale;
        ctx.beginPath();
        ctx.arc(fx, fy, 7.5 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      // Crackling Plasma-Prism Staff
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.28, -h * 0.16);
      ctx.lineTo(w * 0.34, -h * 0.92);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.34, -h * 0.96, 6.5 * scale, '#fde047');
      ctx.restore();
      break;
    }

    case 'boss_eclipse_crimson_moon': {
      // SELENE-VEX · EMPRESS OF THE BLOOD MOON
      const robe = pick('#3b0714');
      const crimson = '#f43f5e';
      const gold = '#fda4af';
      // Hovering Blood-Moon Crescent Halo behind her
      ctx.save();
      ctx.translate(0, -h * 0.86);
      ctx.fillStyle = crimson;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.56, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#09030f';
      ctx.beginPath();
      ctx.arc(w * 0.18, -4 * scale, w * 0.44, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      drawFlowingCape(ctx, -w * 0.24, -h * 0.72, w * 0.64, h * 0.66, t * 1.2, '#6b0820', crimson);
      // Regal Crimson Dress & Armored Corset
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 0.74],
          [w * 0.22, -h * 0.74],
          [w * 0.36, -h * 0.02],
          [-w * 0.36, -h * 0.02],
        ],
        robe,
        gold,
        2.0
      );
      // Horned Blood-Crystal Diadem Head
      ctx.fillStyle = '#fce7f3';
      ctx.beginPath();
      ctx.arc(0, -h * 0.84, w * 0.16, 0, Math.PI * 2);
      ctx.fill();
      roundedPoly(ctx, [[-w * 0.2, -h * 0.9], [0, -h * 1.1], [w * 0.2, -h * 0.9], [0, -h * 0.94]], crimson, '#fef08a', 1.6);
      drawEyeGlow(ctx, w * 0.06, -h * 0.84, 4.2 * scale, '#ff334b');
      // Twin-Crescent Blood-Moon Glaive
      ctx.save();
      ctx.translate(w * 0.32, -h * 0.5 + windupLift * 0.65);
      ctx.rotate(isSwinging ? 0.6 : isCharging ? -0.55 : -0.15);
      ctx.strokeStyle = '#fda4af';
      ctx.lineWidth = 3.6 * scale;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.36);
      ctx.lineTo(0, -h * 0.52);
      ctx.stroke();
      ctx.strokeStyle = crimson;
      ctx.lineWidth = 4.2 * scale;
      ctx.beginPath();
      ctx.arc(8 * scale, -h * 0.44, 18 * scale, -Math.PI * 0.65, Math.PI * 0.65);
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'boss_eclipse_silver_moon': {
      // LYRA-NOX · ORACLE OF THE SILVER MOON (Floating Silver-Starlight Sovereign)
      const hover = Math.sin(t * 3.0 + enemy.id) * 6 * scale;
      ctx.save();
      ctx.translate(0, hover);
      // Luminous Silver-Moon Crescent Halo behind Oracle
      ctx.save();
      ctx.translate(0, -h * 0.84);
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.56, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0b1026';
      ctx.beginPath();
      ctx.arc(-w * 0.18, -4 * scale, w * 0.44, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      drawFlowingCape(ctx, -w * 0.24, -h * 0.72, w * 0.62, h * 0.64, t * 1.1, '#1e1b4b', '#a78bfa');
      // Flowing Silver-Indigo Astral Gown
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 0.74],
          [w * 0.22, -h * 0.74],
          [w * 0.34, -h * 0.08],
          [-w * 0.34, -h * 0.08],
        ],
        pick('#312e81'),
        '#e0f2fe',
        2.0
      );
      // Veiled Starlight Oracle Head
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(0, -h * 0.84, w * 0.16, 0, Math.PI * 2);
      ctx.fill();
      drawEyeGlow(ctx, w * 0.06, -h * 0.84, 4.4 * scale, enemy.enraged ? '#ffffff' : '#38bdf8');
      // 4 Orbiting Silver Starlight Spheres
      for (let i = 0; i < 4; i++) {
        const a = t * 2.4 + (i / 4) * Math.PI * 2;
        const sx = Math.cos(a) * w * 0.68;
        const sy = -h * 0.52 + Math.sin(a) * 18 * scale;
        drawEyeGlow(ctx, sx, sy, 4.8 * scale, i % 2 === 0 ? '#e0f2fe' : '#a78bfa');
      }
      ctx.restore();
      break;
    }

    case 'boss_eclipse_overlord': {
      // DRACULOR · SOVEREIGN OF THE BLOOD ECLIPSE (4-PHASE GARGANTUAN FINAL END BOSS!)
      const hpRatio = enemy.hp / Math.max(1, enemy.maxHp);
      const phase = hpRatio <= 0.2 ? 4 : hpRatio <= 0.45 ? 3 : hpRatio <= 0.75 ? 2 : 1;
      const hover = Math.sin(t * (2.8 + phase * 0.45)) * (5 + phase) * scale;
      const flap = Math.sin(t * (6.2 + phase * 0.9)) * (16 + phase * 2) * scale;
      const cloak = pick(phase >= 4 ? '#5c071b' : '#450514');
      const armor = pick('#130b1c');
      const gold = phase >= 4 ? '#fef08a' : '#ffd166';
      const accent = phase === 3 ? '#e879f9' : '#ff334b';

      // 1. Escalating Celestial Black-Sun Singularity Corona behind Draculor
      ctx.save();
      ctx.translate(0, -h * 0.88 + hover);
      const sunRadius = w * (0.64 + (phase - 1) * 0.11);
      const coronaGrad = ctx.createRadialGradient(0, 0, sunRadius * 0.5, 0, 0, sunRadius * 1.65);
      coronaGrad.addColorStop(0, phase >= 4 ? 'rgba(254, 240, 138, 0.65)' : 'rgba(255, 51, 75, 0.45)');
      coronaGrad.addColorStop(0.55, phase === 3 ? 'rgba(192, 132, 252, 0.24)' : 'rgba(245, 158, 11, 0.22)');
      coronaGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = coronaGrad;
      ctx.beginPath();
      ctx.arc(0, 0, sunRadius * 1.65, 0, Math.PI * 2);
      ctx.fill();

      // Gravitational lensing ring in Phase III & IV
      if (phase >= 3) {
        ctx.save();
        ctx.rotate(Math.sin(t * 1.2) * 0.22 - 0.18);
        ctx.strokeStyle = phase === 4 ? 'rgba(254, 240, 138, 0.78)' : 'rgba(232, 121, 249, 0.68)';
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.ellipse(0, 0, sunRadius * 1.48, sunRadius * 0.36, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.rotate(t * (0.95 + phase * 0.35));
      ctx.fillStyle = '#050208';
      ctx.beginPath();
      ctx.arc(0, 0, sunRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = phase >= 2 ? gold : '#ff334b';
      ctx.lineWidth = (4.5 + phase) * scale;
      ctx.beginPath();
      ctx.arc(0, 0, sunRadius + 3 * scale, 0, Math.PI * 2);
      ctx.stroke();

      // Orbiting Astral Prism Shards (8 -> 12 across phases)
      const shardCount = phase >= 4 ? 12 : phase >= 2 ? 10 : 8;
      for (let i = 0; i < shardCount; i++) {
        const a = (i / shardCount) * Math.PI * 2;
        const r = sunRadius + (11 + (i % 2) * 5) * scale;
        const sx = Math.cos(a) * r;
        const sy = Math.sin(a) * r;
        ctx.fillStyle = i % 2 === 0 ? gold : accent;
        ctx.beginPath();
        ctx.moveTo(sx + Math.cos(a) * 7 * scale, sy + Math.sin(a) * 7 * scale);
        ctx.lineTo(sx + Math.cos(a + 1.5) * 3.5 * scale, sy + Math.sin(a + 1.5) * 3.5 * scale);
        ctx.lineTo(sx - Math.cos(a) * 5 * scale, sy - Math.sin(a) * 5 * scale);
        ctx.lineTo(sx + Math.cos(a - 1.5) * 3.5 * scale, sy + Math.sin(a - 1.5) * 3.5 * scale);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 2. Dual-Layered Sovereign Bat-Demon Wings + Regal Flowing Cape
      if (phase >= 3) {
        // Upper astral energy wings unfurling behind physical demon wings!
        drawBatWing(ctx, -w * 0.16, -h * 0.82 + hover, -1, w * 1.44, h * 0.62, -flap * 0.7, 'rgba(136, 19, 55, 0.72)', gold);
        drawBatWing(ctx, w * 0.16, -h * 0.82 + hover, 1, w * 1.44, h * 0.62, -flap * 0.7, 'rgba(136, 19, 55, 0.72)', gold);
      }
      drawBatWing(ctx, -w * 0.14, -h * 0.72 + hover, -1, w * 1.28, h * 0.74, flap, cloak, gold);
      drawBatWing(ctx, w * 0.14, -h * 0.72 + hover, 1, w * 1.28, h * 0.74, flap, cloak, gold);
      drawFlowingCape(ctx, -w * 0.08, -h * 0.86 + hover, w * 1.38, h * 0.88, t, cloak, gold);

      // 3. Towering Gilded Gothic Plate Body & Burning Blood-Sun Chest Core
      roundedPoly(
        ctx,
        [
          [-w * 0.46, -h * 0.84 + hover],
          [w * 0.46, -h * 0.84 + hover],
          [w * 0.37, -h * 0.07 + hover],
          [-w * 0.37, -h * 0.07 + hover],
        ],
        armor,
        gold,
        2.2
      );
      // Spiked pauldrons
      roundedPoly(ctx, [[-w * 0.62, -h * 0.92 + hover], [-w * 0.32, -h * 0.86 + hover], [-w * 0.38, -h * 0.68 + hover]], armor, gold, 1.8);
      roundedPoly(ctx, [[w * 0.62, -h * 0.92 + hover], [w * 0.32, -h * 0.86 + hover], [w * 0.38, -h * 0.68 + hover]], armor, gold, 1.8);
      ctx.fillStyle = gold;
      ctx.fillRect(-w * 0.34, -h * 0.68 + hover, w * 0.68, 6 * scale);
      ctx.fillRect(-w * 0.26, -h * 0.52 + hover, w * 0.52, 5 * scale);
      drawEyeGlow(ctx, 0, -h * 0.61 + hover, (7 + phase) * scale, phase >= 4 ? '#fde047' : accent);

      // 4. Horned Sovereign Crown & Pale Vampire Visage
      roundedPoly(
        ctx,
        [
          [-w * 0.26, -h * 1.02 + hover],
          [w * 0.26, -h * 1.02 + hover],
          [w * 0.28, -h * 0.8 + hover],
          [-w * 0.26, -h * 0.8 + hover],
        ],
        pick('#e6dfd7')
      );
      roundedPoly(
        ctx,
        [
          [-w * 0.38, -h * 1.0 + hover],
          [-w * 0.42, -h * 1.24 + hover],
          [-w * 0.14, -h * 1.08 + hover],
          [0, -h * 1.3 + hover],
          [w * 0.14, -h * 1.08 + hover],
          [w * 0.42, -h * 1.24 + hover],
          [w * 0.38, -h * 1.0 + hover],
        ],
        gold,
        '#450a1a',
        1.6
      );
      drawEyeGlow(ctx, w * 0.12, -h * 0.91 + hover, (5 + (phase >= 3 ? 1.5 : 0)) * scale, phase >= 4 ? '#fef08a' : '#ff334b');

      // 5. Gargantuan Pulsing Eclipse Claymore (Ignites with Solar-Gold Energy Edge in Phase III/IV!)
      ctx.save();
      ctx.translate(w * 0.44, -h * 0.58 + hover + windupLift * 0.68);
      ctx.rotate(isCharging ? -0.72 : isSwinging ? 1.02 : 0.14);
      if (phase >= 3) {
        // Blazing outer eclipse-flame energy blade aura
        roundedPoly(
          ctx,
          [
            [-11 * scale, 12 * scale],
            [11 * scale, 12 * scale],
            [14 * scale, -h * 0.72],
            [0, -h * 0.94],
            [-14 * scale, -h * 0.72],
          ],
          phase === 4 ? 'rgba(254, 240, 138, 0.42)' : 'rgba(232, 121, 249, 0.36)',
          gold,
          1.4
        );
      }
      roundedPoly(
        ctx,
        [
          [-6 * scale, 16 * scale],
          [6 * scale, 16 * scale],
          [9 * scale, -h * 0.68],
          [0, -h * 0.85],
          [-9 * scale, -h * 0.68],
        ],
        phase >= 4 ? '#ef4444' : '#ff334b',
        gold,
        2.4
      );
      // Glowing rune fuller down blade
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-1.6 * scale, -h * 0.62, 3.2 * scale, h * 0.66);
      ctx.fillStyle = gold;
      ctx.fillRect(-20 * scale, 8 * scale, 40 * scale, 7 * scale);
      ctx.restore();
      break;
    }

    // =========================================================================
    // 4 NEW RAID BIG BOSSES — BESPOKE ELABORATE SILHOUETTES
    // =========================================================================
    case 'boss_mushroom_myceloid': {
      // BRAMBLECAP · ANCIENT MYCELIAL HULK (Forest Seismic Behemoth)
      const bark = pick('#182a23');
      const capCol = enemy.enraged ? '#059669' : '#0f766e';
      const glow = enemy.enraged ? '#bef264' : '#34d399';
      const isRolling = enemy.lungeTimer > 0;

      if (isRolling) {
        // Armored Toadstool Boulder Roll form!
        ctx.save();
        ctx.translate(0, -h * 0.44);
        ctx.rotate(t * 16);
        ctx.fillStyle = capCol;
        ctx.strokeStyle = glow;
        ctx.lineWidth = 3.2 * scale;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.56, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#d1fae5';
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * w * 0.34, Math.sin(a) * w * 0.34, 6.5 * scale, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        break;
      }

      // Enraged Mycelial Overgrowth aura pulse
      if (enemy.enraged) {
        ctx.strokeStyle = 'rgba(163, 230, 53, 0.45)';
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.ellipse(0, -h * 0.52, w * 0.72 + Math.sin(t * 7) * 5 * scale, h * 0.56, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Heavy Stomping Root-Legs
      drawBipedLegs(ctx, -h * 0.24, w * 0.84, stridePhase * 0.85, isMoving, isAirborne, '#1f2e24', glow, 11 * scale);
      // Broad Mossy Bark-Armor Torso with glowing vertical mycelium veins
      roundedPoly(
        ctx,
        [
          [-w * 0.48, -h * 0.74 + bob],
          [w * 0.48, -h * 0.74 + bob],
          [w * 0.4, -h * 0.14],
          [-w * 0.4, -h * 0.14],
        ],
        bark,
        glow,
        2.6
      );
      // Glowing rib-cracks pulsing across bark chest
      ctx.strokeStyle = glow;
      ctx.lineWidth = (enemy.enraged ? 2.6 : 1.8) * scale;
      for (const ox of [-0.2, 0, 0.2]) {
        ctx.beginPath();
        ctx.moveTo(w * ox, -h * 0.64 + bob);
        ctx.quadraticCurveTo(w * (ox + 0.06), -h * 0.44 + bob, w * (ox - 0.04), -h * 0.22);
        ctx.stroke();
      }
      // Protruding Shelf-Mushroom Shoulder Pauldrons!
      for (const side of [-1, 1] as const) {
        ctx.fillStyle = '#0d9488';
        ctx.strokeStyle = glow;
        ctx.lineWidth = 1.8 * scale;
        ctx.beginPath();
        ctx.ellipse(side * w * 0.5, -h * 0.66 + bob, w * 0.24, h * 0.08, side * 0.18, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Backlit Pleated Gill Underside of Giant Toadstool Dome
      ctx.fillStyle = enemy.enraged ? 'rgba(190, 242, 100, 0.45)' : 'rgba(52, 211, 153, 0.34)';
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.76 + bob, w * 0.7, h * 0.11, 0, 0, Math.PI * 2);
      ctx.fill();
      // Giant Emerald Polka-Dot Toadstool Cap Hood
      ctx.fillStyle = capCol;
      ctx.strokeStyle = glow;
      ctx.lineWidth = 2.8 * scale;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.78 + bob, w * 0.74, h * 0.3, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d1fae5';
      for (const [sx, sy, sr] of [[-0.42, -0.88, 6.5], [-0.14, -0.97, 8], [0.18, -0.95, 7.5], [0.44, -0.86, 6]] as const) {
        ctx.beginPath();
        ctx.arc(w * sx, h * sy + bob, sr * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      // Three fierce forest-spirit eyes beneath cap brim
      drawEyeGlow(ctx, w * 0.14, -h * 0.65 + bob, 5.2 * scale, glow);
      drawEyeGlow(ctx, -w * 0.14, -h * 0.65 + bob, 4.6 * scale, glow);
      drawEyeGlow(ctx, 0, -h * 0.6 + bob, 3.2 * scale, '#fef08a');
      // Colossal Crystal-Studded Gnarled Root-Club Fist
      ctx.save();
      ctx.translate(w * 0.42, -h * 0.44 + bob + windupLift);
      ctx.rotate(isCharging ? -0.45 : isSwinging ? 0.68 : 0.08);
      roundedPoly(
        ctx,
        [
          [-10 * scale, -22 * scale],
          [26 * scale, -28 * scale],
          [32 * scale, 24 * scale],
          [-8 * scale, 20 * scale],
        ],
        '#291c12',
        glow,
        2.4
      );
      drawEyeGlow(ctx, 14 * scale, -8 * scale, 5.5 * scale, '#a3e635');
      drawEyeGlow(ctx, 18 * scale, 10 * scale, 4.2 * scale, '#34d399');
      ctx.restore();
      break;
    }

    case 'boss_mushroom_matriarch': {
      // LUMIRA · BIOLUME SPORE-MATRIARCH (Celestial Translucent Medusa Queen)
      const hover = Math.sin(t * 3.0 + enemy.id) * 8 * scale;
      const bellPulse = 1 + Math.sin(t * 5.2) * 0.05;
      ctx.save();
      ctx.translate(0, hover);
      // Enraged Celestial Constellation Halo behind her bell!
      if (enemy.enraged) {
        ctx.save();
        ctx.translate(0, -h * 0.72);
        ctx.rotate(t * 1.1);
        ctx.strokeStyle = 'rgba(232, 121, 249, 0.55)';
        ctx.lineWidth = 2.4 * scale;
        ctx.setLineDash([7 * scale, 6 * scale]);
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        for (let s = 0; s < 6; s++) {
          const sa = (s / 6) * Math.PI * 2;
          drawEyeGlow(ctx, Math.cos(sa) * w * 0.88, Math.sin(sa) * w * 0.88, 4 * scale, s % 2 === 0 ? '#7dd3fc' : '#f0abfc');
        }
        ctx.restore();
      }
      // 8 Fluidly Undulating Bioluminescent Ribbon-Tentacles with Glowing Pearl Tips
      for (let i = 0; i < 8; i++) {
        const tx = (i - 3.5) * w * 0.16;
        const sway = Math.sin(t * 4.4 + i * 0.85) * 12 * scale;
        const tipX = tx - sway * 0.65;
        const tipY = -h * (0.02 + (i % 2) * 0.08);
        ctx.strokeStyle = i % 2 === 0 ? '#38bdf8' : '#e879f9';
        ctx.lineWidth = (i === 3 || i === 4 ? 3.5 : 2.6) * scale;
        ctx.beginPath();
        ctx.moveTo(tx, -h * 0.58);
        ctx.quadraticCurveTo(tx + sway, -h * 0.3, tipX, tipY);
        ctx.stroke();
        drawEyeGlow(ctx, tipX, tipY, 3.2 * scale, i % 2 === 0 ? '#bae6fd' : '#f5d0fe');
      }
      // Slender Luminous Gown-Stalk with Translucent Veil
      roundedPoly(
        ctx,
        [
          [-w * 0.2, -h * 0.64],
          [w * 0.2, -h * 0.64],
          [w * 0.3, -h * 0.16],
          [-w * 0.3, -h * 0.16],
        ],
        pick('#1e1b4b'),
        enemy.enraged ? '#e879f9' : '#38bdf8',
        2.0
      );
      // Translucent Layered Azure-to-Violet Medusa Bell-Cap
      ctx.save();
      ctx.scale(bellPulse, 2 - bellPulse);
      const capG = ctx.createRadialGradient(0, -h * 0.88, 6 * scale, 0, -h * 0.7, w * 0.84);
      capG.addColorStop(0, '#e0f2fe');
      capG.addColorStop(0.45, enemy.enraged ? '#c026d3' : '#2563eb');
      capG.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = capG;
      ctx.strokeStyle = enemy.enraged ? '#f0abfc' : '#7dd3fc';
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.62, w * 0.82, h * 0.4, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Scalloped Luminous Frill Trim along Bell Rim
      for (let sc = -3; sc <= 3; sc++) {
        ctx.fillStyle = sc % 2 === 0 ? 'rgba(125, 211, 252, 0.7)' : 'rgba(240, 171, 252, 0.7)';
        ctx.beginPath();
        ctx.arc(sc * w * 0.22, -h * 0.62, 5.5 * scale, 0, Math.PI);
        ctx.fill();
      }
      // Constellation Star-Spots inside Translucent Bell
      for (const [sx, sy, sr] of [[-0.4, -0.78, 4.5], [-0.14, -0.9, 6], [0.16, -0.88, 5.5], [0.42, -0.76, 4.5]] as const) {
        drawEyeGlow(ctx, w * sx, h * sy, sr * scale, '#e0f2fe');
      }
      ctx.restore();
      // Radiant Psychic Archmage Core Eye
      drawEyeGlow(ctx, 0, -h * 0.5, (isCharging ? 10 : 6.2) * scale, enemy.enraged ? '#f0abfc' : '#38bdf8');
      ctx.restore();
      break;
    }

    case 'boss_mushroom_cordyceps': {
      // VEX-SPORE · THE CORDYCEPS STALKER (Predatory Burrowing Fungal Mantis-Assassin)
      const body = pick('#142010');
      const lime = enemy.enraged ? '#fef08a' : '#a3e635';
      const bladeGlow = isCharging || enemy.lungeTimer > 0 ? '#ffffff' : lime;
      const crouch = isCharging ? 8 * scale : 0;

      // Burrow-warning spore shimmer when diving underground
      if (isCharging && enemy.pendingAttackKind === 'cordyceps_burrow_hunt') {
        ctx.globalAlpha = 0.55;
      }
      // Tattered Spore-Membrane Mantis Cloak
      drawFlowingCape(ctx, -w * 0.22, -h * 0.68 + crouch, w * 0.76, h * 0.6, t * 2.2, '#1a2e05', lime);
      // Articulated Raptor-Mantis Legs
      drawBipedLegs(ctx, -h * 0.26, w * 0.88, stridePhase * 1.4, isMoving, isAirborne, '#1a2e05', lime, 6 * scale);
      // Sleek Chitin-Fungal Carapace Torso
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 0.74 + crouch],
          [w * 0.3, -h * 0.78 + crouch],
          [w * 0.24, -h * 0.2],
          [-w * 0.32, -h * 0.2],
        ],
        body,
        lime,
        2.2
      );
      // Jagged Cordyceps Antler-Spires erupting from Assassin Cowl!
      roundedPoly(ctx, [[-w * 0.18, -h * 0.94 + crouch], [w * 0.22, -h * 0.9 + crouch], [w * 0.18, -h * 0.72 + crouch], [-w * 0.2, -h * 0.72 + crouch]], '#2c4212', lime, 1.9);
      roundedPoly(ctx, [[-w * 0.08, -h * 0.92 + crouch], [-w * 0.44, -h * 1.24 + crouch], [-w * 0.02, -h * 0.98 + crouch]], '#bef264', '#365314', 1.5);
      roundedPoly(ctx, [[w * 0.08, -h * 0.92 + crouch], [w * 0.46, -h * 1.22 + crouch], [w * 0.16, -h * 0.88 + crouch]], '#fde047', '#365314', 1.5);
      if (enemy.enraged) {
        roundedPoly(ctx, [[0, -h * 0.95 + crouch], [w * 0.04, -h * 1.32 + crouch], [w * 0.12, -h * 0.95 + crouch]], '#fef08a', '#ffffff', 1.4);
      }
      // Glowing Compound Mantis Predator Eyes
      drawEyeGlow(ctx, w * 0.12, -h * 0.82 + crouch, 4.8 * scale, '#fde047');
      drawEyeGlow(ctx, w * 0.02, -h * 0.84 + crouch, 2.8 * scale, '#bef264');
      // Back & Front Oversized Serrated Mantis-Fungus Scythe Forearms!
      for (const arm of [-1, 1] as const) {
        ctx.save();
        ctx.translate(arm > 0 ? w * 0.24 : -w * 0.1, -h * (arm > 0 ? 0.54 : 0.48) + crouch + windupLift * 0.65);
        ctx.rotate(enemy.lungeTimer > 0 ? 0.82 : isSwinging ? 0.72 : isCharging ? -0.68 : arm * 0.14);
        roundedPoly(
          ctx,
          [
            [0, -4 * scale],
            [w * 0.96, -h * 0.28],
            [w * 0.72, 10 * scale],
            [w * 0.24, 6 * scale],
          ],
          arm > 0 ? lime : '#65a30d',
          bladeGlow,
          1.8
        );
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      break;
    }

    case 'boss_mushroom_paladin': {
      // SIR MOREL · ROYAL AMANITA KNIGHT (Honorable Armored Lance-Joust Paladin)
      const plate = pick('#2b0f26');
      const crimson = '#e11d48';
      const gold = '#fde047';
      const cream = '#fff1f2';

      // Phase II Royal Oath Aura!
      if (enemy.enraged) {
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.ellipse(0, -h * 0.52, w * 0.76, h * 0.58, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Billowing Royal Velvet Cloak studded with cream Amanita spots
      drawFlowingCape(ctx, -w * 0.26, -h * 0.74 + bob, w * 0.74, h * 0.68, t * 1.3, '#881337', '#fbcfe8');
      drawBipedLegs(ctx, -h * 0.24, w * 0.84, stridePhase * 0.95, isMoving, isAirborne, '#4c0519', gold, 9 * scale);
      // Gilded Cathedral Plate Armor Torso
      roundedPoly(
        ctx,
        [
          [-w * 0.38, -h * 0.74 + bob],
          [w * 0.38, -h * 0.74 + bob],
          [w * 0.42, -h * 0.14],
          [-w * 0.4, -h * 0.14],
        ],
        plate,
        gold,
        2.4
      );
      // Golden Royal Cross-Crest on Breastplate
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.66 + bob);
      ctx.lineTo(0, -h * 0.3 + bob);
      ctx.moveTo(-w * 0.18, -h * 0.52 + bob);
      ctx.lineTo(w * 0.18, -h * 0.52 + bob);
      ctx.stroke();
      // Grand Crowned Scarlet-and-Ivory Amanita Dome Helm
      ctx.fillStyle = crimson;
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.8 + bob, w * 0.58, h * 0.26, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = cream;
      for (const [sx, sy, sr] of [[-0.3, -0.89, 5.5], [0, -0.97, 6.8], [0.3, -0.89, 5.5]] as const) {
        ctx.beginPath();
        ctx.arc(w * sx, h * sy + bob, sr * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      // Golden Royal Crown Spire atop Helm
      roundedPoly(ctx, [[-10 * scale, -h * 1.04 + bob], [-6 * scale, -h * 1.15 + bob], [0, -h * 1.07 + bob], [6 * scale, -h * 1.15 + bob], [10 * scale, -h * 1.04 + bob]], gold, '#ffffff', 1.2);
      drawEyeGlow(ctx, w * 0.1, -h * 0.73 + bob, 4.8 * scale, enemy.enraged ? '#fde047' : '#f472b6');
      // Towering Gilded Crescent Spore-Halberd (couched forward during Royal Joust!)
      ctx.save();
      ctx.translate(-w * 0.12, -h * 0.52 + bob + windupLift * 0.7);
      ctx.rotate(enemy.lungeTimer > 0 ? 1.48 : isSwinging ? 0.88 : isCharging ? -0.52 : -0.12);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 4.6 * scale;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.44);
      ctx.lineTo(0, -h * 0.64);
      ctx.stroke();
      roundedPoly(ctx, [[-14 * scale, -h * 0.56], [0, -h * 0.78], [22 * scale, -h * 0.5], [0, -h * 0.4]], '#f472b6', '#ffffff', 1.8);
      ctx.restore();
      // Giant Round Scarlet Spotted Toadstool Tower-Shield (flares bright gold when shieldActive!)
      ctx.fillStyle = crimson;
      ctx.strokeStyle = enemy.shieldActive ? '#ffffff' : gold;
      ctx.lineWidth = (enemy.shieldActive ? 3.8 : 2.6) * scale;
      ctx.beginPath();
      ctx.ellipse(w * 0.36, -h * 0.44 + bob, w * 0.25, h * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = cream;
      for (const [sx, sy] of [[0.36, -0.56], [0.28, -0.4], [0.44, -0.38]] as const) {
        ctx.beginPath();
        ctx.arc(w * sx, h * sy + bob, 4.2 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'boss_mushroom_sovereign': {
      // SPORELORD AMANITA · MYCELIUM SOVEREIGN (Colossal 3-Phase World-Tree God-Monarch!)
      const hpRatio = enemy.hp / Math.max(1, enemy.maxHp);
      const isPhase3 = hpRatio <= 0.3;
      const sway = Math.sin(t * 2.5) * 4 * scale;
      const glow = isPhase3 ? '#f472b6' : enemy.enraged ? '#a78bfa' : '#34d399';
      const glow2 = isPhase3 ? '#6ee7b7' : '#ec4899';
      const capCol = pick(isPhase3 ? '#9d174d' : enemy.enraged ? '#7e22ce' : '#5b21b6');
      const stalkCol = pick('#e2e8f0');

      // Transcendent World-Tree Halo Ring behind Sovereign in Phase II & III!
      if (enemy.enraged) {
        ctx.save();
        ctx.translate(sway, -h * 0.78 + bob);
        ctx.rotate(t * (isPhase3 ? 1.8 : 0.9));
        ctx.strokeStyle = isPhase3 ? 'rgba(244, 114, 182, 0.72)' : 'rgba(52, 211, 153, 0.52)';
        ctx.lineWidth = (isPhase3 ? 3.8 : 2.6) * scale;
        ctx.setLineDash([10 * scale, 6 * scale]);
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        for (let k = 0; k < (isPhase3 ? 8 : 6); k++) {
          const a = (k / (isPhase3 ? 8 : 6)) * Math.PI * 2;
          drawEyeGlow(ctx, Math.cos(a) * w * 0.92, Math.sin(a) * w * 0.92, 4.8 * scale, k % 2 === 0 ? glow : glow2);
        }
        ctx.restore();
      }

      // Rooted Living Fungal Tendrils & Royal Spore-Mantle Cape
      drawFlowingCape(ctx, -w * 0.1, -h * 0.68 + bob, w * 1.24, h * 0.68, t * 1.2, isPhase3 ? '#500724' : '#3b0764', glow);
      drawBipedLegs(ctx, -h * 0.25, w * 0.92, stridePhase * 0.7, isMoving, isAirborne, '#cbd5e1', '#475569', 11 * scale);

      // Thick Fluted Mycelial Monarch Stalk Torso with Pulsing Heartroot Ribcage Core
      roundedPoly(ctx, [[-w * 0.36, -h * 0.74 + bob], [w * 0.36, -h * 0.74 + bob], [w * 0.44, -h * 0.18], [-w * 0.44, -h * 0.18]], stalkCol, glow, 2.4);
      const heartPulse = 0.72 + Math.sin(t * (isPhase3 ? 9 : 4.5)) * 0.28;
      ctx.fillStyle = glow;
      ctx.globalAlpha = 0.55 * heartPulse;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.48 + bob, w * 0.22, h * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      drawEyeGlow(ctx, 0, -h * 0.48 + bob, (isPhase3 ? 9.5 : 6.5) * scale, glow2);

      // Backlit Pleated Gills Beneath Sovereign Crown
      ctx.fillStyle = isPhase3 ? 'rgba(244, 114, 182, 0.55)' : 'rgba(52, 211, 153, 0.42)';
      ctx.beginPath();
      ctx.ellipse(sway, -h * 0.74 + bob, w * 0.82, h * 0.11, 0, 0, Math.PI * 2);
      ctx.fill();

      // Colossal Double-Tiered Royal Bioluminescent Toadstool Crown!
      ctx.fillStyle = capCol;
      ctx.strokeStyle = glow;
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.ellipse(sway, -h * 0.84 + bob, w * 0.84, h * 0.34, 0, Math.PI, 0);
      ctx.lineTo(w * 0.84 + sway, -h * 0.72 + bob);
      ctx.quadraticCurveTo(sway, -h * 0.64 + bob, -w * 0.84 + sway, -h * 0.72 + bob);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Upper Secondary Crown-Cap Crest!
      ctx.fillStyle = isPhase3 ? '#be185d' : '#7c3aed';
      ctx.strokeStyle = glow2;
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.ellipse(sway, -h * 1.05 + bob, w * 0.44, h * 0.16, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Luminous Bioluminescent Spots across Toadstool Crown
      for (const [sx, sy, sr] of [[-0.48, -0.92, 7.5], [-0.18, -1.03, 9], [0.2, -0.99, 8], [0.5, -0.88, 6.8]]) {
        drawEyeGlow(ctx, sx * w + sway, sy * h + bob, sr * scale, glow);
      }
      // Three Sovereign Eyes beneath the gill shadow
      drawEyeGlow(ctx, -w * 0.14, -h * 0.68 + bob, 5 * scale, '#fde047');
      drawEyeGlow(ctx, w * 0.15, -h * 0.68 + bob, 5.6 * scale, '#fde047');
      drawEyeGlow(ctx, 0, -h * 0.62 + bob, 4 * scale, glow2);

      // Grand World-Root Spore-Lantern Scepter
      ctx.save();
      ctx.translate(w * 0.48, -h * 0.5 + bob + windupLift * 0.75);
      ctx.rotate(isCharging ? -0.62 : isSwinging ? 0.88 : 0.14);
      limb(ctx, 0, h * 0.4, 0, -h * 0.6, 7 * scale, '#78350f');
      // Twin curling root prongs cradling the Sovereign Lantern Orb!
      ctx.strokeStyle = glow;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.arc(0, -h * 0.64, 14 * scale, 0.2, Math.PI - 0.2, true);
      ctx.stroke();
      drawEyeGlow(ctx, 0, -h * 0.64, (isCharging ? 15 : 11.5) * scale, isPhase3 ? '#f472b6' : glow);
      ctx.restore();
      break;
    }

    case 'boss_sand_pharaoh': {
      // Pharaoh-Khan Sethra · Dune Sovereign (Blazing Solar Zenith Sovereign!)
      const hover = Math.sin(t * 2.4) * 4 * scale;
      const isPhase3 = enemy.hp <= enemy.maxHp * 0.38;
      const gold = isPhase3 ? '#ffffff' : '#fbbf24';
      const lapis = pick(isPhase3 ? '#ea580c' : '#1d4ed8');
      const obs = pick('#1c1917');

      // Scorching Solar Zenith Aura Pulse behind Sovereign!
      if (enemy.enraged) {
        const auraR = w * (isPhase3 ? 1.48 : 1.18) + Math.sin(t * 6.5) * 6 * scale;
        const auraGrad = ctx.createRadialGradient(0, -h * 0.62 + hover, w * 0.15, 0, -h * 0.62 + hover, auraR);
        auraGrad.addColorStop(0, isPhase3 ? 'rgba(255, 255, 235, 0.58)' : 'rgba(254, 240, 138, 0.36)');
        auraGrad.addColorStop(0.55, isPhase3 ? 'rgba(251, 146, 60, 0.28)' : 'rgba(245, 158, 11, 0.16)');
        auraGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = auraGrad;
        ctx.beginPath();
        ctx.arc(0, -h * 0.62 + hover, auraR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Blazing Twin Counter-Rotating Solar Halo Rings behind head!
      ctx.save();
      ctx.translate(0, -h * 0.94 + hover);
      ctx.rotate(t * (isPhase3 ? 1.85 : 0.95));
      ctx.strokeStyle = enemy.enraged ? '#fef08a' : gold;
      ctx.lineWidth = (isPhase3 ? 5 : 4.2) * scale;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.66, 0, Math.PI * 2);
      ctx.stroke();
      const rays = isPhase3 ? 12 : 8;
      for (let i = 0; i < rays; i++) {
        const a = (i * Math.PI * 2) / rays;
        ctx.fillStyle = isPhase3 ? '#fef08a' : '#fde047';
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * w * (isPhase3 ? 0.96 : 0.84), Math.sin(a) * w * (isPhase3 ? 0.96 : 0.84));
        ctx.lineTo(Math.cos(a + 0.14) * w * 0.6, Math.sin(a + 0.14) * w * 0.6);
        ctx.lineTo(Math.cos(a - 0.14) * w * 0.6, Math.sin(a - 0.14) * w * 0.6);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Orbiting Burning Golden Sun-Scarabs (2 in Phase II, 4 in Phase III Zenith!)
      if (enemy.enraged) {
        const scarabs = isPhase3 ? 4 : 2;
        for (let s = 0; s < scarabs; s++) {
          const sa = t * (isPhase3 ? 3.4 : 2.8) + (s * Math.PI * 2) / scarabs;
          const sx = Math.cos(sa) * w * 0.78;
          const sy = -h * 0.62 + Math.sin(sa) * h * 0.24 + hover;
          drawEyeGlow(ctx, sx, sy, (isPhase3 ? 8.5 : 7) * scale, isPhase3 ? '#ffffff' : '#fde047');
        }
      }

      drawFlowingCape(ctx, -w * 0.08, -h * 0.8 + hover, w * 1.28, h * 0.84, t * 1.4, isPhase3 ? '#9a3412' : '#78350f', '#fde047');
      drawBipedLegs(ctx, -h * 0.28, w, stridePhase * 0.7, isMoving, isAirborne, obs, '#fbbf24', 10 * scale);

      // Sarcophagus Plate & Golden Pectoral Collar
      roundedPoly(ctx, [[-w * 0.46, -h * 0.82 + hover], [w * 0.46, -h * 0.82 + hover], [w * 0.35, -h * 0.22], [-w * 0.35, -h * 0.22]], obs, '#fde047', 2.6);
      ctx.fillStyle = lapis;
      ctx.fillRect(-w * 0.36, -h * 0.75 + hover, w * 0.72, h * 0.13);
      drawEyeGlow(ctx, 0, -h * 0.61 + hover, (isPhase3 ? 11 : 8.5) * scale, isPhase3 ? '#ffffff' : '#f59e0b');

      // Striped Gold & Lapis Nemes Pharaoh Headdress + Jackal Crown
      roundedPoly(ctx, [[-w * 0.48, -h * 0.8 + hover], [-w * 0.35, -h * 1.12 + hover], [w * 0.35, -h * 1.12 + hover], [w * 0.48, -h * 0.8 + hover]], '#fbbf24', lapis, 2.5);
      roundedPoly(ctx, [[-w * 0.22, -h * 1.04 + hover], [w * 0.22, -h * 1.04 + hover], [w * 0.2, -h * 0.82 + hover], [-w * 0.2, -h * 0.82 + hover]], obs);
      // Tall Jackal Ears
      roundedPoly(ctx, [[-w * 0.22, -h * 1.08 + hover], [-w * 0.16, -h * 1.36 + hover], [-w * 0.06, -h * 1.08 + hover]], '#fde047');
      roundedPoly(ctx, [[w * 0.06, -h * 1.08 + hover], [w * 0.16, -h * 1.36 + hover], [w * 0.22, -h * 1.08 + hover]], '#fde047');
      drawEyeGlow(ctx, w * 0.1, -h * 0.93 + hover, 6 * scale, isPhase3 ? '#ffffff' : '#fef08a');

      // Blazing Sun-Forged Khopesh Greatsword
      ctx.save();
      ctx.translate(w * 0.44, -h * 0.56 + hover + windupLift * 0.75);
      ctx.rotate(isCharging ? -0.72 : isSwinging ? 0.98 : 0.16);
      ctx.strokeStyle = isPhase3 ? '#ffffff' : '#fde047';
      ctx.lineWidth = (isPhase3 ? 10 : 8.5) * scale;
      ctx.beginPath();
      ctx.moveTo(0, 14 * scale);
      ctx.lineTo(0, -h * 0.28);
      ctx.quadraticCurveTo(w * 0.32, -h * 0.48, -w * 0.06, -h * 0.76);
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'boss_alien_archon': {
      // Xylar-9 · The Void Archon (Floating Cosmic Biomechanical Dreadnought!)
      const hover = Math.sin(t * 3.4) * 8 * scale;
      const cyan = enemy.enraged ? '#e879f9' : '#22d3ee';
      const hull = pick('#0f172a');

      // 4 Orbiting Plasma Pylon Pods!
      for (let i = 0; i < 4; i++) {
        const a = t * 1.8 + (i * Math.PI) / 2;
        const px = Math.cos(a) * w * 0.78;
        const py = -h * 0.62 + hover + Math.sin(a) * h * 0.22;
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = cyan;
        ctx.lineWidth = 2 * scale;
        ctx.beginPath();
        ctx.arc(px, py, 8 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawEyeGlow(ctx, px, py, 4.5 * scale, cyan);
      }

      // Levitating Energy Tentacles beneath carapace
      ctx.strokeStyle = cyan;
      ctx.lineWidth = 4 * scale;
      for (let i = -2; i <= 2; i++) {
        const tx = i * w * 0.14;
        const wave = Math.sin(t * 5 + i * 1.4) * 14 * scale;
        ctx.beginPath();
        ctx.moveTo(tx, -h * 0.34 + hover);
        ctx.quadraticCurveTo(tx + wave, -h * 0.14 + hover, tx - wave * 0.6, 6 + hover);
        ctx.stroke();
      }

      // Sleek Biomechanical Exo-Torso + Singularity Core
      roundedPoly(ctx, [[-w * 0.42, -h * 0.82 + hover], [w * 0.42, -h * 0.82 + hover], [w * 0.24, -h * 0.3 + hover], [-w * 0.24, -h * 0.3 + hover]], hull, cyan, 2.4);
      drawEyeGlow(ctx, 0, -h * 0.58 + hover, 11 * scale, cyan);

      // Elongated Crystalline Alien Dome Cranium
      ctx.fillStyle = '#1e1b4b';
      ctx.strokeStyle = cyan;
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.98 + hover, w * 0.32, h * 0.24, -0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glowing Visor Slit
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-w * 0.12, -h * 0.96 + hover, w * 0.34, 5 * scale);
      drawEyeGlow(ctx, w * 0.12, -h * 0.94 + hover, 6 * scale, cyan);

      // Twin Plasma Energy Blades
      ctx.save();
      ctx.translate(w * 0.42, -h * 0.62 + hover + windupLift * 0.6);
      ctx.rotate(isCharging ? -0.52 : isSwinging ? 0.88 : 0.2);
      roundedPoly(ctx, [[-4 * scale, 10 * scale], [4 * scale, 10 * scale], [10 * scale, -h * 0.58], [0, -h * 0.72], [-6 * scale, -h * 0.54]], cyan, '#ffffff', 1.8);
      ctx.restore();
      break;
    }

    case 'boss_dragon_crane': {
      // Longhe · The Slumbering Elder Wyrm (Ancient Dragon of the Bone-Cove!)
      const hover = Math.sin(t * 2.8) * 10 * scale;
      const flap = Math.sin(t * 6.8) * 24 * scale;
      const isCataclysm = enemy.hp <= enemy.maxHp * 0.32;
      const jade = isCataclysm ? '#fbbf24' : enemy.enraged ? '#fde047' : '#10b981';
      const secondary = isCataclysm ? '#ef4444' : enemy.enraged ? '#f59e0b' : '#34d399';
      const bodyFill = pick(isCataclysm ? '#1f1224' : '#e2e8f0');
      const gold = '#fbbf24';

      // Twin Counter-Rotating Ancient Draconic Halo Rings
      ctx.save();
      ctx.translate(0, -h * 0.78 + hover);
      ctx.rotate(-t * (enemy.enraged ? 1.5 : 0.85));
      ctx.strokeStyle = gold;
      ctx.lineWidth = 3.8 * scale;
      ctx.setLineDash([14, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(t * (enemy.enraged ? 2.6 : 1.5));
      ctx.strokeStyle = secondary;
      ctx.lineWidth = 2.4 * scale;
      ctx.setLineDash([8, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.56, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Colossal Layered Dragon-Crane Wings (Outer Feathered Pinions + Inner Ember-Jade Membrane)
      drawBatWing(ctx, -w * 0.14, -h * 0.72 + hover, -1, w * 1.52, h * 0.78, flap, bodyFill, jade);
      drawBatWing(ctx, w * 0.14, -h * 0.72 + hover, 1, w * 1.52, h * 0.78, flap, bodyFill, jade);
      drawBatWing(ctx, -w * 0.1, -h * 0.62 + hover, -1, w * 1.12, h * 0.52, flap * 0.8, jade, gold);
      drawBatWing(ctx, w * 0.1, -h * 0.62 + hover, 1, w * 1.12, h * 0.52, flap * 0.8, jade, gold);

      // Sweeping Serpentine Elder Dragon Tail & Ribbon Plumes
      drawFlowingCape(ctx, -w * 0.1, -h * 0.48 + hover, w * 1.24, h * 0.78, t * 1.6, jade, gold);

      // Scaled Ancient Wyrm Torso & Rib-Plates
      roundedPoly(
        ctx,
        [
          [-w * 0.38, -h * 0.78 + hover],
          [w * 0.38, -h * 0.78 + hover],
          [w * 0.28, -h * 0.22 + hover],
          [-w * 0.28, -h * 0.22 + hover],
        ],
        bodyFill,
        gold,
        2.6
      );
      // Glowing Elder Dragon Heart-Core inside the chest
      drawEyeGlow(ctx, 0, -h * 0.54 + hover, (isCataclysm ? 12.5 : 9.5) * scale, secondary);

      // Sinuous Ancient Dragon Neck, Branching Golden Antlers & Fanged Snout
      ctx.strokeStyle = bodyFill;
      ctx.lineWidth = 12 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.74 + hover);
      ctx.quadraticCurveTo(-w * 0.15, -h * 0.98 + hover, w * 0.1, -h * 1.14 + hover);
      ctx.stroke();
      // Branching Ancient Golden Dragon Antlers + Crimson Mane
      roundedPoly(ctx, [[0, -h * 1.18 + hover], [-w * 0.24, -h * 1.44 + hover], [-w * 0.06, -h * 1.18 + hover]], gold);
      roundedPoly(ctx, [[-w * 0.1, -h * 1.24 + hover], [-w * 0.34, -h * 1.34 + hover], [-w * 0.14, -h * 1.2 + hover]], gold);
      roundedPoly(ctx, [[w * 0.06, -h * 1.18 + hover], [w * 0.22, -h * 1.38 + hover], [w * 0.15, -h * 1.14 + hover]], '#dc2626');
      // Snapping Golden-Fanged Elder Dragon Snout
      roundedPoly(ctx, [[w * 0.12, -h * 1.2 + hover], [w * 0.48, -h * 1.14 + hover], [w * 0.14, -h * 1.04 + hover]], gold, '#fef08a', 1.4);
      // Flowing golden dragon whiskers
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.34, -h * 1.1 + hover);
      ctx.quadraticCurveTo(w * 0.52, -h * 0.98 + hover + Math.sin(t * 5) * 6 * scale, w * 0.62, -h * 1.04 + hover);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.18, -h * 1.15 + hover, 5.2 * scale, isCataclysm ? '#fef08a' : '#ef4444');

      // Twin Orbiting Ancient Tide-Pearls!
      for (let oi = 0; oi < 2; oi++) {
        const ang = t * (enemy.enraged ? 4.8 : 3.2) + oi * Math.PI;
        const orbX = Math.cos(ang) * w * 0.62;
        const orbY = -h * 0.78 + hover + Math.sin(ang) * h * 0.22;
        drawEyeGlow(ctx, orbX, orbY, (enemy.enraged ? 10.5 : 8.5) * scale, oi === 0 ? jade : secondary);
      }
      break;
    }

    // ===== MUSHROOM KINGDOM BESPOKE ENEMIES (UPGRADED ART) =====
    case 'spore_hopper': {
      // SPRING-CAP HOPPER: Accordion spring-stalk, bouncing mushroom stubs & spotted neon magenta dome!
      const coil = isCharging ? 0.24 * chargeProg : enemy.onGround ? Math.sin(t * 9) * 0.08 : -0.16;
      const cap = pick('#ec4899');
      const stem = pick('#fef3c7');
      // Bouncy pleated accordion stalk
      const stemH = h * (0.58 - coil);
      roundedPoly(ctx, [[-w * 0.24, -stemH], [w * 0.24, -stemH], [w * 0.3, -h * 0.04], [-w * 0.3, -h * 0.04]], stem, '#f472b6', 1.6);
      ctx.strokeStyle = 'rgba(236, 72, 153, 0.55)';
      ctx.lineWidth = 1.4 * scale;
      for (let r = 1; r <= 3; r++) {
        const ry = -stemH * (r / 4);
        ctx.beginPath();
        ctx.moveTo(-w * 0.24, ry);
        ctx.lineTo(w * 0.24, ry);
        ctx.stroke();
      }
      // Backlit pale pink gills
      ctx.fillStyle = '#fbcfe8';
      ctx.beginPath();
      ctx.ellipse(0, -stemH, w * 0.58, h * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
      // Spotted neon magenta spring-cap dome
      ctx.fillStyle = cap;
      ctx.strokeStyle = '#f9a8d4';
      ctx.lineWidth = 1.8 * scale;
      ctx.beginPath();
      ctx.ellipse(0, -stemH - h * 0.02, w * 0.62, h * 0.38, 0, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fdf2f8';
      for (const [sx, sy, sr] of [[-0.28, -0.76, 3.8], [0.02, -0.86, 4.6], [0.3, -0.74, 3.6]] as const) {
        ctx.beginPath();
        ctx.arc(w * sx, h * (sy + coil), sr * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      drawEyeGlow(ctx, w * 0.14, -stemH * 0.65, 3.4 * scale, '#a3e635');
      drawEyeGlow(ctx, -w * 0.08, -stemH * 0.65, 2.8 * scale, '#a3e635');
      break;
    }

    case 'mycelium_spitter': {
      // ACID-FUNNEL SPITTER: Twisted root-claws, pulsing glowing toxin-sac & fluted chartreuse mortar-chalice!
      const cap = pick('#84cc16');
      const stalk = pick('#3f6212');
      const bulge = isCharging ? 1 + chargeProg * 0.2 : 1 + Math.sin(t * 5) * 0.04;
      // Anchored creeping root-feet
      ctx.strokeStyle = '#365314';
      ctx.lineWidth = 3.2 * scale;
      for (const rx of [-0.46, -0.22, 0.22, 0.46]) {
        ctx.beginPath();
        ctx.moveTo(w * rx * 0.4, -h * 0.12);
        ctx.quadraticCurveTo(w * rx, -h * 0.04, w * rx * 1.18, 0);
        ctx.stroke();
      }
      // Ribbed fungal mortar stalk with pulsing toxin bulb
      roundedPoly(ctx, [[-w * 0.3, 0], [-w * 0.2, -h * 0.7], [w * 0.2, -h * 0.7], [w * 0.3, 0]], stalk, '#a3e635', 1.6);
      ctx.fillStyle = 'rgba(190, 242, 100, 0.55)';
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.36, w * 0.22 * bulge, h * 0.16 * bulge, 0, 0, Math.PI * 2);
      ctx.fill();
      // Fluted Acid-Chalice Funnel Mouth
      ctx.fillStyle = cap;
      ctx.strokeStyle = '#d9f99d';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.74, w * 0.56 * bulge, h * 0.25, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glowing Acid Throat Crater
      ctx.fillStyle = '#1a2e05';
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.74, w * 0.32 * bulge, h * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();
      drawEyeGlow(ctx, 0, -h * 0.74, (isCharging ? 6.5 : 4.2) * scale, '#fef08a');
      drawEyeGlow(ctx, w * 0.22, -h * 0.52, 3.2 * scale, '#fef08a');
      break;
    }

    case 'cap_brute': {
      // ARMORED CAP-JUGGERNAUT: Heavy birch-bark bruiser with armored amethyst dome-shield & boulder-roll spin!
      const cap = pick('#7e22ce');
      const body = pick('#e2e8f0');
      if (enemy.lungeTimer > 0) {
        // Spinning Armored Amethyst Cap-Wheel!
        ctx.save();
        ctx.translate(0, -h * 0.44);
        ctx.rotate(t * 17);
        ctx.fillStyle = cap;
        ctx.strokeStyle = '#e9d5ff';
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.56, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f3e8ff';
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * w * 0.32, Math.sin(a) * w * 0.32, 4.8 * scale, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        break;
      }
      drawBipedLegs(ctx, -h * 0.22, w * 0.78, stridePhase * 0.9, isMoving, isAirborne, '#94a3b8', '#7e22ce', 8 * scale);
      roundedPoly(ctx, [[-w * 0.36, -h * 0.7], [w * 0.36, -h * 0.7], [w * 0.32, -h * 0.14], [-w * 0.32, -h * 0.14]], body, '#c084fc', 2);
      // Giant Armored Amethyst Toadstool Shield-Cap!
      ctx.fillStyle = cap;
      ctx.strokeStyle = enemy.shieldActive ? '#ffffff' : '#c084fc';
      ctx.lineWidth = (enemy.shieldActive ? 3.2 : 2.4) * scale;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.72, w * 0.72, h * 0.36, 0, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Ivory armored cap ridges
      ctx.fillStyle = '#f3e8ff';
      for (const [sx, sy] of [[-0.36, -0.84], [0, -0.94], [0.36, -0.84]] as const) {
        ctx.beginPath();
        ctx.arc(w * sx, h * sy, 4.8 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      drawEyeGlow(ctx, w * 0.16, -h * 0.5, 4.4 * scale, '#f43f5e');
      drawEyeGlow(ctx, -w * 0.08, -h * 0.5, 3.6 * scale, '#f43f5e');
      // Heavy Armored Fungal Gauntlet
      roundedPoly(ctx, [[w * 0.26, -h * 0.46 + windupLift * 0.5], [w * 0.56, -h * 0.48 + windupLift * 0.5], [w * 0.52, -h * 0.2 + windupLift * 0.5], [w * 0.24, -h * 0.22 + windupLift * 0.5]], '#581c87', '#e9d5ff', 1.6);
      break;
    }

    // ===== SAND FORTRESS BESPOKE ENEMIES =====
    case 'dune_stalker': {
      // Elite Sand-People Mirage-Stalker: gilded pauldrons, desert war-veil & blazing sun-forged twin khopesh!
      const cloth = pick('#b45309');
      const wrap = pick('#fef3c7');
      const crouch = isCharging ? 4 * scale : 0;
      if (isCharging) {
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
        ctx.lineWidth = 2 * scale;
        ctx.beginPath();
        ctx.ellipse(0, -h * 0.48, w * 0.52, h * 0.46, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      drawFlowingCape(ctx, -w * 0.14, -h * 0.78 + crouch, w * 0.76, h * 0.54, t * 2.4, cloth, '#fde047');
      drawBipedLegs(ctx, -h * 0.28, w * 0.92, stridePhase * 1.2, isMoving, isAirborne, '#292524', '#f59e0b', 5 * scale);
      roundedPoly(ctx, [[-w * 0.3, -h * 0.76 + crouch], [w * 0.3, -h * 0.76 + crouch], [w * 0.26, -h * 0.24], [-w * 0.26, -h * 0.24]], '#451a03', '#fbbf24', 1.7);
      // Gilded bronze shoulder pauldrons
      roundedPoly(ctx, [[-w * 0.38, -h * 0.76 + crouch], [-w * 0.2, -h * 0.84 + crouch], [-w * 0.16, -h * 0.64 + crouch]], '#f59e0b', '#fef08a', 1.2);
      roundedPoly(ctx, [[w * 0.38, -h * 0.76 + crouch], [w * 0.2, -h * 0.84 + crouch], [w * 0.16, -h * 0.64 + crouch]], '#f59e0b', '#fef08a', 1.2);
      // War-turban & desert battle-mask
      ctx.fillStyle = wrap;
      ctx.beginPath();
      ctx.arc(0, -h * 0.86 + crouch, w * 0.31, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#92400e';
      ctx.fillRect(-w * 0.31, -h * 0.85 + crouch, w * 0.62, h * 0.1);
      drawEyeGlow(ctx, w * 0.13, -h * 0.87 + crouch, 3.6 * scale, '#fef08a');
      // Blazing sun-forged curved khopesh blade
      ctx.save();
      ctx.translate(w * 0.28, -h * 0.56 + crouch);
      ctx.rotate(isCharging ? -0.78 : isSwinging ? 0.95 : 0.12);
      ctx.strokeStyle = isCharging ? '#ffffff' : '#fde047';
      ctx.lineWidth = 3.8 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 4 * scale);
      ctx.quadraticCurveTo(w * 0.44, -h * 0.18, w * 0.18, -h * 0.48);
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'scarab_swarmer': {
      const shell = pick('#f59e0b');
      const dark = '#292524';
      const skitter = Math.sin(t * 24) * 3.2 * scale;
      // Armored solar-brass beetle carapace with blazing molten core seam
      ctx.fillStyle = dark;
      ctx.fillRect(-w * 0.44, -h * 0.28 + skitter * 0.3, w * 0.88, h * 0.26);
      ctx.fillStyle = shell;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.46, w * 0.5, h * 0.44, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.arc(0, -h * 0.46, w * 0.34, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      // Horned mandibles & glowing solar eyes
      drawEyeGlow(ctx, w * 0.36, -h * 0.34, 3.5 * scale, '#fef08a');
      break;
    }

    case 'sun_acolyte': {
      const hover = Math.sin(t * 3.8) * 6.5 * scale;
      const robe = pick('#9a3412');
      const gold = '#fde047';
      // Rotating spiked solar halo behind head
      ctx.save();
      ctx.translate(0, -h * 0.84 + hover);
      ctx.rotate(t * (isCharging ? 2.4 : 1.1));
      ctx.strokeStyle = isCharging ? '#ffffff' : gold;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.44, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * w * 0.58, Math.sin(a) * w * 0.58);
        ctx.lineTo(Math.cos(a + 0.16) * w * 0.4, Math.sin(a + 0.16) * w * 0.4);
        ctx.lineTo(Math.cos(a - 0.16) * w * 0.4, Math.sin(a - 0.16) * w * 0.4);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      // Levitating gilded robes + sun-focusing mirror staff
      roundedPoly(ctx, [[0, -h * 0.94 + hover], [w * 0.38, -h * 0.12 + hover], [-w * 0.38, -h * 0.12 + hover]], robe, gold, 1.8);
      drawEyeGlow(ctx, w * 0.1, -h * 0.74 + hover, 4 * scale, '#ffffff');
      break;
    }

    case 'sand_thief': {
      // Elite Sand-People Dune Raider: gilded lamellar armor, crimson battle-scarf & twin blazing curved scimitars!
      const sash = pick('#dc2626');
      const tunic = pick('#292524');
      const keffiyeh = pick('#fef3c7');
      const crouch = isCharging ? 4.5 * scale : 0;
      drawFlowingCape(ctx, -w * 0.18, -h * 0.8 + crouch, w * 0.94, h * 0.48, t * 3.1, sash, '#fde047');
      drawBipedLegs(ctx, -h * 0.3, w * 0.94, stridePhase * 1.3, isMoving, isAirborne, '#1c1917', '#f59e0b', 5.5 * scale);
      // Reinforced bronze desert lamellar cuirass + crimson sash
      roundedPoly(ctx, [[-w * 0.3, -h * 0.78 + crouch], [w * 0.3, -h * 0.78 + crouch], [w * 0.25, -h * 0.26], [-w * 0.25, -h * 0.26]], tunic, '#fbbf24', 1.8);
      ctx.fillStyle = sash;
      ctx.fillRect(-w * 0.28, -h * 0.42 + crouch, w * 0.56, h * 0.11);
      // Wrapped desert war-keffiyeh, brass brow-plate & fiercely glowing eyes
      ctx.fillStyle = keffiyeh;
      ctx.beginPath();
      ctx.arc(0, -h * 0.87 + crouch, w * 0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = sash;
      ctx.fillRect(-w * 0.31, -h * 0.86 + crouch, w * 0.62, h * 0.1);
      drawEyeGlow(ctx, w * 0.14, -h * 0.88 + crouch, 3.6 * scale, '#fef08a');
      // Blazing Twin Curved Desert Scimitars!
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * w * 0.28, -h * 0.56 + crouch);
        ctx.rotate(isCharging ? -0.8 * side : isSwinging ? 0.98 * side : 0.18 * side);
        ctx.strokeStyle = side === 1 ? '#fef08a' : '#f8fafc';
        ctx.lineWidth = 3.5 * scale;
        ctx.beginPath();
        ctx.moveTo(0, 4 * scale);
        ctx.quadraticCurveTo(side * w * 0.42, -h * 0.18, side * w * 0.2, -h * 0.46);
        ctx.stroke();
        ctx.restore();
      }
      break;
    }

    case 'sand_archer': {
      // Elite Sand-People Sun-Marksman with gilded desert composite bow & blazing solar arrows
      const cloak = pick('#7c2d12');
      const trim = '#fde047';
      drawFlowingCape(ctx, -w * 0.14, -h * 0.8, w * 0.74, h * 0.54, t * 2.1, '#9a3412', trim);
      drawBipedLegs(ctx, -h * 0.28, w * 0.9, stridePhase, isMoving, isAirborne, '#1c1917', '#d97706', 5.2 * scale);
      roundedPoly(ctx, [[-w * 0.28, -h * 0.78], [w * 0.28, -h * 0.78], [w * 0.24, -h * 0.24], [-w * 0.24, -h * 0.24]], cloak, trim, 1.6);
      // Gilded desert sun-hood & bronze face-veil
      roundedPoly(ctx, [[-w * 0.3, -h * 0.78], [0, -h * 1.05], [w * 0.3, -h * 0.78]], '#fef3c7', '#d97706', 1.6);
      drawEyeGlow(ctx, w * 0.13, -h * 0.86, 3.4 * scale, '#fef08a');
      // Golden desert recurve bow + blazing knocked sun-arrow when charging
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3.4 * scale;
      ctx.beginPath();
      ctx.arc(w * 0.24, -h * 0.58, w * 0.4, -Math.PI * 0.46, Math.PI * 0.46);
      ctx.stroke();
      ctx.strokeStyle = isCharging ? '#ffffff' : 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 1.6 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.24, -h * 0.58 - w * 0.38);
      ctx.lineTo(w * (isCharging ? 0.04 : 0.22), -h * 0.58);
      ctx.lineTo(w * 0.24, -h * 0.58 + w * 0.38);
      ctx.stroke();
      if (isCharging) {
        drawEyeGlow(ctx, w * 0.46, -h * 0.58, 4.2 * scale, '#fef08a');
      }
      break;
    }

    case 'boss_sand_thief': {
      // Mirage-Blade Tariq · Sand Thief Captain (Boss 1)
      const crimson = pick(enemy.enraged ? '#ef4444' : '#b91c1c');
      const gold = '#fbbf24';
      const dark = pick('#1c1917');
      const stance = isCharging ? 5 * scale : 0;

      // Swirling golden mirage sand-rings around feet when enraged
      if (enemy.enraged) {
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
        ctx.lineWidth = 2.6 * scale;
        ctx.beginPath();
        ctx.ellipse(0, -h * 0.12, w * 0.65, 10 * scale, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      drawFlowingCape(ctx, -w * 0.18, -h * 0.84 + stance, w * 1.15, h * 0.68, t * 2.8, crimson, gold);
      drawBipedLegs(ctx, -h * 0.3, w, stridePhase * 1.2, isMoving, isAirborne, dark, gold, 7 * scale);
      // Gilded bandit lamellar vest
      roundedPoly(ctx, [[-w * 0.34, -h * 0.82 + stance], [w * 0.34, -h * 0.82 + stance], [w * 0.28, -h * 0.26], [-w * 0.28, -h * 0.26]], dark, gold, 2);
      ctx.fillStyle = crimson;
      ctx.fillRect(-w * 0.3, -h * 0.44 + stance, w * 0.6, h * 0.12);
      // Emir's Jeweled Turban & Flowing Desert Veil
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(0, -h * 0.92 + stance, w * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = crimson;
      ctx.fillRect(-w * 0.34, -h * 0.9 + stance, w * 0.68, h * 0.1);
      // Crimson plume & ruby brooch
      roundedPoly(ctx, [[w * 0.04, -h * 1.06 + stance], [w * 0.16, -h * 1.26 + stance], [w * 0.26, -h * 1.02 + stance]], crimson, gold, 1.5);
      drawEyeGlow(ctx, w * 0.15, -h * 0.92 + stance, 4.2 * scale, '#fde047');
      // Twin Curved Golden-Steel Scimitars!
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * w * 0.36, -h * 0.58 + stance);
        ctx.rotate(isCharging ? -0.75 * side : isSwinging ? 0.95 * side : 0.2 * side);
        ctx.strokeStyle = side === 1 ? '#fef08a' : '#e2e8f0';
        ctx.lineWidth = 5 * scale;
        ctx.beginPath();
        ctx.moveTo(0, 6 * scale);
        ctx.quadraticCurveTo(side * w * 0.42, -h * 0.2, side * w * 0.12, -h * 0.5);
        ctx.stroke();
        ctx.restore();
      }
      break;
    }

    case 'boss_dune_warlord': {
      // Qadir the Dust-Breaker · Canyon Warlord (Boss 2)
      const bronze = pick('#92400e');
      const gold = '#f59e0b';
      const cloth = pick(enemy.enraged ? '#dc2626' : '#7c2d12');
      drawFlowingCape(ctx, -w * 0.15, -h * 0.82, w * 1.1, h * 0.72, t * 2.0, cloth, gold);
      drawBipedLegs(ctx, -h * 0.28, w * 1.05, stridePhase * 0.85, isMoving, isAirborne, '#292524', gold, 10 * scale);
      // Massive broad-shouldered desert brigandine torso & spiked bronze pauldrons
      roundedPoly(ctx, [[-w * 0.46, -h * 0.84], [w * 0.46, -h * 0.84], [w * 0.38, -h * 0.24], [-w * 0.38, -h * 0.24]], bronze, gold, 2.4);
      ctx.fillStyle = cloth;
      ctx.fillRect(-w * 0.4, -h * 0.44, w * 0.8, h * 0.14);
      // Horned Bronze War-Turban Helmet
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(0, -h * 0.92, w * 0.32, 0, Math.PI * 2);
      ctx.fill();
      roundedPoly(ctx, [[-w * 0.36, -h * 0.94], [-w * 0.54, -h * 1.16], [-w * 0.22, -h * 1.02]], gold);
      roundedPoly(ctx, [[w * 0.36, -h * 0.94], [w * 0.54, -h * 1.16], [w * 0.22, -h * 1.02]], gold);
      drawEyeGlow(ctx, w * 0.13, -h * 0.92, 4.8 * scale, enemy.enraged ? '#fef08a' : '#f97316');
      // Colossal Notched Desert Cleaver Greatsword!
      ctx.save();
      ctx.translate(w * 0.44, -h * 0.58 + windupLift * 0.8);
      ctx.rotate(isCharging ? -0.78 : isSwinging ? 1.05 : 0.14);
      roundedPoly(
        ctx,
        [
          [-6 * scale, 12 * scale],
          [8 * scale, 12 * scale],
          [18 * scale, -h * 0.62],
          [0, -h * 0.74],
          [-10 * scale, -h * 0.56],
        ],
        '#d6d3d1',
        gold,
        2.2
      );
      ctx.restore();
      break;
    }

    case 'boss_sand_colossus': {
      // Khepri-Stone · Sandstone Colossus (Boss 3)
      const sandStone = pick('#b45309');
      const lightStone = pick('#d97706');
      const core = enemy.enraged ? '#fef08a' : '#fbbf24';
      const bob = Math.sin(t * 2.4) * 2.5 * scale;
      // Heavy Sandstone Pillar Legs
      drawBipedLegs(ctx, -h * 0.28, w * 1.08, stridePhase * 0.65, isMoving, isAirborne, '#78350f', '#fbbf24', 14 * scale);
      // Monolithic Carved Sandstone Torso with Glowing Solar Scarab Core
      roundedPoly(
        ctx,
        [[-w * 0.52, -h * 0.84 + bob], [w * 0.52, -h * 0.84 + bob], [w * 0.4, -h * 0.22], [-w * 0.4, -h * 0.22]],
        sandStone,
        '#fde047',
        2.6
      );
      // Glowing solar-scarab chest core
      drawEyeGlow(ctx, 0, -h * 0.56 + bob, 13 * scale, core);
      // Floating Sandstone Shoulder Obelisks
      roundedPoly(ctx, [[-w * 0.66, -h * 0.88 + bob], [-w * 0.48, -h * 1.04 + bob], [-w * 0.36, -h * 0.64 + bob], [-w * 0.6, -h * 0.6 + bob]], lightStone, '#fde047', 1.8);
      roundedPoly(ctx, [[w * 0.66, -h * 0.88 + bob], [w * 0.48, -h * 1.04 + bob], [w * 0.36, -h * 0.64 + bob], [w * 0.6, -h * 0.6 + bob]], lightStone, '#fde047', 1.8);
      // Carved Jackal-Sphinx Stone Head
      roundedPoly(ctx, [[-w * 0.28, -h * 0.84 + bob], [-w * 0.22, -h * 1.1 + bob], [w * 0.22, -h * 1.1 + bob], [w * 0.28, -h * 0.84 + bob]], lightStone, '#fde047', 2);
      drawEyeGlow(ctx, w * 0.1, -h * 0.96 + bob, 5.5 * scale, '#fef08a');
      // Massive Crushing Granite Fist swinging forward
      ctx.save();
      ctx.translate(w * 0.5, -h * 0.48 + bob + windupLift * 0.9);
      ctx.rotate(isCharging ? -0.65 : isSwinging ? 0.85 : 0.1);
      roundedPoly(ctx, [[-14 * scale, -18 * scale], [18 * scale, -18 * scale], [22 * scale, 22 * scale], [-14 * scale, 22 * scale]], sandStone, core, 2.4);
      ctx.restore();
      break;
    }

    case 'boss_solar_vizier': {
      // Royal Vizier Khem · Solar Hierophant (Boss 4 · Floating Sun Priest)
      const hover = Math.sin(t * 3.1) * 7 * scale;
      const robe = pick(enemy.enraged ? '#b91c1c' : '#92400e');
      const gold = '#fde047';

      // Rotating Sunburst Disc Aura behind Vizier
      ctx.save();
      ctx.translate(0, -h * 0.88 + hover);
      ctx.rotate(t * (enemy.enraged ? 1.5 : 0.9));
      ctx.strokeStyle = gold;
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.56, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * w * 0.74, Math.sin(a) * w * 0.74);
        ctx.lineTo(Math.cos(a + 0.12) * w * 0.52, Math.sin(a + 0.12) * w * 0.52);
        ctx.lineTo(Math.cos(a - 0.12) * w * 0.52, Math.sin(a - 0.12) * w * 0.52);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Sweeping Levitating Royal Robes
      drawFlowingCape(ctx, -w * 0.1, -h * 0.82 + hover, w * 1.0, h * 0.78, t * 2.4, robe, gold);
      roundedPoly(ctx, [[0, -h * 0.94 + hover], [w * 0.38, -h * 0.12 + hover], [-w * 0.38, -h * 0.12 + hover]], '#451a03', gold, 2.2);
      // Gilded Sun-Mask & Tall Pharaoh Mitre Crown
      roundedPoly(ctx, [[-w * 0.24, -h * 0.84 + hover], [-w * 0.16, -h * 1.24 + hover], [w * 0.16, -h * 1.24 + hover], [w * 0.24, -h * 0.84 + hover]], gold, '#1d4ed8', 2);
      drawEyeGlow(ctx, w * 0.1, -h * 0.94 + hover, 4.6 * scale, '#38bdf8');
      // Solar Ankh Crozier Staff
      ctx.save();
      ctx.translate(w * 0.42, -h * 0.56 + hover);
      ctx.rotate(isCharging ? -0.35 : 0.12);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 4.5 * scale;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.34);
      ctx.lineTo(0, -h * 0.38);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -h * 0.48, 11 * scale, 0, Math.PI * 2);
      ctx.stroke();
      drawEyeGlow(ctx, 0, -h * 0.48, 6 * scale, '#fef08a');
      ctx.restore();
      break;
    }

    // ===== ALIEN SHIP BESPOKE ENEMIES =====
    case 'plasma_drone': {
      const hover = Math.sin(t * 5) * 5 * scale;
      const hull = pick('#0f172a');
      const cyan = '#38bdf8';
      // Sleek octagonal hovering plasma drone
      roundedPoly(ctx, [[-w * 0.46, -h * 0.5 + hover], [0, -h * 0.92 + hover], [w * 0.46, -h * 0.5 + hover], [0, -h * 0.12 + hover]], hull, cyan, 2.2);
      drawEyeGlow(ctx, w * 0.16, -h * 0.52 + hover, 5 * scale, '#38bdf8');
      break;
    }

    case 'void_stalker': {
      const shell = pick('#3b0764');
      const neon = '#c084fc';
      // Tall hunched xeno-stalker with glowing plasma claws
      roundedPoly(ctx, [[-w * 0.24, 0], [-w * 0.3, -h * 0.72], [w * 0.24, -h * 0.88], [w * 0.34, -h * 0.48], [w * 0.18, 0]], shell, neon, 1.8);
      drawEyeGlow(ctx, w * 0.22, -h * 0.76, 3.6 * scale, '#38bdf8');
      // Energy wrist blades
      ctx.strokeStyle = '#e879f9';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.14, -h * 0.5);
      ctx.lineTo(w * 0.62, -h * 0.44);
      ctx.stroke();
      break;
    }

    case 'mech_turret': {
      const armor = pick('#334155');
      const trim = '#f43f5e';
      // Heavy tripod base + armored rail cannon housing
      roundedPoly(ctx, [[-w * 0.44, 0], [-w * 0.32, -h * 0.38], [w * 0.32, -h * 0.38], [w * 0.44, 0]], '#1e293b');
      roundedPoly(ctx, [[-w * 0.36, -h * 0.84], [w * 0.36, -h * 0.84], [w * 0.36, -h * 0.36], [-w * 0.36, -h * 0.36]], armor, trim, 2);
      // Twin laser rail barrel
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(w * 0.24, -h * 0.68, w * 0.42, 8 * scale);
      drawEyeGlow(ctx, w * 0.18, -h * 0.64, 4.5 * scale, trim);
      break;
    }

    // ===== DRAGON CRANE · BONE-COVE & WYRM-CULT BESPOKE ENEMIES =====
    case 'crane_disciple': {
      // Progressive Wyrm-Cultist (Tier 1: Outer Cove Scout -> Tier 2-3: Bone-Masked Ossuary Zealot -> Tier 4: Horned Wyrm-Fanatic)
      const tier = Math.max(1, Math.min(4, enemy.corruptionTier ?? 2));
      const robePalette = ['#cbd5e1', '#7f1d1d', '#58111c', '#290a14'];
      const trimPalette = ['#14b8a6', '#10b981', '#f59e0b', '#fbbf24'];
      const eyePalette = ['#2dd4bf', '#34d399', '#fbbf24', '#fef08a'];
      const tIdx = tier - 1;
      const robe = pick(robePalette[tIdx]);
      const trim = trimPalette[tIdx];

      // Flowing crimson-jade ritual mantle
      drawFlowingCape(ctx, -w * 0.14, -h * 0.72, w * 0.62, h * 0.5, t * 2.5, tier >= 2 ? '#991b1b' : '#0f766e', trim);
      roundedPoly(ctx, [[-w * 0.25, 0], [-w * 0.21, -h * 0.78], [w * 0.21, -h * 0.78], [w * 0.25, 0]], robe, trim, 1.6);

      if (tier === 1) {
        // Outer Cove Coastal Scout: Weathered conical reed hat & jade scarf
        roundedPoly(ctx, [[-w * 0.48, -h * 0.82], [0, -h * 1.06], [w * 0.48, -h * 0.82]], '#78593c', '#d6d3d1', 1.4);
      } else {
        // Deeper Cultist: Pointed dark hood + bleached dragon-bone skull mask!
        roundedPoly(ctx, [[-w * 0.3, -h * 0.74], [0, -h * 1.08], [w * 0.3, -h * 0.74]], tier >= 4 ? '#1f0810' : '#450a0a', trim, 1.5);
        // Bleached bone mask
        roundedPoly(ctx, [[-w * 0.14, -h * 0.84], [w * 0.2, -h * 0.86], [w * 0.16, -h * 0.72], [-w * 0.1, -h * 0.72]], '#e7e5e4', '#a8a29e', 1);
        if (tier >= 3) {
          // Curved bone-dragon ritual horns crowning the cult hood
          roundedPoly(ctx, [[-w * 0.14, -h * 0.94], [-w * 0.32, -h * 1.18], [-w * 0.04, -h * 0.96]], '#e7e5e4');
          roundedPoly(ctx, [[w * 0.08, -h * 0.94], [w * 0.28, -h * 1.18], [w * 0.18, -h * 0.94]], '#e7e5e4');
        }
      }
      drawEyeGlow(ctx, w * 0.1, -h * 0.79, 2.9 * scale, eyePalette[tIdx]);
      break;
    }

    case 'jade_sentinel': {
      // Floating Bone-Caged Jade Reliquary Censer (escalates from sea-jade to blazing amber-jade soul fire!)
      const tier = Math.max(1, Math.min(4, enemy.corruptionTier ?? 2));
      const hover = Math.sin(t * 3.8) * 6 * scale;
      const shell = pick(tier >= 4 ? '#7c2d12' : tier >= 3 ? '#065f46' : '#059669');
      const rim = tier >= 3 ? '#fbbf24' : '#e7e5e4';
      const core = tier >= 4 ? '#fde047' : '#a7f3d0';
      // Hanging crimson prayer tassel beneath censer
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.12 + hover);
      ctx.quadraticCurveTo(Math.sin(t * 4) * 6 * scale, hover + 8 * scale, Math.sin(t * 4) * 9 * scale, hover + 16 * scale);
      ctx.stroke();
      // Carved bone-ribbed jade reliquary diamond
      roundedPoly(ctx, [[0, -h * 0.98 + hover], [w * 0.4, -h * 0.54 + hover], [0, -h * 0.12 + hover], [-w * 0.4, -h * 0.54 + hover]], shell, rim, 2.1);
      // Bone-cage ribs across censer
      ctx.strokeStyle = 'rgba(231, 229, 228, 0.75)';
      ctx.lineWidth = 1.6 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.26, -h * 0.68 + hover);
      ctx.lineTo(w * 0.26, -h * 0.68 + hover);
      ctx.moveTo(-w * 0.26, -h * 0.4 + hover);
      ctx.lineTo(w * 0.26, -h * 0.4 + hover);
      ctx.stroke();
      drawEyeGlow(ctx, 0, -h * 0.54 + hover, 5.8 * scale, core);
      break;
    }

    case 'cloud_wyrmling': {
      // Cove Bone-Wyrmling (Tier 1-2: Misty sea-teal drake -> Tier 3-4: Skeletal-ribbed ancient ossuary wyrmling!)
      const tier = Math.max(1, Math.min(4, enemy.corruptionTier ?? 2));
      const wave = Math.sin(t * 5.2) * 7 * scale;
      const bodyCol = pick(tier >= 4 ? '#0f766e' : tier >= 3 ? '#0d9488' : '#14b8a6');
      const wingFill = tier >= 3 ? '#e7e5e4' : '#f0fdfa';
      const wingEdge = tier >= 4 ? '#f59e0b' : bodyCol;
      const eyeCol = tier >= 3 ? '#fbbf24' : '#5eead4';
      drawBatWing(ctx, -w * 0.08, -h * 0.58 + wave, -1, w * 0.74, h * 0.46, Math.sin(t * 10) * 10 * scale, wingFill, wingEdge);
      drawBatWing(ctx, w * 0.08, -h * 0.58 + wave, 1, w * 0.74, h * 0.46, Math.sin(t * 10) * 10 * scale, wingFill, wingEdge);
      ctx.strokeStyle = bodyCol;
      ctx.lineWidth = 7.2 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-w * 0.48, -h * 0.4 + wave);
      ctx.quadraticCurveTo(0, -h * 0.74 + wave, w * 0.42, -h * 0.58 + wave);
      ctx.stroke();
      // Bleached dragon-skull crest on deeper ossuary wyrmlings
      if (tier >= 3) {
        roundedPoly(ctx, [[w * 0.24, -h * 0.68 + wave], [w * 0.52, -h * 0.62 + wave], [w * 0.34, -h * 0.5 + wave]], '#e7e5e4', '#a8a29e', 1);
      }
      drawEyeGlow(ctx, w * 0.36, -h * 0.62 + wave, 3.8 * scale, eyeCol);
      break;
    }

    case 'cult_ritualist': {
      // Wyrm-Cult Bell-Chanter: Tall hooded priest with Dragon-Bell staff & orbiting jade-amber wisps
      const tier = Math.max(1, Math.min(4, enemy.corruptionTier ?? 2));
      const robeCol = pick(tier >= 4 ? '#240914' : tier >= 3 ? '#4c0d1b' : '#6b1620');
      const accent = tier >= 4 ? '#fbbf24' : '#34d399';
      const sway = Math.sin(t * 4.2) * 3.5 * scale;
      // Flowing crimson prayer stole
      drawFlowingCape(ctx, -w * 0.14, -h * 0.72, w * 0.6, h * 0.56, t * 2.1, '#991b1b', '#fbbf24');
      // Tall ceremonial cultist vestments
      roundedPoly(ctx, [[-w * 0.3, 0], [-w * 0.22, -h * 0.8], [w * 0.22, -h * 0.8], [w * 0.3, 0]], robeCol, accent, 1.8);
      // Pointed horned dragon-cult cowl & ivory bone mask
      roundedPoly(ctx, [[-w * 0.32, -h * 0.76], [0, -h * 1.14], [w * 0.32, -h * 0.76]], '#1c0a12', accent, 1.5);
      roundedPoly(ctx, [[-w * 0.16, -h * 0.92], [-w * 0.36, -h * 1.18], [-w * 0.04, -h * 0.96]], '#e7e5e4');
      roundedPoly(ctx, [[w * 0.1, -h * 0.92], [w * 0.3, -h * 1.18], [w * 0.2, -h * 0.94]], '#e7e5e4');
      drawEyeGlow(ctx, w * 0.08, -h * 0.83, 3.2 * scale, accent);
      // Brass Dragon-Bell Staff in front hand
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.38, 0);
      ctx.lineTo(w * 0.42, -h * 0.98);
      ctx.stroke();
      // Hanging bronze bell + spirit glow
      roundedPoly(ctx, [[w * 0.32 + sway * 0.4, -h * 0.92], [w * 0.52 + sway * 0.4, -h * 0.92], [w * 0.56 + sway * 0.4, -h * 0.78], [w * 0.28 + sway * 0.4, -h * 0.78]], '#fbbf24', '#fef08a', 1.2);
      drawEyeGlow(ctx, w * 0.42 + sway * 0.4, -h * 0.76, 4.4 * scale, accent);
      break;
    }

    case 'bone_drake_brute': {
      // Ossuary Bone-Hulk: Towering hunched skeletal dragon-kin juggernaut with jawbone cleaver!
      const tier = Math.max(1, Math.min(4, enemy.corruptionTier ?? 2));
      const stride = Math.sin(t * 5.2) * 5 * scale;
      const fireCol = tier >= 4 ? '#f59e0b' : '#10b981';
      const bone = pick('#e7e5e4');
      // Heavy skeletal legs
      ctx.fillStyle = '#a8a29e';
      ctx.fillRect(-w * 0.32 + stride * 0.4, -h * 0.28, w * 0.22, h * 0.28);
      ctx.fillRect(w * 0.1 - stride * 0.4, -h * 0.28, w * 0.22, h * 0.28);
      // Torn crimson cultist waist-shroud
      drawFlowingCape(ctx, -w * 0.18, -h * 0.46, w * 0.58, h * 0.42, t * 1.8, '#7f1d1d', '#fbbf24');
      // Broad fossilized ribcage torso with inner spirit flame
      roundedPoly(ctx, [[-w * 0.44, -h * 0.84], [w * 0.44, -h * 0.84], [w * 0.32, -h * 0.26], [-w * 0.32, -h * 0.26]], '#1c1917', bone, 2.2);
      drawEyeGlow(ctx, 0, -h * 0.58, 7.5 * scale, fireCol);
      // Curved bone ribs across chest
      ctx.strokeStyle = bone;
      ctx.lineWidth = 3.2 * scale;
      for (let r = 0; r < 3; r++) {
        const ry = -h * (0.72 - r * 0.14);
        ctx.beginPath();
        ctx.moveTo(-w * 0.38, ry);
        ctx.quadraticCurveTo(0, ry - 4 * scale, w * 0.38, ry);
        ctx.stroke();
      }
      // Horned Drake Skull Head
      roundedPoly(ctx, [[-w * 0.22, -h * 1.04], [w * 0.36, -h * 0.96], [w * 0.24, -h * 0.8], [-w * 0.24, -h * 0.82]], bone, '#78716c', 1.6);
      roundedPoly(ctx, [[-w * 0.16, -h * 1.02], [-w * 0.42, -h * 1.24], [-w * 0.04, -h * 1.02]], '#d6d3d1');
      drawEyeGlow(ctx, w * 0.14, -h * 0.92, 4.0 * scale, fireCol);
      // Colossal Curved Dragon-Jawbone Cleaver
      const swing = enemy.attackChargeTimer > 0 ? -0.65 : enemy.lungeTimer > 0 ? 0.85 : Math.sin(t * 2.5) * 0.12;
      ctx.save();
      ctx.translate(w * 0.28, -h * 0.62);
      ctx.rotate(swing);
      roundedPoly(ctx, [[-4 * scale, 10 * scale], [8 * scale, 10 * scale], [18 * scale, -h * 0.64], [4 * scale, -h * 0.72], [-6 * scale, -h * 0.46]], bone, fireCol, 2);
      ctx.restore();
      break;
    }

    case 'boss_cult_warden': {
      // BOSS 1: Cult Warden Zhen · Cove Gatekeeper (Armored Crimson-Jade Duelist with Twin Bone-Sabers!)
      const stride = Math.sin(t * 8.5) * 5 * scale;
      const armor = pick(enemy.enraged ? '#7f1d1d' : '#3b1520');
      const jade = enemy.enraged ? '#fbbf24' : '#34d399';
      // Swirling crimson storm-cape
      drawFlowingCape(ctx, -w * 0.16, -h * 0.78, w * 0.88, h * 0.64, t * 3.1, '#991b1b', jade);
      // Striding boots & armored leg greaves
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(-w * 0.28 + stride * 0.5, -h * 0.24, w * 0.2, h * 0.24);
      ctx.fillRect(w * 0.08 - stride * 0.5, -h * 0.24, w * 0.2, h * 0.24);
      // Scaled dragon-cult breastplate
      roundedPoly(ctx, [[-w * 0.36, -h * 0.8], [w * 0.36, -h * 0.8], [w * 0.28, -h * 0.24], [-w * 0.28, -h * 0.24]], armor, '#fbbf24', 2.2);
      // Fanged Bone Mask + Horned Kabuto Crest
      roundedPoly(ctx, [[-w * 0.24, -h * 0.82], [-w * 0.26, -h * 1.04], [w * 0.26, -h * 1.04], [w * 0.24, -h * 0.82]], '#e7e5e4', '#991b1b', 1.6);
      roundedPoly(ctx, [[-w * 0.2, -h * 1.02], [-w * 0.46, -h * 1.24], [-w * 0.06, -h * 1.04]], '#fbbf24');
      roundedPoly(ctx, [[w * 0.2, -h * 1.02], [w * 0.46, -h * 1.24], [w * 0.06, -h * 1.04]], '#fbbf24');
      drawEyeGlow(ctx, w * 0.1, -h * 0.93, 4.2 * scale, jade);
      // Twin Curved Jade-Edged Bone Sabers!
      const slashAng = enemy.lungeTimer > 0 ? 0.9 : enemy.attackChargeTimer > 0 ? -0.75 : 0.25;
      ctx.save();
      ctx.translate(w * 0.3, -h * 0.58);
      ctx.rotate(slashAng);
      roundedPoly(ctx, [[-3 * scale, 6 * scale], [5 * scale, 6 * scale], [14 * scale, -h * 0.56], [2 * scale, -h * 0.64]], '#e7e5e4', jade, 2.2);
      ctx.restore();
      ctx.save();
      ctx.translate(-w * 0.28, -h * 0.56);
      ctx.rotate(-slashAng * 0.8 - 0.35);
      roundedPoly(ctx, [[-3 * scale, 6 * scale], [5 * scale, 6 * scale], [12 * scale, -h * 0.48], [0, -h * 0.56]], '#e7e5e4', jade, 2);
      ctx.restore();
      break;
    }

    case 'boss_ash_chanter': {
      // BOSS 2: Cantor Mulan · Ash-Chanter (Levitating Veiled Cult Matriarch with 3 Orbiting Dragon-Bells!)
      const hover = Math.sin(t * 3.2) * 10 * scale;
      const glowCol = enemy.enraged ? '#fbbf24' : '#34d399';
      const veil = pick('#450a0a');
      // Skeletal Crane-Wing Spirit Mantle
      const wingFlap = Math.sin(t * 5.5) * 14 * scale;
      drawBatWing(ctx, -w * 0.16, -h * 0.66 + hover, -1, w * 1.15, h * 0.58, wingFlap, '#e7e5e4', glowCol);
      drawBatWing(ctx, w * 0.16, -h * 0.66 + hover, 1, w * 1.15, h * 0.58, wingFlap, '#e7e5e4', glowCol);
      // Flowing Ritual Ash-Robes & Crimson Prayer Scrolls
      drawFlowingCape(ctx, -w * 0.16, -h * 0.72 + hover, w * 0.9, h * 0.82, t * 2.2, '#7f1d1d', '#fbbf24');
      roundedPoly(ctx, [[-w * 0.3, -h * 0.78 + hover], [w * 0.3, -h * 0.78 + hover], [w * 0.22, -h * 0.16 + hover], [-w * 0.22, -h * 0.16 + hover]], veil, glowCol, 2.2);
      // Crowned Bone-Veil Headpiece
      roundedPoly(ctx, [[-w * 0.24, -h * 0.78 + hover], [0, -h * 1.18 + hover], [w * 0.24, -h * 0.78 + hover]], '#e7e5e4', '#fbbf24', 1.8);
      drawEyeGlow(ctx, 0, -h * 0.9 + hover, 4.8 * scale, glowCol);
      // 3 Orbiting Bronze Dragon-Bells!
      for (let bi = 0; bi < 3; bi++) {
        const ang = t * (enemy.enraged ? 3.8 : 2.5) + (bi * Math.PI * 2) / 3;
        const bx = Math.cos(ang) * w * 0.72;
        const by = -h * 0.58 + hover + Math.sin(ang) * h * 0.24;
        roundedPoly(ctx, [[bx - 7 * scale, by - 8 * scale], [bx + 7 * scale, by - 8 * scale], [bx + 10 * scale, by + 6 * scale], [bx - 10 * scale, by + 6 * scale]], '#fbbf24', '#fef08a', 1.4);
        drawEyeGlow(ctx, bx, by + 5 * scale, 4.5 * scale, glowCol);
      }
      break;
    }

    case 'boss_ossuary_drake': {
      // BOSS 3: Ossuary Colossus · Bone-Winged Drake (Massive Reanimated Cemetery Dragon!)
      const hover = Math.sin(t * 3.0) * 10 * scale;
      const flap = Math.sin(t * 7.6) * 22 * scale;
      const bone = pick('#e7e5e4');
      const soulFire = enemy.enraged ? '#fbbf24' : '#10b981';
      // Huge Tattered Skeletal Dragon Wings with Ghostly Spirit Webbing
      drawBatWing(ctx, -w * 0.16, -h * 0.68 + hover, -1, w * 1.44, h * 0.72, flap, '#1c1917', soulFire);
      drawBatWing(ctx, w * 0.16, -h * 0.68 + hover, 1, w * 1.44, h * 0.72, flap, '#1c1917', soulFire);
      drawBatWing(ctx, -w * 0.14, -h * 0.72 + hover, -1, w * 1.32, h * 0.42, flap * 0.9, bone, '#a8a29e');
      drawBatWing(ctx, w * 0.14, -h * 0.72 + hover, 1, w * 1.32, h * 0.42, flap * 0.9, bone, '#a8a29e');
      // Whipping Skeletal Tail
      ctx.strokeStyle = bone;
      ctx.lineWidth = 6 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.15, -h * 0.28 + hover);
      ctx.quadraticCurveTo(-w * 0.56, -h * 0.12 + hover + Math.sin(t * 5) * 14 * scale, -w * 0.78, -h * 0.32 + hover);
      ctx.stroke();
      // Colossal Fossilized Ribcage Torso with Blazing Soul-Fire Core
      roundedPoly(ctx, [[-w * 0.36, -h * 0.76 + hover], [w * 0.36, -h * 0.76 + hover], [w * 0.26, -h * 0.2 + hover], [-w * 0.26, -h * 0.2 + hover]], '#18181b', bone, 2.6);
      drawEyeGlow(ctx, 0, -h * 0.52 + hover, 11 * scale, soulFire);
      ctx.strokeStyle = bone;
      ctx.lineWidth = 3.6 * scale;
      for (let r = 0; r < 4; r++) {
        const ry = -h * (0.68 - r * 0.12) + hover;
        ctx.beginPath();
        ctx.moveTo(-w * 0.34, ry);
        ctx.quadraticCurveTo(0, ry - 5 * scale, w * 0.34, ry);
        ctx.stroke();
      }
      // Horned Ancient Dragon Skull Head & Snapping Fangs
      roundedPoly(ctx, [[-w * 0.14, -h * 1.06 + hover], [w * 0.46, -h * 0.96 + hover], [w * 0.36, -h * 0.78 + hover], [-w * 0.18, -h * 0.8 + hover]], bone, '#78716c', 2);
      roundedPoly(ctx, [[-w * 0.1, -h * 1.04 + hover], [-w * 0.44, -h * 1.32 + hover], [0, -h * 1.04 + hover]], bone);
      roundedPoly(ctx, [[w * 0.06, -h * 1.04 + hover], [-w * 0.18, -h * 1.3 + hover], [w * 0.14, -h * 1.02 + hover]], '#d6d3d1');
      drawEyeGlow(ctx, w * 0.18, -h * 0.93 + hover, 5.5 * scale, soulFire);
      break;
    }

    case 'boss_wyrm_prophet': {
      // BOSS 4: High Hierophant Shen · Wyrm-Prophet (Floating Arch-Cultist in Spinning Draconic Wheel!)
      const hover = Math.sin(t * 2.6) * 9 * scale;
      const gold = '#fbbf24';
      const ember = enemy.enraged ? '#ef4444' : '#34d399';
      const robe = pick('#2b0812');
      // Spinning Draconic Summoning Wheel Halo behind Hierophant
      ctx.save();
      ctx.translate(0, -h * 0.66 + hover);
      ctx.rotate(t * (enemy.enraged ? 1.8 : 0.95));
      ctx.strokeStyle = gold;
      ctx.lineWidth = 3.4 * scale;
      ctx.setLineDash([12, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.86, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let sp = 0; sp < 6; sp++) {
        const a = (sp * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * w * 0.48, Math.sin(a) * w * 0.48);
        ctx.lineTo(Math.cos(a) * w * 0.86, Math.sin(a) * w * 0.86);
        ctx.stroke();
      }
      ctx.restore();
      // Royal Blood-Crimson Mantle & Vestments
      drawFlowingCape(ctx, -w * 0.2, -h * 0.78 + hover, w * 1.05, h * 0.84, t * 2.0, '#7f1d1d', gold);
      roundedPoly(ctx, [[-w * 0.34, -h * 0.8 + hover], [w * 0.34, -h * 0.8 + hover], [w * 0.26, -h * 0.12 + hover], [-w * 0.26, -h * 0.12 + hover]], robe, gold, 2.4);
      // Towering Ivory Dragon-Horned Mitre Crown & Glowing Mask
      roundedPoly(ctx, [[-w * 0.26, -h * 0.8 + hover], [0, -h * 1.2 + hover], [w * 0.26, -h * 0.8 + hover]], '#450a0a', gold, 2);
      roundedPoly(ctx, [[-w * 0.18, -h * 1.02 + hover], [-w * 0.48, -h * 1.38 + hover], [-w * 0.04, -h * 1.04 + hover]], '#e7e5e4', gold, 1.2);
      roundedPoly(ctx, [[w * 0.18, -h * 1.02 + hover], [w * 0.48, -h * 1.38 + hover], [w * 0.04, -h * 1.04 + hover]], '#e7e5e4', gold, 1.2);
      drawEyeGlow(ctx, 0, -h * 0.92 + hover, 5.2 * scale, ember);
      // Double-Headed Dragon-Skull Scepter
      ctx.strokeStyle = gold;
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.44, -h * 0.12 + hover);
      ctx.lineTo(w * 0.48, -h * 1.12 + hover);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.48, -h * 1.12 + hover, 7.5 * scale, ember);
      break;
    }

    case 'dwarf_miner': {
      // Progressive Dwarven Miner (Tier 1: working miner -> Tier 2: damp blight-touched -> Tier 3: crystal-erupting -> Tier 4: hollow husk)
      const tier = Math.max(1, Math.min(4, enemy.corruptionTier ?? 2));
      const stride = Math.sin(t * 7.5) * 4.5 * scale;
      const vestColors = ['#5c4331', '#475569', '#2e254d', '#1b112e'];
      const beltColors = ['#b45309', '#92400e', '#6d28d9', '#a21caf'];
      const beardColors = ['#b45309', '#a8a29e', '#94a3b8', '#6b21a8'];
      const helmColors = ['#78593c', '#3b4252', '#261e40', '#160d26'];
      const eyeColors = ['#d8b4fe', '#d946ef', '#e879f9', '#f5d0fe'];
      const tIdx = tier - 1;

      const vest = pick(vestColors[tIdx]);
      // Stocky dwarven boots
      ctx.fillStyle = tier >= 3 ? '#140e24' : '#261c16';
      ctx.fillRect(-w * 0.28 + stride * 0.5, -h * 0.22, w * 0.22, h * 0.22);
      ctx.fillRect(w * 0.06 - stride * 0.5, -h * 0.22, w * 0.22, h * 0.22);

      // Mining vest / corrupted iron torso
      ctx.fillStyle = vest;
      ctx.fillRect(-w * 0.36, -h * 0.68, w * 0.72, h * 0.48);
      ctx.fillStyle = beltColors[tIdx];
      ctx.fillRect(-w * 0.36, -h * 0.44, w * 0.72, h * 0.08);
      // Glowing chest corruption crack in Tiers 3-4
      if (tier >= 3) {
        ctx.strokeStyle = tier === 4 ? '#f0abfc' : '#c084fc';
        ctx.lineWidth = 2 * scale;
        ctx.beginPath();
        ctx.moveTo(-w * 0.14, -h * 0.62);
        ctx.lineTo(w * 0.04, -h * 0.5);
        ctx.lineTo(-w * 0.06, -h * 0.38);
        ctx.stroke();
      }

      // Braided beard (warm copper -> ash -> pale grey -> crystallized violet-grey)
      ctx.fillStyle = beardColors[tIdx];
      ctx.beginPath();
      ctx.moveTo(-w * 0.22, -h * 0.64);
      ctx.lineTo(w * 0.22, -h * 0.64);
      ctx.lineTo(w * 0.14, -h * 0.34);
      ctx.lineTo(-w * 0.14, -h * 0.34);
      ctx.closePath();
      ctx.fill();

      // Miner helm
      ctx.fillStyle = helmColors[tIdx];
      ctx.beginPath();
      ctx.arc(0, -h * 0.74, w * 0.34, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(-w * 0.38, -h * 0.75, w * 0.76, h * 0.08);

      // Tier 1: Warm working brass candle lamp on helm; Tier 2: flickering amber-violet + tiny shard; Tier 3-4: erupting amethyst crystal horns!
      if (tier === 1) {
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(w * 0.12, -h * 0.88, w * 0.16, h * 0.12);
        drawEyeGlow(ctx, w * 0.2, -h * 0.86, 3.8 * scale, '#fde047');
      } else if (tier === 2) {
        ctx.fillStyle = '#a855f7';
        ctx.beginPath();
        ctx.moveTo(w * 0.1, -h * 0.85);
        ctx.lineTo(w * 0.24, -h * 0.94);
        ctx.lineTo(w * 0.24, -h * 0.76);
        ctx.closePath();
        ctx.fill();
        drawEyeGlow(ctx, w * 0.22, -h * 0.83, 2.8 * scale, '#f59e0b');
      } else {
        // Large jagged crystal growth on helm & shoulder
        ctx.fillStyle = tier === 4 ? '#e879f9' : '#a855f7';
        ctx.beginPath();
        ctx.moveTo(w * 0.08, -h * 0.86);
        ctx.lineTo(w * 0.34, -h * (tier === 4 ? 1.06 : 0.99));
        ctx.lineTo(w * 0.28, -h * 0.75);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.moveTo(-w * 0.34, -h * 0.66);
        ctx.lineTo(-w * 0.5, -h * 0.82);
        ctx.lineTo(-w * 0.24, -h * 0.72);
        ctx.closePath();
        ctx.fill();
        if (tier === 4) {
          // Second crystal horn + hollow dark visage
          ctx.fillStyle = '#090412';
          ctx.fillRect(-w * 0.2, -h * 0.73, w * 0.42, h * 0.11);
          ctx.fillStyle = '#f0abfc';
          ctx.beginPath();
          ctx.moveTo(-w * 0.1, -h * 0.86);
          ctx.lineTo(-w * 0.26, -h * 1.04);
          ctx.lineTo(-w * 0.02, -h * 0.88);
          ctx.closePath();
          ctx.fill();
        }
      }

      drawEyeGlow(ctx, w * 0.14, -h * 0.69, (tier >= 3 ? 3.6 : 2.6) * scale, eyeColors[tIdx]);

      // Heavy pickaxe (clean steel in Tier 1 -> crystal-veined -> fully crystal-forged in Tier 4)
      ctx.save();
      ctx.translate(w * 0.24, -h * 0.5);
      ctx.rotate(isCharging ? -1.1 : 0.2 + Math.sin(t * 5) * 0.12);
      ctx.strokeStyle = tier >= 4 ? '#3b0764' : '#78350f';
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 8 * scale);
      ctx.lineTo(0, -24 * scale);
      ctx.stroke();
      ctx.strokeStyle = tier === 1 ? '#cbd5e1' : tier === 2 ? '#94a3b8' : tier === 3 ? '#c084fc' : '#f0abfc';
      ctx.lineWidth = 4.5 * scale;
      ctx.beginPath();
      ctx.moveTo(-14 * scale, -18 * scale);
      ctx.quadraticCurveTo(0, -28 * scale, 15 * scale, -16 * scale);
      ctx.stroke();
      if (tier === 1 || tier === 2) {
        // Subtle Vaelite ore glint on the working pick tip
        ctx.fillStyle = tier === 1 ? 'rgba(192, 132, 252, 0.55)' : '#c084fc';
        ctx.fillRect(12 * scale, -19 * scale, 4 * scale, 4 * scale);
      }
      ctx.restore();
      break;
    }

    case 'dwarf_sapper': {
      // Progressive Dwarven Sapper (Tier 1: working blaster -> Tier 4: volatile Blight-core demolisher)
      const tier = Math.max(1, Math.min(4, enemy.corruptionTier ?? 2));
      const tIdx = tier - 1;
      const bob = Math.abs(Math.sin(t * 8)) * 3 * scale;
      const coatColors = ['#6b4423', '#4c2d5e', '#3b1c5a', '#1c0f33'];
      const hoodColors = ['#52321b', '#312e81', '#261447', '#130724'];
      const kegColors = ['#7c2d12', '#6b2530', '#4c1d95', '#3b0764'];
      const bombColors = ['#64748b', '#9333ea', '#c084fc', '#f0abfc'];

      const coat = pick(coatColors[tIdx]);
      // Sturdy boots & apron
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(-w * 0.26, -h * 0.22, w * 0.2, h * 0.22);
      ctx.fillRect(w * 0.08, -h * 0.22, w * 0.2, h * 0.22);
      ctx.fillStyle = coat;
      ctx.fillRect(-w * 0.34, -h * 0.66 - bob, w * 0.68, h * 0.46);

      // Powder keg / Vaelite crystal canister strapped on back
      ctx.fillStyle = kegColors[tIdx];
      ctx.fillRect(-w * 0.46, -h * 0.74 - bob, w * 0.3, h * 0.4);
      ctx.fillStyle = tier >= 3 ? '#d946ef' : '#f59e0b';
      ctx.fillRect(-w * 0.46, -h * 0.66 - bob, w * 0.3, h * 0.06);
      ctx.fillRect(-w * 0.46, -h * 0.48 - bob, w * 0.3, h * 0.06);
      if (tier >= 3) {
        // Jagged crystal shard bursting out of the keg
        ctx.fillStyle = tier === 4 ? '#f0abfc' : '#c084fc';
        ctx.beginPath();
        ctx.moveTo(-w * 0.42, -h * 0.74 - bob);
        ctx.lineTo(-w * 0.56, -h * 0.94 - bob);
        ctx.lineTo(-w * 0.26, -h * 0.76 - bob);
        ctx.closePath();
        ctx.fill();
      }
      // Sparking fuse above keg
      drawEyeGlow(ctx, -w * 0.32, -h * 0.82 - bob, 3.6 * scale, tier >= 3 ? '#e879f9' : '#facc15');

      // Brass goggles & hood
      ctx.fillStyle = hoodColors[tIdx];
      ctx.beginPath();
      ctx.arc(0, -h * 0.74 - bob, w * 0.3, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = tier >= 4 ? '#c026d3' : '#f59e0b';
      ctx.fillRect(w * 0.02, -h * 0.73 - bob, w * 0.26, h * 0.11);
      drawEyeGlow(ctx, w * 0.15, -h * 0.68 - bob, 3 * scale, tier === 1 ? '#fef08a' : tier === 2 ? '#e9d5ff' : '#f0abfc');

      // Blasting satchel / volatile Vaelite crystal orb held forward
      ctx.fillStyle = bombColors[tIdx];
      ctx.beginPath();
      ctx.arc(w * 0.36, -h * 0.48 - bob, (tier >= 3 ? 7.8 : 6.8) * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = tier === 1 ? '#fde047' : '#f5d0fe';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      break;
    }

    case 'runed_golem': {
      // Progressive Dwarven Quarry Golem (Tier 1-2: damp stone construct -> Tier 3: crystal-fissured -> Tier 4: obsidian blight-sentinel)
      const tier = Math.max(1, Math.min(4, enemy.corruptionTier ?? 2));
      const tIdx = tier - 1;
      const stomp = Math.sin(t * 4.2) * 2.5 * scale;
      const bodyColors = ['#475569', '#334155', '#272042', '#160d29'];
      const trimColors = ['#f59e0b', '#d97706', '#a855f7', '#e879f9'];
      const runeColors = ['#a855f7', '#c084fc', '#e879f9', '#f5d0fe'];
      const slate = pick(bodyColors[tIdx]);
      const rune = runeColors[tIdx];

      // Massive stone legs
      ctx.fillStyle = tier >= 4 ? '#0d0718' : '#1e293b';
      ctx.fillRect(-w * 0.34, -h * 0.32 + stomp, w * 0.26, h * 0.32);
      ctx.fillRect(w * 0.08, -h * 0.32 - stomp, w * 0.26, h * 0.32);

      // Angular dwarven masonry torso with trim
      ctx.fillStyle = slate;
      ctx.beginPath();
      ctx.moveTo(-w * 0.48, -h * 0.84);
      ctx.lineTo(w * 0.48, -h * 0.84);
      ctx.lineTo(w * 0.36, -h * 0.28);
      ctx.lineTo(-w * 0.36, -h * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = trimColors[tIdx];
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Spiderweb blight fissures + erupting crystal shoulder spikes in Tiers 3-4
      if (tier >= 3) {
        ctx.fillStyle = rune;
        ctx.beginPath();
        ctx.moveTo(-w * 0.42, -h * 0.84);
        ctx.lineTo(-w * 0.6, -h * (tier === 4 ? 1.04 : 0.96));
        ctx.lineTo(-w * 0.28, -h * 0.86);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.42, -h * 0.84);
        ctx.lineTo(w * 0.58, -h * (tier === 4 ? 1.02 : 0.95));
        ctx.lineTo(w * 0.28, -h * 0.86);
        ctx.closePath();
        ctx.fill();
      }

      // Glowing chest rune diamond
      const corePulse = 1 + Math.sin(t * 6) * (tier >= 4 ? 0.14 : 0.06);
      ctx.fillStyle = rune;
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.72);
      ctx.lineTo(w * 0.16 * corePulse, -h * 0.58);
      ctx.lineTo(0, -h * 0.44);
      ctx.lineTo(-w * 0.16 * corePulse, -h * 0.58);
      ctx.closePath();
      ctx.fill();

      // Massive stone gauntlets (crystal-sheathed in Tiers 3-4)
      ctx.fillStyle = tier >= 4 ? '#22163b' : '#475569';
      ctx.fillRect(w * 0.32, -h * 0.64, w * 0.24, h * 0.36);
      ctx.fillRect(-w * 0.56, -h * 0.64, w * 0.24, h * 0.36);
      ctx.fillStyle = rune;
      ctx.fillRect(w * 0.36, -h * 0.38, w * 0.16, h * (tier >= 3 ? 0.16 : 0.11));
      if (tier >= 4) {
        ctx.fillRect(-w * 0.52, -h * 0.38, w * 0.16, h * 0.16);
      }

      // Recessed dwarven helm visor
      ctx.fillStyle = tier >= 4 ? '#090414' : '#1e1b4b';
      ctx.fillRect(-w * 0.24, -h * 0.96, w * 0.48, h * 0.18);
      ctx.strokeStyle = tier >= 4 ? '#f0abfc' : '#fbbf24';
      ctx.strokeRect(-w * 0.24, -h * 0.96, w * 0.48, h * 0.18);
      drawEyeGlow(ctx, w * 0.08, -h * 0.87, (tier >= 4 ? 5.0 : 4.0) * scale, rune);
      break;
    }

    case 'dwarf_shieldbearer': {
      // Khaz-Vaelor Iron-Shield: heavy dwarven vanguard with riveted rune-tower shield & horned helm
      const tier = Math.max(1, Math.min(4, enemy.corruptionTier ?? 2));
      const tIdx = tier - 1;
      const armorCol = pick(['#475569', '#3b3754', '#2e1d4a', '#1c1030'][tIdx]);
      const trimCol = ['#f59e0b', '#fbbf24', '#c084fc', '#e879f9'][tIdx];
      drawBipedLegs(ctx, -h * 0.28, w, stridePhase, isMoving, isAirborne, '#1f2937', '#111827', 6 * scale);
      roundedPoly(ctx, [[-w * 0.36, -h * 0.72 + bob], [w * 0.32, -h * 0.72 + bob], [w * 0.28, -h * 0.24], [-w * 0.32, -h * 0.24]], armorCol, trimCol, 1.8);
      // Braided beard peeking below visor
      roundedPoly(ctx, [[-w * 0.14, -h * 0.68 + bob], [w * 0.2, -h * 0.68 + bob], [w * 0.14, -h * 0.44 + bob], [0, -h * 0.38 + bob], [-w * 0.12, -h * 0.46 + bob]], '#92400e');
      // Horned iron helm
      roundedPoly(ctx, [[-w * 0.26, -h * 0.94 + bob], [w * 0.26, -h * 0.94 + bob], [w * 0.28, -h * 0.72 + bob], [-w * 0.26, -h * 0.72 + bob]], '#1e293b', trimCol, 1.5);
      roundedPoly(ctx, [[-w * 0.22, -h * 0.9 + bob], [-w * 0.42, -h * 1.06 + bob], [-w * 0.12, -h * 0.94 + bob]], trimCol);
      drawEyeGlow(ctx, w * 0.12, -h * 0.82 + bob, 3.2 * scale, tier >= 3 ? '#f0abfc' : '#fde047');
      // Colossal front Rune Tower-Shield (thrusts forward on shield-bash!)
      const shX = isLunging ? w * 0.42 : isCharging ? w * 0.18 : w * 0.28;
      roundedPoly(ctx, [[shX - w * 0.14, -h * 0.84 + bob], [shX + w * 0.22, -h * 0.84 + bob], [shX + w * 0.24, -h * 0.14 + bob], [shX - w * 0.12, -h * 0.14 + bob]], '#334155', trimCol, 2.2);
      ctx.fillStyle = trimCol;
      ctx.fillRect(shX, -h * 0.64 + bob, w * 0.1, h * 0.28);
      break;
    }

    case 'dwarf_crossbowman': {
      // Khaz-Vaelor Arbalest: goggled dwarven sharpshooter with brass heavy crossbow
      const tier = Math.max(1, Math.min(4, enemy.corruptionTier ?? 2));
      const tIdx = tier - 1;
      const coat = pick(['#5c3d2e', '#433863', '#311b52', '#1b0e30'][tIdx]);
      const brass = ['#f59e0b', '#fbbf24', '#c084fc', '#e879f9'][tIdx];
      drawBipedLegs(ctx, -h * 0.26, w, stridePhase, isMoving, isAirborne, '#1f2937', '#111827', 5 * scale);
      roundedPoly(ctx, [[-w * 0.34, -h * 0.7 + bob], [w * 0.32, -h * 0.7 + bob], [w * 0.28, -h * 0.24], [-w * 0.3, -h * 0.24]], coat, brass, 1.5);
      // Hood + glowing brass targeting monocular
      roundedPoly(ctx, [[-w * 0.26, -h * 0.94 + bob], [w * 0.24, -h * 0.94 + bob], [w * 0.26, -h * 0.7 + bob], [-w * 0.26, -h * 0.7 + bob]], '#1e293b');
      ctx.fillStyle = brass;
      ctx.fillRect(w * 0.02, -h * 0.86 + bob, w * 0.26, h * 0.1);
      drawEyeGlow(ctx, w * 0.16, -h * 0.81 + bob, 3.3 * scale, isCharging ? '#ffffff' : '#fde047');
      // Heavy Brass Arbalest
      const aimY = -h * 0.56 + bob;
      ctx.fillStyle = '#78350f';
      ctx.fillRect(w * 0.06, aimY - 3 * scale, w * 0.52, 6 * scale);
      ctx.strokeStyle = brass;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.44, aimY - 12 * scale);
      ctx.quadraticCurveTo(w * 0.62, aimY, w * 0.44, aimY + 12 * scale);
      ctx.stroke();
      if (isCharging) {
        drawEyeGlow(ctx, w * 0.58, aimY, 4.5 * scale, '#fde047');
      }
      break;
    }

    case 'dwarf_steam_drone': {
      // Clockwork Gyro-Drone: hovering brass dwarven boiler-sphere with spinning top rotor & steam vents
      const tier = Math.max(1, Math.min(4, enemy.corruptionTier ?? 2));
      const hover = Math.sin(t * 5.2) * 4 * scale;
      const hull = pick(tier >= 3 ? '#4c1d95' : '#92400e');
      const trim = tier >= 3 ? '#e879f9' : '#fbbf24';
      // Spinning top propeller rotor
      const bladeW = (0.38 + Math.abs(Math.cos(t * 22)) * 0.48) * w;
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-bladeW, -h * 1.05 + hover, bladeW * 2, 3.5 * scale);
      ctx.fillStyle = trim;
      ctx.fillRect(-3 * scale, -h * 1.02 + hover, 6 * scale, h * 0.2);
      // Riveted brass boiler chassis
      ctx.fillStyle = hull;
      ctx.beginPath();
      ctx.arc(0, -h * 0.52 + hover, w * 0.44, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = trim;
      ctx.lineWidth = 2.2 * scale;
      ctx.stroke();
      // Glowing cyclops pressure lens & bottom exhaust nozzle
      drawEyeGlow(ctx, w * 0.18, -h * 0.54 + hover, (isCharging ? 6.2 : 4.6) * scale, isCharging ? '#ffffff' : tier >= 3 ? '#f0abfc' : '#fde047');
      ctx.fillStyle = '#334155';
      ctx.fillRect(-w * 0.18, -h * 0.14 + hover, w * 0.36, h * 0.16);
      drawEyeGlow(ctx, 0, -h * 0.04 + hover, 4 * scale, '#f97316');
      break;
    }

    case 'boss_dwarf_demolisher': {
      // Fallback sprite if Blaster Captain Durn spawns without dwarfBossForm
      drawBipedLegs(ctx, -h * 0.28, w, stridePhase, isMoving, isAirborne, '#1f2937', '#111827', 8.5 * scale);
      roundedPoly(ctx, [[-w * 0.44, -h * 0.78 + bob], [w * 0.44, -h * 0.78 + bob], [w * 0.38, -h * 0.26], [-w * 0.38, -h * 0.26]], pick('#4c1d95'), '#fbbf24', 2.2);
      roundedPoly(ctx, [[-w * 0.56, -h * 0.82 + bob], [-w * 0.28, -h * 0.82 + bob], [-w * 0.28, -h * 0.36 + bob], [-w * 0.56, -h * 0.36 + bob]], '#7c2d12', '#f59e0b', 2);
      drawEyeGlow(ctx, -w * 0.42, -h * 0.9 + bob, 5.5 * scale, '#e879f9');
      roundedPoly(ctx, [[-w * 0.26, -h * 1.02 + bob], [w * 0.26, -h * 1.02 + bob], [w * 0.28, -h * 0.76 + bob], [-w * 0.26, -h * 0.76 + bob]], '#1e1b4b', '#fbbf24', 1.8);
      drawEyeGlow(ctx, w * 0.12, -h * 0.89 + bob, 4.4 * scale, '#fde047');
      break;
    }

    case 'boss_frost_gatekeeper': {
      // GLACIER HALBERDIER CAPTAIN (Frostwarden Citadel Floor 1) — Armored Ice-Knight with Towering Frost Halberd!
      drawFlowingCape(ctx, -w * 0.08, -h * 0.82 + bob, w * 1.12, h * 0.8, t, pick('#0c4a6e'), '#7dd3fc');
      drawBipedLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, '#1e3a5f', '#0f172a', 7.5 * scale);
      roundedPoly(ctx, [[-w * 0.44, -h * 0.8 + bob], [w * 0.44, -h * 0.8 + bob], [w * 0.36, -h * 0.3], [-w * 0.36, -h * 0.3]], pick('#1e3a5f'), '#38bdf8', 2.2);
      // Crystalline glacier pauldrons & horned frost greathelm
      roundedPoly(ctx, [[-w * 0.54, -h * 0.86 + bob], [-w * 0.26, -h * 0.94 + bob], [-w * 0.22, -h * 0.72 + bob], [-w * 0.5, -h * 0.68 + bob]], '#7dd3fc');
      roundedPoly(ctx, [[w * 0.26, -h * 0.94 + bob], [w * 0.54, -h * 0.86 + bob], [w * 0.5, -h * 0.68 + bob], [w * 0.22, -h * 0.72 + bob]], '#7dd3fc');
      roundedPoly(ctx, [[-w * 0.26, -h * 1.04 + bob], [w * 0.26, -h * 1.04 + bob], [w * 0.28, -h * 0.78 + bob], [-w * 0.26, -h * 0.78 + bob]], '#0f2942', '#bae6fd', 1.8);
      drawEyeGlow(ctx, w * 0.12, -h * 0.91 + bob, 4.2 * scale, '#e0f2fe');
      // Towering Frost Halberd
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.56 + bob + windupLift * 0.6);
      ctx.rotate(isCharging ? -0.68 : isLunging ? 0.98 : 0.18);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-3 * scale, -h * 0.74, 6 * scale, h * 0.96);
      roundedPoly(ctx, [[3 * scale, -h * 0.74], [w * 0.38, -h * 0.6], [w * 0.28, -h * 0.38], [3 * scale, -h * 0.46]], '#38bdf8', '#e0f2fe', 1.8);
      ctx.restore();
      break;
    }

    case 'boss_frost_valkyrie': {
      // CRYO-SEER ISOLDE (Frostwarden Citadel Floor 2) — Winged Glacial Valkyrie with Orbiting Ice Crystals!
      const hover = Math.sin(t * 3.8) * 6 * scale;
      const wingFlap = Math.sin(t * 7.5) * 14 * scale;
      // Translucent crystal ice-wings
      roundedPoly(ctx, [[-w * 0.2, -h * 0.74 + hover], [-w * 1.05, -h * 1.05 + hover + wingFlap], [-w * 0.86, -h * 0.52 + hover], [-w * 0.22, -h * 0.5 + hover]], 'rgba(56, 189, 248, 0.72)', '#e0f2fe', 1.6);
      roundedPoly(ctx, [[w * 0.2, -h * 0.74 + hover], [w * 1.05, -h * 1.05 + hover + wingFlap], [w * 0.86, -h * 0.52 + hover], [w * 0.22, -h * 0.5 + hover]], 'rgba(56, 189, 248, 0.72)', '#e0f2fe', 1.6);
      // 3 Orbiting cryo-halo shards
      for (let i = 0; i < 3; i++) {
        const a = t * 3.2 + (i * Math.PI * 2) / 3;
        drawEyeGlow(ctx, Math.cos(a) * w * 0.72, -h * 0.66 + hover + Math.sin(a) * 14 * scale, 5.2 * scale, '#7dd3fc');
      }
      roundedPoly(ctx, [[-w * 0.36, -h * 0.8 + hover], [w * 0.36, -h * 0.8 + hover], [w * 0.52, -h * 0.08 + hover], [0, -h * 0.2 + hover], [-w * 0.52, -h * 0.08 + hover]], pick('#164e63'), '#7dd3fc', 1.8);
      // Frost Crown & Visor
      roundedPoly(ctx, [[-w * 0.22, -h * 1.0 + hover], [w * 0.22, -h * 1.0 + hover], [w * 0.24, -h * 0.78 + hover], [-w * 0.22, -h * 0.78 + hover]], '#0c4a6e');
      roundedPoly(ctx, [[-w * 0.2, -h * 0.98 + hover], [-w * 0.32, -h * 1.2 + hover], [0, -h * 1.02 + hover], [w * 0.32, -h * 1.2 + hover], [w * 0.2, -h * 0.98 + hover]], '#bae6fd');
      drawEyeGlow(ctx, w * 0.1, -h * 0.89 + hover, 4.2 * scale, '#ffffff');
      break;
    }

    case 'boss_frost_juggernaut': {
      // RIME-FORGED GOLEM (Frostwarden Citadel Floor 3) — Hulking Permafrost Crystal Colossus!
      const iceStone = pick('#1e3a5f');
      drawBipedLegs(ctx, -h * 0.28, w, stridePhase * 0.75, isMoving, isAirborne, iceStone, '#0f172a', 11.5 * scale);
      roundedPoly(ctx, [[-w * 0.58, -h * 0.86 + bob], [-w * 0.32, -h * 0.96 + bob], [w * 0.36, -h * 0.94 + bob], [w * 0.58, -h * 0.82 + bob], [w * 0.48, -h * 0.26], [-w * 0.48, -h * 0.26]], iceStone, '#7dd3fc', 2.4);
      // Jagged glacier shoulder spires & glowing cryo-heart core
      roundedPoly(ctx, [[-w * 0.52, -h * 0.86 + bob], [-w * 0.72, -h * 1.18 + bob], [-w * 0.28, -h * 0.92 + bob]], '#38bdf8', '#e0f2fe', 1.6);
      roundedPoly(ctx, [[w * 0.28, -h * 0.92 + bob], [w * 0.72, -h * 1.18 + bob], [w * 0.52, -h * 0.86 + bob]], '#38bdf8', '#e0f2fe', 1.6);
      drawEyeGlow(ctx, 0, -h * 0.58 + bob, 10 * scale, enemy.enraged ? '#ffffff' : '#38bdf8');
      roundedPoly(ctx, [[-w * 0.24, -h * 1.04 + bob], [w * 0.24, -h * 1.04 + bob], [w * 0.28, -h * 0.84 + bob], [-w * 0.24, -h * 0.84 + bob]], '#0f2942', '#bae6fd', 1.6);
      drawEyeGlow(ctx, w * 0.1, -h * 0.94 + bob, 4.4 * scale, '#e0f2fe');
      const fistY = -h * 0.42 + bob + windupLift * 0.8;
      roundedPoly(ctx, [[w * 0.34, fistY - 18 * scale], [w * 0.9, fistY - 22 * scale], [w * 0.92, fistY + 20 * scale], [w * 0.34, fistY + 18 * scale]], '#0c4a6e', '#7dd3fc', 2.6);
      break;
    }

    case 'boss_frost_inquisitor': {
      // FROST-BLADE CHAMPION (Frostwarden Citadel Floor 4) — Sleek Borealis Duelist with Twin-Edged Glacier Greatsword!
      drawFlowingCape(ctx, -w * 0.08, -h * 0.84 + bob, w * 1.2, h * 0.84, t * 1.25, pick('#0e7490'), '#bae6fd');
      drawBipedLegs(ctx, -h * 0.36, w, stridePhase, isMoving, isAirborne, '#0f2942', '#082f49', 6.5 * scale);
      roundedPoly(ctx, [[-w * 0.38, -h * 0.82 + bob], [w * 0.38, -h * 0.82 + bob], [w * 0.3, -h * 0.32], [-w * 0.3, -h * 0.32]], pick('#164e63'), '#38bdf8', 2);
      // Crowned Glacial Helm
      roundedPoly(ctx, [[-w * 0.24, -h * 1.04 + bob], [w * 0.24, -h * 1.04 + bob], [w * 0.28, -h * 0.78 + bob], [-w * 0.24, -h * 0.78 + bob]], '#082f49', '#7dd3fc', 1.8);
      roundedPoly(ctx, [[-w * 0.18, -h * 1.02 + bob], [0, -h * 1.24 + bob], [w * 0.18, -h * 1.02 + bob]], '#bae6fd');
      drawEyeGlow(ctx, w * 0.12, -h * 0.91 + bob, 4.0 * scale, '#22d3ee');
      // Crystalline Borealis Greatsword
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.56 + bob + windupLift * 0.6);
      ctx.rotate(isCharging ? -0.7 : isLunging || isSwinging ? 0.98 : 0.16);
      roundedPoly(ctx, [[-4 * scale, 12 * scale], [4 * scale, 12 * scale], [7 * scale, -h * 0.64], [0, -h * 0.8], [-7 * scale, -h * 0.64]], '#38bdf8', '#ffffff', 2);
      ctx.restore();
      break;
    }

    case 'boss_dwarf_king': {
      // KHAZ-VAELOR 5-STAGE PROGRESSIVELY CORRUPTED DWARVEN BOSSES (dwarfBossForm 1 -> 5)!
      const form = enemy.dwarfBossForm ?? 5;
      const sway = Math.sin(t * 3.4) * 3.2 * scale;
      const swingRot = isCharging ? -1.08 : isSwinging ? 0.72 : 0.24 + Math.sin(t * 4) * 0.1;

      if (form === 1) {
        // BOSS 1: FOREMAN GRUDAK · ORE-FEVERED (Stocky bearded dwarven foreman, brass lantern-helm, early violet veins on arm & pick!)
        const armor = pick('#523b2c');
        const iron = '#64748b';
        const brass = '#f59e0b';
        // Heavy mining boots
        ctx.fillStyle = '#261b14';
        ctx.fillRect(-w * 0.32, -h * 0.28, w * 0.24, h * 0.28);
        ctx.fillRect(w * 0.08, -h * 0.28, w * 0.24, h * 0.28);
        // Broad iron-strapped leather mining harness
        ctx.fillStyle = armor;
        ctx.beginPath();
        ctx.moveTo(-w * 0.46, -h * 0.78 + sway);
        ctx.lineTo(w * 0.46, -h * 0.78 + sway);
        ctx.lineTo(w * 0.38, -h * 0.24 + sway);
        ctx.lineTo(-w * 0.38, -h * 0.24 + sway);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = brass;
        ctx.lineWidth = 2.6;
        ctx.stroke();
        // Brass shoulder guards + subtle early violet corruption fissure on left shoulder
        ctx.fillStyle = iron;
        ctx.fillRect(-w * 0.52, -h * 0.78 + sway, w * 0.2, h * 0.18);
        ctx.fillRect(w * 0.32, -h * 0.78 + sway, w * 0.2, h * 0.18);
        ctx.fillStyle = '#a855f7';
        ctx.beginPath();
        ctx.moveTo(-w * 0.44, -h * 0.78 + sway);
        ctx.lineTo(-w * 0.54, -h * 0.88 + sway);
        ctx.lineTo(-w * 0.36, -h * 0.8 + sway);
        ctx.closePath();
        ctx.fill();
        // Thick braided fiery-copper foreman beard
        ctx.fillStyle = '#c2591a';
        ctx.beginPath();
        ctx.moveTo(-w * 0.28, -h * 0.74 + sway);
        ctx.lineTo(w * 0.28, -h * 0.74 + sway);
        ctx.lineTo(w * 0.2, -h * 0.38 + sway);
        ctx.lineTo(0, -h * 0.32 + sway);
        ctx.lineTo(-w * 0.2, -h * 0.38 + sway);
        ctx.closePath();
        ctx.fill();
        // Brass beard clasp
        ctx.fillStyle = brass;
        ctx.fillRect(-w * 0.1, -h * 0.46 + sway, w * 0.2, h * 0.06);
        // Riveted iron foreman helm + warm glowing brass headlamp
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.arc(0, -h * 0.82 + sway, w * 0.34, Math.PI, 0);
        ctx.fill();
        ctx.fillRect(-w * 0.38, -h * 0.84 + sway, w * 0.76, h * 0.09);
        ctx.fillStyle = brass;
        ctx.fillRect(w * 0.06, -h * 0.96 + sway, w * 0.18, h * 0.12);
        drawEyeGlow(ctx, w * 0.15, -h * 0.91 + sway, 5 * scale, '#fde047');
        // Ore-fevered faint violet eyes
        drawEyeGlow(ctx, w * 0.12, -h * 0.78 + sway, 3.6 * scale, '#c084fc');
        // Giant Twin-Headed Dwarven War-Pickaxe
        ctx.save();
        ctx.translate(w * 0.36, -h * 0.54 + sway);
        ctx.rotate(swingRot);
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 6 * scale;
        ctx.beginPath();
        ctx.moveTo(0, 22 * scale);
        ctx.lineTo(0, -40 * scale);
        ctx.stroke();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 7 * scale;
        ctx.beginPath();
        ctx.moveTo(-24 * scale, -28 * scale);
        ctx.quadraticCurveTo(0, -46 * scale, 26 * scale, -26 * scale);
        ctx.stroke();
        ctx.fillStyle = '#c084fc';
        ctx.fillRect(20 * scale, -30 * scale, 8 * scale, 6 * scale);
        ctx.restore();
        break;
      }

      if (form === 2) {
        // BOSS 2: BLASTER CAPTAIN DURN · BLIGHT-STAINED (Giant amethyst-crusted blasting barrel on back, cracked brass goggles, keg-breaker maul!)
        const armor = pick('#3c2d4a');
        const brass = '#f59e0b';
        const crystal = '#c084fc';
        // Colossal blasting keg strapped behind shoulders with amethyst growths
        ctx.fillStyle = '#5c2018';
        ctx.fillRect(-w * 0.58, -h * 0.88 + sway, w * 0.36, h * 0.48);
        ctx.fillStyle = brass;
        ctx.fillRect(-w * 0.58, -h * 0.78 + sway, w * 0.36, h * 0.06);
        ctx.fillRect(-w * 0.58, -h * 0.54 + sway, w * 0.36, h * 0.06);
        ctx.fillStyle = crystal;
        ctx.beginPath();
        ctx.moveTo(-w * 0.52, -h * 0.88 + sway);
        ctx.lineTo(-w * 0.68, -h * 1.06 + sway);
        ctx.lineTo(-w * 0.34, -h * 0.9 + sway);
        ctx.closePath();
        ctx.fill();
        drawEyeGlow(ctx, -w * 0.4, -h * 0.96 + sway, 5.2 * scale, '#e879f9');

        // Heavy armored boots & blasting coat
        ctx.fillStyle = '#1e1b2e';
        ctx.fillRect(-w * 0.32, -h * 0.28, w * 0.24, h * 0.28);
        ctx.fillRect(w * 0.08, -h * 0.28, w * 0.24, h * 0.28);
        ctx.fillStyle = armor;
        ctx.fillRect(-w * 0.44, -h * 0.78 + sway, w * 0.88, h * 0.52);
        ctx.strokeStyle = brass;
        ctx.lineWidth = 2.4;
        ctx.strokeRect(-w * 0.44, -h * 0.78 + sway, w * 0.88, h * 0.52);
        // Salt-and-pepper dwarven beard
        ctx.fillStyle = '#9ca3af';
        ctx.beginPath();
        ctx.moveTo(-w * 0.24, -h * 0.72 + sway);
        ctx.lineTo(w * 0.24, -h * 0.72 + sway);
        ctx.lineTo(w * 0.16, -h * 0.42 + sway);
        ctx.lineTo(-w * 0.16, -h * 0.42 + sway);
        ctx.closePath();
        ctx.fill();
        // Helm & cracked glowing blast goggles
        ctx.fillStyle = '#2e1e47';
        ctx.beginPath();
        ctx.arc(0, -h * 0.82 + sway, w * 0.33, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = brass;
        ctx.fillRect(-w * 0.06, -h * 0.83 + sway, w * 0.38, h * 0.12);
        drawEyeGlow(ctx, w * 0.14, -h * 0.77 + sway, 4.4 * scale, '#e879f9');
        // Blight-Bomb Flanged Maul
        ctx.save();
        ctx.translate(w * 0.38, -h * 0.52 + sway);
        ctx.rotate(swingRot);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 6 * scale;
        ctx.beginPath();
        ctx.moveTo(0, 20 * scale);
        ctx.lineTo(0, -38 * scale);
        ctx.stroke();
        ctx.fillStyle = '#4c1d95';
        ctx.beginPath();
        ctx.arc(0, -44 * scale, 16 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = brass;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = '#f0abfc';
        ctx.beginPath();
        ctx.arc(0, -44 * scale, 7 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        break;
      }

      if (form === 3) {
        // BOSS 3: QUARRY WARDEN HALGOR · CRYSTAL-FUSED (Massive wet-stone warden half-consumed by towering jagged amethyst spires!)
        const armor = pick('#251e3d');
        const crystal = '#c084fc';
        const bright = '#f0abfc';
        // Massive stone-plated greaves
        ctx.fillStyle = '#161129';
        ctx.fillRect(-w * 0.34, -h * 0.3, w * 0.26, h * 0.3);
        ctx.fillRect(w * 0.08, -h * 0.3, w * 0.26, h * 0.3);
        // Broad wet basalt cuirass
        ctx.fillStyle = armor;
        ctx.beginPath();
        ctx.moveTo(-w * 0.5, -h * 0.82 + sway);
        ctx.lineTo(w * 0.5, -h * 0.82 + sway);
        ctx.lineTo(w * 0.4, -h * 0.26 + sway);
        ctx.lineTo(-w * 0.4, -h * 0.26 + sway);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#8b5cf6';
        ctx.lineWidth = 2.6;
        ctx.stroke();
        // Glowing jagged Vaelite fissure splitting chestplate
        ctx.strokeStyle = bright;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(-w * 0.14, -h * 0.74 + sway);
        ctx.lineTo(w * 0.06, -h * 0.56 + sway);
        ctx.lineTo(-w * 0.04, -h * 0.36 + sway);
        ctx.stroke();
        // Towering asymmetrical amethyst spires engulfing left shoulder & helm side!
        ctx.fillStyle = crystal;
        ctx.beginPath();
        ctx.moveTo(-w * 0.54, -h * 0.72 + sway);
        ctx.lineTo(-w * 0.74, -h * 1.12 + sway);
        ctx.lineTo(-w * 0.26, -h * 0.92 + sway);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = bright;
        ctx.beginPath();
        ctx.moveTo(-w * 0.38, -h * 0.8 + sway);
        ctx.lineTo(-w * 0.48, -h * 1.18 + sway);
        ctx.lineTo(-w * 0.14, -h * 0.88 + sway);
        ctx.closePath();
        ctx.fill();
        // Half-calcified beard + cracked warden helm
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.moveTo(-w * 0.22, -h * 0.74 + sway);
        ctx.lineTo(w * 0.22, -h * 0.74 + sway);
        ctx.lineTo(w * 0.14, -h * 0.48 + sway);
        ctx.lineTo(-w * 0.14, -h * 0.48 + sway);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(-w * 0.26, -h * 0.95 + sway, w * 0.52, h * 0.19);
        drawEyeGlow(ctx, w * 0.1, -h * 0.86 + sway, 4.8 * scale, bright);
        // Crystal-Fused Seismic Hammer
        ctx.save();
        ctx.translate(w * 0.38, -h * 0.52 + sway);
        ctx.rotate(swingRot);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 7 * scale;
        ctx.beginPath();
        ctx.moveTo(0, 22 * scale);
        ctx.lineTo(0, -44 * scale);
        ctx.stroke();
        ctx.fillStyle = '#581c87';
        ctx.fillRect(-20 * scale, -58 * scale, 40 * scale, 24 * scale);
        ctx.fillStyle = bright;
        ctx.beginPath();
        ctx.moveTo(20 * scale, -58 * scale);
        ctx.lineTo(32 * scale, -46 * scale);
        ctx.lineTo(20 * scale, -34 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        break;
      }

      if (form === 4) {
        // BOSS 4: ARCH-RUNESMITH KORIN · BLIGHT-SWORN (Possessed elder runesmith in broken ancient wizard chains + rotating arcane halo + runic cleaver!)
        const floatBob = Math.sin(t * 4.2) * 5 * scale;
        const armor = pick('#1b1030');
        const gold = '#f59e0b';
        const mag = '#e879f9';

        // Rotating Blight-Wizard containment halo behind head
        ctx.save();
        ctx.translate(0, -h * 0.88 + floatBob);
        ctx.rotate(t * 1.4);
        ctx.strokeStyle = 'rgba(232, 121, 249, 0.72)';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Trailing shattered ancient prison chains
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 3 * scale;
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(side * w * 0.38, -h * 0.76 + floatBob);
          ctx.quadraticCurveTo(
            side * w * 0.62,
            -h * 0.46 + floatBob,
            side * w * 0.48 + Math.sin(t * 5 + side) * 6,
            -h * 0.12
          );
          ctx.stroke();
        }

        // Tattered arcane mantle
        ctx.fillStyle = '#3b0764';
        ctx.beginPath();
        ctx.moveTo(-w * 0.42, -h * 0.8 + floatBob);
        ctx.lineTo(w * 0.36, -h * 0.8 + floatBob);
        ctx.lineTo(-w * 0.52, -h * 0.06);
        ctx.lineTo(w * 0.28, -h * 0.08);
        ctx.closePath();
        ctx.fill();

        // Cracked gilded obsidian armor
        ctx.fillStyle = armor;
        ctx.beginPath();
        ctx.moveTo(-w * 0.44, -h * 0.8 + floatBob);
        ctx.lineTo(w * 0.44, -h * 0.8 + floatBob);
        ctx.lineTo(w * 0.34, -h * 0.24 + floatBob);
        ctx.lineTo(-w * 0.34, -h * 0.24 + floatBob);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = gold;
        ctx.lineWidth = 2.6;
        ctx.stroke();
        // Radiant magenta runic core
        ctx.fillStyle = mag;
        ctx.fillRect(-w * 0.08, -h * 0.7 + floatBob, w * 0.16, h * 0.34);

        // Shattered horned runic helm & hollow blazing eyes
        ctx.fillStyle = '#090414';
        ctx.fillRect(-w * 0.24, -h * 0.96 + floatBob, w * 0.48, h * 0.2);
        ctx.strokeStyle = gold;
        ctx.lineWidth = 2;
        ctx.strokeRect(-w * 0.24, -h * 0.96 + floatBob, w * 0.48, h * 0.2);
        ctx.fillStyle = mag;
        ctx.beginPath();
        ctx.moveTo(-w * 0.24, -h * 0.92 + floatBob);
        ctx.lineTo(-w * 0.44, -h * 1.14 + floatBob);
        ctx.lineTo(-w * 0.14, -h * 0.96 + floatBob);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.24, -h * 0.92 + floatBob);
        ctx.lineTo(w * 0.44, -h * 1.14 + floatBob);
        ctx.lineTo(w * 0.14, -h * 0.96 + floatBob);
        ctx.closePath();
        ctx.fill();
        drawEyeGlow(ctx, w * 0.1, -h * 0.86 + floatBob, 5.2 * scale, '#f5d0fe');

        // Blazing Runic Great-Cleaver
        ctx.save();
        ctx.translate(w * 0.34, -h * 0.54 + floatBob);
        ctx.rotate(swingRot);
        ctx.strokeStyle = gold;
        ctx.lineWidth = 5 * scale;
        ctx.beginPath();
        ctx.moveTo(0, 22 * scale);
        ctx.lineTo(0, -48 * scale);
        ctx.stroke();
        ctx.fillStyle = '#581c87';
        ctx.beginPath();
        ctx.moveTo(0, -48 * scale);
        ctx.lineTo(26 * scale, -40 * scale);
        ctx.lineTo(20 * scale, -14 * scale);
        ctx.lineTo(0, -20 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#f0abfc';
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.restore();
        break;
      }

      // BOSS 5 (FINAL BOSS): THANE BORIN · HEARTSTONE VESSEL — Towering Corrupted Dwarf-King channeling the ancient Blight-Wizard's Heartstone!
      const armor = pick(enemy.enraged ? '#581c87' : '#241438');
      const gold = '#fbbf24';
      const crystal = enemy.enraged ? '#f5d0fe' : '#d946ef';

      // Pulsing Blight-Wizard arcane halo behind the crown
      ctx.save();
      ctx.translate(0, -h * 0.96 + sway);
      ctx.rotate(t * (enemy.enraged ? 2.4 : 1.1));
      ctx.strokeStyle = enemy.enraged ? 'rgba(255, 220, 255, 0.82)' : 'rgba(232, 121, 249, 0.58)';
      ctx.lineWidth = 2.6;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.54, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Royal tattered violet-gold cloak
      ctx.fillStyle = '#3b0764';
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, -h * 0.8);
      ctx.lineTo(w * 0.32, -h * 0.8);
      ctx.lineTo(-w * 0.58, -h * 0.04);
      ctx.lineTo(-w * 0.12, -h * 0.06);
      ctx.closePath();
      ctx.fill();

      // Shattered golden sealing chains trailing from wrists & shoulders
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.46, -h * 0.72 + sway);
      ctx.quadraticCurveTo(-w * 0.7, -h * 0.4, -w * 0.56 + Math.sin(t * 5) * 6, -h * 0.08);
      ctx.stroke();

      // Massive gilded greaves
      ctx.fillStyle = '#160d26';
      ctx.fillRect(-w * 0.32, -h * 0.3, w * 0.24, h * 0.3);
      ctx.fillRect(w * 0.08, -h * 0.3, w * 0.24, h * 0.3);
      ctx.fillStyle = gold;
      ctx.fillRect(-w * 0.34, -h * 0.3, w * 0.28, h * 0.06);
      ctx.fillRect(w * 0.06, -h * 0.3, w * 0.28, h * 0.06);

      // Broad runed dwarven cuirass torn open by the Vaelite Heartstone!
      ctx.fillStyle = armor;
      ctx.beginPath();
      ctx.moveTo(-w * 0.48, -h * 0.82 + sway);
      ctx.lineTo(w * 0.48, -h * 0.82 + sway);
      ctx.lineTo(w * 0.38, -h * 0.26 + sway);
      ctx.lineTo(-w * 0.38, -h * 0.26 + sway);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = gold;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Blazing Vaelite Heartstone fused inside chest
      const heartPulse = 1 + Math.sin(t * (enemy.enraged ? 11 : 7)) * 0.18;
      ctx.fillStyle = crystal;
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.74 + sway);
      ctx.lineTo(w * 0.19 * heartPulse, -h * 0.56 + sway);
      ctx.lineTo(0, -h * 0.38 + sway);
      ctx.lineTo(-w * 0.19 * heartPulse, -h * 0.56 + sway);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, -h * 0.56 + sway, 5.2 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Colossal jagged Vaelite crystal pauldrons erupting skyward off both shoulders
      ctx.fillStyle = crystal;
      ctx.beginPath();
      ctx.moveTo(-w * 0.42, -h * 0.78 + sway);
      ctx.lineTo(-w * 0.72, -h * 1.08 + sway);
      ctx.lineTo(-w * 0.32, -h * 0.94 + sway);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(w * 0.42, -h * 0.78 + sway);
      ctx.lineTo(w * 0.68, -h * 1.04 + sway);
      ctx.lineTo(w * 0.3, -h * 0.92 + sway);
      ctx.closePath();
      ctx.fill();

      // Armored golden beard plate + Fractured Runic Crown
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.moveTo(-w * 0.24, -h * 0.78 + sway);
      ctx.lineTo(w * 0.24, -h * 0.78 + sway);
      ctx.lineTo(w * 0.16, -h * 0.56 + sway);
      ctx.lineTo(-w * 0.16, -h * 0.56 + sway);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#090414';
      ctx.fillRect(-w * 0.24, -h * 0.96 + sway, w * 0.48, h * 0.18);
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.moveTo(-w * 0.28, -h * 0.94 + sway);
      ctx.lineTo(-w * 0.2, -h * 1.12 + sway);
      ctx.lineTo(-w * 0.08, -h * 0.98 + sway);
      ctx.lineTo(0, -h * 1.18 + sway);
      ctx.lineTo(w * 0.08, -h * 0.98 + sway);
      ctx.lineTo(w * 0.2, -h * 1.12 + sway);
      ctx.lineTo(w * 0.28, -h * 0.94 + sway);
      ctx.closePath();
      ctx.fill();
      drawEyeGlow(ctx, w * 0.1, -h * 0.87 + sway, 5.8 * scale, '#f5d0fe');

      // Colossal Heartstone Great-Maul!
      ctx.save();
      ctx.translate(w * 0.36, -h * 0.55 + sway);
      ctx.rotate(swingRot);
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 6.5 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 22 * scale);
      ctx.lineTo(0, -46 * scale);
      ctx.stroke();
      ctx.fillStyle = '#241438';
      ctx.fillRect(-22 * scale, -60 * scale, 44 * scale, 24 * scale);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2.6;
      ctx.strokeRect(-22 * scale, -60 * scale, 44 * scale, 24 * scale);
      ctx.fillStyle = crystal;
      ctx.fillRect(-16 * scale, -54 * scale, 32 * scale, 12 * scale);
      ctx.restore();
      break;
    }

    // ─── NEON SPIRE 2099 (CYBERPUNK) ───
    case 'cyber_ronin': {
      const armor = pick('#181829');
      const cyan = pick('#22d3ee');
      const mag = pick('#f43f5e');
      drawFlowingCape(ctx, -w * 0.06, -h * 0.72 + bob, w * 0.85, h * 0.68, t * 1.4, '#0f172a', cyan);
      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.9, stridePhase, isMoving, isAirborne, '#1e293b', '#090d16', 5.2 * scale);
      roundedPoly(ctx, [[-w * 0.28, -h * 0.76 + bob], [w * 0.28, -h * 0.76 + bob], [w * 0.22, -h * 0.32 + bob], [-w * 0.24, -h * 0.32 + bob]], armor, cyan, 1.4);
      // Glowing cyber core strip
      ctx.fillStyle = mag;
      ctx.fillRect(-w * 0.06, -h * 0.66 + bob, w * 0.14, h * 0.24);
      // Conical Cyber-Kasa hat + glowing neon visor
      roundedPoly(ctx, [[-w * 0.44, -h * 0.86 + bob], [0, -h * 1.06 + bob], [w * 0.44, -h * 0.86 + bob]], '#0f172a', cyan, 1.5);
      ctx.fillStyle = mag;
      ctx.fillRect(-w * 0.16, -h * 0.85 + bob, w * 0.38, 4 * scale);
      drawEyeGlow(ctx, w * 0.14, -h * 0.83 + bob, 2.8 * scale, '#ff2a85');
      // Neon Katana
      ctx.save();
      ctx.translate(w * 0.2, -h * 0.56 + bob);
      ctx.rotate(isCharging ? -1.25 : isLunging ? 0.35 : -0.42);
      ctx.strokeStyle = '#ff2a85';
      ctx.lineWidth = 4.2 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 8 * scale);
      ctx.lineTo(w * 0.95, -h * 0.32);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6 * scale;
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'holo_sniper': {
      const hover = Math.sin(t * 6.5) * 6 * scale;
      const hull = pick('#1e293b');
      const cyan = pick('#38bdf8');
      const laser = pick('#f43f5e');
      // Twin floating stabilizer fins
      const finSway = Math.sin(t * 9) * 4 * scale;
      roundedPoly(ctx, [[-w * 0.62, -h * 0.55 + hover - finSway], [-w * 0.22, -h * 0.72 + hover], [-w * 0.28, -h * 0.35 + hover]], '#0f172a', cyan, 1.3);
      roundedPoly(ctx, [[w * 0.18, -h * 0.72 + hover], [w * 0.52, -h * 0.55 + hover + finSway], [w * 0.22, -h * 0.38 + hover]], '#0f172a', cyan, 1.3);
      // Triangular stealth chassis
      roundedPoly(ctx, [[-w * 0.44, -h * 0.78 + hover], [w * 0.48, -h * 0.54 + hover], [-w * 0.34, -h * 0.24 + hover]], hull, cyan, 1.8);
      // Thruster glow beneath
      ctx.fillStyle = 'rgba(56, 189, 248, 0.75)';
      ctx.beginPath();
      ctx.ellipse(-w * 0.1, -h * 0.2 + hover, 7 * scale, 4 * scale + Math.sin(t * 24) * 2, 0, 0, Math.PI * 2);
      ctx.fill();
      // Sniper rail barrel + red optic lens
      ctx.fillStyle = '#090d16';
      ctx.fillRect(w * 0.1, -h * 0.58 + hover, w * 0.58, 5.5 * scale);
      ctx.fillStyle = laser;
      ctx.fillRect(w * 0.16, -h * 0.56 + hover, w * 0.48, 2 * scale);
      drawEyeGlow(ctx, w * 0.16, -h * 0.55 + hover, 4.2 * scale, laser);
      if (isCharging) {
        ctx.save();
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.8)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([7, 4]);
        ctx.beginPath();
        ctx.moveTo(w * 0.66, -h * 0.55 + hover);
        ctx.lineTo(w * 3.8, -h * 0.55 + hover);
        ctx.stroke();
        ctx.restore();
      }
      break;
    }

    case 'riot_mech': {
      const steel = pick('#334155');
      const chrome = pick('#94a3b8');
      const holo = pick('#06b6d4');
      drawBipedLegs(ctx, -h * 0.32 + bob, w * 0.95, stridePhase, isMoving, isAirborne, '#1e293b', '#475569', 8 * scale);
      // Bulky exo-torso
      roundedPoly(ctx, [[-w * 0.4, -h * 0.84 + bob], [w * 0.36, -h * 0.84 + bob], [w * 0.3, -h * 0.3 + bob], [-w * 0.34, -h * 0.3 + bob]], steel, '#090b12', 2);
      ctx.fillStyle = chrome;
      ctx.fillRect(-w * 0.24, -h * 0.78 + bob, w * 0.44, h * 0.16);
      // Recessed visor head
      roundedPoly(ctx, [[-w * 0.2, -h * 0.98 + bob], [w * 0.22, -h * 0.98 + bob], [w * 0.26, -h * 0.8 + bob], [-w * 0.22, -h * 0.8 + bob]], '#1e293b', chrome, 1.5);
      drawEyeGlow(ctx, w * 0.12, -h * 0.89 + bob, 3.2 * scale, '#22d3ee');
      // Electric Shock Baton
      ctx.save();
      ctx.translate(-w * 0.24, -h * 0.58 + bob);
      ctx.rotate(isCharging ? -1.1 : 0.2);
      limb(ctx, 0, 0, w * 0.5, -h * 0.28, 4.5 * scale, '#475569');
      drawEyeGlow(ctx, w * 0.5, -h * 0.28, 4.5 * scale, '#38bdf8');
      ctx.restore();
      // Holographic Riot Shield
      if (enemy.shieldActive) {
        ctx.save();
        ctx.fillStyle = 'rgba(6, 182, 212, 0.34)';
        ctx.strokeStyle = holo;
        ctx.lineWidth = 2.6;
        ctx.fillRect(w * 0.22, -h * 0.86 + bob, w * 0.22, h * 0.72);
        ctx.strokeRect(w * 0.22, -h * 0.86 + bob, w * 0.22, h * 0.72);
        ctx.restore();
      }
      break;
    }

    case 'corp_enforcer': {
      // CorpSec Cyber-Agent: obsidian high-collar trenchcoat, glowing cyan lapel circuits, crimson AR visor & plasma carbine!
      const coat = pick('#0f172a');
      const armor = pick('#1e293b');
      const cyan = pick('#22d3ee');
      const crim = pick('#f43f5e');
      drawFlowingCape(ctx, -w * 0.14, -h * 0.78 + bob, w * 0.82, h * 0.66, t * 2.0, coat, cyan);
      drawBipedLegs(ctx, -h * 0.32 + bob, w * 0.9, stridePhase * 1.15, isMoving, isAirborne, '#090d16', '#334155', 5.2 * scale);
      // Armored corporate vest + glowing necktie strip
      roundedPoly(ctx, [[-w * 0.28, -h * 0.78 + bob], [w * 0.28, -h * 0.78 + bob], [w * 0.24, -h * 0.28 + bob], [-w * 0.24, -h * 0.28 + bob]], armor, cyan, 1.4);
      ctx.fillStyle = crim;
      ctx.fillRect(0, -h * 0.74 + bob, 3.5 * scale, h * 0.28);
      // High armored collar & sleek cyber-visor helmet
      roundedPoly(ctx, [[-w * 0.24, -h * 0.98 + bob], [w * 0.24, -h * 0.98 + bob], [w * 0.26, -h * 0.78 + bob], [-w * 0.26, -h * 0.78 + bob]], '#090d16', cyan, 1.4);
      ctx.fillStyle = crim;
      ctx.fillRect(-w * 0.04, -h * 0.91 + bob, w * 0.28, 4.5 * scale);
      drawEyeGlow(ctx, w * 0.16, -h * 0.89 + bob, 3 * scale, crim);
      // Sleek Neon Plasma Carbine
      ctx.save();
      ctx.translate(w * 0.2, -h * 0.56 + bob);
      ctx.rotate(isCharging ? -0.08 : 0.06);
      ctx.fillStyle = '#090d16';
      ctx.fillRect(-4 * scale, -4 * scale, w * 0.64, 8 * scale);
      ctx.fillStyle = isCharging ? '#ffffff' : cyan;
      ctx.fillRect(4 * scale, -2 * scale, w * 0.52, 3 * scale);
      if (isCharging) drawEyeGlow(ctx, w * 0.62, 0, 5 * scale, cyan);
      ctx.restore();
      break;
    }

    case 'spider_bot': {
      // Kuro-Tech Stalker-Bot: 4 hydraulic articulated spider legs, domed gunmetal turret & crimson scanner eye!
      const hull = pick('#1e293b');
      const chrome = pick('#94a3b8');
      const laser = pick('#f43f5e');
      const cyan = pick('#22d3ee');
      const skitter = Math.sin(t * 24) * 5 * scale;
      // 4 articulated spider legs
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3.2 * scale;
      for (const side of [-1, 1]) {
        for (let leg = 0; leg < 2; leg++) {
          const swing = (leg === 0 ? skitter : -skitter) * side;
          const kx = side * (w * 0.34 + leg * w * 0.14);
          const ky = -h * 0.58 + (leg === 0 ? -4 : 2) * scale;
          const fx = side * (w * 0.54 + leg * w * 0.16) + swing;
          ctx.beginPath();
          ctx.moveTo(side * w * 0.18, -h * 0.42);
          ctx.lineTo(kx, ky);
          ctx.lineTo(fx, 0);
          ctx.stroke();
          // Cyan knee joint LED
          ctx.fillStyle = cyan;
          ctx.fillRect(kx - 2 * scale, ky - 2 * scale, 4 * scale, 4 * scale);
        }
      }
      // Armored arachnid turret chassis
      roundedPoly(ctx, [[-w * 0.38, -h * 0.62], [w * 0.38, -h * 0.62], [w * 0.44, -h * 0.3], [-w * 0.44, -h * 0.3]], hull, chrome, 1.6);
      ctx.fillStyle = '#090d16';
      ctx.beginPath();
      ctx.arc(0, -h * 0.6, w * 0.28, Math.PI, Math.PI * 2);
      ctx.fill();
      // Twin sensor antennae + glowing crimson mono-eye
      ctx.strokeStyle = cyan;
      ctx.lineWidth = 1.6 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.12, -h * 0.84);
      ctx.lineTo(-w * 0.22, -h * 1.06);
      ctx.moveTo(w * 0.12, -h * 0.84);
      ctx.lineTo(w * 0.24, -h * 1.06);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.22, -h * 0.48, (isCharging ? 6 : 4.2) * scale, laser);
      break;
    }

    case 'boss_cyber_enforcer': {
      // Boss 1 · Chief Enforcer Kuroda · CorpSec Riot-Captain (Powered Police Exo-Armor!)
      const navy = pick('#0f172a');
      const steel = pick('#334155');
      const cyan = '#22d3ee';
      const sirenRed = Math.sin(t * 14) > 0 ? '#ef4444' : '#3b82f6';
      const sirenBlue = Math.sin(t * 14) > 0 ? '#3b82f6' : '#ef4444';

      drawFlowingCape(ctx, -w * 0.16, -h * 0.82 + bob, w * 0.95, h * 0.62, t * 2.2, '#090d16', cyan);
      drawBipedLegs(ctx, -h * 0.3 + bob, w * 1.04, stridePhase * 0.9, isMoving, isAirborne, '#0f172a', '#64748b', 9.5 * scale);
      // Heavy ballistic CorpSec exo-chest
      roundedPoly(ctx, [[-w * 0.44, -h * 0.84 + bob], [w * 0.44, -h * 0.84 + bob], [w * 0.36, -h * 0.26 + bob], [-w * 0.36, -h * 0.26 + bob]], navy, cyan, 2.2);
      ctx.fillStyle = steel;
      ctx.fillRect(-w * 0.32, -h * 0.78 + bob, w * 0.64, h * 0.22);
      // Flashing Police Shoulder Sirens!
      drawEyeGlow(ctx, -w * 0.38, -h * 0.88 + bob, 6 * scale, sirenRed);
      drawEyeGlow(ctx, w * 0.34, -h * 0.88 + bob, 6 * scale, sirenBlue);
      // Armored Cyber-Riot Visor Helmet
      roundedPoly(ctx, [[-w * 0.24, -h * 1.06 + bob], [w * 0.24, -h * 1.06 + bob], [w * 0.28, -h * 0.82 + bob], [-w * 0.26, -h * 0.82 + bob]], '#090d16', '#94a3b8', 2);
      ctx.fillStyle = enemy.enraged ? '#f43f5e' : cyan;
      ctx.fillRect(-w * 0.08, -h * 0.96 + bob, w * 0.34, 6 * scale);
      drawEyeGlow(ctx, w * 0.14, -h * 0.93 + bob, 4.5 * scale, enemy.enraged ? '#ff2a85' : cyan);
      // Heavy Plasma Scatter-Cannon
      ctx.save();
      ctx.translate(w * 0.28, -h * 0.56 + bob);
      ctx.rotate(isCharging ? -0.14 : 0.08);
      roundedPoly(ctx, [[-8 * scale, -8 * scale], [w * 0.62, -10 * scale], [w * 0.62, 10 * scale], [-8 * scale, 8 * scale]], '#1e293b', cyan, 1.8);
      if (isCharging) drawEyeGlow(ctx, w * 0.64, 0, 7.5 * scale, '#f43f5e');
      ctx.restore();
      // Holographic Riot Energy Shield when active/enraged
      if (enemy.shieldActive || !isCharging) {
        ctx.save();
        ctx.fillStyle = 'rgba(34, 211, 238, 0.22)';
        ctx.strokeStyle = cyan;
        ctx.lineWidth = 2.5;
        ctx.fillRect(w * 0.34, -h * 0.86 + bob, w * 0.16, h * 0.68);
        ctx.strokeRect(w * 0.34, -h * 0.86 + bob, w * 0.16, h * 0.68);
        ctx.restore();
      }
      break;
    }

    case 'boss_cyber_mech': {
      // Boss 2 · Aegis-X9 · Rooftop Siege-Mech (Colossal Corporate Battle-Mech!)
      const chassis = pick('#1e293b');
      const plate = pick('#475569');
      const mag = enemy.enraged ? '#ff2a85' : '#f43f5e';
      const cyan = '#22d3ee';
      const mechBob = Math.sin(t * 3.2) * 2.5 * scale;
      // Heavy hydraulic biped legs
      drawBipedLegs(ctx, -h * 0.34 + mechBob, w * 1.12, stridePhase * 0.7, isMoving, isAirborne, '#0f172a', '#64748b', 14 * scale);
      // Shoulder-Mounted Missile Pods
      roundedPoly(ctx, [[-w * 0.62, -h * 0.98 + mechBob], [-w * 0.34, -h * 0.98 + mechBob], [-w * 0.3, -h * 0.68 + mechBob], [-w * 0.58, -h * 0.68 + mechBob]], '#0f172a', cyan, 2);
      roundedPoly(ctx, [[w * 0.28, -h * 0.98 + mechBob], [w * 0.56, -h * 0.98 + mechBob], [w * 0.52, -h * 0.68 + mechBob], [w * 0.26, -h * 0.68 + mechBob]], '#0f172a', cyan, 2);
      for (let m = 0; m < 3; m++) {
        ctx.fillStyle = mag;
        ctx.beginPath();
        ctx.arc(-w * 0.46 + (m - 1) * 9 * scale, -h * 0.84 + mechBob, 3.2 * scale, 0, Math.PI * 2);
        ctx.arc(w * 0.42 + (m - 1) * 9 * scale, -h * 0.84 + mechBob, 3.2 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      // Massive Armored Mech Cockpit Torso
      roundedPoly(ctx, [[-w * 0.48, -h * 0.88 + mechBob], [w * 0.48, -h * 0.88 + mechBob], [w * 0.38, -h * 0.28 + mechBob], [-w * 0.38, -h * 0.28 + mechBob]], chassis, '#94a3b8', 2.6);
      roundedPoly(ctx, [[-w * 0.32, -h * 0.82 + mechBob], [w * 0.32, -h * 0.82 + mechBob], [w * 0.26, -h * 0.48 + mechBob], [-w * 0.26, -h * 0.48 + mechBob]], plate, cyan, 1.8);
      // Glowing Crimson Scanner Visor Slit + Reactor Core
      ctx.fillStyle = '#090d16';
      ctx.fillRect(-w * 0.24, -h * 0.78 + mechBob, w * 0.54, 10 * scale);
      drawEyeGlow(ctx, w * 0.1 + Math.sin(t * 5) * 10 * scale, -h * 0.73 + mechBob, 6 * scale, mag);
      drawEyeGlow(ctx, 0, -h * 0.52 + mechBob, 9 * scale, enemy.enraged ? mag : cyan);
      // Colossal Plasma Rail-Cannon Arm
      ctx.save();
      ctx.translate(w * 0.46, -h * 0.56 + mechBob);
      ctx.rotate(isCharging ? -0.1 : 0.08);
      roundedPoly(ctx, [[-10 * scale, -11 * scale], [w * 0.7, -13 * scale], [w * 0.7, 13 * scale], [-10 * scale, 11 * scale]], '#0f172a', mag, 2.2);
      ctx.fillStyle = isCharging ? '#ffffff' : cyan;
      ctx.fillRect(6 * scale, -3.5 * scale, w * 0.6, 7 * scale);
      if (isCharging) drawEyeGlow(ctx, w * 0.72, 0, 10 * scale, mag);
      ctx.restore();
      break;
    }

    case 'boss_cyber_hacker': {
      // Boss 3 · Viper-09 · Syndicate Net-Assassin (Hovering Holographic Blade-Runner!)
      const hover = Math.sin(t * 4.2) * 8 * scale;
      const glitchX = isCharging ? Math.sin(t * 60) * 3 * scale : 0;
      const suit = pick('#0f172a');
      const mag = '#ff2a85';
      const cyan = '#22d3ee';

      // Twin Sweeping Holographic Digital Energy Wings!
      ctx.save();
      ctx.translate(glitchX, -h * 0.66 + hover);
      const wingFlap = Math.sin(t * 6.5) * 0.14;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.rotate(side * (0.28 + wingFlap));
        ctx.fillStyle = side === 1 ? 'rgba(34, 211, 238, 0.28)' : 'rgba(255, 42, 133, 0.28)';
        ctx.strokeStyle = side === 1 ? cyan : mag;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(side * w * 1.15, -h * 0.32);
        ctx.lineTo(side * w * 0.92, h * 0.12);
        ctx.lineTo(side * w * 0.35, h * 0.18);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // Orbiting Cyber-Shuriken Drones
      const orbs = enemy.enraged ? 4 : 2;
      for (let i = 0; i < orbs; i++) {
        const a = t * 3.8 + (i * Math.PI * 2) / orbs;
        drawEyeGlow(ctx, glitchX + Math.cos(a) * w * 0.74, -h * 0.56 + Math.sin(a) * h * 0.22 + hover, 5.5 * scale, i % 2 === 0 ? cyan : mag);
      }

      // Sleek Hovering Cyber-Assassin Silhouette
      drawFlowingCape(ctx, -w * 0.1 + glitchX, -h * 0.78 + hover, w * 0.95, h * 0.68, t * 2.8, '#090d16', mag);
      roundedPoly(ctx, [[-w * 0.26 + glitchX, -h * 0.8 + hover], [w * 0.26 + glitchX, -h * 0.8 + hover], [w * 0.18 + glitchX, -h * 0.16 + hover], [-w * 0.18 + glitchX, -h * 0.16 + hover]], suit, cyan, 1.8);
      // Sleek Helmet + Neon AR Mask
      roundedPoly(ctx, [[-w * 0.24 + glitchX, -h * 1.04 + hover], [w * 0.24 + glitchX, -h * 1.04 + hover], [w * 0.28 + glitchX, -h * 0.8 + hover], [-w * 0.24 + glitchX, -h * 0.8 + hover]], '#090d16', mag, 1.8);
      drawEyeGlow(ctx, w * 0.12 + glitchX, -h * 0.92 + hover, 5 * scale, enemy.enraged ? '#ffffff' : cyan);
      // Twin Plasma Wrist-Blades
      ctx.strokeStyle = mag;
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.22 + glitchX, -h * 0.54 + hover);
      ctx.lineTo(w * 0.88 + glitchX, -h * 0.68 + hover);
      ctx.stroke();
      break;
    }

    case 'boss_cyber_warden': {
      // Boss 4 · Director Vex · Robotic Foundry Overseer (Hovering Multi-Armed Cyber-Executive!)
      const hover = Math.sin(t * 2.8) * 6.5 * scale;
      const body = pick('#181829');
      const gold = '#facc15';
      const cyan = '#22d3ee';
      const crim = '#f43f5e';

      // 4 Articulated Robotic Assembly Servo-Arms radiating from back!
      for (let arm = 0; arm < 4; arm++) {
        const side = arm < 2 ? -1 : 1;
        const idx = arm % 2;
        const wave = Math.sin(t * 3.4 + arm * 1.5) * 14 * scale;
        const sx = side * w * 0.32;
        const sy = -h * (0.76 - idx * 0.18) + hover;
        const ex = side * w * (0.98 + idx * 0.14);
        const ey = -h * (0.96 - idx * 0.44) + hover + wave;
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 5 * scale;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(side * w * 0.68, (sy + ey) * 0.5 - 12 * scale);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        drawEyeGlow(ctx, ex, ey, (isCharging ? 7.5 : 5) * scale, arm % 2 === 0 ? crim : cyan);
      }

      // Hovering Anti-Grav Executive Pod & Armored Corporate Suit
      roundedPoly(ctx, [[-w * 0.42, -h * 0.82 + hover], [w * 0.42, -h * 0.82 + hover], [w * 0.34, -h * 0.2 + hover], [-w * 0.34, -h * 0.2 + hover]], body, gold, 2.2);
      // Thruster exhaust ring underneath
      drawEyeGlow(ctx, 0, -h * 0.16 + hover, 11 * scale, cyan);
      // Chrome Executive Skull-Visor & Neural Crown
      roundedPoly(ctx, [[-w * 0.24, -h * 1.08 + hover], [w * 0.24, -h * 1.08 + hover], [w * 0.26, -h * 0.82 + hover], [-w * 0.26, -h * 0.82 + hover]], '#cbd5e1', '#0f172a', 2);
      ctx.fillStyle = crim;
      ctx.fillRect(-w * 0.16, -h * 0.96 + hover, w * 0.38, 6 * scale);
      drawEyeGlow(ctx, w * 0.12, -h * 0.93 + hover, 5.2 * scale, enemy.enraged ? '#ffffff' : crim);
      break;
    }

    case 'boss_cyber_shogun': {
      // Final Big Boss · Chairman Zero · Synth-Shogun CEO (Overclocked Neo-Tokyo Cyber-Samurai Sovereign!)
      const hover = Math.sin(t * 2.6) * 4 * scale;
      const isPhase3 = enemy.hp <= enemy.maxHp * 0.36;
      const chrome = pick('#0f172a');
      const cyan = isPhase3 ? '#ffffff' : '#22d3ee';
      const mag = isPhase3 ? '#ff2a85' : '#ec4899';

      // Overclocked Cybernetic Halo & Holographic Shogun Ring behind head!
      ctx.save();
      ctx.translate(0, -h * 0.92 + hover);
      ctx.rotate(t * (isPhase3 ? 2.1 : enemy.enraged ? 1.2 : 0.65));
      ctx.strokeStyle = isPhase3 ? mag : cyan;
      ctx.lineWidth = (isPhase3 ? 4.8 : 3.6) * scale;
      ctx.setLineDash([14 * scale, 8 * scale]);
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      const nodes = isPhase3 ? 8 : 6;
      for (let i = 0; i < nodes; i++) {
        const a = (i * Math.PI * 2) / nodes;
        drawEyeGlow(ctx, Math.cos(a) * w * 0.72, Math.sin(a) * w * 0.72, 4.5 * scale, i % 2 === 0 ? mag : cyan);
      }
      ctx.restore();

      // Massive Holographic Plasma-Blade Wings when Enraged / Phase III!
      if (enemy.enraged) {
        const blades = isPhase3 ? 4 : 2;
        for (const side of [-1, 1]) {
          for (let b = 0; b < blades; b++) {
            ctx.save();
            ctx.translate(side * w * 0.24, -h * 0.74 + hover);
            ctx.rotate(side * (0.28 + b * 0.26 + Math.sin(t * 5 + b) * 0.06));
            ctx.fillStyle = b % 2 === 0 ? 'rgba(255, 42, 133, 0.36)' : 'rgba(34, 211, 238, 0.36)';
            ctx.strokeStyle = b % 2 === 0 ? mag : cyan;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(side * w * (1.18 - b * 0.12), -h * 0.26);
            ctx.lineTo(side * w * 0.84, h * 0.04);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Flowing Neon-Edged Corporate Shogun Haori Cloak & Armored Legs
      drawFlowingCape(ctx, -w * 0.1, -h * 0.84 + hover, w * 1.32, h * 0.86, t * 1.6, '#090d16', mag);
      drawBipedLegs(ctx, -h * 0.3 + hover, w * 1.04, stridePhase * 0.8, isMoving, isAirborne, '#0f172a', cyan, 10.5 * scale);

      // Black-Chrome Cyber-Samurai Do Cuirass & Layered Neon Sode Pauldrons
      roundedPoly(ctx, [[-w * 0.46, -h * 0.84 + hover], [w * 0.46, -h * 0.84 + hover], [w * 0.35, -h * 0.24], [-w * 0.35, -h * 0.24]], chrome, cyan, 2.4);
      roundedPoly(ctx, [[-w * 0.62, -h * 0.84 + hover], [-w * 0.36, -h * 0.9 + hover], [-w * 0.32, -h * 0.56 + hover], [-w * 0.56, -h * 0.58 + hover]], '#1e293b', mag, 2);
      roundedPoly(ctx, [[w * 0.62, -h * 0.84 + hover], [w * 0.36, -h * 0.9 + hover], [w * 0.32, -h * 0.56 + hover], [w * 0.56, -h * 0.58 + hover]], '#1e293b', mag, 2);
      // Glowing Overclock Reactor Core in chest
      drawEyeGlow(ctx, 0, -h * 0.6 + hover, (isPhase3 ? 11 : 8) * scale, isPhase3 ? '#ffffff' : mag);

      // Cyber-Kabuto Samurai Helmet with Blazing Twin Neon Crescent Horns!
      roundedPoly(ctx, [[-w * 0.34, -h * 0.84 + hover], [-w * 0.28, -h * 1.12 + hover], [w * 0.28, -h * 1.12 + hover], [w * 0.34, -h * 0.84 + hover]], '#090d16', cyan, 2.2);
      // Blazing Shogun Crescent Maedate Crest
      ctx.strokeStyle = isPhase3 ? '#ffffff' : mag;
      ctx.lineWidth = 4.5 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.36, -h * 1.32 + hover);
      ctx.quadraticCurveTo(0, -h * 1.02 + hover, w * 0.36, -h * 1.32 + hover);
      ctx.stroke();
      // Glowing Oni-Visor Slit
      ctx.fillStyle = mag;
      ctx.fillRect(-w * 0.18, -h * 0.96 + hover, w * 0.42, 6 * scale);
      drawEyeGlow(ctx, w * 0.12, -h * 0.93 + hover, 5.5 * scale, isPhase3 ? '#ffffff' : cyan);

      // Oversized Incandescent Plasma Nodachi Greatsword!
      ctx.save();
      ctx.translate(w * 0.44, -h * 0.58 + hover + windupLift * 0.85);
      ctx.rotate(isCharging ? -1.15 : isLunging || isSwinging ? 0.82 : -0.34);
      ctx.strokeStyle = mag;
      ctx.lineWidth = (isPhase3 ? 10 : 8) * scale;
      ctx.beginPath();
      ctx.moveTo(-8 * scale, 18 * scale);
      ctx.lineTo(w * 0.92, -h * 0.72);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'cyber_turret': {
      // KURO-TECH AUTO-TURRET: Armored tripod, octagonal swivel pod, twin rail-barrels & crimson targeting laser!
      const steel = pick('#1e293b');
      const gunmetal = pick('#334155');
      const cyan = '#22d3ee';
      const red = '#f43f5e';
      // Heavy armored tripod legs anchored to rooftop/catwalk
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 5 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.36, 0);
      ctx.lineTo(0, -h * 0.42);
      ctx.lineTo(w * 0.36, 0);
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -h * 0.42);
      ctx.stroke();
      ctx.fillStyle = '#475569';
      ctx.fillRect(-w * 0.24, -h * 0.48, w * 0.48, h * 0.14);
      // Octagonal turret housing
      roundedPoly(
        ctx,
        [
          [-w * 0.4, -h * 0.48],
          [-w * 0.44, -h * 0.84],
          [-w * 0.2, -h * 0.98],
          [w * 0.32, -h * 0.96],
          [w * 0.44, -h * 0.68],
          [w * 0.36, -h * 0.46],
        ],
        steel,
        cyan,
        1.5
      );
      // Side armor plate + hazard amber stripe
      ctx.fillStyle = gunmetal;
      ctx.fillRect(-w * 0.26, -h * 0.84, w * 0.34, h * 0.24);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-w * 0.22, -h * 0.64, w * 0.24, 3.5 * scale);
      // Twin forward rail-gun barrels (recoil back slightly when firing)
      const recoil = isCharging ? -3 * scale * chargeProg : 0;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(w * 0.26 + recoil, -h * 0.88, w * 0.44, 5.5 * scale);
      ctx.fillRect(w * 0.26 + recoil, -h * 0.72, w * 0.44, 5.5 * scale);
      ctx.fillStyle = isCharging ? red : cyan;
      ctx.fillRect(w * 0.62 + recoil, -h * 0.87, 5 * scale, 4 * scale);
      ctx.fillRect(w * 0.62 + recoil, -h * 0.71, 5 * scale, 4 * scale);
      // Glowing crimson targeting sensor eye + aiming laser sight during telegraph!
      drawEyeGlow(ctx, w * 0.24, -h * 0.79, 4.5 * scale, red);
      if (isCharging) {
        ctx.save();
        ctx.strokeStyle = `rgba(244, 63, 94, ${0.45 + Math.sin(t * 28) * 0.35})`;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.moveTo(w * 0.7, -h * 0.79);
        ctx.lineTo(w * 4.5, -h * 0.79);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
      break;
    }

    case 'drone_swarm': {
      // CORPSEC HUNTER-DRONE: Hovering quad-rotor security drone with spinning neon blades & police strobes!
      const hover = Math.sin(t * 7.5 + enemy.id) * 6 * scale;
      const body = pick('#1e293b');
      const strobeRed = Math.sin(t * 16) > 0;
      // Spinning twin rotor-blade motion blurs above fuselage
      ctx.fillStyle = 'rgba(34, 211, 238, 0.45)';
      ctx.beginPath();
      ctx.ellipse(-w * 0.44, -h * 0.88 + hover, w * 0.32, 3.5 * scale, 0, 0, Math.PI * 2);
      ctx.ellipse(w * 0.44, -h * 0.88 + hover, w * 0.32, 3.5 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, -h * 0.86 + hover);
      ctx.lineTo(-w * 0.16, -h * 0.62 + hover);
      ctx.moveTo(w * 0.44, -h * 0.86 + hover);
      ctx.lineTo(w * 0.16, -h * 0.62 + hover);
      ctx.stroke();
      // Sleek angular drone chassis
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.62 + hover],
          [-w * 0.18, -h * 0.8 + hover],
          [w * 0.28, -h * 0.76 + hover],
          [w * 0.48, -h * 0.52 + hover],
          [w * 0.16, -h * 0.34 + hover],
          [-w * 0.32, -h * 0.4 + hover],
        ],
        body,
        '#22d3ee',
        1.4
      );
      // Flashing red/blue CorpSec police patrol strobe beacon!
      drawEyeGlow(ctx, -w * 0.08, -h * 0.84 + hover, 4 * scale, strobeRed ? '#f43f5e' : '#38bdf8');
      // Forward scanner eye & under-slung twin stun blasters
      drawEyeGlow(ctx, w * 0.28, -h * 0.56 + hover, 4.2 * scale, isCharging ? '#fde047' : '#f43f5e');
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(w * 0.06, -h * 0.36 + hover, w * 0.36, 5 * scale);
      break;
    }

    case 'plasma_heavy': {
      // KURO-CORP INCINERATOR MECH: Bulky hazard-yellow industrial cyber-brute with back canisters & plasma cannon!
      const hull = pick('#ca8a04');
      const dark = pick('#1e293b');
      const glow = '#f97316';
      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.96, stridePhase, isMoving, isAirborne, '#1e293b', '#334155', 7 * scale);
      // Twin pressurized back plasma fuel canisters
      ctx.fillStyle = '#7c2d12';
      ctx.fillRect(-w * 0.48, -h * 0.86 + bob, w * 0.22, h * 0.42);
      ctx.fillStyle = glow;
      ctx.fillRect(-w * 0.44, -h * 0.76 + bob, w * 0.14, h * 0.18);
      // Heavy armored industrial torso with hazard stripes
      roundedPoly(
        ctx,
        [
          [-w * 0.36, -h * 0.86 + bob],
          [w * 0.36, -h * 0.86 + bob],
          [w * 0.42, -h * 0.34 + bob],
          [-w * 0.38, -h * 0.34 + bob],
        ],
        hull,
        '#090b12',
        1.8
      );
      ctx.fillStyle = dark;
      ctx.fillRect(-w * 0.3, -h * 0.52 + bob, w * 0.6, h * 0.14);
      ctx.fillStyle = '#facc15';
      for (let hx = -w * 0.24; hx < w * 0.22; hx += 10 * scale) {
        ctx.fillRect(hx, -h * 0.5 + bob, 5 * scale, h * 0.1);
      }
      // Recessed helmet & blazing orange thermal visor
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 1.0 + bob],
          [w * 0.24, -h * 1.0 + bob],
          [w * 0.28, -h * 0.82 + bob],
          [-w * 0.24, -h * 0.82 + bob],
        ],
        dark,
        '#facc15',
        1.4
      );
      drawEyeGlow(ctx, w * 0.1, -h * 0.91 + bob, 5 * scale, isCharging ? '#fef08a' : '#f97316');
      // Oversized Plasma Incinerator Cannon
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.58 + bob);
      ctx.rotate(isCharging ? -0.22 : 0.06);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-4 * scale, -7 * scale, w * 0.68, 15 * scale);
      ctx.fillStyle = isCharging ? '#fef08a' : '#f97316';
      ctx.fillRect(w * 0.46, -4.5 * scale, w * 0.22, 9 * scale);
      ctx.restore();
      break;
    }

    case 'net_runner': {
      // SYNDICATE PHANTOM HACKER: Hooded cyber-criminal with neon visor & floating holo-keyboards!
      const coat = pick('#1e1b4b');
      const cyan = '#22d3ee';
      const mag = '#ec4899';
      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.84, stridePhase, isMoving, isAirborne, '#0f172a', '#1e293b', 4.6 * scale);
      drawFlowingCape(ctx, -w * 0.12, -h * 0.78 + bob, w * 0.86, h * 0.68, t * 1.3, '#0f172a', mag);
      // Sleek cyber-hooded trenchcoat torso
      roundedPoly(
        ctx,
        [
          [-w * 0.28, -h * 0.78 + bob],
          [w * 0.28, -h * 0.78 + bob],
          [w * 0.34, -h * 0.28 + bob],
          [-w * 0.32, -h * 0.28 + bob],
        ],
        coat,
        cyan,
        1.4
      );
      // Glowing cyber-hood + wide magenta holo-visor
      roundedPoly(
        ctx,
        [
          [-w * 0.3, -h * 0.8 + bob],
          [-w * 0.22, -h * 1.05 + bob],
          [w * 0.22, -h * 1.05 + bob],
          [w * 0.3, -h * 0.8 + bob],
        ],
        '#0f172a',
        mag,
        1.5
      );
      ctx.fillStyle = isCharging ? '#ffffff' : cyan;
      ctx.fillRect(-w * 0.12, -h * 0.93 + bob, w * 0.36, 4.5 * scale);
      // Floating holographic wrist-deck / data rings!
      const deckY = -h * 0.56 + bob + Math.sin(t * 7) * 4 * scale;
      ctx.fillStyle = isCharging ? 'rgba(236, 72, 153, 0.75)' : 'rgba(34, 211, 238, 0.62)';
      ctx.fillRect(w * 0.26, deckY - 5 * scale, w * 0.36, 10 * scale);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(w * 0.26, deckY - 5 * scale, w * 0.36, 10 * scale);
      break;
    }

    // ─── SKULLTIDE COVE & ARMADA (PIRATE) ───
    case 'corsair_duelist': {
      const coat = pick('#7f1d1d');
      const sash = pick('#f59e0b');
      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.9, stridePhase, isMoving, isAirborne, '#1e293b', '#3f2a1d', 5.2 * scale);
      drawFlowingCape(ctx, -w * 0.08, -h * 0.7 + bob, w * 0.78, h * 0.62, t, '#450a0a', sash);
      // Coat + gold sash
      roundedPoly(ctx, [[-w * 0.28, -h * 0.74 + bob], [w * 0.28, -h * 0.74 + bob], [w * 0.24, -h * 0.3 + bob], [-w * 0.26, -h * 0.3 + bob]], coat, '#090b12', 1.6);
      ctx.fillStyle = sash;
      ctx.fillRect(-w * 0.24, -h * 0.44 + bob, w * 0.48, 5 * scale);
      // Head + Tricorn pirate hat with red plume
      ctx.fillStyle = pick('#e2c6a6');
      ctx.beginPath();
      ctx.arc(0, -h * 0.84 + bob, w * 0.21, 0, Math.PI * 2);
      ctx.fill();
      roundedPoly(ctx, [[-w * 0.44, -h * 0.9 + bob], [-w * 0.14, -h * 1.08 + bob], [w * 0.18, -h * 1.06 + bob], [w * 0.44, -h * 0.9 + bob]], '#1c1917', sash, 1.5);
      // Plume
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3.5 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.15, -h * 1.05 + bob);
      ctx.quadraticCurveTo(-w * 0.48, -h * 1.18 + bob, -w * 0.56, -h * 0.96 + bob);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.08, -h * 0.84 + bob, 2.4 * scale, '#fbbf24');
      // Curved gleaming Cutlass
      ctx.save();
      ctx.translate(w * 0.24, -h * 0.56 + bob);
      ctx.rotate(isCharging ? -1.15 : isLunging ? 0.4 : -0.3);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(w * 0.55, -h * 0.06, w * 0.84, -h * 0.34);
      ctx.stroke();
      ctx.fillStyle = sash;
      ctx.beginPath();
      ctx.arc(0, 0, 4.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    case 'cannon_buccaneer': {
      const coat = pick('#1e3a5f');
      const brass = pick('#d97706');
      drawBipedLegs(ctx, -h * 0.3 + bob, w * 0.95, stridePhase, isMoving, isAirborne, '#1c1917', '#451a03', 7.2 * scale);
      roundedPoly(ctx, [[-w * 0.38, -h * 0.78 + bob], [w * 0.36, -h * 0.78 + bob], [w * 0.32, -h * 0.28 + bob], [-w * 0.34, -h * 0.28 + bob]], coat, '#090b12', 1.8);
      // Striped vest + bandana head
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-w * 0.18, -h * 0.7 + bob, w * 0.36, h * 0.34);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-w * 0.18, -h * 0.62 + bob, w * 0.36, 4 * scale);
      ctx.fillRect(-w * 0.18, -h * 0.48 + bob, w * 0.36, 4 * scale);
      ctx.fillStyle = pick('#d6b28d');
      ctx.beginPath();
      ctx.arc(0, -h * 0.87 + bob, w * 0.22, 0, Math.PI * 2);
      ctx.fill();
      roundedPoly(ctx, [[-w * 0.24, -h * 0.94 + bob], [w * 0.24, -h * 0.94 + bob], [w * 0.2, -h * 1.03 + bob], [-w * 0.22, -h * 1.03 + bob]], '#dc2626', '#090b12', 1.3);
      drawEyeGlow(ctx, w * 0.08, -h * 0.87 + bob, 2.5 * scale, '#f97316');
      // Huge shoulder-mounted Brass Ship Cannon with burning fuse!
      ctx.save();
      ctx.translate(w * 0.06, -h * 0.66 + bob);
      ctx.rotate(isCharging ? -0.35 : -0.14);
      roundedPoly(ctx, [[-w * 0.32, -10 * scale], [w * 0.66, -13 * scale], [w * 0.66, 13 * scale], [-w * 0.32, 10 * scale]], '#1f2937', brass, 2);
      ctx.fillStyle = brass;
      ctx.fillRect(w * 0.56, -14 * scale, 6 * scale, 28 * scale);
      drawEyeGlow(ctx, -w * 0.28, -14 * scale, 3.8 * scale, isCharging ? '#fef08a' : '#f97316');
      ctx.restore();
      break;
    }

    case 'reef_parrot': {
      const hover = Math.sin(t * 7.5) * 7 * scale;
      const wingFlap = Math.sin(t * 16) * h * 0.34;
      const body = pick('#0d9488');
      const wing = pick('#0f766e');
      // Tattered sea-sail wings
      roundedPoly(ctx, [[-w * 0.15, -h * 0.55 + hover], [-w * 0.78, -h * 0.72 + hover - wingFlap], [-w * 0.52, -h * 0.24 + hover - wingFlap * 0.5]], wing, '#5eead4', 1.4);
      roundedPoly(ctx, [[w * 0.12, -h * 0.55 + hover], [w * 0.72, -h * 0.74 + hover + wingFlap], [w * 0.45, -h * 0.28 + hover + wingFlap * 0.5]], '#115e59', '#5eead4', 1.4);
      // Spectral Parrot body & crest
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.52 + hover, w * 0.34, h * 0.28, -0.2, 0, Math.PI * 2);
      ctx.fill();
      // Golden hooked beak + crimson crest
      roundedPoly(ctx, [[w * 0.24, -h * 0.66 + hover], [w * 0.56, -h * 0.56 + hover], [w * 0.34, -h * 0.42 + hover]], '#f59e0b', '#090b12', 1.5);
      roundedPoly(ctx, [[-w * 0.14, -h * 0.74 + hover], [-w * 0.34, -h * 0.96 + hover], [w * 0.1, -h * 0.8 + hover]], '#f43f5e', '#090b12', 1.2);
      drawEyeGlow(ctx, w * 0.14, -h * 0.62 + hover, 3.2 * scale, '#fde047');
      break;
    }

    // ─── THE GHOST PARADOX ───
    case 'rift_flicker': {
      const hover = Math.sin(t * 8) * 6 * scale;
      const glitchX = Math.sin(t * 31) > 0.7 ? (Math.sin(t * 67) * 5 * scale) : 0;
      // Split temporal echo silhouette behind
      ctx.save();
      ctx.globalAlpha = 0.36;
      roundedPoly(ctx, [[-w * 0.32 - 8 * scale, -h * 0.86 + hover], [w * 0.32 - 8 * scale, -h * 0.86 + hover], [w * 0.2 - 8 * scale, -h * 0.1 + hover], [-w * 0.24 - 8 * scale, -h * 0.15 + hover]], '#2dd4bf', '#2dd4bf', 1);
      ctx.restore();
      // Main violet phantom cloak
      roundedPoly(ctx, [[-w * 0.32 + glitchX, -h * 0.84 + hover], [w * 0.32 + glitchX, -h * 0.84 + hover], [w * 0.24 + glitchX, -h * 0.12 + hover], [0, -h * 0.24 + hover], [-w * 0.28 + glitchX, -h * 0.1 + hover]], pick('#4c1d95'), '#c084fc', 1.6);
      // Hollow temporal mask + glowing eyes
      ctx.fillStyle = '#0f0720';
      ctx.beginPath();
      ctx.arc(glitchX, -h * 0.86 + hover, w * 0.24, 0, Math.PI * 2);
      ctx.fill();
      drawEyeGlow(ctx, w * 0.08 + glitchX, -h * 0.88 + hover, 3.2 * scale, '#e879f9');
      // Twin phase daggers
      ctx.strokeStyle = '#5eead4';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.2 + glitchX, -h * 0.56 + hover);
      ctx.lineTo(w * 0.68 + glitchX, -h * 0.72 + hover);
      ctx.stroke();
      break;
    }

    case 'clockwork_wisp': {
      const hover = Math.sin(t * 5) * 6 * scale;
      const cy = -h * 0.56 + hover;
      const r = w * 0.38;
      // Orbiting pendulum shards
      for (let i = 0; i < 3; i++) {
        const ang = t * 3.4 + (i * Math.PI * 2) / 3;
        const ox = Math.cos(ang) * r * 1.45;
        const oy = cy + Math.sin(ang) * r * 0.85;
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(ox, oy, 3.5 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      // Antique brass clock-face body
      ctx.fillStyle = pick('#1e1b4b');
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.arc(0, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Spinning clock hands
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(Math.cos(t * 5) * r * 0.7, cy + Math.sin(t * 5) * r * 0.7);
      ctx.moveTo(0, cy);
      ctx.lineTo(Math.cos(-t * 1.4) * r * 0.45, cy + Math.sin(-t * 1.4) * r * 0.45);
      ctx.stroke();
      drawEyeGlow(ctx, 0, cy, 3.4 * scale, '#a855f7');
      break;
    }

    case 'mirror_knight': {
      const glass = pick('#cbd5e1');
      const prism = pick('#67e8f9');
      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.9, stridePhase, isMoving, isAirborne, '#94a3b8', '#e2e8f0', 6 * scale);
      drawFlowingCape(ctx, -w * 0.08, -h * 0.76 + bob, w * 0.85, h * 0.7, t, 'rgba(186, 230, 253, 0.55)', '#ffffff');
      // Faceted mirror-plate armor
      roundedPoly(ctx, [[-w * 0.32, -h * 0.8 + bob], [w * 0.32, -h * 0.8 + bob], [w * 0.24, -h * 0.32 + bob], [-w * 0.24, -h * 0.32 + bob]], glass, '#ffffff', 1.8);
      roundedPoly(ctx, [[-w * 0.16, -h * 0.78 + bob], [w * 0.18, -h * 0.56 + bob], [-w * 0.12, -h * 0.38 + bob]], prism, '#ffffff', 0.8);
      // Faceted Diamond Helm
      roundedPoly(ctx, [[0, -h * 1.08 + bob], [w * 0.24, -h * 0.9 + bob], [0, -h * 0.76 + bob], [-w * 0.24, -h * 0.9 + bob]], '#e2e8f0', '#38bdf8', 1.6);
      drawEyeGlow(ctx, w * 0.08, -h * 0.9 + bob, 3 * scale, '#ffffff');
      // Crystal Greatsword
      ctx.save();
      ctx.translate(w * 0.28, -h * 0.56 + bob);
      ctx.rotate(isCharging ? -1.2 : isLunging ? 0.32 : -0.35);
      roundedPoly(ctx, [[-4 * scale, 6 * scale], [w * 0.95, -h * 0.26], [w * 0.75, -h * 0.04], [-4 * scale, -4 * scale]], '#e0f2fe', '#38bdf8', 1.6);
      ctx.restore();
      break;
    }

    // ─── VELVET BLOOD CHATEAU (NOBLE MANSION) ───
    case 'masquerade_fencer': {
      const velvet = pick('#881337');
      const gold = pick('#fbbf24');
      drawFlowingCape(ctx, -w * 0.08, -h * 0.72 + bob, w * 0.86, h * 0.68, t * 1.2, velvet, gold);
      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.85, stridePhase, isMoving, isAirborne, '#1c1917', '#4c0519', 4.6 * scale);
      roundedPoly(ctx, [[-w * 0.24, -h * 0.74 + bob], [w * 0.24, -h * 0.74 + bob], [w * 0.2, -h * 0.32 + bob], [-w * 0.2, -h * 0.32 + bob]], velvet, gold, 1.4);
      // Venetian White Masquerade Mask
      roundedPoly(ctx, [[-w * 0.2, -h * 0.94 + bob], [w * 0.24, -h * 0.92 + bob], [w * 0.34, -h * 0.82 + bob], [-w * 0.16, -h * 0.76 + bob]], '#f8fafc', gold, 1.4);
      drawEyeGlow(ctx, w * 0.1, -h * 0.88 + bob, 2.5 * scale, '#f43f5e');
      // Slender Golden Rapier
      ctx.save();
      ctx.translate(w * 0.22, -h * 0.56 + bob);
      ctx.rotate(isCharging ? -0.9 : isLunging ? 0.05 : -0.18);
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w * 1.1, -h * 0.08);
      ctx.stroke();
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.arc(4 * scale, 0, 5 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    case 'chandelier_imp': {
      const hover = Math.sin(t * 7) * 6 * scale;
      const gold = pick('#eab308');
      const wingFlap = Math.sin(t * 15) * 10 * scale;
      // Velvet bat wings
      roundedPoly(ctx, [[-w * 0.18, -h * 0.56 + hover], [-w * 0.72, -h * 0.74 + hover - wingFlap], [-w * 0.44, -h * 0.3 + hover]], '#4c0519', gold, 1.3);
      roundedPoly(ctx, [[w * 0.18, -h * 0.56 + hover], [w * 0.72, -h * 0.74 + hover - wingFlap], [w * 0.44, -h * 0.3 + hover]], '#4c0519', gold, 1.3);
      // Gilded 3-Candle Candelabra frame
      ctx.strokeStyle = gold;
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.28 + hover);
      ctx.lineTo(0, -h * 0.76 + hover);
      ctx.moveTo(-w * 0.36, -h * 0.64 + hover);
      ctx.quadraticCurveTo(0, -h * 0.44 + hover, w * 0.36, -h * 0.64 + hover);
      ctx.stroke();
      // 3 flickering candle flames
      for (const cx of [-w * 0.36, 0, w * 0.36]) {
        const cy = cx === 0 ? -h * 0.8 + hover : -h * 0.7 + hover;
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(cx - 2.5 * scale, cy, 5 * scale, 9 * scale);
        drawEyeGlow(ctx, cx, cy - 4 * scale, 3.6 * scale, '#f97316');
      }
      drawEyeGlow(ctx, w * 0.08, -h * 0.52 + hover, 2.8 * scale, '#fde047');
      break;
    }

    case 'velvet_butler': {
      const tux = pick('#18181b');
      const silver = pick('#e2e8f0');
      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.85, stridePhase, isMoving, isAirborne, '#09090b', '#27272a', 5.2 * scale);
      // Tall sharp tuxedo coat
      roundedPoly(ctx, [[-w * 0.28, -h * 0.8 + bob], [w * 0.28, -h * 0.8 + bob], [w * 0.22, -h * 0.26 + bob], [-w * 0.24, -h * 0.26 + bob]], tux, '#52525b', 1.5);
      // White shirt V + crimson bowtie
      roundedPoly(ctx, [[-w * 0.1, -h * 0.78 + bob], [w * 0.1, -h * 0.78 + bob], [0, -h * 0.54 + bob]], '#f8fafc', '#09090b', 1);
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(-w * 0.09, -h * 0.76 + bob, w * 0.18, 4 * scale);
      // Clockwork pale head + monocle
      ctx.fillStyle = pick('#e2e8f0');
      ctx.beginPath();
      ctx.arc(0, -h * 0.9 + bob, w * 0.2, 0, Math.PI * 2);
      ctx.fill();
      drawEyeGlow(ctx, w * 0.09, -h * 0.9 + bob, 2.8 * scale, '#fb7185');
      // Gleaming Silver Serving-Platter Shield!
      ctx.save();
      ctx.fillStyle = silver;
      ctx.strokeStyle = enemy.shieldActive ? '#ffffff' : '#94a3b8';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(w * 0.34, -h * 0.56 + bob, 7 * scale, h * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      break;
    }

    // ─── SUNKEN PELAGIA (UNDERWATER) ───
    case 'coral_lancer': {
      const swim = Math.sin(t * 6) * 7 * scale;
      const armor = pick('#0e7490');
      const coral = pick('#fb7185');
      const glow = pick('#2dd4bf');
      // Flowing aqua fin-tail
      roundedPoly(ctx, [[-w * 0.16, -h * 0.4 + swim], [-w * 0.68, -h * 0.24 + swim + Math.sin(t * 10) * 6], [-w * 0.46, -h * 0.58 + swim]], '#0891b2', glow, 1.4);
      // Sea-knight torso + coral crown
      roundedPoly(ctx, [[-w * 0.26, -h * 0.78 + swim], [w * 0.26, -h * 0.78 + swim], [w * 0.2, -h * 0.34 + swim], [-w * 0.22, -h * 0.34 + swim]], armor, glow, 1.5);
      // Coral crest crown
      roundedPoly(ctx, [[-w * 0.24, -h * 0.9 + swim], [-w * 0.3, -h * 1.12 + swim], [-w * 0.06, -h * 0.96 + swim], [w * 0.08, -h * 1.14 + swim], [w * 0.26, -h * 0.9 + swim]], coral, '#090b12', 1.3);
      drawEyeGlow(ctx, w * 0.1, -h * 0.84 + swim, 3 * scale, '#5eead4');
      // Hydro-Trident
      ctx.save();
      ctx.translate(w * 0.16, -h * 0.58 + swim);
      ctx.rotate(isCharging ? 0.05 : -0.14);
      ctx.strokeStyle = glow;
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.3, 0);
      ctx.lineTo(w * 0.9, 0);
      ctx.moveTo(w * 0.72, -9 * scale);
      ctx.lineTo(w * 0.96, -9 * scale);
      ctx.moveTo(w * 0.72, 9 * scale);
      ctx.lineTo(w * 0.96, 9 * scale);
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'abyssal_jelly': {
      const pulse = Math.sin(t * 5.2);
      const hover = pulse * 7 * scale;
      const domeW = w * (0.44 + pulse * 0.05);
      const domeH = h * (0.34 - pulse * 0.03);
      // Crackling bioluminescent tentacles
      ctx.strokeStyle = isCharging ? '#fde047' : '#38bdf8';
      ctx.lineWidth = 2.4 * scale;
      for (let i = -2; i <= 2; i++) {
        const tx = i * w * 0.14;
        ctx.beginPath();
        ctx.moveTo(tx, -h * 0.5 + hover);
        ctx.quadraticCurveTo(tx + Math.sin(t * 9 + i) * 9 * scale, -h * 0.28 + hover, tx + Math.cos(t * 7 + i) * 7 * scale, -h * 0.06 + hover);
        ctx.stroke();
      }
      // Translucent glowing bell dome
      ctx.fillStyle = pick('rgba(103, 232, 249, 0.72)');
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, -h * 0.56 + hover, domeW, Math.PI, 0);
      ctx.quadraticCurveTo(0, -h * 0.56 + hover + domeH * 0.35, -domeW, -h * 0.56 + hover);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawEyeGlow(ctx, 0, -h * 0.64 + hover, 4.5 * scale, isCharging ? '#fef08a' : '#c084fc');
      break;
    }

    case 'nautilus_crusher': {
      const shell = pick('#92400e');
      const trim = pick('#f59e0b');
      const spin = isLunging ? t * 18 : 0;
      ctx.save();
      ctx.translate(0, -h * 0.48 + bob);
      ctx.rotate(spin);
      // Giant spiral nautilus shell
      ctx.fillStyle = shell;
      ctx.strokeStyle = trim;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(-w * 0.08, 0, w * 0.44, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(-w * 0.08, 0, w * 0.24, 0, Math.PI * 1.5);
      ctx.stroke();
      if (!isLunging) {
        // Massive coral crusher claw
        roundedPoly(ctx, [[w * 0.16, 4 * scale], [w * 0.62, -12 * scale], [w * 0.56, 6 * scale], [w * 0.64, 18 * scale], [w * 0.16, 16 * scale]], '#0d9488', '#5eead4', 1.8);
        drawEyeGlow(ctx, w * 0.26, -8 * scale, 3 * scale, '#facc15');
      }
      ctx.restore();
      break;
    }

    // ─── FROSTWARDEN CITADEL ───
    case 'glacier_valkyrie': {
      const hover = Math.sin(t * 6) * 6 * scale;
      const flap = Math.sin(t * 11) * 12 * scale;
      // Aurora crystal wings
      roundedPoly(ctx, [[-w * 0.14, -h * 0.68 + hover], [-w * 0.86, -h * 0.96 + hover - flap], [-w * 0.56, -h * 0.42 + hover]], 'rgba(125, 211, 252, 0.72)', '#e0f2fe', 1.6);
      roundedPoly(ctx, [[w * 0.14, -h * 0.68 + hover], [w * 0.78, -h * 0.92 + hover - flap], [w * 0.46, -h * 0.44 + hover]], 'rgba(56, 189, 248, 0.68)', '#e0f2fe', 1.6);
      // Frost armor torso
      roundedPoly(ctx, [[-w * 0.22, -h * 0.78 + hover], [w * 0.22, -h * 0.78 + hover], [w * 0.16, -h * 0.26 + hover], [-w * 0.18, -h * 0.26 + hover]], pick('#0284c7'), '#bae6fd', 1.6);
      // Horned ice helm
      roundedPoly(ctx, [[-w * 0.18, -h * 0.84 + hover], [-w * 0.34, -h * 1.08 + hover], [0, -h * 0.96 + hover], [w * 0.34, -h * 1.08 + hover], [w * 0.18, -h * 0.84 + hover]], '#e0f2fe', '#0284c7', 1.5);
      drawEyeGlow(ctx, w * 0.08, -h * 0.86 + hover, 2.8 * scale, '#38bdf8');
      // Crystalline Dive-Spear
      ctx.save();
      ctx.translate(w * 0.2, -h * 0.56 + hover);
      ctx.rotate(isCharging ? 0.5 : 0.22);
      roundedPoly(ctx, [[-w * 0.35, -2.5 * scale], [w * 0.92, 0], [-w * 0.35, 2.5 * scale]], '#e0f2fe', '#38bdf8', 1.4);
      ctx.restore();
      break;
    }

    case 'rime_caster': {
      const hover = Math.sin(t * 4.5) * 6 * scale;
      // Floating frost robe
      roundedPoly(ctx, [[-w * 0.28, -h * 0.8 + hover], [w * 0.28, -h * 0.8 + hover], [w * 0.38, -h * 0.12 + hover], [-w * 0.38, -h * 0.12 + hover]], pick('#1e3a8a'), '#7dd3fc', 1.6);
      // Ice hood + glowing eyes
      roundedPoly(ctx, [[0, -h * 1.06 + hover], [w * 0.28, -h * 0.8 + hover], [-w * 0.28, -h * 0.8 + hover]], '#172554', '#bae6fd', 1.5);
      drawEyeGlow(ctx, w * 0.08, -h * 0.86 + hover, 3 * scale, '#7dd3fc');
      // 3 Orbiting Icicle Shards
      for (let i = 0; i < 3; i++) {
        const ang = t * 3.8 + (i * Math.PI * 2) / 3;
        const ix = Math.cos(ang) * w * 0.62;
        const iy = -h * 0.55 + hover + Math.sin(ang) * h * 0.22;
        roundedPoly(ctx, [[ix, iy - 7 * scale], [ix + 4 * scale, iy], [ix, iy + 7 * scale], [ix - 4 * scale, iy]], '#e0f2fe', '#38bdf8', 1.1);
      }
      break;
    }

    case 'ice_juggernaut': {
      const frost = pick('#334155');
      const ice = pick('#7dd3fc');
      drawBipedLegs(ctx, -h * 0.3 + bob, w * 0.95, stridePhase, isMoving, isAirborne, '#1e293b', '#0f172a', 8.2 * scale);
      roundedPoly(ctx, [[-w * 0.42, -h * 0.86 + bob], [w * 0.38, -h * 0.86 + bob], [w * 0.32, -h * 0.28 + bob], [-w * 0.36, -h * 0.28 + bob]], frost, ice, 2);
      // Jagged icicle pauldrons
      roundedPoly(ctx, [[-w * 0.52, -h * 0.78 + bob], [-w * 0.36, -h * 1.08 + bob], [-w * 0.18, -h * 0.82 + bob]], ice, '#e0f2fe', 1.4);
      drawEyeGlow(ctx, w * 0.1, -h * 0.88 + bob, 3.6 * scale, '#38bdf8');
      // Frost Tower Shield + Glacier Hammer
      drawTowerShield(ctx, w * 0.36, -h * 0.52 + bob, w * 0.36, h * 0.58, '#0c4a6e', ice, '#e0f2fe', Boolean(enemy.shieldActive));
      ctx.save();
      ctx.translate(-w * 0.24, -h * 0.58 + bob);
      ctx.rotate(isCharging ? -1.1 : 0.2);
      limb(ctx, 0, 12 * scale, 0, -h * 0.4, 5 * scale, '#475569');
      roundedPoly(ctx, [[-14 * scale, -h * 0.48], [14 * scale, -h * 0.48], [12 * scale, -h * 0.3], [-12 * scale, -h * 0.3]], ice, '#ffffff', 1.6);
      ctx.restore();
      break;
    }

    // ─── IRONHORN BLOODLANDS (BARBARIC NATION) ───
    case 'blood_berserker': {
      const skin = pick('#b45309');
      const fur = pick('#451a03');
      const frenzied = Boolean(enemy.enraged);
      if (frenzied) {
        const ag = ctx.createRadialGradient(0, -h * 0.55 + bob, 4, 0, -h * 0.55 + bob, 32 * scale);
        ag.addColorStop(0, 'rgba(239, 68, 68, 0.45)');
        ag.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.arc(0, -h * 0.55 + bob, 32 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      // Off-hand back blood-axe
      ctx.save();
      ctx.translate(-w * 0.24, -h * 0.54 + bob);
      ctx.rotate(isCharging ? 0.9 : isSwinging ? -0.85 : -0.35);
      limb(ctx, 0, 8 * scale, -w * 0.32, -h * 0.24, 3.2 * scale, '#78350f');
      roundedPoly(ctx, [[-w * 0.2, -h * 0.3], [-w * 0.52, -h * 0.32], [-w * 0.46, -h * 0.12], [-w * 0.22, -h * 0.18]], '#94a3b8', '#dc2626', 1.4);
      ctx.restore();

      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.92, stridePhase, isMoving, isAirborne, '#292524', '#451a03', 6.4 * scale);
      // Fur cloak & scarred torso with crimson war-paint
      roundedPoly(ctx, [[-w * 0.34, -h * 0.8 + bob], [w * 0.34, -h * 0.8 + bob], [w * 0.28, -h * 0.32 + bob], [-w * 0.28, -h * 0.32 + bob]], skin, '#090b12', 1.8);
      roundedPoly(ctx, [[-w * 0.44, -h * 0.83 + bob], [w * 0.36, -h * 0.83 + bob], [w * 0.3, -h * 0.64 + bob], [-w * 0.4, -h * 0.64 + bob]], fur, '#090b12', 1.4);
      ctx.strokeStyle = frenzied ? '#fde047' : '#dc2626';
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.14, -h * 0.64 + bob);
      ctx.lineTo(w * 0.16, -h * 0.44 + bob);
      ctx.stroke();
      // Horned Barbarian Helm
      roundedPoly(ctx, [[-w * 0.21, -h * 0.96 + bob], [w * 0.21, -h * 0.96 + bob], [w * 0.22, -h * 0.78 + bob], [-w * 0.22, -h * 0.78 + bob]], '#44403c', '#090b12', 1.5);
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.18, -h * 0.92 + bob);
      ctx.quadraticCurveTo(-w * 0.44, -h * 1.05 + bob, -w * 0.34, -h * 1.18 + bob);
      ctx.moveTo(w * 0.18, -h * 0.92 + bob);
      ctx.quadraticCurveTo(w * 0.44, -h * 1.05 + bob, w * 0.34, -h * 1.18 + bob);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.09, -h * 0.87 + bob, 3.0 * scale, frenzied ? '#fde047' : '#ef4444');
      // Primary Notched Blood-Axe
      ctx.save();
      ctx.translate(w * 0.28, -h * 0.56 + bob);
      ctx.rotate(isCharging ? -1.25 : isSwinging ? 1.1 : isAirborne ? -0.8 : 0.35);
      limb(ctx, 0, 10 * scale, w * 0.44, -h * 0.28, 3.8 * scale, '#78350f');
      roundedPoly(ctx, [[w * 0.24, -h * 0.35], [w * 0.66, -h * 0.39], [w * 0.6, -h * 0.14], [w * 0.28, -h * 0.2]], frenzied ? '#ef4444' : '#cbd5e1', '#dc2626', 1.6);
      ctx.restore();
      break;
    }

    case 'tusk_javelin': {
      const hide = pick('#78350f');
      // Back quiver of bone javelins + fluttering feathered cape
      ctx.strokeStyle = '#e7e5e4';
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.12, -h * 0.58 + bob);
      ctx.lineTo(-w * 0.42, -h * 0.98 + bob);
      ctx.moveTo(-w * 0.04, -h * 0.56 + bob);
      ctx.lineTo(-w * 0.3, -h * 1.02 + bob);
      ctx.stroke();
      roundedPoly(ctx, [[-w * 0.32, -h * 0.74 + bob], [0, -h * 0.74 + bob], [-w * 0.22 + Math.sin(t * 6) * 4 * scale, -h * 0.28], [-w * 0.46 + Math.sin(t * 5) * 5 * scale, -h * 0.32]], '#991b1b', '#450a0a', 1.3);

      drawBipedLegs(ctx, -h * 0.34 + bob, w * 0.9, stridePhase, isMoving, isAirborne, '#451a03', '#1c1917', 5 * scale);
      roundedPoly(ctx, [[-w * 0.26, -h * 0.74 + bob], [w * 0.26, -h * 0.74 + bob], [w * 0.2, -h * 0.32 + bob], [-w * 0.22, -h * 0.32 + bob]], hide, '#090b12', 1.5);
      // Mammoth-Skull Mask + Curved Tusks
      roundedPoly(ctx, [[-w * 0.2, -h * 0.96 + bob], [w * 0.24, -h * 0.96 + bob], [w * 0.22, -h * 0.74 + bob], [-w * 0.18, -h * 0.74 + bob]], '#f5f5f4', '#090b12', 1.5);
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.18, -h * 0.8 + bob);
      ctx.quadraticCurveTo(w * 0.48, -h * 0.74 + bob, w * 0.44, -h * 0.96 + bob);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.08, -h * 0.86 + bob, 2.8 * scale, isCharging ? '#fde047' : '#f59e0b');
      // Long Feathered Bone Javelin
      ctx.save();
      ctx.translate(0, -h * 0.6 + bob);
      ctx.rotate(isCharging ? -0.38 : -0.1);
      ctx.strokeStyle = '#e7e5e4';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.58, 0);
      ctx.lineTo(w * 1.0, 0);
      ctx.stroke();
      roundedPoly(ctx, [[w * 0.82, -5 * scale], [w * 1.15, 0], [w * 0.82, 5 * scale]], '#f8fafc', '#dc2626', 1.3);
      ctx.restore();
      break;
    }

    case 'war_drummer': {
      const body = pick('#7c2d12');
      drawBipedLegs(ctx, -h * 0.3 + bob, w * 0.95, stridePhase, isMoving, isAirborne, '#451a03', '#1c1917', 7.2 * scale);
      roundedPoly(ctx, [[-w * 0.38, -h * 0.82 + bob], [w * 0.36, -h * 0.82 + bob], [w * 0.32, -h * 0.28 + bob], [-w * 0.34, -h * 0.28 + bob]], body, '#090b12', 1.8);
      // Twin blazing shoulder ember-braziers
      drawEyeGlow(ctx, -w * 0.36, -h * 0.86 + bob, 4.2 * scale, '#f97316');
      drawEyeGlow(ctx, w * 0.34, -h * 0.86 + bob, 4.2 * scale, '#f97316');
      // Shaman feathered war-crown
      for (let i = -2; i <= 2; i++) {
        ctx.strokeStyle = i % 2 === 0 ? '#ef4444' : '#f59e0b';
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.moveTo(i * 5 * scale, -h * 0.92 + bob);
        ctx.lineTo(i * 11 * scale, -h * 1.16 + bob);
        ctx.stroke();
      }
      drawEyeGlow(ctx, w * 0.1, -h * 0.88 + bob, 3.2 * scale, '#fb923c');
      // Giant Bronze-Hooped Flaming Hide War-Drum strapped in front + slamming drumsticks!
      const drumBeat = isCharging ? Math.sin(t * 28) * 5 * scale : Math.sin(t * 9) * 1.8 * scale;
      roundedPoly(ctx, [[-w * 0.08, -h * 0.64 + bob], [w * 0.54, -h * 0.64 + bob], [w * 0.5, -h * 0.32 + bob], [-w * 0.06, -h * 0.32 + bob]], '#451a03', '#f97316', 2);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(-w * 0.04, -h * 0.66 + bob + drumBeat * 0.25, w * 0.54, 6 * scale);
      // Animated Bone Drumstick
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 2.8 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.04, -h * 0.76 + bob);
      ctx.lineTo(w * 0.28, -h * 0.66 + bob - Math.abs(drumBeat));
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.24, -h * 0.72 + bob, (isCharging ? 6.5 : 4.5) * scale, isCharging ? '#fef08a' : '#f97316');
      break;
    }

    case 'blood_acolyte': {
      // CRIMSON CANTICLE-PRIEST: Hooded gothic choir cultist with gilded robe trim, crimson halo & swinging censer!
      const robe = pick('#3b0a18');
      const cloak = pick('#7f1d1d');
      const gold = '#e5a93c';
      const floatBob = Math.sin(t * 4.4) * 2.5 * scale;
      // Flowing velvet choir vestments
      roundedPoly(
        ctx,
        [
          [-w * 0.34, 0],
          [-w * 0.28, -h * 0.68 + floatBob],
          [w * 0.28, -h * 0.68 + floatBob],
          [w * 0.36, 0],
        ],
        robe,
        gold,
        1.5
      );
      // Crimson liturgical stole down center
      ctx.fillStyle = cloak;
      ctx.fillRect(-w * 0.1, -h * 0.66 + floatBob, w * 0.2, h * 0.62);
      ctx.fillStyle = gold;
      ctx.fillRect(-w * 0.11, -h * 0.16 + floatBob, w * 0.22, 3 * scale);
      // Pointed gothic cathedral hood
      roundedPoly(
        ctx,
        [
          [-w * 0.26, -h * 0.66 + floatBob],
          [-w * 0.22, -h * 0.94 + floatBob],
          [0, -h * 1.06 + floatBob],
          [w * 0.24, -h * 0.92 + floatBob],
          [w * 0.26, -h * 0.66 + floatBob],
        ],
        cloak,
        gold,
        1.5
      );
      // Shadowed face & glowing scarlet eyes
      ctx.fillStyle = '#0c050a';
      ctx.beginPath();
      ctx.arc(w * 0.04, -h * 0.8 + floatBob, w * 0.15, 0, Math.PI * 2);
      ctx.fill();
      drawEyeGlow(ctx, w * 0.08, -h * 0.81 + floatBob, 2.8 * scale, isCharging ? '#fde047' : '#ff2e55');
      // Swinging gilded incense thurible (censer) on chain
      const swing = Math.sin(t * (isCharging ? 14 : 4.6)) * (isCharging ? 10 : 5) * scale;
      const hx = w * 0.32;
      const hy = -h * 0.56 + floatBob;
      limb(ctx, w * 0.12, -h * 0.58 + floatBob, hx, hy, 3.2 * scale, robe);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 1.6 * scale;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx + swing, hy + 18 * scale);
      ctx.stroke();
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.arc(hx + swing, hy + 20 * scale, 5.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      drawEyeGlow(ctx, hx + swing, hy + 20 * scale, 3.8 * scale, '#f43f5e');
      // Glowing scarlet sigil halo while chanting!
      if (isCharging) {
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.85)';
        ctx.lineWidth = 2.2 * scale;
        ctx.beginPath();
        ctx.arc(0, -h * 0.88 + floatBob, 14 * scale, 0, Math.PI * 2);
        ctx.stroke();
      }
      break;
    }

    case 'bell_automaton': {
      // CLOCKWORK PENDULUM-KNIGHT: Heavy riveted brass/iron knight with spinning back cog & toothed pendulum halberd!
      const bronze = pick('#573c22');
      const brass = pick('#b47b34');
      const iron = pick('#27272a');
      const stride = Math.sin(t * 6.5) * 6 * scale;
      // Spinning clockwork escapement gear mounted behind shoulders
      ctx.save();
      ctx.translate(-w * 0.16, -h * 0.72 + bob);
      ctx.rotate(t * (isCharging ? 9.5 : 3.2));
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, 12 * scale, 0, Math.PI * 2);
      ctx.stroke();
      for (let g = 0; g < 6; g++) {
        const a = (g * Math.PI) / 3;
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(Math.cos(a) * 10 * scale - 2, Math.sin(a) * 10 * scale - 2, 4 * scale, 4 * scale);
      }
      ctx.restore();
      // Heavy piston legs
      limb(ctx, -w * 0.16, -h * 0.34 + bob, -w * 0.2 - stride * 0.6, 0, 6.5 * scale, iron);
      limb(ctx, w * 0.16, -h * 0.34 + bob, w * 0.2 + stride * 0.6, 0, 6.5 * scale, bronze);
      // Barrel-chested riveted brass cuirass
      roundedPoly(
        ctx,
        [
          [-w * 0.38, -h * 0.32 + bob],
          [-w * 0.44, -h * 0.78 + bob],
          [w * 0.42, -h * 0.78 + bob],
          [w * 0.34, -h * 0.32 + bob],
        ],
        bronze,
        brass,
        2
      );
      // Glowing furnace core grille in chest
      ctx.fillStyle = isCharging ? '#fef08a' : '#f59e0b';
      ctx.fillRect(-w * 0.14, -h * 0.62 + bob, w * 0.28, h * 0.14);
      // Domed brass belfry helm with slit visor
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 0.78 + bob],
          [-w * 0.22, -h * 1.0 + bob],
          [w * 0.22, -h * 1.0 + bob],
          [w * 0.24, -h * 0.78 + bob],
        ],
        iron,
        brass,
        1.8
      );
      drawEyeGlow(ctx, w * 0.08, -h * 0.89 + bob, 3.4 * scale, isCharging ? '#ffffff' : '#fbbf24');
      // Oversized Pendulum-Halberd Polearm
      ctx.save();
      ctx.translate(w * 0.24, -h * 0.56 + bob);
      ctx.rotate(isCharging ? -1.05 : isLunging || isSwinging ? 0.85 : -0.25);
      ctx.strokeStyle = '#78716c';
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(-6 * scale, 22 * scale);
      ctx.lineTo(18 * scale, -34 * scale);
      ctx.stroke();
      // Crescent pendulum axe blade
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(18 * scale, -26 * scale, 13 * scale, -0.7, 1.4);
      ctx.lineTo(14 * scale, -26 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'crimson_bride': {
      // NOCTURNE BLOOD-MAIDEN: Aristocratic vampire phantom in tattered scarlet ballgown with glowing blood-talons!
      const gown = pick('#881337');
      const lace = pick('#1f0915');
      const skin = pick('#e2d9e6');
      const glide = Math.sin(t * 5.2) * 3.5 * scale;
      // Billowing tattered scarlet Victorian ballgown skirt
      roundedPoly(
        ctx,
        [
          [-w * 0.44, 0],
          [-w * 0.24, -h * 0.48 + glide],
          [w * 0.22, -h * 0.48 + glide],
          [w * 0.4, 0],
        ],
        gown,
        '#fb7185',
        1.4
      );
      // Corset torso & high gothic ruffled collar
      roundedPoly(
        ctx,
        [
          [-w * 0.2, -h * 0.46 + glide],
          [-w * 0.26, -h * 0.78 + glide],
          [w * 0.24, -h * 0.78 + glide],
          [w * 0.18, -h * 0.46 + glide],
        ],
        lace,
        '#e11d48',
        1.5
      );
      // Floating pale silver hair trailing behind
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(-w * 0.12, -h * 0.94 + glide);
      ctx.quadraticCurveTo(-w * 0.48, -h * 0.8 + glide, -w * 0.42, -h * 0.56 + glide + Math.sin(t * 8) * 4);
      ctx.lineTo(-w * 0.14, -h * 0.68 + glide);
      ctx.closePath();
      ctx.fill();
      // Pale aristocratic visage & crimson eyes
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(w * 0.02, -h * 0.86 + glide, w * 0.2, 0, Math.PI * 2);
      ctx.fill();
      drawEyeGlow(ctx, w * 0.1, -h * 0.87 + glide, 2.8 * scale, '#ff1e4d');
      // Razor blood-claw swipe arm
      const clawReach = isLunging || isSwinging ? w * 0.62 : isCharging ? w * 0.14 : w * 0.4;
      const clawY = isCharging ? -h * 0.86 + glide : -h * 0.56 + glide;
      limb(ctx, w * 0.12, -h * 0.66 + glide, clawReach, clawY, 3 * scale, skin);
      ctx.strokeStyle = '#ff2e55';
      ctx.lineWidth = 2.2 * scale;
      for (const dy of [-4, 0, 4]) {
        ctx.beginPath();
        ctx.moveTo(clawReach, clawY + dy * scale);
        ctx.lineTo(clawReach + 11 * scale, clawY + (dy + 2) * scale);
        ctx.stroke();
      }
      break;
    }

    case 'stone_sentinel': {
      // WEEPING BELFRY GARGOYLE: Hovering horned obsidian gargoyle with glowing ruby cracks & wide bat-wings!
      const obsidian = pick('#272a36');
      const stoneHi = pick('#4b5563');
      const flap = Math.sin(t * 9.5) * 14 * scale;
      const hover = Math.sin(t * 4.5) * 4 * scale;
      // Wide jagged obsidian bat-wings
      ctx.fillStyle = '#181a24';
      ctx.strokeStyle = stoneHi;
      ctx.lineWidth = 1.6;
      // Back wing
      ctx.beginPath();
      ctx.moveTo(-w * 0.14, -h * 0.62 + hover);
      ctx.lineTo(-w * 0.86, -h * 0.96 + hover - flap);
      ctx.lineTo(-w * 0.68, -h * 0.46 + hover - flap * 0.4);
      ctx.lineTo(-w * 0.24, -h * 0.44 + hover);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Front wing
      ctx.beginPath();
      ctx.moveTo(w * 0.08, -h * 0.62 + hover);
      ctx.lineTo(w * 0.82, -h * 0.92 + hover - flap * 0.85);
      ctx.lineTo(w * 0.64, -h * 0.46 + hover - flap * 0.35);
      ctx.lineTo(w * 0.18, -h * 0.44 + hover);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Muscular carved stone torso with glowing ruby fractures
      roundedPoly(
        ctx,
        [
          [-w * 0.28, -h * 0.26 + hover],
          [-w * 0.36, -h * 0.72 + hover],
          [w * 0.36, -h * 0.72 + hover],
          [w * 0.26, -h * 0.26 + hover],
        ],
        obsidian,
        stoneHi,
        1.8
      );
      ctx.strokeStyle = isCharging ? '#fda4af' : '#e11d48';
      ctx.lineWidth = 1.8 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.12, -h * 0.66 + hover);
      ctx.lineTo(0, -h * 0.48 + hover);
      ctx.lineTo(w * 0.14, -h * 0.56 + hover);
      ctx.stroke();
      // Horned gargoyle head & glowing ruby tear-streaks
      roundedPoly(
        ctx,
        [
          [-w * 0.2, -h * 0.72 + hover],
          [-w * 0.22, -h * 0.94 + hover],
          [w * 0.22, -h * 0.94 + hover],
          [w * 0.2, -h * 0.72 + hover],
        ],
        obsidian,
        stoneHi,
        1.6
      );
      // Curved horns
      ctx.strokeStyle = '#9ca3af';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.14, -h * 0.92 + hover);
      ctx.lineTo(-w * 0.3, -h * 1.12 + hover);
      ctx.moveTo(w * 0.14, -h * 0.92 + hover);
      ctx.lineTo(w * 0.3, -h * 1.12 + hover);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.08, -h * 0.84 + hover, 3.2 * scale, isCharging ? '#ffffff' : '#f43f5e');
      // Taloned perched claws dangling underneath
      limb(ctx, -w * 0.14, -h * 0.28 + hover, -w * 0.18, -h * 0.06 + hover, 3.6 * scale, obsidian);
      limb(ctx, w * 0.14, -h * 0.28 + hover, w * 0.2, -h * 0.06 + hover, 3.6 * scale, obsidian);
      break;
    }

    case 'plague_censer': {
      // PLAGUE CENSER-MONK: Black-cowled mortuary priest swinging a chained brass censer trailing toxic jade-violet smoke!
      const robe = pick('#131d1c');
      const trim = pick('#34d399');
      const brass = pick('#b45309');
      drawBipedLegs(ctx, -h * 0.24, w, stridePhase, isMoving, isAirborne, '#0b1211', '#070b0a', 4 * scale);
      // Tattered funeral cloak & stole
      roundedPoly(
        ctx,
        [
          [-w * 0.36, -h * 0.06 + bob * 0.3],
          [-w * 0.3, -h * 0.78 + bob * 0.4],
          [w * 0.28, -h * 0.78 + bob * 0.4],
          [w * 0.4, -h * 0.06 + bob * 0.3],
        ],
        robe,
        '#1f3a36',
        1.5
      );
      // Plague-green mortuary sash down front
      ctx.fillStyle = isCharging ? '#a7f3d0' : '#0f766e';
      ctx.fillRect(-w * 0.07, -h * 0.74 + bob * 0.4, w * 0.14, h * 0.62);
      // Deep hooded cowl & pale plague-beak mask
      roundedPoly(
        ctx,
        [
          [-w * 0.28, -h * 0.76 + bob * 0.3],
          [-w * 0.22, -h * 1.04 + bob * 0.3],
          [w * 0.24, -h * 1.02 + bob * 0.3],
          [w * 0.28, -h * 0.76 + bob * 0.3],
        ],
        '#0c1413'
      );
      // Curved ivory plague mask beak
      roundedPoly(
        ctx,
        [
          [w * 0.06, -h * 0.92 + bob * 0.3],
          [w * 0.42, -h * 0.8 + bob * 0.3],
          [w * 0.08, -h * 0.78 + bob * 0.3],
        ],
        '#d6d0c4'
      );
      drawEyeGlow(ctx, w * 0.12, -h * 0.9 + bob * 0.3, 2.8 * scale, isCharging ? '#fef08a' : trim);
      // Extended arm swinging chained brass plague censer
      const swing = isCharging ? Math.sin(t * 24) * 14 * scale : Math.sin(t * 4.5) * 9 * scale;
      const handX = w * 0.42;
      const handY = -h * 0.56 + bob * 0.3 + windupLift * 0.4;
      limb(ctx, w * 0.12, -h * 0.68 + bob * 0.3, handX, handY, 3.6 * scale, '#1e2f2d');
      const censerX = handX + swing + (isCharging ? 10 * scale : 4 * scale);
      const censerY = handY + h * 0.28;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.8 * scale;
      ctx.beginPath();
      ctx.moveTo(handX, handY);
      ctx.lineTo(censerX, censerY);
      ctx.stroke();
      // Glowing perforated brass censer orb + rising jade smoke
      ctx.fillStyle = isCharging ? 'rgba(52, 211, 153, 0.45)' : 'rgba(45, 212, 191, 0.28)';
      ctx.beginPath();
      ctx.arc(censerX, censerY, 13 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = brass;
      ctx.beginPath();
      ctx.arc(censerX, censerY, 6.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isCharging ? '#ffffff' : '#5eead4';
      ctx.beginPath();
      ctx.arc(censerX, censerY, 3.2 * scale, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'bone_colossus': {
      // OSSUARY TOMB-JUGGERNAUT: Hulking stitched-bone titan wrapped in chains wielding a cracked granite tombstone!
      const bone = pick('#dfd9cb');
      const darkBone = pick('#9e9584');
      const stone = pick('#475569');
      drawBipedLegs(ctx, -h * 0.3, w * 0.92, stridePhase * 0.72, isMoving, isAirborne, darkBone, '#57534e', 6 * scale);
      // Massive fused ribcage torso & chained spine
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.26 + bob * 0.3],
          [-w * 0.48, -h * 0.84 + bob * 0.3],
          [w * 0.44, -h * 0.84 + bob * 0.3],
          [w * 0.38, -h * 0.26 + bob * 0.3],
        ],
        '#1f2933',
        darkBone,
        2
      );
      // Bleached curved giant ribs across chest
      ctx.fillStyle = bone;
      for (let r = 0; r < 4; r++) {
        ctx.fillRect(-w * 0.34, -h * (0.76 - r * 0.11) + bob * 0.3, w * 0.68, 4.2 * scale);
      }
      // Glowing violet soul-core pulsing inside ribcage
      ctx.fillStyle = isCharging ? '#f0abfc' : '#a855f7';
      ctx.beginPath();
      ctx.arc(0, -h * 0.56 + bob * 0.3, (isCharging ? 9 : 6.5) * scale, 0, Math.PI * 2);
      ctx.fill();
      // Diagonal mortuary iron chains binding shoulders
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 3 * scale;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, -h * 0.82 + bob * 0.3);
      ctx.lineTo(w * 0.36, -h * 0.34 + bob * 0.3);
      ctx.stroke();
      ctx.setLineDash([]);
      // Horned ossuary skull cluster
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 0.84 + bob * 0.3],
          [-w * 0.2, -h * 1.08 + bob * 0.3],
          [w * 0.22, -h * 1.08 + bob * 0.3],
          [w * 0.24, -h * 0.84 + bob * 0.3],
        ],
        bone,
        darkBone,
        1.6
      );
      drawEyeGlow(ctx, w * 0.08, -h * 0.96 + bob * 0.3, 3.2 * scale, isCharging ? '#fef08a' : '#2dd4bf');
      // Enormous cracked granite tombstone greatshield/cleaver held in front!
      const slamLift = isCharging ? -h * 0.24 : isLunging ? h * 0.08 : 0;
      const slabX = w * 0.34;
      const slabY = -h * 0.78 + bob * 0.3 + slamLift;
      ctx.save();
      ctx.fillStyle = stone;
      ctx.strokeStyle = isCharging ? '#c084fc' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(slabX + w * 0.14, slabY + 10 * scale, w * 0.18, Math.PI, 0);
      ctx.lineTo(slabX + w * 0.32, slabY + h * 0.72);
      ctx.lineTo(slabX - w * 0.04, slabY + h * 0.72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Engraved glowing grave-cross on tombstone
      ctx.fillStyle = isCharging ? '#e879f9' : '#5eead4';
      ctx.fillRect(slabX + w * 0.12, slabY + 12 * scale, 3 * scale, h * 0.32);
      ctx.fillRect(slabX + w * 0.03, slabY + 22 * scale, w * 0.21, 3 * scale);
      ctx.restore();
      break;
    }

    case 'lantern_reaper': {
      // LANTERN PSYCHOPOMP: Tall hovering hooded reaper bearing a rusted scythe and soul-fire lantern!
      const hover = Math.sin(t * 4.2) * 6 * scale;
      const cloak = pick('#181129');
      const soulTeal = '#2dd4bf';
      const soulViolet = '#c084fc';
      ctx.save();
      ctx.globalAlpha *= isCharging ? 0.98 : 0.9;
      // Billowing tattered funerary shroud floating off the ground
      roundedPoly(
        ctx,
        [
          [-w * 0.3, -h * 0.84 + hover],
          [w * 0.26, -h * 0.84 + hover],
          [w * 0.44, -h * 0.08 + hover],
          [w * 0.12, -h * 0.22 + hover + Math.sin(t * 7) * 4 * scale],
          [-w * 0.14, -h * 0.05 + hover],
          [-w * 0.46, -h * 0.18 + hover],
        ],
        cloak,
        '#4c1d95',
        1.5
      );
      // Pointed psychopomp hood & spectral void face
      roundedPoly(
        ctx,
        [
          [-w * 0.32, -h * 0.8 + hover],
          [-w * 0.18, -h * 1.1 + hover],
          [w * 0.26, -h * 1.02 + hover],
          [w * 0.3, -h * 0.8 + hover],
        ],
        '#0c0717'
      );
      drawEyeGlow(ctx, w * 0.1, -h * 0.9 + hover, 3.2 * scale, isCharging ? '#ffffff' : soulTeal);
      // Sweeping rusted funeral scythe held across body
      const scytheRot = isCharging ? -0.55 : isLunging ? 0.72 : Math.sin(t * 3) * 0.08;
      ctx.save();
      ctx.translate(w * 0.06, -h * 0.56 + hover);
      ctx.rotate(scytheRot);
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.55, h * 0.28);
      ctx.lineTo(w * 0.48, -h * 0.46);
      ctx.stroke();
      // Curved glowing crescent scythe blade
      ctx.fillStyle = isCharging ? '#e9d5ff' : '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(w * 0.46, -h * 0.46);
      ctx.quadraticCurveTo(w * 0.88, -h * 0.22, w * 0.56, h * 0.12);
      ctx.quadraticCurveTo(w * 0.62, -h * 0.18, w * 0.34, -h * 0.34);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      // Extended forward hand holding blazing iron soul-lantern
      const lx = w * 0.54;
      const ly = -h * 0.52 + hover + Math.sin(t * 5) * 3 * scale;
      limb(ctx, w * 0.14, -h * 0.68 + hover, lx, ly - 10 * scale, 3 * scale, '#d6d0c4');
      ctx.fillStyle = isCharging ? 'rgba(192, 132, 252, 0.55)' : 'rgba(45, 212, 191, 0.36)';
      ctx.beginPath();
      ctx.arc(lx, ly + 4 * scale, (isCharging ? 18 : 13) * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(lx - 5 * scale, ly - 5 * scale, 10 * scale, 16 * scale);
      ctx.fillStyle = isCharging ? '#ffffff' : soulViolet;
      ctx.beginPath();
      ctx.arc(lx, ly + 3 * scale, 4 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    case 'tomb_crawler': {
      // SHROUD TOMB-CRAWLER: Hunched feral coffin-ghoul carrying a splintered coffin plank on its back & jagged bone claws!
      const skin = pick('#7d8b85');
      const shroud = pick('#334155');
      const wood = pick('#4a2e1d');
      const scramble = isMoving || isLunging ? Math.sin(t * 20) : 0;
      // Low feral scuttling limbs
      limb(ctx, -w * 0.3, -h * 0.38, -w * 0.44 - scramble * 7 * scale, 0, 3.8 * scale, skin);
      limb(ctx, -w * 0.16, -h * 0.38, -w * 0.12 + scramble * 7 * scale, 0, 3.6 * scale, '#54615c');
      limb(ctx, w * 0.22, -h * 0.42, w * 0.44 + scramble * 9 * scale, 0, 4 * scale, skin);
      // Splintered broken wooden coffin lid strapped to hunched back
      roundedPoly(
        ctx,
        [
          [-w * 0.54, -h * 0.72 + bob * 0.3],
          [-w * 0.12, -h * 1.04 + bob * 0.3],
          [w * 0.26, -h * 0.88 + bob * 0.3],
          [-w * 0.24, -h * 0.56 + bob * 0.3],
        ],
        wood,
        '#78350f',
        1.6
      );
      // Hunched feral torso wrapped in tattered burial bandages
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.66 + bob * 0.3],
          [w * 0.3, -h * 0.74 + bob * 0.3],
          [w * 0.34, -h * 0.34 + bob * 0.3],
          [-w * 0.38, -h * 0.34 + bob * 0.3],
        ],
        shroud
      );
      // Pale feral ghoul head + glowing crimson-teal predator eyes & jagged claws
      roundedPoly(
        ctx,
        [
          [w * 0.16, -h * 0.88 + bob * 0.3],
          [w * 0.52, -h * 0.8 + bob * 0.3],
          [w * 0.48, -h * 0.52 + bob * 0.3],
          [w * 0.14, -h * 0.56 + bob * 0.3],
        ],
        skin
      );
      drawEyeGlow(ctx, w * 0.34, -h * 0.74 + bob * 0.3, 2.8 * scale, isCharging ? '#ff334b' : '#5eead4');
      // Jagged leaping claws
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.4, -h * 0.2);
      ctx.lineTo(w * 0.62, -h * 0.14 + windupLift * 0.3);
      ctx.moveTo(w * 0.42, -h * 0.1);
      ctx.lineTo(w * 0.64, -h * 0.02 + windupLift * 0.3);
      ctx.stroke();
      break;
    }

    case 'magma_hound': {
      // MAGMA HELLHOUND: Low-slung basalt-armored infernal wolf with blazing molten dorsal spikes & white-hot jaws!
      const basalt = pick('#2b1c1a');
      const crust = pick('#442823');
      const run = isMoving || isLunging ? Math.sin(t * 19) : 0;
      const lavaPulse = 0.72 + Math.sin(t * 9) * 0.25;
      // Glowing ember whip-tail
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.42, -h * 0.56);
      ctx.quadraticCurveTo(-w * 0.66, -h * 0.85 + Math.sin(t * 10) * 5, -w * 0.56, -h * 1.05);
      ctx.stroke();
      // Muscular volcanic legs
      limb(ctx, -w * 0.34, -h * 0.42, -w * 0.44 - run * 8 * scale, 0, 4.4 * scale, basalt);
      limb(ctx, -w * 0.16, -h * 0.42, -w * 0.12 + run * 8 * scale, 0, 4.2 * scale, crust);
      limb(ctx, w * 0.2, -h * 0.45, w * 0.36 + run * 9 * scale, 0, 4.4 * scale, basalt);
      limb(ctx, w * 0.06, -h * 0.44, w * 0.08 - run * 8 * scale, 0, 4 * scale, crust);
      // Basalt hound body with glowing magma fissure stripe
      roundedPoly(
        ctx,
        [
          [-w * 0.46, -h * 0.72 + bob * 0.25],
          [w * 0.24, -h * 0.84 + bob * 0.25],
          [w * 0.36, -h * 0.38 + bob * 0.25],
          [-w * 0.42, -h * 0.36 + bob * 0.25],
        ],
        basalt,
        '#7c2d12',
        1.5
      );
      // Blazing magma core fissure & jagged lava dorsal spikes
      ctx.fillStyle = `rgba(251, 146, 60, ${lavaPulse})`;
      ctx.fillRect(-w * 0.32, -h * 0.6 + bob * 0.25, w * 0.5, 4 * scale);
      for (let sp = -2; sp <= 1; sp++) {
        const spx = sp * w * 0.16;
        roundedPoly(
          ctx,
          [
            [spx - 4 * scale, -h * 0.76 + bob * 0.25],
            [spx + 2 * scale, -h * 1.06 + bob * 0.25],
            [spx + 7 * scale, -h * 0.78 + bob * 0.25],
          ],
          '#fb923c',
          '#fef08a',
          1
        );
      }
      // Snarling basalt wolf skull + blazing molten jaw
      roundedPoly(
        ctx,
        [
          [w * 0.14, -h * 0.96 + bob * 0.25],
          [w * 0.56, -h * 0.8 + bob * 0.25],
          [w * 0.54, -h * 0.52 + bob * 0.25],
          [w * 0.14, -h * 0.52 + bob * 0.25],
        ],
        crust,
        '#ea580c',
        1.4
      );
      // Open fiery maw when charging/lunging
      if (isCharging || isLunging) {
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(w * 0.3, -h * 0.62 + bob * 0.25, w * 0.24, 4.5 * scale);
      }
      drawEyeGlow(ctx, w * 0.36, -h * 0.8 + bob * 0.25, 2.8 * scale, '#facc15');
      break;
    }

    case 'forge_smith': {
      // INFERNAL FORGE-SMITH: Hulking brass-aproned demon smith with horned welding mask & white-hot crucible warhammer!
      const skin = pick('#7f1d1d');
      const apron = pick('#451a03');
      const iron = pick('#44403c');
      const swing = isCharging ? -0.95 * chargeProg : isLunging ? 0.95 : Math.sin(t * 3.5) * 0.08;
      const walk = isMoving ? Math.sin(t * 8.5) : 0;
      // Heavy iron-shod boots
      limb(ctx, -w * 0.2, -h * 0.36, -w * 0.26 + walk * 7 * scale, 0, 7.2 * scale, iron);
      limb(ctx, w * 0.2, -h * 0.36, w * 0.26 - walk * 7 * scale, 0, 7.2 * scale, iron);
      // Broad demon smith torso + heavy riveted leather-brass smelter apron
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.82 + bob * 0.25],
          [w * 0.42, -h * 0.82 + bob * 0.25],
          [w * 0.36, -h * 0.28 + bob * 0.25],
          [-w * 0.36, -h * 0.28 + bob * 0.25],
        ],
        skin,
        '#450a0a',
        1.6
      );
      roundedPoly(
        ctx,
        [
          [-w * 0.26, -h * 0.72 + bob * 0.25],
          [w * 0.26, -h * 0.72 + bob * 0.25],
          [w * 0.3, -h * 0.2 + bob * 0.25],
          [-w * 0.3, -h * 0.2 + bob * 0.25],
        ],
        apron,
        '#d97706',
        1.6
      );
      // Spiked furnace pauldron
      roundedPoly(
        ctx,
        [
          [-w * 0.5, -h * 0.86 + bob * 0.25],
          [-w * 0.16, -h * 0.92 + bob * 0.25],
          [-w * 0.16, -h * 0.66 + bob * 0.25],
          [-w * 0.48, -h * 0.66 + bob * 0.25],
        ],
        iron,
        '#ea580c',
        1.4
      );
      // Horned iron foundry visor helmet + glowing slag slits
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 1.04 + bob * 0.25],
          [w * 0.24, -h * 1.04 + bob * 0.25],
          [w * 0.26, -h * 0.8 + bob * 0.25],
          [-w * 0.22, -h * 0.8 + bob * 0.25],
        ],
        iron,
        '#a8a29e',
        1.4
      );
      // Curved bull horns
      ctx.strokeStyle = '#d6d3d1';
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.18, -h * 0.98 + bob * 0.25);
      ctx.quadraticCurveTo(-w * 0.44, -h * 1.08, -w * 0.36, -h * 1.24);
      ctx.moveTo(w * 0.18, -h * 0.98 + bob * 0.25);
      ctx.quadraticCurveTo(w * 0.44, -h * 1.08, w * 0.36, -h * 1.24);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.1, -h * 0.92 + bob * 0.25, 2.7 * scale, '#fb923c');
      // White-hot Crucible Warhammer!
      ctx.save();
      ctx.translate(w * 0.24, -h * 0.68 + bob * 0.25);
      ctx.rotate(swing);
      ctx.strokeStyle = '#78716c';
      ctx.lineWidth = 4.2 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 14 * scale);
      ctx.lineTo(0, -40 * scale);
      ctx.stroke();
      // Glowing molten anvil-hammer head
      ctx.fillStyle = '#292524';
      ctx.fillRect(-15 * scale, -52 * scale, 30 * scale, 18 * scale);
      ctx.fillStyle = isCharging ? '#fef08a' : '#f97316';
      ctx.fillRect(-12 * scale, -49 * scale, 24 * scale, 5 * scale);
      ctx.fillRect(-12 * scale, -40 * scale, 24 * scale, 3.5 * scale);
      ctx.restore();
      break;
    }

    case 'cinder_seraph': {
      // CINDER SERAPH: Floating scorched-bronze cherub/wraith with 4 blazing fire-feather wings & molten halo!
      const robe = pick('#3b120e');
      const bronze = pick('#b45309');
      const flap = Math.sin(t * 10) * 11 * scale;
      const hover = Math.sin(t * 4.6) * 5 * scale;
      // Blazing twin ember-wings behind torso
      ctx.save();
      for (const side of [-1, 1]) {
        ctx.fillStyle = isCharging ? 'rgba(254, 240, 138, 0.92)' : 'rgba(249, 115, 22, 0.85)';
        ctx.beginPath();
        ctx.moveTo(side * w * 0.14, -h * 0.62 + hover);
        ctx.quadraticCurveTo(
          side * w * 0.92,
          -h * 1.12 + hover - flap,
          side * w * 1.05,
          -h * 0.68 + hover - flap * 0.5
        );
        ctx.quadraticCurveTo(side * w * 0.62, -h * 0.42 + hover, side * w * 0.16, -h * 0.46 + hover);
        ctx.closePath();
        ctx.fill();
        // Lower secondary pinion wing
        ctx.fillStyle = 'rgba(220, 38, 38, 0.72)';
        ctx.beginPath();
        ctx.moveTo(side * w * 0.12, -h * 0.48 + hover);
        ctx.lineTo(side * w * 0.76, -h * 0.3 + hover + flap * 0.4);
        ctx.lineTo(side * w * 0.24, -h * 0.26 + hover);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      // Charred flowing seraph vestments
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 0.76 + hover],
          [w * 0.24, -h * 0.76 + hover],
          [w * 0.34, -h * 0.12 + hover],
          [0, -h * 0.02 + hover + Math.sin(t * 7) * 3],
          [-w * 0.34, -h * 0.14 + hover],
        ],
        robe,
        '#ea580c',
        1.5
      );
      // Scorched bronze sun-mask + rotating blazing halo ring
      ctx.save();
      ctx.strokeStyle = isCharging ? '#fef08a' : '#fb923c';
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.ellipse(0, -h * 1.08 + hover, w * 0.36, 5.5 * scale, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = bronze;
      ctx.beginPath();
      ctx.arc(0, -h * 0.88 + hover, w * 0.24, 0, Math.PI * 2);
      ctx.fill();
      drawEyeGlow(ctx, w * 0.08, -h * 0.89 + hover, 3 * scale, '#fef08a');
      // Floating ember orb held forward when aiming
      const orbG = ctx.createRadialGradient(w * 0.38, -h * 0.56 + hover, 2, w * 0.38, -h * 0.56 + hover, 13 * scale);
      orbG.addColorStop(0, '#fef9c3');
      orbG.addColorStop(0.5, 'rgba(249, 115, 22, 0.82)');
      orbG.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = orbG;
      ctx.beginPath();
      ctx.arc(w * 0.38, -h * 0.56 + hover, (isCharging ? 15 : 10) * scale, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'slag_golem': {
      // CRUCIBLE SLAG-GOLEM: Massive walking blast-furnace juggernaut with ribbed iron grate chest overflowing with magma!
      const basalt = pick('#292120');
      const iron = pick('#57534e');
      const pulse = 0.78 + Math.sin(t * 6.5) * 0.22;
      const slamLift = isCharging ? -16 * scale * chargeProg : 0;
      const walk = isMoving ? Math.sin(t * 6.5) : 0;
      // Pillar-thick slag legs
      limb(ctx, -w * 0.24, -h * 0.36, -w * 0.28 + walk * 6 * scale, 0, 9.5 * scale, basalt);
      limb(ctx, w * 0.24, -h * 0.36, w * 0.28 - walk * 6 * scale, 0, 9.5 * scale, basalt);
      // Giant walking furnace hull
      roundedPoly(
        ctx,
        [
          [-w * 0.48, -h * 0.92 + bob * 0.2],
          [w * 0.48, -h * 0.92 + bob * 0.2],
          [w * 0.42, -h * 0.3 + bob * 0.2],
          [-w * 0.42, -h * 0.3 + bob * 0.2],
        ],
        basalt,
        iron,
        2
      );
      // Open blazing furnace cauldron chest behind vertical iron grate bars!
      ctx.fillStyle = `rgba(251, 146, 60, ${pulse})`;
      ctx.fillRect(-w * 0.26, -h * 0.76 + bob * 0.2, w * 0.52, h * 0.3);
      ctx.fillStyle = `rgba(254, 240, 138, ${pulse * 0.85})`;
      ctx.fillRect(-w * 0.16, -h * 0.7 + bob * 0.2, w * 0.32, h * 0.16);
      ctx.fillStyle = '#1c1917';
      for (let gx = -w * 0.18; gx <= w * 0.18; gx += w * 0.12) {
        ctx.fillRect(gx - 2 * scale, -h * 0.77 + bob * 0.2, 4 * scale, h * 0.32);
      }
      // Twin smokestack exhaust chimneys on shoulders
      ctx.fillStyle = iron;
      ctx.fillRect(-w * 0.44, -h * 1.12 + bob * 0.2, 10 * scale, 18 * scale);
      ctx.fillRect(w * 0.34, -h * 1.12 + bob * 0.2, 10 * scale, 18 * scale);
      ctx.fillStyle = 'rgba(251, 146, 60, 0.78)';
      ctx.fillRect(-w * 0.42, -h * 1.14 + bob * 0.2, 6 * scale, 4 * scale);
      ctx.fillRect(w * 0.36, -h * 1.14 + bob * 0.2, 6 * scale, 4 * scale);
      // Sunken iron crucible head & single blazing furnace eye
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 1.06 + bob * 0.2],
          [w * 0.22, -h * 1.06 + bob * 0.2],
          [w * 0.24, -h * 0.86 + bob * 0.2],
          [-w * 0.24, -h * 0.86 + bob * 0.2],
        ],
        iron,
        '#292524',
        1.5
      );
      drawEyeGlow(ctx, w * 0.06, -h * 0.96 + bob * 0.2, 3.6 * scale, '#facc15');
      // Colossal molten slag fists
      limb(ctx, -w * 0.46, -h * 0.76 + bob * 0.2, -w * 0.58, -h * 0.32 + slamLift, 8.5 * scale, basalt);
      limb(ctx, w * 0.46, -h * 0.76 + bob * 0.2, w * 0.58, -h * 0.32 + slamLift, 8.5 * scale, '#c2410c');
      break;
    }

    case 'frost_reaper': {
      // RIME SCYTHE-WRAITH: Hovering gothic winter specter in tattered frost-velvet shroud wielding a giant crescent glacier-scythe!
      const cloak = pick('#0f2342');
      const trim = pick('#7dd3fc');
      const hover = Math.sin(t * 4.2 + enemy.id) * 6 * scale;
      const sway = Math.sin(t * 5.4) * 5 * scale;
      const swing = isCharging ? -0.95 * chargeProg : isLunging ? 1.15 : -0.18 + Math.sin(t * 3.1) * 0.08;
      // Billowing tattered frost cloak tails
      roundedPoly(
        ctx,
        [
          [-w * 0.36, -h * 0.88 + hover],
          [w * 0.34, -h * 0.88 + hover],
          [w * 0.48 + sway * 0.4, -h * 0.1 + hover],
          [w * 0.16 + sway, -h * 0.22 + hover],
          [-w * 0.08 + sway * 0.6, -h * 0.04 + hover],
          [-w * 0.46 + sway * 0.3, -h * 0.18 + hover],
        ],
        cloak,
        trim,
        1.5
      );
      // Spectral silver rib-plate & frost pauldrons
      roundedPoly(
        ctx,
        [
          [-w * 0.3, -h * 0.84 + hover],
          [w * 0.3, -h * 0.84 + hover],
          [w * 0.22, -h * 0.5 + hover],
          [-w * 0.22, -h * 0.5 + hover],
        ],
        '#1e3a5f',
        '#bae6fd',
        1.4
      );
      // Pointed gothic cowl hood with dark hollow void & glowing glacial eyes
      roundedPoly(
        ctx,
        [
          [-w * 0.26, -h * 0.86 + hover],
          [-w * 0.04, -h * 1.16 + hover],
          [w * 0.28, -h * 0.92 + hover],
          [w * 0.22, -h * 0.74 + hover],
          [-w * 0.22, -h * 0.74 + hover],
        ],
        cloak,
        '#bae6fd',
        1.5
      );
      ctx.fillStyle = '#030a18';
      ctx.beginPath();
      ctx.arc(w * 0.06, -h * 0.9 + hover, 8.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      drawEyeGlow(ctx, w * 0.1, -h * 0.91 + hover, 2.8 * scale, '#38bdf8');
      // Towering Crescent Glacier-Scythe!
      ctx.save();
      ctx.translate(w * 0.26, -h * 0.64 + hover);
      ctx.rotate(swing);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 22 * scale);
      ctx.lineTo(0, -34 * scale);
      ctx.stroke();
      ctx.fillStyle = isCharging ? '#e0f2fe' : '#7dd3fc';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -34 * scale);
      ctx.quadraticCurveTo(30 * scale, -34 * scale, 34 * scale, -6 * scale);
      ctx.quadraticCurveTo(16 * scale, -22 * scale, 0, -24 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'ice_lancer': {
      // CITADEL FROST-LANCER: Ornate silver-and-cobalt gothic halberd knight with plumed helm & crystalline lance!
      const steel = pick('#334e70');
      const cobalt = pick('#1e3a8a');
      const walk = isMoving ? Math.sin(t * 8.5) : 0;
      const thrustOffset = isCharging ? -10 * scale * chargeProg : isLunging ? 18 * scale : 0;
      // Armored greaves
      limb(ctx, -w * 0.16, -h * 0.34, -w * 0.2 + walk * 7 * scale, 0, 6.5 * scale, steel);
      limb(ctx, w * 0.16, -h * 0.34, w * 0.2 - walk * 7 * scale, 0, 6.5 * scale, steel);
      // Flowing cobalt surcoat cape
      roundedPoly(
        ctx,
        [
          [-w * 0.32, -h * 0.8 + bob * 0.25],
          [-w * 0.08, -h * 0.8 + bob * 0.25],
          [-w * 0.24, -h * 0.16 + bob * 0.25],
          [-w * 0.46, -h * 0.2 + bob * 0.25],
        ],
        cobalt,
        '#7dd3fc',
        1.3
      );
      // Gothic fluted silver breastplate & sharp frost pauldrons
      roundedPoly(
        ctx,
        [
          [-w * 0.28, -h * 0.82 + bob * 0.25],
          [w * 0.28, -h * 0.82 + bob * 0.25],
          [w * 0.22, -h * 0.32 + bob * 0.25],
          [-w * 0.22, -h * 0.32 + bob * 0.25],
        ],
        steel,
        '#bae6fd',
        1.6
      );
      // Pointed Frostwarden knight greathelm & flowing azure plume
      roundedPoly(
        ctx,
        [
          [-w * 0.2, -h * 1.06 + bob * 0.25],
          [w * 0.18, -h * 1.04 + bob * 0.25],
          [w * 0.26, -h * 0.86 + bob * 0.25],
          [-w * 0.2, -h * 0.82 + bob * 0.25],
        ],
        '#475569',
        '#e0f2fe',
        1.5
      );
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.08, -h * 1.05 + bob * 0.25);
      ctx.quadraticCurveTo(-w * 0.38, -h * 1.18, -w * 0.44, -h * 0.92);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.12, -h * 0.93 + bob * 0.25, 2.5 * scale, '#7dd3fc');
      // Gleaming Crystalline Glacier Lance!
      const lx = w * 0.16 + thrustOffset;
      const ly = -h * 0.58 + bob * 0.25;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.moveTo(lx - 26 * scale, ly + 4 * scale);
      ctx.lineTo(lx + 36 * scale, ly - 2 * scale);
      ctx.stroke();
      roundedPoly(
        ctx,
        [
          [lx + 24 * scale, ly - 9 * scale],
          [lx + 54 * scale, ly - 2 * scale],
          [lx + 24 * scale, ly + 5 * scale],
        ],
        isCharging ? '#f0f9ff' : '#38bdf8',
        '#e0f2fe',
        1.4
      );
      break;
    }

    case 'crystal_gargoyle': {
      // GLACIAL SPIRE-GARGOYLE: Faceted ice-stone winged gothic cathedral gargoyle with crystalline horns & frost wings!
      const stone = pick('#1e3a5f');
      const ice = pick('#7dd3fc');
      const flap = Math.sin(t * 9.5 + enemy.id) * 14 * scale;
      const hover = Math.sin(t * 3.8 + enemy.id) * 5 * scale;
      // Sweeping faceted crystal bat-wings
      roundedPoly(
        ctx,
        [
          [-w * 0.16, -h * 0.66 + hover],
          [-w * 0.88, -h * 1.04 + hover - flap],
          [-w * 0.72, -h * 0.44 + hover - flap * 0.4],
          [-w * 0.36, -h * 0.56 + hover],
        ],
        '#0c2444',
        ice,
        1.6
      );
      roundedPoly(
        ctx,
        [
          [w * 0.16, -h * 0.66 + hover],
          [w * 0.82, -h * 1.02 + hover - flap],
          [w * 0.66, -h * 0.44 + hover - flap * 0.4],
          [w * 0.34, -h * 0.56 + hover],
        ],
        '#0c2444',
        ice,
        1.6
      );
      // Armored glacial-granite gargoyle torso & talons
      roundedPoly(
        ctx,
        [
          [-w * 0.3, -h * 0.8 + hover],
          [w * 0.3, -h * 0.8 + hover],
          [w * 0.24, -h * 0.28 + hover],
          [-w * 0.24, -h * 0.28 + hover],
        ],
        stone,
        '#bae6fd',
        1.6
      );
      limb(ctx, -w * 0.16, -h * 0.3 + hover, -w * 0.24, -h * 0.08 + hover, 5 * scale, stone);
      limb(ctx, w * 0.16, -h * 0.3 + hover, w * 0.24, -h * 0.08 + hover, 5 * scale, stone);
      // Horned crystalline gargoyle head & glowing cyan maw
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 1.0 + hover],
          [w * 0.24, -h * 0.98 + hover],
          [w * 0.28, -h * 0.78 + hover],
          [-w * 0.2, -h * 0.78 + hover],
        ],
        '#284b76',
        '#e0f2fe',
        1.5
      );
      // Crystal spire horns
      ctx.fillStyle = '#bae6fd';
      ctx.beginPath();
      ctx.moveTo(-w * 0.16, -h * 0.98 + hover);
      ctx.lineTo(-w * 0.34, -h * 1.24 + hover);
      ctx.lineTo(-w * 0.04, -h * 0.98 + hover);
      ctx.moveTo(w * 0.12, -h * 0.98 + hover);
      ctx.lineTo(w * 0.28, -h * 1.22 + hover);
      ctx.lineTo(w * 0.22, -h * 0.96 + hover);
      ctx.fill();
      drawEyeGlow(ctx, w * 0.14, -h * 0.88 + hover, 2.8 * scale, isCharging ? '#ffffff' : '#38bdf8');
      break;
    }

    case 'snow_warg': {
      // TUNDRA FROST-WARG: Pale frost-armored gothic winter direwolf with jagged icicle spine & glacial fangs!
      const fur = pick('#cbd5e1');
      const under = pick('#334e70');
      const run = isMoving ? Math.sin(t * 14) : 0;
      const crouch = isCharging ? 5 * scale * chargeProg : 0;
      // Swift wolf legs
      limb(ctx, -w * 0.32, -h * 0.38 + crouch, -w * 0.4 + run * 11 * scale, 0, 5.2 * scale, under);
      limb(ctx, -w * 0.16, -h * 0.38 + crouch, -w * 0.12 - run * 10 * scale, 0, 5.2 * scale, fur);
      limb(ctx, w * 0.18, -h * 0.38 + crouch, w * 0.14 + run * 10 * scale, 0, 5.2 * scale, under);
      limb(ctx, w * 0.32, -h * 0.38 + crouch, w * 0.4 - run * 11 * scale, 0, 5.2 * scale, fur);
      // Muscular winter wolf body & snow-plume tail
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.72 + crouch],
          [w * 0.36, -h * 0.78 + crouch],
          [w * 0.38, -h * 0.34 + crouch],
          [-w * 0.38, -h * 0.36 + crouch],
        ],
        fur,
        '#7dd3fc',
        1.5
      );
      // Jagged ice-crystal dorsal mane spikes along back
      ctx.fillStyle = '#7dd3fc';
      for (let sp = -2; sp <= 1; sp++) {
        const spx = sp * w * 0.16;
        ctx.beginPath();
        ctx.moveTo(spx - 5 * scale, -h * 0.72 + crouch);
        ctx.lineTo(spx - 1 * scale, -h * 1.02 + crouch);
        ctx.lineTo(spx + 6 * scale, -h * 0.72 + crouch);
        ctx.closePath();
        ctx.fill();
      }
      // Snarling direwolf head, pointed frost ears & glowing cyan eyes
      roundedPoly(
        ctx,
        [
          [w * 0.22, -h * 0.94 + crouch],
          [w * 0.62, -h * 0.78 + crouch],
          [w * 0.56, -h * 0.54 + crouch],
          [w * 0.2, -h * 0.56 + crouch],
        ],
        '#e2e8f0',
        '#38bdf8',
        1.5
      );
      drawEyeGlow(ctx, w * 0.42, -h * 0.8 + crouch, 2.6 * scale, '#38bdf8');
      break;
    }

    case 'blood_sommelier': {
      // CRIMSON WINE-SOMMELIER: Floor-length burgundy tailcoat, silk top-hat, crimson monocle & silver tray with glowing Crystal Blood-Decanter!
      const coat = pick('#5b0e20');
      const trim = '#f5c451';
      drawBipedLegs(ctx, -h * 0.32, w * 0.85, stridePhase, isMoving, isAirborne, '#160d18', '#09050b', 4.8 * scale);
      // Fluttering split burgundy tailcoat tails
      const tailWave = Math.sin(t * 6.5 + enemy.id) * 4 * scale;
      roundedPoly(
        ctx,
        [
          [-w * 0.34, -h * 0.44 + bob],
          [-w * 0.14, -h * 0.44 + bob],
          [-w * 0.28 + tailWave, -h * 0.08],
          [-w * 0.46 + tailWave, -h * 0.1],
        ],
        '#430916',
        trim,
        1.2
      );
      // Tailored velvet coat torso + crisp ivory waistcoat + gold lapel braid
      roundedPoly(
        ctx,
        [
          [-w * 0.34, -h * 0.78 + bob],
          [w * 0.32, -h * 0.78 + bob],
          [w * 0.28, -h * 0.3],
          [-w * 0.32, -h * 0.3],
        ],
        coat,
        trim,
        1.5
      );
      roundedPoly(
        ctx,
        [
          [-w * 0.1, -h * 0.77 + bob],
          [w * 0.14, -h * 0.77 + bob],
          [w * 0.12, -h * 0.44 + bob],
          [-w * 0.08, -h * 0.44 + bob],
        ],
        '#f8fafc'
      );
      // Crimson silk bow-tie
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(-w * 0.08, -h * 0.76 + bob, w * 0.22, 4 * scale);

      // Pale aristocratic head + tall silk top-hat with crimson ribbon + glowing crimson monocle
      roundedPoly(
        ctx,
        [
          [-w * 0.2, -h * 0.96 + bob],
          [w * 0.22, -h * 0.96 + bob],
          [w * 0.22, -h * 0.78 + bob],
          [-w * 0.2, -h * 0.78 + bob],
        ],
        pick('#ece5df'),
        '#2b1019',
        1.3
      );
      // Silk top-hat brim & crown
      ctx.fillStyle = '#140c18';
      ctx.fillRect(-w * 0.34, -h * 0.97 + bob, w * 0.68, 4 * scale);
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 1.2 + bob],
          [w * 0.24, -h * 1.2 + bob],
          [w * 0.21, -h * 0.96 + bob],
          [-w * 0.21, -h * 0.96 + bob],
        ],
        '#1a1020',
        '#4c1d2e',
        1.3
      );
      ctx.fillStyle = '#be123c';
      ctx.fillRect(-w * 0.22, -h * 1.02 + bob, w * 0.44, 4.5 * scale);
      // Gold-rimmed crimson monocle
      ctx.strokeStyle = trim;
      ctx.lineWidth = 1.6 * scale;
      ctx.beginPath();
      ctx.arc(w * 0.11, -h * 0.87 + bob, 4.2 * scale, 0, Math.PI * 2);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.11, -h * 0.87 + bob, 2.7 * scale, isCharging ? '#ffffff' : '#ff244e');

      // Extended arm bearing Silver Tray + Glowing Crystal Blood-Decanter
      const trayTilt = isCharging ? -0.32 : 0;
      ctx.save();
      ctx.translate(w * 0.36, -h * 0.56 + bob + windupLift * 0.45);
      ctx.rotate(trayTilt);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-10 * scale, 0, 24 * scale, 3 * scale);
      // Crystal decanter bottle filled with glowing crimson vintage
      roundedPoly(
        ctx,
        [
          [-4 * scale, -14 * scale],
          [2 * scale, -14 * scale],
          [6 * scale, -4 * scale],
          [6 * scale, 0],
          [-7 * scale, 0],
          [-7 * scale, -4 * scale],
        ],
        '#be123c',
        '#fde68a',
        1.3
      );
      drawEyeGlow(ctx, -0.5 * scale, -6 * scale, 3.6 * scale, '#ff2e55');
      // Wine goblet next to decanter
      ctx.fillStyle = trim;
      ctx.fillRect(8 * scale, -7 * scale, 5 * scale, 4 * scale);
      ctx.fillRect(10 * scale, -3 * scale, 1.5 * scale, 3 * scale);
      ctx.restore();
      break;
    }

    case 'porcelain_dancer': {
      // MASQUERADE WALTZ-DANCER: Flared crimson-and-black ballroom gown, porcelain Venetian mask, silk ribbons & twin curved opera sabers!
      const gown = pick('#881337');
      const gold = '#f5c451';
      const spinGlow = enemy.lungeTimer > 0;
      const ribbonWave = Math.sin(t * 9 + enemy.id) * 6 * scale;

      // Flowing trailing rose-silk ballroom ribbons
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.18, -h * 0.64 + bob);
      ctx.quadraticCurveTo(-w * 0.58, -h * 0.52 + ribbonWave, -w * 0.84, -h * 0.34 - ribbonWave * 0.6);
      ctx.stroke();

      // Delicate dancer legs en pointe
      drawBipedLegs(ctx, -h * 0.28, w * 0.72, stridePhase * 1.35, isMoving, isAirborne, '#f1e6e1', '#1c101b', 3.6 * scale);

      // Flared layered crimson-and-obsidian velvet ballroom skirt with gold lace trim
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 0.52 + bob],
          [w * 0.24, -h * 0.52 + bob],
          [w * 0.52, -h * 0.22 + bob * 0.4],
          [-w * 0.52, -h * 0.22 + bob * 0.4],
        ],
        gown,
        gold,
        1.6
      );
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 0.52 + bob],
          [w * 0.22, -h * 0.52 + bob],
          [w * 0.36, -h * 0.28 + bob * 0.4],
          [-w * 0.36, -h * 0.28 + bob * 0.4],
        ],
        '#1b0f1e',
        '#be123c',
        1.2
      );
      // Cinched obsidian corset bodice
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 0.78 + bob],
          [w * 0.24, -h * 0.78 + bob],
          [w * 0.18, -h * 0.5 + bob],
          [-w * 0.18, -h * 0.5 + bob],
        ],
        '#160c19',
        gold,
        1.3
      );

      // Porcelain Venetian Half-Mask Head + Burgundy Feather Plume
      roundedPoly(
        ctx,
        [
          [-w * 0.18, -h * 0.99 + bob],
          [w * 0.22, -h * 0.99 + bob],
          [w * 0.21, -h * 0.8 + bob],
          [-w * 0.18, -h * 0.8 + bob],
        ],
        '#f8fafc',
        gold,
        1.5
      );
      // Sweeping scarlet masque plume
      roundedPoly(
        ctx,
        [
          [-w * 0.08, -h * 0.99 + bob],
          [-w * 0.44, -h * 1.24 + bob + ribbonWave * 0.3],
          [-w * 0.18, -h * 1.06 + bob],
          [w * 0.06, -h * 1.0 + bob],
        ],
        '#e11d48',
        gold,
        1.1
      );
      drawEyeGlow(ctx, w * 0.11, -h * 0.9 + bob, 2.6 * scale, spinGlow || isCharging ? '#fde047' : '#ff244e');

      // Twin Curved Gilded Opera Sabers (cross during telegraph, slash forward on lunge!)
      const saberAng = spinGlow ? 0.85 : isCharging ? -0.75 : 0.15;
      ctx.save();
      ctx.translate(w * 0.26, -h * 0.64 + bob + windupLift * 0.5);
      ctx.rotate(saberAng);
      roundedPoly(
        ctx,
        [
          [0, 2 * scale],
          [w * 0.78, -8 * scale],
          [w * 0.88, -3 * scale],
          [w * 0.22, 5 * scale],
        ],
        '#f8fafc',
        gold,
        1.5
      );
      ctx.restore();
      ctx.save();
      ctx.translate(-w * 0.24, -h * 0.64 + bob);
      ctx.rotate(-saberAng * 0.7 - 0.35);
      roundedPoly(
        ctx,
        [
          [0, 2 * scale],
          [-w * 0.66, -7 * scale],
          [-w * 0.74, -2 * scale],
          [-w * 0.18, 5 * scale],
        ],
        '#e2e8f0',
        '#fb7185',
        1.3
      );
      ctx.restore();
      break;
    }

    case 'portrait_specter': {
      // HAUNTED PORTRAIT-WRAITH: Floating ornate antique gold baroque picture frame with pale ghostly noble bursting out of the crimson canvas!
      const hover = Math.sin(t * 3.2 + enemy.id) * 6 * scale;
      const tilt = Math.sin(t * 2.1 + enemy.id) * 0.07;
      const gold = '#e5b343';

      ctx.save();
      ctx.translate(0, -h * 0.52 + hover);
      ctx.rotate(tilt);

      // Ornate Baroque Gold Picture Frame
      roundedPoly(
        ctx,
        [
          [-w * 0.52, -h * 0.5],
          [w * 0.52, -h * 0.5],
          [w * 0.52, h * 0.44],
          [-w * 0.52, h * 0.44],
        ],
        '#7c5318',
        gold,
        2.6
      );
      // Carved corner gold medallions
      ctx.fillStyle = '#fde68a';
      for (const [cx, cy] of [
        [-w * 0.48, -h * 0.46],
        [w * 0.48, -h * 0.46],
        [-w * 0.48, h * 0.4],
        [w * 0.48, h * 0.4],
      ]) {
        ctx.beginPath();
        ctx.arc(cx, cy, 4 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      // Dark Crimson Velvet Painted Canvas Interior
      ctx.fillStyle = '#240712';
      ctx.fillRect(-w * 0.38, -h * 0.36, w * 0.76, h * 0.66);
      // Spectral violet-crimson mist swirling out of canvas
      ctx.fillStyle = 'rgba(192, 132, 252, 0.24)';
      ctx.beginPath();
      ctx.arc(w * 0.06, -h * 0.04, w * 0.34, 0, Math.PI * 2);
      ctx.fill();

      // Ghostly Aristocrat Bust Bursting Forward Out of the Frame!
      const surge = isCharging ? 7 * scale : Math.sin(t * 4.5 + enemy.id) * 3 * scale;
      roundedPoly(
        ctx,
        [
          [-w * 0.16 + surge, -h * 0.12],
          [w * 0.32 + surge, -h * 0.1],
          [w * 0.26 + surge, h * 0.28],
          [-w * 0.2 + surge, h * 0.24],
        ],
        'rgba(226, 214, 245, 0.78)',
        '#c084fc',
        1.4
      );
      // Powdered-wig spectral head leaning past frame edge
      roundedPoly(
        ctx,
        [
          [-w * 0.1 + surge, -h * 0.32],
          [w * 0.3 + surge, -h * 0.32],
          [w * 0.34 + surge, -h * 0.1],
          [-w * 0.08 + surge, -h * 0.1],
        ],
        'rgba(243, 232, 255, 0.9)',
        '#a855f7',
        1.4
      );
      // Reaching spectral claws bursting toward hero
      limb(ctx, w * 0.22 + surge, h * 0.04, w * 0.68 + surge, -h * 0.06 + windupLift * 0.4, 3.6 * scale, 'rgba(233, 213, 255, 0.85)');
      limb(ctx, w * 0.18 + surge, h * 0.14, w * 0.62 + surge, h * 0.16, 3.2 * scale, 'rgba(216, 180, 254, 0.78)');
      drawEyeGlow(ctx, w * 0.2 + surge, -h * 0.22, 3.2 * scale, isCharging ? '#ffffff' : '#ff2e63');
      ctx.restore();
      break;
    }

    case 'crimson_knight': {
      // GILDED SANGUINE HALBERDIER: Fluted obsidian-and-crimson royal plate armor, tall burgundy plume & colossal Gilded Rose-Halberd!
      const plate = pick('#231320');
      const crimson = pick('#881337');
      const gold = '#f5c451';

      // Crimson velvet half-mantle
      drawFlowingCape(ctx, -w * 0.16, -h * 0.84 + bob, w * 0.92, h * 0.76, t * 1.15, crimson, gold);
      drawBipedLegs(ctx, -h * 0.34, w * 0.95, stridePhase * 0.85, isMoving, isAirborne, '#1a0e19', '#3b1526', 6.5 * scale);

      // Fluted Obsidian-Crimson Breastplate + Gold Rose Filigree Pauldrons
      roundedPoly(
        ctx,
        [
          [-w * 0.4, -h * 0.8 + bob],
          [w * 0.4, -h * 0.8 + bob],
          [w * 0.34, -h * 0.3],
          [-w * 0.34, -h * 0.3],
        ],
        plate,
        gold,
        1.8
      );
      // Crimson chest surcoat panel + gold rose chevron
      roundedPoly(
        ctx,
        [
          [-w * 0.18, -h * 0.78 + bob],
          [w * 0.18, -h * 0.78 + bob],
          [w * 0.14, -h * 0.32],
          [-w * 0.14, -h * 0.32],
        ],
        crimson,
        gold,
        1.2
      );
      // Heavy gilded shoulder pauldrons
      roundedPoly(
        ctx,
        [
          [-w * 0.48, -h * 0.82 + bob],
          [-w * 0.2, -h * 0.84 + bob],
          [-w * 0.24, -h * 0.66 + bob],
          [-w * 0.46, -h * 0.68 + bob],
        ],
        '#3a1426',
        gold,
        1.5
      );
      roundedPoly(
        ctx,
        [
          [w * 0.2, -h * 0.84 + bob],
          [w * 0.48, -h * 0.82 + bob],
          [w * 0.46, -h * 0.68 + bob],
          [w * 0.24, -h * 0.66 + bob],
        ],
        '#3a1426',
        gold,
        1.5
      );

      // Pointed Gothic Sallet Visor Helm + Flowing Tall Burgundy Plume
      roundedPoly(
        ctx,
        [
          [-w * 0.26, -h * 1.02 + bob],
          [w * 0.22, -h * 1.0 + bob],
          [w * 0.34, -h * 0.86 + bob],
          [w * 0.2, -h * 0.79 + bob],
          [-w * 0.28, -h * 0.8 + bob],
        ],
        '#2c1728',
        gold,
        1.6
      );
      // Tall flowing crimson helmet plume
      const plumeSway = Math.sin(t * 5.2 + enemy.id) * 4 * scale;
      roundedPoly(
        ctx,
        [
          [-w * 0.04, -h * 1.02 + bob],
          [-w * 0.36 + plumeSway, -h * 1.26 + bob],
          [-w * 0.56 + plumeSway, -h * 1.06 + bob],
          [-w * 0.22, -h * 0.98 + bob],
        ],
        '#be123c',
        '#fda4af',
        1.2
      );
      // Glowing crimson visor slit
      drawEyeGlow(ctx, w * 0.16, -h * 0.9 + bob, 3.0 * scale, isCharging ? '#ffffff' : '#ff244e');

      // Colossal Gilded Rose-Halberd
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.54 + bob + windupLift * 0.6);
      ctx.rotate(isCharging ? -0.62 : isSwinging ? 0.95 : 0.08);
      // Long gold-bound ebony haft
      ctx.fillStyle = '#3b1526';
      ctx.fillRect(-2.5 * scale, -h * 0.62, 5 * scale, h * 0.94);
      ctx.fillStyle = gold;
      ctx.fillRect(-3.5 * scale, -h * 0.42, 7 * scale, 5 * scale);
      // Crescent crimson-steel halberd axe blade + gilded spear point
      roundedPoly(
        ctx,
        [
          [2 * scale, -h * 0.58],
          [w * 0.54, -h * 0.66],
          [w * 0.62, -h * 0.42],
          [w * 0.32, -h * 0.32],
          [2 * scale, -h * 0.4],
        ],
        '#e2e8f0',
        '#be123c',
        1.7
      );
      roundedPoly(
        ctx,
        [
          [-4 * scale, -h * 0.62],
          [0, -h * 0.86],
          [4 * scale, -h * 0.62],
        ],
        gold,
        '#78350f',
        1.2
      );
      ctx.restore();
      break;
    }

    case 'abyssal_angler': {
      // ABYSSAL ANGLER: Hulking deep-sea jaw-beast with glowing gold-cyan lantern lure
      const bodyCol = '#0b2f3a';
      const finCol = '#155e75';
      const jawOpen = isCharging || isSwinging ? 8 * scale : 2 * scale;
      // Round armored deep-sea body & dorsal fin
      roundedPoly(
        ctx,
        [
          [-w * 0.48, -h * 0.48 + bob],
          [-w * 0.16, -h * 0.9 + bob],
          [w * 0.4, -h * 0.78 + bob],
          [w * 0.46, -h * 0.2 + bob],
          [-w * 0.36, -h * 0.14 + bob],
        ],
        bodyCol,
        '#2dd4bf',
        1.6
      );
      // Spiny dorsal crest
      roundedPoly(
        ctx,
        [
          [-w * 0.32, -h * 0.84 + bob],
          [-w * 0.08, -h * 1.05 + bob],
          [w * 0.14, -h * 0.84 + bob],
        ],
        finCol,
        '#061a21',
        1.3
      );
      // Wide snapping fang jaw
      roundedPoly(
        ctx,
        [
          [w * 0.14, -h * 0.38 + bob + jawOpen],
          [w * 0.5, -h * 0.42 + bob + jawOpen],
          [w * 0.42, -h * 0.16 + bob + jawOpen],
          [w * 0.1, -h * 0.2 + bob + jawOpen],
        ],
        '#062028',
        '#f8fafc',
        1.4
      );
      // Curved bioluminescent angler lure stalk & bright gold-cyan bulb
      ctx.strokeStyle = '#5eead4';
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.1, -h * 0.84 + bob);
      ctx.quadraticCurveTo(w * 0.48, -h * 1.18 + bob, w * 0.56, -h * 0.76 + bob);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.56, -h * 0.76 + bob, isCharging ? 7.5 * scale : 5.2 * scale, '#f5c451');
      drawEyeGlow(ctx, w * 0.26, -h * 0.62 + bob, 3.2 * scale, '#2dd4bf');
      break;
    }

    case 'pelagian_trident_guard': {
      // PELAGIAN TRIDENT GUARD: Mutated gilded sea-warrior with frontal shell-gold tower shield & trident
      const teal = '#0e4857';
      const gold = '#d9a441';
      // Armored torso & sea-fin crest helm
      roundedPoly(
        ctx,
        [
          [-w * 0.32, -h * 0.8 + bob],
          [w * 0.3, -h * 0.8 + bob],
          [w * 0.26, -h * 0.08],
          [-w * 0.28, -h * 0.08],
        ],
        teal,
        gold,
        1.8
      );
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 0.98 + bob],
          [0, -h * 1.16 + bob],
          [w * 0.22, -h * 0.96 + bob],
          [w * 0.18, -h * 0.78 + bob],
          [-w * 0.2, -h * 0.78 + bob],
        ],
        '#155e75',
        gold,
        1.6
      );
      drawEyeGlow(ctx, w * 0.1, -h * 0.89 + bob, 3.0 * scale, isCharging ? '#ffffff' : '#2dd4bf');
      // Frontal Gilded Shell Tower Shield (visually signals shieldActive poise!)
      roundedPoly(
        ctx,
        [
          [w * 0.18, -h * 0.78 + bob],
          [w * 0.44, -h * 0.72 + bob],
          [w * 0.42, -h * 0.16 + bob],
          [w * 0.2, -h * 0.14 + bob],
        ],
        enemy.shieldActive ? '#f5c451' : '#7c5d24',
        '#08242c',
        1.8
      );
      // Crystal-Tipped Pelagian Trident
      ctx.save();
      ctx.translate(w * 0.08, -h * 0.56 + bob);
      ctx.rotate(isCharging ? -0.45 : isSwinging ? 0.88 : 0.12);
      ctx.fillStyle = gold;
      ctx.fillRect(-2 * scale, -h * 0.54, 4 * scale, h * 0.92);
      ctx.fillStyle = '#2dd4bf';
      ctx.fillRect(-8 * scale, -h * 0.62, 16 * scale, 10 * scale);
      ctx.restore();
      break;
    }

    case 'pelagian_crystal_mage': {
      // PELAGIAN CRYSTAL MAGE: Floating mutated sea-arcanist in gold-trimmed robes with orbiting crystal prism
      const hover = Math.sin(t * 4.6 + enemy.id) * 6 * scale;
      const gold = '#f5c451';
      // Flowing floating robe
      roundedPoly(
        ctx,
        [
          [-w * 0.3, -h * 0.8 + hover],
          [w * 0.3, -h * 0.8 + hover],
          [w * 0.42, -h * 0.1 + hover],
          [0, -h * 0.24 + hover],
          [-w * 0.42, -h * 0.1 + hover],
        ],
        '#0c3b4a',
        gold,
        1.6
      );
      // Crowned crystalline hood
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 0.82 + hover],
          [0, -h * 1.12 + hover],
          [w * 0.24, -h * 0.82 + hover],
        ],
        '#155e75',
        '#2dd4bf',
        1.5
      );
      drawEyeGlow(ctx, w * 0.08, -h * 0.9 + hover, 3.2 * scale, isCharging ? '#ffffff' : gold);
      // Floating Greed-Crystal Focus Prism in front of mage
      const orbX = w * 0.46;
      const orbY = -h * 0.62 + hover + Math.sin(t * 6.5) * 4 * scale;
      roundedPoly(
        ctx,
        [
          [orbX, orbY - 10 * scale],
          [orbX + 7 * scale, orbY],
          [orbX, orbY + 10 * scale],
          [orbX - 7 * scale, orbY],
        ],
        isCharging ? '#ffffff' : '#2dd4bf',
        gold,
        1.5
      );
      break;
    }

    case 'pelagian_abyss_reaver': {
      // PELAGIAN ABYSS REAVER: Sleek amphibious hunter with finned dorsal silhouette & twin crystal daggers
      const crouch = isCharging ? 6 * scale : 0;
      const gold = '#f5c451';
      roundedPoly(
        ctx,
        [
          [-w * 0.36, -h * 0.72 + bob + crouch],
          [w * 0.28, -h * 0.82 + bob + crouch],
          [w * 0.34, -h * 0.14],
          [-w * 0.28, -h * 0.14],
        ],
        '#0a3442',
        '#2dd4bf',
        1.6
      );
      // Swept shark-fin head crest
      roundedPoly(
        ctx,
        [
          [-w * 0.28, -h * 0.92 + bob + crouch],
          [-w * 0.46, -h * 1.08 + bob + crouch],
          [w * 0.24, -h * 0.94 + bob + crouch],
          [w * 0.22, -h * 0.76 + bob + crouch],
        ],
        '#134e5e',
        gold,
        1.4
      );
      drawEyeGlow(ctx, w * 0.16, -h * 0.86 + bob + crouch, 3.2 * scale, isCharging ? '#ffffff' : '#f5c451');
      // Twin glowing tide-crystal daggers
      ctx.save();
      ctx.translate(w * 0.3, -h * 0.52 + bob + crouch);
      ctx.rotate(isSwinging ? 0.95 : -0.25);
      roundedPoly(
        ctx,
        [
          [-2 * scale, 4 * scale],
          [3 * scale, 4 * scale],
          [20 * scale, -10 * scale],
        ],
        '#5eead4',
        gold,
        1.3
      );
      ctx.restore();
      break;
    }

    case 'ironhorn_bone_shaman': {
      // IRONHORN BONE-SHAMAN: Floating antler-masked bloodclan mystic with 3 orbiting fire-spirit skulls & bone totem staff!
      const floatY = Math.sin(t * 4.1 + enemy.id) * 6 * scale;
      // Tattered Crimson Ritual Robe + bone talismans
      roundedPoly(
        ctx,
        [
          [-w * 0.38, -h * 0.78 + floatY],
          [w * 0.38, -h * 0.78 + floatY],
          [w * 0.48, -h * 0.08 + floatY],
          [0, -h * 0.2 + floatY],
          [-w * 0.48, -h * 0.08 + floatY],
        ],
        '#7f1d1d',
        '#f59e0b',
        1.6
      );
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(-w * 0.1, -h * 0.62 + floatY, w * 0.2, 3.5 * scale);
      ctx.fillRect(-w * 0.08, -h * 0.48 + floatY, w * 0.16, 3.5 * scale);
      // Bleached Horned Skull-Mask
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(0, -h * 0.86 + floatY, w * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1c0a06';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // Branching Antler Horns
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.2, -h * 0.96 + floatY);
      ctx.lineTo(-w * 0.52, -h * 1.2 + floatY);
      ctx.moveTo(w * 0.2, -h * 0.96 + floatY);
      ctx.lineTo(w * 0.52, -h * 1.2 + floatY);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.1, -h * 0.86 + floatY, 3.6 * scale, isCharging ? '#fde047' : '#f97316');

      // Crooked Bone-Totem Fire Staff
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 3.5 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.38, -h * 0.15 + floatY);
      ctx.lineTo(w * 0.46, -h * 0.96 + floatY);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.46, -h * 1.0 + floatY, (isCharging ? 8.5 : 5.5) * scale, '#f97316');

      // 2 Orbiting Fire-Spirit Skull Sparks
      for (let k = 0; k < 2; k++) {
        const ang = t * 3.8 + k * Math.PI;
        const ox = Math.cos(ang) * w * 0.68;
        const oy = -h * 0.56 + floatY + Math.sin(ang) * 11 * scale;
        drawEyeGlow(ctx, ox, oy, 4 * scale, k === 0 ? '#fde047' : '#f97316');
      }
      break;
    }

    case 'ironhorn_war_hulk': {
      // IRONHORN WAR-HULK: Broad mammoth-bone armored juggernaut carrying a skull-plated tower shield & tusk-maul!
      const crouch = isCharging ? 7 * scale : 0;
      drawBipedLegs(ctx, -h * 0.26 + bob, w * 0.9, stridePhase, isMoving, isAirborne, '#291512', '#1c0f0c', 8.5 * scale);
      // Heavy Broad Torso
      roundedPoly(
        ctx,
        [
          [-w * 0.48, -h * 0.82 + bob + crouch],
          [w * 0.44, -h * 0.82 + bob + crouch],
          [w * 0.38, -h * 0.18],
          [-w * 0.4, -h * 0.18],
        ],
        '#3b180e',
        '#f59e0b',
        2.0
      );
      // Horned Bone Helm
      roundedPoly(
        ctx,
        [
          [-w * 0.24, -h * 1.0 + bob + crouch],
          [w * 0.24, -h * 1.0 + bob + crouch],
          [w * 0.26, -h * 0.8 + bob + crouch],
          [-w * 0.26, -h * 0.8 + bob + crouch],
        ],
        '#fef3c7',
        '#1f0c08',
        1.6
      );
      drawEyeGlow(ctx, w * 0.14, -h * 0.9 + bob + crouch, 3.6 * scale, isCharging ? '#fde047' : '#ef4444');

      // Mammoth-Skull Frontal Tower Shield (with amber guard shimmer when shieldActive!)
      roundedPoly(
        ctx,
        [
          [w * 0.24, -h * 0.8 + bob + crouch],
          [w * 0.58, -h * 0.72 + bob + crouch],
          [w * 0.54, -h * 0.18 + bob + crouch],
          [w * 0.22, -h * 0.24 + bob + crouch],
        ],
        enemy.shieldActive ? '#7f1d1d' : '#451a03',
        enemy.shieldActive ? '#fde047' : '#fef3c7',
        2.2
      );
      if (enemy.shieldActive) {
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.7)';
        ctx.lineWidth = 2.4 * scale;
        ctx.beginPath();
        ctx.moveTo(w * 0.62, -h * 0.74 + bob);
        ctx.lineTo(w * 0.58, -h * 0.18 + bob);
        ctx.stroke();
      }

      // Spiked Tusk-Maul Hammer
      ctx.save();
      ctx.translate(-w * 0.12, -h * 0.62 + bob + crouch + windupLift * 0.6);
      ctx.rotate(isCharging ? -0.92 : isSwinging ? 1.08 : -0.2);
      ctx.fillStyle = '#5c2d16';
      ctx.fillRect(-3 * scale, -h * 0.52, 6 * scale, h * 0.62);
      roundedPoly(
        ctx,
        [
          [-14 * scale, -h * 0.62],
          [16 * scale, -h * 0.62],
          [14 * scale, -h * 0.42],
          [-14 * scale, -h * 0.42],
        ],
        '#291512',
        '#f97316',
        2.0
      );
      ctx.restore();
      break;
    }

    case 'ironhorn_blood_hound': {
      // IRONHORN DIRE-WARG: Fast quadruped steppe war-beast with bristling crimson mane, ivory tusk muzzle & broken iron chain!
      const pounceLift = isAirborne || isLunging ? -6 * scale : 0;
      const runLeg = Math.sin(stridePhase * 1.4) * 8 * scale;
      // Articulated Quadruped Legs
      limb(ctx, -w * 0.3, -h * 0.34 + pounceLift, -w * 0.36 - runLeg, 0, 4.8 * scale, '#291512');
      limb(ctx, -w * 0.16, -h * 0.34 + pounceLift, -w * 0.18 + runLeg, 0, 4.4 * scale, '#3b180e');
      limb(ctx, w * 0.16, -h * 0.36 + pounceLift, w * 0.22 + runLeg, 0, 4.8 * scale, '#291512');
      limb(ctx, w * 0.28, -h * 0.36 + pounceLift, w * 0.34 - runLeg, 0, 4.4 * scale, '#3b180e');
      // Trailing Whip Tail & Broken Collar Chain
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.38, -h * 0.52 + pounceLift);
      ctx.quadraticCurveTo(-w * 0.62, -h * 0.68 + Math.sin(t * 9) * 5 * scale, -w * 0.54, -h * 0.36);
      ctx.stroke();
      // Muscular Low Hound Body + Bristling Crimson Dorsal Mane
      roundedPoly(
        ctx,
        [
          [-w * 0.42, -h * 0.64 + bob + pounceLift],
          [w * 0.32, -h * 0.72 + bob + pounceLift],
          [w * 0.38, -h * 0.32 + bob + pounceLift],
          [-w * 0.38, -h * 0.34 + bob + pounceLift],
        ],
        '#451a03',
        '#991b1b',
        1.8
      );
      // Spiked crimson dorsal ridge
      ctx.fillStyle = '#991b1b';
      for (let i = -2; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 9 * scale, -h * 0.68 + bob + pounceLift);
        ctx.lineTo(i * 9 * scale - 4 * scale, -h * 0.88 + bob + pounceLift);
        ctx.lineTo(i * 9 * scale + 5 * scale, -h * 0.68 + bob + pounceLift);
        ctx.fill();
      }
      // Snarling Tusk-Armored Head
      roundedPoly(
        ctx,
        [
          [w * 0.16, -h * 0.84 + bob + pounceLift],
          [w * 0.54, -h * 0.72 + bob + pounceLift],
          [w * 0.5, -h * 0.46 + bob + pounceLift],
          [w * 0.16, -h * 0.5 + bob + pounceLift],
        ],
        '#291512',
        '#f59e0b',
        1.6
      );
      // Curved ivory war-tusks on muzzle
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 2.8 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.36, -h * 0.52 + bob + pounceLift);
      ctx.quadraticCurveTo(w * 0.62, -h * 0.54 + bob + pounceLift, w * 0.56, -h * 0.72 + bob + pounceLift);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.34, -h * 0.7 + bob + pounceLift, 3.2 * scale, isCharging || isLunging ? '#fde047' : '#ef4444');
      break;
    }

    case 'ironhorn_chain_reaver': {
      // BLOODCLAN CHAIN-REAVER: Tall pit-gladiator with tusk-ribbed pauldron, half-skull iron visor & swinging spiked flail!
      drawBipedLegs(ctx, -h * 0.36 + bob, w * 0.92, stridePhase, isMoving, isAirborne, '#292524', '#450a0a', 6.2 * scale);
      // Crimson Pit-Sash & Scarred Gladiator Torso
      roundedPoly(
        ctx,
        [
          [-w * 0.34, -h * 0.8 + bob],
          [w * 0.34, -h * 0.8 + bob],
          [w * 0.28, -h * 0.32 + bob],
          [-w * 0.28, -h * 0.32 + bob],
        ],
        '#7c2d12',
        '#1c0f0c',
        1.8
      );
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-w * 0.26, -h * 0.38 + bob, w * 0.52, h * 0.14);
      // Tusk-Ribbed Left Shoulder Pauldron
      roundedPoly(
        ctx,
        [
          [-w * 0.46, -h * 0.86 + bob],
          [-w * 0.16, -h * 0.86 + bob],
          [-w * 0.18, -h * 0.64 + bob],
          [-w * 0.44, -h * 0.68 + bob],
        ],
        '#334155',
        '#fef3c7',
        1.8
      );
      // Half-Skull Iron Gladiator Visor
      roundedPoly(
        ctx,
        [
          [-w * 0.2, -h * 0.98 + bob],
          [w * 0.22, -h * 0.98 + bob],
          [w * 0.22, -h * 0.78 + bob],
          [-w * 0.2, -h * 0.78 + bob],
        ],
        '#1e293b',
        '#cbd5e1',
        1.6
      );
      drawEyeGlow(ctx, w * 0.1, -h * 0.88 + bob, 3.0 * scale, isCharging ? '#fde047' : '#f97316');

      // Animated Swinging Spiked Iron Chain-Flail!
      const flailAngle = isCharging ? t * 18 : isSwinging ? 0.2 : Math.sin(t * 4.2) * 0.55 - 0.35;
      const fx = w * 0.32 + Math.cos(flailAngle) * w * 0.72;
      const fy = -h * 0.58 + bob + Math.sin(flailAngle) * w * 0.72;
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.32, -h * 0.58 + bob);
      ctx.lineTo(fx, fy);
      ctx.stroke();
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(fx, fy, 8.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 1.8 * scale;
      ctx.stroke();
      break;
    }

    case 'ironhorn_pyre_bomber': {
      // CRUCIBLE SLAG-SAPPER: Forge-clan demolitionist with bubbling slag-keg backpack, orange welding goggles & raised pitch-bomb!
      drawBipedLegs(ctx, -h * 0.32 + bob, w * 0.9, stridePhase, isMoving, isAirborne, '#1c1917', '#451a03', 6 * scale);
      // Huge Bubbling Molten Slag-Keg strapped on Back!
      roundedPoly(
        ctx,
        [
          [-w * 0.58, -h * 0.88 + bob],
          [-w * 0.14, -h * 0.88 + bob],
          [-w * 0.16, -h * 0.36 + bob],
          [-w * 0.54, -h * 0.36 + bob],
        ],
        '#291512',
        '#f97316',
        1.8
      );
      drawEyeGlow(ctx, -w * 0.36, -h * 0.88 + bob, (5 + Math.sin(t * 10) * 1.5) * scale, '#f97316');

      // Heavy Leather Forge Apron & Soot-Dark Torso
      roundedPoly(
        ctx,
        [
          [-w * 0.28, -h * 0.76 + bob],
          [w * 0.32, -h * 0.76 + bob],
          [w * 0.28, -h * 0.26 + bob],
          [-w * 0.24, -h * 0.26 + bob],
        ],
        '#3b180e',
        '#d97706',
        1.6
      );
      // Soot-stained Hood + Glowing Molten Welding Goggles
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 0.96 + bob],
          [w * 0.24, -h * 0.96 + bob],
          [w * 0.24, -h * 0.74 + bob],
          [-w * 0.22, -h * 0.74 + bob],
        ],
        '#1c1917',
        '#78350f',
        1.5
      );
      drawEyeGlow(ctx, w * 0.12, -h * 0.85 + bob, 4.0 * scale, isCharging ? '#fde047' : '#fb923c');

      // Ignited Molten Pitch-Bomb held aloft on windup!
      const bx = w * 0.34;
      const by = isCharging ? -h * 1.02 + bob : -h * 0.56 + bob;
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.arc(bx, by, 7.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      drawEyeGlow(ctx, bx + 2 * scale, by - 7 * scale, (isCharging ? 6.5 : 4) * scale, '#fde047');
      break;
    }

    case 'ironhorn_sky_roc': {
      // STEPPE WAR-ROC: Broad-winged obsidian & crimson aerial predator with flapping wings, bone-talon claws & horned skull crest!
      const flap = Math.sin(t * (isLunging ? 18 : 9.5) + enemy.id) * 18 * scale;
      const hoverY = Math.sin(t * 4.5 + enemy.id) * 5 * scale;
      // Broad Animated Flapping Wings
      roundedPoly(
        ctx,
        [
          [-w * 0.1, -h * 0.56 + hoverY],
          [-w * 0.86, -h * 0.82 + hoverY - flap],
          [-w * 0.64, -h * 0.36 + hoverY - flap * 0.5],
          [-w * 0.14, -h * 0.34 + hoverY],
        ],
        '#291512',
        '#dc2626',
        1.8
      );
      roundedPoly(
        ctx,
        [
          [w * 0.1, -h * 0.56 + hoverY],
          [w * 0.78, -h * 0.78 + hoverY + flap * 0.8],
          [w * 0.54, -h * 0.34 + hoverY + flap * 0.4],
          [w * 0.12, -h * 0.34 + hoverY],
        ],
        '#450a0a',
        '#f97316',
        1.8
      );
      // Streamlined Obsidian-Feathered Body & Crimson War-Streamers
      roundedPoly(
        ctx,
        [
          [-w * 0.32, -h * 0.62 + hoverY],
          [w * 0.34, -h * 0.66 + hoverY],
          [w * 0.24, -h * 0.28 + hoverY],
          [-w * 0.36, -h * 0.34 + hoverY],
        ],
        '#1f1210',
        '#f59e0b',
        1.6
      );
      // Horned Bone-Crest Raptor Head & Hooked Beak
      roundedPoly(
        ctx,
        [
          [w * 0.18, -h * 0.78 + hoverY],
          [w * 0.58, -h * 0.64 + hoverY],
          [w * 0.44, -h * 0.44 + hoverY],
          [w * 0.16, -h * 0.48 + hoverY],
        ],
        '#fef3c7',
        '#1c0f0c',
        1.6
      );
      drawEyeGlow(ctx, w * 0.32, -h * 0.64 + hoverY, 3.2 * scale, isCharging || isLunging ? '#fde047' : '#ef4444');
      // Bone-Talon Claws
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.04, -h * 0.3 + hoverY);
      ctx.lineTo(-w * 0.12, -h * 0.06 + hoverY);
      ctx.moveTo(w * 0.12, -h * 0.3 + hoverY);
      ctx.lineTo(w * 0.2, -h * 0.06 + hoverY);
      ctx.stroke();
      break;
    }

    // =========================================================================
    // ECLIPSE CITADEL — BESPOKE REGULAR GUARDIANS
    // =========================================================================
    case 'eclipse_prism_knight': {
      // SOLAR PRISM-TEMPLAR: Obsidian-gold prism armor, mirror shield & gilded lance!
      const gold = '#fbbf24';
      roundedPoly(
        ctx,
        [
          [-w * 0.28, -h * 0.72],
          [w * 0.28, -h * 0.72],
          [w * 0.34, -h * 0.02],
          [-w * 0.32, -h * 0.02],
        ],
        pick('#1b102b'),
        gold,
        2.0
      );
      // Triangular Prism Helm Crest
      roundedPoly(ctx, [[-w * 0.18, -h * 0.72], [0, -h * 1.06], [w * 0.18, -h * 0.72]], '#f8fafc', gold, 1.8);
      drawEyeGlow(ctx, w * 0.06, -h * 0.84, 3.4 * scale, isCharging || isLunging ? '#ff334b' : '#fde047');
      // Faceted Mirror-Prism Shield
      roundedPoly(
        ctx,
        [
          [w * 0.14, -h * 0.68],
          [w * 0.44, -h * 0.52],
          [w * 0.36, -h * 0.2],
          [w * 0.12, -h * 0.34],
        ],
        '#fde047',
        '#ffffff',
        1.6
      );
      // Gilded Lance-Spear
      ctx.strokeStyle = isLunging ? '#ff334b' : '#fde047';
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.24, -h * 0.42);
      ctx.lineTo(w * 0.96, -h * 0.48 + windupLift * 0.4);
      ctx.stroke();
      break;
    }

    case 'eclipse_chrono_weaver': {
      // ASTROLABE CHRONO-WEAVER: Floating hooded violet-gold mage inside counter-rotating brass astrolabe rings!
      const hover = Math.sin(t * 3.8 + enemy.id) * 5 * scale;
      ctx.save();
      ctx.translate(0, hover);
      // Outer & Inner Counter-Rotating Brass Astrolabe Rings
      ctx.save();
      ctx.translate(0, -h * 0.54);
      ctx.rotate(t * 1.9);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.0 * scale;
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.62, w * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(-t * 3.6);
      ctx.strokeStyle = '#c084fc';
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.48, w * 0.62, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      // Floating Hooded Robe
      roundedPoly(
        ctx,
        [
          [-w * 0.22, -h * 0.84],
          [w * 0.22, -h * 0.84],
          [w * 0.3, -h * 0.16],
          [-w * 0.3, -h * 0.16],
        ],
        pick('#2e1065'),
        '#fbbf24',
        1.7
      );
      // Glowing Hourglass Core & Visor Eyes
      drawEyeGlow(ctx, 0, -h * 0.5, 4.2 * scale, '#fde047');
      drawEyeGlow(ctx, w * 0.06, -h * 0.74, 3.2 * scale, '#e879f9');
      ctx.restore();
      break;
    }

    case 'eclipse_rift_stalker': {
      // VOID-RIFT ASSASSIN: Hunched void-shrouded prowler with crimson-violet rift-scarf & twin eclipse daggers!
      drawFlowingCape(ctx, -w * 0.18, -h * 0.68, w * 0.68, h * 0.32, t * 2.2, '#881337', '#e879f9');
      roundedPoly(
        ctx,
        [
          [-w * 0.26, -h * 0.66],
          [w * 0.28, -h * 0.72],
          [w * 0.22, -h * 0.04],
          [-w * 0.3, -h * 0.04],
        ],
        pick('#0f071a'),
        '#a855f7',
        1.8
      );
      // Pointed Shadow Hood & Crimson Visor Slit
      roundedPoly(ctx, [[-w * 0.24, -h * 0.94], [w * 0.22, -h * 0.86], [w * 0.16, -h * 0.68], [-w * 0.22, -h * 0.68]], '#1e1b4b', '#f43f5e', 1.6);
      drawEyeGlow(ctx, w * 0.1, -h * 0.8, 3.5 * scale, '#ff334b');
      // Twin Curved Void-Eclipse Daggers
      roundedPoly(ctx, [[w * 0.16, -h * 0.44], [w * 0.72, -h * 0.56], [w * 0.48, -h * 0.34]], '#f43f5e', '#fef08a', 1.4);
      roundedPoly(ctx, [[-w * 0.14, -h * 0.38], [-w * 0.58, -h * 0.28], [-w * 0.32, -h * 0.48]], '#c084fc', '#ffffff', 1.4);
      break;
    }

    case 'eclipse_sun_sentinel': {
      // BLACK-SUN RELIC-CONSTRUCT: Levitating pitch-black eclipse orb encircled by rotating 8-ray golden solar relic ring!
      const hover = Math.sin(t * 2.8 + enemy.id) * 5 * scale;
      ctx.save();
      ctx.translate(0, -h * 0.54 + hover);
      // Rotating 8-Ray Golden Relic Halo & 4 Diamond Prism Plates
      ctx.save();
      ctx.rotate(t * (isCharging ? 3.2 : 1.25));
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.54, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rIn = w * 0.52;
        const rOut = w * (i % 2 === 0 ? 0.86 : 0.7);
        ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#f43f5e';
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * rOut, Math.sin(a) * rOut);
        ctx.lineTo(Math.cos(a + 0.18) * rIn, Math.sin(a + 0.18) * rIn);
        ctx.lineTo(Math.cos(a - 0.18) * rIn, Math.sin(a - 0.18) * rIn);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      // Pitch-Black Eclipse Core Sphere & Blazing Crimson Eye
      ctx.fillStyle = '#050208';
      ctx.strokeStyle = '#ff334b';
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawEyeGlow(ctx, 0, 0, (isCharging ? 7.5 : 5.2) * scale, isCharging ? '#fde047' : '#ff334b');
      ctx.restore();
      break;
    }

    // =========================================================================
    // THE MUSHROOM KINGDOM — EXPANDED BESPOKE FUNGAL ECOSYSTEM (8 SPECIES!)
    // =========================================================================
    case 'mushroom_lantern_moth': {
      // BIOLUME CANOPY-MOTH: Stained-glass double-lobe luna wings, feathery antennae & swinging glass lantern abdomen!
      const flap = Math.sin(t * 15 + enemy.id) * 15 * scale;
      const hover = Math.sin(t * 4.2 + enemy.id) * 5 * scale;
      ctx.save();
      ctx.translate(0, -h * 0.54 + hover);
      // Upper & Lower Stained-Glass Luna Wings
      for (const side of [-1, 1] as const) {
        roundedPoly(
          ctx,
          [
            [0, -5 * scale],
            [side * w * 0.92, -h * 0.48 - flap],
            [side * w * 0.74, h * 0.14 - flap * 0.45],
            [0, 6 * scale],
          ],
          side > 0 ? '#10b981' : '#0f766e',
          '#6ee7b7',
          1.7
        );
        // Trailing swallowtail lower wing lobe
        roundedPoly(
          ctx,
          [
            [0, 4 * scale],
            [side * w * 0.58, h * 0.18 - flap * 0.25],
            [side * w * 0.36, h * 0.48 - flap * 0.15],
            [0, 14 * scale],
          ],
          '#065f46',
          '#34d399',
          1.3
        );
        // Iridescent Magenta Wing Eyespots
        drawEyeGlow(ctx, side * w * 0.46, -h * 0.12 - flap * 0.45, 5.2 * scale, '#e879f9');
      }
      // Feathery Glowing Antennae
      ctx.strokeStyle = '#a7f3d0';
      ctx.lineWidth = 1.6 * scale;
      ctx.beginPath();
      ctx.moveTo(-2 * scale, -12 * scale);
      ctx.quadraticCurveTo(-10 * scale, -22 * scale, -14 * scale, -18 * scale);
      ctx.moveTo(2 * scale, -12 * scale);
      ctx.quadraticCurveTo(10 * scale, -22 * scale, 14 * scale, -18 * scale);
      ctx.stroke();
      // Fuzzy Thorax & Swinging Bioluminescent Lantern Tail
      ctx.fillStyle = '#064e3b';
      ctx.beginPath();
      ctx.ellipse(0, 0, 6.5 * scale, 12 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      const swayTail = Math.sin(t * 7 + enemy.id) * 4 * scale;
      drawEyeGlow(ctx, swayTail, 15 * scale, (isCharging ? 8.2 : 5.4) * scale, '#6ee7b7');
      ctx.restore();
      break;
    }

    case 'mushroom_puff_bomber': {
      // PUFFBALL CHAIN-SAPPER: Striated pressurized puffball belly, 3 raised pulsing mortar chimneys & glowing pressure cracks!
      const swell = isCharging ? 1 + chargeProg * 0.26 : 1 + Math.sin(t * 4.5) * 0.03;
      ctx.save();
      ctx.scale(swell, swell);
      // Stubby root-toes
      ctx.fillStyle = '#0f766e';
      ctx.fillRect(-w * 0.28, -h * 0.12, w * 0.18, h * 0.12);
      ctx.fillRect(w * 0.1, -h * 0.12, w * 0.18, h * 0.12);
      // Plump Pressurized Puffball Sac
      ctx.fillStyle = pick('#115e59');
      ctx.strokeStyle = isCharging ? '#fde047' : '#5eead4';
      ctx.lineWidth = (isCharging ? 2.8 : 2.2) * scale;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.48, w * 0.56, h * 0.44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glowing pressurized vein lines across sac
      ctx.strokeStyle = isCharging ? '#fef08a' : 'rgba(94, 234, 212, 0.5)';
      ctx.lineWidth = 1.6 * scale;
      for (const ox of [-0.25, 0, 0.25]) {
        ctx.beginPath();
        ctx.moveTo(w * ox, -h * 0.84);
        ctx.quadraticCurveTo(w * ox * 1.4, -h * 0.48, w * ox * 0.7, -h * 0.14);
        ctx.stroke();
      }
      // 3 Raised Spore-Mortar Crater Chimneys along crown!
      for (const ox of [-0.26, 0, 0.26]) {
        ctx.fillStyle = '#042f2e';
        ctx.beginPath();
        ctx.ellipse(w * ox, -h * 0.86, 6 * scale, 4 * scale, 0, 0, Math.PI * 2);
        ctx.fill();
        drawEyeGlow(ctx, w * ox, -h * 0.88, (isCharging ? 5.8 : 3.6) * scale, isCharging ? '#fde047' : '#2dd4bf');
      }
      drawEyeGlow(ctx, w * 0.16, -h * 0.46, 3.8 * scale, '#fde047');
      drawEyeGlow(ctx, -w * 0.08, -h * 0.46, 3.2 * scale, '#fde047');
      ctx.restore();
      break;
    }

    case 'mushroom_root_stalker': {
      // HYPHAE BURROW-LURKER: Predatory hunched fungal-panther wrapped in glowing ivy-vines with twin mantis-vine blades!
      if (isCharging && enemy.pendingAttackKind === 'burrow_ambush') {
        ctx.globalAlpha = 0.52;
      }
      drawBipedLegs(ctx, -h * 0.24, w * 0.84, stridePhase * 1.35, isMoving, isAirborne, '#14532d', '#4ade80', 5.5 * scale);
      roundedPoly(
        ctx,
        [
          [-w * 0.28, -h * 0.7],
          [w * 0.3, -h * 0.74],
          [w * 0.24, -h * 0.18],
          [-w * 0.32, -h * 0.18],
        ],
        pick('#1c2e1c'),
        '#4ade80',
        1.9
      );
      // Pointed Moss-Chartreuse Assassin Cap Cowl
      ctx.fillStyle = '#4d7c0f';
      ctx.strokeStyle = '#bef264';
      ctx.lineWidth = 1.9 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.46, -h * 0.74);
      ctx.quadraticCurveTo(0, -h * 1.06, w * 0.48, -h * 0.74);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.14, -h * 0.66, 3.6 * scale, '#bef264');
      // Dual Articulated Thorny Vine-Blades
      ctx.save();
      ctx.translate(w * 0.18, -h * 0.46);
      ctx.rotate(enemy.lungeTimer > 0 ? 0.55 : isCharging ? -0.45 : 0);
      roundedPoly(ctx, [[0, -4 * scale], [w * 0.72, -h * 0.18], [w * 0.44, 8 * scale]], '#34d399', '#ecfccb', 1.5);
      ctx.restore();
      ctx.globalAlpha = 1;
      break;
    }

    case 'mushroom_jelly_drifter': {
      // MEDUSA BELL-DRIFTER (NEW!): Floating Translucent Cyan-Orchid Canopy Jellyfish-Fungus!
      const pulse = 1 + Math.sin(t * 4.5 + enemy.id) * 0.08;
      const hover = Math.sin(t * 3.2 + enemy.id) * 6 * scale;
      ctx.save();
      ctx.translate(0, -h * 0.48 + hover);
      // 5 Fluidly Waving Sine-Wave Electric Tentacles with Glowing Pearl Bulbs
      for (let i = 0; i < 5; i++) {
        const tx = (i - 2) * w * 0.18;
        const sway = Math.sin(t * 5.2 + i * 1.1 + enemy.id) * 8 * scale;
        const tipX = tx - sway * 0.55;
        const tipY = h * (0.42 + (i % 2) * 0.12);
        ctx.strokeStyle = i % 2 === 0 ? '#38bdf8' : '#e879f9';
        ctx.lineWidth = 2.4 * scale;
        ctx.beginPath();
        ctx.moveTo(tx, 2 * scale);
        ctx.quadraticCurveTo(tx + sway, h * 0.24, tipX, tipY);
        ctx.stroke();
        drawEyeGlow(ctx, tipX, tipY, 2.8 * scale, i % 2 === 0 ? '#bae6fd' : '#f5d0fe');
      }
      // Translucent Pulsing Medusa Bell Dome
      ctx.save();
      ctx.scale(pulse, 2 - pulse);
      const jg = ctx.createRadialGradient(0, -h * 0.2, 4 * scale, 0, 0, w * 0.62);
      jg.addColorStop(0, '#e0f2fe');
      jg.addColorStop(0.55, isCharging ? '#e879f9' : '#0284c7');
      jg.addColorStop(1, 'rgba(30, 27, 75, 0.88)');
      ctx.fillStyle = jg;
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 2.1 * scale;
      ctx.beginPath();
      ctx.ellipse(0, 2 * scale, w * 0.58, h * 0.44, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Glowing Neural Nucleus Core inside Bell
      drawEyeGlow(ctx, 0, -h * 0.14, (isCharging ? 7.2 : 4.8) * scale, isCharging ? '#f0abfc' : '#38bdf8');
      ctx.restore();
      ctx.restore();
      break;
    }

    case 'mushroom_amber_beetle': {
      // AMBER-SAP NECTAR-BEETLE (NEW!): Glossy Honey-Gold Armored Scarab with Back-Mushrooms & Spinning Wheel Roll!
      if (enemy.lungeTimer > 0) {
        // Blazing Golden Amber-Wheel Roll!
        ctx.save();
        ctx.translate(0, -h * 0.46);
        ctx.rotate(t * 20);
        const wg = ctx.createRadialGradient(0, 0, 4 * scale, 0, 0, w * 0.52);
        wg.addColorStop(0, '#fef08a');
        wg.addColorStop(0.6, '#f59e0b');
        wg.addColorStop(1, '#78350f');
        ctx.fillStyle = wg;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.6 * scale;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2 * scale;
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * w * 0.48, Math.sin(a) * w * 0.48);
          ctx.stroke();
        }
        ctx.restore();
        break;
      }
      // Scuttling chitin beetle legs
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 3 * scale;
      for (let i = 0; i < 3; i++) {
        const lx = (-0.28 + i * 0.28) * w;
        const step = Math.sin(stridePhase * 1.6 + i * 2) * 4 * scale;
        ctx.beginPath();
        ctx.moveTo(lx, -h * 0.18);
        ctx.lineTo(lx + step, 0);
        ctx.stroke();
      }
      // Glossy Faceted Golden-Amber Elytra Shell Dome
      const ag = ctx.createLinearGradient(0, -h * 0.9, 0, -h * 0.12);
      ag.addColorStop(0, '#fde047');
      ag.addColorStop(0.55, '#d97706');
      ag.addColorStop(1, '#451a03');
      ctx.fillStyle = ag;
      ctx.strokeStyle = enemy.shieldActive ? '#ffffff' : '#fef08a';
      ctx.lineWidth = (enemy.shieldActive ? 2.8 : 2.1) * scale;
      ctx.beginPath();
      ctx.ellipse(-w * 0.04, -h * 0.18, w * 0.56, h * 0.66, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Tiny Glowing Golden Shelf-Mushrooms sprouting on carapace back!
      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.ellipse(-w * 0.24, -h * 0.72, 9 * scale, 4.5 * scale, -0.35, Math.PI, 0);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(w * 0.04, -h * 0.84, 11 * scale, 5 * scale, 0.1, Math.PI, 0);
      ctx.fill();
      // Curved Stag-Beetle Fungal Pincer Horns
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.42, -h * 0.34);
      ctx.quadraticCurveTo(w * 0.72, -h * 0.58, w * 0.58, -h * 0.78);
      ctx.stroke();
      drawEyeGlow(ctx, w * 0.34, -h * 0.36, 3.8 * scale, '#34d399');
      break;
    }
  }

  ctx.restore();

  // Boss post-hit invulnerability ward shimmer
  if (isBossInvuln && !enemy.dead) {
    ctx.save();
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.72)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.arc(enemy.x, enemy.y - h * 0.52, Math.max(w, h) * 0.56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // ENHANCED DIRECTIONAL & COLOR-CODED ATTACK TELEGRAPH SYSTEM!
  if (isCharging) {
    const cx = enemy.x;
    const cy = enemy.y - h * 0.56;
    const ringR = Math.max(10, w * 0.92 * (1.22 - chargeProg * 0.78));
    const kind = enemy.pendingAttackKind ?? '';
    const telegraphColor =
      kind === 'hop' || kind === 'teleport' || kind === 'blink' || kind === 'vault' || kind === 'sovereign_warp_bloom' || kind === 'tidal_double_helix' || kind === 'root_burrow_shift'
        ? '#60a5fa'
        : kind === 'dive' || kind === 'charge' || kind === 'lunge' || kind === 'pounce' || kind === 'leap' || kind === 'eclipse' || kind === 'chain' || kind === 'juggernaut_boulder_roll' || kind === 'royal_joust_charge' || kind === 'triple_phantom_zigdash'
          ? '#ff334b'
          : kind === 'slam' || kind === 'stomp' || kind === 'bomb' || kind === 'bomb_low' || kind === 'bomb_rain' || kind === 'lava' || kind === 'tombstone' || kind === 'pillars' || kind === 'seismic_canopy_shake' || kind === 'cathedral_halberd_judgement' || kind === 'heartroot_leap_cataclysm' || kind === 'cap_slam'
            ? '#f59e0b'
            : kind === 'hex' || kind === 'hex_fork' || kind === 'hex_fan' || kind === 'summon' || kind === 'bramble_wall_eruption' || kind === 'world_root_curtain' || kind === 'cordyceps_burrow_hunt' || kind === 'burrow_ambush' || kind === 'dew_well_pillars'
              ? '#34d399'
              : kind === 'wail' || kind === 'scythe' || kind === 'shards' || kind === 'mantis_x_cleave' || kind === 'amanita_shield_boomerang' || kind === 'prism_curtain_sweep' || kind === 'heartroot_apocalypse_nova'
                ? '#e879f9'
                : '#38bdf8';

    ctx.save();
    ctx.strokeStyle = telegraphColor;
    ctx.globalAlpha = 0.42 + chargeProg * 0.58;
    ctx.lineWidth = 2 + chargeProg * 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    ctx.stroke();

    // Directional Threat Arrow for charges / dives / lunges so player reads trajectory immediately!
    if (
      kind === 'charge' ||
      kind === 'lunge' ||
      kind === 'chain' ||
      kind === 'juggernaut_boulder_roll' ||
      kind === 'royal_joust_charge' ||
      kind === 'triple_phantom_zigdash'
    ) {
      const arrowLen = (48 + chargeProg * 36) * scale;
      ctx.beginPath();
      ctx.moveTo(cx + enemy.facing * w * 0.45, cy);
      ctx.lineTo(cx + enemy.facing * (w * 0.45 + arrowLen), cy);
      ctx.stroke();
      ctx.fillStyle = telegraphColor;
      ctx.beginPath();
      ctx.moveTo(cx + enemy.facing * (w * 0.45 + arrowLen + 10), cy);
      ctx.lineTo(cx + enemy.facing * (w * 0.45 + arrowLen - 2), cy - 7);
      ctx.lineTo(cx + enemy.facing * (w * 0.45 + arrowLen - 2), cy + 7);
      ctx.closePath();
      ctx.fill();
    } else if (kind === 'dive' && (enemy.chargeVx !== 0 || enemy.chargeVy !== 0)) {
      const a = Math.atan2(enemy.chargeVy, enemy.chargeVx);
      const len = 62 + chargeProg * 42;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Crisp weapon glint spark right before release
    if (chargeProg > 0.5) {
      const gx = cx + enemy.facing * w * 0.36;
      const gy = cy - h * 0.16;
      const sr = (4 + (chargeProg - 0.5) * 12) * scale;
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = (chargeProg - 0.5) * 2.0;
      ctx.beginPath();
      ctx.moveTo(gx, gy - sr);
      ctx.lineTo(gx + sr * 0.3, gy - sr * 0.3);
      ctx.lineTo(gx + sr, gy);
      ctx.lineTo(gx + sr * 0.3, gy + sr * 0.3);
      ctx.lineTo(gx, gy + sr);
      ctx.lineTo(gx - sr * 0.3, gy + sr * 0.3);
      ctx.lineTo(gx - sr, gy);
      ctx.lineTo(gx - sr * 0.3, gy - sr * 0.3);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Elemental Status Overlays (Burn, Freeze, Stun, Poison, Blind, Bleed, Soaked, Hex)
  if (!enemy.dead) {
    if (enemy.burnTimer > 0) {
      ctx.save();
      for (let f = 0; f < 3; f++) {
        const fx = enemy.x + Math.sin(enemy.animTime * 11 + f * 2.1) * (w * 0.34);
        const fy = enemy.y - h * (0.28 + f * 0.24);
        const flick = Math.cos(enemy.animTime * 14 + f * 1.7) * 3 * scale;
        ctx.fillStyle = f % 2 === 0 ? 'rgba(249, 115, 22, 0.88)' : 'rgba(250, 204, 21, 0.88)';
        ctx.beginPath();
        ctx.moveTo(fx, fy - 11 * scale - flick);
        ctx.lineTo(fx + 5 * scale, fy);
        ctx.lineTo(fx - 5 * scale, fy);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
    if ((enemy.freezeTimer ?? 0) > 0) {
      ctx.save();
      ctx.fillStyle = 'rgba(125, 211, 252, 0.34)';
      ctx.strokeStyle = '#bae6fd';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(enemy.x, enemy.y - h * 1.04);
      ctx.lineTo(enemy.x + w * 0.56, enemy.y - h * 0.5);
      ctx.lineTo(enemy.x + w * 0.42, enemy.y);
      ctx.lineTo(enemy.x - w * 0.42, enemy.y);
      ctx.lineTo(enemy.x - w * 0.56, enemy.y - h * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    if ((enemy.stunTimer ?? 0) > 0) {
      ctx.save();
      for (let s = 0; s < 3; s++) {
        const a = enemy.animTime * 7 + (s * Math.PI * 2) / 3;
        const sx = enemy.x + Math.cos(a) * w * 0.42;
        const sy = enemy.y - h - 6 + Math.sin(a) * 5;
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(sx, sy, 3 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    if ((enemy.poisonTimer ?? 0) > 0) {
      ctx.save();
      for (let b = 0; b < 3; b++) {
        const phase = (enemy.animTime * 2.2 + b * 0.33) % 1;
        const px = enemy.x + Math.sin(enemy.animTime * 5 + b * 2.3) * (w * 0.34);
        const py = enemy.y - h * (0.2 + phase * 0.72);
        ctx.strokeStyle = '#4ade80';
        ctx.fillStyle = 'rgba(74, 222, 128, 0.45)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(px, py, (2.5 + (1 - phase) * 2.5) * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
    if ((enemy.blindTimer ?? 0) > 0) {
      ctx.save();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(enemy.x, enemy.y - h * 0.86, w * 0.32, 5 * scale, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    if ((enemy.hexTimer ?? 0) > 0) {
      ctx.save();
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y - h * 0.54, Math.max(w, h) * 0.48, enemy.animTime * 3, enemy.animTime * 3 + Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  if (enemy.alertTimer > 0) {
    ctx.save();
    ctx.font = `700 ${Math.round(14 * Math.max(0.85, scale))}px "Cinzel", serif`;
    ctx.fillStyle = '#ff4757';
    ctx.textAlign = 'center';
    ctx.fillText('!', enemy.x, enemy.y - h - 12);
    ctx.restore();
  }

  // Subtle Elemental Gem Crest & HP Bar
  if (!enemy.isBoss && enemy.hp > 0) {
    const elId = enemy.element ?? getEnemyElement(enemy.type);
    const elDef = BASE_ELEMENTS[elId];
    const barW = Math.max(26, w * 0.88);
    const barH = 4;
    const bx = enemy.x - barW / 2;
    const by = enemy.y - h - 10;

    // Elemental gem crest (shows enemy elemental alignment!)
    if (elDef) {
      const gx = enemy.hp < enemy.maxHp ? bx - 7 : enemy.x;
      const gy = enemy.hp < enemy.maxHp ? by + 2 : by - 2;
      ctx.save();
      ctx.fillStyle = elDef.primaryColor;
      ctx.strokeStyle = '#090b12';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(gx, gy - 4.5);
      ctx.lineTo(gx + 4, gy);
      ctx.lineTo(gx, gy + 4.5);
      ctx.lineTo(gx - 4, gy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (enemy.hp < enemy.maxHp) {
      ctx.fillStyle = '#0b0d13';
      ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
      ctx.fillStyle = '#c82333';
      ctx.fillRect(bx, by, barW * (enemy.hp / enemy.maxHp), barH);
      const note = [
        enemy.ventureResists?.length ? `R ${enemy.ventureResists.join(' ')}` : '',
        enemy.ventureImmune ? `IMM ${enemy.ventureImmune}` : '',
      ]
        .filter(Boolean)
        .join(' · ');
      if (note) {
        ctx.font = '700 8px "JetBrains Mono", monospace';
        ctx.fillStyle = '#93c5fd';
        ctx.textAlign = 'center';
        ctx.fillText(note, enemy.x, by - 3);
      }
    }
  }
}
